(()=>{var g1=Object.defineProperty;var S0=(n,t)=>{for(var e in t)g1(n,e,{get:t[e],enumerable:!0})};var cg=0,Bf=1,ug=2;var $r=1,hg=2,ro=3,cs=0,vn=1,Ge=2,ta=0,lr=1,ri=2,Rf=3,If=4,dg=5;var ea=100,fg=101,pg=102,mg=103,gg=104,Ag=200,vg=201,xg=202,Mg=203,Lf=204,Df=205,bg=206,yg=207,wg=208,Cg=209,Sg=210,_g=211,Eg=212,Tg=213,Bg=214,su=0,ru=1,au=2,er=3,ou=4,lu=5,cu=6,uu=7,Nf=0,Rg=1,Ig=2,vi=0,Ff=1,Pf=2,Uf=3,Of=4,Hf=5,zf=6,Gf=7;var kf=300,Ps=301,cr=302,ml=303,gl=304,Ya=1e3,es=1001,hu=1002,Ke=1003,Ou=1004;var Qf=1005;var tn=1006,Lg=1007;var Us=1008;var jn=1009,Vf=1010,Jf=1011,ao=1012,Hu=1013,Oi=1014,ai=1015,Vn=1016,zu=1017,Gu=1018,na=1020,Wf=35902,Al=35899,Kf=1021,vl=1022,oi=1023,is=1026,us=1027,ku=1028,Qu=1029,ur=1030,Vu=1031;var Ju=1033,xl=33776,Ml=33777,bl=33778,yl=33779,Wu=35840,Ku=35841,qu=35842,Xu=35843,Yu=36196,ju=37492,Zu=37496,$u=37488,th=37489,wl=37490,eh=37491,nh=37808,ih=37809,sh=37810,rh=37811,ah=37812,oh=37813,lh=37814,ch=37815,uh=37816,hh=37817,dh=37818,fh=37819,ph=37820,mh=37821,gh=36492,Ah=36494,vh=36495,xh=36283,Mh=36284,Cl=36285,bh=36286;var jo=2300,du=2301,nu=2302,bf=2303,yf=2400,wf=2401,Cf=2402;var Dg=3200;var qf=0,Ng=1,Os="",Mn="srgb",Zo="srgb-linear",$o="linear",ye="srgb";var iu=7680;var Fg=519,Pg=512,Ug=513,Og=514,Xf=515,Hg=516,zg=517,Yf=518,jf=519,Zf=35044,oo=35048;var $f="300 es",gi=2e3,ja=2001;function A1(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var v1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(v1.Float16Array=Float16Array);function x1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function tl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gg(){let n=tl("canvas");return n.style.display="block",n}var _0={},Za=null;function el(...n){let t="THREE."+n.shift();Za?Za("log",t,...n):console.log(t,...n)}function kg(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Wt(...n){n=kg(n);let t="THREE."+n.shift();if(Za)Za("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Jt(...n){n=kg(n);let t="THREE."+n.shift();if(Za)Za("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ns(...n){let t=n.join(" ");t in _0||(_0[t]=!0,Wt(...n))}function Qg(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Vg={[su]:su,[au]:cu,[ou]:ou,[er]:lu,[ru]:ru,[cu]:au,[uu]:uu,[lu]:er},ss=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var qd=Math.PI/180,fu=180/Math.PI;function ia(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[e&63|128]+Ln[e>>8&255]+"-"+Ln[e>>16&255]+Ln[e>>24&255]+Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]).toLowerCase()}function pe(n,t,e){return Math.max(t,Math.min(e,n))}function M1(n,t){return(n%t+t)%t}function Xd(n,t,e){return(1-e)*n+e*t}function yh(n){return Math.pow(2,Math.floor(Math.log2(n)))}function wh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jg(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=wh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Wg(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=wh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Gt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ze=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(d!==v||l!==h||c!==f||u!==p){let m=l*h+c*f+u*p+d*v;m<0&&(h=-h,f=-f,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let x=Math.acos(m),M=Math.sin(x);g=Math.sin(g*x)/M,o=Math.sin(o*x)/M,l=l*g+h*o,c=c*g+f*o,u=u*g+p*o,d=d*g+v*o}else{l=l*g+h*o,c=c*g+f*o,u=u*g+p*o,d=d*g+v*o;let x=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=x,c*=x,u*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],h=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+u*d+l*f-c*h,t[e+1]=l*p+u*h+c*d-o*f,t[e+2]=c*p+u*f+o*h-l*d,t[e+3]=u*p-o*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),h=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=i+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(E0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(E0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Yd.copy(this).projectOnVector(t),this.sub(Yd)}reflect(t){return this.sub(Yd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yd=new H,E0=new ze,Zt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],p=i[8],v=s[0],m=s[3],g=s[6],x=s[1],M=s[4],b=s[7],C=s[2],y=s[5],A=s[8];return r[0]=a*v+o*x+l*C,r[3]=a*m+o*M+l*y,r[6]=a*g+o*b+l*A,r[1]=c*v+u*x+d*C,r[4]=c*m+u*M+d*y,r[7]=c*g+u*b+d*A,r[2]=h*v+f*x+p*C,r[5]=h*m+f*M+p*y,r[8]=h*g+f*b+p*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,p=e*d+i*h+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=d*v,t[1]=(s*c-u*i)*v,t[2]=(o*i-s*a)*v,t[3]=h*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ns("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jd.makeScale(t,e)),this}rotate(t){return ns("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jd.makeRotation(-t)),this}translate(t,e){return ns("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jd=new Zt,T0=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),B0=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function b1(){let n={enabled:!0,workingColorSpace:Zo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ye&&(s.r=Is(s.r),s.g=Is(s.g),s.b=Is(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(s.r=Xa(s.r),s.g=Xa(s.g),s.b=Xa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Os?$o:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Zo]:{primaries:t,whitePoint:i,transfer:$o,toXYZ:T0,fromXYZ:B0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:t,whitePoint:i,transfer:ye,toXYZ:T0,fromXYZ:B0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),n}var fe=b1();function Is(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Xa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ia,pu=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ia===void 0&&(Ia=tl("canvas")),Ia.width=t.width,Ia.height=t.height;let s=Ia.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ia}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=tl("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Is(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Is(e[i]/255)*255):e[i]=Is(e[i]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},y1=0,$a=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=ia(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Zd(s[a].image)):r.push(Zd(s[a]))}else r=Zd(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Zd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?pu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var w1=0,$d=new H,Qn=class n extends ss{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=es,s=es,r=tn,a=Us,o=oi,l=jn,c=n.DEFAULT_ANISOTROPY,u=Os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:w1++}),this.uuid=ia(),this.name="",this.source=new $a(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($d).x}get height(){return this.source.getSize($d).y}get depth(){return this.source.getSize($d).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ya:t.x=t.x-Math.floor(t.x);break;case es:t.x=t.x<0?0:1;break;case hu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ya:t.y=t.y-Math.floor(t.y);break;case es:t.y=t.y<0?0:1;break;case hu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=kf;Qn.DEFAULT_ANISOTROPY=1;var we=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=pe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,b=(f+1)/2,C=(g+1)/2,y=(u+h)/4,A=(d+v)/4,w=(p+m)/4;return M>b&&M>C?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=y/i,r=A/i):b>C?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=y/s,r=w/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=A/r,s=w/r),this.set(i,s,r,e),this}let x=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(d-v)/x,this.z=(h-u)/x,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mu=class extends ss{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Qn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new $a(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends mu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},nl=class extends Qn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var gu=class extends Qn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Yt=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,u,d,h,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,d,h,f,p,v,m)}set(t,e,i,s,r,a,o,l,c,u,d,h,f,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/La.setFromMatrixColumn(t,0).length(),r=1/La.setFromMatrixColumn(t,1).length(),a=1/La.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,f=a*d,p=o*u,v=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=h-v*c,e[9]=-o*l,e[2]=v-h*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,p=c*u,v=c*d;e[0]=h+v*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=f*o-p,e[6]=v+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,p=c*u,v=c*d;e[0]=h-v*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*u,e[9]=v-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,f=a*d,p=o*u,v=o*d;e[0]=l*u,e[4]=p*c-f,e[8]=h*c+v,e[1]=l*d,e[5]=v*c+h,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*u,e[4]=v-h*d,e[8]=p*d+f,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*d+p,e[10]=h-v*d}else if(t.order==="XZY"){let h=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+v,e[5]=a*u,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*u,e[10]=v*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(C1,t,S1)}lookAt(t,e,i){let s=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),js.crossVectors(i,ei),js.lengthSq()===0&&(Math.abs(i.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),js.crossVectors(i,ei)),js.normalize(),wc.crossVectors(ei,js),s[0]=js.x,s[4]=wc.x,s[8]=ei.x,s[1]=js.y,s[5]=wc.y,s[9]=ei.y,s[2]=js.z,s[6]=wc.z,s[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],p=i[2],v=i[6],m=i[10],g=i[14],x=i[3],M=i[7],b=i[11],C=i[15],y=s[0],A=s[4],w=s[8],R=s[12],T=s[1],D=s[5],P=s[9],E=s[13],I=s[2],L=s[6],O=s[10],U=s[14],G=s[3],F=s[7],X=s[11],at=s[15];return r[0]=a*y+o*T+l*I+c*G,r[4]=a*A+o*D+l*L+c*F,r[8]=a*w+o*P+l*O+c*X,r[12]=a*R+o*E+l*U+c*at,r[1]=u*y+d*T+h*I+f*G,r[5]=u*A+d*D+h*L+f*F,r[9]=u*w+d*P+h*O+f*X,r[13]=u*R+d*E+h*U+f*at,r[2]=p*y+v*T+m*I+g*G,r[6]=p*A+v*D+m*L+g*F,r[10]=p*w+v*P+m*O+g*X,r[14]=p*R+v*E+m*U+g*at,r[3]=x*y+M*T+b*I+C*G,r[7]=x*A+M*D+b*L+C*F,r[11]=x*w+M*P+b*O+C*X,r[15]=x*R+M*E+b*U+C*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],p=t[3],v=t[7],m=t[11],g=t[15],x=l*f-c*h,M=o*f-c*d,b=o*h-l*d,C=a*f-c*u,y=a*h-l*u,A=a*d-o*u;return e*(v*x-m*M+g*b)-i*(p*x-m*C+g*y)+s*(p*M-v*C+g*A)-r*(p*b-v*y+m*A)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],p=t[12],v=t[13],m=t[14],g=t[15],x=e*o-i*a,M=e*l-s*a,b=e*c-r*a,C=i*l-s*o,y=i*c-r*o,A=s*c-r*l,w=u*v-d*p,R=u*m-h*p,T=u*g-f*p,D=d*m-h*v,P=d*g-f*v,E=h*g-f*m,I=x*E-M*P+b*D+C*T-y*R+A*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/I;return t[0]=(o*E-l*P+c*D)*L,t[1]=(s*P-i*E-r*D)*L,t[2]=(v*A-m*y+g*C)*L,t[3]=(h*y-d*A-f*C)*L,t[4]=(l*T-a*E-c*R)*L,t[5]=(e*E-s*T+r*R)*L,t[6]=(m*b-p*A-g*M)*L,t[7]=(u*A-h*b+f*M)*L,t[8]=(a*P-o*T+c*w)*L,t[9]=(i*T-e*P-r*w)*L,t[10]=(p*y-v*b+g*x)*L,t[11]=(d*b-u*y-f*x)*L,t[12]=(o*R-a*D-l*w)*L,t[13]=(e*D-i*R+s*w)*L,t[14]=(v*M-p*C-m*x)*L,t[15]=(u*C-d*M+h*x)*L,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,p=r*d,v=a*u,m=a*d,g=o*d,x=l*c,M=l*u,b=l*d,C=i.x,y=i.y,A=i.z;return s[0]=(1-(v+g))*C,s[1]=(f+b)*C,s[2]=(p-M)*C,s[3]=0,s[4]=(f-b)*y,s[5]=(1-(h+g))*y,s[6]=(m+x)*y,s[7]=0,s[8]=(p+M)*A,s[9]=(m-x)*A,s[10]=(1-(h+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=La.set(s[0],s[1],s[2]).length(),o=La.set(s[4],s[5],s[6]).length(),l=La.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Li.copy(this);let c=1/a,u=1/o,d=1/l;return Li.elements[0]*=c,Li.elements[1]*=c,Li.elements[2]*=c,Li.elements[4]*=u,Li.elements[5]*=u,Li.elements[6]*=u,Li.elements[8]*=d,Li.elements[9]*=d,Li.elements[10]*=d,e.setFromRotationMatrix(Li),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=gi,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(i-s),h=(e+t)/(e-t),f=(i+s)/(i-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===gi)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ja)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=gi,l=!1){let c=this.elements,u=2/(e-t),d=2/(i-s),h=-(e+t)/(e-t),f=-(i+s)/(i-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===gi)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===ja)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},La=new H,Li=new Yt,C1=new H(0,0,0),S1=new H(1,1,1),js=new H,wc=new H,ei=new H,R0=new Yt,I0=new ze,ii=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return R0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(R0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return I0.setFromEuler(this),this.setFromQuaternion(I0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var il=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_1=0,L0=new H,Da=new ze,_s=new Yt,Cc=new H,Go=new H,E1=new H,T1=new ze,D0=new H(1,0,0),N0=new H(0,1,0),F0=new H(0,0,1),P0={type:"added"},B1={type:"removed"},Na={type:"childadded",child:null},tf={type:"childremoved",child:null},ef=!0,nf=!0,Nn=class n extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=ia(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new H,e=new ii,i=new ze,s=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Zt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=ef,this.matrixWorldAutoUpdate=nf,this.matrixWorldNeedsUpdate=!1,this.layers=new il,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Da.setFromAxisAngle(t,e),this.quaternion.multiply(Da),this}rotateOnWorldAxis(t,e){return Da.setFromAxisAngle(t,e),this.quaternion.premultiply(Da),this}rotateX(t){return this.rotateOnAxis(D0,t)}rotateY(t){return this.rotateOnAxis(N0,t)}rotateZ(t){return this.rotateOnAxis(F0,t)}translateOnAxis(t,e){return L0.copy(t).applyQuaternion(this.quaternion),this.position.add(L0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(D0,t)}translateY(t){return this.translateOnAxis(N0,t)}translateZ(t){return this.translateOnAxis(F0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_s.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Cc.copy(t):Cc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_s.lookAt(Go,Cc,this.up):_s.lookAt(Cc,Go,this.up),this.quaternion.setFromRotationMatrix(_s),s&&(_s.extractRotation(s.matrixWorld),Da.setFromRotationMatrix(_s),this.quaternion.premultiply(Da.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(P0),Na.child=t,this.dispatchEvent(Na),Na.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(B1),tf.child=t,this.dispatchEvent(tf),tf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_s.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_s.multiply(t.parent.matrixWorld)),t.applyMatrix4(_s),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(P0),Na.child=t,this.dispatchEvent(Na),Na.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,t,E1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,T1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ns('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ef}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ns('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ef=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ns('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ns('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nf=t}};Nn.DEFAULT_UP=new H(0,1,0);var hn=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},R1={type:"move"},to=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(R1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new hn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Kg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Jr={h:0,s:0,l:0};function sf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ct=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=fe.workingColorSpace){if(t=M1(t,1),e=pe(e,0,1),i=pe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=sf(a,r,t+1/3),this.g=sf(a,r,t),this.b=sf(a,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=Mn){function i(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){let i=Kg[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}copyLinearToSRGB(t){return this.r=Xa(t.r),this.g=Xa(t.g),this.b=Xa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return fe.workingToColorSpace(Dn.copy(this),t),Math.round(pe(Dn.r*255,0,255))*65536+Math.round(pe(Dn.g*255,0,255))*256+Math.round(pe(Dn.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(Dn.copy(this),e);let i=Dn.r,s=Dn.g,r=Dn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(Dn.copy(this),e),t.r=Dn.r,t.g=Dn.g,t.b=Dn.b,t}getStyle(t=Mn){fe.workingToColorSpace(Dn.copy(this),t);let e=Dn.r,i=Dn.g,s=Dn.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(Jr),Di.s===0&&(Di.h=Jr.h),Jr.s===0&&(Jr.h=Di.h);let i=Xd(Di.h,Jr.h,e),s=Xd(Di.s,Jr.s,e),r=Xd(Di.l,Jr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new Ct;Ct.NAMES=Kg;var Ai=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ni=new H,Es=new H,rf=new H,Ts=new H,Fa=new H,Pa=new H,U0=new H,af=new H,of=new H,lf=new H,cf=new we,uf=new we,hf=new we,eo=class n{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ni.subVectors(t,e),s.cross(Ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ni.subVectors(s,e),Es.subVectors(i,e),rf.subVectors(t,e);let a=Ni.dot(Ni),o=Ni.dot(Es),l=Ni.dot(rf),c=Es.dot(Es),u=Es.dot(rf),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,p=(a*u-o*l)*h;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ts)===null?!1:Ts.x>=0&&Ts.y>=0&&Ts.x+Ts.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ts.x),l.addScaledVector(a,Ts.y),l.addScaledVector(o,Ts.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return cf.setScalar(0),uf.setScalar(0),hf.setScalar(0),cf.fromBufferAttribute(t,e),uf.fromBufferAttribute(t,i),hf.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(cf,r.x),a.addScaledVector(uf,r.y),a.addScaledVector(hf,r.z),a}static isFrontFacing(t,e,i,s){return Ni.subVectors(i,e),Es.subVectors(t,e),Ni.cross(Es).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ni.subVectors(this.c,this.b),Es.subVectors(this.a,this.b),Ni.cross(Es).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Fa.subVectors(s,i),Pa.subVectors(r,i),af.subVectors(t,i);let l=Fa.dot(af),c=Pa.dot(af);if(l<=0&&c<=0)return e.copy(i);of.subVectors(t,s);let u=Fa.dot(of),d=Pa.dot(of);if(u>=0&&d<=u)return e.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(Fa,a);lf.subVectors(t,r);let f=Fa.dot(lf),p=Pa.dot(lf);if(p>=0&&f<=p)return e.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(Pa,o);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return U0.subVectors(r,s),o=(d-u)/(d-u+(f-p)),e.copy(s).addScaledVector(U0,o);let g=1/(m+v+h);return a=v*g,o=h*g,e.copy(i).addScaledVector(Fa,a).addScaledVector(Pa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},rs=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Fi):Fi.fromBufferAttribute(r,a),Fi.applyMatrix4(t.matrixWorld),this.expandByPoint(Fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sc.copy(i.boundingBox)),Sc.applyMatrix4(t.matrixWorld),this.union(Sc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Fi),Fi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ko),_c.subVectors(this.max,ko),Ua.subVectors(t.a,ko),Oa.subVectors(t.b,ko),Ha.subVectors(t.c,ko),!df(I1,Ua,Oa,Ha,_c)))return!1;Zs.subVectors(Oa,Ua),$s.subVectors(Ha,Oa),Wr.subVectors(Ua,Ha);let e=[0,-Zs.z,Zs.y,0,-$s.z,$s.y,0,-Wr.z,Wr.y,Zs.z,0,-Zs.x,$s.z,0,-$s.x,Wr.z,0,-Wr.x,-Zs.y,Zs.x,0,-$s.y,$s.x,0,-Wr.y,Wr.x,0];return df(e,Ua,Oa,Ha,_c)?(Ec.crossVectors(Zs,$s),e=[Ec.x,Ec.y,Ec.z],df(e,Ua,Oa,Ha,_c)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Bs=[new H,new H,new H,new H,new H,new H,new H,new H],Fi=new H,Sc=new rs,Ua=new H,Oa=new H,Ha=new H,Zs=new H,$s=new H,Wr=new H,ko=new H,_c=new H,Ec=new H,Kr=new H,I1=[1,0,0,0,1,0,0,0,1];function df(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Kr.fromArray(n,r);let o=s.x*Math.abs(Kr.x)+s.y*Math.abs(Kr.y)+s.z*Math.abs(Kr.z),l=t.dot(Kr),c=e.dot(Kr),u=i.dot(Kr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var an=new H,Tc=new Gt,L1=0,ge=class extends ss{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:L1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Zf,this.updateRanges=[],this.gpuType=ai,this.version=0,this._normalizationScale=t!==void 0?wh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Tc.fromBufferAttribute(this,e),Tc.applyMatrix3(t),this.setXY(e,Tc.x,Tc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jg(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wg(t,this.array)}};var sl=class extends ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var rl=class extends ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var We=class extends ge{constructor(t,e,i){super(new Float32Array(t),e,i)}},D1=new rs,Qo=new H,ff=new H,Yn=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):D1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qo.subVectors(t,this.center);let e=Qo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Qo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ff.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qo.copy(t.center).add(ff)),this.expandByPoint(Qo.copy(t.center).sub(ff))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},N1=0,mi=new Yt,pf=new Nn,za=new H,ni=new rs,Vo=new rs,$i=new H,Bc=new H,Rc=new H,Ce=class n extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:N1++}),this.uuid=ia(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(A1(t)?rl:sl)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,e,i){return mi.makeTranslation(t,e,i),this.applyMatrix4(mi),this}scale(t,e,i){return mi.makeScale(t,e,i),this.applyMatrix4(mi),this}lookAt(t){return pf.lookAt(t),pf.updateMatrix(),this.applyMatrix4(pf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(za).negate(),this.translate(za.x,za.y,za.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new We(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(Bc.addVectors(this.boundingBox.min,ni.min),Rc.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(Bc),this.boundingBox.expandByPoint(Rc)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Vo.setFromBufferAttribute(o),this.morphTargetsRelative?(Bc.addVectors(ni.min,Vo.min),Rc.addVectors(ni.max,Vo.max),ni.expandByPoint(Bc),ni.expandByPoint(Rc)):(ni.expandByPoint(Vo.min),ni.expandByPoint(Vo.max))}ni.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)$i.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared($i));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)$i.fromBufferAttribute(o,c),l&&(za.fromBufferAttribute(t,c),$i.add(za)),s=Math.max(s,i.distanceToSquared($i))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ge(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new H,l[R]=new H;let u=new H,d=new H,h=new H,f=new Gt,p=new Gt,v=new Gt,m=new H,g=new H;function x(R,T,D){c[R]=c[T]=c[D]=1,u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,T),h.fromBufferAttribute(i,D),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,T),v.fromBufferAttribute(r,D),d.sub(u),h.sub(u),p.sub(f),v.sub(f);let P=1/(p.x*v.y-v.x*p.y);isFinite(P)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(h,-p.y).multiplyScalar(P),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(P),o[R].add(m),o[T].add(m),o[D].add(m),l[R].add(g),l[T].add(g),l[D].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,T=M.length;R<T;++R){let D=M[R],P=D.start,E=D.count;for(let I=P,L=Math.min(t.count,P+E);I<L;I+=3)x(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let b=new H,C=new H,y=new H,A=new H;function w(R){y.fromBufferAttribute(s,R),A.copy(y);let T=o[R];b.copy(T),b.sub(y.multiplyScalar(y.dot(T))).normalize(),b.lengthSq()===0&&(Math.abs(A.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(A,b).normalize()),C.crossVectors(A,T);let P=C.dot(l[R])<0?-1:1;a.setXYZW(R,b.x,b.y,b.z,P)}for(let R=0,T=i.count;R<T;++R)c[R]&&w(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,u=new H,d=new H;if(t)for(let h=0,f=t.count;h<f;h+=3){let p=t.getX(h+0),v=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)$i.fromBufferAttribute(t,e),$i.normalize(),t.setXYZ(e,$i.x,$i.y,$i.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let g=0;g<u;g++)h[p++]=c[f++]}return new ge(h,u,d)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=t(h,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Zf,this.updateRanges=[],this.version=0,this.uuid=ia()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=O0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=O0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function O0(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ia()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var kn=new H,as=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?wh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)kn.fromBufferAttribute(this,e),kn.applyMatrix4(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)kn.fromBufferAttribute(this,e),kn.applyNormalMatrix(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)kn.fromBufferAttribute(this,e),kn.transformDirection(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){el("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){el("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jg(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wg(t,this.data.array)}},mf=new H,F1=new H,P1=new Zt,Pi=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=mf.subVectors(i,e).cross(F1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(mf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||P1.getNormalMatrix(t),s=this.coplanarPoint(mf).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},U1=0,os=class extends ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:U1++}),this.uuid=ia(),this.name="",this.type="Material",this.blending=lr,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lf,this.blendDst=Df,this.blendEquation=ea,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=iu,this.stencilZFail=iu,this.stencilZPass=iu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Pi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Gt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},no=class extends os{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ga,Jo=new H,ka=new H,Qa=new H,Va=new Gt,Wo=new Gt,qg=new Yt,Ic=new H,Ko=new H,Lc=new H,H0=new Gt,gf=new Gt,z0=new Gt,al=class extends Nn{constructor(t=new no){if(super(),this.isSprite=!0,this.type="Sprite",Ga===void 0){Ga=new Ce;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Yr(e,5);Ga.setIndex([0,1,2,0,2,3]),Ga.setAttribute("position",new as(i,3,0,!1)),Ga.setAttribute("uv",new as(i,2,3,!1))}this.geometry=Ga,this.material=t,this.center=new Gt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Jt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ka.setFromMatrixScale(this.matrixWorld),qg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Qa.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ka.multiplyScalar(-Qa.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Dc(Ic.set(-.5,-.5,0),Qa,a,ka,s,r),Dc(Ko.set(.5,-.5,0),Qa,a,ka,s,r),Dc(Lc.set(.5,.5,0),Qa,a,ka,s,r),H0.set(0,0),gf.set(1,0),z0.set(1,1);let o=t.ray.intersectTriangle(Ic,Ko,Lc,!1,Jo);if(o===null&&(Dc(Ko.set(-.5,.5,0),Qa,a,ka,s,r),gf.set(0,1),o=t.ray.intersectTriangle(Ic,Lc,Ko,!1,Jo),o===null))return;let l=t.ray.origin.distanceTo(Jo);l<t.near||l>t.far||e.push({distance:l,point:Jo.clone(),uv:eo.getInterpolation(Jo,Ic,Ko,Lc,H0,gf,z0,new Gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Dc(n,t,e,i,s,r){Va.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Wo.x=r*Va.x-s*Va.y,Wo.y=s*Va.x+r*Va.y):Wo.copy(Va),n.copy(t),n.x+=Wo.x,n.y+=Wo.y,n.applyMatrix4(qg)}var Rs=new H,Af=new H,Nc=new H,Fc=new H,io=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Rs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rs.copy(this.origin).addScaledVector(this.direction,e),Rs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Af.copy(t).add(e).multiplyScalar(.5),Nc.copy(e).sub(t).normalize(),Fc.copy(this.origin).sub(Af);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Nc),o=Fc.dot(this.direction),l=-Fc.dot(Nc),c=Fc.lengthSq(),u=Math.abs(1-a*a),d,h,f,p;if(u>0)if(d=a*l-o,h=a*o-l,p=r*u,d>=0)if(h>=-p)if(h<=p){let v=1/u;d*=v,h*=v,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Af).addScaledVector(Nc,h),f}intersectSphere(t,e){if(t.radius<0)return null;Rs.subVectors(t.center,this.origin);let i=Rs.dot(this.direction),s=Rs.dot(Rs)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Rs)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,h=t.y-a.y,f=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=i.x-a.x,x=i.y-a.y,M=i.z-a.z,b=Math.abs(l),C=Math.abs(c),y=Math.abs(u),A,w,R,T,D,P,E,I,L,O,U,G;if(b>=C&&b>=y?(R=l,P=d,L=p,G=g,l>=0?(A=c,w=u,T=h,D=f,E=v,I=m,O=x,U=M):(A=u,w=c,T=f,D=h,E=m,I=v,O=M,U=x)):C>=y?(R=c,P=h,L=v,G=x,c>=0?(A=u,w=l,T=f,D=d,E=m,I=p,O=M,U=g):(A=l,w=u,T=d,D=f,E=p,I=m,O=g,U=M)):(R=u,P=f,L=m,G=M,u>=0?(A=l,w=c,T=d,D=h,E=p,I=v,O=g,U=x):(A=c,w=l,T=h,D=d,E=v,I=p,O=x,U=g)),R===0)return null;let F=A/R,X=w/R,at=1/R,dt=T-F*P,Et=D-X*P,k=E-F*L,V=I-X*L,j=O-F*G,ot=U-X*G,tt=j*V-ot*k,it=dt*ot-Et*j,pt=k*Et-V*dt;if(s){if(tt<0||it<0||pt<0)return null}else if((tt<0||it<0||pt<0)&&(tt>0||it>0||pt>0))return null;let lt=tt+it+pt;if(lt===0)return null;let Ft=at*(tt*P+it*L+pt*G);return(lt>0?Ft<0:Ft>0)?null:this.at(Ft/lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ls=class extends os{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Nf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},G0=new Yt,qr=new io,Pc=new Yn,k0=new H,Uc=new H,Oc=new H,Hc=new H,Q0=new H,V0=new H,J0=new H,zc=new Gt,Gc=new Gt,kc=new Gt,vf=new we,Qc=new we,W0=new H,Vc=new H,ne=class extends Nn{constructor(t=new Ce,e=new Ls){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Qc.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(vf.fromBufferAttribute(a[c],e),o?Qc.addScaledVector(vf,d):Qc.addScaledVector(vf.sub(i),d))}i.add(Qc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pc.copy(i.boundingSphere),Pc.applyMatrix4(r),qr.copy(t.ray).recast(t.near),!(Pc.containsPoint(qr.origin)===!1&&(qr.intersectSphere(Pc,k0)===null||qr.origin.distanceToSquared(k0)>(t.far-t.near)**2))&&(G0.copy(r).invert(),qr.copy(t.ray).applyMatrix4(G0),!(i.boundingBox!==null&&qr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,qr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let m=h[p],g=a[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=x,C=M;b<C;b+=3){let y=o.getX(b),A=o.getX(b+1),w=o.getX(b+2);s=Jc(this,g,t,i,c,u,d,y,A,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let x=o.getX(m),M=o.getX(m+1),b=o.getX(m+2);s=Jc(this,a,t,i,c,u,d,x,M,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let m=h[p],g=a[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=x,C=M;b<C;b+=3){let y=b,A=b+1,w=b+2;s=Jc(this,g,t,i,c,u,d,y,A,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let x=m,M=m+1,b=m+2;s=Jc(this,a,t,i,c,u,d,x,M,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function O1(n,t,e,i,s,r,a,o){let l;if(t.side===vn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===cs,o),l===null)return null;Vc.copy(o),Vc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Vc);return c<e.near||c>e.far?null:{distance:c,point:Vc.clone(),object:n}}function Jc(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Uc),n.getVertexAttribute("position",l,Oc),n.getVertexAttribute("position",c,Hc);let u=O1(n,t,e,i,Uc,Oc,Hc,W0);if(u){let d=new H;eo.getBarycoord(W0,Uc,Oc,Hc,d),s&&(n.getVertexAttribute("uv",o,zc),n.getVertexAttribute("uv",l,Gc),n.getVertexAttribute("uv",c,kc),u.uv=new Gt().addScaledVector(zc,d.x).addScaledVector(Gc,d.y).addScaledVector(kc,d.z)),r&&(n.getVertexAttribute("uv1",o,zc),n.getVertexAttribute("uv1",l,Gc),n.getVertexAttribute("uv1",c,kc),u.uv1=new Gt().addScaledVector(zc,d.x).addScaledVector(Gc,d.y).addScaledVector(kc,d.z)),a&&(n.getVertexAttribute("normal",o,Q0),n.getVertexAttribute("normal",l,V0),n.getVertexAttribute("normal",c,J0),u.normal=new H().addScaledVector(Q0,d.x).addScaledVector(V0,d.y).addScaledVector(J0,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new H,materialIndex:0};eo.getNormal(Uc,Oc,Hc,h.normal),u.face=h,u.barycoord=d}return u}var ol=class extends Qn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Ke,u=Ke,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ds=class extends ge{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ja=new Yt,K0=new Yt,Wc=[],q0=new rs,H1=new Yt,qo=new ne,Xo=new Yn,nr=class extends ne{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ds(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,H1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new rs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ja),q0.copy(t.boundingBox).applyMatrix4(Ja),this.boundingBox.union(q0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ja),Xo.copy(t.boundingSphere).applyMatrix4(Ja),this.boundingSphere.union(Xo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(qo.geometry=this.geometry,qo.material=this.material,qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xo.copy(this.boundingSphere),Xo.applyMatrix4(i),t.ray.intersectsSphere(Xo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ja),K0.multiplyMatrices(i,Ja),qo.matrixWorld=K0,qo.raycast(t,Wc);for(let a=0,o=Wc.length;a<o;a++){let l=Wc[a];l.instanceId=r,l.object=this,e.push(l)}Wc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ol(new Float32Array(s*this.count),s,this.count,ku,ai));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Xr=new Yn,z1=new Gt(.5,.5),Kc=new H,ir=class{constructor(t=new Pi,e=new Pi,i=new Pi,s=new Pi,r=new Pi,a=new Pi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=gi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],p=r[8],v=r[9],m=r[10],g=r[11],x=r[12],M=r[13],b=r[14],C=r[15];if(s[0].setComponents(c-a,f-u,g-p,C-x).normalize(),s[1].setComponents(c+a,f+u,g+p,C+x).normalize(),s[2].setComponents(c+o,f+d,g+v,C+M).normalize(),s[3].setComponents(c-o,f-d,g-v,C-M).normalize(),i)s[4].setComponents(l,h,m,b).normalize(),s[5].setComponents(c-l,f-h,g-m,C-b).normalize();else if(s[4].setComponents(c-l,f-h,g-m,C-b).normalize(),e===gi)s[5].setComponents(c+l,f+h,g+m,C+b).normalize();else if(e===ja)s[5].setComponents(l,h,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xr)}intersectsSprite(t){Xr.center.set(0,0,0);let e=z1.distanceTo(t.center);return Xr.radius=.7071067811865476+e,Xr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Kc.x=s.normal.x>0?t.max.x:t.min.x,Kc.y=s.normal.y>0?t.max.y:t.min.y,Kc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Kc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},X0=new Yt,Au=class n{constructor(){this.coordinateSystem=gi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];X0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ir),i[s].setFromProjectionMatrix(X0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ir),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var so=class extends os{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},vu=new H,xu=new H,Y0=new Yt,Yo=new io,qc=new Yn,xf=new H,j0=new H,Mu=class extends Nn{constructor(t=new Ce,e=new so){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)vu.fromBufferAttribute(e,s-1),xu.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=vu.distanceTo(xu);t.setAttribute("lineDistance",new We(i,1))}else Wt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qc.copy(i.boundingSphere),qc.applyMatrix4(s),qc.radius+=r,t.ray.intersectsSphere(qc)===!1)return;Y0.copy(s).invert(),Yo.copy(t.ray).applyMatrix4(Y0);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=f,m=p-1;v<m;v+=c){let g=u.getX(v),x=u.getX(v+1),M=Xc(this,t,Yo,l,g,x,v);M&&e.push(M)}if(this.isLineLoop){let v=u.getX(p-1),m=u.getX(f),g=Xc(this,t,Yo,l,v,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=f,m=p-1;v<m;v+=c){let g=Xc(this,t,Yo,l,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){let v=Xc(this,t,Yo,l,p-1,f,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xc(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(vu.fromBufferAttribute(o,s),xu.fromBufferAttribute(o,r),e.distanceSqToSegment(vu,xu,xf,j0)>i)return;xf.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(xf);if(!(c<t.near||c>t.far))return{distance:c,point:j0.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Z0=new H,$0=new H,ll=class extends Mu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Z0.fromBufferAttribute(e,s),$0.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Z0.distanceTo($0);t.setAttribute("lineDistance",new We(i,1))}else Wt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var bu=class extends os{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},tg=new Yt,Sf=new io,Yc=new Yn,jc=new H,cl=class extends Nn{constructor(t=new Ce,e=new bu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yc.copy(i.boundingSphere),Yc.applyMatrix4(s),Yc.radius+=r,t.ray.intersectsSphere(Yc)===!1)return;tg.copy(s).invert(),Sf.copy(t.ray).applyMatrix4(tg);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=h,v=f;p<v;p++){let m=c.getX(p);jc.fromBufferAttribute(d,m),eg(jc,m,l,s,t,e,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=h,v=f;p<v;p++)jc.fromBufferAttribute(d,p),eg(jc,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function eg(n,t,e,i,s,r,a){let o=Sf.distanceSqToPoint(n);if(o<e){let l=new H;Sf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ul=class extends Qn{constructor(t=[],e=Ps,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},jr=class extends Qn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ns=class extends Qn{constructor(t,e,i=Oi,s,r,a,o=Ke,l=Ke,c,u=is,d=1){if(u!==is&&u!==us)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $a(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},hl=class extends Ns{constructor(t,e=Oi,i=Ps,s,r,a=Ke,o=Ke,l,c=is){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},dl=class extends Qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ui=class n extends Ce{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(u,3)),this.setAttribute("uv",new We(d,2));function p(v,m,g,x,M,b,C,y,A,w,R){let T=b/A,D=C/w,P=b/2,E=C/2,I=y/2,L=A+1,O=w+1,U=0,G=0,F=new H;for(let X=0;X<O;X++){let at=X*D-E;for(let dt=0;dt<L;dt++){let Et=dt*T-P;F[v]=Et*x,F[m]=at*M,F[g]=I,c.push(F.x,F.y,F.z),F[v]=0,F[m]=0,F[g]=y>0?1:-1,u.push(F.x,F.y,F.z),d.push(dt/A),d.push(1-X/w),U+=1}}for(let X=0;X<w;X++)for(let at=0;at<A;at++){let dt=h+at+L*X,Et=h+at+L*(X+1),k=h+(at+1)+L*(X+1),V=h+(at+1)+L*X;l.push(dt,Et,V),l.push(Et,k,V),G+=6}o.addGroup(f,G,R),f+=G,h+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ls=class n extends Ce{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],p=0,v=[],m=i/2,g=0;x(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new We(d,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(f,2));function x(){let b=new H,C=new H,y=0,A=(e-t)/i;for(let w=0;w<=r;w++){let R=[],T=w/r,D=T*(e-t)+t;for(let P=0;P<=s;P++){let E=P/s,I=E*l+o,L=Math.sin(I),O=Math.cos(I);C.x=D*L,C.y=-T*i+m,C.z=D*O,d.push(C.x,C.y,C.z),b.set(L,A,O).normalize(),h.push(b.x,b.y,b.z),f.push(E,1-T),R.push(p++)}v.push(R)}for(let w=0;w<s;w++)for(let R=0;R<r;R++){let T=v[R][w],D=v[R+1][w],P=v[R+1][w+1],E=v[R][w+1];(t>0||R!==0)&&(u.push(T,D,E),y+=3),(e>0||R!==r-1)&&(u.push(D,P,E),y+=3)}c.addGroup(g,y,0),g+=y}function M(b){let C=p,y=new Gt,A=new H,w=0,R=b===!0?t:e,T=b===!0?1:-1;for(let P=1;P<=s;P++)d.push(0,m*T,0),h.push(0,T,0),f.push(.5,.5),p++;let D=p;for(let P=0;P<=s;P++){let I=P/s*l+o,L=Math.cos(I),O=Math.sin(I);A.x=R*O,A.y=m*T,A.z=R*L,d.push(A.x,A.y,A.z),h.push(0,T,0),y.x=L*.5+.5,y.y=O*.5*T+.5,f.push(y.x,y.y),p++}for(let P=0;P<s;P++){let E=C+P,I=D+P;b===!0?u.push(I,I+1,E):u.push(I+1,I,E),w+=3}c.addGroup(g,w,b===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var yn=class n extends Ce{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=t/o,h=e/l,f=[],p=[],v=[],m=[];for(let g=0;g<u;g++){let x=g*h-a;for(let M=0;M<c;M++){let b=M*d-r;p.push(b,-x,0),v.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let M=x+c*g,b=x+c*(g+1),C=x+1+c*(g+1),y=x+1+c*g;f.push(M,b,y),f.push(b,C,y)}this.setIndex(f),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(v,3)),this.setAttribute("uv",new We(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function sa(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(ng(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(ng(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Fn(n){let t={};for(let e=0;e<n.length;e++){let i=sa(n[e]);for(let s in i)t[s]=i[s]}return t}function ng(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function G1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function tp(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var Xg={clone:sa,merge:Fn},k1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Q1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ae=class extends os{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=k1,this.fragmentShader=Q1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=sa(t.uniforms),this.uniformsGroups=G1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ct().setHex(s.value);break;case"v2":this.uniforms[i].value=new Gt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new we().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Yt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},yu=class extends Ae{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var wu=class extends os{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Cu=class extends os{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Wa(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Zc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var sr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Su=class extends sr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yf,endingEnd:yf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case wf:r=t,o=2*e-i;break;case Cf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case wf:a=t,l=2*i-e;break;case Cf:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),v=p*p,m=v*p,g=-h*m+2*h*v-h*p,x=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*p+1,M=(-1-f)*m+(1.5+f)*v+.5*p,b=f*m-f*v;for(let C=0;C!==o;++C)r[C]=g*a[u+C]+x*a[c+C]+M*a[l+C]+b*a[d+C];return r}},_u=class extends sr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},Eu=class extends sr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Tu=class extends sr{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(i-e)/(s-e),v=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*p;return r}let h=o*2,f=t-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=f*h+p*2,x=d[g],M=d[g+1],b=t*h+p*2,C=u[b],y=u[b+1],A=J1(i,e,x,C,s);r[p]=Yg(A,v,M,y,m)}return r}};function Yg(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function V1(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function J1(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Yg(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=V1(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var si=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wa(e,this.TimeBufferType),this.values=Wa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Wa(t.times,Array),values:Wa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Zc(t.settings)&&(i.settings={inTangents:Wa(t.settings.inTangents,Array),outTangents:Wa(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Eu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _u(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Su(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Tu(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case jo:e=this.InterpolantFactoryMethodDiscrete;break;case du:e=this.InterpolantFactoryMethodLinear;break;case nu:e=this.InterpolantFactoryMethodSmooth;break;case bf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Wt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jo;case this.InterpolantFactoryMethodLinear:return du;case this.InterpolantFactoryMethodSmooth:return nu;case this.InterpolantFactoryMethodBezier:return bf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Zc(this.settings)&&(ig(this.settings.inTangents,t),ig(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Zc(this.settings)&&(sg(this.settings.inTangents,t),sg(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&x1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===nu,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,h=d-i,f=d+i;for(let p=0;p!==i;++p){let v=e[d+p];if(v!==e[h+p]||v!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,h=a*i;for(let f=0;f!==i;++f)e[h+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Zc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ig(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function sg(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}si.prototype.ValueTypeName="";si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=du;var rr=class extends si{constructor(t,e,i){super(t,e,i)}};rr.prototype.ValueTypeName="bool";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=jo;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bu=class extends si{constructor(t,e,i,s){super(t,e,i,s)}};Bu.prototype.ValueTypeName="color";var Ru=class extends si{constructor(t,e,i,s){super(t,e,i,s)}};Ru.prototype.ValueTypeName="number";var Iu=class extends sr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)ze.slerpFlat(r,0,a,c-o,a,c,l);return r}},fl=class extends si{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Iu(this.times,this.values,this.getValueSize(),t)}};fl.prototype.ValueTypeName="quaternion";fl.prototype.InterpolantFactoryMethodSmooth=void 0;var ar=class extends si{constructor(t,e,i){super(t,e,i)}};ar.prototype.ValueTypeName="string";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=jo;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Lu=class extends si{constructor(t,e,i,s){super(t,e,i,s)}};Lu.prototype.ValueTypeName="vector";var Du=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jg=new Du,Nu=class{constructor(t){this.manager=t!==void 0?t:jg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Nu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fu=class extends Nn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Mf=new Yt,rg=new H,ag=new H,Pu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ir,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;rg.setFromMatrixPosition(t.matrixWorld),e.position.copy(rg),ag.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ag),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Mf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Mf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ja||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Mf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},$c=new H,tu=new ze,ts=new H,Fs=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose($c,tu,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($c,tu,ts.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose($c,tu,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($c,tu,ts.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},tr=new H,og=new Gt,lg=new Gt,bn=class extends Fs{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fu*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qd*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fu*2*Math.atan(Math.tan(qd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(tr.x,tr.y).multiplyScalar(-t/tr.z),tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(tr.x,tr.y).multiplyScalar(-t/tr.z)}getViewSize(t,e){return this.getViewBounds(t,og,lg),e.subVectors(lg,og)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qd*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Zr=class extends Fs{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_f=class extends Pu{constructor(){super(new Zr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pl=class extends Fu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new _f}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ka=-90,qa=1,or=class extends Nn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(Ka,qa,t,e);s.layers=this.layers,this.add(s);let r=new bn(Ka,qa,t,e);r.layers=this.layers,this.add(r);let a=new bn(Ka,qa,t,e);a.layers=this.layers,this.add(a);let o=new bn(Ka,qa,t,e);o.layers=this.layers,this.add(o);let l=new bn(Ka,qa,t,e);l.layers=this.layers,this.add(l);let c=new bn(Ka,qa,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ja)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Uu=class extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ep="\\[\\]\\.:\\/",W1=new RegExp("["+ep+"]","g"),np="[^"+ep+"]",K1="[^"+ep.replace("\\.","")+"]",q1=/((?:WC+[\/:])*)/.source.replace("WC",np),X1=/(WCOD+)?/.source.replace("WCOD",K1),Y1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",np),j1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",np),Z1=new RegExp("^"+q1+X1+Y1+j1+"$"),$1=["material","materials","bones","map"],eu=["__proto__","constructor","prototype"],Ef=class{constructor(t,e,i){let s=i||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},He=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(W1,"")}static parseTrackName(t){let e=Z1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);$1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(eu.includes(i)||eu.includes(e.objectIndex)||eu.includes(s)||eu.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=Ef;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ME=new Float32Array(1);var Tf=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function ip(n,t,e,i){let s=tM(i);switch(e){case Kf:return n*t;case ku:return n*t/s.components*s.byteLength;case Qu:return n*t/s.components*s.byteLength;case ur:return n*t*2/s.components*s.byteLength;case Vu:return n*t*2/s.components*s.byteLength;case vl:return n*t*3/s.components*s.byteLength;case oi:return n*t*4/s.components*s.byteLength;case Ju:return n*t*4/s.components*s.byteLength;case xl:case Ml:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case bl:case yl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ku:case Xu:return Math.max(n,16)*Math.max(t,8)/4;case Wu:case qu:return Math.max(n,8)*Math.max(t,8)/2;case Yu:case ju:case $u:case th:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Zu:case wl:case eh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ih:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case sh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case rh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ah:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case oh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case lh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ch:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case uh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case hh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case dh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case fh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ph:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case mh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case gh:case Ah:case vh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case xh:case Mh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Cl:case bh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function tM(n){switch(n){case jn:case Vf:return{byteLength:1,components:1};case ao:case Jf:case Vn:return{byteLength:2,components:1};case zu:case Gu:return{byteLength:2,components:4};case Oi:case Hu:case ai:return{byteLength:4,components:1};case Wf:case Al:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function xA(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function sM(n){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let d=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let p=1;p<h.length;p++){let v=h[f],m=h[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,h[f]=m)}h.length=f+1;for(let p=0,v=h.length;p<v;p++){let m=h[p];n.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var rM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,aM=`#ifdef USE_ALPHAHASH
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
#endif`,oM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hM=`#ifdef USE_AOMAP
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
#endif`,dM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fM=`#ifdef USE_BATCHING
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
#endif`,pM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,AM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vM=`#ifdef USE_IRIDESCENCE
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
#endif`,xM=`#ifdef USE_BUMPMAP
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
#endif`,MM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,CM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,SM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_M=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,EM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,TM=`#define PI 3.141592653589793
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
} // validated`,BM=`vec3 transformedNormal = objectNormal;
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
#endif`,RM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,IM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,LM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,DM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,NM="gl_FragColor = linearToOutputTexel( gl_FragColor );",FM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,PM=`#ifdef USE_ENVMAP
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
#endif`,UM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,OM=`#ifdef USE_ENVMAP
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
#endif`,HM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zM=`#ifdef USE_ENVMAP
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
#endif`,GM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,QM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,VM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,JM=`#ifdef USE_GRADIENTMAP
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
}`,WM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,KM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,XM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,YM=`#ifdef USE_ANISOTROPY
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
#endif`,jM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ZM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$M=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,eb=`PhysicalMaterial material;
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
#endif`,nb=`uniform sampler2D dfgLUT;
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
}`,ib=`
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
#endif`,sb=`#if defined( RE_IndirectDiffuse )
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
#endif`,rb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ab=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ob=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ub=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,db=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pb=`#if defined( USE_POINTS_UV )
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
#endif`,mb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ab=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vb=`#if defined( USE_MORPHCOLORS )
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
#endif`,xb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mb=`#ifdef USE_MORPHTARGETS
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
#endif`,bb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_b=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Eb=`#ifdef USE_NORMALMAP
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
#endif`,Tb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ib=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Db=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ub=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ob=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qb=`float getShadowMask() {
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
}`,Vb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jb=`#ifdef USE_SKINNING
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
#endif`,Wb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kb=`#ifdef USE_SKINNING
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
#endif`,qb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zb=`#ifdef USE_TRANSMISSION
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
#endif`,$b=`#ifdef USE_TRANSMISSION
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
#endif`,ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ry=`uniform sampler2D t2D;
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
}`,ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oy=`uniform float backgroundBlurriness;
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
}`,ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uy=`#include <common>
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
}`,hy=`#if DEPTH_PACKING == 3200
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
}`,dy=`#define DISTANCE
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
}`,fy=`#define DISTANCE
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
}`,py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,my=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gy=`uniform float scale;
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
}`,Ay=`uniform vec3 diffuse;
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
}`,vy=`#include <common>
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
}`,xy=`uniform vec3 diffuse;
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
}`,My=`#define LAMBERT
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
}`,by=`#define LAMBERT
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
}`,yy=`#define MATCAP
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
}`,wy=`#define MATCAP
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
}`,Cy=`#define NORMAL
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
}`,Sy=`#define NORMAL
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
}`,_y=`#define PHONG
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
}`,Ey=`#define PHONG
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
}`,Ty=`#define STANDARD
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
}`,By=`#define STANDARD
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
}`,Ry=`#define TOON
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
}`,Iy=`#define TOON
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
}`,Ly=`uniform float size;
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
}`,Dy=`uniform vec3 diffuse;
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
}`,Ny=`#include <common>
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
}`,Fy=`uniform vec3 color;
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
}`,Py=`uniform float rotation;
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
}`,Uy=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:rM,alphahash_pars_fragment:aM,alphamap_fragment:oM,alphamap_pars_fragment:lM,alphatest_fragment:cM,alphatest_pars_fragment:uM,aomap_fragment:hM,aomap_pars_fragment:dM,batching_pars_vertex:fM,batching_vertex:pM,begin_vertex:mM,beginnormal_vertex:gM,bsdfs:AM,iridescence_fragment:vM,bumpmap_pars_fragment:xM,clipping_planes_fragment:MM,clipping_planes_pars_fragment:bM,clipping_planes_pars_vertex:yM,clipping_planes_vertex:wM,color_fragment:CM,color_pars_fragment:SM,color_pars_vertex:_M,color_vertex:EM,common:TM,defaultnormal_vertex:BM,displacementmap_pars_vertex:RM,displacementmap_vertex:IM,emissivemap_fragment:LM,emissivemap_pars_fragment:DM,colorspace_fragment:NM,colorspace_pars_fragment:FM,envmap_fragment:PM,envmap_common_pars_fragment:UM,envmap_pars_fragment:OM,envmap_pars_vertex:HM,envmap_physical_pars_fragment:YM,envmap_vertex:zM,fog_vertex:GM,fog_pars_vertex:kM,fog_fragment:QM,fog_pars_fragment:VM,gradientmap_pars_fragment:JM,lightmap_pars_fragment:WM,lights_lambert_fragment:KM,lights_lambert_pars_fragment:qM,lights_pars_begin:XM,lights_toon_fragment:jM,lights_toon_pars_fragment:ZM,lights_phong_fragment:$M,lights_phong_pars_fragment:tb,lights_physical_fragment:eb,lights_physical_pars_fragment:nb,lights_fragment_begin:ib,lights_fragment_maps:sb,lights_fragment_end:rb,lightprobes_pars_fragment:ab,logdepthbuf_fragment:ob,logdepthbuf_pars_fragment:lb,logdepthbuf_pars_vertex:cb,logdepthbuf_vertex:ub,map_fragment:hb,map_pars_fragment:db,map_particle_fragment:fb,map_particle_pars_fragment:pb,metalnessmap_fragment:mb,metalnessmap_pars_fragment:gb,morphinstance_vertex:Ab,morphcolor_vertex:vb,morphnormal_vertex:xb,morphtarget_pars_vertex:Mb,morphtarget_vertex:bb,normal_fragment_begin:yb,normal_fragment_maps:wb,normal_pars_fragment:Cb,normal_pars_vertex:Sb,normal_vertex:_b,normalmap_pars_fragment:Eb,clearcoat_normal_fragment_begin:Tb,clearcoat_normal_fragment_maps:Bb,clearcoat_pars_fragment:Rb,iridescence_pars_fragment:Ib,opaque_fragment:Lb,packing:Db,premultiplied_alpha_fragment:Nb,project_vertex:Fb,dithering_fragment:Pb,dithering_pars_fragment:Ub,roughnessmap_fragment:Ob,roughnessmap_pars_fragment:Hb,shadowmap_pars_fragment:zb,shadowmap_pars_vertex:Gb,shadowmap_vertex:kb,shadowmask_pars_fragment:Qb,skinbase_vertex:Vb,skinning_pars_vertex:Jb,skinning_vertex:Wb,skinnormal_vertex:Kb,specularmap_fragment:qb,specularmap_pars_fragment:Xb,tonemapping_fragment:Yb,tonemapping_pars_fragment:jb,transmission_fragment:Zb,transmission_pars_fragment:$b,uv_pars_fragment:ty,uv_pars_vertex:ey,uv_vertex:ny,worldpos_vertex:iy,background_vert:sy,background_frag:ry,backgroundCube_vert:ay,backgroundCube_frag:oy,cube_vert:ly,cube_frag:cy,depth_vert:uy,depth_frag:hy,distance_vert:dy,distance_frag:fy,equirect_vert:py,equirect_frag:my,linedashed_vert:gy,linedashed_frag:Ay,meshbasic_vert:vy,meshbasic_frag:xy,meshlambert_vert:My,meshlambert_frag:by,meshmatcap_vert:yy,meshmatcap_frag:wy,meshnormal_vert:Cy,meshnormal_frag:Sy,meshphong_vert:_y,meshphong_frag:Ey,meshphysical_vert:Ty,meshphysical_frag:By,meshtoon_vert:Ry,meshtoon_frag:Iy,points_vert:Ly,points_frag:Dy,shadow_vert:Ny,shadow_frag:Fy,sprite_vert:Py,sprite_frag:Uy},ra=class extends on{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ul(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ui(5,5,5),r=new Ae({name:"CubemapFromEquirect",uniforms:sa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:ta});r.uniforms.tEquirect.value=e;let a=new ne(s,r),o=e.minFilter;return e.minFilter===Us&&(e.minFilter=tn),new or(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},_h=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new or(1,10,null),this._boxMesh=new ne(new Ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ps||t.mapping===cr?(this._cubemapMaterial===null&&(this._cubemapMaterial=$g(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$g(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Eh(n,t,e){return new ra(n,{minFilter:Us,generateMipmaps:t,type:Vn,colorSpace:Zo,depthBuffer:e})}function co(n,t,e){return new Ae({name:n,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:vn,blending:ta,depthTest:!1,depthWrite:!1})}function Zg(n){return co(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $g(n){return co(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Oy=256,tA=256,Hy=512,ap=class{constructor(t){this._cubeMapGenerator=new _h(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(yh(6/r),16),Oy),o=Math.min(2*a,tA),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Eh(a,!1,!1),i.texture.minFilter=tn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=zy());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ps||t.mapping===cr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(yh(s),tA),Hy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Eh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function zy(){return co("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Tt={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},ds={basic:{uniforms:Fn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Fn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Fn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Fn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Fn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Fn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Fn([Tt.points,Tt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Fn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Fn([Tt.common,Tt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Fn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Fn([Tt.sprite,Tt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:Fn([Tt.common,Tt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:Fn([Tt.lights,Tt.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};ds.physical={uniforms:Fn([ds.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Ch={r:0,b:0,g:0},Gy=new Yt,MA=new Zt;MA.set(-1,0,0,0,1,0,0,0,1);function ky(n,t,e,i,s,r){let a=new Ct(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,p=null;function v(C){let y=C.isScene===!0?C.background:null;if(y&&y.isTexture){let A=y.mapping;(A===Ps||A===cr||A===ml||A===gl)&&C.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(C):y=t.get(y)}return y}function m(C){let y=C.background,A=f.get(C);A===void 0&&(A={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){A.texture.removeEventListener("dispose",A.onTextureDispose),A.texture=null,A.renderTarget.dispose(),A.renderTarget=null}},f.set(C,A));let w=C.backgroundBlurriness;if(A.texture!==y||A.version!==y.pmremVersion||A.blurriness!==w){let R=y.image;if(!(R&&(y.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new ap(n)),A.renderTarget=p.fromTexture(y,w,A.renderTarget),A.texture!==y&&(A.texture!==null&&A.texture.removeEventListener("dispose",A.onTextureDispose),y.addEventListener("dispose",A.onTextureDispose),A.texture=y),A.version=y.pmremVersion,A.blurriness=w}return A.renderTarget.texture}function g(C){let y=!1,A=v(C);A===null?M(a,o):A&&A.isColor&&(M(A,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(C,y){let A=v(y);A&&A.isCubeTexture?(c===void 0&&(c=new ne(new Ui(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:sa(ds.backgroundCube.uniforms),vertexShader:ds.backgroundCube.vertexShader,fragmentShader:ds.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=A,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Gy.makeRotationFromEuler(y.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(MA),c.material.toneMapped=fe.getTransfer(A.colorSpace)!==ye,(u!==A||d!==A.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,h=n.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new ne(new yn(2,2),new Ae({name:"BackgroundMaterial",uniforms:sa(ds.background.uniforms),vertexShader:ds.background.vertexShader,fragmentShader:ds.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=fe.getTransfer(A.colorSpace)!==ye,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=A,d=A.version,h=n.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function M(C,y){C.getRGB(Ch,tp(n)),e.buffers.color.setClear(Ch.r,Ch.g,Ch.b,y,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(C,y=1){a.set(C),o=y,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,M(a,o)},render:g,addToRenderList:x,dispose:b}}function Qy(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(D,P,E,I,L){let O=!1,U=d(D,I,E,P);r!==U&&(r=U,c(r.object)),O=f(D,I,E,L),O&&p(D,I,E,L),L!==null&&t.update(L,n.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,b(D,P,E,I),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function u(D){return n.deleteVertexArray(D)}function d(D,P,E,I){let L=I.wireframe===!0,O=i[P.id];O===void 0&&(O={},i[P.id]=O);let U=D.isInstancedMesh===!0?D.id:0,G=O[U];G===void 0&&(G={},O[U]=G);let F=G[E.id];F===void 0&&(F={},G[E.id]=F);let X=F[L];return X===void 0&&(X=h(l()),F[L]=X),X}function h(D){let P=[],E=[],I=[];for(let L=0;L<e;L++)P[L]=0,E[L]=0,I[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:E,attributeDivisors:I,object:D,attributes:{},index:null}}function f(D,P,E,I){let L=r.attributes,O=P.attributes,U=0,G=E.getAttributes();for(let F in G)if(G[F].location>=0){let at=L[F],dt=O[F];if(dt===void 0&&(F==="instanceMatrix"&&D.instanceMatrix&&(dt=D.instanceMatrix),F==="instanceColor"&&D.instanceColor&&(dt=D.instanceColor)),at===void 0||at.attribute!==dt||dt&&at.data!==dt.data)return!0;U++}return r.attributesNum!==U||r.index!==I}function p(D,P,E,I){let L={},O=P.attributes,U=0,G=E.getAttributes();for(let F in G)if(G[F].location>=0){let at=O[F];at===void 0&&(F==="instanceMatrix"&&D.instanceMatrix&&(at=D.instanceMatrix),F==="instanceColor"&&D.instanceColor&&(at=D.instanceColor));let dt={};dt.attribute=at,at&&at.data&&(dt.data=at.data),L[F]=dt,U++}r.attributes=L,r.attributesNum=U,r.index=I}function v(){let D=r.newAttributes;for(let P=0,E=D.length;P<E;P++)D[P]=0}function m(D){g(D,0)}function g(D,P){let E=r.newAttributes,I=r.enabledAttributes,L=r.attributeDivisors;E[D]=1,I[D]===0&&(n.enableVertexAttribArray(D),I[D]=1),L[D]!==P&&(n.vertexAttribDivisor(D,P),L[D]=P)}function x(){let D=r.newAttributes,P=r.enabledAttributes;for(let E=0,I=P.length;E<I;E++)P[E]!==D[E]&&(n.disableVertexAttribArray(E),P[E]=0)}function M(D,P,E,I,L,O,U){U===!0?n.vertexAttribIPointer(D,P,E,L,O):n.vertexAttribPointer(D,P,E,I,L,O)}function b(D,P,E,I){v();let L=I.attributes,O=E.getAttributes(),U=P.defaultAttributeValues;for(let G in O){let F=O[G];if(F.location>=0){let X=L[G];if(X===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(X=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(X=D.instanceColor)),X!==void 0){let at=X.normalized,dt=X.itemSize,Et=t.get(X);if(Et===void 0)continue;let k=Et.buffer,V=Et.type,j=Et.bytesPerElement,ot=V===n.INT||V===n.UNSIGNED_INT||X.gpuType===Hu;if(X.isInterleavedBufferAttribute){let tt=X.data,it=tt.isInterleavedBuffer===!0?tt.stride:tt.itemSize,pt=X.offset;if(tt.isInstancedInterleavedBuffer||tt.isInstancedBufferAttribute){for(let lt=0;lt<F.locationSize;lt++)g(F.location+lt,tt.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let lt=0;lt<F.locationSize;lt++)m(F.location+lt);n.bindBuffer(n.ARRAY_BUFFER,k);for(let lt=0;lt<F.locationSize;lt++)M(F.location+lt,dt/F.locationSize,V,at,it*j,(pt+dt/F.locationSize*lt)*j,ot)}else{if(X.isInstancedBufferAttribute){for(let tt=0;tt<F.locationSize;tt++)g(F.location+tt,X.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let tt=0;tt<F.locationSize;tt++)m(F.location+tt);n.bindBuffer(n.ARRAY_BUFFER,k);for(let tt=0;tt<F.locationSize;tt++)M(F.location+tt,dt/F.locationSize,V,at,dt*j,dt/F.locationSize*tt*j,ot)}}else if(U!==void 0){let at=U[G];if(at!==void 0)switch(at.length){case 2:n.vertexAttrib2fv(F.location,at);break;case 3:n.vertexAttrib3fv(F.location,at);break;case 4:n.vertexAttrib4fv(F.location,at);break;default:n.vertexAttrib1fv(F.location,at)}}}}x()}function C(){R();for(let D in i){let P=i[D];for(let E in P){let I=P[E];for(let L in I){let O=I[L];for(let U in O)u(O[U].object),delete O[U];delete I[L]}}delete i[D]}}function y(D){if(i[D.id]===void 0)return;let P=i[D.id];for(let E in P){let I=P[E];for(let L in I){let O=I[L];for(let U in O)u(O[U].object),delete O[U];delete I[L]}}delete i[D.id]}function A(D){for(let P in i){let E=i[P];for(let I in E){let L=E[I];if(L[D.id]===void 0)continue;let O=L[D.id];for(let U in O)u(O[U].object),delete O[U];delete L[D.id]}}}function w(D){for(let P in i){let E=i[P],I=D.isInstancedMesh===!0?D.id:0,L=E[I];if(L!==void 0){for(let O in L){let U=L[O];for(let G in U)u(U[G].object),delete U[G];delete L[O]}delete E[I],Object.keys(E).length===0&&delete i[P]}}}function R(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:T,dispose:C,releaseStatesOfGeometry:y,releaseStatesOfObject:w,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function Vy(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Jy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==oi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let w=A===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==jn&&A!==ai&&!w&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Wt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:b,maxSamples:C,samples:y}}function Wy(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Pi,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=n.get(d);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let x=r?0:i,M=x*4,b=g.clippingState||null;l.value=b,b=u(p,h,M,f);for(let C=0;C!==M;++C)b[C]=e[C];g.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,h,f,p){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=f+v*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,b=f;M!==v;++M,b+=4)a.copy(d[M]).applyMatrix4(x,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var eA=256,Ky=3,qy=20,bA=256,yA=16,Xy=3,Yy=new H,jy=new Ct,Th=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _h(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Yy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(jy));let m=new or(i,s,u);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(eA,yh(t))}_fromTexture(t,e){t.mapping===Ps||t.mapping===cr?this._setSize(t.image.length===0?eA:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Eh(t,!1,!1),i=Math.log2(t)-Ky;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Eh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Zy(),this._integrationMaterial=$y());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/yA);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Xy)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(bA*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=tw());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Zy(){return co("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bA}u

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
	`)}function $y(){return co("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yA}},`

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
	`)}function tw(){return co("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qy}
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
	`)}function ew(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===ml||f===gl)if(t.has(h)){let p=t.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let v=new ra(p.height);return v.fromEquirectangularTexture(n,h),t.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===ml||f===gl,v=f===Ps||f===cr;if(p||v){let m=e.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new Th(n)),m=p?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let x=h.image;return p&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new Th(n)),m=p?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===ml?h.mapping=Ps:f===gl&&(h.mapping=cr),h}function l(h){let f=0,p=6;for(let v=0;v<p;v++)h[v]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function nw(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ns("WebGLRenderer: "+i+" extension not supported."),s}}}function iw(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function u(p){let v=p.attributes;for(let m in v)t.update(v[m],n.ARRAY_BUFFER)}function d(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let x=v!==null?v.count:m.count-1,M=m.count>=65535?rl:sl,b=new M(Math.ceil(x/3)*6,1),C=b.array;if(v!==null){let A=v.array;g=v.version;for(let w=0,R=0;w<x;w+=3){let T=A[w+0],D=A[w+1],P=A[w+2];C[R++]=T,C[R++]=D,C[R++]=D,C[R++]=P,C[R++]=P,C[R++]=T}}else{g=m.version;for(let A=0,w=0;A<x;A+=3){let R=A+0,T=A+1,D=A+2;C[w++]=R,C[w++]=T,C[w++]=T,C[w++]=D,C[w++]=D,C[w++]=R}}b.version=g;let y=r.get(p);y&&t.remove(y),r.set(p,b)}function h(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function sw(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*a),e.update(h,i,1)}function c(d,h,f){f!==0&&(n.drawElementsInstanced(i,h,r,d*a,f),e.update(h,i,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,f);let v=0;for(let m=0;m<f;m++)v+=h[m];e.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function rw(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function aw(n,t,e){let i=new WeakMap,s=new we;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let R=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),v===!0&&(M=3);let b=o.attributes.position.count*M,C=1;b>t.maxTextureSize&&(C=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let y=new Float32Array(b*C*4*d),A=new nl(y,b,C,d);A.type=ai,A.needsUpdate=!0;let w=M*4;for(let T=0;T<d;T++){let D=m[T],P=g[T],E=x[T],I=b*C*4*T;for(let L=0;L<D.count;L++){let O=L*w;f===!0&&(s.fromBufferAttribute(D,L),y[I+O+0]=s.x,y[I+O+1]=s.y,y[I+O+2]=s.z,y[I+O+3]=0),p===!0&&(s.fromBufferAttribute(P,L),y[I+O+4]=s.x,y[I+O+5]=s.y,y[I+O+6]=s.z,y[I+O+7]=0),v===!0&&(s.fromBufferAttribute(E,L),y[I+O+8]=s.x,y[I+O+9]=s.y,y[I+O+10]=s.z,y[I+O+11]=E.itemSize===4?s.w:1)}}h={count:d,texture:A,size:new Gt(b,C)},i.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function ow(n,t,e,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var lw={[Ff]:"LINEAR_TONE_MAPPING",[Pf]:"REINHARD_TONE_MAPPING",[Uf]:"CINEON_TONE_MAPPING",[Of]:"ACES_FILMIC_TONE_MAPPING",[zf]:"AGX_TONE_MAPPING",[Gf]:"NEUTRAL_TONE_MAPPING",[Hf]:"CUSTOM_TONE_MAPPING"};function cw(n,t,e,i,s,r){let a=new on(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ce;u.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new We([0,2,0,0,2,0],2));let d=new yu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ne(u,d),f=new Zr(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,x=null,M=[],b=!1,C=performance.now();this.setSize=function(y,A){a.setSize(y,A),o!==null&&o.setSize(y,A),l!==null&&l.setSize(y,A);for(let w=0;w<M.length;w++){let R=M[w];R.setSize&&R.setSize(y,A)}},this.setEffects=function(y){M=y,b=M.length>0&&M[0].isRenderPass===!0;let A=a.width,w=a.height;M.length>0&&o===null&&(o=new on(A,w,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new on(A,w,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&M.some(T=>T.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Ns(A,w),r===!0&&(c.format=us,c.type=na)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let T=0;T<M.length;T++){let D=M[T];D.setSize&&D.setSize(A,w),R&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(y,A){if(m||y.toneMapping===vi&&M.length===0)return!1;if(x=A,A!==null){let w=A.width,R=A.height;(a.width!==w||a.height!==R)&&this.setSize(w,R)}return b===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=vi,!0},this.hasRenderPass=function(){return b},this.end=function(y){y.toneMapping=g,m=!0;let A=performance.now(),w=(A-C)/1e3;C=A;let R=a,T=o;for(let D=0;D<M.length;D++){let P=M[D];P.enabled!==!1&&(P.render(y,T,R,w),P.needsSwap!==!1&&(R=T,T=T===o?l:o))}if(p!==y.outputColorSpace||v!==y.toneMapping){p=y.outputColorSpace,v=y.toneMapping,d.defines={},fe.getTransfer(p)===ye&&(d.defines.SRGB_TRANSFER="");let D=lw[v];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,y.setRenderTarget(x),y.render(h,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var wA=new Qn,CA=new Ns(1,1),SA=new hl(1),_A=new nl,EA=new gu,TA=new ul,nA=[],iA=[],sA=new Float32Array(16),rA=new Float32Array(9),aA=new Float32Array(4);function uo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=nA[s];if(r===void 0&&(r=new Float32Array(s),nA[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function dn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function fn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Rh(n,t){let e=iA[t];e===void 0&&(e=new Int32Array(t),iA[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function uw(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function hw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;n.uniform2fv(this.addr,t),fn(e,t)}}function dw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(dn(e,t))return;n.uniform3fv(this.addr,t),fn(e,t)}}function fw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;n.uniform4fv(this.addr,t),fn(e,t)}}function pw(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(dn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,i))return;aA.set(i),n.uniformMatrix2fv(this.addr,!1,aA),fn(e,i)}}function mw(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(dn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,i))return;rA.set(i),n.uniformMatrix3fv(this.addr,!1,rA),fn(e,i)}}function gw(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(dn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,i))return;sA.set(i),n.uniformMatrix4fv(this.addr,!1,sA),fn(e,i)}}function Aw(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function vw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;n.uniform2iv(this.addr,t),fn(e,t)}}function xw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;n.uniform3iv(this.addr,t),fn(e,t)}}function Mw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;n.uniform4iv(this.addr,t),fn(e,t)}}function bw(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function yw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;n.uniform2uiv(this.addr,t),fn(e,t)}}function ww(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;n.uniform3uiv(this.addr,t),fn(e,t)}}function Cw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;n.uniform4uiv(this.addr,t),fn(e,t)}}function Ih(n){return n.version===0&&(n.compareFunction=jf,n.needsUpdate=!0),n}function Sw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ih(CA):r=wA,e.setTexture2D(t||r,s)}function _w(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||EA,s)}function Ew(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ih(SA):r=TA,e.setTextureCube(t||r,s)}function Tw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||_A,s)}function Bw(n){switch(n){case 5126:return uw;case 35664:return hw;case 35665:return dw;case 35666:return fw;case 35674:return pw;case 35675:return mw;case 35676:return gw;case 5124:case 35670:return Aw;case 35667:case 35671:return vw;case 35668:case 35672:return xw;case 35669:case 35673:return Mw;case 5125:return bw;case 36294:return yw;case 36295:return ww;case 36296:return Cw;case 35678:case 36198:case 36298:case 36306:case 35682:return Sw;case 35679:case 36299:case 36307:return _w;case 35680:case 36300:case 36308:case 36293:return Ew;case 36289:case 36303:case 36311:case 36292:return Tw}}function Rw(n,t){n.uniform1fv(this.addr,t)}function Iw(n,t){let e=uo(t,this.size,2);n.uniform2fv(this.addr,e)}function Lw(n,t){let e=uo(t,this.size,3);n.uniform3fv(this.addr,e)}function Dw(n,t){let e=uo(t,this.size,4);n.uniform4fv(this.addr,e)}function Nw(n,t){let e=uo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Fw(n,t){let e=uo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Pw(n,t){let e=uo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Uw(n,t){n.uniform1iv(this.addr,t)}function Ow(n,t){n.uniform2iv(this.addr,t)}function Hw(n,t){n.uniform3iv(this.addr,t)}function zw(n,t){n.uniform4iv(this.addr,t)}function Gw(n,t){n.uniform1uiv(this.addr,t)}function kw(n,t){n.uniform2uiv(this.addr,t)}function Qw(n,t){n.uniform3uiv(this.addr,t)}function Vw(n,t){n.uniform4uiv(this.addr,t)}function Jw(n,t,e){let i=this.cache,s=t.length,r=Rh(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ih(CA):a=wA;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Ww(n,t,e){let i=this.cache,s=t.length,r=Rh(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||EA,r[a])}function Kw(n,t,e){let i=this.cache,s=t.length,r=Rh(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Ih(SA):a=TA;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function qw(n,t,e){let i=this.cache,s=t.length,r=Rh(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||_A,r[a])}function Xw(n){switch(n){case 5126:return Rw;case 35664:return Iw;case 35665:return Lw;case 35666:return Dw;case 35674:return Nw;case 35675:return Fw;case 35676:return Pw;case 5124:case 35670:return Uw;case 35667:case 35671:return Ow;case 35668:case 35672:return Hw;case 35669:case 35673:return zw;case 5125:return Gw;case 36294:return kw;case 36295:return Qw;case 36296:return Vw;case 35678:case 36198:case 36298:case 36306:case 35682:return Jw;case 35679:case 36299:case 36307:return Ww;case 35680:case 36300:case 36308:case 36293:return Kw;case 36289:case 36303:case 36311:case 36292:return qw}}var op=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Bw(e.type)}},lp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xw(e.type)}},cp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},sp=/(\w+)(\])?(\[|\.)?/g;function oA(n,t){n.seq.push(t),n.map[t.id]=t}function Yw(n,t,e){let i=n.name,s=i.length;for(sp.lastIndex=0;;){let r=sp.exec(i),a=sp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){oA(e,c===void 0?new op(o,n,t):new lp(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new cp(o),oA(e,d)),e=d}}}var lo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Yw(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function lA(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var jw=37297,Zw=0;function $w(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var cA=new Zt;function tC(n){fe._getMatrix(cA,fe.workingColorSpace,n);let t=`mat3( ${cA.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(n)){case $o:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function uA(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+$w(n.getShaderSource(t),o)}else return r}function eC(n,t){let e=tC(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var nC={[Ff]:"Linear",[Pf]:"Reinhard",[Uf]:"Cineon",[Of]:"ACESFilmic",[zf]:"AgX",[Gf]:"Neutral",[Hf]:"Custom"};function iC(n,t){let e=nC[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Sh=new H;function sC(){fe.getLuminanceCoefficients(Sh);let n=Sh.x.toFixed(4),t=Sh.y.toFixed(4),e=Sh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rC(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_l).join(`
`)}function aC(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function oC(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function _l(n){return n!==""}function hA(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function dA(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lC=/^[ \t]*#include +<([\w\d./]+)>/gm;function up(n){return n.replace(lC,cC)}function cC(n,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return up(e)}var uC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fA(n){return n.replace(uC,hC)}function hC(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pA(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var dC={[$r]:"SHADOWMAP_TYPE_PCF",[ro]:"SHADOWMAP_TYPE_VSM"};function fC(n){return dC[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var pC={[cr]:"ENVMAP_MODE_REFRACTION"};function mC(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":pC[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var gC={[Nf]:"ENVMAP_BLENDING_MULTIPLY",[Rg]:"ENVMAP_BLENDING_MIX",[Ig]:"ENVMAP_BLENDING_ADD"};function AC(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":gC[n.combine]||"ENVMAP_BLENDING_NONE"}function vC(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=fC(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=mC(e),d=AC(e),h=rC(e),f=aC(r),p=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(_l).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(_l).join(`
`),m.length>0&&(m+=`
`)):(v=[pA(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_l).join(`
`),m=[pA(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?le.tonemapping_pars_fragment:"",e.toneMapping!==vi?iC("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,eC("linearToOutputTexel",e.outputColorSpace),sC(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_l).join(`
`)),a=up(a),a=hA(a,e),a=dA(a,e),o=up(o),o=hA(o,e),o=dA(o,e),a=fA(a),o=fA(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===$f?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$f?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+v+a,M=g+m+o,b=lA(s,s.VERTEX_SHADER,x),C=lA(s,s.FRAGMENT_SHADER,M);s.attachShader(p,b),s.attachShader(p,C),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(T){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",P=s.getShaderInfoLog(b)||"",E=s.getShaderInfoLog(C)||"",I=D.trim(),L=P.trim(),O=E.trim(),U=!0,G=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,b,C);else{let F=uA(s,b,"vertex"),X=uA(s,C,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+I+`
`+F+`
`+X)}else I!==""?Wt("WebGLProgram: Program Info Log:",I):(L===""||O==="")&&(G=!1);G&&(T.diagnostics={runnable:U,programLog:I,vertexShader:{log:L,prefix:v},fragmentShader:{log:O,prefix:m}})}s.deleteShader(b),s.deleteShader(C),A=new lo(s,p),w=oC(s,p)}let A;this.getUniforms=function(){return A===void 0&&y(this),A};let w;this.getAttributes=function(){return w===void 0&&y(this),w};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,jw)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zw++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=C,this}var xC=0,hp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new dp(t),e.set(t,i)),i}},dp=class{constructor(t){this.id=xC++,this.code=t,this.usedTimes=0}};function MC(n){return n===ur||n===wl||n===Cl}function bC(n,t,e,i,s,r){let a=new il,o=new hp,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(A){return l.add(A),A===0?"uv":`uv${A}`}function p(A,w,R,T,D,P){let E=T.fog,I=D.geometry,L=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?T.environment:null,O=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap,U=t.get(A.envMap||L,O),G=h[A.type],F=i.precision;A.precision!==null&&(F=i.getMaxPrecision(A.precision),F!==A.precision&&Wt("WebGLProgram.getParameters:",A.precision,"not supported, using",F,"instead."));let X=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,at=X!==void 0?X.length:0,dt=0;I.morphAttributes.position!==void 0&&(dt=1),I.morphAttributes.normal!==void 0&&(dt=2),I.morphAttributes.color!==void 0&&(dt=3);let Et,k,V,j;if(G){let _t=ds[G];Et=_t.vertexShader,k=_t.fragmentShader}else{Et=A.vertexShader,k=A.fragmentShader;let _t=o.getVertexShaderStage(A),oe=o.getFragmentShaderStage(A);o.update(A,_t,oe),V=_t.id,j=oe.id}let ot=n.getRenderTarget(),tt=n.state.buffers.depth.getReversed(),it=D.isInstancedMesh===!0,pt=D.isBatchedMesh===!0,lt=!!A.map,Ft=!!A.matcap,Qt=!!U,Ot=Qt&&U.isPMREMTexture===!0,Ue=!!A.aoMap,he=!!A.lightMap,En=!!A.bumpMap&&A.wireframe===!1,Te=!!A.normalMap,gn=!!A.displacementMap,$e=!!A.emissiveMap,Tn=!!A.metalnessMap,xn=!!A.roughnessMap,zn=A.anisotropy>0,Q=A.clearcoat>0,Bn=A.diffuseRoughness>0,Ve=A.dispersion>0,Je=A.retroreflectivity>0,xt=A.iridescence>0,cn=A.sheen>0,qt=A.transmission>0,te=zn&&!!A.anisotropyMap,B=Q&&!!A.clearcoatMap,S=Q&&!!A.clearcoatNormalMap,K=Q&&!!A.clearcoatRoughnessMap,ct=Bn&&!!A.diffuseRoughnessMap,rt=xt&&!!A.iridescenceMap,gt=xt&&!!A.iridescenceThicknessMap,Mt=cn&&!!A.sheenColorMap,nt=cn&&!!A.sheenRoughnessMap,st=!!A.specularMap,At=!!A.specularColorMap,It=!!A.specularIntensityMap,N=qt&&!!A.transmissionMap,et=qt&&!!A.thicknessMap,ut=!!A.gradientMap,mt=!!A.alphaMap,wt=A.alphaTest>0,St=!!A.alphaHash,Xt=!!A.extensions,ht=vi;A.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(ht=n.toneMapping);let re=Ot?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Ht={shaderID:G,shaderType:A.type,shaderName:A.name,vertexShader:Et,fragmentShader:k,defines:A.defines,customVertexShaderID:V,customFragmentShaderID:j,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:F,batching:pt,batchingColor:pt&&D._colorsTexture!==null,instancing:it,instancingColor:it&&D.instanceColor!==null,instancingMorph:it&&D.morphTexture!==null,outputColorSpace:ot===null?n.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!A.alphaToCoverage,map:lt,matcap:Ft,envMap:Qt,envMapMode:Qt&&U.mapping,envMapPMREM:Ot,envMapMaxLod:Ot?re.length-1:null,envMapSize:Ot?re[0].width:null,aoMap:Ue,lightMap:he,bumpMap:En,normalMap:Te,displacementMap:gn,emissiveMap:$e,normalMapObjectSpace:Te&&A.normalMapType===Ng,normalMapTangentSpace:Te&&A.normalMapType===qf,packedNormalMap:Te&&A.normalMapType===qf&&MC(A.normalMap.format),metalnessMap:Tn,roughnessMap:xn,anisotropy:zn,anisotropyMap:te,clearcoat:Q,clearcoatMap:B,clearcoatNormalMap:S,clearcoatRoughnessMap:K,diffuseRoughness:Bn,diffuseRoughnessMap:ct,dispersion:Ve,retroreflection:Je,iridescence:xt,iridescenceMap:rt,iridescenceThicknessMap:gt,sheen:cn,sheenColorMap:Mt,sheenRoughnessMap:nt,specularMap:st,specularColorMap:At,specularIntensityMap:It,transmission:qt,transmissionMap:N,thicknessMap:et,gradientMap:ut,opaque:A.transparent===!1&&A.blending===lr&&A.alphaToCoverage===!1,alphaMap:mt,alphaTest:wt,alphaHash:St,combine:A.combine,mapUv:lt&&f(A.map.channel),aoMapUv:Ue&&f(A.aoMap.channel),lightMapUv:he&&f(A.lightMap.channel),bumpMapUv:En&&f(A.bumpMap.channel),normalMapUv:Te&&f(A.normalMap.channel),displacementMapUv:gn&&f(A.displacementMap.channel),emissiveMapUv:$e&&f(A.emissiveMap.channel),metalnessMapUv:Tn&&f(A.metalnessMap.channel),roughnessMapUv:xn&&f(A.roughnessMap.channel),anisotropyMapUv:te&&f(A.anisotropyMap.channel),clearcoatMapUv:B&&f(A.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&f(A.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&f(A.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&f(A.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&f(A.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&f(A.sheenColorMap.channel),sheenRoughnessMapUv:nt&&f(A.sheenRoughnessMap.channel),specularMapUv:st&&f(A.specularMap.channel),specularColorMapUv:At&&f(A.specularColorMap.channel),specularIntensityMapUv:It&&f(A.specularIntensityMap.channel),transmissionMapUv:N&&f(A.transmissionMap.channel),thicknessMapUv:et&&f(A.thicknessMap.channel),alphaMapUv:mt&&f(A.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Te||zn),vertexNormals:!!I.attributes.normal,vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(lt||mt),fog:!!E,useFog:A.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:A.wireframe===!1&&(A.flatShading===!0||I.attributes.normal===void 0&&Te===!1&&(A.isMeshLambertMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isMeshPhysicalMaterial)),sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:tt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:dt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:A.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ht,decodeVideoTexture:lt&&A.map.isVideoTexture===!0&&fe.getTransfer(A.map.colorSpace)===ye,decodeVideoTextureEmissive:$e&&A.emissiveMap.isVideoTexture===!0&&fe.getTransfer(A.emissiveMap.colorSpace)===ye,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Ge,flipSided:A.side===vn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Xt&&A.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&A.extensions.multiDraw===!0||pt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function v(A){let w=[];if(A.shaderID?w.push(A.shaderID):(w.push(A.customVertexShaderID),w.push(A.customFragmentShaderID)),A.defines!==void 0)for(let R in A.defines)w.push(R),w.push(A.defines[R]);return A.isRawShaderMaterial===!1&&(m(w,A),g(w,A)),w.push(A.customProgramCacheKey),w.join()}function m(A,w){A.push(w.precision),A.push(w.outputColorSpace),A.push(w.envMapMode),A.push(w.envMapPMREM),A.push(w.envMapMaxLod),A.push(w.envMapSize),A.push(w.mapUv),A.push(w.alphaMapUv),A.push(w.lightMapUv),A.push(w.aoMapUv),A.push(w.bumpMapUv),A.push(w.normalMapUv),A.push(w.displacementMapUv),A.push(w.emissiveMapUv),A.push(w.metalnessMapUv),A.push(w.roughnessMapUv),A.push(w.anisotropyMapUv),A.push(w.clearcoatMapUv),A.push(w.clearcoatNormalMapUv),A.push(w.clearcoatRoughnessMapUv),A.push(w.diffuseRoughnessMapUv),A.push(w.iridescenceMapUv),A.push(w.iridescenceThicknessMapUv),A.push(w.sheenColorMapUv),A.push(w.sheenRoughnessMapUv),A.push(w.specularMapUv),A.push(w.specularColorMapUv),A.push(w.specularIntensityMapUv),A.push(w.transmissionMapUv),A.push(w.thicknessMapUv),A.push(w.combine),A.push(w.fogExp2),A.push(w.sizeAttenuation),A.push(w.morphTargetsCount),A.push(w.numSunLights),A.push(w.numDirLights),A.push(w.numPointLights),A.push(w.numSpotLights),A.push(w.numSpotLightMaps),A.push(w.numHemiLights),A.push(w.numRectAreaLights),A.push(w.numSunLightShadows),A.push(w.numDirLightShadows),A.push(w.numPointLightShadows),A.push(w.numSpotLightShadows),A.push(w.numSpotLightShadowsWithMaps),A.push(w.numLightProbeGrids),A.push(w.shadowMapType),A.push(w.toneMapping),A.push(w.numClippingPlanes),A.push(w.numClipIntersection),A.push(w.depthPacking)}function g(A,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),A.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),A.push(a.mask)}function x(A){let w=h[A.type],R;if(w){let T=ds[w];R=Xg.clone(T.uniforms)}else R=A.uniforms;return R}function M(A,w){let R=u.get(w);return R!==void 0?++R.usedTimes:(R=new vC(n,w,A,s),c.push(R),u.set(w,R)),R}function b(A){if(--A.usedTimes===0){let w=c.indexOf(A);c[w]=c[c.length-1],c.pop(),u.delete(A.cacheKey),A.destroy()}}function C(A){o.remove(A)}function y(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:M,releaseProgram:b,releaseShaderCache:C,programs:c,dispose:y}}function yC(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function wC(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function mA(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function gA(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,p,v,m,g){let x=n[t];return x===void 0?(x={id:h.id,object:h,geometry:f,material:p,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:g},n[t]=x):(x.id=h.id,x.object=h,x.geometry=f,x.material=p,x.materialVariant=a(h),x.groupOrder=v,x.renderOrder=h.renderOrder,x.z=m,x.group=g),t++,x}function l(h,f,p,v,m,g,x){x.reversedDepth===!0&&(m=-m);let M=o(h,f,p,v,m,g);p.transmission>0?i.push(M):p.transparent===!0?s.push(M):e.push(M)}function c(h,f,p,v,m,g){let x=o(h,f,p,v,m,g);p.transmission>0?i.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function u(h,f){e.length>1&&e.sort(h||wC),i.length>1&&i.sort(f||mA),s.length>1&&s.sort(f||mA)}function d(){for(let h=t,f=n.length;h<f;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function CC(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new gA,n.set(i,[a])):s>=r.length?(a=new gA,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function SC(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Ct};break;case"SpotLight":e={position:new H,direction:new H,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function _C(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var EC=0;function TC(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function BC(n){let t=new SC,e=_C(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new Yt,a=new Yt;function o(c){let u=0,d=0,h=0,f=0,p=0,v=0,m=0,g=0,x=0,M=0,b=0,C=0,y=0,A=0,w=0,R=0;c.sort(TC);for(let D=0,P=c.length;D<P;D++){let E=c[D],I=E.color,L=E.intensity,O=E.distance,U=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===ur?U=E.shadow.map.texture:U=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)u+=I.r*L,d+=I.g*L,h+=I.b*L;else if(E.isSunLight){let G=t.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let F=E.shadow,X=e.get(E);X.shadowIntensity=F.intensity,X.shadowBias=F.bias,X.shadowNormalBias=F.normalBias,X.shadowRadius=F.radius,X.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),i.sunShadow[p]=X,i.sunShadowMap[p]=U;let at=F.getViewportCount();for(let dt=0;dt<at;dt++)i.sunShadowMatrix[v+dt]=F.getMatrix(dt),i.sunShadowCascade[v+dt]=F._cascadeData[dt];v+=at,p++}i.sun[f]=G,f++}else if(E.isDirectionalLight){let G=t.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let F=E.shadow,X=e.get(E);X.shadowIntensity=F.intensity,X.shadowBias=F.bias,X.shadowNormalBias=F.normalBias,X.shadowRadius=F.radius,X.shadowMapSize=F.mapSize,i.directionalShadow[m]=X,i.directionalShadowMap[m]=U,i.directionalShadowMatrix[m]=E.shadow.matrix,C++}i.directional[m]=G,m++}else if(E.isSpotLight){let G=t.get(E);G.position.setFromMatrixPosition(E.matrixWorld),G.color.copy(I).multiplyScalar(L),G.distance=O,G.coneCos=Math.cos(E.angle),G.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),G.decay=E.decay,i.spot[x]=G;let F=E.shadow;if(E.map&&(i.spotLightMap[w]=E.map,w++,F.updateMatrices(E),E.castShadow&&R++),i.spotLightMatrix[x]=F.matrix,E.castShadow){let X=e.get(E);X.shadowIntensity=F.intensity,X.shadowBias=F.bias,X.shadowNormalBias=F.normalBias,X.shadowRadius=F.radius,X.shadowMapSize=F.mapSize,i.spotShadow[x]=X,i.spotShadowMap[x]=U,A++}x++}else if(E.isRectAreaLight){let G=t.get(E);G.color.copy(I).multiplyScalar(L),G.halfWidth.set(E.width*.5,0,0),G.halfHeight.set(0,E.height*.5,0),i.rectArea[M]=G,M++}else if(E.isPointLight){let G=t.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity),G.distance=E.distance,G.decay=E.decay,E.castShadow){let F=E.shadow,X=e.get(E);X.shadowIntensity=F.intensity,X.shadowBias=F.bias,X.shadowNormalBias=F.normalBias,X.shadowRadius=F.radius,X.shadowMapSize=F.mapSize,X.shadowCameraNear=F.camera.near,X.shadowCameraFar=F.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=U,i.pointShadowMatrix[g]=E.shadow.matrix,y++}i.point[g]=G,g++}else if(E.isHemisphereLight){let G=t.get(E);G.skyColor.copy(E.color).multiplyScalar(L),G.groundColor.copy(E.groundColor).multiplyScalar(L),i.hemi[b]=G,b++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let T=i.hash;(T.sunLength!==f||T.directionalLength!==m||T.pointLength!==g||T.spotLength!==x||T.rectAreaLength!==M||T.hemiLength!==b||T.numSunShadows!==p||T.numDirectionalShadows!==C||T.numPointShadows!==y||T.numSpotShadows!==A||T.numSpotMaps!==w)&&(i.sun.length=f,i.directional.length=m,i.spot.length=x,i.rectArea.length=M,i.point.length=g,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=A,i.spotShadowMap.length=A,i.spotLightMatrix.length=A+w-R,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=R,T.sunLength=f,T.directionalLength=m,T.pointLength=g,T.spotLength=x,T.rectAreaLength=M,T.hemiLength=b,T.numSunShadows=p,T.numDirectionalShadows=C,T.numPointShadows=y,T.numSpotShadows=A,T.numSpotMaps=w,i.version=EC++)}function l(c,u){let d=0,h=0,f=0,p=0,v=0,m=0,g=u.matrixWorldInverse;for(let x=0,M=c.length;x<M;x++){let b=c[x];if(b.isSunLight){let C=i.sun[d];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(g),d++}else if(b.isDirectionalLight){let C=i.directional[h];C.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),h++}else if(b.isSpotLight){let C=i.spot[p];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let C=i.rectArea[v];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(b.width*.5,0,0),C.halfHeight.set(0,b.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let C=i.point[f];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let C=i.hemi[m];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function AA(n){let t=new BC(n),e=[],i=[],s=[];function r(d){u.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function RC(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new AA(n),t.set(s,[o])):r>=a.length?(o=new AA(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var IC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,LC=`uniform sampler2D shadow_pass;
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
}`,DC=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],NC=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],vA=new Yt,Sl=new H,rp=new H;function FC(n,t,e){let i=new ir,s=new Gt,r=new Gt,a=new we,o=new wu,l=new Cu,c={},u=e.maxTextureSize,d={[cs]:vn,[vn]:cs,[Ge]:Ge},h=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:IC,fragmentShader:LC}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ce;p.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ne(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$r;let g=this.type;this.render=function(y,A,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===hg&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$r);let R=n.getRenderTarget(),T=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),P=n.state;P.setBlending(ta),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let E=g!==this.type;E&&A.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(L=>L.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,L=y.length;I<L;I++){let O=y[I],U=O.shadow;if(U===void 0){Wt("WebGLShadowMap:",O,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let G=U.getFrameExtents();s.multiply(G),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/G.x),s.x=r.x*G.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/G.y),s.y=r.y*G.y,U.mapSize.y=r.y));let F=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=F,U.map===null||E===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===ro){if(O.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new on(s.x,s.y,{format:ur,type:Vn,minFilter:tn,magFilter:tn,generateMipmaps:!1}),U.map.texture.name=O.name+".shadowMap",U.map.depthTexture=new Ns(s.x,s.y,ai),U.map.depthTexture.name=O.name+".shadowMapDepth",U.map.depthTexture.format=is,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ke,U.map.depthTexture.magFilter=Ke}else O.isPointLight?(U.map=new ra(s.x),U.map.depthTexture=new hl(s.x,Oi)):(U.map=new on(s.x,s.y),U.map.depthTexture=new Ns(s.x,s.y,Oi)),U.map.depthTexture.name=O.name+".shadowMap",U.map.depthTexture.format=is,this.type===$r?(U.map.depthTexture.compareFunction=F?Yf:Xf,U.map.depthTexture.minFilter=tn,U.map.depthTexture.magFilter=tn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ke,U.map.depthTexture.magFilter=Ke);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let X=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();O.isPointLight!==!0&&U.updateMatrices(O,w);let at=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:w.layers;for(let dt=0;dt<X;dt++){let Et=U.getCamera(dt);if(O.isPointLight){let k=U.camera,V=U.matrix,j=O.distance||k.far;j!==k.far&&(k.far=j,k.updateProjectionMatrix()),Sl.setFromMatrixPosition(O.matrixWorld),k.position.copy(Sl),rp.copy(k.position),rp.add(DC[dt]),k.up.copy(NC[dt]),k.lookAt(rp),k.updateMatrixWorld(),V.makeTranslation(-Sl.x,-Sl.y,-Sl.z),vA.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),U._frustum.setFromProjectionMatrix(vA,k.coordinateSystem,k.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,dt),n.clear();else{dt===0&&(n.setRenderTarget(U.map),n.clear());let k=U.getViewport(dt);a.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),P.viewport(a)}i=U.getFrustum(dt),b(A,w,Et,O,at,this.type)}U.isPointLightShadow!==!0&&this.type===ro&&x(U,w),U.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(R,T,D)};function x(y,A){let w=t.update(v);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new on(s.x,s.y,{format:ur,type:Vn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),h.uniforms.shadow_pass.value=y.map.depthTexture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(A,null,w,h,v,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(A,null,w,f,v,null)}function M(y,A,w,R){let T=null,D=w.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(D!==void 0)T=D;else if(T=w.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let P=T.uuid,E=A.uuid,I=c[P];I===void 0&&(I={},c[P]=I);let L=I[E];L===void 0&&(L=T.clone(),I[E]=L,A.addEventListener("dispose",C)),T=L}if(T.visible=A.visible,T.wireframe=A.wireframe,R===ro?T.side=A.shadowSide!==null?A.shadowSide:A.side:T.side=A.shadowSide!==null?A.shadowSide:d[A.side],T.alphaMap=A.alphaMap,T.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,T.map=A.map,T.clipShadows=A.clipShadows,T.clippingPlanes=A.clippingPlanes,T.clipIntersection=A.clipIntersection,T.displacementMap=A.displacementMap,T.displacementScale=A.displacementScale,T.displacementBias=A.displacementBias,T.wireframeLinewidth=A.wireframeLinewidth,T.linewidth=A.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let P=n.properties.get(T);P.light=w}return T}function b(y,A,w,R,T,D){if(y.visible===!1)return;if(y.layers.test(T)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&D===ro)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,y.matrixWorld);let I=t.update(y),L=y.material;if(Array.isArray(L)){let O=I.groups;for(let U=0,G=O.length;U<G;U++){let F=O[U],X=L[F.materialIndex];if(X&&X.visible){let at=M(y,X,R,D);y.onBeforeShadow(n,y,A,w,I,at,F),n.renderBufferDirect(w,null,I,at,y,F),y.onAfterShadow(n,y,A,w,I,at,F)}}}else if(L.visible){let O=M(y,L,R,D);y.onBeforeShadow(n,y,A,w,I,O,null),n.renderBufferDirect(w,null,I,O,y,null),y.onAfterShadow(n,y,A,w,I,O,null)}}let E=y.children;for(let I=0,L=E.length;I<L;I++)b(E[I],A,w,R,T,D)}function C(y){y.target.removeEventListener("dispose",C);for(let w in c){let R=c[w],T=y.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function PC(n,t){function e(){let N=!1,et=new we,ut=null,mt=new we(0,0,0,0);return{setMask:function(wt){ut!==wt&&!N&&(n.colorMask(wt,wt,wt,wt),ut=wt)},setLocked:function(wt){N=wt},setClear:function(wt,St,Xt,ht,re){re===!0&&(wt*=ht,St*=ht,Xt*=ht),et.set(wt,St,Xt,ht),mt.equals(et)===!1&&(n.clearColor(wt,St,Xt,ht),mt.copy(et))},reset:function(){N=!1,ut=null,mt.set(-1,0,0,0)}}}function i(){let N=!1,et=!1,ut=null,mt=null,wt=null;return{setReversed:function(St){if(et!==St){let Xt=t.get("EXT_clip_control");St?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),et=St;let ht=wt;wt=null,this.setClear(ht)}},getReversed:function(){return et},setTest:function(St){St?tt(n.DEPTH_TEST):it(n.DEPTH_TEST)},setMask:function(St){ut!==St&&!N&&(n.depthMask(St),ut=St)},setFunc:function(St){if(et&&(St=Vg[St]),mt!==St){switch(St){case su:n.depthFunc(n.NEVER);break;case ru:n.depthFunc(n.ALWAYS);break;case au:n.depthFunc(n.LESS);break;case er:n.depthFunc(n.LEQUAL);break;case ou:n.depthFunc(n.EQUAL);break;case lu:n.depthFunc(n.GEQUAL);break;case cu:n.depthFunc(n.GREATER);break;case uu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}mt=St}},setLocked:function(St){N=St},setClear:function(St){wt!==St&&(wt=St,et&&(St=1-St),n.clearDepth(St))},reset:function(){N=!1,ut=null,mt=null,wt=null,et=!1}}}function s(){let N=!1,et=null,ut=null,mt=null,wt=null,St=null,Xt=null,ht=null,re=null;return{setTest:function(Ht){N||(Ht?tt(n.STENCIL_TEST):it(n.STENCIL_TEST))},setMask:function(Ht){et!==Ht&&!N&&(n.stencilMask(Ht),et=Ht)},setFunc:function(Ht,_t,oe){(ut!==Ht||mt!==_t||wt!==oe)&&(n.stencilFunc(Ht,_t,oe),ut=Ht,mt=_t,wt=oe)},setOp:function(Ht,_t,oe){(St!==Ht||Xt!==_t||ht!==oe)&&(n.stencilOp(Ht,_t,oe),St=Ht,Xt=_t,ht=oe)},setLocked:function(Ht){N=Ht},setClear:function(Ht){re!==Ht&&(n.clearStencil(Ht),re=Ht)},reset:function(){N=!1,et=null,ut=null,mt=null,wt=null,St=null,Xt=null,ht=null,re=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],v=null,m=!1,g=null,x=null,M=null,b=null,C=null,y=null,A=null,w=new Ct(0,0,0),R=0,T=!1,D=null,P=null,E=null,I=null,L=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,G=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(F)[1]),U=G>=1):F.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),U=G>=2);let X=null,at={},dt=n.getParameter(n.SCISSOR_BOX),Et=n.getParameter(n.VIEWPORT),k=new we().fromArray(dt),V=new we().fromArray(Et);function j(N,et,ut,mt){let wt=new Uint8Array(4),St=n.createTexture();n.bindTexture(N,St),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xt=0;Xt<ut;Xt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(et,0,n.RGBA,1,1,mt,0,n.RGBA,n.UNSIGNED_BYTE,wt):n.texImage2D(et+Xt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,wt);return St}let ot={};ot[n.TEXTURE_2D]=j(n.TEXTURE_2D,n.TEXTURE_2D,1),ot[n.TEXTURE_CUBE_MAP]=j(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[n.TEXTURE_2D_ARRAY]=j(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ot[n.TEXTURE_3D]=j(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),tt(n.DEPTH_TEST),a.setFunc(er),Te(!1),gn(Bf),tt(n.CULL_FACE),he(ta);function tt(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function it(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function pt(N,et){return N===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===et&&h[n.READ_FRAMEBUFFER]===et?!1:(n.bindFramebuffer(n.FRAMEBUFFER,et),h[n.DRAW_FRAMEBUFFER]=et,h[n.READ_FRAMEBUFFER]=et,!0):h[N]===et?!1:(n.bindFramebuffer(N,et),h[N]=et,!0)}function lt(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),h[N]||null}function Ft(N,et){let ut=p,mt=!1;if(N){ut=f.get(et),ut===void 0&&(ut=[],f.set(et,ut));let wt=N.textures;if(ut.length!==wt.length||ut[0]!==n.COLOR_ATTACHMENT0){for(let St=0,Xt=wt.length;St<Xt;St++)ut[St]=n.COLOR_ATTACHMENT0+St;ut.length=wt.length,mt=!0}}else ut[0]!==n.BACK&&(ut[0]=n.BACK,mt=!0);mt&&n.drawBuffers(ut)}function Qt(N){return v!==N?(n.useProgram(N),v=N,!0):!1}let Ot={[ea]:n.FUNC_ADD,[fg]:n.FUNC_SUBTRACT,[pg]:n.FUNC_REVERSE_SUBTRACT};Ot[mg]=n.MIN,Ot[gg]=n.MAX;let Ue={[Ag]:n.ZERO,[vg]:n.ONE,[xg]:n.SRC_COLOR,[Lf]:n.SRC_ALPHA,[Sg]:n.SRC_ALPHA_SATURATE,[wg]:n.DST_COLOR,[bg]:n.DST_ALPHA,[Mg]:n.ONE_MINUS_SRC_COLOR,[Df]:n.ONE_MINUS_SRC_ALPHA,[Cg]:n.ONE_MINUS_DST_COLOR,[yg]:n.ONE_MINUS_DST_ALPHA,[_g]:n.CONSTANT_COLOR,[Eg]:n.ONE_MINUS_CONSTANT_COLOR,[Tg]:n.CONSTANT_ALPHA,[Bg]:n.ONE_MINUS_CONSTANT_ALPHA};function he(N,et,ut,mt,wt,St,Xt,ht,re,Ht){if(N===ta){m===!0&&(it(n.BLEND),m=!1);return}if(m===!1&&(tt(n.BLEND),m=!0),N!==dg){if(N!==g||Ht!==T){if((x!==ea||C!==ea)&&(n.blendEquation(n.FUNC_ADD),x=ea,C=ea),Ht)switch(N){case lr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ri:n.blendFunc(n.ONE,n.ONE);break;case Rf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case If:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Jt("WebGLState: Invalid blending: ",N);break}else switch(N){case lr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ri:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Rf:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case If:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",N);break}M=null,b=null,y=null,A=null,w.set(0,0,0),R=0,g=N,T=Ht}return}wt=wt||et,St=St||ut,Xt=Xt||mt,(et!==x||wt!==C)&&(n.blendEquationSeparate(Ot[et],Ot[wt]),x=et,C=wt),(ut!==M||mt!==b||St!==y||Xt!==A)&&(n.blendFuncSeparate(Ue[ut],Ue[mt],Ue[St],Ue[Xt]),M=ut,b=mt,y=St,A=Xt),(ht.equals(w)===!1||re!==R)&&(n.blendColor(ht.r,ht.g,ht.b,re),w.copy(ht),R=re),g=N,T=!1}function En(N,et){N.side===Ge?it(n.CULL_FACE):tt(n.CULL_FACE);let ut=N.side===vn;et&&(ut=!ut),Te(ut),N.blending===lr&&N.transparent===!1?he(ta):he(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let mt=N.stencilWrite;o.setTest(mt),mt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Tn(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):it(n.SAMPLE_ALPHA_TO_COVERAGE)}function Te(N){D!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),D=N)}function gn(N){N!==cg?(tt(n.CULL_FACE),N!==P&&(N===Bf?n.cullFace(n.BACK):N===ug?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):it(n.CULL_FACE),P=N}function $e(N){N!==E&&(U&&n.lineWidth(N),E=N)}function Tn(N,et,ut){N?(tt(n.POLYGON_OFFSET_FILL),(I!==et||L!==ut)&&(I=et,L=ut,a.getReversed()&&(et=-et,ut=-ut),n.polygonOffset(et,ut))):it(n.POLYGON_OFFSET_FILL)}function xn(N){N?tt(n.SCISSOR_TEST):it(n.SCISSOR_TEST)}function zn(N){N===void 0&&(N=n.TEXTURE0+O-1),X!==N&&(n.activeTexture(N),X=N)}function Q(N,et,ut){ut===void 0&&(X===null?ut=n.TEXTURE0+O-1:ut=X);let mt=at[ut];mt===void 0&&(mt={type:void 0,texture:void 0},at[ut]=mt),(mt.type!==N||mt.texture!==et)&&(X!==ut&&(n.activeTexture(ut),X=ut),n.bindTexture(N,et||ot[N]),mt.type=N,mt.texture=et)}function Bn(){let N=at[X];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ve(){try{n.compressedTexImage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function Je(){try{n.compressedTexImage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function xt(){try{n.texSubImage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function cn(){try{n.texSubImage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function qt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function te(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function B(){try{n.texStorage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function S(){try{n.texStorage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function K(){try{n.texImage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function ct(){try{n.texImage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function rt(N){return d[N]!==void 0?d[N]:n.getParameter(N)}function gt(N,et){d[N]!==et&&(n.pixelStorei(N,et),d[N]=et)}function Mt(N){k.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),k.copy(N))}function nt(N){V.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),V.copy(N))}function st(N,et){let ut=c.get(et);ut===void 0&&(ut=new WeakMap,c.set(et,ut));let mt=ut.get(N);mt===void 0&&(mt=n.getUniformBlockIndex(et,N.name),n.uniformBlockBinding(et,mt,mt),ut.set(N,mt))}function At(N,et,ut){let wt=c.get(et).get(N);l[wt]!==ut&&(n.bindBufferBase(n.UNIFORM_BUFFER,wt,ut),l[wt]=ut)}function It(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},X=null,at={},h={},l={},f=new WeakMap,p=[],v=null,m=!1,g=null,x=null,M=null,b=null,C=null,y=null,A=null,w=new Ct(0,0,0),R=0,T=!1,D=null,P=null,E=null,I=null,L=null,k.set(0,0,n.canvas.width,n.canvas.height),V.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:tt,disable:it,bindFramebuffer:pt,getBoundFramebuffer:lt,drawBuffers:Ft,useProgram:Qt,setBlending:he,setMaterial:En,setFlipSided:Te,setCullFace:gn,setLineWidth:$e,setPolygonOffset:Tn,setScissorTest:xn,activeTexture:zn,bindTexture:Q,unbindTexture:Bn,compressedTexImage2D:Ve,compressedTexImage3D:Je,texImage2D:K,texImage3D:ct,pixelStorei:gt,getParameter:rt,updateUBOMapping:st,uniformBlockBinding:At,texStorage2D:B,texStorage3D:S,texSubImage2D:xt,texSubImage3D:cn,compressedTexSubImage2D:qt,compressedTexSubImage3D:te,scissor:Mt,viewport:nt,reset:It}}function UC(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Gt,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,v=new FinalizationRegistry(B=>p.delete(B)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(B,S){return m?new OffscreenCanvas(B,S):tl("canvas")}function x(B,S,K){let ct=1,rt=te(B);if((rt.width>K||rt.height>K)&&(ct=K/Math.max(rt.width,rt.height)),ct<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let gt=Math.floor(ct*rt.width),Mt=Math.floor(ct*rt.height);h===void 0&&(h=g(gt,Mt));let nt=S?g(gt,Mt):h;return nt.width=gt,nt.height=Mt,nt.getContext("2d").drawImage(B,0,0,gt,Mt),Wt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+gt+"x"+Mt+")."),nt}else return"data"in B&&Wt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),B;return B}function M(B){return B.type===ai&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:B.generateMipmaps}function b(B){n.generateMipmap(B)}function C(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(B,S,K,ct,rt,gt=!1){if(B!==null){if(n[B]!==void 0)return n[B];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Mt;ct&&(Mt=t.get("EXT_texture_norm16"),Mt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=S;if(S===n.RED&&(K===n.FLOAT&&(nt=n.R32F),K===n.HALF_FLOAT&&(nt=n.R16F),K===n.UNSIGNED_BYTE&&(nt=n.R8),K===n.UNSIGNED_SHORT&&Mt&&(nt=Mt.R16_EXT),K===n.SHORT&&Mt&&(nt=Mt.R16_SNORM_EXT)),S===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(nt=n.R8UI),K===n.UNSIGNED_SHORT&&(nt=n.R16UI),K===n.UNSIGNED_INT&&(nt=n.R32UI),K===n.BYTE&&(nt=n.R8I),K===n.SHORT&&(nt=n.R16I),K===n.INT&&(nt=n.R32I)),S===n.RG&&(K===n.FLOAT&&(nt=n.RG32F),K===n.HALF_FLOAT&&(nt=n.RG16F),K===n.UNSIGNED_BYTE&&(nt=n.RG8),K===n.UNSIGNED_SHORT&&Mt&&(nt=Mt.RG16_EXT),K===n.SHORT&&Mt&&(nt=Mt.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(nt=n.RG8UI),K===n.UNSIGNED_SHORT&&(nt=n.RG16UI),K===n.UNSIGNED_INT&&(nt=n.RG32UI),K===n.BYTE&&(nt=n.RG8I),K===n.SHORT&&(nt=n.RG16I),K===n.INT&&(nt=n.RG32I)),S===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),K===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),K===n.UNSIGNED_INT&&(nt=n.RGB32UI),K===n.BYTE&&(nt=n.RGB8I),K===n.SHORT&&(nt=n.RGB16I),K===n.INT&&(nt=n.RGB32I)),S===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),K===n.UNSIGNED_INT&&(nt=n.RGBA32UI),K===n.BYTE&&(nt=n.RGBA8I),K===n.SHORT&&(nt=n.RGBA16I),K===n.INT&&(nt=n.RGBA32I)),S===n.RGB&&(K===n.UNSIGNED_SHORT&&Mt&&(nt=Mt.RGB16_EXT),K===n.SHORT&&Mt&&(nt=Mt.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(nt=n.R11F_G11F_B10F)),S===n.RGBA){let st=gt?$o:fe.getTransfer(rt);K===n.FLOAT&&(nt=n.RGBA32F),K===n.HALF_FLOAT&&(nt=n.RGBA16F),K===n.UNSIGNED_BYTE&&(nt=st===ye?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&Mt&&(nt=Mt.RGBA16_EXT),K===n.SHORT&&Mt&&(nt=Mt.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function A(B,S){let K;return B?S===null||S===Oi||S===na?K=n.DEPTH24_STENCIL8:S===ai?K=n.DEPTH32F_STENCIL8:S===ao&&(K=n.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Oi||S===na?K=n.DEPTH_COMPONENT24:S===ai?K=n.DEPTH_COMPONENT32F:S===ao&&(K=n.DEPTH_COMPONENT16),K}function w(B,S){return M(B)===!0||B.isFramebufferTexture&&B.minFilter!==Ke&&B.minFilter!==tn?Math.log2(Math.max(S.width,S.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?S.mipmaps.length:1}function R(B){let S=new WeakRef(B);i.get(B).__ref=S,p.add(S),v.register(B,S,S)}function T(B){let S=i.get(B).__ref;S!==void 0&&(p.delete(S),v.unregister(S))}function D(B){E(B.target)}function P(B){I(B.target)}function E(B){B.removeEventListener("dispose",D),T(B),O(B),B.isVideoTexture&&u.delete(B),B.isHTMLTexture&&d.delete(B)}function I(B){B.removeEventListener("dispose",P),T(B),G(B)}function L(){for(let B of p){let S=B.deref();S!==void 0&&(S.isRenderTarget===!0?I(S):E(S))}p.clear(),d.clear()}function O(B){let S=i.get(B);if(S.__webglInit===void 0)return;let K=B.source,ct=f.get(K);if(ct){let rt=ct[S.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&U(B),Object.keys(ct).length===0&&f.delete(K)}i.remove(B)}function U(B){let S=i.get(B);n.deleteTexture(S.__webglTexture);let K=B.source,ct=f.get(K);delete ct[S.__cacheKey],a.memory.textures--}function G(B){let S=i.get(B);S.__depthDisposeCallback&&S.__depthDisposeCallback();let K=B.depthTexture;if(K&&K.renderTarget===B&&E(K),B.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(S.__webglFramebuffer[rt]))for(let gt=0;gt<S.__webglFramebuffer[rt].length;gt++)n.deleteFramebuffer(S.__webglFramebuffer[rt][gt]);else n.deleteFramebuffer(S.__webglFramebuffer[rt]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[rt])}else{if(Array.isArray(S.__webglFramebuffer))for(let rt=0;rt<S.__webglFramebuffer.length;rt++)n.deleteFramebuffer(S.__webglFramebuffer[rt]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let rt=0;rt<S.__webglColorRenderbuffer.length;rt++)S.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[rt]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ct=B.textures;for(let rt=0,gt=ct.length;rt<gt;rt++){let Mt=i.get(ct[rt]);Mt.__webglTexture&&(n.deleteTexture(Mt.__webglTexture),a.memory.textures--),i.remove(ct[rt])}i.remove(B)}let F=0;function X(){F=0}function at(){return F}function dt(B){F=B}function Et(){let B=F;return B>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,B}function k(B){let S=[];return S.push(B.wrapS),S.push(B.wrapT),S.push(B.wrapR||0),S.push(B.magFilter),S.push(B.minFilter),S.push(B.anisotropy),S.push(B.internalFormat),S.push(B.format),S.push(B.type),S.push(B.generateMipmaps),S.push(B.mipmapsAutoUpdate),S.push(B.premultiplyAlpha),S.push(B.flipY),S.push(B.unpackAlignment),S.push(B.colorSpace),S.join()}function V(B,S){let K=i.get(B);if(B.isVideoTexture&&cn(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&K.__version!==B.version){let ct=B.image;if(ct===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{he(K,B,S);return}}else B.isExternalTexture&&(K.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+S)}function j(B,S){let K=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&K.__version!==B.version){he(K,B,S);return}else B.isExternalTexture&&(K.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+S)}function ot(B,S){let K=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&K.__version!==B.version){he(K,B,S);return}e.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+S)}function tt(B,S){let K=i.get(B);if(B.version>0&&K.__version!==B.version){En(K,B,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+S)}let it={[Ya]:n.REPEAT,[es]:n.CLAMP_TO_EDGE,[hu]:n.MIRRORED_REPEAT},pt={[Ke]:n.NEAREST,[Ou]:n.NEAREST_MIPMAP_NEAREST,[Qf]:n.NEAREST_MIPMAP_LINEAR,[tn]:n.LINEAR,[Lg]:n.LINEAR_MIPMAP_NEAREST,[Us]:n.LINEAR_MIPMAP_LINEAR},lt={[Pg]:n.NEVER,[jf]:n.ALWAYS,[Ug]:n.LESS,[Xf]:n.LEQUAL,[Og]:n.EQUAL,[Yf]:n.GEQUAL,[Hg]:n.GREATER,[zg]:n.NOTEQUAL};function Ft(B,S){let K=S.magFilter,ct=S.minFilter;if(S.type===ai&&S.format!==is&&S.format!==us&&t.has("OES_texture_float_linear")===!1&&((K!==Ke||ct!==Ke&&ct!==Ou)&&ns("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=Ke,ct=ct!==Ke&&ct!==tn&&S.mipmaps.length>0?Ou:Ke),n.texParameteri(B,n.TEXTURE_WRAP_S,it[S.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,it[S.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,it[S.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,pt[K]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,pt[ct]),S.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,lt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ke||S.minFilter!==Qf&&S.minFilter!==Us||S.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(B,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Qt(B,S){let K=!1;B.__webglInit===void 0&&(B.__webglInit=!0,S.addEventListener("dispose",D),R(S));let ct=S.source,rt=f.get(ct);rt===void 0&&(rt={},f.set(ct,rt));let gt=k(S);if(gt!==B.__cacheKey){rt[gt]===void 0&&(rt[gt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,K=!0),rt[gt].usedTimes++;let Mt=rt[B.__cacheKey];Mt!==void 0&&(rt[B.__cacheKey].usedTimes--,Mt.usedTimes===0&&U(S)),B.__cacheKey=gt,B.__webglTexture=rt[gt].texture}return K}function Ot(B,S,K){return Math.floor(Math.floor(B/K)/S)}function Ue(B,S,K,ct){let gt=B.updateRanges;if(gt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,K,ct,S.data);else{gt.sort((It,N)=>It.start-N.start);let Mt=0;for(let It=1;It<gt.length;It++){let N=gt[Mt],et=gt[It],ut=N.start+N.count,mt=Ot(et.start,S.width,4),wt=Ot(N.start,S.width,4);et.start<=ut+1&&mt===wt&&Ot(et.start+et.count-1,S.width,4)===mt?N.count=Math.max(N.count,et.start+et.count-N.start):(++Mt,gt[Mt]=et)}gt.length=Mt+1;let nt=e.getParameter(n.UNPACK_ROW_LENGTH),st=e.getParameter(n.UNPACK_SKIP_PIXELS),At=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let It=0,N=gt.length;It<N;It++){let et=gt[It],ut=Math.floor(et.start/4),mt=Math.ceil(et.count/4),wt=ut%S.width,St=Math.floor(ut/S.width),Xt=mt,ht=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(n.UNPACK_SKIP_ROWS,St),e.texSubImage2D(n.TEXTURE_2D,0,wt,St,Xt,ht,K,ct,S.data)}B.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,nt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,st),e.pixelStorei(n.UNPACK_SKIP_ROWS,At)}}function he(B,S,K){let ct=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ct=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ct=n.TEXTURE_3D);let rt=Qt(B,S),gt=S.source;e.bindTexture(ct,B.__webglTexture,n.TEXTURE0+K);let Mt=i.get(gt);if(gt.version!==Mt.__version||rt===!0){if(e.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ht=fe.getPrimaries(fe.workingColorSpace),re=S.colorSpace===Os?null:fe.getPrimaries(S.colorSpace),Ht=S.colorSpace===Os||ht===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let st=x(S.image,!1,s.maxTextureSize);st=qt(S,st);let At=r.convert(S.format,S.colorSpace),It=r.convert(S.type),N=y(S.internalFormat,At,It,S.normalized,S.colorSpace,S.isVideoTexture);Ft(ct,S);let et,ut=S.mipmaps,mt=S.isVideoTexture!==!0,wt=Mt.__version===void 0||rt===!0,St=gt.dataReady,Xt=w(S,st);if(S.isDepthTexture)N=A(S.format===us,S.type),wt&&(mt?e.texStorage2D(n.TEXTURE_2D,1,N,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,N,st.width,st.height,0,At,It,null));else if(S.isDataTexture)if(ut.length>0){mt&&wt&&e.texStorage2D(n.TEXTURE_2D,Xt,N,ut[0].width,ut[0].height);for(let ht=0,re=ut.length;ht<re;ht++)et=ut[ht],mt?St&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,et.width,et.height,At,It,et.data):e.texImage2D(n.TEXTURE_2D,ht,N,et.width,et.height,0,At,It,et.data);S.generateMipmaps=!1}else mt?(wt&&e.texStorage2D(n.TEXTURE_2D,Xt,N,st.width,st.height),St&&Ue(S,st,At,It)):e.texImage2D(n.TEXTURE_2D,0,N,st.width,st.height,0,At,It,st.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){mt&&wt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Xt,N,ut[0].width,ut[0].height,st.depth);for(let ht=0,re=ut.length;ht<re;ht++)if(et=ut[ht],S.format!==oi)if(At!==null)if(mt){if(St)if(S.layerUpdates.size>0){let Ht=ip(et.width,et.height,S.format,S.type);for(let _t of S.layerUpdates){let oe=et.data.subarray(_t*Ht/et.data.BYTES_PER_ELEMENT,(_t+1)*Ht/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,_t,et.width,et.height,1,At,oe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,et.width,et.height,st.depth,At,et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ht,N,et.width,et.height,st.depth,0,et.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?St&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,et.width,et.height,st.depth,At,It,et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ht,N,et.width,et.height,st.depth,0,At,It,et.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{mt&&wt&&e.texStorage2D(n.TEXTURE_2D,Xt,N,ut[0].width,ut[0].height);for(let ht=0,re=ut.length;ht<re;ht++)et=ut[ht],S.format!==oi?At!==null?mt?St&&e.compressedTexSubImage2D(n.TEXTURE_2D,ht,0,0,et.width,et.height,At,et.data):e.compressedTexImage2D(n.TEXTURE_2D,ht,N,et.width,et.height,0,et.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?St&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,et.width,et.height,At,It,et.data):e.texImage2D(n.TEXTURE_2D,ht,N,et.width,et.height,0,At,It,et.data)}else if(S.isDataArrayTexture)if(mt){if(wt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Xt,N,st.width,st.height,st.depth),St)if(S.layerUpdates.size>0){let ht=ip(st.width,st.height,S.format,S.type);for(let re of S.layerUpdates){let Ht=st.data.subarray(re*ht/st.data.BYTES_PER_ELEMENT,(re+1)*ht/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,re,st.width,st.height,1,At,It,Ht)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,At,It,st.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,N,st.width,st.height,st.depth,0,At,It,st.data);else if(S.isData3DTexture)mt?(wt&&e.texStorage3D(n.TEXTURE_3D,Xt,N,st.width,st.height,st.depth),St&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,At,It,st.data)):e.texImage3D(n.TEXTURE_3D,0,N,st.width,st.height,st.depth,0,At,It,st.data);else if(S.isFramebufferTexture){if(wt)if(mt)e.texStorage2D(n.TEXTURE_2D,Xt,N,st.width,st.height);else{let ht=st.width,re=st.height;for(let Ht=0;Ht<Xt;Ht++)e.texImage2D(n.TEXTURE_2D,Ht,N,ht,re,0,At,It,null),ht>>=1,re>>=1}}else if(S.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ht=n.canvas;if(ht.getAttribute("content")!=="drawable"&&ht.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==ht){ht.appendChild(st),d.add(S),ht.onpaint=oe=>{let rn=oe.changedElements;for(let Ri of d)rn.includes(Ri.image)&&(Ri.needsUpdate=!0)},ht.requestPaint();return}let re;try{re=ht.getElementImageDefaultSize(st)}catch(oe){if(oe.name!=="InvalidStateError")throw oe;ht.requestPaint();return}let Ht=Math.ceil(re.width),_t=Math.ceil(re.height);if(Ht===0||_t===0)return;(wt||B.__width!==Ht||B.__height!==_t)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ht,_t,0,n.RGBA,n.UNSIGNED_BYTE,null),B.__width=Ht,B.__height=_t),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,st,{width:Ht,height:_t}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ut.length>0){if(mt&&wt){let ht=te(ut[0]);e.texStorage2D(n.TEXTURE_2D,Xt,N,ht.width,ht.height)}for(let ht=0,re=ut.length;ht<re;ht++)et=ut[ht],mt?St&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,At,It,et):e.texImage2D(n.TEXTURE_2D,ht,N,At,It,et);S.generateMipmaps=!1}else if(mt){if(wt){let ht=te(st);e.texStorage2D(n.TEXTURE_2D,Xt,N,ht.width,ht.height)}St&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,At,It,st)}else e.texImage2D(n.TEXTURE_2D,0,N,At,It,st);M(S)&&S.mipmapsAutoUpdate===!0&&b(ct),Mt.__version=gt.version,S.onUpdate&&S.onUpdate(S)}B.__version=S.version}function En(B,S,K){if(S.image.length!==6)return;let ct=Qt(B,S),rt=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+K);let gt=i.get(rt);if(rt.version!==gt.__version||ct===!0){e.activeTexture(n.TEXTURE0+K);let Mt=fe.getPrimaries(fe.workingColorSpace),nt=S.colorSpace===Os?null:fe.getPrimaries(S.colorSpace),st=S.colorSpace===Os||Mt===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let At=S.isCompressedTexture||S.image[0].isCompressedTexture,It=S.image[0]&&S.image[0].isDataTexture,N=[];for(let _t=0;_t<6;_t++)!At&&!It?N[_t]=x(S.image[_t],!0,s.maxCubemapSize):N[_t]=It?S.image[_t].image:S.image[_t],N[_t]=qt(S,N[_t]);let et=N[0],ut=r.convert(S.format,S.colorSpace),mt=r.convert(S.type),wt=y(S.internalFormat,ut,mt,S.normalized,S.colorSpace),St=S.isVideoTexture!==!0,Xt=gt.__version===void 0||ct===!0,ht=rt.dataReady,re=w(S,et);Ft(n.TEXTURE_CUBE_MAP,S);let Ht;if(S.isDepthTexture){if(wt=A(S.format===us,S.type),Xt)if(St)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,wt,et.width,et.height);else for(let _t=0;_t<6;_t++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,wt,et.width,et.height,0,ut,mt,null)}else if(At){St&&Xt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,re,wt,et.width,et.height);for(let _t=0;_t<6;_t++){Ht=N[_t].mipmaps;for(let oe=0;oe<Ht.length;oe++){let rn=Ht[oe];S.format!==oi?ut!==null?St?ht&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,oe,0,0,rn.width,rn.height,ut,rn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,oe,wt,rn.width,rn.height,0,rn.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,oe,0,0,rn.width,rn.height,ut,mt,rn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,oe,wt,rn.width,rn.height,0,ut,mt,rn.data)}}}else{if(Ht=S.mipmaps,St&&Xt){Ht.length>0&&re++;let _t=te(N[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,re,wt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(It){St?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,N[_t].width,N[_t].height,ut,mt,N[_t].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,wt,N[_t].width,N[_t].height,0,ut,mt,N[_t].data);for(let oe=0;oe<Ht.length;oe++){let Ri=Ht[oe].image[_t].image;St?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,oe+1,0,0,Ri.width,Ri.height,ut,mt,Ri.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,oe+1,wt,Ri.width,Ri.height,0,ut,mt,Ri.data)}}else{St?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,ut,mt,N[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,wt,ut,mt,N[_t]);for(let oe=0;oe<Ht.length;oe++){let rn=Ht[oe];St?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,oe+1,0,0,ut,mt,rn.image[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,oe+1,wt,ut,mt,rn.image[_t])}}}M(S)&&S.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),gt.__version=rt.version,S.onUpdate&&S.onUpdate(S)}B.__version=S.version}function Te(B,S,K,ct,rt,gt){let Mt=r.convert(K.format,K.colorSpace),nt=r.convert(K.type),st=y(K.internalFormat,Mt,nt,K.normalized,K.colorSpace),At=i.get(S),It=i.get(K);if(It.__renderTarget=S,!At.__hasExternalTextures){let N=Math.max(1,S.width>>gt),et=Math.max(1,S.height>>gt);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,gt,st,N,et,S.depth,0,Mt,nt,null):e.texImage2D(rt,gt,st,N,et,0,Mt,nt,null)}e.bindFramebuffer(n.FRAMEBUFFER,B),xt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,rt,It.__webglTexture,0,Je(S)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ct,rt,It.__webglTexture,gt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function gn(B,S,K){if(n.bindRenderbuffer(n.RENDERBUFFER,B),S.depthBuffer){let ct=S.depthTexture,rt=ct&&ct.isDepthTexture?ct.type:null,gt=A(S.stencilBuffer,rt),Mt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Je(S),gt,S.width,S.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,Je(S),gt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,gt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,B)}else{let ct=S.textures;for(let rt=0;rt<ct.length;rt++){let gt=ct[rt],Mt=r.convert(gt.format,gt.colorSpace),nt=r.convert(gt.type),st=y(gt.internalFormat,Mt,nt,gt.normalized,gt.colorSpace);xt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Je(S),st,S.width,S.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,Je(S),st,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,st,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $e(B,S,K){let ct=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,B),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=i.get(S.depthTexture);rt.__renderTarget=S;let gt=ct?S.depthTexture.image[0]:S.depthTexture.image;(!rt.__webglTexture||gt.width!==S.width||gt.height!==S.height)&&(gt.width=S.width,gt.height=S.height,S.depthTexture.needsUpdate=!0),ct?tt(S.depthTexture,0):V(S.depthTexture,0);let Mt=rt.__webglTexture,nt=Je(S),st=ct?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,At=S.depthTexture.format===us?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===is)xt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,At,st,Mt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,At,st,Mt,0);else if(S.depthTexture.format===us)xt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,At,st,Mt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,At,st,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Tn(B){let S=i.get(B),K=B.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==B.depthTexture){let ct=B.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ct){let rt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ct.removeEventListener("dispose",rt)};ct.addEventListener("dispose",rt),S.__depthDisposeCallback=rt}S.__boundDepthTexture=ct}if(B.depthTexture&&!S.__autoAllocateDepthBuffer)if(K)for(let ct=0;ct<6;ct++)$e(S.__webglFramebuffer[ct],B,ct);else B.texture.mipmaps.length>0?$e(S.__webglFramebuffer[0],B,0):$e(S.__webglFramebuffer,B,0);else if(K){S.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[ct]),S.__webglDepthbuffer[ct]===void 0)S.__webglDepthbuffer[ct]=n.createRenderbuffer(),gn(S.__webglDepthbuffer[ct],B,!1);else{let rt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=S.__webglDepthbuffer[ct];n.bindRenderbuffer(n.RENDERBUFFER,gt),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,gt)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),gn(S.__webglDepthbuffer,B,!1);else{let rt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,gt),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,gt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function xn(B,S,K){let ct=i.get(B);S!==void 0&&Te(ct.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&Tn(B)}function zn(B){let S=B.texture,K=i.get(B),ct=i.get(S);B.addEventListener("dispose",P),R(B);let rt=B.textures,gt=B.isWebGLCubeRenderTarget===!0,Mt=rt.length>1;if(Mt||(ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture()),ct.__version=S.version,a.memory.textures++),gt){K.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(S.mipmaps.length>0){K.__webglFramebuffer[nt]=[];for(let st=0;st<S.mipmaps.length;st++)K.__webglFramebuffer[nt][st]=n.createFramebuffer()}else K.__webglFramebuffer[nt]=n.createFramebuffer()}else{if(S.mipmaps.length>0){K.__webglFramebuffer=[];for(let nt=0;nt<S.mipmaps.length;nt++)K.__webglFramebuffer[nt]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(Mt)for(let nt=0,st=rt.length;nt<st;nt++){let At=i.get(rt[nt]);At.__webglTexture===void 0&&(At.__webglTexture=n.createTexture(),a.memory.textures++)}if(B.samples>0&&xt(B)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let nt=0;nt<rt.length;nt++){let st=rt[nt];K.__webglColorRenderbuffer[nt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[nt]);let At=r.convert(st.format,st.colorSpace),It=r.convert(st.type),N=y(st.internalFormat,At,It,st.normalized,st.colorSpace,B.isXRRenderTarget===!0),et=Je(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,et,N,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.RENDERBUFFER,K.__webglColorRenderbuffer[nt])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),gn(K.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(gt){e.bindTexture(n.TEXTURE_CUBE_MAP,ct.__webglTexture),Ft(n.TEXTURE_CUBE_MAP,S);for(let nt=0;nt<6;nt++)if(S.mipmaps.length>0)for(let st=0;st<S.mipmaps.length;st++)Te(K.__webglFramebuffer[nt][st],B,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,st);else Te(K.__webglFramebuffer[nt],B,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);M(S)?b(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let nt=0,st=rt.length;nt<st;nt++){let At=rt[nt],It=i.get(At),N=n.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(N=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(N,It.__webglTexture),Ft(N,At),Te(K.__webglFramebuffer,B,At,n.COLOR_ATTACHMENT0+nt,N,0),M(At)&&b(N)}e.unbindTexture()}else{let nt=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(nt=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,ct.__webglTexture),Ft(nt,S),S.mipmaps.length>0)for(let st=0;st<S.mipmaps.length;st++)Te(K.__webglFramebuffer[st],B,S,n.COLOR_ATTACHMENT0,nt,st);else Te(K.__webglFramebuffer,B,S,n.COLOR_ATTACHMENT0,nt,0);M(S)?b(nt):S.mipmaps.length>0&&n.texParameteri(nt,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&Tn(B)}function Q(B){let S=B.textures;for(let K=0,ct=S.length;K<ct;K++){let rt=S[K];if(M(rt)&&rt.mipmapsAutoUpdate===!0){let gt=C(B),Mt=i.get(rt).__webglTexture;e.bindTexture(gt,Mt),b(gt),e.unbindTexture()}}}let Bn=[];function Ve(B){if(B.samples>0){if(xt(B)===!1){let S=B.textures,K=B.width,ct=B.height,rt=n.COLOR_BUFFER_BIT,gt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=i.get(B),nt=S.length>1;if(nt)for(let At=0;At<S.length;At++)e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let At=0;At<S.length;At++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),nt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[At]);let It=i.get(S[At]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,It,0)}n.blitFramebuffer(0,0,K,ct,0,0,K,ct,rt,n.NEAREST),l===!0&&(Bn.length=0,Bn.push(n.COLOR_ATTACHMENT0+At),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&Bn.push(gt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Bn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),nt)for(let At=0;At<S.length;At++){e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[At]);let It=i.get(S[At]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,It,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let S=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Je(B){return Math.min(s.maxSamples,B.samples)}function xt(B){let S=i.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function cn(B){let S=a.render.frame;u.get(B)!==S&&(u.set(B,S),B.update())}function qt(B,S){let K=B.colorSpace,ct=B.format,rt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||K!==Zo&&K!==Os&&(fe.getTransfer(K)===ye?(ct!==oi||rt!==jn)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",K)),S}function te(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=Et,this.resetTextureUnits=X,this.getTextureUnits=at,this.setTextureUnits=dt,this.setTexture2D=V,this.setTexture2DArray=j,this.setTexture3D=ot,this.setTextureCube=tt,this.rebindTextures=xn,this.setupRenderTarget=zn,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=Tn,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=xt,this.dispose=L}function OC(n,t){function e(i,s=Os){let r,a=fe.getTransfer(s);if(i===jn)return n.UNSIGNED_BYTE;if(i===zu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Gu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Wf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Al)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vf)return n.BYTE;if(i===Jf)return n.SHORT;if(i===ao)return n.UNSIGNED_SHORT;if(i===Hu)return n.INT;if(i===Oi)return n.UNSIGNED_INT;if(i===ai)return n.FLOAT;if(i===Vn)return n.HALF_FLOAT;if(i===Kf)return n.ALPHA;if(i===vl)return n.RGB;if(i===oi)return n.RGBA;if(i===is)return n.DEPTH_COMPONENT;if(i===us)return n.DEPTH_STENCIL;if(i===ku)return n.RED;if(i===Qu)return n.RED_INTEGER;if(i===ur)return n.RG;if(i===Vu)return n.RG_INTEGER;if(i===Ju)return n.RGBA_INTEGER;if(i===xl||i===Ml||i===bl||i===yl)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ml)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===bl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===yl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wu||i===Ku||i===qu||i===Xu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Wu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ku)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yu||i===ju||i===Zu||i===$u||i===th||i===wl||i===eh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Yu||i===ju)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Zu)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===$u)return r.COMPRESSED_R11_EAC;if(i===th)return r.COMPRESSED_SIGNED_R11_EAC;if(i===wl)return r.COMPRESSED_RG11_EAC;if(i===eh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===nh||i===ih||i===sh||i===rh||i===ah||i===oh||i===lh||i===ch||i===uh||i===hh||i===dh||i===fh||i===ph||i===mh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===nh)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ih)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sh)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rh)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ah)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===oh)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lh)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ch)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uh)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hh)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===dh)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fh)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ph)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===mh)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gh||i===Ah||i===vh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===gh)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ah)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===vh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xh||i===Mh||i===Cl||i===bh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===xh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Mh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Cl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===na?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var HC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zC=`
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

}`,fp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new dl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ae({vertexShader:HC,fragmentShader:zC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new yn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pp=class extends ss{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,v=typeof XRWebGLBinding<"u",m=new fp,g={},x=e.getContextAttributes(),M=null,b=null,C=[],y=[],A=new Gt,w=null,R=null,T=new bn;T.viewport=new we;let D=new bn;D.viewport=new we;let P=[T,D],E=new Uu,I=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let V=C[k];return V===void 0&&(V=new to,C[k]=V),V.getTargetRaySpace()},this.getControllerGrip=function(k){let V=C[k];return V===void 0&&(V=new to,C[k]=V),V.getGripSpace()},this.getHand=function(k){let V=C[k];return V===void 0&&(V=new to,C[k]=V),V.getHandSpace()};function O(k){let V=y.indexOf(k.inputSource);if(V===-1)return;let j=C[V];j!==void 0&&(j.update(k.inputSource,k.frame,c||a),j.dispatchEvent({type:k.type,data:k.inputSource}))}function U(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",G);for(let k=0;k<C.length;k++){let V=y[k];V!==null&&(y[k]=null,C[k].disconnect(V))}I=null,L=null,m.reset();for(let k in g)delete g[k];if(t.setRenderTarget(M),f=null,h=null,d=null,s=null,b=null,Et.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(A.width,A.height,!1),R!==null){let k=R.camera;k.fov=R.fov,k.zoom=R.zoom,k.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,i.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,i.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",U),s.addEventListener("inputsourceschange",G),x.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,ot=null,tt=null;x.depth&&(tt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=x.stencil?us:is,ot=x.stencil?na:Oi);let it={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(it),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),b=new on(h.textureWidth,h.textureHeight,{format:oi,type:jn,depthTexture:new Ns(h.textureWidth,h.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let j={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new on(f.framebufferWidth,f.framebufferHeight,{format:oi,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Et.setContext(s),Et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(k){for(let V=0;V<k.removed.length;V++){let j=k.removed[V],ot=y.indexOf(j);ot>=0&&(y[ot]=null,C[ot].disconnect(j))}for(let V=0;V<k.added.length;V++){let j=k.added[V],ot=y.indexOf(j);if(ot===-1){for(let it=0;it<C.length;it++)if(it>=y.length){y.push(j),ot=it;break}else if(y[it]===null){y[it]=j,ot=it;break}if(ot===-1)break}let tt=C[ot];tt&&tt.connect(j)}}function F(k,V){V===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(V.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let V=k.near,j=k.far;m.texture!==null&&(m.depthNear>0&&(V=m.depthNear),m.depthFar>0&&(j=m.depthFar)),E.near=D.near=T.near=V,E.far=D.far=T.far=j,(I!==E.near||L!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),I=E.near,L=E.far),E.layers.mask=k.layers.mask|6,T.layers.mask=E.layers.mask&-5,D.layers.mask=E.layers.mask&-3;let ot=k.parent,tt=E.cameras;F(E,ot);for(let it=0;it<tt.length;it++)F(tt[it],ot);E.projectionMatrix.copy(T.projectionMatrix),E.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&k.isPerspectiveCamera&&(R={camera:k,fov:k.fov,zoom:k.zoom}),X(k,E,ot)};function X(k,V,j){j===null?k.matrix.copy(V.matrixWorld):(k.matrix.copy(j.matrixWorld),k.matrix.invert(),k.matrix.multiply(V.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(V.projectionMatrix),k.projectionMatrixInverse.copy(V.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=fu*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(k){l=k,h!==null&&(h.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function(k){return g[k]};let at=null;function dt(k,V){if(u=V.getViewerPose(c||a),p=V,u!==null){let j=u.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let ot=!1;j.length!==E.cameras.length&&(E.cameras.length=0,ot=!0);for(let lt=0;lt<j.length;lt++){let Ft=j[lt],Qt=null;if(f!==null)Qt=f.getViewport(Ft);else{let Ue=d.getViewSubImage(h,Ft);Qt=Ue.viewport,lt===0&&(t.setRenderTargetTextures(b,Ue.colorTexture,Ue.depthStencilTexture),t.setRenderTarget(b))}let Ot=P[lt];Ot===void 0&&(Ot=new bn,Ot.layers.enable(lt),Ot.viewport=new we,P[lt]=Ot),Ot.matrix.fromArray(Ft.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(Ft.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),lt===0&&(E.matrix.copy(Ot.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),ot===!0&&E.cameras.push(Ot)}let tt=s.enabledFeatures;if(tt&&tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let lt=d.getDepthInformation(j[0]);lt&&lt.isValid&&lt.texture&&m.init(lt,s.renderState)}if(tt&&tt.includes("camera-access")&&v){t.state.unbindTexture(),d=i.getBinding();for(let lt=0;lt<j.length;lt++){let Ft=j[lt].camera;if(Ft){let Qt=g[Ft];Qt||(Qt=new dl,g[Ft]=Qt);let Ot=d.getCameraImage(Ft);Qt.sourceTexture=Ot}}}}for(let j=0;j<C.length;j++){let ot=y[j],tt=C[j];ot!==null&&tt!==void 0&&tt.update(ot,V,c||a)}at&&at(k,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),p=null}let Et=new xA;Et.setAnimationLoop(dt),this.setAnimationLoop=function(k){at=k},this.dispose=function(){}}},GC=new Yt,BA=new Zt;BA.set(-1,0,0,0,1,0,0,0,1);function kC(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,tp(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,M,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&f(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,x,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===vn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===vn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=t.get(g),M=x.envMap,b=x.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(GC.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(BA),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===vn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function QC(n,t,e,i){let s={},r={};function a(x,M){let b=M.program;i.uniformBlockBinding(x,b,s[x.id])}function o(x,M){let b=s[x.id];b===void 0&&(p(x),b=l(x),s[x.id]=b,x.addEventListener("dispose",m));let C=M.program;i.updateUBOMapping(x,C);let y=t.render.frame;r[x.id]!==y&&(c(x),r[x.id]=y)}function l(x){let M=n.createBuffer(),b=x.__size,C=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,b,C),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(x){let M=s[x.id],b=x.uniforms,C=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let y=0,A=b.length;y<A;y++){let w=b[y];if(Array.isArray(w))for(let R=0,T=w.length;R<T;R++)u(w[R],y,R,C);else u(w,y,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(x,M,b,C){if(h(x,M,b,C)===!0){let y=x.__offset,A=x.value;if(Array.isArray(A)){let w=0;for(let R=0;R<A.length;R++){let T=A[R],D=v(T,!0);d(T,x.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(A,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,x.__data)}}function d(x,M,b){typeof x=="number"||typeof x=="boolean"?M[b]=x:x.isMatrix3?(M[b]=x.elements[0],M[b+1]=x.elements[1],M[b+2]=x.elements[2],M[b+3]=0,M[b+4]=x.elements[3],M[b+5]=x.elements[4],M[b+6]=x.elements[5],M[b+7]=0,M[b+8]=x.elements[6],M[b+9]=x.elements[7],M[b+10]=x.elements[8],M[b+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-b),b):x.toArray(M,b)}function h(x,M,b,C){let y=x.value,A=M+"_"+b;if(Array.isArray(y)){C[A]===void 0&&(C[A]=[]);let w=C[A],R=!1;for(let T=0;T<y.length;T++)f(y[T],w,T)===!0&&(R=!0);return R}return f(y,C,A)}function f(x,M,b){if(M[b]===void 0)return typeof x=="number"||typeof x=="boolean"?M[b]=x:ArrayBuffer.isView(x)?M[b]=x.slice():M[b]=x.clone(),!0;{let C=M[b];if(typeof x=="number"||typeof x=="boolean"){if(C!==x)return M[b]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(C.equals(x)===!1)return C.copy(x),!0}}return!1}function p(x){let M=x.uniforms,b=0,C=16;for(let A=0,w=M.length;A<w;A++){let R=Array.isArray(M[A])?M[A]:[M[A]];for(let T=0,D=R.length;T<D;T++){let P=R[T],E=Array.isArray(P.value)?P.value:[P.value],I=Array.isArray(M[A])||Array.isArray(P.value),L=b;for(let U=0,G=E.length;U<G;U++){let F=E[U],X=v(F,I),at=b%C,dt=at%X.boundary,Et=at+dt;b+=dt,Et!==0&&C-Et<X.storage&&(b+=C-Et),U===0&&(L=b),b+=X.storage}let O=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new O((b-L)/Float32Array.BYTES_PER_ELEMENT),P.__offset=L}}let y=b%C;return y>0&&(b+=C-y),x.__size=b,x.__cache={},this}function v(x,M){let b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=16,b.storage=48):x.isMatrix4?(b.boundary=16,b.storage=64):x.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(b.boundary=16,b.storage=x.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(x){let M=x.target;M.removeEventListener("dispose",m),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}var VC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hs=null;function JC(){return hs===null&&(hs=new ol(VC,16,16,ur,Vn),hs.name="DFG_LUT",hs.minFilter=tn,hs.magFilter=tn,hs.wrapS=es,hs.wrapT=es,hs.generateMipmaps=!1,hs.needsUpdate=!0),hs}var Bh=class{constructor(t={}){let{canvas:e=Gg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=jn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let v=f,m=new Set([Ju,Vu,Qu]),g=new Set([jn,Oi,ao,na,zu,Gu]),x=new Uint32Array(4),M=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,y=null,A=[],w=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,D=!1,P=null,E=null,I=null,L=null;this._outputColorSpace=Mn;let O=0,U=0,G=null,F=-1,X=null,at=new we,dt=new we,Et=null,k=new Ct(0),V=0,j=e.width,ot=e.height,tt=1,it=null,pt=null,lt=new we(0,0,j,ot),Ft=new we(0,0,j,ot),Qt=!1,Ot=new ir,Ue=new Au,he=!1,En=!1,Te=new Yt,gn=new H,$e=new we,Tn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xn=!1;function zn(){return G===null?tt:1}let Q=i;function Bn(_,z){return e.getContext(_,z)}let Ve,Je,xt,cn,qt,te,B,S,K,ct,rt,gt,Mt,nt,st,At,It,N,et,ut,mt,wt,St;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",re,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",_t,!1),Q===null){let z="webgl2";if(Q=Bn(z,_),Q===null)throw Bn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(_){throw e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Jt("WebGLRenderer: "+_.message),_}function Xt(){Ve=new nw(Q),Ve.init(),mt=new OC(Q,Ve),Je=new Jy(Q,Ve,t,mt),xt=new PC(Q,Ve),Je.reversedDepthBuffer&&h&&xt.buffers.depth.setReversed(!0),E=Q.createFramebuffer(),I=Q.createFramebuffer(),L=Q.createFramebuffer(),cn=new rw(Q),qt=new yC,te=new UC(Q,Ve,xt,qt,Je,mt,cn),B=new ew(T),S=new sM(Q),wt=new Qy(Q,S),K=new iw(Q,S,cn,wt),ct=new ow(Q,K,S,wt,cn),N=new aw(Q,Je,te),st=new Wy(qt),rt=new bC(T,B,Ve,Je,wt,st),gt=new kC(T,qt),Mt=new CC,nt=new RC(Ve),It=new ky(T,B,xt,ct,p,l),At=new FC(T,ct,Je),St=new QC(Q,cn,Je,xt),et=new Vy(Q,Ve,cn),ut=new sw(Q,Ve,cn),cn.programs=rt.programs,T.capabilities=Je,T.extensions=Ve,T.properties=qt,T.renderLists=Mt,T.shadowMap=At,T.state=xt,T.info=cn}v!==jn&&(R=new cw(v,e.width,e.height,o,s,r));let ht=new pp(T,Q);this.xr=ht,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let _=Ve.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Ve.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(_){_===void 0||_===tt||(tt=_,this.setSize(j,ot,!1))},this.getSize=function(_){return _.set(j,ot)},this.setSize=function(_,z,$=!0){if(ht.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}j=_,ot=z,e.width=Math.floor(_*tt),e.height=Math.floor(z*tt),$===!0&&(e.style.width=_+"px",e.style.height=z+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,_,z)},this.getDrawingBufferSize=function(_){return _.set(j*tt,ot*tt).floor()},this.setDrawingBufferSize=function(_,z,$){j=_,ot=z,tt=$,e.width=Math.floor(_*$),e.height=Math.floor(z*$),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,_,z)},this.setEffects=function(_){if(v===jn){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let z=0;z<_.length;z++)if(_[z].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(at)},this.getViewport=function(_){return _.copy(lt)},this.setViewport=function(_,z,$,q){_.isVector4?lt.set(_.x,_.y,_.z,_.w):lt.set(_,z,$,q),xt.viewport(at.copy(lt).multiplyScalar(zn()).round())},this.getScissor=function(_){return _.copy(Ft)},this.setScissor=function(_,z,$,q){_.isVector4?Ft.set(_.x,_.y,_.z,_.w):Ft.set(_,z,$,q),xt.scissor(dt.copy(Ft).multiplyScalar(zn()).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(_){xt.setScissorTest(Qt=_)},this.setOpaqueSort=function(_){it=_},this.setTransparentSort=function(_){pt=_},this.getClearColor=function(_){return _.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(_=!0,z=!0,$=!0){let q=0;if(_){let Y=!1;if(G!==null){let bt=G.texture.format;Y=m.has(bt)}if(Y){let bt=G.texture.type,Lt=g.has(bt),yt=It.getClearColor(),Bt=It.getClearAlpha(),zt=yt.r,jt=yt.g,de=yt.b;Lt?(x[0]=zt,x[1]=jt,x[2]=de,x[3]=Bt,Q.clearBufferuiv(Q.COLOR,0,x)):(M[0]=zt,M[1]=jt,M[2]=de,M[3]=Bt,Q.clearBufferiv(Q.COLOR,0,M))}else q|=Q.COLOR_BUFFER_BIT}z&&(q|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(q|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&Q.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),P=_},this.dispose=function(){e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),R!==null&&R.dispose(),It.dispose(),Mt.dispose(),nt.dispose(),te.dispose(),qt.dispose(),B.dispose(),ct.dispose(),K.dispose(),wt.dispose(),St.dispose(),rt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",m0),ht.removeEventListener("sessionend",g0),kr.stop()};function re(_){_.preventDefault(),el("WebGLRenderer: Context Lost."),D=!0}function Ht(){el("WebGLRenderer: Context Restored."),D=!1;let _=cn.autoReset,z=At.enabled,$=At.autoUpdate,q=At.needsUpdate,Y=At.type;Xt(),cn.autoReset=_,At.enabled=z,At.autoUpdate=$,At.needsUpdate=q,At.type=Y}function _t(_){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function oe(_){let z=_.target;z.removeEventListener("dispose",oe),rn(z)}function rn(_){Ri(_),qt.remove(_)}function Ri(_){let z=qt.get(_).programs;z!==void 0&&(z.forEach(function($){rt.releaseProgram($)}),(_.isShaderMaterial||_.isNodeMaterial)&&rt.releaseShaderCache(_))}this.renderBufferDirect=function(_,z,$,q,Y,bt){z===null&&(z=Tn);let Lt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,yt=f1(_,z,$,q,Y);xt.setMaterial(q,Lt);let Bt=$.index,zt=1;if(q.wireframe===!0){if(Bt=K.getWireframeAttribute($),Bt===void 0)return;zt=2}let jt=$.drawRange,de=$.attributes.position,Ut=jt.start*zt,ue=(jt.start+jt.count)*zt;bt!==null&&(Ut=Math.max(Ut,bt.start*zt),ue=Math.min(ue,(bt.start+bt.count)*zt)),Bt!==null?(Ut=Math.max(Ut,0),ue=Math.min(ue,Bt.count)):de!=null&&(Ut=Math.max(Ut,0),ue=Math.min(ue,de.count));let Ye=ue-Ut;if(Ye<0||Ye===1/0)return;wt.setup(Y,q,yt,$,Bt);let Ne,Ie=et;if(Bt!==null&&(Ne=S.get(Bt),Ie=ut,Ie.setIndex(Ne)),Y.isMesh)q.wireframe===!0?(xt.setLineWidth(q.wireframeLinewidth*zn()),Ie.setMode(Q.LINES)):Ie.setMode(Q.TRIANGLES);else if(Y.isLine){let Rn=q.linewidth;Rn===void 0&&(Rn=1),xt.setLineWidth(Rn*zn()),Y.isLineSegments?Ie.setMode(Q.LINES):Y.isLineLoop?Ie.setMode(Q.LINE_LOOP):Ie.setMode(Q.LINE_STRIP)}else Y.isPoints?Ie.setMode(Q.POINTS):Y.isSprite&&Ie.setMode(Q.TRIANGLES);if(Y.isBatchedMesh)if(Ve.get("WEBGL_multi_draw"))Ie.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Rn=Y._multiDrawStarts,Dt=Y._multiDrawCounts,Gn=Y._multiDrawCount,Me=Bt?S.get(Bt).bytesPerElement:1,Qr=qt.get(q).currentProgram.getUniforms();for(let In=0;In<Gn;In++)Qr.setValue(Q,"_gl_DrawID",In),Ie.render(Rn[In]/Me,Dt[In])}else if(Y.isInstancedMesh)Ie.renderInstances(Ut,Ye,Y.count);else if($.isInstancedBufferGeometry){let Rn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Dt=Math.min($.instanceCount,Rn);Ie.renderInstances(Ut,Ye,Dt)}else Ie.render(Ut,Ye)};function p0(_,z,$,q){P!==null&&_.isNodeMaterial&&P.setObject(q,_),he===!0&&st.setState(_,$,!1),_.transparent===!0&&_.side===Ge&&_.forceSinglePass===!1?(_.side=vn,_.needsUpdate=!0,zo(_,z,q),_.side=cs,_.needsUpdate=!0,zo(_,z,q),_.side=Ge):zo(_,z,q)}this.compile=function(_,z,$=null){$===null&&($=_),P!==null&&P.renderStart(_,z,$),y=nt.get($),y.init(z),w.push(y),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(y.pushLight(Y),Y.castShadow&&y.pushShadow(Y))}),_!==$&&_.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(y.pushLight(Y),Y.castShadow&&y.pushShadow(Y))}),y.setupLights(),P!==null&&P.updateLights(y.state.lightsArray),En=this.localClippingEnabled,he=st.init(this.clippingPlanes,En),he===!0&&st.setGlobalState(this.clippingPlanes,z),P!==null&&At.render(y.state.shadowsArray,$,z);let q=new Set;return _.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let bt=Y.material;if(bt)if(Array.isArray(bt))for(let Lt=0;Lt<bt.length;Lt++){let yt=bt[Lt];p0(yt,$,z,Y),q.add(yt)}else p0(bt,$,z,Y),q.add(bt)}),y=w.pop(),P!==null&&P.renderEnd(),q},this.compileAsync=function(_,z,$=null){let q=this.compile(_,z,$);return new Promise(Y=>{function bt(){if(q.forEach(function(Lt){let Bt=qt.get(Lt).currentProgram;(Bt===void 0||Bt.isReady())&&q.delete(Lt)}),q.size===0){Y(_);return}setTimeout(bt,10)}Ve.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Wd=null;function h1(_){Wd&&Wd(_)}function m0(){kr.stop()}function g0(){kr.start()}let kr=new xA;kr.setAnimationLoop(h1),typeof self<"u"&&kr.setContext(self),this.setAnimationLoop=function(_){Wd=_,ht.setAnimationLoop(_),_===null?kr.stop():kr.start()},ht.addEventListener("sessionstart",m0),ht.addEventListener("sessionend",g0),this.render=function(_,z){if(z!==void 0&&z.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;P!==null&&P.renderStart(_,z);let $=ht.enabled===!0&&ht.isPresenting===!0,q=R!==null&&(G===null||$)&&R.begin(T,G);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(z),z=ht.getCamera()),_.isScene===!0&&_.onBeforeRender(T,_,z,G),y=nt.get(_,w.length),y.init(z),y.state.textureUnits=te.getTextureUnits(),w.push(y),Te.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Ue.setFromArrayCamera(z):Ot.setFromProjectionMatrix(Te,gi,z.reversedDepth),En=this.localClippingEnabled,he=st.init(this.clippingPlanes,En),C=Mt.get(_,A.length),C.init(),A.push(C),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let Lt=T.xr.getDepthSensingMesh();Lt!==null&&Kd(Lt,z,-1/0,T.sortObjects)}Kd(_,z,0,T.sortObjects),C.finish(),P!==null&&P.updateLights(y.state.lightsArray),T.sortObjects===!0&&C.sort(it,pt),xn=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,xn&&It.addToRenderList(C,_),this.info.autoReset===!0&&this.info.reset(),he===!0&&st.beginShadows();let Y=y.state.shadowsArray;if(At.render(Y,_,z),he===!0&&st.endShadows(),(q&&R.hasRenderPass())===!1){let Lt=C.opaque,yt=C.transmissive;if(y.setupLights(),z.isArrayCamera){let Bt=z.cameras;if(yt.length>0)for(let zt=0,jt=Bt.length;zt<jt;zt++){let de=Bt[zt];v0(Lt,yt,_,de)}xn&&It.render(_);for(let zt=0,jt=Bt.length;zt<jt;zt++){let de=Bt[zt];A0(C,_,de,de.viewport)}}else yt.length>0&&v0(Lt,yt,_,z),xn&&It.render(_),A0(C,_,z)}G!==null&&U===0&&(te.updateMultisampleRenderTarget(G),te.updateRenderTargetMipmap(G)),q&&R.end(T),_.isScene===!0&&_.onAfterRender(T,_,z),wt.resetDefaultState(),F=-1,X=null,w.pop(),w.length>0?(y=w[w.length-1],te.setTextureUnits(y.state.textureUnits),he===!0&&st.setGlobalState(T.clippingPlanes,y.state.camera)):y=null,A.pop(),A.length>0?C=A[A.length-1]:C=null,P!==null&&P.renderEnd()};function Kd(_,z,$,q){if(_.visible===!1)return;if(_.layers.test(z.layers)){if(_.isGroup)$=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(z);else if(_.isLight)y.pushLight(_),_.castShadow&&y.pushShadow(_);else if(_.isSprite){let Lt=z.isArrayCamera?Ue:Ot;if(!_.frustumCulled||_.intersectsFrustum(Lt)){q&&$e.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Te);let yt=ct.update(_),Bt=_.material;Bt.visible&&C.push(_,yt,Bt,$,$e.z,null,z)}}else if(_.isMesh||_.isLine||_.isPoints){let Lt=z.isArrayCamera?Ue:Ot;if(!_.frustumCulled||_.intersectsFrustum(Lt)){let yt=ct.update(_),Bt=_.material;if(q&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),$e.copy(_.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),$e.copy(yt.boundingSphere.center)),$e.applyMatrix4(_.matrixWorld).applyMatrix4(Te)),Array.isArray(Bt)){let zt=yt.groups;for(let jt=0,de=zt.length;jt<de;jt++){let Ut=zt[jt],ue=Bt[Ut.materialIndex];ue&&ue.visible&&C.push(_,yt,ue,$,$e.z,Ut,z)}}else Bt.visible&&C.push(_,yt,Bt,$,$e.z,null,z)}}}let bt=_.children;for(let Lt=0,yt=bt.length;Lt<yt;Lt++)Kd(bt[Lt],z,$,q)}function A0(_,z,$,q){let{opaque:Y,transmissive:bt,transparent:Lt}=_;y.setupLightsView($),he===!0&&st.setGlobalState(T.clippingPlanes,$),q&&xt.viewport(at.copy(q)),Y.length>0&&bc(Y,z,$),bt.length>0&&bc(bt,z,$),Lt.length>0&&bc(Lt,z,$),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function v0(_,z,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[q.id]===void 0){let Ut=Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[q.id]=new on(1,1,{generateMipmaps:!0,type:Ut?Vn:jn,minFilter:Us,samples:Math.max(4,Je.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let bt=y.state.transmissionRenderTarget[q.id],Lt=q.viewport||at;bt.setSize(Lt.z*T.transmissionResolutionScale,Lt.w*T.transmissionResolutionScale);let yt=T.getRenderTarget(),Bt=T.getActiveCubeFace(),zt=T.getActiveMipmapLevel();T.setRenderTarget(bt),T.getClearColor(k),V=T.getClearAlpha(),V<1&&T.setClearColor(16777215,.5),T.clear(),xn&&It.render($);let jt=T.toneMapping;T.toneMapping=vi;let de=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),y.setupLightsView(q),he===!0&&st.setGlobalState(T.clippingPlanes,q),bc(_,$,q),te.updateMultisampleRenderTarget(bt),te.updateRenderTargetMipmap(bt),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let ue=0,Ye=z.length;ue<Ye;ue++){let Ne=z[ue],{object:Ie,geometry:Rn,material:Dt,group:Gn}=Ne;if(Dt.side===Ge&&Ie.layers.test(q.layers)){let Me=Dt.side;Dt.side=vn,Dt.needsUpdate=!0,x0(Ie,$,q,Rn,Dt,Gn),Dt.side=Me,Dt.needsUpdate=!0,Ut=!0}}Ut===!0&&(te.updateMultisampleRenderTarget(bt),te.updateRenderTargetMipmap(bt))}T.setRenderTarget(yt,Bt,zt),T.setClearColor(k,V),de!==void 0&&(q.viewport=de),T.toneMapping=jt}function bc(_,z,$){let q=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,bt=_.length;Y<bt;Y++){let Lt=_[Y],{object:yt,geometry:Bt,group:zt}=Lt,jt=Lt.material;jt.allowOverride===!0&&q!==null&&(jt=q),yt.layers.test($.layers)&&x0(yt,z,$,Bt,jt,zt)}}function x0(_,z,$,q,Y,bt){P!==null&&Y.isNodeMaterial&&P.setObject(_,Y),_.onBeforeRender(T,z,$,q,Y,bt),_.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),Y.onBeforeRender(T,z,$,q,_,bt),Y.transparent===!0&&Y.side===Ge&&Y.forceSinglePass===!1?(Y.side=vn,Y.needsUpdate=!0,T.renderBufferDirect($,z,q,Y,_,bt),Y.side=cs,Y.needsUpdate=!0,T.renderBufferDirect($,z,q,Y,_,bt),Y.side=Ge):T.renderBufferDirect($,z,q,Y,_,bt),_.onAfterRender(T,z,$,q,Y,bt)}function M0(_){let z=0;for(let $ of _)$.texture!==null&&z++;return z}function zo(_,z,$){z.isScene!==!0&&(z=Tn);let q=qt.get(_),Y=y.state.lights,bt=y.state.shadowsArray,Lt=Y.state.version,yt=rt.getParameters(_,Y.state,bt,z,$,y.state.lightProbeGridArray),Bt=rt.getProgramCacheKey(yt),zt=q.programs;q.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?z.environment:null,q.fog=z.fog;let jt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;q.envMap=B.get(_.envMap||q.environment,jt),q.envMapRotation=q.environment!==null&&_.envMap===null?z.environmentRotation:_.envMapRotation,zt===void 0&&(_.addEventListener("dispose",oe),zt=new Map,q.programs=zt,q.programVariants=new Map);let de=zt.get(Bt);if(de!==void 0){if(q.currentProgram===de&&q.lightsStateVersion===Lt)return y0(_,yt),de}else yt.uniforms=rt.getUniforms(_),P!==null&&_.isNodeMaterial&&P.build(_,$,yt),_.onBeforeCompile(yt,T),de=rt.acquireProgram(yt,Bt),zt.set(Bt,de),q.uniforms=yt.uniforms;let Ut=q.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Ut.clippingPlanes=st.uniform),y0(_,yt),q.needsLights=m1(_),q.lightsStateVersion=Lt,q.needsLights&&(Ut.ambientLightColor.value=Y.state.ambient,Ut.sunLights.value=Y.state.sun,Ut.sunLightShadows.value=Y.state.sunShadow,Ut.directionalLights.value=Y.state.directional,Ut.directionalLightShadows.value=Y.state.directionalShadow,Ut.spotLights.value=Y.state.spot,Ut.spotLightShadows.value=Y.state.spotShadow,Ut.rectAreaLights.value=Y.state.rectArea,Ut.ltc_1.value=Y.state.rectAreaLTC1,Ut.ltc_2.value=Y.state.rectAreaLTC2,Ut.pointLights.value=Y.state.point,Ut.pointLightShadows.value=Y.state.pointShadow,Ut.hemisphereLights.value=Y.state.hemi,Ut.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ut.sunShadowCascade.value=Y.state.sunShadowCascade,Ut.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ut.spotLightMatrix.value=Y.state.spotLightMatrix,Ut.spotLightMap.value=Y.state.spotLightMap,Ut.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=M0(y.state.lightProbeGridArray),q.currentProgram=de,q.uniformsList=null,de}function d1(_,z,$,q,Y){let bt=qt.get(_),Lt=bt.currentProgram.id+","+q+","+Y,yt=bt.programVariants.get(Lt);return yt===void 0?(yt=zo(_,z,$),bt.programVariants.set(Lt,yt)):(bt.currentProgram=yt,bt.uniformsList=null,bt.outputColorSpace=q,bt.toneMapping=Y),yt}function b0(_){if(_.uniformsList===null){let z=_.currentProgram.getUniforms();_.uniformsList=lo.seqWithValue(z.seq,_.uniforms)}return _.uniformsList}function y0(_,z){let $=qt.get(_);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function f1(_,z,$,q,Y){z.isScene!==!0&&(z=Tn),te.resetTextureUnits();let bt=z.fog,Lt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?z.environment:null,yt=G===null?T.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:fe.workingColorSpace,Bt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,zt=B.get(q.envMap||Lt,Bt),jt=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,de=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ut=!!$.morphAttributes.position,ue=!!$.morphAttributes.normal,Ye=!!$.morphAttributes.color,Ne=vi;q.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Ne=T.toneMapping);let Ie=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Rn=Ie!==void 0?Ie.length:0,Dt=qt.get(q),Gn=y.state.lights;if(he===!0&&(En===!0||_!==X)){let Oe=_===X&&q.id===F;st.setState(q,_,Oe)}let Me=!1,Qr=!1;q.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==Gn.state.version||Y.isBatchedMesh&&Dt.batching===!1||!Y.isBatchedMesh&&Dt.batching===!0||Y.isBatchedMesh&&Dt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Dt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Dt.instancing===!1||!Y.isInstancedMesh&&Dt.instancing===!0||Y.isSkinnedMesh&&Dt.skinning===!1||!Y.isSkinnedMesh&&Dt.skinning===!0||Y.isInstancedMesh&&Dt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Dt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Dt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Dt.instancingMorph===!1&&Y.morphTexture!==null||Dt.envMap!==zt||q.fog===!0&&Dt.fog!==bt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==st.numPlanes||Dt.numIntersection!==st.numIntersection)||Dt.vertexAlphas!==jt||Dt.vertexTangents!==de||Dt.morphTargets!==Ut||Dt.morphNormals!==ue||Dt.morphColors!==Ye||Dt.morphTargetsCount!==Rn||Dt.numLightProbeGrids!==M0(y.state.lightProbeGridArray)?Me=!0:(Dt.outputColorSpace!==yt||Dt.toneMapping!==Ne)&&(Qr=!0):(Me=!0,Dt.__version=q.version);let In=Dt.currentProgram;(Me===!0||Qr===!0)&&(In=Qr===!0?d1(q,z,Y,yt,Ne):zo(q,z,Y),P&&q.isNodeMaterial&&P.onUpdateProgram(q,In,Dt));let yc=!1,Ys=!1,Vr=!1,ve=In.getUniforms(),An=Dt.uniforms;if(xt.useProgram(In.program)&&(yc=!0,Ys=!0,Vr=!0),q.id!==F&&(F=q.id,Ys=!0),yc||X!==_){xt.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),ve.setValue(Q,"projectionMatrix",_.projectionMatrix),ve.setValue(Q,"viewMatrix",_.matrixWorldInverse);let un=ve.map.cameraPosition;un!==void 0&&un.setValue(Q,gn.setFromMatrixPosition(_.matrixWorld)),Je.logarithmicDepthBuffer&&ve.setValue(Q,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ve.setValue(Q,"isOrthographic",_.isOrthographicCamera===!0),X!==_&&(X=_,Ys=!0,Vr=!0)}if(Dt.needsLights&&(Gn.state.sunShadowMap.length>0&&ve.setValue(Q,"sunShadowMap",Gn.state.sunShadowMap,te),Gn.state.directionalShadowMap.length>0&&ve.setValue(Q,"directionalShadowMap",Gn.state.directionalShadowMap,te),Gn.state.spotShadowMap.length>0&&ve.setValue(Q,"spotShadowMap",Gn.state.spotShadowMap,te),Gn.state.pointShadowMap.length>0&&ve.setValue(Q,"pointShadowMap",Gn.state.pointShadowMap,te)),Y.isSkinnedMesh){ve.setOptional(Q,Y,"bindMatrix"),ve.setOptional(Q,Y,"bindMatrixInverse");let Oe=Y.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),ve.setValue(Q,"boneTexture",Oe.boneTexture,te))}Y.isBatchedMesh&&(ve.setOptional(Q,Y,"batchingTexture"),ve.setValue(Q,"batchingTexture",Y._matricesTexture,te),ve.setOptional(Q,Y,"batchingIdTexture"),ve.setValue(Q,"batchingIdTexture",Y._indirectTexture,te),ve.setOptional(Q,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ve.setValue(Q,"batchingColorTexture",Y._colorsTexture,te));let Ii=$.morphAttributes;if((Ii.position!==void 0||Ii.normal!==void 0||Ii.color!==void 0)&&N.update(Y,$,In),(Ys||Dt.receiveShadow!==Y.receiveShadow)&&(Dt.receiveShadow=Y.receiveShadow,ve.setValue(Q,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&z.environment!==null&&(An.envMapIntensity.value=z.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=JC()),Ys){if(ve.setValue(Q,"toneMappingExposure",T.toneMappingExposure),Dt.needsLights&&p1(An,Vr),bt&&q.fog===!0&&gt.refreshFogUniforms(An,bt),gt.refreshMaterialUniforms(An,q,tt,ot,y.state.transmissionRenderTarget[_.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let Oe=b,un=0;for(let Zi of y.state.lightProbeGridArray)Zi.texture!==null&&(Oe.textures[un]=Zi.texture,Oe.min[un]=Zi.boundingBox.min,Oe.max[un]=Zi.boundingBox.max,Oe.resolution[un]=Zi.resolution,Oe.intensity[un]=Zi.intensity,un++);for(let Zi in Oe)Oe[Zi].length=un;An.probesSH.value=Oe.textures,An.probesMin.value=Oe.min,An.probesMax.value=Oe.max,An.probesResolution.value=Oe.resolution,An.probesIntensity.value=Oe.intensity}lo.upload(Q,b0(Dt),An,te)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(lo.upload(Q,b0(Dt),An,te),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ve.setValue(Q,"center",Y.center),ve.setValue(Q,"modelViewMatrix",Y.modelViewMatrix),ve.setValue(Q,"normalMatrix",Y.normalMatrix),ve.setValue(Q,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let Oe=q.uniformsGroups;for(let un=0,Zi=Oe.length;un<Zi;un++){let C0=Oe[un];St.update(C0,In),St.bind(C0,In)}}return In}function p1(_,z){_.ambientLightColor.needsUpdate=z,_.sunLights.needsUpdate=z,_.sunLightShadows.needsUpdate=z,_.directionalLights.needsUpdate=z,_.directionalLightShadows.needsUpdate=z,_.pointLights.needsUpdate=z,_.pointLightShadows.needsUpdate=z,_.spotLights.needsUpdate=z,_.spotLightShadows.needsUpdate=z,_.rectAreaLights.needsUpdate=z,_.hemisphereLights.needsUpdate=z}function m1(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(_,z,$){let q=qt.get(_);q.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),qt.get(_.texture).__webglTexture=z,qt.get(_.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,z){let $=qt.get(_);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(_,z=0,$=0){G=_,O=z,U=$;let q=null,Y=!1,bt=!1;if(_){let yt=qt.get(_);if(yt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(Q.FRAMEBUFFER,yt.__webglFramebuffer),at.copy(_.viewport),dt.copy(_.scissor),Et=_.scissorTest,xt.viewport(at),xt.scissor(dt),xt.setScissorTest(Et),F=-1;return}else if(yt.__webglFramebuffer===void 0)te.setupRenderTarget(_);else if(yt.__hasExternalTextures)te.rebindTextures(_,qt.get(_.texture).__webglTexture,qt.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let jt=_.depthTexture;if(yt.__boundDepthTexture!==jt){if(jt!==null&&qt.has(jt)&&(_.width!==jt.image.width||_.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(_)}}let Bt=_.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(bt=!0);let zt=qt.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(zt[z])?q=zt[z][$]:q=zt[z],Y=!0):_.samples>0&&te.useMultisampledRTT(_)===!1?q=qt.get(_).__webglMultisampledFramebuffer:Array.isArray(zt)?q=zt[$]:q=zt,at.copy(_.viewport),dt.copy(_.scissor),Et=_.scissorTest}else at.copy(lt).multiplyScalar(tt).round(),dt.copy(Ft).multiplyScalar(tt).round(),Et=Qt;if($!==0&&(q=E),xt.bindFramebuffer(Q.FRAMEBUFFER,q)&&xt.drawBuffers(_,q),xt.viewport(at),xt.scissor(dt),xt.setScissorTest(Et),Y){let yt=qt.get(_.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+z,yt.__webglTexture,$)}else if(bt){let yt=z;for(let Bt=0;Bt<_.textures.length;Bt++){let zt=qt.get(_.textures[Bt]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+Bt,zt.__webglTexture,$,yt)}}else if(_!==null&&$!==0){let yt=qt.get(_.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,yt.__webglTexture,$)}F=-1};function w0(_){let z=qt.get(_);return(z.__readFormat!==_.format||z.__readType!==_.type)&&(z.__readFormat=_.format,z.__readType=_.type,z.__formatReadable=Je.textureFormatReadable(_.format),z.__typeReadable=Je.textureTypeReadable(_.type)),z}this.readRenderTargetPixels=function(_,z,$,q,Y,bt,Lt,yt=0){if(!(_&&_.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=qt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Lt!==void 0&&(Bt=Bt[Lt]),Array.isArray(Bt)&&(Bt=Bt[0]),Bt){let zt=xt.getBoundFramebuffer(Q.READ_FRAMEBUFFER);xt.bindFramebuffer(Q.READ_FRAMEBUFFER,Bt);try{let jt=_.textures[yt],de=jt.format,Ut=jt.type;_.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+yt);let ue=w0(jt);if(ue.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ue.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=_.width-q&&$>=0&&$<=_.height-Y&&Q.readPixels(z,$,q,Y,mt.convert(de),mt.convert(Ut),bt)}finally{xt.bindFramebuffer(Q.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(_,z,$,q,Y,bt,Lt,yt=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=qt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Lt!==void 0&&(Bt=Bt[Lt]),Array.isArray(Bt)&&(Bt=Bt[0]),Bt)if(z>=0&&z<=_.width-q&&$>=0&&$<=_.height-Y){let zt=xt.getBoundFramebuffer(Q.READ_FRAMEBUFFER);xt.bindFramebuffer(Q.READ_FRAMEBUFFER,Bt);let jt=_.textures[yt],de=jt.format,Ut=jt.type;_.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+yt);let ue=w0(jt);if(ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Ye),Q.bufferData(Q.PIXEL_PACK_BUFFER,bt.byteLength,Q.STREAM_READ),Q.readPixels(z,$,q,Y,mt.convert(de),mt.convert(Ut),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(Q.READ_FRAMEBUFFER,zt);let Ne=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await Qg(Q,Ne,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Ye),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,bt),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(Ye),Q.deleteSync(Ne),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,z=null,$=0){let q=Math.pow(2,-$),Y=Math.floor(_.image.width*q),bt=Math.floor(_.image.height*q),Lt=z!==null?z.x:0,yt=z!==null?z.y:0;te.setTexture2D(_,0),xt.activeTexture(Q.TEXTURE0),Q.copyTexSubImage2D(Q.TEXTURE_2D,$,0,0,Lt,yt,Y,bt),xt.unbindTexture()},this.copyTextureToTexture=function(_,z,$=null,q=null,Y=0,bt=0){let Lt,yt,Bt,zt,jt,de,Ut,ue,Ye,Ne=_.isCompressedTexture?_.mipmaps[bt]:_.image;if($!==null)Lt=$.max.x-$.min.x,yt=$.max.y-$.min.y,Bt=$.isBox3?$.max.z-$.min.z:1,zt=$.min.x,jt=$.min.y,de=$.isBox3?$.min.z:0;else{let ve=Math.pow(2,-Y);Lt=Math.floor(_.width*ve),yt=Math.floor(_.height*ve),_.isDataArrayTexture?Bt=Ne.depth:_.isData3DTexture?Bt=Math.floor(Ne.depth*ve):Bt=1,zt=0,jt=0,de=0}q!==null?(Ut=q.x,ue=q.y,Ye=q.z):(Ut=0,ue=0,Ye=0);let Ie=mt.convert(z.format),Rn=mt.convert(z.type),Dt;z.isData3DTexture?(te.setTexture3D(z,0),Dt=Q.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(te.setTexture2DArray(z,0),Dt=Q.TEXTURE_2D_ARRAY):(te.setTexture2D(z,0),Dt=Q.TEXTURE_2D),xt.activeTexture(Q.TEXTURE0),xt.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,z.flipY),xt.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),xt.pixelStorei(Q.UNPACK_ALIGNMENT,z.unpackAlignment);let Gn=xt.getParameter(Q.UNPACK_ROW_LENGTH),Me=xt.getParameter(Q.UNPACK_IMAGE_HEIGHT),Qr=xt.getParameter(Q.UNPACK_SKIP_PIXELS),In=xt.getParameter(Q.UNPACK_SKIP_ROWS),yc=xt.getParameter(Q.UNPACK_SKIP_IMAGES);xt.pixelStorei(Q.UNPACK_ROW_LENGTH,Ne.width),xt.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Ne.height),xt.pixelStorei(Q.UNPACK_SKIP_PIXELS,zt),xt.pixelStorei(Q.UNPACK_SKIP_ROWS,jt),xt.pixelStorei(Q.UNPACK_SKIP_IMAGES,de);let Ys=_.isDataArrayTexture||_.isData3DTexture,Vr=z.isDataArrayTexture||z.isData3DTexture;if(_.isDepthTexture){let ve=qt.get(_),An=qt.get(z),Ii=qt.get(ve.__renderTarget),Oe=qt.get(An.__renderTarget);xt.bindFramebuffer(Q.READ_FRAMEBUFFER,Ii.__webglFramebuffer),xt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let un=0;un<Bt;un++)Ys&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,qt.get(_).__webglTexture,Y,de+un),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,qt.get(z).__webglTexture,bt,Ye+un)),Q.blitFramebuffer(zt,jt,zt+Lt,jt+yt,Ut,ue,Ut+Lt,ue+yt,Q.DEPTH_BUFFER_BIT,Q.NEAREST);xt.bindFramebuffer(Q.READ_FRAMEBUFFER,null),xt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(Y!==0||_.isRenderTargetTexture||qt.has(_)){let ve=qt.get(_),An=qt.get(z);xt.bindFramebuffer(Q.READ_FRAMEBUFFER,I),xt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,L);for(let Ii=0;Ii<Bt;Ii++)Ys?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,ve.__webglTexture,Y,de+Ii):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,ve.__webglTexture,Y),Vr?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,An.__webglTexture,bt,Ye+Ii):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,An.__webglTexture,bt),Y!==0?Q.blitFramebuffer(zt,jt,zt+Lt,jt+yt,Ut,ue,Ut+Lt,ue+yt,Q.COLOR_BUFFER_BIT,Q.NEAREST):Vr?Q.copyTexSubImage3D(Dt,bt,Ut,ue,Ye+Ii,zt,jt,Lt,yt):Q.copyTexSubImage2D(Dt,bt,Ut,ue,zt,jt,Lt,yt);xt.bindFramebuffer(Q.READ_FRAMEBUFFER,null),xt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else Vr?_.isDataTexture||_.isData3DTexture?Q.texSubImage3D(Dt,bt,Ut,ue,Ye,Lt,yt,Bt,Ie,Rn,Ne.data):z.isCompressedArrayTexture?Q.compressedTexSubImage3D(Dt,bt,Ut,ue,Ye,Ne.width,Ne.height,Bt,Ie,Ne.data):Q.texSubImage3D(Dt,bt,Ut,ue,Ye,Lt,yt,Bt,Ie,Rn,Ne):_.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,bt,Ut,ue,Lt,yt,Ie,Rn,Ne.data):_.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,bt,Ut,ue,Ne.width,Ne.height,Ie,Ne.data):Q.texSubImage2D(Q.TEXTURE_2D,bt,Ut,ue,Lt,yt,Ie,Rn,Ne);xt.pixelStorei(Q.UNPACK_ROW_LENGTH,Gn),xt.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Me),xt.pixelStorei(Q.UNPACK_SKIP_PIXELS,Qr),xt.pixelStorei(Q.UNPACK_SKIP_ROWS,In),xt.pixelStorei(Q.UNPACK_SKIP_IMAGES,yc),bt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&Q.generateMipmap(Dt),xt.unbindTexture()},this.initRenderTarget=function(_){qt.get(_).__webglFramebuffer===void 0&&te.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?te.setTextureCube(_,0):_.isData3DTexture?te.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?te.setTexture2DArray(_,0):te.setTexture2D(_,0),xt.unbindTexture()},this.resetState=function(){O=0,U=0,G=null,xt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var mp=Math.PI/180,Lh=n=>n*n*n*(n*(6*n-15)+10),ho=(n,t,e)=>n<t?t:n>e?e:n,fs=(n,t,e=1)=>[n[0]+t[0]*e,n[1]+t[1]*e,n[2]+t[2]*e],El=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],ke=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],fo=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],ps=n=>{let t=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/t,n[1]/t,n[2]/t]},Dh=[["S",64],["S",36,{turbo:1}],["S",40],["C",100,45,{peralte:6}],["C",100,-45,{peralte:6}],["S",50,{x:1}],["C",92,90,{peralte:20,dy:5}],["S",120,{dy:5.4,y:1}],["C",62,120,{peralte:5}],["S",46,{dy:-1.6}],["S",36,{turbo:1}],["S",36],["R",40,1.1],["G",26,-1.4],["L",110,-4.6],["S",50],["C",70,-50,{peralte:5}],["S",40],["S",30,{turbo:1}],["O",27,27],["S",100,{dy:-1.2}],["C",64,110,{peralte:4}],["S",60,{cierra:1}],["C",60,-35,{peralte:4}],["C",60,35,{peralte:4}],["S",30],["C",100,90,{peralte:19}],["S",40]];function gp(n,t,e,i,s=0){let r=Math.cos(t),a=Math.sin(t),o=1/(n*a),l=e/(o*(1-i)),c=Math.round(l/1.5),u=l/c,d=6,h=x=>ho(Math.min(x,1-x)/i,0,1),f=[],p=0,v=0,m=0,g=0;for(let x=0;x<c;x++){let M=Math.cos(p),b=Math.sin(p);f.push({p:[v,m,g],u:[-a*b,M,r*b],c:s*o*h(x/c)*r*r/a});for(let C=0;C<d;C++){let y=o*h((x+(C+.5)/d)/c)*u/d,A=p+y/2;p+=y,v+=(r*r+a*a*Math.cos(A))*u/d,m+=a*Math.sin(A)*u/d,g+=r*a*(1-Math.cos(A))*u/d}}return{pts:f,fin:[v,m,g],L:l}}var RA={};function WC(n,t){return RA["O"+n+"_"+t]||=(()=>{let e=.9,i=Math.PI/2;for(let s=0;s<40;s++){let r=(e+i)/2;gp(n,r,2*Math.PI,.2).fin[2]>t?e=r:i=r}return gp(n,(e+i)/2,2*Math.PI,.2)})()}function KC(n,t,e){return RA["T"+n+"_"+t+"_"+e]||=(()=>{let i=t>1?.2:.3,s=t*2*Math.PI/(n*(1-i)),r=ho(e*s,.3,.8);return gp(1/(s*r),Math.asin(r),t*2*Math.PI,i,1.4)})()}function aa(n,t,e=[0,t,0],i=0){let s=[],r=[],a=e,o=i,l=0,c=h=>[Math.sin(h),0,Math.cos(h)],u=h=>[-Math.cos(h),0,Math.sin(h)],d=(h,f)=>s.push({p:h,bank:0,up:null,gap:0,boost:0,loop:0,rampa:0,malla:0,roll:0,cv:0,pz:l,...f});return n.forEach(([h,f,p,v],m)=>{if(r.push(s.length),l=m,h==="S"||h==="R"||h==="G"||h==="L"){let g=(h==="S"?p:{})||{},x=h==="S"?g.dy||0:p,M=Math.max(3,f),b=n[m-1],C=h==="G"?(2*b[2]/b[1]-x/M)*M/Math.PI:0,y=Math.max(2,Math.round(M/1.5)),A=a,w=c(o);for(let R=0;R<y;R++){let T=R/y,D=h==="R"?x*T*T:h==="L"?x*(2*T-T*T):h==="G"?x*T+Math.sin(Math.PI*T)*C:x*Lh(T);g.baches&&(D+=g.alto*.5*(1-Math.cos(2*Math.PI*g.baches*T))*Lh(ho(Math.min(T,1-T)*g.baches,0,1))),d(fs(fs(A,w,M*T),[0,1,0],D),{gap:h==="G"?1:0,boost:g.turbo||0,rampa:h==="R"||h==="L"?1:0,malla:h==="G"||h==="L"&&M*T<84||h==="R"&&T>.7?1:0})}a=fs(fs(A,w,M),[0,1,0],x)}else if(h==="C"){let g=v||{},x=.24,M=p*mp,b=Math.sign(M),C=Math.abs(M)*f/(1-x),y=Math.round(C/1.5),A=C/y,w=6,R=a[1],T=E=>ho(Math.min(E,1-E)/x,0,1)/f,D=a,P=o;for(let E=0;E<y;E++){let I=E/y;d([D[0],R+(g.dy||0)*Lh(I),D[2]],{boost:g.turbo||0,bank:b*(g.peralte||0)*mp*Lh(ho(Math.min(I,1-I)/.3,0,1))});for(let L=0;L<w;L++){let O=(E+(L+.5)/w)/y,U=b*T(O)*A/w;P-=U/2,D=fs(D,c(P),A/w),P-=U/2}}o=P,a=[D[0],R+(g.dy||0),D[2]]}else if(h==="O"||h==="T"){let g=h==="O"?WC(f,Math.abs(p)):KC(f,Math.abs(p),v),x=Math.sign(p),M=c(o),b=u(o),C=a,y=A=>[M[0]*A[0]+b[0]*A[2]*x,A[1],M[2]*A[0]+b[2]*A[2]*x];for(let A of g.pts)d(fs(C,y(A.p)),{up:y(A.u),loop:1,...h==="T"?{roll:1,cv:A.c}:{}});a=fs(fs(C,M,g.fin[0]),b,g.fin[2]*x)}}),{pts:s,p:a,yaw:o,bordes:r}}function Tl(n,t,e,i,s,r,a=10.5+2,o=46){let{pts:l,N:c,length:u}=n,d=a*a;for(let h=0;h<c;h+=2){let f=l[h],p=f.p[0]-t,v=f.p[2]-e;if(p*p+v*v>d)continue;let m=Math.abs(f.s-r);if(n.abierta||(m=Math.min(m,u-m)),m>o&&s>f.p[1]-2.6&&i<f.p[1]+7)return!0}return!1}function hr(n=Dh,t=14){n=n.map(h=>h.map(f=>typeof f=="object"?{...f}:f));let e=n.some(h=>h[2]&&h[2].meta);if(!e){let h=n.findIndex(m=>m[2]&&m[2].x),f=n.findIndex(m=>m[2]&&m[2].y),p=n.findIndex(m=>m[2]&&m[2].cierra),v=n.reduce((m,g)=>m+(g[0]==="C"?g[2]:0),0);if(Math.abs(v)!==360)throw new Error("el circuito gira "+v+"\xB0");if(h>=0&&f>=0){let m=g=>n.slice(0,g).reduce((x,M)=>x-(M[0]==="C"?M[2]*mp:0),0);for(let g=0;g<3;g++){let x=aa(n,t).p,M=m(h),b=m(f),C=Math.sin(M)*Math.cos(b)-Math.sin(b)*Math.cos(M);n[h][1]+=(-x[0]*Math.cos(b)+x[2]*Math.sin(b))/C,n[f][1]+=(-Math.sin(M)*x[2]+Math.cos(M)*x[0])/C}p>=0&&(n[p][2].dy=(n[p][2].dy||0)+t-aa(n,t).p[1])}}let{pts:i,p:s,bordes:r}=aa(n,t),a=i.length,o=e?h=>i[h<0?0:h>=a?a-1:h]:h=>i[(h+a)%a],l=0;i.forEach((h,f)=>{h.t=ps(El(o(f+1).p,o(f-1).p));let p=h.up||[0,1,0];if(p=ps(fs(p,h.t,-ke(p,h.t))),h.bank){let v=fo(h.t,p);p=ps(fs([p[0]*Math.cos(h.bank),p[1]*Math.cos(h.bank),p[2]*Math.cos(h.bank)],v,Math.sin(h.bank)))}h.up=p,h.r=ps(fo(h.t,p)),h.s=l,h.len=Math.hypot(...El(o(f+1).p,h.p))||1.5,l+=h.len}),i.forEach((h,f)=>{let p=o(f-1),v=o(f+1),m=p.len+h.len,g=El(v.t,p.t);h.kr=ke(g,h.r)/m,h.ku=ke(g,h.up)/m,h.tw=ke(El(v.r,p.r),h.up)/m,h.dcv=(v.cv-p.cv)/m});let c=n.findIndex(h=>h[2]&&h[2].meta),u={pts:i,length:l,N:a,layout:n,bordes:r,abierta:e,y0:t,error:e?0:Math.hypot(...El(s,[0,t,0]))};u.s0=e?26:6,u.meta=e?i[r[c]].s:l;let d=Math.max(2,Math.min(4,Math.round((u.meta-u.s0)/850)));u.cps=[];for(let h=1;h<=d;h++){let f=u.s0+(u.meta-u.s0)*h/(d+1),p=i.findIndex(v=>v.s>=f);for(let v=0;v<200;v++){let m=[i[p+v],i[p-v]].find(g=>g&&!g.gap&&!g.loop&&!g.rampa&&!g.malla&&g.s>80&&g.s<u.meta-80&&!Tl(u,g.p[0],g.p[2],g.p[1]-1,g.p[1]+14,g.s,25,60));if(m){u.cps.push(m.s);break}}}return u.cps=u.cps.filter((h,f,p)=>!f||h-p[f-1]>120),u}var Ap=()=>({i:0,k:0,s:0,p:[0,0,0],t:[0,0,1],up:[0,1,0],n:[0,1,0],r:[-1,0,0],d:0,h:0,kr:0,ku:0,tw:0,gap:0,boost:0,loop:0,rampa:0,malla:0,roll:0,cv:0,dcv:0});function IA(n,t,e,i){let{pts:s,N:r}=n,a=s[t],o=s[t+1<r?t+1:n.abierta?r-1:0],l=a.len,c=e*e,u=c*e,d=2*u-3*c+1,h=(u-2*c+e)*l,f=3*c-2*u,p=(u-c)*l,v=1-e,m=i.p,g=i.t,x=i.up,M=i.r;m[0]=a.p[0]*d+a.t[0]*h+o.p[0]*f+o.t[0]*p,m[1]=a.p[1]*d+a.t[1]*h+o.p[1]*f+o.t[1]*p,m[2]=a.p[2]*d+a.t[2]*h+o.p[2]*f+o.t[2]*p;let b=a.t[0]*v+o.t[0]*e,C=a.t[1]*v+o.t[1]*e,y=a.t[2]*v+o.t[2]*e,A=1/(Math.sqrt(b*b+C*C+y*y)||1);g[0]=b*A,g[1]=C*A,g[2]=y*A,b=a.up[0]*v+o.up[0]*e,C=a.up[1]*v+o.up[1]*e,y=a.up[2]*v+o.up[2]*e;let w=b*g[0]+C*g[1]+y*g[2];b-=g[0]*w,C-=g[1]*w,y-=g[2]*w,A=1/(Math.sqrt(b*b+C*C+y*y)||1),x[0]=b*A,x[1]=C*A,x[2]=y*A,M[0]=g[1]*x[2]-g[2]*x[1],M[1]=g[2]*x[0]-g[0]*x[2],M[2]=g[0]*x[1]-g[1]*x[0];let R=i.n;return R[0]=x[0],R[1]=x[1],R[2]=x[2],i.i=t,i.k=e,i.s=a.s+l*e,i.d=i.h=0,i.kr=a.kr*v+o.kr*e,i.ku=a.ku*v+o.ku*e,i.tw=a.tw*v+o.tw*e,i.gap=a.gap,i.boost=a.boost,i.loop=a.loop,i.rampa=a.rampa,i.malla=a.malla,i.roll=a.roll,i.cv=a.cv*v+o.cv*e,i.dcv=a.dcv*v+o.dcv*e,i}function qe(n,t,e=Ap()){let{pts:i,N:s,length:r}=n;t=n.abierta?ho(t,0,r-.01):(t%r+r)%r;let a=Math.min(s-1,Math.floor(t/r*s));for(;a>0&&i[a].s>t;)a--;for(;a<s-1&&i[a+1].s<=t;)a++;return IA(n,a,Math.min(1,(t-i[a].s)/i[a].len),e)}function xi(n,t,e,i=Ap()){let{pts:s,N:r,abierta:a}=n,o=e|0,l,c,u,d,h,f=0,p=0;for(let A=0;A<80;A++){if(l=s[o],c=s[o+1<r?o+1:a?r-1:0],u=t[0]-c.p[0],d=t[1]-c.p[1],h=t[2]-c.p[2],p=u*c.t[0]+d*c.t[1]+h*c.t[2],p>0){if(a&&o>=r-2){f=1,p=0;break}o=o+1<r?o+1:0;continue}if(u=t[0]-l.p[0],d=t[1]-l.p[1],h=t[2]-l.p[2],f=u*l.t[0]+d*l.t[1]+h*l.t[2],f<0){if(a&&o<=0){f=0,p=-1;break}if(o=o>0?o-1:r-1,A>40)break;continue}break}let v=f/(f-p||1);IA(n,o,v>=0?Math.min(v,1):0,i);let m=t[0]-i.p[0],g=t[1]-i.p[1],x=t[2]-i.p[2],M=i.r,b=i.up,C=i.t;if(i.d=m*M[0]+g*M[1]+x*M[2],i.h=m*b[0]+g*b[1]+x*b[2],i.cv||i.dcv){let A=i.d,w=i.cv*A,R=w*A/2,T=-(A*i.tw+i.dcv*A*A/2+w*i.tw*R)/Math.max(.4,1-i.kr*A-i.ku*R),D=1/Math.sqrt(1+w*w+T*T);i.h=(i.h-R)/Math.sqrt(1+w*w);for(let P=0;P<3;P++)i.n[P]=(b[P]-M[P]*w+C[P]*T)*D;return i}let y=-i.d*i.tw/Math.max(.4,1-i.kr*i.d);if(Math.abs(y)>1e-5){u=b[0]+C[0]*y,d=b[1]+C[1]*y,h=b[2]+C[2]*y;let A=1/Math.sqrt(u*u+d*d+h*h);i.n[0]=u*A,i.n[1]=d*A,i.n[2]=h*A}return i}var Hi=Ap;var Nh=n=>t=>{let e=n.length-1;if(t<=n[0][0])return n[0][1];if(t>=n[e][0])return n[e][1];for(e=1;t>n[e][0];)e++;let[i,s]=n[e-1],[r,a]=n[e];return s+(a-s)*(t-i)/(r-i)},LA=n=>t=>{let e=n.length-1;for(;e&&t<n[e][0];)e--;return n[e][1]},Pt={volante:20,dir0:2,dir1:.85,rigidez:20,lado:[[0,80],[100,80],[200,75],[300,67],[400,60],[500,55]],desliza:.35,bloquea:.2,sobra:.018,gira:[[-100,7],[0,16],[50,10.4],[100,8.5],[150,6.8],[200,5.5],[300,4.25],[400,4],[500,3.75]],par:.08,palanca:1.4938,inercia:.48,despacio:30,motor:[[0,16],[101,11],[201,7],[401,5.5],[801,1]],patina:10,atras:[[-150,.1],[-100,1.5],[-50,8],[0,30]],vReversa:10,freno0:1,freno1:1.75,freno:30,frenoAtras:50,porRueda:.5,suelto0:1,suelto1:.3,turbo:5,turboT:.25,pared:[[0,0],[50,12],[100,24],[200,48],[400,70]],paredT:.5,carga:[[0,.1],[.6,.3],[.975,1]],muelle:40,extiende:.2,recorre:.7,rpm:11e3,rel:[400,370,220,160,110,85],sube:[0,.95,.9,.95,.95,9],baja:[0,0,.5,.57,.55,.6]},qC=Nh(Pt.lado),DA=Nh(Pt.gira),XC=LA(Pt.motor),YC=LA(Pt.pared),jC=Nh(Pt.atras),ZC=Nh(Pt.carga),vp=3.6,$C=(n,t)=>n>t?t:n<-t?-t:n,tS=n=>ZC(1-Math.max(0,Pt.extiende-n/Pt.muelle)/Pt.recorre),Fh=n=>2*Pt.palanca*DA(n*vp)/(4*Pt.palanca*Pt.palanca*Pt.par*Pt.rigidez)*Math.sin(Math.min(1,n/Pt.despacio)*Math.PI/2),xp=()=>({desl:[0,0,0,0],traza:0,rpm:0,marcha:1,modo:0,espera:0,embrague:1,reversa:0,turboT:0,paredT:0,frenoF:0,exige:0});function eS(n,t,e,i,s,r){let a=(n.reversa?i:e)>.1;if(n.espera>0&&(n.espera-=r),!s||n.espera>0)n.rpm+=(a?6e3:-3e3)*r;else{let o=Math.abs(t)*Pt.rel[1];if(n.modo===2?a&&t<3&&t>-2?n.rpm+=1e4*r:(n.rpm-=4e3*r,n.rpm<=o&&(n.rpm=o,n.modo=0)):(n.embrague=n.traza&&a?Math.min(1.15,n.embrague+(1.15-n.embrague)*.3*r):1,o=!n.reversa==!n.marcha?0:Math.abs(t)*n.embrague*Pt.rel[n.marcha],o<=n.rpm?(n.rpm-=(a?n.traza?3e3:17e3:4e3)*r,n.rpm<o&&(n.modo=0)):(n.rpm+=11500*r,n.rpm>o&&(n.modo=0)),a&&!n.reversa&&!n.modo&&t>-2&&t<3&&(n.modo=2,n.marcha||(n.marcha=1,n.espera=.025))),n.modo<2){let l=c=>{n.marcha=c,n.modo=1,n.espera=.025};n.reversa?n.marcha&&(n.modo=1,n.rpm<1e3&&l(0)):n.marcha?o>Pt.sube[n.marcha]*Pt.rpm?l(n.marcha+1):n.marcha>1&&o<Pt.baja[n.marcha]*Pt.rpm&&l(n.marcha-1):(n.modo=1,n.rpm<1e3&&l(1))}}n.rpm=n.rpm<0?0:n.rpm>Pt.rpm?Pt.rpm:n.rpm}var dr=[0,0,0];function Mp(n,t,e,i,s,r,a,o,l,c=1,u=1){let d=o[0]+o[1]+o[2]+o[3]>0;if(eS(n,t,r,a,d,l),dr[0]=dr[1]=dr[2]=0,!d)return n.traza=0,n.exige=0,n.frenoF=0,dr;let h=t*vp,f=Math.hypot(t,e),p=qC(h),v=s*Math.asin(1/(Math.abs(t)*Pt.dir1+Pt.dir0)),m=Math.cos(v),g=Math.sin(v),x=0,M=0,b=0,C=0,y=0,A=0,w=0,R=0;for(let G=0;G<4;G++){if(!(o[G]>0)){n.desl[G]=0;continue}let F=G<2,X=F?e*m-t*g:e,at=-Pt.rigidez*X,dt=p*c*tS(o[G])*(n.desl[G]?Pt.desliza*(a>.1?Pt.bloquea:1):1),Et=at;n.desl[G]=0,Math.abs(at)>dt&&(n.desl[G]=x=1,Et=(1-Pt.sobra)*(at>0?dt:-dt)+Pt.sobra*at),dt>0&&(y=Math.max(y,Math.abs(at)/dt)),w+=F?Et*m:Et,F&&(A-=Et*g)}let T=f<.7?0:f<Pt.despacio?Math.sin(f/Pt.despacio*Math.PI/2):1,D=n.reversa?-1:1;for(let G of[Pt.palanca,-Pt.palanca]){let F=-Pt.rigidez*(e+i*G);Math.abs(F)>p&&(M+=2*Math.abs(F),b+=2*p,C=1),R+=2*G*(Pt.par*F+(G>0?D*T*s*DA(h)*(n.giroK||1):0))}a>.1&&t<Pt.vReversa&&Math.abs(e)<2&&(n.reversa=1),r>.1&&(t>-.6||Math.abs(e)>2)&&(n.reversa=0),r<.1&&a<.1&&(n.reversa=t>0||Math.abs(t)<2?0:1),t>0&&n.turboT>0&&(n.reversa=0);let P=b?$C((M-b)/b,1):0,E=n.reversa?jC(h):XC(h),I=n.modo===1?0:P*Pt.patina+(1-P)*E;A+=(n.turboT>0?Pt.turbo*E:0)*u+(n.reversa?-a:r)*I*u;let L=0,O=Math.abs(t),U=t>0?a:r>.1?r:0;if(U>0&&O>0&&!(n.reversa&&t<=0&&!r)){L=(Pt.freno1*O+Pt.freno0)*U;for(let F of n.desl)F&&(L*=Pt.porRueda);let G=(t>0?Pt.freno:Pt.frenoAtras)*(x?2:1);L>G&&(L=G,C=1,n.desl[0]=n.desl[1]=n.desl[2]=n.desl[3]=1),L=Math.min(L,O/l),A-=Math.sign(t)*L*u}return n.traza=C,n.exige=y,n.frenoF=L,dr[0]=A,dr[1]=w,dr[2]=R*Pt.inercia,dr}function NA(n,t,e,i){if(t<.001)return 0;let s=0;return(n.reversa?i:e)<.001&&(s+=Pt.suelto0/t+Pt.suelto1),n.paredT>0&&(s+=YC(t*vp)/t),s}var pr=1/240,zA=30,nS=25,ie={ver:9,a:1.4,via:.94,hc:.46,Ix:2.083,Iy:2.083,Iz:.833,k:105,k3:5200,cb:6.5,cr:9.5,tope:.15,bajaD:.097,bajaF:.084,cargaMax:62,giroGolpe:.55,roceGolpe:.3,aire1:.4,aire2:.2,aireV:.03},fr=(n,t,e)=>n<t?t:n>e?e:n,iS=(n,t,e)=>n+(t-n)*e,bp=1,Ph=[[1,1],[-1,1],[1,-1],[-1,-1]],yp=[[1.02,2.12],[-1.02,2.12],[1.02,-2],[-1.02,-2]],GA=ie.hc+zA/(4*ie.k+1);function oa(n,t=n.s0??6,e=0){let i={p:[0,0,0],v:[0,0,0],q:[0,0,0,1],w:[0,0,0],wt:[0,0,0],f:[0,0,1],u:[0,1,0],l:[1,0,0],i:0,s:t,d:0,h:0,n:[0,1,0],vel:0,t:0,done:!1,vuelta:0,comp:[.06,.06,.06,.06],toca:[1,1,1,1],carga:[7.5,7.5,7.5,7.5],suelo:4,air:!1,airT:0,e:xp(),st:0,gas:0,brake:0,delta:0,beta:0,giro:0,dr:0,drOn:0,patina:[0,0],amax:45,frenoD:0,aireG:0,boostT:0,hit:0,raspa:0,raspaLado:0,landed:0,fell:0,ido:0,idoG:0,tierra:0,moja:0,chof:0,pTierra:[0,0,0],fuera:0,volcado:0,parado:0,marcha:1,rpm:.2,cambio:0,nc:0,seguro:{s:t,v:30},segT:0,q2:null,T:Hi(),W:Hi()};return Uh(n,i,t,0,e),i}function Uh(n,t,e,i,s){let r=qe(n,e);for(let a=0;a<3;a++)t.p[a]=r.p[a]+r.r[a]*i+r.up[a]*ie.hc,t.v[a]=r.t[a]*s,t.w[a]=0;t.f=r.t.slice(),t.u=r.up.slice(),t.l=fo(t.u,t.f),t.q=sS(t.l,t.u,t.f),t.i=r.i,t.s=e,t.d=i,t.n=r.up.slice(),t.np=null,t.suelo=4,t.air=!1,t.airT=0,t.dr=t.drOn=0,t.boostT=0,t.st=0,t.vel=s,t.fuera=t.volcado=t.parado=t.ido=t.idoG=t.moja=0,t.comp=[.06,.06,.06,.06],t.sTot=t.sTot??e,t.q2=r,t.aireG=0,t.e=xp();for(let a of[2,3,4,5])s*Pt.rel[a-1]>Pt.sube[a-1]*Pt.rpm&&(t.e.marcha=a);t.e.rpm=s*Pt.rel[t.e.marcha],t.marcha=t.e.marcha,t.cambio=0}function sS(n,t,e){let i=n[0]+t[1]+e[2],s,r,a,o,l;return i>0?(l=.5/Math.sqrt(i+1),o=.25/l,s=(t[2]-e[1])*l,r=(e[0]-n[2])*l,a=(n[1]-t[0])*l):n[0]>t[1]&&n[0]>e[2]?(l=2*Math.sqrt(1+n[0]-t[1]-e[2]),o=(t[2]-e[1])/l,s=.25*l,r=(t[0]+n[1])/l,a=(e[0]+n[2])/l):t[1]>e[2]?(l=2*Math.sqrt(1+t[1]-n[0]-e[2]),o=(e[0]-n[2])/l,s=(t[0]+n[1])/l,r=.25*l,a=(e[1]+t[2])/l):(l=2*Math.sqrt(1+e[2]-n[0]-t[1]),o=(n[1]-t[0])/l,s=(e[0]+n[2])/l,r=(e[1]+t[2])/l,a=.25*l),[s,r,a,o]}function FA(n){let[t,e,i,s]=n.q;n.l[0]=1-2*(e*e+i*i),n.l[1]=2*(t*e+s*i),n.l[2]=2*(t*i-s*e),n.u[0]=2*(t*e-s*i),n.u[1]=1-2*(t*t+i*i),n.u[2]=2*(e*i+s*t),n.f[0]=2*(t*i+s*e),n.f[1]=2*(e*i-s*t),n.f[2]=1-2*(t*t+e*e)}function PA(n,t,e,i){let[s,r,a,o]=n.q,l=t/2,c=e/2,u=i/2,d=s+l*o+c*a-u*r,h=r+c*o+u*s-l*a,f=a+u*o+l*r-c*s,p=o-l*s-c*r-u*a,v=1/Math.hypot(d,h,f,p);n.q[0]=d*v,n.q[1]=h*v,n.q[2]=f*v,n.q[3]=p*v}function rS(n,t,e,i){let s=(t*n.l[0]+e*n.l[1]+i*n.l[2])/ie.Ix,r=(t*n.u[0]+e*n.u[1]+i*n.u[2])/ie.Iy,a=(t*n.f[0]+e*n.f[1]+i*n.f[2])/ie.Iz;n.w[0]+=s*n.l[0]+r*n.u[0]+a*n.f[0],n.w[1]+=s*n.l[1]+r*n.u[1]+a*n.f[1],n.w[2]+=s*n.l[2]+r*n.u[2]+a*n.f[2]}function ms(n,t,e,i,s,r=1){n.v[0]+=e,n.v[1]+=i,n.v[2]+=s,rS(n,(t[1]*s-t[2]*i)*r,(t[2]*e-t[0]*s)*r,(t[0]*i-t[1]*e)*r)}function Bl(n,t,e){let i=n.w[0]+n.wt[0],s=n.w[1]+n.wt[1],r=n.w[2]+n.wt[2];return(n.v[0]+s*t[2]-r*t[1])*e[0]+(n.v[1]+r*t[0]-i*t[2])*e[1]+(n.v[2]+i*t[1]-s*t[0])*e[2]}function Oh(n,t,e){let i=t[1]*e[2]-t[2]*e[1],s=t[2]*e[0]-t[0]*e[2],r=t[0]*e[1]-t[1]*e[0],a=i*n.l[0]+s*n.l[1]+r*n.l[2],o=i*n.u[0]+s*n.u[1]+r*n.u[2],l=i*n.f[0]+s*n.f[1]+r*n.f[2];return 1+a*a/ie.Ix+o*o/ie.Iy+l*l/ie.Iz}var po=(n,t,e,i)=>[n.l[0]*t+n.u[0]*e+n.f[0]*i,n.l[1]*t+n.u[1]*e+n.f[1]*i,n.l[2]*t+n.u[2]*e+n.f[2]*i],UA=(n,t,e)=>n<t?0:n>e?1:1-Math.cos((n-t)/(e-t)*Math.PI/2),Mi=10.5,bi=[0,0,0];function Hh(n,t,e,i=pr){if(t.done)return;Mi=n.half||10.5,t.t+=i,t.hit=0,t.landed=0,t.tierra=0,t.chof=0,t.raspa=Math.max(0,t.raspa-i*8);let s=fr(+e.steer||0,-1,1),r=Pt.volante*i;t.st+=fr(s-t.st,-r,r),t.gas=e.gas,t.brake=e.brake,FA(t);let a=xi(n,t.p,t.i,t.T);t.i=a.i,t.q2=a,t.h=a.h,t.d=a.d;let o=a.s-t.s;n.abierta||(o<-n.length/2&&(o+=n.length),o>n.length/2&&(o-=n.length)),t.s=a.s,t.sTot+=o;let l=a.n,c=t.suelo>=2;t.n=l;let u=0;if(t.wt[0]=t.wt[1]=t.wt[2]=0,c&&t.np){let M=t.np[1]*l[2]-t.np[2]*l[1],b=t.np[2]*l[0]-t.np[0]*l[2],C=t.np[0]*l[1]-t.np[1]*l[0],y=ke(t.np,l);if(Math.abs(M)+Math.abs(b)+Math.abs(C)>1e-9&&y>.5){let A=1/(1+y),w=D=>{let P=b*D[2]-C*D[1],E=C*D[0]-M*D[2],I=M*D[1]-b*D[0];return[D[0]+P+A*(b*I-C*E),D[1]+E+A*(C*P-M*I),D[2]+I+A*(M*E-b*P)]},R=w(t.v);u=((R[0]-t.v[0])*l[0]+(R[1]-t.v[1])*l[1]+(R[2]-t.v[2])*l[2])/i,t.v=R,t.w=w(t.w),PA(t,M,b,C),FA(t),t.wt[0]=M/i,t.wt[1]=b/i,t.wt[2]=C/i;let T=-fr(u,-1e9,ie.cargaMax)*i;t.v[0]+=l[0]*T,t.v[1]+=l[1]*T,t.v[2]+=l[2]*T}}t.nc=u,t.np=c?[l[0],l[1],l[2]]:null,t.v[1]-=(t.suelo?zA:nS)*i,t.vel=Math.hypot(t.v[0],t.v[1],t.v[2]);let d=0,h=[],f=t.comp.slice();for(let M=0;M<4;M++){let b=po(t,Ph[M][0]*ie.via,0,Ph[M][1]*ie.a);bi[0]=t.p[0]+b[0],bi[1]=t.p[1]+b[1],bi[2]=t.p[2]+b[2];let C=xi(n,bi,t.i,t.W),y=ke(t.u,C.n),A=-1;if(!C.gap&&Math.abs(C.d)<Mi+.4&&C.h>-.9&&y>.35&&(A=GA-C.h/y),A>0){d++;let w=a.loop?l:C.n,R=Bl(t,b,C.n),T=Math.max(0,ie.k*Math.min(A,ie.tope)+ie.k3*Math.pow(Math.min(A,ie.tope),3)*.5-(R<0?ie.cb:ie.cr)*R);ms(t,b,w[0]*T*i,w[1]*T*i,w[2]*T*i),t.carga[M]+=(T-t.carga[M])*Math.min(1,i*45),A>ie.tope&&h.push([b,C.n.slice(),A-ie.tope,Oh(t,b,C.n),w===l?l.slice():null])}else t.carga[M]*=Math.max(0,1-i*30);t.toca[M]=A>0?1:0,t.comp[M]=fr(A,-.06,ie.tope+.02)}let p=t.air;t.suelo=d,t.air=d===0,t.air&&(t.airT+=i),d>=1?oS(t,e,a,i):lS(t,e,i);let v=Math.min(1,NA(t.e,t.vel,e.gas,e.brake)*i);t.v[0]-=t.v[0]*v,t.v[1]-=t.v[1]*v,t.v[2]-=t.v[2]*v,t.e.turboT=Math.max(0,t.e.turboT-i),t.e.paredT=Math.max(0,t.e.paredT-i),t.boostT=t.e.turboT,p&&!t.air&&t.airT>.12&&(t.landed=Math.max(t.landed,-ke(t.v,l)));let m=-ke(t.v,l);for(let M=0;M<5&&h.length;M++)for(let[b,C,y,A,w]of h){let R=Bl(t,b,C),T=Math.min(2.5,y*14);if(R<T){let D=(T-R)/A,P=w||C;ms(t,b,P[0]*D,P[1]*D,P[2]*D)}}h.length&&m>6&&(t.landed=Math.max(t.landed,m)),t.air||(t.airT=0),(ke(t.u,l)<.75||t.air)&&cS(n,t,i),uS(n,t,a,i),n.suelo&&(t.ido||a.h<-1||Math.abs(a.d)>Mi+.8)&&hS(n,t,i);let g=Math.hypot(t.w[0],t.w[1],t.w[2]);if(g>9)for(let M=0;M<3;M++)t.w[M]*=9/g;for(let M=0;M<3;M++)t.p[M]+=t.v[M]*i;PA(t,t.w[0]*i,t.w[1]*i,t.w[2]*i),dS(n,t,e,a,i);let x=n.meta??n.length;t.sTot>=x&&!t.ido&&wp(t)&&(t.done=!0,t.t-=Math.min(i,(t.sTot-x)/Math.max(5,ke(t.v,a.t))))}var aS=(n,t,e)=>{n.w[0]-=t[0]*e,n.w[1]-=t[1]*e,n.w[2]-=t[2]*e},OA=[0,0,0,0];function oS(n,t,e,i){let s=e.n,r=n.e,a=ke(n.f,s),o=ps([n.f[0]-s[0]*a,n.f[1]-s[1]*a,n.f[2]-s[2]*a]),l=fo(o,s),c=ke(n.v,o),u=ke(n.v,l),d=-ke(n.w,s),h=Math.hypot(c,u),f=t.brake>.1;e.boost&&Math.abs(e.d)<6&&c>0&&(r.turboT=Pt.turboT);for(let R=0;R<4;R++)OA[R]=n.toca[R]?Math.max(.01,n.carga[R]):0;let p=Math.abs(n.u[1]),v=Mp(r,c,u,d,n.st,t.gas,t.brake,OA,i,UA(p,.3,.7),UA(p,.4,.7)),m=v[0],g=v[1],x=v[2],M=Fh(h);n.amax=Math.max(8,h*M);let b=-ie.bajaD,C=-ie.bajaF,y=m*i,A=g*i;ms(n,[s[0]*C,s[1]*C,s[2]*C],o[0]*y,o[1]*y,o[2]*y),ms(n,[s[0]*b,s[1]*b,s[2]*b],l[0]*A,l[1]*A,l[2]*A),aS(n,s,x*i);let w=r.desl[0]+r.desl[1]+r.desl[2]+r.desl[3]>1&&h>8?fr(Math.abs(u)/7,0,1):0;n.frenoD=f?n.frenoD+i:0,n.beta=h>3?Math.atan2(u,c):0,n.giro=n.aireG=d,n.dr+=(w-n.dr)*Math.min(1,i*14),n.drOn=w>.15?1:0,n.patina[0]=n.patina[1]=r.exige,n.delta+=(n.st*iS(.46,.17,Math.min(1,h/60))-n.delta)*Math.min(1,i*30),n.marcha=Math.max(1,r.marcha),n.cambio=r.modo===1?1:0,n.rpm=r.rpm/Pt.rpm}function lS(n,t,e){let i=n.e;Mp(i,n.vel,0,0,0,t.gas,t.brake,[0,0,0,0],e),n.marcha=Math.max(1,i.marcha),n.cambio=0,n.rpm=i.rpm/Pt.rpm;let s=ke(n.w,n.l),r=-ke(n.w,n.u),a=ke(n.w,n.f),o=1,l=n.st;l*n.aireG>1e-4&&Math.abs(r)<3.14?r=n.aireG:(Math.abs(l)>.01&&Math.abs(n.aireG)>.001&&(o=3),n.aireG=r),t.brake>.01&&s>0&&(s=0);let c=o*(ie.aire1+ie.aire2*Math.hypot(s,r,a))*e;s-=s*c/ie.Ix,r-=l*n.aireG>1e-4&&o===1?0:r*c/ie.Iy,a-=a*c/ie.Iz;for(let u=0;u<3;u++)n.w[u]=n.l[u]*s-n.u[u]*r+n.f[u]*a,n.v[u]*=1-ie.aireV*e;n.frenoD=t.brake>.1?n.frenoD+e:0,n.giro=r,n.dr=Math.max(0,n.dr-e*2),n.drOn=0,n.patina[0]=n.patina[1]=0,n.beta=0}function cS(n,t,e){for(let[i,s]of yp)for(let r of[-.28,.55]){let a=po(t,i*.85,r,s);bi[0]=t.p[0]+a[0],bi[1]=t.p[1]+a[1],bi[2]=t.p[2]+a[2];let o=xi(n,bi,t.i,t.W);if(o.gap||o.h>0||o.h<-1.1||Math.abs(o.d)>Mi+.3)continue;let l=Bl(t,a,o.n),c=Math.min(3,-o.h*12);if(l>=c)continue;let u=(c-l)/Oh(t,a,o.n);ms(t,a,o.n[0]*u,o.n[1]*u,o.n[2]*u,ie.giroGolpe);let d=[t.v[0]-o.n[0]*l,t.v[1]-o.n[1]*l,t.v[2]-o.n[2]*l],h=Math.hypot(...d)||1,f=-Math.min(ie.roceGolpe*u,h*.3)/h;ms(t,a,d[0]*f,d[1]*f,d[2]*f,ie.giroGolpe),t.landed=Math.max(t.landed,-l),t.raspa=Math.max(t.raspa,.5)}}function uS(n,t,e,i){if(e.gap||Math.abs(e.d)<Mi-2.9||Math.abs(e.d)>Mi+.6)return;let s=Mi-.05;for(let r=0;r<2;r++)for(let[a,o]of yp){let l=po(t,a,-.1,o);bi[0]=t.p[0]+l[0],bi[1]=t.p[1]+l[1],bi[2]=t.p[2]+l[2];let c=xi(n,bi,t.i,t.W),u=Math.abs(c.d)-s;if(u<=0||u>2.6||c.gap||c.h<-.8||c.h>1.35)continue;let d=-Math.sign(c.d),h=[c.r[0]*d,c.r[1]*d,c.r[2]*d],f=Bl(t,l,h);if(!r){let p=Math.min(u,.5)*.25;for(let v=0;v<3;v++)t.p[v]+=h[v]*p}if(f<0){let p=-f/Oh(t,l,h);ms(t,l,h[0]*p,h[1]*p,h[2]*p,ie.giroGolpe);let v=ke(t.v,c.t),m=-Math.sign(v)*Math.min(Math.abs(v),ie.roceGolpe*p);ms(t,l,c.t[0]*m,c.t[1]*m,c.t[2]*m,ie.giroGolpe),t.e.paredT=Pt.paredT,-f>1.2&&(t.hit=Math.max(t.hit,-f)),t.raspa=1,t.raspaLado=Math.sign(c.d)}}}var wp=n=>Math.abs(n.d)<Mi+1&&n.h>-2;function hS(n,t,e){for(let[i,s]of yp)for(let r of[-.4,.5]){let a=po(t,i*.92,r,s*.95),o=t.p[0]+a[0],l=t.p[1]+a[1],c=t.p[2]+a[2],u=n.suelo(o,c);if(l>=u)continue;let d=ps([n.suelo(o-1,c)-n.suelo(o+1,c),2,n.suelo(o,c-1)-n.suelo(o,c+1)]),h=Bl(t,a,d),f=Math.min(3,(u-l)*8);if(h>=f)continue;-h>t.tierra&&(t.tierra=-h,t.pTierra[0]=o,t.pTierra[1]=u,t.pTierra[2]=c);let p=(f-h*(h<-3?1.32:1))/Oh(t,a,d);ms(t,a,d[0]*p,d[1]*p,d[2]*p,.5);let v=ke(t.v,d),m=[t.v[0]-d[0]*v,t.v[1]-d[1]*v,t.v[2]-d[2]*v],g=Math.hypot(...m)||1,x=-Math.min(.55*p,g*.3)/g;ms(t,a,m[0]*x,m[1]*x,m[2]*x,.5)}if(n.agua!==void 0&&t.p[1]<n.agua+.4){let i=Math.min(1,(n.agua+.4-t.p[1])/.8),s=1-Math.min(1,3.4*i*e);t.moja||(t.moja=1,t.v[1]*=.15,t.chof=Math.max(5,Math.hypot(...t.v)*.3),t.pTierra=[t.p[0],n.agua,t.p[2]]);for(let r=0;r<3;r++)t.v[r]*=s,t.w[r]*=s;t.v[1]+=31*i*e}}function dS(n,t,e,i,s){if(t.suelo===4&&!i.loop&&!i.gap&&!i.rampa&&Math.abs(t.d)<Mi-1.5&&t.v[0]*i.t[0]+t.v[1]*i.t[1]+t.v[2]*i.t[2]>12&&(t.segT+=s,t.segT>.25&&(t.segT=0,t.seguro={s:t.s,v:t.vel})),n.suelo){let r=i.h<-1.6||Math.abs(i.d)>Mi+9||Math.abs(i.d)>Mi+.8&&i.h<-.4;if(!r&&t.suelo?t.ido=t.idoG=0:(r||t.ido)&&(t.ido+=s,(t.idoG||t.tierra||t.moja)&&(t.idoG+=s)),t.idoG>bp||t.ido>3.4)return HA(n,t)}else t.fuera=i.h<-4||Math.abs(i.d)>Mi+9||t.p[1]<-4.3?t.fuera+s:0;t.volcado=!t.air&&t.suelo<3||ke(t.u,i.n)<.2&&i.h<1.6?t.volcado+s:0,t.parado=t.vel<2.5&&t.t>1.5&&e.gas>.3&&!t.air?t.parado+s:0,(t.fuera>.3||t.volcado>1.3&&!t.ido||t.airT>5)&&HA(n,t)}function HA(n,t){let e=Math.max(6,t.seguro.s-45),i=qe(n,e).i,s=fr(t.seguro.v*.8,25,62);for(let o=0;o<110;o++){let l=n.pts[n.abierta?Math.min(i+o,n.N-1):(i+o)%n.N];if(l.gap||l.loop){s=Math.max(s,64);break}}let r=t.sTot-t.s,a=e-t.s;n.abierta||(a>n.length/2&&(a-=n.length),a<-n.length/2&&(a+=n.length)),Uh(n,t,e,0,s),t.sTot=r+(e-a)+a,t.fell++}function Cp(n,t){let e=po(n,Ph[t][0]*ie.via,-(GA-Math.max(0,n.comp[t])),Ph[t][1]*ie.a);return[n.p[0]+e[0],n.p[1]+e[1],n.p[2]+e[2]]}var Sp=(n,t,e,i)=>{let s=po(n,t,e,i);return[n.p[0]+s[0],n.p[1]+s[1],n.p[2]+s[2]]};function mo(n,t=()=>0,e=1){let i=n.N,s=n.abierta?l=>l<0?0:l>=i?i-1:l:l=>(l+i)%i,r=n.pts.map(l=>{let c=t(l.s);return[l.p[0]+l.r[0]*c,l.p[1]+l.r[1]*c,l.p[2]+l.r[2]*c]}),a=n.pts.map((l,c)=>{let d=r[s(c-5)],h=r[c],f=r[s(c+5)],p=ps([h[0]-d[0],h[1]-d[1],h[2]-d[2]]),v=ps([f[0]-h[0],f[1]-h[1],f[2]-h[2]]),m=(Math.hypot(h[0]-d[0],h[1]-d[1],h[2]-d[2])+Math.hypot(f[0]-h[0],f[1]-h[1],f[2]-h[2]))/2;return ke([v[0]-p[0],v[1]-p[1],v[2]-p[2]],l.r)/m}),o=n.pts.map((l,c)=>{let u=Math.abs(a[c]);if(l.loop||l.gap||u<1e-4)return 150;let d=14;for(;d<150&&d*u<Fh(d)*e*.97;)d++;return d});for(let l=0;l<2;l++)for(let c=i-1;c>=0;c--){let u=o[s(c+1)];o[c]=Math.min(o[c],Math.sqrt(u*u+80*n.pts[c].len))}return{d:n.pts.map(l=>t(l.s)),kap:a,vm:o}}function go(n,t,e){let i=Math.max(t.vel,8),s=6+i*.2,r=qe(n,t.s+s),a=r.i,o=e?e.d[a]:0,l=[r.p[0]+r.r[0]*o-t.p[0],r.p[1]+r.r[1]*o-t.p[1],r.p[2]+r.r[2]*o-t.p[2]],c=t.q2,u=fo(ps(t.v[0]||t.v[1]||t.v[2]?t.v:t.f),c.n),d=Math.hypot(...l)||1,h=ke(l,u);if(c.loop||r.loop){let m=Math.atan2(ke(t.v,c.r),ke(t.v,c.t));d=s,h=(o-t.d)*Math.cos(m)-s*Math.sin(m)+c.kr*s*s/2}let f=2*i*fr(h/d,-1,1)/d,p=fr((f+(f-t.giro)*.7)/Math.max(.3,Fh(i)),-1,1),v=t.vel-(e?e.vm[Math.min(n.N-1,t.i+2)]:200);return{steer:Math.abs(p)<.015?0:p,gas:v>.8?0:1,brake:v>3?1:0,digital:!1}}var Ar={salida:"Salida",recta:"Recta",turbo:"Turbo",rapida:"Curva r\xE1pida",curva:"Curva",media:"Curva",horquilla:"Horquilla",bol:"Peralte",espiral:"Espiral",chicane:"Chicane",eses:"Eses",cuesta:"Cuesta",cresta:"Cresta",baches:"Baches",salto:"Salto",gran:"Gran salto",looping:"Looping",tirabuzon:"Tirabuz\xF3n",meta:"Meta"},Rl={looping:350,tirabuzon:270,espiral:620,salto:320,gran:390,bol:430,chicane:260,eses:260,horquilla:260,cresta:190,baches:125,cuesta:115,turbo:80},mr={rot:"Lado",def:1,op:[[-1,"Izquierda"],[1,"Derecha"]]},Ao=(n,t,e,i)=>{let s=[];for(let r=n;r<=t;r+=e)s.push([r,i(r)]);return s},fS=(n,t=80)=>Math.max(60,Math.round(Math.sqrt(Math.abs(n)*5.77*t*t/22.5)/5)*5),pS={48:6,70:9,110:14},vr={recta:{aj:{largo:{rot:"Largo",def:60,op:Ao(20,200,20,n=>n+" m")}},z:n=>[["S",n.largo]]},turbo:{aj:{},z:()=>[["S",36,{turbo:1}],["S",34]]},curva:{aj:{lado:mr,grados:{rot:"Giro",def:90,op:Ao(15,180,15,n=>n+"\xB0")},radio:{rot:"Radio",def:70,op:[[48,"Cerrada"],[70,"Normal"],[110,"Abierta"]]}},z:n=>[["C",n.radio,n.lado*n.grados,{peralte:pS[n.radio]}],["S",20]]},horquilla:{aj:{lado:mr},z:n=>[["S",40],["C",48,n.lado*180,{peralte:8}],["S",24]]},bol:{aj:{lado:mr,grados:{rot:"Giro",def:180,op:Ao(90,270,30,n=>n+"\xB0")},alto:{rot:"Desnivel",def:0,op:Ao(-14,14,7,n=>n?(n>0?"Sube ":"Baja ")+Math.abs(n)+" m":"Llano")}},z:n=>[["S",30],["C",78,n.lado*n.grados,{peralte:34,dy:n.alto}],["S",24]]},espiral:{aj:{lado:mr,vueltas:{rot:"Vueltas",def:1,op:[[1,"1"],[1.5,"1 y media"],[2,"2"]]},sube:{rot:"Sentido",def:1,op:[[1,"Sube"],[-1,"Baja"]]}},z:n=>[["S",30],["C",62,n.lado*n.vueltas*360,{peralte:16,dy:n.sube*n.vueltas*14}],["S",30]]},chicane:{aj:{lado:mr,grados:{rot:"Quiebro",def:45,op:[[30,"Suave"],[45,"Normal"],[60,"Fuerte"]]}},z:n=>[["C",82,n.lado*n.grados,{peralte:7}],["C",82,-n.lado*n.grados,{peralte:7}],["S",24]]},eses:{aj:{lado:mr},z:n=>[["C",70,n.lado*34,{peralte:6}],["C",70,-n.lado*68,{peralte:8}],["C",70,n.lado*34,{peralte:6}],["S",24]]},cuesta:{aj:{alto:{rot:"Desnivel",def:8,op:Ao(-20,20,4,n=>(n>0?"Sube ":"Baja ")+Math.abs(n)+" m").filter(n=>n[0])}},z:n=>[["S",fS(n.alto),{dy:n.alto}]]},cresta:{aj:{tam:{rot:"Tama\xF1o",def:2,op:[[1,"Suave"],[2,"Normal"],[3,"Fuerte"]]}},z:n=>{let t=[0,70,64,58][n.tam],e=[0,3.4,4,4.6][n.tam];return[["S",t,{dy:e}],["S",t+14,{dy:-e}],["S",34]]}},baches:{aj:{veces:{rot:"Cu\xE1ntos",def:4,op:Ao(2,7,1,String)}},z:n=>[["S",n.veces*20,{baches:n.veces,alto:.8}],["S",26]]},salto:{aj:{tam:{rot:"Tama\xF1o",def:2,op:[[1,"Corto"],[2,"Normal"],[3,"Largo"]]}},z:n=>{let t=n.tam;return[["S",36,{turbo:1}],["S",30],["R",40,[0,.9,1.1,1.3][t]],["G",[0,20,26,32][t],-[0,1.2,1.5,1.8][t]],["L",110,-[0,3.8,4.6,5.2][t]],["S",54]]}},gran:{aj:{tam:{rot:"Tama\xF1o",def:1,op:[[1,"Grande"],[2,"Enorme"]]}},z:n=>[["S",36,{turbo:1}],["S",34],["R",44,[0,1.5,1.8][n.tam]],["G",[0,42,54][n.tam],-[0,6,8][n.tam]],["L",130,-[0,5.4,6.4][n.tam]],["S",76]]},looping:{aj:{lado:{...mr,rot:"Sale por la"},radio:{rot:"Tama\xF1o",def:26,op:[[24,"Peque\xF1o"],[26,"Normal"],[29,"Grande"]]}},z:n=>[["S",34,{turbo:1}],["S",20],["O",n.radio,n.lado*27],["S",96]]},tirabuzon:{aj:{lado:{...mr,rot:"Gira a la"},vueltas:{rot:"Vueltas",def:1,op:[[1,"1"],[2,"2"]]}},z:n=>[["S",34,{turbo:1}],["S",20],["T",n.vueltas>1?250:140,n.lado*n.vueltas,9],["S",44]]}},Il=(n,t={})=>{let e={k:n};for(let[i,s]of Object.entries(vr[n].aj))e[i]=s.op.some(r=>r[0]===t[i])?t[i]:s.def;return e},mS=n=>n.z?n.lado===-1?n.z.map(([t,e,i,s])=>t==="C"||t==="T"?[t,e,-i,s]:t==="O"?[t,e,-i]:[t,e,i,s]):n.z:vr[n.k].z(n),Tp=n=>n.z?n.z.some(t=>/[COT]/.test(t[0]))?{lado:{rot:"Espejo",def:1,op:[[1,"No"],[-1,"S\xED"]]}}:{}:vr[n.k].aj;function kA(n){let t=[["S",60,{salida:1}]],e=[["salida",0,1]];for(let s of n){let r=mS(s);e.push([s.k,t.length,r.length]),t.push(...r.map(a=>a.map(o=>o&&typeof o=="object"?{...o}:o)))}e.push(["meta",t.length,2]),t.push(["S",60],["S",210,{meta:1}]);let i=0;for(let s of aa(t,0).pts)i=Math.min(i,s.p[1]-(s.roll?5:0));return{layout:t,plan:e,y0:Math.round(Math.max(14,10-i)*10)/10}}var Ll=n=>n.piezas?n.piezas.map(t=>({...t})):n.plan.filter(t=>t[0]!=="salida"&&t[0]!=="meta").map(([t,e,i])=>({k:t,z:n.layout.slice(e,e+i),lado:1})),gr={lejos:1040,alto:74,largo:4600,piezas:40},Ep=(n,t)=>9.5+(n.roll||t.roll?9:0);function QA(n,t){for(let e=0;e<t.length;e+=3){let i=t[e];for(let s=0;s<n.length-45+e&&!(s>=n.length);s+=3){let r=n[s],a=r.p[0]-i.p[0],o=r.p[2]-i.p[2];if(a*a+o*o<676&&Math.abs(r.p[1]-i.p[1])<Ep(r,i))return!0}}for(let e=0;e<t.length;e+=3)for(let i=e+60;i<t.length;i+=3){let s=t[e],r=t[i],a=Math.hypot(s.p[0]-r.p[0],s.p[2]-r.p[2]);if(a<24.5&&Math.abs(s.p[1]-r.p[1])<Ep(s,r)&&!(s.loop&&r.loop&&a>20))return!0}return!1}function VA(n,t,e){let i=new Int16Array(n.length);if(t.forEach(([,s,r],a)=>{let o=s+r<e.length?e[s+r]:n.length;for(let l=e[s];l<o;l++)i[l]=a}),n.length*1.5>gr.largo)return{que:"largo"};for(let s=0;s<n.length;s+=2){let r=n[s];if(Math.abs(r.p[0])>gr.lejos||Math.abs(r.p[2])>gr.lejos)return{que:"lejos",a:i[s]};if(r.p[1]>gr.alto&&!r.loop)return{que:"alto",a:i[s]}}for(let s=45;s<n.length;s+=3){let r=n[s];for(let a=0;a<s-45;a+=3){let o=n[a],l=o.p[0]-r.p[0],c=o.p[2]-r.p[2],u=l*l+c*c;if(u<610&&Math.abs(o.p[1]-r.p[1])<Ep(o,r)&&!(o.loop&&r.loop&&i[a]===i[s]&&u>400))return{que:"cruce",a:i[s],b:i[a],i:s,j:a}}}return null}var gS=n=>()=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},zi=["desierto","valle","costa","noche"],JA={desierto:[["Barranco","Ca\xF1ada","Paso","Mesa","Duna","Garganta"],["del Coyote","del Alacr\xE1n","del Buitre","sin Agua","de Fuego","del Trueno","de la Serpiente","del Forajido"]],valle:[["Ladera","Robledal","Collado","Molino","Pradera","Cumbre"],["del Zorro","del Oso","de la Niebla","del Ciervo","del Rel\xE1mpago","sin Frenos","del B\xFAho","de las Setas"]],costa:[["Cala","Faro","Bah\xEDa","Arrecife","Muelle","Marea"],["del Pulpo","del Pirata","de Coral","del Delf\xEDn","de las Olas","del Tesoro","de Sal","del Cangrejo"]],noche:[["Avenida","Azotea","Autopista","Distrito","Terraza","T\xFAnel"],["de Ne\xF3n","del Gato","de la Luna","del V\xE9rtigo","sin Sem\xE1foros","de Medianoche","de los Focos","del Eclipse"]]};var Dl=(n,t=Math.random)=>{let[e,i]=JA[n]||JA.valle;return e[Math.floor(t()*e.length)]+" "+i[Math.floor(t()*i.length)]};function AS(n,t){let e=(l,c)=>l+n()*(c-l),i=(l,c,u=1)=>Math.round(e(l,c)/u)*u,s=n()<.5?-1:1,r=(l,c)=>["S",i(l[0],l[1],2),c],a=(l,c,u=.75)=>u*30*l*l/(5.77*c*c),o=t.y;return{recta:()=>[r([40,90])],turbo:()=>[["S",36,{turbo:1}],r([30,60])],rapida:()=>[["C",i(92,130,2),s*i(35,100,5),{peralte:i(8,20)}],r([16,40])],chicane:()=>{let l=i(74,96,2),c=i(35,60,5);return[["C",l,s*c,{peralte:i(5,10)}],["C",l,-s*c,{peralte:i(5,10)}],r([20,40])]},media:()=>[r([36,60]),["C",i(60,80,2),s*i(60,130,5),{peralte:i(5,14)}],r([20,40])],horquilla:()=>[r([56,80]),["C",i(44,54,2),s*i(120,180,5),{peralte:i(5,12)}],r([24,44])],bol:()=>{let l=i(160,270,10),c=o>24?-1:o<19?1:s,u=i(68,88,2);return[r([30,50]),["C",u,s*l,{peralte:i(28,38),dy:c*i(9,13)}],r([24,44])]},cuesta:()=>{let l=i(90,140,5),c=Math.min(12,a(l,88)),u=(o>30?-1:o<16?1:s)*e(.6,1)*c;return[["S",l,{dy:Math.round(u*10)/10}]]},cresta:()=>{let l=i(56,70,2),c=e(3.2,4.6);return[["S",l,{dy:Math.round(c*10)/10}],["S",l+14,{dy:-Math.round(c*10)/10}],r([30,50])]},salto:()=>[["S",36,{turbo:1}],r([26,40]),["R",40,i(9,13)/10],["G",i(22,30,2),-i(12,18)/10],["L",i(100,114,2),-i(38,52)/10],r([50,70])],gran:()=>[["S",36,{turbo:1}],r([26,36]),["R",44,i(14,18)/10],["G",i(40,52,2),-i(50,80)/10],["L",130,-i(50,64)/10],r([70,90])],looping:()=>[["S",34,{turbo:1}],r([14,26]),["O",i(24,28),s*27],r([90,110])],tirabuzon:()=>[["S",34,{turbo:1}],r([16,26]),["T",i(134,150,2),s,i(8,10)],r([40,60])],espiral:()=>{let l=n()<.3?1.5:1,c=o>27?-1:1;return[r([30,44]),["C",i(58,70,2),s*l*360,{peralte:i(12,20),dy:c*l*14}],r([26,44])]},baches:()=>{let l=i(3,5);return[["S",l*20,{baches:l,alto:i(6,9)/10}],r([24,40])]},eses:()=>{let l=i(62,78,2),c=i(28,42,2);return[["C",l,s*c,{peralte:6}],["C",l,-s*2*c,{peralte:8}],["C",l,s*c,{peralte:6}],r([20,40])]}}}var vS={recta:4,turbo:8,rapida:12,chicane:8,media:13,horquilla:9,bol:8,cuesta:9,cresta:7,salto:12,gran:9,looping:9,tirabuzon:9,espiral:4,baches:5,eses:8},xS={looping:1,tirabuzon:1,espiral:1,gran:1,baches:1,cresta:1,bol:2,salto:2,horquilla:2,recta:1,turbo:2,cuesta:2,media:3,rapida:3,chicane:2,eses:2},KA={...Rl,recta:65,rapida:170,media:215},WA={recta:[.15,1,"n"],turbo:[.35,1,"n"],rapida:[.45,1,"c"],media:[.42,0,"c"],horquilla:[.5,-1,"c"],bol:[.65,0,"c"],espiral:[.7,0,"c"],chicane:[.5,0,"z"],eses:[.5,0,"z"],cuesta:[.3,1,"r"],cresta:[.55,1,"a"],baches:[.4,0,"r"],salto:[.75,1,"a"],gran:[.95,1,"a"],looping:[.9,1,"g"],tirabuzon:[1,1,"g"]},gs=/looping|tirabuzon|gran|salto/,zh=/horquilla|media|bol|espiral|chicane|eses/,MS=n=>.42+.26*Math.exp(-(((n-.16)/.1)**2))+.5*Math.exp(-(((n-.78)/.14)**2));function Bp(n){let t=0,e=n.length;for(let i=0;i<e;i++){let s=n[i],[r,,a]=WA[s],o=(i+.5)/e,l=n[i-1];if(t+=3*(r-MS(o))**2,l){let[,c,u]=WA[l];l===s?t+=6:a===u&&a!=="n"?t+=a==="c"?1:2.6:a==="n"&&u==="n"&&(t+=2.5),gs.test(s)&&gs.test(l)&&(t+=4),/looping|tirabuzon|gran/.test(s)&&c>0&&(t-=.7),c<0&&!/turbo|salto|gran|looping|tirabuzon/.test(s)&&(t+=.6),gs.test(l)&&zh.test(s)&&(t-=.6),/cresta|baches/.test(l)&&gs.test(s)&&(t+=2),/salto|gran/.test(l)&&/chicane|eses/.test(s)&&(t+=.8),l==="turbo"&&gs.test(s)&&(t+=1.6)}for(let c=i-2;c>=0&&c>i-5;c--)n[c]===s&&(t+=gs.test(s)?2.4/(i-c):1/(i-c))}return zh.test(n.slice(0,3).join())||(t+=1),t}function bS(n,t,e,i){let s=[],r={},a=h=>{s.push(h),r[h]=(r[h]||0)+1,o+=KA[h]},o=420;for(let h in e)for(let f=0;f<e[h];f++)a(h);let l=s.length,c=()=>s.filter(h=>gs.test(h)).length,u=()=>s.filter(h=>zh.test(h)||h==="rapida").length;t=Math.max(t,o+l*70);for(let h=0;h<60&&(o<t-60||s.length<2*Math.max(0,...Object.values(e))+(l?1:0)||u()<3||u()<s.length*.34);h++){let f=u()<s.length*.34||u()<3,p=Object.entries(vS).filter(([g])=>!e[g]&&(r[g]||0)<xS[g]+(l>5?2:0)&&(i!=="curvas"||/recta|turbo|rapida|media|cuesta/.test(g))&&!(f&&!(zh.test(g)||g==="rapida"))&&!(gs.test(g)&&c()>=3)&&!(g==="espiral"&&r.bol));if(!p.length)break;let v=n()*p.reduce((g,x)=>g+x[1],0),m=p[0][0];for(let g of p)if(v-=g[1],v<=0){m=g[0];break}a(m)}let d=()=>s.filter(h=>gs.test(h)).length;for(let h=0;!l&&i!=="curvas"&&d()<1+(t>1750)&&h<20;h++){let f=["salto","looping","gran","tirabuzon"][Math.floor(n()*4)];if(!r[f]&&!(e[f]<0)){let p=s.findIndex(v=>/media|rapida|cuesta|recta/.test(v));p>=0&&s.splice(p,1),a(f)}}return s}function yS(n,t){let e=null,i=1e9;for(let s=0;s<3;s++){let r=[...t];for(let o=r.length-1;o>0;o--){let l=Math.floor(n()*(o+1));[r[o],r[l]]=[r[l],r[o]]}let a=Bp(r);for(let o=0;o<260;o++){let l=Math.floor(n()*r.length),c=Math.floor(n()*r.length);if(r[l]===r[c])continue;[r[l],r[c]]=[r[c],r[l]];let u=Bp(r);u<=a?a=u:[r[l],r[c]]=[r[c],r[l]]}a<i&&(i=a,e=r)}return[e,i]}function wS(n,t=1500,{pide:e={},resto:i="sorpresa"}={}){let s=13+n()*13,r=[],a=[],o=[],l=[],c=[0,s,0],u=0,d=(x,M)=>{let b=aa(M,0,c,u);if(b.pts.some(C=>C.p[1]<(C.roll?11:7)||C.p[1]>46&&!C.loop||Math.abs(C.p[0])>620||Math.abs(C.p[2])>620)||QA(a,b.pts))return!1;l.push([a.length,r.length,c,u]);for(let C of b.pts)a.push(C);return c=b.p,u=b.yaw,o.push([x,r.length,M.length]),r.push(...M),!0},h=()=>{let[x,M,b,C]=l.pop();a.length=x,r.length=M,c=b,u=C,o.pop()},[f,p]=yS(n,bS(n,t,e,i));d("salida",[["S",60,{salida:1}]]),gs.test(f[0])||f[0]==="turbo"||e.turbo<0?d("recta",[["S",60]]):d("turbo",[["S",36,{turbo:1}],["S",40]]);let v=0,m=0,g=l.length;for(;v<=f.length;){let x=!1;for(let M=0;M<9&&!x;M++)x=v<f.length?d(f[v],AS(n,{y:c[1]})[f[v]]()):M?!1:d("meta",[["S",60],["S",210,{meta:1}]]);if(x){v++;continue}if(++m>26)return null;if(v<f.length-1&&n()<.4){let M=-1,b=1e9;for(let C=v+1;C<f.length;C++){if(f[C]===f[v])continue;let y=[...f];[y[v],y[C]]=[y[C],y[v]];let A=Bp(y)+n()*2;A<b&&(b=A,M=C)}if(M>0&&b<p+6){[f[v],f[M]]=[f[M],f[v]];continue}}for(let M=1+Math.floor(n()*3);M>0&&l.length>g;M--)h(),v--}return{layout:r,y0:Math.round(s*10)/10,plan:o,orden:f}}function Ip(n,t=2.4){let e=10.5-t,i=n.N,s=n.length,r=null,a=null,o=0,l=c=>{if(!a)return 0;let u=a.length,d=Math.max(0,Math.min(u-1.001,c/s*i/o)),h=Math.floor(d),f=d-h,p=M=>a[M<0?0:M>=u?u-1:M],v=p(h-1),m=p(h),g=p(h+1),x=p(h+2);return Math.max(-e,Math.min(e,.5*(2*m+(g-v)*f+(2*v-5*m+4*g-x)*f*f+(3*m-v-3*g+x)*f*f*f)))};for(let[c,u]of[[32,150],[16,120],[8,60]]){let d=Math.ceil(i/c),h=new Float64Array(d),f=[];for(let m=0;m<d;m++){let g=n.pts[Math.min(i-1,m*c)];f.push(g),h[m]=l(g.s)}a=h,o=c,r=f;let p=n.abierta?m=>m<0?0:m>=d?d-1:m:m=>(m+d)%d,v=f.map((m,g)=>[m.p[0]+m.r[0]*h[g],m.p[1]+m.r[1]*h[g],m.p[2]+m.r[2]*h[g]]);for(let m=0;m<u;m++)for(let g=0;g<d;g++){let x=f[g],M=0;if(!(x.loop||x.gap||x.malla)){let b=v[p(g-2)],C=v[p(g-1)],y=v[p(g+1)],A=v[p(g+2)];for(let w=0;w<3;w++)M+=((4*(C[w]+y[w])-b[w]-A[w])/6-x.p[w])*x.r[w];M=h[g]+(M-h[g])*1.25,M=M<-e?-e:M>e?e:M}h[g]=M;for(let b=0;b<3;b++)v[g][b]=x.p[b]+x.r[b]*M}}return l}function Rp(n,t,{gas:e=1,graba:i=0,max:s=75}={}){let r=oa(n),a=[],o=[],l=0,c=0,u=0,d=-9,h=null;for(;!r.done&&r.t<s;){let f=go(n,r,t);f.gas*=e;let p=r.s,v=r.fell;if(Hh(n,r,f),r.fell!==v&&h==null&&(h=p),r.hit>2&&r.t-d>.3&&(c++,d=r.t,u=Math.max(u,r.hit)),o.length<n.cps.length&&r.sTot>=n.cps[o.length]&&o.push(Math.round(r.t*1e3)/1e3),i&&(l+=pr,l>=1/30&&(l-=1/30,a.push([Math.round(r.p[0]*100)/100,Math.round(r.p[1]*100)/100,Math.round(r.p[2]*100)/100,...r.q.map(m=>Math.round(m*1e3)/1e3)]))),r.fell>2)break}return{t:r.done?Math.round(r.t*1e3)/1e3:99,golpes:c,peor:u,caidas:r.fell,cae:h,cp:o,ghost:a}}function Lp(n){let t=Ip(n,3),e=null,i=null;for(let[o,l]of[[.5,1],[0,1],[1,1],[.5,1.07],[1,1.09],[0,.94],[.3,.88]]){if(e&&l<1)break;let c=mo(n,d=>t(d)*o,l),u=Rp(n,c,{max:e?e.t:75});u.caidas||u.golpes||e&&u.t>=e.t||(e=u,i=[o,l])}let[s,r]=i||[0,.8],a=Rp(n,mo(n,o=>t(o)*s,r),{graba:1});return{t:a.t,cp:a.cp,ghost:a.ghost,golpes:a.golpes,caidas:a.caidas,cae:a.cae,f:s,k:r}}var qA=n=>[["\u{1F48E}",n],["\u{1F947}",Math.ceil(n*10.6)/10],["\u{1F948}",Math.ceil(n*11.7)/10],["\u{1F949}",Math.ceil(n*13.5)/10]];function*XA(n,{tema:t,largo:e,pide:i={},resto:s}={}){let r=gS(n),a=Object.values(i).reduce((u,d)=>u+Math.max(0,d),0),o=Object.entries(i).reduce((u,[d,h])=>u+Math.max(0,h)*KA[d],0),l=Math.max(35,12+o/40);t||=zi[Math.floor(r()*zi.length)];let c=Dl(t,r);for(let u=0;u<500;u++){let d=wS(r,e||(s==="curvas"?1750:1500)+r()*(a?300:750),{pide:i,resto:s});if(yield u,!d)continue;let h=hr(d.layout,d.y0),f=Rp(h,mo(h,()=>0,.72),{gas:.8,max:l*1.75});if(yield u,f.caidas||f.golpes>1||f.t>l*1.72)continue;let p=Lp(h);if(!(p.caidas||p.golpes||p.t<(a||s==="curvas"?18:21)||p.t>l))return{semilla:n,nombre:c,tema:t,layout:d.layout,y0:d.y0,plan:d.plan,casa:p,intentos:u+1}}return null}var Qh={};S0(Qh,{aEnlace:()=>Pp,apuntaMarca:()=>Gh,borraMapa:()=>Fp,borraRecord:()=>la,borrador:()=>br,conRosca:()=>Fl,deEnlace:()=>Up,desempaca:()=>Ul,empaca:()=>Pl,firma:()=>Jn,guardaMapa:()=>ca,leeRecord:()=>Ol,limpiaPiezas:()=>kh,mapa:()=>Np,mapas:()=>Gi,marcas:()=>Hl,ponRecord:()=>Dp});var vo=(n,t)=>{try{return JSON.parse(localStorage.getItem(n))??t}catch{return t}},Mr=(n,t)=>{try{return localStorage.setItem(n,JSON.stringify(t)),!0}catch{return!1}},ZA=n=>{try{localStorage.removeItem(n)}catch{}},CS=24,Fl=n=>n.some(t=>t[0]==="O"||t[0]==="T"),Jn=n=>"ca.record."+(()=>{let t=7;for(let e of JSON.stringify(Fl(n)?[n,ie,"sin gu\xEDa"]:[n,ie]))t=t*31+e.charCodeAt(0)|0;return(t>>>0).toString(36)})();function Pl(n){if(!n||!n.length)return"";let t=new Int16Array(n.length*7);n.forEach((s,r)=>{for(let a=0;a<7;a++)t[r*7+a]=Math.max(-32767,Math.min(32767,Math.round(s[a]*(a<3?30:32767))))});let e=new Uint8Array(t.buffer),i="";for(let s=0;s<e.length;s+=8192)i+=String.fromCharCode(...e.subarray(s,s+8192));return btoa(i)}function Ul(n){if(!n)return null;if(Array.isArray(n))return n;try{let t=Uint8Array.from(atob(n),s=>s.charCodeAt(0)),e=new Int16Array(t.buffer,0,t.length>>1),i=[];for(let s=0;s+6<e.length;s+=7)i.push([e[s]/30,e[s+1]/30,e[s+2]/30,e[s+3]/32767,e[s+4]/32767,e[s+5]/32767,e[s+6]/32767]);return i}catch{return null}}function Ol(n,t=!0){let e=vo(n,null);return!e||!(e.t>0)?null:{t:e.t,name:String(e.name||""),cp:e.cp,cuando:e.cuando||0,ghost:t?Ul(e.g??e.ghost):null}}function Dp(n,t){let e={t:t.t,name:t.name,cp:t.cp,cuando:Date.now(),g:Pl(t.ghost)};for(let i=0;i<6;i++){if(Mr(n,e))return!0;if(!ES(n))break}return Mr(n,{...e,g:""})}var la=n=>{ZA(n),SS(n)},Nl="ca.marcas",SS=n=>{let t=vo(Nl,null);t&&t[n]&&(delete t[n],Mr(Nl,t))},Hl=n=>{let t=vo(Nl,{})?.[n];return Array.isArray(t)?t.filter(e=>Array.isArray(e)&&e[1]>0):[]};function Gh(n,t,e){let i=vo(Nl,{})||{},s=Hl(n),r=s.findIndex(a=>a[0]===t);if(r>=0){if(s[r][1]<=e)return;s.splice(r,1)}s.push([t,e,Date.now()]),s.sort((a,o)=>a[1]-o[1]),i[n]=s.slice(0,6),Mr(Nl,i)}var Gi=()=>{let n=vo("ca.mapas",[]);return Array.isArray(n)?n.filter(t=>t&&t.id&&Array.isArray(t.layout)&&t.casa?.t>0):[]},Np=n=>Gi().find(t=>t.id===n)||null,_S=()=>Date.now().toString(36)+Math.floor(Math.random()*1296).toString(36);function ca(n,t){let e=Gi(),i=e.findIndex(l=>n.id?l.id===n.id:Jn(l.layout)===Jn(n.layout)),s=i>=0?e[i]:null,r=n.casa,a={id:s?.id||n.id||_S(),nombre:n.nombre,tema:n.tema,semilla:n.semilla||1,layout:n.layout,y0:n.y0,plan:n.plan,...n.piezas?{piezas:n.piezas}:{},casa:{v:2,t:r.t,cp:r.cp,f:r.f,k:r.k,...r.humano?{humano:1}:{}},como:s&&s.como!=="azar"&&t==="azar"?s.como:t,cuando:Date.now()};s&&e.splice(i,1),e.unshift(a);let o=e.filter(l=>l.como==="azar");for(let l of o.slice(CS))e.splice(e.indexOf(l),1),la(Jn(l.layout));for(let l=0;l<6;l++){if(Mr("ca.mapas",e))return a.id;let c=e.filter(u=>u.como==="azar"&&u!==a).pop();if(!c)return null;e.splice(e.indexOf(c),1),la(Jn(c.layout))}return null}function Fp(n){let t=Gi(),e=t.find(i=>i.id===n);e&&(la(Jn(e.layout)),Mr("ca.mapas",t.filter(i=>i!==e)))}function ES(n){let t=Gi(),e=t.filter(i=>i.como==="azar"&&Jn(i.layout)!==n).pop();return e?(la(Jn(e.layout)),Mr("ca.mapas",t.filter(i=>i!==e)),!0):!1}var br=n=>n===void 0?vo("ca.borrador",null):n?Mr("ca.borrador",n):ZA("ca.borrador"),TS=n=>btoa(String.fromCharCode(...new TextEncoder().encode(n))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),BS=n=>new TextDecoder().decode(Uint8Array.from(atob(n.replace(/-/g,"+").replace(/_/g,"/")),t=>t.charCodeAt(0))),Pp=n=>TS(JSON.stringify({v:1,n:n.nombre,t:n.tema,s:n.semilla||1,p:n.piezas,...n.casa?.humano?{h:n.casa.t}:{}})),xr=(n,t,e)=>typeof n=="number"&&isFinite(n)&&n>=t&&n<=e,YA={S:[3,260],R:[20,80],G:[8,70],L:[40,200],C:[36,160],O:[20,34],T:[90,320]},jA={turbo:[0,1],dy:[-46,46],baches:[0,9],alto:[0,2],peralte:[0,45]};function RS(n){if(!Array.isArray(n)||!YA[n[0]]||!xr(n[1],...YA[n[0]]))return null;let t=n[0],e=i=>{let s={};if(i&&typeof i=="object")for(let r in jA)xr(i[r],...jA[r])&&i[r]&&(s[r]=i[r]);return s};return t==="S"?["S",n[1],e(n[2])]:t==="C"?xr(n[2],-760,760)?["C",n[1],n[2],e(n[3])]:null:t==="T"?xr(n[2],-2,2)&&n[2]&&xr(n[3],6,12)?["T",n[1],n[2],n[3]]:null:t==="O"?Math.abs(n[2])===27?["O",n[1],n[2]]:null:xr(n[2],-12,4)?[t,n[1],n[2]]:null}function kh(n){if(!Array.isArray(n)||!n.length||n.length>gr.piezas)return null;let t=[];for(let e of n){if(!e||!Object.hasOwn(vr,e.k)&&!/^(rapida|media)$/.test(e.k))return null;if(e.z){let i=Array.isArray(e.z)&&e.z.length<9?e.z.map(RS):[null];if(i.includes(null))return null;t.push({k:e.k,z:i,lado:e.lado===-1?-1:1})}else if(vr[e.k])t.push(Il(e.k,e));else return null}return t}function Up(n){try{let t=JSON.parse(BS(n)),e=kh(t.p);return e?{nombre:String(t.n||"Mapa").slice(0,24),tema:zi.includes(t.t)?t.t:"valle",semilla:xr(t.s,1,2**31)?Math.floor(t.s):1,piezas:e,humano:xr(t.h,5,300)?{t:t.h,cp:null}:null}:null}catch{return null}}var $A=`(()=>{var mt=Math.PI/180,rt=a=>a*a*a*(a*(6*a-15)+10),V=(a,t,r)=>a<t?t:a>r?r:a,O=(a,t,r=1)=>[a[0]+t[0]*r,a[1]+t[1]*r,a[2]+t[2]*r],tt=(a,t)=>[a[0]-t[0],a[1]-t[1],a[2]-t[2]],E=(a,t)=>a[0]*t[0]+a[1]*t[1]+a[2]*t[2],_=(a,t)=>[a[1]*t[2]-a[2]*t[1],a[2]*t[0]-a[0]*t[2],a[0]*t[1]-a[1]*t[0]],P=a=>{let t=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/t,a[1]/t,a[2]/t]},Yt=[["S",64],["S",36,{turbo:1}],["S",40],["C",100,45,{peralte:6}],["C",100,-45,{peralte:6}],["S",50,{x:1}],["C",92,90,{peralte:20,dy:5}],["S",120,{dy:5.4,y:1}],["C",62,120,{peralte:5}],["S",46,{dy:-1.6}],["S",36,{turbo:1}],["S",36],["R",40,1.1],["G",26,-1.4],["L",110,-4.6],["S",50],["C",70,-50,{peralte:5}],["S",40],["S",30,{turbo:1}],["O",27,27],["S",100,{dy:-1.2}],["C",64,110,{peralte:4}],["S",60,{cierra:1}],["C",60,-35,{peralte:4}],["C",60,35,{peralte:4}],["S",30],["C",100,90,{peralte:19}],["S",40]];function Mt(a,t,r,e,l=0){let o=Math.cos(t),s=Math.sin(t),p=1/(a*s),n=r/(p*(1-e)),h=Math.round(n/1.5),u=n/h,d=6,i=S=>V(Math.min(S,1-S)/e,0,1),f=[],M=0,b=0,g=0,m=0;for(let S=0;S<h;S++){let c=Math.cos(M),v=Math.sin(M);f.push({p:[b,g,m],u:[-s*v,c,o*v],c:l*p*i(S/h)*o*o/s});for(let x=0;x<d;x++){let z=p*i((S+(x+.5)/d)/h)*u/d,w=M+z/2;M+=z,b+=(o*o+s*s*Math.cos(w))*u/d,g+=s*Math.sin(w)*u/d,m+=o*s*(1-Math.cos(w))*u/d}}return{pts:f,fin:[b,g,m],L:n}}var Tt={};function Jt(a,t){return Tt["O"+a+"_"+t]||=(()=>{let r=.9,e=Math.PI/2;for(let l=0;l<40;l++){let o=(r+e)/2;Mt(a,o,2*Math.PI,.2).fin[2]>t?r=o:e=o}return Mt(a,(r+e)/2,2*Math.PI,.2)})()}function $t(a,t,r){return Tt["T"+a+"_"+t+"_"+r]||=(()=>{let e=t>1?.2:.3,l=t*2*Math.PI/(a*(1-e)),o=V(r*l,.3,.8);return Mt(1/(l*o),Math.asin(o),t*2*Math.PI,e,1.4)})()}function Z(a,t,r=[0,t,0],e=0){let l=[],o=[],s=r,p=e,n=0,h=i=>[Math.sin(i),0,Math.cos(i)],u=i=>[-Math.cos(i),0,Math.sin(i)],d=(i,f)=>l.push({p:i,bank:0,up:null,gap:0,boost:0,loop:0,rampa:0,malla:0,roll:0,cv:0,pz:n,...f});return a.forEach(([i,f,M,b],g)=>{if(o.push(l.length),n=g,i==="S"||i==="R"||i==="G"||i==="L"){let m=(i==="S"?M:{})||{},S=i==="S"?m.dy||0:M,c=Math.max(3,f),v=a[g-1],x=i==="G"?(2*v[2]/v[1]-S/c)*c/Math.PI:0,z=Math.max(2,Math.round(c/1.5)),w=s,C=h(p);for(let y=0;y<z;y++){let G=y/z,I=i==="R"?S*G*G:i==="L"?S*(2*G-G*G):i==="G"?S*G+Math.sin(Math.PI*G)*x:S*rt(G);m.baches&&(I+=m.alto*.5*(1-Math.cos(2*Math.PI*m.baches*G))*rt(V(Math.min(G,1-G)*m.baches,0,1))),d(O(O(w,C,c*G),[0,1,0],I),{gap:i==="G"?1:0,boost:m.turbo||0,rampa:i==="R"||i==="L"?1:0,malla:i==="G"||i==="L"&&c*G<84||i==="R"&&G>.7?1:0})}s=O(O(w,C,c),[0,1,0],S)}else if(i==="C"){let m=b||{},S=.24,c=M*mt,v=Math.sign(c),x=Math.abs(c)*f/(1-S),z=Math.round(x/1.5),w=x/z,C=6,y=s[1],G=F=>V(Math.min(F,1-F)/S,0,1)/f,I=s,L=p;for(let F=0;F<z;F++){let B=F/z;d([I[0],y+(m.dy||0)*rt(B),I[2]],{boost:m.turbo||0,bank:v*(m.peralte||0)*mt*rt(V(Math.min(B,1-B)/.3,0,1))});for(let R=0;R<C;R++){let X=(F+(R+.5)/C)/z,Y=v*G(X)*w/C;L-=Y/2,I=O(I,h(L),w/C),L-=Y/2}}p=L,s=[I[0],y+(m.dy||0),I[2]]}else if(i==="O"||i==="T"){let m=i==="O"?Jt(f,Math.abs(M)):$t(f,Math.abs(M),b),S=Math.sign(M),c=h(p),v=u(p),x=s,z=w=>[c[0]*w[0]+v[0]*w[2]*S,w[1],c[2]*w[0]+v[2]*w[2]*S];for(let w of m.pts)d(O(x,z(w.p)),{up:z(w.u),loop:1,...i==="T"?{roll:1,cv:w.c}:{}});s=O(O(x,c,m.fin[0]),v,m.fin[2]*S)}}),{pts:l,p:s,yaw:p,bordes:o}}function ta(a,t,r,e,l,o,s=10.5+2,p=46){let{pts:n,N:h,length:u}=a,d=s*s;for(let i=0;i<h;i+=2){let f=n[i],M=f.p[0]-t,b=f.p[2]-r;if(M*M+b*b>d)continue;let g=Math.abs(f.s-o);if(a.abierta||(g=Math.min(g,u-g)),g>p&&l>f.p[1]-2.6&&e<f.p[1]+7)return!0}return!1}function nt(a=Yt,t=14){a=a.map(i=>i.map(f=>typeof f=="object"?{...f}:f));let r=a.some(i=>i[2]&&i[2].meta);if(!r){let i=a.findIndex(g=>g[2]&&g[2].x),f=a.findIndex(g=>g[2]&&g[2].y),M=a.findIndex(g=>g[2]&&g[2].cierra),b=a.reduce((g,m)=>g+(m[0]==="C"?m[2]:0),0);if(Math.abs(b)!==360)throw new Error("el circuito gira "+b+"\\xB0");if(i>=0&&f>=0){let g=m=>a.slice(0,m).reduce((S,c)=>S-(c[0]==="C"?c[2]*mt:0),0);for(let m=0;m<3;m++){let S=Z(a,t).p,c=g(i),v=g(f),x=Math.sin(c)*Math.cos(v)-Math.sin(v)*Math.cos(c);a[i][1]+=(-S[0]*Math.cos(v)+S[2]*Math.sin(v))/x,a[f][1]+=(-Math.sin(c)*S[2]+Math.cos(c)*S[0])/x}M>=0&&(a[M][2].dy=(a[M][2].dy||0)+t-Z(a,t).p[1])}}let{pts:e,p:l,bordes:o}=Z(a,t),s=e.length,p=r?i=>e[i<0?0:i>=s?s-1:i]:i=>e[(i+s)%s],n=0;e.forEach((i,f)=>{i.t=P(tt(p(f+1).p,p(f-1).p));let M=i.up||[0,1,0];if(M=P(O(M,i.t,-E(M,i.t))),i.bank){let b=_(i.t,M);M=P(O([M[0]*Math.cos(i.bank),M[1]*Math.cos(i.bank),M[2]*Math.cos(i.bank)],b,Math.sin(i.bank)))}i.up=M,i.r=P(_(i.t,M)),i.s=n,i.len=Math.hypot(...tt(p(f+1).p,i.p))||1.5,n+=i.len}),e.forEach((i,f)=>{let M=p(f-1),b=p(f+1),g=M.len+i.len,m=tt(b.t,M.t);i.kr=E(m,i.r)/g,i.ku=E(m,i.up)/g,i.tw=E(tt(b.r,M.r),i.up)/g,i.dcv=(b.cv-M.cv)/g});let h=a.findIndex(i=>i[2]&&i[2].meta),u={pts:e,length:n,N:s,layout:a,bordes:o,abierta:r,y0:t,error:r?0:Math.hypot(...tt(l,[0,t,0]))};u.s0=r?26:6,u.meta=r?e[o[h]].s:n;let d=Math.max(2,Math.min(4,Math.round((u.meta-u.s0)/850)));u.cps=[];for(let i=1;i<=d;i++){let f=u.s0+(u.meta-u.s0)*i/(d+1),M=e.findIndex(b=>b.s>=f);for(let b=0;b<200;b++){let g=[e[M+b],e[M-b]].find(m=>m&&!m.gap&&!m.loop&&!m.rampa&&!m.malla&&m.s>80&&m.s<u.meta-80&&!ta(u,m.p[0],m.p[2],m.p[1]-1,m.p[1]+14,m.s,25,60));if(g){u.cps.push(g.s);break}}}return u.cps=u.cps.filter((i,f,M)=>!f||i-M[f-1]>120),u}var bt=()=>({i:0,k:0,s:0,p:[0,0,0],t:[0,0,1],up:[0,1,0],n:[0,1,0],r:[-1,0,0],d:0,h:0,kr:0,ku:0,tw:0,gap:0,boost:0,loop:0,rampa:0,malla:0,roll:0,cv:0,dcv:0});function yt(a,t,r,e){let{pts:l,N:o}=a,s=l[t],p=l[t+1<o?t+1:a.abierta?o-1:0],n=s.len,h=r*r,u=h*r,d=2*u-3*h+1,i=(u-2*h+r)*n,f=3*h-2*u,M=(u-h)*n,b=1-r,g=e.p,m=e.t,S=e.up,c=e.r;g[0]=s.p[0]*d+s.t[0]*i+p.p[0]*f+p.t[0]*M,g[1]=s.p[1]*d+s.t[1]*i+p.p[1]*f+p.t[1]*M,g[2]=s.p[2]*d+s.t[2]*i+p.p[2]*f+p.t[2]*M;let v=s.t[0]*b+p.t[0]*r,x=s.t[1]*b+p.t[1]*r,z=s.t[2]*b+p.t[2]*r,w=1/(Math.sqrt(v*v+x*x+z*z)||1);m[0]=v*w,m[1]=x*w,m[2]=z*w,v=s.up[0]*b+p.up[0]*r,x=s.up[1]*b+p.up[1]*r,z=s.up[2]*b+p.up[2]*r;let C=v*m[0]+x*m[1]+z*m[2];v-=m[0]*C,x-=m[1]*C,z-=m[2]*C,w=1/(Math.sqrt(v*v+x*x+z*z)||1),S[0]=v*w,S[1]=x*w,S[2]=z*w,c[0]=m[1]*S[2]-m[2]*S[1],c[1]=m[2]*S[0]-m[0]*S[2],c[2]=m[0]*S[1]-m[1]*S[0];let y=e.n;return y[0]=S[0],y[1]=S[1],y[2]=S[2],e.i=t,e.k=r,e.s=s.s+n*r,e.d=e.h=0,e.kr=s.kr*b+p.kr*r,e.ku=s.ku*b+p.ku*r,e.tw=s.tw*b+p.tw*r,e.gap=s.gap,e.boost=s.boost,e.loop=s.loop,e.rampa=s.rampa,e.malla=s.malla,e.roll=s.roll,e.cv=s.cv*b+p.cv*r,e.dcv=s.dcv*b+p.dcv*r,e}function st(a,t,r=bt()){let{pts:e,N:l,length:o}=a;t=a.abierta?V(t,0,o-.01):(t%o+o)%o;let s=Math.min(l-1,Math.floor(t/o*l));for(;s>0&&e[s].s>t;)s--;for(;s<l-1&&e[s+1].s<=t;)s++;return yt(a,s,Math.min(1,(t-e[s].s)/e[s].len),r)}function at(a,t,r,e=bt()){let{pts:l,N:o,abierta:s}=a,p=r|0,n,h,u,d,i,f=0,M=0;for(let w=0;w<80;w++){if(n=l[p],h=l[p+1<o?p+1:s?o-1:0],u=t[0]-h.p[0],d=t[1]-h.p[1],i=t[2]-h.p[2],M=u*h.t[0]+d*h.t[1]+i*h.t[2],M>0){if(s&&p>=o-2){f=1,M=0;break}p=p+1<o?p+1:0;continue}if(u=t[0]-n.p[0],d=t[1]-n.p[1],i=t[2]-n.p[2],f=u*n.t[0]+d*n.t[1]+i*n.t[2],f<0){if(s&&p<=0){f=0,M=-1;break}if(p=p>0?p-1:o-1,w>40)break;continue}break}let b=f/(f-M||1);yt(a,p,b>=0?Math.min(b,1):0,e);let g=t[0]-e.p[0],m=t[1]-e.p[1],S=t[2]-e.p[2],c=e.r,v=e.up,x=e.t;if(e.d=g*c[0]+m*c[1]+S*c[2],e.h=g*v[0]+m*v[1]+S*v[2],e.cv||e.dcv){let w=e.d,C=e.cv*w,y=C*w/2,G=-(w*e.tw+e.dcv*w*w/2+C*e.tw*y)/Math.max(.4,1-e.kr*w-e.ku*y),I=1/Math.sqrt(1+C*C+G*G);e.h=(e.h-y)/Math.sqrt(1+C*C);for(let L=0;L<3;L++)e.n[L]=(v[L]-c[L]*C+x[L]*G)*I;return e}let z=-e.d*e.tw/Math.max(.4,1-e.kr*e.d);if(Math.abs(z)>1e-5){u=v[0]+x[0]*z,d=v[1]+x[1]*z,i=v[2]+x[2]*z;let w=1/Math.sqrt(u*u+d*d+i*i);e.n[0]=u*w,e.n[1]=d*w,e.n[2]=i*w}return e}var ct=bt;var lt=a=>t=>{let r=a.length-1;if(t<=a[0][0])return a[0][1];if(t>=a[r][0])return a[r][1];for(r=1;t>a[r][0];)r++;let[e,l]=a[r-1],[o,s]=a[r];return l+(s-l)*(t-e)/(o-e)},Gt=a=>t=>{let r=a.length-1;for(;r&&t<a[r][0];)r--;return a[r][1]},j={volante:20,dir0:2,dir1:.85,rigidez:20,lado:[[0,80],[100,80],[200,75],[300,67],[400,60],[500,55]],desliza:.35,bloquea:.2,sobra:.018,gira:[[-100,7],[0,16],[50,10.4],[100,8.5],[150,6.8],[200,5.5],[300,4.25],[400,4],[500,3.75]],par:.08,palanca:1.4938,inercia:.48,despacio:30,motor:[[0,16],[101,11],[201,7],[401,5.5],[801,1]],patina:10,atras:[[-150,.1],[-100,1.5],[-50,8],[0,30]],vReversa:10,freno0:1,freno1:1.75,freno:30,frenoAtras:50,porRueda:.5,suelto0:1,suelto1:.3,turbo:5,turboT:.25,pared:[[0,0],[50,12],[100,24],[200,48],[400,70]],paredT:.5,carga:[[0,.1],[.6,.3],[.975,1]],muelle:40,extiende:.2,recorre:.7,rpm:11e3,rel:[400,370,220,160,110,85],sube:[0,.95,.9,.95,.95,9],baja:[0,0,.5,.57,.55,.6]},aa=lt(j.lado),It=lt(j.gira),ea=Gt(j.motor),oa=Gt(j.pared),ra=lt(j.atras),na=lt(j.carga),gt=3.6,sa=(a,t)=>a>t?t:a<-t?-t:a,la=a=>na(1-Math.max(0,j.extiende-a/j.muelle)/j.recorre),it=a=>2*j.palanca*It(a*gt)/(4*j.palanca*j.palanca*j.par*j.rigidez)*Math.sin(Math.min(1,a/j.despacio)*Math.PI/2),vt=()=>({desl:[0,0,0,0],traza:0,rpm:0,marcha:1,modo:0,espera:0,embrague:1,reversa:0,turboT:0,paredT:0,frenoF:0,exige:0});function ia(a,t,r,e,l,o){let s=(a.reversa?e:r)>.1;if(a.espera>0&&(a.espera-=o),!l||a.espera>0)a.rpm+=(s?6e3:-3e3)*o;else{let p=Math.abs(t)*j.rel[1];if(a.modo===2?s&&t<3&&t>-2?a.rpm+=1e4*o:(a.rpm-=4e3*o,a.rpm<=p&&(a.rpm=p,a.modo=0)):(a.embrague=a.traza&&s?Math.min(1.15,a.embrague+(1.15-a.embrague)*.3*o):1,p=!a.reversa==!a.marcha?0:Math.abs(t)*a.embrague*j.rel[a.marcha],p<=a.rpm?(a.rpm-=(s?a.traza?3e3:17e3:4e3)*o,a.rpm<p&&(a.modo=0)):(a.rpm+=11500*o,a.rpm>p&&(a.modo=0)),s&&!a.reversa&&!a.modo&&t>-2&&t<3&&(a.modo=2,a.marcha||(a.marcha=1,a.espera=.025))),a.modo<2){let n=h=>{a.marcha=h,a.modo=1,a.espera=.025};a.reversa?a.marcha&&(a.modo=1,a.rpm<1e3&&n(0)):a.marcha?p>j.sube[a.marcha]*j.rpm?n(a.marcha+1):a.marcha>1&&p<j.baja[a.marcha]*j.rpm&&n(a.marcha-1):(a.modo=1,a.rpm<1e3&&n(1))}}a.rpm=a.rpm<0?0:a.rpm>j.rpm?j.rpm:a.rpm}var W=[0,0,0];function xt(a,t,r,e,l,o,s,p,n,h=1,u=1){let d=p[0]+p[1]+p[2]+p[3]>0;if(ia(a,t,o,s,d,n),W[0]=W[1]=W[2]=0,!d)return a.traza=0,a.exige=0,a.frenoF=0,W;let i=t*gt,f=Math.hypot(t,r),M=aa(i),b=l*Math.asin(1/(Math.abs(t)*j.dir1+j.dir0)),g=Math.cos(b),m=Math.sin(b),S=0,c=0,v=0,x=0,z=0,w=0,C=0,y=0;for(let A=0;A<4;A++){if(!(p[A]>0)){a.desl[A]=0;continue}let H=A<2,Xt=H?r*g-t*m:r,J=-j.rigidez*Xt,$=M*h*la(p[A])*(a.desl[A]?j.desliza*(s>.1?j.bloquea:1):1),ot=J;a.desl[A]=0,Math.abs(J)>$&&(a.desl[A]=S=1,ot=(1-j.sobra)*(J>0?$:-$)+j.sobra*J),$>0&&(z=Math.max(z,Math.abs(J)/$)),C+=H?ot*g:ot,H&&(w-=ot*m)}let G=f<.7?0:f<j.despacio?Math.sin(f/j.despacio*Math.PI/2):1,I=a.reversa?-1:1;for(let A of[j.palanca,-j.palanca]){let H=-j.rigidez*(r+e*A);Math.abs(H)>M&&(c+=2*Math.abs(H),v+=2*M,x=1),y+=2*A*(j.par*H+(A>0?I*G*l*It(i)*(a.giroK||1):0))}s>.1&&t<j.vReversa&&Math.abs(r)<2&&(a.reversa=1),o>.1&&(t>-.6||Math.abs(r)>2)&&(a.reversa=0),o<.1&&s<.1&&(a.reversa=t>0||Math.abs(t)<2?0:1),t>0&&a.turboT>0&&(a.reversa=0);let L=v?sa((c-v)/v,1):0,F=a.reversa?ra(i):ea(i),B=a.modo===1?0:L*j.patina+(1-L)*F;w+=(a.turboT>0?j.turbo*F:0)*u+(a.reversa?-s:o)*B*u;let R=0,X=Math.abs(t),Y=t>0?s:o>.1?o:0;if(Y>0&&X>0&&!(a.reversa&&t<=0&&!o)){R=(j.freno1*X+j.freno0)*Y;for(let H of a.desl)H&&(R*=j.porRueda);let A=(t>0?j.freno:j.frenoAtras)*(S?2:1);R>A&&(R=A,x=1,a.desl[0]=a.desl[1]=a.desl[2]=a.desl[3]=1),R=Math.min(R,X/n),w-=Math.sign(t)*R*u}return a.traza=x,a.exige=z,a.frenoF=R,W[0]=w,W[1]=C,W[2]=y*j.inercia,W}function Et(a,t,r,e){if(t<.001)return 0;let l=0;return(a.reversa?e:r)<.001&&(l+=j.suelto0/t+j.suelto1),a.paredT>0&&(l+=oa(t*gt)/t),l}var St=1/240,Ot=30,pa=25,T={ver:9,a:1.4,via:.94,hc:.46,Ix:2.083,Iy:2.083,Iz:.833,k:105,k3:5200,cb:6.5,cr:9.5,tope:.15,bajaD:.097,bajaF:.084,cargaMax:62,giroGolpe:.55,roceGolpe:.3,aire1:.4,aire2:.2,aireV:.03},K=(a,t,r)=>a<t?t:a>r?r:a,ha=(a,t,r)=>a+(t-a)*r,ua=1,Lt=[[1,1],[-1,1],[1,-1],[-1,-1]],wt=[[1.02,2.12],[-1.02,2.12],[1.02,-2],[-1.02,-2]],fa=T.hc+Ot/(4*T.k+1);function Pt(a,t=a.s0??6,r=0){let e={p:[0,0,0],v:[0,0,0],q:[0,0,0,1],w:[0,0,0],wt:[0,0,0],f:[0,0,1],u:[0,1,0],l:[1,0,0],i:0,s:t,d:0,h:0,n:[0,1,0],vel:0,t:0,done:!1,vuelta:0,comp:[.06,.06,.06,.06],toca:[1,1,1,1],carga:[7.5,7.5,7.5,7.5],suelo:4,air:!1,airT:0,e:vt(),st:0,gas:0,brake:0,delta:0,beta:0,giro:0,dr:0,drOn:0,patina:[0,0],amax:45,frenoD:0,aireG:0,boostT:0,hit:0,raspa:0,raspaLado:0,landed:0,fell:0,ido:0,idoG:0,tierra:0,moja:0,chof:0,pTierra:[0,0,0],fuera:0,volcado:0,parado:0,marcha:1,rpm:.2,cambio:0,nc:0,seguro:{s:t,v:30},segT:0,q2:null,T:ct(),W:ct()};return Dt(a,e,t,0,r),e}function Dt(a,t,r,e,l){let o=st(a,r);for(let s=0;s<3;s++)t.p[s]=o.p[s]+o.r[s]*e+o.up[s]*T.hc,t.v[s]=o.t[s]*l,t.w[s]=0;t.f=o.t.slice(),t.u=o.up.slice(),t.l=_(t.u,t.f),t.q=da(t.l,t.u,t.f),t.i=o.i,t.s=r,t.d=e,t.n=o.up.slice(),t.np=null,t.suelo=4,t.air=!1,t.airT=0,t.dr=t.drOn=0,t.boostT=0,t.st=0,t.vel=l,t.fuera=t.volcado=t.parado=t.ido=t.idoG=t.moja=0,t.comp=[.06,.06,.06,.06],t.sTot=t.sTot??r,t.q2=o,t.aireG=0,t.e=vt();for(let s of[2,3,4,5])l*j.rel[s-1]>j.sube[s-1]*j.rpm&&(t.e.marcha=s);t.e.rpm=l*j.rel[t.e.marcha],t.marcha=t.e.marcha,t.cambio=0}function da(a,t,r){let e=a[0]+t[1]+r[2],l,o,s,p,n;return e>0?(n=.5/Math.sqrt(e+1),p=.25/n,l=(t[2]-r[1])*n,o=(r[0]-a[2])*n,s=(a[1]-t[0])*n):a[0]>t[1]&&a[0]>r[2]?(n=2*Math.sqrt(1+a[0]-t[1]-r[2]),p=(t[2]-r[1])/n,l=.25*n,o=(t[0]+a[1])/n,s=(r[0]+a[2])/n):t[1]>r[2]?(n=2*Math.sqrt(1+t[1]-a[0]-r[2]),p=(r[0]-a[2])/n,l=(t[0]+a[1])/n,o=.25*n,s=(r[1]+t[2])/n):(n=2*Math.sqrt(1+r[2]-a[0]-t[1]),p=(a[1]-t[0])/n,l=(r[0]+a[2])/n,o=(r[1]+t[2])/n,s=.25*n),[l,o,s,p]}function At(a){let[t,r,e,l]=a.q;a.l[0]=1-2*(r*r+e*e),a.l[1]=2*(t*r+l*e),a.l[2]=2*(t*e-l*r),a.u[0]=2*(t*r-l*e),a.u[1]=1-2*(t*t+e*e),a.u[2]=2*(r*e+l*t),a.f[0]=2*(t*e+l*r),a.f[1]=2*(r*e-l*t),a.f[2]=1-2*(t*t+r*r)}function Ft(a,t,r,e){let[l,o,s,p]=a.q,n=t/2,h=r/2,u=e/2,d=l+n*p+h*s-u*o,i=o+h*p+u*l-n*s,f=s+u*p+n*o-h*l,M=p-n*l-h*o-u*s,b=1/Math.hypot(d,i,f,M);a.q[0]=d*b,a.q[1]=i*b,a.q[2]=f*b,a.q[3]=M*b}function ma(a,t,r,e){let l=(t*a.l[0]+r*a.l[1]+e*a.l[2])/T.Ix,o=(t*a.u[0]+r*a.u[1]+e*a.u[2])/T.Iy,s=(t*a.f[0]+r*a.f[1]+e*a.f[2])/T.Iz;a.w[0]+=l*a.l[0]+o*a.u[0]+s*a.f[0],a.w[1]+=l*a.l[1]+o*a.u[1]+s*a.f[1],a.w[2]+=l*a.l[2]+o*a.u[2]+s*a.f[2]}function D(a,t,r,e,l,o=1){a.v[0]+=r,a.v[1]+=e,a.v[2]+=l,ma(a,(t[1]*l-t[2]*e)*o,(t[2]*r-t[0]*l)*o,(t[0]*e-t[1]*r)*o)}function et(a,t,r){let e=a.w[0]+a.wt[0],l=a.w[1]+a.wt[1],o=a.w[2]+a.wt[2];return(a.v[0]+l*t[2]-o*t[1])*r[0]+(a.v[1]+o*t[0]-e*t[2])*r[1]+(a.v[2]+e*t[1]-l*t[0])*r[2]}function ht(a,t,r){let e=t[1]*r[2]-t[2]*r[1],l=t[2]*r[0]-t[0]*r[2],o=t[0]*r[1]-t[1]*r[0],s=e*a.l[0]+l*a.l[1]+o*a.l[2],p=e*a.u[0]+l*a.u[1]+o*a.u[2],n=e*a.f[0]+l*a.f[1]+o*a.f[2];return 1+s*s/T.Ix+p*p/T.Iy+n*n/T.Iz}var ut=(a,t,r,e)=>[a.l[0]*t+a.u[0]*r+a.f[0]*e,a.l[1]*t+a.u[1]*r+a.f[1]*e,a.l[2]*t+a.u[2]*r+a.f[2]*e],Rt=(a,t,r)=>a<t?0:a>r?1:1-Math.cos((a-t)/(r-t)*Math.PI/2),N=10.5,k=[0,0,0];function qt(a,t,r,e=St){if(t.done)return;N=a.half||10.5,t.t+=e,t.hit=0,t.landed=0,t.tierra=0,t.chof=0,t.raspa=Math.max(0,t.raspa-e*8);let l=K(+r.steer||0,-1,1),o=j.volante*e;t.st+=K(l-t.st,-o,o),t.gas=r.gas,t.brake=r.brake,At(t);let s=at(a,t.p,t.i,t.T);t.i=s.i,t.q2=s,t.h=s.h,t.d=s.d;let p=s.s-t.s;a.abierta||(p<-a.length/2&&(p+=a.length),p>a.length/2&&(p-=a.length)),t.s=s.s,t.sTot+=p;let n=s.n,h=t.suelo>=2;t.n=n;let u=0;if(t.wt[0]=t.wt[1]=t.wt[2]=0,h&&t.np){let c=t.np[1]*n[2]-t.np[2]*n[1],v=t.np[2]*n[0]-t.np[0]*n[2],x=t.np[0]*n[1]-t.np[1]*n[0],z=E(t.np,n);if(Math.abs(c)+Math.abs(v)+Math.abs(x)>1e-9&&z>.5){let w=1/(1+z),C=I=>{let L=v*I[2]-x*I[1],F=x*I[0]-c*I[2],B=c*I[1]-v*I[0];return[I[0]+L+w*(v*B-x*F),I[1]+F+w*(x*L-c*B),I[2]+B+w*(c*F-v*L)]},y=C(t.v);u=((y[0]-t.v[0])*n[0]+(y[1]-t.v[1])*n[1]+(y[2]-t.v[2])*n[2])/e,t.v=y,t.w=C(t.w),Ft(t,c,v,x),At(t),t.wt[0]=c/e,t.wt[1]=v/e,t.wt[2]=x/e;let G=-K(u,-1e9,T.cargaMax)*e;t.v[0]+=n[0]*G,t.v[1]+=n[1]*G,t.v[2]+=n[2]*G}}t.nc=u,t.np=h?[n[0],n[1],n[2]]:null,t.v[1]-=(t.suelo?Ot:pa)*e,t.vel=Math.hypot(t.v[0],t.v[1],t.v[2]);let d=0,i=[],f=t.comp.slice();for(let c=0;c<4;c++){let v=ut(t,Lt[c][0]*T.via,0,Lt[c][1]*T.a);k[0]=t.p[0]+v[0],k[1]=t.p[1]+v[1],k[2]=t.p[2]+v[2];let x=at(a,k,t.i,t.W),z=E(t.u,x.n),w=-1;if(!x.gap&&Math.abs(x.d)<N+.4&&x.h>-.9&&z>.35&&(w=fa-x.h/z),w>0){d++;let C=s.loop?n:x.n,y=et(t,v,x.n),G=Math.max(0,T.k*Math.min(w,T.tope)+T.k3*Math.pow(Math.min(w,T.tope),3)*.5-(y<0?T.cb:T.cr)*y);D(t,v,C[0]*G*e,C[1]*G*e,C[2]*G*e),t.carga[c]+=(G-t.carga[c])*Math.min(1,e*45),w>T.tope&&i.push([v,x.n.slice(),w-T.tope,ht(t,v,x.n),C===n?n.slice():null])}else t.carga[c]*=Math.max(0,1-e*30);t.toca[c]=w>0?1:0,t.comp[c]=K(w,-.06,T.tope+.02)}let M=t.air;t.suelo=d,t.air=d===0,t.air&&(t.airT+=e),d>=1?ba(t,r,s,e):ca(t,r,e);let b=Math.min(1,Et(t.e,t.vel,r.gas,r.brake)*e);t.v[0]-=t.v[0]*b,t.v[1]-=t.v[1]*b,t.v[2]-=t.v[2]*b,t.e.turboT=Math.max(0,t.e.turboT-e),t.e.paredT=Math.max(0,t.e.paredT-e),t.boostT=t.e.turboT,M&&!t.air&&t.airT>.12&&(t.landed=Math.max(t.landed,-E(t.v,n)));let g=-E(t.v,n);for(let c=0;c<5&&i.length;c++)for(let[v,x,z,w,C]of i){let y=et(t,v,x),G=Math.min(2.5,z*14);if(y<G){let I=(G-y)/w,L=C||x;D(t,v,L[0]*I,L[1]*I,L[2]*I)}}i.length&&g>6&&(t.landed=Math.max(t.landed,g)),t.air||(t.airT=0),(E(t.u,n)<.75||t.air)&&ga(a,t,e),va(a,t,s,e),a.suelo&&(t.ido||s.h<-1||Math.abs(s.d)>N+.8)&&Sa(a,t,e);let m=Math.hypot(t.w[0],t.w[1],t.w[2]);if(m>9)for(let c=0;c<3;c++)t.w[c]*=9/m;for(let c=0;c<3;c++)t.p[c]+=t.v[c]*e;Ft(t,t.w[0]*e,t.w[1]*e,t.w[2]*e),wa(a,t,r,s,e);let S=a.meta??a.length;t.sTot>=S&&!t.ido&&xa(t)&&(t.done=!0,t.t-=Math.min(e,(t.sTot-S)/Math.max(5,E(t.v,s.t))))}var Ma=(a,t,r)=>{a.w[0]-=t[0]*r,a.w[1]-=t[1]*r,a.w[2]-=t[2]*r},Nt=[0,0,0,0];function ba(a,t,r,e){let l=r.n,o=a.e,s=E(a.f,l),p=P([a.f[0]-l[0]*s,a.f[1]-l[1]*s,a.f[2]-l[2]*s]),n=_(p,l),h=E(a.v,p),u=E(a.v,n),d=-E(a.w,l),i=Math.hypot(h,u),f=t.brake>.1;r.boost&&Math.abs(r.d)<6&&h>0&&(o.turboT=j.turboT);for(let y=0;y<4;y++)Nt[y]=a.toca[y]?Math.max(.01,a.carga[y]):0;let M=Math.abs(a.u[1]),b=xt(o,h,u,d,a.st,t.gas,t.brake,Nt,e,Rt(M,.3,.7),Rt(M,.4,.7)),g=b[0],m=b[1],S=b[2],c=it(i);a.amax=Math.max(8,i*c);let v=-T.bajaD,x=-T.bajaF,z=g*e,w=m*e;D(a,[l[0]*x,l[1]*x,l[2]*x],p[0]*z,p[1]*z,p[2]*z),D(a,[l[0]*v,l[1]*v,l[2]*v],n[0]*w,n[1]*w,n[2]*w),Ma(a,l,S*e);let C=o.desl[0]+o.desl[1]+o.desl[2]+o.desl[3]>1&&i>8?K(Math.abs(u)/7,0,1):0;a.frenoD=f?a.frenoD+e:0,a.beta=i>3?Math.atan2(u,h):0,a.giro=a.aireG=d,a.dr+=(C-a.dr)*Math.min(1,e*14),a.drOn=C>.15?1:0,a.patina[0]=a.patina[1]=o.exige,a.delta+=(a.st*ha(.46,.17,Math.min(1,i/60))-a.delta)*Math.min(1,e*30),a.marcha=Math.max(1,o.marcha),a.cambio=o.modo===1?1:0,a.rpm=o.rpm/j.rpm}function ca(a,t,r){let e=a.e;xt(e,a.vel,0,0,0,t.gas,t.brake,[0,0,0,0],r),a.marcha=Math.max(1,e.marcha),a.cambio=0,a.rpm=e.rpm/j.rpm;let l=E(a.w,a.l),o=-E(a.w,a.u),s=E(a.w,a.f),p=1,n=a.st;n*a.aireG>1e-4&&Math.abs(o)<3.14?o=a.aireG:(Math.abs(n)>.01&&Math.abs(a.aireG)>.001&&(p=3),a.aireG=o),t.brake>.01&&l>0&&(l=0);let h=p*(T.aire1+T.aire2*Math.hypot(l,o,s))*r;l-=l*h/T.Ix,o-=n*a.aireG>1e-4&&p===1?0:o*h/T.Iy,s-=s*h/T.Iz;for(let u=0;u<3;u++)a.w[u]=a.l[u]*l-a.u[u]*o+a.f[u]*s,a.v[u]*=1-T.aireV*r;a.frenoD=t.brake>.1?a.frenoD+r:0,a.giro=o,a.dr=Math.max(0,a.dr-r*2),a.drOn=0,a.patina[0]=a.patina[1]=0,a.beta=0}function ga(a,t,r){for(let[e,l]of wt)for(let o of[-.28,.55]){let s=ut(t,e*.85,o,l);k[0]=t.p[0]+s[0],k[1]=t.p[1]+s[1],k[2]=t.p[2]+s[2];let p=at(a,k,t.i,t.W);if(p.gap||p.h>0||p.h<-1.1||Math.abs(p.d)>N+.3)continue;let n=et(t,s,p.n),h=Math.min(3,-p.h*12);if(n>=h)continue;let u=(h-n)/ht(t,s,p.n);D(t,s,p.n[0]*u,p.n[1]*u,p.n[2]*u,T.giroGolpe);let d=[t.v[0]-p.n[0]*n,t.v[1]-p.n[1]*n,t.v[2]-p.n[2]*n],i=Math.hypot(...d)||1,f=-Math.min(T.roceGolpe*u,i*.3)/i;D(t,s,d[0]*f,d[1]*f,d[2]*f,T.giroGolpe),t.landed=Math.max(t.landed,-n),t.raspa=Math.max(t.raspa,.5)}}function va(a,t,r,e){if(r.gap||Math.abs(r.d)<N-2.9||Math.abs(r.d)>N+.6)return;let l=N-.05;for(let o=0;o<2;o++)for(let[s,p]of wt){let n=ut(t,s,-.1,p);k[0]=t.p[0]+n[0],k[1]=t.p[1]+n[1],k[2]=t.p[2]+n[2];let h=at(a,k,t.i,t.W),u=Math.abs(h.d)-l;if(u<=0||u>2.6||h.gap||h.h<-.8||h.h>1.35)continue;let d=-Math.sign(h.d),i=[h.r[0]*d,h.r[1]*d,h.r[2]*d],f=et(t,n,i);if(!o){let M=Math.min(u,.5)*.25;for(let b=0;b<3;b++)t.p[b]+=i[b]*M}if(f<0){let M=-f/ht(t,n,i);D(t,n,i[0]*M,i[1]*M,i[2]*M,T.giroGolpe);let b=E(t.v,h.t),g=-Math.sign(b)*Math.min(Math.abs(b),T.roceGolpe*M);D(t,n,h.t[0]*g,h.t[1]*g,h.t[2]*g,T.giroGolpe),t.e.paredT=j.paredT,-f>1.2&&(t.hit=Math.max(t.hit,-f)),t.raspa=1,t.raspaLado=Math.sign(h.d)}}}var xa=a=>Math.abs(a.d)<N+1&&a.h>-2;function Sa(a,t,r){for(let[e,l]of wt)for(let o of[-.4,.5]){let s=ut(t,e*.92,o,l*.95),p=t.p[0]+s[0],n=t.p[1]+s[1],h=t.p[2]+s[2],u=a.suelo(p,h);if(n>=u)continue;let d=P([a.suelo(p-1,h)-a.suelo(p+1,h),2,a.suelo(p,h-1)-a.suelo(p,h+1)]),i=et(t,s,d),f=Math.min(3,(u-n)*8);if(i>=f)continue;-i>t.tierra&&(t.tierra=-i,t.pTierra[0]=p,t.pTierra[1]=u,t.pTierra[2]=h);let M=(f-i*(i<-3?1.32:1))/ht(t,s,d);D(t,s,d[0]*M,d[1]*M,d[2]*M,.5);let b=E(t.v,d),g=[t.v[0]-d[0]*b,t.v[1]-d[1]*b,t.v[2]-d[2]*b],m=Math.hypot(...g)||1,S=-Math.min(.55*M,m*.3)/m;D(t,s,g[0]*S,g[1]*S,g[2]*S,.5)}if(a.agua!==void 0&&t.p[1]<a.agua+.4){let e=Math.min(1,(a.agua+.4-t.p[1])/.8),l=1-Math.min(1,3.4*e*r);t.moja||(t.moja=1,t.v[1]*=.15,t.chof=Math.max(5,Math.hypot(...t.v)*.3),t.pTierra=[t.p[0],a.agua,t.p[2]]);for(let o=0;o<3;o++)t.v[o]*=l,t.w[o]*=l;t.v[1]+=31*e*r}}function wa(a,t,r,e,l){if(t.suelo===4&&!e.loop&&!e.gap&&!e.rampa&&Math.abs(t.d)<N-1.5&&t.v[0]*e.t[0]+t.v[1]*e.t[1]+t.v[2]*e.t[2]>12&&(t.segT+=l,t.segT>.25&&(t.segT=0,t.seguro={s:t.s,v:t.vel})),a.suelo){let o=e.h<-1.6||Math.abs(e.d)>N+9||Math.abs(e.d)>N+.8&&e.h<-.4;if(!o&&t.suelo?t.ido=t.idoG=0:(o||t.ido)&&(t.ido+=l,(t.idoG||t.tierra||t.moja)&&(t.idoG+=l)),t.idoG>ua||t.ido>3.4)return kt(a,t)}else t.fuera=e.h<-4||Math.abs(e.d)>N+9||t.p[1]<-4.3?t.fuera+l:0;t.volcado=!t.air&&t.suelo<3||E(t.u,e.n)<.2&&e.h<1.6?t.volcado+l:0,t.parado=t.vel<2.5&&t.t>1.5&&r.gas>.3&&!t.air?t.parado+l:0,(t.fuera>.3||t.volcado>1.3&&!t.ido||t.airT>5)&&kt(a,t)}function kt(a,t){let r=Math.max(6,t.seguro.s-45),e=st(a,r).i,l=K(t.seguro.v*.8,25,62);for(let p=0;p<110;p++){let n=a.pts[a.abierta?Math.min(e+p,a.N-1):(e+p)%a.N];if(n.gap||n.loop){l=Math.max(l,64);break}}let o=t.sTot-t.s,s=r-t.s;a.abierta||(s>a.length/2&&(s-=a.length),s<-a.length/2&&(s+=a.length)),Dt(a,t,r,0,l),t.sTot=o+(r-s)+s,t.fell++}function ft(a,t=()=>0,r=1){let e=a.N,l=a.abierta?n=>n<0?0:n>=e?e-1:n:n=>(n+e)%e,o=a.pts.map(n=>{let h=t(n.s);return[n.p[0]+n.r[0]*h,n.p[1]+n.r[1]*h,n.p[2]+n.r[2]*h]}),s=a.pts.map((n,h)=>{let d=o[l(h-5)],i=o[h],f=o[l(h+5)],M=P([i[0]-d[0],i[1]-d[1],i[2]-d[2]]),b=P([f[0]-i[0],f[1]-i[1],f[2]-i[2]]),g=(Math.hypot(i[0]-d[0],i[1]-d[1],i[2]-d[2])+Math.hypot(f[0]-i[0],f[1]-i[1],f[2]-i[2]))/2;return E([b[0]-M[0],b[1]-M[1],b[2]-M[2]],n.r)/g}),p=a.pts.map((n,h)=>{let u=Math.abs(s[h]);if(n.loop||n.gap||u<1e-4)return 150;let d=14;for(;d<150&&d*u<it(d)*r*.97;)d++;return d});for(let n=0;n<2;n++)for(let h=e-1;h>=0;h--){let u=p[l(h+1)];p[h]=Math.min(p[h],Math.sqrt(u*u+80*a.pts[h].len))}return{d:a.pts.map(n=>t(n.s)),kap:s,vm:p}}function Bt(a,t,r){let e=Math.max(t.vel,8),l=6+e*.2,o=st(a,t.s+l),s=o.i,p=r?r.d[s]:0,n=[o.p[0]+o.r[0]*p-t.p[0],o.p[1]+o.r[1]*p-t.p[1],o.p[2]+o.r[2]*p-t.p[2]],h=t.q2,u=_(P(t.v[0]||t.v[1]||t.v[2]?t.v:t.f),h.n),d=Math.hypot(...n)||1,i=E(n,u);if(h.loop||o.loop){let g=Math.atan2(E(t.v,h.r),E(t.v,h.t));d=l,i=(p-t.d)*Math.cos(g)-l*Math.sin(g)+h.kr*l*l/2}let f=2*e*K(i/d,-1,1)/d,M=K((f+(f-t.giro)*.7)/Math.max(.3,it(e)),-1,1),b=t.vel-(r?r.vm[Math.min(a.N-1,t.i+2)]:200);return{steer:Math.abs(M)<.015?0:M,gas:b>.8?0:1,brake:b>3?1:0,digital:!1}}var Wt={looping:350,tirabuzon:270,espiral:620,salto:320,gran:390,bol:430,chicane:260,eses:260,horquilla:260,cresta:190,baches:125,cuesta:115,turbo:80},U={rot:"Lado",def:1,op:[[-1,"Izquierda"],[1,"Derecha"]]},Q=(a,t,r,e)=>{let l=[];for(let o=a;o<=t;o+=r)l.push([o,e(o)]);return l},za=(a,t=80)=>Math.max(60,Math.round(Math.sqrt(Math.abs(a)*5.77*t*t/22.5)/5)*5),Ca={48:6,70:9,110:14},Ha={recta:{aj:{largo:{rot:"Largo",def:60,op:Q(20,200,20,a=>a+" m")}},z:a=>[["S",a.largo]]},turbo:{aj:{},z:()=>[["S",36,{turbo:1}],["S",34]]},curva:{aj:{lado:U,grados:{rot:"Giro",def:90,op:Q(15,180,15,a=>a+"\\xB0")},radio:{rot:"Radio",def:70,op:[[48,"Cerrada"],[70,"Normal"],[110,"Abierta"]]}},z:a=>[["C",a.radio,a.lado*a.grados,{peralte:Ca[a.radio]}],["S",20]]},horquilla:{aj:{lado:U},z:a=>[["S",40],["C",48,a.lado*180,{peralte:8}],["S",24]]},bol:{aj:{lado:U,grados:{rot:"Giro",def:180,op:Q(90,270,30,a=>a+"\\xB0")},alto:{rot:"Desnivel",def:0,op:Q(-14,14,7,a=>a?(a>0?"Sube ":"Baja ")+Math.abs(a)+" m":"Llano")}},z:a=>[["S",30],["C",78,a.lado*a.grados,{peralte:34,dy:a.alto}],["S",24]]},espiral:{aj:{lado:U,vueltas:{rot:"Vueltas",def:1,op:[[1,"1"],[1.5,"1 y media"],[2,"2"]]},sube:{rot:"Sentido",def:1,op:[[1,"Sube"],[-1,"Baja"]]}},z:a=>[["S",30],["C",62,a.lado*a.vueltas*360,{peralte:16,dy:a.sube*a.vueltas*14}],["S",30]]},chicane:{aj:{lado:U,grados:{rot:"Quiebro",def:45,op:[[30,"Suave"],[45,"Normal"],[60,"Fuerte"]]}},z:a=>[["C",82,a.lado*a.grados,{peralte:7}],["C",82,-a.lado*a.grados,{peralte:7}],["S",24]]},eses:{aj:{lado:U},z:a=>[["C",70,a.lado*34,{peralte:6}],["C",70,-a.lado*68,{peralte:8}],["C",70,a.lado*34,{peralte:6}],["S",24]]},cuesta:{aj:{alto:{rot:"Desnivel",def:8,op:Q(-20,20,4,a=>(a>0?"Sube ":"Baja ")+Math.abs(a)+" m").filter(a=>a[0])}},z:a=>[["S",za(a.alto),{dy:a.alto}]]},cresta:{aj:{tam:{rot:"Tama\\xF1o",def:2,op:[[1,"Suave"],[2,"Normal"],[3,"Fuerte"]]}},z:a=>{let t=[0,70,64,58][a.tam],r=[0,3.4,4,4.6][a.tam];return[["S",t,{dy:r}],["S",t+14,{dy:-r}],["S",34]]}},baches:{aj:{veces:{rot:"Cu\\xE1ntos",def:4,op:Q(2,7,1,String)}},z:a=>[["S",a.veces*20,{baches:a.veces,alto:.8}],["S",26]]},salto:{aj:{tam:{rot:"Tama\\xF1o",def:2,op:[[1,"Corto"],[2,"Normal"],[3,"Largo"]]}},z:a=>{let t=a.tam;return[["S",36,{turbo:1}],["S",30],["R",40,[0,.9,1.1,1.3][t]],["G",[0,20,26,32][t],-[0,1.2,1.5,1.8][t]],["L",110,-[0,3.8,4.6,5.2][t]],["S",54]]}},gran:{aj:{tam:{rot:"Tama\\xF1o",def:1,op:[[1,"Grande"],[2,"Enorme"]]}},z:a=>[["S",36,{turbo:1}],["S",34],["R",44,[0,1.5,1.8][a.tam]],["G",[0,42,54][a.tam],-[0,6,8][a.tam]],["L",130,-[0,5.4,6.4][a.tam]],["S",76]]},looping:{aj:{lado:{...U,rot:"Sale por la"},radio:{rot:"Tama\\xF1o",def:26,op:[[24,"Peque\\xF1o"],[26,"Normal"],[29,"Grande"]]}},z:a=>[["S",34,{turbo:1}],["S",20],["O",a.radio,a.lado*27],["S",96]]},tirabuzon:{aj:{lado:{...U,rot:"Gira a la"},vueltas:{rot:"Vueltas",def:1,op:[[1,"1"],[2,"2"]]}},z:a=>[["S",34,{turbo:1}],["S",20],["T",a.vueltas>1?250:140,a.lado*a.vueltas,9],["S",44]]}};var Ht=(a,t)=>9.5+(a.roll||t.roll?9:0);function Kt(a,t){for(let r=0;r<t.length;r+=3){let e=t[r];for(let l=0;l<a.length-45+r&&!(l>=a.length);l+=3){let o=a[l],s=o.p[0]-e.p[0],p=o.p[2]-e.p[2];if(s*s+p*p<676&&Math.abs(o.p[1]-e.p[1])<Ht(o,e))return!0}}for(let r=0;r<t.length;r+=3)for(let e=r+60;e<t.length;e+=3){let l=t[r],o=t[e],s=Math.hypot(l.p[0]-o.p[0],l.p[2]-o.p[2]);if(s<24.5&&Math.abs(l.p[1]-o.p[1])<Ht(l,o)&&!(l.loop&&o.loop&&s>20))return!0}return!1}var Ta=a=>()=>{a=a+1831565813|0;let t=Math.imul(a^a>>>15,1|a);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Ut=["desierto","valle","costa","noche"],Vt={desierto:[["Barranco","Ca\\xF1ada","Paso","Mesa","Duna","Garganta"],["del Coyote","del Alacr\\xE1n","del Buitre","sin Agua","de Fuego","del Trueno","de la Serpiente","del Forajido"]],valle:[["Ladera","Robledal","Collado","Molino","Pradera","Cumbre"],["del Zorro","del Oso","de la Niebla","del Ciervo","del Rel\\xE1mpago","sin Frenos","del B\\xFAho","de las Setas"]],costa:[["Cala","Faro","Bah\\xEDa","Arrecife","Muelle","Marea"],["del Pulpo","del Pirata","de Coral","del Delf\\xEDn","de las Olas","del Tesoro","de Sal","del Cangrejo"]],noche:[["Avenida","Azotea","Autopista","Distrito","Terraza","T\\xFAnel"],["de Ne\\xF3n","del Gato","de la Luna","del V\\xE9rtigo","sin Sem\\xE1foros","de Medianoche","de los Focos","del Eclipse"]]};var ya=(a,t=Math.random)=>{let[r,e]=Vt[a]||Vt.valle;return r[Math.floor(t()*r.length)]+" "+e[Math.floor(t()*e.length)]};function Ga(a,t){let r=(n,h)=>n+a()*(h-n),e=(n,h,u=1)=>Math.round(r(n,h)/u)*u,l=a()<.5?-1:1,o=(n,h)=>["S",e(n[0],n[1],2),h],s=(n,h,u=.75)=>u*30*n*n/(5.77*h*h),p=t.y;return{recta:()=>[o([40,90])],turbo:()=>[["S",36,{turbo:1}],o([30,60])],rapida:()=>[["C",e(92,130,2),l*e(35,100,5),{peralte:e(8,20)}],o([16,40])],chicane:()=>{let n=e(74,96,2),h=e(35,60,5);return[["C",n,l*h,{peralte:e(5,10)}],["C",n,-l*h,{peralte:e(5,10)}],o([20,40])]},media:()=>[o([36,60]),["C",e(60,80,2),l*e(60,130,5),{peralte:e(5,14)}],o([20,40])],horquilla:()=>[o([56,80]),["C",e(44,54,2),l*e(120,180,5),{peralte:e(5,12)}],o([24,44])],bol:()=>{let n=e(160,270,10),h=p>24?-1:p<19?1:l,u=e(68,88,2);return[o([30,50]),["C",u,l*n,{peralte:e(28,38),dy:h*e(9,13)}],o([24,44])]},cuesta:()=>{let n=e(90,140,5),h=Math.min(12,s(n,88)),u=(p>30?-1:p<16?1:l)*r(.6,1)*h;return[["S",n,{dy:Math.round(u*10)/10}]]},cresta:()=>{let n=e(56,70,2),h=r(3.2,4.6);return[["S",n,{dy:Math.round(h*10)/10}],["S",n+14,{dy:-Math.round(h*10)/10}],o([30,50])]},salto:()=>[["S",36,{turbo:1}],o([26,40]),["R",40,e(9,13)/10],["G",e(22,30,2),-e(12,18)/10],["L",e(100,114,2),-e(38,52)/10],o([50,70])],gran:()=>[["S",36,{turbo:1}],o([26,36]),["R",44,e(14,18)/10],["G",e(40,52,2),-e(50,80)/10],["L",130,-e(50,64)/10],o([70,90])],looping:()=>[["S",34,{turbo:1}],o([14,26]),["O",e(24,28),l*27],o([90,110])],tirabuzon:()=>[["S",34,{turbo:1}],o([16,26]),["T",e(134,150,2),l,e(8,10)],o([40,60])],espiral:()=>{let n=a()<.3?1.5:1,h=p>27?-1:1;return[o([30,44]),["C",e(58,70,2),l*n*360,{peralte:e(12,20),dy:h*n*14}],o([26,44])]},baches:()=>{let n=e(3,5);return[["S",n*20,{baches:n,alto:e(6,9)/10}],o([24,40])]},eses:()=>{let n=e(62,78,2),h=e(28,42,2);return[["C",n,l*h,{peralte:6}],["C",n,-l*2*h,{peralte:8}],["C",n,l*h,{peralte:6}],o([20,40])]}}}var Ia={recta:4,turbo:8,rapida:12,chicane:8,media:13,horquilla:9,bol:8,cuesta:9,cresta:7,salto:12,gran:9,looping:9,tirabuzon:9,espiral:4,baches:5,eses:8},Ea={looping:1,tirabuzon:1,espiral:1,gran:1,baches:1,cresta:1,bol:2,salto:2,horquilla:2,recta:1,turbo:2,cuesta:2,media:3,rapida:3,chicane:2,eses:2},_t={...Wt,recta:65,rapida:170,media:215},Zt={recta:[.15,1,"n"],turbo:[.35,1,"n"],rapida:[.45,1,"c"],media:[.42,0,"c"],horquilla:[.5,-1,"c"],bol:[.65,0,"c"],espiral:[.7,0,"c"],chicane:[.5,0,"z"],eses:[.5,0,"z"],cuesta:[.3,1,"r"],cresta:[.55,1,"a"],baches:[.4,0,"r"],salto:[.75,1,"a"],gran:[.95,1,"a"],looping:[.9,1,"g"],tirabuzon:[1,1,"g"]},q=/looping|tirabuzon|gran|salto/,dt=/horquilla|media|bol|espiral|chicane|eses/,La=a=>.42+.26*Math.exp(-(((a-.16)/.1)**2))+.5*Math.exp(-(((a-.78)/.14)**2));function jt(a){let t=0,r=a.length;for(let e=0;e<r;e++){let l=a[e],[o,,s]=Zt[l],p=(e+.5)/r,n=a[e-1];if(t+=3*(o-La(p))**2,n){let[,h,u]=Zt[n];n===l?t+=6:s===u&&s!=="n"?t+=s==="c"?1:2.6:s==="n"&&u==="n"&&(t+=2.5),q.test(l)&&q.test(n)&&(t+=4),/looping|tirabuzon|gran/.test(l)&&h>0&&(t-=.7),h<0&&!/turbo|salto|gran|looping|tirabuzon/.test(l)&&(t+=.6),q.test(n)&&dt.test(l)&&(t-=.6),/cresta|baches/.test(n)&&q.test(l)&&(t+=2),/salto|gran/.test(n)&&/chicane|eses/.test(l)&&(t+=.8),n==="turbo"&&q.test(l)&&(t+=1.6)}for(let h=e-2;h>=0&&h>e-5;h--)a[h]===l&&(t+=q.test(l)?2.4/(e-h):1/(e-h))}return dt.test(a.slice(0,3).join())||(t+=1),t}function Aa(a,t,r,e){let l=[],o={},s=i=>{l.push(i),o[i]=(o[i]||0)+1,p+=_t[i]},p=420;for(let i in r)for(let f=0;f<r[i];f++)s(i);let n=l.length,h=()=>l.filter(i=>q.test(i)).length,u=()=>l.filter(i=>dt.test(i)||i==="rapida").length;t=Math.max(t,p+n*70);for(let i=0;i<60&&(p<t-60||l.length<2*Math.max(0,...Object.values(r))+(n?1:0)||u()<3||u()<l.length*.34);i++){let f=u()<l.length*.34||u()<3,M=Object.entries(Ia).filter(([m])=>!r[m]&&(o[m]||0)<Ea[m]+(n>5?2:0)&&(e!=="curvas"||/recta|turbo|rapida|media|cuesta/.test(m))&&!(f&&!(dt.test(m)||m==="rapida"))&&!(q.test(m)&&h()>=3)&&!(m==="espiral"&&o.bol));if(!M.length)break;let b=a()*M.reduce((m,S)=>m+S[1],0),g=M[0][0];for(let m of M)if(b-=m[1],b<=0){g=m[0];break}s(g)}let d=()=>l.filter(i=>q.test(i)).length;for(let i=0;!n&&e!=="curvas"&&d()<1+(t>1750)&&i<20;i++){let f=["salto","looping","gran","tirabuzon"][Math.floor(a()*4)];if(!o[f]&&!(r[f]<0)){let M=l.findIndex(b=>/media|rapida|cuesta|recta/.test(b));M>=0&&l.splice(M,1),s(f)}}return l}function Fa(a,t){let r=null,e=1e9;for(let l=0;l<3;l++){let o=[...t];for(let p=o.length-1;p>0;p--){let n=Math.floor(a()*(p+1));[o[p],o[n]]=[o[n],o[p]]}let s=jt(o);for(let p=0;p<260;p++){let n=Math.floor(a()*o.length),h=Math.floor(a()*o.length);if(o[n]===o[h])continue;[o[n],o[h]]=[o[h],o[n]];let u=jt(o);u<=s?s=u:[o[n],o[h]]=[o[h],o[n]]}s<e&&(e=s,r=o)}return[r,e]}function Ra(a,t=1500,{pide:r={},resto:e="sorpresa"}={}){let l=13+a()*13,o=[],s=[],p=[],n=[],h=[0,l,0],u=0,d=(S,c)=>{let v=Z(c,0,h,u);if(v.pts.some(x=>x.p[1]<(x.roll?11:7)||x.p[1]>46&&!x.loop||Math.abs(x.p[0])>620||Math.abs(x.p[2])>620)||Kt(s,v.pts))return!1;n.push([s.length,o.length,h,u]);for(let x of v.pts)s.push(x);return h=v.p,u=v.yaw,p.push([S,o.length,c.length]),o.push(...c),!0},i=()=>{let[S,c,v,x]=n.pop();s.length=S,o.length=c,h=v,u=x,p.pop()},[f,M]=Fa(a,Aa(a,t,r,e));d("salida",[["S",60,{salida:1}]]),q.test(f[0])||f[0]==="turbo"||r.turbo<0?d("recta",[["S",60]]):d("turbo",[["S",36,{turbo:1}],["S",40]]);let b=0,g=0,m=n.length;for(;b<=f.length;){let S=!1;for(let c=0;c<9&&!S;c++)S=b<f.length?d(f[b],Ga(a,{y:h[1]})[f[b]]()):c?!1:d("meta",[["S",60],["S",210,{meta:1}]]);if(S){b++;continue}if(++g>26)return null;if(b<f.length-1&&a()<.4){let c=-1,v=1e9;for(let x=b+1;x<f.length;x++){if(f[x]===f[b])continue;let z=[...f];[z[b],z[x]]=[z[x],z[b]];let w=jt(z)+a()*2;w<v&&(v=w,c=x)}if(c>0&&v<M+6){[f[b],f[c]]=[f[c],f[b]];continue}}for(let c=1+Math.floor(a()*3);c>0&&n.length>m;c--)i(),b--}return{layout:o,y0:Math.round(l*10)/10,plan:p,orden:f}}function Na(a,t=2.4){let r=10.5-t,e=a.N,l=a.length,o=null,s=null,p=0,n=h=>{if(!s)return 0;let u=s.length,d=Math.max(0,Math.min(u-1.001,h/l*e/p)),i=Math.floor(d),f=d-i,M=c=>s[c<0?0:c>=u?u-1:c],b=M(i-1),g=M(i),m=M(i+1),S=M(i+2);return Math.max(-r,Math.min(r,.5*(2*g+(m-b)*f+(2*b-5*g+4*m-S)*f*f+(3*g-b-3*m+S)*f*f*f)))};for(let[h,u]of[[32,150],[16,120],[8,60]]){let d=Math.ceil(e/h),i=new Float64Array(d),f=[];for(let g=0;g<d;g++){let m=a.pts[Math.min(e-1,g*h)];f.push(m),i[g]=n(m.s)}s=i,p=h,o=f;let M=a.abierta?g=>g<0?0:g>=d?d-1:g:g=>(g+d)%d,b=f.map((g,m)=>[g.p[0]+g.r[0]*i[m],g.p[1]+g.r[1]*i[m],g.p[2]+g.r[2]*i[m]]);for(let g=0;g<u;g++)for(let m=0;m<d;m++){let S=f[m],c=0;if(!(S.loop||S.gap||S.malla)){let v=b[M(m-2)],x=b[M(m-1)],z=b[M(m+1)],w=b[M(m+2)];for(let C=0;C<3;C++)c+=((4*(x[C]+z[C])-v[C]-w[C])/6-S.p[C])*S.r[C];c=i[m]+(c-i[m])*1.25,c=c<-r?-r:c>r?r:c}i[m]=c;for(let v=0;v<3;v++)b[m][v]=S.p[v]+S.r[v]*c}}return n}function zt(a,t,{gas:r=1,graba:e=0,max:l=75}={}){let o=Pt(a),s=[],p=[],n=0,h=0,u=0,d=-9,i=null;for(;!o.done&&o.t<l;){let f=Bt(a,o,t);f.gas*=r;let M=o.s,b=o.fell;if(qt(a,o,f),o.fell!==b&&i==null&&(i=M),o.hit>2&&o.t-d>.3&&(h++,d=o.t,u=Math.max(u,o.hit)),p.length<a.cps.length&&o.sTot>=a.cps[p.length]&&p.push(Math.round(o.t*1e3)/1e3),e&&(n+=St,n>=1/30&&(n-=1/30,s.push([Math.round(o.p[0]*100)/100,Math.round(o.p[1]*100)/100,Math.round(o.p[2]*100)/100,...o.q.map(g=>Math.round(g*1e3)/1e3)]))),o.fell>2)break}return{t:o.done?Math.round(o.t*1e3)/1e3:99,golpes:h,peor:u,caidas:o.fell,cae:i,cp:p,ghost:s}}function Ct(a){let t=Na(a,3),r=null,e=null;for(let[p,n]of[[.5,1],[0,1],[1,1],[.5,1.07],[1,1.09],[0,.94],[.3,.88]]){if(r&&n<1)break;let h=ft(a,d=>t(d)*p,n),u=zt(a,h,{max:r?r.t:75});u.caidas||u.golpes||r&&u.t>=r.t||(r=u,e=[p,n])}let[l,o]=e||[0,.8],s=zt(a,ft(a,p=>t(p)*l,o),{graba:1});return{t:s.t,cp:s.cp,ghost:s.ghost,golpes:s.golpes,caidas:s.caidas,cae:s.cae,f:l,k:o}}function*ka(a,{tema:t,largo:r,pide:e={},resto:l}={}){let o=Ta(a),s=Object.values(e).reduce((u,d)=>u+Math.max(0,d),0),p=Object.entries(e).reduce((u,[d,i])=>u+Math.max(0,i)*_t[d],0),n=Math.max(35,12+p/40);t||=Ut[Math.floor(o()*Ut.length)];let h=ya(t,o);for(let u=0;u<500;u++){let d=Ra(o,r||(l==="curvas"?1750:1500)+o()*(s?300:750),{pide:e,resto:l});if(yield u,!d)continue;let i=nt(d.layout,d.y0),f=zt(i,ft(i,()=>0,.72),{gas:.8,max:n*1.75});if(yield u,f.caidas||f.golpes>1||f.t>n*1.72)continue;let M=Ct(i);if(!(M.caidas||M.golpes||M.t<(s||l==="curvas"?18:21)||M.t>n))return{semilla:a,nombre:h,tema:t,layout:d.layout,y0:d.y0,plan:d.plan,casa:M,intentos:u+1}}return null}function Qt(a,t){let r=ka(a,t);for(let e;;)if(e=r.next(),e.done)return e.value}self.onmessage=a=>{let{id:t,que:r,semilla:e,op:l,layout:o,y0:s}=a.data,p=null;try{p=r==="genera"?Qt(e,l):Ct(nt(o,s))}catch(n){p={error:String(n)}}self.postMessage({id:t,r:p})};})();
`;var yr=null,LS=0,xo=new Map,tv=()=>new Promise(n=>setTimeout(n,0));function DS(){if(yr!==null)return yr;try{yr=new Worker(URL.createObjectURL(new Blob([$A],{type:"text/javascript"}))),yr.onmessage=n=>{let t=xo.get(n.data.id);xo.delete(n.data.id),t?.(n.data.r)},yr.onerror=()=>{yr=!1;for(let[n,t]of xo)xo.delete(n),t({error:1})}}catch{yr=!1}return yr}var ev=n=>{let t=DS();return t?new Promise(e=>{let i=++LS,s=setTimeout(()=>{xo.delete(i)&&e({error:1})},25e3);xo.set(i,r=>{clearTimeout(s),e(r)}),t.postMessage({id:i,...n})}):Promise.resolve({error:1})};async function Op(n,t,e={}){let i=await ev({que:"genera",semilla:n,op:{tema:t,...e}});if(i===null||i&&!i.error)return i;let s=XA(n,{tema:t,...e});for(let r,a=performance.now();;){if(r=s.next(),r.done)return r.value;performance.now()-a>10&&(await tv(),a=performance.now())}}async function Mo(n,t){let e=await ev({que:"casa",layout:n,y0:t});return e&&!e.error?e:(await tv(),Lp(hr(n,t)))}var wr=()=>({value:new Ct}),Nt={uSol:{value:new H(0,1,0)},uLuz:wr(),uAlto:wr(),uBajo:wr(),uNiebla:wr(),uNieblaSol:wr(),uNieblaK:{value:.001},uCenit:wr(),uHoriz:wr(),uSombra:{value:null},uMSombra:{value:new Yt},uTexel:{value:1/2048},uSombraK:{value:0},uCoche:{value:null},uMCoche:{value:new Yt},uCocheN:{value:0},uMSuelo:{value:new Yt},uObra:{value:1e9},uT:{value:0},uFaro:{value:0},uCielo:{value:null},uCieloK:{value:1},uPiso:wr(),uTaps:{value:1},uNorte:{value:new H(0,1,0)}},nv=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<6;i++){v+=a*nz(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return v;}`;function pn(n={}){let t={},e={...Nt,uColor:{value:new Ct(n.color??16777215)}};n.map&&(t.MAPA=1,e.uMap={value:n.map}),n.mapaMundo&&(t.MUNDO=n.mapaMundo.toFixed(5)),n.brillo&&(t.BRILLO=1,e.uBrillo={value:new H(...n.brillo)}),n.emite&&(t.EMITE=1,e.uEmite={value:n.emite});for(let[s,r]of[["plano","PLANO"],["col","COLOR"],["obra","OBRA"],["coche","COCHE"],["sinSombra","SINSOMBRA"],["agua","AGUA"],["solo","SOLO"],["suave","SUAVE"]])n[s]&&(t[r]=1);return n.viento!==void 0&&(t.VIENTO=n.viento.toFixed(3)),n.mueve&&(t.MUEVE=1,e.uMueve=n.mueve),new Ae({defines:t,uniforms:e,side:n.doble?Ge:cs,transparent:!!n.transparente,depthWrite:!n.transparente,polygonOffset:!!n.encima,polygonOffsetFactor:-(n.encima||0),polygonOffsetUnits:-(n.encima||0),blending:n.suma?ri:lr,vertexShader:`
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
    ${n.agua||n.suelo?nv:"float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}"}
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
    }`})}var bo={aniso:8,tex:new Set};function iv(n,t){if(bo.aniso===n)return;bo.aniso=n;let e=t.getContext(),i=e.getExtension("EXT_texture_filter_anisotropic"),s=i?e.getParameter(i.MAX_TEXTURE_MAX_ANISOTROPY_EXT):1;for(let r of bo.tex){r.anisotropy=Math.min(n,r.userData.tope);let a=t.properties.get(r).__webglTexture;a&&i&&(t.state.bindTexture(e.TEXTURE_2D,a),e.texParameterf(e.TEXTURE_2D,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(s,r.anisotropy)))}t.state.unbindTexture()}function ci(n,t,e,{srgb:i=!0,rep:s=!0,aniso:r=8}={}){let a=document.createElement("canvas");a.width=n,a.height=t,e(a.getContext("2d",{willReadFrequently:!1}),n,t);let o=new jr(a);return s&&(o.wrapS=o.wrapT=Ya),i&&(o.colorSpace=Mn),o.userData.tope=r,o.anisotropy=Math.min(r,bo.aniso),r>1&&(bo.tex.add(o),o.addEventListener("dispose",()=>bo.tex.delete(o))),o}var NS=`
uniform vec3 uSol,cenit,medio,horiz,halo,nubeC,nubeS,monteC;uniform float cubre,estrellas,monte,altoNube;varying vec3 vD;${nv}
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
 gl_FragColor=vec4(c,1.);}`,Vh=class{constructor(t,e=768){this.r=t,this.rt=new ra(e,{type:Vn,generateMipmaps:!0,minFilter:Us}),this.cam=new or(.1,10,this.rt);let i=s=>({value:new H});this.m=new Ae({side:vn,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{uSol:Nt.uSol,cenit:i(),medio:i(),horiz:i(),halo:i(),nubeC:i(),nubeS:i(),monteC:i(),cubre:{value:.5},estrellas:{value:0},monte:{value:.1},altoNube:{value:1}},vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:NS}),this.es=new Ai,this.es.add(new ne(new Ui(2,2,2),this.m)),this.malla=new ne(new Ui(2,2,2),new Ae({side:vn,depthWrite:!1,depthFunc:er,uniforms:{t:{value:this.rt.texture}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:`uniform samplerCube t;varying vec3 d;void main(){gl_FragColor=vec4(textureCube(t,vec3(-d.x,d.yz)).rgb,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.malla.frustumCulled=!1,this.malla.renderOrder=40}pon(t){let e=this.m.uniforms;for(let i of["cenit","medio","horiz","halo","monteC"])e[i].value.set(...t[i]);e.nubeC.value.set(...t.nubes[1]),e.nubeS.value.set(...t.nubes[2]),e.cubre.value=t.nubes[0],e.estrellas.value=t.estrellas||0,e.monte.value=t.monte,this.cam.update(this.r,this.es),Nt.uCielo.value=this.rt.texture}},Jh=class{constructor(t,e){let i={minFilter:tn,magFilter:tn,depthBuffer:!1,generateMipmaps:!1};this.r=t,this.a=new on(128,128,i),this.b=new on(128,128,i),this.cam=new Zr(-4.2,4.2,4.2,-4.2,0,30),this.es=new Ai,this.obj=new ne(e,new Ls({color:16777215,side:Ge,toneMapped:!1})),this.es.add(this.obj),this.es.background=new Ct(0),this.q=new Ai,this.qm=new Ae({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:null},d:{value:new Gt}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D t;uniform vec2 d;varying vec2 v;void main(){float s=texture2D(t,v).r*.25+(texture2D(t,v+d*1.4).r+texture2D(t,v-d*1.4).r)*.24+(texture2D(t,v+d*3.2).r+texture2D(t,v-d*3.2).r)*.135;gl_FragColor=vec4(s);}"}),this.q.add(new ne(new yn(2,2),this.qm)),this.qc=new Fs,Nt.uCoche.value=this.a.texture,this.B=new Yt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1)}pinta(t,e){let i=this.cam,s=Nt.uSol.value;i.position.copy(t).addScaledVector(s,3),i.up.set(Math.abs(s.y)>.95?1:0,Math.abs(s.y)>.95?0:1,0),i.lookAt(t),i.updateMatrixWorld(),this.obj.position.copy(t),this.obj.quaternion.copy(e),Nt.uMSuelo.value.compose(t,e,new H(1,1,1)).invert(),Nt.uCocheN.value=1,Nt.uMCoche.value.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).premultiply(this.B);let r=this.r,a=this.qm.uniforms,o=r.getRenderTarget();r.setRenderTarget(this.a),r.render(this.es,i);for(let[l,c,u,d]of[[this.a,this.b,1/128,0],[this.b,this.a,0,1/128]])a.t.value=l.texture,a.d.value.set(u,d),r.setRenderTarget(c),r.render(this.q,this.qc);r.setRenderTarget(o)}};var Hs=new Ct,Wh=new H,Kh=new H,sv=new Zt,mn=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.o=[],this.i=[]}get cuenta(){return this.p.length/3}vert(t,e,i,s,r,a,o,l,c,u,d,h){return this.p.push(t,e,i),this.n.push(s,r,a),this.u.push(o,l),this.c.push(c,u,d),h&&this.o.push(h[0],h[1],h[2],h[3]),this.p.length/3-1}mete(t,e,i,s){let r=t.attributes.position,a=t.attributes.normal,o=t.attributes.uv,l=t.attributes.color,c=this.cuenta;i!=null&&Hs.set(i),sv.getNormalMatrix(e);for(let u=0;u<r.count;u++){Wh.fromBufferAttribute(r,u).applyMatrix4(e),Kh.fromBufferAttribute(a,u).applyMatrix3(sv).normalize();let d=l&&i==null;this.vert(Wh.x,Wh.y,Wh.z,Kh.x,Kh.y,Kh.z,o?o.getX(u):0,o?o.getY(u):0,d?l.getX(u):Hs.r,d?l.getY(u):Hs.g,d?l.getZ(u):Hs.b,s)}if(t.index)for(let u=0;u<t.index.count;u++)this.i.push(c+t.index.getX(u));else for(let u=0;u<r.count;u++)this.i.push(c+u);return this}geo(){let t=new Ce,e=(i,s)=>new ge(new Float32Array(i),s);return t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("uv",e(this.u,2)),t.setAttribute("color",e(this.c,3)),this.o.length&&t.setAttribute("obra",e(this.o,4)),t.setIndex(new ge(this.cuenta>65535?new Uint32Array(this.i):new Uint16Array(this.i),1)),t}},lR=new Yt,FS=new ze,PS=new ii,US=new H,OS=new H,Le=(n,t,e,i=0,s=0,r=0,a=1,o=a,l=a)=>new Yt().compose(US.set(n,t,e),FS.setFromEuler(PS.set(i,s,r)),OS.set(a,o,l)),wn=(n,t,e)=>new Ui(n,t,e);function rv(n,t){let e=n.attributes.position,i=new Float32Array(e.count*3);for(let s=0;s<e.count;s++)Hs.set(t(e.getX(s),e.getY(s),e.getZ(s))),i.set([Hs.r,Hs.g,Hs.b],s*3);return n.setAttribute("color",new ge(i,3)),n}function Cr(n,t,e,i){let s=new nr(n,t,Math.max(1,e.length));if(s.count=e.length,e.forEach((r,a)=>{s.setMatrixAt(a,r.m),r.c!==void 0&&s.setColorAt(a,Hs.set(r.c))}),s.instanceMatrix.needsUpdate=!0,i){let r=new Float32Array(Math.max(1,e.length)*4);e.forEach((a,o)=>r.set(a.o,o*4)),n.setAttribute("obra",new Ds(r,4))}return s.frustumCulled=!1,s}var Sr=n=>new H(n[0],n[1],n[2]),zs=16,HS=new Ct,zS=n=>()=>(n=n*16807%2147483647)/2147483647,zl=n=>new Yt().makeBasis(Sr(n.r),Sr(n.up),Sr(n.t).negate()).setPosition(Sr(n.p));function GS(n){let t=zS(77);return ci(1024,1024,(e,i,s)=>{e.fillStyle=n,e.fillRect(0,0,i,s);for(let o=0;o<80;o++){let l=t()*i,c=t()*s,u=40+t()*170,d=t()<.55?"rgba(14,14,20,.15)":"rgba(136,134,130,.09)";for(let h of[-s,0,s]){let f=e.createRadialGradient(l,c+h,0,l,c+h,u);f.addColorStop(0,d),f.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=f,e.fillRect(l-u,c+h-u,u*2,u*2)}}let r=e.getImageData(0,0,i,s),a=r.data;for(let o=0;o<a.length;o+=4){let l=(t()-.5)*24+(t()<.025?26:0)-(t()<.02?20:0);a[o]+=l,a[o+1]+=l,a[o+2]+=l}e.putImageData(r,0,0);for(let[o,l,c]of[[.29,.1,.26],[.41,.08,.34],[.59,.08,.34],[.71,.1,.26]]){let u=e.createLinearGradient((o-l)*i,0,(o+l)*i,0);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(.5,`rgba(5,5,9,${c})`),u.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=u,e.fillRect((o-l)*i,0,2*l*i,s)}for(let o of[0,.5])e.strokeStyle="rgba(6,6,10,.6)",e.lineWidth=4,e.beginPath(),e.moveTo(0,s*o+2),e.lineTo(i,s*o+2),e.stroke(),e.strokeStyle="rgba(180,180,186,.14)",e.lineWidth=2,e.beginPath(),e.moveTo(0,s*o+6),e.lineTo(i,s*o+6),e.stroke();for(let o=0;o<7;o++){e.strokeStyle="rgba(8,8,12,.4)",e.lineWidth=1.5,e.beginPath();let l=t()*i,c=t()*s;e.moveTo(l,c);for(let u=0;u<9;u++)e.lineTo(l+=(t()-.5)*60,c+=t()*34);e.stroke()}e.fillStyle="#f2f4f7",e.fillRect(47,0,15,s),e.fillRect(i-62,0,15,s),e.fillStyle="rgba(242,244,247,.92)",e.fillRect(i/2-6,0,12,s*.25),e.fillRect(i/2-6,s*.5,12,s*.25),e.globalCompositeOperation="source-atop";for(let o=0;o<900;o++){e.fillStyle=`rgba(60,62,68,${t()*.5})`;let l=[47,i-62,i/2-6][o%3];e.fillRect(l+t()*13,t()*s,1+t()*3,1+t()*5)}},{aniso:16})}var kS=n=>ci(256,32,(t,e,i)=>{for(let r=0;r<2;r++)t.fillStyle=n.borde[r],t.fillRect(r*e/2,0,e/2,i);let s=t.createLinearGradient(0,0,0,i);s.addColorStop(0,"rgba(0,0,0,.22)"),s.addColorStop(.3,"rgba(255,255,255,.10)"),s.addColorStop(1,"rgba(0,0,0,.16)"),t.fillStyle=s,t.fillRect(0,0,e,i)}),QS=n=>ci(2048,128,(t,e,i)=>{let r=e/16,[a,o,l]=n.chapa;t.fillStyle=a,t.fillRect(0,0,e,i);for(let u=0;u<16;u++){let d=u*r;u%8===2||u%8===3?(t.fillStyle=o,t.fillRect(d,0,r,i)):u%8===6&&(t.fillStyle=l,t.fillRect(d,0,r,i))}t.fillStyle="#fff";for(let u of[2,10])for(let d=0;d<4;d++){let h=u*r+26+d*r*.47;t.beginPath(),t.moveTo(h,i*.24),t.lineTo(h+22,i*.24),t.lineTo(h+44,i*.5),t.lineTo(h+22,i*.76),t.lineTo(h,i*.76),t.lineTo(h+22,i*.5),t.fill()}t.fillStyle=l,t.fillRect(0,i*.86,e,i*.14),t.fillStyle=o,t.fillRect(0,i*.8,e,i*.05);for(let u=0;u<16;u++){let d=u*r;t.fillStyle="rgba(0,0,0,.42)",t.fillRect(d,0,3,i),t.fillStyle="rgba(255,255,255,.4)",t.fillRect(d+3,0,2,i),t.fillStyle="rgba(0,0,0,.35)";for(let h of[12,i-30])for(let f of[10,r-10])t.fillRect(d+f,h,4,4)}let c=t.createLinearGradient(0,0,0,i);c.addColorStop(0,"rgba(255,255,255,.16)"),c.addColorStop(.5,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(20,14,10,.42)"),t.fillStyle=c,t.fillRect(0,0,e,i)},{aniso:16}),VS=()=>ci(256,256,(n,t,e)=>{n.clearRect(0,0,t,e),n.lineJoin="miter";for(let i of[64,192])n.strokeStyle="rgba(255,255,255,.95)",n.lineWidth=26,n.beginPath(),n.moveTo(14,i+40),n.lineTo(128,i-34),n.lineTo(242,i+40),n.stroke()});var JS=()=>ci(256,256,(n,t,e)=>{n.fillStyle="#0d1016",n.fillRect(0,0,t,e),n.strokeStyle="#ffd21a",n.lineWidth=44,n.lineJoin="miter";for(let i of[66,152])n.beginPath(),n.moveTo(i-26,36),n.lineTo(i+50,128),n.lineTo(i-26,220),n.stroke();n.lineWidth=9,n.strokeRect(7,7,t-14,e-14)},{rep:!1});function zp(n,t,e){return ci(1024,160,(i,s,r)=>{let a=i.createLinearGradient(0,0,s,0);if(a.addColorStop(0,t[0]),a.addColorStop(1,t[1]),i.fillStyle=a,i.fillRect(0,0,s,r),e)for(let o=0;o<8;o++)for(let l=0;l<4;l++)i.fillStyle=(o+l)%2?"#fff":"#101218",i.fillRect(o*20,l*40,20,40),i.fillRect(s-160+o*20,l*40,20,40);i.fillStyle="rgba(255,255,255,.18)";for(let o=0;o<5;o++)i.beginPath(),i.moveTo(170+o*24,0),i.lineTo(186+o*24,0),i.lineTo(106+o*24+40,r),i.lineTo(90+o*24+40,r),i.fill();i.fillStyle="#fff",i.font='italic 900 112px "Arial Black",Arial,sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText(n,s/2,r/2+8,s-360)},{rep:!1})}var WS={},Hp=(n,t)=>WS[n]||=t();function av(n,t,e){let i=new hn,{pts:s,N:r}=n,a=[],o=!n.abierta,l=[kS(t),QS(t)],c=Hp("asf"+t.asfalto,()=>GS(t.asfalto)),u=E=>s[o?E%r:Math.min(E,r-1)],d=E=>E>=r?n.length:s[E].s,h=Math.ceil((o?r:r-1)/zs),f=[];for(let E=0;E<h;E++){let I=u(Math.min(r-1,E*zs+zs/2));f.push([I.p[0],I.p[1],I.p[2],d(E*zs)])}let p=Array.from({length:h},(E,I)=>{for(let L=I*zs;L<=(I+1)*zs&&L<r;L++)if(s[L].cv>.001)return!0;return!1}),v=E=>f[Math.min(h-1,Math.floor(E/zs))],m=(E,I,L,{vl:O=12,color:U,si:G,tumbada:F,partes:X=1,v0:at=0,v1:dt=1}={})=>{let Et=L[0]-I[0],k=L[1]-I[1],V=Math.hypot(Et,k)||1,j=-k/V,ot=Et/V;for(let tt=0;tt<h;tt++){let it=tt*zs,pt=Math.min(it+zs,o?r:r-1),lt=E.cuenta,Ft=Math.abs(Et)>5&&p[tt]?12:X;for(let Qt=it;Qt<=pt;Qt++){let Ot=u(Qt),Ue=d(Qt),he=null;U&&(he=U(Ue,HS));for(let En=0;En<=Ft;En++){let Te=En/Ft,gn=I[0]+Et*Te,$e=I[1]+k*Te+Ot.cv*gn*gn/2,Tn=at+(dt-at)*Te,xn=Ot.cv*gn,zn=1/Math.sqrt(1+xn*xn),Q=(j-ot*xn)*zn,Bn=(ot+j*xn)*zn;E.vert(Ot.p[0]+Ot.r[0]*gn+Ot.up[0]*$e,Ot.p[1]+Ot.r[1]*gn+Ot.up[1]*$e,Ot.p[2]+Ot.r[2]*gn+Ot.up[2]*$e,Ot.r[0]*Q+Ot.up[0]*Bn,Ot.r[1]*Q+Ot.up[1]*Bn,Ot.r[2]*Q+Ot.up[2]*Bn,F?Ue/O:Tn,F?Tn:Ue/O,he?he.r:1,he?he.g:1,he?he.b:1,f[tt])}}for(let Qt=it;Qt<pt;Qt++){let Ot=u(Qt);if(!(Ot.gap||G&&!G(Ot)))for(let Ue=0;Ue<Ft;Ue++){let he=lt+(Qt-it)*(Ft+1)+Ue;E.i.push(he,he+1,he+Ft+1,he+1,he+Ft+2,he+Ft+1)}}}},g=(E,I,L={})=>{if(!E.i.length)return null;let O=new ne(E.geo(),I);return O.frustumCulled=!1,O.castShadow=!!L.sombra,O.renderOrder=L.orden||0,i.add(O),O},x=10.5,M={doble:!0,obra:!0};{let E=new mn;m(E,[-x,0],[x,0],{vl:24,partes:2}),g(E,pn({...M,map:c,coche:!0,brillo:[26,.16,.16]}))}{let E=new mn;for(let I of[-1,1])m(E,I<0?[-x,.07]:[x-1,.035],I<0?[-x+1,.035]:[x,.07],{vl:6,tumbada:!0});g(E,pn({...M,map:l[0],coche:!0,brillo:[50,.5,.25],encima:1}))}{let E=new mn;m(E,[-x-.35,1.15],[-x,0],{vl:32,tumbada:!0,v0:1,v1:0}),m(E,[x,0],[x+.35,1.15],{vl:32,tumbada:!0}),g(E,pn({...M,map:l[1],coche:!0,brillo:[60,.35,.12]}))}{let E=new mn,I=new Ct(t.chapa[2]),L=new Ct(t.chapa[1]),O=new Ct(10133676),U=G=>(F,X)=>X.copy(G);for(let G of[-1,1]){let F=(X,at,dt)=>G>0?m(E,X,at,{color:U(dt)}):m(E,[-at[0],at[1]],[-X[0],X[1]],{color:U(dt)});F([x+.35,1.15],[x+.75,1.12],O),F([x+.75,1.12],[x+.95,-.35],I),F([x+.95,-.35],[x+1,-.62],L),F([x+1,-.62],[x+.7,-1.35],I)}m(E,[x+.7,-1.35],[-x-.7,-1.35],{color:U(new Ct(4869720))}),g(E,pn({...M,col:!0,brillo:[40,.5,.3]}),{sombra:!0})}{let E=new mn,I=t.neon.map(L=>new Ct(L));for(let L of[-1,1]){let O=I[L<0?0:2],U=I[L<0?1:3],G=(F,X)=>X.copy(O).lerp(U,.5+.5*Math.sin(F/90));L>0?(m(E,[x+.3,1.13],[x+.42,1.36],{color:G}),m(E,[x+.42,1.36],[x+.62,1.13],{color:G})):(m(E,[-x-.42,1.36],[-x-.3,1.13],{color:G}),m(E,[-x-.62,1.13],[-x-.42,1.36],{color:G}))}g(E,pn({...M,col:!0,solo:!0,emite:1.9}))}let b={value:new Gt(0,-2.4)};{let E=new mn;m(E,[-5.4,.05],[5.4,.05],{si:O=>O.boost}),g(E,pn({...M,color:1840914,coche:!0,brillo:[30,.2,.1],encima:2}));let I=new mn;m(I,[-4.7,.07],[4.7,.07],{vl:9,si:O=>O.boost}),g(I,pn({...M,map:Hp("turbo",VS),color:16751112,solo:!0,emite:1.75,transparente:!0,encima:4,mueve:b}),{orden:2});let L=new mn;for(let O of[-1,1])m(L,O<0?[-5.7,.07]:[5.35,.07],O<0?[-5.35,.07]:[5.7,.07],{si:U=>U.boost,color:(U,G)=>G.set(16765040)});g(L,pn({...M,col:!0,solo:!0,emite:1.7,encima:3}))}let C=pn({obra:!0,col:!0,brillo:[36,.5,.3]}),y=[],A=[],w=[];{let E=new mn,I=5988460;E.mete(wn(22.6,.42,.6),Le(0,-1.62,0),I);for(let O of[-1,1])E.mete(wn(.34,1.5,.5),Le(O*11.45,-.95,0,0,0,O*.16),t.chapa[1]),E.mete(wn(4.2,.26,.4),Le(O*9.2,-2.05,0,0,0,O*.22),I);for(let O=5;O<r-1;O+=7){let U=s[O];if(U.gap||U.cv>.004)continue;let G=v(O);A.push({m:zl(U),o:[G[0],G[1],G[2],G[3]+14]})}let L=Cr(E.geo(),C,A,!0);L.castShadow=!0,i.add(L)}{let E=new mn;E.mete(new ls(.85,1.15,1,10,1,!0),Le(0,.5,0),11841963);let I=new mn;I.mete(wn(13,.8,1.7),Le(0,-.4,0),11052447),I.mete(wn(9,.7,1.5),Le(0,-1.1,0),10065551);let L=[];for(let G=10;G<r-1;G+=20){let F=s[G];if(F.gap||F.loop||F.up[1]<.72)continue;let X=v(G),at=[X[0],X[1],X[2],X[3]+26],dt=0;for(let Et of[-4.6,4.6]){let k=F.p[0]+F.r[0]*Et,V=F.p[1]+F.r[1]*Et-F.up[1]*2.6,j=F.p[2]+F.r[2]*Et,ot=e(k,j);V-ot<1.2||s.some((tt,it)=>it%3===0&&Math.abs(it-G)>24&&tt.p[1]<V&&Math.hypot(tt.p[0]-k,tt.p[2]-j)<13.5)||(dt=1,y.push({m:Le(k,ot-1.5,j,0,0,0,1,V-ot+1.5,1),o:at}))}dt&&L.push({m:zl(F).multiply(Le(0,-1.9,0)),o:at})}let O=Cr(E.geo(),C,y,!0),U=Cr(I.geo(),C,L,!0);O.castShadow=U.castShadow=!0,i.add(O,U)}{let E=-99;for(let[O,U]of s.entries()){let G=Math.abs(U.kr);if(G<1/97||U.loop||U.s-E<(G>1/70?11:16))continue;E=U.s;let F=-Math.sign(U.kr);if(Tl(n,U.p[0]+U.r[0]*F*(x+1.7),U.p[2]+U.r[2]*F*(x+1.7),U.p[1]-1,U.p[1]+5,U.s))continue;let X=Sr(U.up),at=Sr(U.r),dt=Sr(U.t).negate().addScaledVector(at,-F*.75).normalize(),Et=new H().crossVectors(X,dt).normalize(),k=Math.sign(Et.dot(at))*-F,V=Sr(U.p).addScaledVector(at,F*(x+1.7)).addScaledVector(X,2.95),j=v(O),ot=[j[0],j[1],j[2],j[3]+30];w.push({p:V,x:Et,up:X,z:dt,sg:k,w:ot})}let I=new yn(3.1,3.1),L=new mn;L.mete(wn(3.3,3.3,.16),Le(0,0,-.1),1711914);for(let O of[-1,1])L.mete(wn(.18,2.4,.18),Le(O*1.1,-2.6,-.1),3817807);i.add(Cr(I,pn({obra:!0,map:Hp("flecha",JS),emite:t.faros?.95:.35,doble:!0}),w.map(O=>({m:new Yt().makeBasis(O.sg>0?O.x:O.x.clone().negate(),O.sg>0?O.up:O.up.clone().negate(),O.z).setPosition(O.p),o:O.w})),!0),Cr(L.geo(),C,w.map(O=>({m:new Yt().makeBasis(O.x,O.up,O.z).setPosition(O.p),o:O.w})),!0))}let R=new mn,T=new mn,D=[],P=(E,I,L,O,U)=>{let G=qe(n,E),F=zl(G),X=v(G.i),at=[X[0],X[1],X[2],X[3]+40];for(let V of[-1,1])T.mete(wn(1.5,12.4,1.5),F.clone().multiply(Le(V*(x+2),4.6,0)),2106927,at),T.mete(wn(2.2,.6,2.2),F.clone().multiply(Le(V*(x+2),10.6,0)),L[0],at),R.mete(wn(.3,8.6,.3),F.clone().multiply(Le(V*(x+1.1),5,.7)),O,at);T.mete(wn(x*2+5.6,3.1,1.5),F.clone().multiply(Le(0,11.9,0)),2106927,at),T.mete(wn(x*2+6.2,.35,1.9),F.clone().multiply(Le(0,13.6,0)),L[0],at),R.mete(wn(x*2+2.4,.26,.3),F.clone().multiply(Le(0,10.15,.7)),O,at);let dt=zp(I,L,U);l.push(dt);let Et=new yn(x*2+2,(x*2+2)*160/1024),k=new Float32Array(16);for(let V=0;V<4;V++)k.set(at,V*4);Et.applyMatrix4(F.clone().multiply(Le(0,11.9,.8))),Et.setAttribute("obra",new ge(k,4)),D.push(new ne(Et,pn({obra:!0,map:dt,solo:!0,emite:t.faros?1.25:1.05})))};return P(n.s0+3,"SALIDA",["#c4162a","#ff6a1a"],16777215,!0),n.cps.forEach((E,I)=>P(E,"CONTROL "+(I+1),["#0b4f8a","#12a5d8"],3528447)),n.abierta&&P(n.meta,"META",["#141824","#3a4258"],16777215,!0),g(T,pn({obra:!0,col:!0,brillo:[36,.5,.3]}),{sombra:!0}),g(R,pn({obra:!0,col:!0,solo:!0,emite:2.2})),i.add(...D),D.forEach(E=>E.frustumCulled=!1),{grupo:i,suelta(){i.traverse(E=>{E.isMesh&&(E.geometry.dispose(),E.material.dispose(),E.dispose?.())}),l.forEach(E=>E.dispose())}}}var qh={e:2.7,p:"XxpYLFKyoBlILPmxixc9LJux9BpeLHiygByhK3WvbRF9KzGuRBUqLCSx7xEVLKSwhBEXLI+wGxEuLJ2woBBXLKmw7w+rLAqx3AzvLTOyugr4LSGy4Qv5LTeywQn4LROycQHpLbKxMwf3LfaxAADwLcSxbvfjLcixOvruLdOxQ/XwLQqyLfP3LUqym/P7LUayvOoqLCSxEe4VLKSwLe4WK2utNtOCLUu+MtxOLsy50N0sLke4QNtMLuS6M9lKLnm9ZNUoLgHHGdVDLqrJPdUiLqzJ8dQ5LnDM9tQdLpjJ1dQsLkXPidTiLXvbnNT5LUPYwNQdLinSYtSzLV/hydUqLojEZ9b/LVfCxtBYLcTFNtSFLe/lWtM0LdDlCdEILF7lTdLCLKTlTc3lKTXPYtCRKzLl3tIDLb3lKM36JybWU81cJ7DjVc2RJ8Djes0CKOPjLs98Ksvkws8LKwHlVc0WLBLFL89OLFO9PM4PLFzHAQ+3JqOn5xxvKFWq1hrkIzanlCWKJ/6rRSCYKwauXh6tK8ytRCC/LKqvUh9sLWOxECSvLL6x+iWQLfS1di3FKS2zGSE8Lmi3px8+LoG2yyNULu+5NyoqLojEeStsLci72SZFLl69xiVJLha8wCRMLuS60ycVLuK+MCr6LYnEnCooLgHHCisdLpjJ6Co+LqTJpTJZLMW+uiqHJ4Kuqi/QKru2Oi9YLcTFtzJXLOzB5CTHJKCpWzINJB6ueDISJs+vmTIwKeWzszLlKTXPHDJhKR/ZpywzLeblni+RKzLlPjALKwHloitlLaTlpythLe7l4Ct6LQLmuyuPLaTlnCtsLenkrCuhLYnjkit4LYjjniuzLV/huCuZLYjjiyvKLZvedyviLXvbRivSLUPYZCv5LUPYwyoiLqzJQCsdLinSKyssLkXPsy3CLLnlIy0DLdPl+C4ILHPlAACUKsSqAxE0KeupxA0MJZGmPPIMJZGm//C3JqOn6fDFK2+s2fH9LIOugQ1dLYuv3w5vLH+tFPCyLByxfu4bLJ+weuhBLKqxCOVbLGmybOZRLCKymORqLKOyB+TNKyuwKuSFLOay++IHLfazh+4HKcmppOLDKZarruBsLWOxYOAwLma2D+AvLte2g91yLXyyVtDQKru2odgRLCizvNC8Kf6zbNqKJ/6rdM3GJ7yxA9kdJZ+qZ95YJIqopc0NJB6u880mH3KrvN+/LKqvwxwjKjKsaBtqLKOy1huFLOayBR0HLfaz8R8vLte2nzJMK+y48uLbIc+mouGtK8yte811LMvBYc36K8O7Ys1bKkq2I8uHJkTEfszCJza1MMurJAK6Msu2JfG9QMuVHpqxZMvYHHWwOsvGJCnIEMugIXq0e8wMGeTfjcwsGe3fnMzsGR3elsxuGf3fQMzVGOHfVczmGOXfFMy0GNnf58uOGNHfhsu4GAzVkssnGKrfq8tSGLbfRcvSHyPQM808JL/iR839JPTizMypIMbhscxAH2fhGCsxLmzMMCTNMzLf9SP6Mynf7yMINFHhrCNDNEPjkiR4Mwfd4yQwM+HaaCb0MXDVvSpWLnnIsCfDLznD4yfOMC/ROiHGLzC55SAeMNW6YB+pMuHKzB7hM53TxR4zNEvWZR4aNeXgjh64NKTbZB60NJXbWR4/NTfjQB5bNTblQB5yNdrmQh6CNSToSx6ZNf7pRh6ONRPpSB6VNavpqh6gNRzqTh6bNSLqVx5rNS/qbh+1NRbqgSGyNdzp9x/CNQfqgyHiNcrpryHdNdHpFyKhNaXp9CLtNG7p1SLING/pISPGNFzpESPUNFXpJCPENE3pFiPONOXoDCOYNFTpTCOdNH/nfSNvNPXkASNgNE3akx5HNO3Y0NvNMzLfEdwINFHhVNxDNEPjp9wINCDYHdjOMC/RmNn0MXDVUNjDLznD1N7QLz25XdiILxjDwt6ZL1S5697aL1C5oOCpMuHKreFyNdnmm+EaNeXgcuG4NKTbm+G8NFXep+E/NTfjwOFbNTblh+GdNSDqvuGCNSToouGbNSLquOGVNavpCeDBNffpVuGgNRzqfd7iNcrptd7gNdLpUd7cNcHp6d2hNaXpz9y2NFfoNN0PNXzpqd1wNZHpC93sNF/p39zGNFzpldx9NPbkbtt4MwfdQ9VWLnnINOHhM53TO+EzNEvWM+F8NPvY6yUdMi7XoCpALuzI9yd7L6PDPiGZL1S5XB95MujKZR68NFXeFdodMi7X7dySNEfpidVLLgbIEN2wNGXpXd6uNdTpneFrNTLqeOAEMtzHbeFHNO3YqzHtGc2pfjMsEgutQzFlFTepwTMvFdWtEzOVEKiscDNPERmtrDCTEHyppCc2Eaan9jGAEAWrOjOVEOSsWzPREA6tkSVEHVenDTImH3KrnDTYHHWwzTTpJfe/3TSHJkTExjTGJCnIijTsGPvUzzRBGbzUrzTDGGjVgjMXGXvfVzRxGHLZNjR2GJjfYjRCGH7fcDQkGJbfZDQ8GLHfbjQnGKrfRDRkGMjfMDR5GMzfAzShGNXfxzPRGMXf1TPFGN3fkzP9GNPfmTP2GOrfdDMrGfnfcTMyGcLfajNtGQngZzNyGa7fajPXGSLgazN7GkrgbDNnG4LgaTONHMrgzTI+JNLiNDOqINfhRDMOISraUDNBH3fhuTL+JAjjrjKGJS/jhzIBKPPjrDKPJ8/jnzLIJ9DjrTJaJ7/j0jB7Kt7k0DTRIx249DSDIZi0uzTSHyPQYTPcHR3h1TPKGI7fKRbUIfulHA6FHZukXv65H62kXPQ4Im+lC/mcGRWk5PGFHZukZuJdG7Wlb9pEHVenVc7tGc2p7c6fEzWpH9l7GCKnddybE6Cmpt9xFf+lKdvOEu2mUNm0EWSnFNC9EEqpWthVEaGn19heEbmn4t7+FCSm9/cjFiSkPPVCFjOk9O48FnSkLew9Fp6klvNHFkCk3eT9FUKlqODPFdOlWumVGMmk6OYMFgulaOksFtKkXvgSFiOkAAABFEGknfwQFEKkWgMnFD+kVSU7IpOoxTSAHrqxeB1rHeylrBtTGEilIiESFSSmiyObE6Cm1yTOEu2mriaVEWinWiBxFf+lWB/PFdOlIxv9FUKlCQgjFiSkogcSFiOkagxHFkCk0xM9Fp6kDBE8FnSkmBYsFtKkGBkMFgulpjI7JmTjpzLWJpXjXzJTKADkI8+PEJepbcwrEjStCs6AEAWrxsyVEOSs4cyBEBqtl8zYGRbglcx8Gj3glcxnG3Xgl8yOHLvgn8zcHR3hWc3ZJofjsjQTIBazKjOLECqtwDRdIhzNUydOEcenyh+0FRemshzyFaOlwwpEFmOkTwf3FVSk/ADtE3SkBP/tE3SkKvuHFGmk+PcmFlWksODSFQOmrd90FS+mFdThEMyoo86OEHuq9cx9EPusPMuAIZy0NMvoJQfCQMtdIhzN0QzJLVqyAADDLdSxfBHtK6uwaxs7LK2yL/PJLVqyhO7tK6uwleQ7LK2yOtkaLn69cTK3J9/jnTI5JNLi9TGsKDnkRTMcGfrfgC9qK0Xl4zN8GNPfDjRWGMrf4MtDGMbfXtRlLaTlWdRhLe7lUc9aKt3khM2IJ8/jgs2CJS7joczuGPDftSvqKq4ltSv6KlQnfivrKisp4ilgKjgyoijTKzwtvSkzKlUyciZ7LsgjOyeBLVUngR+aNdr/NiLENQn+pSEnNoz3MCH3M1sMziJEMr8U4CVeMccVjiCtNAwIqSHuNdvreyEFNmntgyHhNS3qSiHgNTXq3CHFNQbqFiKfNfbpHiPDNKTpyiIMNb3p6CL6NBrvGSPJNHfqHiPHNHLr0yIONTb0tSIsNRn3MiOcNDn9IiOuNEX9fyNENLoAWiYKMTsQhyX5MTwMFigVL8cXBCgmL9oXhiVyL0MgsiNZMbsYINpeMccVttkaMUwQ6tcVL8cXVtQGKy0n693PNSH+iNoIMkwMwNyONC/9B93fNAf6Ht0ANTL0BN3mNAntCN3sNBbv4NzCNLXpfd7hNS3qhd4FNmnttt7gNTXqCd/YNT7qhuHZNU3yy+GZNY7qoeGZNYnqU+HkNTb1IuHkNXn46+DONRH8jtl7LsgjCNiZLI4qxdiBLVUnZ9fPK1gtWNZBKjEyHtZgKjgyUdTyKn8lbN06Nc7p692fNQnqJN7GNRnqjuCZNeT/BuGmNWPqb9p0LzIgQtxbMawYJt1GMq8Uwt74M0wMaTQBJlRCcTQ0JXc/LTRMJhJCVzQeJjxC4jOUJuFBdzP0JoJBejLMJ6VA+TJhJxRBlTCsKNw+ezF0KMg/ujFZKP8/kixnKZw6ZS1UKQs1KCqIKQg4vymTKZs3/yvnKiMmtSqRKpYu+zNGGKItgTQgHMg0dzRDGBozfjR5Hw43pjLDI6Y1fzQgIuc5cTFyJzQ6DDIjKEVAlS4jKbs8eTAqKIkxyDGuJjcxuzE4J4ArXDJVJXYshzCKKGAqRTPFIS0uljPZHmEvMS7eKTwolzPhHkIvnDOaHlsvnTOeHk8vpTMpHjovmjOPHoUvoTNZHlIvpDMjHlYvrDPRHSMv7DPqGQ4uBDRlFhYt2zNMG3MuJjM9Cmoq5zLTCE0q7jL0CDIqqDJ4Bw8qkTIABwMqljIaB/4pFjJdBTQrhTLJBiMqdDJ7BmEqSTKLBUswLjJHBUQwbzP5C54q+jMyEu4rBTRYFIEsyDNqHMMuqjPKHVYvtzNBHf0usTNKHZkvUDQPFOsxsTPnDf0q5DLUCHUw+zPaEX0xljEaJ2crbTBiKEUqCCylKism8zF2BZkrVjLUBiQqZzIkB/4pADJbBVUwf8zyDfMqO8yLDycxsMsRFMgxictDGBozN8xjFEoskcz5C54q9MynIakzf8sgHMg0gst5Hw03gcsgIuc5j8s0JXc/HsyUJuFBhs3MJ6VAJc6jJgE5l8sBJlRCxcv1JWVCYs4yKAVA9M0jKEVARs5ZKP8/wM6DKI8/a8+sKNw+OMxoHM8uY8yeHk8vW8wmHkYvvMzDITwuA82FI2gtaczeHk8vQ843J2krJM/NJ703m9JUKQs1a9EjKbs81NWJKe83atNnKYM6PNaVKYE3vNZ7Kf82S9WRKpYuzNHeKSEoAdTnKiMmd8+JKEcqFMzqGRsuJcxLG4AuScw+HQovVMzOHTAv2s13BT0r2808BVYw0s1HBUQwHM3UCHUwe83JBiMqt82LBUswmc0kB/4pEs30CDIqTDT6I+88TzTeIHM4UDQcHM40ODQ0FnYyCDQxJilCnjEyKAVAlC0dKbU7RCl7Kf82bzN5HkkvFTO9ISou0zNkFgst+DJQCl8qsssjI3E7sctyHxU3sMscHM404MsSFOwxbNIdKbU7D9S3Khgmkcx5HkkvNcxEGJUtMs16I2Utas4aJ2crk89iKEUqxx7lNTD1ix7aNUvyJB/PNQr8dh7KNcjvah65Nb3tZB6rNTnsbh+yNWnqXx6cNcDqYB6hNUTrXx6ZNYnq+h6mNWPq9yDXNSzqoSsCK0EleiMCNJ4AyCLSNAP32CLINBbvDiORNLLp7SKtNKjpoCGrNRTqWB5oNX/qWh6INcDtch9pNeD/fiB7NBMIrCMqMbEYXNuwMjsI4txsNC798tyRNLLpvdS6Khwq6uCeNQ/8ruFpNY7qgt97NBMIats5MIYcgN6wNR3qBSbrKKJC/RxGKIhI0jA8KfxGNimIKQI4XSfiKOs9ZRcbJ35NfRhsJwxLIBhVJ9hLmhhyJ/xKBRsQKMFJUhYNJslasi82KJdOsSb1JuZVVhyUIeplYyaWIt5hniQjJC1fWB2HH+RoPiSvIHZlVRmSHnBq6yJyIENmWR/PHxNoTB1eH/No5BSEHetrVxReHRhsnBRWHQVsZRWkHcJrJxR5HQtsSRbbHXhroRctHgZr9BJyI+5iLw/qHxppdg27Gl9uNxQvHSNsaBQ5HRNsuBQ2He5rCfPQGmNuAAAvFZByAADmF+5w/+7HFa9xrPRZFEhy+fzgD5ZxkvTnHEpsMg08H1tpARZlFSZxRRF3FNNxbQ8rG5JtCRb8GXJtYfTpCvpv6RjrDkhv5A15Ctxv0xOVCUBvDQ/RCElwLhCaCEhwdRHOCA9wyxLOCOZviBYCDPFuwRimDKZuexebDO9uRRdoDOpuqhmfCxpuWBkLDExupCDeBiZtUhpgCq5tHB3nBoFudR2oBlJuvh2yBkNu/h2yBi1uWR6yBg5u3x6yBt1tViCKCrhrniFFEwptrh6rFZtu0RuIFiVv3iGPFzxsswCRH09o8Pv6IIllYfF7IQtlO/CzIP1nLew4HUFsWut0Hf9rqOKHH+RoUOtLHftrIOs9Hd1rM+tSHbZr0uovHalrN+kXHY5q9eYNHQZp8ecNHcNpZucMHXVpS+YZHepoVOotHOpqgOoKHVtrguUWHZZoG+nCGnVsQeSQFaxv0enzE/1wS+xcDitwXetXCu9u8/DRCElwcu3MCPBv0u+aCEhwNe3OCOZv2ug+DORuKekUDOdueOkCDPFuKuWZCbltHOYRC8RtaOTkCP1t4eMvCCxuQuKyBkNuruKpBl5uAuKyBi1up+GyBg5uIeGyBt1t1NyqBvNr5NxAC3BqotdmCvdmHtr6FOVqQNaYFUpnsNheFrtpFtcuGlhmkNHyGrdeidQFITtewtZNIIRgvdnKGDxpQdy8GglpwtvrHiZkRN1OHgdlc9yqHn1kVdsjH/djd9zZHpNkY92KHvtkft5BHoBlieNeHblnluQuHTNopOQ9HS9o79zHFZtsqQ7PI6BdOQqCIR5kpANIIABnXwxjI9peWgbRIp9giQo0I19fiAtOIxRfegkhI5dfEQ16I5xeqA2TI1ReKw6wI/5dpA7RI5RdFQ/4IxddjQ8fJJNcaRB9JDpb9A9NJOpb7xKDJcNWfRHtJHNZ2xSiJclY6xCxJG1aoBQqJltTxRPXJRlVLBa2JhNQcBV0JqZRewgRI8lfpwcFI/BfFAf9Igpgvgb/IgpgNgYBIy1ghgYAIxJg4AUNIztgDQYGIzNgqwUWI0Rg/gM2I5xgbAUgI09gpgQ4I2lgNQNMI4NgOgJRI41gJAFTI5NgAABTI5Zg2/5YI4VgxP1WI35gyPxSI3RghvttIYBkVvs9I1pgkPolI0BgUPobIzVgVfoWI0RgHPoTIytg7vkLIyNgQvn/IgpgoPkCIxhg5/gCI/pfVfgKI+BfgvcWI7hfg/YmI4dfdvU5I09fePROIxRfofNjI9peWPKTI1Re7/J6I5xe1fGwI/5dXPHRI5RdV/HPI6Bd6/D4Ixddc/AfJJNcDPBNJOpbl+99JDpb8e6XJAFbFe+xJG1aEe2DJcNWg+7tJHNZO+zXJRlVYOsqJltTZOpzJgZSkOp0JqZR1Om2JhNQqegYJ35N8edSJ95LludoJxxL8ucDJ2VVxfkGIx1gqwOdIFdmrukNJsla1O1xIjNllOt2JGtggALpH7dnWv+rHyVoiydoIeFiICXQIN1kwyXoIGVkyiYeIZRjwCYRIZpjDic2IVljJCraIS9gtRb3HIdqLBn8HC1pmhgMHXVpDxj6HL1ptRkZHepogBw6HdhnXBs9HS9ogxxQHcBngyFcHoZl6x6vHXtmjSEgHo1lnSKKHvtkViDUHTJmqCJfHv1khyPIHopkMyT7HjVk5CfJH7BhqyQjH/djDCaWHrRj+yz1IStczidCG3Vm0yOqGxholSfjGENogCTTFc9rjSiQFbJoLydwCvdnbOedDHpuvOVHED1vauaOCxxu4d8tEBdtcSPuHm5kcSW3H4JjRSV2H7xjjCWeH6FjGCb9H3JjsSafIGdjtiYDIVpjyibPIG9j1ibzIHtjftEhKfI8zM4YKRpFp9NkKa06otD3KN09ytaIKQI4qNaUKXU3+9nrKKJCodm2KIs/a88jKUJJA+NGKIhInN1HKEpEZOdwJ89K8uTgJ8FJA9AlKINOkdsWJcNc3dkEIgJj69X4ISFg1N40Iihkp+DPHxNoHtOHIiNcm9dSIRZiINnTIF1j4tgkIUljzthgISljKtnzIHtjFdkcIXZjQNkRIZpjPtroIGVkwtuvIHZltOJeH/Noq+aSHnBqFd1yIENm4NrQIN1kcc+wKCk/js6BKBhADM+YKIE/VegjHgNrq+nPHXVrk+qXHcJrgjDgJqtQ3S7qI0RXXCxjKZo6Xi/3KN09hS4gKd88ZCJHKEpEeCmJKdg3WCmUKXU3kTCtKBY/DjDNKIU+aTLgJ99AKjRbJmtCbTMBJ7pBbDQEJrFCVTQqJoVCaDQQJq9CbjQaJnRDbDRFJs1EZDRnJs9FbTRLJtVFaTRVJiJHHjRMJrNKbjT+JbVINDQQJVNMSjSyIzZQ1TMgHXtX8DP7HOdWJjRzIYRTNzMPFmZaMTPtFcRZuTLLD6taiDJIDsZaUTJcDtVaayuZBkZjkisJBwpjHStaBsJjOCskBnhjTytWBmljOysxBnxj6ic9Bk9ooB+xBpNtLCOqBvNrwCVrBkhqqSqfCHJkpC1gC5tgKi7fC/1fFyx0CEtiVicTIQ9jAyoIGc5lWy+rGrVd3S2tFdJgSi68H+NbkzEEDv9b6TC4DbpcbzF/KAVAqTFpKDxAtwjQCKZw9wXOCLxwBwOmCNlwCfrOCLxw+fzLCMlwAACRCLFwSffQCKZwAADKCM1wMylpKWU3DhvgJ8FJpxhBJ9FKGA/JIwtdDg1PI4FefgjoIqpfMwbZIgxgFQUEIzpgBgQcI1dg+vscI1dg6/oEIzpgRPnRIvpfdvULI0Bf6PDJIwtd5RQuHdFrKhUjHaJrzRRSHbZrhBgRHUtpxiG1Bmxs6RzcBmButxiTDG5u9hY7DLluahKbCNRvVhCbCA5wlu2bCNRv5OhMDLdu9uK9BlFu7NyoBsNrW9p6BiNqFtg9Bk9oONhLBi9o/dQvBnFj19QvBpxjutQ0Bmpjl9NzCZVhYtQJB/Vi2tNyCDRiTNJXC4Ng/dHjC+FfFc+cDbVcr81cDtVabc4EDv9bbs2IDr1aAysvBnFj/St1CBli3dEtFzpgCNmDBldpJ83MEvFao8y/F0dZQMz7HORWSsx0G3ZYO8zDIfxTA8xHISBTyMuoIu5R4stMJrNK1stbJC5Oksv+JbVInMtnJs9Fkss3JiJHk8tLJtVFlMtFJs1EqsssJpVCk8swJgRElMsEJrFC1stbJmtCk8wFJ8tBmM3kJ/BAV85sKE5AO9GJItZYDswcJJFQetchKdE6zdZpKWU3O+dGJ7tKk+9OJDBbrtpvH6xjZdqYH5Bj1tn8H2FjqtkyIGZj1zOIHshVDjR0IplRPjQ1Js5EkDFAKENAGSSqIFRlwcsvJiJHwss1Js5E0ssOJopCcM5AKENAT9kSIWVjleNDHZNnHttrH7ljks1uB8kpjc2FB9ApYs1kB8kpX814B58pYMx4DDYkjs2CB58plsxeDB0kyMu8EVkZussKGAvgucsGGCXgjcsbGBfgRc40Jygre8x6H9cu68tAItEfQMxJJScHZsyPHgsvbsz0HgEveM+HKB0qcM4bJz0rqs1YJUssVc2qB8wpTM3aB9MpsMvGFWAGf8uqFrYBsMubF7D2lcsuGA3gHNRzLUjmVNMsLUbmHNRyLWPm0dPoLHH3OtSALd7mstOyLAH9SdK7LP3liNP0K4QNmdN2LJoCttBUKf0oKs90KiLli82wJyPkT82EJzPkV815JtXjEs1AI97iMc1CJCbjVM3cJZzjkMyHHB3hlMs6F1386swGChoqucwvC0EqgcymDHgqTcxdDsUqKMxFECsrDcxNGFUtGszzGc0tYMw6HvkuK8xYGzEuqtJEKgInRNOBKmwmrNOtKg0m/tPrKrEl4dPTKtUljsx0Gp3gOMzKGDLgj8xlGVzgG8y0GCzg18t8GBzgHNTNKkYl+NOmKvMlmM9jKBsqU9RYLWvmRdRRLU3mfcxdDtMqf818JXHjfNBkK4nls8wRGTvgyMjKLT4O98jGLdYOQMnDLYwPNc67LQAXdtKqLfIb1dLBLRMcT9CyL4AWitNIL9EYbNALMPITcNEDMPwUFM/8L48Sjc3WL/0Q+stYL6YRC8yeL3EPt8pcL04O4cn2LjoNQsmvLq8Mq8gNLmEMychALmwMxcgiLk4MnMj7LYAMl8jyLbgMoMjkLWMNodMNL40ZJ9LqL7YVF9O9LSocrdMdLn8bStO7LTYco9PhLewbddOpLUocstNnLu8asdOxLkQawNMzL2oYmdNmL9EXwNNLL/cXuNNHL5gXudNSL50Xo9NdL1cXftNvLxcXptLALyIWR9N+L8UWANOcL3wWu9NKL5UXWyxHLJkC5CvNKkYlAizrKrEleCz0K4QNIizPKvclTiyyLAH9titTLVDmty27LP3lPSzjLHb30it5LdvmxSuCLWvmqywtLSrmLDL8J8gMszBTKiLlijCHKAQquzE0JykrTS9UKeIouSyAKoomUy1DKiAnaDBjKBsq8Cu5KtMlhDN2H+ouaTOHHhwvkjPvHhQvUiysKiwmEzQNI3Uc4zPkJCkMwjOLH0kr8zNNGFUtnDNuHgUv1TNYGzEu5jPzGc0t2DNFECsrRzMvC0EqFjMGChoqHTMrCvYp8jIzCf8puzIACOUpwTIiCMwp2TKoCO0ptDLaB9MpnTJgB8QpqzKqB80poTJ4B58pqTKdB4EpkjR2Fl4GUDTGFWAGbTQMF178dTT6F53hUDSbF7D2czQZGDrgazQqGFDgbDQpGDjgZDQ3GDXgaTQyGATgOjRsGBjgKTR6GEngADSgGCXgyDPKGDPg0DPCGF3gljPzGHTgqTPkGCngcTNlGVzgVTM9H/DhcjN0Gp3gcDOHHB3h7jJAI97izzJCJCbjvDL8JFrjrDLcJZzjsTJ+JZbjqTJ8Jr7jtjPJITEQsDKGJxPkfzToGuwKajNeDB0ksjNkDpwqSzSWEusWfzOmDHgqszNdDsUqmTOKHh8vpjKMCLwowDIRCTwocjKCB58pbjJsB7MpODS8EVkZYzRCFB4RRjQCGK7gSTTmFw3gczKFB9ApyjNrFt0sgzNdDtMqdTKwJyPkjDL3JEzjTTMRGTvg7zNvGBLgEjRPGAvg5zb3LQQPzTaNLiEOyzG7LQAXBjRYL6YRvjavLq8MVTcNLmEMOzciLk8MHzb2LjoNSTVcL04O8DOXL2EPlC8LMPITnC5OL3EYwDbDLYwPkC4DMPwUdixIL9EYmiw5LmwbsyykLU4ckC3FLdQbVzDCLboYCTfGLdYOODfKLT4OaTfyLbgMZDf7LYEMiyypLUocXSzhLewbUywdLn8bUSxkLusaTyyxLkQaTSzyLpcZPCxBL/YXQCwzL2oYZyxmL9EXRyxSL50XYSxPL1UXXCxVL0gXgixvLxcXAC2cL3wWuSx+L8UWWi3ALyIW2C3iL6IVVB7INaXvmx7lNZ/26R7WNRn7ix8iNQoDPR6gNUXrOR6bNcPqNh5oNZDqKh6YNX/qjB9tNQUCjh9TNQ8DFx06Ne4DvB1kNbEDXR1oNdQDGx1qNfMDzxxfNZ8EohwrNawGWhzrNFgHlhwiNf8GgRwdNTUH6BsWNeMHUBnuNO4I0xcfNYwJ/xMeNd0KqQ8cNQcMNgvsNNcMcg0cNXwMNwscNd4MvAYeNW4Nwf3wNLQNPwIgNbsNwf0gNbsNRPkeNW4Nj/LsNHYMyfQcNd4MjvIcNXwMV/AcNQcMAeweNd0KpuPrNFgHLegfNYwJ3OMbNYgHoxm/NeTqyRf2NeT/CR6ZNZDqTA1TNmbzi+BTNRsDF+HWNRn7deAiNQoDZeG1NZ/2P+HiNe74ZeHlNZ/2yuFoNZDq+OGYNX7qL+KZNYTq8uOoNbHqXubANffq5eneNSHrGu7NNV/r8+vwNVPrSvAKNnbrvPQdNp7rOvkpNszrhQT7NcPrxgYoNrnrRAsdNp7rtg8KNnbrGxbeNSHr5eJqNfMDL+z2NRICcwQfNjYDf+MdNTUHXuMrNawGauMiNf8G6eI6Ne4DQNQPBkFi39MNBolhUtIuBp5ex9QZBktjozBPDn/XlDI/Em7kKzIZEWTl8zCYDWLo2DALDhXoBDHeDPnoUTHUC9XppDFMCg3r1jFPChTrXjK2CNTpsTEkChnr7TEJCvzq+jHhCc7qETKcCZfqLzJDCV7qTjJOCHnpcjJ7CKnpfDJeCHjpgDJPCDjpgTJJCNrodzJhCGHoeTJRCJ/nbzJVCIPlYDJbCGjiUjJfCIXegTFCC3rVVDJbCADXSDFLDKHVbjEBEOLVGDLkEfzVOTFJD/vVtzHlEOjVbDOvFGXizTPKFYzhHDSxFszgbjS1F/LfdjTwF6vfCDR0FynVqDSpGAzVUzJTCGXcUjJWCFPaUDJrCArWVjJiCDvVUTJtCH3VUzJyCBrVYcuNGDjV6M3kEfzVXc9PDn/Xksu4F97fWMupGAzVv84PENfVTM7kEPnVmM7+D/LVv85JD+DV3s7DDgHW7c7WDffVCM8uDbfVuM5LDKHVhM4/C5vV3M1jCBnVuM2TCBrVrs1wCDnVqs1fCHzVrs1fCIXe/M7eDPnohM1bCDXpiM1qCHPpks2HCKPpI848Chrr5MuxFrng1c0ZEWTlDs+ZDUvoejS4GAzVQTEPENfV+DAuDbfVJDJjCBnVJjJCCGXcJzJNCAjWPM88DaroWM5AChXru81rCKrphzJDCMvpQzIOCaPqFTLZCUzx8TEECnzrBDL1Cdbu7jELCknrVjJBCTv+JzK+Cdf0WTOTBRX2cDOeBS3pdjJ2CP/pITJxCdHqcjNmBQPnajNlBZnkcTNRBUHpcjNnBa7vdDNWBUjrajN4BXryvTIrBn8I5TIDBrUDPDO4BU36kTI7BjwNhzIuBjkNaDI3BuIRUTI1BmgWSDIhBmoWPjILBroaNDL4BcQaKjLDBcEeIjI+BaUmPDJmBVwodjIcCF0NZDIECWgDazLGCIIIazKLCGUNYzIhCBMWWDKPBzUibDJkB3EkdDJHB0kldzJaBzAlgjJPBwImmTIyBzwojDJEB80mmjIrB8comjIvB28olzIhB4IpmTImByspTjLhBZMqODKgBcYqJTJLBZApITIwBTcoCDJBBdwqEzI6BRgqazIjCHPVaTIgCPrWbjIiCA7VZzIeCHXYgDIRCKjjZzIbCFHaaDIZCF3cbDIXCGzekTIkCJTpljIUCEvpUjNGBVTYUzNGBbTWSzNRBQnVSTNSBb/USDNTBZ7UYTNnBQ3iTzMuBUrpRzNABdfcTjNDBW3fRzM+BWzakDN9BVLrLDOnBSD2SzNTBYry4zFqBV8rCTJMBV8rCDKyBUQiIjJABmsWysxXBhHpjsxmBQPnlsx4BXryq8xLBWrfj8xRBUHpjMxWBUjrjsxnBZ7vxMy4BU366szkBen+Ps08BoEIp8yTBRX2G80DBrUDec0uBjkNb807BjwNmM03BuIRqM1SBmQWuM0hBmoWws0LBroazM34BcQa1s3DBcEe3s0+BaUmnc0hCBMWqM2PBzUils2YCGYNGM4cClXrqM3LCDfq783mCUnxn80RCWgDrs1PCTn+rcxGBbTWrsxGBVTYlM0jCC3Vec1DCMvpb80kCJTpas0UCEvpns0oCFHat8xSBb/UuMxTBZ7UusxDBaDVAc4+BSQr981MBV8r7c06BRgq480vBZ8oqMxHBQriucxABdfctcxTBYryw81QBt8R+M3lBdEeHc5qBV8rccx+BVLrrMwqBUnpQDNsBZvkJjN2BanUQDISCA3VVTI/CMLpujELCk3rLTKKBxQjwMxsBZvk2sx2BanUwM0SCA3Voc0gCI7pR84RClXr3c1DCTr+fxwbEfilcwvkEOekUQmxC2mmnx+RFeClPeCxFeOlzMycDx2ttcxjEBKt+M3jB2Kuc87cB9Sty9gFCBOqatDfByisvc/IB7usY9pkDG2oQ+YLDyimNDOcDx2tKDNQEN6sIzMREEKteDI1CuWtCTIgCCuuPi/5BzSsDydECOyp4ibmCLepqyaBCX+pnSVkDG2o2CTjDeOnjiQQDsynoCM0Dp+nBCM4DoenaCI1DnGnXhkPCq6npAsnCu+mTQnuDLWmJQkTEZSlgSETDlqnbiD2C9entR0tCCaoYx+VCGSoPx80CGao3xZDCFSnEBRFCCGnHxFGCPimQw5ICNmmrAtKCMSmVPRKCMSmIOlXCFGnweA0CGaojuCUCGeoxvEmCgSn8OtdCB6n4e5iCPSmvfFnCNWmOODfCXCorB9pCa+or/axC2mms/buDLWmjfTkEOek2/YTEZSlyt9FCwuoNScFCBOqxzHNBxuu9THjBz2uCDLpB1Wud94HDl6nlt0oDnWnYNw0Dp+netsEDs6nMdvZDeSnrdoXDS6oCzJ+CFyuKScXCECqhAVSCNmmDRRMCFGnDx8uCJKoVvRRCPSmJelKCISnw+AzCJeogiEUDoynXB9uCJWofyQQDvynrdhOEcenH878B3Cu3CbHCPGpwtD5BzSs19gXCECqft4UDoynONvlDROoVOBpCa+o6jApBjZbRy8jBvFchjAjBqBbYzFHBp9aTDE7Br5a2ysgBjZiISwNBolhOSsZBktjudAjBvFces8jBqBbDNAjBjRcnc5HBp9aFs8pBjZbtM47Br5aUDF6BotaYi4vBqldsM56BotaiQ9uCG1wwQ9uCGhw+Q2zBj9xxRJ7CNhvWg9hCHdwGA9WCIJwww45CJZw5gU0CARx+vwzCBBxE/rnBqZxGvo0CARx2/BCCIpwtvMbCNFw2OzeBsZwlvBPCH9wP/BuCGhwkurfBm5wzwqxBm5x/vGpBi9xy+reBndwNRXeBndwbhXfBm5wZxXgBj5wChW4BnZwqBS4BoVw7QWrBpBxcRKoBr1waROqBqFwBwOqBplxAACpBpxx+fykBoxxE/qlBoNxLvWoBmBxj+2oBr1wl+yqBqFwm+zSBoZw0evSBmpwWOu4BoVw5erTBkZw4OquBmVwsOrSBj5wquqzBmNwlerVBj5wcBW4BmZwUBXSBj5wGxXTBkZwLxTSBmpwZRPSBoZwbRLSBqRwAA7RBhRxLQ/SBv5wmAzRBi1x0ArRBkZxkAjRBl5x7AXMBm1xBwPMBndx+fzSBnpxFPrMBm1xcffMBlxxMPXRBkZxaPPRBi1xAPLRBhRx0/DSBv5wr+3OBqhwZA0xCH5whfc0CLxw+O+JCB9wIRhRJ1lLMBhTJy5LJBhPJxNLDhIwJSlY1BKAJapWghQiJkZTSBB3JEBbZg8bJJNc0w9HJPVb/Q70Ixxdjwo+Iz5fuAcQI85fiQgcI6ZfbwYHIwhgGARWI0pgRAJkI2FgQQNaI2RgKQFlI2hgv/xaI2RgvfxfI1dg6PtWI0pggvorIzBgjfkMI/tfCPvxJMVaZvkKI/RfRfH0Iw5dRPgUI8BfcPVDIzBfdPcgI5hfDPH2IxVdpfAcJItcOPBIJO1b++0yJRtYieshJj1TNe2AJZ5WlvzSJuJQ3fnCJrFQn/zMJmhRQP7TJvNQvwHWJgxRIAbEJs9QPAlMJkxQsAemJqhQBAl9Jn5QOwl2JnVQlgluJmdQQApxJiNQIhcHJ55NoRbdJr5OjQccJDdcBRapJhRQIgRkJQVZTPinJpBQvvZ7JlVQ9vaBJl1QwPVxJiNQvOpqJpJRh+glJ7xMa+nbJrtO0OdTJy5L3OdPJxNLwAGjJvlQAvZAJilQLhggJxVL0ucgJxVLm+66JF5Zkc1yB54p+cx1E8HjLszHFebhOM+eDajo0M0WEb3lMM4PEJrmCM+WDaboHc5uDbf9Q86iCirrWs5UCpvrNM54CmHrJ85YCubrG85DCjvt6c1yCTj+us1+CTj+qs1ACWsDoc0CCYsIpM24B7Ui1M3CB7gip8twEz0Uh8vlFw/g28uVDwYebc2QB6smucyzCkMmC8yeDwce6My+CkQm2dSYLQjn1ddqMKXo1NdpMPro2dSXLYznq9eGMHLoltTeLQHn2dPELMkX3NPnLMwX4NOhLJ8X3dNFLc4X/dNFLbwXy9PzLa0Xs9IpLH0WatHQK20VFdIELBMW1NGvK7kVetC4K4QUsc6WK7cSBdQKLsQXktP7LjsZCdSiLNsXbNPALIsbC9M9K84YW9NwK6IZ4tKmK4sabtO1LgwXFNLLL24VxdJDL/kVd9GhL/kWJs+IL18SF87DL/ERWctBL68OJc5vL1sR3cxBLw8QPtMLK/4a7s2ULxgTAsmxLXEMU8kQLdYMXMrwKwAOJ8rAK9kPXNCXKzIZws2hLWcWIM9TK2oW+c/LKs8XudKdLQockdC9KkwZyM+GKaAZedDBKT0bHdBeKkAW7s+TKRAW6NAcK0EWaNDmKcsVDtGBK3QZRMxWKxcQq81WK4cRG9P1K3sXoNIPKy0Zn9LxKi0b9dAwKm0aC9FcKogXacllLuUMUNNAK5gZbzJyB54pHzR4D+8dVzQrF6TjfDEuD1fnnjJmB+oovzIZCNIoQDOZCjYmazNxCxElXDIyCJQZszLYB9QonjJoB8IoJjLLB9wheTTqFx3gIDStFibh0jPHFebhcTOrFNLiBzN0E9XjMTIVEdDlyDCeDajo0DEPEJrmOTF8Duzn+DCWDaboDDH6DWnoCDHgDDvppjFUCpvrKDFnDKDpfjFaC4TqozHsCuTqvTGiCirrzDF4CmHr2TFYCubr0DFvCqDr5TFDCjvt8TExCsTuAjIVCjzxLzL7CIsIFTL6Ccn0VjJACWsDXzICCYsIYjKQCP0RYjLVCHINuDG1CnrrQjOVCyIlJyuYLQjnJyuXLYznOiheMAbpTSgrMFroMChDMK7oaiveLQHnbSvbLZLnIyxFLc4XJyzELMkXICyhLKAXKCyiLbYXeCyLLHwXTS0pLH0WUDJ/K3wRSS+9K78Uhi+4K4QU8CscLi8Y4Sy0LLob9yuiLNsXpSxwK6IZ6StALeoXkiy1LgwXciwdL0IXbiz7LjsZ7C3LL24ViS6hL/kWYS3xKi0bby3ZK2wawiwLK/4azzQ5L/sP3DG4L4cRxy6cLbQauS8DKxQZBzDLKs8X+zCBKwEX2TXAK9kPrTYQLdYM/jaxLXEM4y9eKkAWODCGKaAZEjCTKRAWmC/mKcsVby+9KkwZhy/BKT0bvDNWKxcQvy8tK8sULC6vK7kVTC+kKmYWDy9CKogX0S35K/0V9Sw9K84YpDXwKwEOKDcBLnIMIzNBLw8Q2zFvL1sR2jCIL18Sgi+VL6oTYC0PKy0ZCy8wKm0aaTKJK5URZdnMLUEmKNwTMUQaLdzkMDoalt6XM5oOWN8wNBkKFOAcNekEVeAZNU4DYOBGNXgDXOBKNUoDrOBLNW8DSuFRNZ8DNOMmNccG/eJXNcUE8OJeNXIEgeJhNfYD6eIzNTAEVuMZNU8HGOQWNeMHrOTnNDAIduUXNawIouYbNSAJ9ukdNWMKI+4bNa0LVfDrNDEMi/IbNa0MmwRBNKUTxvQcNQ8Nwf3xNOUNBPcdNV8NQvkfNZ8NgfsgNc4NAAAhNfYN+wjtNFkNfwQgNc4NvgYfNZ8N/AgdNV8NOgscNQ8NdQ0bNa0M3REbNa0LCBbtNF0KChYdNWMKXhkbNSAJihoXNawIqhwZNU8HzBwmNccGFx0zNTAE1xwyNVAG+BxZNbwEgSCMNAQJBR1gNWkEfx1hNfYDRR5YNbMDkx8bNUYDsR5TNZEDUR9NNV8DlR9LNUsDmh9KNVgDwB9ANbQDDSD/NNcF2SD7M1YLaiGXM5oOvSToLz4ekiYNLggmKSnMKhMxVCjNKkkzoSeoKuk0VCTOKQc7yx28KIJCbR9IKXFArB4oKTtBzR3sKIxCWR2gKAhELB11KN5EuBzZJ4RH2hwSKNdGvhwIKF9HsRwJKH9Hzxv2JyNI5xZHJ7FKeOdvJ6ZJCfHXJmdNDP2hJoVPvOY1M88Ul/EjMkIdPQcGMg8fABmwM1wS9AKiJoVPZtZOKs8yp9k+KbY9891nKGJDkCtwLf3llyuoLQ7m4yoTLlXmRiv0LTfmryqKLnzmQirxLq3mPCNxNG/pdCiDMGrnfSvdLZPb9Sa7MQDoOSZSMkvoviouLsjJiiXdMpLoaCTBMwzpBStELojMhiNzNGfptyozLqPJaiOJNCTpNCN3NCvpGSkMMDrg/CP+M3rhtyM9NObjPCNvNJ/obCOENJjniSNoNP3lQtUuLsjJSdUzLqPJBNz+M3rhZ9wWNOfjldxCNP7lzNx3NCvpmNyLNF7pzNx3NGPptNxkNG/pC9m7MQDocNRwLf3ljNeDMFXnu9T1LSHmadSoLQ7mg9TdLZPbLh6bNTHq0B2cNUTqIx5qNTnq3RykNV3qDxyrNXHqMx6NNRPppRnCNaTqMB6CNSHoLB5xNdXmABjRNcLq6BHRNR/rLB5aNS7lMR49NS7jEBTyNQDrPB4YNdng6REBNhzruA8ONjbrRgsgNl7rhQQvNoHrmR4vNDrWGO7RNR/rQwIxNoXrAAAyNofrjR80MtXHvf0xNoXr0h+6McnEe/svNoHrFiBIMf3B+fYnNm3rDCGsL1m5uvQgNl7rSPAONjbr/iD8Lwy6F+4BNhzr8OvyNQDrGSHRLyy5AOjRNcLq3eFqNTnq8eOrNXHqFSGnL+G4I+OkNV3q3eGbNTfq0OGCNSHo1OFaNS7lz+E9NS7jxOEYNdngnOG0NJXbZ+EvNDrWFfSaNIjWc+A0MtXHLuC6McnE6t9IMf3B9N6sL1m5uOGUL3u3597RLyy5A9+HL/y4+N7TLyW5KArXMoXIYSDdL/O4CCHTLyW5DSG9L/W4byC1L4W4YSCCL5C4qBteL3K2SB6UL3u37RklLwq21hUdL960ARhfL5e1wgXZLviyMw4EL7qz5BD2LvizmgiuLiyz4gLVLuGyAADELsqyHv2iLvKyHv3FLtGyPvrZLviy0PHDLryzHO/2LvizzfEEL7qzKuodL960WOReL3K2n9+CL5C4Pd+1L7W4/+dfL5e1lPQGL4KzAAD+Lh2zbAsGL4KzDvitMevA4BAxL0e0ywvpNKXZLNJZL8AVe9FoLwoVR8ytK0QQY8oILEcOF8nsLa4MrtH4K74VjdJpLJEWCdIoLBQW09NJLb4XntBpLygUUdBoL9kTCM9wL4cSwdyONOPr2dyiNPjr8NyGNPjrwNvAM3zrJ92xNH/3ONtUM0Xr5NlEMrvqZdX5K9QhLdyLMzUDy9xCNOH9sdm7MJYQ+dx4NIj72NNdK9wXxNOWLOr9wtM8LEoDBdT7LEX0M9RXLYroOtRcLVToTtQ9LVPoUtRsLVDomtSpLXzoy9SkLXnoW9VkLtroxdXKLv7oStZDL0npnNdlMMzpKyxhLb0XUiy5LK0Xci1JLJcWSTG5K78S4TTJKxEPhzC4K4UT6TbsLa4M+DBYL4sSgDTMLgQPVzBkLy4T9C9nL5ITLS5zL2IVKSx3LbsXfCyXLWIX5SzTLBMXwC/IK08UIiOmNArsMCObNO3rKCNyNOPrCyOKNArs1iMVNKfrOSOTNALsQCTAM33ryCRUM0XrTShKMMzpHCZEMrvqFCO0NHTtoycGMRzqDyO5NCfuByPANBDvGCnNL47p3Cr8LaXotilELzvp9iLPNGbxOyrKLv/opSplLszoTyu/LXnoZSupLW7oXit+LWXoiCuJLV3omStOLVDovCtiLU7otys6LWXotCtnLW/onSt3LXjoLSvfLa7o3CaoMY/qaCXVMhLrNiOWNEvs7COlMzYDICOTNIn7TiNcNOL9iiuGLafojiuALUvptytjLdLouis4LYro0itRLTDp1ytLLfDp3ys/LUHrzyssLWXwEizwLEz0KCxdK9wXPCyWLOr9FixfK74bNixmLD4DFiwsKycfsSviKksljysCK/QkZyspK3ckmyr5K9QhDifiL/IT3iU7MXwO/yviKxsTDSytLM79iit8LVnrpytLLWLw0SsWLTf0TtGRP5efTtHmPvGkrN8sPhmjTtH3PgOpTtGUP8msROOMPsmsTtGGQGqvrN8bQBqwTtGQQU+vovEHQAywTtFTQVGwovF2PQOpc+pDPpefOfV3PRmjAAD2PVaf0fhaPxqwxwqjPf6qXg6JPkquXg50PtakxwrBP1GwvByAQAyw9hF9PfGkjRVQPlafvBwtPv6qVCAsPhmjsi5TQVGwsi71P9aksi6gP5Wfsi7mPvGksi6UP8msFxaaQYSwUxalPVmyUxZ6OjKzUxZ+RMysUxbyQN6nUxZLQTOkUxbKRKCobBaQLKC0UxaoQYiqUxZtQPKsUxYHPmKuUxb7O7yubBaQLJ6rShXqNs6zShWlPVmyShWYQpavShXmRFCpShUQRMCmShVLQTOkShV+RMysShXyQN6nMRWQLKC0ShV+QWWrShXxPgSuShX7O7yuMRWQLJ6rUxavQzimShWTQZSpturyQN6ntupLQTOkeup2REuntup6OjKzturMLNe0z+qQLKC0tuqAQ5yutuqMQXCwturtRLmqtup+QWWrturxPgSutuqqOaSuz+qQLJ6rrenqNs6zremMQXCwrel+RMysremvQzimrelLQTOkremlQRGqlOmQLKC0rekWQTGsrenxPgSurenbOr2ulOmQLJ6rremQLAS9remlPVmyeuqWRNWsrenyRAOqrenyQN6nuS98BRpi5DR8BbFSHMt8BbFSHMt8BQdd4Qh8BYF31xQ3BTB2dih8BdVrWeJ8BV9zy/J8BTB3HNF8BRNj/dZ8BT5rHMt5BLFS5DR5BLFS5DR5BAddHMt5BAddxSJ5BHxwLhh5BFB1pwZ5BJx37915BPJwsth5BO5sHNF5BBNjiyl5BKBqA/a+BI13A+d5BBZ1Ei55BCtkADU3BRNdBit8Ba1ozCR8BQVvdR43BR5zQg95BPd2Lut8BRR24jQOBQBY9DT1CaZY9DQCCdBe4jQcBd5hQzQqCeheQzQlCoFYQzQOBQBYQzQcBd5h9SuRD1FqSzS5D1xpVDNqEeFe9SwvEhlaVDPeEMpeSzQtD0Zp9SsGDztq9SykEQNa9Su6FWtoSzTrFXhnVDMHGBBd9Sz9GFFYVDN8F/RcWjR/FW9n9SsvFU9o9SxyGDVYOzDUBakwUzXUBbcr8DfUBejZNi/UBfbW8DfjBOjZUzXjBLcrOzDjBKkwNi/jBPbW1csOBQBY58v1CaZY58sCCdBe1cscBd5hNssqCeheNsslCoFYNssOBQBYJMs3Bahhtcu5D1xpC9SRD1FqrMxqEeFeC9MvEhlatcstD0ZprMzeEMpeC9QGDztq99KPESxatcvrFXhnC9S6FWtorMwHGBBdC9P9GFFYpst/FW9nrMx8F/RcC9QvFU9oC9NyGDVYrcrUBbcrxc/UBakwEMjUBejZytDUBfbWrcrjBLcrEMjjBOjZxc/jBKkwytDjBPbWbQC+BOS4WwAABpihWwBqCbGdbQClD9GeWwBKEN+npf9qCbGdpf8ABpihpf+qBB65pf9KEN+nk/+lD9Gez//fD52ezgu+BOS4vAsABpihvAtqCbGdzgulD9GevAtKEN+nBQtqCbGdBQsABpih8wq+BOS4BQtKEN+n8wqlD9GeMAvfD52eDfW+BOS4+/QABpih+/RqCbGdDfWlD9Ge+/RKEN+nRPRqCbGdRPQABpihMvS+BOS4RPRKEN+nMvSlD9Geb/TfD52eIRi+BOS4DxgABpihDxhqCbGdIRilD9GeDxhKEN+nWRdqCbGdWRcABpihRxe+BOS4WRdKEN+nRxelD9GegxffD52euei+BOS4p+gABpihp+hqCbGdueilD9Gep+hKEN+n8edqCbGd8ecABpih3+e+BOS48edKEN+n3+elD9GeG+jfD52edSS+BOS4YyQABpihYyRqCbGddSSlD9GeYyRKEN+nrCNqCbGdrCMABpihmiO+BOS4rCNKEN+nmiOlD9Ge1yPfD52eZty+BOS4VNwABpihVNxqCbGdZtylD9GeVNxKEN+nndtqCbGdndsABpihi9u+BOS4ndtKEN+ni9ulD9GeyNvfD52eBdc0Bgu65dkVDMGfGyYVDMGf+yg0Bgu6GybYDO2f5dnYDO2fBdf3Bje6+yj3Bje61QapObsB1QZ6M44AHAcYNd7d1Qa7ORnx5PgYNd7dK/l6M44AK/mpObsBK/luOgH7K/ndOKnr1QZ6MzPdK/l6MzPdKgbhOQ4C1vmeOjX91QZoOrD41vmNOjz2KgYBOg/xKgYFOATm1QaeNTPdK/meNTPdTtEIRk+gTtH0RfKf5tTTRU+gTtGrRRygfdihRU+gROMERUigTtFDRDKeFdx0RU+grN9LRU+gTtEzQ7mbc+rqRE+g2+bqQomdROMmRU+g2+YGRU+g0fifQQqbOfWpQ1yfCu7SRE+govG/RE+gAACIRPKfOfWwRE+g0filRE+gaPyeRE+gAACcRE+gjRUlQzKeLweDREigmAOeRE+g9hH9QbmbLwelRE+gxwqwRE+gjRXWRPKfXg6/RE+g9hHSRE+gJRnkREigjRXqRE+gJRkGRU+gvBwmRU+gsi4hQ0absi6rRRygVCBLRU+g6yN0RU+ggyehRU+gsi6iRNGeGivTRU+gsi4IRk+gIi/KNmqZIi9NRXOYIi9ESOibIi8NPnWyIi/KNpWuIi/VRouuIi9oQ3WyQi5ESOibQi5NRXOYQi7KNmqZQi7KNpWuQi4NPnWyQi5oQ3WyQi7VRouuvtHKNmqZvtFNRXOYvtFESOibvtENPnWyvtHKNpWuvtHVRouuvtFoQ3Wy3tBESOib3tBNRXOY3tDKNmqZ3tDKNpWu3tANPnWy3tBoQ3Wy3tDVRouuijcMBQPYijdoDgjYijfzDOreijccBbfk6zbzDOre6zZoDgjY6zYMBQPY6zYcBbfkFckMBQPYFcloDgjYFcnzDOreFckcBbfkdsjzDOredshoDgjYdsgMBQPYdsgcBbfkHCfHETlYVTXHETlYHCfbFydXVTXbFydXHCc0HRBUVTU0HRBUHCcsIVVPVTUsIVVPHCdJI4hJVTVJI4hJHCdJI1xDVTVJI1xDHCcsIY49VTUsIY49HCc0HdQ4VTU0HdQ4HCfbF701VTXbF701HCfHEas0VTXHEas0HCeyC701VTWyC701HCdaBtQ4VTVaBtQ4HCdiAo49VTViAo49HCdFAFxDVTVFAFxDHCdFAIhJVTVFAIhJHCdiAlVPVTViAlVPHCdaBhBUVTVaBhBUHCeyCydXVTWyCydXHCfHETlYVTXHETlYHCfHETlYHCfbFydXHCfHEXJGHCc0HRBUHCfHEXJGHCcsIVVPHCfHEXJGHCdJI4hJHCfHEXJGHCdJI1xDHCfHEXJGHCcsIY49HCfHEXJGHCc0HdQ4HCfHEXJGHCfbF701HCfHEXJGHCfHEas0HCfHEXJGHCeyC701HCfHEXJGHCdaBtQ4HCfHEXJGHCdiAo49HCfHEXJGHCdFAFxDHCfHEXJGHCdFAIhJHCfHEXJGHCdiAlVPHCfHEXJGHCdaBhBUHCfHEXJGHCeyCydXHCfHEXJGHCfHETlYHCfHEXJGVTXbFydXVTXHETlYVTXHEXJGVTU0HRBUVTXHEXJGVTUsIVVPVTXHEXJGVTVJI4hJVTXHEXJGVTVJI1xDVTXHEXJGVTUsIY49VTXHEXJGVTU0HdQ4VTXHEXJGVTXbF701VTXHEXJGVTXHEas0VTXHEXJGVTWyC701VTXHEXJGVTVaBtQ4VTXHEXJGVTViAo49VTXHEXJGVTVFAFxDVTXHEXJGVTVFAIhJVTXHEXJGVTViAlVPVTXHEXJGVTVaBhBUVTXHEXJGVTWyCydXVTXHEXJGVTXHETlYVTXHEXJGq8rHETlY5NjHETlYq8rbFydX5NjbFydXq8o0HRBU5Ng0HRBUq8osIVVP5NgsIVVPq8pJI4hJ5NhJI4hJq8pJI1xD5NhJI1xDq8osIY495NgsIY49q8o0HdQ45Ng0HdQ4q8rbF7015NjbF701q8rHEas05NjHEas0q8qyC7015NiyC701q8paBtQ45NhaBtQ4q8piAo495NhiAo49q8pFAFxD5NhFAFxDq8pFAIhJ5NhFAIhJq8piAlVP5NhiAlVPq8paBhBU5NhaBhBUq8qyCydX5NiyCydXq8rHETlY5NjHETlYq8rHETlYq8rbFydXq8rHEXJGq8o0HRBUq8rHEXJGq8osIVVPq8rHEXJGq8pJI4hJq8rHEXJGq8pJI1xDq8rHEXJGq8osIY49q8rHEXJGq8o0HdQ4q8rHEXJGq8rbF701q8rHEXJGq8rHEas0q8rHEXJGq8qyC701q8rHEXJGq8paBtQ4q8rHEXJGq8piAo49q8rHEXJGq8pFAFxDq8rHEXJGq8pFAIhJq8rHEXJGq8piAlVPq8rHEXJGq8paBhBUq8rHEXJGq8qyCydXq8rHEXJGq8rHETlYq8rHEXJG5NjbFydX5NjHETlY5NjHEXJG5Ng0HRBU5NjHEXJG5NgsIVVP5NjHEXJG5NhJI4hJ5NjHEXJG5NhJI1xD5NjHEXJG5NgsIY495NjHEXJG5Ng0HdQ45NjHEXJG5NjbF7015NjHEXJG5NjHEas05NjHEXJG5NiyC7015NjHEXJG5NhaBtQ45NjHEXJG5NhiAo495NjHEXJG5NhFAFxD5NjHEXJG5NhFAIhJ5NjHEXJG5NhiAlVP5NjHEXJG5NhaBhBU5NjHEXJG5NiyCydX5NjHEXJG5NjHETlY5NjHEXJGgSTHEXzTCzbHEXzTgSTbF2rSCzbbF2rSgSQ0HVTPCzY0HVTPgSQsIZnKCzYsIZnKgSRJI8zECzZJI8zEgSRJI5++CzZJI5++gSQsIdK4CzYsIdK4gSQ0HRe0CzY0HRe0gSTbFwGxCzbbFwGxgSTHEe6vCzbHEe6vgSSyCwGxCzayCwGxgSRaBhe0CzZaBhe0gSRiAtK4CzZiAtK4gSRFAJ++CzZFAJ++gSRFAMzECzZFAMzEgSRiApnKCzZiApnKgSRaBlTPCzZaBlTPgSSyC2rSCzayC2rSgSTHEXzTCzbHEXzTgSTHEXzTgSTbF2rSgSTHEbXBgSQ0HVTPgSTHEbXBgSQsIZnKgSTHEbXBgSRJI8zEgSTHEbXBgSRJI5++gSTHEbXBgSQsIdK4gSTHEbXBgSQ0HRe0gSTHEbXBgSTbFwGxgSTHEbXBgSTHEe6vgSTHEbXBgSSyCwGxgSTHEbXBgSRaBhe0gSTHEbXBgSRiAtK4gSTHEbXBgSRFAJ++gSTHEbXBgSRFAMzEgSTHEbXBgSRiApnKgSTHEbXBgSRaBlTPgSTHEbXBgSSyC2rSgSTHEbXBgSTHEXzTgSTHEbXBCzbbF2rSCzbHEXzTCzbHEbXBCzY0HVTPCzbHEbXBCzYsIZnKCzbHEbXBCzZJI8zECzbHEbXBCzZJI5++CzbHEbXBCzYsIdK4CzbHEbXBCzY0HRe0CzbHEbXBCzbbFwGxCzbHEbXBCzbHEe6vCzbHEbXBCzayCwGxCzbHEbXBCzZaBhe0CzbHEbXBCzZiAtK4CzbHEbXBCzZFAJ++CzbHEbXBCzZFAMzECzbHEbXBCzZiApnKCzbHEbXBCzZaBlTPCzbHEbXBCzayC2rSCzbHEbXBCzbHEXzTCzbHEbXB9cnHEXzTf9vHEXzT9cnbF2rSf9vbF2rS9ck0HVTPf9s0HVTP9cksIZnKf9ssIZnK9clJI8zEf9tJI8zE9clJI5++f9tJI5++9cksIdK4f9ssIdK49ck0HRe0f9s0HRe09cnbFwGxf9vbFwGx9cnHEe6vf9vHEe6v9cmyCwGxf9uyCwGx9claBhe0f9taBhe09cliAtK4f9tiAtK49clFAJ++f9tFAJ++9clFAMzEf9tFAMzE9cliApnKf9tiApnK9claBlTPf9taBlTP9cmyC2rSf9uyC2rS9cnHEXzTf9vHEXzT9cnHEXzT9cnbF2rS9cnHEbXB9ck0HVTP9cnHEbXB9cksIZnK9cnHEbXB9clJI8zE9cnHEbXB9clJI5++9cnHEbXB9cksIdK49cnHEbXB9ck0HRe09cnHEbXB9cnbFwGx9cnHEbXB9cnHEe6v9cnHEbXB9cmyCwGx9cnHEbXB9claBhe09cnHEbXB9cliAtK49cnHEbXB9clFAJ++9cnHEbXB9clFAMzE9cnHEbXB9cliApnK9cnHEbXB9claBlTP9cnHEbXB9cmyC2rS9cnHEbXB9cnHEXzT9cnHEbXBf9vbF2rSf9vHEXzTf9vHEbXBf9s0HVTPf9vHEbXBf9ssIZnKf9vHEbXBf9tJI8zEf9vHEbXBf9tJI5++f9vHEbXBf9ssIdK4f9vHEbXBf9s0HRe0f9vHEbXBf9vbFwGxf9vHEbXBf9vHEe6vf9vHEbXBf9uyCwGxf9vHEbXBf9taBhe0f9vHEbXBf9tiAtK4f9vHEbXBf9tFAJ++f9vHEbXBf9tFAMzEf9vHEbXBf9tiApnKf9vHEbXBf9taBlTPf9vHEbXBf9uyC2rSf9vHEbXBf9vHEXzTf9vHEbXB",i:"AAABAAIAAQAAAAMABAABAAMAAgABAAUABQAGAAIABgAFAAcABQAIAAcACAAFAAkACgALAAkADAALAAoADQAOAAwADwAQABEAEgAQABMAEwAUABIAFAATABUAFgAVABMAFgAXABUAGAAZABoAGwAcAB0AGwAeABwAHgAbAB8AIAAhACIAIQAjACIAIAAkACEAIwAhACQAJAAlACMAJgAnACgAKAApACYAJAAoACUAKgAkACAAKgArABsAHwAbACsAJAAqABsAGwAsACQAKAAkACwAKAAtACkALAAtACgALAAuAC0ALwAwACwAMQAyAC8ALAAzAC4AMwAsADAANAA1ADYANgA3ADQANAA3ADgAMQA4ADkAMgAxADkALwAsADEALAAbADoAOwA6ABsAOgA8ACwALAA8ADEANAA4ADEAPQA+AD8AQAA+AEEAPgBCAEEAQwBBAEIAQgBEAEMAQQBDAEUAQABBAEUARABFAEMARABGAEUARgBHAEUASABEAEkASABGAEQARgBIAEoASwBMAEYATQBLAEYATQBGAE4ATgBGAE8ASwBNAFAAUABRAEsAUgBLAFEAUgBTAEsAUwBSAFQARgBMAFUARQBHAFYARgBXAEcAVQBXAEYASwBYAEwATABZAFUARQBWAEAAWgBAAFYAVgBbAFoAWwBWAFwAXABWAF0AXgBZAFgAWABfAF4AYABhAFgAYQBiAFgAYwBkAGUAZQBmAGMAZwBjAGYAZwBoAGkAaABqAGkAawBoAGcAZwBmAGsAaABrAGoAagBsAGkAbABtAGkAbgBpAG0AbQBvAG4AcABuAG8AbwBxAHAAcQByAHAAcgBxAFMAcQBvAG0AbQBsAHEAbABqAGsAZQBsAGsAZgBlAGsAYABsAGUAWABLAFMAWABTAHEAcQBsAFgAbABgAFgAYABzAGEAYAB0AHMAcwB1AGEAdgB3AD0AeAB5AD0AeQB6AD0AdgA9AHoAegB7AHYAdgB8AH0AdgB+AHcAfQB+AHYAfQB8ABAAfAB2AHsAfAATABAAfAAWABMAfAB/ABYAgAB/AHwAgAAaABkAgQAYABoAGgCCAIEAgwCBAIIAhACCAIUAhQCGAIQAhwCGAIUAggAaAIUAgAB8ABoAfAB7ABoAGgB7AIgAGgCJAIUAigCLAIcAigCMAIsAjQCMAIoAjACNAB0AHQCNABsAOwAbAI0AjQCOADsAjgCPAJAAjwCOAI0AkQCQAI8AkgCQAJEAkgCRAJMAlACVAJMAlQCUAJYAkwCRAJQAjwCXAJEAjQCXAI8AdwCYAD4APQB3AD4AAQCYAAUACQB+AAoACgB+AAwABQB+AAkABQB3AH4ADAB+AH0AfQAQAAwADAAPAA0AEAAPAAwAdwAFAJgAAQAEAJgABAADAJkABACZAJoAmwCcAEkASABJAJwABACaAJsAVQCdAFcARwBXAJ0AnQBdAEcAVgBHAF0ATABYAFkATQBOAFAATgBPAFAASABQAE8ATwBKAEgASgBPAEYARACbAEkAmwBEAAQAQgAEAEQAmAAEAEIAQgA+AJgAngCUAHoAiQB6AJQAkQCJAJQAlwCJAJEAjQCKAJcAlwCKAJ8AlwCfAIkAhQCKAIcAigCFAJ8AiQCfAIUAiAB6AIkAiQAaAIgAegCIAHsAeQCeAHoAkgCTAJUAPAA6ADEAOwCgADoAOwChAKAAjgChADsANAAxADoAjgCiAKEAkACiAI4AogCQAJIAOgCgAKEAOgCjADQAogCkAKEApACiAJIApQChAKQAoQClAKYApgA6AKEAOgCmAKMAlQCnAJIApwCVAJYAlgCoAKcAowCmAKkANACjAKkApACqAKUAqgCkAJIAqgCSAKcAqwCsAK0ArgCtAKwAqwCvALAAqwCxAK8AsQCrALIAswC0ALUAswC1AKsAsgCrALUAswCtALYANACpALYANAC3ALgAtwA0ALkANAC6ALkArQCzAKsArQA0ALYAVABSAFEAUQBwAFQAuwBUAHAAcgC7AHAAvAC9AL4AvwC+AL0AvADAAL0AwQC9AMAAwgDBAMAAwwDEAMUAxgDHAMgAyADJAMoAywDMAM0AzADLAM4AzwDQANEA0gDPANEA0wDUANEA0gDRANQA1QDSANYA1QDWANcA2ADVANcA1wDZANgA2gDYANkA2wDaANkA3ADbANkA3QDcANkA3gDdANkA2QDfAN4A4ADeAN8A3gDgAOEA4gDhAOAA3gDhAOMA4ADkAOIA4QDiAOMA4wDiAOUA5QDeAOMA3gDlAOYAvwC9AOYA5gDdAN4A3QDmAL0A2wDSANoA2gDSANgA1QDYANIA2wDPANIA2wDOAM8A2wDMAM4AygDnAMgAxgDIAOcA5wDEAMYA5wDCAMQAxADCAMUA5wDdAL0A3QDnANwA6ADMANsA6ADnAMoA5wDoANsA5wDbANwAvQDBAOcAwQDCAOcA6QDqAOsA7ADtAO4A7wDtAOwA7wDwAPEA8gDxAPAA7ADzAPAA8wDsAPQA9QD2APcA+AD3APYA9QD5APYA+gD5APUA9QD7APwA/AD9AP4A/wAAAfsA9QD/APsAAQECAf8A7AADAQEBAwHsAAQBBQEGAQcBCAEGAQkBBQEJAQYBBQEHAQoBBwHrAAoB6QDrAAcBBAHsAAcB7ADpAAcB7AALAekA7ADuAAsB7QDvAAwB/wD1AAEB7AABAfUA8ADvAOwA7AANAfQADQHsAA4B7AAPAQ4B9wDsAPUA7AD3AA8B/QD8APsAxQDCABABwgDAABABvgAQAcAAwAC8AL4AwwDFABEBvgC/AOUAvwDmAOUA5QDiAOQAwwASAcQAEgETAcQAxgDEABMBxwDGABMByADHABMBEwEUAcgAyQDIABQBFAHoAMkAygDJAOgAzQDMAOgA6AAVAc0AywDNABUBzgDLABUBzwDOABUBFQHXAM8A0ADPANcA0QDQANcA0wDRANcA1ADTANcA0gDUANcA1gDSANcA7QAWAe4ACwHuABYB6QALARYB6gDpABYB6gAXAesACgHrABcBBQEKARcBCQEFARcB8QAYAQwBCQEZAQgBDAHvAPEABgEIARkBBwEGARkBBAEHARkBGQEaAQQBAwEEARoBAQEDARoBAgEBARoB/wACARoBGgEbAf8AAAH/ABsB+wAAARsB/QD7ABsB8ADzAPIAHAHyAPMA8wD0ABwBHQEcAfQA9AANAR0BDQEOAR0BDgEPAR0BDwH3AB0B+AAdAfcA9gD5APgAGwH4APkA+QD6ABsB+gD1ABsB9QD8ABsB/AD+ABsB/gD9ABsBHgEfASABHgEhAR8BHwEiASABIwEfASEBJAEgASIBIAEkASUBIgEmASQBIgEfASMBIwEnASIBJwEjASgBIAEpAR4BHgEqASsBKwEhAR4BLAEtAS4BLwEwATEBMAEyATEBMwExATQBNQE2ATMBMwE0ATUBNgE1ATcBNwE4ATYBOQE3ATUBNQE6ATkBNQE0AToBOwE6ATwBPAE6ATQBOwE8AT0BPAE+AT0BPwE9AT4BQAE/AT4BPgFBAUABQgFAAUEBQgFDAUQBRQFEAUMBRgFFAUMBRwFGAUMBSAFJAUoBSwFKAUkBTAFIAUoBSgFNAUwBTgFPAVABUAFPAVEBUgFfAGIAYgBfAFgAWQBeAC0BVQBZAC0BVQBTAZ0AnQBTAV0AVAFdAFMBLQEsAVUAUwFVACwBVQEuAV4ALQFeAC4BXgBKAVUBVQFKATABSgEyATABMQEyATQBQwEyAUoBMgFDAUEBQQE+ATIBQQFDAUIBVgFHAUMBQwFLAVYBVwE+ATwBMgE+AVcBNAEyAVcBNAFXATwBeAA9AD8AeAA/AFgBWAFZAXgAWQFaAXgAeQB4AFsBWwF4AFoBXAFaAVkBWwFaAV0BXAFdAVoBeQBbAZ4AWwFdAZ4AXgGeAF0BngBfAZQAlABfAZYAXwFgAZYAYAFfAWEBYgFhAV8BYQFiAWMBXgFiAV8BYgFkAWMBZAFiAV4BZQFmAWMBYQFjAWYBYQFmAWcBZgFoAWcBZgFpAWgBagFjAWQBXAFrAWwBbQFuAW8BcAFxAV4BcAFyAXMBcwFyAXQBdQFrAVwBcgFuAXQBbgFyAW8BXAFsAW8BbwFyAVwBdgF3AXgBXAF4AXcBdwF1AVwBXQFcAXIBcgFeAV0BcgFwAV4BXwGeAF4BZAFeAXEBKgEpAXkBKgF5AVoAKgFaAFsAKgEeASkBXABdAFQBWwBcAFQBWwArASoBKwFbAHoBVAF6AVsAewE/AHkBeQEpAXsBfAF7ASkBWQFYAXsBPwB7AVgBWgA/AD4AWgB5AT8APgBAAFoAIAF8ASkBfAEgAX0BJQF9ASABJQF+AX0BfgElAX8BfwElAYABgQF8AX0BfAGBAYIBggGDAXwBhAGFAVwBXAGGAYQBhgGHAYgBiQF8AYoBfAGDAYoBiQGHAXwBfAGGAXsBWQF7AYYBhgFcAVkBhgF8AYcBQwFKAUsBiwFNAUoBiwFKAV4AiwFQAYwBUQGMAVABjQFfAFIBjQFOAV4AXwCNAV4AXgBOAVABXgBQAYsBeAFcAYUBZwGOAWEBUwBUALsAuwByAFMAYAGPAagAYQGPAWABqACWAGABjgGQAWEBkQFhAZABYQGRAY8BkQGSAY8BrQCuAJMBrQCUATQArQCTAZQBNACUAZUBlgE0AJUBNACWAZcBNACXAboAuACYATQANACYATUAKwF6AZkBegFUAZkBIQGaASMBUwGZAVQBKAEjAZoBJwEoAZoBIgEnAZoBJgEiAZoBLgFVAZsBJgGcASQBJQEkAZwBgAElAZwBfwGAAZwBfgF/AZwBfQF+AZwBgQF9AZwBnAGdAYEBggGBAZ0BnQGeAYIBgwGCAZ4BigGDAZ4BhwGJAYoBiAGfAYYBhAGGAZ8BnwGFAYQBeAGFAaABdgF4AaEBoQGiAXYBdwF2AaIBdQF3AaMBdQGkAWsBbAFrAaQBbwFsAaQBbQFvAaQBdAFuAW0BbQFzAXQBcwGlAXABcQFwAaUBpQGmAXEBZAFxAaYBagFkAaYBYwFqAaYBZQFjAaYBZgFlAaYBpgFpAWYBaQGnAWgBZwFoAacBjgFnAacBpwGoAY4BkAGOAagBkAGpAZEBqQGSAZEBkgGoAI8BqACqAacAqgCnAKoBqgGlAKoAqQCmAKsBtgCpAKwBMwEvATEBOAEzATYBDAAOAK0BDgANAK4BDQAPAK4BCwAMAK0BDwARAK4BrQGvAQsACQALAK8BCAAJAK8BEQAQAK4BBwAIAK8BEAASAK4BBgAHAK8BEgAUAK4BrwGwAQYAAgAGALABAAACALABFAAVAK4BFQAXAK4BAwAAALABmQADALABmgCZALABFwAWALEBmwCaALABFgB/ALEBsgGxAX8AfwCAALIBgAAZALIBGQAYALIBGACBALIBgQCDALIBswGyAYMAgwCCALMBggCEALMBhACGALMBhwCzAYYAhwCLAIwAHQAcALQBHAAeALQBHgAfALQBKwC0AR8AKgAgACsATQGLAbUBiwGMAbUBTAFNAbUBjAFRAbUBUQFPAbUBTAG2AUgBSQFIAbYBTgG1AU8BTgGNAbcBSwFJAbYBtgG4AUsBVgFLAbgBjQFSAbcBRwFWAbgBuQG3AVIBRgFHAbgBRQFGAbgBUgFiALkBRAFFAbgBYgBhALkBQgFEAbgBYQB1ALkBQAFCAbgBPwFAAbgBdQBzALkBZAC5AXMAcwB0AGQAPQE/AbgBdABgAGQAYABlAGQAOwE9AbgBuAG6ATsBOgE7AboBugG7AToBOQE6AbsBNwE5AbsBOAE3AbsBtAC8AbUAIgArACAAKQAtAL0BvgG9AS0ALQAuAL4BLgAzAL4BMwAwAL4BvwG+ATAAMAAvAL8BLwAyAL8BMgA5AL8BOQA4AL8BOAA3AL8BwAG/ATcANwA2AMABNgA1AMABNQCYAcABwQHAAZgBmAG4AMEBuAC3AMEBtwC5AMEBwgHBAbkAuQC6AMIBugCXAcIBlwGWAcIBlgGVAcIBlQGUAcIBlAGTAcIBkwGuAMIBrgCsAMIBrACrAMIBqwCwAMIBsACvALwBrwCxALwBsQCyALwBsgC1ALwBJgApAL0BJwAmAL0BKAAnAL0BJQAoAL0BvQEiACUAIwAlACIAwwHEAcUBxgHHAcgBxgHJAccBygHHAckBywHMAc0BzgHPAdABzgHMAdEB0QHMAcsB0AHMAc4B0gHTAc0B1AHVAdIB1gHUAdIB1wHYAdkB2gHbAdgB3AHbAdoBzAHaAdgBzAHdAdoB3QHMAd4B3wHdAeAB3QHeAeAB3wHgAeEB4gHjAcwB5AHiAeUB4QHMAeMB5QHiAcwB5AHlAcQBxAHDAeQBxQHQAcYBxAHQAcUBzAHQAeUBxAHlAdAB0AHJAcYB5gHJAdABzwHnAeYBzwHmAdAB6AHpAeoB6AHqAesB6QHoAewB7QHpAewB7AHuAe0B7wHuAewB8AHxAfIB8QHzAfIB9AH1AfYB9QH3AfYB+AH5AfoB+AH7AfwB/QH8AewB+wHsAfwB/gH/AQAC/wEBAgICAQIDAgIC6wHqAQQC8AHvAewB8wHxAQUC8AEFAvEB7AEFAvABAwL/AesB6wH/Af4B/gHoAesB7AEGAgUC7AH1AQYCBwIGAvUB/QHsAQgC+wH4AfUB9QHsAfsB9QH0AQcC9wH1AfgB+AEJAvcB+AH6AQkC/wEDAgECCgLoAf4BCwLoAQoC6AELAgwCDQLsAegB6AEMAg0C7AENAggCDgIPAhACEQIQAg4CEgIOAhACDgIQAhECEwIUAhUCFgIXAhgCGQIaAhsCHAIbAhoCHQIeAhwCGgIdAhwCHQLFAR4CHwIgAiECIAIfAiICIgIjAiQCJQIPAiQCDwIlAhMCJAIjAiUCEwIQAg8CEAITAhICJgIUAhMCJgIlAhgCEwIlAiYCFgIYAiUCGQInAhoCGgInAigCFgIoAicCIwIpAiUCJQIpAhYCKAIWAikCKQIqAigCKwIqAikCKgIsAigCGgIoAiwCKQIjAisCLQIrAiMCLgItAiMCLAIvAhoCMAIxAjICLQIuAjACMQIwAi4CMwIyAjECLgI0AjECMQI1AjMCNQIxAjQCNQI2AjMCNwIzAjYCOAIfAjkCOgIfAjgCOwI8Aj0CPgI/AkACQQJCAj8CPwJDAkECQwI/Aj4CQwI+AjwCQQJDAkQCRAJFAkECQwJGAkQCQwI8AkYCPAI+Aj0CPAI7AkYCRwJIAjkCOgJJAkoCHwI6AkoCSQJLAkoCSwI3AkoCNgJKAjcCNAJKAjYCNgI1AjQCIwI0AjUCNQI0AiMCNAIuAiMCIwJKAjQCTAJKAiMCTAIfAkoCTAIjAh8CIgIfAiMCHwJNAjkCRgJOAk8CTgJHAk0COQJNAkcCTQJQAk4CRAJGAk8CTgJQAk8CIQJNAh8CHQIaAi8CUQJSAiwCLwIsAlICHQIvAlICUgJTAh0CVAJVAkECQgJBAlUCVQJWAkICPwJCAlYCVwJUAkECQQJFAlcCWAJZAloCWwJcAloCWAJaAlwCXQJZAlgCXgJbAl8CXwJgAl4CYQJeAmACYgJeAmECYgJjAmQCZAJlAmICYwJmAmcCYgJmAmMCZwJoAmMCZAJjAmgCaQJkAmgCagJpAmgCawJqAmgCagJrAmwCagJsAmUCZQJpAmoCZQJkAmkCXgJiAmUCWwJeAm0CXgJuAm8CcAJeAnECcAJyAl4CbgJeAnICZQJzAnECcQJeAmUCdAJzAmUCcwJ0AnUCdAJ2AnUCdwJ1AngCdwJ5AnUCegJ7AnkCfAJ7An0CewJ8AnUCdQJ8An4CdQJ+AnMCeQJ7AnUCWwJ/AlwCbQKAAlsCfwJbAoACXgKBAm0CgQJeAoICbwKCAl4CbAJ0AmUCdAJsAnYCdQJ2AngCgwKEAoUChgKHAogCWQKHAoYChwJZAl0CiQKDAocCigKHAl0CiAKHAoMCgwKFAogCJAIPAosCiwKMAiQCDgKLAg8CIgIkAowCjAKNAiICIAIiAo0CjQKOAiACIQIgAo4CTQIhAo4CjgJQAk0CDgISAo8CkAKPAhICEgITApACTwJQAlcCEwIVApACFQIUApACRAJPAlcCFAImApACJgIYApACGAIXApACRQJEAlcCkQKQAhcCFwIWApECFgInApECJwIZApECGQIbApECkgKRAhsCGwIcApICHAIeApICHgLFAVMCxQEdAlMCMgIzApMCMAIyApMCMwI3ApMCNwJLApMCSwJJApMCkwKUAjACLQIwApQCSQI6ApMClQKTAjoCKwItApQCOgI4ApUCOAI5ApUCKwJRAioCLAIqAlECOQJIApUCSAJHApUCRwJOApUClgKVAk4CTgJGApYCRgI7ApYCPAKWAjsCOwI9AjwCVgI8Aj0CPQI+AlYCPgJAAlYCQAI/AlYCYgJhApcClwJmAmICmAKXAmECYQJgApgCmQKYAmACYAJfApkCmgKZAl8CXwJbApoCWwJaApoCWQKaAloCWQKGAoQChgKIAoQCiAKFAoQCaAKbAmsCbAJrApsCdgJsApsCeAJ2ApsCdwJ4ApsCmwJ6AncCeQJ3AnoCewKcAn0CbwJuAp0CggJvAp0CbgJyAp0CgQKCAp0CcgJwAp0CbQKBAp0CgAJtAp0CnQKeAoACnwKdAnACfwKAAp4CcAJxAp8CoAKfAnECcQJzAqACXAJ/Ap4CoQKgAnMCWAJcAp4CcwJ+AqECfgJ8AqECnAKhAnwCfAJ9ApwCigJdAlgCWAKJAooChwKKAokC4AHMAeEBzAHgAd4BzQHMAdIB0gHMAdgB1wHWAdIB0gHYAdcBogKjAqQCzQGiAqQCogLNAaMCzQGkAssB0wGlAs0BpQLTAdIBowLNAaUCpgKlAqcCqAKnAqUCqQKqAqcCqAKpAqcCqQKoAqsCrAKrAqgCrQKoAqUCrQLSAdUB0gGtAqUC5AHDAa4C5AGvAuIB4wHiAa8C4QHjAa8C3wHhAa8CrwKwAt8B3QHfAbAC2gHdAbACsAKxAtoB3AHaAbEC2AHbAdwB3AGyAtgBsgKzAtgB2QHYAbMC1wHZAbMC1gHXAbMCswK0AtYB1AHWAbQC1QHUAbQCrQLVAbQCtAK1Aq0CqAKtArUCrAKoArUCqwKsArUCpAKjArYCtgK3AqQCywGkArcCowKlArYCpQKmArYC0QHLAbcCpgKnArYCtwK4AtEBtQK2AqcCzgHRAbgCpwKqArUCqgKpArUCuAK5As4BzwHOAbkCqQKrArUC5wHPAbkC5gHnAbkCyQHmAbkCygHJAbkCuQLIAcoBxwHKAcgB6gHpAboC6QHtAboCuwK6Au0B7QHuAbsC7gHvAbsC7wHwAbsCvAK7AvAB8AHyAbwCBAK9AusB8gHzAbwCAwLrAb0CvgK/AvwB+AH8Ab8C/AH9Ab4C/QEIAr4CwAK+AggC+QH4Ab8CCAINAsACwQLAAg0CDQIMAsEC+gH5Ab8CDAILAsECCQL6Ab8CCwIKAsECCgL+AcEC/gEAAsECAgLBAgACAAL/AQIC9wEJAr8CvwLCAvcB9gH3AcIC9AH2AcICBwL0AcICBgIHAsICBQIGAsICwgK8AgUC8wEFArwCwwLEAsUCxgLHAsMCyALJAsoCyALLAskCxALMAsUCxQLNAs4CxQLMAs0CzQLPAs4C0ALRAtIC0wLUAtEC0QLQAtMC0ALVAtMC1ALTAtYC1gLTAtcC1wLTAtgC2ALTAtUC2QLaAtsC3ALdAtkC3QLcAt4C3QLaAtkC3gLfAt0C3QLfAtUC4ALQAtIC4QLVAtAC0gLPAuACzQLgAs8C4QLQAuAC1QLhAt0C4QLiAt0C2gLdAuMC4wLkAtoC5ALlAtsC2wLaAuQC5gLnAugC5gLpAucC6QLqAucC6wLnAuoC5gLoAuIC7ALmAuIC5wLiAugC7ALiAu0C5wLuAuIC7gLnAu8C8ALiAu4C7gLxAvAC6wLvAucC6gLyAusC7wLzAu4C7wL0AvMC9ALvAusC9QL2AvcC9wL4AvUC9QL4AvkC9QL6AvQC9AL6AvMC+wLzAvwC8wL9AvwC+wL8Av0C/gL/AvsCAAMBAwIDAgMDAwQDBAMFAwIDBgMAAwUDAAMGAwcDAgMFAwADCAP+AgED8wL7Av8C/gLzAv8CCAPzAv4C8wIIAwkDCgPuAvMCCQMKA/MC7gIKAwsDDAMLAwoD4gLwAt0C4gLhAu0CDQPsAu0C7AIOAw8DDwMQA+wCEAMRA+wCEgMQAxMDEQMSAxQDFQMUAxIDEgMWAxUDFwMVAxYDGAMXAxYDFgMZAxgDGgMYAxkDGwMaAxkDHAMbAxkDHQMYAxoDGwMdAxoDHgMUAxUDHAMfAxsDHQMbAx8DHQPmAhEDIAPmAh0DIQPmAiADIQPpAuYCIgPpAiED6gLpAiIDIwPqAiID8gIjAyQDJAMlA/ICJgMnAyUDKAMlAyQDKQMqAysDLAMtAy4DLAMuAy8DMAMxAy8DMgMwAy8DMwMyAy8DNAMzAy8DNQM0Ay8DNQM2AzcDNgM4AzcDOQM3AzgDOAM6AzkDOQM7AzwDPAM7Az0DPgM9AzsDOgM7AzkDPwM7AzoDOwM/A0ADQAM+AzsDPgNAA0EDQgNBA0ADQgNDA0EDRANBA0MDQwNFA0QDRQNDA0YDQgNGA0MDQgNHA0YDRwNCAx0DSANHAx0DSANJA0oDSQMfAxwDSQNIAx0DSQMdAx8DIAMdA0IDIANAAyEDQANLAyEDIANCA0AD7QLhAuAC4AJMA+0CTANNA+0C7QJNA04DTwNQA00DUANPA1EDTwNSA1EDUQNTA1ADTwNNA1QDVQNUA00DVgNVA00DVgNMA1cDWANXA0wDTANWA00DWQNaA1sDXANdA14DXwNeA10DXANgA2EDXgPIAmIDYgNjA14DYwNgA14DXANeA2ADXgNfA1oDTANZA1gDTANeA1kDWgNZA14D4AJeA0wDzQJeA+ACzQLMAl4DUANOA00DUwNkA1ADZANlA1ADZQNmA1ADZgNnA1ADaANnA2kDZwNoA1ADagNoA2sDagNsA20DbANuA20DagNtA1ADbgNvA20DcANtA28DcQNtA3ADcgNtA3EDcwN0A3UDdgN3A3UDdwN2A3gDdwN4A3kDegN7A3kDewN6A3wDdwN5A3sDewN9A3cDfQN7A3wDfgN3A38DdwN+A4ADgQN3A4ADdwOBA4IDdwOCA4MDdwODA4QDhAOFA3cDdwOFA4YDhwMPA4gDDwOHA4kDiAMPA4YDigOLA4kDiwOKA4wDDwOJA4sDiwOMA40DjgOPA40DjwOQA40DkAOPA5EDkgOQA5MDkwOQA5EDkAOSA5QDkAOUA5UDlQOWA5ADlgOVA5cDlgOXA5gDlgOYA5kDmgObA5kDkAOWA5wDjQOQA5wDDwOLA40DdwOdA38DfQOdA3cDcwN1A3cDbQNyA3MDdwOeA3MDDwN3A4YDdwMPAw4DDwONA5wDDwOcA58DEAMPA6ADoAMPA6EDnwOhAw8DUANoA2oDUAOeA04DngNQA20D7QKiAw0DTgOiA+0CogNOA54DowPsAg0D7AKjAw4DowMNA6ID1AKkA9EC1AKlA6YDpgOkA9QCpAOmA6cDpwOmA6gDpwOpA6QD0QKkA6oD8QLuAgsDqwPwAqwDrAOtA64DrwOtA6wDqwOsA64DsAOxA68DsQOwA7IDsgOzA7QDswOyA7UDtgOzA7UDsgO3A7UDtQO4A7YDuQO2A7gDugO5A7gDuAO7A7oDvAO6A7sDuAO9A7sDvgO7A70DvwO+A70DvQPAA78DwQO/A8ADwAMMA8EDwgPDA8EDDAPCA8EDCQPEA8IDCQMIA8QDwgMKAwkDwgMMAwoDDAPAAwsDCwPAA/ECtwO9A7gDvQO3A8ADtwO4A7UDtwOyA7ADrAOwA68D8QLAA/ACtwPwAsADsAPwArcDrAPwArAD3QLwAuMCyAJeA8sCzALLAl4D8wL6Av0CngNtA3MDowOiA54DngN3Aw4DowOeAw4DIwMrAyQDKwMjAykDxQMpA8YDxQPGA8cDNgMtA8cDNgM1Ay8DNgMuAy0DLgM2Ay8DEQPmAuwCEgMRAxADOgM4A0sDPwM6A0sDQAM/A0sDNgPHA8gDyAPHA8YDyANLAzYDNgNLAzgDIQPIA8YDyAMhA0sDxgMiAyEDxgMjAyID6gIjA/ICIwPGAykDJgMlAygDswO2A7QDyQO0A7YDygPJA7wDvAPLA8oDywPMA8oDzAPNA8oDzQPOA8oDzwPKA84DzgPQA88D0APRA88D0gPTA9QD1QPTA9ID1gPXA9QD1gPUA9gD2QPWA9gD2gPYA9QDnAPbA9oDnAPaA58D2APaA9sD3APYA9sDmQObA90D3QOcA5kDlgOZA5wDnAPdA94DnAPeA9sD3wOfA9oD4AOfA98D3wPhA+AD3wPiA+ED4QPjA+AD4APjA6ED4AOhA58D5APjA+ED4wPkAxMDPQPiA+UDPQPmA+ID5wPoA+YD4gPpA+ED6QPiA+YD5gPoA+kD6APnA+oD6APrA+kD6gPrA+gD6wPsA+kD6gPsA+sD7APtA+kD7QPuA+kD4QPpA+4D4QPuA+QDEwPvA/ADoAOhA+MD4wMQA6ADEAPjAxMDEgMTA/AD7wMTA+QD8QPkA+4D7gPtA/ID1APTA9oD0wPVA/MD9APzA/UD8wP0A9MD9gP3A/gD+APwA/YD8AP4AxIDHgMRAxQDzgLPAtIC+QPSAtEC0gL5A84C0QKqA/kDqgP6A/kDwwLFAsYCxgLFAvsDxQL8A/sD+wP8A/0DwwLHAv4D/wPGAvsD/wMABMYC+wMABP8D/AMBBAIEAwQEBAUEBgQHBAgEBAQIBAcECAQJBAYECQQIBAoEBAQKBAgECwQMBAoEDAQLBA0ECgQEBAsEDQQLBA4EDgQPBA0EEAQPBBEEDgQRBA8EEgQTBBQEEwQSBBUEFQQWBBMEFQQXBBYEFwQVBBgEGAQZBBcEGgQbBBwEHQQeBB8EGgQfBB4EHwQaBBwEHQQfBBwEIAQdBBwEAAMhBCIEAAMHAyEECAMBAwADxAMIAyMEIwQIAwADIwQAAyIEIwQgBMQDJATEAyAEJQQmBCQEJAQnBCUEJAQgBCcEJwQgBBwEGwQnBBwEuwOqA6QDpAMoBLsD0AO7AygEpAOpAygE0QMoBKkDqQOnA9ED0AMoBNEDuwO+A6oDvwMpBCoEvwPBAykEKQTBA8MDKwQpBMMDvwMqBL4DwwPCA8QDxAMkBMMDJAQmBMMDwwMmBCsEKQQrBCoEvgMqBCwE+gMsBBQEDgTOAvkDDgTFAs4CxQIOBAsE+QMRBA4EEQT5AxQE+gMUBPkDLAQSBBQEEgQsBCoEKgQVBBIEFQQqBCsELQQrBCYELQQYBCsEKwQYBBUELgQtBCYEBATFAgsELwQBBPwDxQIvBPwDLwTFAjAEAwQwBMUCxQIEBAME+gO+AywEqgO+A/oDpwOoA9ED9ALrAvIC9QL0AvYC9gL0AjEEMgQxBPQCMwQyBPQCJQM0BDUEJQM2BDcEJQM3BDQEOAQlAzUE8gIlAzgEOAQzBPIC9ALyAjMEOQTHAsYCxgIABDkEwwL+A8QCzALEAv4D/gM6BMwCOgQ7BMwCywLMAjsEyQLLAjsEygLJAjsEyALKAjsEYgPIAjsEOwRfA2IDYwNiA18DYANjA18DYQNgA18DXANhA18DXQNcA18DWwNaA18DWQNbA18DWQM8BFgDVwNYAzwEVgNXAzwEPAQ9BFYDVQNWAz0EVANVAz0ETwNUAz0EUgNPAz0EPQQ+BFIDUQNSAz4EUwNRAz4EZANTAz4EZQNkAz4EPgQ/BGUDZgNlAz8EZwNmAz8EaQNnAz8EaANpAz8EawNoAz8EagNrAz8EbANqAz8EbgNsAz8EPwRABG4DbwNuA0AEQARBBG8DcANvA0EEcQNwA0EEcgNxA0EEcwNyA0EEdANzA0EEdQN0A0EEdgN1A0EEQQRCBHYDeAN2A0IEQgRDBHgDeQN4A0MEegN5A0MEfAN6A0MEfQN8A0MEnQN9A0MEfwOdA0MEQwREBH8DfgN/A0QEgAN+A0QEgQOAA0QERARFBIEDggOBA0UEgwOCA0UEhAODA0UEhQOEA0UEhgOFA0UEiAOGA0UEhwOIA0UEiQOHA0UERQRGBIkD5AJHBOUCSARHBOQCRwRIBEkE5QJHBEkESQTbAuUCSgRJBEgESASrA0oEqwOuA0oErgOtA0oE8ALkAuMCqwPkAvAC5AKrA0gEuwPQA84DuwPOA80DzQPMA7sDuwPMA8sDywO8A7sDuQO6A7wDvAPJA7kDtgO5A8kDIQQHA0sEBwMGA0sEBgMFA0sETARLBAUDBQMEA0wEBAMDA0wEAwMCA0wEAQNMBAIDAQP+Ak0E/gL7Ak0E+wL9Ak0ETgRNBP0C/QL6Ak4E9QJOBPoCTwT1AvkC+QL4Ak8EUARPBPgC+AL3AlAE9wL2AlAE9gIxBFAEMQQyBFAENgRQBDIEMgQzBDYEMwQ4BDYEOAQ1BDYENQQ0BDYENAQ3BDYENgQlA1EEJQMnA1EEJwMmA1EEJgMoA1EEJANRBCgDJAMrA1IEKwMqA1IEKgMpA1IExQNSBCkDLQPFA8cDUwQsAy8DLwMxA1MEMQMwA1MEMAMyA1MEMgMzA1MEMwM0A1MEVARTBDQDNAM1A1QEVQRUBDUDVQRWBFcEWARXBFYEVgRZBFgEWQRaBFgEWwRYBFoEWgRcBFsEXARdBFsEXQReBFsEXwRbBF4EXgRgBF8EYQRfBGAEYARiBGEEYgRjBGEEIgQhBEsEIwQiBEsEIwRkBCAEHQQgBGQEHgQdBGQEZARlBB4EGgQeBGUEGwQaBGUEJwQbBGUEJQQnBGUEJgQlBGUEJgQtBC4EGAQtBBkEOQM8A2YENwM5A14EZgReBDkDNwNnBDUDNQNnBFUEVgRVBGcEVgRaBFkEYgRgBF4EaARjBGIEaQRjBGgEagRpBGsEawRpBGgEawRsBGoEbQRqBGwEbARuBG0EbgRvBHAEcQRwBG8EbwRyBHEEcwRxBHIEcwRyBHQEdQR0BHIEcgR2BHUEdwR1BHYEeAR3BHYEeQR2BNMD0wN6BHkE0wN7BHoEewTTA3wEfQTfA34EfgRsBH0EPAPlA30E5QPfA30E3wPlA+ID5QM8Az0DcgTTA3YE9AN8BNMD0wNvBNoDbwTTA3IE3wPaA28EbwR+BN8DfQRsBDwDbARrBDwDbAR+BG4EbwRuBH4EawRoBDwDZgQ8A2gEYgReBGgEXgRmBGgENwNWBGcEXgRdBDcDVgQ3A10EXARWBF0EVgRcBFoE2QPYA9wD3APbA94D1gPZA38EfwSABNYD1wPWA4AEgQTeA90D3QObA4EEmwOaA4EEkQOBBJoDmgOZA5EDmQOYA5EDmAOXA5EDlwOVA5EDlQOUA5EDlAOSA5EDkgOTA5EDkQOPA4IEjwOOA4IEjQOCBI4DjQOMA0YEjAOKA0YEigOJA0YEEQMeAx0DPgPmAz0DgwQ+A0EDQQNEA4MEgwSEBD4DhQQ+A4QEhQSGBOcD5wM+A4UE5gM+A+cDHQMeAxgDGAMeAxcDHgMVAxcDFAMVAx4DHgMVAxQDFgSHBBMEFAQTBIcEhwSIBBQEEQQUBIgEEAQRBIgEDAQNBA8EDASJBAoECQQKBIkEBAQHBAYEBQQEBAYEAwQFBAYEBgSKBAMEMAQDBIoELwQwBIoEigSRAi8EAQQvBJECAgQBBJEC/AMCBJEC/QP8A5EC+wP9A5ECkQI5BPsDAAT7AzkE1gLXAtgC2AKLBNYC2ALVAkkE1ALWAosE1QLfAkkEpQPUAosE3wLeAkkEpgOlA4sE3gLcAkkE3ALZAkkE2wJJBNkCqAPPA9EDsQOyA7QDsQNKBK8DrQOvA0oEYwRpBGEEcARtBG4EcQRzBIwEdASMBHMEdAR1BI0EdwSNBHUEeAR2BI4EdgR5BI4EeQR6BI4EjwSOBHoEegR7BI8EewR8BI8EfAT0A48EmwKPBPQD9AP1A5sC9QPzA5sC8wPVA5sC1QPSA5sC0gPUA5sCgASbAtQD1APXA4AE7wPkA+0D5APxA+0D7wMWA/AD9gPwAxYD8QPuA+0D9wP2AxYD7gPyA+0D+AP3AxYDEgP4AxYD7APqA5AE6gPnA5AERwNIA5EERgNHA5EESgORBEgDRQNGA5EESgNJAxkDRQOSBEQDSQMcAxkDgwREA5IEhASDBJIEhQSEBJIEhgSFBJIEhgSQBOcDkwSUBJUElgSXBJgEmQSYBJcEmgSZBJcElQSWBJgEmASTBJUEmwScBJ0EcAJxAp4EcAKeBJ8EoASfBJ4EoQSgBJ4EoASiBJ8EogSjBJ8EoAKeBHECpASeBKUEpgSlBJ4EngSgAqYEnwKmBKACoAJxAp8CnQKfAnECcQJwAp0CcAKfBJ0CnwSjBJ0CowSiBJ0CpwSVBKgElgSVBKcEpwSoBJYEqASXBJYEqQSqBJwEqwScBKoEnASsBJ0ErQSuBK8ErgSwBK8ErwSwBLEEsgSwBLMEtAS1BLMEtQSyBLMEtASzBLYEswSwBK4EtgSzBKQEpASzBLcEuAShBLcEngS3BKEEuQShBLgEoQS5BKAEmgRcAqAEugSgBLkEuwSgBLoEvAS7BLoEugS9BLwEvgSrBLsEvwSgBLsEuwSrBL8EvwSqBKAEqQSgBKoEmgSgBKkEqATABJcEwQSXBMAElwTBBMIEwwSXBMIElwTDBMQEXALFBKAEoATFBMYEmgSXBFwCxARcApcExwSiBKAExwSgBMgEoATGBMgEpAS3BJ4EtAS2BMkEygTLBMwEzAS0BMoEyQTKBLQEzQTMBMsEqgS/BKsEzgSrBL4EqwTPBJwEzwSrBNAEzgTQBKsE0QScBM8EnATRBNIE0gSsBJwEtATMBNMEtQS0BNMEzATNBNQEzQTLBNQEywTKBNQE1QTUBMoEygTJBNUEyQS2BNUEtgSkBNUEpQTVBKQEsASyBLUEsQSwBLUEtQTWBLEErwSxBNYE1gTXBK0ErQSvBNYEXAKdAscEogTHBJ0CxwTIBFwCyATGBFwCxgTFBFwCXALEBNgExATDBNgEwwTCBNgEwgTBBNgEwQTABNgElATYBMAEwASoBJQEqASVBJQEugS5BLgEvQS6BLgEuATZBL0EvAS9BNkEuwS8BNkE2gS4BLcEtwSzBNoE2QTbBLsEvgS7BNsE1wTaBLMEzgS+BNsEswSuBNcE0ATOBNsErgStBNcEzwTQBNsE2wSbBM8E0QTPBJsE0gTRBJsErATSBJsEnQSsBJsE3ATdBN4E3wTgBOEE4gTfBOEE4QTjBOIE5ATiBOME4wTlBOQE4gTkBOYE5wToBOYE6ATnBOkE4gTmBOgE6ATpBOoE6QTrBOoE3wToBN4E6gTeBOgE3wTiBOgE6gTrBOwE7QTuBO8E8ATuBO0E8QTyBPAE3ATwBPIE3ATuBPAE3gTqBNwE3ATsBO4E7ATcBOoE4wThBPME4wT0BOUE9QT2BOEE9QThBOAE9gT1BPcE8wThBPYE+AT3BPkE+AT2BPcE8wT2BPoE+gT7BPME8wT8BOME4wT8BP0E/AT+BP0E/gT/BAAFAAX9BP4E/QQABQEFAQUABf8E/QQBBQIFAwUCBQQFBAUFBQMF9ATjBAMF4wQCBQMF/QQCBeME9QTgBOEE9wT1BOEE4QT5BPcE7gTsBOsE7wTuBOsE5QT0BAMFAgUBBf8EBgX+BP8EAQUGBf8EBwUIBQkFCQUKBQcFCwUKBQkFBwUMBQ0FBwUKBQwFDgUMBQoFDAUPBQ0FDwUQBQ0FEAURBQ0FEgURBRAFEwUUBRUFDgUVBRQFCgUVBQ4FFQUWBRMFFwUYBRkFFQUXBRoFGwUaBRcFFwUZBRsFFgUVBRoFKwIWBRoFKwKUAhwFMAIcBZQCHAUwApQClAIdBRwFHgUcBR0FDAUOBRIFDwUMBRIFDwUSBRAFGAUKBQsFFQUKBRcFFwUKBRgFCwUJBRsFHwULBRsFGAUfBRsFGQUYBRsFGAULBR8FKwIgBSEFFgUrAiEFKwIiBSAFIwUkBSUFJQUmBSMFIwUiBSQFOQInBSMFKAUpBSoFKgUpBSsFLAUtBS4FLgUtBSsFLwUwBTEFMQUwBTIFMQUyBTMFLwUxBTMFLAUvBTMFNAU1BTYFNQU3BTYFNgU3BTgFNwU5BToFOQU7BToFPAU6BTsFOQU8BTsFOQU9BTwFPQU+BTwFPgU6BTwFOgU+BT8FNwU6BT8FQAU/BT4FQAVBBUIFQwVCBUEFQAVCBTcFPwVABTcFQgU4BTcFOAVCBUMFQwVBBUQFRQVDBUQFRgVDBUUFRQVHBUYFRgVHBUgFSAVJBUYFSQVKBUYFSwVGBUoFSwVMBU0FTgVNBUwFRgVLBU0FTQVPBUYFTQVOBVAFUAVPBU0FTwVRBUYFUQU4BUYFRgU4BUMFOAVRBTQFNAU2BTgFMwVSBSoFUwUqBVIFUQVUBTQFUwVSBVQFLAUzBS0FKgUrBS0FLQUzBSoFVAUjBVMFUwUjBScFKgVTBSgFUwVVBSgFVQVTBVYFJwVWBVMFIgUrAhwFIgUcBR4FHgVXBSIFVwUkBSIFUAUiBU8FUAUhBSIFTwUiBVEFIgUjBVEFUQUjBVQFIQUgBSIFEwUhBVAFIQUTBRYFEwVQBRQFWAVZBTMFWgVYBTMFUgUzBVkFMwUyBVoFWwVaBTIFMgUwBVsFVAVSBVwFXAVdBVQFNAVUBV0FNQU0BV0FNQVeBTcFOQU3BV4FXgU6BTkFOgU7BTkFOwVfBTkFYAVbBTAFJQUkBR0FJgUlBR0FJAVXBR0FHQVhBSYFIwUmBWEFVwUeBR0FOQIjBWEFJwU5AmEFYQViBScFVgUnBWIFVQVWBWIFKAVVBWIFKQUoBWIFKwUpBWIFYgVgBSsFLgUrBWAFLAUuBWAFLwUsBWAFMAUvBWAFUAVOBWMFTgVMBWMFZAVjBUwFFAVQBWMFTAVLBWQFSwVKBWQFSgVJBWQFZQVkBUkFSQVIBWUFFAUNBQ4FSAVHBWUFEgUOBQ0FRwVFBWUFEQUSBQ0FRQVEBWUFRAVBBWYFQQVABWYFQAU+BWYFZwVmBT4FXwVnBT4FPgU9BV8FPQU5BV8FaAVpBWoFawVqBWkFbAVpBW0FbAVtBW4FbAVvBWkFcAVpBW8FbwVxBXAFcAVxBXIFcAVyBWsFawVpBXAFcwVqBWsFagV0BWgFcgV1BXMFcwVrBXIFdgVzBXUFcwV3BXgFcwV4BXkFeQV6BXMFagVzBXoFdAV7BWgFewV8BWgFaAV8BX0FfQVpBWgFaQV9BW0FbQV9BX4FdwV/BXgFgAV/BXcFdwWBBYAFdwWCBYEFggV3BYMFhAWDBXcFhQWGBXYFdgWHBYUFhQWIBYkFigWJBYgFiAWLBYoFiwWMBY0FjgWMBYsFhwV2BYsFjgWLBXYFjwWOBXYFdQWPBXYFcwV2BXcFdgWEBXcFhAV2BYYFiwWIBYcFiAWFBYcFbwVsBW4FjgWPBXUFiwWJBYoFkAWRBbYCpgKQBbYCpwKmArYCkQWSBbYCkwW2ApIFlAWnArYClQWUBbYCtgKWBZUFlwWVBZYFkgWYBZMFmAWZBZMFmgWTBZkFmQWbBZoFmwWcBZoFnAWdBZoFnQWeBZoFngWfBZoFoAWaBZ8FnwWhBaAFoQWiBaAFogWjBaAFpAWgBaMFowWlBaQFpQWmBaQFpgWnBaQFqAWkBacFpwWpBagFqQWqBagFqgWrBagFrAWoBasFqwWtBawFrQWuBawFrgWvBawFsAWsBa8FrwWxBbAFsQWyBbAFsgWzBbAFswW0BbAFtQWwBbQFtAW2BbUFtgW3BbUFkAW4BZEFkgWRBbkFmwWZBZgFnAWYBZIFkAWmAqcCkAW6BbgFuwWRBbgFkgW5BZwFnAWbBZgFuQWdBZwFnQW5BZ4FuQWhBZ4FngWhBZ8FpwWqBakFqwWuBa0FswWxBa8FswWyBbEFvAW9Bb4FvwW+Bb0FvQXABb8FwAXBBb8FwgW/BcEFwQX5AcIF+QHDBcIFwwXEBcIFwwX5AcQFxAXFBcIFxQXGBcIFxgXHBcIFyAXCBccFyQXHBcYFxwXJBcgFyQXKBcgFygXLBcgFywXKBcwFywXMBcgFzQXIBcwFzAXOBc0FzgXMBbsFzgXPBc0FzwXQBc0F0AXRBc0FlgXNBdEF0QW4BZYFuAW6BZYFugWXBZYFlwW6BZUFlQW6BZAFlAWVBZAFkAWnApQFuwXPBc4FzAXKBbsFxQXBBcYFxQXEBfkBxQX5AcEFvAXSBb0FwAW9BdMFxgXBBckFwQXABckFyQXABcoFwAXTBcoF1AXKBdMFygXUBbsFrwXUBdMF0AXPBbsFuwXRBdAFkQW7BdQF0QW7BbgFuQWRBdQFuQXUBasFqwXUBa4F1AWvBa4FswWvBdMF0gXTBb0F0gW0BdMF0wW0BbMFtAW3BbYF0gW3BbQF0gXVBbcF1QXSBdYF1gXXBdUFowWiBaEFoQWlBaMFpQWnBaYFqwWqBacFqwWnBbkFuQWlBaEFuQWnBaUF0gW8Bb4FvgXYBdIF1gXSBdgF2AW1BdYF1wXWBbUF1QXXBbUFtwXVBbUF2QXaBdsF3AXZBdsF2wVYBNwFWgTcBVgEWARbBFoEXgRaBFsE3QXeBd8F4AXfBeEF4AXdBd8F4gXdBeAF4gXgBeEF4wXiBeQF4wXlBeYF5QXjBeQF5AXnBeUF6AXlBecF5QXoBekF6QXoBecF6gXpBecF6wXqBecF5gXrBecF5wXsBeYF7QXmBewF5gXqBesF5gXpBeoF5gXlBekF7QXuBe8F5gXtBfAF7wXwBe0F8AXxBeYF8QXyBeYF8gXzBeYF9AXmBfMF5gX0BeMF4wX1BeIF9QXjBfQF3QXiBfYF4gX1BfYF9wX2BfUF+AXdBfYF+QX6Bd0F3QX7BfkF+wXdBfgF/AX6BfkF3gXdBfoF3wXeBeEFOAHhBd4F3gX9BTgB/QX+BTgB/gX/BTgB/wX+Bf0FAAb/Bf0F/wUABjgBAAYBBjgBAQY2ATgBAQYzATYBAAYzAQEGMwEABgIGAgYABv0FAgYDBjMB+gUCBv0F/QXeBfoF9QUEBgUG9QUFBvcFBgYHBggG9gX3BQYGBgYIBvYFCAYHBgkGCQb2BQgGCgYLBgwGCgYNBrQAtAAOBgoGswAPBg4GCwYOBg8GDgYLBgoGCwYQBgwGEAYLBg8GEQYMBhAGEQYQBg8GEgYRBg8GEQYSBhMGFAYSBg8GFAYTBhIGDwYVBhQGFgYUBhUGFwYWBhUGFQYYBhcGGQYXBhgGGQYaBhsGGgYZBhgGGwYcBh0GHgYfBiAGIAYhBh4GHQYXBhsGGwYXBhkGFwYUBhYGFwYMBhQGFwYdBgwGFAYMBhMGEQYTBgwGCgYiBg0GDAYjBiIGDAYdBiQGHQYcBiEGDAYkBiMGCgYMBiIGIQYcBh4GMwEDBiUGMwE4ATYBAwYCBiUGJgYCBvoF+gX8BSYG/AX5BSYG+QX7BSYGJwYmBvsF+wX4BScG+AX2BScGKAYnBvYF9gUJBigG9QUpBgQG7AX1BfQFBQYEBikG9AXzBewF9wUFBikG8wXyBewFBgb3BSkGKQYqBgYGBwYGBioG8gXxBewFKgYIBgcG8QXwBewF8AXvBewFBwYoBgkG7wXuBewF7gXtBewFDga0ALMADQYiBisGIgYjBisGIwYkBisGJAYdBisGHQYhBiwGIQYgBiwGLQYsBiAGIAYfBi0GHwYeBi0GHAYtBh4GLgYvBjAGMQYyBi8GMgYxBjMGLwYyBjAGNAYwBjUGMAY2BjcGNgYwBjQGLgYwBjcGLwYuBjgGLwY5BjEGOQYzBjEGNwY6BjsGNwY8BjoGNwY9BjwGPgY8Bj0GNwY/Bj0GPwY3BjYGQAZBBkIGQQZABkMGQwZEBkEGRAZDBkUGRgZHBkUGRwZGBkgGSAZJBkcGSAZKBkkGSgZIBksGTAZLBkgGRQZNBkYGTQZFBkMGRgZNBkgGQwZABk0GTQZABkIGNgY0BkIGQgY0Bk0GNAZOBk0GTQZOBk8GTwZQBk0GUAZRBk0GUgZTBlQGUwZVBlQGVgZUBlUGVwZYBlYGWAZXBlkGWQZXBloGWwZAAkICQgJDAlsGXAZdBlkGQwJcBlsGXQZMBlkGTAZYBlkGVAZWBlgGTAZdBl4GQwJdBlwGXgZfBkwGVAZYBkwGUgZUBkwGTAZgBksGUgZMBlEGTAZIBk0GUQZMBk0GXwZeBmEGTAZfBmAGYAZfBmIGXwZhBmIGXgZBAmEGQQJeBl0GQQJdBkMCYwZkBmUGZgZlBmQGZwZoBmkGaQZqBmcGawYuBjcGNwZsBmsGbQZuBm8GbwZwBm0GcQZtBnAGcgZtBjcGcQZmBmgGcQZlBmYGNwY7BnIGcwY7BjoGOwZzBnIGdAZyBnUGcgZ0BnYGdgZtBnIGcQY3Bm0GcQZoBjcGZwZsBjcGZwY3BmgGOgY8BnMGdwZzBjwGPwY2BngGNgZCBngGQQZ4BkIGeAZ5Bj8GPQY/BnkGYgZhBnoGYAZiBnoGYQZBAnoGQQJ7BnoGSwZgBnoGSwZ8BkoGSQZKBnwGfAZ9BkkGRwZJBn0GRQZHBn0GRAZFBn0GPgY9BncGPAY+BncGfgZ/BoAGgQZ/Bn4GggaDBn8GgAZ/BoMGgwaEBoAGhQaGBoAGhwaABoYGiAaFBoAGhwaGBokGiQaKBocGiwaHBooGjAaLBooGiwaMBo0GjQaHBosGjAaOBo0GjwaNBo4GjgaQBo8GkQaPBpAGkgaPBpEGkgaNBo8GkgaTBo0GkwaSBpQGkwaHBo0GhwaTBpUGlgaXBpgGgAaYBpcGhwaZBpoGhwaVBpkGgAaHBpoGmgaYBoAGgAaXBn4GmwaBBn4GnAaBBpsGfgadBpsGngafBn4GfgafBqAGfgagBqEGogabBqMGmwadBqMGogakBpsGoQadBn4GpQamBoMCgwKnBqUGgwKSBqcGhwKSBoMCkgaHApQGqAanBpIGfwaBBqkGgQacBqoGfgaXBp4GiAaABqsGhAarBoAGhQaIBqsGhgaFBqsGiQaGBqsGigasBowGjgaMBqwGrAatBo4GkAaOBq0GkQaQBq0GkgaRBq0GkgauBqgGpwaoBq4GpQanBq4GpwalBq4GpQanBq4GpgalBq4GhAaDBq8GsAavBoMGcgZzBrEGdQZyBrEGsQZ0BnUGbgZtBnYGdgayBm4GbwZuBrIGcAZvBrIGcQZwBrIGZQZxBrIGsgazBmUGYwZlBrMGZAZjBrMGZgZkBrMGaAZmBrMGaQZoBrMGagZpBrMGZwZqBrMGswa0BmcGbAZnBrQGawZsBrQGLgZrBrQGOAYuBrQGLwY4BrQGOQYvBrQGtAa1BjkGMwY5BrUGUQZQBjUGUgZRBjUGUAZPBjUGUwZSBrYGVQZTBrYGtgZWAlUGVgZVBlYCVwZWBlYCWgZXBlYCWQZaBlYCXAZZBlYCWwZcBlYCQAJbBlYCTwZOBjUGTgY0BjUGNQYwBrUGMAYyBrUGMgYzBrUGewZBAnoGVQJ6BkECQQJDAlUCQwJCAlUCVgJVAkICQgJAAlYCggZ/BrcGtwawBoIGgwaCBrAGfwapBrcGqga3BqkGqQaBBqoGqgacBqQGnAabBqQGpAaiBrgGogajBrgGowadBrgGuQa4Bp0GnQahBrkGoQagBrkGuga5BqAGoAafBroGnwaeBroGlwa6Bp4GuwaXBpYGlgaYBrsGvAa7BpgGmAaaBrwGmgaZBrwGmQaVBrwGlQaTBrwGlAa8BpMGlAaHAokCgwKmBq4GgwKJAocCiAG9Br4Gvwa+Br0GvgaEAYgBigG9BogBiAGEAYYBgwG9BooBwAa9BoMBhwGJAYgBigGIAYkBdQFsAWsBagFxAXABagHBBnEBjgFnAWgBkAGOAcIGwgaRAZABkQHCBsMGxAaOAcUGjgHEBsIGxgbHBo4ByAbFBo4BxwbIBo4BjgHJBsYGyQaOAWgBygZoAWoBywYmAcwGJgEnAcwGzQbMBicBzQbLBswGywbOBiQBJAEmAcsGJAHOBs8G0AYkAc8GJAHQBtEGJAHRBtIGJAHSBtMG1AYkAdMGJAHVBpwB1AbVBiQB1QbWBpwB1wacAdYGvQbXBtgG2AbZBr0GvQacAdcGfQGcAcAGggHABoMBwAacAb0G2ga/Br0GvwbaBtsGvga/BtwG3AbdBr4G3gbfBr0G4AbhBuIG4AbaBuEG2gbgBuMG2gbjBuQG5AblBtoG5gbbBuUG2wbmBucG5wboBtsG6QbqBusG6QbsBu0G7gbtBuwG7wbuBuwG7AboBu8G8AbsBukG8QbhBtoG2wbaBuUG2wboBuwGvQbxBtoG8Qa9Bt8GvQbZBt4G8gbzBtwG3Aa/BvIGvwbbBvIG7AbyBtsGvgZ2AXgBdgG+BncB9Aa+BvUGvgb0BncB9AZ1AXcBbAF1AW8B9AZvAXUBbgFtAcoGygZ0AW4BdAHKBnMBbQFvAfQG9QbcBvMG3Ab1Bt0GvgbdBvUG9Ab1BvMG9AbKBm0Bygb0BvIGcwHKBnAB8wbyBvQGygbyBvAG9gbKBvAG8AbyBuwGeAGFAb4GvgaFAYQB9wbRBtAG+AbQBvkG0AbPBvkGzgb6Bs8G+QbPBvoG9gb7BsoGygb7BvwG/QZoAcoGaAH9Bv4Gygb8Bv0G/wZoAf4GaAH/BgAHyQZoAQAHcAHKBmoB6wbwBukG+Qb6BgEH+gbOBgEH+QbQBvgGzQYBB84GzgbLBs0G0AYCB/cG6AbnBgMH5wbmBgMHBAcDB+YG5gblBgQH5QbkBgQH5AbjBgQHBQcEB+MG4wbgBgUHAwcGB+gG7wboBgYH4AbiBgUH7gbvBgYH7QbuBgYHBgcHB+0G6QbtBgcHBwcIB+kG6gbpBggHCQfxBt8G3wbeBgkH8QYKB+EG4gbhBgoHCgcFB+IG3gbZBgkH2QbYBgkHCwcJB9gG2AbXBgsH1wbWBgsH1gbVBgsHnQGcAX0BfQHABp0BwAaCAZ0BngGdAYIBggGDAZ4BigGeAYMBhwGKAYkBnwGIAYYBhgGEAZ8BhQGfAYQBhQF4AaABeAF2AaEBogGhAXYBdgF3AaIBdwF1AaMBdQFrAaQBawFsAaQBbAFvAaQBbQGkAW8BcwFtAW4BbgF0AXMBcwFwAaUBcAFxAaUBcQHBBqUBpgGlAcEGwQZqAaYBDAemAWoBagFoAQwHpwEMB2gBJwEmAZoBzQYnAZoBnAEmASQBDQfDBsQGwgbEBsMGkQHDBpIBkgGpAZEBkAGRAakBqQGoAZABjgGQAagBZwGOAagBqAGnAWcBaAFnAacB1QbUBgsHDgcLB9QG1AbTBg4H0wbSBg4H0gbRBg4HAgcOB9EG0Qb3BgIHxAbFBg0HDwcNB8UGxQbIBg8HyAbHBg8HxwbGBg8HEAcPB8YG/Ab7BhEH/Qb8BhEHEQcSB/0G/gb9BhIH/wb+BhIHAAf/BhIHyQYABxIHxgbJBhIHEgcQB8YG9gbwBhMH8AbrBhMHEwcRB/YG+wb2BhEHCAcTB+sG6wbqBggHFAcVBxYHFAcXBxUHFAcYBxcHFQcZBxoHGgcZB2QEGQcbB2QEGgQeBBsHLQRlBBUHLQQlBGUEJgQlBC4ELQQXBxgEFwctBBUHGQcVB2UEGQdlBBoEGwcZBxoEJQQtBC4EHAfbBdoFHQceBx8HHwcgBx0HHwchByAHHwdiBGMEYgQfB2AE2gVaBBwHWgTaBdkF2QXcBVoEYAQfBx4HYAQeBxwHWgRgBBwHYARaBF4EGAQXByIHIgcZBBgEFwcYByIHIwciBxgHGAcUByMHFAcWByMHFQcaB2QEZAQjBxUHFgcVByMHLQQYBBkELQQmBC4EJgRlBCUEHgQaBGUEZQRkBB4EGwceBGQEYQQkB2MEHwdjBCQHIQcfByQHIAchByQHHQcgByQHHgcdByQHHAceByQH2wUcByQHYwRiBGEEYgRgBGEEXwRhBGAEYAReBF8EWwRfBF4E+AL3AiUHJQcmB/gCJgcnB/gCJwcoB/gCJgclBykHKQcnByYHJwcpByoHJwcqBysHLActBy4HLwctBzAHLgctBy8HMAcxBy8HLwcxBy4HMAcyBzEHMwcyBzAHNAcnAyYDNAcyBzMHNQcyBzQHKwcsBycHNgcnBywHNgcsBy4HMgc3By4HMgc1BzgHNAcmAzUHMgcuBzEHOQc6BygHOwcoBzoHKAc8BzkHPAcoBz0HJwc9BygHLgc+BzYHJwc/B0AHJwdABz0HLgdBBz4HLgdCB0EHQwdCBy4HRAdDBy4HRQdEBy4HRgc3BzIHRgdHB0gHSQdIB0cHRwdGBzIHSgdHBzIHRwdKB0kHSwdJB0oHSgdMB0sHTQdLB0wHTAdOB00HTAc4B04HTwdNB04HOAc1B04HTgc1B08HUAc6BzkHUQc7B1AHUgdRB1AHUAc5BzwHUAc8B1IHPAc9B1IHUwdSBz0HVAdTBz0HPQdAB1QHVQdUB0AHMgc4B0wHTAdKBzIHNwdFBy4HOgdQBzsHVgdXBycHPwcnB1cHVwdVBz8HQAc/B1UHWAdWBycHWQdYBycHJwc2B1kHWgdZBzYHWwdaBzYHNgc+B1sHXAdbBz4HPgdBB1wHXQdcB0EHQQdCB10HQgdDB10HXgddB0MHQwdEB14HXwdeB0QHYAdfB0QHRAdFB2AHYQdgB0UHRQc3B2EHYgdhBzcHYwdiBzcHZAdjBzcHNwdGB2QHSAdkB0YH9wL4AigHKAdQBPcCJQf3AlAEKQclB1AEKgcpB1AEUARlByoHKwcqB2UHLAcrB2UHZQdmBywHLQcsB2YHMActB2YHZgdnBzAHMwcwB2cHNAczB2cHJwM0B2cHJgMnA2cHZwdRBCYDNQcmA1EEUQRPBzUHaAdpB2oHawdsB20HawduB18DbgdvB3AHbwdXA3EHVANVA1cDTwNyB1IDcwd0B3IHawNoA3UHdQdqA2sDbANrA2oDbANqA3UHbAN2B28Ddwd4B3YHdgd5B3cHegd7B3wHewd4A3wHfAN9B3gDfAN6A30HfQN8A34HfgedA30DfweAB34HgAd/B34DgQeCB34DggeBB4MHgweEB4IHhQODB4YDgweBB4YDiAOGA4cDhwOGA4EHhwOBB4oDgQeFB4oDhQeBB4YHhweGB4EHkQOHB4gHiQeKB4gHiweMB40HiweNB44HjQePB44HjweNB5AHkQeSB5MHlAeVB5YHageWB20HageXB2gHmAeXB2oHbQeWB5kHlgeVB5kHbQeZB24HbQeYB2oHbQeaB5gHbQduB2sHbwdUA1cDVANyB08DVANzB3IHdQdnA3MHcwdUA28HcwdvB5kHdQdzB5kHbAN1B5kHdgdsA5kHmQebB3YHeQd2B5sHewd6B3kHewd/B3gDfwd7B3kHfwd+B3wDfgN/B4EHhweBB38HnAedB38HnQecB54HnQefB38HfweIB4cHnweIB38HoAeJB6EHogegB6EHowehB6QHoQeJB6QHiAefB4kHiQefB6QHkweUB5EHkQelB5IHkAeSB6UHlAeWB5EHjweQB6UHjgePB6UHiweOB6UHjAeLB6UHpQemB4wHpweRB5YHnAeMB6YHngecB6YHlgdqB6cHnQeeB6YHnwedB6YHpgeoB58HpAefB6gHowekB6gHagdpB6cHmweQB40HkAebB5IHkgebB5kHmQeTB5IHmQeUB5MHmQeVB5QHbwduB5kHmweNB38HjQecB38HnAeNB4wHfwd8A3gDeQebB38HawNsA0AEaANrA0AEbANvA0AEQQRABG8DdQdoA0AEQAQ+BHUHZwN1Bz4EbwN2B0EEeAdBBHYHcwdnAz4EeAd3B3oHdwd5B3oHdAdzBz4Ecgd0Bz4EUgNyBz4ETwNSAz4Eegd8B0IEPgQ9BE8DVANPAz0EfAd4A0IEQwRCBHgDVQNUAz0EfQdDBHgDVwNVAz0EPQQ8BFcDcQdXAzwEegN8A30HbwdxBzwEfAN9A30HRAR9B30DcAdvBzwEfQOdA0QEbgdwBzwEnQN+B0QEXwNuBzwEfgeAB0QEawdfAzwEgAd+A0QEfgOCB0QEbAdrBzwEbQdsBzwEggeEB0QERQREBIQHPASnB20HhAeDB0UEmgdtB6cHgweFA0UEmAeaB6cHhQOGA0UElweYB6cHhgOIA0UEiAOHA0UERgRFBIcDhwOKA0YEigOFB0YEhQeGB0YEhgeHB0YEqQdGBIcHhweRA6kHkQOIB6kHaAeXB6cHaQdoB6cHoQejB6gHogehB6gHoAeiB6gHqAepB6AHiQegB6kHigeJB6kHiAeKB6kHqgeYBJYEqwesB5sEmwStB6sHrgerB60HrweuB60HsAevB60HsAexB68HsgewB60HrQezB7IHtAeyB7MHtQe0B7MHtge1B7MHswe3B7YHuAe2B7cHuQe4B7cHuge5B7cHuwe6B7cHtwe8B7sHvQepBJoEsge1B7YHtAe1B7IHtge4B7IHugexB7kHsQe6B7sHuQexB7gHsge4B7AHsAe4B7EHrwexB64HqweuB7EHsQesB6sHrAexB74HqQS+B7EHnQS+B6kEmgSpBL8HwAeWBMEHwAfBB7sHvwe7B8EHvwexB7sHsQe/B6kErAe+B5sEwge9B5oEmgS/B8IHnQSpBJwEvwfBB8IHwwfCB8EHmATDB8EHwQeWBJgEvgedBJwEnASbBL4HwAe7B7wHvAeqB8AHlgTAB6oHxAfFB8YHxgfHB8QHxQfIB8YHyAfFB8QHxwfGB8kHxAfJB8gHyAfJB8YHyQfEB8cHygfLB8wHywfNB8wHzgfMB80HzwfOB80H0AfKB8wH0QfSB9MH1AfRB9MH1QfUB9MH9wTWB9cH1gfOB88HzgfWB9gH2AfMB84H2AfZB9oH2wfaB9wH2gfZB9wH2Af3BNkH9wTYB9YH1wfWB90HzwfdB9YH1wfdB94H3gfdB98H3gfgB9cH3gffB+EH4QfiB94H4gfhB+MH5AfjB+EH4wfkB+UH5gfbB9wH8ATcBOwE7gTwBOwE5wfsBN4E3ATeBOwE5wfjB+wE7ATjB+4E7wTwBO4E6AfwBO8E8AToB+kH6QfqB/AE3ATwBOoH6gfrB9wE3gTcBOsH6wfsB+0H6wfuB+wH7gfvB+wH7QfeBOsH3gTtB+cH7QfwB+cH5wfgB+IH4AfnB/AH7AfcB/AH8AftB+wH7wfxB+wH8QfyB/MH7wf0B/EH8gfxB/QH9Af1B/IH9gf0B+8H9Af3B/UH4AfwB/cE4Af3BNcH3AfsB/gH8Qf4B+wH9wTwB9wH3AfZB/cE+QfuB+sH9gfvB+4H9gfuB/kH0wf2B/kH6wfqB/kH+Qf6B9MH0wf4B/EH8Qf2B9MH0wfSB9AH0wfcB/gH0wfQB8wHzAf7B9MH+wfcB9MH/AfcB/sHzAfYB/sH/Af7B9gH2AfaB/wH3gfiB+AH5wfiB+MH7gTjB+8E/QfcB/wH8QfzB/4H/wf2B/4H/gf2B/EH3Af9B+YH9gf/B/cH9gf3B/QH5QcACOMH7wTjBwAI6AfvBAAI6gfpB+gH+gf5B+oH0wf6B+oH6gfVB9MH5gcBCNsH2gfbBwEIWAVaBTMFMgUzBVoFWgUCCDIFVAUDCDUFBAg1BQUIMwUyBQYIBggzBQcIBwgzBQYIBwgICDMFAwgJCAgICAgKCAMICwgHCDMFCwgzBQYICwgGCAwIBwgLCAwIBwgMCAgICAgMCAoIAggNCAwIDAgGCAIIBggyBQIINQUOCDcFDgg1BQQIDwgOCAQIBAgQCA8IEAgECBEIEggRCAQIEwgSCAQIEggTCBQIEQgSCBQIFAhfBREIEwgVCBQIFQgTCAQIFQgFCBQIBAgFCBUIBQgWCBQIFggXCBQIFwgWCBgIGAgWCAUIFwgZCBQIGggUCBkIGQgbCBoIGwgcCBoIHAgdCBoIHQgeCBoIHggfCBoIHwggCBoIIQggCB8IIAgiCBoIIggjCBoIIwgkCBoIJQgaCCQIIgggCCQIJggnCCQIJAgnCCUIJwgoCCUIKAgpCCUIKAgqCCkIDQglCCkIKQgKCA0ICggMCA0IKAgnCCoIJwgmCCoIGwgZCCYIKggmCBkIKggZCAoIKQgqCAoICggYCAMIAwgYCDUFBQg1BRgIGwgdCBwIHQgbCCsIKwgeCB0IGwgmCCsIKwgfCB4IHwgrCCEIIQgrCCAIJAggCCsIJggkCCsIGQgXCBgIGAgKCBkIOQU3BQ4IDggPCF8FDwgQCF8FEAgRCF8FIwgiCCQIVAUsCAMIXgU1BTcFCQgDCCwICAgJCCwILAhZBQgINwU5BV4FOwVeBTkFMwUICFkFXwU7BTkFOQUOCF8FWQVYBTMFLQguCC8ILwgwCC0ILwgxCDAIMAgyCC0IMwgyCDAILwgzCDAILwgwCDEIMwgvCC4IMggzCC4ILggtCDIINAg1CDYINgg3CDQINQg4CDYIOQg2CDgIOgg7CDwIPQg+CHgFPQg/CD4IPgg/CEAIPwhBCDYINwg2CEEIPwg9CEEIQQg9CDcIQgg3CD0IPQhDCEIIQwg9CEQIQghDCEUIeAVECD0IeAVGCEQIRAhGCEMIRQhDCEYIQAhHCEgIRwhACEkIaAV7BX0FSgh6BWgFSghoBWwFSwhKCGwFRghKCEsISwhFCEYIRgh4BXoFTAh6BXgFTQh6BUwITghPCE0ITwh6BU0IegVPCFAIUAhoBXoFUAh7BWgFewVQCH0FfQVQCFEIUQhSCH0FUghuBX0FaAV9BW4FbgVtBWgFbAVoBW0FbQVuBWwFegVKCEYIUwhNCFQIVAhVCFMIVQhWCFMIUwhOCE0ITQhXCFgIVAhNCFgITwhZCFAIWQhPCFoITwhOCFoIWghOCFMIWQhaCFsIOwg6CFsIWwhaCFMIeAVICE0ISAh4BT4IPghACEgIXAhdCFcIVwhNCFsIVwhbCFwIUwhcCFsIXgg7CFsIOQheCFsISAhbCE0INgg5CFsINghbCEgINghICF8INghACD8IQAg2CF8IWwg6CFkIWQhgCFAIYAhRCFAITAh4BU0IYQhiCGwFSwhsBWIIYghjCEsIYwhkCEsIZAhlCEsIRQhLCGUIbAVuBWEIXwhICEcIRwhmCF8IZwhYCFcIXQhnCFcIXQhcCFYIXAhTCFYIUghhCG4FZQhCCEUIUghRCGAIYAhZCGgIWQg6CGgIPAhoCDoIXwhJCEAIaQhqCGsIaghsCGsIbQhrCGwIbQhuCG8IbghwCG8IcAhxCG8IcQhwCHIIcAhuCHMIbghtCHQIbgh0CHMIcwh0CHUIdQh2CHMIcQhyCG8IcghwCHMIcghzCG8Icwh3CG8IeAhvCHcIdwjSBXgI0gV2CHgIdgh1CHgI0gV3CHYItQV4CHUIdQh0CLUFdAh5CLUFdAhtCHkIeQjVBbUFegh5CG0IeQh6CNUF1QV6CLUFewi1BXoIegi3BXsItwV8CHsItwV6CHwIfAh9CHsIfQh+CHsIfgh/CHsIgAh7CH8IfwiBCIAIggiBCH8IgQiDCIAIhAiACIMIgwiFCIQIhQiGCIQIhgiHCIQIhwiICIQIiQiECIgIiAiKCIkIigiLCIkIiwiMCIkIjAiNCIkIjQiOCIkIjgiPCIkIkAiJCI8IjwiRCJAIkQiSCJAIkgiTCJAIoAWQCJMIkwijBaAFowWUCKAFlAiVCKAFlgigBZUIlQiXCJYIlwiYCJYIlwiZCJgImAiaCJYImgidBZYInQWbCJYInQWaCJsImwicCJYInQiWCJwInAieCJ0IngifCJ0InwigCJ0InwihCKAIoAihCJ0IoQiiCJ0IogijCJ0IpAidCKMIowiZCKQImQilCKQIpgikCKUIpQinCKYIqAimCKcIqQiqCKgIqwioCKoIrAirCK0IrQiuCKwIrgivCKwIrwiwCKwIsAixCKwIsgisCLEIsQizCLIIswi0CLIItAi1CLIItQi0CLMItQi2CLIIswi2CLUItwiyCLYItgizCLcIuAi5CLoIuwhsCGoIbAi7CG0IuwhqCGkIaQi4CLsIvAi7CLgIvAiCCLsIuwh9CHwIuwh8CG0Iggi8CL0IeghtCHwIfgh9CLsIuwh/CH4Ifwi7CIIIggiDCIEIgwiCCIUIhgiFCIIIggiHCIYIhwiCCIgIigiCCIsIjAiLCIIIiAiCCIoIjQiMCIIIggiOCI0IkQiPCL4IkgiRCL4ImQijBZMImQiUCKMFlAiZCJUIlQiZCJcImQiaCJgImQifCJoImgifCJsImwieCJwImwifCJ4InwiiCKEIowiiCJ8InwiZCKMIqQioCKcIqQirCKoIsAivCL0IsQiwCL0IvQivCK4IvQiuCK0IqQinCKsIvQitCKsIvgirCKcIvQizCLEIqwi+CL0IpwilCL4ImQiTCKUIvgilCJMItwizCL0Ivwi3CLoIuAi6CLwIugi9CLwIugi3CL0IvgiCCL0Iggi+CI4Ijgi+CI8IkwiSCL4IaQjACMEIwghpCMEIaQjCCLgIcwh2CHcIwwjECMUIxAjDCGUAxAjGCMUIZgBlAMMIxAhlAGYAwwhjAGYAxgjECGgAZgBoAMQIxgjHCMUIYwBpAGYAxwjICMUIaABmAGkAyQjFCMgIyAjKCMkIywhoAGkAaQBuAMsIygjMCMkIbwDLCG4AzAjNCMkIbgDOCG8AzQjPCMkIzwjQCMkI0QhvAM4IVADRCM4I0AjSCMkIzgjTCFQA0wjOCFQAyQjSCNQI1AjVCMkI0gjQCNQIzwjUCNAI1AjPCM0I1gjNCMwIygjWCMwIxwjGCGgAxwhoANYI1ghoAMsIwgBUAM4IzggQAcIAwgAQAdcI2AjXCBAB2QjaCNsI1AjZCNUI2QjUCNoI2AjbCNoI2AjaCNQIzQjWCNQIyAjWCMoIxwjWCMgIbwDWCMsIbwDRCNYI1AjWCNcI1wjYCNQIwgDXCFQAVADWCNEI1ghUANcIJwAhANwI3QjcCCEA3AjdCCEAIQDuANwIFgHcCO4A7gDeCBYB3wgWAd4I4AjfCN4I4QjgCOII3gjiCOAI4wjhCOII4wjiCOQI4gjlCOQI5gjkCOUIJwDnCOUI5QjnCOYI5wjoCOYI6AjpCOYILQDmCOkI5ggtAL0BLQDqCL0B3Ai9AeoI6ggtAOkI6ggnANwI6gjpCOgIJwDoCOcIJwDqCOgIJwDuACEAJwDlCOIIJwDiCN4IJwDeCO4A6wjsCO0I7AjuCO0I7gjvCO0I8AjrCO0I7wjxCO0I8gjwCO0I8wjyCO0I8Qj0CO0I9QjtCPQI9gjzCO0I7QgVAfYI9wj2CBUB9Aj4CPUI+Qj3CBUB+Aj6CPUIzQD5CBUB+gj7CPUIFQHoAM0A+wj8CPUI/Aj9CPUIyQD+COgAyADJAOgA6AAUAcgA/wj1CP0I/QgACf8IAAkBCf8IAgnIABQBAQkDCf8IBAkCCRQBAwkFCf8IBgkECRQBBQkHCf8IFAEICQYJBwkJCf8IxwAGCQgJCQkKCf8ICwnHAAgJCgkMCf8IDAkNCf8IDgkLCQgJDQkPCf8IEAn/CA8JDwkRCRAJEgkOCQgJEQkTCRAJEwkUCRAJFAkVCRAJFQkWCRAJ+AAQCRYJFgkXCfgAFwkYCfgAHQH4ABkJGQkPAR0BDwEaCR0BGwn4ABgJGgkNAR0BHAEdAQ0B+AAbCRkJDQH0ABwB9AAcCRwBHAkdCRwBHQkeCRwBHwkcAR4JHgnzAB8JHgkgCfMA8wAhCR8JIgkfCSEJ8wAjCSEJIgkhCSMJIAkeCR0JHQkcCSAJGgkPARkJGwkYCRcJGQkbCRoJEwkWCRUJEwkVCRQJFgkTCREJDQkRCQ8JBwkKCQkJ/Aj7CPoI7wj4CPQI9AjxCO8I7wjuCPII7AjyCO4I7AjrCPAI8gjsCPAI7wjzCPYI8gjzCO8IAgkECSQJBAkGCSQJJQkGCccAJAkGCSUJJQnHAAsJDgkmCQsJJQkLCSYJDgknCSYJDgkSCScJKAknCRIJEgkpCSgJJwkoCSYJJQkmCSgJKgkoCSkJKgkrCSgJKQksCSoJLQkqCSwJKgktCS4JLwkwCTEJLwkxCS0JLQkyCS8JMwkvCTIJNAkzCTIJMgk1CTQJNgk0CTUJNwk2CTUJNQk4CTcJOQk3CTgJOQk6CTcJOwk5CTgJIAk8CTsJOwk9CSAJPgkgCT0JIgk+CT0JIgkjCT4J8wA+CSMJ8wAgCT4JPAkgCT8JPwk7CTwJPwk5CTsJOQk/CToJOgk/CUAJQAk3CToJQQk2CTcJNwlACUEJQQk0CTYJMwk0CUEJLwkzCUEJQQlCCS8JIAkcCfQAFwkWCRsJQwn0AA0B9ABDCSAJGgkbCQ0BGwlDCQ0BQAk/CUEJQwlBCT8JMAkvCUIJQglECTAJLQkxCTAJMAkuCS0JLgkwCUQJQQlECUIJQQlDCUQJPwkgCUMJLgkrCSoJKwkuCUQJKwklCSgJRAklCSsJJQlECSQJRAlDCSQJJAlDCRsJFgkNCRsJAwlFCRsJGwlFCSQJyQAkCUUJJAnIAAIJzQBFCfkI9wj5CEUJ6ABFCc0A7wj2CPcI/QgBCQAJRQkBCf0IAwkBCUUJBwkFCQMJCgkHCQwJDQkMCQcJGwkNCQcJGwkHCQMJyQBFCf4IJAnJAMgA6AD+CEUJ9wj4CO8I/AhFCf0I/Aj6CEUJ+gj3CEUJ+gj4CPcIEQkNCRYJRgnPB0cJSAlJCUoJ0QfUB0sJSAnUB9UHTAlLCdQHTAlNCUsJywfKB04JTAlOCcoHTglMCc8H3QfPB0YJTwlHCVAJSglRCUgJ1AdICVEJUQlMCdQHUQlQCUwJzwdQCUcJUAnPB0wJUglTCVQJVQlSCVQJUwlWCVQJVwlVCVQJWAlXCVQJ0wRZCQQCWglbCVwJWwldCVYJ0wQEAl4JWQlcCQQCXgkEAlwJXglfCWAJYQlfCV4JXwlhCWAJYQliCWAJYgljCWQJYwllCWQJZAllCWMJZQlkCWYJZQlmCWQJZwlkCWYJZgloCWcJaAlpCWcJaQlqCWcJaglrCWcJVAlnCWsJawlYCVQJWAlrCVcJUglVCVMJUwlVCVcJVwlWCVMJVglrCVsJVglXCWsJawlqCVsJWwlqCWkJYQlbCWkJaAlhCWkJYglkCWMJYglmCWQJZgliCWEJaAlmCWEJYQleCVsJXAlbCV4JNQhsCTQIbQluCTgIaAhvCXAJaAhxCW8JcglwCW8JbwlzCXIJcglzCXQJbwl1CXMJdgl1CW8JNwhCCHcJeAk3CGwJNwh5CWwJNwh3CXkJdwl6CXkJegl3CW4JbAl5CXoJNAhsCXoJNQg0CHoJegltCTUIbgltCXoJXghuCXcJdwk7CF4IOwh3CTwIewk8CHcJdwlxCXsJdwlvCXEJdglvCXcJfAl9CX4Jfgl/CXwJfQmACX4JfAmBCX0JgAmCCX4JggmDCX4JhAl+CYMJgwmFCYQJhgl8CX8JfwmxAoYJhQmHCYQJiAmGCbECiQmICbEChAmKCYsJigmMCYsJjQmJCbECjAmOCYsJjgmPCYsJjwmQCYsJkAmRCZIJkQmTCZIJlAmSCZMJkwmVCZQJlgmUCZUJlQmTCZQJlQmUCZcJlwmWCZUJmAmXCZQJlAmTCZgJkgmYCZMJkQmSCZMJmQmSCZEJkQmQCZkJjwmZCZAJigmOCYwJmgmKCYQJhAmHCZoJhwmFCZoJmgmFCZsJhQmDCZsJfQmCCYAJfAmcCYEJfQmBCZwJnAl8CYYJnAmGCYgJnQmeCZ8JjQmICYkJmwmcCYgJfQmcCYIJgwmCCZwJnAmbCYMJigmPCY4JmQmgCZIJmAmSCaAJmQmhCaAJlwmYCaAJlwmgCaEJlgmXCaIJoQmiCZcJlgmiCaMJogmkCaMJoQmkCaIJpAmlCaMJpQmmCaMJoQmlCaQJoQmmCaUJpgmhCacJpgmoCaMJqAmmCacJqQmjCagJqAmqCakJqgmrCakJqgmsCasJqQmtCQgFqwmtCakJCAWuAq4JrwmuCa4CCAWvCa4CrwkIBbAJsQmwCbIJsgmdCbMJnQmyCbQJngmdCYoJnQm0CYoJsAkIBbIJtAmyCQgFtQmKCbQJjQmeCYoJjQmbCYgJmwmNCZoJmgmNCYoJjwmKCZkJqwm0CQgFqwkIBa0JtQm0CawJtAmrCawJoQmZCbYJoQm3CacJtwmhCbYJuAmnCbcJtQmnCbgJpwm1CagJqgmoCbUJrAmqCbUJtwm1CbgJmQm3CbYJmQm1CbcJmQmKCbUJuQm6CbsJvAm9Cb4Jugm8CbsJvwnACb0JwQm5CcIJwwnACb8JvQnACb4JvgnECbwJwwnBCcAJuQnFCcIJuQm7CcUJwQnCCcAJuwnGCcUJuwm8CcYJvAnECcYJxQnHCcIJxQnGCccJwAnICb4JxAm+CckJvgnICcoJwgnHCcsJvgnKCckJwAnCCcwJwgnLCc0JxAnOCcYJxAnJCc4JwAnMCcgJwgnNCcwJyAnMCcoJxwnGCc8JxwnPCcsJxgnOCc8JygnQCckJzwnOCdEJyQnQCc4JzAnNCdIJywnTCc0JywnPCdMJzgnQCdEJzwnUCdMJzwnRCdQJ0AnVCdEJygnWCdAJzAnSCcoJ0QnVCdQJ0AnWCdUJygnSCdYJzQnTCdIJuQnBCcMJuQm8CboJuQm9CbwJuQm/Cb0JuQnDCb8J0gnTCdQJ0gnUCdUJ0gnVCdYJ1wnYCdkJ2gnXCdkJ2wncCd0J2gnZCd4J2wndCdoJ3wnbCdoJ4AnfCdoJ4QngCdoJ4QnaCd4J4gnhCd4J4wniCd4J5AnlCeYJ5wnoCekJ5AnmCeoJ5wnpCesJ7AnkCeoJ6gnnCesJ6gnrCe0J6gntCe4J6gnuCe8J7AnqCe8J7AnvCfAJ3gnZCewJ2QnkCewJ2QnYCeQJ2AnlCeQJ2AnXCeUJ1wnmCeUJ1wnaCeYJ2gnqCeYJ2gndCeoJ3QnnCeoJ3QnoCecJ3QnxCegJ3QncCfEJ8QncCegJ3AnpCegJ3AnbCekJ2wnrCekJ2wnyCesJ2wnfCfIJ8gntCesJ3wntCfIJ3wngCe0J4AnuCe0J4AnhCe4J4QniCe4J4gnvCe4J4gnjCe8J4wnwCe8J4wneCfAJ3gnsCfAJ8wn0CfUJ9gn3CfgJ+Qn6CfYJ9Qn7CfkJ+Qn2CfgJ8wn1CfkJ/AnzCfkJ/Qn8CfkJ/Qn5CfgJ/gn9CfgJ/wn+CfgJAAoBCgIKAwoECgUKBgoACgIKAgoDCgUKAgoFCgcKAgoHCggKBgoCCggKBgoICgkKBgoJCgoK+An3CQsK9wkGCgsK9wkACgYK9wn2CQAK9gkMCgAKDAoBCgAK9gn6CQwK+gkBCgwK+gn5CQEK+QkCCgEK+QkNCgIK+Qn7CQ0KDQr7CQIK+wkOCgIKDgoDCgIK+wn1CQ4K9QkDCg4K9Qn0CQMK9AkECgMK9AnzCQQK8wkPCgQKDwoFCgQK8wn8CQ8K/AkFCg8K/AkHCgUK/An9CQcK/QkICgcK/Qn+CQgK/gkJCggK/gn/CQkK/wkKCgkK/wn4CQoK+AkLCgoKCwoGCgoKEAoRChIKEAoSChMKFAoVChYKFwoYChQKGQoaChcKEAoTChkKFwoUChYKGQoXChYKGQoWChAKGwocCh0KHgobCh0KHwogCiEKIgojCiQKJQofCiEKIQomCicKJwoiCiQKJQohCicKJQonCiQKKAolCiQKJAoeCh0KHQooCiQKEgoRChsKEQocChsKEAopChEKEQopChwKKQodChwKKQoQCh0KHQoQCigKEAoqCigKKgolCigKEAoWCioKKgoWCiUKFgorCiUKKwofCiUKFgosCisKKwosCh8KLAogCh8KLAoVCiAKFgoVCiwKFQotCiAKLQohCiAKFQoUCi0KFAohCi0KFAomCiEKFAoYCiYKGAouCiYKGAoXCi4KLgonCiYKLgoXCicKFwoiCicKFwoaCiIKGgojCiIKGgokCiMKGgoZCiQKGQoTCiQKEwoeCiQKEwoSCh4KEgobCh4KLwowCjEKMQoyCi8KMwo0CjUKNQo2CjMKLwoyCjUKMgo2CjUKMQozCjIKMgozCjYKMQowCjMKMAo0CjMKMAovCjQKLwo1CjQKNwo4CjkKOQo6CjcKOwo8Cj0KPQo+CjsKNwo6Cj0KOgo+Cj0KOgo5Cj4KOQo7Cj4KOQo4CjsKOAo8CjsKOAo3CjwKNwo9CjwKPwpACkEKQQpCCj8KQwpECkUKRQpGCkMKPwpCCkUKQgpGCkUKQgpBCkYKQQpDCkYKQQpACkMKQApECkMKQAo/CkQKPwpFCkQKRwpICkkKSQpKCkcKSwpMCk0KTQpOCksKRwpKCk0KSgpOCk0KSgpJCk4KSQpLCk4KSQpICksKSApMCksKSApHCkwKRwpNCkwKTwpQClEKUQpSCk8KUwpUClUKVQpWClMKTwpSClUKUgpWClUKUgpRClYKUQpTClYKUQpQClMKUApUClMKUApPClQKTwpVClQKVwpYClkKWgpZClgKWwpcCl0KXgpdClwKWgpYCl0KXgpaCl0KXApZCloKXApaCl4KVwpZClwKWwpXClwKXQpYClcKXQpXClsKXwpgCmEKYgphCmAKYwpkCmUKZgplCmQKZgpiCmAKZgpgCmUKYQpiCmYKZAphCmYKXwphCmQKYwpfCmQKYApfCmMKZQpgCmMKZwpoCmkKagppCmgKawpsCm0KbgptCmwKagpoCm0KbgpqCm0KaQpqCm4KbAppCm4KZwppCmwKawpnCmwKaApnCmsKbQpoCmsKbwpwCnEKcgpzCm8KbwpxCnIKdAp1CnYKdgp3CngKeAp0CnYKbwpzCnYKcwp3CnYKcgp5CnMKcwp5CncKeQp4CncKcgpxCnkKcQp0CnkKeQp0CngKcQpwCnQKcAp1CnQKcApvCnUKbwp2CnUKegp7CnwKfQp+CnoKegp8Cn0KfwqACoEKgQqCCoMKgwp/CoEKegp+CoEKfgqCCoEKfQqECn4KfgqECoIKhAqDCoIKfQp8CoQKfAp/CoQKhAp/CoMKfAp7Cn8KewqACn8Kewp6CoAKegqBCoAKhQqGCocKiAqJCoUKhQqHCogKigqLCowKjAqNCo4KjgqKCowKhQqJCowKiQqNCowKiAqPCokKiQqPCo0KjwqOCo0KiAqHCo8KhwqKCo8KjwqKCo4KhwqGCooKhgqLCooKhgqFCosKhQqMCosKkAqRCpIKkwqUCpAKkAqSCpMKlQqWCpcKlwqYCpkKmQqVCpcKkAqUCpcKlAqYCpcKkwqaCpQKlAqaCpgKmgqZCpgKkwqSCpoKkgqVCpoKmgqVCpkKkgqRCpUKkQqWCpUKkQqQCpYKkAqXCpYKmwqcCp0KngqfCpsKmwqdCp4KoAqhCqIKogqjCqQKpAqgCqIKmwqfCqIKnwqjCqIKngqlCp8KnwqlCqMKpQqkCqMKngqdCqUKnQqgCqUKpQqgCqQKnQqcCqAKnAqhCqAKnAqbCqEKmwqiCqEKpgqnCqgKqQqqCqYKpgqoCqkKqwqsCq0KrQquCq8KrwqrCq0KpgqqCq0KqgquCq0KqQqwCqoKqgqwCq4KsAqvCq4KqQqoCrAKqAqrCrAKsAqrCq8KqAqnCqsKpwqsCqsKpwqmCqwKpgqtCqwKsQqyCrMKtAq1CrEKsQqzCrQKtgq3CrgKuAq5CroKugq2CrgKsQq1CrgKtQq5CrgKtAq7CrUKtQq7CrkKuwq6CrkKtAqzCrsKswq2CrsKuwq2CroKswqyCrYKsgq3CrYKsgqxCrcKsQq4CrcKvAq9Cr4Kvgq/CrwKwArBCsIKwgrDCsAKvAq/CsIKvwrDCsIKvwq+CsMKvgrACsMKvgq9CsAKvQrBCsAKvQq8CsEKvArCCsEKxArFCsYKxwrECsYKyArJCsoKyArKCssKyArLCswKxgrFCs0KzQrFCs4KxQrJCs4KzgrJCsgKxArPCsUKxQrPCskKzwrKCskKzwrQCsoKxArRCs8K0ArLCsoKxArHCtEKzwrRCtAK0QrSCtAK0ArSCssK0QrTCtIK0QrHCtMK0grMCssK0wrMCtIKxwrUCtMK0wrUCswKxwrVCtQKxwrGCtUK1ArWCswK1ArVCtYK1grICswKxgrNCtUK1QrNCtYKzQrOCtYK1grOCsgK1wrYCtkK1wrZCtoK2QrYCtsK2grcCt0K2grbCtwK2grZCtsK2wrYCt4K2ArfCt4K2ArgCuEK3QriCuAK3QrcCuIK2wreCtwK3grfCtwK3wrhCuMK3wrYCuEK3wrjCtwK4wrhCuQK4wrkCtwK4ArlCuEK3ArhCuYK3ArkCuEK4AriCuUK4grcCuYK4QrnCuYK5wrhCugK4QrpCugK5wroCuYK6ArpCuoK5groCuoK6grpCusK4QrlCukK4grmCuUK6grrCuYK6wrpCuwK6wrsCuYK7ArpCu0K5gruCuUK5grsCu8K7ArtCu8K7QrpCvAK5QrxCukK7QrwCu8K8ArpCvIK5QruCvEK8AryCu8K8grpCvMK6Qr0CvMK5grvCu4K7wryCvMK8wr0CvUK8wr1Cu8K9Qr0CvYK7wr3Cu4K9Qr2Cu8K9gr0CvgK6QrxCvQK7wr4CvcK7wr2CvgK+Ar0CvkK+Ar5CvcK+Qr0CvoK9ArxCvsK9wr8Cu4K+Qr6CvcK+gr0Cv0K9wr9CvwK9wr6Cv0K/Qr0Cv4K/Qr+CvwK/gr0Cv8K7goAC/EK7gr8CgAL/gr/CvwK/wr0CgEL9AoCCwEL9Ar7CgIL8QoAC/sK/woBC/wKAQsCC/wK4ArYCtcK4AraCt0K4ArXCtoK+woAC/wK+wr8CgILAwsECwULBgsHCwMLCAsJCwYLAwsFCwgLCAsGCwMLCgsLCwwLDAsNCw4LDgsPCxALEAsKCwwLDAsOCxALAwsHCwwLBwsNCwwLBwsGCw0LBgsOCw0LBgsJCw4LCQsPCw4LCQsICw8LCAsQCw8LCAsFCxALBQsKCxALBQsECwoLBAsLCwoLBAsDCwsLAwsMCwsLEQsSCxMLFAsVCxELFgsXCxQLEQsTCxYLFgsUCxELGAsZCxoLGgsbCxwLHAsdCx4LHgsYCxoLGgscCx4LEQsVCxoLFQsbCxoLFQsUCxsLFAscCxsLFAsXCxwLFwsdCxwLFwsWCx0LFgseCx0LFgsTCx4LEwsYCx4LEwsSCxgLEgsZCxgLEgsRCxkLEQsaCxkLHwsgCyELIQsiCx8LIwskCyULJQsmCyMLHwsiCyULIgsmCyULIgshCyYLIQsjCyYLIQsgCyMLIAskCyMLIAsfCyQLHwslCyQLJwsoCykLKQsqCycLKwssCy0LLQsuCysLJwsqCy0LKgsuCy0LKgspCy4LKQsrCy4LKQsoCysLKAssCysLKAsnCywLJwstCywLLwswCzELMAsyCzELMQsyCzMLMgs0CzMLMws0CzULNAs2CzULNQs2CzcLNgs4CzcLNws4CzkLOAs6CzkLOQs6CzsLOgs8CzsLOws8Cz0LPAs+Cz0LPQs+Cz8LPgtACz8LPwtAC0ELQAtCC0ELQQtCC0MLQgtEC0MLQwtEC0ULRAtGC0ULRQtGC0cLRgtIC0cLRwtIC0kLSAtKC0kLSQtKC0sLSgtMC0sLSwtMC00LTAtOC00LTQtOC08LTgtQC08LTwtQC1ELUAtSC1ELUQtSC1MLUgtUC1MLVQtWC1cLVgtYC1kLWAtaC1sLWgtcC10LXAteC18LXgtgC2ELYAtiC2MLYgtkC2ULZAtmC2cLZgtoC2kLaAtqC2sLagtsC20LbAtuC28LbgtwC3ELcAtyC3MLcgt0C3ULdAt2C3cLdgt4C3kLegt7C3wLfQt6C34Lfwt9C4ALgQt/C4ILgwuBC4QLhQuDC4YLhwuFC4gLiQuHC4oLiwuJC4wLjQuLC44LjwuNC5ALkQuPC5ILkwuRC5QLlQuTC5YLlwuVC5gLmQuXC5oLmwuZC5wLnQubC54LnwugC6ELoAuiC6ELoQuiC6MLogukC6MLowukC6ULpAumC6ULpQumC6cLpguoC6cLpwuoC6kLqAuqC6kLqQuqC6sLqgusC6sLqwusC60LrAuuC60LrQuuC68LrguwC68LrwuwC7ELsAuyC7ELsQuyC7MLsgu0C7MLswu0C7ULtAu2C7ULtQu2C7cLtgu4C7cLtwu4C7kLuAu6C7kLuQu6C7sLugu8C7sLuwu8C70LvAu+C70LvQu+C78LvgvAC78LvwvAC8ELwAvCC8ELwQvCC8MLwgvEC8MLxQvGC8cLxgvIC8kLyAvKC8sLygvMC80LzAvOC88LzgvQC9EL0AvSC9ML0gvUC9UL1AvWC9cL1gvYC9kL2AvaC9sL2gvcC90L3AveC98L3gvgC+EL4AviC+ML4gvkC+UL5AvmC+cL5gvoC+kL6gvrC+wL7QvqC+4L7wvtC/AL8QvvC/IL8wvxC/QL9QvzC/YL9wv1C/gL+Qv3C/oL+wv5C/wL/Qv7C/4L/wv9CwAMAQz/CwIMAwwBDAQMBQwDDAYMBwwFDAgMCQwHDAoMCwwJDAwMDQwLDA4MDwwQDBEMEAwSDBEMEQwSDBMMEgwUDBMMEwwUDBUMFAwWDBUMFQwWDBcMFgwYDBcMFwwYDBkMGAwaDBkMGQwaDBsMGgwcDBsMGwwcDB0MHAweDB0MHQweDB8MHgwgDB8MHwwgDCEMIAwiDCEMIQwiDCMMIgwkDCMMIwwkDCUMJAwmDCUMJQwmDCcMJgwoDCcMJwwoDCkMKAwqDCkMKQwqDCsMKgwsDCsMKwwsDC0MLAwuDC0MLQwuDC8MLgwwDC8MLwwwDDEMMAwyDDEMMQwyDDMMMgw0DDMMNQw2DDcMNgw4DDkMOAw6DDsMOgw8DD0MPAw+DD8MPgxADEEMQAxCDEMMQgxEDEUMRAxGDEcMRgxIDEkMSAxKDEsMSgxMDE0MTAxODE8MTgxQDFEMUAxSDFMMUgxUDFUMVAxWDFcMVgxYDFkMWgxbDFwMXQxaDF4MXwxdDGAMYQxfDGIMYwxhDGQMZQxjDGYMZwxlDGgMaQxnDGoMawxpDGwMbQxrDG4MbwxtDHAMcQxvDHIMcwxxDHQMdQxzDHYMdwx1DHgMeQx3DHoMewx5DHwMfQx7DH4MfwyADIEMgAyCDIEMgQyCDIMMggyEDIMMgwyEDIUMhAyGDIUMhQyGDIcMhgyIDIcMhwyIDIkMiAyKDIkMiQyKDIsMigyMDIsMiwyMDI0MjAyODI0MjQyODI8MjgyQDI8MjwyQDJEMkAySDJEMkQySDJMMkgyUDJMMkwyUDJUMlAyWDJUMlQyWDJcMlgyYDJcMlwyYDJkMmAyaDJkMmQyaDJsMmgycDJsMmwycDJ0MnAyeDJ0MnQyeDJ8MngygDJ8MnwygDKEMoAyiDKEMoQyiDKMMogykDKMMpQymDKcMpgyoDKkMqAyqDKsMqgysDK0MrAyuDK8MrgywDLEMsAyyDLMMsgy0DLUMtAy2DLcMtgy4DLkMuAy6DLsMugy8DL0MvAy+DL8MvgzADMEMwAzCDMMMwgzEDMUMxAzGDMcMxgzIDMkMygzLDMwMzQzKDM4MzwzNDNAM0QzPDNIM0wzRDNQM1QzTDNYM1wzVDNgM2QzXDNoM2wzZDNwM3QzbDN4M3wzdDOAM4QzfDOIM4wzhDOQM5QzjDOYM5wzlDOgM6QznDOoM6wzpDOwM7QzrDO4M"};var _r;function Xh(){if(_r)return _r;let n=i=>Uint8Array.from(atob(i),s=>s.charCodeAt(0)).buffer,t=new Int16Array(n(qh.p)),e=new Float32Array(t.length);for(let i=0;i<e.length;i++)e[i]=t[i]/32767*qh.e;for(let i=0;i<e.length;i+=3)e[i+1]-=.46,e[i+2]+=-.086;return _r=new Ce,_r.setAttribute("position",new ge(e,3)),_r.setIndex(new ge(new Uint16Array(n(qh.i)),1)),_r.computeVertexNormals(),_r.computeBoundingSphere(),_r}function ov(){let n={value:new Ct(.35,.85,1.2)},t=new ne(Xh(),new Ae({toneMapped:!1,uniforms:{c:n},vertexShader:"varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);v=p.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n,v;uniform vec3 c;void main(){vec3 N=normalize(n);float f=pow(1.-clamp(abs(dot(N,normalize(v))),0.,1.),2.),d=.28+.6*max(dot(N,normalize(vec3(.35,.8,.5))),0.);gl_FragColor=vec4(c*(d+f*1.1),1.);}"}));return t.frustumCulled=!1,t.renderOrder=-1,{root:t,color(e){n.value.set(e).multiplyScalar(1.2)}}}function lv(){let n={value:new Ct},t={value:new Ct},e={value:new Ct},i=new ne(Xh(),new Ae({uniforms:{uSol:Nt.uSol,uLuz:Nt.uLuz,uPiso:Nt.uPiso,uNorte:Nt.uNorte,uCielo:Nt.uCielo,uCieloK:Nt.uCieloK,c:n,a:t,h:e},vertexShader:`varying vec3 n,w,o,k;void main(){o=position+vec3(0.,${.46.toFixed(3)},${.086.toFixed(3)});k=normal;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`
varying vec3 n,w,o,k;uniform samplerCube uCielo;uniform float uCieloK;uniform vec3 uSol,uLuz,uPiso,uNorte,c,a,h;
vec3 cie(vec3 d,float l){vec3 q=textureLod(uCielo,vec3(-d.x,d.yz),l).rgb*uCieloK;return mix(q,uPiso,smoothstep(.10+l*.03,-.10-l*.03+.0001,dot(d,uNorte)));}
float en(float x,float p,float q){return step(p,x)*step(x,q);}
void main(){vec3 N=normalize(n),V=normalize(cameraPosition-w);if(dot(N,V)<0.)N=-N;float x=abs(o.x),y=o.y,z=o.z,nv=max(dot(N,V),.02);
 float r=min(length(vec2(y-.375,z-1.486)),length(vec2(y-.375,z+1.314))),rueda=step(r,.385)*step(.8,x),cola=step(z,-1.52)*en(y,.24,.86)*step(k.z,-.35),oscuro=max(max(en(y,.83,1.2)*step(x,.8)*en(z,-1.35,1.62),cola),max(rueda,step(y,z<-1.6?.36:.22))),alero=step(1.2,y);
 vec3 b=mix(c,vec3(.014,.016,.022),oscuro);b=mix(b,mix(vec3(.02),a,step(.93,x)),alero);b=mix(b,vec3(.17,.18,.20),rueda*step(r,.27)*step(.06,r));
 float som=mix(.42,1.,smoothstep(.12,.72,y)),f=(.04+.96*pow(1.-nv,5.))*(1.-rueda*.85)*som;
 vec3 col=b*(cie(N,8.3)*som+uLuz*max(dot(N,uSol),0.)*mix(1.,som,.5))*(1.-f)+cie(reflect(-V,N),2.)*f+h*pow(1.-nv,3.);
 col+=cola*en(y,.62,.80)*step(.28,x)*vec3(2.2,.15,.07)+step(1.95,z)*step(.2,k.z)*en(y,.60,.69)*en(x,.48,.84)*vec3(3.,3.2,3.6);
 gl_FragColor=vec4(col,1.);}`}));return i.frustumCulled=!1,i.renderOrder=-1,{root:i,viste(s,r,a,o){n.value.set(s),t.value.set(r),e.value.set(a).multiplyScalar(o)}}}var Gp=(n,t,e)=>n<t?t:n>e?e:n,KS=(n,t)=>1-Math.exp(-n*t),As=(n,t,e)=>n+(t-n)*e,Er=7,qS={vertexShader:"attribute vec4 d;varying vec4 q;varying vec2 u;varying float nz;void main(){q=d;u=uv;vec4 p=modelViewMatrix*vec4(position,1.);nz=abs(dot(normalize(normalMatrix*normalize(normal)),normalize(p.xyz)));gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec4 q;varying vec2 u;varying float nz;uniform float t;
  float l(float x,float w){return 1.-smoothstep(0.,1.,abs(x)/(w*fwidth(x)+1e-5));}
  void main(){float x=abs(u.x),s=u.y;if(q.y>.5&&fract(s/6.)>.35&&x<.97)discard; // el hueco del salto se ve a trozos
    vec3 c=mix(vec3(.012,.045,.10),vec3(.030,.13,.27),q.x);float le=1.-smoothstep(.06,.26,fwidth(s/12.)),rej=max(l(fract(s/12.+.5)-.5,1.1),l(fract(u.x*2.+.5)-.5,1.))*.5*le;vec3 li=vec3(.10,.55,.95);
    if(q.z>.5){c=vec3(.30,.19,.02);li=vec3(1.5,.95,.12);} if(q.z>1.5){float p=.6+.4*sin(t*7.);c=vec3(.42,.03,.03)*p;li=vec3(1.9,.18,.12)*p;}
    c+=li*rej*.5+li*smoothstep(.90,.985,x)*1.5;
    float f=fract((s-t*26.)/24.+x*.42),k=step(x,.42)*smoothstep(.0,.03,f)*(1.-smoothstep(.13,.16,f));c+=(q.w>.5?vec3(2.2,1.,.08):li*.75)*k*(q.w>.5?1.:.5);
    gl_FragColor=vec4(c*(.55+.6*nz),1.);}`},XS={vertexShader:"attribute vec2 d;varying vec2 q;varying float s;void main(){q=d;s=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;varying float s;void main(){vec3 c=q.y>1.5?vec3(1.1,.12,.1):q.y>.5?vec3(1.,.66,.1):vec3(.08,.42,.8);float r=.35+.65*step(.82,fract(s/6.));gl_FragColor=vec4(c*r*(.05+.30*q.x*q.x),1.);}"},YS={vertexShader:"varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 w;uniform vec2 ce;float g(vec2 p,float e,float a){vec2 q=abs(fract(p/e-.5)-.5)/(fwidth(p/e)*a);return 1.-min(min(q.x,q.y),1.);}
  void main(){float d=length(w.xz-ce);float f=exp(-d*d/900000.);vec3 c=vec3(.004,.010,.022)+vec3(.03,.14,.26)*(g(w.xz,20.,1.)*.22+g(w.xz,100.,1.3)*.6)*f;gl_FragColor=vec4(c,1.);}`},Yh=class{constructor(){let t=this.es=new Ai;t.background=new Ct(.004,.01,.022),this.cam=new bn(44,1,2,6e3),this.az=.7,this.el=.86,this.zoom=1,this.c=new H,this.m=new H,this.dist=500,this.snap=!0,this.radio=200,this.sel=new H,this.t={value:0},this.reloj=0,this.sue=new Ae({...YS,uniforms:{ce:{value:new Gt}},toneMapped:!1});let e=new ne(new yn(9e3,9e3).rotateX(-Math.PI/2),this.sue);e.frustumCulled=!1,e.renderOrder=-2,t.add(e),this.mP=new Ae({...qS,uniforms:{t:this.t},side:Ge,toneMapped:!1}),this.mF=new Ae({...XS,side:Ge,transparent:!0,depthWrite:!1,blending:ri,toneMapped:!1}),this.mA=new Ls({vertexColors:!0,toneMapped:!1}),this.g=new hn,t.add(this.g),this.car=ov(),this.car.color("#8cff2e"),this.car.root.visible=!1,this.car.root.scale.setScalar(2.6),t.add(this.car.root),this.vuelta=null}pon(t,e,i,s=[]){this.suelta();let{pts:r,N:a}=t,o=10.5,l=[],c=[],u=[],d=[],h=[],f=[],p=[],v=[],m=[],g=1e9,x=-1e9,M=1e9,b=-1e9,C=0,y=[0,0,0,0];for(let I=0;I<a;I++){let L=r[I],O=e[I],U=s.includes(O)?2:O===i?1:0;g=Math.min(g,L.p[0]),x=Math.max(x,L.p[0]),M=Math.min(M,L.p[2]),b=Math.max(b,L.p[2]),C=Math.max(C,L.p[1]),O===i&&(y[0]+=L.p[0],y[1]+=L.p[1],y[2]+=L.p[2],y[3]++);for(let G=0;G<Er;G++){let F=G/(Er-1)*2-1,X=o*F,at=L.cv*X*X/2,dt=L.cv*X;if(l.push(L.p[0]+L.r[0]*X+L.up[0]*at,L.p[1]+L.r[1]*X+L.up[1]*at,L.p[2]+L.r[2]*X+L.up[2]*at),c.push(L.up[0]-L.r[0]*dt,L.up[1]-L.r[1]*dt,L.up[2]-L.r[2]*dt),u.push(F,L.s),d.push(O%2,L.gap,U,L.boost),G===0||G===Er-1){let Et=l.length;f.push(l[Et-3],l[Et-2],l[Et-1],l[Et-3],0,l[Et-1]),p.push(0,L.s,0,L.s),v.push(1,U,0,U)}}if(I<a-1){let G=I*4;for(let F=0;F<Er-1;F++){let X=I*Er+F;h.push(X,X+1,X+Er,X+1,X+Er+1,X+Er)}if(!L.loop&&!L.gap&&!r[I+1].loop)for(let F of[0,2])m.push(G+F,G+F+1,G+4+F,G+F+1,G+5+F,G+4+F)}}let A=(I,L)=>new We(I,L),w=new Ce;w.setAttribute("position",A(l,3)),w.setAttribute("normal",A(c,3)),w.setAttribute("uv",A(u,2)),w.setAttribute("d",A(d,4)),w.setIndex(h);let R=new Ce;R.setAttribute("position",A(f,3)),R.setAttribute("uv",A(p,2)),R.setAttribute("d",A(v,2)),R.setIndex(m);let T=new ne(w,this.mP),D=new ne(R,this.mF);T.frustumCulled=D.frustumCulled=!1,D.renderOrder=2,this.g.add(T,D);let P=new mn;for(let[I,L,O]of[[t.s0+3,2883434,"SALIDA"],[t.meta,16726862,"META"]]){let U=zl(qe(t,I));for(let X of[-1,1])P.mete(wn(2,18,2),U.clone().multiply(Le(X*(o+2),9,0)),L);P.mete(wn(o*2+8,2,2),U.clone().multiply(Le(0,24,0)),L),this.tex||={};let G=this.tex[O]||=zp(O,O==="META"?["#5a0d18","#a01424"]:["#0b4a22","#128a3a"],!0),F=new ne(new yn(36,5.6),this.tex[O+"m"]||=new Ls({map:G,side:Ge,toneMapped:!1}));F.applyMatrix4(U.clone().multiply(Le(0,20.5,0))),this.g.add(F)}let E=new ne(P.geo(),this.mA);E.frustumCulled=!1,this.g.add(E),this.tr=t,this.de=e,this.radio=Math.max(110,Math.hypot(x-g,b-M)/2+30),this.c.set((g+x)/2,Math.min(30,C/2),(M+b)/2),y[3]&&this.sel.set(y[0]/y[3],y[1]/y[3],y[2]/y[3]),this.sue.uniforms.ce.value.set(this.c.x,this.c.z)}suelta(){for(let t of[...this.g.children])this.g.remove(t),t.geometry.dispose()}corre(t){this.vuelta=t&&t.length>9?t:null,this.reloj=0,this.car.root.visible=!!this.vuelta}gira(t,e){this.az-=t*.006,this.el=Gp(this.el+e*.005,.25,1.5)}acerca(t){this.zoom=Gp(this.zoom*t,.22,1.7)}toca(t,e){if(!this.tr)return-1;let i=new H,s=innerWidth,r=innerHeight,a=Math.max(34,Math.min(s,r)*.06),o=a*a,l=-1;for(let c=0;c<this.tr.N;c+=4){if(i.set(...this.tr.pts[c].p).project(this.cam),i.z>1)continue;let u=(i.x*.5+.5)*s-t,d=(.5-i.y*.5)*r-e,h=u*u+d*d;h<o&&(o=h,l=this.de[c])}return l}paso(t,e){this.t.value+=t;let i=innerWidth,s=innerHeight,r=this.cam,a=s>i;r.aspect=i/s;let o=a?1:1-e*.8,l=Math.tan(r.fov*Math.PI/360)*Math.min(1,r.aspect*o)*(a?.55:1),c=Gp((1-this.zoom)*1.3,.08,1),u=this.radio/l*.98*this.zoom,d=this.snap?1:KS(t,4.5);this.m.x=As(this.m.x,As(this.c.x,this.sel.x,c),d),this.m.y=As(this.m.y,As(this.c.y,this.sel.y,c),d),this.m.z=As(this.m.z,As(this.c.z,this.sel.z,c),d),this.dist=As(this.dist,u,d),this.snap=!1;let h=this.el;r.position.set(this.m.x+Math.cos(this.az)*Math.cos(h)*this.dist,Math.max(8,this.m.y+Math.sin(h)*this.dist),this.m.z+Math.sin(this.az)*Math.cos(h)*this.dist),r.lookAt(this.m),r.setViewOffset(i,s,a?0:-i*e/2,a?s*.25:0,i,s),r.updateProjectionMatrix();let f=this.vuelta;if(f){this.reloj=(this.reloj+t*30)%(f.length+40);let p=Math.min(f.length-2,Math.floor(this.reloj)),v=Math.min(1,this.reloj-p),m=f[p],g=f[p+1],x=this.car.root;x.position.set(As(m[0],g[0],v),As(m[1],g[1],v),As(m[2],g[2],v)),x.quaternion.set(m[3],m[4],m[5],m[6]),x.translateY(1)}}};var jh=Object.keys(vr),cv=(n,t,e)=>n<t?t:n>e?e:n,kp=n=>JSON.parse(JSON.stringify(n)),Zh=class{constructor(t){this.avisa=t,this.plano=null,this.m=null,this.sel=0,this.hist=[],this.n=0}abre(t){this.plano||=new Yh,this.m={semilla:1+Math.floor(Math.random()*1e6),nombre:"",tema:"valle",...kp(t)},this.m.nombre||=Dl(this.m.tema),this.sel=Math.max(0,this.m.piezas.length-1),this.hist=[],this.guardado=!!t.id,this.plano.snap=!0,this.plano.zoom=1,this.humano=t.humano||null,this.rehace(!0)}get p(){return this.m.piezas[this.sel]}rehace(t){let e=++this.n,i=this.c=kA(this.m.piezas),s=this.tr=hr(i.layout,i.y0),r=this.de=new Int16Array(s.N);i.plan.forEach(([,a,o],l)=>{let c=a+o<s.bordes.length?s.bordes[a+o]:s.N;for(let u=s.bordes[a];u<c;u++)r[u]=l}),this.mal=VA(s.pts,i.plan,s.bordes),t||(this.humano=null,this.guardado=!1),this.casa=null,this.pinta(),this.plano.corre(null),br({...this.m,humano:this.humano}),clearTimeout(this.reloj),!this.mal&&this.m.piezas.length&&(this.reloj=setTimeout(async()=>{let a=await Mo(i.layout,i.y0);e===this.n&&(this.casa=a,!a.caidas&&a.t<99&&this.plano.corre(a.ghost),this.avisa())},260))}pinta(){let t=this.mal;this.plano.pon(this.tr,this.de,this.m.piezas.length?this.sel+1:-1,t?[t.a,t.b].filter(e=>e!==void 0):[])}apunta(){this.hist.push([kp(this.m.piezas),this.sel]),this.hist.length>80&&this.hist.shift()}deshace(){let t=this.hist.pop();return t?([this.m.piezas,this.sel]=t,this.rehace(),!0):!1}elige(t){let e=this.m.piezas.length;e&&(this.sel=(this.sel+t+e)%e,this.pinta())}ve(t){return t<1||t>this.m.piezas.length||t-1===this.sel?!1:(this.sel=t-1,this.pinta(),!0)}anade(){let t=this.m.piezas;if(t.length>=gr.piezas)return!1;this.apunta();let e=this.p,i=e&&/curva|horquilla|bol|media|rapida|chicane|eses|espiral/.test(e.k)?"recta":"curva",s=Il(i);return this.sel=t.length?this.sel+1:0,t.splice(this.sel,0,s),this.rehace(),!0}quita(){let t=this.m.piezas;return t.length?(this.apunta(),t.splice(this.sel,1),this.sel=cv(this.sel,0,Math.max(0,t.length-1)),this.rehace(),!0):!1}mueve(t){let e=this.m.piezas,i=this.sel,s=i+t;return s<0||s>=e.length?!1:(this.apunta(),[e[i],e[s]]=[e[s],e[i]],this.sel=s,this.rehace(),!0)}tipo(t){let e=this.p;if(!e)return;this.apunta();let i=jh.indexOf(e.k),s=jh[(Math.max(0,i)+(i<0?0:t)+jh.length)%jh.length];this.m.piezas[this.sel]=Il(s,e),this.rehace()}ajusta(t,e){let i=Tp(this.p)[t].op,s=i.findIndex(a=>a[0]===this.p[t]),r=i.length===2?1-s:cv(s+e,0,i.length-1);s!==r&&(this.apunta(),this.p[t]=i[r][0],this.rehace())}filas(){let t=this.m.piezas,e=this.p;return e?[["ez","Pieza",`${this.sel+1} de ${t.length}`],["et","Tipo",Ar[e.k]],...Object.entries(Tp(e)).map(([i,s])=>["ea:"+i,s.rot,s.op.find(r=>r[0]===e[i])?.[1]??""])]:[]}nombra(t){let e=this.m.piezas.length;return t===0?"la salida":t===e+1?"la recta de meta":`la pieza ${t} (${Ar[this.m.piezas[t-1].k]})`}estado(){let t=this.mal,e=this.casa,i=s=>s[0].toUpperCase()+s.slice(1);if(!this.m.piezas.length)return["","A\xF1ade la primera pieza. La salida y la meta ya est\xE1n puestas."];if(t)return["ma",t.que==="cruce"?`${i(this.nombra(t.a))} choca con ${this.nombra(t.b)}. Cambia el giro o pasa por encima con una cuesta o una espiral.`:t.que==="lejos"?`${i(this.nombra(t.a))} se va demasiado lejos. Gira hacia dentro.`:t.que==="alto"?`${i(this.nombra(t.a))} queda demasiado alta. Baja con una cuesta.`:"El mapa es demasiado largo. Quita alguna pieza."];if(this.humano)return["bi",`\u2713 Listo: lo has acabado en ${this.humano.t.toFixed(3)} s`];if(!e)return["","El piloto lo est\xE1 probando\u2026"];if(!this.vale()){let s=-1;if(e.cae!=null){let r=this.tr.pts.findIndex(a=>a.s>=e.cae);s=this.de[Math.max(0,r)]}return["ma",`El piloto no lo acaba limpio${s>=0?": se cae en "+this.nombra(s):""}. Dale m\xE1s carrerilla o un turbo antes, o ac\xE1balo t\xFA al probarlo.`]}return["bi",`\u2713 Se puede correr. Vuelta de unos ${Math.round(e.t)} s`]}vale(){return!this.mal&&this.m.piezas.length>0&&(!!this.humano||!!this.casa&&!this.casa.caidas&&this.casa.t<99)}mapa(){let{layout:t,plan:e,y0:i}=this.c,s=this.casa&&!this.casa.caidas&&this.casa.t<99?this.casa:this.humano?{t:this.humano.t,cp:this.humano.cp,f:.5,k:.9,humano:1}:{t:99,cp:null,f:0,k:.8};return{...this.m,piezas:kp(this.m.piezas),layout:t,plan:e,y0:i,casa:{t:s.t,cp:s.cp,f:s.f,k:s.k,...s.humano?{humano:1}:{}}}}acabado(t,e){(!this.humano||t<this.humano.t)&&(this.humano={t,cp:e}),br({...this.m,humano:this.humano})}guarda(){if(!this.vale())return null;let t=ca(this.mapa(),"mano");return t&&(this.m.id=t,this.guardado=!0,br(null)),t}};var ua=[{nombre:"Ca\xF1\xF3n Rojo",tema:"desierto",semilla:3,clasico:1},{nombre:"Muelle de Sal",tema:"costa",semilla:1034,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",36,{turbo:1}],["S",30,null],["R",40,1.3],["G",28,-1.4],["L",112,-4.1],["S",68,null],["C",122,-95,{peralte:10}],["S",32,null],["S",34,null],["C",76,-200,{peralte:36,dy:-13}],["S",38,null],["C",78,42,{peralte:6}],["C",78,-84,{peralte:8}],["C",78,42,{peralte:6}],["S",30,null],["C",124,45,{peralte:15}],["S",26,null],["S",48,null],["C",76,95,{peralte:11}],["S",26,null],["S",66,{dy:4.4}],["S",80,{dy:-4.4}],["S",50,null],["S",34,{turbo:1}],["S",22,null],["O",26,-27],["S",94,null],["S",60],["S",210,{meta:1}]],y0:25.2,plan:[["salida",0,1],["turbo",1,2],["salto",3,6],["rapida",9,2],["bol",11,3],["eses",14,4],["rapida",18,2],["media",20,3],["cresta",23,3],["looping",26,4],["meta",30,2]],t:27.43},{nombre:"Autopista de la Luna",tema:"noche",semilla:1251,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",36,null],["C",72,-250,{peralte:33,dy:-12}],["S",44,null],["S",80,{baches:4,alto:.8}],["S",34,null],["S",58,{dy:3.6}],["S",72,{dy:-3.6}],["S",38,null],["C",78,32,{peralte:6}],["C",78,-64,{peralte:8}],["C",78,32,{peralte:6}],["S",36,null],["S",42,null],["C",68,120,{peralte:12}],["S",30,null],["C",102,70,{peralte:16}],["S",18,null],["S",60,null],["C",50,-155,{peralte:11}],["S",26,null],["S",60],["S",210,{meta:1}]],y0:19.1,plan:[["salida",0,1],["turbo",1,2],["bol",3,3],["baches",6,2],["cresta",8,3],["eses",11,4],["media",15,3],["rapida",18,2],["horquilla",20,3],["meta",23,2]],t:25.31},{nombre:"Ladera del Oso",tema:"valle",semilla:1141,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["C",118,45,{peralte:15}],["S",18,null],["S",34,{turbo:1}],["S",20,null],["O",28,-27],["S",100,null],["S",60,null],["C",50,145,{peralte:5}],["S",34,null],["S",58,{dy:4}],["S",72,{dy:-4}],["S",48,null],["S",38,null],["C",86,180,{peralte:36,dy:11}],["S",26,null],["C",80,40,{peralte:6}],["C",80,-40,{peralte:9}],["S",22,null],["S",48,null],["C",68,65,{peralte:5}],["S",22,null],["S",36,{turbo:1}],["S",46,null],["S",60],["S",210,{meta:1}]],y0:17.8,plan:[["salida",0,1],["turbo",1,2],["rapida",3,2],["looping",5,4],["horquilla",9,3],["cresta",12,3],["bol",15,3],["chicane",18,3],["media",21,3],["turbo",24,2],["meta",26,2]],t:24.5},{nombre:"Paso del Trueno",tema:"desierto",semilla:1220,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",110,{dy:5.1}],["S",80,{baches:4,alto:.9}],["S",34,null],["S",76,null],["C",48,-125,{peralte:7}],["S",34,null],["S",36,{turbo:1}],["S",30,null],["R",40,1.1],["G",26,-1.2],["L",110,-5.2],["S",60,null],["S",38,null],["C",68,-60,{peralte:5}],["S",32,null],["S",34,{turbo:1}],["S",20,null],["O",25,-27],["S",108,null],["S",38,null],["C",84,-190,{peralte:32,dy:10}],["S",36,null],["S",60,null],["C",70,120,{peralte:12}],["S",38,null],["S",60],["S",210,{meta:1}]],y0:14.4,plan:[["salida",0,1],["recta",1,2],["cuesta",3,1],["baches",4,2],["horquilla",6,3],["salto",9,6],["media",15,3],["looping",18,4],["bol",22,3],["media",25,3],["meta",28,2]],t:26.19},{nombre:"Faro del Pirata",tema:"costa",semilla:1066,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",46,null],["C",86,-210,{peralte:29,dy:-9}],["S",42,null],["S",34,{turbo:1}],["S",24,null],["O",25,-27],["S",90,null],["C",92,40,{peralte:5}],["C",92,-40,{peralte:9}],["S",30,null],["S",58,null],["C",50,170,{peralte:8}],["S",44,null],["S",36,{turbo:1}],["S",34,null],["R",40,1.3],["G",26,-1.6],["L",110,-4.6],["S",56,null],["S",80,{baches:4,alto:.8}],["S",34,null],["S",54,null],["C",70,-120,{peralte:13}],["S",22,null],["S",60],["S",210,{meta:1}]],y0:21.6,plan:[["salida",0,1],["recta",1,2],["bol",3,3],["looping",6,4],["chicane",10,3],["horquilla",13,3],["salto",16,6],["baches",22,2],["media",24,3],["meta",27,2]],t:26.14},{nombre:"Terraza del Eclipse",tema:"noche",semilla:1111,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",34,{turbo:1}],["S",18,null],["O",25,-27],["S",106,null],["S",62,null],["C",50,-130,{peralte:10}],["S",26,null],["S",36,{turbo:1}],["S",32,null],["R",40,1.2],["G",30,-1.2],["L",102,-4.2],["S",58,null],["S",32,null],["C",74,-170,{peralte:37,dy:12}],["S",26,null],["S",140,{dy:7.2}],["S",80,{baches:4,alto:.6}],["S",38,null],["C",100,-50,{peralte:12}],["S",36,null],["S",56,null],["C",80,-130,{peralte:9}],["S",34,null],["S",60],["S",210,{meta:1}]],y0:16.1,plan:[["salida",0,1],["recta",1,2],["looping",3,4],["horquilla",7,3],["salto",10,6],["bol",16,3],["cuesta",19,1],["baches",20,2],["rapida",22,2],["media",24,3],["meta",27,2]],t:25.28},{nombre:"Molino del Rel\xE1mpago",tema:"valle",semilla:1269,layout:[["S",60,{salida:1}],["S",60],["C",64,-40,{peralte:6}],["C",64,80,{peralte:8}],["C",64,-40,{peralte:6}],["S",40,null],["S",48,null],["C",70,-190,{peralte:38,dy:-11}],["S",28,null],["S",66,{dy:4.3}],["S",80,{dy:-4.3}],["S",50,null],["S",60,null],["C",44,-135,{peralte:8}],["S",34,null],["S",60,{baches:3,alto:.9}],["S",26,null],["S",34,{turbo:1}],["S",16,null],["O",28,-27],["S",108,null],["S",78,null],["C",52,160,{peralte:6}],["S",32,null],["S",130,{dy:5.5}],["S",60],["S",210,{meta:1}]],y0:19.9,plan:[["salida",0,1],["turbo",1,1],["eses",2,4],["bol",6,3],["cresta",9,3],["horquilla",12,3],["baches",15,2],["looping",17,4],["horquilla",21,3],["cuesta",24,1],["meta",25,2]],t:29.76},{nombre:"Ca\xF1ada del Coyote",tema:"desierto",semilla:1272,layout:[["S",60,{salida:1}],["S",36,{turbo:1}],["S",40],["S",36,{turbo:1}],["S",28,null],["R",40,1.1],["G",24,-1.5],["L",112,-4.1],["S",56,null],["S",44,null],["C",70,65,{peralte:10}],["S",26,null],["S",80,null],["C",48,145,{peralte:7}],["S",38,null],["C",74,-30,{peralte:6}],["C",74,60,{peralte:8}],["C",74,-30,{peralte:6}],["S",26,null],["S",44,null],["C",74,-100,{peralte:12}],["S",38,null],["S",36,{turbo:1}],["S",38,null],["S",36,null],["C",78,250,{peralte:29,dy:12}],["S",34,null],["C",92,-55,{peralte:7}],["C",92,55,{peralte:7}],["S",28,null],["S",60],["S",210,{meta:1}]],y0:23.3,plan:[["salida",0,1],["turbo",1,2],["salto",3,6],["media",9,3],["horquilla",12,3],["eses",15,4],["media",19,3],["turbo",22,2],["bol",24,3],["chicane",27,3],["meta",30,2]],t:27.84},{nombre:"Bah\xEDa del Pulpo",tema:"costa",semilla:1222,layout:[["S",60,{salida:1}],["S",60],["S",36,{turbo:1}],["S",40,null],["S",74,null],["C",46,-170,{peralte:6}],["S",38,null],["S",34,{turbo:1}],["S",16,null],["O",24,-27],["S",100,null],["C",80,35,{peralte:9}],["C",80,-35,{peralte:6}],["S",22,null],["S",56,{dy:3.4}],["S",70,{dy:-3.4}],["S",32,null],["S",100,{baches:5,alto:.6}],["S",28,null],["S",54,null],["C",72,-120,{peralte:6}],["S",30,null],["C",64,38,{peralte:6}],["C",64,-76,{peralte:8}],["C",64,38,{peralte:6}],["S",26,null],["S",36,{turbo:1}],["S",40,null],["S",40,null],["C",72,250,{peralte:37,dy:-11}],["S",36,null],["S",60],["S",210,{meta:1}]],y0:25.6,plan:[["salida",0,1],["recta",1,1],["turbo",2,2],["horquilla",4,3],["looping",7,4],["chicane",11,3],["cresta",14,3],["baches",17,2],["media",19,3],["eses",22,4],["turbo",26,2],["bol",28,3],["meta",31,2]],t:33.28},{nombre:"Azotea de Ne\xF3n",tema:"noche",semilla:1199,layout:[["S",60,{salida:1}],["S",60],["S",30,null],["C",70,-260,{peralte:37,dy:13}],["S",28,null],["S",46,null],["S",34,{turbo:1}],["S",26,null],["O",24,27],["S",104,null],["C",88,-55,{peralte:6}],["C",88,55,{peralte:5}],["S",28,null],["S",66,null],["C",44,-170,{peralte:5}],["S",28,null],["S",56,null],["C",60,-70,{peralte:14}],["S",30,null],["C",98,60,{peralte:13}],["S",36,null],["S",115,{dy:5.6}],["S",64,null],["C",52,120,{peralte:10}],["S",44,null],["S",60],["S",210,{meta:1}]],y0:16,plan:[["salida",0,1],["turbo",1,1],["bol",2,3],["recta",5,1],["looping",6,4],["chicane",10,3],["horquilla",13,3],["media",16,3],["rapida",19,2],["cuesta",21,1],["horquilla",22,3],["meta",25,2]],t:30.89},{nombre:"Pradera del B\xFAho",tema:"valle",semilla:1061,layout:[["S",60,{salida:1}],["S",60],["S",36,{turbo:1}],["S",34,null],["R",44,1.7],["G",48,-6.1],["L",130,-5],["S",70,null],["S",76,null],["C",44,-120,{peralte:6}],["S",34,null],["C",66,-32,{peralte:6}],["C",66,64,{peralte:8}],["C",66,-32,{peralte:6}],["S",36,null],["S",80,{baches:4,alto:.8}],["S",38,null],["S",56,null],["C",72,-80,{peralte:9}],["S",38,null],["S",36,{turbo:1}],["S",50,null],["S",38,null],["C",82,260,{peralte:35,dy:11}],["S",32,null],["S",62,{dy:3.3}],["S",76,{dy:-3.3}],["S",34,null],["S",34,null],["C",70,-270,{peralte:38,dy:-12}],["S",34,null],["S",60],["S",210,{meta:1}]],y0:24.3,plan:[["salida",0,1],["turbo",1,1],["gran",2,6],["horquilla",8,3],["eses",11,4],["baches",15,2],["media",17,3],["turbo",20,2],["bol",22,3],["cresta",25,3],["bol",28,3],["meta",31,2]],t:33.06}];var ZS=[10,6,4,3,2,1],$h=()=>({v:0,golpes:0,fuera:0,reinicios:0,vueltas:0,aire:0,puestos:0,justo:0,justoA:"",sobra:0});function Qp(n,{mapas:t=3,gasolina:e=120,modo:i="azar",sale:s=null}={}){return{v:1,mapas:t,gasolina:e,modo:i,sale:s,n:0,jug:n.map((r,a)=>({nombre:r,num:a+1,puntos:0,victorias:0,oro:0,suma:0,st:$h()})),m:null}}function Vp(n){let t=n.m?n.m.j.some(e=>e.best!=null)?vs(n):n.m.orden:n.sale||n.jug.map((e,i)=>i);return n.n++,n.m={orden:t,cur:-1,lider:-1,listo:!1,j:n.jug.map(()=>({fuel:n.gasolina,best:null,cp:null,vueltas:0,salidas:0,salto:0}))},n.m}var $S=(n,t,e)=>n.j[t].fuel>0&&(e||t!==n.lider);function kl(n){let t=n.m,e=t.orden.length===1,i=r=>t.j[r].best??1/0,s=-1;for(let r of t.orden)$S(t,r,e)&&(s<0||i(r)>i(s)||i(r)===i(s)&&r===t.cur)&&(s=r);return s<0?t.listo=!0:t.cur=s,s}var Jp=(n,t)=>{let e=vs(n),i=n.m.j[t].best??1/0;return e.slice(0,e.indexOf(t)).filter(s=>n.m.j[s].best!=null&&n.m.j[s].best<=i).pop()??-1},uv=n=>{n.m.j[n.m.cur].salidas++};function hv(n,t,e){let i=n.m,s=i.cur,r=i.j[s],a=i.lider,o=a>=0?i.j[a].best:null,l=r.best;r.vueltas++;let c=l==null||t<l;c&&(r.best=t,r.cp=e);let u=o==null||t<o;return u&&(i.lider=s),{t,antes:l,mejora:c,lider:u,eraLider:a===s,ref:o,dif:o==null?null:Math.round((t-o)*1e3)/1e3,puesto:t_(n,s)}}function Wp(n){n.m.j[n.m.cur].fuel=0}var vs=n=>n.jug.map((t,e)=>e).sort((t,e)=>(n.m.j[t].best??1e9)-(n.m.j[e].best??1e9)||(t===n.m.lider?-1:e===n.m.lider?1:0)||t-e),t_=(n,t)=>vs(n).indexOf(t)+1;function dv(n,t=0){if(n.m.cerrado)return vs(n);n.m.cerrado=!0;let e=vs(n);return e.forEach((i,s)=>{let r=n.jug[i],a=n.m.j[i].best;r.ult=0,a!=null&&(r.ult=ZS[s]??1,r.puntos+=r.ult,r.suma+=a,s===0&&r.victorias++,t&&a<=t&&r.oro++)}),e}var Kp=n=>n.jug.map((t,e)=>e).sort((t,e)=>n.jug[e].puntos-n.jug[t].puntos||n.jug[e].victorias-n.jug[t].victorias||n.jug[e].oro-n.jug[t].oro||n.jug[t].suma-n.jug[e].suma||t-e),Ql=n=>n.n<n.mapas;function fv(n,t=4){let e=n.jug.map((u,d)=>({i:d,...$h(),...u.st})),i=u=>u.toFixed(3),s=(u,d,h)=>`${u} ${u===1?d:h}`,r=[];if(e.length<2)return r;let a=(u,d)=>{let h=e.filter(f=>f[u]>=d).sort((f,p)=>p[u]-f[u]);return h.length&&(h.length<2||h[0][u]>h[1][u])?h[0]:null},o=(u,d,h,f)=>{u&&r.push({i:u.i,icono:d,nombre:h,texto:f(u)})};o(a("fuera",1),"\u{1FA82}","Sin paraca\xEDdas",u=>s(u.fuera,"vez","veces")+" fuera del mapa"),o(e.filter(u=>u.justo>0).sort((u,d)=>u.justo-d.justo)[0],"\u{1F52A}","Por los pelos",u=>`adelant\xF3 a ${u.justoA} por ${i(u.justo)} s`),o(a("golpes",3),"\u{1F9F1}","Im\xE1n de muros",u=>s(u.golpes,"golpe","golpes")),o(a("reinicios",3),"\u{1F501}","Otra vez",u=>s(u.reinicios,"reinicio","reinicios")),o(a("v",60),"\u{1F680}","Pie de plomo",u=>`${Math.round(u.v*3.6)} km/h de m\xE1xima`),o(a("puestos",2),"\u{1F4C8}","Remontada",u=>s(u.puestos,"adelantamiento","adelantamientos")),o(e.filter(u=>u.vueltas>2).sort((u,d)=>u.golpes/u.vueltas-d.golpes/d.vueltas)[0],"\u{1F9E4}","Guante de seda",u=>u.golpes?`solo ${s(u.golpes,"golpe","golpes")} en ${u.vueltas} vueltas`:`ni un golpe en ${u.vueltas} vueltas`),o(a("aire",1.2),"\u{1F6EB}","Con alas",u=>`${u.aire.toFixed(1)} s seguidos en el aire`);let l=new Set,c=[];for(let u of r)c.length<t&&!l.has(u.i)&&(l.add(u.i),c.push(u));for(let u of r)c.length<t&&!c.includes(u)&&c.push(u);return c}var xs=[["Rojo","#d4001c","#ff3b50"],["Azul","#0a4dff","#4a86ff"],["Amarillo","#ffc000","#f7b900"],["Verde","#12b83a","#22c24a"],["Morado","#7a1fe0","#a06bff"],["Naranja","#ff5a00","#ff7a1f"],["Turquesa","#00b8c4","#12c4d2"],["Rosa","#f0308c","#ff5cab"],["Blanco","#eef1f6","#eef2fb"],["Negro","#14171d","#9aa5bb"],["Lima","#9be000","#b4ec2c"],["Cobre","#8a4316","#d98d52"]],qp=n=>xs[(n.c??(n.num||1)-1)%xs.length],Gs=n=>qp(n)[1],Zn=n=>qp(n)[2],Xp=n=>/Amarillo|Blanco|Lima|Turquesa/.test(qp(n)[0])?"#0b1020":"#fff",ki=(n,t)=>n.pil[t]||={};function Cn(n){let t=n.names.map((r,a)=>({nombre:String(r).trim()||"Jugador "+(a+1)})),e=new Set,i=new Set,s=xs.length;for(let r of t){let a=n.pil[r.nombre];a?.c>=0&&a.c<s&&!e.has(a.c)&&e.add(r.c=a.c),a?.n>0&&!i.has(a.n)&&i.add(r.num=a.n)}return t.forEach((r,a)=>{if(r.c===void 0){let o=a%s;for(let l=0;l<s&&e.has(o);l++)o=(o+1)%s;e.add(r.c=o)}if(r.num===void 0){let o=a+1;for(;i.has(o);)o++;i.add(r.num=o)}}),t}function pv(n,t,e){let i=Cn(n),s=xs.length,r=((i[t].c+e)%s+s)%s,a=i.findIndex((o,l)=>l!==t&&o.c===r);a>=0&&(ki(n,i[a].nombre).c=i[t].c);for(let[o,l]of i.entries())o!==t&&o!==a&&(ki(n,l.nombre).c=l.c);ki(n,i[t].nombre).c=r}function mv(n,t,e){let i=Cn(n),s=new Set(i.filter((a,o)=>o!==t).map(a=>a.num)),r=i[t].num;do r=(r-1+e+99)%99+1;while(s.has(r));for(let[a,o]of i.entries())a!==t&&(ki(n,o.nombre).n=o.num);ki(n,i[t].nombre).n=r}function td(n,t,e){let i=Cn(n)[t],s=String(e).trim().slice(0,14);if(n.names[t]=s,!s||s===i.nombre||n.pil[s])return;let r=n.pil[i.nombre],a=gv.test(i.nombre);n.pil[s]={c:i.c,n:i.num,...a&&r?.giro?{giro:r.giro}:{},...a&&r?.cam?{cam:r.cam}:{}},a&&delete n.pil[i.nombre];let o=Object.keys(n.pil);if(o.length>40){for(let l of o)if(!n.pil[l].j&&!n.names.includes(l)){delete n.pil[l];break}}}var gv=/^Jugador \d+$/,Yp=n=>Object.keys(n.pil).filter(t=>!gv.test(t)&&!n.names.some(e=>e.trim()===t)).sort((t,e)=>(n.pil[e].j||0)-(n.pil[t].j||0)||t.localeCompare(e)),Av="ABCDEFGHIJKLMN\xD1OPQRSTUVWXYZ\xC1\xC9\xCD\xD3\xDA\xDC0123456789-.";var ks={desierto:{nombre:"Desierto",sol:[-.5,.58,.52],luz:[2.05,1.62,1.14],alto:[.27,.38,.62],bajo:[.42,.24,.14],cenit:[.018,.1,.46],medio:[.075,.31,.86],horiz:[.7,.72,.72],halo:[1,.72,.4],nubes:[.5,[1.05,1.02,.98],[.52,.56,.72]],monteC:[.6,.34,.26],monte:.12,niebla:[.74,.66,.6],nieblaSol:[1.1,.82,.54],nieblaK:5e-4,expo:.92,suelo:[12608826,14256722,9388584],borde:["#d8232a","#f6f3ee"],chapa:["#e9e4da","#c3142b","#20304f"],neon:[1689855,10116351,16738842,16761370],arco:16756768,asfalto:"#706a66",polvo:[.86,.6,.42],amplitud:7},valle:{nombre:"Valle",sol:[.56,.55,.42],luz:[1.95,1.68,1.22],alto:[.25,.38,.58],bajo:[.2,.25,.12],cenit:[.022,.13,.48],medio:[.11,.38,.88],horiz:[.66,.78,.88],halo:[1,.84,.56],nubes:[.56,[1.05,1.04,1.02],[.55,.61,.74]],monteC:[.24,.38,.42],monte:.17,niebla:[.6,.74,.86],nieblaSol:[1,.9,.72],nieblaK:5e-4,expo:.92,suelo:[6262580,8826179,7035450],borde:["#f5a21a","#f7f5ee"],chapa:["#eef0ea","#1f7a3d","#24302a"],neon:[9240378,3137728,16765466,16742954],arco:9240378,asfalto:"#66686c",polvo:[.62,.56,.42],amplitud:15},costa:{nombre:"Costa",sol:[.35,.68,-.48],luz:[2.05,1.8,1.38],alto:[.3,.45,.68],bajo:[.42,.39,.3],cenit:[.014,.15,.55],medio:[.075,.42,.94],horiz:[.62,.86,.98],halo:[1,.9,.66],nubes:[.44,[1.08,1.07,1.05],[.6,.7,.84]],monteC:[.36,.54,.66],monte:.055,niebla:[.6,.82,.95],nieblaSol:[1.05,1,.84],nieblaK:42e-5,expo:.92,suelo:[15785134,14861450,6199880],borde:["#ff5a3c","#fffaf0"],chapa:["#f7f7f2","#0f8fb8","#ff7a4a"],neon:[2156287,3832831,16736168,16762938],arco:16736168,asfalto:"#6e7076",polvo:[.95,.86,.68],amplitud:8,agua:0},noche:{nombre:"Noche",sol:[-.42,.52,-.6],luz:[.52,.68,1.2],alto:[.18,.22,.46],bajo:[.12,.09,.17],cenit:[.004,.006,.03],medio:[.018,.022,.085],horiz:[.16,.085,.2],halo:[.42,.52,.85],nubes:[.34,[.1,.11,.2],[.03,.034,.075]],monteC:[.05,.035,.085],monte:.06,estrellas:1,niebla:[.105,.062,.145],nieblaSol:[.17,.16,.3],nieblaK:8e-4,expo:1.3,suelo:[2898476,3819062,2763830],borde:["#ff2d78","#e8ecff"],chapa:["#c9d0e8","#4a1f8a","#141a34"],neon:[1630463,4877311,16723354,11820287],arco:1630463,asfalto:"#565a68",polvo:[.4,.4,.52],amplitud:3,faros:1}};var ha=(n,t,e)=>n+(t-n)*e,nd=(n,t=0,e=1)=>n<t?t:n>e?e:n,en=(n,t,e)=>(e=nd((e-n)/(t-n)),e*e*(3-2*e)),wo=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},xv=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,a=s*s*(3-2*s),o=r*r*(3-2*r);return ha(ha(wo(e,i),wo(e+1,i),a),ha(wo(e,i+1),wo(e+1,i+1),a),o)},yo=(n,t,e=4)=>{let i=0,s=.5;for(let r=0;r<e;r++)i+=s*xv(n,t),n=n*2.03+17,t=t*2.03+9,s*=.5;return i},Mv={},Vl=(n,t)=>Mv[n]||=t(),bv=()=>ci(512,512,(n,t,e)=>{let i=11,s=()=>(i=i*16807%2147483647)/2147483647;n.fillStyle="#c4c4c4",n.fillRect(0,0,t,e);for(let o=0;o<420;o++){let l=s()*t,c=s()*e,u=8+s()*46,d=s()<.5?"rgba(60,60,60,.16)":"rgba(255,255,255,.18)";for(let h of[-t,0,t])for(let f of[-e,0,e]){if(l+h<-u||l+h>t+u||c+f<-u||c+f>e+u)continue;let p=n.createRadialGradient(l+h,c+f,0,l+h,c+f,u);p.addColorStop(0,d),p.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=p,n.fillRect(l+h-u,c+f-u,2*u,2*u)}}let r=n.getImageData(0,0,t,e),a=r.data;for(let o=0;o<a.length;o+=4){let l=(s()-.5)*46+(s()<.02?-50:0);a[o]+=l,a[o+1]+=l,a[o+2]+=l}n.putImageData(r,0,0)},{srgb:!1});function yv(n,t,e,i){let{pts:s,N:r}=n,a=i%997*.37,o=i%787*.53,l=1e9,c=-1e9,u=1e9,d=-1e9;for(let k of s)l=Math.min(l,k.p[0]),c=Math.max(c,k.p[0]),u=Math.min(u,k.p[2]),d=Math.max(d,k.p[2]);let h=(l+c)/2,f=(u+d)/2,p=(c-l)/2+150,v=(d-u)/2+150,m=150,g=2300,x=(k,V)=>{let j=Math.abs(k);return Math.sign(k)*(j<.72?j/.72*V:V+(g-V)*Math.pow((j-.72)/.28,2.1))},M=(k,V)=>{let j=t.amplitud,ot=yo(k*.0075+a,V*.0075+o),tt=yo(k*.0021+o,V*.0021+a,3),it=Math.hypot((k-h)/p,(V-f)/v),pt=en(1.05,3.2,it);if(e==="costa"){let lt=tt*2.2-.62-.22*it*it;return ha(-9,5+j*ot,en(-.1,.42,lt))-pt*6}return e==="valle"?-5+j*(ot*1.5-.3)+pt*120*Math.pow(tt+.12,1.6)*1.5:e==="noche"?-5+j*ot*.5+pt*70*Math.pow(tt+.12,1.6)*1.5:-5+j*(ot-.2)+pt*40*en(.45,.8,tt)+12*en(.6,.72,tt)*(1-pt)},b=[];for(let k=0;k<r;k+=4){let V=s[k];(!V.loop||V.roll||V.up[1]>.4&&V.p[1]<n.y0+60)&&b.push(V.p[0],V.p[2],V.p[1]-2.4-Math.abs(V.r[1])*11-(V.gap||V.malla?3.5:0))}let C=(k,V)=>{let j=1e9,ot=1e9;for(let tt=0;tt<b.length;tt+=3){let it=b[tt]-k,pt=b[tt+1]-V,lt=it*it+pt*pt;if(lt>9e4)continue;let Ft=Math.sqrt(lt),Qt=b[tt+2]+Math.max(0,Ft-19)*.55;Qt<j&&(j=Qt),Ft<ot&&(ot=Ft)}return[j,ot]},y=new Float32Array((m+1)*(m+1)),A=new Float32Array(y.length),w=new Float32Array(m+1),R=new Float32Array(m+1);for(let k=0;k<=m;k++)w[k]=h+x(k/m*2-1,p),R[k]=f+x(k/m*2-1,v);for(let k=0;k<=m;k++)for(let V=0;V<=m;V++){let j=k*(m+1)+V,ot=w[V],tt=R[k],it=M(ot,tt),[pt,lt]=C(ot,tt);if(lt<300){let Ft=e==="costa"&&it<-3||e==="noche"?0:10*en(70,14,lt);it=Math.min(pt,it+Ft)}y[j]=it,A[j]=lt}let T=(k,V)=>{let j=0,ot=m;for(;ot-j>1;){let tt=j+ot>>1;k[tt]>V?ot=tt:j=tt}return j},D=k=>(V,j)=>{let ot=T(w,V),tt=T(R,j),it=nd((V-w[ot])/(w[ot+1]-w[ot])),pt=nd((j-R[tt])/(R[tt+1]-R[tt])),lt=tt*(m+1)+ot;return ha(ha(k[lt],k[lt+1],it),ha(k[lt+m+1],k[lt+m+2],it),pt)},P=D(y),E=D(A),I=new Ce,L=new Float32Array(y.length*3),O=new Float32Array(y.length*3),U=t.suelo.map(k=>new Ct(k)),G=new Ct,F=new Ct,X=new Ct(4160056),at=[];for(let k=0;k<=m;k++)for(let V=0;V<=m;V++){let j=k*(m+1)+V;L.set([w[V],y[j],R[k]],j*3)}for(let k=0;k<m;k++)for(let V=0;V<m;V++){let j=k*(m+1)+V;(V+k)%2?at.push(j,j+m+1,j+1,j+1,j+m+1,j+m+2):at.push(j,j+m+1,j+m+2,j,j+m+2,j+1)}I.setAttribute("position",new ge(L,3)),I.setIndex(new ge(new Uint32Array(at),1)),I.computeVertexNormals();let dt=I.attributes.normal;for(let k=0;k<y.length;k++){let V=L[k*3],j=L[k*3+1],ot=L[k*3+2],tt=yo(V*.02+5,ot*.02+3,3),it=1-dt.getY(k);G.copy(U[0]).lerp(U[1],en(.35,.62,tt)),e==="costa"?(G.lerp(F.copy(U[2]).lerp(X,en(.42,.66,yo(V*.011+40,ot*.011,3))),en(1.2,4.5,j)*en(.25,.5,tt+.15)),j<-2.2&&G.lerp(new Ct(8370600),en(-2.2,-7,j))):G.lerp(U[2],e==="valle"?en(.16,.36,it):en(.1,.34,it)),e==="valle"&&(G.lerp(new Ct(3959349),en(.5,.7,yo(V*.006+9,ot*.006,3))*.7),j>60&&G.lerp(new Ct(9080716),en(60,110,j)));let pt=en(34,12,A[k]);e!=="costa"&&G.lerp(new Ct(e==="desierto"?11561540:e==="valle"?10127970:3816776),pt*.45),O.set([G.r,G.g,G.b],k*3)}I.setAttribute("color",new ge(O,3)),I.setAttribute("uv",new ge(new Float32Array(y.length*2),2));let Et=new ne(I,pn({col:!0,map:Vl("suelo",bv),mapaMundo:1/26,pinta:"b.rgb*=.55+.62*texture2D(uMap,vW.xz*.0061+.37).g;b.rgb*=1.34;"}));return Et.frustumCulled=!1,Et.castShadow=!0,Et.renderOrder=5,{malla:Et,alto:P,lejos:E,cx:h,cz:f,rx:p,rz:v}}var ed=(n,t,e)=>Math.sin(n*2.1+e*1.3)*.5+Math.sin(e*3.7-t*2.2)*.3+Math.sin(n*5.3+t*4.1)*.2;function vv(n,t){let e=new ls(t?.86:.7,1,1,30,11),i=[9057568,12145197,13988671,10240295,15112796,12738618].map(a=>new Ct(a)),s=e.attributes.position,r=new Float32Array(s.count*3);for(let a=0;a<s.count;a++){let o=s.getX(a),l=s.getY(a),c=s.getZ(a),u=Math.atan2(c,o),d=l+.5,h=Math.hypot(o,c),f=1+.17*ed(Math.cos(u)*2+n,d*1.2,Math.sin(u)*2)+.06*ed(Math.cos(u)*8,d*6+n,Math.sin(u)*8)+(.055*(Math.floor(d*5+.3)%2)-.02)+.24*Math.pow(1-d,4);h>.01&&(o*=f,c*=f),s.setXYZ(a,o,d+(h<.5?.02:0)+.02*ed(o*3,n,c*3),c);let p=i[Math.floor((d*8+n*3+.35*ed(u,d*3,n))%6+6)%6];r.set([p.r,p.g,p.b],a*3)}return e.setAttribute("color",new ge(r,3)),e.computeVertexNormals(),e}function n_(n,t){let s=[],r=[],a=(v,m)=>{let g=0,x=.55,M=2.3,b=1;for(let C=0;C<4;C++){let y=1-Math.abs(2*xv(v*M+n*13.7,m*M+n*5.1)-1);g+=x*y*y*b,b=nd(y*1.6),x*=.52,M*=2.13}return g},o=[0,1,2].map(v=>{let m=n*2.4+v*2.2,g=v?.3+.12*wo(n,v):.05;return[Math.cos(m)*g,Math.sin(m)*g,v?.55+.3*wo(v,n):1,v?.62:.95]}),l=(v,m)=>{let g=0;for(let[x,M,b,C]of o)g=Math.max(g,b*Math.pow(Math.max(0,1-Math.hypot(v-x,m-M)/C),1.18));return g*(.3+1.05*a(v,m))*en(1,.72,Math.hypot(v,m))};for(let v=0;v<=14;v++)for(let m=0;m<=46;m++){let g=m/46*6.28319,x=Math.pow(v/14,.92),M=Math.cos(g)*x,b=Math.sin(g)*x;if(s.push(M,v<14?l(M,b):-.3,b),v<14&&m<46){let C=v*47+m;r.push(C,C+1,C+46+2,C,C+46+2,C+46+1)}}let c=0;for(let v=1;v<s.length;v+=3)c=Math.max(c,s[v]);for(let v=1;v<s.length;v+=3)s[v]>0&&(s[v]/=c);let u=new Ce;u.setAttribute("position",new We(s,3)),u.setIndex(r),u.computeVertexNormals();let d=u.attributes.normal,h=new Float32Array(s.length),f=new Ct,p=(t?[2107450,2831184,4672620,3356762,11186908]:[4024884,6130242,9146256,6712434,16185853]).map(v=>new Ct(v));for(let v=0;v<=704;v++){let m=s[v*3],g=s[v*3+1],x=s[v*3+2],M=yo(m*7+n,x*7,3),b=1-d.getY(v);f.copy(p[0]).lerp(p[1],en(.3,.62,M)),f.lerp(p[2],en(.3,.46,g+M*.22-.06)).lerp(p[3],en(.3,.62,b)*en(.16,.34,g)),f.lerp(p[4],en(.5,.62,g+(M-.5)*.34-b*.26)),h.set([f.r,f.g,f.b],v*3)}return u.setAttribute("color",new ge(h,3)),u}function wv(n,t,e,i,s){let r=new hn,{alto:a,lejos:o,cx:l,cz:c,rx:u,rz:d}=s,h=(i*7919+131)%2147483647||7,f=()=>(h=h*16807%2147483647)/2147483647,p=(M,b)=>M+f()*(b-M),v=(M,b,C={})=>{let y=[];for(let A=0;A<M*14&&y.length<M;A++){let w=C.lejos||1,R=l+(f()*2-1)*u*w,T=c+(f()*2-1)*d*w,D=o(R,T);if(D<b||C.max&&D>C.max)continue;let P=a(R,T);C.min!==void 0&&P<C.min||C.tope!==void 0&&P>C.tope||C.si&&!C.si(R,T)||y.push([R,P,T,D])}return y},m=(M,b,C,y=!0)=>{let A=Cr(M,b,C,!1);A.castShadow=y,A.renderOrder=1,r.add(A)},g=()=>new Ct(1,1,1).multiplyScalar(p(.74,1.14)),x=()=>pn({col:!0,plano:!0});if(e==="desierto"){let M=x(),b=[0,1,2,3,4].map(A=>Vl("mesa"+A,()=>vv(A*1.7+.4,A>2))),C=[[],[],[],[],[]],y=[];for(let[A,w,R,T]of v(60,34,{lejos:1.25})){let D=Math.min(p(13,46),(T-17)/1.35),P=p(18,70)*(.6+D/60);D<9||y.some(E=>Math.hypot(E[0]-A,E[1]-R)<E[2]+D*.7)||(y.push([A,R,D]),C[Math.floor(f()*5)].push({m:Le(A,w-3,R,0,f()*6.28,0,D,P,D),c:g()}))}for(let A=0;A<40;A++){let w=A/40*6.283+f()*.1,R=p(780,1700),T=l+Math.cos(w)*(R+u*.4),D=c+Math.sin(w)*(R+d*.4),P=p(70,210);C[A%5].push({m:Le(T,a(T,D)-6,D,0,f()*6.28,0,P,p(90,240),P),c:g()})}b.forEach((A,w)=>m(A,M,C[w]))}else if(e==="costa"){let M=new ne(new yn(5200,5200,26,26).rotateX(-Math.PI/2),pn({agua:!0,color:1019816,brillo:[220,2.4,.95],transparente:!1,pinta:"float ho=clamp(length(vW.xz-cameraPosition.xz)*.0012,0.,1.);b.rgb=mix(vec3(.05,.52,.54),vec3(.01,.17,.34),ho);"}));M.position.set(l,t.agua,c),M.updateMatrix(),M.frustumCulled=!1,M.renderOrder=6,r.add(M);let b=[];for(let C=0;C<16;C++){let y=f()*6.283,A=p(900,1900);b.push({m:Le(l+Math.cos(y)*A,t.agua-7.4,c+Math.sin(y)*A,0,f()*6,0,p(60,190),p(26,90),p(60,150)),c:g()})}m(Vl("isla",()=>rv(vv(2.2,!1),(C,y)=>y<.12?15325614:y<.5?6265424:4161349)),x(),b,!1)}else{let M=e==="noche",b=[[],[],[],[]],C=pn({col:!0,plano:!0,map:Vl("suelo",bv),mapaMundo:1/210,pinta:"b.rgb*=.62+.52*texture2D(uMap,vec2(vW.x+vW.z,vW.y*1.7)*.0072).g;b.rgb*=1.36;"});for(let[y,A,w,R,T,D,P]of[[15,620,860,150,250,60,125],[21,1080,1750,300,560,190,400]])for(let E=0;E<y;E++){let I=(E+f()*.8)/y*6.283,L=p(A,w),O=l+Math.cos(I)*(L+u*.45),U=c+Math.sin(I)*(L+d*.45),G=p(R,T),F=a(O,U);for(let[X,at]of[[1,0],[-1,0],[0,1],[0,-1]])F=Math.min(F,a(O+X*G*.8,U+at*G*.8)+26);b[Math.floor(f()*4)].push({m:Le(O,F-10,U,0,f()*6.28,0,G,p(D,P),G*p(.7,1)),c:g()})}b.forEach((y,A)=>y.length&&m(Vl("sierra"+A+M,()=>n_(A+1,M)),C,y,!1))}return{grupo:r,suelta(){r.traverse(M=>{M.isMesh&&(Object.values(Mv).includes(M.geometry)||M.geometry.dispose(),M.material.dispose(),M.dispose?.())})}}}var id=H,i_="varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",sd=(n,t,e={})=>new Ae({vertexShader:i_,fragmentShader:n,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,...e}),Jl=[{dpr:1,ms:0,som:2048,brillo:0,taps:0,af:2},{dpr:1.25,ms:2,som:2048,brillo:1,taps:4,af:4},{dpr:1.5,ms:4,som:4096,brillo:1,taps:6,af:6},{dpr:2,ms:4,som:4096,brillo:1,taps:10,af:16}],rd=class{constructor(t,e){let i=this.r=new Bh({canvas:t,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});this.gl=i.getContext(),i.toneMapping=vi,i.shadowMap.enabled=!0,i.shadowMap.type=$r,i.info.autoReset=!1,i.sortObjects=!0,this.es=new Ai,this.es.matrixWorldAutoUpdate=!0,this.sol=new pl(16777215,3),this.sol.castShadow=!0,this.sol.shadow.autoUpdate=!1,this.es.add(this.sol,this.sol.target),this.cielo=new Vh(i,768),this.es.add(this.cielo.malla),this.somCoche=new Jh(i,e),this.fmt=this.formato(),this.q=new Ai;let s=new Ce;s.setAttribute("position",new We([-1,-1,0,3,-1,0,-1,3,0],3)),this.tri=new ne(s),this.tri.frustumCulled=!1,this.q.add(this.tri),this.qc=new Fs,this.escala=1,this.nivel=-1,this.w=this.h=1,this.bl=[];let r=()=>({value:null}),a=()=>({value:new Gt});this.mPre=sd(`uniform sampler2D t;uniform vec2 px,k;varying vec2 v;vec3 s(vec2 o){return min(texture2D(t,min(v*k+o*px,k-px)).rgb,vec3(24.));}
      void main(){vec3 a=s(vec2(-1.,-1.)),b=s(vec2(1.,-1.)),c=s(vec2(-1.,1.)),d=s(vec2(1.,1.));vec4 w=1./(1.+vec4(max(a.r,max(a.g,a.b)),max(b.r,max(b.g,b.b)),max(c.r,max(c.g,c.b)),max(d.r,max(d.g,d.b))));vec3 e=(a*w.x+b*w.y+c*w.z+d*w.w)/(w.x+w.y+w.z+w.w);float m=max(e.r,max(e.g,e.b)),sa=1.-min(e.r,min(e.g,e.b))/max(m,.001);gl_FragColor=vec4(e*smoothstep(.95,2.1,m)*mix(.16,1.,smoothstep(.12,.6,sa))+e*smoothstep(5.,9.,m)*.6,1.);}`,{t:r(),px:a(),k:a()}),this.mBaja=sd("uniform sampler2D t;uniform vec2 px;varying vec2 v;void main(){vec3 c=texture2D(t,v).rgb*4.;c+=texture2D(t,v+px).rgb+texture2D(t,v-px).rgb+texture2D(t,v+vec2(px.x,-px.y)).rgb+texture2D(t,v+vec2(-px.x,px.y)).rgb;gl_FragColor=vec4(c*.125,1.);}",{t:r(),px:a()}),this.mSube=sd("uniform sampler2D t;uniform vec2 px;uniform float f;varying vec2 v;void main(){vec3 c=texture2D(t,v+vec2(-px.x*2.,0.)).rgb+texture2D(t,v+vec2(px.x*2.,0.)).rgb+texture2D(t,v+vec2(0.,px.y*2.)).rgb+texture2D(t,v-vec2(0.,px.y*2.)).rgb+(texture2D(t,v+px).rgb+texture2D(t,v-px).rgb+texture2D(t,v+vec2(px.x,-px.y)).rgb+texture2D(t,v+vec2(-px.x,px.y)).rgb)*2.;gl_FragColor=vec4(c*.08333*f,1.);}",{t:r(),px:a(),f:{value:1}},{blending:ri,transparent:!0}),this.fin={t:r(),b:r(),px:a(),k:a(),ct:{value:new Gt(.5,.47)},vel:{value:0},turbo:{value:0},tm:{value:0},expo:{value:1},brillo:{value:.55},nit:{value:0},asp:{value:1},velo:{value:0},golpe:{value:0}},this.mFins=Jl.map(o=>sd(`uniform sampler2D t,b;uniform vec2 px,k,ct;uniform float vel,turbo,tm,expo,brillo,nit,asp,velo,golpe;varying vec2 v;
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
      c=mix(c,vec3(1.),golpe);c*=1.-velo;gl_FragColor=vec4(c+(ru-.5)/255.,1.);}`,this.fin,{defines:{TAPS:o.taps,...o.brillo?{BRILLO:1}:{}}})),this.reloj=this.gl.getExtension("EXT_disjoint_timer_query_webgl2"),this.pend=[],this.gpu=0}formato(){let t=this.r,e=this.gl;for(let i of[{format:vl,type:Al},{format:oi,type:Vn}])try{for(;e.getError(););let s=new on(8,8,{...i,samples:4,depthBuffer:!0});t.setRenderTarget(s);let r=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE&&!e.getError();if(t.setRenderTarget(null),s.dispose(),r)return i}catch{t.setRenderTarget(null)}return{}}calidad(t,e){if(t!==this.nivel){this.nivel=t;let i=Jl[t];Nt.uTaps.value=t>1?1:0,iv(i.af,this.r),this.mFin=this.mFins[t],this.tam()}e||this.alDia()}alDia(){let t=Jl[this.nivel],e=this.sol.shadow;e.mapSize.x!==t.som&&(e.mapSize.set(t.som,t.som),e.map?.dispose(),e.map=null,this.sombra())}tam(){let t=innerWidth,e=innerHeight,i=Jl[Math.max(0,this.nivel)],s=Math.min(devicePixelRatio||1,i.dpr);s=Math.min(s,Math.sqrt([16e5,24e5,38e5,84e5][Math.max(0,this.nivel)]/(t*e)));let r=Math.max(2,Math.round(t*s)),a=Math.max(2,Math.round(e*s));this.r.setPixelRatio(1),this.r.setSize(r,a,!1);let o=this.r.domElement.style;o.width=t+"px",o.height=e+"px",this.w=r,this.h=a,this.rt?.dispose();for(let c of this.bl)c.dispose();let l={...this.fmt,minFilter:tn,magFilter:tn,generateMipmaps:!1};if(this.rt=new on(r,a,{...l,samples:i.ms,depthBuffer:!0,stencilBuffer:!1}),this.bl=[],i.brillo)for(let c=0,u=r>>2,d=a>>2;c<5&&u>4&&d>4;c++,u>>=1,d>>=1)this.bl.push(new on(u,d,{...l,depthBuffer:!1}));this.aspecto=t/e}async pon(t,e,i=1,s){let r=ks[e],a=this.turno=(this.turno||0)+1,o=async()=>(await s?.(),this.turno===a),l=yv(t,r,e,i);if(!await o())return l.malla.geometry.dispose(),l.malla.material.dispose(),!1;let c=av(t,r,l.alto);if(!await o())return c.suelta(),l.malla.geometry.dispose(),l.malla.material.dispose(),!1;let u=wv(t,r,e,i,l);if(!await o())return c.suelta(),u.suelta(),l.malla.geometry.dispose(),l.malla.material.dispose(),!1;this.quita(),this.mapa={tr:t,T:r,tema:e,terr:l,pista:c,deco:u},this.es.add(c.grupo,u.grupo,l.malla);for(let d of[c.grupo,u.grupo])d.traverse(h=>{h.matrixAutoUpdate=!1});if(l.malla.matrixAutoUpdate=!1,this.tema!==e){this.tema=e;let d=(h,f)=>h.value.setRGB(...f);Nt.uSol.value.set(...r.sol).normalize(),d(Nt.uLuz,r.luz),d(Nt.uAlto,r.alto),d(Nt.uBajo,r.bajo),d(Nt.uNiebla,r.niebla),d(Nt.uNieblaSol,r.nieblaSol),d(Nt.uCenit,r.cenit),d(Nt.uHoriz,r.horiz),Nt.uNieblaK.value=r.nieblaK,this.fin.expo.value=r.expo,Nt.uFaro.value=r.faros?3.2:0,this.cielo.pon(r),Nt.uCieloK.value=r.faros?1.8:1,Nt.uPiso.value.set(r.asfalto).multiplyScalar(r.faros?.55:1.35)}return this.encaja(t),this.sombra(),!0}quita(){let t=this.mapa;t&&(this.es.remove(t.pista.grupo,t.deco.grupo,t.terr.malla),t.pista.suelta(),t.deco.suelta(),t.terr.malla.geometry.dispose(),t.terr.malla.material.dispose(),this.mapa=null)}encaja(t){let e=Nt.uSol.value,i=new id().crossVectors(new id(0,1,0),e).normalize(),s=new id().crossVectors(e,i),r=[1e9,-1e9,1e9,-1e9,1e9,-1e9],a=new id;for(let h=0;h<t.N;h+=6)a.set(...t.pts[h].p),[a.dot(i),a.dot(s),a.dot(e)].forEach((f,p)=>{r[p*2]=Math.min(r[p*2],f),r[p*2+1]=Math.max(r[p*2+1],f)});let o=34,l=i.clone().multiplyScalar((r[0]+r[1])/2).addScaledVector(s,(r[2]+r[3])/2).addScaledVector(e,r[5]),c=this.sol.shadow.camera,u=(r[1]-r[0])/2+o,d=(r[3]-r[2])/2+o;c.left=-u,c.right=u,c.top=d,c.bottom=-d,c.near=1,c.far=260+r[5]-r[4]+160,this.sol.position.copy(l).addScaledVector(e,260),this.sol.target.position.copy(l),c.updateProjectionMatrix(),this.sol.updateMatrixWorld(),this.sol.target.updateMatrixWorld()}sombra(){this.pideSombra=1}pintaSombra(t){if(this.pideSombra=0,!this.mapa)return;let e=this.r,i=Nt.uSombraK.value,s=Nt.uObra.value,r=[];Nt.uSombraK.value=0,Nt.uObra.value=1e9,this.sol.shadow.needsUpdate=!0,e.shadowMap.needsUpdate=!0,this.es.traverse(l=>{l.visible||(r.push(l),l.visible=!0)});let a=this.rt;if(a.viewport.set(0,0,4,4),a.scissor.set(0,0,4,4),a.scissorTest=!0,e.setRenderTarget(a),e.render(this.es,t),!this.probados){this.probados=1;for(let l of this.mFins)this.pasa(l,null)}e.setRenderTarget(null);for(let l of r)l.visible=!1;let o=this.sol.shadow;Nt.uSombra.value=o.map.depthTexture,Nt.uMSombra.value=o.matrix,Nt.uTexel.value=1/o.mapSize.x,Nt.uSombraK.value=i,Nt.uObra.value=s}async calienta(t){let e=this.r;try{e.setRenderTarget(this.rt);let i=e.compileAsync(this.es,t);e.setRenderTarget(null),await Promise.race([i,new Promise(s=>setTimeout(s,3e3))])}catch{e.setRenderTarget(null)}}pasa(t,e){let i=this.r;this.tri.material=t,i.setRenderTarget(e),i.render(this.q,this.qc)}dibuja(t,e){let i=this.r,s=this.gl,r=Jl[this.nivel];i.info.reset(),this.pideSombra&&!e.escena&&this.pintaSombra(t),Nt.uT.value=e.t%1e3;let a=null;this.reloj&&!this.mide&&(this.recoge(),this.pend.length<4&&(a=s.createQuery(),s.beginQuery(this.reloj.TIME_ELAPSED_EXT,a))),e.coche&&this.somCoche.pinta(e.coche.position,e.coche.quaternion);let o=Math.max(2,Math.round(this.w*this.escala)),l=Math.max(2,Math.round(this.h*this.escala)),c=this.rt;c.viewport.set(0,0,o,l),c.scissor.set(0,0,o,l),c.scissorTest=!0,i.setRenderTarget(c),i.render(e.escena||this.es,t);let u=this.fin,d=this.bl;if(u.k.value.set(o/this.w,l/this.h),u.px.value.set(1/this.w,1/this.h),d.length){let h=this.mPre.uniforms;h.t.value=c.texture,h.k.value.copy(u.k.value),h.px.value.copy(u.px.value),this.pasa(this.mPre,d[0]);let f=this.mBaja.uniforms,p=this.mSube.uniforms;for(let v=1;v<d.length;v++)f.t.value=d[v-1].texture,f.px.value.set(.5/d[v].width,.5/d[v].height),this.pasa(this.mBaja,d[v]);i.autoClear=!1;for(let v=d.length-1;v>0;v--)p.t.value=d[v].texture,p.px.value.set(.5/d[v].width,.5/d[v].height),p.f.value=.85,this.pasa(this.mSube,d[v-1]);i.autoClear=!0,u.b.value=d[0].texture}u.t.value=c.texture,u.vel.value=e.vel||0,u.turbo.value=e.turbo||0,u.velo.value=e.velo||0,u.expo.value=e.escena?1.15:this.mapa?.T.expo??1,u.golpe.value=e.golpe||0,u.tm.value=e.t%100,u.asp.value=Math.min(1.8,this.aspecto),u.nit.value=this.escala<.97?.16:.09,this.pasa(this.mFin,null),a&&(s.endQuery(this.reloj.TIME_ELAPSED_EXT),this.pend.push(a))}recoge(){let t=this.gl;for(;this.pend.length;){let e=this.pend[0];if(!t.getQueryParameter(e,t.QUERY_RESULT_AVAILABLE))break;if(!t.getParameter(this.reloj.GPU_DISJOINT_EXT)){let i=t.getQueryParameter(e,t.QUERY_RESULT)/1e6;i>0&&i<400&&(this.gpu=this.gpu?this.gpu+(Math.min(i,this.gpu*1.6+1.5)-this.gpu)*.15:Math.min(i,30))}t.deleteQuery(e),this.pend.shift()}}};var Ms=()=>new H,jp=(n,t,e)=>n<t?t:n>e?e:n,ad=(n,t,e)=>n+(t-n)*e,Sn=(n,t)=>1-Math.exp(-n*t),wi=Ms(),ui=Ms(),Ci=Ms(),_e=Ms(),od=Ms(),Un=Ms(),Tr=Ms(),Zp=Ms(),s_=Hi(),Cv=Hi(),Sv=[0,0,0],ld=class{constructor(){this.c=new bn(62,1,.4,5200),this.d=new H(0,0,1),this.u=new H(0,1,0),this.p=Ms(),this.m=Ms(),this.dist=6.3,this.lat=0,this.modo=0,this.fov=0,this.snap=!0,this.sac=0,this.t=0,this.ac=0,this.v0=0}aspecto(t){this.c.aspect=t,this.c.updateProjectionMatrix()}sacude(t){this.sac=Math.max(this.sac,t)}abre(t,e){let i=this.c;this.snap||!e?this.fov=t:this.fov+=(t-this.fov)*Sn(e,5),Math.abs(i.fov-this.fov)>.02&&(i.fov=this.fov,i.updateProjectionMatrix())}lado(t,e=0){let i=this.c,s=innerWidth,r=innerHeight,a=i.aspect<1;t?i.setViewOffset(s,r,a?0:-s*.2*t,a?r*.2*t:r*e,s,r):i.view?.enabled&&i.clearViewOffset()}carrera(t,e,i,s,r,a){let o=this.c,l=o.aspect<1,c=s.q2,u=Math.min(1,s.vel/91),d=s.air?1:0;this.cae=0,this.t+=t,Tr.set(c.n[0],c.n[1],c.n[2]),t>0&&(this.ac+=((s.vel-this.v0)/t-this.ac)*Sn(t,8),this.v0=s.vel),wi.set(0,0,1).applyQuaternion(i),ui.set(0,1,0).applyQuaternion(i),this.sac=Math.max(0,this.sac-t*2.6);let h=this.sac*this.sac*.22+u*u*.005+a*.016;if(this.modo===1){o.position.copy(e).addScaledVector(ui,.52).addScaledVector(wi,.62),o.up.copy(ui),Un.copy(o.position).addScaledVector(wi,10).addScaledVector(ui,-.35),o.position.addScaledVector(ui,Math.sin(this.t*83)*h*.35),o.lookAt(Un),this.abre((l?84:68)+13*Math.pow(u,1.6)+a*6,t),this.snap=!1,this.d.copy(wi),this.u.copy(ui);return}d?(ui.multiplyScalar(.45),ui.y+=.55,ui.normalize()):ui.copy(Tr);let f=s.vel<6?0:d?.85:.78*s.dr;f&&(Zp.set(s.v[0],s.v[1],s.v[2]).normalize(),Zp.dot(wi)>.2&&wi.lerp(Zp,f).normalize()),Ci.crossVectors(wi,ui).normalize(),this.snap?(this.d.copy(wi),this.u.copy(ui),this.dist=6.3,this.lat=this.ac=0,this.v0=s.vel):(this.d.lerp(wi,Sn(t,c.loop?16:ad(9,13,u))).normalize(),this.u.lerp(ui,Sn(t,d?2.2:c.loop?14:7)).normalize()),this.dist+=((l?9.6:6.1)+jp(this.ac*.022,-.55,.8)+a*.9-this.dist)*Sn(t,4),od.copy(e),d||od.addScaledVector(Tr,-(s.h-.46)*.8),this.lat+=((d?0:jp(s.giro*s.vel*4e-4,-.025,.025))-this.lat)*Sn(t,4),_e.copy(od).addScaledVector(this.d,-this.dist).addScaledVector(this.u,l?3.3:2),_e.toArray(Sv);let p=xi(r,Sv,s.i,s_);if(!p.gap&&Math.abs(p.d)<15&&p.h>-6){p.h<1&&(_e.x+=p.up[0]*(1-p.h),_e.y+=p.up[1]*(1-p.h),_e.z+=p.up[2]*(1-p.h));let v=Math.abs(p.d)-(10.5-.5);if(v>0&&p.h<4&&!d){let m=-v*Math.sign(p.d);_e.x+=p.r[0]*m,_e.y+=p.r[1]*m,_e.z+=p.r[2]*m}}_e.addScaledVector(Ci,Math.sin(this.t*71)*h).addScaledVector(this.u,Math.sin(this.t*83+1)*h),o.position.copy(_e),o.up.copy(this.u).addScaledVector(Ci,this.lat),o.lookAt(Un.copy(od).addScaledVector(this.d,7).addScaledVector(this.u,l?.9:.8)),this.abre((l?70:54)+15*Math.pow(u,1.6)+a*7,t),this.snap=!1}caida(t,e,i,s){let r=this.c,a=this.d;a.y=0,a.lengthSq()>.01?a.normalize():a.set(0,0,1),this.t+=t,this.sac=Math.max(0,this.sac-t*2.2);let o=this.sac*this.sac*.3;this.cae||(this.cae=1,this.m.copy(e),this.p.copy(r.position));let l=s(e.x,e.z);this.p.x+=i.v[0]*t*.8,this.p.z+=i.v[2]*t*.8,_e.copy(e).addScaledVector(a,-10.5),this.p.x+=(_e.x-this.p.x)*Sn(t,2.2),this.p.z+=(_e.z-this.p.z)*Sn(t,2.2),this.p.y+=(Math.max(e.y,l)+2.6-this.p.y)*Sn(t,7),this.p.y=Math.max(this.p.y,s(this.p.x,this.p.z)+1.9),_e.copy(e),_e.y=Math.max(e.y,l)+.9,this.m.lerp(_e,Sn(t,18)),r.position.copy(this.p),r.position.x+=Math.sin(this.t*71)*o,r.position.y+=Math.sin(this.t*83+1)*o,r.up.set(0,1,0),r.lookAt(this.m),this.abre(r.aspect<1?74:60,t),this.snap=!1}escaparate(t,e,i,s,r,a=1){let o=this.c,l=o.aspect<1,c=r*.32+2.4,u=(l?9.5:6.4)*a,d=s.q2.n;Tr.set(d[0],d[1],d[2]),wi.set(0,0,1).applyQuaternion(i),Ci.crossVectors(wi,Tr),o.position.copy(e).addScaledVector(Ci,Math.sin(c)*u).addScaledVector(wi,Math.cos(c)*u).addScaledVector(Tr,1.15+.5*Math.sin(r*.21)),o.up.copy(Tr),o.lookAt(Un.copy(e).addScaledVector(Tr,.1)),this.snap=!0,this.abre(l?52:40,0),this.snap=!0}dron(t,e,i,s,{alto:r=30,atras:a=62,lado:o=26,mira:l=26,fov:c=58}={}){let u=qe(e,Math.max(0,i-a),Cv),d=Math.sin(s*.35)*o;_e.set(u.p[0]+u.r[0]*d,Math.max(u.p[1],6)+r,u.p[2]+u.r[2]*d);let h=qe(e,Math.min(e.length-1,i+l),Cv);Un.set(h.p[0],Math.min(h.p[1],40)*.8+4,h.p[2]),this.snap?(this.p.copy(_e),this.m.copy(Un)):(this.p.lerp(_e,Sn(t,2.1)),this.m.lerp(Un,Sn(t,3))),this.c.position.copy(this.p),this.c.up.set(0,1,0),this.c.lookAt(this.m),this.abre(this.c.aspect<1?c+22:c,t),this.snap=!1}obra(t,e,i,s){if(!e.lisa){let o=e.N,l=34,c=e.lisa=new Float32Array(o*3);for(let u=0;u<3;u++){let d=0,h=f=>e.pts[f<0?0:f>=o?o-1:f].p[u];for(let f=-l;f<=l;f++)d+=h(f);for(let f=0;f<o;f++)c[f*3+u]=d/(2*l+1),d+=h(f+l+1)-h(f-l)}}this.snap?this.so=i:this.so+=(i-this.so)*Sn(t,3.4);let r=e.lisa,a=(o,l)=>{o=jp(o/e.length*e.N,0,e.N-1.01);let c=Math.floor(o),u=o-c;return l.set(ad(r[c*3],r[c*3+3],u),ad(r[c*3+1],r[c*3+4],u),ad(r[c*3+2],r[c*3+5],u))};a(this.so-12,_e),a(this.so+74,Un),Ci.copy(Un).sub(_e),Ci.set(-Ci.z,0,Ci.x),Ci.lengthSq()>1&&Ci.normalize(),_e.addScaledVector(Ci,Math.sin(s*.5)*20),_e.y=Math.max(_e.y,8)+29+5*Math.sin(s*.37),Un.y=Un.y*.85+5,this.snap?(this.p.copy(_e),this.m.copy(Un)):(this.p.lerp(_e,Sn(t,6)),this.m.lerp(Un,Sn(t,7))),this.c.position.copy(this.p),this.c.up.set(0,1,0),this.c.lookAt(this.m),this.abre(this.c.aspect<1?82:60,t),this.snap=!1}general(t,e,i){let[s,r,a,o]=e,l=(s+r)/2,c=(a+o)/2,u=Math.max(r-s,o-a)*(this.c.aspect<1?.95:.56)+70,d=i*.1+1;_e.set(l+Math.cos(d)*u,u*.52+20,c+Math.sin(d)*u),Un.set(l,6,c),this.snap?(this.p.copy(_e),this.m.copy(Un)):(this.p.lerp(_e,Sn(t,1.6)),this.m.lerp(Un,Sn(t,1.8))),this.c.position.copy(this.p),this.c.up.set(0,1,0),this.c.lookAt(this.m),this.abre(56,t),this.snap=!1}},_v=n=>{let t=1e9,e=-1e9,i=1e9,s=-1e9;for(let r of n.pts)t=Math.min(t,r.p[0]),e=Math.max(e,r.p[0]),i=Math.min(i,r.p[2]),s=Math.max(s,r.p[2]);return[t,e,i,s]};var Wl=(n,t,e)=>n<t?t:n>e?e:n;var cd=class{constructor(){this.T=1/60,this.ref=1/50,this.h=new Float64Array(60),this.o=new Float64Array(60),this.n=0,this.deuda=0,this.fps=60,this.lentos=this.total=0,this.t=0,this.techo=1,this.techoT=0,this.bien=this.mal=this.holgado=0,this.media0=0,this.rendido=!1}medio(t,e,i){let s=0,r=0;for(let a=0;a<e;a++)t[a]>i*.8&&t[a]<i*1.2&&(s+=t[a],r++);return r>e*.1?s/r:0}suaviza(t){if(!(t>0))return 0;if(t>.12)return this.deuda=0,.05;if(this.h[this.n++%60]=t,this.n>=24&&this.n%15===0){let a=Math.min(60,this.n),o=this.o.subarray(0,a);o.set(this.h.subarray(0,a)),o.sort();let l=this.medio(o,a,o[a>>1]),c=this.medio(o,a,o[Math.floor(a*.1)]);l&&(this.T=Wl(l,1/250,1/20)),c&&c<this.ref&&(this.ref=Math.max(c,1/250))}let e=this.T,i=Math.max(1,Math.round(t/e));if(Math.abs(t-i*e)>e*.3)return this.deuda=0,t;let s=i*e;this.deuda+=t-s;let r=Wl(this.deuda,-.02*e,.02*e);return this.deuda-=r,s+r}vigila(t,e,i){if(!(t>0)||t>.25)return 0;let s=Wl(this.ref,1/75,1/50);if(this.t+=t,this.total++,t>s*1.45&&this.lentos++,this.techoT-=t,this.t<.5)return 0;let r=this.t/this.total,a=this.lentos/this.total,o=e.gpu;if(this.fps=1/r,this.t=this.lentos=this.total=0,this.rendido)return 0;let l=e.escala;if(o){let u=o/(s*800);u>1.04||a>.12&&u>.85?l*=Wl(Math.sqrt(1/Math.max(u,1.06)),.82,.97):u<.82&&a<.05&&(l*=1.03)}else a>.08?(l>.97&&(this.media0=r),l-=a>.5?.13:.06,this.techo=Math.max(.6,l+.02),this.techoT=40,this.bien=0):++this.bien>6&&a===0&&(l+=.03,this.bien=0);this.techoT<0&&(this.techo=1),e.escala=Wl(l,.6,o?1:this.techo);let c=e.escala<=.6+.001&&(o?o>s*900:a>.1);return this.mal=c?this.mal+1:0,this.holgado=o&&e.escala>=.999&&o<s*420&&a<.03?this.holgado+1:0,this.mal>(i?2:6)?(this.mal=0,!o&&e.nivel===0&&r>this.media0*.9?(this.rendido=!0,e.escala=1,2):-1):i&&this.holgado>12?(this.holgado=0,1):0}};var Ev=[[.975,1.486,.3],[-.975,1.486,.3],[.955,-1.314,.37],[-.955,-1.314,.37]],Kl=[[14684202,.45,.32,1,.03],[723983,.3,.4,.9,.12],[1382172,.4,.42,.9,.1],[526603,.2,.72,0,1],[263690,0,.05,1,0],[16777215,.05,.35,1,.06],[11901574,1,.3,0,1],[658190,.2,.35,1,.08],[10133933,1,.27,0,1],[15988218,1,.18,0,1],[9146262,1,.45,0,1],[16761856,.1,.35,1,.1],[1381914,0,.82,0,1],[0,0,1,0,1],[0,0,1,0,1],[0,0,1,0,1],[0,0,1,0,1],[0,0,1,0,1]],tm=`
attribute float pid;attribute float ao;uniform mat4 uMSombra;varying vec3 vN,vW,vP,vL,vS;varying float vA;flat varying int vI;
#ifdef RIVAL
invariant gl_Position;
#endif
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
vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;vN=mat3(modelMatrix)*n;vS=(uMSombra*vec4(vW+normalize(vN)*.12,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,Tv=`
precision highp sampler2DShadow;
uniform samplerCube uCielo;uniform float uCieloK,uSombraK,uTexel;uniform sampler2DShadow uSombra;uniform vec3 uSol,uLuz,uPiso,uNorte,uAc,uCol[18],uEmi[18];uniform vec4 uMat[18];
varying vec3 vN,vW,vP,vL,vS;varying float vA;flat varying int vI;
#ifdef DIBUJO
uniform sampler2D uMap;varying vec2 vU;
#endif
#ifdef RIVAL
uniform vec3 uHalo;uniform float uVelo;
#endif
float ln(float d){return clamp(.5-d/max(fwidth(d),1e-5),0.,1.);}
vec3 cie(vec3 d,float l){vec3 c=textureLod(uCielo,vec3(-d.x,d.yz),l).rgb*uCieloK;return mix(c,uPiso,smoothstep(.10+l*.03,-.10-l*.03+.0001,dot(d,uNorte)));}
float ggx(float nh,float a){float d=nh*nh*(a*a-1.)+1.;return a*a/(3.1416*d*d);}
void main(){
 if(vI>12){
 #ifdef VELADO
 gl_FragColor=vec4(uEmi[vI],uVelo);
 #else
 gl_FragColor=vec4(uEmi[vI],1.);
 #endif
 return;}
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
 #ifdef VELADO
 // a medio transparentar no se aprecia el detalle: luz del cielo, sol con una sola lectura de sombra y un reflejo
 if(uSombraK>0.&&vS.x>0.&&vS.x<1.&&vS.y>0.&&vS.y<1.)s=mix(1.,texture(uSombra,vec3(vS.xy,vS.z-.0004)),uSombraK);
 float fr=(.04+.96*pow(1.-nv,5.))*m.z;vec3 col=c*(1.-.6*m.x)*(cie(N,8.3)*vA+uLuz*nl*s*mix(1.,vA,.35))*(1.-fr)+cie(reflect(-V,N),2.5)*mix(vec3(fr),c,m.x*.6)*mix(vA,1.,.3);
 #else
 if(uSombraK>0.&&vS.x>0.&&vS.x<1.&&vS.y>0.&&vS.y<1.){float z=vS.z-.0004;s=mix(1.,(texture(uSombra,vec3(vS.xy+vec2(uTexel,0.),z))+texture(uSombra,vec3(vS.xy-vec2(uTexel,0.),z)))*.5,uSombraK);}
 vec3 L=uLuz*nl*s*mix(1.,vA,.35),H=normalize(V+uSol),R=reflect(-V,N),f0=mix(vec3(.04),c,m.x),df=c*(1.-m.x);float nh=max(dot(N,H),0.),vh=max(dot(V,H),0.);
 vec4 r=m.y*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);float a4=min(r.x*r.x,exp2(-9.28*nv))*r.x+r.y;vec2 ab=vec2(-1.04,1.04)*a4+r.zw;float a=m.y*m.y,lo=max(0.,log2(1000.*a));
 vec3 col=df*(cie(N,8.3)*vA+L)+cie(R,lo)*(f0*ab.x+ab.y)*mix(vA,1.,.12)+L*ggx(nh,max(a,.02))*(f0+(1.-f0)*pow(1.-vh,5.))*.25/mix(1.,nv*.5+.5,m.y);
 if(m.z>0.){float f=(.04+.96*pow(1.-nv,5.))*m.z,g=smoothstep(.05,.75,vA);col=col*(1.-f)+cie(R,max(0.,log2(1.+1000.*m.w*m.w)))*f*g+L*min(ggx(nh,.02),60.)*(.04+.96*pow(1.-vh,5.))*.25*m.z;}
 #endif
 col+=uEmi[vI];
 #ifdef RIVAL
 col+=uHalo*pow(1.-nv,3.);
 #ifdef VELADO
 al*=uVelo;
 #endif
 #endif
 gl_FragColor=vec4(col,al);}`;function Bv(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new jr(i);return s.colorSpace=Mn,s.anisotropy=4,s}var da;function Rv(){if(da)return da;da={};let n=window.COCHE,t=Uint8Array.from(atob(n.d),e=>e.charCodeAt(0)).buffer;window.COCHE=null;for(let e of["cuerpo","rueda","rotulo","dorsal"]){let i=n.c[e],s=new Yr(new Int16Array(t,i.p,i.v*4),4),r=new Yr(new Int8Array(t,i.n,i.v*4),4),a=i.b===2?Uint16Array:Uint32Array,o=i.u===void 0?null:new ge(new Float32Array(t,i.u,i.v*2),2),l=[new as(s,3,0,!0),new as(s,1,3,!1),new as(r,3,0,!0),new as(r,1,3,!0)];da[e]=[[i.x,i.i,i.ci],[i.y,i.l,i.cl]].map(([c,u,d])=>{let h=new Ce;return h.setAttribute("position",l[0]),h.setAttribute("pid",l[1]),h.setAttribute("normal",l[2]),h.setAttribute("ao",l[3]),o&&h.setAttribute("uv",o),h.setIndex(new ge(new a(t,c,u),1)),d&&(h.addGroup(0,d,0),h.addGroup(d,u-d,1)),h.boundingSphere=new Yn(new H,4),h})}return da.e=n.c.e,da.w=n.c.w,da}var Iv=()=>Kl.map(n=>new we(n[1],n[2],n[3],n[4])),r_={13:[2.2,.15,.07],14:[.12,.01,.006],15:[.9,.06,.03],16:[3.4,3.6,4]},a_,o_=()=>a_||={uMat:{value:Iv()},uEmi:{value:Kl.map((n,t)=>new Ct(...r_[t]||[0,0,0]))}},em=n=>{let t=new Ct(n);return .3*t.r+.59*t.g+.11*t.b>.42?789777:16053492};function Lv(n,t,e,i){t.value.set(i||em(e)),n.value[0].set(e),n.value[5].copy(t.value)}function Dv(){let n=Rv(),t=new hn,e={value:new Ct(1,1,1)},i={value:Kl.map(T=>new Ct(T[0]))},s={value:1},r={value:new Ct},a={value:null};t.position.set(0,-.46,-.086);let o=(T,D={})=>new Ae({vertexShader:tm,fragmentShader:Tv,uniforms:{...Nt,...o_(),uAc:e,uCol:i,uVelo:s,uHalo:r,uMap:a},defines:{ESC:n.e.toFixed(4),RIVAL:1,...T},side:Ge,...D}),l={transparent:!0,depthWrite:!1},c=T=>new Ae({vertexShader:tm,fragmentShader:"void main(){gl_FragColor=vec4(0.);}",uniforms:{uMSombra:Nt.uMSombra},defines:{ESC:n.e.toFixed(4),RIVAL:1,...T},side:Ge,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),u=[o({}),o({VELADO:1},l)],d=[o({RUEDA:1}),o({RUEDA:1,VELADO:1},l)],h=o({DIBUJO:1,VELADO:1},{...l,polygonOffset:!0,polygonOffsetFactor:-2}),f=T=>(T.frustumCulled=!1,t.add(T),T),p=new Yt,v=new ze,m=new ii,g=new H,x=new H,M=T=>{let D=new nr(n.rueda[1],T,4);return Ev.forEach(([P,E,I],L)=>D.setMatrixAt(L,p.compose(g.set(P,.375,E),v.setFromEuler(m.set(0,P<0?Math.PI:0,0)),x.set(I/n.w,1,1)))),f(D)},b=f(new ne(n.cuerpo[1],u[0])),C=M(d[0]),y=f(new ne(n.dorsal[1],h)),A=f(new ne(n.cuerpo[1],c({}))),w=M(c({RUEDA:1}));A.renderOrder=w.renderOrder=43;let R=null;return{root:t,velo(T){s.value=T;let D=T>.985;if(D===R)return;R=D;let P=D?0:1;b.material=u[P],C.material=d[P],b.renderOrder=C.renderOrder=D?-1:44,y.renderOrder=D?1:45,A.visible=w.visible=!D},viste(T,D,P,E){Lv(i,e,T),r.value.set(P).multiplyScalar(E),y.visible=!!D,D&&(a.value=Nv(D))}}}var l_={},Nv=n=>l_[n]||=Bv(256,256,t=>{t.clearRect(0,0,256,256),t.fillStyle="#fff",t.beginPath(),t.arc(128,128,122,0,7),t.fill(),t.lineWidth=10,t.strokeStyle="#111",t.beginPath(),t.arc(128,128,110,0,7),t.stroke(),t.fillStyle="#111",t.font='italic 900 160px Titulos,"Arial Black",Arial,sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(String(n),124,138,190)});function Fv(){let n=Rv(),t=new hn,e=new hn;e.position.set(0,-.46,-.086),t.add(e);let i={value:new Ct(1,1,1)},s={value:Kl.map(E=>new Ct(E[0]))},r={value:Iv()},a={value:Kl.map(()=>new Ct(0,0,0))},o=a.value,l=(E={},I={},L={})=>new Ae({vertexShader:tm,fragmentShader:Tv,uniforms:{...Nt,uAc:i,uCol:s,uMat:r,uEmi:a,...L},defines:{ESC:n.e.toFixed(4),...E},...I}),c=(E,I,L=-1,O=e)=>{let U=new ne(E[1],I);return U.renderOrder=L,U.frustumCulled=!1,U.geos=E,O.add(U),U},u=c(n.cuerpo,[l(),l({},{side:Ge})]),d={value:Bv(1024,152,(E,I,L)=>{E.clearRect(0,0,I,L),E.fillStyle="#fff",E.font='italic 900 132px Titulos,"Arial Black",Arial,sans-serif',E.textAlign="center",E.textBaseline="middle",E.fillText("BERGA-MANIA",I/2,L/2+8,I-20)})},h={value:null},f={transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2},p=c(n.rotulo,l({DIBUJO:1},f,{uMap:d}),1),v=c(n.dorsal,l({DIBUJO:1},f,{uMap:h}),1),m=new Ds(new Float32Array(4),1).setUsage(oo);for(let E of n.rueda)E.setAttribute("giro",m);let g=new nr(n.rueda[1],l({RUEDA:1},{side:Ge}),4);g.geos=n.rueda,g.renderOrder=-1,g.frustumCulled=!1,g.instanceMatrix.setUsage(oo),e.add(g);let x=new Ae({transparent:!0,depthWrite:!1,blending:ri,side:Ge,toneMapped:!1,uniforms:{k:{value:0},t:{value:0}},vertexShader:"varying vec2 v;uniform float k,t;void main(){v=uv;vec3 p=position;p.xy*=1.+.25*sin(t*70.+p.z*9.)*(1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 v;uniform float k;void main(){float a=pow(clamp(1.-v.y,0.,1.),1.4);vec3 c=mix(vec3(1.,.32,.05),vec3(.25,.55,1.),1.-smoothstep(.0,.35,v.y));gl_FragColor=vec4(c*a*k*3.2,1.);}"}),M=[-1,1].map(E=>{let I=new ls(.012,.062,1,12,6,!0);I.translate(0,.5,0),I.rotateX(-Math.PI/2);let L=new ne(I,x);return L.position.set(E*.115,.405,-2.06),L.visible=!1,L.renderOrder=46,e.add(L),L}),b=new Yt,C=new ze,y=new ii,A=new H,w=new H,R=[0,0,0,0],T=[u,p,v,g],D=!1;o[16].setRGB(.87,.92,1).multiplyScalar(4);let P={root:t,body:e,detalle(E){if(E!==D){D=E;for(let I of T)I.geometry=I.geos[E?0:1]}},viste(E,I,L){Lv(s,i,E,L),h.value=Nv(I)},calor:0,mueve(E,I,L){let O=0;for(let F=0;F<4;F++){let X=(E.comp?.[F]??.06)-.06,at=Math.max(-.075,Math.min(.045,X)),[dt,Et,k]=Ev[F],V=Math.sign(dt);O+=(X-at)/4,R[F]=(R[F]+(F<2?E.vel:E.brake>.3&&E.dr>.4?E.vel*.25:E.vel*(1+(E.dr||0)*.5))*I/.375)%6.28318,m.array[F]=R[F]*V,g.setMatrixAt(F,b.compose(A.set(dt,.375+at,Et),C.setFromEuler(y.set(0,(F<2?-E.delta:0)+(V<0?Math.PI:0),0)),w.set(k/n.w,1,1)))}m.needsUpdate=g.instanceMatrix.needsUpdate=!0,e.position.y=-.46+Math.max(-.02,Math.min(.12,O)),this.calor=Math.max(0,Math.min(1,this.calor+(E.brake*Math.min(1,E.vel/40)*1.6-.55)*I)),o[10].setRGB(1,.07,.005).multiplyScalar(this.calor*this.calor*5);let U=E.brake>.1?1:0,G=E.boost||0;o[13].setRGB(1,.07,.03).multiplyScalar(1.3+U*4.2),o[14].setRGB(1,.1,.05).multiplyScalar(.1+U*3.4),o[15].setRGB(1,.07,.03).multiplyScalar(.7+U*3),o[17].setRGB(1,.4,.1).multiplyScalar(G*5),x.uniforms.k.value=G,x.uniforms.t.value=L%100;for(let F of M)F.visible=G>.02,F.scale.set(1,1,(.35+.75*G)*(1+.22*Math.sin(L*91+F.position.x*9)))}};return P.viste("#e0102a",1),P}var ud=(n,t,e)=>n<t?t:n>e?e:n,nm=(n,t,e)=>n+(t-n)*e,c_=[1,2,4,6],u_=[16,30,42,60],h_=.45,fd=()=>new H,Si=fd(),Co=fd(),ql=fd(),hd=fd(),d_=new ze,Pv=new Yt,f_=Hi(),So=[0,0,0],p_=()=>new Ae({transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-7,polygonOffsetUnits:-7,uniforms:{a:{value:1}},vertexShader:"varying vec2 v;void main(){v=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float a;void main(){vec2 d=max(abs(v)-vec2(.55,1.6),0.);gl_FragColor=vec4(0.,0.,.01,exp(-dot(d,d)*3.4)*a*(1.-smoothstep(1.,1.6,abs(v.x)))*(1.-smoothstep(2.2,2.9,abs(v.y))));}"}),Uv={},m_=new yn(3.2,5.8).rotateX(-Math.PI/2),Ov=(n,t)=>ci(512,96,(e,i,s)=>{e.clearRect(0,0,i,s),e.font='italic 800 62px Titulos,"Arial Narrow",Arial,sans-serif';let r=Math.min(i-70,e.measureText(n).width),a=(i-r)/2-24,o=(i+r)/2+24;e.fillStyle="rgba(9,13,28,.82)",e.beginPath(),e.moveTo(a+12,8),e.lineTo(o+12,8),e.lineTo(o-6,s-8),e.lineTo(a-6,s-8),e.fill(),e.fillStyle=t,e.beginPath(),e.moveTo(a-3,s-22),e.lineTo(o-3,s-22),e.lineTo(o-6,s-8),e.lineTo(a-6,s-8),e.fill(),e.fillStyle="#fff",e.textAlign="center",e.textBaseline="middle",e.fillText(n,i/2+3,s/2-5,i-70)},{rep:!1,aniso:1}),dd=class{constructor(t){this.es=t,this.L=[],this.hay=0,this.puestos=[]}prepara(t){for(;this.L.length<t;){let e=new hn,i=Dv(),s=lv(),r=new ne(m_,p_()),a=new al(new no({transparent:!0,depthWrite:!1,toneMapped:!1,map:Uv[""]||=Ov(" ","#fff")}));r.matrixAutoUpdate=!1,r.frustumCulled=!1,r.renderOrder=41,a.renderOrder=52,a.frustumCulled=!1,e.add(i.root,s.root),i.velo(1),e.visible=r.visible=a.visible=!1,this.es.add(e,r,a),this.L.push({root:e,fino:i,lejos:s,som:r,rot:a,i:0,quien:null,d:0})}return this}viste(t,e){let i=e.num+e.color+e.pint+e.nombre+e.halo;if(t.quien===i)return;t.quien=i;let s=e.halo??h_;t.fino.viste(e.pint,e.num,e.color,s),t.lejos.viste(e.pint,em(e.pint),e.color,s),t.rot.material.map=Uv[e.nombre+e.color]||=Ov(e.nombre||" ",e.color)}async calienta(t){if(this.listo)return;this.listo=!0;let e=this.prepara(1).L[0];this.viste(e,{color:"#ffffff",pint:"#ffffff",num:1,nombre:" "});for(let i of[.5,1])e.fino.velo(i),await t()}pinta(t,e,{cam:i,tr:s,yo:r=null,nivel:a=2,rotulos:o=3}){e=Math.max(0,e);let l=Math.floor(e*30),c=e*30-l,u=0;this.prepara(t.length);let d=this.puestos;d.length=0;for(let f=0;f<this.L.length;f++){let p=this.L[f],v=t[f],m=v&&v.g;if(!m||l>=m.length){p.root.visible&&(p.root.visible=!1),p.som.visible=p.rot.visible=!1;continue}this.viste(p,v),p.sin=v.sin;let g=m[l],x=m[Math.min(m.length-1,l+1)];p.root.visible=!0,p.root.position.set(nm(g[0],x[0],c),nm(g[1],x[1],c),nm(g[2],x[2],c)),p.root.quaternion.set(g[3],g[4],g[5],g[6]).slerp(d_.set(x[3],x[4],x[5],x[6]),c),p.d=p.root.position.distanceTo(i.position),d.push(p),u++}d.sort((f,p)=>f.d-p.d);let h=0;for(let f=0;f<d.length;f++){let p=d[f],v=p.root.position,m=r?ud((v.distanceTo(r)-2)/6,.1,1):1,g=m<.985||f<c_[a]&&p.d<u_[a];p.fino.root.visible=g&&!p.sin,p.lejos.root.visible=!g&&!p.sin,g&&p.fino.velo(m),v.toArray(So);let x=s.pts[p.i]||s.pts[0];(x.p[0]-So[0])**2+(x.p[1]-So[1])**2+(x.p[2]-So[2])**2>900&&(p.i=this.busca(s,So));let M=xi(s,So,p.i,f_);p.i=M.i;let b=M.h-.46,C=!M.gap&&Math.abs(M.d)<10.4&&b>-.4&&b<5&&p.d<160&&!p.sin;p.som.visible=C,C&&(Co.fromArray(M.n),ql.set(0,0,1).applyQuaternion(p.root.quaternion),ql.addScaledVector(Co,-ql.dot(Co)).normalize(),Si.crossVectors(Co,ql),hd.copy(v).addScaledVector(Co,-M.h+.035),Pv.makeBasis(Si,Co,ql).setPosition(hd),p.som.matrix.copy(Pv),p.som.matrixWorldNeedsUpdate=!0,p.som.material.uniforms.a.value=.62*(1-b/5)*Math.max(.25,m));let y=ud(p.d*.062*Math.tan(i.fov*Math.PI/360),.3,8),A=(r?ud((p.d-9)/5,0,1):1)*(1-ud((p.d-190)/60,0,1)),w=A>.02&&h<o;if(w)if(hd.set(v.x,v.y,v.z).addScaledVector(i.up,1.25+y*.62),Si.copy(hd).project(i),Si.z>1)w=!1;else{let R=0;for(let T=0;T<f;T++){let D=d[T];D.nx!==void 0&&Math.abs(D.nx-Si.x)<.17&&Math.abs(D.ny-Si.y-R)<.062&&(R=D.ny+.066-Si.y)}R>.3?w=!1:(p.nx=Si.x,p.ny=Si.y+R,Si.y+=R,Si.unproject(i),p.rot.position.copy(Si))}p.rot.visible=w,w?(h++,p.rot.scale.set(y*512/96,y,1),p.rot.material.opacity=A):p.nx=void 0}for(let f of d)f.nx=void 0;return this.hay=u,u}busca(t,e){let i=1e9,s=0;for(let r=0;r<t.N;r+=5){let a=t.pts[r].p,o=(a[0]-e[0])**2+(a[1]-e[1])**2+(a[2]-e[2])**2;o<i&&(i=o,s=r)}return s}quita(){if(!(!this.hay&&!this.L.some(t=>t.root.visible))){for(let t of this.L)t.root.visible=t.som.visible=t.rot.visible=!1;this.hay=0}}};var To=(n,t,e)=>n<t?t:n>e?e:n,_o=(n,t,e)=>n+(t-n)*e,Eo=(n,t)=>1-Math.exp(-n*t),Qi=()=>new H,g_=1.5,im=2.4,Ro=Qi(),fa=Qi(),Wn=Qi(),pd=Qi(),_i=Qi(),A_=new Yt,Bo=new ze,bs=Hi(),sm=Hi(),Ei=[0,0,0];function v_(n,t){let e=n.length,i=n.slice();if(e<3)return i;let s=n[e-1],r=n[e-2],a=Math.hypot(s[0]-r[0],s[1]-r[1],s[2]-r[2])*30,o=0,l=1e18;for(let h=0;h<t.N;h+=3){let f=t.pts[h].p,p=(f[0]-s[0])**2+(f[1]-s[1])**2+(f[2]-s[2])**2;p<l&&(l=p,o=h)}Ei[0]=s[0],Ei[1]=s[1],Ei[2]=s[2];let c=xi(t,Ei,o,sm),u=To(c.d,-8,8),d=c.s;for(let h=0;h<im*30;h++){a=Math.max(0,a-1.5),d+=a/30;let f=qe(t,d,bs);fa.fromArray(f.up),Wn.fromArray(f.t),Ro.crossVectors(fa,Wn),Bo.setFromRotationMatrix(A_.makeBasis(Ro,fa,Wn)),i.push([f.p[0]+f.r[0]*u+f.up[0]*.46,f.p[1]+f.r[1]*u+f.up[1]*.46,f.p[2]+f.r[2]*u+f.up[2]*.46,Bo.x,Bo.y,Bo.z,Bo.w])}return i}var md=class{constructor(){this.L=[],this.on=!1,this.t=0,this.pos=Qi(),this.q=new ze,this.v=0,this.n=[0,1,0],this.corte=0,this.toma=null,this.cam={p:Qi(),m:Qi(),fov:40}}pon(t,e){let i=t.length;return this.tr=e,this.L=t.map((s,r)=>{let a=Math.floor(r/6),o=Math.min(6,i-a*6),l=i<2?0:(r%6-(o-1)/2)*3*(r%2,1),c=v_(s.g,e),u=c.length,d=Math.min(u,105);for(let h=0;h<d;h++){let f=1-h/d,p=f*f*(3-2*f),v=c[h],m=e.s0??6,g=qe(e,m,bs),x=l*p,M=a*7*p;c[h]=[v[0]+g.r[0]*x-g.t[0]*M,v[1]+g.r[1]*x-g.t[1]*M,v[2]+g.r[2]*x-g.t[2]*M,v[3],v[4],v[5],v[6]]}return{...s,g:c,i:0,s:0,sin:r===0}}),this.dura=Math.max(...t.map(s=>s.t))+im,this.on=i>0,this.empieza(),this.on}empieza(){this.t=-g_,this.toma=null,this.corte=0,this.orden=0;for(let t of this.L)t.i=0,t.s=0}quita(){this.on=!1,this.L=[]}paso(t){this.t+=t;let e=this.L[0].g,i=To(this.t,0,(e.length-1.01)/30)*30,s=Math.floor(i),r=i-s,a=e[s],o=e[s+1];this.pos.set(_o(a[0],o[0],r),_o(a[1],o[1],r),_o(a[2],o[2],r)),this.q.set(a[3],a[4],a[5],a[6]).slerp(Bo.set(o[3],o[4],o[5],o[6]),r),this.v=this.t>0?Math.hypot(o[0]-a[0],o[1]-a[1],o[2]-a[2])*30:0,this.v>160&&(this.v=0);let l=-1;for(let c of this.L){let u=c.g[Math.min(c.g.length-1,Math.max(0,Math.floor(this.t*30)))];Ei[0]=u[0],Ei[1]=u[1],Ei[2]=u[2];let d=this.tr.pts[c.i].p;(d[0]-Ei[0])**2+(d[1]-Ei[1])**2+(d[2]-Ei[2])**2>2500&&(c.i=this.busca(Ei,c.i));let h=xi(this.tr,Ei,c.i,sm);c.i=h.i,c.s=h.s,c===this.L[0]&&(this.n[0]=h.n[0],this.n[1]=h.n[1],this.n[2]=h.n[2]),h.s>l&&this.t<c.t+.4&&(l=h.s,this.lider=c)}return this.lider||(this.lider=this.L[0]),this.t>this.dura}busca(t,e){let i=1e18,s=e;for(let r=0;r<this.tr.N;r+=4){let a=this.tr.pts[r].p,o=(a[0]-t[0])**2+(a[1]-t[1])**2+(a[2]-t[2])**2;o<i&&(i=o,s=r)}return s}motor(){let t=1;for(;t<5&&this.v*Pt.rel[t]>.95*Pt.rpm;)t++;return{marcha:t,rpm:To(this.v*Pt.rel[t]/Pt.rpm,.1,1)}}donde(t,e){let i=this.lider.g,s=To(t*30,0,i.length-1.01),r=Math.floor(s),a=s-r;return e.set(_o(i[r][0],i[r+1][0],a),_o(i[r][1],i[r+1][1],a),_o(i[r][2],i[r+1][2],a))}tripode(t,e,{lado:i,fuera:s=4,alto:r=3.6}){let{tr:a}=this,o=qe(a,t,bs);for(let[l,c,u]of[[i,s,r],[-i,s,r],[i,s+6,r+5],[-i,s+6,r+5]]){let d=o.p[0]+o.r[0]*l*(10.5+c),h=o.p[2]+o.r[2]*l*(10.5+c),f=o.p[1]+o.r[1]*l*(10.5+c)+u;if(!(f<e(d,h)+1.6||Tl(a,d,h,f-3,f+3,t,10.5+3,60)))return Qi().set(d,f,h)}return null}elige(t){let{tr:e}=this,i=this.lider.s,s=Math.max(30,this.v),r=e.abierta?e.meta+60:e.length,a=(p,v,m)=>{for(let g=p;g<v;g+=6)if(qe(e,g,bs)[m])return g;return-1},o=this.orden++;if(this.t<0)return{k:"fija",p:this.tripode((e.s0??6)+24,t,{lado:1,fuera:-5.5,alto:1.5})||Qi().copy(this.pos).add(pd.set(4,3,9)),hasta:1.7,zoom:9};let l=a(i+8,i+s*2.4,"loop");if(l>0){let p=l;for(;p<r&&qe(e,p,bs).loop;)p+=4;let v=qe(e,Math.max(2,l-40),bs),m=qe(e,p+4,sm),g=(m.p[0]-v.p[0])*v.r[0]+(m.p[2]-v.p[2])*v.r[2],x=-Math.sign(g||1)*7;return{k:"fija",p:Qi().set(v.p[0]+v.r[0]*x,v.p[1]+6.5,v.p[2]+v.r[2]*x),s:p+26,zoom:27}}let c=a(i+10,i+s*2.2,"gap");if(c>0){let p=this.tripode(c+34,t,{lado:o%2?1:-1,fuera:3,alto:2.2});if(p)return{k:"fija",p,s:c+95,zoom:11}}let u=["fija","heli","delante","fija","heli","baja"][o%6];if(u==="heli"||u==="delante")return{k:u,dura:u==="heli"?4.4:3.2};let d=Math.min(r-4,i+To(s*1.35,45,120));for(let p of[...e.cps,e.meta??1e9])d>p-14&&d<p+34&&(d=p-16);let h=qe(e,d,bs),f=this.tripode(d,t,{lado:Math.abs(h.kr)>.002?-Math.sign(h.kr):o%2?1:-1,fuera:u==="baja"?-1.5:4,alto:u==="baja"?1:5});return f?{k:"fija",p:f,s:d+42,zoom:u==="baja"?8:10}:{k:"heli",dura:3.6}}camara(t,e,i){let s=this.cam,r=this.toma;this.corte+=e;let a=!r||r.hasta!==void 0&&this.t>r.hasta||r.s!==void 0&&this.lider.s>r.s||r.dura&&this.corte>r.dura||this.corte>7||r.quien!==this.lider&&this.corte>1.2&&r.k!=="fija",o=!1;a&&(!r||this.t<this.dura-im-.3||this.lider.s<5)&&(r=this.toma=this.elige(i),r.quien=this.lider,this.corte=0,o=!0),this.donde(this.t,pd),this.donde(this.t+.12,_i);let l=this.lider.s,c=t.aspect<1,u=40;if(r.k==="fija"){s.p.copy(r.p),_i.y+=.4;let h=s.p.distanceTo(_i);u=To(Math.atan(r.zoom/h)*114.6,15,62),o?s.m.copy(_i):s.m.lerp(_i,Eo(e,13))}else if(r.k==="heli"){let h=l;for(let v of this.L)v.s>l-48&&v.s<h&&(h=v.s);let f=qe(this.tr,Math.max(0,h-17),bs);Wn.fromArray(f.p),Ro.fromArray(f.r),Wn.addScaledVector(Ro,Math.sin(this.t*.7)*7),Wn.y=Math.max(f.p[1]+7.5,i(Wn.x,Wn.z)+5);let p=qe(this.tr,Math.min(this.tr.length-1,l+12),bs);_i.set(p.p[0],p.p[1]+1,p.p[2]).lerp(pd,.5),o?(s.p.copy(Wn),s.m.copy(_i)):(s.p.lerp(Wn,Eo(e,4)),s.m.lerp(_i,Eo(e,7))),s.p.y=Math.max(s.p.y,i(s.p.x,s.p.z)+4),u=50}else{let h=qe(this.tr,l+10,bs);Wn.fromArray(h.p),Ro.fromArray(h.r),fa.fromArray(h.up),Wn.addScaledVector(Ro,3.4).addScaledVector(fa,1.9),_i.copy(pd).addScaledVector(fa,.3),o?(s.p.copy(Wn),s.m.copy(_i)):(s.p.lerp(Wn,Eo(e,16)),s.m.lerp(_i,Eo(e,16))),u=50}c&&(u=Math.min(78,u*1.6)),s.fov=o?u:s.fov+(u-s.fov)*Eo(e,4),t.position.copy(s.p),t.up.set(0,1,0),r.k==="delante"&&t.up.copy(fa),t.lookAt(_i.copy(s.m).add(Wn.set(Math.sin(this.t*1.7),Math.sin(this.t*2.3+1),0).multiplyScalar(.0035*s.p.distanceTo(s.m)))),Math.abs(t.fov-s.fov)>.02&&(t.fov=s.fov,t.updateProjectionMatrix())}};var hi={lista:!1,instala:null,cambia:()=>{}};if(/^https:$/.test(location.protocol)&&/(^|\.)github\.io$/.test(location.hostname)||/^(localhost|127\.0\.0\.1)$/.test(location.hostname))try{if("serviceWorker"in navigator){navigator.serviceWorker.addEventListener("message",t=>{t.data?.t==="swready"&&!hi.lista&&(hi.lista=!0,hi.cambia())});let n=()=>navigator.serviceWorker.register("sw.js").then(t=>{let e=()=>(t.active||navigator.serviceWorker.controller)?.postMessage("status");e(),navigator.serviceWorker.ready.then(e),setTimeout(()=>t.update().catch(()=>{}),8e3)}).catch(()=>{});document.readyState==="complete"?n():addEventListener("load",n)}addEventListener("beforeinstallprompt",n=>{n.preventDefault(),hi.instala=n,hi.cambia()}),addEventListener("appinstalled",()=>{hi.instala=null,hi.cambia()})}catch{}var Hv=()=>{try{navigator.serviceWorker?.getRegistration().then(n=>n?.update()).catch(()=>{})}catch{}};var Vi=()=>new H,me=Math.random,zv=[5,2.6,.7,1],x_=[1.3,1.5,1.7,0],M_=[.92,.97,1];function b_(){let n=9,t=()=>(n=n*16807%2147483647)/2147483647,e=128;return ci(e*2,e*2,(i,s,r)=>{let a=i.createImageData(s,r),o=Array.from({length:4096},t),l=(c,u)=>{let d=Math.floor(c),h=Math.floor(u),f=c-d,p=u-h,v=f*f*(3-2*f),m=p*p*(3-2*p),g=(x,M)=>o[(x&63)+(M&63)*64];return(g(d,h)*(1-v)+g(d+1,h)*v)*(1-m)+(g(d,h+1)*(1-v)+g(d+1,h+1)*v)*m};for(let c=0;c<4;c++)for(let u=0;u<e;u++)for(let d=0;d<e;d++){let h=(d+.5)/e-.5,f=(u+.5)/e-.5,p=Math.hypot(h,f),v=l(h*6+c*13+20,f*6+20)*.5+l(h*13+c*7+20,f*13+30)*.3+l(h*27+40,f*27+c*11+20)*.2,m=Math.max(0,Math.min(1,(.47-p-(v-.5)*.34)/.3))*Math.max(0,Math.min(1,(.485-p)/.12)),g=(((c>>1)*e+u)*s+(c&1)*e+d)*4,x=255*Math.min(1,.62+.5*v-f*.42);a.data[g]=a.data[g+1]=a.data[g+2]=x,a.data[g+3]=255*m*m*(3-2*m)}i.putImageData(a,0,0)},{srgb:!1,rep:!1,aniso:1})}function Gv(n){let e=new Float32Array(900),i=new Float32Array(300*4),s=new Float32Array(300*3),r=Array.from({length:300},()=>({v:0,vida:1,p:Vi(),d:Vi(),s0:1,s1:3,a:.5,r:0,g:0})),a=oo,o=(V,j)=>new ge(V,j).setUsage(a),l=new Yn(Vi(),1e9),c=0,u=0,d=new Ce;d.setAttribute("position",o(e,3)),d.setAttribute("dat",o(i,4)),d.setAttribute("col",o(s,3)),d.boundingSphere=l;let h=new Ae({transparent:!0,depthWrite:!1,uniforms:{t:{value:b_()},luz:{value:1},alto:{value:800},tope:{value:512},pn:{value:new we(0,1,0,99)}},vertexShader:"attribute vec4 dat;attribute vec3 col;varying vec4 k;varying vec2 q;varying vec3 c,s;uniform vec4 pn;uniform float alto,tope,luz;void main(){vec4 p=modelViewMatrix*vec4(position,1.);s=vec3((mat3(viewMatrix)*pn.xyz).xy*dat.x,dot(pn.xyz,position)+pn.w);float a=dat.y*smoothstep(1.4,5.,-p.z);k=vec4(sin(dat.z),cos(dat.z),a,0.);q=vec2(mod(dat.w,2.),floor(dat.w*.5));c=col*luz;gl_Position=a<.004?vec4(2.,2.,2.,1.):projectionMatrix*p;gl_PointSize=min(tope,dat.x*alto*projectionMatrix[1][1]/-p.z);}",fragmentShader:"uniform sampler2D t;varying vec4 k;varying vec2 q;varying vec3 c,s;void main(){vec2 u=gl_PointCoord-.5;float h=s.z+u.x*s.x-u.y*s.y,b=s.z<-1.?1.:smoothstep(-.02,.75,h);u=mat2(k.y,k.x,-k.x,k.y)*u;if(max(abs(u.x),abs(u.y))>.5)discard;vec4 x=texture2D(t,(u+.5+q)*.5);gl_FragColor=vec4(c*x.rgb,x.a*k.z*b);}"}),f=new cl(d,h);f.renderOrder=50,f.frustumCulled=!1,n.add(f);let p=(V,j,ot,tt,it,pt,lt)=>{let Ft=r[c];Ft.p.copy(V),Ft.d.copy(j),Ft.s0=ot,Ft.s1=tt,Ft.vida=Ft.v=it,Ft.a=pt,Ft.r=me()*6.3,Ft.g=(me()-.5)*1.4,s[c*3]=lt[0],s[c*3+1]=lt[1],s[c*3+2]=lt[2],i[c*4+3]=Math.floor(me()*4),c=(c+1)%300,u=1},v=220,m=new Float32Array(v*6),g=new Float32Array(v*6),x=Array.from({length:v},()=>({v:0,vida:1,p:Vi(),d:Vi(),c:zv})),M=0,b=0,C=new Ce;C.setAttribute("position",o(m,3)),C.setAttribute("color",o(g,3)),C.boundingSphere=l;let y=new ll(C,new so({vertexColors:!0,transparent:!0,blending:ri,depthWrite:!1,toneMapped:!1}));y.frustumCulled=!1,y.renderOrder=51,n.add(y);let A=420,w=new Float32Array(A*48),R=new Float32Array(A*16),T=new Uint32Array(A*24),D=[0,1,2,3].map(V=>({n:0,on:0,a:Vi(),b:Vi(),f:0,base:V*A}));for(let V=0;V<A*4;V++)T.set([V*4,V*4+1,V*4+2,V*4+1,V*4+3,V*4+2],V*6);let P=new Ce,E=o(w,3),I=o(R,1);P.setAttribute("position",E),P.setAttribute("al",I),P.setIndex(new ge(T,1)),P.boundingSphere=l;let L=new ne(P,new Ae({transparent:!0,depthWrite:!1,side:Ge,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5,vertexShader:"attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.010,.010,.013,a);}"}));L.frustumCulled=!1,L.renderOrder=42,n.add(L);let O=Vi(),U=Vi(),G=Vi(),F=Vi(),X=[.82,.81,.8],at=[.86,.62,.45],dt=0,Et=1;return I.onUpload(()=>{Et=0}),{get vivas(){return[u,b]},tema(V){h.uniforms.luz.value=V.faros?.3:1,at=V.polvo.map(j=>j*j)},suelo(V,j,ot){h.uniforms.pn.value.set(j[0],j[1],j[2],-(j[0]*V[0]+j[1]*V[1]+j[2]*V[2])+ot)},limpia(){for(let V of r)V.v=0;for(let V of x)V.v=0;u=b=1,dt&&(R.fill(0),I.clearUpdateRanges(),I.needsUpdate=!0,Et=1,dt=0);for(let V of D)V.on=0},marca(V,j,ot,tt,it,pt){let lt=D[V];if(it<.05){lt.on=0;return}G.copy(j).addScaledVector(tt,pt).addScaledVector(ot,.02),F.copy(j).addScaledVector(tt,-pt).addScaledVector(ot,.02);let Ft=lt.a.distanceToSquared(G);if(!lt.on||Ft>60){lt.on=1,lt.a.copy(G),lt.b.copy(F),lt.f=it;return}if(Ft<.5)return;let Qt=(lt.base+lt.n)*4;lt.n=(lt.n+1)%A,lt.a.toArray(w,Qt*3),lt.b.toArray(w,Qt*3+3),G.toArray(w,Qt*3+6),F.toArray(w,Qt*3+9),R[Qt]=R[Qt+1]=lt.f*.62,R[Qt+2]=R[Qt+3]=it*.62,lt.a.copy(G),lt.b.copy(F),lt.f=it,E.addUpdateRange(Qt*3,12),Et||I.addUpdateRange(Qt,4),E.needsUpdate=I.needsUpdate=!0,dt=1},humo(V,j,ot,tt,it){O.copy(j).multiplyScalar(.16+me()*.12).addScaledVector(ot,.8+me()*1.6),O.x+=(me()-.5)*2.2,O.z+=(me()-.5)*2.2,p(U.copy(V).addScaledVector(ot,.18),O,.5+me()*.35,2.6+me()*2.4*tt,.55+me()*.7,.34*tt,it?at:X)},golpe(V,j,ot,tt){for(let it=0;it<12*tt;it++)O.set(me()-.5,me()*.25,me()-.5).multiplyScalar(9*tt).addScaledVector(ot,.25+me()*.2).addScaledVector(j,1),p(V,O,.5,2.4+2*tt,.5+me()*.5,.3,at)},chispa(V,j,ot,tt){let it=Math.ceil(9*tt);b=1;for(let pt=0;pt<it;pt++){let lt=x[M];M=(M+1)%v,lt.p.copy(V),lt.d.copy(ot).multiplyScalar(.45+me()*.45).addScaledVector(j,2+me()*7),lt.d.y+=me()*6,lt.d.x+=(me()-.5)*6,lt.d.z+=(me()-.5)*6,lt.v=lt.vida=.18+me()*.4,lt.c=zv}},salpica(V,j,ot){b=1;for(let tt=0;tt<90*ot;tt++){let it=x[M],pt=me()*6.283,lt=2+me()*9;M=(M+1)%v,it.p.copy(V),it.p.x+=Math.cos(pt)*1.2,it.p.z+=Math.sin(pt)*1.2,it.d.set(Math.cos(pt)*lt+j.x*.22,7+me()*15*ot,Math.sin(pt)*lt+j.z*.22),it.v=it.vida=.5+me()*.7,it.c=x_}for(let tt=0;tt<26*ot;tt++){let it=me()*6.283,pt=3+me()*6;O.set(Math.cos(it)*pt+j.x*.12,3+me()*8,Math.sin(it)*pt+j.z*.12),p(U.copy(V),O,1.2,4.5+me()*4,.7+me()*.8,.55,M_)}},tierra(V,j,ot){for(let tt=0;tt<24*ot;tt++){let it=me()*6.283,pt=2+me()*7*ot;O.set(Math.cos(it)*pt,2+me()*6*ot,Math.sin(it)*pt).addScaledVector(j,.1+me()*.22),p(U.copy(V),O,1,4+me()*5*ot,.7+me()*.9,.5,at)}},paso(V,j){if(h.uniforms.alto.value=j*.5,h.uniforms.tope.value=Math.min(1e3,j*.6),u){let ot=0,tt=Math.exp(-2.4*V);for(let it=0;it<300;it++){let pt=r[it];if(pt.v<=0){i[it*4+1]=0;continue}ot++,pt.v-=V;let lt=1-Math.max(0,pt.v)/pt.vida;pt.d.multiplyScalar(tt),pt.d.y+=.9*V,pt.p.addScaledVector(pt.d,V),pt.r+=pt.g*V,e[it*3]=pt.p.x,e[it*3+1]=pt.p.y,e[it*3+2]=pt.p.z,i[it*4]=pt.s0+(pt.s1-pt.s0)*Math.sqrt(lt),i[it*4+1]=pt.v>0?pt.a*Math.min(1,lt*7)*(1-lt)*(1-lt*.3):0,i[it*4+2]=pt.r}d.attributes.position.needsUpdate=d.attributes.dat.needsUpdate=d.attributes.col.needsUpdate=!0,u=ot}if(f.visible=u>0,b){let ot=0;for(let tt=0;tt<v;tt++){let it=x[tt],pt=tt*6;if(it.v<=0){g[pt]=g[pt+1]=g[pt+2]=0;continue}ot++,it.v-=V,it.d.y-=22*V,it.p.addScaledVector(it.d,V);let lt=Math.max(0,it.v/it.vida);m[pt]=it.p.x,m[pt+1]=it.p.y,m[pt+2]=it.p.z,m[pt+3]=it.p.x-it.d.x*.022,m[pt+4]=it.p.y-it.d.y*.022,m[pt+5]=it.p.z-it.d.z*.022;let Ft=it.c,Qt=Ft[3]?lt*lt:lt,Ot=Ft[3]?Qt*lt:lt;g[pt]=Ft[0]*lt,g[pt+1]=Ft[1]*Qt,g[pt+2]=Ft[2]*Ot}C.attributes.position.needsUpdate=C.attributes.color.needsUpdate=!0,b=ot}y.visible=b>0,L.visible=dt>0}}}var se={steer:0,gas:0,brake:0,digital:!0,tope:.65,visto:!1,sin:!1,nombre:"",pad:null,m:null},_n=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches,ma=(n,t,e)=>n<t?t:n>e?e:n,ys=[],Io={},Br={x:0,b:0},om=n=>ys.push(n),Be=(n,t)=>{let e=n.buttons[t];return e===void 0?0:typeof e=="number"?e:e.value||(e.pressed?1:0)},Ti=(n,t)=>n.axes[t]||0,kv={},gd=(n,t,e)=>{let i=Ti(n,t),s=n.index+":"+t;return Math.abs(i)>.02&&(kv[s]=1),Math.max(Be(n,e),kv[s]?(i+1)/2:0)};function rm(n){let t=/054c|sony|playstation|dualshock|dualsense|^wireless controller/i.test(n.id||"");if(n.mapping!=="standard"&&t&&n.axes.length>=10){let e=Ti(n,9),i=e>1.05||e<-1.05||e===0?-1:Math.round((e+1)*3.5),s=(...r)=>r.includes(i)?1:0;return{x:Ti(n,0),y:Ti(n,1),gas:gd(n,4,7),freno:gd(n,3,6),equis:Be(n,1),o:Be(n,2),cuadrado:Be(n,0),triangulo:Be(n,3),l1:Be(n,4),r1:Be(n,5),opciones:Be(n,9),arriba:s(0,1,7),der:s(1,2,3),abajo:s(3,4,5),izq:s(5,6,7)}}return n.mapping!=="standard"&&t&&n.axes.length>=6?{x:Ti(n,0),y:Ti(n,1),gas:gd(n,5,7),freno:gd(n,2,6),equis:Be(n,0),o:Be(n,1),cuadrado:Be(n,3),triangulo:Be(n,2),l1:Be(n,4),r1:Be(n,5),opciones:Be(n,9),arriba:Ti(n,7)<-.5?1:0,abajo:Ti(n,7)>.5?1:0,izq:Ti(n,6)<-.5?1:0,der:Ti(n,6)>.5?1:0}:{x:Ti(n,0),y:Ti(n,1),gas:Be(n,7),freno:Be(n,6),equis:Be(n,0),o:Be(n,1),cuadrado:Be(n,2),triangulo:Be(n,3),l1:Be(n,4),r1:Be(n,5),opciones:Be(n,9),arriba:Be(n,12),abajo:Be(n,13),izq:Be(n,14),der:Be(n,15)}}var am=n=>Math.abs(n.x)>.3||Math.abs(n.y)>.3||n.gas>.2||n.freno>.2||n.equis||n.o||n.cuadrado||n.triangulo||n.opciones||n.arriba||n.abajo||n.izq||n.der||n.r1||n.l1,pa=-1,y_={},Xl={};function w_(){if(se.sin)return[];try{let n=navigator.getGamepads?navigator.getGamepads():[],t=[];for(let e of n)e&&e.connected!==!1&&e.buttons.length>5&&t.push(e);return t}catch{return se.sin=!0,ys.push("sinmando"),[]}}var C_=[["equis","ok"],["o","o"],["cuadrado","cuadrado"],["triangulo","triangulo"],["opciones","pausa"],["r1","r1"],["l1","l1"]],S_=["arriba","abajo","izq","der"];typeof addEventListener<"u"&&(addEventListener("gamepadconnected",n=>{ys.push("conectado"),se.nombre=n.gamepad.id}),addEventListener("gamepaddisconnected",n=>{n.gamepad.index===pa&&(pa=-1,ys.push("desconectado"))}),addEventListener("keydown",n=>{if(n.target.tagName==="INPUT"){(n.code==="Enter"||n.code==="Escape")&&n.target.blur();return}if(n.ctrlKey||n.metaKey||n.altKey)return;let t=n.code;/^(Arrow|Space|Backspace|Tab$)/.test(t)&&n.preventDefault(),n.repeat||(Io[t]=1);let e={ArrowUp:"arriba",ArrowDown:"abajo",ArrowLeft:"izq",ArrowRight:"der",KeyW:"arriba",KeyS:"abajo",KeyA:"izq",KeyD:"der"}[t]||!n.repeat&&{Enter:"enter",NumpadEnter:"enter",Space:"espacio",KeyR:"reinicia",Delete:"reinicia",Backspace:"borra",Escape:"escape",KeyP:"pausa",KeyC:"camara",KeyM:"mudo",KeyF:"pantalla",KeyQ:"antes",KeyE:"despues",KeyN:"anade",KeyZ:"deshace"}[t];e&&ys.push(e)}),addEventListener("keyup",n=>{Io[n.code]=0}),addEventListener("blur",()=>{for(let n in Io)Io[n]=0}));function Qv(n,t,e,i){let s=null,r=l=>{let c=n.getBoundingClientRect(),u=l.clientX-c.left-c.width/2;Br.x=Math.abs(u)<8?0:ma(Math.sign(u)*(Math.abs(u)-8)/(48*se.tope),-1,1),t.style.transform=`translateX(${ma(u,-c.width*.34,c.width*.34)}px)`,n.classList.add("on")},a=l=>{l.pointerId===s&&(s=null,Br.x=0,t.style.transform="",n.classList.remove("on"))},o=["pointerup","pointercancel","lostpointercapture"];n.addEventListener("pointerdown",l=>{l.preventDefault(),s=l.pointerId,n.setPointerCapture(s),i(),r(l)}),n.addEventListener("pointermove",l=>{l.pointerId===s&&r(l)});for(let l of o)n.addEventListener(l,a);e.addEventListener("pointerdown",l=>{l.preventDefault(),e.setPointerCapture(l.pointerId),Br.b=1,e.classList.add("on")});for(let l of o)e.addEventListener(l,()=>{Br.b=0,e.classList.remove("on")})}var Yl=(n,t)=>Io[n]||Io[t]?1:0;function Vv(n){let t=Yl("ArrowRight","KeyD")-Yl("ArrowLeft","KeyA"),e=!0,i=Yl("ArrowUp","KeyW"),s=Math.max(Yl("ArrowDown","KeyS"),Yl("Space"),Br.b);Br.x&&(t=Br.x,e=!1),_n&&!i&&(i=Br.b?0:1);let r=w_(),a=null,o=null;if(se.pad=se.m=null,r.length){for(let v of r){let m=rm(v);am(m)&&(pa<0||v.index!==pa&&!r.some(g=>g.index===pa&&am(rm(g))))&&(pa=v.index),v.index===pa&&(a=v,o=m)}o||(a=r[0],o=rm(a)),se.pad=a,se.m=o,se.nombre=a.id,am(o)&&(se.visto=!0);let l=.07,c=Math.abs(o.x);c>l&&(t=Math.sign(o.x)*Math.min(1,(c-l)/(se.tope-l)),e=!1),(o.izq||o.der)&&(t=(o.der?1:0)-(o.izq?1:0),e=!0);let u=v=>v<.06?0:Math.min(1,(v-.06)/.7),d=u(o.gas),h=u(o.freno);_n&&(d||h||c>l)&&(i=0),i=Math.max(i,d),s=Math.max(s,h);let f=y_[a.index]||={};for(let[v,m]of C_){let g=o[v]>.5;g&&!f[v]&&ys.push(m),f[v]=g}let p={arriba:o.arriba||o.y<-.6,abajo:o.abajo||o.y>.6,izq:o.izq||o.x<-.6,der:o.der||o.x>.6};for(let v of S_){if(!p[v]){Xl[v]=0;continue}let m=Xl[v]||0;m?(Xl[v]=m-Math.min(n,.04))<=0&&(ys.push(v),Xl[v]=.11):(ys.push(v),Xl[v]=.42)}}return se.steer=ma(t,-1,1),se.gas=ma(i,0,1),se.brake=ma(s,0,1),se.digital=e,ys.length?ys.splice(0):__}var __=[];function Jv(n,t){try{se.pad?.vibrationActuator?.playEffect?.("dual-rumble",{duration:t,strongMagnitude:ma(n,0,1),weakMagnitude:ma(n*.7,0,1)})?.catch?.(()=>{})}catch{}}var Wv=()=>/054c|sony|playstation|dualshock|dualsense|wireless controller/i.test(se.nombre),Ji=()=>/045e|xbox|xinput/i.test(se.nombre);var Em={};S0(Em,{_estado:()=>_m,adelanta:()=>bm,ambiente:()=>wm,beep:()=>ln,burst:()=>fi,cae:()=>Md,cambia:()=>gm,chof:()=>pm,control:()=>Mm,creditos:()=>fm,elige:()=>bd,engine:()=>Cs,fanfare:()=>Zv,fuera:()=>mm,golpe:()=>xd,llega:()=>ym,musica:()=>wd,pasa:()=>Aa,reg:()=>ga,reinicia:()=>yd,remate:()=>xm,tic:()=>vm,toggleMute:()=>Cm,turbo:()=>Am,unlock:()=>Lr,victoria:()=>$l,volumen:()=>Sm});var Ee,Do,cm,Ir=!1,Yv=1,um=1,hm,Zl,vd=!1,ee=null,Kn=(n,t=Do)=>{let e=Ee.createGain();return e.gain.value=n,e.connect(t),e},dm=(n,t,e)=>{let i=Ee.createOscillator();return i.type=n,i.frequency.value=t,i.connect(e),i.start(),i},lm;function jl(n=1){let t=Ee.createBufferSource();return t.buffer=lm,t.loop=!0,t.playbackRate.value=n,t.start(0,Math.random()),t}var ws=(n,t,e,i)=>{let s=Ee.createBiquadFilter();return s.type=n,s.frequency.value=t,s.Q.value=e,s.connect(i),s},fm=" Neum\xE1ticos y golpes: grabaciones libres (CC0) de Landeplage y Kenney; motor y m\xFAsica, hechos para el juego.",ga={l:null,t:0},Wi=(n,...t)=>ga.l?(ga.l.push([ga.t,n,...t]),!0):!1;function Lr(){if(ga.l)return;if(Ee){Ee.state!=="running"&&Ee.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Ee=new n({latencyHint:"interactive"});let t=Ee.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=5,t.attack.value=.004,t.release.value=.16,t.connect(Ee.destination),Do=Kn(Ir?0:.8*um,t),cm=Kn(Ir?0:.8,t),lm=Ee.createBuffer(1,Ee.sampleRate*2,Ee.sampleRate);let e=lm.getChannelData(0);for(let s=0;s<e.length;s++)e[s]=Math.random()*2-1;T_();let i=window.SONIDO;if(i){Zl=i.i;let s=Uint8Array.from(atob(i.d),r=>r.charCodeAt(0)).buffer;new Promise((r,a)=>{Ee.decodeAudioData(s,r,a)?.then?.(r,a)}).then(r=>{hm=r,E_()}).catch(()=>{})}}var Kv=(n,t)=>{let e=Ee.createBufferSource(),[i,s]=Zl[n];return e.buffer=hm,e.loop=!0,e.loopStart=i,e.loopEnd=i+s,e.connect(t),e.start(0,i+Math.random()*s),e};function E_(){let n=Kn(0),t=ws("lowpass",9e3,.3,n),e=ws("peaking",180,.8,t);e.gain.value=3,ee={sal:n,tono:t,on:[],off:[],rpm:1300,gas:0};for(let i in Zl)if(/^[ab]\d/.test(i)){let s=Kn(0,e);(i[0]==="a"?ee.on:ee.off).push({r:+i.slice(1),g:s,s:Kv(i,s)})}ee.on.sort((i,s)=>i.r-s.r),ee.off.sort((i,s)=>i.r-s.r),ee.goma=Kn(0),ee.gomaF=ws("bandpass",1300,.5,ee.goma),ee.gomaS=Kv("goma",ee.gomaF),ee.gomaS.connect(ee.goma),ee.viento=Kn(0),jl(.5).connect(ee.vientoF=ws("bandpass",500,.5,ee.viento)),ee.muro=Kn(0);{let i=ws("bandpass",1900,.7,ee.muro);jl(.8).connect(i);let s=ws("bandpass",620,2.5,ee.muro);jl(.33).connect(s)}ee.rodar=Kn(0),jl(.22).connect(ws("lowpass",260,.4,ee.rodar)),vd=!0}var Rr=(n,t,e)=>n<t?t:n>e?e:n;function Cs(n){if(Wi("engine",n)||!vd)return;let t=Ee.currentTime,e=(l,c,u=.04)=>l.setTargetAtTime(c,t,u);if(!n){e(ee.sal.gain,0,.09);for(let l of[ee.goma,ee.viento,ee.muro,ee.rodar])e(l.gain,0,.06);return}let s=1300+(n.parado?n.gas?.62+.05*Math.sin(t*31):.05:Rr(n.rpm||0,0,1))*7600;n.v<3&&!n.parado&&(s=Math.max(s,1300+2600*n.gas)),ee.rpm+=(s-ee.rpm)*.35,ee.gas+=((n.cambio>0?.12:n.gas)-ee.gas)*.3,s=ee.rpm;for(let[l,c]of[[ee.on,Math.sqrt(ee.gas)],[ee.off,Math.sqrt(1-ee.gas)*.75]])for(let u=0;u<l.length;u++){let d=l[u],h=l[u+1],f=l[u-1],p=0;s>=d.r&&(!h||s<h.r)?p=h?Math.cos((s-d.r)/(h.r-d.r)*Math.PI/2):1:s<d.r&&(!f||s>=f.r)&&(p=f?Math.sin((s-f.r)/(d.r-f.r)*Math.PI/2):1),e(d.g.gain,p*c,.025),e(d.s.playbackRate,Rr(s/d.r,.5,2),.025)}let r=n.vol??1;e(ee.sal.gain,(.34+.22*ee.gas+.08*s/9e3)*r),e(ee.tono.frequency,3200+7e3*ee.gas);let a=Rr(n.chirria||0,0,1);e(ee.goma.gain,a>.12?.16+.36*a:0,.05),e(ee.gomaS.playbackRate,.82+.16*a+.12*Rr(n.v/80,0,1),.08);let o=Rr(n.v/95,0,1.2);e(ee.viento.gain,(o*o*.3+(n.aire?.06:0))*r,.1),e(ee.vientoF.frequency,350+900*o,.1),e(ee.rodar.gain,n.aire?0:o*.3*r+(n.borde?.3*(.55+.45*Math.sign(Math.sin(t*Rr(n.v,12,60)*1.7))):0),n.borde?.012:.06),e(ee.muro.gain,n.raspa>.5&&n.v>5?.28+.25*o:0,.03)}var jv=(n,t,e=1)=>{if(!vd)return;let i=Ee.createBufferSource();i.buffer=hm,i.playbackRate.value=e,i.connect(Kn(t)),i.start(0,Zl[n][0],Zl[n][1])},xd=n=>{Wi("golpe",n)||(jv("golpe",.5+.7*n,1.15-.4*n),fi(700,.18,.25*n,200))},Md=n=>{Wi("cae",n)||(jv("golpe",.35+.6*n,.62),fi(140,.22,.32*n,60))},pm=n=>{Wi("chof",n)||(fi(1500,.9,.5*n,260),fi(420,.5,.55*n,90),fi(3200,.35,.2*n,900))},mm=()=>{if(Wi("fuera")||!Ee)return;let n=Ee.currentTime,t=Kn(0),e=dm("triangle",620,t);t.gain.setValueAtTime(.16,n),t.gain.exponentialRampToValueAtTime(.001,n+.7),e.frequency.exponentialRampToValueAtTime(150,n+.65),e.stop(n+.75)},gm=()=>{Wi("cambia")||fi(260,.09,.16,900)},Am=()=>{if(!Wi("turbo")&&(fi(420,1,.42,3600),Ee)){let n=Ee.currentTime,t=Kn(0),e=dm("sawtooth",90,ws("lowpass",900,2,t));t.gain.setValueAtTime(1e-4,n),t.gain.exponentialRampToValueAtTime(.16,n+.06),t.gain.exponentialRampToValueAtTime(.001,n+.8),e.frequency.exponentialRampToValueAtTime(320,n+.5),e.stop(n+.9)}};function ln(n=660,t=.15,e="square",i=.18,s=0){if(Wi("beep",n,t,e,i,s)||!Ee)return;let r=Ee.currentTime+s,a=Kn(0),o=dm(e,n,a);a.gain.setValueAtTime(i,r),a.gain.exponentialRampToValueAtTime(.001,r+t),o.stop(r+t+.05)}function fi(n,t,e,i=0){if(!Ee)return;let s=Ee.currentTime,r=Kn(e),a=ws("bandpass",n,1,r),o=jl();i&&a.frequency.exponentialRampToValueAtTime(i,s+t),o.connect(a),r.gain.exponentialRampToValueAtTime(.001,s+t),o.stop(s+t+.05)}var Aa=()=>ln(620,.05,"triangle",.1),bd=()=>{ln(520,.06,"triangle",.14),ln(780,.09,"triangle",.14,.05)},yd=()=>{Wi("reinicia")||fi(1800,.16,.22,420)},vm=n=>{if(Wi("tic",n))return;let t=[0,2,4,7,9][n%5]+12*Math.floor(n/5%2),e=294*Math.pow(2,t/12);ln(e,.16,"triangle",.2),ln(e*2,.08,"square",.035),fi(240,.12,.3,90)},xm=()=>{[294,370,440,587].forEach((n,t)=>ln(n,.5,"triangle",.16,t*.05)),fi(160,.3,.35,60)},Mm=(n,t)=>{let e=587*Math.pow(2,n*2/12);ln(e,.1,"triangle",.22),ln(e*(t?1.5:.75),.2,"triangle",.22,.09)},bm=()=>[587,740,988].forEach((n,t)=>ln(n,.22,"triangle",.24,t*.08)),ym=()=>{ln(523,.16,"triangle",.22),ln(440,.26,"triangle",.2,.13)},$l=()=>Zv(),Zv=()=>[523,659,784,1047].forEach((n,t)=>ln(n,.35,"triangle",.25,t*.11)),di=null,qv=!1,$v=!0,Ad=0,Lo=(n,t,e)=>(e=Rr((e-n)/(t-n),0,1),e*e*(3-2*e));function T_(){if(window.MUSICA)return Xv();if(qv||!window.MUSICA_URL)return;qv=!0;let n=document.createElement("script");n.src=window.MUSICA_URL,n.onload=()=>Xv(),document.head.append(n)}async function Xv(){if(di||!Ee)return;let n=Ee,t=window.MUSICA,e=Kn(0,cm),i=ws("lowpass",500,.7,e);di={bus:e,f:i,g:{},listo:!1};try{let s=await Promise.all(Object.entries(t.c).map(async([a,o])=>{let l=Uint8Array.from(atob(o.d),c=>c.charCodeAt(0)).buffer;return[a,o.l,await new Promise((c,u)=>{n.decodeAudioData(l,c,u)?.then?.(c,u)})]})),r=n.currentTime+.08;for(let[a,o,l]of s){let c=n.createBufferSource(),u=Kn(0,i);c.buffer=l,c.loop=!0,c.loopStart=t.m,c.loopEnd=t.m+o,c.connect(u),c.start(r,t.m),di.g[a]=u}di.listo=!0,window.MUSICA=null}catch{di={listo:!1}}}function wd(n){$v=n,Ad=0}function wm(n){if(Wi("ambiente",{...n})||!di?.listo)return;let t=Ee.currentTime;if(t-Ad<.06)return;Ad=t;let e=0,i=0,s=0,r=0,a=900,o=.2,l=n.v/91;n.state==="run"?(e=.95,i=Lo(.03,.3,l),s=Lo(.28,.66,l)*.85,r=Lo(.6,.86,l)*(n.delante?1:.55),a=420*Math.pow(42,Lo(0,.5,l)),o=.25+.05*n.turbo):n.state==="result"?(e=.95,i=1,s=.9,r=n.delante?1:0,a=n.delante?16e3:900,o=.26):n.state==="count"?(i=.5,s=.7,a=700,o=.2):n.state==="obra"?(e=Lo(.05,.25,n.obra),i=Lo(.3,.5,n.obra),s=.8,a=700*Math.pow(18,n.obra),o=.25):n.state==="final"?(e=.9,i=1,s=.9,r=1,a=16e3,o=.26):n.state==="menu"?(i=.55,s=.95,a=2200,o=.22):(i=.5,s=.8,a=1100,o=.2),n.paused&&(o*=.45,a=500),o*=Yv,(!n.on||!$v)&&(o=0);let c=(d,h,f)=>d.setTargetAtTime(h,t,f),u=n.state==="run"?.22:.5;c(di.g.bateria.gain,e,.08),c(di.g.bajo.gain,i,u),c(di.g.acordes.gain,s,u),c(di.g.melodia.gain,r,u),c(di.f.frequency,Rr(a,80,18e3),n.state==="run"?.12:.35),c(di.bus.gain,o,.25)}function Cm(){return Ir=!Ir,Do&&(Do.gain.value=Ir?0:.8*um,cm.gain.value=Ir?0:.8),Ir}function Sm(n,t){Yv=n,um=t,Ad=0,Do&&!Ir&&(Do.gain.value=.8*t)}var _m=()=>({ac:Ee?.state,listo:vd,rpm:ee?.rpm,musica:!!di?.listo});var vt=n=>document.querySelector(n),Xi=(n,t,e)=>n<t?t:n>e?e:n;var t0=(n,t)=>{try{return JSON.parse(localStorage.getItem(n))??t}catch{return t}},pc=(n,t)=>{try{return localStorage.setItem(n,JSON.stringify(t)),!0}catch{return!1}},Qe=n=>n==null?"--.---":n.toFixed(3),ae=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Gm=n=>(Math.abs(n)<5e-4?"\xB1":n<0?"\u2212":"+")+Math.abs(n).toFixed(3),W=Object.assign({names:["Jugador 1","Jugador 2"],fuel:120,maps:3,modo:"azar",tema:"todos",circ:0,quality:"auto",music:!0,sombra:"todos",sv:0,giro:"maxima",pil:{},vm:2,ve:2,borde:0,fps:0,pide:{},resto:"sorpresa",mio:""},t0("ca.cfg",{})),Ur={normal:["Normal",.65,1],alta:["Alta",.5,1.08],maxima:["M\xE1xima",.4,1.15]};W.sv>=2||(W.sombra="todos");W.sv>=3||(W.giro="maxima");W.sv=3;Ur[W.giro]||(W.giro="maxima");se.tope=Ur[W.giro][1];var ec=n=>Ur[W.pil[n]?.giro]?W.pil[n].giro:W.giro;(!Array.isArray(W.names)||!W.names.length)&&(W.names=["Jugador 1","Jugador 2"]);(!W.pide||typeof W.pide!="object")&&(W.pide={});(!W.pil||typeof W.pil!="object")&&(W.pil={});var Ca=()=>pc("ca.cfg",W),Fd=(document.querySelector('script[src*="juego."]')?.getAttribute("src").match(/juego\.([0-9a-f]{8})\.js/)||[])[1]||"",tx=["No","Bajo","Medio","Alto"],km=()=>{wd(W.music),Sm([0,.45,1,1.5][W.vm]??1,[0,.45,1,1.5][W.ve]??1)},Mx=()=>{document.documentElement.style.setProperty("--mx",[0,1.8,3.6][W.borde]+"vw"),document.documentElement.style.setProperty("--my",[0,1.8,3.6][W.borde]+"vh")};W.vm>=1&&W.vm<=3||(W.vm=2);W.ve>=0&&W.ve<=3||(W.ve=2);W.borde>=0&&W.borde<=2||(W.borde=0);km();Mx();var $t=new rd(vt("#c"),Xh()),xe=new ld,wa=new cd,qn=Fv(),$n=Gv($t.es),_a=new dd($t.es),be=new md;$t.es.add(qn.root);var B_={ultra:3,alta:2,media:1,baja:0},nc=(()=>{try{let n=$t.gl.getExtension("WEBGL_debug_renderer_info");return String($t.gl.getParameter(n?n.UNMASKED_RENDERER_WEBGL:$t.gl.RENDERER))}catch{return""}})(),bx=()=>/swiftshader|llvmpipe|basic render/i.test(nc)?0:_n?/Adreno.* [3-5]\d\d|Mali-[T4]|Mali-G[35]|PowerVR/i.test(nc)?1:2:/RTX|GTX|Radeon RX|Radeon Pro|Apple M|Intel.*Arc/i.test(nc)?3:/Intel.*(U?HD) Graphics/i.test(nc)?1:2;function e0(){let n=W.quality==="auto"?t0("ca.cal",bx()):B_[W.quality]??2;$t.escala=1,wa.techo=1,$t.calidad(n),yx()}function yx(){$t.tam(),xe.aspecto(innerWidth/innerHeight)}addEventListener("resize",()=>{yx(),fc(0,1)});var ft="carga",J=null,Vt=null,Kt=null,Z=null,Qm=null,wx=null,ic=0,Sa=[],Td=0,Qs=0,mc=[],Vs=null,sn=!1,De=0,Ze=null,Xn=null,Cx=0,ce=null,je=0,sc=1,Hn=0,rc=0,gc={p:new H,q:new ze},Po={p:new H,q:new ze},Dr=new H,No=new ze,BI=new ze,Bi={steer:0,gas:0,brake:0,digital:!0},Vm=n=>{n.p.fromArray(Z.p),n.q.fromArray(Z.q)},Oo=()=>{Vm(Po),Vm(gc),xe.snap=!0,$n.limpia(),Or=0},Ba=()=>J.m.j[J.m.cur],ti=()=>J.jug[J.m.cur],R_=()=>new Promise(n=>setTimeout(n,0));async function Sx(n){let t=ua[n%ua.length],e={...t,clave:"f"+n%ua.length,fijo:n%ua.length,layout:t.layout||Dh,y0:t.y0||14};return e.casa=await Mo(e.layout,e.y0),e}var Ta=n=>n==="mios"?Gi().map(t=>({clave:"m"+t.id,nombre:t.nombre,tema:t.tema,como:t.como,m:t})):ua.map((t,e)=>({clave:"f"+e,nombre:t.nombre,tema:t.tema,como:"fijo",m:{layout:t.layout||Dh}}));async function zd(n){if(n?.[0]==="m"){let t=Np(n.slice(1));if(t){if(t.casa.v!==2&&Fl(t.layout)){let e=await Mo(t.layout,t.y0);e.t<99&&!e.caidas&&(t.casa={...e,ghost:null},ca(t,t.como))}return{...t,clave:n}}}return Sx(+n?.slice(1)||0)}async function Gr(n){let t=hr(n.layout,n.y0);if(!await $t.pon(t,n.tema,n.semilla||1,R_))return!1;Kt=t,Kt.suelo=$t.mapa.terr.alto,Kt.agua=ks[n.tema].agua,Vt=n,wx=_v(Kt);let e=Ip(Kt,3),i=n.casa||{};return Qm=mo(Kt,s=>e(s)*(i.f??.5),i.k??.96),$n.tema(ks[n.tema]),Z=oa(Kt),Oo(),n.oro=qA(n.casa.t),n.firma=Jn(n.layout),ce=Ol(n.firma),_a.prepara(Math.min(15,W.names.length-1)),await _a.calienta(()=>$t.calienta(xe.c)),await $t.calienta(xe.c),!0}function I_(){if(J?.m?.lider>=0){let n=J.jug[J.m.lider];return{t:J.m.j[J.m.lider].best,nombre:n.nombre,cp:J.m.j[J.m.lider].cp}}return ce?{t:ce.t,nombre:"\u{1F3C6} "+ce.name,cp:ce.cp}:Vt.casa.t<99?{t:Vt.casa.t,nombre:"la casa",cp:Vt.casa.cp}:{t:null,nombre:"nadie",cp:null}}function n0(){let n=J?.m&&!J.prueba?Jp(J,J.m.cur):-1;if(n<0)return I_();let t=J.m.j[n];return{t:t.best,nombre:J.jug[n].nombre,cp:t.cp,i:n}}var Pd=[];function i0(){let n=J?.m,t=W.sombra,e=[],i=(s,r)=>r&&s!==n.cur&&e.push({g:r,pint:Gs(J.jug[s]),color:Zn(J.jug[s]),num:J.jug[s].num,nombre:J.jug[s].nombre});return!n||J.prueba||(t==="todos"?n.j.forEach((s,r)=>i(r,s.ghost||r===n.lider&&n.ghost)):(n.lider>=0&&/lider|dos/.test(t)&&i(n.lider,n.ghost),ce?.ghost&&/record|dos/.test(t)&&!(e.length&&ce.t===n.j[n.lider].best)&&e.push({g:ce.ghost,pint:"#d89a10",color:"#ffd35a",num:0,nombre:"\u{1F3C6} "+ce.name}))),e}var _x=!1,Ex=!1,nn=0,lc=!1,Jm=null,Gd=!1,Yi=()=>[...document.querySelectorAll("#over .nav")];function Re(n,t="",e=null){let i=vt("#over");i.className=t,i.innerHTML=n?`<div class="card">${n}</div>`:"",i.style.display=n?"flex":"none",Jm=e,Gd=!1,Tx(),vt("#hud").classList.toggle("tras",!!n),_x=n.includes('id="clas"'),Ex=n.includes('id="prem"');let s=Yi(),r=s.findIndex(a=>a.classList.contains("big"));nn=Math.max(0,r),qs()}var Ea=()=>vt("#over").style.display==="flex",Tx=()=>{vt("#touch").style.display=_n&&!Ea()&&/run|count|result/.test(ft)?"block":"none"};function qs(){let n=Yi();n.length&&(nn=(nn+n.length)%n.length,n.forEach((t,e)=>t.classList.toggle("foc",lc&&e===nn)),lc&&n[nn].scrollIntoView({block:"nearest"}))}var Rt=(n,t,e)=>`<button class="nav${e?" big":""}" data-a="${n}"><span>${t}</span></button>`;var ji=n=>{vt("#hud").style.display=n?"block":"none",Tx()},Wm=[["auto","Auto"],["ultra","Ultra"],["alta","Altos"],["media","Medios"],["baja","Ligeros"]],kd=9999,Tm=[60,90,120,180,300,kd],L_=["todos",...zi],Nr=(n,t,e)=>n[(Math.max(0,n.indexOf(t))+e+n.length)%n.length],D_=n=>n===kd?"Sin l\xEDmite":n<60?n+" s":(n/60).toString().replace(".",",")+" min",N_=()=>Object.values(W.pide).reduce((n,t)=>n+Math.max(0,t),0),Bx=n=>420+Object.entries(n).reduce((t,[e,i])=>t+Math.max(0,i)*(Rl[e]+100),0),F_=()=>Math.round(Math.max(1950,Bx(W.pide))/80),P_=()=>{let n=N_();return n?n+(n===1?" elegida":" elegidas"):Object.values(W.pide).some(t=>t<0)||W.resto==="curvas"?"A medida":"Sorpresa"},Bm=[["todos","Todos los coches"],["lider","Quien va primero"],["record","R\xE9cord hist\xF3rico"],["dos","Las dos"],["no","Ninguna"]],Rx={azar:"Al azar \u{1F3B2}",fijos:"Los 12",mios:"Los m\xEDos \u2B50"},Cd=(n,t,e)=>((n+t)%e+e)%e,U_={jug:["Jugadores",()=>W.names.length,n=>{let t=Xi(W.names.length+n,1,16);for(;W.names.length<t;)W.names.push("Jugador "+(W.names.length+1));W.names.length=t}],maps:["Mapas",()=>W.maps,n=>{W.maps=Xi(W.maps+n,1,12)}],modo:["Tipo de mapas",()=>Rx[W.modo],n=>{W.modo=Nr(Gi().length?["azar","fijos","mios"]:["azar","fijos"],W.modo,n),nx()},()=>r0()],sitio:[()=>W.modo==="azar"?"Paisaje":"Empezar en",()=>W.modo==="azar"?W.tema==="todos"?"Todos":ks[W.tema].nombre:Ac().nombre,n=>{if(W.modo==="azar")W.tema=Nr(L_,W.tema,n);else{let t=Ta(W.modo),e=Cd(t.findIndex(i=>i.clave===Ac().clave),n,t.length);W.modo==="mios"?W.mio=t[e].clave:W.circ=e}nx()}],fuel:["Gasolina por mapa",()=>D_(W.fuel),n=>{W.fuel=Tm[Xi(Math.max(0,Tm.indexOf(W.fuel))+n,0,Tm.length-1)]}],cal:["Gr\xE1ficos",()=>Wm.find(n=>n[0]===W.quality)?.[1]||"Auto",n=>{W.quality=Nr(Wm.map(t=>t[0]),W.quality,n),e0()}],giro:[()=>Bd()?"Giro de "+ti().nombre:"Giro",()=>Ur[ec(Bd()?ti().nombre:"")][0],n=>{let t=Object.keys(Ur);if(Bd()){let e=ti().nombre;ki(W,e).giro=Nr(t,ec(e),n)}else{W.giro=Nr(t,W.giro,n);for(let e in W.pil)delete W.pil[e].giro}Vx()}],pq:["Qui\xE9n",()=>Cn(W)[Fe].nombre,n=>{let t=Cn(W)[Fe].nombre,e=[t,...Yp(W)];e.length>1&&td(W,Fe,e[(n+e.length)%e.length]),dc()},()=>Fo(Fe)],pc:["Color",()=>xs[Cn(W)[Fe].c][0],n=>{pv(W,Fe,n),dc()}],pn:["N\xFAmero",()=>Cn(W)[Fe].num,n=>{mv(W,Fe,n),dc()}],pg:["Giro",()=>Ur[ec(Cn(W)[Fe].nombre)][0],n=>{let t=Cn(W)[Fe].nombre;ki(W,t).giro=Nr(Object.keys(Ur),ec(t),n)}],pk:["C\xE1mara",()=>W.pil[Cn(W)[Fe].nombre]?.cam?"En el cap\xF3":"Detr\xE1s",()=>{let n=ki(W,Cn(W)[Fe].nombre);n.cam=n.cam?0:1}],sombra:["Sombra",()=>Bm.find(n=>n[0]===W.sombra)?.[1]||Bm[0][1],n=>{W.sombra=Nr(Bm.map(t=>t[0]),W.sombra,n),Pd=i0()}],musica:["M\xFAsica",()=>W.music?tx[W.vm]:"No",n=>{let t=Cd(W.music?W.vm:0,n,4);W.music=t>0,t&&(W.vm=t),km()}],efectos:["Efectos",()=>tx[W.ve],n=>{W.ve=Cd(W.ve,n,4),km(),bd()}],borde:["Margen",()=>["Sin margen","Un poco","M\xE1s"][W.borde],n=>{W.borde=Cd(W.borde,n,3),Mx()}],fps:["Ver fluidez",()=>W.fps?"S\xED":"No",()=>{W.fps=W.fps?0:1}],resto:["Lo dem\xE1s",()=>W.resto==="curvas"?"Solo curvas":"Sorpresa",()=>{W.resto=W.resto==="curvas"?"sorpresa":"curvas"}],ez:["Pieza",()=>"",n=>kt.elige(n),()=>Hr()],et:["Tipo",()=>"",n=>kt.tipo(n),()=>Hr()],etema:["Paisaje",()=>ks[kt.m.tema].nombre,n=>{kt.m.tema=Nr(zi,kt.m.tema,n),kt.guardado=!1}],enom:["Otro nombre",()=>"\u{1F3B2}",()=>{kt.m.nombre=Dl(kt.m.tema),kt.guardado=!1;let n=vt("#enom");n&&(n.value=kt.m.nombre)}]};function Ac(){let n=Ta(W.modo);return W.modo==="mios"?n.find(t=>t.clave===W.mio)||n[0]:n[W.circ%n.length]}(W.modo==="mios"&&!Gi().length||!Rx[W.modo])&&(W.modo="azar");var O_=n=>n>0?String(n):n<0?"Ninguna":"Da igual";function Km(n){if(n.startsWith("p:")){let t=n.slice(2);return[Ar[t],()=>O_(W.pide[t]||0),e=>{let i=Xi((W.pide[t]||0)+e,-1,3),s={...W.pide,[t]:i};if(e>0&&Bx(s)>5400)return Pe("No cabe m\xE1s","#ffc21a",1500,"La vuelta pasar\xEDa de un minuto");i?W.pide[t]=i:delete W.pide[t];let r=vt("#dura");r&&(r.textContent=Ix())}]}return n.startsWith("ea:")?["",()=>"",t=>kt.ajusta(n.slice(3),t),()=>Hr()]:U_[n]}var Ix=()=>`Vuelta de unos ${F_()} s.`,Lx=n=>typeof n[0]=="function"?n[0]():n[0],Dx=(n,t,e)=>`<div class="nav fila" data-f="${n}"><span>${t}</span><button data-d="-1" tabindex="-1">\u25C0</button><b>${ae(e)}</b><button data-d="1" tabindex="-1">\u25B6</button></div>`,Xe=n=>{let t=Km(n);return Dx(n,Lx(t),t[1]())},Nx=(n,t,e)=>`<button class="nav fila" data-a="${n}"><span>${t}</span><b>${ae(e)}</b></button>`;function Ki(n){let t=Yi()[nn],e=t?.dataset.f||t?.dataset.a,i=vt("#over .card")?.scrollTop||0;n();let s=Yi().findIndex(a=>(a.dataset.f||a.dataset.a)===e),r=vt("#over .card");s>=0&&(nn=s),r&&(r.scrollTop=i),qs()}function qm(n,t){let e=Km(n);if(e[2](t),Ca(),Aa(),e[3])return Ki(e[3]);for(let i of document.querySelectorAll("#over [data-f]")){let s=Km(i.dataset.f);i.firstChild.textContent=Lx(s),i.querySelector("b").textContent=s[1]()}}var ex=0;function nx(){clearTimeout(ex),W.modo!=="azar"&&(ex=setTimeout(async()=>{let n=De,t=Ac().clave;if(ft!=="menu"||Vt?.clave===t)return;let e=await zd(t);n===De&&ft==="menu"&&await Gr(e)&&Mc()},450))}var s0=()=>{let n=t0("ca.partida",null);return n&&n.v===1&&(n.sin||!Fl(n.mapa?.layout||[]))&&n.fis===ie.ver&&Date.now()-n.cuando<12*36e5&&n.P?.m&&!n.P.m.cerrado?n:null};function Xs(){De++,ft="menu",J=null,ji(!1),Ss(!1),sn=!1,Xn=null,Nt.uObra.value=1e9,Nt.uSombraK.value=1;let n=s0();Mc(),r0()}function r0(){let n=s0();Re(`<div><h1>BERGA<b>-MANIA</b></h1><p class="sub">Un solo mando y un dep\xF3sito para cada uno. Quien va ganando descansa; los dem\xE1s gastan gasolina para batirle.</p><p class="sub" id="turn">\u{1F4F1}\u21BB Gira el m\xF3vil para jugar en horizontal</p>
  ${Rt("start","\u25B6 CORRER",1)}${n?Rt("sigue",`\u21A9 Seguir la partida (mapa ${n.P.n} de ${n.P.mapas})`):""}</div><div>${Xe("jug")}${Xe("maps")}${Xe("modo")}${Xe("sitio")}${W.modo==="azar"?Nx("piezas","Piezas",P_()+" \u203A"):""}${Xe("fuel")}</div>
  <div><div class="dosb">${Rt("crear","\u{1F6E0} Crear mapa")}${Rt("circuitos","\u{1F3C6} R\xE9cords")}</div><div class="dosb">${Rt("nombres","\u{1F465} Pilotos")}${Rt("ayuda","\u{1F3AE} Reglas")}${Rt("opciones","\u2699 Opciones")}</div>
  <p class="mini">${Fd?"versi\xF3n "+Fd:""}${hi.lista?" \xB7 \u{1F4F4} listo para jugar sin conexi\xF3n":""}${se.sin?" \xB7 Aqu\xED dentro el navegador no deja usar el mando; en la p\xE1gina web s\xED.":""}</p></div>`,"ini")}hi.cambia=()=>{ft==="menu"&&vt(".ini .card")&&Ki(r0)};function ix(){Re(`<h2>Opciones</h2>${Xe("giro")}${Xe("sombra")}${Xe("cal")}${Xe("musica")}${Xe("efectos")}${Xe("borde")}${Xe("fps")}<p class="mini">El giro de aqu\xED vale para todos; cada piloto puede tener el suyo en \xABPilotos\xBB o en la pausa. Pon margen si la tele corta los bordes de la imagen.</p><div class="dosb">${document.fullscreenEnabled&&!document.fullscreenElement?Rt("pantalla","\u26F6 Pantalla completa"):""}${hi.instala?Rt("instala","\u{1F4E5} Instalar"):""}</div>${Rt("volver","Listo",1)}`,"lado","volver")}var H_="menu";function sx(){ft!=="obra"&&(H_="menu");let n=ft==="obra";Re(`<h2>Piezas del mapa</h2><p class="sub">Elige cu\xE1ntas quieres de cada una y el juego las coloca en el orden que mejor se corre. <b id="dura">${Ix()}</b></p><div class="rej">${Object.keys(Rl).map(t=>Xe("p:"+t)).join("")}${Xe("resto")}</div><div class="dosb">${Rt("piezas0","Quitar todo")}${Rt(n?"otro":"menu",n?"\u{1F3B2} Construir":"Listo",1)}</div>`,"lado ancho",n?"ficha":"menu")}var z_=n=>n?new Date(n).toLocaleDateString("es-ES",{day:"numeric",month:"short",year:"numeric"}):"";function rx(){let n=s=>{let r=Ol(Jn(s.m.layout),!1);return Nx("circ:"+s.clave,ae(s.nombre),r?`${Qe(r.t)} \xB7 ${r.name}`:"sin r\xE9cord")},t=Ta("mios"),e=(s,r)=>r.length?`<h3>${s}</h3>${r.map(n).join("")}`:"";Re(`<h2>Circuitos y r\xE9cords</h2><p class="sub">Entra en uno para correrlo, retocarlo o compartirlo. Se guarda todo en este navegador.</p>${e("Hechos a mano",t.filter(s=>s.como==="mano"))}${e("Al azar, guardados",t.filter(s=>s.como==="fav"))}${e("Los 12 del juego",Ta("fijos"))}${e("Al azar, los \xFAltimos corridos",t.filter(s=>s.como==="azar"))}${Rt("menu","Volver",1)}`,"lado ancho","menu"),nn=0;let i=vt("#over .card");i&&(i.scrollTop=0),qs()}var Ws=null;async function Fx(n){let t=++De;Ws={clave:n,...Ta(n[0]==="m"?"mios":"fijos").find(i=>i.clave===n)},Xm();let e=await zd(n);t!==De||ft!=="menu"||Vt?.clave!==n&&!await Gr(e)||t!==De||ft!=="menu"||(Ws.lista=!0,Mc(),Ki(Xm))}function Xm(){let n=Ws,t=n.lista,e=Ol(Jn(n.m.layout),!1),i=Hl(Jn(n.m.layout)),s=n.clave[0]==="m",r=t&&Vt.plan;Re(`<p class="sub">${ks[n.tema].nombre}${t?` \xB7 ${Math.round(Kt.meta-Kt.s0)} m`:""}</p><h2>${ae(n.nombre)}</h2>${e?`<p>\u{1F3C6} <b>${Qe(e.t)}</b> de <b>${ae(e.name)}</b>${e.cuando?`, el ${z_(e.cuando)}`:""}</p>`:"<p>Todav\xEDa no tiene r\xE9cord.</p>"}${i.length>1?`<table class="mar">${i.map(([a,o,l],c)=>`<tr><td>${c+1}</td><td>${ae(a)}</td><td>${Qe(o)}</td><td>${c?`<s>+${(o-i[0][1]).toFixed(3)}</s>`:""}</td></tr>`).join("")}</table>`:""}${t?`<div class="med">${Vt.oro.map(([a,o])=>`<span>${a} ${Qe(o)}</span>`).join("")}</div>${r?`<p class="mini">${Px(Vt)}</p>`:""}`:""}
  ${Rt("corre","\u25B6 Correr aqu\xED",1)}${r?`<div class="dosb">${Rt("retoca",s&&n.como==="mano"?"\u{1F6E0} Editar":"\u{1F6E0} Editar una copia")}${Rt("comparte","\u{1F517} Compartir")}</div>`:""}<div class="dosb">${e&&t&&ce?.ghost?Rt("record","\u{1F3AC} Ver la vuelta"):""}${e?Rt("brec","Borrar r\xE9cord"):""}${s?Rt("bmapa","Borrar mapa"):""}</div>${Rt("circuitos","Volver")}`,"lado","circuitos")}var Px=n=>(n.plan||[]).map(t=>t[0]).filter(t=>!/salida|meta|recta/.test(t)).map(t=>Ar[t]).join(" \u2192 "),Sd=["",0];function ax(n){if(Sd[0]===n&&je-Sd[1]<4)return Sd=["",0],!0;Sd=[n,je];let t=vt(`[data-a="${n}"] span`);return t&&(t.textContent="\xBFSeguro? Pulsa otra vez"),!1}async function G_(n){let t="https://fnha.github.io/Berga-Mania/#mapa="+Pp({...n,piezas:Ll(n)});try{if(_n&&navigator.share){await navigator.share({title:"Berga-Mania: "+n.nombre,url:t});return}await navigator.clipboard.writeText(t),Pe("\u{1F517} Enlace copiado","#8cff2e",2400,"\xC1brelo en la tele o en el m\xF3vil y el mapa aparece all\xED")}catch(e){if(e?.name==="AbortError")return;let i=vt("#over .card");if(!i||vt("#enl"))return;let s=document.createElement("input");s.id="enl",s.readOnly=!0,s.value=t,i.append(s),s.select()}}var kt=null,k_=()=>innerHeight>innerWidth?0:Math.min(.55,(vt("#over .card")?.getBoundingClientRect().right||0)/innerWidth);function Q_(){let n=br(),t=n&&kh(n.piezas);Re(`<h2>Crear un mapa</h2><p class="sub">Se hace encadenando piezas, de la salida a la meta. Lo ves crecer en el plano y lo pruebas cuando quieras.</p>${t?Rt("ebor",`\u21A9 Seguir con \xAB${ae(n.nombre||"mi mapa")}\xBB`,1):""}${Rt("enuevo","\u271A Empezar de cero",!t)}${Rt("eazar","\u{1F3B2} Partir de uno al azar y retocarlo")}${Rt("circuitos","\u{1F3C6} Editar uno guardado")}${Rt("menu","Volver")}`,"lado","menu")}function cc(n){De++,kt||=new Zh(()=>{ft==="editor"&&vt("#edi")&&Ux()}),J=null,ft="editor",sn=!1,ji(!1),pi(),Ss(!1),Hn=0,kt.abre(n),Hr()}function ox(){De++,J=null,ft="editor",sn=!1,ji(!1),pi(),Ss(!1),Hn=0,kt.pinta(),kt.plano.snap=!0,Hr()}function Ux(){let[n,t]=kt.estado(),e=vt("#edi");e.className="aviso "+n,e.textContent=t}function Hr(){let n=kt.filas(),t=kt.m.piezas.length,e=se.visto,i=Ji();Re(`<p class="sub">\u{1F6E0} ${ae(kt.m.nombre)} \xB7 ${Math.round(kt.tr.meta-kt.tr.s0)} m</p>${n.map(([s,r,a])=>Dx(s,r,a)).join("")}
  <div class="dosb">${Rt("emas","\u2795 A\xF1adir")}${t?Rt("emenos","\u{1F5D1} Quitar"):""}${kt.hist.length?Rt("edes","\u21B6 Deshacer"):""}</div><p id="edi"></p>
  <div class="dosb">${t&&!kt.mal?Rt("eprueba","\u25B6 Probar",1):""}${Rt("eguarda","\u{1F4BE} Guardar")}${Rt("esal","Salir")}</div>${e?`<p class="mini">${i?"LB RB":"L1 R1"} cambia de pieza \xB7 ${i?"Y":"\u25B3"} a\xF1ade detr\xE1s \xB7 ${i?"X":"\u25A2"} quita</p>`:_n?'<p class="mini">Toca una pieza para elegirla. Arrastra para girar y pellizca para acercar.</p>':'<p class="mini">Q y E cambian de pieza \xB7 N a\xF1ade \xB7 Supr quita \xB7 Z deshace \xB7 arrastra para girar y rueda para acercar</p>'}`,"lado ed","esal"),nn=0,Ux(),qs()}function uc(n,t){let e=t||Yi()[nn]?.dataset.f||Yi()[nn]?.dataset.a;n(),Aa(),Hr();let i=Yi().findIndex(s=>(s.dataset.f||s.dataset.a)===e);nn=Math.max(0,i),qs()}function lx(){let n=kt.vale();Re(`<h2>Guardar el mapa</h2><input id="enom" maxlength="24" value="${ae(kt.m.nombre)}">${Xe("enom")}${Xe("etema")}${n?"":`<p class="aviso ma">${kt.mal?"As\xED todav\xEDa no se puede correr: arregla primero lo que marca en rojo.":"Antes hay que saber que se puede acabar. El piloto no puede, as\xED que ac\xE1balo t\xFA una vez en \xABProbar\xBB."}</p>`}${n?Rt("eok","\u{1F4BE} Guardar en \xABLos m\xEDos\xBB",1):""}${Rt("evuelve","Volver al editor",!n)}`,"lado ed","evuelve")}function V_(){let n=kt.guarda();if(!n)return Pe("No se ha podido guardar","#ff6b5e",2600,"El navegador no deja guardar m\xE1s cosas");let t=kt.mapa();Re(`<p class="sub">\u2713 Guardado en \xABLos m\xEDos\xBB</p><h2>${ae(t.nombre)}</h2><p>Los r\xE9cords de este circuito se guardan desde ahora con el nombre de quien los haga.</p>${Rt("corre:m"+n,"\u25B6 Correr con todos",1)}${Rt("comparte","\u{1F517} Compartir")}${Rt("evuelve","Seguir editando")}${Rt("menu","Men\xFA")}`,"lado ed","evuelve")}async function J_(){let n=++De;Pe("Buscando un trazado\u2026","#fff",2e4);let t=await Gx(Math.floor(Math.random()*2**31),kx());pi(),!(n!==De||!t)&&cc({nombre:t.nombre,tema:t.tema,semilla:t.semilla,piezas:Ll(t)})}async function W_(){if(kt.mal||!kt.m.piezas.length)return;let n=++De,t=kt.mapa();if(Re(""),Vt?.clave==="prueba"&&Vt.vez===kt.n)return cx();pi(),ft="obra",Ze={fase:"busca",t:0},Hn=1,sc=1,vt("#obrat").textContent="Montando el mapa",vt("#pieza").textContent=t.nombre,vt("#obrab").style.visibility="hidden",Ss(!0),await vc(60),!(n!==De||!await Gr({...t,clave:"prueba",vez:kt.n})||n!==De)&&cx()}function cx(){J=Qp(["Probando"],{mapas:1,gasolina:9999}),J.prueba=1,Vp(J),kl(J),Nt.uObra.value=1e9,Nt.uSombraK.value=1,Ss(!1),Hn=0,Ra(),u0(),Vd(1.6)}function K_(n){kt.acabado(n,mc),ft="podio",ji(!1),pi(),Ra();let t=Vt.casa.t;Re(`<p class="sub">Prueba de \xAB${ae(Vt.nombre)}\xBB</p><h2>${Qe(n)}</h2><p>${t<99?`El piloto hace ${Qe(t)}.`:"Con esto el mapa queda validado: ya se puede guardar."}</p>${Rt("eprueba","\u21BB Otra vuelta",1)}${Rt("evuelve","\u{1F6E0} Volver al editor")}${Rt("eguarda2","\u{1F4BE} Guardar")}`,"lado","evuelve")}async function q_(){let n=/^#mapa=([\w-]+)$/.exec(location.hash),t=n&&Up(n[1]);if(n){try{history.replaceState(null,"",location.pathname+location.search)}catch{}if(!t)return Pe("Ese enlace no trae ning\xFAn mapa","#ffc21a",3500);cc(t),Pe("\u{1F517} Mapa recibido","#8cff2e",3200,t.nombre)}}function Mc(){if(be.quita(),!Kt)return;Z=oa(Kt),Oo();let n=Cn(W),t=n[Math.floor(Math.random()*n.length)];qn.viste(Gs(t),t.num)}var Fe=0,Ks="",hc=null;function Ox(){if(hc===null)return;let n=hc;hc=null,td(W,Fe,n),Ca(),dc()}var X_=n=>`<i class="chapa" style="background:${Gs(n)};color:${/Blanco|Amarillo|Lima/.test(xs[n.c][0])?"#111":"#fff"}">${n.num}</i>`,dc=()=>{let n=Cn(W)[Fe];ft==="menu"&&qn.viste(Gs(n),n.num)};function Y_(){Re(`<h2>Pilotos</h2><p class="sub">Entra en cada uno para ponerle nombre, color, n\xFAmero, giro y c\xE1mara. Se recuerda para la pr\xF3xima vez.</p><div class="pils">${Cn(W).map((n,t)=>`<button class="nav fila" data-a="piloto:${t}"><span>${X_(n)} ${ae(n.nombre)}</span><b>${W.pil[n.nombre]?.g?"\u{1F3C6} "+W.pil[n.nombre].g:""} \u203A</b></button>`).join("")}</div>${Rt("menu","Listo",1)}`,"lado","menu")}function Fo(n){let t=W.names.length;Fe=(n%t+t)%t,dc();let e=Cn(W)[Fe],i=W.pil[e.nombre],s=Yp(W).length;Re(`<p class="sub">Piloto ${Fe+1} de ${t}${i?.j?` \xB7 ha ganado ${i.g||0} de ${i.j} partidas`:""}</p><h2 id="pnt" style="color:${Zn(e)}">${ae(e.nombre)}</h2><input id="pnom" maxlength="14" value="${ae(W.names[Fe])}" autocomplete="off" spellcheck="false">${se.visto?Rt("teclas","\u270E Escribir con el mando"):""}${s?Xe("pq"):""}${Xe("pc")}${Xe("pn")}${Xe("pg")}${Xe("pk")}<div class="dosb">${t>1?Rt("pant","\u25C0 Anterior")+Rt("psig","Siguiente \u25B6"):""}</div>${Rt("nombres","Listo",1)}`,"lado","nombres")}function Ym(n){n||(Ks=/^Jugador \d+$/.test(W.names[Fe])?"":W.names[Fe]);let t=Yi()[nn]?.dataset.a;Re(`<p class="sub">Nombre del piloto ${Fe+1}</p><h2>${ae(Ks)}<i class="cur"></i></h2><div class="tecl">${[...Av].map(s=>Rt("t:"+s,s)).join("")}</div><div class="dosb">${Rt("t: ","Espacio")}${Rt("tborra","\u232B Borrar")}</div>${Rt("tlisto","Listo",1)}<p class="mini">\u2715 escribe \xB7 \u25CB borra \xB7 OPTIONS termina</p>`,"lado ancho","tborra");let e=Yi(),i=e.findIndex(s=>s.dataset.a===t);nn=n&&i>=0?i:0,qs()}function j_(n){Ks.length<14&&(Ks+=Ks&&!/[ .-]$/.test(Ks)?n.toLowerCase():n),Ym(!0)}function Hx(n="reglas"){let t=(s,r,a,o)=>`<tr><td>${s}</td><td>${r}</td><td>${a}</td><td>${o}</td></tr>`,e=Ji(),i=s=>`<button class="nav hoja${n===s[0]?" ya":""}" data-a="ayuda:${s[0]}"><span>${s[1]}</span></button>`;Re(`<div class="dosb hojas">${[["reglas","Reglas"],["mando","Mando"],["creditos","Cr\xE9ditos"]].map(i).join("")}</div>${n==="mando"?`<table class="mandos"><tr><td></td><td>${e?"Mando de Xbox":"Mando de PS4"}</td><td>Teclado</td><td>M\xF3vil</td></tr>
  ${t("Acelerar",e?"RT":"R2","\u2191","Solo")}${t("Frenar",e?"LT":"L2","\u2193 o espacio","FRENO")}${t("Girar","Palanca izquierda o cruceta","\u2190 \u2192","Barra \u25C0 \u25B6")}${t("Reiniciar vuelta",e?"B":"\u25CB","R","\u21BA")}${t("Volver al \xFAltimo control",e?"X o Y":"\u25B3 o \u25A2","Intro","En la pausa")}${t("C\xE1mara",e?"RB":"R1","C","En la pausa")}${t("Pausa",e?"Men\xFA":"OPTIONS","Esc","\u275A\u275A")}</table><p class="sub">Si notas que el coche tarda en responder, pon la tele en modo juego y usa cable en vez de enviar la pantalla.</p>${Rt("prueba","\u{1F3AE} Probar el mando")}`:n==="creditos"?`<p class="mini">Coche: adaptado de <a href="https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept" target="_blank" rel="noopener">\xABCar Concept\xBB</a> de Eric Chadwick (Darmstadt Graphics Group), con licencia <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">CC BY 4.0</a>, sobre un modelo libre de Unity Fan; pintura y kit de carreras propios.</p><p class="mini">Letra: Barlow, de Jeremy Tribby (licencia OFL).</p><p class="mini">${fm||""}</p>`:'<ul class="lista"><li><b>Gasolina.</b> Cada uno tiene su dep\xF3sito en cada mapa. Reiniciar la vuelta vale siempre, pero la gastada no vuelve. \xABSin l\xEDmite\xBB sirve para entrenar: se corre hasta adelantar o rendirse en la pausa.</li><li><b>Turnos.</b> Primero corre cada uno una vez. Despu\xE9s corre siempre el \xFAltimo, hasta que adelanta a alguien o se queda seco.</li><li><b>Sin gasolina.</b> Acabas la vuelta que llevas, y cuenta, pero ya no corres m\xE1s en ese mapa.</li><li><b>Puntos por mapa.</b> 10, 6, 4, 3, 2 y 1. Quien gana sale primero en el siguiente.</li><li><b>Rivales.</b> Ves la \xFAltima vuelta de cada uno. No chocan contigo.</li><li><b>Saltos.</b> No hay red. Si apuntas mal te sales del mapa y vuelves unos metros antes; el reloj no para.</li><li><b>Conducir.</b> Frena recto, antes de la curva. A m\xE1s de 210 km/h, girar y frenar a la vez hace derrapar. Al looping y al tirabuz\xF3n, lanzado y recto. Contra un muro, sal marcha atr\xE1s.</li></ul>'}${Rt("volver","Volver",1)}`,"lado ancho","volver")}function Z_(){Re(`<h2>Probar el mando</h2><p class="sub" id="pn"></p><div id="prueba"><div>${Ji()?"RT":"R2"} \xB7 Acelerar<div class="ba"><i id="pg"></i></div></div><div>${Ji()?"LT":"L2"} \xB7 Frenar<div class="ba"><i id="pf"></i></div></div><div>Girar<div class="ba ej"><i id="px" style="height:100%"></i></div></div><div id="pb">${[["equis","\u2715"],["o","\u25CB Reiniciar"],["cuadrado","\u25A2"],["triangulo","\u25B3 Control"],["r1","R1"],["opciones","OPTIONS"]].map(n=>`<span class="bot" data-b="${n[0]}">${n[1]}</span>`).join("")}</div></div>
  <p class="sub">Pulsa y mira si se mueve lo que toca. Para salir, mant\xE9n \u25CB un segundo.</p>${Rt("ayuda:mando","Volver",1)}`,"lado","ayuda:mando"),Gd=!0,ac=0}var ac=0;function $_(n){let t=se.m,e=(a,o)=>{let l=vt(a);l&&(l.style.transform=o)},i=vt("#pn"),s=t?Wv()?"Mando de PlayStation detectado":Ji()?"Mando de Xbox detectado":"Mando detectado: "+se.nombre.slice(0,40):se.sin?"Aqu\xED dentro el navegador no deja usar el mando.":"No llega ning\xFAn mando. Con\xE9ctalo por Bluetooth y pulsa un bot\xF3n.";i&&i.textContent!==s&&(i.textContent=s),e("#pg",`scaleX(${se.gas.toFixed(3)})`),e("#pf",`scaleX(${se.brake.toFixed(3)})`);let r=vt("#px");if(r&&(r.style.left=50+se.steer*47+"%"),t)for(let a of document.querySelectorAll("[data-b]"))a.classList.toggle("on",t[a.dataset.b]>.5);ac=t&&t.o>.5?ac+n:0,ac>1&&(ac=0,Hx("mando"))}function Pe(n,t="#fff",e=1500,i=""){let s=vt("#pop");s.innerHTML=ae(n)+(i?`<small>${ae(i)}</small>`:""),s.style.color=t,s.className="show",clearTimeout(Pe.t),Pe.t=setTimeout(()=>{s.className=""},e)}function jm(n,t,e,i="",s=2100){let r=vt("#parcial");r.innerHTML=`<small>${ae(n)}</small>${ae(t)}${i?`<small class="c">${ae(i)}</small>`:""}`,r.style.color=e,r.className="show",clearTimeout(jm.t),jm.t=setTimeout(()=>{r.className=""},s)}var Ud=(n,t)=>{n.textContent=t,n.className="",n.offsetWidth,n.className="bum"},pi=()=>{vt("#pop").className="",vt("#parcial").className="",vt("#count").textContent=""},Ss=n=>{vt("#obra").style.display=n?"block":"none"};function tE(){for(let n=0;n<70;n++){let t=document.createElement("div");t.className="conf",t.style.cssText=`left:${Math.random()*100}vw;background:${xs[n%8][2]};--x:${(Math.random()-.5)*30}vw;--g:${Math.random()*1400-700}deg;animation-duration:${2.6+Math.random()*2.6}s;animation-delay:${Math.random()*.9}s`,t.addEventListener("animationend",()=>t.remove()),document.body.append(t)}}var Rm=null;async function a0(){try{(!Rm||Rm.released)&&(Rm=await navigator.wakeLock?.request("screen"))}catch{}}async function Qd(n){try{document.fullscreenElement||await document.documentElement.requestFullscreen({navigationUI:"hide"}),_n&&await screen.orientation?.lock?.("landscape")}catch{}!n&&ft==="menu"&&Xs()}document.addEventListener("fullscreenchange",()=>{ft==="menu"&&Ea()&&vt(".ini")&&Xs()});var zx=!1;document.addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&J&&!_n&&(zx=!0,xc())});function ux(n){Lr(),a0(),(_n||se.visto&&!zx)&&Qd(1);let t=typeof n=="string"&&n,e=t?t[0]==="m"?"mios":"fijos":W.modo,i=Cn(W),s=ft==="final"&&J?.jug.length===i.length?Kp(J):null;J=Qp(i.map(r=>r.nombre),{mapas:t?1:W.maps,gasolina:W.fuel,modo:e,sale:s}),J.jug.forEach((r,a)=>{r.c=i[a].c,r.num=i[a].num}),J.tema=W.tema,e!=="azar"&&(J.lista=Ta(e).map(r=>r.clave),J.circ=Math.max(0,J.lista.indexOf(t||Ac().clave))),o0(),setTimeout(()=>{let r=_m().ac;r&&r!=="running"&&Pe("\u{1F507} Pulsa una tecla del ordenador","#ffc21a",4500,"El navegador la pide una vez para dejar sonar el juego")},1500)}function o0(){be.quita(),Vp(J),ji(!1),pi(),J.modo==="azar"?c0():iE()}var l0=()=>J.m.j.some(n=>n.best!=null);function eE(){if(sn=!1,Cs(null),l0())return qx();J.n--,J.modo==="azar"?J.vistos?.pop():J.circ++,o0()}async function Gx(n,t){for(let e=0;e<3;e++){let i=await Op(n+e,t,{pide:{...W.pide},resto:W.resto});if(i)return i}return Pe("No ha cabido todo lo pedido","#ffc21a",3e3,"Este mapa sale sin elegir piezas"),Op(n,t)}var kx=()=>W.tema!=="todos"?W.tema:zi[Math.floor(Math.random()*zi.length)],nE=()=>{if(J.tema!=="todos")return J.tema;let n=zi.filter(t=>!(J.vistos||[]).includes(t));return n.length||(J.vistos=J.vistos.slice(-1),n=zi.filter(t=>!J.vistos.includes(t))),n[Math.floor(Math.random()*n.length)]};async function c0(n=nE(),t=Math.floor(Math.random()*2**31)){let e=++De;ft="obra",Re(""),ji(!1),pi(),Ze={fase:"busca",t:0},Ss(!0),vt("#obrat").textContent=`Mapa ${J.n} de ${J.mapas}`,vt("#pieza").textContent="Buscando un trazado\u2026",vt("#obrab").style.visibility="hidden",xe.snap=!1;let i=await Gx(t,n);if(e!==De||!i||(Hn=1,await vc(260),e!==De)||!await Gr(i)||e!==De)return;J.vistos=[...J.vistos||[],i.tema],Nt.uObra.value=0,Nt.uSombraK.value=0;let s=i.plan.map(([r,a,o])=>[r,Kt.pts[Kt.bordes[a]].s,a+o<Kt.bordes.length?Kt.pts[Kt.bordes[a+o]].s:Kt.length]);await vc(60),e===De&&(Ze={fase:"sube",i:-1,t:0,dur:0,a:0,b:0,s:0,tramos:s},xe.snap=!0,Hn=0,vt("#obrat").textContent=`Construyendo \xAB${i.nombre}\xBB`,vt("#obrab").style.visibility="visible")}var vc=n=>new Promise(t=>setTimeout(t,Qx?0:n)),Qx=!1;async function iE(){let n=++De;ft="obra",Re(""),ji(!1),pi(),Ze={fase:"busca",t:0},J.lista||=Ta("fijos").map(e=>e.clave);let t=J.lista[(J.circ+J.n-1)%J.lista.length];if(Vt?.clave!==t){Ss(!0),vt("#obrat").textContent=`Mapa ${J.n} de ${J.mapas}`;let e=await zd(t);if(n!==De||(vt("#pieza").textContent=e.nombre,vt("#obrab").style.visibility="hidden",n!==De)||(Hn=1,await vc(260),n!==De||!await Gr(e)||n!==De))return}Nt.uObra.value=1e9,Nt.uSombraK.value=1,Ss(!1),Ze={fase:"paseo",t:0,s:60},xe.snap=!0,Hn=0,Od()}function sE(n){let t=Ze;if(t.t+=n,t.fase==="sube"){for(;t.t>=t.dur;){if(t.t-=t.dur,++t.i>=t.tramos.length){t.fase="remata",t.t=0,xm();break}let[e,i,s]=t.tramos[t.i];t.a=i,t.b=s,t.dur=.32+(s-i)/430,Ud(vt("#pieza"),Ar[e]||e),vm(t.i)}if(t.fase==="sube"){let e=t.t/t.dur,i=1-(1-e)*(1-e);t.s=t.a+(t.b-t.a)*i,Nt.uObra.value=t.s+40,vt("#obrab i").style.transform=`scaleX(${(t.s/Kt.length).toFixed(3)})`}}else t.fase==="remata"?(Nt.uObra.value=Kt.length+40+t.t*160,Nt.uSombraK.value=Xi((t.t-.15)/.8,0,1),t.t>.95&&(Nt.uObra.value=1e9,Nt.uSombraK.value=1,t.fase="lista",t.t=0,Ss(!1),Od(!0))):t.fase==="paseo"&&(t.s=60+t.t*95%Math.max(200,Kt.length-160))}function rE(){Ze?.fase==="sube"&&(Ze.i=Ze.tramos.length-1,Ze.t=Ze.dur)}function Od(){let n=J.modo==="azar",t=Px(Vt),e=Vt.clave?.[0]==="m"||Gi().some(i=>i.como!=="azar"&&Jn(i.layout)===Vt.firma);Re(`<p class="sub">Mapa ${J.n} de ${J.mapas} \xB7 ${ks[Vt.tema].nombre}</p><h2>${ae(Vt.nombre)}</h2><p>${Math.round(Kt.meta-Kt.s0)} m</p>${t?`<p class="mini">${t}</p>`:""}<div class="med">${Vt.oro.map(([i,s])=>`<span>${i} ${Qe(s)}</span>`).join("")}</div>${ce?`<p>\u{1F3C6} R\xE9cord: <b>${Qe(ce.t)}</b> de <b>${ae(ce.name)}</b></p>`:""}${n?"<h3>\xBFOs gusta?</h3>":""}${Rt("turno","\u25B6 A CORRER",1)}${n?`${Rt("otro","\u{1F3B2} Otro mapa")}<div class="dosb">${Rt("piezas","\u{1F9E9} Elegir piezas")}${Rt("fav",e?"\u2B50 Guardado":"\u2606 Guardar mapa")}</div>`:Rt("salta","\u23ED Siguiente circuito")}`,"lado")}function Ra(){be.quita(),Z=oa(Kt),Vx(),Sa=[],Td=0,Qs=0,mc=[],Vs=null,f0=0,Hn=0,Rd=!1,Pd=i0(),Oo()}var Bd=()=>J&&!J.prueba&&J.m?.cur>=0&&/run|count|result|ready/.test(ft);function Vx(){if(!Z)return;let n=J&&!J.prueba&&J.m?.cur>=0?ti().nombre:"",t=Ur[ec(n)];se.tope=t[1],Z.e.giroK=t[2],n&&(xe.modo=W.pil[n]?.cam?1:0)}var u0=()=>qn.viste(Gs(ti()),ti().num);function Ho(){let n=J.m.cur,t=kl(J);if(Xn=null,t<0)return qx();if(jx(),J.prueba||t===n&&J.m.j[t].salidas)return Ra(),u0(),Vd(1.2);Jx()}function Jx(){ft="ready",Ss(!1),Nt.uObra.value=1e9,Nt.uSombraK.value=1,Ra(),u0(),ji(!1),pi();let n=ti(),t=Ba(),e=n0(),i=J.jug.length===1,s=J.m.lider,r=t.best||J.m.j[s]?.best||(Vt.casa.t<99?Vt.casa.t*1.15:35),a=Math.floor(t.fuel/r)+1;vt("#quien").style.setProperty("--jug",Zn(n)),Re(`<p class="sub">${i?"Al volante":"Pasa el mando a"}</p><h2 style="color:${Zn(n)}">${ae(n.nombre)}</h2><p>\u26FD ${J.gasolina===kd?"Gasolina sin l\xEDmite":`${t.salidas?"Te quedan":"Tienes"} <b>${Math.ceil(t.fuel)} s</b> de gasolina: ${a===1?"la \xFAltima vuelta":`unas ${a} vueltas`}`}</p><p>${e.i>=0&&e.i!==s?"Adelanta a":"A batir:"} <b>${e.i>=0&&e.i!==s?ae(e.nombre):Qe(e.t)}</b>${e.i>=0&&e.i!==s?`: ${Qe(e.t)}`:` de ${ae(e.nombre)}`}</p>${e.i>=0&&e.i!==s?`<p>El primero, ${ae(J.jug[s].nombre)}: ${Qe(J.m.j[s].best)}</p>`:""}${ce&&J.m.lider>=0?`<p class="sub">\u{1F3C6} R\xE9cord: ${Qe(ce.t)} de ${ae(ce.name)}</p>`:""}${J.n===1&&!t.salidas?`<p class="mini">${se.visto?Ji()?"RT acelera \xB7 LT frena \xB7 B reinicia la vuelta":"R2 acelera \xB7 L2 frena \xB7 \u25CB reinicia la vuelta":_n?"El gas va solo \xB7 FRENO frena \xB7 \u21BA reinicia la vuelta":"\u2191 acelera \xB7 \u2193 frena \xB7 R reinicia la vuelta"}</p>`:""}${Rt("go",(se.visto?Ji()?"A ":"\u2715 ":"")+"SALIR",1)}${!i&&l0()?`<div id="clas"><h3>Clasificaci\xF3n del mapa</h3>${s1(vs(J).slice(0,10),-1)}</div>`:""}`,"lado")}function Vd(n=2.4){Lr(),uv(J),ft="count",ic=n,sn=!1,Re(""),ji(!0),pi(),AE(),n>2&&(Ud(vt("#count"),"3"),ln(440,.16))}var Rd=!1,hx=0,_d=-9,Im=-9;function h0(n){if(ft==="result"&&Xn){Xn.sigue&&Ho();return}if(ft==="run"){if(Ba().fuel<=0)return n||je-Im<2.5?(Im=-9,Kx("seca")):(Im=je,Pe("\u26FD Es tu \xFAltima vuelta","#ffc21a",2300,"Reinicia otra vez para dejarla sin acabar"));Cx++,ti().st.reinicios++,Ra(),yd(),Vd(1)}}function Wx(){if(ft!=="run"||Z.done)return;if(!Vs)return h0();let n=Z.t,t=Z.fell;Uh(Kt,Z,Vs.s,Vs.d,Vs.v),Z.t=n,Z.fell=t,Z.sTot=Vs.s,Z.seguro={s:Vs.s,v:Vs.v},Oo(),yd()}function Kx(n){let t=ti(),e=Ba();if(Cs(null),J.prueba)return K_(Math.round(Z.t*1e3)/1e3);Xn={t:0,como:n};let i;if(vt("#parcial").className="",n==="vuelta"){let s=Math.round(Z.t*1e3)/1e3,r=J.m.cur,a=J.jug.length===1,o=Vt.oro.findIndex(M=>s<=M[1]),l=e.best==null?9:Vt.oro.findIndex(M=>e.best<=M[1]),c=J.m.j.map((M,b)=>[M.best,b]).filter(([M,b])=>b!==r&&M!=null&&M>s&&(e.best==null||M<=e.best)).sort((M,b)=>M[0]-b[0]),u=hv(J,s,mc),d=kl({jug:J.jug,m:{...J.m}}),h=Jp(J,r),f=t.st;u.lider&&(J.m.ghost=Sa),e.ghost=Sa,u.mejora&&(e.mejorG=Sa),f.vueltas++,!Hl(Vt.firma).length&&ce&&Gh(Vt.firma,ce.name,ce.t),Gh(Vt.firma,t.nombre,s);for(let[M,b]of c)f.puestos++,(!f.justo||M-s<f.justo)&&(f.justo=Math.round((M-s)*1e3)/1e3,f.justoA=J.jug[b].nombre);let p=c.length>2?`${J.jug[c[0][1]].nombre} y ${c.length-1} m\xE1s`:c.map(M=>J.jug[M[1]].nombre).join(" y "),v="",m="#fff",g=Qe(s);Z.t=s,(!ce||s<ce.t)&&(v=ce?`\u{1F3C6} \xA1R\xE9cord del circuito! El anterior: ${Qe(ce.t)} de ${ce.name}`:"\u{1F3C6} Primer r\xE9cord del circuito",ce&&(m="#ffd35a"),ce={t:s,name:t.nombre,ghost:Sa,cp:mc,cuando:Date.now()},aE());let x=h>=0?`${Math.max(.001,e.best-J.m.j[h].best).toFixed(3)} s para adelantar a ${J.jug[h].nombre}`:"";if(u.lider){m="#8cff2e",g=(a?"":"\u{1F451} ")+g;let M=a?"Tu mejor vuelta":"Vas primero";v=v||(u.ref!=null?`${M}: ${Gm(u.dif)}`:M)}else c.length?(m="#8cff2e",g="\u25B2 "+g,v=`Adelantas a ${p} \xB7 vas ${u.puesto}.\xBA`):a?(m="#ff6b5e",v=`A ${u.dif.toFixed(3)} s de tu mejor vuelta`):u.mejora&&u.antes!=null?(m="#ffc21a",v=`Mejoras ${(u.antes-s).toFixed(3)} s \xB7 te faltan ${x}`):(m="#ff6b5e",v=d===r?`Sigues t\xFA: te faltan ${x}`:x?`Te faltan ${x}`:`Vas ${u.puesto}.\xBA`);o>=0&&(l<0||o<l)&&(v+=` \xB7 ${Vt.oro[o][0]} ${["Diamante","Oro","Plata","Bronce"][o]}`),e.fuel<=0&&(v+=" \xB7 \u26FD Ya no corres m\xE1s"),Pe(g,m,2600,v),u.lider?$l():c.length?bm():ym(),rc=.35,Xn.x=u}else Wp(J),Pe("\u26FD Sin gasolina","#ff6b5e",2300,e.best!=null?"Tu mejor: "+Qe(e.best):"La vuelta a medias no cuenta"),ln(160,.6,"sawtooth",.25);ft="result",i=kl({jug:J.jug,m:{...J.m}}),Xn.sigue=i===J.m.cur,Xn.dura=Xn.sigue?2.3:2.7,r1(),Jd(1)}function aE(){Vt.clave?.[0]!=="f"&&Vt.clave?.[0]!=="m"&&ca(Vt,"azar"),Dp(Vt.firma,ce)||Pe("El r\xE9cord no se ha podido guardar","#ffc21a",2500,"El navegador no deja guardar m\xE1s cosas"),e1()}function qx(){let n=dv(J,Vt.oro[1][1]),t=n[0];ft="podio",ji(!1),pi(),jx(1),Ra(),J.m.j[t].best!=null&&(qn.viste(Gs(J.jug[t]),J.jug[t].num),$l()),be.pon(n.filter(e=>J.m.j[e].best!=null&&J.m.j[e].mejorG?.length>9).map(e=>({g:J.m.j[e].mejorG,t:J.m.j[e].best,halo:.06,pint:Gs(J.jug[e]),color:Zn(J.jug[e]),num:J.jug[e].num,nombre:J.jug[e].nombre})),Kt),d0=dx,dx()}function dx(){let n=vs(J),t=n[0],e=J.m.j[t].best!=null,i=J.jug.length===1,s=r=>r==null?"":Vt.oro.find(a=>r<=a[1])?.[0]||"";Re(`<p class="sub">Mapa ${J.n} de ${J.mapas} \xB7 ${ae(Vt.nombre)}</p><h2 style="color:${e?Zn(J.jug[t]):"#fff"}">${e?(i?"":"\u{1F3C1} ")+ae(J.jug[t].nombre):"Nadie ha acabado"}</h2><table>${n.map((r,a)=>{let o=J.jug[r],l=J.m.j[r];return`<tr><td>${a+1}</td><td style="color:${Zn(o)}">${ae(o.nombre)}</td><td>${Qe(l.best)} ${s(l.best)}</td><td>${i1(l.best,J.m.j[n[0]].best)}</td>${i?"":`<td>+${o.ult}</td><td><b>${o.puntos}</b></td>`}</tr>`}).join("")}</table>${ce?`<p>\u{1F3C6} R\xE9cord del circuito: <b>${Qe(ce.t)}</b> de <b>${ae(ce.name)}</b></p>`:""}${Rt(Ql(J)?"sigmapa":"final",Ql(J)?"Siguiente mapa \u25B6":i?"Terminar \u25B6":"Ver el podio \u25B6",1)}${be.on?Rt("repe","\u{1F3AC} Ver la repetici\xF3n entera"):""}`,"lado")}var d0=null,fx=!1;function Xx(){be.on&&(Re(""),be.empieza(),Hn=0)}var Yx=()=>d0?.();function oE(){if(!ce?.ghost)return;let n=Ws.clave;ft="podio";let t=1;qn.viste(xs[2][1],t),be.pon([{g:ce.ghost,t:ce.t,halo:.06,pint:xs[2][1],color:"#ffd35a",num:t,nombre:"\u{1F3C6} "+ce.name}],Kt),d0=()=>{be.quita(),ft="menu",Mc(),Fx(n)},Xx()}function lE(){let n=Kp(J),t=n.map(a=>J.jug[a]),e=t.length===1,i=fv(J);if(!J.contada&&!e){J.contada=1;for(let[a,o]of t.entries()){let l=ki(W,o.nombre);l.j=(l.j||0)+1,!a&&o.puntos&&(l.g=(l.g||0)+1)}Ca()}ft="final",ji(!1),pi();try{localStorage.removeItem("ca.partida")}catch{}Ra();let s=t[0];s.puntos&&(qn.viste(Gs(s),s.num),$l(),tE());let r=(a,o)=>t[a]?`<div><b>${ae(t[a].nombre)}</b><i style="--c:${Zn(t[a])};height:${o}%">${a+1}</i></div>`:"<div></div>";Re(`<p class="sub">Final \xB7 ${J.mapas} ${J.mapas===1?"mapa":"mapas"}</p><h2 style="color:${Zn(s)}">${s.puntos?(e?"":"\u{1F3C6} ")+ae(s.nombre):"Sin ganador"}</h2>${e?"":`<div class="podio">${r(1,58)}${r(0,78)}${r(2,42)}</div>`}<table>${t.map((a,o)=>`<tr><td>${o+1}</td><td style="color:${Zn(a)}">${ae(a.nombre)}</td><td>${a.victorias} ${a.victorias===1?"mapa":"mapas"}</td><td><b>${a.puntos}</b> ${a.puntos===1?"punto":"puntos"}</td></tr>`).join("")}</table>${Rt("start","Revancha",1)}${Rt("menu","Men\xFA")}${i.length?`<div id="prem"><h3>Premios de la partida</h3>${i.map(a=>`<div><i>${a.icono}</i><p><b style="color:${Zn(J.jug[a.i])}">${ae(J.jug[a.i].nombre)}</b> \xB7 ${a.nombre}<small>${ae(a.texto)}</small></p></div>`).join("")}</div>`:""}`,"lado","menu")}function jx(n){if(!J?.m||J.prueba||n&&!Ql(J))return;let{casa:t,oro:e,firma:i,...s}=Vt,r=J.m.j.map(o=>({...o,ghost:Pl(o.ghost),mejorG:o.mejorG?o.mejorG===o.ghost?1:Pl(o.mejorG):0})),a={v:1,sin:1,fis:ie.ver,cuando:Date.now(),P:{...J,m:{...J.m,ghost:null,j:r}},mapa:{...s,casa:{t:t.t,cp:t.cp,f:t.f,k:t.k,humano:t.humano}}};if(!pc("ca.partida",a)){for(let o of r)o.ghost=o.mejorG=null;pc("ca.partida",a)}}var cE=n=>{for(let t of n.j)t.ghost=Ul(t.ghost),t.mejorG=t.mejorG===1?t.ghost:t.mejorG?Ul(t.mejorG):null;n.ghost=n.lider>=0?n.j[n.lider].mejorG||n.j[n.lider].ghost:null};async function uE(){let n=s0();if(!n)return Xs();Lr(),a0(),_n&&Qd(1);let t=++De;J=n.P,cE(J.m);for(let i of J.jug)i.st={...$h(),...i.st},i.c??=(i.num-1)%8;Re(""),ft="obra",Ze={fase:"busca",t:0},Hn=1;let e=n.mapa;e.fijo!==void 0&&(e.clave||="f"+e.fijo),e.casa?.k>0||(e.casa=await Mo(e.layout,e.y0)),t===De&&(await vc(200),!(!await Gr(e)||t!==De)&&(Hn=0,J.m.cur>=0&&J.m.j[J.m.cur].fuel>0&&J.m.cur!==J.m.lider||J.jug.length===1&&J.m.j[0].fuel>0?Jx():Ho()))}function xc(){if(sn||ft!=="run"&&ft!=="count")return;sn=!0,Cs(null);let n=Ji(),t=(i,s,r)=>Rt(i,s+(r&&se.visto?` <small>${r}</small>`:"")),e=!l0()||Ql(J);Re(`<h2>Pausa</h2>${Rt("resume","Seguir",1)}${t("retry","Reiniciar vuelta",n?"B":"\u25CB")}${t("control","Volver al \xFAltimo control",n?"Y":"\u25B3")}${J.prueba?Rt("evuelve","\u{1F6E0} Volver al editor"):`${J.jug.length>1?Rt("pasa","\u{1F3F3} Rendirse en este mapa"):""}${Rt("salta",e?"\u23ED Siguiente circuito":"\u{1F3C1} Acabar la partida")}${Xe("giro")}${Xe("sombra")}`}<div class="dosb">${Rt("camara","\u{1F4F7} C\xE1mara")}${Rt("mute","\u{1F50A} Sonido")}${Rt("musica","\u{1F3B5} M\xFAsica")}</div><div class="dosb">${Rt("ayuda","\u{1F3AE} Mando y reglas")}${Rt("menu","Salir al men\xFA")}</div>`,"lado","resume")}function Id(){sn=!1,Re(""),oc=0}function hE(){sn=!1,Cs(null),Wp(J),Re(""),Ho()}function qi(n){Lr(),Ox();let t;[n,t]=n.split(/:(.*)/),/^(camara|t|tborra|ayuda)$/.test(n)?n!=="camara"&&Aa():bd(),{start:()=>ux(),sigue:uE,opciones:ix,piezas:sx,circuitos:rx,circ:()=>Fx(t),corre:()=>ux(t||Ws.clave),salta:eE,ficha:Od,piezas0:()=>{W.pide={},W.resto="sorpresa",Ca(),Ki(sx)},fav:()=>{ca(Vt,"fav"),Pe("\u2B50 Mapa guardado","#8cff2e",1800,"Est\xE1 en \xABLos m\xEDos\xBB"),Ki(Od)},retoca:()=>cc({...Ws.como==="mano"?{id:Ws.m.id}:{},nombre:Vt.nombre,tema:Vt.tema,semilla:Vt.semilla,piezas:Ll(Vt),humano:Vt.casa.humano?{t:Vt.casa.t,cp:Vt.casa.cp}:null}),comparte:()=>G_(ft==="editor"?kt.mapa():Vt),brec:()=>{ax("brec")&&(la(Jn(Ws.m.layout)),ce=null,Ki(Xm))},bmapa:()=>{ax("bmapa")&&(Fp(Ws.clave.slice(1)),W.modo==="mios"&&!Gi().length&&(W.modo="azar"),rx())},repe:Xx,record:oE,piloto:()=>Fo(+t),pant:()=>Ki(()=>Fo(Fe-1)),psig:()=>Ki(()=>Fo(Fe+1)),teclas:()=>Ym(),t:()=>j_(t),tborra:()=>{Ks=Ks.slice(0,-1),Ym(!0)},tlisto:()=>{td(W,Fe,Ks.trim()),Ca(),Fo(Fe)},crear:Q_,ebor:()=>cc(br()),enuevo:()=>cc({piezas:[{k:"curva",lado:1,grados:90,radio:70}],tema:kx()}),eazar:J_,emas:()=>uc(()=>kt.anade()||Pe("No caben m\xE1s piezas","#ffc21a"),"et"),emenos:()=>uc(()=>kt.quita()),edes:()=>uc(()=>kt.deshace()),eprueba:W_,eguarda:lx,eguarda2:()=>{ox(),lx()},eok:V_,evuelve:()=>{ft==="editor"?Hr():ox()},esal:()=>{pi(),Xs()},nombres:Y_,ayuda:()=>Hx(t),prueba:Z_,menu:Xs,final:lE,turno:Ho,go:()=>Vd(2.4),otro:()=>{J.vistos?.pop(),c0()},sigmapa:o0,resume:Id,retry:()=>{Id(),ft==="run"&&h0(!0)},control:()=>{Id(),Wx()},pasa:hE,pantalla:()=>Qd(),instala:()=>{hi.instala?.prompt(),hi.instala=null,Ki(ix)},volver:()=>{sn?(sn=!1,xc()):Xs()},camara:()=>{xe.modo^=1,Bd()&&(ki(W,ti().nombre).cam=xe.modo,Ca()),Pe(xe.modo?"C\xE1mara en el cap\xF3":"C\xE1mara de detr\xE1s","#fff",900)},mute:()=>Pe(Cm()?"Sonido apagado":"Sonido encendido"),musica:()=>{W.music=!W.music,Ca(),wd(W.music),Pe(W.music?"M\xFAsica encendida":"M\xFAsica apagada")}}[n]?.()}vt("#c").addEventListener("click",()=>{ft==="podio"&&!Ea()&&Yx()});vt("#over").addEventListener("click",n=>{let t=n.target.closest("[data-f]");if(t){qm(t.dataset.f,+(n.target.closest("[data-d]")?.dataset.d||1));return}let e=n.target.closest("[data-a]");e&&qi(e.dataset.a)});vt("#over").addEventListener("input",n=>{if(n.target.id==="enom"){kt.m.nombre=n.target.value.trim()||kt.m.nombre,kt.guardado=!1;return}n.target.id==="pnom"&&(hc=n.target.value,vt("#pnt").textContent=hc.trim()||"Sin nombre")});vt("#over").addEventListener("change",n=>{n.target.id==="pnom"&&(Ox(),vt("#pnom")&&Ki(()=>Fo(Fe)))});{let n=new Map,t=vt("#c"),e=0,i=0,s=()=>ft==="editor"&&kt?.plano,r=a=>{if(!(!n.delete(a.pointerId)||!s())&&a.type==="pointerup"&&!n.size&&e<9&&vt("#edi")){let o=kt.plano.toca(a.clientX,a.clientY);kt.ve(o)&&(Aa(),Ki(Hr))}};t.addEventListener("pointerdown",a=>{if(s()){Lr(),n.size||(e=0),n.set(a.pointerId,[a.clientX,a.clientY]),i=0;try{t.setPointerCapture(a.pointerId)}catch{}}}),t.addEventListener("pointermove",a=>{let o=n.get(a.pointerId);if(!o||!s())return;let l=a.clientX-o[0],c=a.clientY-o[1];if(e+=Math.abs(l)+Math.abs(c),o[0]=a.clientX,o[1]=a.clientY,n.size===1)e>8&&kt.plano.gira(l,c);else if(n.size===2){let[u,d]=[...n.values()],h=Math.hypot(u[0]-d[0],u[1]-d[1]);i&&kt.plano.acerca(i/h),i=h}});for(let a of["pointerup","pointercancel"])t.addEventListener(a,r);t.addEventListener("wheel",a=>{s()&&(a.preventDefault(),kt.plano.acerca(Math.exp(a.deltaY*.0012)))},{passive:!1})}function dE(n){let t=Yi(),e=/arriba|abajo/.test(n),i=/abajo|der/.test(n)?1:-1;if(t.length<2||!t[nn])return!1;if(e&&t[nn].closest(".rej"))return nn+=i,!0;let s=t[nn].getBoundingClientRect(),r=f=>e?(f.top+f.bottom)/2:(f.left+f.right)/2,a=f=>e?[f.left,f.right]:[f.top,f.bottom],[o,l]=a(s),c=-1,u=1e9,d=-1,h=1e9;return t.forEach((f,p)=>{if(p===nn)return;let v=f.getBoundingClientRect(),m=(r(v)-r(s))*i,[g,x]=a(v),M=Math.max(0,g-l,o-x),b=Math.abs(g+x-o-l)/2;if(!(!e&&M>0)){if(m>(e?s.height:Math.min(s.width,v.width))*.4){let C=m+M*4+b*.3;C<u&&(u=C,c=p)}else if(e){let C=m*9+b;C<h&&(h=C,d=p)}}}),c<0&&(c=e?d:-1),c<0?!1:(nn=c,!0)}var fE={triangulo:"control",cuadrado:"control",l1:"camara",r1:"camara"},zr={l1:()=>uc(()=>kt.elige(-1)),r1:()=>uc(()=>kt.elige(1)),triangulo:()=>qi("emas"),cuadrado:()=>qi("emenos"),reinicia:()=>qi("emenos"),deshace:()=>qi("edes")};zr.antes=zr.l1;zr.despues=zr.r1;zr.anade=zr.triangulo;function Zx(n){if(ft==="editor"&&vt("#edi")&&zr[n])return zr[n]();if(n=fE[n]||n,n==="sinmando"){ft==="menu"&&Xs();return}if(n==="conectado"){Pe("\u{1F3AE} Mando conectado","#8cff2e"),lc=!0,qs();return}if(n==="desconectado")return Pe("\u{1F3AE} Mando desconectado","#ffc21a"),xc();if(n==="mudo")return qi("mute");if(n==="pantalla")return Qd();if(Ea()){if(Gd){(n==="escape"||n==="enter")&&qi("ayuda:mando");return}let t=Yi(),e=t[nn];if(/^(arriba|abajo|izq|der)$/.test(n))return lc=!0,/izq|der/.test(n)&&e?.dataset.f?qm(e.dataset.f,n==="der"?1:-1):dE(n)&&Aa(),qs();if(/^(ok|enter|espacio)$/.test(n)){let i=lc||n==="ok"?e:t.find(s=>s.classList.contains("big"));return i?i.dataset.f?(qm(i.dataset.f,1),qs()):qi(i.dataset.a):void 0}if(/^(o|escape|borra)$/.test(n)){Jm&&qi(Jm);return}n==="pausa"&&(sn?Id():t.find(i=>i.classList.contains("big"))?.click());return}if(ft==="podio"){/^(ok|enter|espacio|o|escape|borra|pausa|reinicia)$/.test(n)&&Yx();return}if(ft==="obra"){/^(ok|enter|espacio|o)$/.test(n)&&rE();return}if(ft==="result"){Xn.t>.55&&/^(ok|enter|espacio|o|reinicia|borra)$/.test(n)&&Ho();return}/^(o|reinicia|borra)$/.test(n)?h0():/^(control|enter)$/.test(n)?Wx():/^(pausa|escape)$/.test(n)?xc():n==="camara"&&qi("camara")}Qv(vt("#vol"),vt("#pomo"),vt("#tb"),()=>Lr());vt("#tx").addEventListener("click",()=>om("reinicia"));vt("#tp").addEventListener("click",()=>om("pausa"));document.addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("visibilitychange",()=>{document.hidden?xc():J&&a0()});async function $x(){if(!(!Fd||!/^https?:$/.test(location.protocol)||ft!=="menu"))try{let n=(await(await fetch("version.json?"+Date.now(),{cache:"no-store"})).json()).juego;if(!/^[0-9a-f]{8}$/.test(n)||n===Fd||sessionStorage.getItem("ca.ver")===n||ft!=="menu")return;sessionStorage.setItem("ca.ver",n),Hv();let t=new URL(location.href);t.searchParams.set("v",n),location.replace(t)}catch{}}setTimeout($x,1500);setInterval($x,6e4);var Uo=!1,Or=0,f0=0,Ld=0,Lm=!1,Dm=1,tc=0,Nm=0,Fm=0,Pr={steer:0,gas:1,brake:0};var Se={hit:0,lado:0,cae:0,tierra:0,chof:0,p:new H},Pm={steer:0,gas:0,brake:.35,digital:!1};function px(){let n=Z.p,t=Z.q,e=Math.round;Sa.push([e(n[0]*100)/100,e(n[1]*100)/100,e(n[2]*100)/100,e(t[0]*1e3)/1e3,e(t[1]*1e3)/1e3,e(t[2]*1e3)/1e3,e(t[3]*1e3)/1e3])}function Um(n,t){let e=Z.fell;Hh(Kt,Z,n,t),Z.hit>Se.hit&&(Se.hit=Z.hit,Se.lado=Z.raspaLado),Z.landed>Se.cae&&(Se.cae=Z.landed),Z.tierra>Se.tierra&&!Z.moja&&(Se.tierra=Z.tierra,Se.p.fromArray(Z.pTierra)),Z.chof&&(Se.chof=Z.chof,Se.p.fromArray(Z.pTierra)),Z.fell!==e&&(Oo(),ft==="run"&&Z.fell!==e&&fi(900,.3,.25,200))}function pE(n){if(ft==="count"){let t=Math.ceil(ic/.8);ic-=n;let e=Math.ceil(ic/.8);ic<=0?(ft="run",Ud(vt("#count"),""),ln(880,.45),Pe("\xA1YA!","#8cff2e",550)):e!==t&&e>0&&(Ud(vt("#count"),e),ln(440,.16))}else if(ft==="run"){let t=Ba();if(Uo&&(Pr=go(Kt,Z,Qm)),!Sa.length){let e=Uo?Pr:Bi;if(!(e.gas>.1||e.brake>.1))return;px()}if(Um(Uo?Pr:Bi,n),t.fuel>0&&(t.fuel-=n)<=0&&(t.fuel=0,Pe("\u26FD Sin gasolina","#ffc21a",2300,"Acaba esta vuelta: es la \xFAltima"),ln(160,.6,"sawtooth",.25)),Td+=n,Td>=1/30&&(Td-=1/30,px()),Qs<Kt.cps.length&&Z.sTot>=Kt.cps[Qs]&&!Z.ido&&wp(Z)){let e=n0(),i=Math.round((Z.t-(Z.sTot-Kt.cps[Qs])/Math.max(5,Z.vel))*1e3)/1e3,s=o=>o?.cp?.length===Kt.cps.length?i-o.cp[Qs]:null,r=s(e),a=e.i>=0&&e.i!==J.m.lider?s(J.m.j[J.m.lider]):null;r!=null&&(f0=r),mc.push(i),Vs={s:Kt.cps[Qs],d:Xi(Z.d,-6,6),v:Math.max(18,Z.vel)},jm(r==null?"CONTROL "+(Qs+1):e.nombre,r==null?Qe(i):Gm(r),r==null?"#fff":r<=0?"#8cff2e":"#ff6b5e",a==null?"":"1.\xBA "+Gm(a)),Mm(Qs,r==null||r<=0),Qs++}Z.parado>1.1&&je-_d>6&&(_d=je,Pe("Marcha atr\xE1s","#ffc21a",2600,(se.visto?Ji()?"Mant\xE9n LT, o pulsa Y":"Mant\xE9n L2, o pulsa \u25B3":_n?"Mant\xE9n FRENO, o ve al \xFAltimo control desde la pausa":"Mant\xE9n \u2193, o pulsa Intro")+(_n&&!se.visto?"":" para volver al \xFAltimo control"))),Z.vel>6&&!Z.air&&Z.f[0]*Z.q2.t[0]+Z.f[1]*Z.q2.t[1]+Z.f[2]*Z.q2.t[2]<-.4&&Z.v[0]*Z.q2.t[0]+Z.v[1]*Z.q2.t[1]+Z.v[2]*Z.q2.t[2]<-4?(hx+=n)>.7&&je-_d>3&&(_d=je,Pe("\u21BB Vas al rev\xE9s","#ffc21a",1800)):hx=0,Z.ido>.15&&!Rd?(Rd=!0,ti().st.fuera++,mm(),Pe("\xA1FUERA DEL MAPA!","#ff6b5e",1700,se.visto?Ji()?"B reinicia la vuelta":"\u25CB reinicia la vuelta":_n?"\u21BA reinicia la vuelta":"R reinicia la vuelta")):Z.ido||(Rd=!1),Hn=Z.idoG>bp-.22||Z.ido>3.18?1:0;{let e=ti().st;Z.vel>e.v&&(e.v=Z.vel),Z.air&&!Z.ido&&Z.airT>e.aire&&(e.aire=Z.airT)}Z.done&&Kx("vuelta")}else if(ft==="result"){if(Z.vel>.5){Z.done=!1;let t=Z.t,e=Z.sTot;Z.sTot=0;let i=go(Kt,Z);Pm.steer=i.steer,Pm.brake=Z.vel>14?.35:0,Um(Pm,n),Z.t=t,Z.sTot=e}}else ft==="menu"&&(Pr=go(Kt,Z,Qm),Um(Pr,n),(Z.done||Z.parado>3||Z.t>150)&&(Z=oa(Kt),Oo()))}function t1(n){if(!(sn||!Kt)){if(ft==="obra"&&sE(n),ft==="result"&&(Xn.t+=n,Xn.t>Xn.dura))return Ho();if(/run|count|result|menu/.test(ft)){for(Nd+=n;Nd>=pr;)gc.p.copy(Po.p),gc.q.copy(Po.q),pE(pr),Vm(Po),Nd-=pr;mE(n)}}}var va=new H,xa=new H,Om=new H,Ma=new H,Hm=[0,0,0,0],mx=0,gx=0;function ba(n,t){if(ft==="run"&&(Jv(n,t),_n&&n>.3&&je-mx>.12)){mx=je;try{navigator.vibrate?.(Math.min(60,t*n*.4))}catch{}}}function mE(n){if(tc-=n,Nm-=n,Fm-=n,Z.ido?$n.suelo([0,0,0],[0,1,0],-Zm(Z.p[0],Z.p[2])):$n.suelo(Z.p,Z.n,Z.h),va.fromArray(Z.n),xa.fromArray(Z.v),Se.hit>2?(xe.sacude(Math.min(1.2,Se.hit/22)),tc<=0&&(xd(Math.min(1,Se.hit/25)),tc=.18,ft==="run"&&ti().st.golpes++,ba(Math.min(1,Se.hit/18),90+Se.hit*6)),$n.chispa(Ma.fromArray(Sp(Z,-Se.lado*1.05,-.05,1.8)),va,xa,Math.min(3,Se.hit/6))):Z.raspa>.8&&Z.vel>15&&Fm<=0&&(Fm=.03,$n.chispa(Ma.fromArray(Sp(Z,-Z.raspaLado*1.05,-.1+Math.random()*.3,Math.random()*3.6-1.8)),va,xa,.5),ba(.22,40)),Se.cae>4){let a=Math.min(1,Se.cae/24);if(xe.sacude(a*.9),Md(a),ba(a,160),a>.3)for(let o=0;o<4;o++)$n.golpe(Ma.fromArray(Cp(Z,o)),va,xa,a)}if(Se.hit=Se.cae=0,Se.chof)$n.salpica(Se.p,xa,Math.min(1,Se.chof/16)),pm(Math.min(1,Se.chof/16)),xe.sacude(.7),ba(.8,300);else if(Se.tierra>3){let a=Math.min(1,Se.tierra/24);$n.tierra(Se.p,xa,.25+.75*a),tc<=0&&(Md(a),xd(a),tc=.1),xe.sacude(a*1.3),ba(a,220)}Se.tierra=Se.chof=0,Z.boostT>0&&!Lm&&(Am(),ba(.35,260)),Lm=Z.boostT>0,Or=Lm?1:Math.max(0,Or-n*2.2),Z.marcha!==Dm&&(Z.marcha>Dm&&Z.gas>.5&&(Ld=1,gm()),Dm=Z.marcha),Ld=Math.max(0,Ld-n*7),ft==="run"&&a1()&&je-gx>.07&&(gx=je,ba(.1+.1*Math.min(1,Z.vel/80),70),xe.sacude(.16));let t=Xi((Z.dr-.15)*1.2,0,1)*Xi(Z.vel/25,0,1),e=Z.gas>.6&&Z.vel<9&&ft==="run"?1-Z.vel/9:0,i=Z.brake>.1&&Z.vel>8?.5:0,s=0;for(let a=0;a<4;a++)Hm[a]=Z.toca[a]?Math.max(Z.e.desl[a]?Math.max(t*(a<2?.6:1),i,.16):0,a>1?e*.8:0):0,s=Math.max(s,Hm[a]);Z.chirria=Z.air?0:s*1.15;let r=Nm<=0;s>.05&&Om.fromArray(Z.l);for(let a=0;a<4;a++){let o=Hm[a];if(o<.05){$n.marca(a,Ma,va,Om,0,0);continue}Ma.fromArray(Cp(Z,a)),$n.marca(a,Ma,va,Om,o,a<2?.13:.16),r&&o>.22&&$n.humo(Ma,xa,va,Math.min(1,o*1.1))}r&&(Nm=1/48)}var Zm=(n,t)=>Math.max(Kt.suelo?Kt.suelo(n,t):-99,Kt.agua??-99),ya={comp:null,delta:0,vel:0,brake:0,boost:0,dr:0},On={vel:0,turbo:0,velo:0,golpe:0,t:0,coche:null};function fc(n,t){if(ft==="editor")return je+=n,kt.plano.paso(n,k_()),On.vel=On.turbo=On.velo=On.golpe=0,On.coche=null,On.t=je,On.escena=kt.plano.es,$t.dibuja(kt.plano.cam,On);if(On.escena=null,!Kt)return;je+=n,sc+=Xi(Hn-sc,-n*4.2,n*4.2),rc=Math.max(0,rc-n*1.6);let e=ft==="run"||ft==="menu",i=ft==="obra";Dr.lerpVectors(gc.p,Po.p,t),No.slerpQuaternions(gc.q,Po.q,t),qn.root.position.copy(Dr),qn.root.quaternion.copy(No);let s=be.on&&ft==="podio";s&&(be.paso(n)&&(be.empieza(),sc=1),Hn=be.t>be.dura-.26?1:0,Dr.copy(be.pos),No.copy(be.q),qn.root.position.copy(Dr),qn.root.quaternion.copy(No),be.camara(xe.c,n,Zm),xe.snap=!0,xe.lado(Ea()?.85:0),Dd("#rept",Qe(Xi(be.t,0,be.dura-2.4))));let r=s&&!Ea();if(r!==fx&&(fx=r,vt("#repe").style.display=r?"block":"none"),!s)if(i)Ze.fase==="sube"||Ze.fase==="remata"?xe.obra(n,Kt,Math.min(Ze.s,Kt.length-60),je):Ze.fase==="paseo"?xe.dron(n,Kt,Ze.s,je,{alto:24,atras:70}):xe.general(n,wx,je),xe.lado(Ea()&&innerWidth>innerHeight?.55:0);else if(/ready|podio|final/.test(ft)){let l=innerWidth>innerHeight&&!_n,c=l&&_x,u=l&&Ex;xe.escaparate(n,Dr,No,Z,je,c?1.22:1),xe.lado(c?.9:1,c?-.17:u?.15:0)}else Z.ido>.12?xe.caida(n,Dr,Z,Zm):xe.carrera(n,Dr,No,Z,Kt,Or),xe.lado(ft==="menu"?.75:0);let a=!i&&!(xe.modo===1&&/run|count|result/.test(ft));if(qn.root.visible=a,qn.detalle(!s&&/ready|podio|final/.test(ft)),Nt.uNorte.value.fromArray(s?be.n:Z.q2.n),a&&(ya.comp=Z.comp,ya.delta=ft==="ready"?Math.sin(je*.8)*.35:Z.delta,ya.vel=s?be.v:e||ft==="result"?Z.vel:0,ya.brake=ft==="menu"?Pr.brake:ft==="result"?.4:ft==="run"?Uo?Pr.brake:Bi.brake:0,ya.boost=Math.max(Or,Ld*.45),ya.dr=Z.dr,qn.mueve(ya,n,je)),ft==="run"&&Pd.length){let l=Z.ido>.12;_a.pinta(Pd,Z.t,{cam:xe.c,tr:Kt,yo:l?null:Dr,nivel:$t.nivel})}else s?_a.pinta(be.L,be.t,{cam:xe.c,tr:Kt,nivel:Math.min(3,$t.nivel+1),rotulos:8}):_a.quita();$n.paso(sn?0:n,$t.h);let o=Z.vel/91;On.vel=e?Math.max(0,o-.42)*.95+Or*.45:0,On.turbo=e?Or:0,On.velo=sc,On.golpe=rc*rc,On.t=je,On.coche=a?qn.root:null,a||(Nt.uCocheN.value=0),$t.dibuja(xe.c,On)}var e1=()=>{vt("#meds").style.display=vt("#rivalt").style.display=J?.prueba&&Vt.casa.t>=99?"none":"";let n=vt("#recor");n.style.display=ce&&!J?.prueba&&J?.m?.lider>=0?"":"none",ce&&(n.firstChild.innerHTML=`\u{1F3C6} ${Qe(ce.t)} <small>${ae(ce.name)}</small>`)},Hd={},Dd=(n,t)=>{Hd[n]!==t&&(Hd[n]=t,vt(n).textContent=t)},gE=(n,t)=>{let e=n+"~";Hd[e]!==t&&(Hd[e]=t,vt(n).style.transform=t)};function AE(){let n=ti(),t=n0(),e=J.m.lider,i=t.i>=0&&t.i!==e;vt("#hud").style.setProperty("--jug",Zn(n)),vt("#quien").style.color=Xp(n),vt("#quien").style.textShadow=Xp(n)==="#fff"?"":"none",vt("#nom").textContent=n.nombre,vt("#mapa div").innerHTML=`<small>${J.prueba?"Prueba":`Mapa ${J.n} de ${J.mapas}`}</small>${ae(Vt.nombre)}`,e1(),vt("#rivalt div").innerHTML=`<small>${i?"Adelanta a":"A batir"}</small> ${Qe(t.t)} <small>${ae(t.nombre)}</small>`,vt("#prim").style.display=i?"":"none",i&&(vt("#prim div").innerHTML=`<small>1.\xBA</small> ${Qe(J.m.j[e].best)} <small>${ae(J.jug[e].nombre)}</small>`);let s=Ba().best,r=s==null?4:Vt.oro.findIndex(o=>s<=o[1]),a=Vt.oro.slice(0,r<0?4:r).slice(-2);vt("#meds div").textContent=a.length?a.map(o=>o[0]+" "+Qe(o[1])).join("  "):"\u{1F48E} \xA1Todas las medallas!",r1(),Jd(1)}var n1=n=>n<=0?"":n<10?"low":n/J.gasolina<.35?"med":"",Js=null,i1=(n,t)=>n==null||n===t?"":`<s>+${(n-t).toFixed(3)}</s>`,s1=(n,t)=>{let e=vs(J),i=J.m.j[e[0]].best;return n.map(s=>{let r=J.jug[s],a=J.m.j[s];return`<div class="tf${s===t?" yo":""}${a.fuel<=0?" no":""}"><div><span>${a.best==null?"\xB7":e.indexOf(s)+1}</span><em style="color:${Zn(r)}">${s===J.m.lider?"\u{1F451} ":""}${ae(r.nombre)}</em>${i1(a.best,i)}<b>${Qe(a.best)}</b></div><u class="${n1(a.fuel)}"><i data-g="${s}" style="transform:scaleX(${(a.fuel/J.gasolina).toFixed(4)})"></i></u></div>`}).join("")};function r1(){if(vt("#hud").classList.toggle("libre",J.gasolina===kd),J.prueba){vt("#tabla").innerHTML="",Js=null;return}let n=vs(J),t=J.m.cur,e=innerHeight<520||innerHeight>innerWidth?4:8,i=n.indexOf(t),s=n.length<=e||i<e?n.slice(0,e):[n[0],...n.slice(i-e+2,i+1)];vt("#tabla").innerHTML=s1(s,t),Js=vt(`#tabla [data-g="${t}"]`)}function Jd(){if(!J?.m||J.m.cur<0||!/run|count|result/.test(ft))return;let n=Ba();if(Dd("#time",Qe(ft==="count"?0:Z.t)),Dd("#kmh",String(Math.round(Z.vel*3.6))),Dd("#mar",ft!=="count"&&Z.vel>2?Z.marcha+"\xAA":"N"),gE("#rpm i",`scaleX(${Xi(ft==="count"?Bi.gas*.6:Z.rpm,.04,1).toFixed(2)})`),Js){let t=`scaleX(${(n.fuel/J.gasolina).toFixed(4)})`,e=n1(n.fuel);Js.k!==t&&(Js.style.transform=Js.k=t),Js.c!==e&&(Js.parentNode.className=Js.c=e)}}var a1=()=>!Z.air&&!Z.ido&&Z.vel>8&&Math.abs(Z.d)>8.7?1:0;function o1(){if(ft==="run"&&!sn)Cs({v:Z.vel,gas:Uo?Pr.gas:Bi.gas,marcha:Z.marcha,aire:Z.air,chirria:Z.chirria||0,raspa:Z.raspa,cambio:Z.cambio,turbo:Z.boostT,rpm:Z.rpm,borde:a1()});else if(ft==="count"&&!sn)Cs({v:0,gas:Bi.gas,marcha:1,aire:!1,chirria:0,raspa:0,parado:!0});else if(be.on&&ft==="podio"&&!document.hidden){let n=be.motor();Cs({v:be.v,gas:be.t>0&&be.t<be.L[0].t?1:0,marcha:n.marcha,rpm:n.rpm,aire:!1,chirria:0,raspa:0,cambio:0,turbo:0,vol:.4,parado:be.t<=0})}else Cs(null);Fr.state=ft==="editor"?"menu":ft,Fr.paused=sn,Fr.v=ft==="run"?Z.vel:0,Fr.turbo=Or,Fr.on=W.music,Fr.obra=Ze&&ft==="obra"?Ze.fase==="sube"?Ze.s/Kt.length:Ze.fase==="busca"?0:1:0,Fr.delante=ft==="result"?!!Xn?.x?.lider:f0<=0,wm(Fr)}var Fr={},oc=0,Nd=0,l1=!1,Ax=0,zm=/[?&]diag/.test(location.search),Ed=0;function c1(n){requestAnimationFrame(c1),u1++;let t=performance.now();if(l1){oc=n;return}let e=oc?(n-oc)/1e3:1/60;oc=n;let i=Vv(Math.min(.1,e));Bi.steer=se.steer,Bi.gas=se.gas,Bi.brake=se.brake,Bi.digital=se.digital;for(let r=0;r<i.length;r++)Zx(i[r]);if(Gd&&$_(Math.min(.1,e)),!Kt)return;let s=wa.suaviza(e);if(W.quality==="auto"&&!document.hidden&&e<.25){let r=wa.vigila(e,$t,ft!=="run"),a=/run|count/.test(ft);r===2?($t.calidad(bx(),a),pc("ca.cal",$t.nivel)):r&&$t.nivel+r>=0&&$t.nivel+r<=3&&(r<0||!vx)&&(r>0&&(vx=!0),$t.escala=1,$t.calidad($t.nivel+r,a),pc("ca.cal",$t.nivel)),a||$t.alDia()}if(t1(s),ft==="run"&&!sn){let r=Ba().fuel;r>0&&r<10&&(Ax-=s)<=0&&(ln(990,.08,"square",.1),Ax=Math.max(.25,r/10))}o1(),Jd(),fc(sn?0:s,sn?1:Nd/pr),$m=performance.now()-t,!zm&&W.fps!==xx&&(xx=W.fps,vt("#diag").textContent=""),W.fps&&!zm&&(Ed+=e)>.5&&(Ed=0,vt("#diag").textContent=`${wa.fps.toFixed(0)} im\xE1genes por segundo${$t.gpu?` \xB7 gr\xE1fica ${$t.gpu.toFixed(1)} ms`:""} \xB7 ${Wm[4-$t.nivel][1].toLowerCase()} ${Math.round($t.escala*100)} %`),zm&&(Ed+=e)>.5&&(Ed=0,vt("#diag").textContent=`${wa.fps.toFixed(0)} fps \xB7 refresco ${(1/wa.T).toFixed(0)} Hz \xB7 gr\xE1fica ${$t.gpu?$t.gpu.toFixed(1)+" ms":"sin medir"} \xB7 procesador ${$m.toFixed(1)} ms
calidad ${$t.nivel} \xB7 nitidez ${$t.escala.toFixed(2)} \xB7 ${$t.w}\xD7${$t.h}
${$t.r.info.render.calls} dibujos \xB7 ${($t.r.info.render.triangles/1e3).toFixed(0)}k tri\xE1ngulos
${nc.slice(0,70)}`)}var vx=!1,u1=0,$m=0,xx=0;async function vE(){e0();let n=await zd(W.modo==="azar"?"f"+Math.floor(Math.random()*ua.length):Ac().clave);await Gr(n),Hn=0,Xs(),q_(),requestAnimationFrame(c1)}window.__ca={fx:$n,riv:_a,rep:be,get quienes(){return i0().map(n=>n.num)},get state(){return ft},get P(){return J},get car(){return Z},get tr(){return Kt},get mapa(){return Vt},get record(){return ce},get nivel(){return $t.nivel},get obra(){return Ze},get fin(){return Xn},get reinicios(){return Cx},get cuadros(){return u1},get cpu(){return $m},get paused(){return sn},get ed(){return kt},get sombras(){return _a.L.filter(n=>n.root.visible).length},AR:Qh,action:qi,suceso:Zx,cfg:W,inp:Bi,ent:se,scene:$t.es,cam:xe,renderer:$t.r,M:$t,U:Nt,A:Em,ritmo:wa,menu:Xs,stop(n=!0){l1=n},auto(n){Uo=n},quality(n){W.quality=n,e0()},manda(n){Object.assign(Bi,n)},prisa(n=!0){Qx=n},async mapaFijo(n){De++;let t=await Sx(n);return await Gr(t),ft==="menu"&&Mc(),t.nombre},async azar(n,t){return await c0(n,t),Vt.nombre},dibuja:()=>fc(1/60,1),run(n,t=!0){let e=Math.max(1,Math.round(n*60));for(let i=0;i<e;i++)if(ga.t+=1/60,t1(1/60),o1(),e-i<150){let s=$t.dibuja;$t.dibuja=()=>{},fc(1/60,1),$t.dibuja=s}Jd(1),t&&fc(1/60,1)}};vE().catch(n=>{let t=vt("#over .sub");throw t&&(t.textContent="El juego no ha podido arrancar ("+(n?.message||"error")+"). Recarga la p\xE1gina."),n});})();
