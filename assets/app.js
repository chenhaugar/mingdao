(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var uh=0,Sl=1,fh=2;var rr=1,dh=2,us=3,dn=0,Qt=1,Rt=2,Pi=0,fs=1,bl=2,El=3,wl=4,ph=5;var Li=100,mh=101,gh=102,xh=103,_h=104,yh=200,vh=201,Mh=202,Sh=203,Tl=204,Al=205,bh=206,Eh=207,wh=208,Th=209,Ah=210,Rh=211,Ch=212,Ih=213,Ph=214,jr=0,eo=1,to=2,ns=3,no=4,io=5,so=6,ro=7,Rl=0,Lh=1,Dh=2,Ln=0,Cl=1,Il=2,Pl=3,Ll=4,Dl=5,Nl=6,Ul=7;var Fl=300,Di=301,ds=302,Po=303,Lo=304,ci=1e3,An=1001,oo=1002,Ot=1003,Nh=1004;var or=1005;var Pt=1006,Do=1007;var $n=1008,ar=1008,tn=1009,Ol=1010,Bl=1011,ps=1012,No=1013,bn=1014,pn=1015,En=1016,Uo=1017,Fo=1018,Ni=1020,zl=35902,kl=35899,Gl=1021,Hl=1022,jt=1023,qn=1026,Kn=1027,Oo=1028,Bo=1029,gi=1030,zo=1031;var ko=1033,lr=33776,cr=33777,hr=33778,ur=33779,Go=35840,Ho=35841,Vo=35842,Wo=35843,Xo=36196,qo=37492,Yo=37496,Zo=37488,Jo=37489,fr=37490,$o=37491,Ko=37808,Qo=37809,jo=37810,ea=37811,ta=37812,na=37813,ia=37814,sa=37815,ra=37816,oa=37817,aa=37818,la=37819,ca=37820,ha=37821,ua=36492,fa=36494,da=36495,pa=36283,ma=36284,dr=36285,ga=36286;var Ds=2300,ao=2301,Kr=2302,fl=2303,dl=2400,pl=2401,ml=2402;var Uh=3200;var xa=0,Fh=1,Qn="",yt="srgb",Ns="srgb-linear",Us="linear",lt="srgb";var Qr=7680;var Oh=519,Bh=512,zh=513,kh=514,Vl=515,Gh=516,Hh=517,Wl=518,Xl=519,Vh=35044;var ql="300 es",hn=2e3,is=2001;function hf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function uf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wh(){let i=Fs("canvas");return i.style.display="block",i}var Fc={},ss=null;function Yl(...i){let e="THREE."+i.shift();ss?ss("log",e,...i):console.log(e,...i)}function Xh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function He(...i){i=Xh(i);let e="THREE."+i.shift();if(ss)ss("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ve(...i){i=Xh(i);let e="THREE."+i.shift();if(ss)ss("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ti(...i){let e=i.join(" ");e in Fc||(Fc[e]=!0,He(...i))}function qh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Yh={[jr]:jr,[to]:so,[no]:no,[ns]:io,[eo]:eo,[so]:to,[ro]:ro,[io]:ns},Rn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Oc=1234567,Ps=Math.PI/180,rs=180/Math.PI;function ms(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function Zl(i,e){return(i%e+e)%e}function ff(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function df(i,e,t){return i!==e?(t-i)/(e-i):0}function Ls(i,e,t){return(1-t)*i+t*e}function pf(i,e,t,n){return Ls(i,e,1-Math.exp(-t*n))}function mf(i,e=1){return e-Math.abs(Zl(i,e*2)-e)}function gf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function xf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function _f(i,e){return i+Math.floor(Math.random()*(e-i+1))}function yf(i,e){return i+Math.random()*(e-i)}function vf(i){return i*(.5-Math.random())}function Mf(i){i!==void 0&&(Oc=i);let e=Oc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sf(i){return i*Ps}function bf(i){return i*rs}function Ef(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function wf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Jl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Tf(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),u=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*h,a*c);break;default:He("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $l(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zh(i,e){if(e.constructor===Float32Array)return i;let t=$l(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Jh(i,e){if(e.constructor===Float32Array)return i;let t=$l(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Kl={DEG2RAD:Ps,RAD2DEG:rs,generateUUID:ms,clamp:Qe,euclideanModulo:Zl,mapLinear:ff,inverseLerp:df,lerp:Ls,damp:pf,pingpong:mf,smoothstep:gf,smootherstep:xf,randInt:_f,randFloat:yf,randFloatSpread:vf,seededRandom:Mf,degToRad:Sf,radToDeg:bf,isPowerOfTwo:Ef,ceilPowerOfTwo:wf,floorPowerOfTwo:Jl,setQuaternionFromProperEuler:Tf,normalize:Jh,denormalize:Zh},Ze=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],m=r[o+2],b=r[o+3];if(f!==b||l!==u||c!==d||h!==m){let x=l*u+c*d+h*m+f*b;x<0&&(u=-u,d=-d,m=-m,b=-b,x=-x);let p=1-a;if(x<.9995){let _=Math.acos(x),M=Math.sin(_);p=Math.sin(p*_)/M,a=Math.sin(a*_)/M,l=l*p+u*a,c=c*p+d*a,h=h*p+m*a,f=f*p+b*a}else{l=l*p+u*a,c=c*p+d*a,h=h*p+m*a,f=f*p+b*a;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*f+l*d-c*u,e[t+1]=l*m+h*u+c*f-a*d,e[t+2]=c*m+h*d+a*u-l*f,e[t+3]=h*m-a*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xa.copy(this).projectOnVector(e),this.sub(Xa)}reflect(e){return this.sub(Xa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xa=new W,Bc=new Sn,We=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],b=s[0],x=s[3],p=s[6],_=s[1],M=s[4],y=s[7],R=s[2],T=s[5],g=s[8];return r[0]=o*b+a*_+l*R,r[3]=o*x+a*M+l*T,r[6]=o*p+a*y+l*g,r[1]=c*b+h*_+f*R,r[4]=c*x+h*M+f*T,r[7]=c*p+h*y+f*g,r[2]=u*b+d*_+m*R,r[5]=u*x+d*M+m*T,r[8]=u*p+d*y+m*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,m=t*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/m;return e[0]=f*b,e[1]=(s*c-h*n)*b,e[2]=(a*n-s*o)*b,e[3]=u*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-a*t)*b,e[6]=d*b,e[7]=(n*l-c*t)*b,e[8]=(o*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ti("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qa.makeScale(e,t)),this}rotate(e){return Ti("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qa.makeRotation(-e)),this}translate(e,t){return Ti("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qa=new We,zc=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kc=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Af(){let i={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===lt&&(s.r=Xn(s.r),s.g=Xn(s.g),s.b=Xn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===lt&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?Us:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ns]:{primaries:e,whitePoint:n,transfer:Us,toXYZ:zc,fromXYZ:kc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:zc,fromXYZ:kc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),i}var tt=Af();function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gi,lo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gi===void 0&&(Gi=Fs("canvas")),Gi.width=e.width,Gi.height=e.height;let s=Gi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Gi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xn(t[n]/255)*255):t[n]=Xn(t[n]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rf=0,os=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=ms(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ya(s[o].image)):r.push(Ya(s[o]))}else r=Ya(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ya(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?lo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}var Cf=0,Za=new W,Jt=class i extends Rn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=An,s=An,r=Pt,o=$n,a=jt,l=tn,c=i.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=ms(),this.name="",this.source=new os(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Za).x}get height(){return this.source.getSize(Za).y}get depth(){return this.source.getSize(Za).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ci:e.x=e.x-Math.floor(e.x);break;case An:e.x=e.x<0?0:1;break;case oo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ci:e.y=e.y-Math.floor(e.y);break;case An:e.y=e.y<0?0:1;break;case oo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=Fl;Jt.DEFAULT_ANISOTROPY=1;var St=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],b=l[2],x=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-b)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+b)<.1&&Math.abs(m+x)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(d+1)/2,R=(p+1)/2,T=(h+u)/4,g=(f+b)/4,w=(m+x)/4;return M>y&&M>R?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=g/n):y>R?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=w/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=g/r,s=w/r),this.set(n,s,r,t),this}let _=Math.sqrt((x-m)*(x-m)+(f-b)*(f-b)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(x-m)/_,this.y=(f-b)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},co=class extends Rn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Jt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new os(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends co{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Os=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ho=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ut=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,f,u,d,m,b,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,f,u,d,m,b,x)}set(e,t,n,s,r,o,a,l,c,h,f,u,d,m,b,x){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=b,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Hi.setFromMatrixColumn(e,0).length(),r=1/Hi.setFromMatrixColumn(e,1).length(),o=1/Hi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,m=a*h,b=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+m*c,t[5]=u-b*c,t[9]=-a*l,t[2]=b-u*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,m=c*h,b=c*f;t[0]=u+b*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=b+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,m=c*h,b=c*f;t[0]=u-b*a,t[4]=-o*f,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=b-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,d=o*f,m=a*h,b=a*f;t[0]=l*h,t[4]=m*c-d,t[8]=u*c+b,t[1]=l*f,t[5]=b*c+u,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,d=o*c,m=a*l,b=a*c;t[0]=l*h,t[4]=b-u*f,t[8]=m*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*f+m,t[10]=u-b*f}else if(e.order==="XZY"){let u=o*l,d=o*c,m=a*l,b=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+b,t[5]=o*h,t[9]=d*f-m,t[2]=m*f-d,t[6]=a*h,t[10]=b*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(If,e,Pf)}lookAt(e,t,n){let s=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ii.crossVectors(n,nn),ii.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ii.crossVectors(n,nn)),ii.normalize(),Rr.crossVectors(nn,ii),s[0]=ii.x,s[4]=Rr.x,s[8]=nn.x,s[1]=ii.y,s[5]=Rr.y,s[9]=nn.y,s[2]=ii.z,s[6]=Rr.z,s[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],b=n[6],x=n[10],p=n[14],_=n[3],M=n[7],y=n[11],R=n[15],T=s[0],g=s[4],w=s[8],L=s[12],P=s[1],G=s[5],X=s[9],$=s[13],O=s[2],K=s[6],ee=s[10],J=s[14],he=s[3],D=s[7],v=s[11],A=s[15];return r[0]=o*T+a*P+l*O+c*he,r[4]=o*g+a*G+l*K+c*D,r[8]=o*w+a*X+l*ee+c*v,r[12]=o*L+a*$+l*J+c*A,r[1]=h*T+f*P+u*O+d*he,r[5]=h*g+f*G+u*K+d*D,r[9]=h*w+f*X+u*ee+d*v,r[13]=h*L+f*$+u*J+d*A,r[2]=m*T+b*P+x*O+p*he,r[6]=m*g+b*G+x*K+p*D,r[10]=m*w+b*X+x*ee+p*v,r[14]=m*L+b*$+x*J+p*A,r[3]=_*T+M*P+y*O+R*he,r[7]=_*g+M*G+y*K+R*D,r[11]=_*w+M*X+y*ee+R*v,r[15]=_*L+M*$+y*J+R*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],m=e[3],b=e[7],x=e[11],p=e[15],_=l*d-c*u,M=a*d-c*f,y=a*u-l*f,R=o*d-c*h,T=o*u-l*h,g=o*f-a*h;return t*(b*_-x*M+p*y)-n*(m*_-x*R+p*T)+s*(m*M-b*R+p*g)-r*(m*y-b*T+x*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],m=e[12],b=e[13],x=e[14],p=e[15],_=t*a-n*o,M=t*l-s*o,y=t*c-r*o,R=n*l-s*a,T=n*c-r*a,g=s*c-r*l,w=h*b-f*m,L=h*x-u*m,P=h*p-d*m,G=f*x-u*b,X=f*p-d*b,$=u*p-d*x,O=_*$-M*X+y*G+R*P-T*L+g*w;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/O;return e[0]=(a*$-l*X+c*G)*K,e[1]=(s*X-n*$-r*G)*K,e[2]=(b*g-x*T+p*R)*K,e[3]=(u*T-f*g-d*R)*K,e[4]=(l*P-o*$-c*L)*K,e[5]=(t*$-s*P+r*L)*K,e[6]=(x*y-m*g-p*M)*K,e[7]=(h*g-u*y+d*M)*K,e[8]=(o*X-a*P+c*w)*K,e[9]=(n*P-t*X-r*w)*K,e[10]=(m*T-b*y+p*_)*K,e[11]=(f*y-h*T-d*_)*K,e[12]=(a*L-o*G-l*w)*K,e[13]=(t*G-n*L+s*w)*K,e[14]=(b*M-m*R-x*_)*K,e[15]=(h*R-f*M+u*_)*K,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,m=r*f,b=o*h,x=o*f,p=a*f,_=l*c,M=l*h,y=l*f,R=n.x,T=n.y,g=n.z;return s[0]=(1-(b+p))*R,s[1]=(d+y)*R,s[2]=(m-M)*R,s[3]=0,s[4]=(d-y)*T,s[5]=(1-(u+p))*T,s[6]=(x+_)*T,s[7]=0,s[8]=(m+M)*g,s[9]=(x-_)*g,s[10]=(1-(u+b))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Hi.set(s[0],s[1],s[2]).length(),a=Hi.set(s[4],s[5],s[6]).length(),l=Hi.set(s[8],s[9],s[10]).length();r<0&&(o=-o),xn.copy(this);let c=1/o,h=1/a,f=1/l;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=f,xn.elements[9]*=f,xn.elements[10]*=f,t.setFromRotationMatrix(xn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=hn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),m,b;if(l)m=r/(o-r),b=o*r/(o-r);else if(a===hn)m=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===is)m=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=hn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),m,b;if(l)m=1/(o-r),b=o/(o-r);else if(a===hn)m=-2/(o-r),b=-(o+r)/(o-r);else if(a===is)m=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Hi=new W,xn=new ut,If=new W(0,0,0),Pf=new W(1,1,1),ii=new W,Rr=new W,nn=new W,Gc=new ut,Hc=new Sn,Yn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hc.setFromEuler(this),this.setFromQuaternion(Hc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var Bs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Lf=0,Vc=new W,Vi=new Sn,kn=new ut,Cr=new W,Es=new W,Df=new W,Nf=new Sn,Wc=new W(1,0,0),Xc=new W(0,1,0),qc=new W(0,0,1),Yc={type:"added"},Uf={type:"removed"},Wi={type:"childadded",child:null},Ja={type:"childremoved",child:null},At=class i extends Rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new Yn,n=new Sn,s=new W(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new We}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vi.setFromAxisAngle(e,t),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(e,t){return Vi.setFromAxisAngle(e,t),this.quaternion.premultiply(Vi),this}rotateX(e){return this.rotateOnAxis(Wc,e)}rotateY(e){return this.rotateOnAxis(Xc,e)}rotateZ(e){return this.rotateOnAxis(qc,e)}translateOnAxis(e,t){return Vc.copy(e).applyQuaternion(this.quaternion),this.position.add(Vc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wc,e)}translateY(e){return this.translateOnAxis(Xc,e)}translateZ(e){return this.translateOnAxis(qc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Cr.copy(e):Cr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Es,Cr,this.up):kn.lookAt(Cr,Es,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),Vi.setFromRotationMatrix(kn),this.quaternion.premultiply(Vi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yc),Wi.child=e,this.dispatchEvent(Wi),Wi.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Uf),Ja.child=e,this.dispatchEvent(Ja),Ja.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yc),Wi.child=e,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,e,Df),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,Nf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};At.DEFAULT_UP=new W(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zt=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ff={type:"move"},as=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let b of e.hand.values()){let x=t.getJointPose(b,n),p=this._getHandJoint(c,b);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ff)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},$h={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function $a(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=Zl(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=$a(o,r,e+1/3),this.g=$a(o,r,e),this.b=$a(o,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=yt){function n(r){r!==void 0&&parseFloat(r)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=$h[e.toLowerCase()];return n!==void 0?this.setHex(n,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xn(e.r),this.g=Xn(e.g),this.b=Xn(e.b),this}copyLinearToSRGB(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return tt.workingToColorSpace(Wt.copy(this),e),Math.round(Qe(Wt.r*255,0,255))*65536+Math.round(Qe(Wt.g*255,0,255))*256+Math.round(Qe(Wt.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Wt.copy(this),t);let n=Wt.r,s=Wt.g,r=Wt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=yt){tt.workingToColorSpace(Wt.copy(this),e);let t=Wt.r,n=Wt.g,s=Wt.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(Ir);let n=Ls(si.h,Ir.h,t),s=Ls(si.s,Ir.s,t),r=Ls(si.l,Ir.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new qe;qe.NAMES=$h;var zs=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ks=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_n=new W,Gn=new W,Ka=new W,Hn=new W,Xi=new W,qi=new W,Zc=new W,Qa=new W,ja=new W,el=new W,tl=new St,nl=new St,il=new St,li=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_n.subVectors(e,t),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_n.subVectors(s,t),Gn.subVectors(n,t),Ka.subVectors(e,t);let o=_n.dot(_n),a=_n.dot(Gn),l=_n.dot(Ka),c=Gn.dot(Gn),h=Gn.dot(Ka),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hn.x),l.addScaledVector(o,Hn.y),l.addScaledVector(a,Hn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return tl.setScalar(0),nl.setScalar(0),il.setScalar(0),tl.fromBufferAttribute(e,t),nl.fromBufferAttribute(e,n),il.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(tl,r.x),o.addScaledVector(nl,r.y),o.addScaledVector(il,r.z),o}static isFrontFacing(e,t,n,s){return _n.subVectors(n,t),Gn.subVectors(e,t),_n.cross(Gn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),_n.cross(Gn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Xi.subVectors(s,n),qi.subVectors(r,n),Qa.subVectors(e,n);let l=Xi.dot(Qa),c=qi.dot(Qa);if(l<=0&&c<=0)return t.copy(n);ja.subVectors(e,s);let h=Xi.dot(ja),f=qi.dot(ja);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Xi,o);el.subVectors(e,r);let d=Xi.dot(el),m=qi.dot(el);if(m>=0&&d<=m)return t.copy(r);let b=d*c-l*m;if(b<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(qi,a);let x=h*m-d*f;if(x<=0&&f-h>=0&&d-m>=0)return Zc.subVectors(r,s),a=(f-h)/(f-h+(d-m)),t.copy(s).addScaledVector(Zc,a);let p=1/(x+b+u);return o=b*p,a=u*p,t.copy(n).addScaledVector(Xi,o).addScaledVector(qi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cn=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,yn):yn.fromBufferAttribute(r,o),yn.applyMatrix4(e.matrixWorld),this.expandByPoint(yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pr.copy(n.boundingBox)),Pr.applyMatrix4(e.matrixWorld),this.union(Pr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yn),yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ws),Lr.subVectors(this.max,ws),Yi.subVectors(e.a,ws),Zi.subVectors(e.b,ws),Ji.subVectors(e.c,ws),ri.subVectors(Zi,Yi),oi.subVectors(Ji,Zi),Si.subVectors(Yi,Ji);let t=[0,-ri.z,ri.y,0,-oi.z,oi.y,0,-Si.z,Si.y,ri.z,0,-ri.x,oi.z,0,-oi.x,Si.z,0,-Si.x,-ri.y,ri.x,0,-oi.y,oi.x,0,-Si.y,Si.x,0];return!sl(t,Yi,Zi,Ji,Lr)||(t=[1,0,0,0,1,0,0,0,1],!sl(t,Yi,Zi,Ji,Lr))?!1:(Dr.crossVectors(ri,oi),t=[Dr.x,Dr.y,Dr.z],sl(t,Yi,Zi,Ji,Lr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vn=[new W,new W,new W,new W,new W,new W,new W,new W],yn=new W,Pr=new Cn,Yi=new W,Zi=new W,Ji=new W,ri=new W,oi=new W,Si=new W,ws=new W,Lr=new W,Dr=new W,bi=new W;function sl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){bi.fromArray(i,r);let a=s.x*Math.abs(bi.x)+s.y*Math.abs(bi.y)+s.z*Math.abs(bi.z),l=e.dot(bi),c=t.dot(bi),h=n.dot(bi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Tt=new W,Nr=new Ze,Of=0,Mn=class extends Rn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Of++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vh,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=e!==void 0?$l(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Nr.fromBufferAttribute(this,t),Nr.applyMatrix3(e),this.setXY(t,Nr.x,Nr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jh(e,this.array)}};var Gs=class extends Mn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Hs=class extends Mn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mt=class extends Mn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Bf=new Cn,Ts=new W,rl=new W,hi=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Bf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ts.subVectors(e,this.center);let t=Ts.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ts,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ts.copy(e.center).add(rl)),this.expandByPoint(Ts.copy(e.center).sub(rl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zf=0,cn=new ut,ol=new At,$i=new W,sn=new Cn,As=new Cn,Ft=new W,$t=class i extends Rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hf(e)?Hs:Gs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,n){return cn.makeTranslation(e,t,n),this.applyMatrix4(cn),this}scale(e,t,n){return cn.makeScale(e,t,n),this.applyMatrix4(cn),this}lookAt(e){return ol.lookAt(e),ol.updateMatrix(),this.applyMatrix4(ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($i).negate(),this.translate($i.x,$i.y,$i.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];As.setFromBufferAttribute(a),this.morphTargetsRelative?(Ft.addVectors(sn.min,As.min),sn.expandByPoint(Ft),Ft.addVectors(sn.max,As.max),sn.expandByPoint(Ft)):(sn.expandByPoint(As.min),sn.expandByPoint(As.max))}sn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ft.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ft));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ft.fromBufferAttribute(a,c),l&&($i.fromBufferAttribute(e,c),Ft.add($i)),s=Math.max(s,n.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new W,l[L]=new W;let h=new W,f=new W,u=new W,d=new Ze,m=new Ze,b=new Ze,x=new W,p=new W;function _(L,P,G){c[L]=c[P]=c[G]=1,h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,P),u.fromBufferAttribute(n,G),d.fromBufferAttribute(r,L),m.fromBufferAttribute(r,P),b.fromBufferAttribute(r,G),f.sub(h),u.sub(h),m.sub(d),b.sub(d);let X=1/(m.x*b.y-b.x*m.y);isFinite(X)&&(x.copy(f).multiplyScalar(b.y).addScaledVector(u,-m.y).multiplyScalar(X),p.copy(u).multiplyScalar(m.x).addScaledVector(f,-b.x).multiplyScalar(X),a[L].add(x),a[P].add(x),a[G].add(x),l[L].add(p),l[P].add(p),l[G].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let L=0,P=M.length;L<P;++L){let G=M[L],X=G.start,$=G.count;for(let O=X,K=X+$;O<K;O+=3)_(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let y=new W,R=new W,T=new W,g=new W;function w(L){T.fromBufferAttribute(s,L),g.copy(T);let P=a[L];y.copy(P),y.sub(T.multiplyScalar(T.dot(P))).normalize(),R.crossVectors(g,P);let X=R.dot(l[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,X)}for(let L=0,P=n.count;L<P;++L)c[L]&&w(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Mn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,c=new W,h=new W,f=new W;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),b=e.getX(u+1),x=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,x),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let b=0,x=l.length;b<x;b++){a.isInterleavedBufferAttribute?d=l[b]*a.data.stride+a.offset:d=l[b]*h;for(let p=0;p<h;p++)u[m++]=c[d++]}return new Mn(u,h,f)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var al=new W,kf=new W,Gf=new We,vn=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=al.subVectors(n,t).cross(kf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(al),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Gf.getNormalMatrix(e),s=this.coplanarPoint(al).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Hf=0,ui=class extends Rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=fs,this.side=dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tl,this.blendDst=Al,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qr,this.stencilZFail=Qr,this.stencilZPass=Qr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new vn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ze().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Wn=new W,ll=new W,Ur=new W,Fr=new W,uo=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ll.copy(e).add(t).multiplyScalar(.5),Ur.copy(t).sub(e).normalize(),Fr.copy(this.origin).sub(ll);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ur),a=Fr.dot(this.direction),l=-Fr.dot(Ur),c=Fr.lengthSq(),h=Math.abs(1-o*o),f,u,d,m;if(h>0)if(f=o*l-a,u=o*a-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let b=1/h;f*=b,u*=b,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ll).addScaledVector(Ur,u),d}intersectSphere(e,t){if(e.radius<0)return null;Wn.subVectors(e.center,this.origin);let n=Wn.dot(this.direction),s=Wn.dot(Wn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=e.x-o.x,u=e.y-o.y,d=e.z-o.z,m=t.x-o.x,b=t.y-o.y,x=t.z-o.z,p=n.x-o.x,_=n.y-o.y,M=n.z-o.z,y=Math.abs(l),R=Math.abs(c),T=Math.abs(h),g,w,L,P,G,X,$,O,K,ee,J,he;if(y>=R&&y>=T?(L=l,X=f,K=m,he=p,l>=0?(g=c,w=h,P=u,G=d,$=b,O=x,ee=_,J=M):(g=h,w=c,P=d,G=u,$=x,O=b,ee=M,J=_)):R>=T?(L=c,X=u,K=b,he=_,c>=0?(g=h,w=l,P=d,G=f,$=x,O=m,ee=M,J=p):(g=l,w=h,P=f,G=d,$=m,O=x,ee=p,J=M)):(L=h,X=d,K=x,he=M,h>=0?(g=l,w=c,P=f,G=u,$=m,O=b,ee=p,J=_):(g=c,w=l,P=u,G=f,$=b,O=m,ee=_,J=p)),L===0)return null;let D=g/L,v=w/L,A=1/L,U=P-D*X,F=G-v*X,I=$-D*K,z=O-v*K,H=ee-D*he,Q=J-v*he,V=H*z-Q*I,te=U*Q-F*H,Te=I*F-z*U;if(s){if(V<0||te<0||Te<0)return null}else if((V<0||te<0||Te<0)&&(V>0||te>0||Te>0))return null;let re=V+te+Te;if(re===0)return null;let ue=A*(V*X+te*K+Te*he);return(re>0?ue<0:ue>0)?null:this.at(ue/re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},un=class extends ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jc=new ut,Ei=new uo,Or=new hi,$c=new W,Br=new W,zr=new W,kr=new W,cl=new W,Gr=new W,Kc=new W,Hr=new W,vt=class extends At{constructor(e=new $t,t=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Gr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(cl.fromBufferAttribute(f,e),o?Gr.addScaledVector(cl,h):Gr.addScaledVector(cl.sub(t),h))}t.add(Gr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(r),Ei.copy(e.ray).recast(e.near),!(Or.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(Or,$c)===null||Ei.origin.distanceToSquared($c)>(e.far-e.near)**2))&&(Jc.copy(r).invert(),Ei.copy(e.ray).applyMatrix4(Jc),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ei)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,b=u.length;m<b;m++){let x=u[m],p=o[x.materialIndex],_=Math.max(x.start,d.start),M=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let y=_,R=M;y<R;y+=3){let T=a.getX(y),g=a.getX(y+1),w=a.getX(y+2);s=Vr(this,p,e,n,c,h,f,T,g,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),b=Math.min(a.count,d.start+d.count);for(let x=m,p=b;x<p;x+=3){let _=a.getX(x),M=a.getX(x+1),y=a.getX(x+2);s=Vr(this,o,e,n,c,h,f,_,M,y),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,b=u.length;m<b;m++){let x=u[m],p=o[x.materialIndex],_=Math.max(x.start,d.start),M=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let y=_,R=M;y<R;y+=3){let T=y,g=y+1,w=y+2;s=Vr(this,p,e,n,c,h,f,T,g,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let x=m,p=b;x<p;x+=3){let _=x,M=x+1,y=x+2;s=Vr(this,o,e,n,c,h,f,_,M,y),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function Vf(i,e,t,n,s,r,o,a){let l;if(e.side===Qt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===dn,a),l===null)return null;Hr.copy(a),Hr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Hr);return c<t.near||c>t.far?null:{distance:c,point:Hr.clone(),object:i}}function Vr(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Br),i.getVertexPosition(l,zr),i.getVertexPosition(c,kr);let h=Vf(i,e,t,n,Br,zr,kr,Kc);if(h){let f=new W;li.getBarycoord(Kc,Br,zr,kr,f),s&&(h.uv=li.getInterpolatedAttribute(s,a,l,c,f,new Ze)),r&&(h.uv1=li.getInterpolatedAttribute(r,a,l,c,f,new Ze)),o&&(h.normal=li.getInterpolatedAttribute(o,a,l,c,f,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new W,materialIndex:0};li.getNormal(Br,zr,kr,u.normal),h.face=u,h.barycoord=f}return h}var Zn=class extends Jt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Ot,h=Ot,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vs=class extends Mn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ki=new ut,Qc=new ut,Wr=[],jc=new Cn,Wf=new ut,Rs=new vt,Cs=new hi,Ai=class extends vt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ki),jc.copy(e.boundingBox).applyMatrix4(Ki),this.boundingBox.union(jc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ki),Cs.copy(e.boundingSphere).applyMatrix4(Ki),this.boundingSphere.union(Cs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Rs.geometry=this.geometry,Rs.material=this.material,Rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cs.copy(this.boundingSphere),Cs.applyMatrix4(n),e.ray.intersectsSphere(Cs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ki),Qc.multiplyMatrices(n,Ki),Rs.matrixWorld=Qc,Rs.raycast(e,Wr);for(let o=0,a=Wr.length;o<a;o++){let l=Wr[o];l.instanceId=r,l.object=this,t.push(l)}Wr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zn(new Float32Array(s*this.count),s,this.count,Oo,pn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},wi=new hi,Xf=new Ze(.5,.5),Xr=new W,fi=class{constructor(e=new vn,t=new vn,n=new vn,s=new vn,r=new vn,o=new vn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],b=r[9],x=r[10],p=r[11],_=r[12],M=r[13],y=r[14],R=r[15];if(s[0].setComponents(c-o,d-h,p-m,R-_).normalize(),s[1].setComponents(c+o,d+h,p+m,R+_).normalize(),s[2].setComponents(c+a,d+f,p+b,R+M).normalize(),s[3].setComponents(c-a,d-f,p-b,R-M).normalize(),n)s[4].setComponents(l,u,x,y).normalize(),s[5].setComponents(c-l,d-u,p-x,R-y).normalize();else if(s[4].setComponents(c-l,d-u,p-x,R-y).normalize(),t===hn)s[5].setComponents(c+l,d+u,p+x,R+y).normalize();else if(t===is)s[5].setComponents(l,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(e){wi.center.set(0,0,0);let t=Xf.distanceTo(e.center);return wi.radius=.7071067811865476+t,wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Xr.x=s.normal.x>0?e.max.x:e.min.x,Xr.y=s.normal.y>0?e.max.y:e.min.y,Xr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},eh=new ut,fo=class i{constructor(){this.coordinateSystem=hn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];eh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new fi),n[s].setFromProjectionMatrix(eh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new fi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ws=class extends Jt{constructor(e=[],t=Di,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},In=class extends Jt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Jn=class extends Jt{constructor(e,t,n=bn,s,r,o,a=Ot,l=Ot,c,h=qn,f=1){if(h!==qn&&h!==Kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new os(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Xs=class extends Jn{constructor(e,t=bn,n=Di,s,r,o=Ot,a=Ot,l,c=qn){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},qs=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fn=class i extends $t{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(f,2));function m(b,x,p,_,M,y,R,T,g,w,L){let P=y/g,G=R/w,X=y/2,$=R/2,O=T/2,K=g+1,ee=w+1,J=0,he=0,D=new W;for(let v=0;v<ee;v++){let A=v*G-$;for(let U=0;U<K;U++){let F=U*P-X;D[b]=F*_,D[x]=A*M,D[p]=O,c.push(D.x,D.y,D.z),D[b]=0,D[x]=0,D[p]=T>0?1:-1,h.push(D.x,D.y,D.z),f.push(U/g),f.push(1-v/w),J+=1}}for(let v=0;v<w;v++)for(let A=0;A<g;A++){let U=u+A+K*v,F=u+A+K*(v+1),I=u+(A+1)+K*(v+1),z=u+(A+1)+K*v;l.push(U,F,z),l.push(F,I,z),he+=6}a.addGroup(d,he,L),d+=he,u+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ri=class i extends $t{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,f=Math.PI/2*e,u=t,d=2*f+u,m=n*2+r,b=s+1,x=new W,p=new W;for(let _=0;_<=m;_++){let M=0,y=0,R=0,T=0;if(_<=n){let L=_/n,P=L*Math.PI/2;y=-h-e*Math.cos(P),R=e*Math.sin(P),T=-e*Math.cos(P),M=L*f}else if(_<=n+r){let L=(_-n)/r;y=-h+L*t,R=e,T=0,M=f+L*u}else{let L=(_-n-r)/n,P=L*Math.PI/2;y=h+e*Math.sin(P),R=e*Math.cos(P),T=e*Math.sin(P),M=f+u+L*f}let g=Math.max(0,Math.min(1,M/d)),w=0;_===0?w=.5/s:_===m&&(w=-.5/s);for(let L=0;L<=s;L++){let P=L/s,G=P*Math.PI*2,X=Math.sin(G),$=Math.cos(G);p.x=-R*$,p.y=y,p.z=R*X,a.push(p.x,p.y,p.z),x.set(-R*$,T,R*X),x.normalize(),l.push(x.x,x.y,x.z),c.push(P+w,g)}if(_>0){let L=(_-1)*b;for(let P=0;P<s;P++){let G=L+P,X=L+P+1,$=_*b+P,O=_*b+P+1;o.push(G,X,$),o.push(X,O,$)}}}this.setIndex(o),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var po=class i extends $t{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new mt(r,3)),this.setAttribute("normal",new mt(r.slice(),3)),this.setAttribute("uv",new mt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new W,y=new W,R=new W;for(let T=0;T<t.length;T+=3)d(t[T+0],M),d(t[T+1],y),d(t[T+2],R),l(M,y,R,_)}function l(_,M,y,R){let T=R+1,g=[];for(let w=0;w<=T;w++){g[w]=[];let L=_.clone().lerp(y,w/T),P=M.clone().lerp(y,w/T),G=T-w;for(let X=0;X<=G;X++)X===0&&w===T?g[w][X]=L:g[w][X]=L.clone().lerp(P,X/G)}for(let w=0;w<T;w++)for(let L=0;L<2*(T-w)-1;L++){let P=Math.floor(L/2);L%2===0?(u(g[w][P+1]),u(g[w+1][P]),u(g[w][P])):(u(g[w][P+1]),u(g[w+1][P+1]),u(g[w+1][P]))}}function c(_){let M=new W;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(_),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let _=new W;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let y=x(_)/2/Math.PI+.5,R=p(_)/Math.PI+.5;o.push(y,1-R)}m(),f()}function f(){for(let _=0;_<o.length;_+=6){let M=o[_+0],y=o[_+2],R=o[_+4],T=Math.max(M,y,R),g=Math.min(M,y,R);T>.9&&g<.1&&(M<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),R<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,M){let y=_*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function m(){let _=new W,M=new W,y=new W,R=new W,T=new Ze,g=new Ze,w=new Ze;for(let L=0,P=0;L<r.length;L+=9,P+=6){_.set(r[L+0],r[L+1],r[L+2]),M.set(r[L+3],r[L+4],r[L+5]),y.set(r[L+6],r[L+7],r[L+8]),T.set(o[P+0],o[P+1]),g.set(o[P+2],o[P+3]),w.set(o[P+4],o[P+5]),R.copy(_).add(M).add(y).divideScalar(3);let G=x(R);b(T,P+0,_,G),b(g,P+2,M,G),b(w,P+4,y,G)}}function b(_,M,y,R){R<0&&_.x===1&&(o[M]=_.x-1),y.x===0&&y.z===0&&(o[M]=R/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var mo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){He("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ze:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,s=[],r=[],o=[],a=new W,l=new ut;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new W)}r[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Qe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Qe(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function qf(i,e){let t=1-i;return t*t*t*e}function Yf(i,e){let t=1-i;return 3*t*t*i*e}function Zf(i,e){return 3*(1-i)*i*i*e}function Jf(i,e){return i*i*i*e}function hl(i,e,t,n,s){return qf(i,e)+Yf(i,t)+Zf(i,n)+Jf(i,s)}var Ys=class extends mo{constructor(e=new W,t=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new W){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(hl(e,s.x,r.x,o.x,a.x),hl(e,s.y,r.y,o.y,a.y),hl(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};function $f(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Kh(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=td(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,f=l;for(let u=t;u<s;u+=t){let d=i[u],m=i[u+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>f&&(f=m)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Zs(r,o,t,a,l,c,0),o}function Kh(i,e,t,n,s){let r;if(s===fd(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=th(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=th(o/n|0,i[o],i[o+1],r);return r&&ls(r,r.next)&&($s(r),r=r.next),r}function Ci(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ls(t,t.next)||Et(t.prev,t,t.next)===0)){if($s(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Zs(i,e,t,n,s,r,o){if(!i)return;!o&&r&&od(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Qf(i,n,s,r):Kf(i)){e.push(l.i,i.i,c.i),$s(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=jf(Ci(i),e),Zs(i,e,t,n,s,r,2)):o===2&&ed(i,e,t,n,s,r):Zs(Ci(i),e,t,n,s,r,1);break}}}function Kf(i){let e=i.prev,t=i,n=i.next;if(Et(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&Is(s,a,r,l,o,c,m.x,m.y)&&Et(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Qf(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Et(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),m=Math.min(h,f,u),b=Math.max(a,l,c),x=Math.max(h,f,u),p=gl(d,m,e,t,n),_=gl(b,x,e,t,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=p&&y&&y.z<=_;){if(M.x>=d&&M.x<=b&&M.y>=m&&M.y<=x&&M!==s&&M!==o&&Is(a,h,l,f,c,u,M.x,M.y)&&Et(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=b&&y.y>=m&&y.y<=x&&y!==s&&y!==o&&Is(a,h,l,f,c,u,y.x,y.y)&&Et(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=b&&M.y>=m&&M.y<=x&&M!==s&&M!==o&&Is(a,h,l,f,c,u,M.x,M.y)&&Et(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=b&&y.y>=m&&y.y<=x&&y!==s&&y!==o&&Is(a,h,l,f,c,u,y.x,y.y)&&Et(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function jf(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ls(n,s)&&jh(n,t,t.next,s)&&Js(n,s)&&Js(s,n)&&(e.push(n.i,t.i,s.i),$s(t),$s(t.next),t=i=s),t=t.next}while(t!==i);return Ci(t)}function ed(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&cd(o,a)){let l=eu(o,a);o=Ci(o,o.next),l=Ci(l,l.next),Zs(o,e,t,n,s,r,0),Zs(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function td(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Kh(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(ld(c))}s.sort(nd);for(let r=0;r<s.length;r++)t=id(s[r],t);return t}function nd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function id(i,e){let t=sd(i,e);if(!t)return e;let n=eu(t,i);return Ci(n,n.next),Ci(t,t.next)}function sd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(ls(i,t))return t;do{if(ls(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Qh(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Js(t,i)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&rd(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function rd(i,e){return Et(i.prev,i,e.prev)<0&&Et(e.next,i,i.next)<0}function od(i,e,t,n){let s=i;do s.z===0&&(s.z=gl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ad(s)}function ad(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function gl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ld(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Qh(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Is(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Qh(i,e,t,n,s,r,o,a)}function cd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!hd(i,e)&&(Js(i,e)&&Js(e,i)&&ud(i,e)&&(Et(i.prev,i,e.prev)||Et(i,e.prev,e))||ls(i,e)&&Et(i.prev,i,i.next)>0&&Et(e.prev,e,e.next)>0)}function Et(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ls(i,e){return i.x===e.x&&i.y===e.y}function jh(i,e,t,n){let s=Yr(Et(i,e,t)),r=Yr(Et(i,e,n)),o=Yr(Et(t,n,i)),a=Yr(Et(t,n,e));return!!(s!==r&&o!==a||s===0&&qr(i,t,e)||r===0&&qr(i,n,e)||o===0&&qr(t,i,n)||a===0&&qr(t,e,n))}function qr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Yr(i){return i>0?1:i<0?-1:0}function hd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&jh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Js(i,e){return Et(i.prev,i,i.next)<0?Et(i,e,i.next)>=0&&Et(i,i.prev,e)>=0:Et(i,e,i.prev)<0||Et(i,i.next,e)<0}function ud(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function eu(i,e){let t=xl(i.i,i.x,i.y),n=xl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function th(i,e,t,n){let s=xl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function $s(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fd(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var _l=class{static triangulate(e,t,n=2){return $f(e,t,n)}},cs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];nh(e),ih(n,e);let o=e.length;t.forEach(nh);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,ih(n,t[l]);let a=_l.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function nh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ih(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ks=class i extends po{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var on=class i extends $t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,u=t/l,d=[],m=[],b=[],x=[];for(let p=0;p<h;p++){let _=p*u-o;for(let M=0;M<c;M++){let y=M*f-r;m.push(y,-_,0),b.push(0,0,1),x.push(M/a),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let M=_+c*p,y=_+c*(p+1),R=_+1+c*(p+1),T=_+1+c*p;d.push(M,y,T),d.push(y,R,T)}this.setIndex(d),this.setAttribute("position",new mt(m,3)),this.setAttribute("normal",new mt(b,3)),this.setAttribute("uv",new mt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ii=class i extends $t{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new W,u=new W,d=[],m=[],b=[],x=[];for(let p=0;p<=n;p++){let _=[],M=p/n,y=o+M*a,R=e*Math.cos(y),T=Math.sqrt(e*e-R*R),g=0;p===0&&o===0?g=.5/t:p===n&&l===Math.PI&&(g=-.5/t);for(let w=0;w<=t;w++){let L=w/t,P=s+L*r;f.x=-T*Math.cos(P),f.y=R,f.z=T*Math.sin(P),m.push(f.x,f.y,f.z),u.copy(f).normalize(),b.push(u.x,u.y,u.z),x.push(L+g,1-M),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let M=h[p][_+1],y=h[p][_],R=h[p+1][_],T=h[p+1][_+1];(p!==0||o>0)&&d.push(M,y,T),(p!==n-1||l<Math.PI)&&d.push(y,R,T)}this.setIndex(d),this.setAttribute("position",new mt(m,3)),this.setAttribute("normal",new mt(b,3)),this.setAttribute("uv",new mt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Ui(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(sh(s))s.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(sh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Xt(i){let e={};for(let t=0;t<i.length;t++){let n=Ui(i[t]);for(let s in n)e[s]=n[s]}return e}function sh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function dd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ql(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var tu={clone:Ui,merge:Xt},pd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pd,this.fragmentShader=md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ui(e.uniforms),this.uniformsGroups=dd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new St().fromArray(s.value);break;case"m3":this.uniforms[n].value=new We().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ut().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},go=class extends Pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Kt=class extends ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xa,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qs=class extends Kt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ze(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ti('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ti('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var xo=class extends ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_o=class extends ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Zr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var di=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yo=class extends di{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dl,endingEnd:dl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case pl:r=e,a=2*t-n;break;case ml:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pl:o=e,l=2*n-t;break;case ml:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),b=m*m,x=b*m,p=-u*x+2*u*b-u*m,_=(1+u)*x+(-1.5-2*u)*b+(-.5+u)*m+1,M=(-1-d)*x+(1.5+d)*b+.5*m,y=d*x-d*b;for(let R=0;R!==a;++R)r[R]=p*o[h+R]+_*o[c+R]+M*o[l+R]+y*o[f+R];return r}},vo=class extends di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Mo=class extends di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},So=class extends di{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-t)/(s-t),b=1-m;for(let x=0;x!==a;++x)r[x]=o[c+x]*b+o[l+x]*m;return r}let u=a*2,d=e-1;for(let m=0;m!==a;++m){let b=o[c+m],x=o[l+m],p=d*u+m*2,_=f[p],M=f[p+1],y=e*u+m*2,R=h[y],T=h[y+1],g=xd(n,t,_,R,s);r[m]=nu(g,b,M,T,x)}return r}};function nu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function gd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function xd(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=nu(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=gd(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var an=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qi(t,this.TimeBufferType),this.values=Qi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qi(e.times,Array),values:Qi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Zr(e.settings)&&(n.settings={inTangents:Qi(e.settings.inTangents,Array),outTangents:Qi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new So(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ds:t=this.InterpolantFactoryMethodDiscrete;break;case ao:t=this.InterpolantFactoryMethodLinear;break;case Kr:t=this.InterpolantFactoryMethodSmooth;break;case fl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return He("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ds;case this.InterpolantFactoryMethodLinear:return ao;case this.InterpolantFactoryMethodSmooth:return Kr;case this.InterpolantFactoryMethodBezier:return fl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Zr(this.settings)&&(rh(this.settings.inTangents,e),rh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Zr(this.settings)&&(oh(this.settings.inTangents,e),oh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ve("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&uf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ve("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Kr,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let b=t[f+m];if(b!==t[u+m]||b!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Zr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function rh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function oh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=ao;var pi=class extends an{constructor(e,t,n){super(e,t,n)}};pi.prototype.ValueTypeName="bool";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=Ds;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var bo=class extends an{constructor(e,t,n,s){super(e,t,n,s)}};bo.prototype.ValueTypeName="color";var Eo=class extends an{constructor(e,t,n,s){super(e,t,n,s)}};Eo.prototype.ValueTypeName="number";var wo=class extends di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Sn.slerpFlat(r,0,o,c-a,o,c,l);return r}},js=class extends an{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new wo(this.times,this.values,this.getValueSize(),e)}};js.prototype.ValueTypeName="quaternion";js.prototype.InterpolantFactoryMethodSmooth=void 0;var mi=class extends an{constructor(e,t,n){super(e,t,n)}};mi.prototype.ValueTypeName="string";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=Ds;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends an{constructor(e,t,n,s){super(e,t,n,s)}};To.prototype.ValueTypeName="vector";var Ao=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},iu=new Ao,Ro=class{constructor(e){this.manager=e!==void 0?e:iu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ro.DEFAULT_MATERIAL_NAME="__DEFAULT";var er=class extends At{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},tr=class extends er{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ul=new ut,ah=new W,lh=new W,Co=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=tn,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fi,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ah.setFromMatrixPosition(e.matrixWorld),t.position.copy(ah),lh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ul.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ul,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===is||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(ul)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Jr=new W,$r=new Sn,Tn=new W,nr=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Jr,$r,Tn),Tn.x===1&&Tn.y===1&&Tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jr,$r,Tn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Jr,$r,Tn),Tn.x===1&&Tn.y===1&&Tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jr,$r,Tn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ai=new W,ch=new Ze,hh=new Ze,Yt=class extends nr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ps*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rs*2*Math.atan(Math.tan(Ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ai.x,ai.y).multiplyScalar(-e/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-e/ai.z)}getViewSize(e,t){return this.getViewBounds(e,ch,hh),t.subVectors(hh,ch)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ps*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ir=class extends nr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yl=class extends Co{constructor(){super(new ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sr=class extends er{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new yl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ji=-90,es=1,hs=class extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(ji,es,e,t);s.layers=this.layers,this.add(s);let r=new Yt(ji,es,e,t);r.layers=this.layers,this.add(r);let o=new Yt(ji,es,e,t);o.layers=this.layers,this.add(o);let a=new Yt(ji,es,e,t);a.layers=this.layers,this.add(a);let l=new Yt(ji,es,e,t);l.layers=this.layers,this.add(l);let c=new Yt(ji,es,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===is)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Io=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var jl="\\[\\]\\.:\\/",_d=new RegExp("["+jl+"]","g"),ec="[^"+jl+"]",yd="[^"+jl.replace("\\.","")+"]",vd=/((?:WC+[\/:])*)/.source.replace("WC",ec),Md=/(WCOD+)?/.source.replace("WCOD",yd),Sd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ec),bd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ec),Ed=new RegExp("^"+vd+Md+Sd+bd+"$"),wd=["material","materials","bones","map"],vl=class{constructor(e,t,n){let s=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_d,"")}static parseTrackName(e){let t=Ed.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=vl;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var W2=new Float32Array(1);var Ml=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function tc(i,e,t,n){let s=Td(n);switch(t){case Gl:return i*e;case Oo:return i*e/s.components*s.byteLength;case Bo:return i*e/s.components*s.byteLength;case gi:return i*e*2/s.components*s.byteLength;case zo:return i*e*2/s.components*s.byteLength;case Hl:return i*e*3/s.components*s.byteLength;case jt:return i*e*4/s.components*s.byteLength;case ko:return i*e*4/s.components*s.byteLength;case lr:case cr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case hr:case ur:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ho:case Wo:return Math.max(i,16)*Math.max(e,8)/4;case Go:case Vo:return Math.max(i,8)*Math.max(e,8)/2;case Xo:case qo:case Zo:case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yo:case fr:case $o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case jo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ea:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ta:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case na:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ia:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case sa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ra:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case oa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case aa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case la:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ca:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ha:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ua:case fa:case da:return Math.ceil(i/4)*Math.ceil(e/4)*16;case pa:case ma:return Math.ceil(i/4)*Math.ceil(e/4)*8;case dr:case ga:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Td(i){switch(i){case tn:case Ol:return{byteLength:1,components:1};case ps:case Bl:case En:return{byteLength:2,components:1};case Uo:case Fo:return{byteLength:2,components:4};case bn:case No:case pn:return{byteLength:4,components:1};case zl:case kl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wu(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Rd(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],b=f[d];b.start<=m.start+m.count+1?m.count=Math.max(m.count,b.start+b.count-m.start):(++u,f[u]=b)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let b=f[d];i.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Cd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Id=`#ifdef USE_ALPHAHASH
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
#endif`,Pd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ld=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ud=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Fd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Od=`#ifdef USE_BATCHING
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
#endif`,Bd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hd=`#ifdef USE_IRIDESCENCE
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
#endif`,Vd=`#ifdef USE_BUMPMAP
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
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$d=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qd=`#define PI 3.141592653589793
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
} // validated`,jd=`vec3 transformedNormal = objectNormal;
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
#endif`,ep=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,np=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ip=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sp="gl_FragColor = linearToOutputTexel( gl_FragColor );",rp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,op=`#ifdef USE_ENVMAP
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
#endif`,ap=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lp=`#ifdef USE_ENVMAP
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
#endif`,cp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hp=`#ifdef USE_ENVMAP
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
#endif`,up=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,gp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,vp=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Mp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wp=`PhysicalMaterial material;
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
#endif`,Tp=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ap=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Rp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Cp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ip=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Up=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Op=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bp=`#if defined( USE_POINTS_UV )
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
#endif`,zp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wp=`#ifdef USE_MORPHTARGETS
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
#endif`,Xp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kp=`#ifdef USE_NORMALMAP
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
#endif`,Qp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,s1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,u1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,d1=`float getShadowMask() {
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
}`,p1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m1=`#ifdef USE_SKINNING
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
#endif`,g1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x1=`#ifdef USE_SKINNING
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
#endif`,_1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S1=`#ifdef USE_TRANSMISSION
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
#endif`,b1=`#ifdef USE_TRANSMISSION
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
#endif`,E1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C1=`uniform sampler2D t2D;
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
}`,I1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N1=`#include <common>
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
}`,U1=`#if DEPTH_PACKING == 3200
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
}`,F1=`#define DISTANCE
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
}`,O1=`#define DISTANCE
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k1=`uniform float scale;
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
}`,G1=`uniform vec3 diffuse;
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
}`,H1=`#include <common>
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
}`,V1=`uniform vec3 diffuse;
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
}`,W1=`#define LAMBERT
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
}`,X1=`#define LAMBERT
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
}`,q1=`#define MATCAP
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
}`,Y1=`#define MATCAP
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
}`,Z1=`#define NORMAL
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
}`,J1=`#define NORMAL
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
}`,$1=`#define PHONG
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
}`,K1=`#define PHONG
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
}`,Q1=`#define STANDARD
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
}`,j1=`#define STANDARD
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
}`,em=`#define TOON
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
}`,tm=`#define TOON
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
}`,nm=`uniform float size;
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#include <common>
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
}`,rm=`uniform vec3 color;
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
}`,om=`uniform float rotation;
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
}`,am=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Cd,alphahash_pars_fragment:Id,alphamap_fragment:Pd,alphamap_pars_fragment:Ld,alphatest_fragment:Dd,alphatest_pars_fragment:Nd,aomap_fragment:Ud,aomap_pars_fragment:Fd,batching_pars_vertex:Od,batching_vertex:Bd,begin_vertex:zd,beginnormal_vertex:kd,bsdfs:Gd,iridescence_fragment:Hd,bumpmap_pars_fragment:Vd,clipping_planes_fragment:Wd,clipping_planes_pars_fragment:Xd,clipping_planes_pars_vertex:qd,clipping_planes_vertex:Yd,color_fragment:Zd,color_pars_fragment:Jd,color_pars_vertex:$d,color_vertex:Kd,common:Qd,defaultnormal_vertex:jd,displacementmap_pars_vertex:ep,displacementmap_vertex:tp,emissivemap_fragment:np,emissivemap_pars_fragment:ip,colorspace_fragment:sp,colorspace_pars_fragment:rp,envmap_fragment:op,envmap_common_pars_fragment:ap,envmap_pars_fragment:lp,envmap_pars_vertex:cp,envmap_physical_pars_fragment:vp,envmap_vertex:hp,fog_vertex:up,fog_pars_vertex:fp,fog_fragment:dp,fog_pars_fragment:pp,gradientmap_pars_fragment:mp,lightmap_pars_fragment:gp,lights_lambert_fragment:xp,lights_lambert_pars_fragment:_p,lights_pars_begin:yp,lights_toon_fragment:Mp,lights_toon_pars_fragment:Sp,lights_phong_fragment:bp,lights_phong_pars_fragment:Ep,lights_physical_fragment:wp,lights_physical_pars_fragment:Tp,lights_fragment_begin:Ap,lights_fragment_maps:Rp,lights_fragment_end:Cp,lightprobes_pars_fragment:Ip,logdepthbuf_fragment:Pp,logdepthbuf_pars_fragment:Lp,logdepthbuf_pars_vertex:Dp,logdepthbuf_vertex:Np,map_fragment:Up,map_pars_fragment:Fp,map_particle_fragment:Op,map_particle_pars_fragment:Bp,metalnessmap_fragment:zp,metalnessmap_pars_fragment:kp,morphinstance_vertex:Gp,morphcolor_vertex:Hp,morphnormal_vertex:Vp,morphtarget_pars_vertex:Wp,morphtarget_vertex:Xp,normal_fragment_begin:qp,normal_fragment_maps:Yp,normal_pars_fragment:Zp,normal_pars_vertex:Jp,normal_vertex:$p,normalmap_pars_fragment:Kp,clearcoat_normal_fragment_begin:Qp,clearcoat_normal_fragment_maps:jp,clearcoat_pars_fragment:e1,iridescence_pars_fragment:t1,opaque_fragment:n1,packing:i1,premultiplied_alpha_fragment:s1,project_vertex:r1,dithering_fragment:o1,dithering_pars_fragment:a1,roughnessmap_fragment:l1,roughnessmap_pars_fragment:c1,shadowmap_pars_fragment:h1,shadowmap_pars_vertex:u1,shadowmap_vertex:f1,shadowmask_pars_fragment:d1,skinbase_vertex:p1,skinning_pars_vertex:m1,skinning_vertex:g1,skinnormal_vertex:x1,specularmap_fragment:_1,specularmap_pars_fragment:y1,tonemapping_fragment:v1,tonemapping_pars_fragment:M1,transmission_fragment:S1,transmission_pars_fragment:b1,uv_pars_fragment:E1,uv_pars_vertex:w1,uv_vertex:T1,worldpos_vertex:A1,background_vert:R1,background_frag:C1,backgroundCube_vert:I1,backgroundCube_frag:P1,cube_vert:L1,cube_frag:D1,depth_vert:N1,depth_frag:U1,distance_vert:F1,distance_frag:O1,equirect_vert:B1,equirect_frag:z1,linedashed_vert:k1,linedashed_frag:G1,meshbasic_vert:H1,meshbasic_frag:V1,meshlambert_vert:W1,meshlambert_frag:X1,meshmatcap_vert:q1,meshmatcap_frag:Y1,meshnormal_vert:Z1,meshnormal_frag:J1,meshphong_vert:$1,meshphong_frag:K1,meshphysical_vert:Q1,meshphysical_frag:j1,meshtoon_vert:em,meshtoon_frag:tm,points_vert:nm,points_frag:im,shadow_vert:sm,shadow_frag:rm,sprite_vert:om,sprite_frag:am},Re={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Nn={basic:{uniforms:Xt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Xt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Xt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Xt([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Xt([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new qe(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Xt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Xt([Re.points,Re.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Xt([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Xt([Re.common,Re.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Xt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Xt([Re.sprite,Re.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:Xt([Re.common,Re.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:Xt([Re.lights,Re.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Nn.physical={uniforms:Xt([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var _a={r:0,b:0,g:0},lm=new ut,Tu=new We;Tu.set(-1,0,0,0,1,0,0,0,1);function cm(i,e,t,n,s,r){let o=new qe(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function d(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let y=_.backgroundBlurriness>0;M=e.get(M,y)}return M}function m(_){let M=!1,y=d(_);y===null?x(o,a):y&&y.isColor&&(x(y,1),M=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(_,M){let y=d(M);y&&y.isCubeTexture?(c===void 0&&(c=new vt(new fn(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:Ui(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,T,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(lm.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Tu),c.material.toneMapped=tt.getTransfer(y.colorSpace)!==lt,(h!==y||f!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new vt(new on(2,2),new Pn({name:"BackgroundMaterial",uniforms:Ui(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=tt.getTransfer(y.colorSpace)!==lt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function x(_,M){_.getRGB(_a,Ql(i)),t.buffers.color.setClear(_a.r,_a.g,_a.b,M,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),a=M,x(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,x(o,a)},render:m,addToRenderList:b,dispose:p}}function hm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(G,X,$,O,K){let ee=!1,J=f(G,O,$,X);r!==J&&(r=J,c(r.object)),ee=d(G,O,$,K),ee&&m(G,O,$,K),K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),(ee||o)&&(o=!1,y(G,X,$,O),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return i.createVertexArray()}function c(G){return i.bindVertexArray(G)}function h(G){return i.deleteVertexArray(G)}function f(G,X,$,O){let K=O.wireframe===!0,ee=n[X.id];ee===void 0&&(ee={},n[X.id]=ee);let J=G.isInstancedMesh===!0?G.id:0,he=ee[J];he===void 0&&(he={},ee[J]=he);let D=he[$.id];D===void 0&&(D={},he[$.id]=D);let v=D[K];return v===void 0&&(v=u(l()),D[K]=v),v}function u(G){let X=[],$=[],O=[];for(let K=0;K<t;K++)X[K]=0,$[K]=0,O[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:$,attributeDivisors:O,object:G,attributes:{},index:null}}function d(G,X,$,O){let K=r.attributes,ee=X.attributes,J=0,he=$.getAttributes();for(let D in he)if(he[D].location>=0){let A=K[D],U=ee[D];if(U===void 0&&(D==="instanceMatrix"&&G.instanceMatrix&&(U=G.instanceMatrix),D==="instanceColor"&&G.instanceColor&&(U=G.instanceColor)),A===void 0||A.attribute!==U||U&&A.data!==U.data)return!0;J++}return r.attributesNum!==J||r.index!==O}function m(G,X,$,O){let K={},ee=X.attributes,J=0,he=$.getAttributes();for(let D in he)if(he[D].location>=0){let A=ee[D];A===void 0&&(D==="instanceMatrix"&&G.instanceMatrix&&(A=G.instanceMatrix),D==="instanceColor"&&G.instanceColor&&(A=G.instanceColor));let U={};U.attribute=A,A&&A.data&&(U.data=A.data),K[D]=U,J++}r.attributes=K,r.attributesNum=J,r.index=O}function b(){let G=r.newAttributes;for(let X=0,$=G.length;X<$;X++)G[X]=0}function x(G){p(G,0)}function p(G,X){let $=r.newAttributes,O=r.enabledAttributes,K=r.attributeDivisors;$[G]=1,O[G]===0&&(i.enableVertexAttribArray(G),O[G]=1),K[G]!==X&&(i.vertexAttribDivisor(G,X),K[G]=X)}function _(){let G=r.newAttributes,X=r.enabledAttributes;for(let $=0,O=X.length;$<O;$++)X[$]!==G[$]&&(i.disableVertexAttribArray($),X[$]=0)}function M(G,X,$,O,K,ee,J){J===!0?i.vertexAttribIPointer(G,X,$,K,ee):i.vertexAttribPointer(G,X,$,O,K,ee)}function y(G,X,$,O){b();let K=O.attributes,ee=$.getAttributes(),J=X.defaultAttributeValues;for(let he in ee){let D=ee[he];if(D.location>=0){let v=K[he];if(v===void 0&&(he==="instanceMatrix"&&G.instanceMatrix&&(v=G.instanceMatrix),he==="instanceColor"&&G.instanceColor&&(v=G.instanceColor)),v!==void 0){let A=v.normalized,U=v.itemSize,F=e.get(v);if(F===void 0)continue;let I=F.buffer,z=F.type,H=F.bytesPerElement,Q=z===i.INT||z===i.UNSIGNED_INT||v.gpuType===No;if(v.isInterleavedBufferAttribute){let V=v.data,te=V.isInterleavedBuffer===!0?V.stride:V.itemSize,Te=v.offset;if(V.isInstancedInterleavedBuffer||V.isInstancedBufferAttribute){for(let re=0;re<D.locationSize;re++)p(D.location+re,V.meshPerAttribute);G.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let re=0;re<D.locationSize;re++)x(D.location+re);i.bindBuffer(i.ARRAY_BUFFER,I);for(let re=0;re<D.locationSize;re++)M(D.location+re,U/D.locationSize,z,A,te*H,(Te+U/D.locationSize*re)*H,Q)}else{if(v.isInstancedBufferAttribute){for(let V=0;V<D.locationSize;V++)p(D.location+V,v.meshPerAttribute);G.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=v.meshPerAttribute*v.count)}else for(let V=0;V<D.locationSize;V++)x(D.location+V);i.bindBuffer(i.ARRAY_BUFFER,I);for(let V=0;V<D.locationSize;V++)M(D.location+V,U/D.locationSize,z,A,U*H,U/D.locationSize*V*H,Q)}}else if(J!==void 0){let A=J[he];if(A!==void 0)switch(A.length){case 2:i.vertexAttrib2fv(D.location,A);break;case 3:i.vertexAttrib3fv(D.location,A);break;case 4:i.vertexAttrib4fv(D.location,A);break;default:i.vertexAttrib1fv(D.location,A)}}}}_()}function R(){L();for(let G in n){let X=n[G];for(let $ in X){let O=X[$];for(let K in O){let ee=O[K];for(let J in ee)h(ee[J].object),delete ee[J];delete O[K]}}delete n[G]}}function T(G){if(n[G.id]===void 0)return;let X=n[G.id];for(let $ in X){let O=X[$];for(let K in O){let ee=O[K];for(let J in ee)h(ee[J].object),delete ee[J];delete O[K]}}delete n[G.id]}function g(G){for(let X in n){let $=n[X];for(let O in $){let K=$[O];if(K[G.id]===void 0)continue;let ee=K[G.id];for(let J in ee)h(ee[J].object),delete ee[J];delete K[G.id]}}}function w(G){for(let X in n){let $=n[X],O=G.isInstancedMesh===!0?G.id:0,K=$[O];if(K!==void 0){for(let ee in K){let J=K[ee];for(let he in J)h(J[he].object),delete J[he];delete K[ee]}delete $[O],Object.keys($).length===0&&delete n[X]}}}function L(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:P,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:g,initAttributes:b,enableAttribute:x,disableUnusedAttributes:_}}function um(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function fm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==jt&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let w=g===En&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==tn&&g!==pn&&!w&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(He("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:R,samples:T}}function dm(i){let e=this,t=null,n=0,s=!1,r=!1,o=new vn,a=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,b=f.clipIntersection,x=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!x)r?h(null):c();else{let _=r?0:n,M=_*4,y=p.clippingState||null;l.value=y,y=h(m,u,M,d);for(let R=0;R!==M;++R)y[R]=t[R];p.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,m){let b=f!==null?f.length:0,x=null;if(b!==0){if(x=l.value,m!==!0||x===null){let p=d+b*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(x===null||x.length<p)&&(x=new Float32Array(p));for(let M=0,y=d;M!==b;++M,y+=4)o.copy(f[M]).applyMatrix4(_,a),o.normal.toArray(x,y),x[y+3]=o.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,x}}var gr=class extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ws(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fn(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:Ui(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:Pi});r.uniforms.tEquirect.value=t;let o=new vt(s,r),a=t.minFilter;return t.minFilter===$n&&(t.minFilter=Pt),new hs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},su=256,pm=3,mm=20,Au=256,Ru=16,gm=3,xm=new W,_m=new qe,va=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new hs(1,10,null),this._boxMesh=new vt(new fn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=xm}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(_m));let x=new hs(n,s,h);return x.position.copy(a),x.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=m,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ou(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(su,Jl(e))}_fromTexture(e,t){e.mapping===Di||e.mapping===ds?this._setSize(e.image.length===0?su:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ru(e,!1,!1),n=Math.log2(e)-pm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ru(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Di||e.mapping===ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=au()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ou()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ym(),this._integrationMaterial=vm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ru);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-gm)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Au*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Mm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function ru(i,e,t){return new gr(i,{minFilter:$n,generateMipmaps:e,type:En,colorSpace:Ns,depthBuffer:t})}function xr(i,e,t){return new Pn({name:i,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:Qt,blending:Pi,depthTest:!1,depthWrite:!1})}function ym(){return xr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Au}u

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
	`)}function vm(){return xr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ru}},`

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
	`)}function Mm(){return xr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mm}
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
	`)}function ou(){return xr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function au(){return xr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Sm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Po||d===Lo)if(e.has(u)){let m=e.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let b=new gr(m.height);return b.fromEquirectangularTexture(i,u),e.set(u,b),u.addEventListener("dispose",c),a(b.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===Po||d===Lo,b=d===Di||d===ds;if(m||b){let x=t.get(u),p=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new va(i)),x=m?n.fromEquirectangular(u,x):n.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),x.texture;if(x!==void 0)return x.texture;{let _=u.image;return m&&_&&_.height>0||b&&_&&l(_)?(n===null&&(n=new va(i)),x=m?n.fromEquirectangular(u):n.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),u.addEventListener("dispose",h),x.texture):null}}}return u}function a(u,d){return d===Po?u.mapping=Di:d===Lo&&(u.mapping=ds),u}function l(u){let d=0,m=6;for(let b=0;b<m;b++)u[b]!==void 0&&d++;return d===m}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function bm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ti("WebGLRenderer: "+n+" extension not supported."),s}}}function Em(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let x in m.attributes)e.remove(m.attributes[x]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let b=r.get(m);b&&(e.remove(b),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,b){return s[b.id]!==void 0||(b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),t.memory.geometries++),b}function h(m){let b=m.attributes;for(let x in b)e.update(b[x],i.ARRAY_BUFFER)}function f(m){let b=m.index,x=m.attributes.position,p=0;if(x===void 0)return;let _=b!==null?b.array.length:x.array.length/3-1,M=x.count>=65535?Hs:Gs,y=new M(Math.ceil(_/3)*6,1),R=y.array;if(b!==null){let g=b.array;p=b.version;for(let w=0,L=0;w<_;w+=3){let P=g[w+0],G=g[w+1],X=g[w+2];R[L++]=P,R[L++]=G,R[L++]=G,R[L++]=X,R[L++]=X,R[L++]=P}}else{p=x.version;for(let g=0,w=0;g<_;g+=3){let L=g+0,P=g+1,G=g+2;R[w++]=L,R[w++]=P,R[w++]=P,R[w++]=G,R[w++]=G,R[w++]=L}}y.version=p;let T=r.get(m);T&&e.remove(T),r.set(m,y)}function u(m){let b=r.get(m);if(b){let x=m.index;x!==null&&b.version<x.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let b=s[m].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function wm(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),t.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let b=0;for(let x=0;x<d;x++)b+=u[x];t.update(b,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Tm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ve("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Am(i,e,t){let n=new WeakMap,s=new St;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let L=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;d===!0&&(M=1),m===!0&&(M=2),b===!0&&(M=3);let y=a.attributes.position.count*M,R=1;y>e.maxTextureSize&&(R=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*R*4*f),g=new Os(T,y,R,f);g.type=pn,g.needsUpdate=!0;let w=M*4;for(let P=0;P<f;P++){let G=x[P],X=p[P],$=_[P],O=y*R*4*P;for(let K=0;K<G.count;K++){let ee=K*w;d===!0&&(s.fromBufferAttribute(G,K),T[O+ee+0]=s.x,T[O+ee+1]=s.y,T[O+ee+2]=s.z,T[O+ee+3]=0),m===!0&&(s.fromBufferAttribute(X,K),T[O+ee+4]=s.x,T[O+ee+5]=s.y,T[O+ee+6]=s.z,T[O+ee+7]=0),b===!0&&(s.fromBufferAttribute($,K),T[O+ee+8]=s.x,T[O+ee+9]=s.y,T[O+ee+10]=s.z,T[O+ee+11]=$.itemSize===4?s.w:1)}}u={count:f,texture:g,size:new Ze(y,R)},n.set(a,u),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let b=0;b<c.length;b++)d+=c[b];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Rm(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Cm={[Cl]:"LINEAR_TONE_MAPPING",[Il]:"REINHARD_TONE_MAPPING",[Pl]:"CINEON_TONE_MAPPING",[Ll]:"ACES_FILMIC_TONE_MAPPING",[Nl]:"AGX_TONE_MAPPING",[Ul]:"NEUTRAL_TONE_MAPPING",[Dl]:"CUSTOM_TONE_MAPPING"};function Im(i,e,t,n,s,r){let o=new rn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new $t;h.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new mt([0,2,0,0,2,0],2));let f=new go({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new vt(h,f),d=new ir(-1,1,1,-1,0,1),m=null,b=null,x=!1,p,_=null,M=[],y=!1;this.setSize=function(R,T){o.setSize(R,T),a!==null&&a.setSize(R,T),l!==null&&l.setSize(R,T);for(let g=0;g<M.length;g++){let w=M[g];w.setSize&&w.setSize(R,T)}},this.setEffects=function(R){M=R,y=M.length>0&&M[0].isRenderPass===!0;let T=o.width,g=o.height;M.length>0&&a===null&&(a=new rn(T,g,{type:En,depthBuffer:!1,stencilBuffer:!1}),l=new rn(T,g,{type:En,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&M.some(L=>L.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new Jn(T,g),r===!0&&(c.format=Kn,c.type=Ni)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let L=0;L<M.length;L++){let P=M[L];P.setSize&&P.setSize(T,g),w&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(R,T){if(x||R.toneMapping===Ln&&M.length===0)return!1;if(_=T,T!==null){let g=T.width,w=T.height;(o.width!==g||o.height!==w)&&this.setSize(g,w)}return y===!1&&R.setRenderTarget(o),p=R.toneMapping,R.toneMapping=Ln,!0},this.hasRenderPass=function(){return y},this.end=function(R,T){R.toneMapping=p,x=!0;let g=o,w=a;for(let L=0;L<M.length;L++){let P=M[L];P.enabled!==!1&&(P.render(R,w,g,T),P.needsSwap!==!1&&(g=w,w=w===a?l:a))}if(m!==R.outputColorSpace||b!==R.toneMapping){m=R.outputColorSpace,b=R.toneMapping,f.defines={},tt.getTransfer(m)===lt&&(f.defines.SRGB_TRANSFER="");let L=Cm[b];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=g.texture,R.setRenderTarget(_),R.render(u,d),_=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Cu=new Jt,Iu=new Jn(1,1),Pu=new Xs(1),Lu=new Os,Du=new ho,Nu=new Ws,lu=[],cu=[],hu=new Float32Array(16),uu=new Float32Array(9),fu=new Float32Array(4);function xs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=lu[s];if(r===void 0&&(r=new Float32Array(s),lu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Lt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Dt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Sa(i,e){let t=cu[e];t===void 0&&(t=new Int32Array(e),cu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Pm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2fv(this.addr,e),Dt(t,e)}}function Dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;i.uniform3fv(this.addr,e),Dt(t,e)}}function Nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4fv(this.addr,e),Dt(t,e)}}function Um(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;fu.set(n),i.uniformMatrix2fv(this.addr,!1,fu),Dt(t,n)}}function Fm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;uu.set(n),i.uniformMatrix3fv(this.addr,!1,uu),Dt(t,n)}}function Om(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;hu.set(n),i.uniformMatrix4fv(this.addr,!1,hu),Dt(t,n)}}function Bm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2iv(this.addr,e),Dt(t,e)}}function km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3iv(this.addr,e),Dt(t,e)}}function Gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4iv(this.addr,e),Dt(t,e)}}function Hm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Vm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2uiv(this.addr,e),Dt(t,e)}}function Wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3uiv(this.addr,e),Dt(t,e)}}function Xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4uiv(this.addr,e),Dt(t,e)}}function ba(i){return i.version===0&&(i.compareFunction=Xl,i.needsUpdate=!0),i}function qm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ba(Iu):r=Cu,t.setTexture2D(e||r,s)}function Ym(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Du,s)}function Zm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ba(Pu):r=Nu,t.setTextureCube(e||r,s)}function Jm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Lu,s)}function $m(i){switch(i){case 5126:return Pm;case 35664:return Lm;case 35665:return Dm;case 35666:return Nm;case 35674:return Um;case 35675:return Fm;case 35676:return Om;case 5124:case 35670:return Bm;case 35667:case 35671:return zm;case 35668:case 35672:return km;case 35669:case 35673:return Gm;case 5125:return Hm;case 36294:return Vm;case 36295:return Wm;case 36296:return Xm;case 35678:case 36198:case 36298:case 36306:case 35682:return qm;case 35679:case 36299:case 36307:return Ym;case 35680:case 36300:case 36308:case 36293:return Zm;case 36289:case 36303:case 36311:case 36292:return Jm}}function Km(i,e){i.uniform1fv(this.addr,e)}function Qm(i,e){let t=xs(e,this.size,2);i.uniform2fv(this.addr,t)}function jm(i,e){let t=xs(e,this.size,3);i.uniform3fv(this.addr,t)}function e0(i,e){let t=xs(e,this.size,4);i.uniform4fv(this.addr,t)}function t0(i,e){let t=xs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function n0(i,e){let t=xs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function i0(i,e){let t=xs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function s0(i,e){i.uniform1iv(this.addr,e)}function r0(i,e){i.uniform2iv(this.addr,e)}function o0(i,e){i.uniform3iv(this.addr,e)}function a0(i,e){i.uniform4iv(this.addr,e)}function l0(i,e){i.uniform1uiv(this.addr,e)}function c0(i,e){i.uniform2uiv(this.addr,e)}function h0(i,e){i.uniform3uiv(this.addr,e)}function u0(i,e){i.uniform4uiv(this.addr,e)}function f0(i,e,t){let n=this.cache,s=e.length,r=Sa(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ba(Iu):o=Cu;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function d0(i,e,t){let n=this.cache,s=e.length,r=Sa(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Du,r[o])}function p0(i,e,t){let n=this.cache,s=e.length,r=Sa(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ba(Pu):o=Nu;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function m0(i,e,t){let n=this.cache,s=e.length,r=Sa(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Lu,r[o])}function g0(i){switch(i){case 5126:return Km;case 35664:return Qm;case 35665:return jm;case 35666:return e0;case 35674:return t0;case 35675:return n0;case 35676:return i0;case 5124:case 35670:return s0;case 35667:case 35671:return r0;case 35668:case 35672:return o0;case 35669:case 35673:return a0;case 5125:return l0;case 36294:return c0;case 36295:return h0;case 36296:return u0;case 35678:case 36198:case 36298:case 36306:case 35682:return f0;case 35679:case 36299:case 36307:return d0;case 35680:case 36300:case 36308:case 36293:return p0;case 36289:case 36303:case 36311:case 36292:return m0}}var sc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$m(t.type)}},rc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g0(t.type)}},oc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},nc=/(\w+)(\])?(\[|\.)?/g;function du(i,e){i.seq.push(e),i.map[e.id]=e}function x0(i,e,t){let n=i.name,s=n.length;for(nc.lastIndex=0;;){let r=nc.exec(n),o=nc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){du(t,c===void 0?new sc(a,i,e):new rc(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new oc(a),du(t,f)),t=f}}}var gs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);x0(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function pu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var _0=37297,y0=0;function v0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var mu=new We;function M0(i){tt._getMatrix(mu,tt.workingColorSpace,i);let e=`mat3( ${mu.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case Us:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function gu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+v0(i.getShaderSource(e),a)}else return r}function S0(i,e){let t=M0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var b0={[Cl]:"Linear",[Il]:"Reinhard",[Pl]:"Cineon",[Ll]:"ACESFilmic",[Nl]:"AgX",[Ul]:"Neutral",[Dl]:"Custom"};function E0(i,e){let t=b0[e];return t===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ya=new W;function w0(){tt.getLuminanceCoefficients(ya);let i=ya.x.toFixed(4),e=ya.y.toFixed(4),t=ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mr).join(`
`)}function A0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function R0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function mr(i){return i!==""}function xu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function _u(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var C0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ac(i){return i.replace(C0,I0)}function I0(i,e){let t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ac(t)}var P0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yu(i){return i.replace(P0,L0)}function L0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vu(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var D0={[rr]:"SHADOWMAP_TYPE_PCF",[us]:"SHADOWMAP_TYPE_VSM"};function N0(i){return D0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var U0={[ds]:"ENVMAP_MODE_REFRACTION"};function F0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":U0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var O0={[Rl]:"ENVMAP_BLENDING_MULTIPLY",[Lh]:"ENVMAP_BLENDING_MIX",[Dh]:"ENVMAP_BLENDING_ADD"};function B0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":O0[i.combine]||"ENVMAP_BLENDING_NONE"}function z0(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=N0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=F0(t),f=B0(t),u=T0(t),d=A0(r),m=s.createProgram(),b,x,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(mr).join(`
`),b.length>0&&(b+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(mr).join(`
`),x.length>0&&(x+=`
`)):(b=[vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),x=[vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ln?"#define TONE_MAPPING":"",t.toneMapping!==Ln?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Ln?E0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,S0("linearToOutputTexel",t.outputColorSpace),w0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mr).join(`
`)),o=ac(o),o=xu(o,t),o=_u(o,t),a=ac(a),a=xu(a,t),a=_u(a,t),o=yu(o),a=yu(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,x=["#define varying in",t.glslVersion===ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let _=p+b+o,M=p+x+a,y=pu(s,s.VERTEX_SHADER,_),R=pu(s,s.FRAGMENT_SHADER,M);s.attachShader(m,y),s.attachShader(m,R),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(P){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(m)||"",X=s.getShaderInfoLog(y)||"",$=s.getShaderInfoLog(R)||"",O=G.trim(),K=X.trim(),ee=$.trim(),J=!0,he=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,R);else{let D=gu(s,y,"vertex"),v=gu(s,R,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+D+`
`+v)}else O!==""?He("WebGLProgram: Program Info Log:",O):(K===""||ee==="")&&(he=!1);he&&(P.diagnostics={runnable:J,programLog:O,vertexShader:{log:K,prefix:b},fragmentShader:{log:ee,prefix:x}})}s.deleteShader(y),s.deleteShader(R),g=new gs(s,m),w=R0(s,m)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(m,_0)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=y0++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=R,this}var k0=0,lc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new cc(e),t.set(e,n)),n}},cc=class{constructor(e){this.id=k0++,this.code=e,this.usedTimes=0}};function G0(i){return i===gi||i===fr||i===dr}function H0(i,e,t,n,s,r){let o=new Bs,a=new lc,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function m(g,w,L,P,G,X){let $=P.fog,O=G.geometry,K=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?P.environment:null,ee=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,J=e.get(g.envMap||K,ee),he=u[g.type],D=n.precision;g.precision!==null&&(D=n.getMaxPrecision(g.precision),D!==g.precision&&He("WebGLProgram.getParameters:",g.precision,"not supported, using",D,"instead."));let v=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,A=v!==void 0?v.length:0,U=0;O.morphAttributes.position!==void 0&&(U=1),O.morphAttributes.normal!==void 0&&(U=2),O.morphAttributes.color!==void 0&&(U=3);let F,I,z,H;if(he){let Ae=Nn[he];F=Ae.vertexShader,I=Ae.fragmentShader}else{F=g.vertexShader,I=g.fragmentShader;let Ae=a.getVertexShaderStage(g),ct=a.getFragmentShaderStage(g);a.update(g,Ae,ct),z=Ae.id,H=ct.id}let Q=i.getRenderTarget(),V=i.state.buffers.depth.getReversed(),te=G.isInstancedMesh===!0,Te=G.isBatchedMesh===!0,re=!!g.map,ue=!!g.matcap,fe=!!J,ie=fe&&J.isPMREMTexture===!0,ke=!!g.aoMap,Ce=!!g.lightMap,Le=!!g.bumpMap&&g.wireframe===!1,ge=!!g.normalMap,ce=!!g.displacementMap,de=!!g.emissiveMap,De=!!g.metalnessMap,it=!!g.roughnessMap,ot=g.anisotropy>0,B=g.clearcoat>0,st=g.diffuseRoughness>0,ht=g.dispersion>0,dt=g.retroreflectivity>0,we=g.iridescence>0,It=g.sheen>0,Ge=g.transmission>0,Xe=ot&&!!g.anisotropyMap,C=B&&!!g.clearcoatMap,S=B&&!!g.clearcoatNormalMap,Y=B&&!!g.clearcoatRoughnessMap,pe=st&&!!g.diffuseRoughnessMap,le=we&&!!g.iridescenceMap,_e=we&&!!g.iridescenceThicknessMap,be=It&&!!g.sheenColorMap,se=It&&!!g.sheenRoughnessMap,oe=!!g.specularMap,ve=!!g.specularColorMap,N=!!g.specularIntensityMap,ae=Ge&&!!g.transmissionMap,ne=Ge&&!!g.thicknessMap,Me=!!g.gradientMap,xe=!!g.alphaMap,ye=g.alphaTest>0,Be=!!g.alphaHash,$e=!!g.extensions,me=Ln;g.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(me=i.toneMapping);let ze=ie?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,Je={shaderID:he,shaderType:g.type,shaderName:g.name,vertexShader:F,fragmentShader:I,defines:g.defines,customVertexShaderID:z,customFragmentShaderID:H,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:D,batching:Te,batchingColor:Te&&G._colorsTexture!==null,instancing:te,instancingColor:te&&G.instanceColor!==null,instancingMorph:te&&G.morphTexture!==null,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:re,matcap:ue,envMap:fe,envMapMode:fe&&J.mapping,envMapPMREM:ie,envMapMaxLod:ie?ze.length-1:null,envMapSize:ie?ze[0].width:null,aoMap:ke,lightMap:Ce,bumpMap:Le,normalMap:ge,displacementMap:ce,emissiveMap:de,normalMapObjectSpace:ge&&g.normalMapType===Fh,normalMapTangentSpace:ge&&g.normalMapType===xa,packedNormalMap:ge&&g.normalMapType===xa&&G0(g.normalMap.format),metalnessMap:De,roughnessMap:it,anisotropy:ot,anisotropyMap:Xe,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:Y,diffuseRoughness:st,diffuseRoughnessMap:pe,dispersion:ht,retroreflection:dt,iridescence:we,iridescenceMap:le,iridescenceThicknessMap:_e,sheen:It,sheenColorMap:be,sheenRoughnessMap:se,specularMap:oe,specularColorMap:ve,specularIntensityMap:N,transmission:Ge,transmissionMap:ae,thicknessMap:ne,gradientMap:Me,opaque:g.transparent===!1&&g.blending===fs&&g.alphaToCoverage===!1,alphaMap:xe,alphaTest:ye,alphaHash:Be,combine:g.combine,mapUv:re&&d(g.map.channel),aoMapUv:ke&&d(g.aoMap.channel),lightMapUv:Ce&&d(g.lightMap.channel),bumpMapUv:Le&&d(g.bumpMap.channel),normalMapUv:ge&&d(g.normalMap.channel),displacementMapUv:ce&&d(g.displacementMap.channel),emissiveMapUv:de&&d(g.emissiveMap.channel),metalnessMapUv:De&&d(g.metalnessMap.channel),roughnessMapUv:it&&d(g.roughnessMap.channel),anisotropyMapUv:Xe&&d(g.anisotropyMap.channel),clearcoatMapUv:C&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:le&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:be&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:se&&d(g.sheenRoughnessMap.channel),specularMapUv:oe&&d(g.specularMap.channel),specularColorMapUv:ve&&d(g.specularColorMap.channel),specularIntensityMapUv:N&&d(g.specularIntensityMap.channel),transmissionMapUv:ae&&d(g.transmissionMap.channel),thicknessMapUv:ne&&d(g.thicknessMap.channel),alphaMapUv:xe&&d(g.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ge||ot),vertexNormals:!!O.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!O.attributes.uv&&(re||xe),fog:!!$,useFog:g.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||O.attributes.normal===void 0&&ge===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:V,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:A,morphTextureStride:U,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:X.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:re&&g.map.isVideoTexture===!0&&tt.getTransfer(g.map.colorSpace)===lt,decodeVideoTextureEmissive:de&&g.emissiveMap.isVideoTexture===!0&&tt.getTransfer(g.emissiveMap.colorSpace)===lt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Rt,flipSided:g.side===Qt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:$e&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&g.extensions.multiDraw===!0||Te)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Je.vertexUv1s=l.has(1),Je.vertexUv2s=l.has(2),Je.vertexUv3s=l.has(3),l.clear(),Je}function b(g){let w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(let L in g.defines)w.push(L),w.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(x(w,g),p(w,g),w.push(i.outputColorSpace)),w.push(g.customProgramCacheKey),w.join()}function x(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapPMREM),g.push(w.envMapMaxLod),g.push(w.envMapSize),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.diffuseRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbes),g.push(w.numLightProbeGrids),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function p(g,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function _(g){let w=u[g.type],L;if(w){let P=Nn[w];L=tu.clone(P.uniforms)}else L=g.uniforms;return L}function M(g,w){let L=h.get(w);return L!==void 0?++L.usedTimes:(L=new z0(i,w,g,s),c.push(L),h.set(w,L)),L}function y(g){if(--g.usedTimes===0){let w=c.indexOf(g);c[w]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function R(g){a.remove(g)}function T(){a.dispose()}return{getParameters:m,getProgramCacheKey:b,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:R,programs:c,dispose:T}}function V0(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function W0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Mu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Su(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,m,b,x,p){let _=i[e];return _===void 0?(_={id:u.id,object:u,geometry:d,material:m,materialVariant:o(u),groupOrder:b,renderOrder:u.renderOrder,z:x,group:p},i[e]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=m,_.materialVariant=o(u),_.groupOrder=b,_.renderOrder=u.renderOrder,_.z=x,_.group=p),e++,_}function l(u,d,m,b,x,p,_){_.reversedDepth===!0&&(x=-x);let M=a(u,d,m,b,x,p);m.transmission>0?n.push(M):m.transparent===!0?s.push(M):t.push(M)}function c(u,d,m,b,x,p){let _=a(u,d,m,b,x,p);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):t.unshift(_)}function h(u,d){t.length>1&&t.sort(u||W0),n.length>1&&n.sort(d||Mu),s.length>1&&s.sort(d||Mu)}function f(){for(let u=e,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function X0(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Su,i.set(n,[o])):s>=r.length?(o=new Su,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function q0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new qe};break;case"SpotLight":t={position:new W,direction:new W,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function Y0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Z0=0;function J0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $0(i){let e=new q0,t=Y0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);let s=new W,r=new ut,o=new ut;function a(c){let h=0,f=0,u=0;for(let X=0;X<9;X++)n.probe[X].set(0,0,0);let d=0,m=0,b=0,x=0,p=0,_=0,M=0,y=0,R=0,T=0,g=0,w=0,L=0,P=0;c.sort(J0);for(let X=0,$=c.length;X<$;X++){let O=c[X],K=O.color,ee=O.intensity,J=O.distance,he=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===gi?he=O.shadow.map.texture:he=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=K.r*ee,f+=K.g*ee,u+=K.b*ee;else if(O.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(O.sh.coefficients[D],ee);P++}else if(O.isSunLight){let D=e.get(O);if(D.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let v=O.shadow,A=t.get(O);A.shadowIntensity=v.intensity,A.shadowBias=v.bias,A.shadowNormalBias=v.normalBias,A.shadowRadius=v.radius,A.shadowMapSize.copy(v.mapSize).multiply(v.getFrameExtents()),n.sunShadow[m]=A,n.sunShadowMap[m]=he;let U=v.getViewportCount();for(let F=0;F<U;F++)n.sunShadowMatrix[b+F]=v.getMatrix(F),n.sunShadowCascade[b+F]=v._cascadeData[F];b+=U,m++}n.sun[d]=D,d++}else if(O.isDirectionalLight){let D=e.get(O);if(D.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let v=O.shadow,A=t.get(O);A.shadowIntensity=v.intensity,A.shadowBias=v.bias,A.shadowNormalBias=v.normalBias,A.shadowRadius=v.radius,A.shadowMapSize=v.mapSize,n.directionalShadow[x]=A,n.directionalShadowMap[x]=he,n.directionalShadowMatrix[x]=O.shadow.matrix,R++}n.directional[x]=D,x++}else if(O.isSpotLight){let D=e.get(O);D.position.setFromMatrixPosition(O.matrixWorld),D.color.copy(K).multiplyScalar(ee),D.distance=J,D.coneCos=Math.cos(O.angle),D.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),D.decay=O.decay,n.spot[_]=D;let v=O.shadow;if(O.map&&(n.spotLightMap[w]=O.map,w++,v.updateMatrices(O),O.castShadow&&L++),n.spotLightMatrix[_]=v.matrix,O.castShadow){let A=t.get(O);A.shadowIntensity=v.intensity,A.shadowBias=v.bias,A.shadowNormalBias=v.normalBias,A.shadowRadius=v.radius,A.shadowMapSize=v.mapSize,n.spotShadow[_]=A,n.spotShadowMap[_]=he,g++}_++}else if(O.isRectAreaLight){let D=e.get(O);D.color.copy(K).multiplyScalar(ee),D.halfWidth.set(O.width*.5,0,0),D.halfHeight.set(0,O.height*.5,0),n.rectArea[M]=D,M++}else if(O.isPointLight){let D=e.get(O);if(D.color.copy(O.color).multiplyScalar(O.intensity),D.distance=O.distance,D.decay=O.decay,O.castShadow){let v=O.shadow,A=t.get(O);A.shadowIntensity=v.intensity,A.shadowBias=v.bias,A.shadowNormalBias=v.normalBias,A.shadowRadius=v.radius,A.shadowMapSize=v.mapSize,A.shadowCameraNear=v.camera.near,A.shadowCameraFar=v.camera.far,n.pointShadow[p]=A,n.pointShadowMap[p]=he,n.pointShadowMatrix[p]=O.shadow.matrix,T++}n.point[p]=D,p++}else if(O.isHemisphereLight){let D=e.get(O);D.skyColor.copy(O.color).multiplyScalar(ee),D.groundColor.copy(O.groundColor).multiplyScalar(ee),n.hemi[y]=D,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let G=n.hash;(G.sunLength!==d||G.directionalLength!==x||G.pointLength!==p||G.spotLength!==_||G.rectAreaLength!==M||G.hemiLength!==y||G.numSunShadows!==m||G.numDirectionalShadows!==R||G.numPointShadows!==T||G.numSpotShadows!==g||G.numSpotMaps!==w||G.numLightProbes!==P)&&(n.sun.length=d,n.directional.length=x,n.spot.length=_,n.rectArea.length=M,n.point.length=p,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+w-L,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=P,G.sunLength=d,G.directionalLength=x,G.pointLength=p,G.spotLength=_,G.rectAreaLength=M,G.hemiLength=y,G.numSunShadows=m,G.numDirectionalShadows=R,G.numPointShadows=T,G.numSpotShadows=g,G.numSpotMaps=w,G.numLightProbes=P,n.version=Z0++)}function l(c,h){let f=0,u=0,d=0,m=0,b=0,x=0,p=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let y=c[_];if(y.isSunLight){let R=n.sun[f];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(p),f++}else if(y.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),u++}else if(y.isSpotLight){let R=n.spot[m];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),m++}else if(y.isRectAreaLight){let R=n.rectArea[b];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),R.halfWidth.set(y.width*.5,0,0),R.halfHeight.set(0,y.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),b++}else if(y.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){let R=n.hemi[x];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:n}}function bu(i){let e=new $0(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function K0(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new bu(i),e.set(s,[a])):r>=o.length?(a=new bu(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Q0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j0=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,e2=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],t2=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Eu=new ut,pr=new W,ic=new W;function n2(i,e,t){let n=new fi,s=new Ze,r=new Ze,o=new St,a=new xo,l=new _o,c={},h=t.maxTextureSize,f={[dn]:Qt,[Qt]:dn,[Rt]:Rt},u=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:Q0,fragmentShader:j0}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new $t;m.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new vt(m,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rr;let p=this.type;this.render=function(T,g,w){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||T.length===0)return;this.type===dh&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rr);let L=i.getRenderTarget(),P=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Pi),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let $=p!==this.type;$&&g.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(K=>K.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,K=T.length;O<K;O++){let ee=T[O],J=ee.shadow;if(J===void 0){He("WebGLShadowMap:",ee,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let he=J.getFrameExtents();s.multiply(he),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/he.x),s.x=r.x*he.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/he.y),s.y=r.y*he.y,J.mapSize.y=r.y));let D=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=D,J.map===null||$===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===us){if(ee.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new rn(s.x,s.y,{format:gi,type:En,minFilter:Pt,magFilter:Pt,generateMipmaps:!1}),J.map.texture.name=ee.name+".shadowMap",J.map.depthTexture=new Jn(s.x,s.y,pn),J.map.depthTexture.name=ee.name+".shadowMapDepth",J.map.depthTexture.format=qn,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Ot,J.map.depthTexture.magFilter=Ot}else ee.isPointLight?(J.map=new gr(s.x),J.map.depthTexture=new Xs(s.x,bn)):(J.map=new rn(s.x,s.y),J.map.depthTexture=new Jn(s.x,s.y,bn)),J.map.depthTexture.name=ee.name+".shadowMap",J.map.depthTexture.format=qn,this.type===rr?(J.map.depthTexture.compareFunction=D?Wl:Vl,J.map.depthTexture.minFilter=Pt,J.map.depthTexture.magFilter=Pt):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Ot,J.map.depthTexture.magFilter=Ot);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let v=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();ee.isPointLight!==!0&&J.updateMatrices(ee,w);let A=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:w.layers;for(let U=0;U<v;U++){let F=J.getCamera(U);if(ee.isPointLight){let I=J.camera,z=J.matrix,H=ee.distance||I.far;H!==I.far&&(I.far=H,I.updateProjectionMatrix()),pr.setFromMatrixPosition(ee.matrixWorld),I.position.copy(pr),ic.copy(I.position),ic.add(e2[U]),I.up.copy(t2[U]),I.lookAt(ic),I.updateMatrixWorld(),z.makeTranslation(-pr.x,-pr.y,-pr.z),Eu.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),J._frustum.setFromProjectionMatrix(Eu,I.coordinateSystem,I.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,U),i.clear();else{U===0&&(i.setRenderTarget(J.map),i.clear());let I=J.getViewport(U);o.set(r.x*I.x,r.y*I.y,r.x*I.z,r.y*I.w),X.viewport(o)}n=J.getFrustum(U),y(g,w,F,ee,A,this.type)}J.isPointLightShadow!==!0&&this.type===us&&_(J,w),J.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(L,P,G)};function _(T,g){let w=e.update(b);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new rn(s.x,s.y,{format:gi,type:En}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(g,null,w,u,b,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(g,null,w,d,b,null)}function M(T,g,w,L){let P=null,G=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(G!==void 0)P=G;else if(P=w.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let X=P.uuid,$=g.uuid,O=c[X];O===void 0&&(O={},c[X]=O);let K=O[$];K===void 0&&(K=P.clone(),O[$]=K,g.addEventListener("dispose",R)),P=K}if(P.visible=g.visible,P.wireframe=g.wireframe,L===us?P.side=g.shadowSide!==null?g.shadowSide:g.side:P.side=g.shadowSide!==null?g.shadowSide:f[g.side],P.alphaMap=g.alphaMap,P.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,P.map=g.map,P.clipShadows=g.clipShadows,P.clippingPlanes=g.clippingPlanes,P.clipIntersection=g.clipIntersection,P.displacementMap=g.displacementMap,P.displacementScale=g.displacementScale,P.displacementBias=g.displacementBias,P.wireframeLinewidth=g.wireframeLinewidth,P.linewidth=g.linewidth,w.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let X=i.properties.get(P);X.light=w}return P}function y(T,g,w,L,P,G){if(T.visible===!1)return;if(T.layers.test(P)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&G===us)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let O=e.update(T),K=T.material;if(Array.isArray(K)){let ee=O.groups;for(let J=0,he=ee.length;J<he;J++){let D=ee[J],v=K[D.materialIndex];if(v&&v.visible){let A=M(T,v,L,G);T.onBeforeShadow(i,T,g,w,O,A,D),i.renderBufferDirect(w,null,O,A,T,D),T.onAfterShadow(i,T,g,w,O,A,D)}}}else if(K.visible){let ee=M(T,K,L,G);T.onBeforeShadow(i,T,g,w,O,ee,null),i.renderBufferDirect(w,null,O,ee,T,null),T.onAfterShadow(i,T,g,w,O,ee,null)}}let $=T.children;for(let O=0,K=$.length;O<K;O++)y($[O],g,w,L,P,G)}function R(T){T.target.removeEventListener("dispose",R);for(let w in c){let L=c[w],P=T.target.uuid;P in L&&(L[P].dispose(),delete L[P])}}}function i2(i,e){function t(){let N=!1,ae=new St,ne=null,Me=new St(0,0,0,0);return{setMask:function(xe){ne!==xe&&!N&&(i.colorMask(xe,xe,xe,xe),ne=xe)},setLocked:function(xe){N=xe},setClear:function(xe,ye,Be,$e,me){me===!0&&(xe*=$e,ye*=$e,Be*=$e),ae.set(xe,ye,Be,$e),Me.equals(ae)===!1&&(i.clearColor(xe,ye,Be,$e),Me.copy(ae))},reset:function(){N=!1,ne=null,Me.set(-1,0,0,0)}}}function n(){let N=!1,ae=!1,ne=null,Me=null,xe=null;return{setReversed:function(ye){if(ae!==ye){let Be=e.get("EXT_clip_control");ye?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),ae=ye;let $e=xe;xe=null,this.setClear($e)}},getReversed:function(){return ae},setTest:function(ye){ye?V(i.DEPTH_TEST):te(i.DEPTH_TEST)},setMask:function(ye){ne!==ye&&!N&&(i.depthMask(ye),ne=ye)},setFunc:function(ye){if(ae&&(ye=Yh[ye]),Me!==ye){switch(ye){case jr:i.depthFunc(i.NEVER);break;case eo:i.depthFunc(i.ALWAYS);break;case to:i.depthFunc(i.LESS);break;case ns:i.depthFunc(i.LEQUAL);break;case no:i.depthFunc(i.EQUAL);break;case io:i.depthFunc(i.GEQUAL);break;case so:i.depthFunc(i.GREATER);break;case ro:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=ye}},setLocked:function(ye){N=ye},setClear:function(ye){xe!==ye&&(xe=ye,ae&&(ye=1-ye),i.clearDepth(ye))},reset:function(){N=!1,ne=null,Me=null,xe=null,ae=!1}}}function s(){let N=!1,ae=null,ne=null,Me=null,xe=null,ye=null,Be=null,$e=null,me=null;return{setTest:function(ze){N||(ze?V(i.STENCIL_TEST):te(i.STENCIL_TEST))},setMask:function(ze){ae!==ze&&!N&&(i.stencilMask(ze),ae=ze)},setFunc:function(ze,Je,Ae){(ne!==ze||Me!==Je||xe!==Ae)&&(i.stencilFunc(ze,Je,Ae),ne=ze,Me=Je,xe=Ae)},setOp:function(ze,Je,Ae){(ye!==ze||Be!==Je||$e!==Ae)&&(i.stencilOp(ze,Je,Ae),ye=ze,Be=Je,$e=Ae)},setLocked:function(ze){N=ze},setClear:function(ze){me!==ze&&(i.clearStencil(ze),me=ze)},reset:function(){N=!1,ae=null,ne=null,Me=null,xe=null,ye=null,Be=null,$e=null,me=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],b=null,x=!1,p=null,_=null,M=null,y=null,R=null,T=null,g=null,w=new qe(0,0,0),L=0,P=!1,G=null,X=null,$=null,O=null,K=null,ee=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,he=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(D)[1]),J=he>=1):D.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),J=he>=2);let v=null,A={},U=i.getParameter(i.SCISSOR_BOX),F=i.getParameter(i.VIEWPORT),I=new St().fromArray(U),z=new St().fromArray(F);function H(N,ae,ne,Me){let xe=new Uint8Array(4),ye=i.createTexture();i.bindTexture(N,ye),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<ne;Be++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(ae+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return ye}let Q={};Q[i.TEXTURE_2D]=H(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=H(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=H(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=H(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(i.DEPTH_TEST),o.setFunc(ns),Le(!1),ge(Sl),V(i.CULL_FACE),ke(Pi);function V(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function te(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Te(N,ae){return u[N]!==ae?(i.bindFramebuffer(N,ae),u[N]=ae,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ae),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function re(N,ae){let ne=m,Me=!1;if(N){ne=d.get(ae),ne===void 0&&(ne=[],d.set(ae,ne));let xe=N.textures;if(ne.length!==xe.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,Be=xe.length;ye<Be;ye++)ne[ye]=i.COLOR_ATTACHMENT0+ye;ne.length=xe.length,Me=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,Me=!0);Me&&i.drawBuffers(ne)}function ue(N){return b!==N?(i.useProgram(N),b=N,!0):!1}let fe={[Li]:i.FUNC_ADD,[mh]:i.FUNC_SUBTRACT,[gh]:i.FUNC_REVERSE_SUBTRACT};fe[xh]=i.MIN,fe[_h]=i.MAX;let ie={[yh]:i.ZERO,[vh]:i.ONE,[Mh]:i.SRC_COLOR,[Tl]:i.SRC_ALPHA,[Ah]:i.SRC_ALPHA_SATURATE,[wh]:i.DST_COLOR,[bh]:i.DST_ALPHA,[Sh]:i.ONE_MINUS_SRC_COLOR,[Al]:i.ONE_MINUS_SRC_ALPHA,[Th]:i.ONE_MINUS_DST_COLOR,[Eh]:i.ONE_MINUS_DST_ALPHA,[Rh]:i.CONSTANT_COLOR,[Ch]:i.ONE_MINUS_CONSTANT_COLOR,[Ih]:i.CONSTANT_ALPHA,[Ph]:i.ONE_MINUS_CONSTANT_ALPHA};function ke(N,ae,ne,Me,xe,ye,Be,$e,me,ze){if(N===Pi){x===!0&&(te(i.BLEND),x=!1);return}if(x===!1&&(V(i.BLEND),x=!0),N!==ph){if(N!==p||ze!==P){if((_!==Li||R!==Li)&&(i.blendEquation(i.FUNC_ADD),_=Li,R=Li),ze)switch(N){case fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bl:i.blendFunc(i.ONE,i.ONE);break;case El:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ve("WebGLState: Invalid blending: ",N);break}else switch(N){case fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case El:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wl:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",N);break}M=null,y=null,T=null,g=null,w.set(0,0,0),L=0,p=N,P=ze}return}xe=xe||ae,ye=ye||ne,Be=Be||Me,(ae!==_||xe!==R)&&(i.blendEquationSeparate(fe[ae],fe[xe]),_=ae,R=xe),(ne!==M||Me!==y||ye!==T||Be!==g)&&(i.blendFuncSeparate(ie[ne],ie[Me],ie[ye],ie[Be]),M=ne,y=Me,T=ye,g=Be),($e.equals(w)===!1||me!==L)&&(i.blendColor($e.r,$e.g,$e.b,me),w.copy($e),L=me),p=N,P=!1}function Ce(N,ae){N.side===Rt?te(i.CULL_FACE):V(i.CULL_FACE);let ne=N.side===Qt;ae&&(ne=!ne),Le(ne),N.blending===fs&&N.transparent===!1?ke(Pi):ke(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Me=N.stencilWrite;a.setTest(Me),Me&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),de(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):te(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(N){G!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),G=N)}function ge(N){N!==uh?(V(i.CULL_FACE),N!==X&&(N===Sl?i.cullFace(i.BACK):N===fh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):te(i.CULL_FACE),X=N}function ce(N){N!==$&&(J&&i.lineWidth(N),$=N)}function de(N,ae,ne){N?(V(i.POLYGON_OFFSET_FILL),(O!==ae||K!==ne)&&(O=ae,K=ne,o.getReversed()&&(ae=-ae,ne=-ne),i.polygonOffset(ae,ne))):te(i.POLYGON_OFFSET_FILL)}function De(N){N?V(i.SCISSOR_TEST):te(i.SCISSOR_TEST)}function it(N){N===void 0&&(N=i.TEXTURE0+ee-1),v!==N&&(i.activeTexture(N),v=N)}function ot(N,ae,ne){ne===void 0&&(v===null?ne=i.TEXTURE0+ee-1:ne=v);let Me=A[ne];Me===void 0&&(Me={type:void 0,texture:void 0},A[ne]=Me),(Me.type!==N||Me.texture!==ae)&&(v!==ne&&(i.activeTexture(ne),v=ne),i.bindTexture(N,ae||Q[N]),Me.type=N,Me.texture=ae)}function B(){let N=A[v];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function st(){try{i.compressedTexImage2D(...arguments)}catch(N){Ve("WebGLState:",N)}}function ht(){try{i.compressedTexImage3D(...arguments)}catch(N){Ve("WebGLState:",N)}}function dt(){try{i.texSubImage2D(...arguments)}catch(N){Ve("WebGLState:",N)}}function we(){try{i.texSubImage3D(...arguments)}catch(N){Ve("WebGLState:",N)}}function It(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Ve("WebGLState:",N)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Ve("WebGLState:",N)}}function Xe(){try{i.texStorage2D(...arguments)}catch(N){Ve("WebGLState:",N)}}function C(){try{i.texStorage3D(...arguments)}catch(N){Ve("WebGLState:",N)}}function S(){try{i.texImage2D(...arguments)}catch(N){Ve("WebGLState:",N)}}function Y(){try{i.texImage3D(...arguments)}catch(N){Ve("WebGLState:",N)}}function pe(N){return f[N]!==void 0?f[N]:i.getParameter(N)}function le(N,ae){f[N]!==ae&&(i.pixelStorei(N,ae),f[N]=ae)}function _e(N){I.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),I.copy(N))}function be(N){z.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),z.copy(N))}function se(N,ae){let ne=c.get(ae);ne===void 0&&(ne=new WeakMap,c.set(ae,ne));let Me=ne.get(N);Me===void 0&&(Me=i.getUniformBlockIndex(ae,N.name),i.uniformBlockBinding(ae,Me,Me),ne.set(N,Me))}function oe(N,ae,ne){let xe=c.get(ae).get(N);l[xe]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,ne),l[xe]=ne)}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},v=null,A={},u={},l={},d=new WeakMap,m=[],b=null,x=!1,p=null,_=null,M=null,y=null,R=null,T=null,g=null,w=new qe(0,0,0),L=0,P=!1,G=null,X=null,$=null,O=null,K=null,I.set(0,0,i.canvas.width,i.canvas.height),z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:te,bindFramebuffer:Te,drawBuffers:re,useProgram:ue,setBlending:ke,setMaterial:Ce,setFlipSided:Le,setCullFace:ge,setLineWidth:ce,setPolygonOffset:de,setScissorTest:De,activeTexture:it,bindTexture:ot,unbindTexture:B,compressedTexImage2D:st,compressedTexImage3D:ht,texImage2D:S,texImage3D:Y,pixelStorei:le,getParameter:pe,updateUBOMapping:se,uniformBlockBinding:oe,texStorage2D:Xe,texStorage3D:C,texSubImage2D:dt,texSubImage3D:we,compressedTexSubImage2D:It,compressedTexSubImage3D:Ge,scissor:_e,viewport:be,reset:ve}}function s2(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,b=new FinalizationRegistry(C=>m.delete(C)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,S){return x?new OffscreenCanvas(C,S):Fs("canvas")}function _(C,S,Y){let pe=1,le=Xe(C);if((le.width>Y||le.height>Y)&&(pe=Y/Math.max(le.width,le.height)),pe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let _e=Math.floor(pe*le.width),be=Math.floor(pe*le.height);u===void 0&&(u=p(_e,be));let se=S?p(_e,be):u;return se.width=_e,se.height=be,se.getContext("2d").drawImage(C,0,0,_e,be),He("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+_e+"x"+be+")."),se}else return"data"in C&&He("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),C;return C}function M(C){return C.generateMipmaps}function y(C){i.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(C,S,Y,pe,le,_e=!1){if(C!==null){if(i[C]!==void 0)return i[C];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let be;pe&&(be=e.get("EXT_texture_norm16"),be||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=S;if(S===i.RED&&(Y===i.FLOAT&&(se=i.R32F),Y===i.HALF_FLOAT&&(se=i.R16F),Y===i.UNSIGNED_BYTE&&(se=i.R8),Y===i.UNSIGNED_SHORT&&be&&(se=be.R16_EXT),Y===i.SHORT&&be&&(se=be.R16_SNORM_EXT)),S===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(se=i.R8UI),Y===i.UNSIGNED_SHORT&&(se=i.R16UI),Y===i.UNSIGNED_INT&&(se=i.R32UI),Y===i.BYTE&&(se=i.R8I),Y===i.SHORT&&(se=i.R16I),Y===i.INT&&(se=i.R32I)),S===i.RG&&(Y===i.FLOAT&&(se=i.RG32F),Y===i.HALF_FLOAT&&(se=i.RG16F),Y===i.UNSIGNED_BYTE&&(se=i.RG8),Y===i.UNSIGNED_SHORT&&be&&(se=be.RG16_EXT),Y===i.SHORT&&be&&(se=be.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(se=i.RG8UI),Y===i.UNSIGNED_SHORT&&(se=i.RG16UI),Y===i.UNSIGNED_INT&&(se=i.RG32UI),Y===i.BYTE&&(se=i.RG8I),Y===i.SHORT&&(se=i.RG16I),Y===i.INT&&(se=i.RG32I)),S===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(se=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(se=i.RGB16UI),Y===i.UNSIGNED_INT&&(se=i.RGB32UI),Y===i.BYTE&&(se=i.RGB8I),Y===i.SHORT&&(se=i.RGB16I),Y===i.INT&&(se=i.RGB32I)),S===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),Y===i.UNSIGNED_INT&&(se=i.RGBA32UI),Y===i.BYTE&&(se=i.RGBA8I),Y===i.SHORT&&(se=i.RGBA16I),Y===i.INT&&(se=i.RGBA32I)),S===i.RGB&&(Y===i.UNSIGNED_SHORT&&be&&(se=be.RGB16_EXT),Y===i.SHORT&&be&&(se=be.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),S===i.RGBA){let oe=_e?Us:tt.getTransfer(le);Y===i.FLOAT&&(se=i.RGBA32F),Y===i.HALF_FLOAT&&(se=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(se=oe===lt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&be&&(se=be.RGBA16_EXT),Y===i.SHORT&&be&&(se=be.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function g(C,S){let Y;return C?S===null||S===bn||S===Ni?Y=i.DEPTH24_STENCIL8:S===pn?Y=i.DEPTH32F_STENCIL8:S===ps&&(Y=i.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===bn||S===Ni?Y=i.DEPTH_COMPONENT24:S===pn?Y=i.DEPTH_COMPONENT32F:S===ps&&(Y=i.DEPTH_COMPONENT16),Y}function w(C,S){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ot&&C.minFilter!==Pt?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function L(C){let S=new WeakRef(C);n.get(C).__ref=S,m.add(S),b.register(C,S,S)}function P(C){let S=n.get(C).__ref;S!==void 0&&(m.delete(S),b.unregister(S))}function G(C){$(C.target)}function X(C){O(C.target)}function $(C){C.removeEventListener("dispose",G),P(C),ee(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function O(C){C.removeEventListener("dispose",X),P(C),he(C)}function K(){for(let C of m){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?O(S):$(S))}m.clear(),f.clear()}function ee(C){let S=n.get(C);if(S.__webglInit===void 0)return;let Y=C.source,pe=d.get(Y);if(pe){let le=pe[S.__cacheKey];le.usedTimes--,le.usedTimes===0&&J(C),Object.keys(pe).length===0&&d.delete(Y)}n.remove(C)}function J(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let Y=C.source,pe=d.get(Y);delete pe[S.__cacheKey],o.memory.textures--}function he(C){let S=n.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let Y=C.depthTexture;if(Y&&Y.renderTarget===C&&$(Y),C.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(S.__webglFramebuffer[le]))for(let _e=0;_e<S.__webglFramebuffer[le].length;_e++)i.deleteFramebuffer(S.__webglFramebuffer[le][_e]);else i.deleteFramebuffer(S.__webglFramebuffer[le]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[le])}else{if(Array.isArray(S.__webglFramebuffer))for(let le=0;le<S.__webglFramebuffer.length;le++)i.deleteFramebuffer(S.__webglFramebuffer[le]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let le=0;le<S.__webglColorRenderbuffer.length;le++)S.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[le]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let pe=C.textures;for(let le=0,_e=pe.length;le<_e;le++){let be=n.get(pe[le]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),o.memory.textures--),n.remove(pe[le])}n.remove(C)}let D=0;function v(){D=0}function A(){return D}function U(C){D=C}function F(){let C=D;return C>=s.maxTextures&&He("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,C}function I(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function z(C,S){let Y=n.get(C);if(C.isVideoTexture&&It(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Y.__version!==C.version){let pe=C.image;if(pe===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(Y,C,S);return}}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+S)}function H(C,S){let Y=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){Ce(Y,C,S);return}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+S)}function Q(C,S){let Y=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){Ce(Y,C,S);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+S)}function V(C,S){let Y=n.get(C);if(C.version>0&&Y.__version!==C.version){Le(Y,C,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+S)}let te={[ci]:i.REPEAT,[An]:i.CLAMP_TO_EDGE,[oo]:i.MIRRORED_REPEAT},Te={[Ot]:i.NEAREST,[Nh]:i.NEAREST_MIPMAP_NEAREST,[or]:i.NEAREST_MIPMAP_LINEAR,[Pt]:i.LINEAR,[Do]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},re={[Bh]:i.NEVER,[Xl]:i.ALWAYS,[zh]:i.LESS,[Vl]:i.LEQUAL,[kh]:i.EQUAL,[Wl]:i.GEQUAL,[Gh]:i.GREATER,[Hh]:i.NOTEQUAL};function ue(C,S){if(S.type===pn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Pt||S.magFilter===Do||S.magFilter===or||S.magFilter===$n||S.minFilter===Pt||S.minFilter===Do||S.minFilter===or||S.minFilter===$n)&&He("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,te[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,te[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,te[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Te[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Te[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,re[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ot||S.minFilter!==or&&S.minFilter!==$n||S.type===pn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function fe(C,S){let Y=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",G),L(S));let pe=S.source,le=d.get(pe);le===void 0&&(le={},d.set(pe,le));let _e=I(S);if(_e!==C.__cacheKey){le[_e]===void 0&&(le[_e]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),le[_e].usedTimes++;let be=le[C.__cacheKey];be!==void 0&&(le[C.__cacheKey].usedTimes--,be.usedTimes===0&&J(S)),C.__cacheKey=_e,C.__webglTexture=le[_e].texture}return Y}function ie(C,S,Y){return Math.floor(Math.floor(C/Y)/S)}function ke(C,S,Y,pe){let _e=C.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,Y,pe,S.data);else{_e.sort((N,ae)=>N.start-ae.start);let be=0;for(let N=1;N<_e.length;N++){let ae=_e[be],ne=_e[N],Me=ae.start+ae.count,xe=ie(ne.start,S.width,4),ye=ie(ae.start,S.width,4);ne.start<=Me+1&&xe===ye&&ie(ne.start+ne.count-1,S.width,4)===xe?ae.count=Math.max(ae.count,ne.start+ne.count-ae.start):(++be,_e[be]=ne)}_e.length=be+1;let se=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let N=0,ae=_e.length;N<ae;N++){let ne=_e[N],Me=Math.floor(ne.start/4),xe=Math.ceil(ne.count/4),ye=Me%S.width,Be=Math.floor(Me/S.width),$e=xe,me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(i.TEXTURE_2D,0,ye,Be,$e,me,Y,pe,S.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function Ce(C,S,Y){let pe=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(pe=i.TEXTURE_3D);let le=fe(C,S),_e=S.source;t.bindTexture(pe,C.__webglTexture,i.TEXTURE0+Y);let be=n.get(_e);if(_e.version!==be.__version||le===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let me=tt.getPrimaries(tt.workingColorSpace),ze=S.colorSpace===Qn?null:tt.getPrimaries(S.colorSpace),Je=S.colorSpace===Qn||me===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let oe=_(S.image,!1,s.maxTextureSize);oe=Ge(S,oe);let ve=r.convert(S.format,S.colorSpace),N=r.convert(S.type),ae=T(S.internalFormat,ve,N,S.normalized,S.colorSpace,S.isVideoTexture);ue(pe,S);let ne,Me=S.mipmaps,xe=S.isVideoTexture!==!0,ye=be.__version===void 0||le===!0,Be=_e.dataReady,$e=w(S,oe);if(S.isDepthTexture)ae=g(S.format===Kn,S.type),ye&&(xe?t.texStorage2D(i.TEXTURE_2D,1,ae,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,ae,oe.width,oe.height,0,ve,N,null));else if(S.isDataTexture)if(Me.length>0){xe&&ye&&t.texStorage2D(i.TEXTURE_2D,$e,ae,Me[0].width,Me[0].height);for(let me=0,ze=Me.length;me<ze;me++)ne=Me[me],xe?Be&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,ne.width,ne.height,ve,N,ne.data):t.texImage2D(i.TEXTURE_2D,me,ae,ne.width,ne.height,0,ve,N,ne.data);S.generateMipmaps=!1}else xe?(ye&&t.texStorage2D(i.TEXTURE_2D,$e,ae,oe.width,oe.height),Be&&ke(S,oe,ve,N)):t.texImage2D(i.TEXTURE_2D,0,ae,oe.width,oe.height,0,ve,N,oe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){xe&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,ae,Me[0].width,Me[0].height,oe.depth);for(let me=0,ze=Me.length;me<ze;me++)if(ne=Me[me],S.format!==jt)if(ve!==null)if(xe){if(Be)if(S.layerUpdates.size>0){let Je=tc(ne.width,ne.height,S.format,S.type);for(let Ae of S.layerUpdates){let ct=ne.data.subarray(Ae*Je/ne.data.BYTES_PER_ELEMENT,(Ae+1)*Je/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,Ae,ne.width,ne.height,1,ve,ct)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,ne.width,ne.height,oe.depth,ve,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,ae,ne.width,ne.height,oe.depth,0,ne.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,ne.width,ne.height,oe.depth,ve,N,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,ae,ne.width,ne.height,oe.depth,0,ve,N,ne.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{xe&&ye&&t.texStorage2D(i.TEXTURE_2D,$e,ae,Me[0].width,Me[0].height);for(let me=0,ze=Me.length;me<ze;me++)ne=Me[me],S.format!==jt?ve!==null?xe?Be&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,ne.width,ne.height,ve,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,me,ae,ne.width,ne.height,0,ne.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Be&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,ne.width,ne.height,ve,N,ne.data):t.texImage2D(i.TEXTURE_2D,me,ae,ne.width,ne.height,0,ve,N,ne.data)}else if(S.isDataArrayTexture)if(xe){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,ae,oe.width,oe.height,oe.depth),Be)if(S.layerUpdates.size>0){let me=tc(oe.width,oe.height,S.format,S.type);for(let ze of S.layerUpdates){let Je=oe.data.subarray(ze*me/oe.data.BYTES_PER_ELEMENT,(ze+1)*me/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ze,oe.width,oe.height,1,ve,N,Je)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,ve,N,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ae,oe.width,oe.height,oe.depth,0,ve,N,oe.data);else if(S.isData3DTexture)xe?(ye&&t.texStorage3D(i.TEXTURE_3D,$e,ae,oe.width,oe.height,oe.depth),Be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,ve,N,oe.data)):t.texImage3D(i.TEXTURE_3D,0,ae,oe.width,oe.height,oe.depth,0,ve,N,oe.data);else if(S.isFramebufferTexture){if(ye)if(xe)t.texStorage2D(i.TEXTURE_2D,$e,ae,oe.width,oe.height);else{let me=oe.width,ze=oe.height;for(let Je=0;Je<$e;Je++)t.texImage2D(i.TEXTURE_2D,Je,ae,me,ze,0,ve,N,null),me>>=1,ze>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let me=i.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),oe.parentNode!==me){me.appendChild(oe),f.add(S),me.onpaint=ze=>{let Je=ze.changedElements;for(let Ae of f)Je.includes(Ae.image)&&(Ae.needsUpdate=!0)},me.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,oe);else{let Je=i.RGBA,Ae=i.RGBA,ct=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Je,Ae,ct,oe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Me.length>0){if(xe&&ye){let me=Xe(Me[0]);t.texStorage2D(i.TEXTURE_2D,$e,ae,me.width,me.height)}for(let me=0,ze=Me.length;me<ze;me++)ne=Me[me],xe?Be&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,ve,N,ne):t.texImage2D(i.TEXTURE_2D,me,ae,ve,N,ne);S.generateMipmaps=!1}else if(xe){if(ye){let me=Xe(oe);t.texStorage2D(i.TEXTURE_2D,$e,ae,me.width,me.height)}Be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,N,oe)}else t.texImage2D(i.TEXTURE_2D,0,ae,ve,N,oe);M(S)&&S.mipmapsAutoUpdate===!0&&y(pe),be.__version=_e.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Le(C,S,Y){if(S.image.length!==6)return;let pe=fe(C,S),le=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+Y);let _e=n.get(le);if(le.version!==_e.__version||pe===!0){t.activeTexture(i.TEXTURE0+Y);let be=tt.getPrimaries(tt.workingColorSpace),se=S.colorSpace===Qn?null:tt.getPrimaries(S.colorSpace),oe=S.colorSpace===Qn||be===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let ve=S.isCompressedTexture||S.image[0].isCompressedTexture,N=S.image[0]&&S.image[0].isDataTexture,ae=[];for(let Ae=0;Ae<6;Ae++)!ve&&!N?ae[Ae]=_(S.image[Ae],!0,s.maxCubemapSize):ae[Ae]=N?S.image[Ae].image:S.image[Ae],ae[Ae]=Ge(S,ae[Ae]);let ne=ae[0],Me=r.convert(S.format,S.colorSpace),xe=r.convert(S.type),ye=T(S.internalFormat,Me,xe,S.normalized,S.colorSpace),Be=S.isVideoTexture!==!0,$e=_e.__version===void 0||pe===!0,me=le.dataReady,ze=w(S,ne);ue(i.TEXTURE_CUBE_MAP,S);let Je;if(S.isDepthTexture){if(ye=g(S.format===Kn,S.type),$e)if(Be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ye,ne.width,ne.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ye,ne.width,ne.height,0,Me,xe,null)}else if(ve){Be&&$e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,ye,ne.width,ne.height);for(let Ae=0;Ae<6;Ae++){Je=ae[Ae].mipmaps;for(let ct=0;ct<Je.length;ct++){let Nt=Je[ct];S.format!==jt?Me!==null?Be?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ct,0,0,Nt.width,Nt.height,Me,Nt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ct,ye,Nt.width,Nt.height,0,Nt.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ct,0,0,Nt.width,Nt.height,Me,xe,Nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ct,ye,Nt.width,Nt.height,0,Me,xe,Nt.data)}}}else{if(Je=S.mipmaps,Be&&$e){Je.length>0&&ze++;let Ae=Xe(ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,ye,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(N){Be?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ae[Ae].width,ae[Ae].height,Me,xe,ae[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ye,ae[Ae].width,ae[Ae].height,0,Me,xe,ae[Ae].data);for(let ct=0;ct<Je.length;ct++){let ti=Je[ct].image[Ae].image;Be?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ct+1,0,0,ti.width,ti.height,Me,xe,ti.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ct+1,ye,ti.width,ti.height,0,Me,xe,ti.data)}}else{Be?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Me,xe,ae[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ye,Me,xe,ae[Ae]);for(let ct=0;ct<Je.length;ct++){let Nt=Je[ct];Be?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ct+1,0,0,Me,xe,Nt.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ct+1,ye,Me,xe,Nt.image[Ae])}}}M(S)&&S.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),_e.__version=le.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ge(C,S,Y,pe,le,_e){let be=r.convert(Y.format,Y.colorSpace),se=r.convert(Y.type),oe=T(Y.internalFormat,be,se,Y.normalized,Y.colorSpace),ve=n.get(S),N=n.get(Y);if(N.__renderTarget=S,!ve.__hasExternalTextures){let ae=Math.max(1,S.width>>_e),ne=Math.max(1,S.height>>_e);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,_e,oe,ae,ne,S.depth,0,be,se,null):t.texImage2D(le,_e,oe,ae,ne,0,be,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),we(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,le,N.__webglTexture,0,dt(S)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,le,N.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(C,S,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let pe=S.depthTexture,le=pe&&pe.isDepthTexture?pe.type:null,_e=g(S.stencilBuffer,le),be=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;we(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt(S),_e,S.width,S.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt(S),_e,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,_e,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,C)}else{let pe=S.textures;for(let le=0;le<pe.length;le++){let _e=pe[le],be=r.convert(_e.format,_e.colorSpace),se=r.convert(_e.type),oe=T(_e.internalFormat,be,se,_e.normalized,_e.colorSpace);we(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt(S),oe,S.width,S.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt(S),oe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,oe,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function de(C,S,Y){let pe=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(S.depthTexture);le.__renderTarget=S;let _e=pe?S.depthTexture.image[0]:S.depthTexture.image;(!le.__webglTexture||_e.width!==S.width||_e.height!==S.height)&&(_e.width=S.width,_e.height=S.height,S.depthTexture.needsUpdate=!0),pe?V(S.depthTexture,0):z(S.depthTexture,0);let be=le.__webglTexture,se=dt(S),oe=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,ve=S.depthTexture.format===Kn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===qn)we(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,oe,be,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,ve,oe,be,0);else if(S.depthTexture.format===Kn)we(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,oe,be,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,ve,oe,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function De(C){let S=n.get(C),Y=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let pe=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),pe){let le=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,pe.removeEventListener("dispose",le)};pe.addEventListener("dispose",le),S.__depthDisposeCallback=le}S.__boundDepthTexture=pe}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(Y)for(let pe=0;pe<6;pe++)de(S.__webglFramebuffer[pe],C,pe);else C.texture.mipmaps.length>0?de(S.__webglFramebuffer[0],C,0):de(S.__webglFramebuffer,C,0);else if(Y){S.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[pe]),S.__webglDepthbuffer[pe]===void 0)S.__webglDepthbuffer[pe]=i.createRenderbuffer(),ce(S.__webglDepthbuffer[pe],C,!1);else{let le=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=S.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,_e)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ce(S.__webglDepthbuffer,C,!1);else{let le=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,_e)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(C,S,Y){let pe=n.get(C);S!==void 0&&ge(pe.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&De(C)}function ot(C){let S=C.texture,Y=n.get(C),pe=n.get(S);C.addEventListener("dispose",X),L(C);let le=C.textures,_e=C.isWebGLCubeRenderTarget===!0,be=le.length>1;if(be||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=S.version,o.memory.textures++),_e){Y.__webglFramebuffer=[];for(let se=0;se<6;se++)if(S.mipmaps.length>0){Y.__webglFramebuffer[se]=[];for(let oe=0;oe<S.mipmaps.length;oe++)Y.__webglFramebuffer[se][oe]=i.createFramebuffer()}else Y.__webglFramebuffer[se]=i.createFramebuffer()}else{if(S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let se=0;se<S.mipmaps.length;se++)Y.__webglFramebuffer[se]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(be)for(let se=0,oe=le.length;se<oe;se++){let ve=n.get(le[se]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&we(C)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let se=0;se<le.length;se++){let oe=le[se];Y.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[se]);let ve=r.convert(oe.format,oe.colorSpace),N=r.convert(oe.type),ae=T(oe.internalFormat,ve,N,oe.normalized,oe.colorSpace,C.isXRRenderTarget===!0),ne=dt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,ae,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,Y.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(Y.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),ue(i.TEXTURE_CUBE_MAP,S);for(let se=0;se<6;se++)if(S.mipmaps.length>0)for(let oe=0;oe<S.mipmaps.length;oe++)ge(Y.__webglFramebuffer[se][oe],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,oe);else ge(Y.__webglFramebuffer[se],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);M(S)?y(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(be){for(let se=0,oe=le.length;se<oe;se++){let ve=le[se],N=n.get(ve),ae=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ae=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,N.__webglTexture),ue(ae,ve),ge(Y.__webglFramebuffer,C,ve,i.COLOR_ATTACHMENT0+se,ae,0),M(ve)&&y(ae)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(se=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,pe.__webglTexture),ue(se,S),S.mipmaps.length>0)for(let oe=0;oe<S.mipmaps.length;oe++)ge(Y.__webglFramebuffer[oe],C,S,i.COLOR_ATTACHMENT0,se,oe);else ge(Y.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,se,0);M(S)?y(se):S.mipmaps.length>0&&i.texParameteri(se,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&De(C)}function B(C){let S=C.textures;for(let Y=0,pe=S.length;Y<pe;Y++){let le=S[Y];if(M(le)&&le.mipmapsAutoUpdate===!0){let _e=R(C),be=n.get(le).__webglTexture;t.bindTexture(_e,be),y(_e),t.unbindTexture()}}}let st=[];function ht(C){if(C.samples>0){if(we(C)===!1){let S=C.textures,Y=C.width,pe=C.height,le=i.COLOR_BUFFER_BIT,_e=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(C),se=S.length>1;if(se)for(let ve=0;ve<S.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let ve=0;ve<S.length;ve++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[ve]);let N=n.get(S[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,Y,pe,0,0,Y,pe,le,i.NEAREST),l===!0&&(st.length=0,st.push(i.COLOR_ATTACHMENT0+ve),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&st.push(_e),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let ve=0;ve<S.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,be.__webglColorRenderbuffer[ve]);let N=n.get(S[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,N,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function dt(C){return Math.min(s.maxSamples,C.samples)}function we(C){let S=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function It(C){let S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Ge(C,S){let Y=C.colorSpace,pe=C.format,le=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Y!==Ns&&Y!==Qn&&(tt.getTransfer(Y)===lt?(pe!==jt||le!==tn)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",Y)),S}function Xe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=v,this.getTextureUnits=A,this.setTextureUnits=U,this.setTexture2D=z,this.setTexture2DArray=H,this.setTexture3D=Q,this.setTextureCube=V,this.rebindTextures=it,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=we,this.dispose=K}function r2(i,e){function t(n,s=Qn){let r,o=tt.getTransfer(s);if(n===tn)return i.UNSIGNED_BYTE;if(n===Uo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ol)return i.BYTE;if(n===Bl)return i.SHORT;if(n===ps)return i.UNSIGNED_SHORT;if(n===No)return i.INT;if(n===bn)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===En)return i.HALF_FLOAT;if(n===Gl)return i.ALPHA;if(n===Hl)return i.RGB;if(n===jt)return i.RGBA;if(n===qn)return i.DEPTH_COMPONENT;if(n===Kn)return i.DEPTH_STENCIL;if(n===Oo)return i.RED;if(n===Bo)return i.RED_INTEGER;if(n===gi)return i.RG;if(n===zo)return i.RG_INTEGER;if(n===ko)return i.RGBA_INTEGER;if(n===lr||n===cr||n===hr||n===ur)if(o===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Go||n===Ho||n===Vo||n===Wo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xo||n===qo||n===Yo||n===Zo||n===Jo||n===fr||n===$o)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xo||n===qo)return o===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yo)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Zo)return r.COMPRESSED_R11_EAC;if(n===Jo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fr)return r.COMPRESSED_RG11_EAC;if(n===$o)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ko||n===Qo||n===jo||n===ea||n===ta||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===la||n===ca||n===ha)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ko)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qo)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jo)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ea)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ta)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===na)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ia)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sa)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ra)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oa)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===aa)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===la)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ca)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ha)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ua||n===fa||n===da)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ua)return o===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===da)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pa||n===ma||n===dr||n===ga)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===pa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ma)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ga)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ni?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var o2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a2=`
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

}`,hc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new qs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pn({vertexShader:o2,fragmentShader:a2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uc=class extends Rn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,b=typeof XRWebGLBinding<"u",x=new hc,p={},_=t.getContextAttributes(),M=null,y=null,R=[],T=[],g=new Ze,w=null,L=null,P=new Yt;P.viewport=new St;let G=new Yt;G.viewport=new St;let X=[P,G],$=new Io,O=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let z=R[I];return z===void 0&&(z=new as,R[I]=z),z.getTargetRaySpace()},this.getControllerGrip=function(I){let z=R[I];return z===void 0&&(z=new as,R[I]=z),z.getGripSpace()},this.getHand=function(I){let z=R[I];return z===void 0&&(z=new as,R[I]=z),z.getHandSpace()};function ee(I){let z=T.indexOf(I.inputSource);if(z===-1)return;let H=R[z];H!==void 0&&(H.update(I.inputSource,I.frame,c||o),H.dispatchEvent({type:I.type,data:I.inputSource}))}function J(){s.removeEventListener("select",ee),s.removeEventListener("selectstart",ee),s.removeEventListener("selectend",ee),s.removeEventListener("squeeze",ee),s.removeEventListener("squeezestart",ee),s.removeEventListener("squeezeend",ee),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",he);for(let I=0;I<R.length;I++){let z=T[I];z!==null&&(T[I]=null,R[I].disconnect(z))}O=null,K=null,x.reset();for(let I in p)delete p[I];if(e.setRenderTarget(M),d=null,u=null,f=null,s=null,y=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(g.width,g.height,!1),L!==null){let I=L.camera;I.fov=L.fov,I.zoom=L.zoom,I.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){r=I,n.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){a=I,n.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(I){c=I},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(I){if(s=I,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",ee),s.addEventListener("selectstart",ee),s.addEventListener("selectend",ee),s.addEventListener("squeeze",ee),s.addEventListener("squeezestart",ee),s.addEventListener("squeezeend",ee),s.addEventListener("end",J),s.addEventListener("inputsourceschange",he),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(g),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,Q=null,V=null;_.depth&&(V=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,H=_.stencil?Kn:qn,Q=_.stencil?Ni:bn);let te={colorFormat:t.RGBA8,depthFormat:V,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(te),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new rn(u.textureWidth,u.textureHeight,{format:jt,type:tn,depthTexture:new Jn(u.textureWidth,u.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let H={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,H),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new rn(d.framebufferWidth,d.framebufferHeight,{format:jt,type:tn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),F.setContext(s),F.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function he(I){for(let z=0;z<I.removed.length;z++){let H=I.removed[z],Q=T.indexOf(H);Q>=0&&(T[Q]=null,R[Q].disconnect(H))}for(let z=0;z<I.added.length;z++){let H=I.added[z],Q=T.indexOf(H);if(Q===-1){for(let te=0;te<R.length;te++)if(te>=T.length){T.push(H),Q=te;break}else if(T[te]===null){T[te]=H,Q=te;break}if(Q===-1)break}let V=R[Q];V&&V.connect(H)}}function D(I,z){z===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(z.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(s===null)return;let z=I.near,H=I.far;x.texture!==null&&(x.depthNear>0&&(z=x.depthNear),x.depthFar>0&&(H=x.depthFar)),$.near=G.near=P.near=z,$.far=G.far=P.far=H,(O!==$.near||K!==$.far)&&(s.updateRenderState({depthNear:$.near,depthFar:$.far}),O=$.near,K=$.far),$.layers.mask=I.layers.mask|6,P.layers.mask=$.layers.mask&-5,G.layers.mask=$.layers.mask&-3;let Q=I.parent,V=$.cameras;D($,Q);for(let te=0;te<V.length;te++)D(V[te],Q);$.projectionMatrix.copy(P.projectionMatrix),$.projectionMatrixInverse.copy(P.projectionMatrixInverse),L===null&&I.isPerspectiveCamera&&(L={camera:I,fov:I.fov,zoom:I.zoom}),v(I,$,Q)};function v(I,z,H){H===null?I.matrix.copy(z.matrixWorld):(I.matrix.copy(H.matrixWorld),I.matrix.invert(),I.matrix.multiply(z.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(z.projectionMatrix),I.projectionMatrixInverse.copy(z.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=rs*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(I){l=I,u!==null&&(u.fixedFoveation=I),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=I)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh($)},this.getCameraTexture=function(I){return p[I]};let A=null;function U(I,z){if(h=z.getViewerPose(c||o),m=z,h!==null){let H=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Q=!1;H.length!==$.cameras.length&&($.cameras.length=0,Q=!0);for(let re=0;re<H.length;re++){let ue=H[re],fe=null;if(d!==null)fe=d.getViewport(ue);else{let ke=f.getViewSubImage(u,ue);fe=ke.viewport,re===0&&(e.setRenderTargetTextures(y,ke.colorTexture,ke.depthStencilTexture),e.setRenderTarget(y))}let ie=X[re];ie===void 0&&(ie=new Yt,ie.layers.enable(re),ie.viewport=new St,X[re]=ie),ie.matrix.fromArray(ue.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(ue.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(fe.x,fe.y,fe.width,fe.height),re===0&&($.matrix.copy(ie.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),Q===!0&&$.cameras.push(ie)}let V=s.enabledFeatures;if(V&&V.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=n.getBinding();let re=f.getDepthInformation(H[0]);re&&re.isValid&&re.texture&&x.init(re,s.renderState)}if(V&&V.includes("camera-access")&&b){e.state.unbindTexture(),f=n.getBinding();for(let re=0;re<H.length;re++){let ue=H[re].camera;if(ue){let fe=p[ue];fe||(fe=new qs,p[ue]=fe);let ie=f.getCameraImage(ue);fe.sourceTexture=ie}}}}for(let H=0;H<R.length;H++){let Q=T[H],V=R[H];Q!==null&&V!==void 0&&V.update(Q,z,c||o)}A&&A(I,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),m=null}let F=new wu;F.setAnimationLoop(U),this.setAnimationLoop=function(I){A=I},this.dispose=function(){}}},l2=new ut,Uu=new We;Uu.set(-1,0,0,0,1,0,0,0,1);function c2(i,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,Ql(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,_,M,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(x,p):p.isMeshLambertMaterial?(r(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(x,p),f(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(x,p),u(x,p),p.isMeshPhysicalMaterial&&d(x,p,y)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),b(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?l(x,p,_,M):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Qt&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Qt&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let _=e.get(p),M=_.envMap,y=_.envMapRotation;M&&(x.envMap.value=M,x.envMapRotation.value.setFromMatrix4(l2.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Uu),x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,_,M){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*_,x.scale.value=M*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function f(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function u(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,_){x.ior.value=p.ior,p.diffuseRoughness>0&&(x.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qt&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.retroreflectivity>0&&(x.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function b(x,p){let _=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function h2(i,e,t,n){let s={},r={};function o(_,M){let y=M.program;n.uniformBlockBinding(_,y,s[_.id])}function a(_,M){let y=s[_.id];y===void 0&&(m(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",x));let R=M.program;n.updateUBOMapping(_,R);let T=e.render.frame;r[_.id]!==T&&(c(_),r[_.id]=T)}function l(_){let M=i.createBuffer(),y=_.__size,R=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,R),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],y=_.uniforms,R=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,g=y.length;T<g;T++){let w=y[T];if(Array.isArray(w))for(let L=0,P=w.length;L<P;L++)h(w[L],T,L,R);else h(w,T,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,M,y,R){if(u(_,M,y,R)===!0){let T=_.__offset,g=_.value;if(Array.isArray(g)){let w=0;for(let L=0;L<g.length;L++){let P=g[L],G=b(P,!0);f(P,_.__data,w),w+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,_.__data)}}function f(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function u(_,M,y,R){let T=_.value,g=M+"_"+y;if(Array.isArray(T)){R[g]===void 0&&(R[g]=[]);let w=R[g],L=!1;for(let P=0;P<T.length;P++)d(T[P],w,P)===!0&&(L=!0);return L}return d(T,R,g)}function d(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{let R=M[y];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function m(_){let M=_.uniforms,y=0,R=16;for(let g=0,w=M.length;g<w;g++){let L=Array.isArray(M[g])?M[g]:[M[g]];for(let P=0,G=L.length;P<G;P++){let X=L[P],$=Array.isArray(X.value)?X.value:[X.value],O=Array.isArray(M[g])||Array.isArray(X.value),K=y;for(let J=0,he=$.length;J<he;J++){let D=$[J],v=b(D,O),A=y%R,U=A%v.boundary,F=A+U;y+=U,F!==0&&R-F<v.storage&&(y+=R-F),J===0&&(K=y),y+=v.storage}let ee=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new ee((y-K)/Float32Array.BYTES_PER_ELEMENT),X.__offset=K}}let T=y%R;return T>0&&(y+=R-T),_.__size=y,_.__cache={},this}function b(_,M){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):He("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function x(_){let M=_.target;M.removeEventListener("dispose",x),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:p}}var u2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Dn=null;function f2(){return Dn===null&&(Dn=new Zn(u2,16,16,gi,En),Dn.name="DFG_LUT",Dn.minFilter=Pt,Dn.magFilter=Pt,Dn.wrapS=An,Dn.wrapT=An,Dn.generateMipmaps=!1,Dn.needsUpdate=!0),Dn}var Ma=class{constructor(e={}){let{canvas:t=Wh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=tn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let b=d,x=new Set([ko,zo,Bo]),p=new Set([tn,bn,ps,Ni,Uo,Fo]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},R=null,T=null,g=[],w=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,G=!1,X=null,$=null,O=null,K=null;this._outputColorSpace=yt;let ee=0,J=0,he=null,D=-1,v=null,A=new St,U=new St,F=null,I=new qe(0),z=0,H=t.width,Q=t.height,V=1,te=null,Te=null,re=new St(0,0,H,Q),ue=new St(0,0,H,Q),fe=!1,ie=new fi,ke=new fo,Ce=!1,Le=!1,ge=new ut,ce=new W,de=new St,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function ot(){return he===null?V:1}let B=n;function st(E,k){return t.getContext(E,k)}let ht,dt,we,It,Ge,Xe,C,S,Y,pe,le,_e,be,se,oe,ve,N,ae,ne,Me,xe,ye,Be;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),B===null){let k="webgl2";if(B=st(k,E),B===null)throw st(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(E){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Ve("WebGLRenderer: "+E.message),E}function $e(){ht=new bm(B),ht.init(),xe=new r2(B,ht),dt=new fm(B,ht,e,xe),we=new i2(B,ht),dt.reversedDepthBuffer&&u&&we.buffers.depth.setReversed(!0),$=B.createFramebuffer(),O=B.createFramebuffer(),K=B.createFramebuffer(),It=new Tm(B),Ge=new V0,Xe=new s2(B,ht,we,Ge,dt,xe,It),C=new Sm(P),S=new Rd(B),ye=new hm(B,S),Y=new Em(B,S,It,ye),pe=new Rm(B,Y,S,ye,It),ae=new Am(B,dt,Xe),oe=new dm(Ge),le=new H0(P,C,ht,dt,ye,oe),_e=new c2(P,Ge),be=new X0,se=new K0(ht),N=new cm(P,C,we,pe,m,l),ve=new n2(P,pe,dt),Be=new h2(B,It,dt,we),ne=new um(B,ht,It),Me=new wm(B,ht,It),It.programs=le.programs,P.capabilities=dt,P.extensions=ht,P.properties=Ge,P.renderLists=be,P.shadowMap=ve,P.state=we,P.info=It}b!==tn&&(L=new Im(b,t.width,t.height,a,s,r));let me=new uc(P,B);this.xr=me,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let E=ht.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ht.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(H,Q,!1))},this.getSize=function(E){return E.set(H,Q)},this.setSize=function(E,k,j=!0){if(me.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,Q=k,t.width=Math.floor(E*V),t.height=Math.floor(k*V),j===!0&&(t.style.width=E+"px",t.style.height=k+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(H*V,Q*V).floor()},this.setDrawingBufferSize=function(E,k,j){H=E,Q=k,V=j,t.width=Math.floor(E*j),t.height=Math.floor(k*j),this.setViewport(0,0,E,k)},this.setEffects=function(E){if(b===tn){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let k=0;k<E.length;k++)if(E[k].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(A)},this.getViewport=function(E){return E.copy(re)},this.setViewport=function(E,k,j,q){E.isVector4?re.set(E.x,E.y,E.z,E.w):re.set(E,k,j,q),we.viewport(A.copy(re).multiplyScalar(ot()).round())},this.getScissor=function(E){return E.copy(ue)},this.setScissor=function(E,k,j,q){E.isVector4?ue.set(E.x,E.y,E.z,E.w):ue.set(E,k,j,q),we.scissor(U.copy(ue).multiplyScalar(ot()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(E){we.setScissorTest(fe=E)},this.setOpaqueSort=function(E){te=E},this.setTransparentSort=function(E){Te=E},this.getClearColor=function(E){return E.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,j=!0){let q=0;if(E){let Z=!1;if(he!==null){let Ee=he.texture.format;Z=x.has(Ee)}if(Z){let Ee=he.texture.type,Ne=p.has(Ee),Se=N.getClearColor(),Pe=N.getClearAlpha(),Oe=Se.r,Ye=Se.g,je=Se.b;Ne?(_[0]=Oe,_[1]=Ye,_[2]=je,_[3]=Pe,B.clearBufferuiv(B.COLOR,0,_)):(M[0]=Oe,M[1]=Ye,M[2]=je,M[3]=Pe,B.clearBufferiv(B.COLOR,0,M))}else q|=B.COLOR_BUFFER_BIT}k&&(q|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&B.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),X=E},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),N.dispose(),be.dispose(),se.dispose(),Xe.dispose(),Ge.dispose(),C.dispose(),pe.dispose(),Y.dispose(),ye.dispose(),Be.dispose(),le.dispose(),me.dispose(),me.removeEventListener("sessionstart",Tc),me.removeEventListener("sessionend",Ac),yi.stop()};function ze(E){E.preventDefault(),Yl("WebGLRenderer: Context Lost."),G=!0}function Je(){Yl("WebGLRenderer: Context Restored."),G=!1;let E=It.autoReset,k=ve.enabled,j=ve.autoUpdate,q=ve.needsUpdate,Z=ve.type;$e(),It.autoReset=E,ve.enabled=k,ve.autoUpdate=j,ve.needsUpdate=q,ve.type=Z}function Ae(E){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ct(E){let k=E.target;k.removeEventListener("dispose",ct),Nt(k)}function Nt(E){ti(E),Ge.remove(E)}function ti(E){let k=Ge.get(E).programs;k!==void 0&&(k.forEach(function(j){le.releaseProgram(j)}),E.isShaderMaterial&&le.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,j,q,Z,Ee){k===null&&(k=De);let Ne=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Se=af(E,k,j,q,Z);we.setMaterial(q,Ne);let Pe=j.index,Oe=1;if(q.wireframe===!0){if(Pe=Y.getWireframeAttribute(j),Pe===void 0)return;Oe=2}let Ye=j.drawRange,je=j.attributes.position,Ue=Ye.start*Oe,et=(Ye.start+Ye.count)*Oe;Ee!==null&&(Ue=Math.max(Ue,Ee.start*Oe),et=Math.min(et,(Ee.start+Ee.count)*Oe)),Pe!==null?(Ue=Math.max(Ue,0),et=Math.min(et,Pe.count)):je!=null&&(Ue=Math.max(Ue,0),et=Math.min(et,je.count));let wt=et-Ue;if(wt<0||wt===1/0)return;ye.setup(Z,q,Se,j,Pe);let gt,pt=ne;if(Pe!==null&&(gt=S.get(Pe),pt=Me,pt.setIndex(gt)),Z.isMesh)q.wireframe===!0?(we.setLineWidth(q.wireframeLinewidth*ot()),pt.setMode(B.LINES)):pt.setMode(B.TRIANGLES);else if(Z.isLine){let Gt=q.linewidth;Gt===void 0&&(Gt=1),we.setLineWidth(Gt*ot()),Z.isLineSegments?pt.setMode(B.LINES):Z.isLineLoop?pt.setMode(B.LINE_LOOP):pt.setMode(B.LINE_STRIP)}else Z.isPoints?pt.setMode(B.POINTS):Z.isSprite&&pt.setMode(B.TRIANGLES);if(Z.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))pt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Gt=Z._multiDrawStarts,Fe=Z._multiDrawCounts,qt=Z._multiDrawCount,at=Pe?S.get(Pe).bytesPerElement:1,vi=Ge.get(q).currentProgram.getUniforms();for(let Ht=0;Ht<qt;Ht++)vi.setValue(B,"_gl_DrawID",Ht),pt.render(Gt[Ht]/at,Fe[Ht])}else if(Z.isInstancedMesh)pt.renderInstances(Ue,wt,Z.count);else if(j.isInstancedBufferGeometry){let Gt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Fe=Math.min(j.instanceCount,Gt);pt.renderInstances(Ue,wt,Fe)}else pt.render(Ue,wt)};function wc(E,k,j,q){X!==null&&E.isNodeMaterial&&X.setObject(q,E),Ce===!0&&oe.setState(E,j,!1),E.transparent===!0&&E.side===Rt&&E.forceSinglePass===!1?(E.side=Qt,E.needsUpdate=!0,bs(E,k,q),E.side=dn,E.needsUpdate=!0,bs(E,k,q),E.side=Rt):bs(E,k,q)}this.compile=function(E,k,j=null){j===null&&(j=E),X!==null&&X.renderStart(E,k,j),T=se.get(j),T.init(k),w.push(T),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),E!==j&&E.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),T.setupLights(),X!==null&&X.updateLights(T.state.lightsArray),Le=this.localClippingEnabled,Ce=oe.init(this.clippingPlanes,Le),Ce===!0&&oe.setGlobalState(this.clippingPlanes,k),X!==null&&ve.render(T.state.shadowsArray,j,k);let q=new Set;return E.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Ee=Z.material;if(Ee)if(Array.isArray(Ee))for(let Ne=0;Ne<Ee.length;Ne++){let Se=Ee[Ne];wc(Se,j,k,Z),q.add(Se)}else wc(Ee,j,k,Z),q.add(Ee)}),T=w.pop(),X!==null&&X.renderEnd(),q},this.compileAsync=function(E,k,j=null){let q=this.compile(E,k,j);return new Promise(Z=>{function Ee(){if(q.forEach(function(Ne){let Pe=Ge.get(Ne).currentProgram;(Pe===void 0||Pe.isReady())&&q.delete(Ne)}),q.size===0){Z(E);return}setTimeout(Ee,10)}ht.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Va=null;function rf(E){Va&&Va(E)}function Tc(){yi.stop()}function Ac(){yi.start()}let yi=new wu;yi.setAnimationLoop(rf),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(E){Va=E,me.setAnimationLoop(E),E===null?yi.stop():yi.start()},me.addEventListener("sessionstart",Tc),me.addEventListener("sessionend",Ac),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;X!==null&&X.renderStart(E,k);let j=me.enabled===!0&&me.isPresenting===!0,q=L!==null&&(he===null||j)&&L.begin(P,he);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(k),k=me.getCamera()),E.isScene===!0&&E.onBeforeRender(P,E,k,he),T=se.get(E,w.length),T.init(k),T.state.textureUnits=Xe.getTextureUnits(),w.push(T),ge.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?ke.setFromArrayCamera(k):ie.setFromProjectionMatrix(ge,hn,k.reversedDepth),Le=this.localClippingEnabled,Ce=oe.init(this.clippingPlanes,Le),R=be.get(E,g.length),R.init(),g.push(R),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let Ne=P.xr.getDepthSensingMesh();Ne!==null&&Wa(Ne,k,-1/0,P.sortObjects)}Wa(E,k,0,P.sortObjects),R.finish(),X!==null&&X.updateLights(T.state.lightsArray),P.sortObjects===!0&&R.sort(te,Te),it=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,it&&N.addToRenderList(R,E),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&oe.beginShadows();let Z=T.state.shadowsArray;if(ve.render(Z,E,k),Ce===!0&&oe.endShadows(),(q&&L.hasRenderPass())===!1){let Ne=R.opaque,Se=R.transmissive;if(T.setupLights(),k.isArrayCamera){let Pe=k.cameras;if(Se.length>0)for(let Oe=0,Ye=Pe.length;Oe<Ye;Oe++){let je=Pe[Oe];Cc(Ne,Se,E,je)}it&&N.render(E);for(let Oe=0,Ye=Pe.length;Oe<Ye;Oe++){let je=Pe[Oe];Rc(R,E,je,je.viewport)}}else Se.length>0&&Cc(Ne,Se,E,k),it&&N.render(E),Rc(R,E,k)}he!==null&&J===0&&(Xe.updateMultisampleRenderTarget(he),Xe.updateRenderTargetMipmap(he)),q&&L.end(P),E.isScene===!0&&E.onAfterRender(P,E,k),ye.resetDefaultState(),D=-1,v=null,w.pop(),w.length>0?(T=w[w.length-1],Xe.setTextureUnits(T.state.textureUnits),Ce===!0&&oe.setGlobalState(P.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?R=g[g.length-1]:R=null,X!==null&&X.renderEnd()};function Wa(E,k,j,q){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)j=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){let Ne=k.isArrayCamera?ke:ie;if(!E.frustumCulled||E.intersectsFrustum(Ne)){q&&de.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ge);let Se=pe.update(E),Pe=E.material;Pe.visible&&R.push(E,Se,Pe,j,de.z,null,k)}}else if(E.isMesh||E.isLine||E.isPoints){let Ne=k.isArrayCamera?ke:ie;if(!E.frustumCulled||E.intersectsFrustum(Ne)){let Se=pe.update(E),Pe=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),de.copy(E.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),de.copy(Se.boundingSphere.center)),de.applyMatrix4(E.matrixWorld).applyMatrix4(ge)),Array.isArray(Pe)){let Oe=Se.groups;for(let Ye=0,je=Oe.length;Ye<je;Ye++){let Ue=Oe[Ye],et=Pe[Ue.materialIndex];et&&et.visible&&R.push(E,Se,et,j,de.z,Ue,k)}}else Pe.visible&&R.push(E,Se,Pe,j,de.z,null,k)}}}let Ee=E.children;for(let Ne=0,Se=Ee.length;Ne<Se;Ne++)Wa(Ee[Ne],k,j,q)}function Rc(E,k,j,q){let{opaque:Z,transmissive:Ee,transparent:Ne}=E;T.setupLightsView(j),Ce===!0&&oe.setGlobalState(P.clippingPlanes,j),q&&we.viewport(A.copy(q)),Z.length>0&&Tr(Z,k,j),Ee.length>0&&Tr(Ee,k,j),Ne.length>0&&Tr(Ne,k,j),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Cc(E,k,j,q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[q.id]===void 0){let Ue=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[q.id]=new rn(1,1,{generateMipmaps:!0,type:Ue?En:tn,minFilter:$n,samples:Math.max(4,dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let Ee=T.state.transmissionRenderTarget[q.id],Ne=q.viewport||A;Ee.setSize(Ne.z*P.transmissionResolutionScale,Ne.w*P.transmissionResolutionScale);let Se=P.getRenderTarget(),Pe=P.getActiveCubeFace(),Oe=P.getActiveMipmapLevel();P.setRenderTarget(Ee),P.getClearColor(I),z=P.getClearAlpha(),z<1&&P.setClearColor(16777215,.5),P.clear(),it&&N.render(j);let Ye=P.toneMapping;P.toneMapping=Ln;let je=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),T.setupLightsView(q),Ce===!0&&oe.setGlobalState(P.clippingPlanes,q),Tr(E,j,q),Xe.updateMultisampleRenderTarget(Ee),Xe.updateRenderTargetMipmap(Ee),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let et=0,wt=k.length;et<wt;et++){let gt=k[et],{object:pt,geometry:Gt,material:Fe,group:qt}=gt;if(Fe.side===Rt&&pt.layers.test(q.layers)){let at=Fe.side;Fe.side=Qt,Fe.needsUpdate=!0,Ic(pt,j,q,Gt,Fe,qt),Fe.side=at,Fe.needsUpdate=!0,Ue=!0}}Ue===!0&&(Xe.updateMultisampleRenderTarget(Ee),Xe.updateRenderTargetMipmap(Ee))}P.setRenderTarget(Se,Pe,Oe),P.setClearColor(I,z),je!==void 0&&(q.viewport=je),P.toneMapping=Ye}function Tr(E,k,j){let q=k.isScene===!0?k.overrideMaterial:null;for(let Z=0,Ee=E.length;Z<Ee;Z++){let Ne=E[Z],{object:Se,geometry:Pe,group:Oe}=Ne,Ye=Ne.material;Ye.allowOverride===!0&&q!==null&&(Ye=q),Se.layers.test(j.layers)&&Ic(Se,k,j,Pe,Ye,Oe)}}function Ic(E,k,j,q,Z,Ee){X!==null&&Z.isNodeMaterial&&X.setObject(E,Z),E.onBeforeRender(P,k,j,q,Z,Ee),E.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Z.onBeforeRender(P,k,j,q,E,Ee),Z.transparent===!0&&Z.side===Rt&&Z.forceSinglePass===!1?(Z.side=Qt,Z.needsUpdate=!0,P.renderBufferDirect(j,k,q,Z,E,Ee),Z.side=dn,Z.needsUpdate=!0,P.renderBufferDirect(j,k,q,Z,E,Ee),Z.side=Rt):P.renderBufferDirect(j,k,q,Z,E,Ee),E.onAfterRender(P,k,j,q,Z,Ee)}function Pc(E){let k=0;for(let j of E)j.texture!==null&&k++;return k}function bs(E,k,j){k.isScene!==!0&&(k=De);let q=Ge.get(E),Z=T.state.lights,Ee=T.state.shadowsArray,Ne=Z.state.version,Se=le.getParameters(E,Z.state,Ee,k,j,T.state.lightProbeGridArray),Pe=le.getProgramCacheKey(Se),Oe=q.programs;q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,q.fog=k.fog;let Ye=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;q.envMap=C.get(E.envMap||q.environment,Ye),q.envMapRotation=q.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Oe===void 0&&(E.addEventListener("dispose",ct),Oe=new Map,q.programs=Oe,q.programVariants=new Map);let je=Oe.get(Pe);if(je!==void 0){if(q.currentProgram===je&&q.lightsStateVersion===Ne)return Dc(E,Se),je}else Se.uniforms=le.getUniforms(E),X!==null&&E.isNodeMaterial&&X.build(E,j,Se),E.onBeforeCompile(Se,P),je=le.acquireProgram(Se,Pe),Oe.set(Pe,je),q.uniforms=Se.uniforms;let Ue=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ue.clippingPlanes=oe.uniform),Dc(E,Se),q.needsLights=cf(E),q.lightsStateVersion=Ne,q.needsLights&&(Ue.ambientLightColor.value=Z.state.ambient,Ue.lightProbe.value=Z.state.probe,Ue.sunLights.value=Z.state.sun,Ue.sunLightShadows.value=Z.state.sunShadow,Ue.directionalLights.value=Z.state.directional,Ue.directionalLightShadows.value=Z.state.directionalShadow,Ue.spotLights.value=Z.state.spot,Ue.spotLightShadows.value=Z.state.spotShadow,Ue.rectAreaLights.value=Z.state.rectArea,Ue.ltc_1.value=Z.state.rectAreaLTC1,Ue.ltc_2.value=Z.state.rectAreaLTC2,Ue.pointLights.value=Z.state.point,Ue.pointLightShadows.value=Z.state.pointShadow,Ue.hemisphereLights.value=Z.state.hemi,Ue.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ue.sunShadowCascade.value=Z.state.sunShadowCascade,Ue.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ue.spotLightMatrix.value=Z.state.spotLightMatrix,Ue.spotLightMap.value=Z.state.spotLightMap,Ue.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=Pc(T.state.lightProbeGridArray),q.currentProgram=je,q.uniformsList=null,je}function of(E,k,j,q,Z){let Ee=Ge.get(E),Ne=Ee.currentProgram.id+","+q+","+Z,Se=Ee.programVariants.get(Ne);return Se===void 0?(Se=bs(E,k,j),Ee.programVariants.set(Ne,Se)):(Ee.currentProgram=Se,Ee.uniformsList=null,Ee.outputColorSpace=q,Ee.toneMapping=Z),Se}function Lc(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=gs.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function Dc(E,k){let j=Ge.get(E);j.outputColorSpace=k.outputColorSpace,j.batching=k.batching,j.batchingColor=k.batchingColor,j.instancing=k.instancing,j.instancingColor=k.instancingColor,j.instancingMorph=k.instancingMorph,j.skinning=k.skinning,j.morphTargets=k.morphTargets,j.morphNormals=k.morphNormals,j.morphColors=k.morphColors,j.morphTargetsCount=k.morphTargetsCount,j.numClippingPlanes=k.numClippingPlanes,j.numIntersection=k.numClipIntersection,j.vertexAlphas=k.vertexAlphas,j.vertexTangents=k.vertexTangents,j.toneMapping=k.toneMapping}function af(E,k,j,q,Z){k.isScene!==!0&&(k=De),Xe.resetTextureUnits();let Ee=k.fog,Ne=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?k.environment:null,Se=he===null?P.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:tt.workingColorSpace,Pe=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Oe=C.get(q.envMap||Ne,Pe),Ye=q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,je=!!j.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ue=!!j.morphAttributes.position,et=!!j.morphAttributes.normal,wt=!!j.morphAttributes.color,gt=Ln;q.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(gt=P.toneMapping);let pt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Gt=pt!==void 0?pt.length:0,Fe=Ge.get(q),qt=T.state.lights;if(Ce===!0&&(Le===!0||E!==v)){let bt=E===v&&q.id===D;oe.setState(q,E,bt)}let at=!1,vi=!1;q.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==qt.state.version||Z.isBatchedMesh&&Fe.batching===!1||!Z.isBatchedMesh&&Fe.batching===!0||Z.isBatchedMesh&&Fe.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Fe.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Fe.instancing===!1||!Z.isInstancedMesh&&Fe.instancing===!0||Z.isSkinnedMesh&&Fe.skinning===!1||!Z.isSkinnedMesh&&Fe.skinning===!0||Z.isInstancedMesh&&Fe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Fe.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Fe.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Fe.instancingMorph===!1&&Z.morphTexture!==null||Fe.envMap!==Oe||q.fog===!0&&Fe.fog!==Ee||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==oe.numPlanes||Fe.numIntersection!==oe.numIntersection)||Fe.vertexAlphas!==Ye||Fe.vertexTangents!==je||Fe.morphTargets!==Ue||Fe.morphNormals!==et||Fe.morphColors!==wt||Fe.morphTargetsCount!==Gt||Fe.numLightProbeGrids!==Pc(T.state.lightProbeGridArray)?at=!0:(Fe.outputColorSpace!==Se||Fe.toneMapping!==gt)&&(vi=!0):(at=!0,Fe.__version=q.version);let Ht=Fe.currentProgram;(at===!0||vi===!0)&&(Ht=vi===!0?of(q,k,Z,Se,gt):bs(q,k,Z),X&&q.isNodeMaterial&&X.onUpdateProgram(q,Ht,Fe));let Ar=!1,ni=!1,Mi=!1,rt=Ht.getUniforms(),zt=Fe.uniforms;if(we.useProgram(Ht.program)&&(Ar=!0,ni=!0,Mi=!0),q.id!==D&&(D=q.id,ni=!0),Ar||v!==E){we.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),rt.setValue(B,"projectionMatrix",E.projectionMatrix),rt.setValue(B,"viewMatrix",E.matrixWorldInverse);let Ut=rt.map.cameraPosition;Ut!==void 0&&Ut.setValue(B,ce.setFromMatrixPosition(E.matrixWorld)),dt.logarithmicDepthBuffer&&rt.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&rt.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,ni=!0,Mi=!0)}if(Fe.needsLights&&(qt.state.sunShadowMap.length>0&&rt.setValue(B,"sunShadowMap",qt.state.sunShadowMap,Xe),qt.state.directionalShadowMap.length>0&&rt.setValue(B,"directionalShadowMap",qt.state.directionalShadowMap,Xe),qt.state.spotShadowMap.length>0&&rt.setValue(B,"spotShadowMap",qt.state.spotShadowMap,Xe),qt.state.pointShadowMap.length>0&&rt.setValue(B,"pointShadowMap",qt.state.pointShadowMap,Xe)),Z.isSkinnedMesh){rt.setOptional(B,Z,"bindMatrix"),rt.setOptional(B,Z,"bindMatrixInverse");let bt=Z.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),rt.setValue(B,"boneTexture",bt.boneTexture,Xe))}Z.isBatchedMesh&&(rt.setOptional(B,Z,"batchingTexture"),rt.setValue(B,"batchingTexture",Z._matricesTexture,Xe),rt.setOptional(B,Z,"batchingIdTexture"),rt.setValue(B,"batchingIdTexture",Z._indirectTexture,Xe),rt.setOptional(B,Z,"batchingColorTexture"),Z._colorsTexture!==null&&rt.setValue(B,"batchingColorTexture",Z._colorsTexture,Xe));let gn=j.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&ae.update(Z,j,Ht),(ni||Fe.receiveShadow!==Z.receiveShadow)&&(Fe.receiveShadow=Z.receiveShadow,rt.setValue(B,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&k.environment!==null&&(zt.envMapIntensity.value=k.environmentIntensity),zt.dfgLUT!==void 0&&(zt.dfgLUT.value=f2()),ni){if(rt.setValue(B,"toneMappingExposure",P.toneMappingExposure),Fe.needsLights&&lf(zt,Mi),Ee&&q.fog===!0&&_e.refreshFogUniforms(zt,Ee),_e.refreshMaterialUniforms(zt,q,V,Q,T.state.transmissionRenderTarget[E.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let bt=y,Ut=0;for(let zn of T.state.lightProbeGridArray)zn.texture!==null&&(bt.textures[Ut]=zn.texture,bt.min[Ut]=zn.boundingBox.min,bt.max[Ut]=zn.boundingBox.max,bt.resolution[Ut]=zn.resolution,Ut++);for(let zn in bt)bt[zn].length=Ut;zt.probesSH.value=bt.textures,zt.probesMin.value=bt.min,zt.probesMax.value=bt.max,zt.probesResolution.value=bt.resolution}gs.upload(B,Lc(Fe),zt,Xe)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(gs.upload(B,Lc(Fe),zt,Xe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&rt.setValue(B,"center",Z.center),rt.setValue(B,"modelViewMatrix",Z.modelViewMatrix),rt.setValue(B,"normalMatrix",Z.normalMatrix),rt.setValue(B,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let bt=q.uniformsGroups;for(let Ut=0,zn=bt.length;Ut<zn;Ut++){let Uc=bt[Ut];Be.update(Uc,Ht),Be.bind(Uc,Ht)}}return Ht}function lf(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.sunLights.needsUpdate=k,E.sunLightShadows.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function cf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return he},this.setRenderTargetTextures=function(E,k,j){let q=Ge.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ge.get(E.texture).__webglTexture=k,Ge.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:j,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){let j=Ge.get(E);j.__webglFramebuffer=k,j.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,j=0){he=E,ee=k,J=j;let q=null,Z=!1,Ee=!1;if(E){let Se=Ge.get(E);if(Se.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(B.FRAMEBUFFER,Se.__webglFramebuffer),A.copy(E.viewport),U.copy(E.scissor),F=E.scissorTest,we.viewport(A),we.scissor(U),we.setScissorTest(F),D=-1;return}else if(Se.__webglFramebuffer===void 0)Xe.setupRenderTarget(E);else if(Se.__hasExternalTextures)Xe.rebindTextures(E,Ge.get(E.texture).__webglTexture,Ge.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ye=E.depthTexture;if(Se.__boundDepthTexture!==Ye){if(Ye!==null&&Ge.has(Ye)&&(E.width!==Ye.image.width||E.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(E)}}let Pe=E.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Ee=!0);let Oe=Ge.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Oe[k])?q=Oe[k][j]:q=Oe[k],Z=!0):E.samples>0&&Xe.useMultisampledRTT(E)===!1?q=Ge.get(E).__webglMultisampledFramebuffer:Array.isArray(Oe)?q=Oe[j]:q=Oe,A.copy(E.viewport),U.copy(E.scissor),F=E.scissorTest}else A.copy(re).multiplyScalar(V).floor(),U.copy(ue).multiplyScalar(V).floor(),F=fe;if(j!==0&&(q=$),we.bindFramebuffer(B.FRAMEBUFFER,q)&&we.drawBuffers(E,q),we.viewport(A),we.scissor(U),we.setScissorTest(F),Z){let Se=Ge.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,Se.__webglTexture,j)}else if(Ee){let Se=k;for(let Pe=0;Pe<E.textures.length;Pe++){let Oe=Ge.get(E.textures[Pe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Pe,Oe.__webglTexture,j,Se)}}else if(E!==null&&j!==0){let Se=Ge.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Se.__webglTexture,j)}D=-1};function Nc(E){let k=Ge.get(E);return(k.__readFormat!==E.format||k.__readType!==E.type)&&(k.__readFormat=E.format,k.__readType=E.type,k.__formatReadable=dt.textureFormatReadable(E.format),k.__typeReadable=dt.textureTypeReadable(E.type)),k}this.readRenderTargetPixels=function(E,k,j,q,Z,Ee,Ne,Se=0){if(!(E&&E.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Ge.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ne!==void 0&&(Pe=Pe[Ne],Array.isArray(Pe)&&(Pe=Pe[0])),Pe){we.bindFramebuffer(B.FRAMEBUFFER,Pe);try{let Oe=E.textures[Se],Ye=Oe.format,je=Oe.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Se);let Ue=Nc(Oe);if(Ue.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ue.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-q&&j>=0&&j<=E.height-Z&&B.readPixels(k,j,q,Z,xe.convert(Ye),xe.convert(je),Ee)}finally{let Oe=he!==null?Ge.get(he).__webglFramebuffer:null;we.bindFramebuffer(B.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(E,k,j,q,Z,Ee,Ne,Se=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Ge.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ne!==void 0&&(Pe=Pe[Ne],Array.isArray(Pe)&&(Pe=Pe[0])),Pe)if(k>=0&&k<=E.width-q&&j>=0&&j<=E.height-Z){we.bindFramebuffer(B.FRAMEBUFFER,Pe);let Oe=E.textures[Se],Ye=Oe.format,je=Oe.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Se);let Ue=Nc(Oe);if(Ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,et),B.bufferData(B.PIXEL_PACK_BUFFER,Ee.byteLength,B.STREAM_READ),B.readPixels(k,j,q,Z,xe.convert(Ye),xe.convert(je),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let wt=he!==null?Ge.get(he).__webglFramebuffer:null;we.bindFramebuffer(B.FRAMEBUFFER,wt);let gt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await qh(B,gt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,et),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ee),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(et),B.deleteSync(gt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,j=0){let q=Math.pow(2,-j),Z=Math.floor(E.image.width*q),Ee=Math.floor(E.image.height*q),Ne=k!==null?k.x:0,Se=k!==null?k.y:0;Xe.setTexture2D(E,0),B.copyTexSubImage2D(B.TEXTURE_2D,j,0,0,Ne,Se,Z,Ee),we.unbindTexture()},this.copyTextureToTexture=function(E,k,j=null,q=null,Z=0,Ee=0){let Ne,Se,Pe,Oe,Ye,je,Ue,et,wt,gt=E.isCompressedTexture?E.mipmaps[Ee]:E.image;if(j!==null)Ne=j.max.x-j.min.x,Se=j.max.y-j.min.y,Pe=j.isBox3?j.max.z-j.min.z:1,Oe=j.min.x,Ye=j.min.y,je=j.isBox3?j.min.z:0;else{let rt=Math.pow(2,-Z);Ne=Math.floor(gt.width*rt),Se=Math.floor(gt.height*rt),E.isDataArrayTexture?Pe=gt.depth:E.isData3DTexture?Pe=Math.floor(gt.depth*rt):Pe=1,Oe=0,Ye=0,je=0}q!==null?(Ue=q.x,et=q.y,wt=q.z):(Ue=0,et=0,wt=0);let pt=xe.convert(k.format),Gt=xe.convert(k.type),Fe;k.isData3DTexture?(Xe.setTexture3D(k,0),Fe=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Xe.setTexture2DArray(k,0),Fe=B.TEXTURE_2D_ARRAY):(Xe.setTexture2D(k,0),Fe=B.TEXTURE_2D),we.activeTexture(B.TEXTURE0),we.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),we.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),we.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let qt=we.getParameter(B.UNPACK_ROW_LENGTH),at=we.getParameter(B.UNPACK_IMAGE_HEIGHT),vi=we.getParameter(B.UNPACK_SKIP_PIXELS),Ht=we.getParameter(B.UNPACK_SKIP_ROWS),Ar=we.getParameter(B.UNPACK_SKIP_IMAGES);we.pixelStorei(B.UNPACK_ROW_LENGTH,gt.width),we.pixelStorei(B.UNPACK_IMAGE_HEIGHT,gt.height),we.pixelStorei(B.UNPACK_SKIP_PIXELS,Oe),we.pixelStorei(B.UNPACK_SKIP_ROWS,Ye),we.pixelStorei(B.UNPACK_SKIP_IMAGES,je);let ni=E.isDataArrayTexture||E.isData3DTexture,Mi=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){let rt=Ge.get(E),zt=Ge.get(k),gn=Ge.get(rt.__renderTarget),bt=Ge.get(zt.__renderTarget);we.bindFramebuffer(B.READ_FRAMEBUFFER,gn.__webglFramebuffer),we.bindFramebuffer(B.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Ut=0;Ut<Pe;Ut++)ni&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ge.get(E).__webglTexture,Z,je+Ut),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ge.get(k).__webglTexture,Ee,wt+Ut)),B.blitFramebuffer(Oe,Ye,Oe+Ne,Ye+Se,Ue,et,Ue+Ne,et+Se,B.DEPTH_BUFFER_BIT,B.NEAREST);we.bindFramebuffer(B.READ_FRAMEBUFFER,null),we.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Z!==0||E.isRenderTargetTexture||Ge.has(E)){let rt=Ge.get(E),zt=Ge.get(k);we.bindFramebuffer(B.READ_FRAMEBUFFER,O),we.bindFramebuffer(B.DRAW_FRAMEBUFFER,K);for(let gn=0;gn<Pe;gn++)ni?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,rt.__webglTexture,Z,je+gn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,rt.__webglTexture,Z),Mi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,zt.__webglTexture,Ee,wt+gn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,zt.__webglTexture,Ee),Z!==0?B.blitFramebuffer(Oe,Ye,Oe+Ne,Ye+Se,Ue,et,Ue+Ne,et+Se,B.COLOR_BUFFER_BIT,B.NEAREST):Mi?B.copyTexSubImage3D(Fe,Ee,Ue,et,wt+gn,Oe,Ye,Ne,Se):B.copyTexSubImage2D(Fe,Ee,Ue,et,Oe,Ye,Ne,Se);we.bindFramebuffer(B.READ_FRAMEBUFFER,null),we.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Mi?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(Fe,Ee,Ue,et,wt,Ne,Se,Pe,pt,Gt,gt.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(Fe,Ee,Ue,et,wt,Ne,Se,Pe,pt,gt.data):B.texSubImage3D(Fe,Ee,Ue,et,wt,Ne,Se,Pe,pt,Gt,gt):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ee,Ue,et,Ne,Se,pt,Gt,gt.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ee,Ue,et,gt.width,gt.height,pt,gt.data):B.texSubImage2D(B.TEXTURE_2D,Ee,Ue,et,Ne,Se,pt,Gt,gt);we.pixelStorei(B.UNPACK_ROW_LENGTH,qt),we.pixelStorei(B.UNPACK_IMAGE_HEIGHT,at),we.pixelStorei(B.UNPACK_SKIP_PIXELS,vi),we.pixelStorei(B.UNPACK_SKIP_ROWS,Ht),we.pixelStorei(B.UNPACK_SKIP_IMAGES,Ar),Ee===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&B.generateMipmap(Fe),we.unbindTexture()},this.initRenderTarget=function(E){Ge.get(E).__webglFramebuffer===void 0&&Xe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Xe.setTextureCube(E,0):E.isData3DTexture?Xe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Xe.setTexture2DArray(E,0):Xe.setTexture2D(E,0),we.unbindTexture()},this.resetState=function(){ee=0,J=0,he=null,we.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};function Fu(i,e,{gatePoint:t,boxAt:n,campusLetters:s,gateYaw:r}){for(let d of[-5.4,5.4])n(d,2.6,3.2,1.05,6.4,1.05,15263967),n(d,.18,.15,1.25,.3,1.25,12567481);n(0,2.8,5.62,12.3,1.18,6.4,15263967);for(let d=-5;d<=5;d+=1)n(d,2.8,5,.06,.08,6.1,13224381);for(let d=0;d<=5.8;d+=.9)n(0,d,5,11.6,.08,.06,13224381);for(let d=0;d<3;d++){let m=6.24+d*3.1;n(0,2.8,m+.22,12.3,.44,6.4,15263967),n(0,2.8,m+2.77,12.3,.65,6.4,15263967),n(0,2.8,m+1.47,12,2.05,6.1,4216677);for(let b=-5.7;b<=5.8;b+=.95)n(b,-.29,m+1.47,.095,2.15,.22,11977147),n(b,5.89,m+1.47,.095,2.15,.22,11977147)}n(0,2.8,15.65,13,.22,7.1,6910829);let h=(d,m,b)=>{let x=t(-17+7.1*m*Math.cos(d),5.5+4.9*m*Math.sin(d));return[x[0],b,x[1]]};for(let d=0;d<48;d++){let m=d*Math.PI/24,b=(d+1)*Math.PI/24;for(let x=0;x<5;x++){let p=.16+x*3.12;if(i.face([h(m,1,p),h(b,1,p),h(b,1,p+.6),h(m,1,p+.6)],15263967),i.face([h(m,.96,p+.6),h(b,.96,p+.6),h(b,.96,p+2.7),h(m,.96,p+2.7)],4216677),i.face([h(m,1,p+2.7),h(b,1,p+2.7),h(b,1,p+3.12),h(m,1,p+3.12)],15263967),x>0)for(let _=.9;_<2.6;_+=.32)i.face([h(m,1,p+_),h(b,1,p+_),h(b,1,p+_+.045),h(m,1,p+_+.045)],11977147)}}n(13.8,4.6,7.75,16,15.2,8.5,15263967);for(let d=1;d<=4;d++){let m=d*3.1+.6;n(13.8,.25,m+1.05,15.1,1.85,.18,4216677);for(let b=6.5;b<21.5;b+=1.15)n(b,.1,m+1.05,.12,1.95,.24,11977147)}n(-8.2,2.6,.65,2.4,1.3,4,13094598),n(-8.2,2.6,2.12,2.25,1.65,3.8,4216677),n(-8.2,2.6,3.1,2.55,.2,4.1,15263967);for(let d of[-1,1]){n(d*4.85,2.3,.32,.09,.12,3.8,10631218),n(d*4.85,2.3,1.75,.09,.1,3.8,10631218);for(let m=.5;m<4.2;m+=.25)n(d*4.85,m,1.04,.045,1.55,.045,10631218)}let f=t(0,-.46);s(e,"\u660E\u9053\u9AD8\u7D1A\u4E2D\u5B78",f[0],5.66,f[1],r,8.5,1.16,"#a23832");for(let[d,m]of[[9.1,"\u660E\u9053\u4E2D\u5B78"],[17.8,"\u63A2\u7D22\u660E\u9053"]]){let b=document.createElement("canvas");b.width=256,b.height=1024;let x=b.getContext("2d"),p=x.createLinearGradient(0,0,0,1024);p.addColorStop(0,"#194c86"),p.addColorStop(.65,"#327db1"),p.addColorStop(1,"#e8bd55"),x.fillStyle=p,x.fillRect(0,0,256,1024),x.fillStyle="#fff1b5",x.textAlign="center",x.font='bold 96px "Microsoft JhengHei",sans-serif',[...m].forEach((R,T)=>x.fillText(R,128,180+T*175));let _=new In(b);_.colorSpace=yt;let M=new vt(new on(1.75,8.3),new un({map:_})),y=t(d,-.04);M.position.set(y[0],9.6,y[1]),M.rotation.y=r,e.add(M)}n(-13,-2.1,.19,5,.24,2.2,8689245);let u=t(-13,-3.15);s(e,"\u660E\u9053\u4E2D\u5B78",u[0],.87,u[1],r,4.2,.95,"#f0eee2")}var Ie={anchor:[24.11073,120.63434],bounds:[[-179.4,-166.2],[501.2,794.8]],exit:[6.3,59],gate:[176,424.8],roads:[{n:"\u9EBB\u5712\u6771\u4E8C\u8857",t:"residential",w:5.8,p:[[-179.4,677.5],[-170.6,675.4],[-115.3,660]]},{n:"\u9EBB\u5712\u6771\u8857",t:"residential",w:5.8,p:[[-118.1,557.5],[-115.3,660],[-114.2,713.8],[-112.5,794.8]]},{n:"\u9EBB\u5712\u6771\u4E8C\u8857",t:"residential",w:5.8,p:[[-167.5,794.8],[-170.6,675.4]]},{n:"\u8208\u7965\u8857",t:"residential",w:5.8,p:[[386.8,325.6],[370.3,270.5],[347.5,194.5],[336.4,159.3]]},{n:"\u4FE1\u7FA9\u8857",t:"residential",w:5.8,p:[[501.2,672.8],[487.5,678.6],[451.8,693.5],[440.6,698.7],[411.5,707.2],[372.6,717.1],[302.6,724.1],[270.9,725.2],[233.4,733.5],[223.3,735.9],[198.5,736.7],[171.7,732.3],[150,728.1],[128.6,721],[111.9,712.1],[96.2,699.8],[71.6,666.7],[40,627.4],[16.3,590.8],[3.4,568],[-4.4,540],[-10.6,511.5],[-14,496.1]]},{n:"\u9577\u6625\u8857",t:"residential",w:5.8,p:[[501.2,135.9],[479.5,144.3],[406.8,171.7],[347.5,194.5],[300.7,212.7],[260.4,226.7],[235.2,236.7],[172.7,261.2],[101.6,289.7],[69.9,297.4],[44.3,301.1],[-21.6,304.6]]},{n:"\u4FE1\u7FA9\u8857214\u5DF7",t:"service",w:3.8,p:[[356.8,651.8],[372.6,717.1],[378.4,767.7],[380.5,790.9],[380.9,794.8]]},{n:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5",t:"primary",w:12,p:[[501.2,287.7],[491.9,290.9],[480.4,294.7],[459.8,301.5],[438.6,308.5],[420.8,313.8],[386.8,325.6]]},{n:"\u6953\u6A39\u7B2C\u4E8C\u6A4B",t:"residential",w:5.8,p:[[25.1,-160],[19,-166.2]]},{n:"\u5EFA\u570B\u8DEF",t:"secondary",w:9,p:[[41.8,-41.9],[52.2,-48.7],[155.8,-118.4],[226.9,-166.2]]},{n:"\u8208\u7965\u8857",t:"residential",w:5.8,p:[[390.5,337.7],[410.3,405],[424,460.1],[436.5,517.7],[453.1,576.5],[465.1,615.8],[487.5,678.6]]},{n:"\u4FE1\u7FA9\u8857247\u5DF7",t:"service",w:3.8,p:[[302.6,724.1],[302.3,772.1],[303,794.8]]},{n:"\u81EA\u5F37\u8857",t:"residential",w:5.8,p:[[13.8,73.4],[41,103.9],[66.1,134],[91.9,163.8],[117.4,195.2],[125.8,201.2],[153.3,210],[168.8,209.5],[189.6,206.3],[241.4,180.2]]},{n:"\u660E\u79AE\u8857",t:"residential",w:5.8,p:[[260.4,226.7],[241.4,180.2],[236.4,166.4],[214.8,114.8]]},{n:"\u8208\u7965\u8857167\u5DF7",t:"residential",w:5.8,p:[[322.3,121.1],[273,146.6],[236.4,166.4]]},{n:"\u9577\u6625\u8857",t:"residential",w:5.8,p:[[-21.6,304.6],[-147,273.6],[-179.4,264.8]]},{n:"\u9577\u6625\u8857277\u5DF7",t:"service",w:3.8,p:[[433.1,244.7],[406.8,171.7]]},{n:"\u4FE1\u7FA9\u8857309\u5DF7",t:"residential",w:5.8,p:[[135.3,794.8],[138.5,781.6],[143.7,760.5],[150,728.1]]},{n:"\u4FE1\u7FA9\u8857381\u5DF7",t:"service",w:3.8,p:[[-87.6,609.8],[-74.8,604.2],[-39.5,586.7],[3.4,568]]},{n:"\u4FE1\u7FA9\u8857359\u5DF7",t:"service",w:3.8,p:[[-52,690.2],[-2.4,656.1],[40,627.4]]},{n:"\u4E2D\u83EF\u8DEF231\u5DF7",t:"service",w:3.8,p:[[501.2,-62.8],[489.3,-84.1],[472.9,-114.9],[471.6,-117],[450.2,-153]]},{n:"\u8208\u7965\u885769\u5DF7",t:"service",w:3.8,p:[[281.2,451],[314.6,439],[410.3,405]]},{n:"\u8208\u7965\u885741\u5DF7",t:"service",w:3.8,p:[[334.8,501.3],[335,523.4],[330.1,544.3],[331.5,549.9],[336.1,551.7],[436.5,517.7]]},{n:"\u8208\u7965\u885756\u5DF7",t:"service",w:3.8,p:[[424,460.1],[444.7,452.9],[501.2,433]]},{n:"\u8208\u83EF\u8857",t:"residential",w:5.8,p:[[13.8,73.4],[-3.9,84],[-23.4,99.2],[-52.7,122.4],[-60.2,131.4],[-65.7,140.5],[-73.9,159.1],[-89.7,192.3]]},{n:"\u81EA\u7ACB\u8857",t:"residential",w:5.8,p:[[-3.3,228.7],[-45.4,211],[-89.7,192.3],[-127,174.1],[-139.8,171],[-148.8,172],[-156.8,179.4],[-162.1,186.7],[-179.4,210.5]]},{n:"\u4E2D\u83EF\u8DEF",t:"residential",w:5.8,p:[[241.6,-8.4],[300.6,-52.7],[377.9,-109.3],[450.2,-153],[485.2,-166.2]]},{n:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5",t:"primary",w:12,p:[[-179.4,592],[-118.1,557.5],[-106.4,550.4],[-14,496.1]]},{n:"\u4FE1\u7FA9\u8857247\u5DF79\u5F04",t:"service",w:3.8,p:[[302.3,772.1],[343.8,770.7]]},{n:"\u8208\u5B78\u8857",t:"residential",w:5.8,p:[[459.3,779.8],[501.2,768.3]]},{n:"",t:"service",w:3.8,p:[[-23.9,439.8],[-32.9,438.2],[-40.6,434.8],[-48.4,430.1],[-56.8,423.4],[-62.9,412.6],[-64.2,396.4]]},{n:"",t:"service",w:3.8,p:[[167.5,401.5],[171.7,413.3],[176,424.8],[175.6,434.6]]},{n:"\u9577\u6625\u8857373\u5DF7",t:"service",w:3.8,p:[[172.7,261.2],[190.4,319.8],[187.4,328.7],[143.5,343.3],[72.8,366.2]]},{n:"",t:"service",w:3.8,p:[[173.9,454.3],[166.3,474.9],[157.6,488.6],[155.5,497.7],[156.5,515.6]]},{n:"\u8208\u7965\u8857188\u5DF7",t:"service",w:3.8,p:[[435,-6.9],[351.8,32.7],[288.1,63.4]]},{n:"\u81EA\u6CBB\u8857",t:"residential",w:5.8,p:[[22.2,180.4],[-8.4,156.6],[-52.7,122.4],[-56.2,119.9],[-77.1,84.9]]},{n:"\u8208\u7965\u885720\u5DF7",t:"residential",w:5.8,p:[[465.1,615.8],[501.2,600.3]]},{n:"\u4FE1\u7FA9\u8857309\u5DF716\u5F04",t:"service",w:3.8,p:[[83.3,789.9],[103.2,794.8]]},{n:"\u4FE1\u7FA9\u8857279\u5DF76\u5F04",t:"service",w:3.8,p:[[221.2,773.8],[143.7,760.5]]},{n:"\u660E\u5FB7\u8857",t:"residential",w:5.8,p:[[288.1,63.4],[214.8,114.8],[186.1,133.1],[117.4,195.2],[92.7,218.5],[47.2,261.4],[40.6,280.3],[44.3,301.1],[48,314.1],[60.2,359.5],[67.1,365.2],[72.8,366.2]]},{n:"\u4FE1\u7FA9\u8857279\u5DF7",t:"residential",w:5.8,p:[[223.3,735.9],[224.3,750.4],[221.2,773.8],[220,791.5],[219.7,793.1],[219.4,794.8]]},{n:"\u8208\u5FB7\u8857",t:"service",w:3.8,p:[[435,-6.9],[415.9,-43.8],[377.9,-109.3],[348.7,-155.1]]},{n:"\u4E2D\u83EF\u8DEF203\u5DF72\u5F04",t:"service",w:3.8,p:[[471.6,-117],[501.2,-128.1]]},{n:"\u4E2D\u83EF\u8DEF423\u5DF7",t:"service",w:3.8,p:[[229.9,68.9],[198.4,26.9]]},{n:"\u8208\u5FB7\u885762\u5DF7",t:"service",w:3.8,p:[[365.4,-166.2],[348.7,-155.1]]},{n:"\u4E2D\u83EF\u8DEF376\u5DF7",t:"service",w:3.8,p:[[300.6,-52.7],[273.9,-86.9]]},{n:"\u4E2D\u83EF\u8DEF385\u5DF7",t:"service",w:3.8,p:[[351.8,32.7],[327.4,-8.1],[300.6,-52.7]]},{n:"\u4E2D\u83EF\u8DEF612\u5DF7",t:"service",w:3.8,p:[[-28.4,377.2],[-61.9,378.5],[-153.6,389.1]]},{n:"\u9577\u6625\u8857316\u5DF7",t:"service",w:3.8,p:[[273,146.6],[300.7,212.7]]},{n:"",t:"service",w:3.8,p:[[-67.4,336.7],[-67.1,364.7]]},{n:"\u4E2D\u83EF\u8DEF590\u5DF7",t:"service",w:3.8,p:[[-28.3,365],[-67.1,364.7]]},{n:"\u4E2D\u83EF\u8DEF474\u5DF7",t:"service",w:3.8,p:[[71.2,36.7],[93,72.1],[112.5,96.6]]},{n:"\u81EA\u5F37\u885716\u5DF7",t:"service",w:3.8,p:[[192.6,84.3],[174.7,98],[91.9,163.8]]},{n:"\u4E2D\u83EF\u8DEF454\u5DF7",t:"service",w:3.8,p:[[149,67.7],[121.7,35]]},{n:"",t:"service",w:3.8,p:[[-152.3,206.8],[-147,273.6]]},{n:"\u9577\u6625\u8857583\u5DF7",t:"service",w:3.8,p:[[-179.4,325.1],[-162.1,345.1],[-158.4,348.9]]},{n:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5369\u5DF7",t:"service",w:3.8,p:[[501.2,313.9],[496.7,302]]},{n:"",t:"service",w:3.8,p:[[143.5,343.3],[161.5,394.9],[167.5,401.5]]},{n:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5495\u5DF7",t:"service",w:3.8,p:[[308.7,475.7],[211,474.6],[209.2,400]]},{n:"\u5EFA\u570B\u8DEF",t:"secondary",w:9,p:[[201.4,-166.2],[191.2,-159.4],[147.8,-130.4],[33.4,-53.8]]},{n:"\u7CBE\u8AA0\u5357\u8DEF",t:"residential",w:5.8,p:[[-28.5,-166.2],[-42,-151.2],[-50.9,-140.9]]},{n:"\u8208\u7965\u885790\u5DF7",t:"service",w:3.8,p:[[501.2,222.2],[472.5,230.4],[467.3,232.3],[433.1,244.7],[370.3,270.5]]},{n:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5",t:"primary",w:12,p:[[390.5,337.7],[420.6,327.1],[496.7,302],[501.2,300.5]]},{n:"\u9577\u6625\u8857347\u5DF7",t:"service",w:3.8,p:[[266.7,306.8],[261,297.3],[235.2,236.7]]},{n:"\u8208\u7965\u8857",t:"residential",w:5.8,p:[[336.4,159.3],[322.3,121.1],[288.1,63.4],[272.2,37.4],[251.4,5.4],[241.6,-8.4]]},{n:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5",t:"primary",w:12,p:[[-15.1,486.4],[-98.4,532.3],[-106.3,537.2],[-179.4,577.4]]},{n:"\u4FE1\u7FA9\u8857",t:"residential",w:5.8,p:[[-14,496.1],[-15.1,486.4]]},{n:"\u4FE1\u7FA9\u8857337\u5DF7",t:"service",w:3.8,p:[[-55.8,714],[8.2,730],[26.1,735.5],[41.2,736],[49.8,733.3],[76.3,739.3],[93.1,702.5],[96.2,699.8]]},{n:"\u4FE1\u7FA9\u8857309\u5DF710\u5F04",t:"service",w:3.8,p:[[76.3,739.3],[143.7,760.5]]},{n:"",t:"service",w:3.8,p:[[49.8,733.3],[48.2,725.1],[49.2,714.9],[54.1,709]]},{n:"",t:"footway",w:2,p:[[71.7,652.4],[55.3,664.1]]},{n:"\u4FE1\u7FA9\u8857164\u5DF7",t:"residential",w:5.8,p:[[494.9,496],[501.2,511.5]]},{n:"\u4FE1\u7FA9\u8857164\u5DF7",t:"residential",w:5.8,p:[[501.2,559.4],[499.8,560.1]]},{n:"",t:"service",w:3.8,p:[[444.7,452.9],[454.2,478.7],[501.2,462.9]]},{n:"",t:"service",w:3.8,p:[[316.1,418.1],[261.2,432.8],[234.1,432.8]]},{n:"",t:"service",w:3.8,p:[[316.6,403.8],[350.8,394.6]]},{n:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5445\u5DF7",t:"service",w:3.8,p:[[319,361.8],[316.6,403.8],[316.1,418.1],[314.6,439],[311.8,465.2],[308.7,475.7]]},{n:"",t:"service",w:3.8,p:[[501.2,727.4],[451.4,739.7]]},{n:"",t:"service",w:3.8,p:[[320.9,660.7],[356.8,651.8]]},{n:"\u4FE1\u7FA9\u8857247\u5DF712\u5F04",t:"service",w:3.8,p:[[302.3,772.1],[273.3,772.8]]},{n:"\u4FE1\u7FA9\u8857279\u5DF713\u5F04",t:"service",w:3.8,p:[[220,791.5],[258.9,793.7]]},{n:"",t:"service",w:3.8,p:[[440.6,698.7],[448.5,725.4],[451.4,739.7],[455.3,760.1],[459.3,779.8],[462.2,794.8]]},{n:"\u4FE1\u7FA9\u8857381\u5DF79\u5F04",t:"service",w:3.8,p:[[-2.4,656.1],[-39.5,586.7]]},{n:"\u4E2D\u83EF\u8DEF294\u5DF7",t:"unclassified",w:5.5,p:[[450.2,-153],[443.1,-166.2]]},{n:"\u8208\u83EF\u885764\u5DF7",t:"service",w:3.8,p:[[71.2,36.7],[51.6,1.6],[94.5,-24.3]]},{n:"\u5927\u5FE0\u5357\u8857",t:"residential",w:5.8,p:[[-179.4,38.9],[-173.9,36.2],[-151.3,24.1],[-132.1,11.3],[-114.1,-2.3],[-101.8,-13.7],[-81.2,-34.1],[-64.1,-54.8],[25.1,-160],[31.4,-166.2]]},{n:"\u8208\u7965\u885787\u5DF723\u5F04",t:"service",w:3.8,p:[[314.1,350.9],[312.6,324.4],[303.5,295.4]]},{n:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5420\u5DF7",t:"service",w:3.8,p:[[266.7,306.8],[258.6,307.7],[254.1,330.1],[266.2,367.7]]},{n:"",t:"service",w:3.8,p:[[261,297.3],[223.4,309.9]]},{n:"\u9577\u6625\u8857317\u5DF7",t:"service",w:3.8,p:[[329.4,285.1],[300.7,212.7]]},{n:"",t:"service",w:3.8,p:[[472.5,230.4],[491.9,290.9]]},{n:"\u9577\u6625\u8857227\u5DF7",t:"service",w:3.8,p:[[479.5,144.3],[501.2,203.8]]},{n:"\u4FE1\u7FA9\u8857381\u5DF727\u5F04",t:"service",w:3.8,p:[[-74.8,604.2],[-52,690.2],[-55.8,714]]},{n:"",t:"service",w:3.8,p:[[425.8,654.6],[427.4,666.8],[451.8,693.5]]},{n:"",t:"service",w:3.8,p:[[-94.8,463],[-104.3,502.1],[-115,523]]},{n:"\u4E2D\u83EF\u8DEF612\u5DF730\u5F04",t:"service",w:3.8,p:[[-153.6,389.1],[-155.6,352.2],[-158.4,348.9]]},{n:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5638\u5DF7",t:"service",w:3.8,p:[[-106.3,537.2],[-115,523],[-123.6,507.3],[-108.1,433.5],[-108.2,415.8],[-152.6,398],[-153.6,389.1]]},{n:"\u9577\u6625\u8857545\u5DF7",t:"service",w:3.8,p:[[-147,273.6],[-143.2,317.1],[-145.6,327.5],[-158.4,348.9]]},{n:"\u8208\u83EF\u8857123\u5DF7",t:"service",w:3.8,p:[[-17.2,120.3],[5.6,97.5],[-3.9,84]]},{n:"\u81EA\u5F37\u885777\u5DF7",t:"service",w:3.8,p:[[41,103.9],[20.4,122.2],[2,141.6],[-8.4,156.6]]},{n:"\u81EA\u7ACB\u885710\u5DF7",t:"service",w:3.8,p:[[-29,172.3],[-45.4,211]]},{n:"",t:"footway",w:2,p:[[-154.6,158.9],[-146.4,138.1]]},{n:"",t:"service",w:3.8,p:[[-104.5,101.6],[-77.1,84.9],[-68.1,79.5]]},{n:"\u8208\u83EF\u8857131\u5DF7",t:"service",w:3.8,p:[[-73.9,159.1],[-54.2,168.6]]},{n:"\u81EA\u7ACB\u885748\u5DF7",t:"service",w:3.8,p:[[-127,174.1],[-119.6,155.2],[-101,120.9]]},{n:"",t:"service",w:3.8,p:[[-146.4,138.1],[-119.6,155.2]]},{n:"\u9577\u6625\u8857598\u5DF7",t:"service",w:3.8,p:[[-179.4,168.5],[-154.6,158.9],[-148.8,172]]},{n:"\u81EA\u5F37\u885759\u5DF7",t:"service",w:3.8,p:[[91.9,163.8],[65.5,191],[24.7,234.8],[20.4,238.8],[-3.3,228.7]]},{n:"\u660E\u5FB7\u885749\u5DF7",t:"service",w:3.8,p:[[114.2,242.1],[92.7,218.5]]},{n:"",t:"service",w:3.8,p:[[149,67.7],[174.7,98]]},{n:"\u81EA\u5F37\u885729\u5DF7",t:"service",w:3.8,p:[[-107.3,229.8],[-89.7,192.3]]},{n:"\u8208\u83EF\u885728\u5DF7",t:"service",w:3.8,p:[[163.3,-25.1],[140.2,-3.3]]},{n:"\u8208\u83EF\u885734\u5DF7",t:"service",w:3.8,p:[[103.5,-37.9],[131.2,-.7]]},{n:"\u8208\u83EF\u8857146\u5DF7",t:"service",w:3.8,p:[[-23.4,99.2],[-38.1,70.6]]},{n:"\u9577\u6625\u8857337\u5DF7",t:"service",w:3.8,p:[[288.3,301.2],[260.4,226.7]]},{n:"\u8208\u7965\u885787\u5DF7",t:"service",w:3.8,p:[[370.3,270.5],[329.4,285.1],[303.5,295.4],[288.3,301.2],[277.2,305.7],[271.5,306.6],[266.7,306.8]]},{n:"\u4E2D\u83EF\u8DEF203\u5DF720\u5F04",t:"service",w:3.8,p:[[501.2,-88.5],[489.3,-84.1]]},{n:"\u4E2D\u83EF\u8DEF231\u5DF74\u5F04",t:"service",w:3.8,p:[[444.6,-99.2],[472.9,-114.9]]},{n:"",t:"service",w:3.8,p:[[348.7,-155.1],[345.2,-163.5],[343.5,-166.2]]},{n:"\u4E2D\u83EF\u8DEF294\u5DF713\u5F04",t:"service",w:3.8,p:[[401.5,-166.2],[405.7,-159.5]]},{n:"\u8208\u5FB7\u885737\u5DF7",t:"service",w:3.8,p:[[348.7,-155.1],[292.3,-119.2]]},{n:"",t:"service",w:3.8,p:[[382.7,-61.7],[395.9,-32.2]]},{n:"\u8208\u5FB7\u88577\u5DF7",t:"service",w:3.8,p:[[365.2,-14.3],[395.9,-32.2],[415.9,-43.8]]},{n:"\u4E2D\u83EF\u8DEF385\u5DF712\u5F04",t:"service",w:3.8,p:[[288.4,17.1],[327.4,-8.1]]},{n:"\u4E2D\u83EF\u8DEF376\u5DF71\u5F04",t:"service",w:3.8,p:[[244.4,-66.4],[273.9,-86.9]]},{n:"\u4E2D\u83EF\u8DEF231\u5DF712\u5F04",t:"service",w:3.8,p:[[501.2,-40.2],[435,-6.9]]},{n:"",t:"service",w:3.8,p:[[458.5,207.3],[467.3,232.3]]},{n:"",t:"service",w:3.8,p:[[480.4,294.7],[470.3,263.1],[448.6,269.3],[459.8,301.5]]},{n:"\u8208\u7965\u885730\u5DF7",t:"service",w:3.8,p:[[499.8,560.1],[453.1,576.5]]},{n:"\u4FE1\u7FA9\u8857164\u5DF7",t:"service",w:3.8,p:[[501.2,562.8],[499.8,560.1]]},{n:"\u8208\u7965\u885742\u5DF7",t:"service",w:3.8,p:[[436.5,517.7],[494.9,496],[501.2,493.9]]},{n:"\u8208\u7965\u885755\u5DF7",t:"service",w:3.8,p:[[365.1,482.2],[424,460.1]]},{n:"\u8208\u7965\u885770\u5DF7",t:"service",w:3.8,p:[[410.3,405],[501.2,374.6]]},{n:"\u8208\u7965\u885719\u5DF739\u5F04",t:"service",w:3.8,p:[[356.8,651.8],[419.9,636.6]]},{n:"",t:"service",w:3.8,p:[[317.8,625.2],[348.9,615.1]]},{n:"",t:"service",w:3.8,p:[[348.9,615.1],[339.3,592.3]]},{n:"",t:"service",w:3.8,p:[[389.6,597.3],[383.4,578.1]]},{n:"\u8208\u7965\u885719\u5DF77\u5F04",t:"service",w:3.8,p:[[427.6,612.8],[418.1,616],[411.7,590]]},{n:"\u8208\u7965\u885719\u5DF7",t:"service",w:3.8,p:[[453.1,576.5],[411.7,590],[389.6,597.3],[354.5,609.9],[350,612.1],[348.9,615.1],[356.8,651.8]]},{n:"\u4FE1\u7FA9\u8857193\u5DF76\u5F04",t:"service",w:3.8,p:[[378.4,767.7],[455.3,760.1]]},{n:"",t:"service",w:3.8,p:[[138.5,781.6],[219.7,793.1]]},{n:"",t:"footway",w:2,p:[[-114.2,713.8],[-90.9,714.1],[-90.2,709.4],[-68.3,710.9],[-55.8,714]]},{n:"\u4FE1\u7FA9\u8857221\u5DF78\u5F04",t:"service",w:3.8,p:[[343.8,770.7],[378.4,767.7]]},{n:"\u4FE1\u7FA9\u8857247\u5DF711\u5F04",t:"service",w:3.8,p:[[311.6,794.8],[380.5,790.9]]},{n:"\u4FE1\u7FA9\u8857279\u5DF77\u5F04",t:"service",w:3.8,p:[[268.9,775.2],[221.2,773.8]]},{n:"",t:"service",w:3.8,p:[[93,72.1],[64.2,94.7]]},{n:"\u7CBE\u8AA0\u5357\u8DEF",t:"residential",w:5.8,p:[[-58.2,-132.3],[-59.3,-131],[-73.9,-113.9],[-89.6,-92.6],[-114.4,-63.3],[-124.9,-52.5],[-136.2,-42.1],[-148.6,-31.8],[-170.7,-16.4],[-179.4,-11.1]]},{n:"\u7CBE\u8AA0\u5357\u8DEF",t:"residential",w:5.8,p:[[-50.9,-140.9],[-58.2,-132.3]]},{n:"",t:"service",w:3.8,p:[[175.6,434.6],[173.9,454.3]]},{n:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5",t:"primary",w:12,p:[[171.7,413.3],[209.2,400],[319,361.8],[347.8,352.1],[390.5,337.7]]},{n:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5",t:"primary",w:12,p:[[-14,496.1],[31.6,471.7],[67,454.7],[111.3,435.3],[140.2,424.5],[171.7,413.3]]},{n:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5",t:"primary",w:12,p:[[167.5,401.5],[108.4,423.3],[27.6,462.4],[-15.1,486.4]]},{n:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5",t:"primary",w:12,p:[[386.8,325.6],[314.1,350.9],[266.2,367.7],[229.7,380.4],[167.5,401.5]]},{n:"\u8208\u7965\u8857",t:"residential",w:5.8,p:[[390.5,337.7],[386.8,325.6]]},{n:"\u4E2D\u83EF\u8DEF",t:"residential",w:5.8,p:[[180,41.6],[198.4,26.9],[241.6,-8.4]]},{n:"\u4E2D\u83EF\u8DEF",t:"residential",w:5.8,p:[[-15.1,486.4],[-23.9,439.8],[-27.6,407.4],[-28.4,377.2],[-28.3,365],[-27.6,339.6],[-21.6,304.6],[-14.9,265.9],[-9.5,246.7],[-3.3,228.7],[4.2,207.9],[22.2,180.4],[38.1,161.3],[50.3,147],[66.1,134],[100.5,105.2],[112.5,96.6],[149,67.7],[180,41.6]]},{n:"\u8208\u83EF\u8857",t:"residential",w:5.8,p:[[180,41.6],[144.1,-2.7],[140.2,-3.3],[135.8,-2.6],[131.2,-.7],[71.2,36.7],[13.8,73.4]]},{n:"\u5EFA\u570B\u8DEF",t:"secondary",w:9,p:[[-18.7,-1.3],[-4.6,-10.7],[41.8,-41.9]]},{n:"\u5EFA\u570B\u8DEF",t:"secondary",w:9,p:[[-179.4,94.2],[-154.1,82.2],[-110.7,59.8],[-18.7,-1.3]]},{n:"\u5EFA\u570B\u8DEF",t:"secondary",w:9,p:[[-24.5,-15.1],[-67.5,14.4],[-97,33.9],[-145.7,61.1],[-179.4,77.7]]},{n:"\u5EFA\u570B\u8DEF",t:"secondary",w:9,p:[[33.4,-53.8],[-12.3,-23.7],[-24.5,-15.1]]}],buildings:[{n:"",h:9.149999999999999,school:!1,p:[[-124.2,-111.6],[-121.9,-98.5],[-134.1,-96.3],[-136.5,-109.5]]},{n:"",h:9.149999999999999,school:!1,p:[[-165.5,-71.9],[-146.6,-36.7],[-166.9,-25.7],[-185.8,-60.9]]},{n:"",h:6.1,school:!1,p:[[40.6,512.7],[48.4,528.6],[39.9,532.8],[41.3,535.6],[21.4,545.5],[12.1,526.7]]},{n:"",h:34.65,school:!1,p:[[53.1,472.5],[63,492.7],[40.7,503.6],[36.7,495.4],[22.1,502.6],[26.6,511.6],[7.5,521],[-2.8,499.8]]},{n:"\u65B0\u5E79\u7DDA\u5927\u6A13",h:9.149999999999999,school:!1,p:[[-46.3,445],[-43.1,444.8],[-33.2,452],[-30.8,452.1],[-26.6,474.6],[-29,481.1],[-48.2,492.5],[-57.7,472.2],[-47.6,466.2],[-43.7,473.1],[-39.3,471.8],[-39,468.4],[-42,467.6]]},{n:"",h:6.1,school:!1,p:[[243.3,169.5],[272.2,157.4],[287.3,193.4],[270.1,200.6],[267.9,195.4],[256.2,200.2]]},{n:"\u98A8\u96E8\u64CD\u5834",h:13,school:!0,p:[[361.6,154.8],[397.8,140.4],[406,160.8],[369.7,175.3],[365.4,164.7]]},{n:"",h:13,school:!0,p:[[402.2,22],[497.4,-15.1],[501.8,-3.6],[406.7,33.4]]},{n:"",h:13,school:!0,p:[[420.5,105.6],[431.2,101.7],[432.1,105.4],[519.1,72.4],[517.8,68.9],[527.8,65.2],[538.9,95.5],[528.3,99.5],[521.7,83.5],[436,115.6],[442.6,131.6],[433.4,135.3]]},{n:"\u660E\u9060\u5927\u6A13",h:35.75,school:!0,p:[[293.9,682.6],[278.1,712.4],[273.7,710.5],[271.8,713.5],[262.8,709.1],[259.7,713.8],[250.1,708.8],[268,676.4],[281,683.1],[281.9,680.8]]},{n:"\u660E\u8B39\u5927\u6A13",h:19.5,school:!0,p:[[305.6,656.3],[294.5,680],[273.7,669.9],[285.6,644.8],[285.6,638.6],[284.5,634.3],[291.2,633.6],[290.5,621.6],[296.1,621.3],[296,616.7],[308.8,616.4],[309.2,628.5],[310.8,628.5],[310.7,642.9],[309.4,648.3]]},{n:"\u660E\u502B\u5802",h:9.75,school:!0,p:[[316.4,542],[261.5,535.8],[257.7,569.6],[322,576.8],[327,532.5],[317.6,531.5]]},{n:"\u660E\u8861\u5927\u6A13",h:19.5,school:!0,p:[[47.9,698.3],[66.8,683.7],[44.3,657.2],[-27.8,685.8],[-21.4,701.6],[31.6,679.7]]},{n:"",h:6.1,school:!1,p:[[-16.7,754.4],[55.3,773.3],[50.7,790.8],[-21.3,771.9]]},{n:"\u4E2D\u6B63\u53F0",h:13,school:!0,p:[[183.3,704.9],[157.8,702.4],[156.2,718.7],[181.7,721.2]]},{n:"\u8F38\u667A\u5927\u6A13",h:16.25,school:!0,p:[[108.6,491],[108.3,451.4],[150.6,434.8],[161.6,434.6],[161.7,454.5],[151.9,464.2],[125.1,464.6],[125.1,497.3],[118.7,497.5],[118.4,490.9]]},{n:"",h:13,school:!0,p:[[125.2,520.9],[210.7,517.7],[210.3,514.2],[237.1,514],[237.2,517.5],[237.5,528.8],[237.5,530.8],[190.8,532.4],[187.5,534.9],[187.5,538.2],[175.7,539],[175.1,533],[146.6,533.9],[146.8,538.2],[139.1,538.6],[139,534.7],[110,535.5],[108,498.9],[124.5,498.5]]},{n:"\u8821\u6D77\u6A13",h:16.25,school:!0,p:[[208.5,493.3],[208.2,502.5],[208.1,506.1],[208,507],[331.1,509.8],[331.1,490.4],[307.2,489.6],[307,494.9]]},{n:"\u660E\u8AA0\u6A13",h:16.25,school:!0,p:[[237.2,517.5],[237.5,528.8],[330.2,528.8],[330.1,516.2],[287.2,516.8],[287.1,514.4],[276.7,514.4],[276.7,517.1]]},{n:"\u660E\u9053\u6A13",h:16.25,school:!0,p:[[203.9,430.3],[203.8,497.1],[208.2,502.5],[208.1,506.1],[204.7,506.7],[202.8,508.7],[200.7,513],[195.6,510.7],[191.5,511.1],[188.7,511.4],[184.3,510.3],[181.2,510.3],[177.2,511.1],[173.5,508.2],[172.9,503.1],[174.5,496.2],[177.5,492.4],[181.2,490.5],[184.6,489.5],[188,489.1],[188.4,484.5],[186.8,481.2],[185.7,474.4],[186.4,471.1],[185.1,467.2],[184.4,464.7],[186.2,462],[186.8,458.8],[186.7,454.1],[187.2,449],[189.3,440.2],[192.4,434.7],[196.2,431.2],[200.3,429.7]]},{n:"",h:13,school:!0,p:[[161.6,434.6],[175.6,434.6],[192.4,434.7],[189.3,440.2],[187.2,449],[186.7,454.1],[173.9,454.3],[161.7,454.5]]},{n:"",h:13,school:!0,p:[[98.5,520.4],[78.7,520.4],[78.7,560],[98.5,560]]},{n:"\u5F18\u9053\u5927\u6A13",h:16.25,school:!0,p:[[26,566.9],[76.4,565],[76.9,583.2],[82.5,583.3],[83.6,603.5],[77.4,603.4],[78.1,620.7],[54.4,621.4],[53.9,609.9],[43.8,597.9],[42.8,589],[31.2,589.3],[31.1,585.5],[26.8,585.4]]},{n:"",h:37.8,school:!1,p:[[304.2,-95.1],[296.3,-106.1],[312.9,-118.1],[320.9,-107.1]]},{n:"",h:37.8,school:!1,p:[[365.3,-109.4],[315,-75.9],[308.2,-86.1],[347.9,-112.6],[336.1,-130.5],[346.7,-137.5]]},{n:"",h:9.149999999999999,school:!1,p:[[431.6,-82.3],[414.8,-71.4],[401.7,-91.7],[418.5,-102.6]]},{n:"",h:15.25,school:!1,p:[[429.6,-47.3],[417.2,-66.5],[435.9,-78.6],[448.3,-59.3]]},{n:"",h:6.1,school:!1,p:[[319.4,-46.2],[340.7,-13.2],[353.9,-21.8],[340.5,-42.6],[334.5,-38.8],[331.2,-43.9],[342.3,-51.1],[337.8,-58.1]]},{n:"",h:12.2,school:!1,p:[[133.6,362.8],[96.5,376.2],[92.8,366.2],[129.9,352.7]]},{n:"",h:6.1,school:!1,p:[[95.1,396.4],[90.3,384.1],[124.4,370.9],[129.2,383.1]]},{n:"\u5BF6\u6797\u5BFA",h:15.25,school:!1,p:[[-93.7,683.2],[-76.5,684.3],[-75.6,679],[-68.1,678.8],[-69.1,707.2],[-96,706.3],[-95.9,702.9],[-93.6,702.5]]},{n:"\u9662\u8F44\u5E02",h:40.949999999999996,school:!1,p:[[-85,551.6],[-62.3,538.4],[-54.2,552.6],[-64.8,558.7],[-63.2,561.5],[-67.1,563.8],[-61.5,573.5],[-67.4,576.9],[-66.4,578.6],[-72.7,582.2],[-73.7,582.8],[-77.9,585.3],[-81.9,578.3],[-89.3,582.6],[-94.7,573.1],[-100.8,576.6],[-107.7,564.7],[-93.3,556.3],[-82.5,575],[-74.3,570.2]]},{n:"",h:6.3,school:!1,p:[[14.3,77.9],[36.5,104.6],[24.2,114.9],[2,88.2]]},{n:"",h:6.3,school:!1,p:[[19.8,75.9],[22.5,79],[35.7,67.8],[33.1,64.6]]},{n:"",h:9.45,school:!1,p:[[22.5,79.1],[47.7,108.9],[62.9,96],[37.7,66.2]]},{n:"",h:6.3,school:!1,p:[[52,50.8],[61.1,65.9],[57.5,68],[56.4,66],[44.3,73.3],[36.4,60.1]]},{n:"",h:12.6,school:!1,p:[[190.1,1.9],[207.2,-12.3],[218.3,1],[183.2,30.2],[180.3,31.5],[177.4,30.1],[170.7,22.1],[192.1,4.3]]},{n:"",h:12.6,school:!1,p:[[449.3,705.7],[451.3,718.1],[455.2,717.9],[474.6,712.5],[512.2,695.3],[505.1,679.3],[453.5,700.7],[450,702.9],[449.5,704.2]]},{n:"",h:9.45,school:!1,p:[[441.8,668.4],[448.9,686.5],[473.4,676.9],[475.5,674.7],[476.6,672.5],[476.9,670.2],[475.3,666],[455.6,615.9],[439,622.4],[446.5,641.5],[443.8,642.5],[452.4,664.3]]},{n:"",h:6.3,school:!1,p:[[-57.8,658],[-44.6,654.4],[-47.9,642.1],[-45.6,641.5],[-51.9,617.9],[-67.4,622.1]]},{n:"",h:6.3,school:!1,p:[[9.6,618.7],[19.6,634.1],[-1.4,647.8],[-11.5,632.4]]},{n:"",h:6.3,school:!1,p:[[-57.9,665.1],[-47.9,679.9],[-6.6,651.7],[-16,638],[-19.7,640.5],[-18.8,641.9],[-28.3,648.4],[-30.6,645],[-33.5,647],[-34.9,645],[-38.9,647.7],[-35.3,653],[-42.3,657.8],[-43.9,655.5],[-50.2,659.8],[-51.9,657.3],[-57.2,658.7],[-57.2,661],[-55.5,663.5]]},{n:"",h:9.149999999999999,school:!1,p:[[257.8,-132.4],[280.4,-147.8],[288.8,-135.5],[266.2,-120]]},{n:"",h:15.25,school:!1,p:[[241.6,-118.6],[250.1,-106.2],[242,-100.6],[246.2,-92.6],[228.6,-87.6],[226.8,-90.2],[224.1,-88.4],[215.6,-100.8]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-175.2,657.3],[-167.6,655.2],[-163.9,668.6],[-171.5,670.7]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-160.8,677.6],[-154.1,675.8],[-150.9,687.4],[-157.5,689.3]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-158.8,656.8],[-151.8,654.9],[-149.1,664.4],[-156.1,666.4]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-153.6,675.6],[-146.5,673.7],[-143,686.4],[-150,688.4]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-142.9,652.8],[-137.3,651.2],[-134.7,660.4],[-140.4,662]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-138.7,671.5],[-131.3,669.4],[-127.7,682.3],[-135.1,684.4]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-134.9,650.3],[-127.5,648.3],[-124.9,657.7],[-132.3,659.8]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-122.2,582.9],[-122,590],[-133.5,590.3],[-133.7,583.2]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-101.9,590.1],[-101.7,597.4],[-112.2,597.7],[-112.4,590.3]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-122,590.9],[-121.8,597.6],[-133.8,598],[-133.9,591.2]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-99.8,598.8],[-99.6,605],[-112,605.3],[-112.2,599.1]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-121.8,599],[-121.6,605.9],[-132.7,606.2],[-132.9,599.3]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-99.7,607.2],[-99.5,614.5],[-111.7,614.8],[-111.9,607.5]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-121.5,607.9],[-121.3,615],[-133,615.3],[-133.2,608.2]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-102.7,616.6],[-102.5,623.9],[-111.5,624.2],[-111.7,616.9]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-121.3,616.6],[-121.1,625],[-134.9,625.3],[-135.1,617]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-97,625.4],[-96.9,631.9],[-111.3,632.3],[-111.4,625.7]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-121,625.9],[-120.8,632.7],[-130,632.9],[-130.2,626.1]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-99.3,632.5],[-99.2,639.6],[-111,639.9],[-111.2,632.8]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-101.8,641.1],[-101.6,649],[-110.8,649.2],[-111,641.4]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-97.1,650.1],[-96.9,656.6],[-110.6,656.9],[-110.8,650.5]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-98.9,657.6],[-98.8,664.1],[-110.4,664.4],[-110.5,657.9]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-98.9,666.5],[-98.7,673.9],[-110.2,674.2],[-110.4,666.8]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-97.1,675.8],[-97,682.6],[-110,682.8],[-110.2,676.1]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-99.9,690.4],[-99.8,696.8],[-109.7,697],[-109.9,690.6]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-119.5,690],[-119.3,698],[-129.5,698.2],[-129.6,690.2]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-119.3,699],[-119.2,705],[-130.2,705.3],[-130.3,699.2]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-119.1,707.1],[-119,715.3],[-132.3,715.6],[-132.5,707.4]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-99,722.2],[-98.8,730],[-109.1,730.2],[-109.2,722.4]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-118.8,722.4],[-118.6,730.6],[-128.7,730.8],[-128.9,722.6]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-96.6,730.4],[-96.5,737.7],[-108.9,737.9],[-109,730.6]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-118.6,731],[-118.5,738],[-132.7,738.3],[-132.8,731.3]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-96.7,746.8],[-96.5,753.7],[-108.6,754],[-108.7,747.1]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-118.3,746.8],[-118.1,754.7],[-128.5,754.9],[-128.7,747]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-96.5,754.9],[-96.3,763.1],[-108.4,763.3],[-108.5,755.1]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-118.1,755.6],[-118,763.2],[-132.2,763.5],[-132.4,755.9]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-95.9,763.9],[-95.7,771.4],[-108.2,771.7],[-108.3,764.1]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-117.9,765.1],[-117.8,771.1],[-126.9,771.3],[-127.1,765.2]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-97.3,773],[-97.1,779.3],[-108,779.5],[-108.2,773.2]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-117.8,773.2],[-117.6,780],[-127.6,780.2],[-127.7,773.4]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-94.9,781.5],[-94.7,787.4],[-107.8,787.6],[-108,781.8]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-117.6,782],[-117.4,787.9],[-127.7,788.1],[-127.8,782.2]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-162.7,794.1],[-162.9,787.2],[-150.1,786.9],[-149.9,793.8]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-162.9,786],[-163.1,779.8],[-150.4,779.5],[-150.2,785.7]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-163.2,776.9],[-163.3,771],[-152.3,770.7],[-152.2,776.6]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-163.4,769.1],[-163.6,760.8],[-154,760.6],[-153.7,768.8]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-163.8,753.1],[-164,745.8],[-150.5,745.5],[-150.3,752.8]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-164,744.5],[-164.2,738],[-154.4,737.7],[-154.2,744.3]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-164.2,737.2],[-164.4,729],[-153.4,728.7],[-153.2,736.9]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-164.6,719.9],[-164.8,713.5],[-150.1,713.1],[-150,719.5]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-165,706.4],[-165.2,698.2],[-150.7,697.8],[-150.5,706]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-165.2,697.7],[-165.4,690.9],[-155.5,690.6],[-155.3,697.5]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[369.6,320.4],[367.6,313.8],[377.4,310.9],[379.4,317.5]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[388.6,315],[386.5,307.8],[398.9,304.1],[401,311.3]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[364.4,313.7],[362.5,307.3],[375.2,303.5],[377.1,309.9]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[386.4,307.4],[384.3,300.5],[397.5,296.5],[399.6,303.5]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[362,305.1],[360.1,298.7],[372.6,295],[374.5,301.4]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[383.7,298.6],[381.8,292.3],[395.1,288.3],[397,294.6]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[360,297.2],[358.1,290.8],[370.3,287.2],[372.2,293.5]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[381.5,291.2],[379.3,284],[388.8,281.1],[391,288.4]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[356.8,290.2],[354.4,282.1],[367.6,278.2],[370,286.2]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[379.2,283.5],[376.8,275.4],[387.5,272.1],[390,280.3]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[350.8,265],[348.9,258.6],[360.6,255],[362.6,261.5]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[371.8,258.9],[369.8,252.1],[383.3,248],[385.4,254.9]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[350.7,255.2],[349,249.5],[358.2,246.7],[359.9,252.5]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[369.3,250.5],[367.1,243.2],[378.6,239.8],[380.8,247.1]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[343.9,247.5],[342.3,241.9],[355.5,237.9],[357.2,243.5]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[366.6,241.6],[364.5,234.3],[378.6,230.1],[380.7,237.4]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[340.9,240.3],[338.6,232.7],[352.7,228.5],[355,236.1]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[364,232.9],[362,226.2],[373.8,222.7],[375.8,229.3]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[361.9,225.8],[359.8,218.8],[373.4,214.7],[375.5,221.7]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[340.8,223.5],[338.9,217.1],[348.4,214.2],[350.3,220.6]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[359.7,218.3],[357.5,211],[366.7,208.2],[368.9,215.5]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[335.6,216.6],[333.3,208.9],[345.7,205.2],[348,212.8]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[357.2,210.2],[354.9,202.4],[367.5,198.6],[369.8,206.4]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[330.8,189.5],[329,183.9],[338.2,181],[340,186.6]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[347.2,177.5],[345.1,171],[356.9,167.3],[358.9,173.8]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[324.9,175.6],[322.4,167.8],[333,164.4],[335.4,172.2]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[344.4,168.6],[342.4,162.3],[353.6,158.8],[355.6,165]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[498.8,668.6],[492.5,671.3],[487.8,660.1],[494.1,657.5]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[436.9,714.7],[429.4,716.9],[426.7,707.8],[434.2,705.6]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[430.9,696.5],[424.6,698.4],[420.8,685.3],[427.1,683.5]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[423.3,698.8],[417.6,700.4],[414.6,690.2],[420.3,688.5]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[420.1,719.4],[413.8,721.2],[411.2,712.3],[417.5,710.5]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[414.8,701.2],[408.4,703.1],[404.8,690.5],[411.2,688.6]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[413.3,725.9],[407.3,727.4],[403.9,714.1],[409.9,712.6]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[404.1,725.1],[398.4,726.6],[395.8,716.2],[401.4,714.7]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[399.3,705.4],[393.2,706.9],[389.7,693.1],[395.8,691.5]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[397.3,729],[391.3,730.5],[388.2,718.1],[394.1,716.6]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[391.6,707.3],[385.9,708.8],[383.1,697.9],[388.9,696.5]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[384.7,709.1],[379,710.5],[376.7,701.1],[382.4,699.7]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[366.1,733.3],[359.8,733.9],[358.8,723.3],[365,722.7]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[364.5,713.1],[357.4,713.8],[356.1,700.7],[363.2,700]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[359,736.2],[352.9,736.8],[351.6,724],[357.8,723.4]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[352.2,733.9],[344.9,734.6],[343.9,724.8],[351.2,724.1]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[350,714.5],[343.2,715.2],[341.9,702.2],[348.7,701.6]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[342.7,715.3],[335.1,716],[333.6,701.2],[341.2,700.4]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[280.2,742.6],[272.4,742.8],[271.9,730],[279.7,729.7]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[268.1,744.3],[261.1,745.8],[258.2,732.9],[265.3,731.4]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[252.6,744.7],[244.6,746.5],[242.4,736.4],[250.4,734.7]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[243.9,750.7],[237.5,752.1],[234.5,738.2],[240.8,736.8]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[218.1,755.6],[210.4,755.8],[210,741.1],[217.6,740.9]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[209.2,752],[201.3,752.3],[201,741.4],[208.9,741.2]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[197.6,752.2],[191.4,751.2],[193.1,740.7],[199.3,741.7]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[188.9,754.4],[182,753.3],[184.3,739.2],[191.2,740.4]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[180.8,750.5],[172.9,749.2],[174.8,737.7],[182.7,739]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[169.9,750.2],[163.8,749],[166.3,736.1],[172.4,737.3]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[163.2,744.8],[155.6,743.3],[157.3,734.4],[164.9,735.9]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[3.2,599.8],[-.2,593.8],[9.4,588.4],[12.8,594.4]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-1.5,593.5],[-5.3,586.8],[5.2,580.9],[9,587.6]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-13.1,566.5],[-15,559.9],[-4.6,557],[-2.8,563.7]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-17.4,559.3],[-19.2,553],[-6.7,549.5],[-5,555.8]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-18.8,551.9],[-20.7,545.2],[-8.9,541.9],[-7,548.6]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-17.8,543.3],[-19.5,535.6],[-10.7,533.6],[-9,541.4]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-21.9,535.5],[-23.7,527.4],[-12.6,525],[-10.8,533]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-1.7,529.9],[-2.9,524.1],[6.2,522.1],[7.4,527.9]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-23.6,527],[-24.9,520.8],[-14,518.4],[-12.7,524.6]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[500.9,155.6],[493.5,158.4],[488.7,145.9],[496,143.1]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[475.6,164.1],[468.5,166.8],[464.2,155.2],[471.2,152.5]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[466,167],[460.4,169.1],[456.2,158.2],[461.9,156.1]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[459.2,146.8],[452.2,149.5],[448.3,139.2],[455.3,136.6]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[459.2,169.1],[452.1,171.8],[448.2,161.2],[455.2,158.6]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[451.2,149.8],[445.4,152],[441.4,141.4],[447.2,139.2]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[444.4,152.4],[438.6,154.6],[434.8,144.5],[440.6,142.3]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[444.2,175.3],[437.5,177.8],[433.4,166.8],[440,164.3]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[437,155.2],[429.7,158],[425.8,147.8],[433.1,145]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[435.8,178.1],[429.9,180.3],[425.9,169.6],[431.8,167.4]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[428.7,158.3],[422.1,160.8],[418.4,150.9],[425,148.4]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[428.9,180],[423,182.3],[419.2,172.2],[425.1,169.9]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[405.5,187.3],[398.4,190],[395.1,181.4],[402.2,178.6]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[397.5,191.7],[390.3,194.4],[386.5,184.6],[393.7,181.9]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[389.7,195.7],[382.2,198.6],[378.1,187.9],[385.6,185]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[382.1,201.7],[374.4,204.7],[369.3,191.3],[376.9,188.3]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[358.3,185.2],[352,187.6],[348.7,178.9],[355,176.5]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[335.3,219.1],[328.6,221.7],[323.6,208.9],[330.4,206.3]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[326.5,197.5],[320.5,199.8],[316.4,189.1],[322.3,186.8]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[326.4,221.9],[320.5,224.2],[315.8,212],[321.6,209.7]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[319.1,200.4],[311.3,203.4],[306.7,191.5],[314.5,188.5]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[320,226.4],[314.3,228.6],[308.9,214.7],[314.6,212.4]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[297.7,232.2],[291.3,234.4],[287.2,222.5],[293.5,220.3]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[283.9,213.5],[277.3,215.8],[273.2,204.1],[279.9,201.8]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[283.2,235.2],[276.6,237.5],[273.1,227.4],[279.7,225.1]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[276.2,216.1],[270.2,218.2],[266,206.1],[272,204]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[275.8,236.9],[268.8,239.3],[265.6,230],[272.6,227.6]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[269.5,218.5],[262.4,220.9],[257.7,207.4],[264.8,204.9]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[261,244.4],[254.3,247.1],[249.9,236],[256.6,233.4]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[252.6,224.6],[246.8,226.9],[242.4,215.8],[248.2,213.5]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[246.4,227.1],[239.6,229.8],[236,220.8],[242.9,218.1]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[238.5,230.2],[231.2,233.1],[227.4,223.5],[234.7,220.6]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[237.7,253.6],[231.4,256.1],[227.1,245],[233.4,242.6]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[230,233.6],[223.4,236.2],[218.5,223.5],[225.1,220.9]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[231.3,258.2],[225.4,260.5],[220.3,247.7],[226.2,245.4]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[223.9,260.8],[217.9,263.1],[213,250.6],[218.9,248.2]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[216.2,239],[208.7,241.9],[204.7,231.5],[212.1,228.6]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[216.8,262.8],[209.6,265.6],[204.9,253.7],[212.1,250.9]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[207.8,242.3],[202.2,244.5],[198.9,236],[204.5,233.8]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[202.4,269],[194.7,272.1],[189.8,259.7],[197.5,256.6]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[193.7,247.8],[186.6,250.6],[183,241.4],[190.1,238.6]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[188.5,274.9],[182.1,277.4],[177.1,264.6],[183.5,262.1]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[180.6,252.9],[172.9,256],[167.7,242.6],[175.4,239.6]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[171.3,256.6],[165.2,259.1],[160.5,247.6],[166.7,245.1]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[170.8,280.8],[164.8,283.2],[160.1,271.4],[166.1,269]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[163.4,259.7],[155.6,262.9],[151.6,253],[159.4,249.8]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[162.4,281],[154.8,284],[151.2,275],[158.8,271.9]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[155,263.1],[147.9,266],[142.9,253.7],[150.1,250.8]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[155.6,287.7],[148.1,290.7],[143.1,278.2],[150.6,275.2]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[146.4,266.6],[140.2,269.1],[136.4,259.6],[142.6,257.2]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[146,290.2],[139.5,292.9],[134.9,281.5],[141.5,278.9]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[138.4,269.8],[130.9,272.8],[126.1,260.8],[133.5,257.8]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[137.6,293.6],[131.2,296.2],[126.7,284.8],[133.1,282.2]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[130,273.1],[122.6,276.1],[117.2,262.7],[124.6,259.7]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[129.2,293.9],[123.3,296.2],[119.9,287.6],[125.7,285.2]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[123.1,302.4],[117.1,304.8],[111.5,290.9],[117.5,288.5]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[114.8,279.3],[107.1,282.3],[102,269.5],[109.6,266.4]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[114.6,302.8],[107.3,305.8],[102.7,294.4],[110.1,291.5]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[106.5,282.6],[99.2,285.5],[93.8,272.1],[101.1,269.1]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[104.7,307],[98.2,308.6],[95.2,296.2],[101.7,294.6]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[97.3,309.3],[89.1,311.3],[86,298.4],[94.2,296.4]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[91.2,287.3],[84.4,288.9],[82.2,280],[89,278.3]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[82.7,289.3],[76.5,290.8],[74.3,281.6],[80.5,280]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[79.6,309.8],[71.7,311.7],[69.5,302.4],[77.4,300.5]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[74.8,291.3],[67.5,293],[64.2,279.4],[71.5,277.6]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[70.6,314.5],[63.7,315.5],[62,303.4],[68.8,302.4]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[60.8,293.9],[53.7,294.9],[52.1,284.1],[59.2,283.1]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[37.7,316],[29.3,316.5],[28.8,306.7],[37.2,306.3]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[36.6,296.7],[28.4,297.1],[27.8,285.2],[36,284.7]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[21,317.7],[14.8,318.1],[14.2,307.5],[20.4,307.2]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[20.8,297.5],[12.8,298],[12.2,286.2],[20.1,285.7]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[12.2,322.3],[6.1,322.6],[5.4,308],[11.4,307.7]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[10.8,298.1],[4.9,298.4],[4.2,284.2],[10,283.9]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[3.6,317.8],[-3.5,318.2],[-4.1,308.5],[3,308.1]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[2.4,298.5],[-4.5,298.9],[-5.2,284.5],[1.6,284.1]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-5.7,322.5],[-12.5,322.9],[-13.2,309],[-6.5,308.6]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-7.3,299],[-13.4,299.4],[-14,289.4],[-7.8,289.1]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[468.6,290.3],[462.7,292.2],[458.8,280.5],[464.7,278.5]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[451.9,295.8],[446.2,297.7],[442.3,285.8],[447.9,283.9]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[445.1,298],[439.2,300],[435.2,287.9],[441.1,286]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[437.9,300.5],[431.1,302.5],[426.9,288.5],[433.7,286.5]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[422.8,305],[417.1,306.7],[414.4,297.6],[420.1,295.8]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[416.6,306.9],[408.7,309.6],[404.9,298.8],[412.8,296.1]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[52.6,-41.3],[57.6,-44.6],[63.1,-36.1],[58.1,-32.8]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[58.9,-45.5],[65.7,-50.1],[71.9,-40.9],[65.1,-36.3]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[67.2,-51.1],[72.8,-54.9],[78.4,-46.6],[72.8,-42.8]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[74.2,-55.8],[81.1,-60.4],[86.1,-52.9],[79.3,-48.2]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[81.9,-60.9],[88.4,-65.3],[96.2,-53.7],[89.7,-49.3]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[96.2,-70.6],[101.2,-74],[109.3,-61.9],[104.3,-58.5]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[103.4,-75.5],[109.5,-79.5],[115.3,-70.9],[109.3,-66.8]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[110.2,-80],[117,-84.6],[123.6,-74.7],[116.9,-70.2]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[118.5,-85.6],[123.4,-88.9],[129.7,-79.6],[124.7,-76.2]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[125.4,-90.2],[130.3,-93.6],[135.9,-85.3],[131,-82]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[131.9,-94.6],[138.8,-99.3],[144.6,-90.8],[137.6,-86.1]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[139.2,-99.5],[146.1,-104.2],[154.3,-92.1],[147.3,-87.4]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[152.3,-108.4],[159.4,-113.1],[164.8,-105],[157.8,-100.2]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[166,-117.5],[172.2,-121.7],[180.5,-109.3],[174.3,-105.1]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[173.4,-122.5],[178.3,-125.8],[186,-114.4],[181.1,-111.1]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[179.7,-126.7],[184.6,-130.1],[192.4,-118.4],[187.5,-115.1]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[187.2,-131.8],[192.2,-135.2],[197.3,-127.6],[192.3,-124.3]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[193.1,-135.8],[199.6,-140.2],[206.9,-129.4],[200.3,-125]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[206.3,-144.6],[213,-149.1],[218.6,-140.8],[211.9,-136.3]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[213.7,-149.6],[220,-153.9],[225.3,-146.1],[218.9,-141.8]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[406.7,342.7],[408.9,350.1],[399.9,352.7],[397.7,345.3]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[388.5,348],[390.7,355.5],[377.6,359.4],[375.4,351.9]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[411.6,356.7],[413.3,362.6],[403.7,365.4],[401.9,359.6]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[392.6,361.9],[394.6,368.5],[381.8,372.2],[379.9,365.6]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[417.8,362.8],[419.6,369],[405.9,373],[404.1,366.8]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[419,371.5],[421,378.4],[408.6,382.1],[406.5,375.1]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[397.3,377.9],[399.3,384.8],[386.3,388.6],[384.3,381.7]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[420.4,386.3],[422,392],[412.3,394.9],[410.6,389.2]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[401.3,391.4],[403.2,398],[394.2,400.7],[392.3,394.1]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[430.1,408.9],[431.8,415.9],[418.8,419.1],[417,412.1]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[407.7,414.5],[409.4,421.3],[400,423.7],[398.3,416.8]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[409.6,422],[411,427.6],[402.2,429.8],[400.8,424.2]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[433.6,422.4],[435.6,430.2],[422.3,433.5],[420.4,425.7]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[435.6,431.1],[437.5,438.4],[424.4,441.7],[422.5,434.3]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[413.2,436.7],[415,443.9],[404.6,446.5],[402.8,439.3]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[437,440.2],[438.5,446.2],[426.2,449.2],[424.8,443.2]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[415.4,445.6],[416.9,451.5],[405.1,454.4],[403.6,448.5]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[443.1,465.7],[444.5,472.5],[432.2,475.1],[430.7,468.4]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[421.4,470.8],[422.7,476.8],[412.3,479.1],[410.9,473]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[445.4,473.9],[446.7,480.3],[433.9,483.1],[432.5,476.7]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[423,478.3],[424.6,485.5],[414.7,487.7],[413.1,480.4]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[450.4,489.2],[452,496.5],[437.5,499.6],[435.9,492.3]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[426.6,494.8],[428,501.2],[416.8,503.6],[415.4,497.3]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[450.5,497.9],[452,504.7],[439.2,507.5],[437.7,500.6]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[428.2,502.1],[429.9,510],[419.7,512.3],[418,504.4]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[452.8,519.9],[454.6,526.1],[444.7,528.9],[442.9,522.7]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[433.7,525.4],[435.4,531.5],[426.2,534],[424.5,528]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[455.4,528.6],[457.1,534.5],[447,537.4],[445.4,531.4]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[435.9,533.3],[438,540.7],[426.9,543.8],[424.8,536.4]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[458.9,543.8],[460.5,549.6],[451.2,552.2],[449.6,546.4]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[440.1,548.1],[442.2,555.7],[431.5,558.7],[429.4,551.2]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[466.4,550.6],[468.4,557.8],[454,561.9],[451.9,554.7]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[442.8,557.7],[444.6,564],[432.6,567.4],[430.8,561.1]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[444.9,565],[446.6,571.3],[435.7,574.4],[433.9,568.1]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[470.5,580.5],[472.4,586.5],[462.1,589.7],[460.3,583.6]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[451,586.1],[453.1,592.8],[443.6,595.7],[441.5,589]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[476.9,586.6],[478.9,593.4],[464.6,597.8],[462.5,591]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[453.4,593.8],[455.4,600.6],[444.2,604],[442.2,597.2]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[477,595.2],[478.8,601.3],[466.8,604.9],[465,598.9]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[455.6,601.1],[457.8,608.3],[448.7,611.1],[446.5,603.9]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[490.3,632],[492.5,638.1],[479.8,642.7],[477.6,636.5]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[491.6,639.7],[494.4,647.5],[483,651.6],[480.2,643.7]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[496.5,647.6],[499.2,655.1],[485.9,659.9],[483.2,652.3]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[46.9,118.5],[51.1,123.5],[40.2,132.5],[36,127.5]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[70.7,109.6],[75.6,115.5],[64.6,124.7],[59.6,118.8]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[52.4,125],[57.1,130.7],[48.1,138.2],[43.4,132.6]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[83.4,129.5],[87.4,134.2],[78.9,141.5],[74.9,136.9]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[67.7,143.1],[71.7,147.8],[60.7,157.3],[56.7,152.7]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[87.9,134.4],[92.9,140.2],[84.3,147.7],[79.3,141.9]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[95.6,138.7],[100.1,143.9],[89.2,153.4],[84.7,148.2]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[77.7,154.7],[81.7,159.4],[74.1,166],[70.1,161.3]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[111.6,161.6],[115.4,166.2],[106.1,173.7],[102.4,169.1]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[94.8,175],[98.8,179.9],[89.3,187.7],[85.2,182.7]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[116.9,169.3],[120.5,173.9],[111.9,180.8],[108.2,176.3]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[100.5,182],[104.8,187.3],[97.2,193.5],[92.9,188.1]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[124.5,205.8],[131.7,208.1],[128.2,219.1],[121,216.8]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[140.9,186.5],[146.8,188.4],[142.6,201.5],[136.7,199.7]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[133.7,208.8],[139.8,210.7],[135.3,224.7],[129.2,222.7]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[146.8,191.9],[154.4,194.3],[151.2,204.3],[143.6,201.9]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[141.5,211.3],[147.5,213.2],[144.6,222.2],[138.6,220.3]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[150.5,214.9],[157.8,214.7],[158.1,224.9],[150.8,225.2]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[158.4,190.6],[165.5,190.3],[165.9,204.8],[158.9,205]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[158.6,214.6],[166.8,214.4],[167.2,225.8],[158.9,226]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[170.7,192.1],[176.9,191.1],[178.7,203.1],[172.5,204.1]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[173,213.7],[181.2,212.4],[183,224.4],[174.8,225.6]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[178.5,188.4],[185.1,187.4],[187.3,201.8],[180.8,202.8]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[181.9,212.3],[189.1,211.2],[190.5,220.6],[183.3,221.7]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[190.5,211.2],[197.8,207.5],[201.9,215.6],[194.6,219.3]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[187.9,188.4],[195.4,184.6],[200.7,195.3],[193.3,199]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[204.7,204.1],[211.2,200.8],[217.5,213.2],[211,216.5]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[202.2,184],[209.1,180.6],[213.3,189],[206.5,192.4]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[217,197.8],[223.7,194.5],[230,207],[223.4,210.4]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[216.8,176.8],[222,174.2],[226.2,182.5],[221,185.1]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[224.4,194.2],[231.5,190.6],[237.5,202.5],[230.4,206.1]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[223.1,170.5],[228.9,167.5],[234.4,178.4],[228.5,181.3]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[215,165.7],[212.3,159.3],[225.9,153.6],[228.5,160]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[213.7,156.5],[210.8,149.8],[222.2,145],[225.1,151.8]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[233.8,147.7],[231.3,141.7],[244.3,136.2],[246.8,142.2]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[211.2,148.3],[209,142.9],[219.5,138.5],[221.8,143.8]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[231,141.1],[228,133.8],[238.4,129.4],[241.4,136.7]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[208.4,142.4],[205.4,135.2],[216.2,130.7],[219.3,137.9]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[224.3,125.1],[221.7,118.8],[231.3,114.8],[233.9,121.1]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[323,140.5],[317.9,143.2],[312,131.8],[317.2,129.2]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[313.3,120.4],[307.1,123.6],[300.9,111.7],[307.1,108.5]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[316.3,142.2],[309,146],[303.8,136],[311.2,132.3]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[306.5,123.9],[299.7,127.4],[294.9,118],[301.6,114.5]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[299.3,127.6],[292.7,131],[285.9,117.7],[292.4,114.3]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[300.2,149.7],[294.4,152.6],[289.6,143.4],[295.4,140.4]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[291.6,131.6],[284.6,135.2],[278.6,123.7],[285.7,120]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[279,138.1],[272.1,141.7],[267.2,132.1],[274,128.5]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[264.6,145.7],[257.8,149.4],[250.7,136.3],[257.5,132.6]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[257.1,149.7],[250,153.6],[244.8,144.1],[252,140.2]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-33.3,320.7],[-39.8,319.1],[-36.5,305.9],[-30,307.5]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-28.1,298.1],[-33.9,296.6],[-31.2,285.9],[-25.4,287.3]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-41.7,319.3],[-47.9,317.8],[-44.5,303.9],[-38.3,305.4]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-35.4,296.2],[-42.8,294.4],[-39.9,282.8],[-32.5,284.6]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-56.3,312.1],[-64.2,310.1],[-61.6,299.7],[-53.7,301.6]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-52.2,292.1],[-58.5,290.5],[-55.8,279.7],[-49.5,281.2]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-59.9,290.2],[-66.4,288.6],[-62.8,274.1],[-56.3,275.7]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-72.9,311.7],[-79,310.2],[-75.5,296.2],[-69.4,297.7]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-67,288.4],[-73.4,286.8],[-70.4,274.6],[-64,276.2]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-80.5,309.5],[-86.3,308],[-82.9,294.4],[-77.1,295.8]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-74.7,286.5],[-80.7,285.1],[-77.3,271.3],[-71.3,272.8]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-87.8,304.8],[-94.8,303.1],[-92.1,292.1],[-85.1,293.9]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-82.2,284.7],[-90.3,282.7],[-87.8,272.4],[-79.6,274.4]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-94.9,301.7],[-103.1,299.7],[-100.7,290],[-92.5,292]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-98.6,280.6],[-105.5,278.9],[-103.2,269.8],[-96.3,271.5]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-112.5,298.5],[-119.2,296.8],[-116.5,286.1],[-109.9,287.7]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-107.9,278.3],[-113.8,276.9],[-110.4,263],[-104.5,264.4]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-121.3,298],[-128.8,296.1],[-125.8,283.8],[-118.2,285.7]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-115.8,276.4],[-123.6,274.4],[-121,263.9],[-113.2,265.8]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-131.8,272.4],[-137.9,270.9],[-134.7,258],[-128.6,259.5]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-159.5,286.9],[-166.6,285],[-163.6,274.1],[-156.5,276]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-169.3,284.9],[-174.9,283.4],[-171.8,271.8],[-166.2,273.4]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-162.7,264.4],[-170.3,262.3],[-166.6,248.9],[-159.1,251]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[121.7,790.6],[123.1,784.5],[132.3,786.8],[130.8,792.8]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[124.5,775.7],[126.4,768],[136.3,770.4],[134.4,778.2]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[145.6,772.9],[147.5,765.2],[161.4,768.6],[159.5,776.3]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[128.9,751.3],[130.5,743],[141.8,745.2],[140.2,753.5]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[149.8,754.1],[151,748.2],[161.3,750.2],[160.2,756.2]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[3.1,74.2],[-2.1,77.3],[-9.8,64.5],[-4.6,61.4]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-4.5,78.4],[-10.7,83.2],[-18.1,73.7],[-11.9,68.9]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-11.2,83.6],[-16,87.3],[-22.2,79.4],[-17.4,75.6]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-5.8,103.3],[-11.1,107.4],[-16.8,100.1],[-11.5,96]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-11.3,108],[-17.4,112.7],[-23.2,105.2],[-17.2,100.5]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-17.6,113.9],[-23.6,118.6],[-30,110.6],[-24,105.8]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-30.6,98.8],[-35.4,102.6],[-44.2,91.4],[-39.4,87.6]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-24.8,120.1],[-30.6,124.7],[-37.3,116.3],[-31.5,111.7]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-37.7,104.4],[-43,108.6],[-49.3,100.6],[-44,96.5]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-43.9,109.3],[-49.3,113.6],[-56.9,104.1],[-51.4,99.8]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-42.1,138.7],[-47.5,145.2],[-58.1,136.3],[-52.7,129.9]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-60.6,124.4],[-65,129.6],[-75.4,120.9],[-71.1,115.6]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-66,131.7],[-70.3,138.8],[-78.8,133.7],[-74.5,126.5]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-49.3,149.1],[-52.5,156.2],[-64.9,150.7],[-61.8,143.6]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-70.8,140.3],[-73.5,146.2],[-85,141.1],[-82.4,135.2]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-55.8,155.1],[-58.5,161.3],[-67.8,157.2],[-65.1,151.1]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-73.7,146.7],[-76.8,153.8],[-85.1,150.1],[-82,143.1]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-60.7,172.6],[-63.3,178.3],[-75.1,172.7],[-72.4,167.1]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-81.1,163],[-83.7,168.6],[-94.6,163.4],[-91.9,157.8]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-64.5,179.2],[-67.6,185.6],[-78.7,180.3],[-75.6,173.9]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-84.3,169.7],[-87.4,176.2],[-100.4,170],[-97.3,163.5]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-68.7,185.4],[-71.9,192.1],[-82,187.3],[-78.8,180.6]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-17.1,239.6],[-24.7,236.4],[-20.6,226.6],[-13,229.8]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-10.3,220.5],[-15.8,218.2],[-11.8,208.5],[-6.2,210.8]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-26,236.7],[-32,234.2],[-27.6,223.7],[-21.6,226.2]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-17,217.7],[-24.7,214.5],[-20.4,204.3],[-12.8,207.6]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-34.1,235.7],[-40.5,233],[-35.3,220.5],[-28.9,223.2]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-41.8,233.3],[-49.2,230.3],[-43.6,217],[-36.3,220]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-33.4,210.9],[-39,208.5],[-33.9,196.3],[-28.2,198.7]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-48,225.9],[-55.3,222.8],[-51.5,213.6],[-44.2,216.7]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-48.4,204.5],[-53.7,202.3],[-49.4,192.1],[-44.1,194.3]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-64.5,222.8],[-70.3,220.4],[-65.1,207.9],[-59.2,210.4]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-55,201.7],[-61.8,198.9],[-56.4,186.2],[-49.7,189]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-71.7,219.1],[-77.9,216.5],[-72.9,204.6],[-66.7,207.2]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-63.3,198.3],[-68.8,195.9],[-63.1,182.3],[-57.5,184.7]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-81,216.3],[-86.6,213.9],[-81.2,201.1],[-75.6,203.4]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-85.5,209.6],[-92,206.9],[-88.3,198.1],[-81.8,200.9]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-101.2,202.4],[-107.3,199.4],[-103.2,191.1],[-97.1,194]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-108.1,200.3],[-115.7,196.6],[-111.1,187.2],[-103.5,190.9]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-105.8,179.1],[-113.2,175.5],[-107.5,163.8],[-100.1,167.4]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-121.2,192.7],[-127.6,189.5],[-123.5,181.1],[-117.1,184.3]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-134.5,190.9],[-141.5,189.2],[-138.3,176.3],[-131.4,178]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-129.4,168.6],[-135.7,167],[-133.6,158.2],[-127.3,159.8]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-138.7,166.1],[-146.3,166.9],[-147.5,155.5],[-140,154.7]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-142.1,191.9],[-146.8,198.3],[-158.4,189.8],[-153.8,183.4]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-161.5,177.7],[-166.3,184.3],[-176.9,176.6],[-172.1,170]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-150,197.6],[-154.7,204],[-163.9,197.3],[-159.2,190.9]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-160.8,211.8],[-165,217.6],[-173.9,211.1],[-169.7,205.3]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[231,-23.6],[236.4,-27.6],[244.6,-16.7],[239.2,-12.6]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[239.4,-26.3],[246,-31.3],[252.5,-22.6],[245.9,-17.6]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[252.2,-10.3],[257.8,-14.5],[265.5,-4.3],[259.9,0]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[250.1,-39.2],[254.9,-42.8],[263.7,-31],[258.9,-27.4]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[264,-19.2],[270.2,-23.9],[278.4,-13],[272.2,-8.3]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[257.6,-42.9],[262.7,-46.7],[270.6,-36.1],[265.5,-32.4]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[271,-24.5],[276.6,-28.7],[285.3,-17],[279.8,-12.9]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[264.8,-47],[270.4,-51.2],[277.7,-41.5],[272.1,-37.3]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[277.6,-29.4],[283.7,-34],[291.2,-24],[285.1,-19.4]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[273.4,-51.2],[278.9,-55.3],[285.1,-47.1],[279.7,-43]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[285.1,-35.1],[291.2,-39.6],[297.7,-30.9],[291.6,-26.4]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[280.9,-55.5],[286.9,-60],[292.5,-52.6],[286.4,-48.1]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[292.7,-40.7],[297.8,-44.6],[306.8,-32.6],[301.7,-28.8]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[293,-67.8],[297.9,-71.3],[304.9,-61.8],[300,-58.2]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[330.4,-68.6],[336.2,-72.8],[343.5,-62.8],[337.7,-58.6]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[368.4,-96.4],[374.5,-100.9],[379.9,-93.5],[373.7,-89.1]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[375.6,-128.8],[380.8,-131.9],[387.6,-120.7],[382.4,-117.6]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[387.3,-109.3],[392.6,-112.6],[397.9,-103.9],[392.5,-100.7]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[382.9,-131.4],[390.1,-135.8],[396.1,-125.9],[388.8,-121.5]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[394.8,-113.9],[400.1,-117.1],[406.3,-106.8],[401,-103.6]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[395,-142.3],[401.1,-146],[408.7,-133.5],[402.5,-129.8]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[407,-121.3],[414.1,-125.6],[419.5,-116.7],[412.3,-112.4]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[402.9,-147],[408.8,-150.5],[416.3,-138.1],[410.4,-134.6]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[414.8,-126],[421.8,-130.3],[426.9,-121.9],[419.9,-117.6]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[411.1,-147.5],[417.2,-151.1],[422.7,-142],[416.6,-138.3]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[418.4,-154.2],[423.9,-157.5],[430.4,-146.7],[425,-143.3]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[429.5,-134.9],[435.8,-138.7],[442.2,-128],[435.9,-124.2]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[424.7,-159.6],[430.2,-162.9],[437.4,-150.9],[431.9,-147.6]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[436.3,-139],[443,-143],[449,-133],[442.4,-129]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[432,-161],[437.6,-164.4],[443.5,-154.6],[438,-151.2]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[461.9,-152.3],[469.2,-155],[472.7,-145.6],[465.4,-142.9]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[469.5,-155.2],[476.8,-157.9],[480.8,-147.4],[473.5,-144.6]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[478.2,-158.4],[485.4,-161.1],[489.8,-149.4],[482.6,-146.7]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-174.8,598.5],[-169.3,595.4],[-163.1,606.4],[-168.6,609.5]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-168.6,595],[-162.7,591.7],[-157.1,601.7],[-162.9,605]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-161.8,591.1],[-156.2,588],[-150.2,598.8],[-155.7,601.9]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-155.8,587.8],[-148.5,583.7],[-141.4,596.2],[-148.7,600.3]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-54.1,528.8],[-47.2,524.8],[-41.9,533.7],[-48.9,537.8]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-46.6,524.4],[-40.4,520.8],[-33.3,532.8],[-39.5,536.4]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-39.9,520.5],[-33.2,516.5],[-27.6,526],[-34.3,530]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[463.1,760.1],[470,758.2],[473.5,770.9],[466.6,772.8]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[471,757.9],[477.7,756.1],[481.2,768.8],[474.5,770.7]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[477.6,779.8],[483.2,778.2],[487,792],[481.3,793.6]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[478.4,756.7],[485.6,754.8],[488.9,766.7],[481.7,768.7]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[484.6,777.8],[491,776.1],[494.5,788.7],[488.1,790.4]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[5.5,188.4],[-1,183.3],[6.2,174.1],[12.7,179.1]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[17.9,171],[12.8,167],[19.9,158],[24.9,161.9]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[12.4,166.7],[7,162.5],[16.1,150.8],[21.5,154.9]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-7.6,180.8],[-13.6,176.2],[-5.1,165.2],[.9,169.9]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-13.9,173.4],[-18.6,169.8],[-11.3,160.4],[-6.6,164.1]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-18.5,168.6],[-24.1,164.3],[-17.4,155.7],[-11.9,160]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-26.3,163.9],[-31.5,159.8],[-24.3,150.4],[-19,154.5]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-12.5,147.4],[-19,142.3],[-12.1,133.4],[-5.6,138.4]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-31.3,158.6],[-36.4,154.7],[-29.8,146.2],[-24.7,150.1]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-39.5,154.9],[-44.8,150.9],[-36.9,140.7],[-31.7,144.7]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-26,137],[-30.9,133.2],[-22.6,122.5],[-17.7,126.3]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-81.1,116.4],[-85.2,109.5],[-72.5,101.9],[-68.4,108.9]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-60.1,104],[-64.3,96.9],[-55,91.3],[-50.8,98.4]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-85.7,108.3],[-89.3,102.4],[-76.7,94.9],[-73.2,100.8]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-64.9,96],[-68.6,89.9],[-59.8,84.6],[-56.1,90.8]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[482.3,613.7],[489.6,610.5],[494.6,621.9],[487.2,625.1]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[481.5,591.7],[488.2,588.8],[492.5,598.8],[485.8,601.7]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[289.3,81.4],[284.5,84.7],[278.4,76],[283.2,72.7]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[278.5,64.3],[272.1,68.8],[265.5,59.3],[271.9,54.8]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[281.7,86.4],[276.5,90],[270.5,81.6],[275.8,77.9]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[270.4,69.9],[264.8,73.8],[259.7,66.5],[265.3,62.5]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[275.9,90.1],[270.5,93.9],[264.7,85.6],[270.1,81.9]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[259.1,77.9],[253.4,81.8],[247,72.6],[252.6,68.7]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[267.6,101.3],[260.7,106.1],[252.4,94.3],[259.3,89.5]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[258.1,104.3],[252.6,108.2],[246,98.8],[251.5,94.9]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[245.6,87.3],[240.8,90.7],[234.9,82.2],[239.7,78.8]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[249.5,108.4],[244.7,111.9],[239,103.7],[243.8,100.3]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[238.7,92.2],[233,96.2],[226,86.1],[231.6,82.1]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[243.2,112.6],[237.6,116.5],[232.1,108.6],[237.7,104.6]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[232.7,96.4],[226,101.1],[220.3,93],[227,88.3]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[225.5,101.5],[220.5,104.9],[212.8,94],[217.8,90.5]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[213.8,109.8],[208.3,113.3],[202.2,103.8],[207.7,100.3]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[207.4,113.8],[202.4,117],[195.4,106.1],[200.4,102.9]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[201.9,117.3],[195.5,121.4],[187.6,109.1],[194.1,105]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[206.9,140.9],[200.6,145],[193.6,134],[200,130]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[194.2,122.3],[189,125.5],[184,117.6],[189.1,114.3]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[188.3,126],[182.6,129.7],[177.4,121.5],[183.1,117.8]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[194.5,147.1],[189.6,151.6],[182,143.3],[187,138.8]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[181.1,131.1],[175,136.7],[166.4,127.2],[172.5,121.6]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[187.6,151.4],[181.5,157],[174.9,149.7],[181,144.2]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[174.1,137.5],[169,142.1],[159.6,131.7],[164.7,127.1]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[180.9,157.5],[176.5,161.4],[169.9,154.2],[174.3,150.2]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[168.3,142.7],[163.1,147.4],[154.5,137.9],[159.7,133.2]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[176.5,165.8],[171.8,170.1],[163.1,160.4],[167.8,156.1]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[161.8,148.6],[156.1,153.7],[147.9,144.6],[153.6,139.5]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[170.6,171.6],[164.7,177],[155.7,167.1],[161.6,161.7]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[154.9,154.8],[149.5,159.7],[140.8,150],[146.2,145.1]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[164.6,177.8],[158.6,183.1],[149.3,172.8],[155.3,167.5]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[148.4,160.7],[143.3,165.3],[133.8,154.7],[138.8,150.2]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[142.8,165.8],[137,171],[130.3,163.5],[136.1,158.3]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[136.5,171.4],[130.8,176.6],[121.3,166],[127,160.9]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[120.2,212.5],[114.9,217.5],[108.3,210.4],[113.5,205.5]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[106.7,198.7],[101.9,203.2],[95.7,196.6],[100.4,192.1]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[114.6,218.2],[109,223.5],[102.2,216.2],[107.7,210.9]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[101.4,203.7],[95.3,209.5],[87.5,201.2],[93.6,195.4]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[93.9,210.7],[89.6,214.8],[82.6,207.5],[87,203.4]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[89,215.4],[84.3,219.9],[76.9,212],[81.6,207.6]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[98.3,236.5],[93.3,241.2],[85,232.4],[89.9,227.7]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[83.9,220.2],[77.8,225.9],[69.6,217.2],[75.7,211.5]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[91.4,243.7],[87.2,247.7],[78.5,238.5],[82.8,234.5]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[76.4,227.2],[71.6,231.8],[64.6,224.4],[69.5,219.8]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[85.3,247.9],[79.8,253.1],[71.9,244.7],[77.4,239.5]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[71.1,232.3],[65,238],[57.2,229.7],[63.3,224]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[76.2,258.5],[70.9,263.4],[62.1,254],[67.3,249.1]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[60.3,242.5],[55.9,246.6],[49.6,239.9],[53.9,235.8]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[55.5,247],[49.6,252.5],[40.1,242.4],[46,236.9]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[42.5,260.4],[40.5,266],[26.3,261.1],[28.3,255.5]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[60.6,273.7],[58.3,280.3],[47.1,276.4],[49.3,269.8]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[40.2,266.9],[38.1,273],[29.6,270],[31.7,263.9]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[44.4,319.4],[46.4,326.6],[34.3,329.9],[32.4,322.6]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[65.9,322.3],[67.7,329],[57.7,331.7],[55.9,325]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[46.7,327.8],[48.3,333.8],[34.9,337.4],[33.3,331.4]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[67.4,329.7],[69.5,337.7],[60,340.3],[57.8,332.2]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[48.6,334.7],[50.7,342.8],[38.5,346.1],[36.3,338]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[72.1,338.7],[73.9,345.4],[62.2,348.5],[60.4,341.9]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[51,343.9],[53.1,351.4],[40.7,354.8],[38.7,347.2]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[56,362.3],[61.2,366.6],[52.5,377.1],[47.3,372.8]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[64.3,369.6],[70.4,370.6],[68.5,381.4],[62.4,380.3]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[238.5,755.9],[237.6,762.5],[227.7,761.2],[228.6,754.6]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[239.4,765],[238.6,771.3],[226.6,769.7],[227.4,763.4]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[217.9,761.9],[217,768.7],[205.2,767.1],[206.1,760.3]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[238.3,778.7],[237.7,786.6],[225.2,785.8],[225.7,777.8]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[216.2,777.3],[215.6,785],[202.2,784.1],[202.7,776.4]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[171.1,-153.7],[165.7,-150],[157.8,-161.9],[163.2,-165.5]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[159.4,-145.9],[152.5,-141.3],[145.3,-152.1],[152.2,-156.7]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[151.5,-140.6],[146.4,-137.1],[140.8,-145.5],[146,-148.9]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[143.8,-135.4],[138.9,-132.1],[131.6,-142.9],[136.5,-146.2]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[137.9,-131.5],[131,-126.9],[125,-135.9],[131.9,-140.5]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[124.3,-122.3],[117.8,-118],[111.6,-127.2],[118.1,-131.5]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[111.3,-113.7],[104.4,-109],[98.2,-118.4],[105.1,-123]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[98.9,-105.3],[92,-100.7],[84.7,-111.6],[91.6,-116.2]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[91.2,-100.2],[85.2,-96.2],[79,-105.4],[85,-109.4]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[84.3,-95.6],[77.8,-91.2],[71.2,-101.1],[77.7,-105.4]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[71.8,-87.2],[65.3,-82.9],[57.9,-94],[64.3,-98.3]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[64.5,-82.4],[59.4,-78.9],[51.4,-91],[56.4,-94.4]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[59,-78.7],[52.5,-74.3],[45.3,-85.1],[51.8,-89.4]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[44.7,-69],[38.8,-65.1],[31.7,-75.6],[37.6,-79.6]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-16.8,-155.8],[-22.3,-149.7],[-30.4,-157],[-24.8,-163.1]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-23.4,-149.7],[-28.2,-144.4],[-35.6,-151.1],[-30.8,-156.4]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-28.6,-143.5],[-33.9,-137.3],[-41.8,-144.1],[-36.5,-150.3]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-44.5,-155.7],[-48.3,-151.2],[-58.6,-160.1],[-54.7,-164.5]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-33.7,-136.4],[-38.7,-130.6],[-47.2,-137.9],[-42.2,-143.7]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-49.4,-150],[-54.5,-144.1],[-64.1,-152.5],[-59.1,-158.3]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[408.7,339.7],[415.7,337.2],[419,346.4],[412,348.9]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[423.4,334.5],[431.4,331.9],[435,343],[427,345.6]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[431.7,331.7],[438.8,329.4],[443.4,343.6],[436.4,345.9]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[439.7,329.1],[445.7,327.1],[449.1,337.7],[443.2,339.7]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[447.3,326.6],[453.3,324.6],[457.3,336.8],[451.3,338.8]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[454.1,324.4],[462.1,321.7],[466.5,335],[458.5,337.7]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[463.8,321.2],[469.8,319.2],[474.4,333.1],[468.4,335.1]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[478.6,316.3],[485.7,314],[490.3,328],[483.2,330.3]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[486.4,313.7],[492.5,311.7],[496.6,324.1],[490.4,326.1]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[320,165.5],[317.2,157.8],[329.1,153.4],[331.9,161.1]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[340.6,156.9],[338.4,150.9],[349,147],[351.2,153]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[338,149.7],[335.7,143.6],[346.9,139.4],[349.1,145.6]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[335,141.6],[332.8,135.7],[343.4,131.8],[345.6,137.7]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[332.1,133.7],[329.5,126.7],[340.2,122.8],[342.8,129.8]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[326.4,118.5],[323.3,113.3],[334.1,106.9],[337.2,112.1]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[322.9,112.7],[319.1,106.3],[326.9,101.7],[330.6,108.1]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[318.9,105.9],[315.2,99.7],[327.2,92.6],[330.8,98.8]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[293.5,111.2],[289.6,104.7],[302.5,97.1],[306.3,103.6]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[314.8,99],[310.6,91.9],[323.3,84.3],[327.5,91.4]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[293.6,100.6],[289.6,94],[297.8,89.1],[301.7,95.8]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[309.9,90.7],[306.1,84.4],[318.2,77.3],[321.9,83.6]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[287.4,93.7],[283.5,87.1],[293.2,81.4],[297.1,87.9]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[305.5,83.4],[301.3,76.2],[310.7,70.6],[315,77.8]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[289,55.6],[285,49.2],[294,43.7],[298,50.1]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[284.6,48.5],[281.4,43.2],[290.8,37.4],[294,42.7]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[260.4,53.9],[256.7,47.9],[268.6,40.7],[272.2,46.6]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[280.4,41.6],[276.8,35.7],[288.4,28.6],[292,34.5]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[275.9,34.3],[272.3,28.7],[280.7,23.2],[284.3,28.8]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[254.4,38.9],[249.8,31.8],[259,25.9],[263.6,32.9]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[271.2,27],[267.5,21.3],[278.7,14],[282.4,19.7]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[247.6,31.7],[243.5,25.3],[254.1,18.4],[258.3,24.8]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[266.3,19.6],[262.1,13.1],[270.4,7.7],[274.6,14.2]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[261.9,12.8],[258.6,7.7],[270.6,0],[273.8,5.1]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[239.3,18.1],[236,13],[246.3,6.3],[249.6,11.4]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[237.1,11.4],[233.6,6.4],[242,.5],[245.5,5.5]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-62.8,503.6],[-68.5,506.8],[-74.8,495.5],[-69,492.3]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-69.5,507.3],[-76.6,511.3],[-83.5,498.7],[-76.4,494.7]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-77.5,511.8],[-84,515.3],[-90.4,503.7],[-83.9,500.2]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-84.8,515.8],[-91.7,519.6],[-96.2,511.5],[-89.3,507.7]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-113.9,532.4],[-119.1,535.2],[-126.2,522.4],[-121,519.6]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-120.5,536],[-127.9,540],[-134.4,528.1],[-127.1,524.1]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-129.1,540.7],[-134.6,543.7],[-139.6,534.6],[-134.1,531.6]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-136,544.5],[-142,547.8],[-148.2,536.5],[-142.2,533.2]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-142.7,548.2],[-149.3,551.8],[-156,539.7],[-149.4,536.1]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-150.3,552.4],[-157,556.1],[-163.6,544.1],[-156.9,540.4]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-164.1,560],[-170.6,563.6],[-175.3,555],[-168.8,551.5]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[493.6,505.5],[496,511.4],[482.2,517],[479.8,511.1]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-176.7,42.9],[-170.7,40],[-165.4,50.6],[-171.5,53.6]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-173.2,18.4],[-166.3,14.8],[-161.4,24],[-168.2,27.7]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-163.8,36.2],[-156.7,32.4],[-150.8,43.5],[-157.9,47.3]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-162.4,10.8],[-156.8,7.1],[-150,17.4],[-155.5,21.1]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-150,29],[-144.8,25.5],[-138.2,35.5],[-143.3,39]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-144.1,25.1],[-138.5,21.3],[-131.6,31.6],[-137.2,35.4]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-150.6,1.2],[-143.9,-3.2],[-136.3,8.3],[-142.9,12.7]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-137.8,20.8],[-130.8,16.2],[-124.7,25.3],[-131.7,29.9]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-130.1,15.8],[-125.4,12.2],[-117.3,23],[-121.9,26.5]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-138.8,-6.1],[-132.4,-10.9],[-124.5,-.4],[-130.9,4.4]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-124.4,11.5],[-119.4,7.7],[-110.7,19.1],[-115.8,22.9]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-130.9,-10.6],[-125.2,-14.9],[-118,-5.4],[-123.7,-1.1]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-118,6.7],[-112.1,2.2],[-103.1,14.2],[-109,18.6]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-110.6,1],[-105.9,-3.4],[-97.2,6],[-101.9,10.4]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-117.9,-19.8],[-113.2,-24.2],[-106,-16.4],[-110.6,-12]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-104.8,-4.4],[-98.8,-10],[-91,-1.6],[-97,4]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-111.3,-24.5],[-106.5,-29.2],[-99.8,-22.5],[-104.6,-17.7]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-97.8,-10.9],[-93.1,-15.6],[-83,-5.3],[-87.6,-.7]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-108.8,-34.4],[-103.3,-39.8],[-92.9,-29.2],[-98.3,-23.9]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-91.2,-17.5],[-86.6,-22],[-78,-13.4],[-82.6,-8.9]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-98.6,-37.7],[-93.8,-42.4],[-86.8,-35.3],[-91.6,-30.6]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-85.1,-23.5],[-79.7,-28.8],[-71.4,-20.5],[-76.9,-15.1]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-78.1,-30.3],[-74.1,-35.2],[-64.8,-27.5],[-68.8,-22.6]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-92.5,-50.8],[-87.6,-56.8],[-76.3,-47.5],[-81.3,-41.5]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-73.8,-35.5],[-69,-41.3],[-61.4,-35],[-66.2,-29.2]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-82.9,-55.3],[-78.6,-60.5],[-70.9,-54.1],[-75.2,-48.9]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-68.2,-42.3],[-63.1,-48.5],[-55.1,-41.9],[-60.2,-35.7]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-79.2,-62.7],[-74.9,-67.9],[-65.7,-60.4],[-70,-55.2]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-62.7,-48.9],[-58.2,-54.4],[-50.8,-48.2],[-55.3,-42.8]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-76.1,-70.8],[-71.7,-76],[-60.5,-66.5],[-64.9,-61.3]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-66.9,-73.4],[-63.1,-77.9],[-56,-71.8],[-59.7,-67.4]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-52.7,-60.8],[-48.3,-66],[-38.9,-58],[-43.3,-52.8]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-63.8,-81.4],[-59.6,-86.4],[-50.3,-78.5],[-54.5,-73.6]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-47.3,-67.2],[-42.9,-72.4],[-34,-64.9],[-38.5,-59.7]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-54.5,-92.6],[-50.7,-97.1],[-41.3,-89.1],[-45.1,-84.6]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-38.3,-77.9],[-33.5,-83.5],[-26,-77.1],[-30.7,-71.5]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-47.3,-104.3],[-43,-109.3],[-32,-100],[-36.3,-95]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-28.9,-88.9],[-24.8,-93.7],[-15,-85.4],[-19.1,-80.5]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-40.9,-108.8],[-36,-114.5],[-26.6,-106.5],[-31.4,-100.8]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-24.2,-94.4],[-19.1,-100.5],[-9.2,-92],[-14.3,-86]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-32.8,-114.3],[-28.8,-119.1],[-21.3,-112.7],[-25.3,-108]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-18,-101.8],[-14,-106.5],[-4.2,-98.1],[-8.1,-93.4]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-29.1,-122.2],[-24,-128.2],[-14.8,-120.4],[-19.9,-114.4]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-12.7,-107.9],[-7.3,-114.4],[3.8,-104.9],[-1.6,-98.5]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-22.1,-127.4],[-18.3,-132],[-10.5,-125.4],[-14.4,-120.9]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-20.3,-136],[-15.1,-142.2],[-4.1,-132.9],[-9.4,-126.8]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-1.4,-121.3],[2.6,-126],[12.7,-117.5],[8.7,-112.7]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[3,-126.5],[7.2,-131.5],[18.5,-121.9],[14.3,-117]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-8.2,-144.7],[-3.2,-150.6],[5,-143.7],[0,-137.8]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[12.3,-137.5],[17.2,-143.2],[26.7,-135.2],[21.8,-129.4]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[1.1,-157.1],[5.1,-161.8],[14,-154.3],[10,-149.6]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[22,-148.9],[27.3,-155.2],[36.6,-147.3],[31.3,-141]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-46.1,-121.7],[-51,-115.9],[-59.6,-123.3],[-54.7,-129]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-62.1,-135.1],[-66.8,-129.6],[-73.7,-135.5],[-69,-141]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-50.8,-113.5],[-55.3,-108.3],[-65.2,-116.7],[-60.7,-122]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-67.6,-128.7],[-72.9,-122.5],[-84.2,-132.2],[-79,-138.4]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-58.5,-110.4],[-64,-103.9],[-71,-109.9],[-65.5,-116.3]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-73.1,-122.2],[-78,-116.4],[-85.5,-122.8],[-80.6,-128.6]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-79.2,-114.7],[-83.4,-109.1],[-93.1,-116.2],[-88.9,-121.9]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-64.9,-94.3],[-68.6,-89.3],[-79.9,-97.6],[-76.2,-102.7]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-71,-89.2],[-75.1,-83.7],[-84.9,-90.9],[-80.8,-96.4]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-88.3,-102.4],[-92.8,-96.3],[-100.6,-102.1],[-96.1,-108.2]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-80.7,-76.9],[-85.5,-71.2],[-94.8,-79],[-90,-84.7]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-97.3,-90.9],[-102.1,-85.3],[-112.8,-94.4],[-108.1,-100]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-88.1,-70.3],[-92,-65.7],[-100.2,-72.6],[-96.3,-77.2]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-103.2,-83.9],[-107.9,-78.4],[-117.6,-86.5],[-112.8,-92.1]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-90.5,-62.5],[-95.6,-56.5],[-106.3,-65.5],[-101.1,-71.5]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-108.5,-77.7],[-113.6,-71.7],[-121.2,-78.1],[-116.1,-84.2]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-102.6,-50.7],[-108.2,-45],[-117.1,-53.6],[-111.5,-59.3]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-118.3,-66.2],[-124.2,-60.1],[-134.1,-69.8],[-128.2,-75.9]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-113.9,-36.6],[-119.4,-31.6],[-129.1,-42.1],[-123.6,-47.1]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-130.3,-54.1],[-135.5,-49.3],[-142.2,-56.6],[-137,-61.3]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-129.9,-29.3],[-135.6,-24.5],[-141.4,-31.5],[-135.7,-36.3]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-147.7,-12.6],[-153.7,-8.4],[-160.3,-17.8],[-154.3,-22]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-161.3,-1.9],[-166.8,1.5],[-173.3,-9.2],[-167.8,-12.5]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-40,-131.2],[-44.7,-125.6],[-52.2,-132],[-47.5,-137.5]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-55,-143.5],[-59.3,-138.4],[-68.7,-146.4],[-64.4,-151.5]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[232.6,400.2],[239.6,397.8],[242.7,406.8],[235.7,409.3]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[240.2,397.6],[245.8,395.6],[249,404.9],[243.4,406.8]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[247.9,394.9],[255.1,392.4],[258.5,402.3],[251.4,404.8]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[255.8,392.1],[262.9,389.7],[266.3,399.6],[259.3,402.1]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[263.8,389.4],[269.3,387.5],[273.5,399.4],[268,401.4]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[270,387.2],[276.3,385],[279.4,393.8],[273,396]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[277.2,384.7],[282.9,382.7],[286.2,392.3],[280.5,394.3]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[285.9,381.7],[291.9,379.6],[296.5,393],[290.6,395]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[299.1,377.1],[306,374.7],[309.6,384.8],[302.6,387.3]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[329.1,366.7],[336.5,364.2],[340.2,375.1],[332.8,377.6]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[344.5,361.5],[351.9,359.1],[355,368.2],[347.6,370.6]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[353.3,358.6],[360.5,356.1],[363.9,366.2],[356.7,368.7]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[361.3,355.9],[367.3,353.9],[370.7,364.1],[364.8,366.1]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[367.8,353.7],[374.4,351.5],[378.1,362.2],[371.5,364.5]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[156.4,397.2],[150.9,399.2],[146.9,388.4],[152.4,386.4]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[150.2,399.4],[142.9,402.1],[139.6,393],[146.9,390.3]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[142.1,402.4],[134.3,405.3],[130.8,395.8],[138.6,392.9]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[127.1,408],[119.2,410.9],[115.9,401.9],[123.8,399]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[14.7,460.6],[9,463.8],[3.9,454.7],[9.6,451.5]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[8.6,464],[2.7,467.3],[-2.8,457.4],[3.1,454.1]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[1.2,468.2],[-5.5,471.9],[-9.9,464],[-3.3,460.3]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[361.3,326.1],[355.3,328.2],[351,316],[357,313.9]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[353.6,328.8],[347.3,331],[343.5,319.9],[349.8,317.7]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[345.9,331.5],[339.2,333.8],[334.4,320],[341.1,317.7]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[331.7,336.4],[326.1,338.4],[322.3,327.4],[327.9,325.5]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[307.8,344.7],[302.2,346.7],[297.3,332.8],[303,330.8]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[300.7,347.2],[294.2,349.5],[291.2,340.8],[297.7,338.5]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[286.8,352.1],[281.1,354.1],[276.2,340.1],[281.9,338.1]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[280.1,354.4],[272.1,357.2],[267.7,344.6],[275.7,341.8]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[254.8,363.3],[248.4,365.5],[245.2,356.2],[251.6,354]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[247.7,365.8],[240.8,368.2],[237.1,357.7],[244.1,355.3]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[234.3,370.4],[228.1,372.6],[223.8,360.2],[230,358]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[226.3,373.2],[219,375.7],[214.3,361.6],[221.5,359.1]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[218.5,375.9],[213,377.7],[209.2,366.7],[214.8,364.8]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[210.2,378.7],[204.4,380.6],[201.4,371.7],[207.2,369.8]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[202.2,381.4],[195.5,383.6],[192.2,373.8],[198.9,371.5]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[187.8,386.3],[180.8,388.6],[177.1,377.7],[184.1,375.3]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[179.5,389.1],[172,391.6],[167.7,379.1],[175.2,376.5]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[183.4,45],[188.8,40.7],[197.2,51.2],[191.8,55.5]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[189.4,40.2],[194,36.6],[202.2,46.9],[197.6,50.5]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[222.9,13],[228.3,8.6],[234.9,16.7],[229.5,21.1]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[222.1,-13.7],[226.9,-17.6],[234.3,-8.6],[229.4,-4.7]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-16.2,454.5],[-17.6,447.4],[-3.3,444.7],[-2,451.8]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-19,440.5],[-19.8,433.1],[-10.1,432],[-9.3,439.4]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-42.3,429.2],[-43.2,421.1],[-31,419.7],[-30.1,427.8]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-20.6,426.6],[-21.5,418.7],[-10.3,417.5],[-9.4,425.3]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-21.5,418.2],[-22.4,411],[-8.8,409.5],[-7.9,416.6]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-45.6,409.8],[-45.8,403.1],[-32.5,402.7],[-32.3,409.4]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-22.7,409.6],[-22.9,402.1],[-10.6,401.7],[-10.4,409.2]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-44.1,400.7],[-44.3,393.4],[-32.8,393.1],[-32.6,400.4]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-23,400.8],[-23.2,392.3],[-8.6,391.9],[-8.4,400.4]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-43.9,392.4],[-44.1,385],[-33,384.7],[-32.8,392.1]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-23.2,391.8],[-23.4,384.5],[-9.2,384.1],[-9,391.5]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-23.4,382.8],[-23.6,376.3],[-12.2,376],[-12,382.5]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-23.6,367.6],[-23.4,361.6],[-13.3,361.9],[-13.5,367.9]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-47.8,360],[-47.6,352.7],[-32.8,353.1],[-33,360.4]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-23.4,361.2],[-23.2,352.8],[-9.8,353.2],[-10,361.6]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-43,344.7],[-42.9,338.5],[-32.4,338.8],[-32.5,345]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-23,345.3],[-22.8,339],[-11.2,339.4],[-11.4,345.6]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-42.4,335.9],[-41.1,327.9],[-30.8,329.6],[-32.1,337.7]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-43.1,327],[-41.8,319.9],[-29.5,322],[-30.7,329.2]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-21.3,331.3],[-19.9,323.2],[-10,324.8],[-11.4,333]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-32.2,278.8],[-31.1,272.2],[-21.2,273.9],[-22.3,280.5]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-12.8,281.7],[-11.8,276],[-1.9,277.7],[-2.9,283.4]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-30.7,271.2],[-29.5,264.3],[-19.8,266],[-21,272.9]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-11.5,274.6],[-10.3,267.5],[3.2,269.9],[2,277]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-33.4,261.8],[-31.1,253.7],[-17.5,257.6],[-19.8,265.6]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-8.4,260.6],[-6.7,254.4],[3.8,257.4],[2.1,263.5]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-26.1,247.1],[-24.3,240.8],[-13.7,243.8],[-15.4,250.1]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-6.4,253.6],[-4.2,245.5],[4.6,248],[2.3,256]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[3.9,222.8],[6.3,216.2],[15.4,219.5],[13.1,226.1]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[6.4,215.9],[8.6,209.7],[17.2,212.8],[15,219]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-7.8,198.2],[-4.2,192.7],[4.6,198.5],[1,204]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[13.5,202.4],[17.9,195.8],[28.1,202.5],[23.8,209.1]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[19.1,194],[22.4,188.9],[31.7,195],[28.4,200]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[23,188],[27.4,181.1],[38.7,188.5],[34.2,195.4]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[33.1,174.8],[37.5,169.5],[44.9,175.6],[40.5,180.9]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[24.9,148.7],[29.5,143.3],[39.7,152],[35.1,157.4]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[42,164.2],[47.5,157.7],[58.5,167.1],[53,173.6]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[33.6,144.1],[37.8,139.2],[45.2,145.5],[41.1,150.4]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[48.3,156.8],[52.6,151.7],[62.5,160.2],[58.2,165.2]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[69,106.7],[73.6,102.9],[82.8,113.8],[78.2,117.6]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[84.4,125],[88.9,121.2],[97.5,131.5],[93,135.3]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[76.5,105.8],[82.4,100.9],[88.9,108.7],[83,113.6]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[89.7,120.5],[94.6,116.4],[101.2,124.3],[96.3,128.4]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[83.4,99.9],[88,96.1],[94.6,103.9],[90,107.7]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[96.2,115.1],[100.7,111.3],[107.4,119.3],[102.9,123.1]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[88.7,92.4],[93.5,88.9],[100.8,99.1],[96,102.5]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[101.5,110.4],[106.4,106.9],[112.2,115],[107.3,118.5]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[107.4,106.2],[113.1,102.1],[121.2,113.3],[115.5,117.4]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[114.3,101.3],[119.6,97.1],[128.7,108.6],[123.4,112.8]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[107.2,80.8],[112.6,76.5],[119.4,85],[114,89.3]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[120,96.7],[125.2,92.6],[133.6,103.2],[128.4,107.3]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[116.6,70],[122.7,65.2],[131.1,75.8],[125,80.6]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[131.3,87.8],[136.6,83.6],[144,92.9],[138.6,97.1]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[129.1,60.2],[134.7,55.8],[143,66.3],[137.4,70.8]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[143.4,78.2],[148.9,73.9],[158,85.3],[152.5,89.6]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[141.5,51.9],[146.2,47.9],[154,57.2],[149.3,61.2]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[155.2,68.7],[160.4,64.3],[169.8,75.5],[164.6,79.9]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[146.8,44.9],[151.8,40.7],[160.9,51.4],[155.9,55.6]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[161.3,63.6],[167.8,58.2],[175.7,67.5],[169.2,73]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[155.1,41.4],[159.9,37.3],[167.3,46.1],[162.5,50.1]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[168.1,57.9],[174,52.9],[181.8,62.2],[175.9,67.2]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[175.1,52],[180.1,47.8],[189.7,59.2],[184.7,63.4]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[158.5,37.1],[153.3,30.6],[160.3,24.9],[165.6,31.4]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[152.2,30.1],[148.3,25.2],[155.7,19.2],[159.6,24.1]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[146.5,23.3],[142.1,17.8],[149.6,11.7],[154,17.1]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[161.3,10.9],[157.2,5.9],[165.6,-.9],[169.6,4.1]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[139.1,18.1],[135,13],[144.4,5.3],[148.6,10.4]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[156.5,5],[151.4,-1.3],[162.9,-10.6],[168,-4.3]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[134.1,16.7],[128.8,20],[122.7,10.2],[128,6.9]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[123.3,-1.5],[117.3,2.3],[111.1,-7.5],[117.2,-11.3]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[126.5,19.7],[119.3,24.1],[114.1,15.6],[121.2,11.2]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[115.3,3.6],[109.8,7],[102.8,-4.2],[108.3,-7.6]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[119.4,26.2],[114,29.5],[107.8,19.5],[113.2,16.2]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[108.6,7.8],[102.3,11.7],[97.4,3.8],[103.6,-.1]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[114,30.5],[108.3,34.1],[101.6,23.4],[107.3,19.8]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[105.1,32.9],[99.4,36.5],[94.1,28.1],[99.8,24.5]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[94.4,16.6],[89.4,19.7],[82.6,8.9],[87.7,5.7]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[98.8,40.2],[93.9,43.3],[87.1,32.4],[92.1,29.3]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[87.9,20.7],[81.2,24.8],[74.7,14.4],[81.3,10.2]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[91.6,43.6],[86.4,46.9],[80.1,36.8],[85.3,33.5]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[80.3,25.4],[75,28.7],[68.6,18.4],[73.9,15.1]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[60.1,38.1],[53.4,42.4],[46.9,32.1],[53.6,27.8]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[53,42.6],[46.9,46.6],[41.7,38.4],[47.8,34.5]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[33.1,55.4],[26.4,59.7],[19.4,48.7],[26.1,44.5]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-176.6,100],[-169.5,96.6],[-164,108],[-171.2,111.4]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-169.1,96.4],[-161.4,92.7],[-156.5,103.2],[-164.1,106.8]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-155.7,90],[-148.4,86.6],[-143.9,96],[-151.2,99.5]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-147.6,86],[-141.9,83.1],[-137.6,91.5],[-143.3,94.4]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-134.1,79.1],[-128.5,76.2],[-123.3,86.3],[-128.9,89.2]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-126.9,75.4],[-120.1,71.8],[-115.9,79.9],[-122.8,83.4]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-119.1,71.4],[-112.4,67.9],[-107.5,77.2],[-114.3,80.7]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-112,67.7],[-106.3,64.7],[-100.1,76.8],[-105.8,79.7]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-104.2,63.1],[-97.9,59],[-91.7,68.3],[-98,72.5]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-91.2,54.5],[-86.1,51.1],[-79.1,61.6],[-84.2,65]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-84.7,50.2],[-78.3,46],[-70.4,57.8],[-76.9,62]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-72.1,41.9],[-66.7,38.2],[-59.4,49.2],[-64.8,52.8]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-64.3,36.7],[-59.3,33.4],[-52,44.4],[-56.9,47.7]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-57.1,31.9],[-52.1,28.6],[-45.4,38.7],[-50.4,42]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[-54.3,-2.4],[-60,1.5],[-67.8,-9.9],[-62.1,-13.8]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-60.9,2.1],[-66.8,6.1],[-73.7,-4],[-67.8,-8]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-68.1,7.1],[-74.3,11.2],[-79.5,3.3],[-73.3,-.8]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-79.7,14.8],[-85.8,18.8],[-92.5,8.8],[-86.4,4.8]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-87.1,19.7],[-92.3,23.1],[-100.3,11],[-95.1,7.5]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-99.3,27.9],[-105.3,31.2],[-110.1,22.6],[-104.1,19.3]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-106.6,31.9],[-113.7,35.9],[-119.2,26],[-112.1,22.1]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[-136.9,48.8],[-142.8,52.1],[-148.3,42.3],[-142.4,39]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[29.1,-58.7],[23.9,-55.2],[17.6,-64.8],[22.8,-68.2]]},{n:"",h:9.149999999999999,school:!1,inferred:!0,p:[[22.3,-54.1],[15.5,-49.6],[7.3,-62.1],[14.1,-66.6]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[8.7,-45.2],[3.6,-41.9],[-1.8,-50.1],[3.3,-53.4]]},{n:"",h:6.1,school:!1,inferred:!0,p:[[1.5,-40.4],[-4.8,-36.3],[-9.9,-44],[-3.6,-48.2]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-6,-35.5],[-12.4,-31.3],[-18.8,-41.1],[-12.4,-45.3]]},{n:"",h:12.2,school:!1,inferred:!0,p:[[-13.6,-30.6],[-18.7,-27],[-26.1,-37.5],[-21,-41.1]]},{n:"",h:15.25,school:!1,inferred:!0,p:[[-19.5,-26.5],[-25.6,-22.1],[-33.1,-32.7],[-26.9,-37.1]]}],sports:[{t:"soccer",p:[[144.7,610.9],[133.4,683.8],[223.1,695.1],[234.1,623]]},{t:"volleyball",p:[[234.1,623],[237.1,623.4],[248.6,629.4],[253.7,637],[257.7,648.7],[258.1,659.1],[256.2,671.4],[251.1,682.5],[242.9,690.7],[233.2,694.6],[223.6,695.2],[223.1,695.1]]},{t:"basketball",p:[[144.7,610.9],[133.4,683.8],[123.6,682.6],[114.3,678.6],[108.5,672.1],[103.4,662],[102.1,648.1],[103.8,636.7],[107.8,624.7],[113.9,616.3],[121.8,611.2],[131.3,609.1]]},{t:"volleyball",p:[[485.2,53.2],[494.3,49.8],[486.9,30.2],[477.8,33.6]]},{t:"volleyball",p:[[468.1,59.1],[477.1,55.6],[469.8,36],[460.7,39.4]]},{t:"basketball",p:[[424.3,134],[414.3,106.9],[401.8,111.6],[411.8,138.6]]},{t:"basketball",p:[[398,63.1],[388,36.1],[375.5,40.7],[385.5,67.8]]},{t:"basketball",p:[[464,66],[454,39],[441.4,43.6],[451.5,70.7]]},{t:"basketball",p:[[269.2,574.8],[283,576.2],[279.8,607.4],[265.9,606]]},{t:"basketball",p:[[252.8,573.6],[266.7,575.1],[263.4,606.4],[249.6,604.9]]},{t:"basketball",p:[[235.4,571.2],[249.3,572.6],[246,603.9],[232.2,602.4]]}],walls:[[[242.5,-166.2],[227.4,-156.1],[63.6,-44.1],[10.7,-6.7],[-43.2,27.9],[-98.7,64.2],[-117.8,73.9],[-147,88.8],[-168.6,99],[-179.4,103.8]],[[276.1,-166.2],[162.9,-90.4],[91.5,-41.8],[-39.3,43.8],[-112,89.5],[-157.6,114.9],[-179.4,125]]],campus:[[[207,412.3],[176,424.8],[106.9,448.6],[107.1,517.2],[75.2,517.2],[74.7,560.1],[29.3,558],[15.5,578],[42.2,620.2],[65.9,646.5],[87.9,652.3],[88.3,677.8],[97.8,692.5],[126.8,716.5],[191.4,728.9],[212.3,729],[241.6,724.2],[281.6,716.6],[312.2,658],[313.7,624.9],[316.6,586.6],[323.9,582.7],[326.1,564.7],[329.3,539.4],[331.6,527.2],[333,487.4],[306.4,487.1],[306.3,494.3],[215.2,492.4],[215.2,479.7],[208.8,479.3]],[[3.8,706.4],[15.3,708.7],[32.4,689.7],[75.2,724.5],[87.8,704.7],[72.8,683.6],[49.1,652.6],[-49.4,690.8],[-52.2,712.8],[-1.3,723.8]]],passage:[[176,424.8],[162,475],[160,558]],campusPaths:[[[176.8,424.8],[156.8,514.8],[159.3,519.8],[164.3,541.1],[254.3,632.3],[266.8,673.6]],[[159.3,533.6],[231.8,604.8],[294.3,613.6]],[[159.3,532.3],[163,534.8],[176.8,541.1],[259.3,532.3]],[[159.3,536.1],[88,654.8],[115.5,682.3],[158,699.8]],[[176.8,426.1],[164.3,432.3]],[[176,424.8],[176,431],[205.5,428.6],[206.8,489.8]],[[141.8,479.8],[176.8,513.6],[203,514.8],[220.5,509.8],[239.3,512.3],[239.3,514.8]],[[180.5,423.6],[189.3,432.3]],[[159.3,536.1],[96.8,562.3],[78,562.3]]],route:[{n:"\u81EA\u5F37\u8857",p:[[13.8,73.4],[41,103.9],[66.1,134]]},{n:"\u4E2D\u83EF\u8DEF",p:[[66.1,134],[50.3,147],[38.1,161.3],[22.2,180.4],[4.2,207.9],[-3.3,228.7],[-9.5,246.7],[-14.9,265.9],[-21.6,304.6],[-27.6,339.6],[-28.3,365],[-28.4,377.2],[-27.6,407.4],[-23.9,439.8],[-15.1,486.4]]},{n:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5",p:[[-15.1,486.4],[27.6,462.4],[108.4,423.3],[167.5,401.5]]}],signals:[[390.5,337.7],[386.8,325.6],[-15.1,486.4],[-21.6,304.6],[171.7,413.3],[167.5,401.5],[487.5,678.6],[-14,496.1]]};var Fi=[["G0",24.189132,120.70864],["G3",24.182289,120.707294],["G4",24.180807,120.70145],["G5",24.171243,120.693295],["G6",24.172194,120.684869],["G7",24.173682,120.670599],["G8",24.171416,120.660455],["G8a",24.167636,120.653674],["G9",24.16199,120.649035],["G10",24.153113,120.646687],["G10a",24.1454,120.6466],["G11",24.1405,120.6466],["G12",24.132606,120.64635],["G13",24.1191,120.6476],["G14",24.1145,120.6401],["G15",24.11073,120.63434],["G17",24.1089,120.6249],["G17",24.110119,120.614053]];var d2=[["\u5317\u5C6F\u7E3D\u7AD9",1,"terminus","\u5317\u5C6F\u6A5F\u5EE0",5537392],["\u820A\u793E",10,"arch","\u4F4F\u5B85\u8857\u5340",6720384],["\u677E\u7AF9",12,"rail","\u81FA\u9435\u677E\u7AF9\u7AD9",6719894],["\u56DB\u7DAD\u570B\u5C0F",11,"wing","\u6821\u5712\u8857\u5340",9084551],["\u6587\u5FC3\u5D07\u5FB7",11,"arch","\u6587\u5FC3\u5D07\u5FB7\u8DEF\u53E3",7902362],["\u6587\u5FC3\u4E2D\u6E05",11,"flat","\u4E2D\u6E05\u8DEF\u53E3",8493960],["\u6587\u83EF\u9AD8\u4E2D",11,"wing","\u6587\u83EF\u9AD8\u4E2D",7837066],["\u6587\u5FC3\u6AFB\u82B1",11,"arch","\u6AFB\u82B1\u8DEF\u53E3",10127246],["\u5E02\u653F\u5E9C",12,"civic","\u5E02\u653F\u4E2D\u5FC3",7902372],["\u6C34\u5B89\u5BAE",11,"flat","\u6C34\u5B89\u5BAE\u5468\u908A",8885900],["\u6587\u5FC3\u68EE\u6797\u516C\u5712",11,"wing","\u6587\u5FC3\u68EE\u6797\u516C\u5712",6786149],["\u5357\u5C6F",11,"arch","\u5357\u5C6F\u8857\u5340",9148033],["\u8C50\u6A02\u516C\u5712",11,"wing","\u8C50\u6A02\u516C\u5712",7904112],["\u5927\u6176",19,"rail","\u81FA\u9435\u5927\u6176\u7AD9",7047056],["\u4E5D\u5F35\u7281",23,"stack","\u4F4F\u5B85\u8857\u5340",8689546],["\u4E5D\u5FB7",18,"stack","\u70CF\u65E5\u8857\u5340",7902341],["\u70CF\u65E5",10,"flat","\u5EFA\u570B\u8DEF",9017738],["\u9AD8\u9435\u81FA\u4E2D\u7AD9",1,"hsr","\u9AD8\u9435\u8F49\u4E58\u5340",6850964]],xi=d2.map(([i,e,t,n,s],r)=>{let[o,a,l]=Fi[r],c=Fi[0],h=(l-c[2])*111320*Math.cos(c[1]*Math.PI/180),f=(c[1]-a)*111320;return{name:i,code:r===16?"G16":o,lat:a,lon:l,x:h,z:f,height:e,style:r,type:t,area:n,color:s,index:r,platform:r===17?"island":"side",floors:r===14?["1F","3F","4F"]:r===13||r===15?["1F","2F","3F"]:r===0?["1F","2F"]:["1F","2F","3F"]}}),jn=16710;var Ou=[11.12,-11.12],p2=[-7.2,-3.6,0,3.6,7.2],m2=1.56,v9=m2/2+.08,g2=Ou.flatMap(i=>p2.map(e=>i+e)).sort((i,e)=>i-e);var Un=1.245;var pc=(i,e,t)=>new W(i,e,t),Aa=1360,Ta=[],_i=[0],ys=xi.map(i=>pc(i.x,0,i.z)),Ea=ys.map((i,e)=>{let t=e?i.clone().sub(ys[e-1]).normalize():ys[1].clone().sub(i).normalize(),n=e<17?ys[e+1].clone().sub(i).normalize():t.clone();return t.add(n).normalize()});for(let i=0;i<=Aa;i++){let e=Math.min(16,Math.floor(i/80)),t=(i-e*80)/80,n=ys[e],s=ys[e+1],r=n.clone().addScaledVector(Ea[e],50),o=s.clone().addScaledVector(Ea[e+1],-50),a;if(t<.1)a=n.clone().lerp(r,t/.1);else if(t>.9)a=o.clone().lerp(s,(t-.9)/.1);else{let l=(t-.1)/.8,c=r.distanceTo(o)*.34;a=new Ys(r,r.clone().addScaledVector(Ea[e],c),o.clone().addScaledVector(Ea[e+1],-c),o).getPoint(l)}Ta.push(a),i&&_i.push(_i[i-1]+a.distanceTo(Ta[i-1]))}var x2=_i[Aa],_r=jn/x2;function Bu(i,e){return pc((e-Fi[0][2])*111320*Math.cos(Fi[0][1]*Math.PI/180)*_r,0,(Fi[0][1]-i)*111320*_r)}var yr=xi.map((i,e)=>_i[e*80]*_r);function _2(i){let e=Math.max(0,Math.min(jn,i))/_r,t=0,n=Aa;for(;n-t>1;){let s=t+n>>1;_i[s]<=e?t=s:n=s}return[t+(e-_i[t])/(_i[n]-_i[t]||1)]}function fc(i){let e=_2(i)[0],t=Math.min(Aa-1,Math.floor(e)),n=e-t,s=Ta[t].clone().lerp(Ta[t+1],n).multiplyScalar(_r),r=Math.min(17,Math.max(0,e/80)),o=Math.min(16,Math.floor(r)),a=Math.max(0,Math.min(1,(r-o-.1)/.8)),l=a*a*(3-2*a);return s.y=Kl.lerp(xi[o].height,xi[o+1].height,l),s}function Ra(i,e=1){let t=Math.max(0,Math.min(jn,i)),n=fc(t),s=fc(Math.min(jn,t+2)).sub(fc(Math.max(0,t-2)));s.y=0,s.normalize(),n.addScaledVector(s,i-t),s.multiplyScalar(e);let r=pc(s.z,0,-s.x);return{p:n,t:s,r}}function mc(i){let e=Math.max(0,Math.min(1,(i-(jn-220))/160));return 2.2+2.03*e*e*(3-2*e)}var dc=new Map,wa=50;function y2(i){let e=Math.hypot(i.hx,i.hz)+1;for(let t=Math.floor((i.x-e)/wa);t<=Math.floor((i.x+e)/wa);t++)for(let n=Math.floor((i.z-e)/wa);n<=Math.floor((i.z+e)/wa);n++){let s=t+","+n;dc.has(s)||dc.set(s,[]),dc.get(s).push(i)}}for(let i=-34;i<jn+34;i+=4){let e=Math.max(0,Math.min(jn,i+2)),t=Ra(e),n=t.p.clone().addScaledVector(t.t,i+2-e);for(let s of[-1,1]){let r=n.clone().addScaledVector(t.r,s*mc(e));y2({x:r.x,z:r.z,y:r.y,hx:1.52,hz:2.08,yaw:Math.atan2(t.t.x,t.t.z),d:e})}}var v2=15,Fn=Bu(...Ie.anchor),Oi=Ra(yr[v2]);function gc(i,e){let t=Oi.p.clone().addScaledVector(Oi.r,i).addScaledVector(Oi.t,e).sub(Fn);return[t.x,t.z]}function xc(i,e){let t=new W(i+Fn.x,Oi.p.y,e+Fn.z).sub(Oi.p);return{x:t.dot(Oi.r),z:t.dot(Oi.t)}}function zu(){return xc(...Ie.exit)}function ku(i){return zu()}function Gu(i){let e=zu();return[[e.x+2,e.z],[e.x,e.z]]}var Mt=(i,e,t,n)=>({x:i,z:e,w:t,l:n}),Ca=i=>Math.max(4,Math.abs(i)*1.85)+(Math.abs(i)>8?2:0);function Hu(i){let e=[],t=[],n=[],s=[],r=[],o=[],a=[],l=-i.height+.015,c=i.height<4||i.index===16,h=i.index===15?1:i.index%2?-1:1;function f(M,y,R,T,g,w="floor"){let L={...Mt(M,y,R,T),y:g,kind:w};return e.push(L),t.push({...Mt(M,y,R,T),lo:g-.22,hi:g,kind:w}),n.push({...Mt(M,y,R,T),y:g-.11,h:.22,kind:w}),L}function u(M,y,R,T,g,w,L="trim"){t.push({...Mt(M,y,R,T),lo:g,hi:w}),n.push({...Mt(M,y,R,T),y:(g+w)/2,h:w-g,kind:L})}function d(M,y,R,T,g,w=2.4){let L=Math.max(1,Math.ceil(Math.abs(g-T)/.175)),P=Math.abs(g-T)>8?2:0,G=Math.sign(R-y),X=(R-y-G*P)/L,$=Math.floor(L/2);function O(K,ee,J,he){for(let D of[-1,1])a.push({x:M+D*w*.245,center:M,z0:K,z1:ee,y0:J,y1:he,width:w*.42,direction:D})}if(P){let K=y+X*$,ee=T+(g-T)*$/L;O(y,K,T,ee),O(K+G*P,R,ee,g)}else O(y,R,T,g);for(let K=0;K<L;K++){let ee=y+X*(K+.5)+(K>=$?G*P:0),J=T+(g-T)*(K+1)/L;f(M,ee,w,Math.abs(X)+.012,J,"step");for(let he of[-1,1])t.push({...Mt(M+he*(w/2+.07),ee,.14,Math.abs(X)+.015),lo:J-.25,hi:J+.92});t.push({...Mt(M,ee,.12,Math.abs(X)+.015),lo:J-.25,hi:J+.92,kind:"balustrade"})}for(let K of[-1,1]){let ee=M+K*(w/2+.07);if(!P)o.push({x:ee,z0:y,z1:R,y0:T,y1:g});else{let J=y+X*$,he=T+(g-T)*$/L;o.push({x:ee,z0:y,z1:J,y0:T,y1:he},{x:ee,z0:J,z1:J+G*P,y0:he,y1:he},{x:ee,z0:J+G*P,z1:R,y0:he,y1:g})}}P&&f(M,y+X*$+G*P/2,w,P+.012,T+(g-T)*$/L,"hall")}if(i.index===15){let y=(l+-4.1)/2;f(32.5,18,35,3.2,-4.1,"bridge"),u(32.5,16.43,35,.09,-4.1,-4.1+1.15,"guard"),u(32.5,19.57,31,.09,-4.1,-4.1+1.15,"guard"),f(50,18,4,3.2,-4.1,"bridge"),d(50,32,19.6,y,-4.1,2.8),f(52,33.5,7,3,y,"bridge"),d(54,18,32,l,y,2.8),f(55.25,18,4.5,3.2,l,"bridge");for(let R of[36,40])t.push({...Mt(R,0,3.1,95),lo:l,hi:l+.4,kind:"rail"})}if(e.push({...Mt(0,0,66,180),y:l,kind:"ground"}),i.platform==="island")e.push({...Mt(0,0,5.1,61),y:Un});else for(let M of[-1,1])e.push({...Mt(M*5.55,0,3.45,61),y:Un});if(c){let y=Ca(6-l);if(d(h*24,6+y,6,l,6),f(h*21.9,4.4,6.6,3.2,6,"hall"),f(h*18.5,-12,4.2,40,6,"hall"),f(0,-30,40,4,6,"hall"),u(h*16.42,-12.6,.09,30.8,6,6+1.02,"guard"),i.index===0){f(27.7,-13.5,14.2,34,6,"hall");for(let[R,T]of[[-28,-18],[-6,2.8]])u(20.58,(R+T)/2,.09,T-R,6,6+1.02,"guard");u(34.75,-13.5,.09,34,6,6+1.02,"guard");for(let R of[-30.45,3.45])u(27.7,R,14.2,.09,6,6+1.02,"guard");for(let R of[-24,-17,-10,-3])t.push({...Mt(32,R,1.6,3.4),lo:6,hi:6+1.05,kind:"seat"})}else u(h*20.58,-12.6,.09,30.8,6,6+1.02,"guard");if(u(0,-31.94,39.8,.09,6,6+1.02,"guard"),i.platform==="island")d(0,-17,-28,Un,6,2);else for(let R of[-1,1])d(R*9.5,-17,-28,Un,6),f(R*8.6,-17,4.8,3.2,Un,"hall");r.push({x:h*20,z:4,y:6},{x:h*20,z:8,y:6}),s.push({x:h*18.5,z:0,y:6});for(let R of[-1,1])u(h*18.5+R*1.39,0,1.5,.48,6,6+1.12,"gate");for(let R of[-17,17])u(R,-30,.65,.65,l,6-.22,"column");u(h*18.5,-12,.5,.5,l,6-.22,"column")}else{f(0,0,32,49,-4.1,"hall");let y=Ca(-4.1-l);d(h*18.5,5+y,5,l,-4.1),f(h*18.5,3.45,3.8,3.1,-4.1,"hall"),f(h*16.2,3.45,2.4,3.1,-4.1,"hall");for(let T of[-15.94,15.94]){let g=i.index===15&&T>0?[[-24.4,1.8],[5.2,16.3],[19.7,24.4]]:Math.sign(T)===h?[[-24.4,1.8],[5.2,24.4]]:[[-24.4,24.4]];for(let[w,L]of g)u(T,(w+L)/2,.09,L-w,-4.1,-4.1+1.02,"guard")}for(let T of[-24.44,24.44])u(0,T,31.9,.09,-4.1,-4.1+1.02,"guard");if(i.platform!=="island")for(let T of[-1,1]){let g=-21-i.index%3*.55,w=g+(Un- -4.1)*1.85;d(T*9.5,w,g,-4.1,Un),f(T*8.6,g-1.6,4.8,3.2,Un,"hall")}r.push({x:h*12,z:12,y:-4.1},{x:h*8.5,z:12,y:-4.1});for(let T of[-12,-8,-4,0,4,8,12])s.push({x:T,z:0,y:-4.1});let R=-16;for(let T of s){let g=T.x-.64;g>R&&u((R+g)/2,0,g-R,.48,-4.1,-4.1+1.12,"gate"),R=T.x+.64}R<16&&u((R+16)/2,0,16-R,.48,-4.1,-4.1+1.12,"gate");for(let T of[-15.7,15.7])for(let g of[-22,-12,12,22])T===h*15.7&&g===12||u(T,g,.3,.3,-4.1,-4.1+2.6,"column");for(let T of[-22,-12,12,22])u(0,T,1.1,1.4,l,-1.425,"column");for(let T of[-14,14])for(let g of[-21,21])u(T,g,.55,.55,l,-4.1-.22,"column")}for(let M of r)u(M.x,M.z,.95,.65,M.y,M.y+1.7,"machine");if(c)for(let M of s)for(let y of[-1,1])u(M.x+y*1.36,M.z,.72,.48,M.y,M.y+1.12,"gate");if(i.type==="rail"||i.type==="hsr"){let M=i.index===17?-42:42;t.push({...Mt(M,0,12,75),lo:l,hi:l+5})}i.type==="terminus"&&t.push({...Mt(-h*27,-14,12,42),lo:l,hi:l+6});let m=mc(yr[i.index]),b=Math.max(4,Math.abs((c?6:-4.1)-l)*1.85);for(let M of[h*(c?24:18.5)-1.8,h*(c?24:18.5)+1.8])t.push({...Mt(M,(c?6:5)+b+1.5,.09,.09),lo:l,hi:l+2.5});for(let M of[-1,1])t.push({...Mt(M*m,0,3.08,68),lo:-.05,hi:4.75});if(i.index===0){e.push({...Mt(25.5,-4,25,72),y:l,kind:"ground"}),e.push({...Mt(24,49,24,32),y:l,kind:"ground"});let M=(y,R,T,g,w,L,P)=>t.push({...Mt(y,R,T,g),lo:w,hi:L,kind:P});for(let y=-40;y<=34;y+=10)for(let R of[-11.5,36,...[-40,-10,20].includes(y)?[12]:[]])M(R,y,.78,.78,l,13,"column");M(37.3,-3,.16,74,l,12,"wall"),M(12.5,-39.9,51,.18,l,10,"wall");for(let y of[-25,-17,-9,-1])M(31.15,y,1.6,3.4,l,l+1.1,"seat");for(let y of[13.3,34.7])for(let R of[35,47.5])M(y,R,.48,.48,l,l+4.65,"column");for(let y=0;y<3;y++)M(16+y*7.6,63.2,4.3,1.75,l,l+1.55,"vehicle")}let x=i.platform==="island"?[0]:[-1,1];for(let M of x){let y=M*5.55,R=i.platform==="island"?5.1:3.45;t.push({...Mt(y,0,R,62),lo:.625,hi:Un});for(let T of[-27,-18,-9,0,9,18,27]){if(i.height<4&&T<-14)continue;let g=i.platform==="island"?0:y+M*.7;t.push({...Mt(g,T,.24,.24),lo:.97,hi:5.07})}}let p=h*(c?24:18.5),_=(c?6:5)+Ca((c?6:-4.1)-l);t.push({...Mt(h*30,_-5.7,3.2,9.5),lo:l,hi:l+1.3});for(let M of[-1,1]){t.push({...Mt(p+M*3.3,_+7,.78,2.5),lo:l,hi:l+.55});for(let y of[-4,14])t.push({...Mt(p+M*6.5,_+y,2.05,2.05),lo:l,hi:l+5.2});for(let y of[1.5,5.5,9.5,13.5])t.push({...Mt(p+M*4.1,_+y,.2,.2),lo:l,hi:l+.85})}return{s:i,ground:l,upper:c,entry:h,entryRun:Ca((c?6:-4.1)-l),surfaces:e,blocks:t,parts:n,gates:s,machines:r,flights:o,escalators:a}}var vr={x0:190.5,x1:203.8,z0:443,z1:505.5};function _c(i){return 174.5+8.8*i*i}function Vu(i,e){if(e>=473&&e<=474.6&&i>=181.1&&i<=185.9)return 3.25+.16;let t=(e-457)/16;return t<0||t>1||Math.abs(i-_c(t))>2.15?null:.16+t*3.25}function Wu(i,e,t){if(e<440||e>510||((i-186.4)/4.8)**2+((e-486.7)/6.4)**2<1.12)return!1;let n=[];for(let r=0;r<t.length;r++){let o=t[r],a=t[(r+1)%t.length];o[1]>e!=a[1]>e&&n.push(o[0]+(a[0]-o[0])*(e-o[1])/(a[1]-o[1]))}if(!n.length)return!1;let s=Math.min(...n);return i>=s-2.25&&i<=s+.02}function Ia(i){let e=[];for(let t=0;t<i.length;t++){let n=i[t],s=i[(t+1)%i.length],r=s[0]-n[0],o=s[1]-n[1],a=Math.hypot(r,o);if(!(a<.4))for(let l=.2;l<a;l+=5.8){let c=[n[0]+r*l/a,n[1]+o*l/a];Math.abs(c[0]-203.8)<.5&&Math.abs(c[1]-465)<2.2||e.push(c)}}return e}var M2=[["\u6821\u5B89\u4E2D\u5FC3","\u4E16\u754C\u4E4B\u7A97","\u6559\u52D9\u8655"],["\u9AD8\u4E09 12","\u9818\u822A\u6559\u5BA4","\u9AD8\u4E09 9","\u9AD8\u4E09 10","\u5B78\u52D9\u8655"],["BioLab \u751F\u7269\u79D1\u6280\u4E2D\u5FC3","\u9AD8\u4E09 8","\u9AD8\u4E09 7","\u9AD8\u4E09 6","\u7E3D\u52D9\u8655"],["\u9AD8\u4E09 11","\u9AD8\u4E09 5","\u9AD8\u4E09 4","\u9AD8\u4E09 1","\u6703\u8A08\u5BA4","\u7A3D\u6838\u5BA4"],["\u9AD8\u4E2D\u90E8\u591A\u529F\u80FD\u6559\u5BA4","\u9AD8\u4E09 3","\u9AD8\u4E09 2","\u4EBA\u529B\u8CC7\u6E90\u767C\u5C55\u8655","\u8463\u4E8B\u9577\u5BA4","\u6821\u9577\u5BA4"]],S2=[["\u4E16\u754C\u4E4B\u7A97","\u6559\u52D9\u8655","\u7A7F\u5802",""],["\u9818\u822A\u6559\u5BA4","\u9AD8\u4E09 9","\u9AD8\u4E09 10","\u5B78\u52D9\u8655"],["\u9AD8\u4E09 8","\u9AD8\u4E09 7","\u9AD8\u4E09 6","\u7E3D\u52D9\u8655"],["\u9AD8\u4E09 5","\u9AD8\u4E09 4","\u9AD8\u4E09 1","\u6703\u8A08\u5BA4\u30FB\u7A3D\u6838\u5BA4"],["\u9AD8\u4E09 3","\u9AD8\u4E09 2","\u4EBA\u529B\u8CC7\u6E90\u767C\u5C55\u8655","\u8463\u4E8B\u9577\u5BA4\u30FB\u6821\u9577\u5BA4"]],b2=["\u5982\u610F\u821E\u53F0","","\u627F\u6B63\u5EF3","TED \u8B1B\u5802","\u6821\u53CB\u6703\u9928"];function E2(i){return i<0||i>=5?[]:[{name:M2[i][0],z:447.35,half:4.15},...S2[i].map((e,t)=>({name:e,z:463.5+t*8,half:4})),{name:b2[i],z:502.5,half:3}]}function w2(i){let e=E2(i),t=[],n=[];for(let s of e){t.push({x:194.2,z:s.z-s.half,w:7.4,l:.16});for(let[r,o]of[[s.z-s.half,s.z-.65],[s.z+.65,s.z+s.half]])t.push({x:197.9,z:(r+o)/2,w:.16,l:o-r});if(s.name.startsWith("\u9AD8\u4E09"))for(let r of[191.7,193.2,194.7,196.2])for(let o of[-1.9,0,1.9])n.push({x:r,z:s.z+o,w:.95,l:.65})}for(let s of[451.5,459.5,491.5,499.5])t.push({x:194.2,z:s,w:7.4,l:.16});for(let s of[455.5,495.5]){for(let[r,o]of[[s-4,s-.75],[s+.75,s+4]])t.push({x:197.9,z:(r+o)/2,w:.16,l:o-r});for(let r of[-2.6,2.6])t.push({x:192.5,z:s+r,w:3.6,l:.12})}return t.push({x:190.6,z:471.3,w:.16,l:55.8}),e.length&&t.push({x:194.2,z:e.at(-1).z+e.at(-1).half,w:7.4,l:.16}),{rooms:e,walls:t,desks:n}}var Xu=Array.from({length:6},(i,e)=>w2(e));function Bi(i,e){return i>=vr.x0&&i<=vr.x1&&e>=vr.z0&&e<=vr.z1||i>=176.5&&i<vr.x0&&e>=499.7&&e<=505.5}function T2(i,e,t){return i>=201&&i<=203.3&&e>=475&&e<=483&&t<5?t*3.25+Math.max(0,Math.min(1,(483-e)/8))*3.25+.16:t*3.25+.16}function Pa(i,e,t,n,s){if(!Bi(t,n)||!Bi(i,e)&&s>.6)return null;let r=t>=201&&t<=203.3&&n>=475&&n<=483,o=[];for(let h=0;h<6;h++)r&&h<5&&o.push(T2(t,n,h)),(!r||h===5)&&o.push(h*3.25+.16);let a=o.sort((h,f)=>Math.abs(h-s)-Math.abs(f-s))[0];if(Math.abs(a-s)>.55)return null;let l=h=>Math.abs(t-h.x)<h.w/2+.18&&Math.abs(n-h.z)<h.l/2+.18,c=Xu[Math.min(5,Math.floor((a-.15)/3.25))];return c.walls.some(l)||c.desks.some(l)||a>.6&&t>203.45&&Math.abs(n-465)>1.1||t<176.8||n<443.3||n>505.2?null:a}function qu(i,e,t,n){for(let a=0;a<6;a++){let l=a*3.25+.16;if(a===5)continue;let{rooms:c,walls:h,desks:f}=Xu[a];for(let u of h)e(i,u.x,l+1.35,u.z,u.w,2.7,u.l,14078396);for(let u of c){(u.name.startsWith("\u9AD8\u4E09")||u.name.includes("\u6559\u5BA4"))&&e(i,194.3,l+1.45,u.z-u.half+.18,3.4,1.15,.05,3432272),e(i,198.02,l+1.65,u.z+1.38,.08,.36,.88,7507330),n&&u.name&&n(u.name,198.065,l+1.65,u.z+1.38);for(let d of f.filter(m=>Math.abs(m.z-u.z)<u.half))e(i,d.x,l+.74,d.z,.95,.09,.65,11635296),e(i,d.x,l+.35,d.z,.12,.7,.42,7507330),e(i,d.x,l+.42,d.z+.52,.44,.09,.42,11635296),e(i,d.x,l+.22,d.z+.52,.12,.42,.32,7507330);u.name&&!u.name.startsWith("\u9AD8\u4E09")&&(e(i,194.4,l+.73,u.z,1.8,.12,.9,11635296),e(i,194.4,l+.35,u.z,.22,.7,.65,7507330))}for(let u of[455.5,495.5]){n&&n("\u7121\u969C\u7919\u5EC1\u6240",198.065,l+1.65,u+1.38);for(let d of[-2,0,2])e(i,192,l+.38,u+d,.7,.65,.55,15067104),e(i,196.1,l+.82,u+d,.65,.14,.65,14278357)}for(let u of[179,182,185,188])e(i,u,l+.43,504.6,1.8,.12,.55,11635296),e(i,u,l+.22,504.6,.14,.42,.38,7507330);e(i,200.9,l+.92,479,.08,.09,8,7507330);for(let u=475;u<=483;u+=1.6)e(i,200.9,l+.46,u,.06,.92,.06,7507330);if(a<5)for(let u=0;u<20;u++){let d=483-(u+.5)*8/20,m=(u+1)*3.25/20;e(i,202.15,l+m-.08,d,2.05,.16,.405,12171690)}}for(let a of[463.85,466.15])e(i,203.82,1.4,a,.16,2.5,.14,7507330);e(i,203.82,2.67,465,.16,.18,2.45,7507330),t&&t(i,"\u660E\u9053\u6A13","MINGDAO BUILDING",203.93,2.9,465,Math.PI/2,2.5,"#386a50")}var Na=Hu(xi[15]),Yu=ku(Na),Zu=gc(Yu.x,Yu.z);function xt(i,e,t){let n=t[0]-e[0],s=t[1]-e[1],r=Math.max(0,Math.min(1,((i[0]-e[0])*n+(i[1]-e[1])*s)/(n*n+s*s||1)));return Math.hypot(i[0]-e[0]-r*n,i[1]-e[1]-r*s)}function Ct(i,e){let t=!1;for(let n=0,s=e.length-1;n<e.length;s=n++){let r=e[n],o=e[s];r[1]>i[1]!=o[1]>i[1]&&i[0]<(o[0]-r[0])*(i[1]-r[1])/(o[1]-r[1])+r[0]&&(t=!t)}return t}function Mr(i,e){let t=1/0;for(let n=0;n<e.length;n++)t=Math.min(t,xt(i,e[n],e[(n+1)%e.length]));return t}function Fa(i){return kt.slice(1).some((e,t)=>xt(i,kt[t],e)<2.4)||Ie.passage.slice(2).some((e,t)=>xt(i,Ie.passage[t+1],e)<2.4)}function Mc(){let i=[],e=Gu(Na).map(t=>gc(...t));for(let t of Ie.walls)for(let n=1;n<t.length;n++){let s=t[n-1],r=t[n],o=Math.ceil(Math.hypot(r[0]-s[0],r[1]-s[1]));for(let a=0;a<o;a++){let l=d=>[s[0]+(r[0]-s[0])*d/o,s[1]+(r[1]-s[1])*d/o],c=l(a),h=l(a+1),f=[(c[0]+h[0])/2,(c[1]+h[1])/2],u=e.slice(1).some((d,m)=>xt(f,e[m],d)<2.4);xt(Ie.gate,c,h)>11&&!u&&i.push([c,h])}}return i}var A2=Mc(),La=new Map,vs=20,$u=Ie.buildings.find(i=>i.n==="\u660E\u9053\u6A13").p,R2=Ia($u),Oa=[],Ba=[],za=[],ka=[],Da=[Ie.passage[1][0]-Ie.gate[0],Ie.passage[1][1]-Ie.gate[1]],yc=Math.hypot(...Da),en={inward:Da.map(i=>i/yc),right:[Da[1]/yc,-Da[0]/yc]};function br(i,e){return[Ie.gate[0]+en.right[0]*i+en.inward[0]*e,Ie.gate[1]+en.right[1]*i+en.inward[1]*e]}var kt=[...[[0,0],[-7,13],[-15,24],[-19,38],[-17,45],[-7,53],[0,60]].map(([i,e])=>br(i,e)),...Ie.passage.slice(2)];function Ms(i){return kt.slice(2,5).some((e,t)=>xt(i,kt[t+1],e)<5.6)||xt(i,kt[4],kt[5])<5.6}var Sc=Ie.campusPaths.map(i=>{if(Math.hypot(i[0][0]-Ie.gate[0],i[0][1]-Ie.gate[1])>3||i.length<3)return i;let e=i.slice(1).filter(t=>(t[0]-Ie.gate[0])*en.inward[0]+(t[1]-Ie.gate[1])*en.inward[1]>60);return[...kt.slice(0,7),...e]}),C2=[-1,1].map(i=>br(i*5.4,1.8));function Ku(i,e,t,n,s,r){for(let o=Math.floor((t-1)/vs);o<=Math.floor((s+1)/vs);o++)for(let a=Math.floor((n-1)/vs);a<=Math.floor((r+1)/vs);a++){let l=o+","+a;La.has(l)||La.set(l,[]),La.get(l).push({kind:i,value:e})}}for(let i of Ie.buildings){let e=i.p.map(n=>n[0]),t=i.p.map(n=>n[1]);Ku("building",i,Math.min(...e),Math.min(...t),Math.max(...e),Math.max(...t))}for(let i of A2)Ku("wall",i,Math.min(i[0][0],i[1][0]),Math.min(i[0][1],i[1][1]),Math.max(i[0][0],i[1][0]),Math.max(i[0][1],i[1][1]));function wn(i){if(Math.hypot(i[0]-178.7,i[1]-484.8)<2.35)return!0;let[[e,t],[n,s]]=Ie.bounds;if(i[0]<e+1||i[0]>n-1||i[1]<t+1||i[1]>s-1)return!0;if(Math.hypot(i[0],i[1])<150){let c=xc(...i),h=Na.ground;if(Na.blocks.some(f=>f.lo<h+1.72&&f.hi>h+.05&&Math.abs(c.x-f.x)<f.w/2+.22&&Math.abs(c.z-f.z)<f.l/2+.22))return!0}if(C2.some(c=>Math.hypot(c[0]-i[0],c[1]-i[1])<.8))return!0;let r=i[0]-Ie.gate[0],o=i[1]-Ie.gate[1],a=r*en.right[0]+o*en.right[1],l=r*en.inward[0]+o*en.inward[1];if(a<-6.9&&a>-9.5&&l>.5&&l<4.7||Oa.some(c=>Math.hypot(c.p[0]-i[0],c.p[1]-i[1])<.48)||Ba.some(c=>Math.hypot(c.p[0]-i[0],c.p[1]-i[1])<1.05)||ka.some(c=>Math.hypot(c[0]-i[0],c[1]-i[1])<1.4)||za.some(c=>Math.hypot(c.p[0]-i[0],c.p[1]-i[1])<.82)||typeof On<"u"&&On.some(c=>Math.hypot(c[0]-i[0],c[1]-i[1])<.55))return!0;for(let{kind:c,value:h}of La.get(Math.floor(i[0]/vs)+","+Math.floor(i[1]/vs))||[])if(c==="wall"){if(xt(i,...h)<.48)return!0}else{if(h.n==="\u8F38\u667A\u5927\u6A13"&&Ms(i)||h.school&&Fa(i))continue;if(h.n==="\u660E\u9053\u6A13"){if(R2.some(f=>Math.hypot(f[0]-i[0],f[1]-i[1])<.45))return!0;continue}if(Ct(i,h.p)||Mr(i,h.p)<.3)return!0}return!1}var On=[];{let i=317,e=()=>(i=i*16807%2147483647,(i-1)/2147483646);for(let t=0;t<1800&&On.length<75;t++){let n=[15+e()*318,414+e()*314];!Ie.campus.some(s=>Ct(n,s))||wn(n)||Ie.buildings.some(s=>Ct(n,s.p)||Mr(n,s.p)<3)||Ie.sports.some(s=>Ct(n,s.p)||Mr(n,s.p)<3)||Ie.campusPaths.some(s=>s.slice(1).some((r,o)=>xt(n,s[o],r)<2.5))||kt.slice(1).some((s,r)=>xt(n,kt[r],s)<4)||On.some(s=>Math.hypot(s[0]-n[0],s[1]-n[1])<7)||On.push(n)}}for(let i of Ie.campusPaths)for(let e=1;e<i.length;e++){let t=i[e-1],n=i[e],s=n[0]-t[0],r=n[1]-t[1],o=Math.hypot(s,r);if(!(o<12))for(let a=7;a<o-4;a+=19)for(let l of[-1,1]){let c=[t[0]+s*a/o-r/o*l*2.65,t[1]+r*a/o+s/o*l*2.65];if(!(wn(c)||!Ie.campus.some(h=>Ct(c,h)))&&!Ie.sports.some(h=>Ct(c,h.p)||Mr(c,h.p)<2)&&!Ie.campusPaths.some(h=>h.slice(1).some((f,u)=>xt(c,h[u],f)<1.8))&&!kt.slice(1).some((h,f)=>xt(c,kt[f],h)<4)){Ba.push({p:c,yaw:Math.atan2(-r,s)});break}}}for(let i of[[169,482],[177,487],[179,481],[168,450],[166,478],[174,491]])wn(i)||!Ie.campus.some(e=>Ct(i,e))||Ie.buildings.some(e=>Ct(i,e.p)||Mr(i,e.p)<2)||Ie.campusPaths.some(e=>e.slice(1).some((t,n)=>xt(i,e[n],t)<2.6))||On.some(e=>Math.hypot(e[0]-i[0],e[1]-i[1])<3.5)||ka.push(i);function I2(i){return Math.hypot(i[0]-Zu[0],i[1]-Zu[1])<1.8}function Ga(i,e){let t=(n,s)=>{let r=s[0]-n[0],o=s[1]-n[1],a=Math.hypot(r,o)||1;return[-o/a,r/a]};return i.map((n,s)=>{let r=t(i[Math.max(0,s-1)],i[Math.max(1,s)]),o=t(i[Math.min(s,i.length-2)],i[Math.min(s+1,i.length-1)]),a=r[0]+o[0],l=r[1]+o[1],c=Math.hypot(a,l)||1,h=a/c,f=l/c,u=e/Math.max(.55,h*o[0]+f*o[1]);return[n[0]+h*u,n[1]+f*u]})}var P2=[5.8,5.8,12],vc=Ie.exit,Er=Ie.route.map((i,e)=>{let t=null,n=1/0,s=P2[e]/2+.8;for(let r of[-s,s,-s*.55,s*.55,-1,1]){let o=Ga(i.p,r),a=Math.hypot(o[0][0]-vc[0],o[0][1]-vc[1])+Math.abs(Math.abs(r)-s)*3;e===Ie.route.length-1&&(a+=Math.hypot(o.at(-1)[0]-Ie.gate[0],o.at(-1)[1]-Ie.gate[1]));for(let l=1;l<o.length;l++){let c=o[l-1],h=o[l],f=Math.ceil(Math.hypot(h[0]-c[0],h[1]-c[1])/2);for(let u=0;u<=f;u++)wn([c[0]+(h[0]-c[0])*u/f,c[1]+(h[1]-c[1])*u/f])&&(a+=25)}a<n&&(n=a,t=o)}return vc=t.at(-1),{n:i.n,p:t}}),Bt=[Ie.exit,...Er.flatMap(i=>i.p),Ie.gate],zi=[];for(let i=1;i<Bt.length;i++){let e=Bt[i-1],t=Bt[i],n=t[0]-e[0],s=t[1]-e[1],r=Math.hypot(n,s);if(r){for(let o of Ie.roads)if(!["footway","path","pedestrian","cycleway"].includes(o.t))for(let a=1;a<o.p.length;a++){let l=o.p[a-1],c=o.p[a],h=c[0]-l[0],f=c[1]-l[1],u=n*f-s*h;if(Math.abs(u)<r*Math.hypot(h,f)*.65)continue;let d=((l[0]-e[0])*f-(l[1]-e[1])*h)/u,m=((l[0]-e[0])*s-(l[1]-e[1])*n)/u;if(d<0||d>1||m<0||m>1)continue;let b=[e[0]+d*n,e[1]+d*s];if(zi.some(p=>Math.hypot(p.p[0]-b[0],p.p[1]-b[1])<8))continue;let x=(Ie.signals||[]).some(p=>Math.hypot(p[0]-b[0],p[1]-b[1])<16&&o.p.slice(1).some((_,M)=>xt(p,o.p[M],_)<o.w/2+5));zi.push({p:b,dir:[n/r,s/r],half:o.w*r*Math.hypot(h,f)/(2*Math.abs(u)),road:o.n,signal:x})}}}function bc(i,e=null){return(i+(e?Math.abs(Math.round(e.p[0]+e.p[1]))%12:0))%42<18}function L2(i,e,t){return zi.some(n=>{if(!n.signal||bc(t,n))return!1;let s=l=>(l[0]-n.p[0])*n.dir[0]+(l[1]-n.p[1])*n.dir[1],r=s(i),o=s(e);return Math.abs((e[0]-n.p[0])*-n.dir[1]+(e[1]-n.p[1])*n.dir[0])<2&&Math.abs(r)>=n.half&&Math.abs(o)<n.half})}for(let[i,e]of Er.entries())for(let t=1;t<e.p.length;t++){let n=e.p[t-1],s=e.p[t],r=s[0]-n[0],o=s[1]-n[1],a=Math.hypot(r,o);if(a<12)continue;let l=Math.max(1,Math.floor(a/42));for(let c=0;c<l;c++){let h=(c+.5)/l,f=n[0]+r*h,u=n[1]+o*h;for(let d of[1,-1]){let m=[f-o/a*d*1.8,u+r/a*d*1.8];if(!(wn(m)||Bt.slice(1).some((x,p)=>xt(m,Bt[p],x)<1.35)||!Ie.roads.some(x=>x.p.slice(1).some((p,_)=>{let M=xt(m,x.p[_],p);return M>=x.w/2&&M<x.w/2+2.5})))){Oa.push({p:m,dir:[r/a,o/a],name:e.n,sign:c===0&&t===1,road:i});break}}}}for(let i of Er)for(let e=1;e<i.p.length;e++){let t=i.p[e-1],n=i.p[e],s=n[0]-t[0],r=n[1]-t[1],o=Math.hypot(s,r);if(!(o<10))for(let a=4;a<o-3;a+=13)for(let l of[-1,1]){let c=[t[0]+s*a/o-r/o*l*1.9,t[1]+r*a/o+s/o*l*1.9];if(!(wn(c)||Bt.slice(1).some((f,u)=>xt(c,Bt[u],f)<1.5)||zi.some(f=>Math.hypot(c[0]-f.p[0],c[1]-f.p[1])<f.half+5)||!Ie.roads.some(f=>f.p.slice(1).some((u,d)=>{let m=xt(c,f.p[d],u);return m>=f.w/2-.2&&m<f.w/2+2.4})))){za.push({p:c,yaw:Math.atan2(-r,s)+l*.65});break}}}var Ju=[0];for(let i=1;i<Bt.length;i++)Ju.push(Ju[i-1]+Math.hypot(Bt[i][0]-Bt[i-1][0],Bt[i][1]-Bt[i-1][1]));var D2=3.1,N2=6.2,Sr=class{constructor(e=Ie.exit){this.pos=[...e];let t=Math.hypot(e[0]-Ie.exit[0],e[1]-Ie.exit[1])>15?Ie.exit:Bt[1];this.yaw=Math.atan2(t[0]-e[0],t[1]-e[1]),this.pitch=0,this.guide=!0,this.third=!1,this.height=.15,this.clock=0,this.waiting=!1}look(e,t){this.yaw-=e,this.pitch=Math.max(-1.25,Math.min(1.25,this.pitch+t))}move(e,t,n,s){this.clock+=n,this.waiting=!1;let r=Math.cos(this.yaw),o=Math.sin(this.yaw),a=(s?N2:D2)*n,l=(e*o-t*r)*a,c=(e*r+t*o)*a,h=Math.max(1,Math.ceil(Math.hypot(l,c)/.12));for(let f=0;f<h;f++){let u=this.pos[0]+l/h,d=this.pos[1]+c/h,m=(b,x)=>{let[p,_]=this.pos;if(L2(this.pos,[b,x],this.clock))return this.waiting=!0,!1;let M=Vu(b,x);if(M!==null&&Math.abs(M-this.height)<.55)return this.pos=[b,x],this.height=M,!0;if(this.height>2.9&&this.height<3.9&&Wu(b,x,$u))return this.pos=[b,x],this.height=3.25+.16,!0;if(Bi(b,x)){if(this.height<.6&&wn([b,x]))return!1;let y=Pa(p,_,b,x,this.height);return y===null?!1:(this.pos=[b,x],this.height=y,!0)}if(Bi(p,_)){if(this.height>.6||wn([b,x]))return!1}else{if(this.height>.6)return!1;if(wn([b,x])&&!(b>=203.8&&b<=204.6&&Math.abs(x-465)<1))return!1}return this.pos=[b,x],this.height=.15,!0};m(u,d)||(m(u,this.pos[1]),m(this.pos[0],d))}}get nearStation(){return I2(this.pos)}get nearGate(){return Math.hypot(this.pos[0]-Ie.gate[0],this.pos[1]-Ie.gate[1])<6}get inCampus(){return Ie.campus.some(e=>Ct(this.pos,e))}get distance(){return Math.round(Math.hypot(this.pos[0]-Ie.gate[0],this.pos[1]-Ie.gate[1]))}};var U2=[13811104,14799028,11912637,13014140,14007699,11583684,13940900,12961450,14731437,12039336],F2=[13813941,14141872,11978432,14143675],Ec=new Map;function tf(i){return Ec.has(i)||Ec.set(i,new qe(i)),Ec.get(i)}var Bn=class i{constructor(e=!0){this.p=[],this.uv=[],this.c=[],this.i=[],this.chunks=e?new Map:null}face(e,t=16777215,n=null){if(this.chunks){let o=e.reduce((c,h)=>c+h[0],0)/e.length,a=e.reduce((c,h)=>c+h[2],0)/e.length,l=Math.floor(o/90)+","+Math.floor(a/90);this.chunks.has(l)||this.chunks.set(l,new i(!1)),this.chunks.get(l).face(e,t,n);return}let s=this.p.length/3,r=tf(t);for(let o=0;o<e.length;o++)this.p.push(...e[o]),this.c.push(r.r,r.g,r.b),this.uv.push(...n?.[o]||[0,0]);for(let o=1;o<e.length-1;o++)this.i.push(s,s+o,s+o+1)}flat(e,t,n,s=0){if(e.length<3)return;let r=e.map(a=>new Ze(...a)),o=cs.triangulateShape(r,[]);for(let a of o)this.face(a.map(l=>[e[l][0],t,e[l][1]]),n,s?a.map(l=>[e[l][0]/s,e[l][1]/s]):null)}box(e,t,n,s,r,o,a,l){let c=Math.cos(a),h=Math.sin(a),f=[];for(let u of[t-r/2,t+r/2])for(let[d,m]of[[-s/2,-o/2],[s/2,-o/2],[s/2,o/2],[-s/2,o/2]])f.push([e+d*c+m*h,u,n-d*h+m*c]);for(let u of[[0,3,2,1],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])this.face(u.map(d=>f[d]),l)}cylinder(e,t,n,s,r,o,a=12){for(let l=0;l<a;l++){let c=l*Math.PI*2/a,h=(l+1)*Math.PI*2/a,f=[e+Math.cos(c)*s,n+Math.sin(c)*s],u=[e+Math.cos(h)*s,n+Math.sin(h)*s];this.face([[f[0],t-r/2,f[1]],[u[0],t-r/2,u[1]],[u[0],t+r/2,u[1]],[f[0],t+r/2,f[1]]],o),this.face([[e,t+r/2,n],[f[0],t+r/2,f[1]],[u[0],t+r/2,u[1]]],o)}}finish(e,t,n=!1){if(this.chunks){for(let o of this.chunks.values())o.finish(e,t,n);return}if(!this.i.length)return;let s=new $t;s.setAttribute("position",new mt(this.p,3)),s.setAttribute("uv",new mt(this.uv,2)),s.setAttribute("color",new mt(this.c,3)),s.setIndex(this.i),s.computeVertexNormals(),s.computeBoundingSphere();let r=new vt(s,t);r.castShadow=n,r.receiveShadow=!0,e.add(r)}};function ln(i,e,t,n,s,r){let o=t[0]-e[0],a=t[1]-e[1],l=Math.hypot(o,a);if(l<.01)return;let c=-a/l*n/2,h=o/l*n/2,f=[[e[0]+c,s,e[1]+h],[t[0]+c,s,t[1]+h],[t[0]-c,s,t[1]-h],[e[0]-c,s,e[1]-h]];i.face(f,r,f.map(u=>[u[0]/3,u[2]/3]))}function Qu(i){let t=new Uint8Array(65536),n=1937;for(let r=0;r<128;r++)for(let o=0;o<128;o++){n=n*16807%2147483647;let l=(i&&(r%32===0||(o+Math.floor(r/32)%2*16)%32===0)?188:i?239:225)+(n/2147483647-.5)*(i?10:30),c=(r*128+o)*4;t.set([l,l,l,255],c)}let s=new Zn(t,128,128,jt);return s.colorSpace=yt,s.wrapS=s.wrapT=ci,s.magFilter=Pt,s.minFilter=ar,s.generateMipmaps=!0,s.needsUpdate=!0,s}function O2(){let e=new Uint8Array(65536);for(let n=0;n<128;n++)for(let s=0;s<128;s++){let r=[218,216,206],o=s/128,a=n/128;if((a<.055||a>.96)&&(r=[175,174,164]),o>.13&&o<.87&&a>.24&&a<.82){let c=30*(1-a)+12*Math.sin(o*5);r=[72+c,94+c,101+c],(o<.16||o>.84||a<.27||a>.79||Math.abs(o-.5)<.014)&&(r=[156,163,156])}a>.82&&a<.86&&o>.1&&o<.9&&(r=[160,158,148]);let l=(n*128+s)*4;e.set([...r.map(c=>Math.max(0,Math.min(255,Math.round(c)))),255],l)}let t=new Zn(e,128,128,jt);return t.colorSpace=yt,t.wrapS=t.wrapT=ci,t.magFilter=Pt,t.minFilter=ar,t.generateMipmaps=!0,t.needsUpdate=!0,t}function B2(){let e=new Uint8Array(65536),t=1951;for(let s=0;s<128;s++)for(let r=0;r<128;r++){t=t*16807%2147483647;let o=Math.sin(r*Math.PI*8/128)*Math.cos(s*Math.PI*6/128)*4,a=Math.max(220,Math.min(255,242+o+(t/2147483647-.5)*18)),l=(s*128+r)*4;e.set([a,a,a,255],l)}let n=new Zn(e,128,128,jt);return n.colorSpace=yt,n.wrapS=n.wrapT=ci,n.magFilter=Pt,n.minFilter=ar,n.generateMipmaps=!0,n.needsUpdate=!0,n}function ju(i,e){let t=1/0;for(let n of e)for(let s=1;s<n.p.length;s++)t=Math.min(t,xt(i,n.p[s-1],n.p[s]));return t}function ei(i,e){return[(i[0]+e[0])/2,(i[1]+e[1])/2]}function ft(i,e){let t=e[0]-i[0],n=e[1]-i[1],s=Math.hypot(t,n)||1;return{l:s,yaw:Math.atan2(-n,t),u:[t/s,n/s],n:[-n/s,t/s]}}function nt(i,e,t,n,s,r,o){let a=ft(e,t),l=ei(e,t);i.box(l[0],n,l[1],a.l,s,r,a.yaw,o)}var Ss=new Map;function nf(i,e,t,n,s){let r="room|"+e;if(!Ss.has(r)){let a=document.createElement("canvas");a.width=512,a.height=208;let l=a.getContext("2d");l.fillStyle="#214e40",l.fillRect(0,0,512,208),l.strokeStyle="#b7c9ad",l.lineWidth=5,l.strokeRect(9,9,494,190),l.fillStyle="#fff8e6",l.textAlign="center",l.textBaseline="middle";let c=e==="BioLab \u751F\u7269\u79D1\u6280\u4E2D\u5FC3"?["BioLab","\u751F\u7269\u79D1\u6280\u4E2D\u5FC3"]:e.length>7?[e.slice(0,Math.ceil(e.length/2)),e.slice(Math.ceil(e.length/2))]:[e];l.font=`bold ${c.length>1?58:70}px "Microsoft JhengHei", "Noto Sans TC", sans-serif`,c.forEach((f,u)=>l.fillText(f,256,c.length===1?106:70+u*67,450));let h=new In(a);h.colorSpace=yt,Ss.set(r,new un({map:h,side:dn}))}let o=new vt(new on(.84,.34),Ss.get(r));o.position.set(t,n,s),o.rotation.y=Math.PI/2,i.add(o)}function Ha(i,e,t,n,s,r,o,a=4,l="#823e39"){if(!e)return;let c=[e,t,l].join("|");if(!Ss.has(c)){let f=document.createElement("canvas");f.width=512,f.height=128;let u=f.getContext("2d");u.fillStyle=l,u.fillRect(0,0,512,128),u.fillStyle="#fff6df",u.font='bold 51px "Microsoft JhengHei",sans-serif',u.fillText(e,18,59),u.font="22px sans-serif",u.fillText(t,18,98);let d=new In(f);d.colorSpace=yt,Ss.set(c,new un({map:d,side:dn}))}let h=new vt(new on(a,a/4),Ss.get(c));h.position.set(n,s,r),h.rotation.y=o,i.add(h)}function z2(i,e,t,n,s,r,o,a,l){let c=document.createElement("canvas");c.width=1024,c.height=256;let h=c.getContext("2d");h.clearRect(0,0,1024,256),h.fillStyle=l,h.textAlign="center",h.textBaseline="middle",h.font='bold 130px "Microsoft JhengHei",sans-serif',h.fillText(e,512,92,990),h.font="38px sans-serif",h.fillText("MINGDAO HIGH SCHOOL",512,200,990);let f=new In(c);f.colorSpace=yt;let u=new vt(new on(o,a),new un({map:f,transparent:!0,alphaTest:.15,side:dn}));u.position.set(t,n,s),u.rotation.y=r,i.add(u)}function k2(i,e,t,n){let s=t,r=D=>{let v=t[(D+t.length-1)%t.length],A=t[D],U=t[(D+1)%t.length],F=[A[0]-v[0],A[1]-v[1]],I=[U[0]-A[0],U[1]-A[1]],z=Math.hypot(...F),H=Math.hypot(...I);if(!z||!H||F[0]*I[0]+F[1]*I[1]<.6*z*H)return null;let Q=F[0]/z+I[0]/H,V=F[1]/z+I[1]/H,te=Math.hypot(Q,V);return[Q/te,V/te]},o=[];for(let D=0;D<t.length;D++){let v=t[D],A=t[(D+1)%t.length],U=Math.hypot(A[0]-v[0],A[1]-v[1]),F=r(D),I=r((D+1)%t.length);if(o.push(v),!(U>14||!F||!I))for(let z=1;z<5;z++){let H=z/5,Q=H*H,V=Q*H;o.push([0,1].map(te=>(2*V-3*Q+1)*v[te]+(V-2*Q+H)*F[te]*U+(-2*V+3*Q)*A[te]+(V-Q)*I[te]*U))}}t=o;let a=t.reduce((D,v,A)=>{let U=t[(A+1)%t.length];return D+v[0]*U[1]-U[0]*v[1]},0),l=t.map((D,v)=>{let A=ft(D,t[(v+1)%t.length]),U=a>0?-1:1;return[A.n[0]*U,A.n[1]*U]}),c=(D,v)=>{let A=l[(D+t.length-1)%t.length],U=l[D],F=[A[0]+U[0],A[1]+U[1]],I=Math.hypot(...F)||1,z=[F[0]/I,F[1]/I],H=v/Math.max(.65,z[0]*U[0]+z[1]*U[1]);return[t[D][0]+z[0]*H,t[D][1]+z[1]*H]},h=(D,v,A,U,F,I=i)=>I.face([[D[0],A,D[1]],[v[0],A,v[1]],[v[0],U,v[1]],[D[0],U,D[1]]],F),f=15657696,u=10332582,d=10469312;for(let D=0;D<=5;D++){let v=.16+D*3.25;if(D>0&&D<=5){let U=[[200.95,475],[203.35,475],[203.35,483],[200.95,483]],F=[...t,...U],I=cs.triangulateShape(t.map(z=>new Ze(...z)),[U.map(z=>new Ze(...z))]);for(let z of I)i.face(z.map(H=>[F[H][0],v,F[H][1]]),12567739)}else i.flat(t,v,D===5?11187625:12567739);let A=6.4;for(let U=0;U<t.length;U++){let F=t[U],I=t[(U+1)%t.length],z=ft(F,I),H=l[U][0]<-.25?2.25:.82,Q=c(U,H),V=c((U+1)%t.length,H);if(D>0)if(i.face([[F[0],v,F[1]],[I[0],v,I[1]],[V[0],v,V[1]],[Q[0],v,Q[1]]],f),h(Q,V,v-.48,v,f),i.face([[F[0],v-.21,F[1]],[Q[0],v-.21,Q[1]],[V[0],v-.21,V[1]],[I[0],v-.21,I[1]]],10990253),D<5){if(!(D===1&&l[U][0]<-.25&&Math.abs((Q[1]+V[1])/2-473)<1.8)){h(Q,V,v+.13,v+.94,d,e),nt(i,Q,V,v+.98,.045,.055,u);for(let ue=0;ue<z.l;ue+=2.8){let fe=ue/z.l,ie=[Q[0]+(V[0]-Q[0])*fe,Q[1]+(V[1]-Q[1])*fe];i.box(ie[0],v+.51,ie[1],.045,1,.045,0,u)}}}else h(Q,V,v,v+.52,f);if(D===5||z.l<.4)continue;let te=(re,ue=0)=>[F[0]+z.u[0]*re+l[U][0]*ue,F[1]+z.u[1]*re+l[U][1]*ue];if(D===0)continue;if(l[U][0]<-.25){if(A>=6.4){let re=te(0,-.18);i.box(re[0],v+1.45,re[1],.26,2.9,.26,0,f),A=0}A+=z.l;continue}h(F,I,v,v+.55,f),h(F,I,v+2.78,v+3.25,f);let Te=Math.max(1,Math.ceil(z.l/2.6));for(let re=0;re<Te;re++){let ue=z.l*re/Te,fe=z.l*(re+1)/Te,ie=te(ue),ke=te(fe);h(ie,ke,v+.55,v+2.78,re%4===0?10402237:9022130,e),h(te(ue,-.28),te(fe,-.28),v+.55,v+2.78,7703433);let Ce=te(ue,.035);i.box(Ce[0],v+1.67,Ce[1],.055,2.25,.09,z.yaw,u),nt(i,te(ue,.04),te(fe,.04),v+1.38,.035,.06,u)}}}for(let D of Ia(s))i.box(D[0],1.68,D[1],.32,3.04,.32,0,f);let m=(D,v,A)=>[_c(D)+v,A,457+16*D],b=(D,v,A)=>{let U=new W(...D),F=new W(...v),I=F.clone().sub(U).normalize(),z=new W(0,1,0).cross(I).normalize();z.lengthSq()<.01&&z.set(1,0,0);let H=I.clone().cross(z).normalize(),Q=(V,te)=>V.clone().addScaledVector(z,Math.cos(te)*A).addScaledVector(H,Math.sin(te)*A).toArray();for(let V=0;V<8;V++){let te=V*Math.PI/4,Te=(V+1)*Math.PI/4;i.face([Q(U,te),Q(F,te),Q(F,Te),Q(U,Te)],u)}};for(let D=0;D<20;D++){let v=D/20,A=(D+1)/20,U=.16+(D+1)*3.25/20;i.face([m(v,-2.15,U),m(v,2.15,U),m(A,2.15,U),m(A,-2.15,U)],10463397),i.face([m(v,-2.15,U-.1625),m(v,2.15,U-.1625),m(v,2.15,U),m(v,-2.15,U)],11976631);for(let F of[-2.15,2.15]){if(i.face([m(v,F,.16),m(A,F,.16),m(A,F,U),m(v,F,U)],D%4===0?12108217:12568511),i.face([m(v,F,U-.065),m(A,F,U-.065),m(A,F,U),m(v,F,U)],10332835),D>3)for(let I=.55;I<U-.15;I+=.55)i.face([m(v,F*1.002,I),m(A,F*1.002,I),m(A,F*1.002,I+.018),m(v,F*1.002,I+.018)],10595492);b(m(v,F,.16+v*3.25+1),m(A,F,.16+A*3.25+1),.035),D%3===0&&b(m(v,F,U),m(v,F,.16+v*3.25+1),.035)}}i.box(183.5,3.41-.11,473.8,3.2,.22,1.6,0,f);let x=186.4,p=486.7,_=4.8,M=6.4,y=64,R=(D,v,A)=>[x+_*v*Math.cos(D),A,p+M*v*Math.sin(D)],T=(D,v,A,U,F,I,z=i)=>z.face([R(D,A,U),R(v,A,U),R(v,A,F),R(D,A,F)],I);for(let D=0;D<y;D++){let v=D*Math.PI*2/y,A=(D+1)*Math.PI*2/y;for(let U=1;U<=5;U++){let F=.16+U*3.25;if(i.face([R(v,.8,F),R(v,1.07,F),R(A,1.07,F),R(A,.8,F)],f),T(v,A,1.07,F-.42,F,f),U===5){i.face([R(v,1.07,F+.16),R(v,1.16,F+.16),R(A,1.16,F+.16),R(A,1.07,F+.16)],f),T(v,A,1.16,F+.04,F+.16,u);continue}T(v,A,1,F,F+.72,f),T(v,A,.96,F+.72,F+2.79,D%4===0?3426128:4610914),T(v,A,1,F+2.79,F+3.25,f),D%2===0&&(T(v,v+.014,.966,F+.72,F+2.79,u),T(v+.012,A-.008,1.002,F+.2,F+.48,5793386))}if(D%8===0){let U=R(v,.83,0);i.cylinder(U[0],1.68,U[2],.19,3.04,f,12)}}let g=178.7,w=484.8;i.cylinder(g,.21,w,2.35,.16,12895671,32),i.cylinder(g,.36,w,1.38,.17,14736848,32);let L=(D,v,A,U,F,I,z)=>{let H=(Q,V)=>[D+U*Math.cos(Q)*Math.cos(V),v+F*Math.sin(V),A+I*Math.sin(Q)*Math.cos(V)];for(let Q=0;Q<10;Q++)for(let V=0;V<20;V++){let te=V*Math.PI/10,Te=-Math.PI/2+Q*Math.PI/10;i.face([H(te,Te),H(te+Math.PI/10,Te),H(te+Math.PI/10,Te+Math.PI/10),H(te,Te+Math.PI/10)],z[(V*3+Q*7)%z.length])}},P=[1864606,14983986,13584203,2329720,8542879];L(g,1.08,w,.95,.59,.61,P),L(g-.66,1.58,w,.35,.59,.35,P),L(g-.91,1.94,w,.49,.31,.33,P);for(let D of[-.6,.6])for(let v of[-.37,.37])i.cylinder(g+D,.65,w+v,.13,.46,3632785,10);L(g+.15,1.76,w,.27,.43,.27,P),L(g+.15,2.19,w,.24,.24,.24,P);let G=196,X=453,$=16.41,O=2.35;for(let[D,v]of[["\u9732\u81FA",468],["\u661F\u8C61\u9928",453]])i.box(199.3,$+.82,v,.12,1.64,.94,0,7440508),nf(n,D,199.365,$+1.43,v);for(let D of[200.95,203.35]){i.box(D,$+.96,479,.05,.05,8,0,u);for(let v=475;v<=483;v+=2)i.box(D,$+.48,v,.05,.96,.05,0,u)}if(Ct([G,X],t)){i.cylinder(G,$+.28,X,O+.28,.56,f,32);for(let D=0;D<10;D++)for(let v=0;v<32;v++){let A=(H,Q)=>[G+O*Math.cos(H)*Math.cos(Q),$+.55+O*Math.sin(Q),X+O*Math.sin(H)*Math.cos(Q)],U=v*Math.PI/16,F=D*Math.PI/20,I=(v+1)*Math.PI/16,z=(D+1)*Math.PI/20;i.face([A(U,F),A(I,F),A(I,z),A(U,z)],10925492)}}for(let D of[473,481,492,500,505])for(let v of[190,195,200]){let A=[v,D];!Ct(A,t)||t.some((U,F)=>xt(A,U,t[(F+1)%t.length])<2.1)||(i.box(v,$+.13,D,2.7,.26,3.1,0,11383712),i.box(v,$+.32,D,2.4,.16,2.8,0,7902040))}let K=document.createElement("canvas");K.width=128,K.height=512;let ee=K.getContext("2d");ee.fillStyle="#a43831",ee.fillRect(0,0,128,512),ee.fillStyle="#fff",ee.font='bold 102px "Microsoft JhengHei",sans-serif',ee.textAlign="center",["\u660E","\u9053","\u6A13"].forEach((D,v)=>ee.fillText(D,64,135+v*150));let J=new In(K);J.colorSpace=yt;let he=new vt(new on(.95,3.8),new un({map:J}));he.position.set(182.45,6.1,467.2),he.rotation.y=-Math.PI/2,n.add(he),i.box(182.56,6.1,467.2,.16,3.9,1.03,0,9516846)}function wr(i,e,t,n,s,r,o,a,l){let c=(h,f)=>{let u=Math.cos(h),d=Math.sin(h),m=(u>=0?s:-s)+f*u,b=f*d;return[e[0]+t[0]*m+n[0]*b,a,e[1]+t[1]*m+n[1]*b]};for(let h=0;h<96;h++){let f=h*Math.PI*2/96,u=(h+1)*Math.PI*2/96;i.face([c(f,r),c(u,r),c(u,o),c(f,o)],l)}}function G2(i,e,t){if(e.length!==4)return;let n=e.reduce((u,d)=>[u[0]+d[0]/4,u[1]+d[1]/4],[0,0]),s=0;for(let u=1;u<4;u++)ft(e[u],e[(u+1)%4]).l>ft(e[s],e[(s+1)%4]).l&&(s=u);let r=ft(e[s],e[(s+1)%4]),o=r.u,a=r.n,l=r.l/2-1,c=ft(e[(s+1)%4],e[(s+2)%4]).l/2-1,h=(u,d)=>[n[0]+o[0]*u+a[0]*d,n[1]+o[1]*u+a[1]*d],f=[h(-l,-c),h(l,-c),h(l,c),h(-l,c)];for(let u=0;u<4;u++)ln(i,f[u],f[(u+1)%4],.09,.2,15855328);if(t==="basketball"){ln(i,h(0,-c),h(0,c),.08,.2,15855328),wr(i,n,o,a,0,1.7,1.78,.2,15855328);for(let u of[-1,1]){let d=[h(u*l,-c*.37),h(u*(l-3.7),-c*.37),h(u*(l-3.7),c*.37),h(u*l,c*.37)];for(let m=1;m<4;m++)ln(i,d[m-1],d[m],.08,.2,15855328)}}else ln(i,h(0,-c),h(0,c),.08,.2,15855328)}function ef(i){let e=null,t=1/0;for(let n=0;n<i.length;n++){let s=ft(i[n],i[(n+1)%i.length]),r=s.u,o=s.n,a=i.map(d=>d[0]*r[0]+d[1]*r[1]),l=i.map(d=>d[0]*o[0]+d[1]*o[1]),c=Math.min(...a),h=Math.max(...a),f=Math.min(...l),u=Math.max(...l);if((h-c)*(u-f)<t){t=(h-c)*(u-f);let d=(m,b)=>[r[0]*m+o[0]*b,r[1]*m+o[1]*b];e=[d(c,f),d(h,f),d(h,u),d(c,u)]}}return e}function H2(i,e,t,n,s,r){let o=(l,c)=>[e[0]+t[0]*l+n[0]*c,e[1]+t[1]*l+n[1]*c],a=(l,c)=>ln(i,o(...l),o(...c),.1,.225,15133140);for(let l of[-1,1]){for(let[b,x]of[[16.5,20.15],[5.5,9.15]]){let p=l*s/2,_=l*(s/2-b);a([p,-x],[_,-x]),a([_,-x],[_,x]),a([_,x],[p,x])}let c=l*(s/2+.35),h=l*(s/2+2.3),f=o(c,-3.66),u=o(c,3.66),d=o(h,-3.66),m=o(h,3.66);for(let b of[f,u])i.cylinder(b[0],1.44,b[1],.065,2.45,14804188,10);nt(i,f,u,2.67,.13,.13,14804188);for(let[b,x]of[[f,d],[u,m],[d,m]]){nt(i,b,x,.26,.06,.06,12240059),nt(i,b,x,2.6,.045,.045,12240059);for(let p=.2;p<1;p+=.2){let _=b[0]+(x[0]-b[0])*p,M=b[1]+(x[1]-b[1])*p;i.cylinder(_,1.43,M,.012,2.35,13160644,5)}}}}function V2(i,e,t){let n=e.reduce((a,l)=>[a[0]+l[0]/4,a[1]+l[1]/4],[0,0]),s=ft(e[0],e[1]),r=ft(e[1],e[2]);if(r.l>s.l){let a=s;s=r,r=a}let o=(a,l)=>[n[0]+s.u[0]*a+s.n[0]*l,n[1]+s.u[1]*a+s.n[1]*l];if(t==="basketball")for(let a of[-1,1]){let l=o(a*(s.l/2-.5),0),c=o(a*(s.l/2-1.7),0);i.cylinder(l[0],1.8,l[1],.1,3.3,5073e3,10),nt(i,l,c,3.2,.1,.1,7833472);let h=[c[0]-s.n[0]*.9,c[1]-s.n[1]*.9],f=[c[0]+s.n[0]*.9,c[1]+s.n[1]*.9];nt(i,h,f,3.36,1.05,.09,14278614);let u=o(a*(s.l/2-2.15),0);wr(i,u,s.u,s.n,0,.22,.26,3.03,12279863)}else{let a=o(0,-ft(e[0],e[1]).l*.25),l=o(0,ft(e[0],e[1]).l*.25);for(let c of[a,l])i.cylinder(c[0],1.43,c[1],.075,2.6,6388340,8);nt(i,a,l,2.62,.055,.055,15131598);for(let c=.9;c<2.6;c+=.22)nt(i,a,l,c,.018,.018,11648174)}}function sf(i){let e=new Zt;e.position.copy(Fn),i.add(e);let t=new Bn,n=new Bn,s=new Bn,r=new Bn,o=new Bn,a=new Bn,l=new Bn,c=new Bn,[[h,f],[u,d]]=Ie.bounds;a.flat([[h,f],[u,f],[u,d],[h,d]],-.045,12235163,3);for(let v of Ie.campus)c.flat(v,.025,12367523,3);for(let v of Ie.roads){let A=["footway","path","pedestrian","cycleway"].includes(v.t),U=Ga(v.p,v.w/2),F=Ga(v.p,-v.w/2),I=A?.13:.055;for(let z=1;z<v.p.length;z++){let H=[[U[z-1][0],I,U[z-1][1]],[U[z][0],I,U[z][1]],[F[z][0],I,F[z][1]],[F[z-1][0],I,F[z-1][1]]];(A?c:l).face(H,A?12368038:6910318,H.map(Q=>[Q[0]/3,Q[2]/3]))}for(let z=1;z<v.p.length;z++){let H=v.p[z-1],Q=v.p[z],V=ft(H,Q);if(!A){if(v.w>=8)for(let te=2;te<V.l-3;te+=8){let Te=[H[0]+V.u[0]*te,H[1]+V.u[1]*te],re=[Te[0]+V.u[0]*2.8,Te[1]+V.u[1]*2.8];ln(t,Te,re,.12,.075,14933440)}for(let te=0;te<V.l;te+=3){let Te=Math.min(V.l,te+3),re=(te+Te)/2,ue=[H[0]+V.u[0]*re,H[1]+V.u[1]*re];if(!Ie.roads.some(ie=>ie!==v&&!["footway","path","pedestrian","cycleway"].includes(ie.t)&&ie.p.slice(1).some((ke,Ce)=>xt(ue,ie.p[Ce],ke)<ie.w/2+2)))for(let ie of[-1,1]){let ke=ie*(v.w/2+.65),Ce=[H[0]+V.u[0]*te+V.n[0]*ke,H[1]+V.u[1]*te+V.n[1]*ke],Le=[H[0]+V.u[0]*Te+V.n[0]*ke,H[1]+V.u[1]*Te+V.n[1]*ke];ln(c,Ce,Le,1.25,.13,12762539)}}}}}for(let v of Sc)for(let A=1;A<v.length;A++){ln(c,v[A-1],v[A],2.1,.145,13155748);let U=ft(v[A-1],v[A]);for(let F of[-1,1]){let I=v[A-1],z=v[A],H=F*1.04;ln(t,[I[0]+U.n[0]*H,I[1]+U.n[1]*H],[z[0]+U.n[0]*H,z[1]+U.n[1]*H],.1,.15,10195580)}}for(let v of zi.filter(A=>A.signal)){let A=[-v.dir[1],v.dir[0]];for(let U=-v.half;U<=v.half;U+=1.05){let F=v.p[0]+v.dir[0]*U,I=v.p[1]+v.dir[1]*U;ln(t,[F-A[0]*1.45,I-A[1]*1.45],[F+A[0]*1.45,I+A[1]*1.45],.46,.092,14605515)}}for(let v of Oa){let[A,U]=v.p,F=[-v.dir[1],v.dir[0]],I=Math.atan2(F[0],F[1]);if(v.sign){t.cylinder(A,1.7,U,.065,3.4,6649452,9);let z=[A-v.dir[0]*1.1,U-v.dir[1]*1.1],H=[A+v.dir[0]*1.1,U+v.dir[1]*1.1];nt(t,z,H,3.12,.65,.1,3697232);for(let Q of[-1,1])Ha(e,v.name,"",A+F[0]*Q*.065,3.12,U+F[1]*Q*.065,I+(Q<0?Math.PI:0),2.1,"#386a50")}else{t.cylinder(A,2.8,U,.075,5.6,6649197,10);let z=[A+F[0]*1.15,U+F[1]*1.15];nt(t,v.p,z,5.55,.1,.1,6649197),t.box(z[0],5.52,z[1],.28,.14,.74,I,12896183)}}for(let v of Ie.buildings){let A=v.p,U=.14,F=v.h,I=U+F;if(v.n==="\u660E\u9053\u6A13"){k2(t,r,A,e);continue}let z=A.reduce((re,ue,fe)=>{let ie=A[(fe+1)%A.length];return re+ue[0]*ie[1]-ie[0]*ue[1]},0),H=Math.abs(Math.round(A[0][0]*31+A[0][1]*19)),Q=!v.school&&Bt.slice(1).some((re,ue)=>xt(A[0],Bt[ue],re)<35),V=v.school?F2:U2,te=V[H%V.length];t.flat(A,I,v.school?10660512:[7767162,8686977,8885130,7569016][H%4]);for(let re=0;re<A.length;re++){let ue=A[re],fe=A[(re+1)%A.length],ie=ft(ue,fe);if(ie.l<.02)continue;let ke=v.school?Math.ceil(ie.l/.9):1;for(let Ce=0;Ce<ke;Ce++){let Le=Ce/ke,ge=(Ce+1)/ke,ce=[ue[0]+(fe[0]-ue[0])*Le,ue[1]+(fe[1]-ue[1])*Le],de=[ue[0]+(fe[0]-ue[0])*ge,ue[1]+(fe[1]-ue[1])*ge],De=ei(ce,de),it=v.n==="\u660E\u9053\u6A13"&&De[0]>203&&Math.abs(De[1]-465)<1.25,ot=v.n==="\u8F38\u667A\u5927\u6A13"&&Ms(De)?9.75:v.school&&(Fa(De)||it)?3.35:U;n.face([[ce[0],ot,ce[1]],[de[0],ot,de[1]],[de[0],I,de[1]],[ce[0],I,ce[1]]],te,[[ie.l*Le/3.1,ot/3.25],[ie.l*ge/3.1,ot/3.25],[ie.l*ge/3.1,I/3.25],[ie.l*Le/3.1,I/3.25]])}if(nt(t,ue,fe,I+.2,.4,.2,te),v.school&&ie.l>3){for(let Ce=3.3;Ce<F-.2;Ce+=3.25){let Le=v.n==="\u8F38\u667A\u5927\u6A13"?Math.ceil(ie.l):1;for(let ge=0;ge<Le;ge++){let ce=de=>[ue[0]+ie.u[0]*ie.l*de,ue[1]+ie.u[1]*ie.l*de];Ce<9.75&&v.n==="\u8F38\u667A\u5927\u6A13"&&Ms(ce((ge+.5)/Le))||nt(t,ce(ge/Le),ce((ge+1)/Le),Ce,.15,.42,te)}}if(v.n==="\u660E\u9053\u6A13"||v.n==="\u660E\u9060\u5927\u6A13"||v.n==="\u660E\u8861\u5927\u6A13"||!v.n){let Ce=z>0?-1:1,Le=[ie.n[0]*Ce,ie.n[1]*Ce],ge=(ce,de)=>[ue[0]+ie.u[0]*ce+Le[0]*de,ue[1]+ie.u[1]*ce+Le[1]*de];for(let ce=3.3;ce<F-1;ce+=3.25){nt(t,ge(0,.42),ge(ie.l,.42),ce,.14,.85,12896185);let de=ge(.08,.79),De=ge(ie.l-.08,.79);r.face([[de[0],ce+.17,de[1]],[De[0],ce+.17,De[1]],[De[0],ce+.99,De[1]],[de[0],ce+.99,de[1]]],10336433),nt(t,de,De,ce+1.02,.045,.045,9016973);for(let it=.15;it<ie.l;it+=3.1){let ot=ge(it,.79);t.box(ot[0],ce+.54,ot[1],.045,.96,.045,0,9213582)}}for(let ce=.1;ce<ie.l;ce+=6.2){let de=ge(ce,.18);t.box(de[0],F/2+.14,de[1],.22,F,.26,ie.yaw,13684929)}}}if(v.n==="\u660E\u9053\u6A13"&&ie.l>.5&&ie.l<=3){let Ce=z>0?-1:1,Le=[ie.n[0]*Ce,ie.n[1]*Ce],ge=(ce,de)=>[ue[0]+ie.u[0]*ce+Le[0]*de,ue[1]+ie.u[1]*ce+Le[1]*de];for(let ce=3.3;ce<F-1;ce+=3.25){nt(t,ge(0,.42),ge(ie.l,.42),ce,.14,.85,13618105);let de=ge(0,.79),De=ge(ie.l,.79);r.face([[de[0],ce+.17,de[1]],[De[0],ce+.17,De[1]],[De[0],ce+.99,De[1]],[de[0],ce+.99,de[1]]],10336433),nt(t,de,De,ce+1.02,.045,.045,9016973)}}if(v.school&&v.n&&ie.l>3){let Ce=z>0?-1:1,Le=[ie.n[0]*Ce,ie.n[1]*Ce],ge=(ce,de)=>[ue[0]+ie.u[0]*ce+Le[0]*de,ue[1]+ie.u[1]*ce+Le[1]*de];for(let ce=3.65;ce<F-1.3;ce+=3.25)for(let de=.35;de+1.9<ie.l-.15;de+=2.7){if(v.n==="\u8F38\u667A\u5927\u6A13"&&ce<9.75&&Ms(ge(de+.95,0)))continue;let De=ge(de,.045),it=ge(de+1.9,.045);t.face([[De[0],ce,De[1]],[it[0],ce,it[1]],[it[0],ce+1.6,it[1]],[De[0],ce+1.6,De[1]]],5601666),nt(t,ge(de,.1),ge(de+1.9,.1),ce+.78,.045,.07,12109243)}for(let ce=.25;ce<ie.l-.25;ce+=5.4){let de=ge(ce,.24),De=v.n==="\u8F38\u667A\u5927\u6A13"&&Ms(de)?9.75:.14;t.box(de[0],(F+De)/2,de[1],.16,F-De,.38,ie.yaw,13019006)}if(ie.l>6&&(nt(t,ge(.1,.32),ge(ie.l-.1,.32),2.95,.18,.65,12099193),nt(t,ge(.1,.12),ge(ie.l-.1,.12),.35,.22,.2,10063481),ie.l>12))for(let ce=1;ce+2.8<ie.l-.4;ce+=16)for(let de=3.5;de<F-1;de+=3.25)for(let De=0;De<=5;De++){let it=ge(ce+De*.48,.38);t.box(it[0],de+1.25,it[1],.095,2.48,.66,ie.yaw,12162155)}}if(Q&&ie.l>3){let Ce=z>0?-1:1,Le=[ie.n[0]*Ce,ie.n[1]*Ce],ge=(ce,de)=>[ue[0]+ie.u[0]*ce+Le[0]*de,ue[1]+ie.u[1]*ce+Le[1]*de];for(let ce=3.15;ce<F-.6;ce+=3.05){nt(t,ge(.05,.12),ge(ie.l-.05,.12),ce,.13,.3,te);for(let de=.45;de+1.5<ie.l-.2;de+=3.1)nt(t,ge(de,.18),ge(de+1.65,.18),ce+.62,.09,.35,11908001),H%3===0&&nt(t,ge(de,.24),ge(de+1.65,.24),ce+2.48,.08,.55,8944744)}if(H%2===0){let ce=ge(.2,.12);t.cylinder(ce[0],F/2,ce[1],.045,F,8949376,7)}if(ju(ei(ue,fe),Ie.roads)<16)for(let ce=.35;ce+2.3<ie.l-.2;ce+=3.4){let de=ge(ce,.06),De=ge(ce+2.3,.06),it=(H+Math.round(ce))%3===0;if(t.face([[de[0],.25,de[1]],[De[0],.25,De[1]],[De[0],2.62,De[1]],[de[0],2.62,de[1]]],it?8491658:4349795),nt(t,ge(ce,.17),ge(ce+2.3,.17),2.75,.14,.52,8944743),it)for(let ot=.42;ot<2.6;ot+=.23)nt(t,ge(ce,.1),ge(ce+2.3,.1),ot,.025,.025,6321003);else for(let ot of[ce,ce+1.15,ce+2.3]){let B=ge(ot,.11);t.box(B[0],1.44,B[1],.055,2.38,.07,ie.yaw,11712938)}}}}let Te=A.reduce((re,ue)=>[re[0]+ue[0]/A.length,re[1]+ue[1]/A.length],[0,0]);if(Ct(Te,A)&&!Fa(Te)){if(v.school){if(t.box(Te[0],I+.5,Te[1],3.4,.8,2.4,0,10529440),v.n==="\u660E\u9053\u6A13"||v.n==="\u660E\u9060\u5927\u6A13")for(let re=-2;re<=2;re++)t.box(Te[0]+re*1.2,I+.85,Te[1]+2.5,1.05,.1,2.3,0,3560810)}else if(t.box(Te[0],I+.75,Te[1],2.8,1.45,2.1,0,8752256),t.box(Te[0],I+1.5,Te[1],3,.12,2.3,0,6780526),H%3===0&&t.cylinder(Te[0]+1.5,I+.85,Te[1],.65,1.5,11450545),H%4===0)for(let re=-1;re<=1;re++)t.box(Te[0]+re*1.1,I+.14,Te[1]+2.5,.95,.16,1.8,0,3561318)}if(v.n==="\u660E\u9053\u6A13"){let re=A.map(fe=>fe[0]),ue=A.map(fe=>fe[1]);for(let fe=Math.min(...re)+3;fe<Math.max(...re)-2;fe+=5)for(let ie=Math.min(...ue)+3;ie<Math.max(...ue)-2;ie+=5){let ke=[fe,ie];!Ct(ke,A)||A.some((Ce,Le)=>xt(ke,Ce,A[(Le+1)%A.length])<2.7)||Math.round(fe+ie)%3!==0&&(t.box(fe,I+.22,ie,3.3,.35,2.8,0,9279363),t.box(fe,I+.44,ie,3.05,.12,2.55,0,6653008))}for(let fe=Math.min(...ue)+5;fe<Math.max(...ue)-5;fe+=14){let ie=(Math.min(...re)+Math.max(...re))/2,ke=[[-2,-2.5],[-2,2.5],[2,-2.5],[2,2.5]].map(([Ce,Le])=>[ie+Ce,fe+Le]);if(ke.every(Ce=>Ct(Ce,A)&&A.every((Le,ge)=>xt(Ce,Le,A[(ge+1)%A.length])>1))){for(let Ce of ke)t.box(Ce[0],I+1.32,Ce[1],.12,2.5,.12,0,8549469);for(let Ce=-5;Ce<=5;Ce++)t.box(ie,I+2.62,fe+Ce*.48,4.4,.12,.18,0,10718056)}}}if(v.inferred){let re=0,ue=1/0;for(let ge=0;ge<A.length;ge++){let ce=ei(A[ge],A[(ge+1)%A.length]),de=ju(ce,Ie.roads);de<ue&&(ue=de,re=ge)}let fe=A[re],ie=A[(re+1)%A.length];ft(fe,ie).l>4&&nt(t,fe,ie,3.02,.15,.95,[5667430,9991003,7769738][H%3]);let ke=ei(fe,ie),Ce=Bt.slice(1).some((ge,ce)=>xt(ke,Bt[ce],ge)<45),Le=ft(fe,ie);if(Ce&&Le.l>4){let ge=A.reduce((B,st)=>[B[0]+st[0]/A.length,B[1]+st[1]/A.length],[0,0]),ce=(ge[0]-ke[0])*Le.n[0]+(ge[1]-ke[1])*Le.n[1]>0?-1:1,de=[Le.n[0]*ce,Le.n[1]*ce],De=(B,st)=>[fe[0]+Le.u[0]*B+de[0]*st,fe[1]+Le.u[1]*B+de[1]*st],it=De(.18,.08),ot=De(Le.l-.18,.08);if(t.face([[it[0],.23,it[1]],[ot[0],.23,ot[1]],[ot[0],2.65,ot[1]],[it[0],2.65,it[1]]],H%2?4350314:9278602),H%2)for(let B=.25;B<Le.l;B+=1.35){let st=De(B,.13);t.box(st[0],1.43,st[1],.055,2.43,.07,Math.atan2(de[0],de[1]),11778736)}else for(let B=.4;B<2.6;B+=.19)nt(t,De(.2,.12),De(Le.l-.2,.12),B,.035,.045,7502963);if(H%3===0){let B=["\u65E9\u9910\u5E97","\u751F\u6D3B\u7528\u54C1","\u6587\u5177\u884C","\u8336\u98F2\u5E97","\u6A5F\u8ECA\u884C","\u6C34\u679C\u5E97","\u5BB6\u5EAD\u9910\u9928","\u96DC\u8CA8\u5E97"],st=De(Le.l/2,.52);Ha(e,B[H%B.length],"",st[0],2.85,st[1],Math.atan2(de[0],de[1]),Math.min(Le.l-.25,4.2),["#386e62","#936648","#536b83"][H%3])}if(F>7){let B=De(Le.l*.68,.24);t.box(B[0],4,B[1],.85,.58,.45,Math.atan2(de[0],de[1]),11843497);for(let st=3.8;st<4.25;st+=.11)nt(t,De(Le.l*.68-.32,.48),De(Le.l*.68+.32,.48),st,.025,.035,7568756)}for(let B=1;B*3.05+2.3<F;B++){let st=B*3.05+.18;if(H%3!==0){nt(t,De(.12,.31),De(Le.l-.12,.31),st,.13,.72,te),nt(t,De(.17,.62),De(Le.l-.17,.62),st+.88,.045,.045,5794914);for(let ht=.22;ht<Le.l-.1;ht+=.55){let dt=De(ht,.62);t.box(dt[0],st+.46,dt[1],.035,.85,.035,0,6781806)}}else nt(t,De(.22,.24),De(Le.l-.22,.24),st+2.24,.1,.56,10453092)}if(H%4===1){let B=[5538418,11693392,6852e3][H%3];nt(t,De(.12,.49),De(Le.l-.12,.49),2.73,.12,.96,B)}}}if(v.school&&v.n){let re=0,ue=1/0;for(let ce=0;ce<A.length;ce++){let de=ei(A[ce],A[(ce+1)%A.length]),De=Math.hypot(de[0]-Ie.gate[0],de[1]-Ie.gate[1]);De<ue&&ft(A[ce],A[(ce+1)%A.length]).l>3&&(ue=De,re=ce)}let fe=A[re],ie=A[(re+1)%A.length],ke=ei(fe,ie),Ce=ft(fe,ie),Le=A.reduce((ce,de)=>[ce[0]+de[0]/A.length,ce[1]+de[1]/A.length],[0,0]),ge=(Le[0]-ke[0])*Ce.n[0]+(Le[1]-ke[1])*Ce.n[1]>0?-1:1;Ha(e,v.n,"MINGDAO HIGH SCHOOL",ke[0]+Ce.n[0]*ge*.26,2.05,ke[1]+Ce.n[1]*ge*.26,Math.atan2(Ce.n[0]*ge,Ce.n[1]*ge),Math.min(5,Ce.l*.85))}}qu(t,(v,A,U,F,I,z,H,Q)=>v.box(A,U,F,I,z,H,0,Q),(v,A,U,F,I,z,H,Q,V)=>Ha(e,A,U,F,I,z,H,Q,V),(v,A,U,F)=>nf(e,v,A,U,F));for(let[v,A]of Mc())nt(t,v,A,.83,1.45,.22,10198412);let m=Math.atan2(-en.inward[0],-en.inward[1]);Fu(t,e,{gatePoint:br,boxAt:(v,A,U,F,I,z,H)=>{let Q=br(v,A);t.box(Q[0],U,Q[1],F,I,z,Math.atan2(-en.right[1],en.right[0]),H)},campusLetters:z2,gateYaw:m});let x=new Ks(1,2),p=new Kt({roughness:1,flatShading:!0}),_=x.getAttribute("position");for(let v=0;v<_.count;v++){let A=_.getX(v),U=_.getY(v),F=_.getZ(v),I=1+.16*Math.sin(A*21+U*13)*Math.cos(F*19-U*9);_.setXYZ(v,A*I,U*I,F*I)}x.computeVertexNormals();let M=new Ai(x,p,On.length*13),y=new At,R=0;for(let v=0;v<On.length;v++){let A=On[v],U=6.2+v%5*.65;t.cylinder(A[0],.11,A[1],1.55,.18,10329478,16),o.cylinder(A[0],.22,A[1],1.37,.08,7245134,16),t.cylinder(A[0],U*.35,A[1],.18,U*.7,7758410,8);let F=[[0,0,U+.3,1.45]];for(let I=0;I<12;I++){let z=I*Math.PI/6+v*.9,H=1.2+I%3*.38;F.push([Math.cos(z)*H,Math.sin(z)*H,U-.5+I%3*.3,.85+I%4*.12])}for(let[I,z,H,Q]of F)y.position.set(A[0]+I,H,A[1]+z),y.scale.set(Q,Q*.82,Q),y.rotation.y=v*.9,y.updateMatrix(),M.setMatrixAt(R,y.matrix),M.setColorAt(R++,tf([6652495,7506773,5732428][(v+R)%3]))}M.castShadow=!0,M.receiveShadow=!0,e.add(M);for(let[v,A]of ka.entries()){t.cylinder(A[0],.16,A[1],1.35,.28,10988192,24),o.cylinder(A[0],.32,A[1],1.19,.08,7508814,24);let U=7.2+v%3*.55;for(let F=0;F<16;F++)t.cylinder(A[0],.35+(F+.5)*U/16,A[1],.22-F*.004,U/16+.02,F%3===0?9338983:10259312,9);for(let F=0;F<11;F++){let I=F*Math.PI*2/11+v*.7,z=Math.cos(I),H=Math.sin(I),Q=(V,te)=>[A[0]+z*V*2.75-H*te,U+.35+Math.sin(V*Math.PI)*.65-V*V*.9,A[1]+H*V*2.75+z*te];for(let V=0;V<14;V++){let te=V/14,Te=(V+1)/14,re=Math.sin(Math.PI*(te+.03))*.55;t.face([Q(te,-.025),Q(Te,-.025),Q(Te,.025),Q(te,.025)],7441486);for(let ue of[-1,1]){let fe=Q(Math.min(1,te+.1),ue*re);fe[1]-=re*.35,t.face([Q(te,0),Q(Te,0),fe],ue<0?5406530:7182675)}}}}for(let{p:v,yaw:A}of Ba){let U=Math.cos(A),F=Math.sin(A),I=(z,H)=>[v[0]+z*U+H*F,v[1]-z*F+H*U];for(let z of[-.7,.7]){let H=I(z,0);t.box(H[0],.35,H[1],.12,.55,.52,A,5793118)}for(let z=-.22;z<=.22;z+=.11){let H=I(0,z);t.box(H[0],.65,H[1],1.95,.07,.085,A,10911057)}for(let z of[-.75,.75]){let H=I(z,-.24);t.box(H[0],.83,H[1],.06,.65,.06,A,5793118)}for(let z of[.87,1.06]){let H=I(0,-.24);t.box(H[0],z,H[1],1.95,.12,.06,A,10911057)}}for(let[v,{p:A,yaw:U}]of za.entries()){let F=Math.cos(U),I=Math.sin(U),z=(V,te)=>[A[0]+V*F+te*I,A[1]-V*I+te*F],H=(V,te,Te,re,ue,fe,ie)=>{let ke=z(V,Te);t.box(ke[0],te,ke[1],re,ue,fe,U,ie)},Q=[5602697,10903112,11777959,4352091,9142903][v%5];for(let V of[-.57,.57]){let te=(Te,re,ue)=>{let fe=z(V+Math.cos(Te)*ue,re);return[fe[0],.28+Math.sin(Te)*ue,fe[1]]};for(let Te=0;Te<12;Te++){let re=Te*Math.PI/6,ue=(Te+1)*Math.PI/6;t.face([te(re,-.085,.25),te(ue,-.085,.25),te(ue,.085,.25),te(re,.085,.25)],3160888);for(let fe of[-.085,.085])t.face([te(re,fe,.25),te(ue,fe,.25),te(ue,fe,.12),te(re,fe,.12)],3160888),t.face([te(re,fe,.12),te(ue,fe,.12),te(ue,fe,0),te(re,fe,0)],10594977)}}H(-.24,.52,0,.72,.31,.48,Q),H(-.28,.73,0,.73,.12,.45,3423288),H(.17,.38,0,.55,.11,.45,5266772),H(.46,.7,0,.25,.54,.43,Q),H(.43,.99,0,.11,.08,.68,5465180),H(.58,.89,0,.09,.12,.23,14801330)}for(let v of Sc)for(let A=1;A<v.length;A++){let U=v[A-1],F=v[A],I=ft(U,F);for(let z=5;z<I.l;z+=12){let H=U[0]+I.u[0]*z+I.n[0]*1.65,Q=U[1]+I.u[1]*z+I.n[1]*1.65;!Ie.campus.some(V=>Ct([H,Q],V))||Ie.buildings.some(V=>Ct([H,Q],V.p))||(t.cylinder(H,1.45,Q,.065,2.9,5465691,8),t.box(H,2.95,Q,.42,.13,.42,0,14802372))}}for(let v=1;v<kt.length;v++){let A=kt[v-1],U=kt[v],F=ft(A,U);for(let I=0;I<F.l;I+=1){let z=(V,te)=>[A[0]+F.u[0]*V+F.n[0]*te,A[1]+F.u[1]*V+F.n[1]*te],H=Math.min(F.l,I+1),Q=z((I+H)/2,0);if(Ct(Q,Ie.buildings.find(V=>V.n==="\u8F38\u667A\u5927\u6A13").p)){nt(t,z(I,0),z(H,0),.18,.06,8.5,7830648),nt(t,z(I,0),z(H,0),9.75,.24,11.2,13817033);for(let V of[-1,1])nt(t,z(I,V*4.15),z(H,V*4.15),.22,.035,.12,15063453)}}for(let I=1;I<F.l;I+=3.5)for(let z of[-1,1]){let H=A[0]+F.u[0]*I+F.n[0]*z*5.3,Q=A[1]+F.u[1]*I+F.n[1]*z*5.3;Ie.buildings.some(V=>V.n==="\u8F38\u667A\u5927\u6A13"&&Ct([H,Q],V.p))&&t.box(H,4.95,Q,.48,9.6,.48,0,11449768)}}let T=Ie.sports.find(v=>v.t==="soccer"),g=T.p,w=g.reduce((v,A)=>[v[0]+A[0]/g.length,v[1]+A[1]/g.length],[0,0]),L=ft(g[0],g[1]);for(let v=1;v<g.length;v++){let A=ft(g[v],g[(v+1)%g.length]);A.l>L.l&&(L=A)}wr(t,w,L.u,L.n,42.5,38.5,49.5,.155,3767715);for(let v=0;v<=8;v++)wr(t,w,L.u,L.n,42.5,38.5+v*1.35,38.5+v*1.35+.07,.175,14935765);let P=(v,A,U)=>[v[0]+(A[0]-v[0])*U,v[1]+(A[1]-v[1])*U];for(let v=0;v<10;v++){let A=v/10,U=(v+1)/10;o.flat([P(g[0],g[1],A),P(g[0],g[1],U),P(g[3],g[2],U),P(g[3],g[2],A)],.18,v%2?5539147:6458960,12)}for(let v=0;v<4;v++)ln(t,g[v],g[(v+1)%4],.11,.21,15066320);ln(t,ei(g[0],g[3]),ei(g[1],g[2]),.1,.21,15066320),wr(t,w,L.u,L.n,0,8.9,9,.21,15066320);let G=ef(g),X=ft(G[0],G[1]).l,$=ft(G[1],G[2]).l;H2(t,w,L.u,L.n,Math.max(X,$)-3,Math.min(X,$)-5);for(let v of Ie.sports.filter(A=>A!==T)){t.flat(v.p,.17,v.t==="basketball"?5536901:8558952);let A=ef(v.p),U=ft(A[0],A[1]),F=ft(A[1],A[2]);if(F.l>U.l){let V=U;U=F,F=V}let I=A.reduce((V,te)=>[V[0]+te[0]/4,V[1]+te[1]/4],[0,0]),z=Math.max(1,Math.round(U.l/(v.t==="basketball"?29:21))),H=Math.max(1,Math.round(F.l/(v.t==="basketball"?15:10))),Q=(V,te)=>[I[0]+U.u[0]*V+U.n[0]*te,I[1]+U.u[1]*V+U.n[1]*te];for(let V=0;V<z;V++)for(let te=0;te<H;te++){let Te=-U.l/2+(V+.5)*U.l/z,re=F.l/H/2-.3,ue=-F.l/2+(te+.5)*F.l/H,fe=U.l/z/2-.3,ie=[Q(Te-fe,ue-re),Q(Te+fe,ue-re),Q(Te+fe,ue+re),Q(Te-fe,ue+re)];ie.every(ke=>Ct(ke,v.p))&&(G2(t,ie,v.t),V2(t,ie,v.t))}}for(let v of Er)for(let A=1;A<v.p.length;A++){let U=v.p[A-1],F=v.p[A],I=ft(U,F);for(let z=2;z<I.l;z+=8){let H=U[0]+I.u[0]*z,Q=U[1]+I.u[1]*z,V=[H+I.u[0]*.52,Q+I.u[1]*.52];for(let te of[-1,1])ln(s,[H-I.u[0]*.45+I.n[0]*te*.38,Q-I.u[1]*.45+I.n[1]*te*.38],V,.13,.24,5629610)}}let O=new Zt;e.add(O);let K=[];for(let v of zi.filter(A=>A.signal))for(let A of[-1,1]){let U=-v.dir[1],F=v.dir[0],I=v.p[0]+v.dir[0]*A*(v.half+1.1)+U*1.9,z=v.p[1]+v.dir[1]*A*(v.half+1.1)+F*1.9,H=Math.atan2(-A*v.dir[0],-A*v.dir[1]);t.cylinder(I,1.45,z,.07,2.9,6319463,8),t.box(I,2.65,z,.4,.74,.24,H,2504242);for(let[Q,V,te]of[["red",2.83,16728112],["green",2.48,2545253]]){let Te=new Kt({color:2503982}),re=new Zt;re.position.set(I+Math.sin(H)*.135,V,z+Math.cos(H)*.135),re.rotation.y=H,O.add(re);let ue=(fe,ie,ke,Ce=0)=>{let Le=new vt(fe,Te);Le.position.set(ie,ke,0),Le.rotation.z=Ce,re.add(Le)};ue(new Ii(.038,8,6),0,.105),ue(new fn(.072,.105,.025),0,.018);for(let fe of[-1,1])ue(new fn(.025,.09,.025),fe*.055,.015,fe*.35),ue(new fn(.026,.09,.025),fe*.028,-.075,fe*(Q==="green"?.48:.08));K.push({name:Q,mat:Te,color:te,c:v})}}let ee=new Kt({vertexColors:!0,roughness:.86,side:Rt}),J=new Kt({vertexColors:!0,map:O2(),roughness:.75,side:Rt});t.finish(e,ee,!0),n.finish(e,J,!0);let he=new Kt({vertexColors:!0,map:Qu(!0),roughness:.95,side:Rt});a.finish(e,he),c.finish(e,he),l.finish(e,new Kt({vertexColors:!0,map:Qu(!1),roughness:1,side:Rt})),o.finish(e,new Kt({vertexColors:!0,map:B2(),roughness:1,side:Rt})),r.finish(e,new Qs({vertexColors:!0,side:Rt,transparent:!0,opacity:.48,roughness:.2,metalness:.08,depthWrite:!1}));let D=new Zt;return e.add(D),s.finish(D,new un({vertexColors:!0,side:Rt,polygonOffset:!0,polygonOffsetFactor:-2})),D.visible=!1,{group:e,guides:D,update(v){for(let{name:A,mat:U,color:F,c:I}of K){let z=A==="green"===bc(v,I);U.color.setHex(z?F:2503982),U.emissive.setHex(z?F:0),U.emissiveIntensity=z?1.6:0}}}}var mn=i=>document.getElementById(i),ki=mn("campusScene");try{let o=function(_,M,y,R,T){let g=new vt(_,new Kt({color:M}));g.position.set(y,R,T),r.add(g)},l=function(_,M){let y=M===0?kt[1]:M===2?[190,565]:[197,465];return _.yaw=Math.atan2(y[0]-_.pos[0],y[1]-_.pos[1]),_.third=!0,_},m=function(_){c=l(new Sr(a[_]||a[0]),_),u=!1,d=!1},b=function(){let _=ki.clientWidth,M=ki.clientHeight;i.setSize(_,M,!1),s.aspect=_/M,s.updateProjectionMatrix()},p=function(_){requestAnimationFrame(p);let M=Math.min(.05,(_-x)/1e3);x=_;let y=(...P)=>P.some(G=>h.has(G));u||c.move(Number(y("w","arrowup"))-Number(y("s","arrowdown")),Number(y("d","arrowright"))-Number(y("a","arrowleft")),M,y("shift"));let R=new W(Fn.x+c.pos[0],c.height,Fn.z+c.pos[1]),T=new W(Math.sin(c.yaw),Math.sin(c.pitch),Math.cos(c.yaw)).normalize();r.visible=c.third,r.position.copy(R),r.rotation.y=c.yaw;let g=R.clone();g.y+=1.58;let w=c.third?3:0;if(c.third)for(let P=1;P<=15;P++){let G=g.clone().addScaledVector(T,-3*P/15),X=G.x-Fn.x,$=G.z-Fn.z;if(c.height>.6&&Bi(X,$)?Pa(X,$,X,$,c.height)===null:wn([X,$])){w=Math.max(.1,3*(P-1)/15);break}}let L=g.clone().addScaledVector(T,-w);c.third&&(L.y+=.4),d?s.position.lerp(L,Math.min(1,M*14)):(s.position.copy(L),d=!0),s.lookAt(g.clone().addScaledVector(T,8)),n.update(c.clock),i.render(e,s)},i=new Ma({canvas:ki,antialias:matchMedia("(pointer:fine)").matches});i.outputColorSpace=yt,i.setPixelRatio(Math.min(devicePixelRatio,1.25));let e=new ks;e.background=new qe(13033963),e.fog=new zs(13033963,100,850),e.add(new tr(14873599,12959400,2.1));let t=new sr(16772558,2.5);t.position.set(100,250,100),e.add(t);let n=sf(e);n.guides.visible=!1;let s=new Yt(62,1,.12,2e3),r=new Zt;e.add(r),o(new Ri(.2,.48,4,10),3701659,0,1.1,0),o(new Ii(.15,12,10),14264189,0,1.62,0);for(let _ of[-.11,.11])o(new Ri(.09,.52,4,8),3425884,_,.43,0);for(let _ of[-.25,.25])o(new Ri(.065,.42,4,8),3701659,_,1.1,0);let a=[Ie.gate,[164,470],[159.3,533.6],[203,465]],c=l(new Sr(a[0]),0),h=new Set,f=null,u=!1,d=!1;mn("spawn").onchange=()=>m(+mn("spawn").value),mn("view").onclick=()=>{c.third=!c.third,mn("view").textContent=c.third?"\u7B2C\u4E00\u4EBA\u7A31":"\u7B2C\u4E09\u4EBA\u7A31",d=!1},mn("pause").onclick=()=>{u=!u,mn("pause").textContent=u?"\u7E7C\u7E8C":"\u66AB\u505C",h.clear()},mn("full").onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})},mn("quality").onchange=()=>i.setPixelRatio(Math.min(devicePixelRatio,{low:.7,medium:1,high:1.5}[mn("quality").value])),window.addEventListener("keydown",_=>{["w","a","s","d","shift","arrowup","arrowdown","arrowleft","arrowright"].includes(_.key.toLowerCase())&&(_.preventDefault(),h.add(_.key.toLowerCase()))}),window.addEventListener("keyup",_=>h.delete(_.key.toLowerCase())),window.addEventListener("blur",()=>h.clear()),ki.onpointerdown=_=>{f=[_.pointerId,_.clientX,_.clientY],ki.setPointerCapture(_.pointerId)},ki.onpointermove=_=>{!f||f[0]!==_.pointerId||(c.look((_.clientX-f[1])*.006,-(_.clientY-f[2])*.006),f=[_.pointerId,_.clientX,_.clientY])};for(let _ of["pointerup","pointercancel","lostpointercapture"])ki.addEventListener(_,()=>f=null);for(let _ of document.querySelectorAll("[data-key]")){_.onpointerdown=M=>{M.preventDefault(),_.setPointerCapture(M.pointerId),h.add(_.dataset.key)};for(let M of["pointerup","pointercancel","lostpointercapture"])_.addEventListener(M,()=>h.delete(_.dataset.key))}window.addEventListener("resize",b),b();let x=performance.now();mn("loading").hidden=!0,requestAnimationFrame(p)}catch(i){mn("loading").textContent="\u7121\u6CD5\u555F\u52D5 WebGL\uFF1A"+i.message,console.error(i)}})();
