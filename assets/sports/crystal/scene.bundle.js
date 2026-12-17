(()=>{var rp=0,Nd=1,op=2;var qd=1,Uh=2,os=3,Rs=0,Sn=1,Rn=2,qs=0,Nr=1,hi=2,Fd=3,Od=4,ap=5,rr=100,lp=101,cp=102,hp=103,up=104,fp=200,dp=201,pp=202,mp=203,nh=204,ih=205,gp=206,xp=207,_p=208,yp=209,vp=210,Mp=211,bp=212,Sp=213,wp=214,Nh=0,qh=1,Fh=2,qr=3,Oh=4,Bh=5,zh=6,kh=7,Vh=0,Tp=1,Ep=2,Fs=0,Ap=1,Cp=2,Rp=3,Gh=4,Ip=5,Pp=6,Lp=7;var Bd=300,Xr=301,Yr=302,Hh=303,Wh=304,Bl=306,Ho=1e3,sr=1001,sh=1002,Wn=1003,Dp=1004;var zl=1005;var Xn=1006,Xh=1007;var fr=1008;var Yi=1009,zd=1010,kd=1011,aa=1012,Yh=1013,dr=1014,Zi=1015,la=1016,Zh=1017,Jh=1018,ca=1020,Vd=35902,Gd=35899,Hd=1021,Wd=1022,Ci=1023,Wo=1026,ha=1027,$h=1028,Kh=1029,Xd=1030,jh=1031;var Qh=1033,kl=33776,Vl=33777,Gl=33778,Hl=33779,tu=35840,eu=35841,nu=35842,iu=35843,su=36196,ru=37492,ou=37496,au=37808,lu=37809,cu=37810,hu=37811,uu=37812,fu=37813,du=37814,pu=37815,mu=37816,gu=37817,xu=37818,_u=37819,yu=37820,vu=37821,Mu=36492,bu=36494,Su=36495,wu=36283,Tu=36284,Eu=36285,Au=36286;var ul=2300,rh=2301,eh=2302,Md=2400,bd=2401,Sd=2402;var Up=3200,Np=3201;var Cu=0,qp=1,Os="",Nn="srgb",Fr="srgb-linear",fl="linear",De="srgb";var Ur=7680;var wd=519,Fp=512,Op=513,Bp=514,Yd=515,zp=516,kp=517,Vp=518,Gp=519,oh=35044,as=35048;var Zd="300 es",Gi=2e3,dl=2001;var Is=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wf=Math.PI/180,ah=180/Math.PI;function As(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function pe(n,t,e){return Math.max(t,Math.min(e,n))}function Dg(n,t){return(n%t+t)%t}function Xf(n,t,e){return(1-e)*n+e*t}function ss(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ne(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var xt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==d||l!==p||h!==g){let m=1-a,f=c*d+l*p+h*g+u*x,v=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let M=Math.sqrt(_),w=Math.atan2(M,f*v);m=Math.sin(m*w)/M,a=Math.sin(a*w)/M}let y=a*v;if(c=c*m+d*y,l=l*m+p*y,h=h*m+g*y,u=u*m+x*y,m===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*p-l*d,t[e+1]=c*g+h*d+l*u-a*p,t[e+2]=l*g+h*p+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(S1.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(S1.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Yf.copy(this).projectOnVector(t),this.sub(Yf)}reflect(t){return this.sub(Yf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yf=new U,S1=new Yn,fe=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],p=i[5],g=i[8],x=s[0],m=s[3],f=s[6],v=s[1],_=s[4],y=s[7],M=s[2],w=s[5],E=s[8];return r[0]=o*x+a*v+c*M,r[3]=o*m+a*_+c*w,r[6]=o*f+a*y+c*E,r[1]=l*x+h*v+u*M,r[4]=l*m+h*_+u*w,r[7]=l*f+h*y+u*E,r[2]=d*x+p*v+g*M,r[5]=d*m+p*_+g*w,r[8]=d*f+p*y+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,p=l*r-o*c,g=e*u+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Zf.makeScale(t,e)),this}rotate(t){return this.premultiply(Zf.makeRotation(-t)),this}translate(t,e){return this.premultiply(Zf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Zf=new fe;function Jd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function pl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Hp(){let n=pl("canvas");return n.style.display="block",n}var w1={};function Xo(n){n in w1||(w1[n]=!0,console.warn(n))}function Wp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var T1=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),E1=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ug(){let n={enabled:!0,workingColorSpace:Fr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===De&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===De&&(s.r=Go(s.r),s.g=Go(s.g),s.b=Go(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Os?fl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Xo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Xo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Fr]:{primaries:t,whitePoint:i,transfer:fl,toXYZ:T1,fromXYZ:E1,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:t,whitePoint:i,transfer:De,toXYZ:T1,fromXYZ:E1,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),n}var Se=Ug();function Cs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Go(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Eo,lh=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Eo===void 0&&(Eo=pl("canvas")),Eo.width=t.width,Eo.height=t.height;let s=Eo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Eo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=pl("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Cs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Cs(e[i]/255)*255):e[i]=Cs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ng=0,Yo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=As(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Jf(s[o].image)):r.push(Jf(s[o]))}else r=Jf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Jf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?lh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qg=0,$f=new U,qn=class n extends Is{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=sr,s=sr,r=Xn,o=fr,a=Ci,c=Yi,l=n.DEFAULT_ANISOTROPY,h=Os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=As(),this.name="",this.source=new Yo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize($f).x}get height(){return this.source.getSize($f).y}get depth(){return this.source.getSize($f).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ho:t.x=t.x-Math.floor(t.x);break;case sr:t.x=t.x<0?0:1;break;case sh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ho:t.y=t.y-Math.floor(t.y);break;case sr:t.y=t.y<0?0:1;break;case sh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=Bd;qn.DEFAULT_ANISOTROPY=1;var Le=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],x=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,y=(p+1)/2,M=(f+1)/2,w=(h+d)/4,E=(u+x)/4,C=(g+m)/4;return _>y&&_>M?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=w/i,r=E/i):y>M?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=w/s,r=C/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=E/r,s=C/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ch=class extends Is{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new qn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Yo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bi=class extends ch{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ml=class extends qn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var hh=class extends qn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Si=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zi):zi.fromBufferAttribute(r,o),zi.applyMatrix4(t.matrixWorld),this.expandByPoint(zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ec.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ec.copy(i.boundingBox)),Ec.applyMatrix4(t.matrixWorld),this.union(Ec)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zi),zi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ka),Ac.subVectors(this.max,Ka),Ao.subVectors(t.a,Ka),Co.subVectors(t.b,Ka),Ro.subVectors(t.c,Ka),js.subVectors(Co,Ao),Qs.subVectors(Ro,Co),Ir.subVectors(Ao,Ro);let e=[0,-js.z,js.y,0,-Qs.z,Qs.y,0,-Ir.z,Ir.y,js.z,0,-js.x,Qs.z,0,-Qs.x,Ir.z,0,-Ir.x,-js.y,js.x,0,-Qs.y,Qs.x,0,-Ir.y,Ir.x,0];return!Kf(e,Ao,Co,Ro,Ac)||(e=[1,0,0,0,1,0,0,0,1],!Kf(e,Ao,Co,Ro,Ac))?!1:(Cc.crossVectors(js,Qs),e=[Cc.x,Cc.y,Cc.z],Kf(e,Ao,Co,Ro,Ac))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},vs=[new U,new U,new U,new U,new U,new U,new U,new U],zi=new U,Ec=new Si,Ao=new U,Co=new U,Ro=new U,js=new U,Qs=new U,Ir=new U,Ka=new U,Ac=new U,Cc=new U,Pr=new U;function Kf(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Pr.fromArray(n,r);let a=s.x*Math.abs(Pr.x)+s.y*Math.abs(Pr.y)+s.z*Math.abs(Pr.z),c=t.dot(Pr),l=e.dot(Pr),h=i.dot(Pr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Fg=new Si,ja=new U,jf=new U,wi=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Fg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ja.subVectors(t,this.center);let e=ja.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ja,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ja.copy(t.center).add(jf)),this.expandByPoint(ja.copy(t.center).sub(jf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ms=new U,Qf=new U,Rc=new U,tr=new U,td=new U,Ic=new U,ed=new U,Or=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ms)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ms.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ms.copy(this.origin).addScaledVector(this.direction,e),Ms.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Qf.copy(t).add(e).multiplyScalar(.5),Rc.copy(e).sub(t).normalize(),tr.copy(this.origin).sub(Qf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Rc),a=tr.dot(this.direction),c=-tr.dot(Rc),l=tr.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Qf).addScaledVector(Rc,d),p}intersectSphere(t,e){Ms.subVectors(t.center,this.origin);let i=Ms.dot(this.direction),s=Ms.dot(Ms)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ms)!==null}intersectTriangle(t,e,i,s,r){td.subVectors(e,t),Ic.subVectors(i,t),ed.crossVectors(td,Ic);let o=this.direction.dot(ed),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;tr.subVectors(this.origin,t);let c=a*this.direction.dot(Ic.crossVectors(tr,Ic));if(c<0)return null;let l=a*this.direction.dot(td.cross(tr));if(l<0||c+l>o)return null;let h=-a*tr.dot(ed);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class n{constructor(t,e,i,s,r,o,a,c,l,h,u,d,p,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,d,p,g,x,m)}set(t,e,i,s,r,o,a,c,l,h,u,d,p,g,x,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Io.setFromMatrixColumn(t,0).length(),r=1/Io.setFromMatrixColumn(t,1).length(),o=1/Io.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,p=c*u,g=l*h,x=l*u;e[0]=d+x*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,p=c*u,g=l*h,x=l*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,p=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-p,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,p=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-d*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*c,p=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Og,t,Bg)}lookAt(t,e,i){let s=this.elements;return ri.subVectors(t,e),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),er.crossVectors(i,ri),er.lengthSq()===0&&(Math.abs(i.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),er.crossVectors(i,ri)),er.normalize(),Pc.crossVectors(ri,er),s[0]=er.x,s[4]=Pc.x,s[8]=ri.x,s[1]=er.y,s[5]=Pc.y,s[9]=ri.y,s[2]=er.z,s[6]=Pc.z,s[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],p=i[13],g=i[2],x=i[6],m=i[10],f=i[14],v=i[3],_=i[7],y=i[11],M=i[15],w=s[0],E=s[4],C=s[8],S=s[12],b=s[1],I=s[5],D=s[9],q=s[13],O=s[2],V=s[6],G=s[10],it=s[14],H=s[3],lt=s[7],pt=s[11],_t=s[15];return r[0]=o*w+a*b+c*O+l*H,r[4]=o*E+a*I+c*V+l*lt,r[8]=o*C+a*D+c*G+l*pt,r[12]=o*S+a*q+c*it+l*_t,r[1]=h*w+u*b+d*O+p*H,r[5]=h*E+u*I+d*V+p*lt,r[9]=h*C+u*D+d*G+p*pt,r[13]=h*S+u*q+d*it+p*_t,r[2]=g*w+x*b+m*O+f*H,r[6]=g*E+x*I+m*V+f*lt,r[10]=g*C+x*D+m*G+f*pt,r[14]=g*S+x*q+m*it+f*_t,r[3]=v*w+_*b+y*O+M*H,r[7]=v*E+_*I+y*V+M*lt,r[11]=v*C+_*D+y*G+M*pt,r[15]=v*S+_*q+y*it+M*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],x=t[7],m=t[11],f=t[15];return g*(+r*c*u-s*l*u-r*a*d+i*l*d+s*a*p-i*c*p)+x*(+e*c*p-e*l*d+r*o*d-s*o*p+s*l*h-r*c*h)+m*(+e*l*u-e*a*p-r*o*u+i*o*p+r*a*h-i*l*h)+f*(-s*a*h-e*c*u+e*a*d+s*o*u-i*o*d+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],x=t[13],m=t[14],f=t[15],v=u*m*l-x*d*l+x*c*p-a*m*p-u*c*f+a*d*f,_=g*d*l-h*m*l-g*c*p+o*m*p+h*c*f-o*d*f,y=h*x*l-g*u*l+g*a*p-o*x*p-h*a*f+o*u*f,M=g*u*c-h*x*c-g*a*d+o*x*d+h*a*m-o*u*m,w=e*v+i*_+s*y+r*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return t[0]=v*E,t[1]=(x*d*r-u*m*r-x*s*p+i*m*p+u*s*f-i*d*f)*E,t[2]=(a*m*r-x*c*r+x*s*l-i*m*l-a*s*f+i*c*f)*E,t[3]=(u*c*r-a*d*r-u*s*l+i*d*l+a*s*p-i*c*p)*E,t[4]=_*E,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*f+e*d*f)*E,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*f-e*c*f)*E,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*p+e*c*p)*E,t[8]=y*E,t[9]=(g*u*r-h*x*r-g*i*p+e*x*p+h*i*f-e*u*f)*E,t[10]=(o*x*r-g*a*r+g*i*l-e*x*l-o*i*f+e*a*f)*E,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*p-e*a*p)*E,t[12]=M*E,t[13]=(h*x*s-g*u*s+g*i*d-e*x*d-h*i*m+e*u*m)*E,t[14]=(g*a*s-o*x*s-g*i*c+e*x*c+o*i*m-e*a*m)*E,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*d+e*a*d)*E,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,p=r*h,g=r*u,x=o*h,m=o*u,f=a*u,v=c*l,_=c*h,y=c*u,M=i.x,w=i.y,E=i.z;return s[0]=(1-(x+f))*M,s[1]=(p+y)*M,s[2]=(g-_)*M,s[3]=0,s[4]=(p-y)*w,s[5]=(1-(d+f))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(g+_)*E,s[9]=(m-v)*E,s[10]=(1-(d+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Io.set(s[0],s[1],s[2]).length(),o=Io.set(s[4],s[5],s[6]).length(),a=Io.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ki.copy(this);let l=1/r,h=1/o,u=1/a;return ki.elements[0]*=l,ki.elements[1]*=l,ki.elements[2]*=l,ki.elements[4]*=h,ki.elements[5]*=h,ki.elements[6]*=h,ki.elements[8]*=u,ki.elements[9]*=u,ki.elements[10]*=u,e.setFromRotationMatrix(ki),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Gi,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),p=(i+s)/(i-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Gi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===dl)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Gi,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),p=-(i+s)/(i-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Gi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===dl)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Io=new U,ki=new Me,Og=new U(0,0,0),Bg=new U(1,1,1),er=new U,Pc=new U,ri=new U,A1=new Me,C1=new Yn,Fn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(pe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return A1.makeRotationFromQuaternion(t),this.setFromRotationMatrix(A1,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return C1.setFromEuler(this),this.setFromQuaternion(C1,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var Zo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zg=0,R1=new U,Po=new Yn,bs=new Me,Lc=new U,Qa=new U,kg=new U,Vg=new Yn,I1=new U(1,0,0),P1=new U(0,1,0),L1=new U(0,0,1),D1={type:"added"},Gg={type:"removed"},Lo={type:"childadded",child:null},nd={type:"childremoved",child:null},en=class n extends Is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=As(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new Fn,i=new Yn,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new fe}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Po.setFromAxisAngle(t,e),this.quaternion.multiply(Po),this}rotateOnWorldAxis(t,e){return Po.setFromAxisAngle(t,e),this.quaternion.premultiply(Po),this}rotateX(t){return this.rotateOnAxis(I1,t)}rotateY(t){return this.rotateOnAxis(P1,t)}rotateZ(t){return this.rotateOnAxis(L1,t)}translateOnAxis(t,e){return R1.copy(t).applyQuaternion(this.quaternion),this.position.add(R1.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(I1,t)}translateY(t){return this.translateOnAxis(P1,t)}translateZ(t){return this.translateOnAxis(L1,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Lc.copy(t):Lc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bs.lookAt(Qa,Lc,this.up):bs.lookAt(Lc,Qa,this.up),this.quaternion.setFromRotationMatrix(bs),s&&(bs.extractRotation(s.matrixWorld),Po.setFromRotationMatrix(bs),this.quaternion.premultiply(Po.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(D1),Lo.child=t,this.dispatchEvent(Lo),Lo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gg),nd.child=t,this.dispatchEvent(nd),nd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bs.multiply(t.parent.matrixWorld)),t.applyMatrix4(bs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(D1),Lo.child=t,this.dispatchEvent(Lo),Lo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,t,kg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,Vg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};en.DEFAULT_UP=new U(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vi=new U,Ss=new U,id=new U,ws=new U,Do=new U,Uo=new U,U1=new U,sd=new U,rd=new U,od=new U,ad=new Le,ld=new Le,cd=new Le,Es=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Vi.subVectors(t,e),s.cross(Vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Vi.subVectors(s,e),Ss.subVectors(i,e),id.subVectors(t,e);let o=Vi.dot(Vi),a=Vi.dot(Ss),c=Vi.dot(id),l=Ss.dot(Ss),h=Ss.dot(id),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ws)===null?!1:ws.x>=0&&ws.y>=0&&ws.x+ws.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,ws)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ws.x),c.addScaledVector(o,ws.y),c.addScaledVector(a,ws.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return ad.setScalar(0),ld.setScalar(0),cd.setScalar(0),ad.fromBufferAttribute(t,e),ld.fromBufferAttribute(t,i),cd.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ad,r.x),o.addScaledVector(ld,r.y),o.addScaledVector(cd,r.z),o}static isFrontFacing(t,e,i,s){return Vi.subVectors(i,e),Ss.subVectors(t,e),Vi.cross(Ss).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vi.subVectors(this.c,this.b),Ss.subVectors(this.a,this.b),Vi.cross(Ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Do.subVectors(s,i),Uo.subVectors(r,i),sd.subVectors(t,i);let c=Do.dot(sd),l=Uo.dot(sd);if(c<=0&&l<=0)return e.copy(i);rd.subVectors(t,s);let h=Do.dot(rd),u=Uo.dot(rd);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Do,o);od.subVectors(t,r);let p=Do.dot(od),g=Uo.dot(od);if(g>=0&&p<=g)return e.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(Uo,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return U1.subVectors(r,s),a=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(U1,a);let f=1/(m+x+d);return o=x*f,a=d*f,e.copy(i).addScaledVector(Do,o).addScaledVector(Uo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nr={h:0,s:0,l:0},Dc={h:0,s:0,l:0};function hd(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=i,Se.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Se.workingColorSpace){if(t=Dg(t,1),e=pe(e,0,1),i=pe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=hd(o,r,t+1/3),this.g=hd(o,r,t),this.b=hd(o,r,t-1/3)}return Se.colorSpaceToWorking(this,s),this}setStyle(t,e=Nn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Nn){let i=Xp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}copyLinearToSRGB(t){return this.r=Go(t.r),this.g=Go(t.g),this.b=Go(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Nn){return Se.workingToColorSpace(Cn.copy(this),t),Math.round(pe(Cn.r*255,0,255))*65536+Math.round(pe(Cn.g*255,0,255))*256+Math.round(pe(Cn.b*255,0,255))}getHexString(t=Nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(Cn.copy(this),e);let i=Cn.r,s=Cn.g,r=Cn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=Nn){Se.workingToColorSpace(Cn.copy(this),t);let e=Cn.r,i=Cn.g,s=Cn.b;return t!==Nn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(nr),this.setHSL(nr.h+t,nr.s+e,nr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(nr),t.getHSL(Dc);let i=Xf(nr.h,Dc.h,e),s=Xf(nr.s,Dc.s,e),r=Xf(nr.l,Dc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Wt;Wt.NAMES=Xp;var Hg=0,Ti=class extends Is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=As(),this.name="",this.type="Material",this.blending=Nr,this.side=Rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nh,this.blendDst=ih,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ur,this.stencilZFail=Ur,this.stencilZPass=Ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Nr&&(i.blending=this.blending),this.side!==Rs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==nh&&(i.blendSrc=this.blendSrc),this.blendDst!==ih&&(i.blendDst=this.blendDst),this.blendEquation!==rr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==qr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ur&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ur&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ur&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Br=class extends Ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var sn=new U,Uc=new xt,Wg=0,qe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=oh,this.updateRanges=[],this.gpuType=Zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Uc.fromBufferAttribute(this,e),Uc.applyMatrix3(t),this.setXY(e,Uc.x,Uc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ss(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ne(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ss(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ss(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ss(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ss(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),s=Ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),s=Ne(s,this.array),r=Ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==oh&&(t.usage=this.usage),t}};var gl=class extends qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var xl=class extends qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ge=class extends qe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Xg=0,vi=new Me,ud=new en,No=new U,oi=new Si,tl=new Si,gn=new U,Re=class n extends Is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=As(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jd(t)?xl:gl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new fe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vi.makeRotationFromQuaternion(t),this.applyMatrix4(vi),this}rotateX(t){return vi.makeRotationX(t),this.applyMatrix4(vi),this}rotateY(t){return vi.makeRotationY(t),this.applyMatrix4(vi),this}rotateZ(t){return vi.makeRotationZ(t),this.applyMatrix4(vi),this}translate(t,e,i){return vi.makeTranslation(t,e,i),this.applyMatrix4(vi),this}scale(t,e,i){return vi.makeScale(t,e,i),this.applyMatrix4(vi),this}lookAt(t){return ud.lookAt(t),ud.updateMatrix(),this.applyMatrix4(ud.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(No).negate(),this.translate(No.x,No.y,No.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ge(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];oi.setFromBufferAttribute(r),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(oi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];tl.setFromBufferAttribute(a),this.morphTargetsRelative?(gn.addVectors(oi.min,tl.min),oi.expandByPoint(gn),gn.addVectors(oi.max,tl.max),oi.expandByPoint(gn)):(oi.expandByPoint(tl.min),oi.expandByPoint(tl.max))}oi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)gn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(gn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)gn.fromBufferAttribute(a,l),c&&(No.fromBufferAttribute(t,l),gn.add(No)),s=Math.max(s,i.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new U,c[C]=new U;let l=new U,h=new U,u=new U,d=new xt,p=new xt,g=new xt,x=new U,m=new U;function f(C,S,b){l.fromBufferAttribute(i,C),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,b),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),h.sub(l),u.sub(l),p.sub(d),g.sub(d);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),a[C].add(x),a[S].add(x),a[b].add(x),c[C].add(m),c[S].add(m),c[b].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let C=0,S=v.length;C<S;++C){let b=v[C],I=b.start,D=b.count;for(let q=I,O=I+D;q<O;q+=3)f(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let _=new U,y=new U,M=new U,w=new U;function E(C){M.fromBufferAttribute(s,C),w.copy(M);let S=a[C];_.copy(S),_.sub(M.multiplyScalar(M.dot(S))).normalize(),y.crossVectors(w,S);let I=y.dot(c[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,I)}for(let C=0,S=v.length;C<S;++C){let b=v[C],I=b.start,D=b.count;for(let q=I,O=I+D;q<O;q+=3)E(t.getX(q+0)),E(t.getX(q+1)),E(t.getX(q+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,u=new U;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)gn.fromBufferAttribute(t,e),gn.normalize(),t.setXYZ(e,gn.x,gn.y,gn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),p=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*h;for(let f=0;f<h;f++)d[g++]=l[p++]}return new qe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=t(d,i);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},N1=new Me,Lr=new Or,Nc=new wi,q1=new U,qc=new U,Fc=new U,Oc=new U,fd=new U,Bc=new U,F1=new U,zc=new U,ke=class extends en{constructor(t=new Re,e=new Br){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Bc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(fd.fromBufferAttribute(u,t),o?Bc.addScaledVector(fd,h):Bc.addScaledVector(fd.sub(e),h))}e.add(Bc)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Nc.copy(i.boundingSphere),Nc.applyMatrix4(r),Lr.copy(t.ray).recast(t.near),!(Nc.containsPoint(Lr.origin)===!1&&(Lr.intersectSphere(Nc,q1)===null||Lr.origin.distanceToSquared(q1)>(t.far-t.near)**2))&&(N1.copy(r).invert(),Lr.copy(t.ray).applyMatrix4(N1),!(i.boundingBox!==null&&Lr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Lr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],v=Math.max(m.start,p.start),_=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=v,M=_;y<M;y+=3){let w=a.getX(y),E=a.getX(y+1),C=a.getX(y+2);s=kc(this,f,t,i,l,h,u,w,E,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let v=a.getX(m),_=a.getX(m+1),y=a.getX(m+2);s=kc(this,o,t,i,l,h,u,v,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],v=Math.max(m.start,p.start),_=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let y=v,M=_;y<M;y+=3){let w=y,E=y+1,C=y+2;s=kc(this,f,t,i,l,h,u,w,E,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let v=m,_=m+1,y=m+2;s=kc(this,o,t,i,l,h,u,v,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Yg(n,t,e,i,s,r,o,a){let c;if(t.side===Sn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Rs,a),c===null)return null;zc.copy(a),zc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(zc);return l<e.near||l>e.far?null:{distance:l,point:zc.clone(),object:n}}function kc(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,qc),n.getVertexPosition(c,Fc),n.getVertexPosition(l,Oc);let h=Yg(n,t,e,i,qc,Fc,Oc,F1);if(h){let u=new U;Es.getBarycoord(F1,qc,Fc,Oc,u),s&&(h.uv=Es.getInterpolatedAttribute(s,a,c,l,u,new xt)),r&&(h.uv1=Es.getInterpolatedAttribute(r,a,c,l,u,new xt)),o&&(h.normal=Es.getInterpolatedAttribute(o,a,c,l,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new U,materialIndex:0};Es.getNormal(qc,Fc,Oc,d.normal),h.face=d,h.barycoord=u}return h}var Ei=class n extends Re{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(u,2));function g(x,m,f,v,_,y,M,w,E,C,S){let b=y/E,I=M/C,D=y/2,q=M/2,O=w/2,V=E+1,G=C+1,it=0,H=0,lt=new U;for(let pt=0;pt<G;pt++){let _t=pt*I-q;for(let Vt=0;Vt<V;Vt++){let Bt=Vt*b-D;lt[x]=Bt*v,lt[m]=_t*_,lt[f]=O,l.push(lt.x,lt.y,lt.z),lt[x]=0,lt[m]=0,lt[f]=w>0?1:-1,h.push(lt.x,lt.y,lt.z),u.push(Vt/E),u.push(1-pt/C),it+=1}}for(let pt=0;pt<C;pt++)for(let _t=0;_t<E;_t++){let Vt=d+_t+V*pt,Bt=d+_t+V*(pt+1),he=d+(_t+1)+V*(pt+1),ne=d+(_t+1)+V*pt;c.push(Vt,Bt,ne),c.push(Bt,he,ne),H+=6}a.addGroup(p,H,S),p+=H,d+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Zr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function In(n){let t={};for(let e=0;e<n.length;e++){let i=Zr(n[e]);for(let s in i)t[s]=i[s]}return t}function Zg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function $d(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var Yp={clone:Zr,merge:In},Jg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$g=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends Ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jg,this.fragmentShader=$g,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zr(t.uniforms),this.uniformsGroups=Zg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},_l=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ir=new U,O1=new xt,B1=new xt,Mn=class extends _l{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ah*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ah*2*Math.atan(Math.tan(Wf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ir.x,ir.y).multiplyScalar(-t/ir.z),ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ir.x,ir.y).multiplyScalar(-t/ir.z)}getViewSize(t,e){return this.getViewBounds(t,O1,B1),e.subVectors(B1,O1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Wf*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qo=-90,Fo=1,uh=class extends en{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(qo,Fo,t,e);s.layers=this.layers,this.add(s);let r=new Mn(qo,Fo,t,e);r.layers=this.layers,this.add(r);let o=new Mn(qo,Fo,t,e);o.layers=this.layers,this.add(o);let a=new Mn(qo,Fo,t,e);a.layers=this.layers,this.add(a);let c=new Mn(qo,Fo,t,e);c.layers=this.layers,this.add(c);let l=new Mn(qo,Fo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===dl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},yl=class extends qn{constructor(t=[],e=Xr,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fh=class extends bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new yl(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ei(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:Zr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Sn,blending:qs});r.uniforms.tEquirect.value=e;let o=new ke(s,r),a=e.minFilter;return e.minFilter===fr&&(e.minFilter=Xn),new uh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Mi=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kg={type:"move"},Jo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),f=this._getHandJoint(l,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Mi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},vl=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Wt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Wi=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ml=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=oh,this.updateRanges=[],this.version=0,this.uuid=As()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=As()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=As()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Un=new U,$o=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Un.fromBufferAttribute(this,e),Un.applyMatrix4(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Un.fromBufferAttribute(this,e),Un.applyNormalMatrix(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Un.fromBufferAttribute(this,e),Un.transformDirection(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ss(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ne(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ss(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ss(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ss(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ss(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),s=Ne(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),s=Ne(s,this.array),r=Ne(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ai=class extends Ti{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Oo,el=new U,Bo=new U,zo=new U,ko=new xt,nl=new xt,Zp=new Me,Vc=new U,il=new U,Gc=new U,z1=new xt,dd=new xt,k1=new xt,Ai=class extends en{constructor(t=new ai){if(super(),this.isSprite=!0,this.type="Sprite",Oo===void 0){Oo=new Re;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ml(e,5);Oo.setIndex([0,1,2,0,2,3]),Oo.setAttribute("position",new $o(i,3,0,!1)),Oo.setAttribute("uv",new $o(i,2,3,!1))}this.geometry=Oo,this.material=t,this.center=new xt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bo.setFromMatrixScale(this.matrixWorld),Zp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),zo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bo.multiplyScalar(-zo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Hc(Vc.set(-.5,-.5,0),zo,o,Bo,s,r),Hc(il.set(.5,-.5,0),zo,o,Bo,s,r),Hc(Gc.set(.5,.5,0),zo,o,Bo,s,r),z1.set(0,0),dd.set(1,0),k1.set(1,1);let a=t.ray.intersectTriangle(Vc,il,Gc,!1,el);if(a===null&&(Hc(il.set(-.5,.5,0),zo,o,Bo,s,r),dd.set(0,1),a=t.ray.intersectTriangle(Vc,Gc,il,!1,el),a===null))return;let c=t.ray.origin.distanceTo(el);c<t.near||c>t.far||e.push({distance:c,point:el.clone(),uv:Es.getInterpolation(el,Vc,il,Gc,z1,dd,k1,new xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Hc(n,t,e,i,s,r){ko.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(nl.x=r*ko.x-s*ko.y,nl.y=s*ko.x+r*ko.y):nl.copy(ko),n.copy(t),n.x+=nl.x,n.y+=nl.y,n.applyMatrix4(Zp)}var dh=class extends qn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=Wn,h=Wn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ko=class extends qe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vo=new Me,V1=new Me,Wc=[],G1=new Si,jg=new Me,sl=new ke,rl=new wi,bl=class extends ke{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ko(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,jg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Vo),G1.copy(t.boundingBox).applyMatrix4(Vo),this.boundingBox.union(G1)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Vo),rl.copy(t.boundingSphere).applyMatrix4(Vo),this.boundingSphere.union(rl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(sl.geometry=this.geometry,sl.material=this.material,sl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rl.copy(this.boundingSphere),rl.applyMatrix4(i),t.ray.intersectsSphere(rl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vo),V1.multiplyMatrices(i,Vo),sl.matrixWorld=V1,sl.raycast(t,Wc);for(let o=0,a=Wc.length;o<a;o++){let c=Wc[o];c.instanceId=r,c.object=this,e.push(c)}Wc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ko(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new dh(new Float32Array(s*this.count),s,this.count,$h,Zi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},pd=new U,Qg=new U,t3=new fe,is=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=pd.subVectors(i,e).cross(Qg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(pd),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||t3.getNormalMatrix(t),s=this.coplanarPoint(pd).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Dr=new wi,e3=new xt(.5,.5),Xc=new U,jo=class{constructor(t=new is,e=new is,i=new is,s=new is,r=new is,o=new is){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Gi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],x=r[9],m=r[10],f=r[11],v=r[12],_=r[13],y=r[14],M=r[15];if(s[0].setComponents(l-o,p-h,f-g,M-v).normalize(),s[1].setComponents(l+o,p+h,f+g,M+v).normalize(),s[2].setComponents(l+a,p+u,f+x,M+_).normalize(),s[3].setComponents(l-a,p-u,f-x,M-_).normalize(),i)s[4].setComponents(c,d,m,y).normalize(),s[5].setComponents(l-c,p-d,f-m,M-y).normalize();else if(s[4].setComponents(l-c,p-d,f-m,M-y).normalize(),e===Gi)s[5].setComponents(l+c,p+d,f+m,M+y).normalize();else if(e===dl)s[5].setComponents(c,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Dr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Dr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Dr)}intersectsSprite(t){Dr.center.set(0,0,0);let e=e3.distanceTo(t.center);return Dr.radius=.7071067811865476+e,Dr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Dr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Xc.x=s.normal.x>0?t.max.x:t.min.x,Xc.y=s.normal.y>0?t.max.y:t.min.y,Xc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Qo=class extends Ti{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ph=new U,mh=new U,H1=new Me,ol=new Or,Yc=new wi,md=new U,W1=new U,gh=class extends en{constructor(t=new Re,e=new Qo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ph.fromBufferAttribute(e,s-1),mh.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ph.distanceTo(mh);t.setAttribute("lineDistance",new ge(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yc.copy(i.boundingSphere),Yc.applyMatrix4(s),Yc.radius+=r,t.ray.intersectsSphere(Yc)===!1)return;H1.copy(s).invert(),ol.copy(t.ray).applyMatrix4(H1);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=l){let f=h.getX(x),v=h.getX(x+1),_=Zc(this,t,ol,c,f,v,x);_&&e.push(_)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(p),f=Zc(this,t,ol,c,x,m,g-1);f&&e.push(f)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=l){let f=Zc(this,t,ol,c,x,x+1,x);f&&e.push(f)}if(this.isLineLoop){let x=Zc(this,t,ol,c,g-1,p,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zc(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(ph.fromBufferAttribute(a,s),mh.fromBufferAttribute(a,r),e.distanceSqToSegment(ph,mh,md,W1)>i)return;md.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(md);if(!(l<t.near||l>t.far))return{distance:l,point:W1.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var X1=new U,Y1=new U,Sl=class extends gh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)X1.fromBufferAttribute(e,s),Y1.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+X1.distanceTo(Y1);t.setAttribute("lineDistance",new ge(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var or=class extends Ti{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Z1=new Me,Td=new Or,Jc=new wi,$c=new U,Ps=class extends en{constructor(t=new Re,e=new or){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jc.copy(i.boundingSphere),Jc.applyMatrix4(s),Jc.radius+=r,t.ray.intersectsSphere(Jc)===!1)return;Z1.copy(s).invert(),Td.copy(t.ray).applyMatrix4(Z1);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=d,x=p;g<x;g++){let m=l.getX(g);$c.fromBufferAttribute(u,m),J1($c,m,c,s,t,e,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,x=p;g<x;g++)$c.fromBufferAttribute(u,g),J1($c,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function J1(n,t,e,i,s,r,o){let a=Td.distanceSqToPoint(n);if(a<e){let c=new U;Td.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var wl=class extends qn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},zr=class extends qn{constructor(t,e,i=dr,s,r,o,a=Wn,c=Wn,l,h=Wo,u=1){if(h!==Wo&&h!==ha)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Yo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Tl=class extends qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ar=class n extends Re{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,x=[],m=i/2,f=0;v(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ge(u,3)),this.setAttribute("normal",new ge(d,3)),this.setAttribute("uv",new ge(p,2));function v(){let y=new U,M=new U,w=0,E=(e-t)/i;for(let C=0;C<=r;C++){let S=[],b=C/r,I=b*(e-t)+t;for(let D=0;D<=s;D++){let q=D/s,O=q*c+a,V=Math.sin(O),G=Math.cos(O);M.x=I*V,M.y=-b*i+m,M.z=I*G,u.push(M.x,M.y,M.z),y.set(V,E,G).normalize(),d.push(y.x,y.y,y.z),p.push(q,1-b),S.push(g++)}x.push(S)}for(let C=0;C<s;C++)for(let S=0;S<r;S++){let b=x[S][C],I=x[S+1][C],D=x[S+1][C+1],q=x[S][C+1];(t>0||S!==0)&&(h.push(b,I,q),w+=3),(e>0||S!==r-1)&&(h.push(I,D,q),w+=3)}l.addGroup(f,w,0),f+=w}function _(y){let M=g,w=new xt,E=new U,C=0,S=y===!0?t:e,b=y===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*b,0),d.push(0,b,0),p.push(.5,.5),g++;let I=g;for(let D=0;D<=s;D++){let O=D/s*c+a,V=Math.cos(O),G=Math.sin(O);E.x=S*G,E.y=m*b,E.z=S*V,u.push(E.x,E.y,E.z),d.push(0,b,0),w.x=V*.5+.5,w.y=G*.5*b+.5,p.push(w.x,w.y),g++}for(let D=0;D<s;D++){let q=M+D,O=I+D;y===!0?h.push(O,O+1,q):h.push(O+1,O,q),C+=3}l.addGroup(f,C,y===!0?1:2),f+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new xt:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new U,s=[],r=[],o=[],a=new U,c=new Me;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(pe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(pe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ta=class extends li{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new xt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},xh=class extends ta{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Kd(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Kc=new U,gd=new Kd,xd=new Kd,_d=new Kd,lr=class extends li{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new U){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Kc.subVectors(s[0],s[1]).add(s[0]),l=Kc);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Kc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Kc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),gd.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,m),xd.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,m),_d.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(gd.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),xd.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),_d.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(gd.calc(c),xd.calc(c),_d.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function $1(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function n3(n,t){let e=1-n;return e*e*t}function i3(n,t){return 2*(1-n)*n*t}function s3(n,t){return n*n*t}function cl(n,t,e,i){return n3(n,t)+i3(n,e)+s3(n,i)}function r3(n,t){let e=1-n;return e*e*e*t}function o3(n,t){let e=1-n;return 3*e*e*n*t}function a3(n,t){return 3*(1-n)*n*n*t}function l3(n,t){return n*n*n*t}function hl(n,t,e,i,s){return r3(n,t)+o3(n,e)+a3(n,i)+l3(n,s)}var El=class extends li{constructor(t=new xt,e=new xt,i=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new xt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(hl(t,s.x,r.x,o.x,a.x),hl(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_h=class extends li{constructor(t=new U,e=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(hl(t,s.x,r.x,o.x,a.x),hl(t,s.y,r.y,o.y,a.y),hl(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Al=class extends li{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yh=class extends li{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cl=class extends li{constructor(t=new xt,e=new xt,i=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new xt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(cl(t,s.x,r.x,o.x),cl(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rl=class extends li{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(cl(t,s.x,r.x,o.x),cl(t,s.y,r.y,o.y),cl(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Il=class extends li{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set($1(a,c.x,l.x,h.x,u.x),$1(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},vh=Object.freeze({__proto__:null,ArcCurve:xh,CatmullRomCurve3:lr,CubicBezierCurve:El,CubicBezierCurve3:_h,EllipseCurve:ta,LineCurve:Al,LineCurve3:yh,QuadraticBezierCurve:Cl,QuadraticBezierCurve3:Rl,SplineCurve:Il}),Mh=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new vh[s.type]().fromJSON(s))}return this}},cr=class extends Mh{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Al(this.currentPoint.clone(),new xt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Cl(this.currentPoint.clone(),new xt(t,e),new xt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new El(this.currentPoint.clone(),new xt(t,e),new xt(i,s),new xt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Il(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new ta(t,e,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Hn=class extends cr{constructor(t){super(t),this.uuid=As(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new cr().fromJSON(s))}return this}};function c3(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Jp(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=p3(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){let p=n[d],g=n[d+1];p<a&&(a=p),g<c&&(c=g),p>h&&(h=p),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Pl(r,o,e,a,c,l,0),o}function Jp(n,t,e,i,s){let r;if(s===T3(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=K1(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=K1(o/i|0,n[o],n[o+1],r);return r&&ea(r,r.next)&&(Dl(r),r=r.next),r}function kr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ea(e,e.next)||Je(e.prev,e,e.next)===0)){if(Dl(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Pl(n,t,e,i,s,r,o){if(!n)return;!o&&r&&y3(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?u3(n,i,s,r):h3(n)){t.push(c.i,n.i,l.i),Dl(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=f3(kr(n),t),Pl(n,t,e,i,s,r,2)):o===2&&d3(n,t,e,i,s,r):Pl(kr(n),t,e,i,s,r,1);break}}}function h3(n){let t=n.prev,e=n,i=n.next;if(Je(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),p=Math.max(a,c,l),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&ll(s,a,r,c,o,l,g.x,g.y)&&Je(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function u3(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Je(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,p=Math.min(a,c,l),g=Math.min(h,u,d),x=Math.max(a,c,l),m=Math.max(h,u,d),f=Ed(p,g,t,e,i),v=Ed(x,m,t,e,i),_=n.prevZ,y=n.nextZ;for(;_&&_.z>=f&&y&&y.z<=v;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&ll(a,h,c,u,l,d,_.x,_.y)&&Je(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ll(a,h,c,u,l,d,y.x,y.y)&&Je(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=f;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&ll(a,h,c,u,l,d,_.x,_.y)&&Je(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ll(a,h,c,u,l,d,y.x,y.y)&&Je(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function f3(n,t){let e=n;do{let i=e.prev,s=e.next.next;!ea(i,s)&&Kp(i,e,e.next,s)&&Ll(i,s)&&Ll(s,i)&&(t.push(i.i,e.i,s.i),Dl(e),Dl(e.next),e=n=s),e=e.next}while(e!==n);return kr(e)}function d3(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&b3(o,a)){let c=jp(o,a);o=kr(o,o.next),c=kr(c,c.next),Pl(o,t,e,i,s,r,0),Pl(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function p3(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=Jp(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(M3(l))}s.sort(m3);for(let r=0;r<s.length;r++)e=g3(s[r],e);return e}function m3(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function g3(n,t){let e=x3(n,t);if(!e)return t;let i=jp(e,n);return kr(i,i.next),kr(e,e.next)}function x3(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(ea(n,e))return e;do{if(ea(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&$p(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Ll(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&_3(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function _3(n,t){return Je(n.prev,n,t.prev)<0&&Je(t.next,n,n.next)<0}function y3(n,t,e,i){let s=n;do s.z===0&&(s.z=Ed(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,v3(s)}function v3(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Ed(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function M3(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function $p(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function ll(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&$p(n,t,e,i,s,r,o,a)}function b3(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!S3(n,t)&&(Ll(n,t)&&Ll(t,n)&&w3(n,t)&&(Je(n.prev,n,t.prev)||Je(n,t.prev,t))||ea(n,t)&&Je(n.prev,n,n.next)>0&&Je(t.prev,t,t.next)>0)}function Je(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ea(n,t){return n.x===t.x&&n.y===t.y}function Kp(n,t,e,i){let s=Qc(Je(n,t,e)),r=Qc(Je(n,t,i)),o=Qc(Je(e,i,n)),a=Qc(Je(e,i,t));return!!(s!==r&&o!==a||s===0&&jc(n,e,t)||r===0&&jc(n,i,t)||o===0&&jc(e,n,i)||a===0&&jc(e,t,i))}function jc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Qc(n){return n>0?1:n<0?-1:0}function S3(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Kp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ll(n,t){return Je(n.prev,n,n.next)<0?Je(n,t,n.next)>=0&&Je(n,n.prev,t)>=0:Je(n,t,n.prev)<0||Je(n,n.next,t)<0}function w3(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function jp(n,t){let e=Ad(n.i,n.x,n.y),i=Ad(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function K1(n,t,e,i){let s=Ad(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Dl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ad(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function T3(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Cd=class{static triangulate(t,e,i=2){return c3(t,e,i)}},Hi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];j1(t),Q1(i,t);let o=t.length;e.forEach(j1);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Q1(i,e[c]);let a=Cd.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function j1(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Q1(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ls=class n extends Re{constructor(t=new Hn([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new ge(s,3)),this.setAttribute("uv",new ge(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:E3,_,y=!1,M,w,E,C;f&&(_=f.getSpacedPoints(h),y=!0,d=!1,M=f.computeFrenetFrames(h,!1),w=new U,E=new U,C=new U),d||(m=0,p=0,g=0,x=0);let S=a.extractPoints(l),b=S.shape,I=S.holes;if(!Hi.isClockWise(b)){b=b.reverse();for(let rt=0,nt=I.length;rt<nt;rt++){let $=I[rt];Hi.isClockWise($)&&(I[rt]=$.reverse())}}function q(rt){let $=10000000000000001e-36,j=rt[0];for(let gt=1;gt<=rt.length;gt++){let ft=gt%rt.length,wt=rt[ft],$t=wt.x-j.x,te=wt.y-j.y,R=$t*$t+te*te,T=Math.max(Math.abs(wt.x),Math.abs(wt.y),Math.abs(j.x),Math.abs(j.y)),L=$*T*T;if(R<=L){rt.splice(ft,1),gt--;continue}j=wt}}q(b),I.forEach(q);let O=I.length,V=b;for(let rt=0;rt<O;rt++){let nt=I[rt];b=b.concat(nt)}function G(rt,nt,$){return nt||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(nt,$)}let it=b.length;function H(rt,nt,$){let j,gt,ft,wt=rt.x-nt.x,$t=rt.y-nt.y,te=$.x-rt.x,R=$.y-rt.y,T=wt*wt+$t*$t,L=wt*R-$t*te;if(Math.abs(L)>Number.EPSILON){let W=Math.sqrt(T),et=Math.sqrt(te*te+R*R),J=nt.x-$t/W,Lt=nt.y+wt/W,ct=$.x-R/et,Et=$.y+te/et,Nt=((ct-J)*R-(Et-Lt)*te)/(wt*R-$t*te);j=J+wt*Nt-rt.x,gt=Lt+$t*Nt-rt.y;let dt=j*j+gt*gt;if(dt<=2)return new xt(j,gt);ft=Math.sqrt(dt/2)}else{let W=!1;wt>Number.EPSILON?te>Number.EPSILON&&(W=!0):wt<-Number.EPSILON?te<-Number.EPSILON&&(W=!0):Math.sign($t)===Math.sign(R)&&(W=!0),W?(j=-$t,gt=wt,ft=Math.sqrt(T)):(j=wt,gt=$t,ft=Math.sqrt(T/2))}return new xt(j/ft,gt/ft)}let lt=[];for(let rt=0,nt=V.length,$=nt-1,j=rt+1;rt<nt;rt++,$++,j++)$===nt&&($=0),j===nt&&(j=0),lt[rt]=H(V[rt],V[$],V[j]);let pt=[],_t,Vt=lt.concat();for(let rt=0,nt=O;rt<nt;rt++){let $=I[rt];_t=[];for(let j=0,gt=$.length,ft=gt-1,wt=j+1;j<gt;j++,ft++,wt++)ft===gt&&(ft=0),wt===gt&&(wt=0),_t[j]=H($[j],$[ft],$[wt]);pt.push(_t),Vt=Vt.concat(_t)}let Bt;if(m===0)Bt=Hi.triangulateShape(V,I);else{let rt=[],nt=[];for(let $=0;$<m;$++){let j=$/m,gt=p*Math.cos(j*Math.PI/2),ft=g*Math.sin(j*Math.PI/2)+x;for(let wt=0,$t=V.length;wt<$t;wt++){let te=G(V[wt],lt[wt],ft);ut(te.x,te.y,-gt),j===0&&rt.push(te)}for(let wt=0,$t=O;wt<$t;wt++){let te=I[wt];_t=pt[wt];let R=[];for(let T=0,L=te.length;T<L;T++){let W=G(te[T],_t[T],ft);ut(W.x,W.y,-gt),j===0&&R.push(W)}j===0&&nt.push(R)}}Bt=Hi.triangulateShape(rt,nt)}let he=Bt.length,ne=g+x;for(let rt=0;rt<it;rt++){let nt=d?G(b[rt],Vt[rt],ne):b[rt];y?(E.copy(M.normals[0]).multiplyScalar(nt.x),w.copy(M.binormals[0]).multiplyScalar(nt.y),C.copy(_[0]).add(E).add(w),ut(C.x,C.y,C.z)):ut(nt.x,nt.y,0)}for(let rt=1;rt<=h;rt++)for(let nt=0;nt<it;nt++){let $=d?G(b[nt],Vt[nt],ne):b[nt];y?(E.copy(M.normals[rt]).multiplyScalar($.x),w.copy(M.binormals[rt]).multiplyScalar($.y),C.copy(_[rt]).add(E).add(w),ut(C.x,C.y,C.z)):ut($.x,$.y,u/h*rt)}for(let rt=m-1;rt>=0;rt--){let nt=rt/m,$=p*Math.cos(nt*Math.PI/2),j=g*Math.sin(nt*Math.PI/2)+x;for(let gt=0,ft=V.length;gt<ft;gt++){let wt=G(V[gt],lt[gt],j);ut(wt.x,wt.y,u+$)}for(let gt=0,ft=I.length;gt<ft;gt++){let wt=I[gt];_t=pt[gt];for(let $t=0,te=wt.length;$t<te;$t++){let R=G(wt[$t],_t[$t],j);y?ut(R.x,R.y+_[h-1].y,_[h-1].x+$):ut(R.x,R.y,u+$)}}}Q(),at();function Q(){let rt=s.length/3;if(d){let nt=0,$=it*nt;for(let j=0;j<he;j++){let gt=Bt[j];ot(gt[2]+$,gt[1]+$,gt[0]+$)}nt=h+m*2,$=it*nt;for(let j=0;j<he;j++){let gt=Bt[j];ot(gt[0]+$,gt[1]+$,gt[2]+$)}}else{for(let nt=0;nt<he;nt++){let $=Bt[nt];ot($[2],$[1],$[0])}for(let nt=0;nt<he;nt++){let $=Bt[nt];ot($[0]+it*h,$[1]+it*h,$[2]+it*h)}}i.addGroup(rt,s.length/3-rt,0)}function at(){let rt=s.length/3,nt=0;z(V,nt),nt+=V.length;for(let $=0,j=I.length;$<j;$++){let gt=I[$];z(gt,nt),nt+=gt.length}i.addGroup(rt,s.length/3-rt,1)}function z(rt,nt){let $=rt.length;for(;--$>=0;){let j=$,gt=$-1;gt<0&&(gt=rt.length-1);for(let ft=0,wt=h+m*2;ft<wt;ft++){let $t=it*ft,te=it*(ft+1),R=nt+j+$t,T=nt+gt+$t,L=nt+gt+te,W=nt+j+te;Ct(R,T,L,W)}}}function ut(rt,nt,$){c.push(rt),c.push(nt),c.push($)}function ot(rt,nt,$){jt(rt),jt(nt),jt($);let j=s.length/3,gt=v.generateTopUV(i,s,j-3,j-2,j-1);P(gt[0]),P(gt[1]),P(gt[2])}function Ct(rt,nt,$,j){jt(rt),jt(nt),jt(j),jt(nt),jt($),jt(j);let gt=s.length/3,ft=v.generateSideWallUV(i,s,gt-6,gt-3,gt-2,gt-1);P(ft[0]),P(ft[1]),P(ft[3]),P(ft[1]),P(ft[2]),P(ft[3])}function jt(rt){s.push(c[rt*3+0]),s.push(c[rt*3+1]),s.push(c[rt*3+2])}function P(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return A3(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new vh[s.type]().fromJSON(s)),new n(i,t.options)}},E3={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new xt(r,o),new xt(a,c),new xt(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],p=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new xt(o,1-c),new xt(l,1-u),new xt(d,1-g),new xt(x,1-f)]:[new xt(a,1-c),new xt(h,1-u),new xt(p,1-g),new xt(m,1-f)]}};function A3(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Vr=class n extends Re{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let v=f*d-o;for(let _=0;_<l;_++){let y=_*u-r;g.push(y,-v,0),x.push(0,0,1),m.push(_/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let v=0;v<a;v++){let _=v+l*f,y=v+l*(f+1),M=v+1+l*(f+1),w=v+1+l*f;p.push(_,y,w),p.push(y,M,w)}this.setIndex(p),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(x,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var na=class n extends Re{constructor(t=new Hn([new xt(0,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new ge(s,3)),this.setAttribute("normal",new ge(r,3)),this.setAttribute("uv",new ge(o,2));function l(h){let u=s.length/3,d=h.extractPoints(e),p=d.shape,g=d.holes;Hi.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=g.length;m<f;m++){let v=g[m];Hi.isClockWise(v)===!0&&(g[m]=v.reverse())}let x=Hi.triangulateShape(p,g);for(let m=0,f=g.length;m<f;m++){let v=g[m];p=p.concat(v)}for(let m=0,f=p.length;m<f;m++){let v=p[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,f=x.length;m<f;m++){let v=x[m],_=v[0]+u,y=v[1]+u,M=v[2]+u;i.push(_,y,M),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return C3(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function C3(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var ia=class n extends Re{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new U,d=new U,p=[],g=[],x=[],m=[];for(let f=0;f<=i;f++){let v=[],_=f/i,y=0;f===0&&o===0?y=.5/e:f===i&&c===Math.PI&&(y=-.5/e);for(let M=0;M<=e;M++){let w=M/e;u.x=-t*Math.cos(s+w*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+w*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(w+y,1-_),v.push(l++)}h.push(v)}for(let f=0;f<i;f++)for(let v=0;v<e;v++){let _=h[f][v+1],y=h[f][v],M=h[f+1][v],w=h[f+1][v+1];(f!==0||o>0)&&p.push(_,y,w),(f!==i-1||c<Math.PI)&&p.push(y,M,w)}this.setIndex(p),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(x,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ul=class n extends Re{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new U,u=new U,d=new U;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let x=g/s*r,m=p/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,v=(s+1)*p+g;o.push(x,m,v),o.push(m,f,v)}this.setIndex(o),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(c,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Gr=class n extends Re{constructor(t=new Rl(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,c=new U,l=new xt,h=new U,u=[],d=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ge(u,3)),this.setAttribute("normal",new ge(d,3)),this.setAttribute("uv",new ge(p,2));function x(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),v(),f()}function m(_){h=t.getPointAt(_/e,h);let y=o.normals[_],M=o.binormals[_];for(let w=0;w<=s;w++){let E=w/s*Math.PI*2,C=Math.sin(E),S=-Math.cos(E);c.x=S*y.x+C*M.x,c.y=S*y.y+C*M.y,c.z=S*y.z+C*M.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function f(){for(let _=1;_<=e;_++)for(let y=1;y<=s;y++){let M=(s+1)*(_-1)+(y-1),w=(s+1)*_+(y-1),E=(s+1)*_+y,C=(s+1)*(_-1)+y;g.push(M,w,C),g.push(w,E,C)}}function v(){for(let _=0;_<=e;_++)for(let y=0;y<=s;y++)l.x=_/e,l.y=y/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new vh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ds=class extends Ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cu,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},sa=class extends Ds{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Nl=class extends Ti{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cu,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},bh=class extends Ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Up,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Sh=class extends Ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function th(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function R3(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Hr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wh=class extends Hr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Md,endingEnd:Md}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case bd:r=t,a=2*e-i;break;case Sd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case bd:o=t,c=2*i-e;break;case Sd:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,f=-d*m+2*d*x-d*g,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-p)*m+(1.5+p)*x+.5*g,y=p*m-p*x;for(let M=0;M!==a;++M)r[M]=f*o[h+M]+v*o[l+M]+_*o[c+M]+y*o[u+M];return r}},Th=class extends Hr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Eh=class extends Hr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ci=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=th(e,this.TimeBufferType),this.values=th(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:th(t.times,Array),values:th(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Eh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Th(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ul:e=this.InterpolantFactoryMethodDiscrete;break;case rh:e=this.InterpolantFactoryMethodLinear;break;case eh:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ul;case this.InterpolantFactoryMethodLinear:return rh;case this.InterpolantFactoryMethodSmooth:return eh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&R3(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===eh,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,d=u-i,p=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[p+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=rh;var hr=class extends ci{constructor(t,e,i){super(t,e,i)}};hr.prototype.ValueTypeName="bool";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=ul;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ah=class extends ci{constructor(t,e,i,s){super(t,e,i,s)}};Ah.prototype.ValueTypeName="color";var Ch=class extends ci{constructor(t,e,i,s){super(t,e,i,s)}};Ch.prototype.ValueTypeName="number";var Rh=class extends Hr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Yn.slerpFlat(r,0,o,l-a,o,l,c);return r}},ql=class extends ci{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Rh(this.times,this.values,this.getValueSize(),t)}};ql.prototype.ValueTypeName="quaternion";ql.prototype.InterpolantFactoryMethodSmooth=void 0;var ur=class extends ci{constructor(t,e,i){super(t,e,i)}};ur.prototype.ValueTypeName="string";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=ul;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Ih=class extends ci{constructor(t,e,i,s){super(t,e,i,s)}};Ih.prototype.ValueTypeName="vector";var Rd={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Ph=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Qp=new Ph,Wr=class{constructor(t){this.manager=t!==void 0?t:Qp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Wr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ts={},Id=class extends Error{constructor(t,e){super(t),this.response=e}},Fl=class extends Wr{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Rd.get(`file:${t}`);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Ts[t]!==void 0){Ts[t].push({onLoad:e,onProgress:i,onError:s});return}Ts[t]=[],Ts[t].push({onLoad:e,onProgress:i,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ts[t],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,x=0,m=new ReadableStream({start(f){v();function v(){u.read().then(({done:_,value:y})=>{if(_)f.close();else{x+=y.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let w=0,E=h.length;w<E;w++){let C=h[w];C.onProgress&&C.onProgress(M)}f.enqueue(y),v()}},_=>{f.error(_)})}}});return new Response(m)}else throw new Id(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{Rd.add(`file:${t}`,l);let h=Ts[t];delete Ts[t];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=Ts[t];if(h===void 0)throw this.manager.itemError(t),l;delete Ts[t];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ra=class extends en{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Us=class extends ra{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},yd=new Me,tp=new U,ep=new U,Lh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=Yi,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jo,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;tp.setFromMatrixPosition(t.matrixWorld),e.position.copy(tp),ep.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ep),e.updateMatrixWorld(),yd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yd,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(yd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var np=new Me,al=new U,vd=new U,Pd=class extends Lh{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xt(4,2),this._viewportCount=6,this._viewports=[new Le(2,1,1,1),new Le(0,1,1,1),new Le(3,1,1,1),new Le(1,1,1,1),new Le(3,0,1,1),new Le(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),al.setFromMatrixPosition(t.matrixWorld),i.position.copy(al),vd.copy(i.position),vd.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(vd),i.updateMatrixWorld(),s.makeTranslation(-al.x,-al.y,-al.z),np.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(np,i.coordinateSystem,i.reversedDepth)}},rs=class extends ra{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Pd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ns=class extends _l{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ld=class extends Lh{constructor(){super(new Ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xi=class extends ra{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Ld}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Dh=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var jd="\\[\\]\\.:\\/",I3=new RegExp("["+jd+"]","g"),Qd="[^"+jd+"]",P3="[^"+jd.replace("\\.","")+"]",L3=/((?:WC+[\/:])*)/.source.replace("WC",Qd),D3=/(WCOD+)?/.source.replace("WCOD",P3),U3=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qd),N3=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qd),q3=new RegExp("^"+L3+D3+U3+N3+"$"),F3=["material","materials","bones","map"],Dd=class{constructor(t,e,i){let s=i||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ge=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(I3,"")}static parseTrackName(t){let e=q3.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);F3.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=Dd;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var v6=new Float32Array(1);var ip=new Me,oa=class{constructor(t,e,i=0,s=1/0){this.ray=new Or(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Zo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ip.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ip),this}intersectObject(t,e=!0,i=[]){return Ud(t,this,i,e),i.sort(sp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Ud(t[s],this,i,e);return i.sort(sp),i}};function sp(n,t){return n.distance-t.distance}function Ud(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Ud(r[o],t,e,!0)}}var Ol=class{constructor(){this.type="ShapePath",this.color=new Wt,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new cr,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,i,s){return this.currentPath.quadraticCurveTo(t,e,i,s),this}bezierCurveTo(t,e,i,s,r,o){return this.currentPath.bezierCurveTo(t,e,i,s,r,o),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(f){let v=[];for(let _=0,y=f.length;_<y;_++){let M=f[_],w=new Hn;w.curves=M.curves,v.push(w)}return v}function i(f,v){let _=v.length,y=!1;for(let M=_-1,w=0;w<_;M=w++){let E=v[M],C=v[w],S=C.x-E.x,b=C.y-E.y;if(Math.abs(b)>Number.EPSILON){if(b<0&&(E=v[w],S=-S,C=v[M],b=-b),f.y<E.y||f.y>C.y)continue;if(f.y===E.y){if(f.x===E.x)return!0}else{let I=b*(f.x-E.x)-S*(f.y-E.y);if(I===0)return!0;if(I<0)continue;y=!y}}else{if(f.y!==E.y)continue;if(C.x<=f.x&&f.x<=E.x||E.x<=f.x&&f.x<=C.x)return!0}}return y}let s=Hi.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,c,l=[];if(r.length===1)return a=r[0],c=new Hn,c.curves=a.curves,l.push(c),l;let h=!s(r[0].getPoints());h=t?!h:h;let u=[],d=[],p=[],g=0,x;d[g]=void 0,p[g]=[];for(let f=0,v=r.length;f<v;f++)a=r[f],x=a.getPoints(),o=s(x),o=t?!o:o,o?(!h&&d[g]&&g++,d[g]={s:new Hn,p:x},d[g].s.curves=a.curves,h&&g++,p[g]=[]):p[g].push({h:a,p:x[0]});if(!d[0])return e(r);if(d.length>1){let f=!1,v=0;for(let _=0,y=d.length;_<y;_++)u[_]=[];for(let _=0,y=d.length;_<y;_++){let M=p[_];for(let w=0;w<M.length;w++){let E=M[w],C=!0;for(let S=0;S<d.length;S++)i(E.p,d[S].p)&&(_!==S&&v++,C?(C=!1,u[S].push(E)):f=!0);C&&u[_].push(E)}}v>0&&f===!1&&(p=u)}let m;for(let f=0,v=d.length;f<v;f++){c=d[f].s,l.push(c),m=p[f];for(let _=0,y=m.length;_<y;_++)c.holes.push(m[_].h)}return l}};function t0(n,t,e,i){let s=O3(i);switch(e){case Hd:return n*t;case $h:return n*t/s.components*s.byteLength;case Kh:return n*t/s.components*s.byteLength;case Xd:return n*t*2/s.components*s.byteLength;case jh:return n*t*2/s.components*s.byteLength;case Wd:return n*t*3/s.components*s.byteLength;case Ci:return n*t*4/s.components*s.byteLength;case Qh:return n*t*4/s.components*s.byteLength;case kl:case Vl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Gl:case Hl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case eu:case iu:return Math.max(n,16)*Math.max(t,8)/4;case tu:case nu:return Math.max(n,8)*Math.max(t,8)/2;case su:case ru:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ou:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case au:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case lu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case cu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case hu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case uu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case fu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case du:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case pu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case mu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case gu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case xu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case _u:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case yu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case vu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Mu:case bu:case Su:return Math.ceil(n/4)*Math.ceil(t/4)*16;case wu:case Tu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Eu:case Au:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function O3(n){switch(n){case Yi:case zd:return{byteLength:1,components:1};case aa:case kd:case la:return{byteLength:2,components:1};case Zh:case Jh:return{byteLength:2,components:4};case dr:case Yh:case Zi:return{byteLength:4,components:1};case Vd:case Gd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Sm(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function G3(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var H3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,W3=`#ifdef USE_ALPHAHASH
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
#endif`,X3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Y3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Z3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,J3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$3=`#ifdef USE_AOMAP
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
#endif`,K3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,j3=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Q3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ex=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ix=`#ifdef USE_IRIDESCENCE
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
#endif`,sx=`#ifdef USE_BUMPMAP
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
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ux=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,dx=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,px=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,mx=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,gx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_x=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Sx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wx=`#ifdef USE_ENVMAP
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
#endif`,Tx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ex=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ax=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ix=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Px=`#ifdef USE_GRADIENTMAP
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
}`,Lx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nx=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,qx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Fx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Vx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Gx=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Hx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$x=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qx=`#if defined( USE_POINTS_UV )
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
#endif`,t_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,e_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r_=`#ifdef USE_MORPHTARGETS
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
#endif`,o_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,l_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,c_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,f_=`#ifdef USE_NORMALMAP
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
#endif`,d_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,__=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,y_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,T_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,E_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,A_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,C_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,R_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I_=`#ifdef USE_SKINNING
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
#endif`,P_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L_=`#ifdef USE_SKINNING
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
#endif`,D_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,U_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F_=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,O_=`#ifdef USE_TRANSMISSION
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
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H_=`uniform sampler2D t2D;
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
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J_=`#include <common>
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
}`,$_=`#if DEPTH_PACKING == 3200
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
}`,K_=`#define DISTANCE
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
}`,j_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t4=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e4=`uniform float scale;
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
}`,n4=`uniform vec3 diffuse;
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
}`,i4=`#include <common>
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
}`,s4=`uniform vec3 diffuse;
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
}`,r4=`#define LAMBERT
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
}`,o4=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,a4=`#define MATCAP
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
}`,l4=`#define MATCAP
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
}`,c4=`#define NORMAL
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
}`,h4=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,u4=`#define PHONG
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
}`,f4=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,d4=`#define STANDARD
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
}`,p4=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,m4=`#define TOON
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
}`,g4=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,x4=`uniform float size;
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
}`,_4=`uniform vec3 diffuse;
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
}`,y4=`#include <common>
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
}`,v4=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,M4=`uniform float rotation;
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
}`,b4=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:H3,alphahash_pars_fragment:W3,alphamap_fragment:X3,alphamap_pars_fragment:Y3,alphatest_fragment:Z3,alphatest_pars_fragment:J3,aomap_fragment:$3,aomap_pars_fragment:K3,batching_pars_vertex:j3,batching_vertex:Q3,begin_vertex:tx,beginnormal_vertex:ex,bsdfs:nx,iridescence_fragment:ix,bumpmap_pars_fragment:sx,clipping_planes_fragment:rx,clipping_planes_pars_fragment:ox,clipping_planes_pars_vertex:ax,clipping_planes_vertex:lx,color_fragment:cx,color_pars_fragment:hx,color_pars_vertex:ux,color_vertex:fx,common:dx,cube_uv_reflection_fragment:px,defaultnormal_vertex:mx,displacementmap_pars_vertex:gx,displacementmap_vertex:xx,emissivemap_fragment:_x,emissivemap_pars_fragment:yx,colorspace_fragment:vx,colorspace_pars_fragment:Mx,envmap_fragment:bx,envmap_common_pars_fragment:Sx,envmap_pars_fragment:wx,envmap_pars_vertex:Tx,envmap_physical_pars_fragment:qx,envmap_vertex:Ex,fog_vertex:Ax,fog_pars_vertex:Cx,fog_fragment:Rx,fog_pars_fragment:Ix,gradientmap_pars_fragment:Px,lightmap_pars_fragment:Lx,lights_lambert_fragment:Dx,lights_lambert_pars_fragment:Ux,lights_pars_begin:Nx,lights_toon_fragment:Fx,lights_toon_pars_fragment:Ox,lights_phong_fragment:Bx,lights_phong_pars_fragment:zx,lights_physical_fragment:kx,lights_physical_pars_fragment:Vx,lights_fragment_begin:Gx,lights_fragment_maps:Hx,lights_fragment_end:Wx,logdepthbuf_fragment:Xx,logdepthbuf_pars_fragment:Yx,logdepthbuf_pars_vertex:Zx,logdepthbuf_vertex:Jx,map_fragment:$x,map_pars_fragment:Kx,map_particle_fragment:jx,map_particle_pars_fragment:Qx,metalnessmap_fragment:t_,metalnessmap_pars_fragment:e_,morphinstance_vertex:n_,morphcolor_vertex:i_,morphnormal_vertex:s_,morphtarget_pars_vertex:r_,morphtarget_vertex:o_,normal_fragment_begin:a_,normal_fragment_maps:l_,normal_pars_fragment:c_,normal_pars_vertex:h_,normal_vertex:u_,normalmap_pars_fragment:f_,clearcoat_normal_fragment_begin:d_,clearcoat_normal_fragment_maps:p_,clearcoat_pars_fragment:m_,iridescence_pars_fragment:g_,opaque_fragment:x_,packing:__,premultiplied_alpha_fragment:y_,project_vertex:v_,dithering_fragment:M_,dithering_pars_fragment:b_,roughnessmap_fragment:S_,roughnessmap_pars_fragment:w_,shadowmap_pars_fragment:T_,shadowmap_pars_vertex:E_,shadowmap_vertex:A_,shadowmask_pars_fragment:C_,skinbase_vertex:R_,skinning_pars_vertex:I_,skinning_vertex:P_,skinnormal_vertex:L_,specularmap_fragment:D_,specularmap_pars_fragment:U_,tonemapping_fragment:N_,tonemapping_pars_fragment:q_,transmission_fragment:F_,transmission_pars_fragment:O_,uv_pars_fragment:B_,uv_pars_vertex:z_,uv_vertex:k_,worldpos_vertex:V_,background_vert:G_,background_frag:H_,backgroundCube_vert:W_,backgroundCube_frag:X_,cube_vert:Y_,cube_frag:Z_,depth_vert:J_,depth_frag:$_,distanceRGBA_vert:K_,distanceRGBA_frag:j_,equirect_vert:Q_,equirect_frag:t4,linedashed_vert:e4,linedashed_frag:n4,meshbasic_vert:i4,meshbasic_frag:s4,meshlambert_vert:r4,meshlambert_frag:o4,meshmatcap_vert:a4,meshmatcap_frag:l4,meshnormal_vert:c4,meshnormal_frag:h4,meshphong_vert:u4,meshphong_frag:f4,meshphysical_vert:d4,meshphysical_frag:p4,meshtoon_vert:m4,meshtoon_frag:g4,points_vert:x4,points_frag:_4,shadow_vert:y4,shadow_frag:v4,sprite_vert:M4,sprite_frag:b4},Dt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},ls={basic:{uniforms:In([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:In([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:In([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:In([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:In([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:In([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:In([Dt.points,Dt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:In([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:In([Dt.common,Dt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:In([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:In([Dt.sprite,Dt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:In([Dt.common,Dt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:In([Dt.lights,Dt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};ls.physical={uniforms:In([ls.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var Ru={r:0,b:0,g:0},Jr=new Fn,S4=new Me;function w4(n,t,e,i,s,r,o){let a=new Wt(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function x(_){let y=!1,M=g(_);M===null?f(a,c):M&&M.isColor&&(f(M,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,y){let M=g(y);M&&(M.isCubeTexture||M.mapping===Bl)?(h===void 0&&(h=new ke(new Ei(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:Zr(ls.backgroundCube.uniforms),vertexShader:ls.backgroundCube.vertexShader,fragmentShader:ls.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Jr.copy(y.backgroundRotation),Jr.x*=-1,Jr.y*=-1,Jr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Jr.y*=-1,Jr.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(S4.makeRotationFromEuler(Jr)),h.material.toneMapped=Se.getTransfer(M.colorSpace)!==De,(u!==M||d!==M.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,p=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ke(new Vr(2,2),new bn({name:"BackgroundMaterial",uniforms:Zr(ls.background.uniforms),vertexShader:ls.background.vertexShader,fragmentShader:ls.background.fragmentShader,side:Rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Se.getTransfer(M.colorSpace)!==De,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,p=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function f(_,y){_.getRGB(Ru,$d(n)),i.buffers.color.setClear(Ru.r,Ru.g,Ru.b,y,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,f(a,c)},render:x,addToRenderList:m,dispose:v}}function T4(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(b,I,D,q,O){let V=!1,G=u(q,D,I);r!==G&&(r=G,l(r.object)),V=p(b,q,D,O),V&&g(b,q,D,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(b,I,D,q),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,I,D){let q=D.wireframe===!0,O=i[b.id];O===void 0&&(O={},i[b.id]=O);let V=O[I.id];V===void 0&&(V={},O[I.id]=V);let G=V[q];return G===void 0&&(G=d(c()),V[q]=G),G}function d(b){let I=[],D=[],q=[];for(let O=0;O<e;O++)I[O]=0,D[O]=0,q[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:q,object:b,attributes:{},index:null}}function p(b,I,D,q){let O=r.attributes,V=I.attributes,G=0,it=D.getAttributes();for(let H in it)if(it[H].location>=0){let pt=O[H],_t=V[H];if(_t===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(_t=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(_t=b.instanceColor)),pt===void 0||pt.attribute!==_t||_t&&pt.data!==_t.data)return!0;G++}return r.attributesNum!==G||r.index!==q}function g(b,I,D,q){let O={},V=I.attributes,G=0,it=D.getAttributes();for(let H in it)if(it[H].location>=0){let pt=V[H];pt===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(pt=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(pt=b.instanceColor));let _t={};_t.attribute=pt,pt&&pt.data&&(_t.data=pt.data),O[H]=_t,G++}r.attributes=O,r.attributesNum=G,r.index=q}function x(){let b=r.newAttributes;for(let I=0,D=b.length;I<D;I++)b[I]=0}function m(b){f(b,0)}function f(b,I){let D=r.newAttributes,q=r.enabledAttributes,O=r.attributeDivisors;D[b]=1,q[b]===0&&(n.enableVertexAttribArray(b),q[b]=1),O[b]!==I&&(n.vertexAttribDivisor(b,I),O[b]=I)}function v(){let b=r.newAttributes,I=r.enabledAttributes;for(let D=0,q=I.length;D<q;D++)I[D]!==b[D]&&(n.disableVertexAttribArray(D),I[D]=0)}function _(b,I,D,q,O,V,G){G===!0?n.vertexAttribIPointer(b,I,D,O,V):n.vertexAttribPointer(b,I,D,q,O,V)}function y(b,I,D,q){x();let O=q.attributes,V=D.getAttributes(),G=I.defaultAttributeValues;for(let it in V){let H=V[it];if(H.location>=0){let lt=O[it];if(lt===void 0&&(it==="instanceMatrix"&&b.instanceMatrix&&(lt=b.instanceMatrix),it==="instanceColor"&&b.instanceColor&&(lt=b.instanceColor)),lt!==void 0){let pt=lt.normalized,_t=lt.itemSize,Vt=t.get(lt);if(Vt===void 0)continue;let Bt=Vt.buffer,he=Vt.type,ne=Vt.bytesPerElement,Q=he===n.INT||he===n.UNSIGNED_INT||lt.gpuType===Yh;if(lt.isInterleavedBufferAttribute){let at=lt.data,z=at.stride,ut=lt.offset;if(at.isInstancedInterleavedBuffer){for(let ot=0;ot<H.locationSize;ot++)f(H.location+ot,at.meshPerAttribute);b.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let ot=0;ot<H.locationSize;ot++)m(H.location+ot);n.bindBuffer(n.ARRAY_BUFFER,Bt);for(let ot=0;ot<H.locationSize;ot++)_(H.location+ot,_t/H.locationSize,he,pt,z*ne,(ut+_t/H.locationSize*ot)*ne,Q)}else{if(lt.isInstancedBufferAttribute){for(let at=0;at<H.locationSize;at++)f(H.location+at,lt.meshPerAttribute);b.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let at=0;at<H.locationSize;at++)m(H.location+at);n.bindBuffer(n.ARRAY_BUFFER,Bt);for(let at=0;at<H.locationSize;at++)_(H.location+at,_t/H.locationSize,he,pt,_t*ne,_t/H.locationSize*at*ne,Q)}}else if(G!==void 0){let pt=G[it];if(pt!==void 0)switch(pt.length){case 2:n.vertexAttrib2fv(H.location,pt);break;case 3:n.vertexAttrib3fv(H.location,pt);break;case 4:n.vertexAttrib4fv(H.location,pt);break;default:n.vertexAttrib1fv(H.location,pt)}}}}v()}function M(){C();for(let b in i){let I=i[b];for(let D in I){let q=I[D];for(let O in q)h(q[O].object),delete q[O];delete I[D]}delete i[b]}}function w(b){if(i[b.id]===void 0)return;let I=i[b.id];for(let D in I){let q=I[D];for(let O in q)h(q[O].object),delete q[O];delete I[D]}delete i[b.id]}function E(b){for(let I in i){let D=i[I];if(D[b.id]===void 0)continue;let q=D[b.id];for(let O in q)h(q[O].object),delete q[O];delete D[b.id]}}function C(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function E4(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,i,1)}function c(l,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function A4(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Ci&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let C=E===la&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Yi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Zi&&!C)}function c(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:M,maxSamples:w}}function C4(n){let t=this,e=null,i=0,s=!1,r=!1,o=new is,a=new fe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let v=r?0:i,_=v*4,y=f.clippingState||null;c.value=y,y=h(g,d,_,p);for(let M=0;M!==_;++M)y[M]=e[M];f.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let f=p+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let _=0,y=p;_!==x;++_,y+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function R4(n){let t=new WeakMap;function e(o,a){return a===Hh?o.mapping=Xr:a===Wh&&(o.mapping=Yr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Hh||a===Wh)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new fh(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var fa=4,tm=[.125,.215,.35,.446,.526,.582],jr=20,e0=new Ns,em=new Wt,n0=null,i0=0,s0=0,r0=!1,Kr=(1+Math.sqrt(5))/2,ua=1/Kr,nm=[new U(-Kr,ua,0),new U(Kr,ua,0),new U(-ua,0,Kr),new U(ua,0,Kr),new U(0,Kr,-ua),new U(0,Kr,ua),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],I4=new U,pa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=I4}=r;n0=this._renderer.getRenderTarget(),i0=this._renderer.getActiveCubeFace(),s0=this._renderer.getActiveMipmapLevel(),r0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(n0,i0,s0),this._renderer.xr.enabled=r0,t.scissorTest=!1,Iu(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xr||t.mapping===Yr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),n0=this._renderer.getRenderTarget(),i0=this._renderer.getActiveCubeFace(),s0=this._renderer.getActiveMipmapLevel(),r0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Xn,minFilter:Xn,generateMipmaps:!1,type:la,format:Ci,colorSpace:Fr,depthBuffer:!1},s=im(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=im(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=P4(r)),this._blurMaterial=L4(r,t,e)}return s}_compileMaterial(t){let e=new ke(this._lodPlanes[0],t);this._renderer.compile(e,e0)}_sceneToCubeUV(t,e,i,s,r){let c=new Mn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(em),u.toneMapping=Fs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Br({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),m=new ke(new Ei,x),f=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,f=!0):(x.color.copy(em),f=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):y===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));let M=this._cubeSize;Iu(s,y*M,_>2?M:0,M,M),u.setRenderTarget(s),f&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Xr||t.mapping===Yr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ke(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Iu(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,e0)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=nm[(s-r-1)%nm.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ke(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*jr-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):jr;m>jr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${jr}`);let f=[],v=0;for(let E=0;E<jr;++E){let C=E/x,S=Math.exp(-C*C/2);f.push(S),E===0?v+=S:E<m&&(v+=2*S)}for(let E=0;E<f.length;E++)f[E]=f[E]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-i;let y=this._sizeLods[s],M=3*y*(s>_-fa?s-_+fa:0),w=4*(this._cubeSize-y);Iu(e,M,w,3*y,2*y),c.setRenderTarget(e),c.render(u,e0)}};function P4(n){let t=[],e=[],i=[],s=n,r=n-fa+1+tm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-fa?c=tm[o-n+fa-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,f=1,v=new Float32Array(x*g*p),_=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let w=0;w<p;w++){let E=w%3*2/3-1,C=w>2?0:-1,S=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];v.set(S,x*g*w),_.set(d,m*g*w);let b=[w,w,w,w,w,w];y.set(b,f*g*w)}let M=new Re;M.setAttribute("position",new qe(v,x)),M.setAttribute("uv",new qe(_,m)),M.setAttribute("faceIndex",new qe(y,f)),t.push(M),s>fa&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function im(n,t,e){let i=new bi(n,t,e);return i.texture.mapping=Bl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Iu(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function L4(n,t,e){let i=new Float32Array(jr),s=new U(0,1,0);return new bn({name:"SphericalGaussianBlur",defines:{n:jr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:m0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:qs,depthTest:!1,depthWrite:!1})}function sm(){return new bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:m0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:qs,depthTest:!1,depthWrite:!1})}function rm(){return new bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:m0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qs,depthTest:!1,depthWrite:!1})}function m0(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function D4(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Hh||c===Wh,h=c===Xr||c===Yr;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new pa(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new pa(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function U4(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Xo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function N4(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let p in d)t.update(d[p],n.ARRAY_BUFFER)}function l(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let v=p.array;x=p.version;for(let _=0,y=v.length;_<y;_+=3){let M=v[_+0],w=v[_+1],E=v[_+2];d.push(M,w,w,E,E,M)}}else if(g!==void 0){let v=g.array;x=g.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let M=_+0,w=_+1,E=_+2;d.push(M,w,w,E,E,M)}}else return;let m=new(Jd(d)?xl:gl)(d,1);m.version=x;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function q4(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){n.drawElements(i,p,r,d*o),e.update(p,i,1)}function l(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,d*o,g),e.update(p,i,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,i,1)}function u(d,p,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,x,0,g);let f=0;for(let v=0;v<g;v++)f+=p[v]*x[v];e.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function F4(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function O4(n,t,e){let i=new WeakMap,s=new Le;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let S=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*M*4*u),E=new ml(w,y,M,u);E.type=Zi,E.needsUpdate=!0;let C=_*4;for(let b=0;b<u;b++){let I=m[b],D=f[b],q=v[b],O=y*M*4*b;for(let V=0;V<I.count;V++){let G=V*C;p===!0&&(s.fromBufferAttribute(I,V),w[O+G+0]=s.x,w[O+G+1]=s.y,w[O+G+2]=s.z,w[O+G+3]=0),g===!0&&(s.fromBufferAttribute(D,V),w[O+G+4]=s.x,w[O+G+5]=s.y,w[O+G+6]=s.z,w[O+G+7]=0),x===!0&&(s.fromBufferAttribute(q,V),w[O+G+8]=s.x,w[O+G+9]=s.y,w[O+G+10]=s.z,w[O+G+11]=q.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new xt(y,M)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function B4(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var wm=new qn,om=new zr(1,1),Tm=new ml,Em=new hh,Am=new yl,am=[],lm=[],cm=new Float32Array(16),hm=new Float32Array(9),um=new Float32Array(4);function ma(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=am[s];if(r===void 0&&(r=new Float32Array(s),am[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function cn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function hn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Du(n,t){let e=lm[t];e===void 0&&(e=new Int32Array(t),lm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function z4(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function k4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2fv(this.addr,t),hn(e,t)}}function V4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;n.uniform3fv(this.addr,t),hn(e,t)}}function G4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4fv(this.addr,t),hn(e,t)}}function H4(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,i))return;um.set(i),n.uniformMatrix2fv(this.addr,!1,um),hn(e,i)}}function W4(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,i))return;hm.set(i),n.uniformMatrix3fv(this.addr,!1,hm),hn(e,i)}}function X4(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,i))return;cm.set(i),n.uniformMatrix4fv(this.addr,!1,cm),hn(e,i)}}function Y4(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Z4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2iv(this.addr,t),hn(e,t)}}function J4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;n.uniform3iv(this.addr,t),hn(e,t)}}function $4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4iv(this.addr,t),hn(e,t)}}function K4(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function j4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2uiv(this.addr,t),hn(e,t)}}function Q4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;n.uniform3uiv(this.addr,t),hn(e,t)}}function t5(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4uiv(this.addr,t),hn(e,t)}}function e5(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(om.compareFunction=Yd,r=om):r=wm,e.setTexture2D(t||r,s)}function n5(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Em,s)}function i5(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Am,s)}function s5(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Tm,s)}function r5(n){switch(n){case 5126:return z4;case 35664:return k4;case 35665:return V4;case 35666:return G4;case 35674:return H4;case 35675:return W4;case 35676:return X4;case 5124:case 35670:return Y4;case 35667:case 35671:return Z4;case 35668:case 35672:return J4;case 35669:case 35673:return $4;case 5125:return K4;case 36294:return j4;case 36295:return Q4;case 36296:return t5;case 35678:case 36198:case 36298:case 36306:case 35682:return e5;case 35679:case 36299:case 36307:return n5;case 35680:case 36300:case 36308:case 36293:return i5;case 36289:case 36303:case 36311:case 36292:return s5}}function o5(n,t){n.uniform1fv(this.addr,t)}function a5(n,t){let e=ma(t,this.size,2);n.uniform2fv(this.addr,e)}function l5(n,t){let e=ma(t,this.size,3);n.uniform3fv(this.addr,e)}function c5(n,t){let e=ma(t,this.size,4);n.uniform4fv(this.addr,e)}function h5(n,t){let e=ma(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function u5(n,t){let e=ma(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function f5(n,t){let e=ma(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function d5(n,t){n.uniform1iv(this.addr,t)}function p5(n,t){n.uniform2iv(this.addr,t)}function m5(n,t){n.uniform3iv(this.addr,t)}function g5(n,t){n.uniform4iv(this.addr,t)}function x5(n,t){n.uniform1uiv(this.addr,t)}function _5(n,t){n.uniform2uiv(this.addr,t)}function y5(n,t){n.uniform3uiv(this.addr,t)}function v5(n,t){n.uniform4uiv(this.addr,t)}function M5(n,t,e){let i=this.cache,s=t.length,r=Du(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||wm,r[o])}function b5(n,t,e){let i=this.cache,s=t.length,r=Du(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Em,r[o])}function S5(n,t,e){let i=this.cache,s=t.length,r=Du(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Am,r[o])}function w5(n,t,e){let i=this.cache,s=t.length,r=Du(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Tm,r[o])}function T5(n){switch(n){case 5126:return o5;case 35664:return a5;case 35665:return l5;case 35666:return c5;case 35674:return h5;case 35675:return u5;case 35676:return f5;case 5124:case 35670:return d5;case 35667:case 35671:return p5;case 35668:case 35672:return m5;case 35669:case 35673:return g5;case 5125:return x5;case 36294:return _5;case 36295:return y5;case 36296:return v5;case 35678:case 36198:case 36298:case 36306:case 35682:return M5;case 35679:case 36299:case 36307:return b5;case 35680:case 36300:case 36308:case 36293:return S5;case 36289:case 36303:case 36311:case 36292:return w5}}var a0=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=r5(e.type)}},l0=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=T5(e.type)}},c0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},o0=/(\w+)(\])?(\[|\.)?/g;function fm(n,t){n.seq.push(t),n.map[t.id]=t}function E5(n,t,e){let i=n.name,s=i.length;for(o0.lastIndex=0;;){let r=o0.exec(i),o=o0.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){fm(e,l===void 0?new a0(a,n,t):new l0(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new c0(a),fm(e,u)),e=u}}}var da=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);E5(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function dm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var A5=37297,C5=0;function R5(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var pm=new fe;function I5(n){Se._getMatrix(pm,Se.workingColorSpace,n);let t=`mat3( ${pm.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(n)){case fl:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function mm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+R5(n.getShaderSource(t),a)}else return r}function P5(n,t){let e=I5(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function L5(n,t){let e;switch(t){case Ap:e="Linear";break;case Cp:e="Reinhard";break;case Rp:e="Cineon";break;case Gh:e="ACESFilmic";break;case Pp:e="AgX";break;case Lp:e="Neutral";break;case Ip:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Pu=new U;function D5(){Se.getLuminanceCoefficients(Pu);let n=Pu.x.toFixed(4),t=Pu.y.toFixed(4),e=Pu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U5(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wl).join(`
`)}function N5(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function q5(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Wl(n){return n!==""}function gm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var F5=/^[ \t]*#include +<([\w\d./]+)>/gm;function h0(n){return n.replace(F5,B5)}var O5=new Map;function B5(n,t){let e=de[t];if(e===void 0){let i=O5.get(t);if(i!==void 0)e=de[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return h0(e)}var z5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _m(n){return n.replace(z5,k5)}function k5(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ym(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function V5(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===qd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Uh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===os&&(t="SHADOWMAP_TYPE_VSM"),t}function G5(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Xr:case Yr:t="ENVMAP_TYPE_CUBE";break;case Bl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function H5(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Yr:t="ENVMAP_MODE_REFRACTION";break}return t}function W5(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Vh:t="ENVMAP_BLENDING_MULTIPLY";break;case Tp:t="ENVMAP_BLENDING_MIX";break;case Ep:t="ENVMAP_BLENDING_ADD";break}return t}function X5(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Y5(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=V5(e),l=G5(e),h=H5(e),u=W5(e),d=X5(e),p=U5(e),g=N5(r),x=s.createProgram(),m,f,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Wl).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Wl).join(`
`),f.length>0&&(f+=`
`)):(m=[ym(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wl).join(`
`),f=[ym(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fs?"#define TONE_MAPPING":"",e.toneMapping!==Fs?de.tonemapping_pars_fragment:"",e.toneMapping!==Fs?L5("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,P5("linearToOutputTexel",e.outputColorSpace),D5(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wl).join(`
`)),o=h0(o),o=gm(o,e),o=xm(o,e),a=h0(a),a=gm(a,e),a=xm(a,e),o=_m(o),a=_m(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Zd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=v+m+o,y=v+f+a,M=dm(s,s.VERTEX_SHADER,_),w=dm(s,s.FRAGMENT_SHADER,y);s.attachShader(x,M),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(I){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",q=s.getShaderInfoLog(M)||"",O=s.getShaderInfoLog(w)||"",V=D.trim(),G=q.trim(),it=O.trim(),H=!0,lt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,M,w);else{let pt=mm(s,M,"vertex"),_t=mm(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+pt+`
`+_t)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(G===""||it==="")&&(lt=!1);lt&&(I.diagnostics={runnable:H,programLog:V,vertexShader:{log:G,prefix:m},fragmentShader:{log:it,prefix:f}})}s.deleteShader(M),s.deleteShader(w),C=new da(s,x),S=q5(s,x)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,A5)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=C5++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=w,this}var Z5=0,u0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new f0(t),e.set(t,i)),i}},f0=class{constructor(t){this.id=Z5++,this.code=t,this.usedTimes=0}};function J5(n,t,e,i,s,r,o){let a=new Zo,c=new u0,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,b,I,D,q){let O=D.fog,V=q.geometry,G=S.isMeshStandardMaterial?D.environment:null,it=(S.isMeshStandardMaterial?e:t).get(S.envMap||G),H=it&&it.mapping===Bl?it.image.height:null,lt=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let pt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,_t=pt!==void 0?pt.length:0,Vt=0;V.morphAttributes.position!==void 0&&(Vt=1),V.morphAttributes.normal!==void 0&&(Vt=2),V.morphAttributes.color!==void 0&&(Vt=3);let Bt,he,ne,Q;if(lt){let Ce=ls[lt];Bt=Ce.vertexShader,he=Ce.fragmentShader}else Bt=S.vertexShader,he=S.fragmentShader,c.update(S),ne=c.getVertexShaderID(S),Q=c.getFragmentShaderID(S);let at=n.getRenderTarget(),z=n.state.buffers.depth.getReversed(),ut=q.isInstancedMesh===!0,ot=q.isBatchedMesh===!0,Ct=!!S.map,jt=!!S.matcap,P=!!it,rt=!!S.aoMap,nt=!!S.lightMap,$=!!S.bumpMap,j=!!S.normalMap,gt=!!S.displacementMap,ft=!!S.emissiveMap,wt=!!S.metalnessMap,$t=!!S.roughnessMap,te=S.anisotropy>0,R=S.clearcoat>0,T=S.dispersion>0,L=S.iridescence>0,W=S.sheen>0,et=S.transmission>0,J=te&&!!S.anisotropyMap,Lt=R&&!!S.clearcoatMap,ct=R&&!!S.clearcoatNormalMap,Et=R&&!!S.clearcoatRoughnessMap,Nt=L&&!!S.iridescenceMap,dt=L&&!!S.iridescenceThicknessMap,At=W&&!!S.sheenColorMap,Yt=W&&!!S.sheenRoughnessMap,Ft=!!S.specularMap,Rt=!!S.specularColorMap,le=!!S.specularIntensityMap,F=et&&!!S.transmissionMap,Mt=et&&!!S.thicknessMap,It=!!S.gradientMap,kt=!!S.alphaMap,yt=S.alphaTest>0,ht=!!S.alphaHash,Ht=!!S.extensions,ue=Fs;S.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(ue=n.toneMapping);let ze={shaderID:lt,shaderType:S.type,shaderName:S.name,vertexShader:Bt,fragmentShader:he,defines:S.defines,customVertexShaderID:ne,customFragmentShaderID:Q,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:ot,batchingColor:ot&&q._colorsTexture!==null,instancing:ut,instancingColor:ut&&q.instanceColor!==null,instancingMorph:ut&&q.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:at===null?n.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Fr,alphaToCoverage:!!S.alphaToCoverage,map:Ct,matcap:jt,envMap:P,envMapMode:P&&it.mapping,envMapCubeUVHeight:H,aoMap:rt,lightMap:nt,bumpMap:$,normalMap:j,displacementMap:d&&gt,emissiveMap:ft,normalMapObjectSpace:j&&S.normalMapType===qp,normalMapTangentSpace:j&&S.normalMapType===Cu,metalnessMap:wt,roughnessMap:$t,anisotropy:te,anisotropyMap:J,clearcoat:R,clearcoatMap:Lt,clearcoatNormalMap:ct,clearcoatRoughnessMap:Et,dispersion:T,iridescence:L,iridescenceMap:Nt,iridescenceThicknessMap:dt,sheen:W,sheenColorMap:At,sheenRoughnessMap:Yt,specularMap:Ft,specularColorMap:Rt,specularIntensityMap:le,transmission:et,transmissionMap:F,thicknessMap:Mt,gradientMap:It,opaque:S.transparent===!1&&S.blending===Nr&&S.alphaToCoverage===!1,alphaMap:kt,alphaTest:yt,alphaHash:ht,combine:S.combine,mapUv:Ct&&x(S.map.channel),aoMapUv:rt&&x(S.aoMap.channel),lightMapUv:nt&&x(S.lightMap.channel),bumpMapUv:$&&x(S.bumpMap.channel),normalMapUv:j&&x(S.normalMap.channel),displacementMapUv:gt&&x(S.displacementMap.channel),emissiveMapUv:ft&&x(S.emissiveMap.channel),metalnessMapUv:wt&&x(S.metalnessMap.channel),roughnessMapUv:$t&&x(S.roughnessMap.channel),anisotropyMapUv:J&&x(S.anisotropyMap.channel),clearcoatMapUv:Lt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ct&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:At&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Yt&&x(S.sheenRoughnessMap.channel),specularMapUv:Ft&&x(S.specularMap.channel),specularColorMapUv:Rt&&x(S.specularColorMap.channel),specularIntensityMapUv:le&&x(S.specularIntensityMap.channel),transmissionMapUv:F&&x(S.transmissionMap.channel),thicknessMapUv:Mt&&x(S.thicknessMap.channel),alphaMapUv:kt&&x(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(j||te),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!V.attributes.uv&&(Ct||kt),fog:!!O,useFog:S.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:z,skinning:q.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Vt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:ue,decodeVideoTexture:Ct&&S.map.isVideoTexture===!0&&Se.getTransfer(S.map.colorSpace)===De,decodeVideoTextureEmissive:ft&&S.emissiveMap.isVideoTexture===!0&&Se.getTransfer(S.emissiveMap.colorSpace)===De,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Rn,flipSided:S.side===Sn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ht&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&S.extensions.multiDraw===!0||ot)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function f(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)b.push(I),b.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(v(b,S),_(b,S),b.push(n.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function v(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function _(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let b=g[S.type],I;if(b){let D=ls[b];I=Yp.clone(D.uniforms)}else I=S.uniforms;return I}function M(S,b){let I;for(let D=0,q=h.length;D<q;D++){let O=h[D];if(O.cacheKey===b){I=O,++I.usedTimes;break}}return I===void 0&&(I=new Y5(n,b,S,r),h.push(I)),I}function w(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function E(S){c.remove(S)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:M,releaseProgram:w,releaseShaderCache:E,programs:h,dispose:C}}function $5(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function K5(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function vm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Mm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,p,g,x,m){let f=n[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),t++,f}function a(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(u,d){e.length>1&&e.sort(u||K5),i.length>1&&i.sort(d||vm),s.length>1&&s.sort(d||vm)}function h(){for(let u=t,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function j5(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Mm,n.set(i,[o])):s>=r.length?(o=new Mm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Q5(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Wt};break;case"SpotLight":e={position:new U,direction:new U,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function ty(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var ey=0;function ny(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function iy(n){let t=new Q5,e=ty(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);let s=new U,r=new Me,o=new Me;function a(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,v=0,_=0,y=0,M=0,w=0,E=0;l.sort(ny);for(let S=0,b=l.length;S<b;S++){let I=l[S],D=I.color,q=I.intensity,O=I.distance,V=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=D.r*q,u+=D.g*q,d+=D.b*q;else if(I.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(I.sh.coefficients[G],q);E++}else if(I.isDirectionalLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let it=I.shadow,H=e.get(I);H.shadowIntensity=it.intensity,H.shadowBias=it.bias,H.shadowNormalBias=it.normalBias,H.shadowRadius=it.radius,H.shadowMapSize=it.mapSize,i.directionalShadow[p]=H,i.directionalShadowMap[p]=V,i.directionalShadowMatrix[p]=I.shadow.matrix,v++}i.directional[p]=G,p++}else if(I.isSpotLight){let G=t.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(D).multiplyScalar(q),G.distance=O,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,i.spot[x]=G;let it=I.shadow;if(I.map&&(i.spotLightMap[M]=I.map,M++,it.updateMatrices(I),I.castShadow&&w++),i.spotLightMatrix[x]=it.matrix,I.castShadow){let H=e.get(I);H.shadowIntensity=it.intensity,H.shadowBias=it.bias,H.shadowNormalBias=it.normalBias,H.shadowRadius=it.radius,H.shadowMapSize=it.mapSize,i.spotShadow[x]=H,i.spotShadowMap[x]=V,y++}x++}else if(I.isRectAreaLight){let G=t.get(I);G.color.copy(D).multiplyScalar(q),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=G,m++}else if(I.isPointLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let it=I.shadow,H=e.get(I);H.shadowIntensity=it.intensity,H.shadowBias=it.bias,H.shadowNormalBias=it.normalBias,H.shadowRadius=it.radius,H.shadowMapSize=it.mapSize,H.shadowCameraNear=it.camera.near,H.shadowCameraFar=it.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=I.shadow.matrix,_++}i.point[g]=G,g++}else if(I.isHemisphereLight){let G=t.get(I);G.skyColor.copy(I.color).multiplyScalar(q),G.groundColor.copy(I.groundColor).multiplyScalar(q),i.hemi[f]=G,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Dt.LTC_FLOAT_1,i.rectAreaLTC2=Dt.LTC_FLOAT_2):(i.rectAreaLTC1=Dt.LTC_HALF_1,i.rectAreaLTC2=Dt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==v||C.numPointShadows!==_||C.numSpotShadows!==y||C.numSpotMaps!==M||C.numLightProbes!==E)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+M-w,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=E,C.directionalLength=p,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=v,C.numPointShadows=_,C.numSpotShadows=y,C.numSpotMaps=M,C.numLightProbes=E,i.version=ey++)}function c(l,h){let u=0,d=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,v=l.length;f<v;f++){let _=l[f];if(_.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(_.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function bm(n){let t=new iy(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function sy(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new bm(n),t.set(s,[a])):r>=o.length?(a=new bm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var ry=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function ay(n,t,e){let i=new jo,s=new xt,r=new xt,o=new Le,a=new bh({depthPacking:Np}),c=new Sh,l={},h=e.maxTextureSize,u={[Rs]:Sn,[Sn]:Rs,[Rn]:Rn},d=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:ry,fragmentShader:oy}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Re;g.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ke(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qd;let f=this.type;this.render=function(w,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let S=n.getRenderTarget(),b=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),D=n.state;D.setBlending(qs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let q=f!==os&&this.type===os,O=f===os&&this.type!==os;for(let V=0,G=w.length;V<G;V++){let it=w[V],H=it.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let lt=H.getFrameExtents();if(s.multiply(lt),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/lt.x),s.x=r.x*lt.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/lt.y),s.y=r.y*lt.y,H.mapSize.y=r.y)),H.map===null||q===!0||O===!0){let _t=this.type!==os?{minFilter:Wn,magFilter:Wn}:{};H.map!==null&&H.map.dispose(),H.map=new bi(s.x,s.y,_t),H.map.texture.name=it.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let pt=H.getViewportCount();for(let _t=0;_t<pt;_t++){let Vt=H.getViewport(_t);o.set(r.x*Vt.x,r.y*Vt.y,r.x*Vt.z,r.y*Vt.w),D.viewport(o),H.updateMatrices(it,_t),i=H.getFrustum(),y(E,C,H.camera,it,this.type)}H.isPointLightShadow!==!0&&this.type===os&&v(H,C),H.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(S,b,I)};function v(w,E){let C=t.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new bi(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(E,null,C,d,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(E,null,C,p,x,null)}function _(w,E,C,S){let b=null,I=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)b=I;else if(b=C.isPointLight===!0?c:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let D=b.uuid,q=E.uuid,O=l[D];O===void 0&&(O={},l[D]=O);let V=O[q];V===void 0&&(V=b.clone(),O[q]=V,E.addEventListener("dispose",M)),b=V}if(b.visible=E.visible,b.wireframe=E.wireframe,S===os?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:u[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=n.properties.get(b);D.light=C}return b}function y(w,E,C,S,b){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===os)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);let q=t.update(w),O=w.material;if(Array.isArray(O)){let V=q.groups;for(let G=0,it=V.length;G<it;G++){let H=V[G],lt=O[H.materialIndex];if(lt&&lt.visible){let pt=_(w,lt,S,b);w.onBeforeShadow(n,w,E,C,q,pt,H),n.renderBufferDirect(C,null,q,pt,w,H),w.onAfterShadow(n,w,E,C,q,pt,H)}}}else if(O.visible){let V=_(w,O,S,b);w.onBeforeShadow(n,w,E,C,q,V,null),n.renderBufferDirect(C,null,q,V,w,null),w.onAfterShadow(n,w,E,C,q,V,null)}}let D=w.children;for(let q=0,O=D.length;q<O;q++)y(D[q],E,C,S,b)}function M(w){w.target.removeEventListener("dispose",M);for(let C in l){let S=l[C],b=w.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var ly={[Nh]:qh,[Fh]:zh,[Oh]:kh,[qr]:Bh,[qh]:Nh,[zh]:Fh,[kh]:Oh,[Bh]:qr};function cy(n,t){function e(){let F=!1,Mt=new Le,It=null,kt=new Le(0,0,0,0);return{setMask:function(yt){It!==yt&&!F&&(n.colorMask(yt,yt,yt,yt),It=yt)},setLocked:function(yt){F=yt},setClear:function(yt,ht,Ht,ue,ze){ze===!0&&(yt*=ue,ht*=ue,Ht*=ue),Mt.set(yt,ht,Ht,ue),kt.equals(Mt)===!1&&(n.clearColor(yt,ht,Ht,ue),kt.copy(Mt))},reset:function(){F=!1,It=null,kt.set(-1,0,0,0)}}}function i(){let F=!1,Mt=!1,It=null,kt=null,yt=null;return{setReversed:function(ht){if(Mt!==ht){let Ht=t.get("EXT_clip_control");ht?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),Mt=ht;let ue=yt;yt=null,this.setClear(ue)}},getReversed:function(){return Mt},setTest:function(ht){ht?at(n.DEPTH_TEST):z(n.DEPTH_TEST)},setMask:function(ht){It!==ht&&!F&&(n.depthMask(ht),It=ht)},setFunc:function(ht){if(Mt&&(ht=ly[ht]),kt!==ht){switch(ht){case Nh:n.depthFunc(n.NEVER);break;case qh:n.depthFunc(n.ALWAYS);break;case Fh:n.depthFunc(n.LESS);break;case qr:n.depthFunc(n.LEQUAL);break;case Oh:n.depthFunc(n.EQUAL);break;case Bh:n.depthFunc(n.GEQUAL);break;case zh:n.depthFunc(n.GREATER);break;case kh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}kt=ht}},setLocked:function(ht){F=ht},setClear:function(ht){yt!==ht&&(Mt&&(ht=1-ht),n.clearDepth(ht),yt=ht)},reset:function(){F=!1,It=null,kt=null,yt=null,Mt=!1}}}function s(){let F=!1,Mt=null,It=null,kt=null,yt=null,ht=null,Ht=null,ue=null,ze=null;return{setTest:function(Ce){F||(Ce?at(n.STENCIL_TEST):z(n.STENCIL_TEST))},setMask:function(Ce){Mt!==Ce&&!F&&(n.stencilMask(Ce),Mt=Ce)},setFunc:function(Ce,ys,ns){(It!==Ce||kt!==ys||yt!==ns)&&(n.stencilFunc(Ce,ys,ns),It=Ce,kt=ys,yt=ns)},setOp:function(Ce,ys,ns){(ht!==Ce||Ht!==ys||ue!==ns)&&(n.stencilOp(Ce,ys,ns),ht=Ce,Ht=ys,ue=ns)},setLocked:function(Ce){F=Ce},setClear:function(Ce){ze!==Ce&&(n.clearStencil(Ce),ze=Ce)},reset:function(){F=!1,Mt=null,It=null,kt=null,yt=null,ht=null,Ht=null,ue=null,ze=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,v=null,_=null,y=null,M=null,w=null,E=new Wt(0,0,0),C=0,S=!1,b=null,I=null,D=null,q=null,O=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,it=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=it>=1):H.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=it>=2);let lt=null,pt={},_t=n.getParameter(n.SCISSOR_BOX),Vt=n.getParameter(n.VIEWPORT),Bt=new Le().fromArray(_t),he=new Le().fromArray(Vt);function ne(F,Mt,It,kt){let yt=new Uint8Array(4),ht=n.createTexture();n.bindTexture(F,ht),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ht=0;Ht<It;Ht++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(Mt,0,n.RGBA,1,1,kt,0,n.RGBA,n.UNSIGNED_BYTE,yt):n.texImage2D(Mt+Ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,yt);return ht}let Q={};Q[n.TEXTURE_2D]=ne(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(n.DEPTH_TEST),o.setFunc(qr),$(!1),j(Nd),at(n.CULL_FACE),rt(qs);function at(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function z(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function ut(F,Mt){return u[F]!==Mt?(n.bindFramebuffer(F,Mt),u[F]=Mt,F===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Mt),F===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Mt),!0):!1}function ot(F,Mt){let It=p,kt=!1;if(F){It=d.get(Mt),It===void 0&&(It=[],d.set(Mt,It));let yt=F.textures;if(It.length!==yt.length||It[0]!==n.COLOR_ATTACHMENT0){for(let ht=0,Ht=yt.length;ht<Ht;ht++)It[ht]=n.COLOR_ATTACHMENT0+ht;It.length=yt.length,kt=!0}}else It[0]!==n.BACK&&(It[0]=n.BACK,kt=!0);kt&&n.drawBuffers(It)}function Ct(F){return g!==F?(n.useProgram(F),g=F,!0):!1}let jt={[rr]:n.FUNC_ADD,[lp]:n.FUNC_SUBTRACT,[cp]:n.FUNC_REVERSE_SUBTRACT};jt[hp]=n.MIN,jt[up]=n.MAX;let P={[fp]:n.ZERO,[dp]:n.ONE,[pp]:n.SRC_COLOR,[nh]:n.SRC_ALPHA,[vp]:n.SRC_ALPHA_SATURATE,[_p]:n.DST_COLOR,[gp]:n.DST_ALPHA,[mp]:n.ONE_MINUS_SRC_COLOR,[ih]:n.ONE_MINUS_SRC_ALPHA,[yp]:n.ONE_MINUS_DST_COLOR,[xp]:n.ONE_MINUS_DST_ALPHA,[Mp]:n.CONSTANT_COLOR,[bp]:n.ONE_MINUS_CONSTANT_COLOR,[Sp]:n.CONSTANT_ALPHA,[wp]:n.ONE_MINUS_CONSTANT_ALPHA};function rt(F,Mt,It,kt,yt,ht,Ht,ue,ze,Ce){if(F===qs){x===!0&&(z(n.BLEND),x=!1);return}if(x===!1&&(at(n.BLEND),x=!0),F!==ap){if(F!==m||Ce!==S){if((f!==rr||y!==rr)&&(n.blendEquation(n.FUNC_ADD),f=rr,y=rr),Ce)switch(F){case Nr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hi:n.blendFunc(n.ONE,n.ONE);break;case Fd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Od:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Nr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Od:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}v=null,_=null,M=null,w=null,E.set(0,0,0),C=0,m=F,S=Ce}return}yt=yt||Mt,ht=ht||It,Ht=Ht||kt,(Mt!==f||yt!==y)&&(n.blendEquationSeparate(jt[Mt],jt[yt]),f=Mt,y=yt),(It!==v||kt!==_||ht!==M||Ht!==w)&&(n.blendFuncSeparate(P[It],P[kt],P[ht],P[Ht]),v=It,_=kt,M=ht,w=Ht),(ue.equals(E)===!1||ze!==C)&&(n.blendColor(ue.r,ue.g,ue.b,ze),E.copy(ue),C=ze),m=F,S=!1}function nt(F,Mt){F.side===Rn?z(n.CULL_FACE):at(n.CULL_FACE);let It=F.side===Sn;Mt&&(It=!It),$(It),F.blending===Nr&&F.transparent===!1?rt(qs):rt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let kt=F.stencilWrite;a.setTest(kt),kt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ft(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?at(n.SAMPLE_ALPHA_TO_COVERAGE):z(n.SAMPLE_ALPHA_TO_COVERAGE)}function $(F){b!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),b=F)}function j(F){F!==rp?(at(n.CULL_FACE),F!==I&&(F===Nd?n.cullFace(n.BACK):F===op?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):z(n.CULL_FACE),I=F}function gt(F){F!==D&&(G&&n.lineWidth(F),D=F)}function ft(F,Mt,It){F?(at(n.POLYGON_OFFSET_FILL),(q!==Mt||O!==It)&&(n.polygonOffset(Mt,It),q=Mt,O=It)):z(n.POLYGON_OFFSET_FILL)}function wt(F){F?at(n.SCISSOR_TEST):z(n.SCISSOR_TEST)}function $t(F){F===void 0&&(F=n.TEXTURE0+V-1),lt!==F&&(n.activeTexture(F),lt=F)}function te(F,Mt,It){It===void 0&&(lt===null?It=n.TEXTURE0+V-1:It=lt);let kt=pt[It];kt===void 0&&(kt={type:void 0,texture:void 0},pt[It]=kt),(kt.type!==F||kt.texture!==Mt)&&(lt!==It&&(n.activeTexture(It),lt=It),n.bindTexture(F,Mt||Q[F]),kt.type=F,kt.texture=Mt)}function R(){let F=pt[lt];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function T(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function L(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function W(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function et(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ct(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Nt(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function dt(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function At(F){Bt.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Bt.copy(F))}function Yt(F){he.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),he.copy(F))}function Ft(F,Mt){let It=l.get(Mt);It===void 0&&(It=new WeakMap,l.set(Mt,It));let kt=It.get(F);kt===void 0&&(kt=n.getUniformBlockIndex(Mt,F.name),It.set(F,kt))}function Rt(F,Mt){let kt=l.get(Mt).get(F);c.get(Mt)!==kt&&(n.uniformBlockBinding(Mt,kt,F.__bindingPointIndex),c.set(Mt,kt))}function le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},lt=null,pt={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,v=null,_=null,y=null,M=null,w=null,E=new Wt(0,0,0),C=0,S=!1,b=null,I=null,D=null,q=null,O=null,Bt.set(0,0,n.canvas.width,n.canvas.height),he.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:at,disable:z,bindFramebuffer:ut,drawBuffers:ot,useProgram:Ct,setBlending:rt,setMaterial:nt,setFlipSided:$,setCullFace:j,setLineWidth:gt,setPolygonOffset:ft,setScissorTest:wt,activeTexture:$t,bindTexture:te,unbindTexture:R,compressedTexImage2D:T,compressedTexImage3D:L,texImage2D:Nt,texImage3D:dt,updateUBOMapping:Ft,uniformBlockBinding:Rt,texStorage2D:ct,texStorage3D:Et,texSubImage2D:W,texSubImage3D:et,compressedTexSubImage2D:J,compressedTexSubImage3D:Lt,scissor:At,viewport:Yt,reset:le}}function hy(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xt,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return p?new OffscreenCanvas(R,T):pl("canvas")}function x(R,T,L){let W=1,et=te(R);if((et.width>L||et.height>L)&&(W=L/Math.max(et.width,et.height)),W<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let J=Math.floor(W*et.width),Lt=Math.floor(W*et.height);u===void 0&&(u=g(J,Lt));let ct=T?g(J,Lt):u;return ct.width=J,ct.height=Lt,ct.getContext("2d").drawImage(R,0,0,J,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+J+"x"+Lt+")."),ct}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function m(R){return R.generateMipmaps}function f(R){n.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(R,T,L,W,et=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let J=T;if(T===n.RED&&(L===n.FLOAT&&(J=n.R32F),L===n.HALF_FLOAT&&(J=n.R16F),L===n.UNSIGNED_BYTE&&(J=n.R8)),T===n.RED_INTEGER&&(L===n.UNSIGNED_BYTE&&(J=n.R8UI),L===n.UNSIGNED_SHORT&&(J=n.R16UI),L===n.UNSIGNED_INT&&(J=n.R32UI),L===n.BYTE&&(J=n.R8I),L===n.SHORT&&(J=n.R16I),L===n.INT&&(J=n.R32I)),T===n.RG&&(L===n.FLOAT&&(J=n.RG32F),L===n.HALF_FLOAT&&(J=n.RG16F),L===n.UNSIGNED_BYTE&&(J=n.RG8)),T===n.RG_INTEGER&&(L===n.UNSIGNED_BYTE&&(J=n.RG8UI),L===n.UNSIGNED_SHORT&&(J=n.RG16UI),L===n.UNSIGNED_INT&&(J=n.RG32UI),L===n.BYTE&&(J=n.RG8I),L===n.SHORT&&(J=n.RG16I),L===n.INT&&(J=n.RG32I)),T===n.RGB_INTEGER&&(L===n.UNSIGNED_BYTE&&(J=n.RGB8UI),L===n.UNSIGNED_SHORT&&(J=n.RGB16UI),L===n.UNSIGNED_INT&&(J=n.RGB32UI),L===n.BYTE&&(J=n.RGB8I),L===n.SHORT&&(J=n.RGB16I),L===n.INT&&(J=n.RGB32I)),T===n.RGBA_INTEGER&&(L===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),L===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),L===n.UNSIGNED_INT&&(J=n.RGBA32UI),L===n.BYTE&&(J=n.RGBA8I),L===n.SHORT&&(J=n.RGBA16I),L===n.INT&&(J=n.RGBA32I)),T===n.RGB&&(L===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),L===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),T===n.RGBA){let Lt=et?fl:Se.getTransfer(W);L===n.FLOAT&&(J=n.RGBA32F),L===n.HALF_FLOAT&&(J=n.RGBA16F),L===n.UNSIGNED_BYTE&&(J=Lt===De?n.SRGB8_ALPHA8:n.RGBA8),L===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),L===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function y(R,T){let L;return R?T===null||T===dr||T===ca?L=n.DEPTH24_STENCIL8:T===Zi?L=n.DEPTH32F_STENCIL8:T===aa&&(L=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===dr||T===ca?L=n.DEPTH_COMPONENT24:T===Zi?L=n.DEPTH_COMPONENT32F:T===aa&&(L=n.DEPTH_COMPONENT16),L}function M(R,T){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Wn&&R.minFilter!==Xn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function w(R){let T=R.target;T.removeEventListener("dispose",w),C(T),T.isVideoTexture&&h.delete(T)}function E(R){let T=R.target;T.removeEventListener("dispose",E),b(T)}function C(R){let T=i.get(R);if(T.__webglInit===void 0)return;let L=R.source,W=d.get(L);if(W){let et=W[T.__cacheKey];et.usedTimes--,et.usedTimes===0&&S(R),Object.keys(W).length===0&&d.delete(L)}i.remove(R)}function S(R){let T=i.get(R);n.deleteTexture(T.__webglTexture);let L=R.source,W=d.get(L);delete W[T.__cacheKey],o.memory.textures--}function b(R){let T=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(T.__webglFramebuffer[W]))for(let et=0;et<T.__webglFramebuffer[W].length;et++)n.deleteFramebuffer(T.__webglFramebuffer[W][et]);else n.deleteFramebuffer(T.__webglFramebuffer[W]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[W])}else{if(Array.isArray(T.__webglFramebuffer))for(let W=0;W<T.__webglFramebuffer.length;W++)n.deleteFramebuffer(T.__webglFramebuffer[W]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let W=0;W<T.__webglColorRenderbuffer.length;W++)T.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[W]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let L=R.textures;for(let W=0,et=L.length;W<et;W++){let J=i.get(L[W]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),o.memory.textures--),i.remove(L[W])}i.remove(R)}let I=0;function D(){I=0}function q(){let R=I;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),I+=1,R}function O(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function V(R,T){let L=i.get(R);if(R.isVideoTexture&&wt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&L.__version!==R.version){let W=R.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(L,R,T);return}}else R.isExternalTexture&&(L.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,L.__webglTexture,n.TEXTURE0+T)}function G(R,T){let L=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&L.__version!==R.version){Q(L,R,T);return}e.bindTexture(n.TEXTURE_2D_ARRAY,L.__webglTexture,n.TEXTURE0+T)}function it(R,T){let L=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&L.__version!==R.version){Q(L,R,T);return}e.bindTexture(n.TEXTURE_3D,L.__webglTexture,n.TEXTURE0+T)}function H(R,T){let L=i.get(R);if(R.version>0&&L.__version!==R.version){at(L,R,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+T)}let lt={[Ho]:n.REPEAT,[sr]:n.CLAMP_TO_EDGE,[sh]:n.MIRRORED_REPEAT},pt={[Wn]:n.NEAREST,[Dp]:n.NEAREST_MIPMAP_NEAREST,[zl]:n.NEAREST_MIPMAP_LINEAR,[Xn]:n.LINEAR,[Xh]:n.LINEAR_MIPMAP_NEAREST,[fr]:n.LINEAR_MIPMAP_LINEAR},_t={[Fp]:n.NEVER,[Gp]:n.ALWAYS,[Op]:n.LESS,[Yd]:n.LEQUAL,[Bp]:n.EQUAL,[Vp]:n.GEQUAL,[zp]:n.GREATER,[kp]:n.NOTEQUAL};function Vt(R,T){if(T.type===Zi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Xn||T.magFilter===Xh||T.magFilter===zl||T.magFilter===fr||T.minFilter===Xn||T.minFilter===Xh||T.minFilter===zl||T.minFilter===fr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,lt[T.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,lt[T.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,lt[T.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,pt[T.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,pt[T.minFilter]),T.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,_t[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Wn||T.minFilter!==zl&&T.minFilter!==fr||T.type===Zi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let L=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Bt(R,T){let L=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",w));let W=T.source,et=d.get(W);et===void 0&&(et={},d.set(W,et));let J=O(T);if(J!==R.__cacheKey){et[J]===void 0&&(et[J]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,L=!0),et[J].usedTimes++;let Lt=et[R.__cacheKey];Lt!==void 0&&(et[R.__cacheKey].usedTimes--,Lt.usedTimes===0&&S(T)),R.__cacheKey=J,R.__webglTexture=et[J].texture}return L}function he(R,T,L){return Math.floor(Math.floor(R/L)/T)}function ne(R,T,L,W){let J=R.updateRanges;if(J.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,L,W,T.data);else{J.sort((dt,At)=>dt.start-At.start);let Lt=0;for(let dt=1;dt<J.length;dt++){let At=J[Lt],Yt=J[dt],Ft=At.start+At.count,Rt=he(Yt.start,T.width,4),le=he(At.start,T.width,4);Yt.start<=Ft+1&&Rt===le&&he(Yt.start+Yt.count-1,T.width,4)===Rt?At.count=Math.max(At.count,Yt.start+Yt.count-At.start):(++Lt,J[Lt]=Yt)}J.length=Lt+1;let ct=n.getParameter(n.UNPACK_ROW_LENGTH),Et=n.getParameter(n.UNPACK_SKIP_PIXELS),Nt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let dt=0,At=J.length;dt<At;dt++){let Yt=J[dt],Ft=Math.floor(Yt.start/4),Rt=Math.ceil(Yt.count/4),le=Ft%T.width,F=Math.floor(Ft/T.width),Mt=Rt,It=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,le),n.pixelStorei(n.UNPACK_SKIP_ROWS,F),e.texSubImage2D(n.TEXTURE_2D,0,le,F,Mt,It,L,W,T.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ct),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Et),n.pixelStorei(n.UNPACK_SKIP_ROWS,Nt)}}function Q(R,T,L){let W=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(W=n.TEXTURE_3D);let et=Bt(R,T),J=T.source;e.bindTexture(W,R.__webglTexture,n.TEXTURE0+L);let Lt=i.get(J);if(J.version!==Lt.__version||et===!0){e.activeTexture(n.TEXTURE0+L);let ct=Se.getPrimaries(Se.workingColorSpace),Et=T.colorSpace===Os?null:Se.getPrimaries(T.colorSpace),Nt=T.colorSpace===Os||ct===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let dt=x(T.image,!1,s.maxTextureSize);dt=$t(T,dt);let At=r.convert(T.format,T.colorSpace),Yt=r.convert(T.type),Ft=_(T.internalFormat,At,Yt,T.colorSpace,T.isVideoTexture);Vt(W,T);let Rt,le=T.mipmaps,F=T.isVideoTexture!==!0,Mt=Lt.__version===void 0||et===!0,It=J.dataReady,kt=M(T,dt);if(T.isDepthTexture)Ft=y(T.format===ha,T.type),Mt&&(F?e.texStorage2D(n.TEXTURE_2D,1,Ft,dt.width,dt.height):e.texImage2D(n.TEXTURE_2D,0,Ft,dt.width,dt.height,0,At,Yt,null));else if(T.isDataTexture)if(le.length>0){F&&Mt&&e.texStorage2D(n.TEXTURE_2D,kt,Ft,le[0].width,le[0].height);for(let yt=0,ht=le.length;yt<ht;yt++)Rt=le[yt],F?It&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,Rt.width,Rt.height,At,Yt,Rt.data):e.texImage2D(n.TEXTURE_2D,yt,Ft,Rt.width,Rt.height,0,At,Yt,Rt.data);T.generateMipmaps=!1}else F?(Mt&&e.texStorage2D(n.TEXTURE_2D,kt,Ft,dt.width,dt.height),It&&ne(T,dt,At,Yt)):e.texImage2D(n.TEXTURE_2D,0,Ft,dt.width,dt.height,0,At,Yt,dt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){F&&Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,Ft,le[0].width,le[0].height,dt.depth);for(let yt=0,ht=le.length;yt<ht;yt++)if(Rt=le[yt],T.format!==Ci)if(At!==null)if(F){if(It)if(T.layerUpdates.size>0){let Ht=t0(Rt.width,Rt.height,T.format,T.type);for(let ue of T.layerUpdates){let ze=Rt.data.subarray(ue*Ht/Rt.data.BYTES_PER_ELEMENT,(ue+1)*Ht/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,ue,Rt.width,Rt.height,1,At,ze)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,0,Rt.width,Rt.height,dt.depth,At,Rt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,yt,Ft,Rt.width,Rt.height,dt.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?It&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,0,Rt.width,Rt.height,dt.depth,At,Yt,Rt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,yt,Ft,Rt.width,Rt.height,dt.depth,0,At,Yt,Rt.data)}else{F&&Mt&&e.texStorage2D(n.TEXTURE_2D,kt,Ft,le[0].width,le[0].height);for(let yt=0,ht=le.length;yt<ht;yt++)Rt=le[yt],T.format!==Ci?At!==null?F?It&&e.compressedTexSubImage2D(n.TEXTURE_2D,yt,0,0,Rt.width,Rt.height,At,Rt.data):e.compressedTexImage2D(n.TEXTURE_2D,yt,Ft,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?It&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,Rt.width,Rt.height,At,Yt,Rt.data):e.texImage2D(n.TEXTURE_2D,yt,Ft,Rt.width,Rt.height,0,At,Yt,Rt.data)}else if(T.isDataArrayTexture)if(F){if(Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,Ft,dt.width,dt.height,dt.depth),It)if(T.layerUpdates.size>0){let yt=t0(dt.width,dt.height,T.format,T.type);for(let ht of T.layerUpdates){let Ht=dt.data.subarray(ht*yt/dt.data.BYTES_PER_ELEMENT,(ht+1)*yt/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ht,dt.width,dt.height,1,At,Yt,Ht)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,At,Yt,dt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ft,dt.width,dt.height,dt.depth,0,At,Yt,dt.data);else if(T.isData3DTexture)F?(Mt&&e.texStorage3D(n.TEXTURE_3D,kt,Ft,dt.width,dt.height,dt.depth),It&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,At,Yt,dt.data)):e.texImage3D(n.TEXTURE_3D,0,Ft,dt.width,dt.height,dt.depth,0,At,Yt,dt.data);else if(T.isFramebufferTexture){if(Mt)if(F)e.texStorage2D(n.TEXTURE_2D,kt,Ft,dt.width,dt.height);else{let yt=dt.width,ht=dt.height;for(let Ht=0;Ht<kt;Ht++)e.texImage2D(n.TEXTURE_2D,Ht,Ft,yt,ht,0,At,Yt,null),yt>>=1,ht>>=1}}else if(le.length>0){if(F&&Mt){let yt=te(le[0]);e.texStorage2D(n.TEXTURE_2D,kt,Ft,yt.width,yt.height)}for(let yt=0,ht=le.length;yt<ht;yt++)Rt=le[yt],F?It&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,At,Yt,Rt):e.texImage2D(n.TEXTURE_2D,yt,Ft,At,Yt,Rt);T.generateMipmaps=!1}else if(F){if(Mt){let yt=te(dt);e.texStorage2D(n.TEXTURE_2D,kt,Ft,yt.width,yt.height)}It&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,At,Yt,dt)}else e.texImage2D(n.TEXTURE_2D,0,Ft,At,Yt,dt);m(T)&&f(W),Lt.__version=J.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function at(R,T,L){if(T.image.length!==6)return;let W=Bt(R,T),et=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+L);let J=i.get(et);if(et.version!==J.__version||W===!0){e.activeTexture(n.TEXTURE0+L);let Lt=Se.getPrimaries(Se.workingColorSpace),ct=T.colorSpace===Os?null:Se.getPrimaries(T.colorSpace),Et=T.colorSpace===Os||Lt===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Nt=T.isCompressedTexture||T.image[0].isCompressedTexture,dt=T.image[0]&&T.image[0].isDataTexture,At=[];for(let ht=0;ht<6;ht++)!Nt&&!dt?At[ht]=x(T.image[ht],!0,s.maxCubemapSize):At[ht]=dt?T.image[ht].image:T.image[ht],At[ht]=$t(T,At[ht]);let Yt=At[0],Ft=r.convert(T.format,T.colorSpace),Rt=r.convert(T.type),le=_(T.internalFormat,Ft,Rt,T.colorSpace),F=T.isVideoTexture!==!0,Mt=J.__version===void 0||W===!0,It=et.dataReady,kt=M(T,Yt);Vt(n.TEXTURE_CUBE_MAP,T);let yt;if(Nt){F&&Mt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,kt,le,Yt.width,Yt.height);for(let ht=0;ht<6;ht++){yt=At[ht].mipmaps;for(let Ht=0;Ht<yt.length;Ht++){let ue=yt[Ht];T.format!==Ci?Ft!==null?F?It&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ht,0,0,ue.width,ue.height,Ft,ue.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ht,le,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?It&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ht,0,0,ue.width,ue.height,Ft,Rt,ue.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ht,le,ue.width,ue.height,0,Ft,Rt,ue.data)}}}else{if(yt=T.mipmaps,F&&Mt){yt.length>0&&kt++;let ht=te(At[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,kt,le,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(dt){F?It&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,At[ht].width,At[ht].height,Ft,Rt,At[ht].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,le,At[ht].width,At[ht].height,0,Ft,Rt,At[ht].data);for(let Ht=0;Ht<yt.length;Ht++){let ze=yt[Ht].image[ht].image;F?It&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ht+1,0,0,ze.width,ze.height,Ft,Rt,ze.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ht+1,le,ze.width,ze.height,0,Ft,Rt,ze.data)}}else{F?It&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Ft,Rt,At[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,le,Ft,Rt,At[ht]);for(let Ht=0;Ht<yt.length;Ht++){let ue=yt[Ht];F?It&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ht+1,0,0,Ft,Rt,ue.image[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ht+1,le,Ft,Rt,ue.image[ht])}}}m(T)&&f(n.TEXTURE_CUBE_MAP),J.__version=et.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function z(R,T,L,W,et,J){let Lt=r.convert(L.format,L.colorSpace),ct=r.convert(L.type),Et=_(L.internalFormat,Lt,ct,L.colorSpace),Nt=i.get(T),dt=i.get(L);if(dt.__renderTarget=T,!Nt.__hasExternalTextures){let At=Math.max(1,T.width>>J),Yt=Math.max(1,T.height>>J);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,J,Et,At,Yt,T.depth,0,Lt,ct,null):e.texImage2D(et,J,Et,At,Yt,0,Lt,ct,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),ft(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,et,dt.__webglTexture,0,gt(T)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,et,dt.__webglTexture,J),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(R,T,L){if(n.bindRenderbuffer(n.RENDERBUFFER,R),T.depthBuffer){let W=T.depthTexture,et=W&&W.isDepthTexture?W.type:null,J=y(T.stencilBuffer,et),Lt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=gt(T);ft(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct,J,T.width,T.height):L?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,J,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,J,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,R)}else{let W=T.textures;for(let et=0;et<W.length;et++){let J=W[et],Lt=r.convert(J.format,J.colorSpace),ct=r.convert(J.type),Et=_(J.internalFormat,Lt,ct,J.colorSpace),Nt=gt(T);L&&ft(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt,Et,T.width,T.height):ft(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt,Et,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Et,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ot(R,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=i.get(T.depthTexture);W.__renderTarget=T,(!W.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),V(T.depthTexture,0);let et=W.__webglTexture,J=gt(T);if(T.depthTexture.format===Wo)ft(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0);else if(T.depthTexture.format===ha)ft(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Ct(R){let T=i.get(R),L=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let W=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),W){let et=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,W.removeEventListener("dispose",et)};W.addEventListener("dispose",et),T.__depthDisposeCallback=et}T.__boundDepthTexture=W}if(R.depthTexture&&!T.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");let W=R.texture.mipmaps;W&&W.length>0?ot(T.__webglFramebuffer[0],R):ot(T.__webglFramebuffer,R)}else if(L){T.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[W]),T.__webglDepthbuffer[W]===void 0)T.__webglDepthbuffer[W]=n.createRenderbuffer(),ut(T.__webglDepthbuffer[W],R,!1);else{let et=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=T.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,J)}}else{let W=R.texture.mipmaps;if(W&&W.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ut(T.__webglDepthbuffer,R,!1);else{let et=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,J)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function jt(R,T,L){let W=i.get(R);T!==void 0&&z(W.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),L!==void 0&&Ct(R)}function P(R){let T=R.texture,L=i.get(R),W=i.get(T);R.addEventListener("dispose",E);let et=R.textures,J=R.isWebGLCubeRenderTarget===!0,Lt=et.length>1;if(Lt||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=T.version,o.memory.textures++),J){L.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(T.mipmaps&&T.mipmaps.length>0){L.__webglFramebuffer[ct]=[];for(let Et=0;Et<T.mipmaps.length;Et++)L.__webglFramebuffer[ct][Et]=n.createFramebuffer()}else L.__webglFramebuffer[ct]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){L.__webglFramebuffer=[];for(let ct=0;ct<T.mipmaps.length;ct++)L.__webglFramebuffer[ct]=n.createFramebuffer()}else L.__webglFramebuffer=n.createFramebuffer();if(Lt)for(let ct=0,Et=et.length;ct<Et;ct++){let Nt=i.get(et[ct]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&ft(R)===!1){L.__webglMultisampledFramebuffer=n.createFramebuffer(),L.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let ct=0;ct<et.length;ct++){let Et=et[ct];L.__webglColorRenderbuffer[ct]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,L.__webglColorRenderbuffer[ct]);let Nt=r.convert(Et.format,Et.colorSpace),dt=r.convert(Et.type),At=_(Et.internalFormat,Nt,dt,Et.colorSpace,R.isXRRenderTarget===!0),Yt=gt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt,At,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,L.__webglColorRenderbuffer[ct])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(L.__webglDepthRenderbuffer=n.createRenderbuffer(),ut(L.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),Vt(n.TEXTURE_CUBE_MAP,T);for(let ct=0;ct<6;ct++)if(T.mipmaps&&T.mipmaps.length>0)for(let Et=0;Et<T.mipmaps.length;Et++)z(L.__webglFramebuffer[ct][Et],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Et);else z(L.__webglFramebuffer[ct],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(T)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let ct=0,Et=et.length;ct<Et;ct++){let Nt=et[ct],dt=i.get(Nt),At=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(At=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(At,dt.__webglTexture),Vt(At,Nt),z(L.__webglFramebuffer,R,Nt,n.COLOR_ATTACHMENT0+ct,At,0),m(Nt)&&f(At)}e.unbindTexture()}else{let ct=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ct=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ct,W.__webglTexture),Vt(ct,T),T.mipmaps&&T.mipmaps.length>0)for(let Et=0;Et<T.mipmaps.length;Et++)z(L.__webglFramebuffer[Et],R,T,n.COLOR_ATTACHMENT0,ct,Et);else z(L.__webglFramebuffer,R,T,n.COLOR_ATTACHMENT0,ct,0);m(T)&&f(ct),e.unbindTexture()}R.depthBuffer&&Ct(R)}function rt(R){let T=R.textures;for(let L=0,W=T.length;L<W;L++){let et=T[L];if(m(et)){let J=v(R),Lt=i.get(et).__webglTexture;e.bindTexture(J,Lt),f(J),e.unbindTexture()}}}let nt=[],$=[];function j(R){if(R.samples>0){if(ft(R)===!1){let T=R.textures,L=R.width,W=R.height,et=n.COLOR_BUFFER_BIT,J=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=i.get(R),ct=T.length>1;if(ct)for(let Nt=0;Nt<T.length;Nt++)e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);let Et=R.texture.mipmaps;Et&&Et.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Nt=0;Nt<T.length;Nt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),ct){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Nt]);let dt=i.get(T[Nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,dt,0)}n.blitFramebuffer(0,0,L,W,0,0,L,W,et,n.NEAREST),c===!0&&(nt.length=0,$.length=0,nt.push(n.COLOR_ATTACHMENT0+Nt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(nt.push(J),$.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,$)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ct)for(let Nt=0;Nt<T.length;Nt++){e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Nt]);let dt=i.get(T[Nt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,dt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let T=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function gt(R){return Math.min(s.maxSamples,R.samples)}function ft(R){let T=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function wt(R){let T=o.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function $t(R,T){let L=R.colorSpace,W=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||L!==Fr&&L!==Os&&(Se.getTransfer(L)===De?(W!==Ci||et!==Yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),T}function te(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=q,this.resetTextureUnits=D,this.setTexture2D=V,this.setTexture2DArray=G,this.setTexture3D=it,this.setTextureCube=H,this.rebindTextures=jt,this.setupRenderTarget=P,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=z,this.useMultisampledRTT=ft}function uy(n,t){function e(i,s=Os){let r,o=Se.getTransfer(s);if(i===Yi)return n.UNSIGNED_BYTE;if(i===Zh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Jh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===zd)return n.BYTE;if(i===kd)return n.SHORT;if(i===aa)return n.UNSIGNED_SHORT;if(i===Yh)return n.INT;if(i===dr)return n.UNSIGNED_INT;if(i===Zi)return n.FLOAT;if(i===la)return n.HALF_FLOAT;if(i===Hd)return n.ALPHA;if(i===Wd)return n.RGB;if(i===Ci)return n.RGBA;if(i===Wo)return n.DEPTH_COMPONENT;if(i===ha)return n.DEPTH_STENCIL;if(i===$h)return n.RED;if(i===Kh)return n.RED_INTEGER;if(i===Xd)return n.RG;if(i===jh)return n.RG_INTEGER;if(i===Qh)return n.RGBA_INTEGER;if(i===kl||i===Vl||i===Gl||i===Hl)if(o===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===kl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Gl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===kl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Gl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Hl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tu||i===eu||i===nu||i===iu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===tu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===eu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===iu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===su||i===ru||i===ou)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===su||i===ru)return o===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ou)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===au||i===lu||i===cu||i===hu||i===uu||i===fu||i===du||i===pu||i===mu||i===gu||i===xu||i===_u||i===yu||i===vu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===au)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===lu)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===cu)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hu)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===uu)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fu)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===du)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pu)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===mu)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gu)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xu)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_u)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yu)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vu)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mu||i===bu||i===Su)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Mu)return o===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Su)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wu||i===Tu||i===Eu||i===Au)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===wu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Tu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Eu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Au)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ca?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var fy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dy=`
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

}`,d0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Tl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new bn({vertexShader:fy,fragmentShader:dy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ke(new Vr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},p0=class extends Is{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new d0,f={},v=e.getContextAttributes(),_=null,y=null,M=[],w=[],E=new xt,C=null,S=new Mn;S.viewport=new Le;let b=new Mn;b.viewport=new Le;let I=[S,b],D=new Dh,q=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let at=M[Q];return at===void 0&&(at=new Jo,M[Q]=at),at.getTargetRaySpace()},this.getControllerGrip=function(Q){let at=M[Q];return at===void 0&&(at=new Jo,M[Q]=at),at.getGripSpace()},this.getHand=function(Q){let at=M[Q];return at===void 0&&(at=new Jo,M[Q]=at),at.getHandSpace()};function V(Q){let at=w.indexOf(Q.inputSource);if(at===-1)return;let z=M[at];z!==void 0&&(z.update(Q.inputSource,Q.frame,l||o),z.dispatchEvent({type:Q.type,data:Q.inputSource}))}function G(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",it);for(let Q=0;Q<M.length;Q++){let at=w[Q];at!==null&&(w[Q]=null,M[Q].disconnect(at))}q=null,O=null,m.reset();for(let Q in f)delete f[Q];t.setRenderTarget(_),p=null,d=null,u=null,s=null,y=null,ne.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",G),s.addEventListener("inputsourceschange",it),v.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let z=null,ut=null,ot=null;v.depth&&(ot=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=v.stencil?ha:Wo,ut=v.stencil?ca:dr);let Ct={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ct),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new bi(d.textureWidth,d.textureHeight,{format:Ci,type:Yi,depthTexture:new zr(d.textureWidth,d.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let z={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,z),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new bi(p.framebufferWidth,p.framebufferHeight,{format:Ci,type:Yi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ne.setContext(s),ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it(Q){for(let at=0;at<Q.removed.length;at++){let z=Q.removed[at],ut=w.indexOf(z);ut>=0&&(w[ut]=null,M[ut].disconnect(z))}for(let at=0;at<Q.added.length;at++){let z=Q.added[at],ut=w.indexOf(z);if(ut===-1){for(let Ct=0;Ct<M.length;Ct++)if(Ct>=w.length){w.push(z),ut=Ct;break}else if(w[Ct]===null){w[Ct]=z,ut=Ct;break}if(ut===-1)break}let ot=M[ut];ot&&ot.connect(z)}}let H=new U,lt=new U;function pt(Q,at,z){H.setFromMatrixPosition(at.matrixWorld),lt.setFromMatrixPosition(z.matrixWorld);let ut=H.distanceTo(lt),ot=at.projectionMatrix.elements,Ct=z.projectionMatrix.elements,jt=ot[14]/(ot[10]-1),P=ot[14]/(ot[10]+1),rt=(ot[9]+1)/ot[5],nt=(ot[9]-1)/ot[5],$=(ot[8]-1)/ot[0],j=(Ct[8]+1)/Ct[0],gt=jt*$,ft=jt*j,wt=ut/(-$+j),$t=wt*-$;if(at.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX($t),Q.translateZ(wt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),ot[10]===-1)Q.projectionMatrix.copy(at.projectionMatrix),Q.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{let te=jt+wt,R=P+wt,T=gt-$t,L=ft+(ut-$t),W=rt*P/R*te,et=nt*P/R*te;Q.projectionMatrix.makePerspective(T,L,W,et,te,R),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function _t(Q,at){at===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(at.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let at=Q.near,z=Q.far;m.texture!==null&&(m.depthNear>0&&(at=m.depthNear),m.depthFar>0&&(z=m.depthFar)),D.near=b.near=S.near=at,D.far=b.far=S.far=z,(q!==D.near||O!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),q=D.near,O=D.far),D.layers.mask=Q.layers.mask|6,S.layers.mask=D.layers.mask&3,b.layers.mask=D.layers.mask&5;let ut=Q.parent,ot=D.cameras;_t(D,ut);for(let Ct=0;Ct<ot.length;Ct++)_t(ot[Ct],ut);ot.length===2?pt(D,S,b):D.projectionMatrix.copy(S.projectionMatrix),Vt(Q,D,ut)};function Vt(Q,at,z){z===null?Q.matrix.copy(at.matrixWorld):(Q.matrix.copy(z.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(at.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(at.projectionMatrix),Q.projectionMatrixInverse.copy(at.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ah*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(Q){c=Q,d!==null&&(d.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(Q){return f[Q]};let Bt=null;function he(Q,at){if(h=at.getViewerPose(l||o),g=at,h!==null){let z=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let ut=!1;z.length!==D.cameras.length&&(D.cameras.length=0,ut=!0);for(let P=0;P<z.length;P++){let rt=z[P],nt=null;if(p!==null)nt=p.getViewport(rt);else{let j=u.getViewSubImage(d,rt);nt=j.viewport,P===0&&(t.setRenderTargetTextures(y,j.colorTexture,j.depthStencilTexture),t.setRenderTarget(y))}let $=I[P];$===void 0&&($=new Mn,$.layers.enable(P),$.viewport=new Le,I[P]=$),$.matrix.fromArray(rt.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(rt.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(nt.x,nt.y,nt.width,nt.height),P===0&&(D.matrix.copy($.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ut===!0&&D.cameras.push($)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let P=u.getDepthInformation(z[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(ot&&ot.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let P=0;P<z.length;P++){let rt=z[P].camera;if(rt){let nt=f[rt];nt||(nt=new Tl,f[rt]=nt);let $=u.getCameraImage(rt);nt.sourceTexture=$}}}}for(let z=0;z<M.length;z++){let ut=w[z],ot=M[z];ut!==null&&ot!==void 0&&ot.update(ut,at,l||o)}Bt&&Bt(Q,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),g=null}let ne=new Sm;ne.setAnimationLoop(he),this.setAnimationLoop=function(Q){Bt=Q},this.dispose=function(){}}},$r=new Fn,py=new Me;function my(n,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,$d(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,v,_,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,v,_):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Sn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Sn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let v=t.get(f),_=v.envMap,y=v.envMapRotation;_&&(m.envMap.value=_,$r.copy(y),$r.x*=-1,$r.y*=-1,$r.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&($r.y*=-1,$r.z*=-1),m.envMapRotation.value.setFromMatrix4(py.makeRotationFromEuler($r)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,v,_){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=_*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,v){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Sn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let v=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function gy(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,_){let y=_.program;i.uniformBlockBinding(v,y)}function l(v,_){let y=s[v.id];y===void 0&&(g(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",m));let M=_.program;i.updateUBOMapping(v,M);let w=t.render.frame;r[v.id]!==w&&(d(v),r[v.id]=w)}function h(v){let _=u();v.__bindingPointIndex=_;let y=n.createBuffer(),M=v.__size,w=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let _=s[v.id],y=v.uniforms,M=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let w=0,E=y.length;w<E;w++){let C=Array.isArray(y[w])?y[w]:[y[w]];for(let S=0,b=C.length;S<b;S++){let I=C[S];if(p(I,w,S,M)===!0){let D=I.__offset,q=Array.isArray(I.value)?I.value:[I.value],O=0;for(let V=0;V<q.length;V++){let G=q[V],it=x(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,D+O,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,O),O+=it.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(v,_,y,M){let w=v.value,E=_+"_"+y;if(M[E]===void 0)return typeof w=="number"||typeof w=="boolean"?M[E]=w:M[E]=w.clone(),!0;{let C=M[E];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return M[E]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(v){let _=v.uniforms,y=0,M=16;for(let E=0,C=_.length;E<C;E++){let S=Array.isArray(_[E])?_[E]:[_[E]];for(let b=0,I=S.length;b<I;b++){let D=S[b],q=Array.isArray(D.value)?D.value:[D.value];for(let O=0,V=q.length;O<V;O++){let G=q[O],it=x(G),H=y%M,lt=H%it.boundary,pt=H+lt;y+=lt,pt!==0&&M-pt<it.storage&&(y+=M-pt),D.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=it.storage}}}let w=y%M;return w>0&&(y+=M-w),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){let _=v.target;_.removeEventListener("dispose",m);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var Lu=class{constructor(t={}){let{canvas:e=Hp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,v=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,M=!1;this._outputColorSpace=Nn;let w=0,E=0,C=null,S=-1,b=null,I=new Le,D=new Le,q=null,O=new Wt(0),V=0,G=e.width,it=e.height,H=1,lt=null,pt=null,_t=new Le(0,0,G,it),Vt=new Le(0,0,G,it),Bt=!1,he=new jo,ne=!1,Q=!1,at=new Me,z=new U,ut=new Le,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ct=!1;function jt(){return C===null?H:1}let P=i;function rt(A,B){return e.getContext(A,B)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),P===null){let B="webgl2";if(P=rt(B,A),P===null)throw rt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let nt,$,j,gt,ft,wt,$t,te,R,T,L,W,et,J,Lt,ct,Et,Nt,dt,At,Yt,Ft,Rt,le;function F(){nt=new U4(P),nt.init(),Ft=new uy(P,nt),$=new A4(P,nt,t,Ft),j=new cy(P,nt),$.reversedDepthBuffer&&d&&j.buffers.depth.setReversed(!0),gt=new F4(P),ft=new $5,wt=new hy(P,nt,j,ft,$,Ft,gt),$t=new R4(y),te=new D4(y),R=new G3(P),Rt=new T4(P,R),T=new N4(P,R,gt,Rt),L=new B4(P,T,R,gt),dt=new O4(P,$,wt),ct=new C4(ft),W=new J5(y,$t,te,nt,$,Rt,ct),et=new my(y,ft),J=new j5,Lt=new sy(nt),Nt=new w4(y,$t,te,j,L,p,c),Et=new ay(y,L,$),le=new gy(P,gt,$,j),At=new E4(P,nt,gt),Yt=new q4(P,nt,gt),gt.programs=W.programs,y.capabilities=$,y.extensions=nt,y.properties=ft,y.renderLists=J,y.shadowMap=Et,y.state=j,y.info=gt}F();let Mt=new p0(y,P);this.xr=Mt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let A=nt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=nt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(A){A!==void 0&&(H=A,this.setSize(G,it,!1))},this.getSize=function(A){return A.set(G,it)},this.setSize=function(A,B,Y=!0){if(Mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=A,it=B,e.width=Math.floor(A*H),e.height=Math.floor(B*H),Y===!0&&(e.style.width=A+"px",e.style.height=B+"px"),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(G*H,it*H).floor()},this.setDrawingBufferSize=function(A,B,Y){G=A,it=B,H=Y,e.width=Math.floor(A*Y),e.height=Math.floor(B*Y),this.setViewport(0,0,A,B)},this.getCurrentViewport=function(A){return A.copy(I)},this.getViewport=function(A){return A.copy(_t)},this.setViewport=function(A,B,Y,Z){A.isVector4?_t.set(A.x,A.y,A.z,A.w):_t.set(A,B,Y,Z),j.viewport(I.copy(_t).multiplyScalar(H).round())},this.getScissor=function(A){return A.copy(Vt)},this.setScissor=function(A,B,Y,Z){A.isVector4?Vt.set(A.x,A.y,A.z,A.w):Vt.set(A,B,Y,Z),j.scissor(D.copy(Vt).multiplyScalar(H).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(A){j.setScissorTest(Bt=A)},this.setOpaqueSort=function(A){lt=A},this.setTransparentSort=function(A){pt=A},this.getClearColor=function(A){return A.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,Y=!0){let Z=0;if(A){let k=!1;if(C!==null){let vt=C.texture.format;k=vt===Qh||vt===jh||vt===Kh}if(k){let vt=C.texture.type,Ut=vt===Yi||vt===dr||vt===aa||vt===ca||vt===Zh||vt===Jh,Gt=Nt.getClearColor(),zt=Nt.getClearAlpha(),ie=Gt.r,re=Gt.g,Qt=Gt.b;Ut?(g[0]=ie,g[1]=re,g[2]=Qt,g[3]=zt,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=ie,x[1]=re,x[2]=Qt,x[3]=zt,P.clearBufferiv(P.COLOR,0,x))}else Z|=P.COLOR_BUFFER_BIT}B&&(Z|=P.DEPTH_BUFFER_BIT),Y&&(Z|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Nt.dispose(),J.dispose(),Lt.dispose(),ft.dispose(),$t.dispose(),te.dispose(),L.dispose(),Rt.dispose(),le.dispose(),W.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",ns),Mt.removeEventListener("sessionend",x1),Cr.stop()};function It(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function kt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let A=gt.autoReset,B=Et.enabled,Y=Et.autoUpdate,Z=Et.needsUpdate,k=Et.type;F(),gt.autoReset=A,Et.enabled=B,Et.autoUpdate=Y,Et.needsUpdate=Z,Et.type=k}function yt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ht(A){let B=A.target;B.removeEventListener("dispose",ht),Ht(B)}function Ht(A){ue(A),ft.remove(A)}function ue(A){let B=ft.get(A).programs;B!==void 0&&(B.forEach(function(Y){W.releaseProgram(Y)}),A.isShaderMaterial&&W.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,Y,Z,k,vt){B===null&&(B=ot);let Ut=k.isMesh&&k.matrixWorld.determinant()<0,Gt=Ag(A,B,Y,Z,k);j.setMaterial(Z,Ut);let zt=Y.index,ie=1;if(Z.wireframe===!0){if(zt=T.getWireframeAttribute(Y),zt===void 0)return;ie=2}let re=Y.drawRange,Qt=Y.attributes.position,xe=re.start*ie,Ue=(re.start+re.count)*ie;vt!==null&&(xe=Math.max(xe,vt.start*ie),Ue=Math.min(Ue,(vt.start+vt.count)*ie)),zt!==null?(xe=Math.max(xe,0),Ue=Math.min(Ue,zt.count)):Qt!=null&&(xe=Math.max(xe,0),Ue=Math.min(Ue,Qt.count));let Ke=Ue-xe;if(Ke<0||Ke===1/0)return;Rt.setup(k,Z,Gt,Y,zt);let Ve,Be=At;if(zt!==null&&(Ve=R.get(zt),Be=Yt,Be.setIndex(Ve)),k.isMesh)Z.wireframe===!0?(j.setLineWidth(Z.wireframeLinewidth*jt()),Be.setMode(P.LINES)):Be.setMode(P.TRIANGLES);else if(k.isLine){let ee=Z.linewidth;ee===void 0&&(ee=1),j.setLineWidth(ee*jt()),k.isLineSegments?Be.setMode(P.LINES):k.isLineLoop?Be.setMode(P.LINE_LOOP):Be.setMode(P.LINE_STRIP)}else k.isPoints?Be.setMode(P.POINTS):k.isSprite&&Be.setMode(P.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Xo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Be.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))Be.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let ee=k._multiDrawStarts,Ye=k._multiDrawCounts,Te=k._multiDrawCount,ii=zt?R.get(zt).bytesPerElement:1,To=ft.get(Z).currentProgram.getUniforms();for(let si=0;si<Te;si++)To.setValue(P,"_gl_DrawID",si),Be.render(ee[si]/ii,Ye[si])}else if(k.isInstancedMesh)Be.renderInstances(xe,Ke,k.count);else if(Y.isInstancedBufferGeometry){let ee=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ye=Math.min(Y.instanceCount,ee);Be.renderInstances(xe,Ke,Ye)}else Be.render(xe,Ke)};function ze(A,B,Y){A.transparent===!0&&A.side===Rn&&A.forceSinglePass===!1?(A.side=Sn,A.needsUpdate=!0,Tc(A,B,Y),A.side=Rs,A.needsUpdate=!0,Tc(A,B,Y),A.side=Rn):Tc(A,B,Y)}this.compile=function(A,B,Y=null){Y===null&&(Y=A),f=Lt.get(Y),f.init(B),_.push(f),Y.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),A!==Y&&A.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),f.setupLights();let Z=new Set;return A.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let vt=k.material;if(vt)if(Array.isArray(vt))for(let Ut=0;Ut<vt.length;Ut++){let Gt=vt[Ut];ze(Gt,Y,k),Z.add(Gt)}else ze(vt,Y,k),Z.add(vt)}),f=_.pop(),Z},this.compileAsync=function(A,B,Y=null){let Z=this.compile(A,B,Y);return new Promise(k=>{function vt(){if(Z.forEach(function(Ut){ft.get(Ut).currentProgram.isReady()&&Z.delete(Ut)}),Z.size===0){k(A);return}setTimeout(vt,10)}nt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Ce=null;function ys(A){Ce&&Ce(A)}function ns(){Cr.stop()}function x1(){Cr.start()}let Cr=new Sm;Cr.setAnimationLoop(ys),typeof self<"u"&&Cr.setContext(self),this.setAnimationLoop=function(A){Ce=A,Mt.setAnimationLoop(A),A===null?Cr.stop():Cr.start()},Mt.addEventListener("sessionstart",ns),Mt.addEventListener("sessionend",x1),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(B),B=Mt.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,B,C),f=Lt.get(A,_.length),f.init(B),_.push(f),at.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),he.setFromProjectionMatrix(at,Gi,B.reversedDepth),Q=this.localClippingEnabled,ne=ct.init(this.clippingPlanes,Q),m=J.get(A,v.length),m.init(),v.push(m),Mt.enabled===!0&&Mt.isPresenting===!0){let vt=y.xr.getDepthSensingMesh();vt!==null&&Gf(vt,B,-1/0,y.sortObjects)}Gf(A,B,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(lt,pt),Ct=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,Ct&&Nt.addToRenderList(m,A),this.info.render.frame++,ne===!0&&ct.beginShadows();let Y=f.state.shadowsArray;Et.render(Y,A,B),ne===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,k=m.transmissive;if(f.setupLights(),B.isArrayCamera){let vt=B.cameras;if(k.length>0)for(let Ut=0,Gt=vt.length;Ut<Gt;Ut++){let zt=vt[Ut];y1(Z,k,A,zt)}Ct&&Nt.render(A);for(let Ut=0,Gt=vt.length;Ut<Gt;Ut++){let zt=vt[Ut];_1(m,A,zt,zt.viewport)}}else k.length>0&&y1(Z,k,A,B),Ct&&Nt.render(A),_1(m,A,B);C!==null&&E===0&&(wt.updateMultisampleRenderTarget(C),wt.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(y,A,B),Rt.resetDefaultState(),S=-1,b=null,_.pop(),_.length>0?(f=_[_.length-1],ne===!0&&ct.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Gf(A,B,Y,Z){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)f.pushLight(A),A.castShadow&&f.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||he.intersectsSprite(A)){Z&&ut.setFromMatrixPosition(A.matrixWorld).applyMatrix4(at);let Ut=L.update(A),Gt=A.material;Gt.visible&&m.push(A,Ut,Gt,Y,ut.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||he.intersectsObject(A))){let Ut=L.update(A),Gt=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ut.copy(A.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),ut.copy(Ut.boundingSphere.center)),ut.applyMatrix4(A.matrixWorld).applyMatrix4(at)),Array.isArray(Gt)){let zt=Ut.groups;for(let ie=0,re=zt.length;ie<re;ie++){let Qt=zt[ie],xe=Gt[Qt.materialIndex];xe&&xe.visible&&m.push(A,Ut,xe,Y,ut.z,Qt)}}else Gt.visible&&m.push(A,Ut,Gt,Y,ut.z,null)}}let vt=A.children;for(let Ut=0,Gt=vt.length;Ut<Gt;Ut++)Gf(vt[Ut],B,Y,Z)}function _1(A,B,Y,Z){let k=A.opaque,vt=A.transmissive,Ut=A.transparent;f.setupLightsView(Y),ne===!0&&ct.setGlobalState(y.clippingPlanes,Y),Z&&j.viewport(I.copy(Z)),k.length>0&&wc(k,B,Y),vt.length>0&&wc(vt,B,Y),Ut.length>0&&wc(Ut,B,Y),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function y1(A,B,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Z.id]===void 0&&(f.state.transmissionRenderTarget[Z.id]=new bi(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?la:Yi,minFilter:fr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Se.workingColorSpace}));let vt=f.state.transmissionRenderTarget[Z.id],Ut=Z.viewport||I;vt.setSize(Ut.z*y.transmissionResolutionScale,Ut.w*y.transmissionResolutionScale);let Gt=y.getRenderTarget(),zt=y.getActiveCubeFace(),ie=y.getActiveMipmapLevel();y.setRenderTarget(vt),y.getClearColor(O),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),Ct&&Nt.render(Y);let re=y.toneMapping;y.toneMapping=Fs;let Qt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),f.setupLightsView(Z),ne===!0&&ct.setGlobalState(y.clippingPlanes,Z),wc(A,Y,Z),wt.updateMultisampleRenderTarget(vt),wt.updateRenderTargetMipmap(vt),nt.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let Ue=0,Ke=B.length;Ue<Ke;Ue++){let Ve=B[Ue],Be=Ve.object,ee=Ve.geometry,Ye=Ve.material,Te=Ve.group;if(Ye.side===Rn&&Be.layers.test(Z.layers)){let ii=Ye.side;Ye.side=Sn,Ye.needsUpdate=!0,v1(Be,Y,Z,ee,Ye,Te),Ye.side=ii,Ye.needsUpdate=!0,xe=!0}}xe===!0&&(wt.updateMultisampleRenderTarget(vt),wt.updateRenderTargetMipmap(vt))}y.setRenderTarget(Gt,zt,ie),y.setClearColor(O,V),Qt!==void 0&&(Z.viewport=Qt),y.toneMapping=re}function wc(A,B,Y){let Z=B.isScene===!0?B.overrideMaterial:null;for(let k=0,vt=A.length;k<vt;k++){let Ut=A[k],Gt=Ut.object,zt=Ut.geometry,ie=Ut.group,re=Ut.material;re.allowOverride===!0&&Z!==null&&(re=Z),Gt.layers.test(Y.layers)&&v1(Gt,B,Y,zt,re,ie)}}function v1(A,B,Y,Z,k,vt){A.onBeforeRender(y,B,Y,Z,k,vt),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),k.onBeforeRender(y,B,Y,Z,A,vt),k.transparent===!0&&k.side===Rn&&k.forceSinglePass===!1?(k.side=Sn,k.needsUpdate=!0,y.renderBufferDirect(Y,B,Z,k,A,vt),k.side=Rs,k.needsUpdate=!0,y.renderBufferDirect(Y,B,Z,k,A,vt),k.side=Rn):y.renderBufferDirect(Y,B,Z,k,A,vt),A.onAfterRender(y,B,Y,Z,k,vt)}function Tc(A,B,Y){B.isScene!==!0&&(B=ot);let Z=ft.get(A),k=f.state.lights,vt=f.state.shadowsArray,Ut=k.state.version,Gt=W.getParameters(A,k.state,vt,B,Y),zt=W.getProgramCacheKey(Gt),ie=Z.programs;Z.environment=A.isMeshStandardMaterial?B.environment:null,Z.fog=B.fog,Z.envMap=(A.isMeshStandardMaterial?te:$t).get(A.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,ie===void 0&&(A.addEventListener("dispose",ht),ie=new Map,Z.programs=ie);let re=ie.get(zt);if(re!==void 0){if(Z.currentProgram===re&&Z.lightsStateVersion===Ut)return b1(A,Gt),re}else Gt.uniforms=W.getUniforms(A),A.onBeforeCompile(Gt,y),re=W.acquireProgram(Gt,zt),ie.set(zt,re),Z.uniforms=Gt.uniforms;let Qt=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Qt.clippingPlanes=ct.uniform),b1(A,Gt),Z.needsLights=Rg(A),Z.lightsStateVersion=Ut,Z.needsLights&&(Qt.ambientLightColor.value=k.state.ambient,Qt.lightProbe.value=k.state.probe,Qt.directionalLights.value=k.state.directional,Qt.directionalLightShadows.value=k.state.directionalShadow,Qt.spotLights.value=k.state.spot,Qt.spotLightShadows.value=k.state.spotShadow,Qt.rectAreaLights.value=k.state.rectArea,Qt.ltc_1.value=k.state.rectAreaLTC1,Qt.ltc_2.value=k.state.rectAreaLTC2,Qt.pointLights.value=k.state.point,Qt.pointLightShadows.value=k.state.pointShadow,Qt.hemisphereLights.value=k.state.hemi,Qt.directionalShadowMap.value=k.state.directionalShadowMap,Qt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Qt.spotShadowMap.value=k.state.spotShadowMap,Qt.spotLightMatrix.value=k.state.spotLightMatrix,Qt.spotLightMap.value=k.state.spotLightMap,Qt.pointShadowMap.value=k.state.pointShadowMap,Qt.pointShadowMatrix.value=k.state.pointShadowMatrix),Z.currentProgram=re,Z.uniformsList=null,re}function M1(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=da.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function b1(A,B){let Y=ft.get(A);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function Ag(A,B,Y,Z,k){B.isScene!==!0&&(B=ot),wt.resetTextureUnits();let vt=B.fog,Ut=Z.isMeshStandardMaterial?B.environment:null,Gt=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Fr,zt=(Z.isMeshStandardMaterial?te:$t).get(Z.envMap||Ut),ie=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,re=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Qt=!!Y.morphAttributes.position,xe=!!Y.morphAttributes.normal,Ue=!!Y.morphAttributes.color,Ke=Fs;Z.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ke=y.toneMapping);let Ve=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Be=Ve!==void 0?Ve.length:0,ee=ft.get(Z),Ye=f.state.lights;if(ne===!0&&(Q===!0||A!==b)){let Dn=A===b&&Z.id===S;ct.setState(Z,A,Dn)}let Te=!1;Z.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==Ye.state.version||ee.outputColorSpace!==Gt||k.isBatchedMesh&&ee.batching===!1||!k.isBatchedMesh&&ee.batching===!0||k.isBatchedMesh&&ee.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&ee.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&ee.instancing===!1||!k.isInstancedMesh&&ee.instancing===!0||k.isSkinnedMesh&&ee.skinning===!1||!k.isSkinnedMesh&&ee.skinning===!0||k.isInstancedMesh&&ee.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&ee.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&ee.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&ee.instancingMorph===!1&&k.morphTexture!==null||ee.envMap!==zt||Z.fog===!0&&ee.fog!==vt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==ct.numPlanes||ee.numIntersection!==ct.numIntersection)||ee.vertexAlphas!==ie||ee.vertexTangents!==re||ee.morphTargets!==Qt||ee.morphNormals!==xe||ee.morphColors!==Ue||ee.toneMapping!==Ke||ee.morphTargetsCount!==Be)&&(Te=!0):(Te=!0,ee.__version=Z.version);let ii=ee.currentProgram;Te===!0&&(ii=Tc(Z,B,k));let To=!1,si=!1,$a=!1,Ze=ii.getUniforms(),_i=ee.uniforms;if(j.useProgram(ii.program)&&(To=!0,si=!0,$a=!0),Z.id!==S&&(S=Z.id,si=!0),To||b!==A){j.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ze.setValue(P,"projectionMatrix",A.projectionMatrix),Ze.setValue(P,"viewMatrix",A.matrixWorldInverse);let Gn=Ze.map.cameraPosition;Gn!==void 0&&Gn.setValue(P,z.setFromMatrixPosition(A.matrixWorld)),$.logarithmicDepthBuffer&&Ze.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ze.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,si=!0,$a=!0)}if(k.isSkinnedMesh){Ze.setOptional(P,k,"bindMatrix"),Ze.setOptional(P,k,"bindMatrixInverse");let Dn=k.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),Ze.setValue(P,"boneTexture",Dn.boneTexture,wt))}k.isBatchedMesh&&(Ze.setOptional(P,k,"batchingTexture"),Ze.setValue(P,"batchingTexture",k._matricesTexture,wt),Ze.setOptional(P,k,"batchingIdTexture"),Ze.setValue(P,"batchingIdTexture",k._indirectTexture,wt),Ze.setOptional(P,k,"batchingColorTexture"),k._colorsTexture!==null&&Ze.setValue(P,"batchingColorTexture",k._colorsTexture,wt));let yi=Y.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&dt.update(k,Y,ii),(si||ee.receiveShadow!==k.receiveShadow)&&(ee.receiveShadow=k.receiveShadow,Ze.setValue(P,"receiveShadow",k.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(_i.envMap.value=zt,_i.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&B.environment!==null&&(_i.envMapIntensity.value=B.environmentIntensity),si&&(Ze.setValue(P,"toneMappingExposure",y.toneMappingExposure),ee.needsLights&&Cg(_i,$a),vt&&Z.fog===!0&&et.refreshFogUniforms(_i,vt),et.refreshMaterialUniforms(_i,Z,H,it,f.state.transmissionRenderTarget[A.id]),da.upload(P,M1(ee),_i,wt)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(da.upload(P,M1(ee),_i,wt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ze.setValue(P,"center",k.center),Ze.setValue(P,"modelViewMatrix",k.modelViewMatrix),Ze.setValue(P,"normalMatrix",k.normalMatrix),Ze.setValue(P,"modelMatrix",k.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let Dn=Z.uniformsGroups;for(let Gn=0,Hf=Dn.length;Gn<Hf;Gn++){let Rr=Dn[Gn];le.update(Rr,ii),le.bind(Rr,ii)}}return ii}function Cg(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function Rg(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,B,Y){let Z=ft.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),ft.get(A.texture).__webglTexture=B,ft.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Y,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){let Y=ft.get(A);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0};let Ig=P.createFramebuffer();this.setRenderTarget=function(A,B=0,Y=0){C=A,w=B,E=Y;let Z=!0,k=null,vt=!1,Ut=!1;if(A){let zt=ft.get(A);if(zt.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(P.FRAMEBUFFER,null),Z=!1;else if(zt.__webglFramebuffer===void 0)wt.setupRenderTarget(A);else if(zt.__hasExternalTextures)wt.rebindTextures(A,ft.get(A.texture).__webglTexture,ft.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Qt=A.depthTexture;if(zt.__boundDepthTexture!==Qt){if(Qt!==null&&ft.has(Qt)&&(A.width!==Qt.image.width||A.height!==Qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");wt.setupDepthRenderbuffer(A)}}let ie=A.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(Ut=!0);let re=ft.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(re[B])?k=re[B][Y]:k=re[B],vt=!0):A.samples>0&&wt.useMultisampledRTT(A)===!1?k=ft.get(A).__webglMultisampledFramebuffer:Array.isArray(re)?k=re[Y]:k=re,I.copy(A.viewport),D.copy(A.scissor),q=A.scissorTest}else I.copy(_t).multiplyScalar(H).floor(),D.copy(Vt).multiplyScalar(H).floor(),q=Bt;if(Y!==0&&(k=Ig),j.bindFramebuffer(P.FRAMEBUFFER,k)&&Z&&j.drawBuffers(A,k),j.viewport(I),j.scissor(D),j.setScissorTest(q),vt){let zt=ft.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,zt.__webglTexture,Y)}else if(Ut){let zt=B;for(let ie=0;ie<A.textures.length;ie++){let re=ft.get(A.textures[ie]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+ie,re.__webglTexture,Y,zt)}}else if(A!==null&&Y!==0){let zt=ft.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,zt.__webglTexture,Y)}S=-1},this.readRenderTargetPixels=function(A,B,Y,Z,k,vt,Ut,Gt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=ft.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ut!==void 0&&(zt=zt[Ut]),zt){j.bindFramebuffer(P.FRAMEBUFFER,zt);try{let ie=A.textures[Gt],re=ie.format,Qt=ie.type;if(!$.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-Z&&Y>=0&&Y<=A.height-k&&(A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Gt),P.readPixels(B,Y,Z,k,Ft.convert(re),Ft.convert(Qt),vt))}finally{let ie=C!==null?ft.get(C).__webglFramebuffer:null;j.bindFramebuffer(P.FRAMEBUFFER,ie)}}},this.readRenderTargetPixelsAsync=async function(A,B,Y,Z,k,vt,Ut,Gt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=ft.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ut!==void 0&&(zt=zt[Ut]),zt)if(B>=0&&B<=A.width-Z&&Y>=0&&Y<=A.height-k){j.bindFramebuffer(P.FRAMEBUFFER,zt);let ie=A.textures[Gt],re=ie.format,Qt=ie.type;if(!$.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,xe),P.bufferData(P.PIXEL_PACK_BUFFER,vt.byteLength,P.STREAM_READ),A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Gt),P.readPixels(B,Y,Z,k,Ft.convert(re),Ft.convert(Qt),0);let Ue=C!==null?ft.get(C).__webglFramebuffer:null;j.bindFramebuffer(P.FRAMEBUFFER,Ue);let Ke=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Wp(P,Ke,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,xe),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,vt),P.deleteBuffer(xe),P.deleteSync(Ke),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,Y=0){let Z=Math.pow(2,-Y),k=Math.floor(A.image.width*Z),vt=Math.floor(A.image.height*Z),Ut=B!==null?B.x:0,Gt=B!==null?B.y:0;wt.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,Y,0,0,Ut,Gt,k,vt),j.unbindTexture()};let Pg=P.createFramebuffer(),Lg=P.createFramebuffer();this.copyTextureToTexture=function(A,B,Y=null,Z=null,k=0,vt=null){vt===null&&(k!==0?(Xo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),vt=k,k=0):vt=0);let Ut,Gt,zt,ie,re,Qt,xe,Ue,Ke,Ve=A.isCompressedTexture?A.mipmaps[vt]:A.image;if(Y!==null)Ut=Y.max.x-Y.min.x,Gt=Y.max.y-Y.min.y,zt=Y.isBox3?Y.max.z-Y.min.z:1,ie=Y.min.x,re=Y.min.y,Qt=Y.isBox3?Y.min.z:0;else{let yi=Math.pow(2,-k);Ut=Math.floor(Ve.width*yi),Gt=Math.floor(Ve.height*yi),A.isDataArrayTexture?zt=Ve.depth:A.isData3DTexture?zt=Math.floor(Ve.depth*yi):zt=1,ie=0,re=0,Qt=0}Z!==null?(xe=Z.x,Ue=Z.y,Ke=Z.z):(xe=0,Ue=0,Ke=0);let Be=Ft.convert(B.format),ee=Ft.convert(B.type),Ye;B.isData3DTexture?(wt.setTexture3D(B,0),Ye=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(wt.setTexture2DArray(B,0),Ye=P.TEXTURE_2D_ARRAY):(wt.setTexture2D(B,0),Ye=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);let Te=P.getParameter(P.UNPACK_ROW_LENGTH),ii=P.getParameter(P.UNPACK_IMAGE_HEIGHT),To=P.getParameter(P.UNPACK_SKIP_PIXELS),si=P.getParameter(P.UNPACK_SKIP_ROWS),$a=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ve.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ve.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ie),P.pixelStorei(P.UNPACK_SKIP_ROWS,re),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Qt);let Ze=A.isDataArrayTexture||A.isData3DTexture,_i=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){let yi=ft.get(A),Dn=ft.get(B),Gn=ft.get(yi.__renderTarget),Hf=ft.get(Dn.__renderTarget);j.bindFramebuffer(P.READ_FRAMEBUFFER,Gn.__webglFramebuffer),j.bindFramebuffer(P.DRAW_FRAMEBUFFER,Hf.__webglFramebuffer);for(let Rr=0;Rr<zt;Rr++)Ze&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ft.get(A).__webglTexture,k,Qt+Rr),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ft.get(B).__webglTexture,vt,Ke+Rr)),P.blitFramebuffer(ie,re,Ut,Gt,xe,Ue,Ut,Gt,P.DEPTH_BUFFER_BIT,P.NEAREST);j.bindFramebuffer(P.READ_FRAMEBUFFER,null),j.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(k!==0||A.isRenderTargetTexture||ft.has(A)){let yi=ft.get(A),Dn=ft.get(B);j.bindFramebuffer(P.READ_FRAMEBUFFER,Pg),j.bindFramebuffer(P.DRAW_FRAMEBUFFER,Lg);for(let Gn=0;Gn<zt;Gn++)Ze?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,yi.__webglTexture,k,Qt+Gn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,yi.__webglTexture,k),_i?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Dn.__webglTexture,vt,Ke+Gn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Dn.__webglTexture,vt),k!==0?P.blitFramebuffer(ie,re,Ut,Gt,xe,Ue,Ut,Gt,P.COLOR_BUFFER_BIT,P.NEAREST):_i?P.copyTexSubImage3D(Ye,vt,xe,Ue,Ke+Gn,ie,re,Ut,Gt):P.copyTexSubImage2D(Ye,vt,xe,Ue,ie,re,Ut,Gt);j.bindFramebuffer(P.READ_FRAMEBUFFER,null),j.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else _i?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(Ye,vt,xe,Ue,Ke,Ut,Gt,zt,Be,ee,Ve.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(Ye,vt,xe,Ue,Ke,Ut,Gt,zt,Be,Ve.data):P.texSubImage3D(Ye,vt,xe,Ue,Ke,Ut,Gt,zt,Be,ee,Ve):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,vt,xe,Ue,Ut,Gt,Be,ee,Ve.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,vt,xe,Ue,Ve.width,Ve.height,Be,Ve.data):P.texSubImage2D(P.TEXTURE_2D,vt,xe,Ue,Ut,Gt,Be,ee,Ve);P.pixelStorei(P.UNPACK_ROW_LENGTH,Te),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ii),P.pixelStorei(P.UNPACK_SKIP_PIXELS,To),P.pixelStorei(P.UNPACK_SKIP_ROWS,si),P.pixelStorei(P.UNPACK_SKIP_IMAGES,$a),vt===0&&B.generateMipmaps&&P.generateMipmap(Ye),j.unbindTexture()},this.initRenderTarget=function(A){ft.get(A).__webglFramebuffer===void 0&&wt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?wt.setTextureCube(A,0):A.isData3DTexture?wt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?wt.setTexture2DArray(A,0):wt.setTexture2D(A,0),j.unbindTexture()},this.resetState=function(){w=0,E=0,C=null,j.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}};var Xl=new U;function Ri(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Xl.copy(t),Xl[i]=0,Xl.normalize();let l=.5*o/(o+a),h=1-Xl.angleTo(n)/c;return Math.sign(Xl[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Uu=class n extends Ei{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new U,l=new U,h=new U(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,g=u.length/6,x=new U,m=.5/o;for(let f=0,v=0;f<u.length;f+=3,v+=2)switch(c.fromArray(u,f),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[f+0]=h.x*Math.sign(c.x)+l.x*r,u[f+1]=h.y*Math.sign(c.y)+l.y*r,u[f+2]=h.z*Math.sign(c.z)+l.z*r,d[f+0]=l.x,d[f+1]=l.y,d[f+2]=l.z,Math.floor(f/g)){case 0:x.set(1,0,0),p[v+0]=Ri(x,l,"z","y",r,i),p[v+1]=1-Ri(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),p[v+0]=1-Ri(x,l,"z","y",r,i),p[v+1]=1-Ri(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),p[v+0]=1-Ri(x,l,"x","z",r,t),p[v+1]=Ri(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),p[v+0]=1-Ri(x,l,"x","z",r,t),p[v+1]=1-Ri(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),p[v+0]=1-Ri(x,l,"x","y",r,t),p[v+1]=1-Ri(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),p[v+0]=Ri(x,l,"x","y",r,t),p[v+1]=1-Ri(x,l,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var Nu=class extends Wi{constructor(){super();let t=new Ei;t.deleteAttribute("uv");let e=new Ds({side:Sn}),i=new Ds,s=new rs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ke(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new bl(t,i,6),a=new en;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new ke(t,ga(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new ke(t,ga(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new ke(t,ga(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new ke(t,ga(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new ke(t,ga(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let p=new ke(t,ga(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function ga(n){return new Nl({color:0,emissive:16777215,emissiveIntensity:n})}function Rm(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Re,l=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=n[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Cm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let x=0;x<o[h].length;++x)p.push(o[h][x][d]);let g=Cm(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Cm(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new qe(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,p=h.count;d<p;d++)for(let g=0;g<e;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Fu=class extends ke{constructor(t,e,i=!1,s=!1,r=1e4){let o=new Re;super(o,e),this.isMarchingCubes=!0;let a=this,c=new Float32Array(36),l=new Float32Array(36),h=new Float32Array(36);this.enableUvs=i,this.enableColors=s,this.init=function(v){this.resolution=v,this.isolation=80,this.size=v,this.size2=this.size*this.size,this.size3=this.size2*this.size,this.halfsize=this.size/2,this.delta=2/this.size,this.yd=this.size,this.zd=this.size2,this.field=new Float32Array(this.size3),this.normal_cache=new Float32Array(this.size3*3),this.palette=new Float32Array(this.size3*3),this.count=0;let _=r*3;this.positionArray=new Float32Array(_*3);let y=new qe(this.positionArray,3);y.setUsage(as),o.setAttribute("position",y),this.normalArray=new Float32Array(_*3);let M=new qe(this.normalArray,3);if(M.setUsage(as),o.setAttribute("normal",M),this.enableUvs){this.uvArray=new Float32Array(_*2);let w=new qe(this.uvArray,2);w.setUsage(as),o.setAttribute("uv",w)}if(this.enableColors){this.colorArray=new Float32Array(_*3);let w=new qe(this.colorArray,3);w.setUsage(as),o.setAttribute("color",w)}o.boundingSphere=new wi(new U,1)};function u(v,_,y){return v+(_-v)*y}function d(v,_,y,M,w,E,C,S,b,I){let D=(y-C)/(S-C),q=a.normal_cache;c[_+0]=M+D*a.delta,c[_+1]=w,c[_+2]=E,l[_+0]=u(q[v+0],q[v+3],D),l[_+1]=u(q[v+1],q[v+4],D),l[_+2]=u(q[v+2],q[v+5],D),h[_+0]=u(a.palette[b*3+0],a.palette[I*3+0],D),h[_+1]=u(a.palette[b*3+1],a.palette[I*3+1],D),h[_+2]=u(a.palette[b*3+2],a.palette[I*3+2],D)}function p(v,_,y,M,w,E,C,S,b,I){let D=(y-C)/(S-C),q=a.normal_cache;c[_+0]=M,c[_+1]=w+D*a.delta,c[_+2]=E;let O=v+a.yd*3;l[_+0]=u(q[v+0],q[O+0],D),l[_+1]=u(q[v+1],q[O+1],D),l[_+2]=u(q[v+2],q[O+2],D),h[_+0]=u(a.palette[b*3+0],a.palette[I*3+0],D),h[_+1]=u(a.palette[b*3+1],a.palette[I*3+1],D),h[_+2]=u(a.palette[b*3+2],a.palette[I*3+2],D)}function g(v,_,y,M,w,E,C,S,b,I){let D=(y-C)/(S-C),q=a.normal_cache;c[_+0]=M,c[_+1]=w,c[_+2]=E+D*a.delta;let O=v+a.zd*3;l[_+0]=u(q[v+0],q[O+0],D),l[_+1]=u(q[v+1],q[O+1],D),l[_+2]=u(q[v+2],q[O+2],D),h[_+0]=u(a.palette[b*3+0],a.palette[I*3+0],D),h[_+1]=u(a.palette[b*3+1],a.palette[I*3+1],D),h[_+2]=u(a.palette[b*3+2],a.palette[I*3+2],D)}function x(v){let _=v*3;a.normal_cache[_]===0&&(a.normal_cache[_+0]=a.field[v-1]-a.field[v+1],a.normal_cache[_+1]=a.field[v-a.yd]-a.field[v+a.yd],a.normal_cache[_+2]=a.field[v-a.zd]-a.field[v+a.zd])}function m(v,_,y,M,w){let E=M+1,C=M+a.yd,S=M+a.zd,b=E+a.yd,I=E+a.zd,D=M+a.yd+a.zd,q=E+a.yd+a.zd,O=0,V=a.field[M],G=a.field[E],it=a.field[C],H=a.field[b],lt=a.field[S],pt=a.field[I],_t=a.field[D],Vt=a.field[q];V<w&&(O|=1),G<w&&(O|=2),it<w&&(O|=8),H<w&&(O|=4),lt<w&&(O|=16),pt<w&&(O|=32),_t<w&&(O|=128),Vt<w&&(O|=64);let Bt=_y[O];if(Bt===0)return 0;let he=a.delta,ne=v+he,Q=_+he,at=y+he;Bt&1&&(x(M),x(E),d(M*3,0,w,v,_,y,V,G,M,E)),Bt&2&&(x(E),x(b),p(E*3,3,w,ne,_,y,G,H,E,b)),Bt&4&&(x(C),x(b),d(C*3,6,w,v,Q,y,it,H,C,b)),Bt&8&&(x(M),x(C),p(M*3,9,w,v,_,y,V,it,M,C)),Bt&16&&(x(S),x(I),d(S*3,12,w,v,_,at,lt,pt,S,I)),Bt&32&&(x(I),x(q),p(I*3,15,w,ne,_,at,pt,Vt,I,q)),Bt&64&&(x(D),x(q),d(D*3,18,w,v,Q,at,_t,Vt,D,q)),Bt&128&&(x(S),x(D),p(S*3,21,w,v,_,at,lt,_t,S,D)),Bt&256&&(x(M),x(S),g(M*3,24,w,v,_,y,V,lt,M,S)),Bt&512&&(x(E),x(I),g(E*3,27,w,ne,_,y,G,pt,E,I)),Bt&1024&&(x(b),x(q),g(b*3,30,w,ne,Q,y,H,Vt,b,q)),Bt&2048&&(x(C),x(D),g(C*3,33,w,v,Q,y,it,_t,C,D)),O<<=4;let z,ut,ot,Ct=0,jt=0;for(;qu[O+jt]!=-1;)z=O+jt,ut=z+1,ot=z+2,f(c,l,h,3*qu[z],3*qu[ut],3*qu[ot]),jt+=3,Ct++;return Ct}function f(v,_,y,M,w,E){let C=a.count*3;if(a.positionArray[C+0]=v[M],a.positionArray[C+1]=v[M+1],a.positionArray[C+2]=v[M+2],a.positionArray[C+3]=v[w],a.positionArray[C+4]=v[w+1],a.positionArray[C+5]=v[w+2],a.positionArray[C+6]=v[E],a.positionArray[C+7]=v[E+1],a.positionArray[C+8]=v[E+2],a.material.flatShading===!0){let S=(_[M+0]+_[w+0]+_[E+0])/3,b=(_[M+1]+_[w+1]+_[E+1])/3,I=(_[M+2]+_[w+2]+_[E+2])/3;a.normalArray[C+0]=S,a.normalArray[C+1]=b,a.normalArray[C+2]=I,a.normalArray[C+3]=S,a.normalArray[C+4]=b,a.normalArray[C+5]=I,a.normalArray[C+6]=S,a.normalArray[C+7]=b,a.normalArray[C+8]=I}else a.normalArray[C+0]=_[M+0],a.normalArray[C+1]=_[M+1],a.normalArray[C+2]=_[M+2],a.normalArray[C+3]=_[w+0],a.normalArray[C+4]=_[w+1],a.normalArray[C+5]=_[w+2],a.normalArray[C+6]=_[E+0],a.normalArray[C+7]=_[E+1],a.normalArray[C+8]=_[E+2];if(a.enableUvs){let S=a.count*2;a.uvArray[S+0]=v[M+0],a.uvArray[S+1]=v[M+2],a.uvArray[S+2]=v[w+0],a.uvArray[S+3]=v[w+2],a.uvArray[S+4]=v[E+0],a.uvArray[S+5]=v[E+2]}a.enableColors&&(a.colorArray[C+0]=y[M+0],a.colorArray[C+1]=y[M+1],a.colorArray[C+2]=y[M+2],a.colorArray[C+3]=y[w+0],a.colorArray[C+4]=y[w+1],a.colorArray[C+5]=y[w+2],a.colorArray[C+6]=y[E+0],a.colorArray[C+7]=y[E+1],a.colorArray[C+8]=y[E+2]),a.count+=3}this.addBall=function(v,_,y,M,w,E){let C=Math.sign(M);M=Math.abs(M);let S=E!=null,b=new Wt(v,_,y);if(S)try{b=E instanceof Wt?E:Array.isArray(E)?new Wt(Math.min(Math.abs(E[0]),1),Math.min(Math.abs(E[1]),1),Math.min(Math.abs(E[2]),1)):new Wt(E)}catch{b=new Wt(v,_,y)}let I=this.size*Math.sqrt(M/w),D=y*this.size,q=_*this.size,O=v*this.size,V=Math.floor(D-I);V<1&&(V=1);let G=Math.floor(D+I);G>this.size-1&&(G=this.size-1);let it=Math.floor(q-I);it<1&&(it=1);let H=Math.floor(q+I);H>this.size-1&&(H=this.size-1);let lt=Math.floor(O-I);lt<1&&(lt=1);let pt=Math.floor(O+I);pt>this.size-1&&(pt=this.size-1);let _t,Vt,Bt,he,ne,Q,at,z,ut,ot,Ct;for(Bt=V;Bt<G;Bt++)for(ne=this.size2*Bt,z=Bt/this.size-y,ut=z*z,Vt=it;Vt<H;Vt++)for(he=ne+this.size*Vt,at=Vt/this.size-_,ot=at*at,_t=lt;_t<pt;_t++)if(Q=_t/this.size-v,Ct=M/(1e-6+Q*Q+ot+ut)-w,Ct>0){this.field[he+_t]+=Ct*C;let jt=Math.sqrt((_t-O)*(_t-O)+(Vt-q)*(Vt-q)+(Bt-D)*(Bt-D))/I,P=1-jt*jt*jt*(jt*(jt*6-15)+10);this.palette[(he+_t)*3+0]+=b.r*P,this.palette[(he+_t)*3+1]+=b.g*P,this.palette[(he+_t)*3+2]+=b.b*P}},this.addPlaneX=function(v,_){let y=this.size,M=this.yd,w=this.zd,E=this.field,C,S,b,I,D,q,O,V=y*Math.sqrt(v/_);for(V>y&&(V=y),C=0;C<V;C++)if(q=C/y,I=q*q,D=v/(1e-4+I)-_,D>0)for(S=0;S<y;S++)for(O=C+S*M,b=0;b<y;b++)E[w*b+O]+=D},this.addPlaneY=function(v,_){let y=this.size,M=this.yd,w=this.zd,E=this.field,C,S,b,I,D,q,O,V,G=y*Math.sqrt(v/_);for(G>y&&(G=y),S=0;S<G;S++)if(q=S/y,I=q*q,D=v/(1e-4+I)-_,D>0)for(O=S*M,C=0;C<y;C++)for(V=O+C,b=0;b<y;b++)E[w*b+V]+=D},this.addPlaneZ=function(v,_){let y=this.size,M=this.yd,w=this.zd,E=this.field,C,S,b,I,D,q,O,V,G=y*Math.sqrt(v/_);for(G>y&&(G=y),b=0;b<G;b++)if(q=b/y,I=q*q,D=v/(1e-4+I)-_,D>0)for(O=w*b,S=0;S<y;S++)for(V=O+S*M,C=0;C<y;C++)E[V+C]+=D},this.setCell=function(v,_,y,M){let w=this.size2*y+this.size*_+v;this.field[w]=M},this.getCell=function(v,_,y){let M=this.size2*y+this.size*_+v;return this.field[M]},this.blur=function(v=1){let _=this.field,y=_.slice(),M=this.size,w=this.size2;for(let E=0;E<M;E++)for(let C=0;C<M;C++)for(let S=0;S<M;S++){let b=w*S+M*C+E,I=y[b],D=1;for(let q=-1;q<=1;q+=2){let O=q+E;if(!(O<0||O>=M))for(let V=-1;V<=1;V+=2){let G=V+C;if(!(G<0||G>=M))for(let it=-1;it<=1;it+=2){let H=it+S;if(H<0||H>=M)continue;let lt=w*H+M*G+O,pt=y[lt];D++,I+=v*(pt-I)/D}}}_[b]=I}},this.reset=function(){for(let v=0;v<this.size3;v++)this.normal_cache[v*3]=0,this.field[v]=0,this.palette[v*3]=this.palette[v*3+1]=this.palette[v*3+2]=0},this.update=function(){this.count=0;let v=this.size-2;for(let _=1;_<v;_++){let y=this.size2*_,M=(_-this.halfsize)/this.halfsize;for(let w=1;w<v;w++){let E=y+this.size*w,C=(w-this.halfsize)/this.halfsize;for(let S=1;S<v;S++){let b=(S-this.halfsize)/this.halfsize,I=E+S;m(b,C,M,I,this.isolation)}}}this.geometry.setDrawRange(0,this.count),o.getAttribute("position").needsUpdate=!0,o.getAttribute("normal").needsUpdate=!0,this.enableUvs&&(o.getAttribute("uv").needsUpdate=!0),this.enableColors&&(o.getAttribute("color").needsUpdate=!0),this.count/3>r&&console.warn("THREE.MarchingCubes: Geometry buffers too small for rendering. Please create an instance with a higher poly count.")},this.init(t)}},_y=new Int32Array([0,265,515,778,1030,1295,1541,1804,2060,2309,2575,2822,3082,3331,3593,3840,400,153,915,666,1430,1183,1941,1692,2460,2197,2975,2710,3482,3219,3993,3728,560,825,51,314,1590,1855,1077,1340,2620,2869,2111,2358,3642,3891,3129,3376,928,681,419,170,1958,1711,1445,1196,2988,2725,2479,2214,4010,3747,3497,3232,1120,1385,1635,1898,102,367,613,876,3180,3429,3695,3942,2154,2403,2665,2912,1520,1273,2035,1786,502,255,1013,764,3580,3317,4095,3830,2554,2291,3065,2800,1616,1881,1107,1370,598,863,85,348,3676,3925,3167,3414,2650,2899,2137,2384,1984,1737,1475,1226,966,719,453,204,4044,3781,3535,3270,3018,2755,2505,2240,2240,2505,2755,3018,3270,3535,3781,4044,204,453,719,966,1226,1475,1737,1984,2384,2137,2899,2650,3414,3167,3925,3676,348,85,863,598,1370,1107,1881,1616,2800,3065,2291,2554,3830,4095,3317,3580,764,1013,255,502,1786,2035,1273,1520,2912,2665,2403,2154,3942,3695,3429,3180,876,613,367,102,1898,1635,1385,1120,3232,3497,3747,4010,2214,2479,2725,2988,1196,1445,1711,1958,170,419,681,928,3376,3129,3891,3642,2358,2111,2869,2620,1340,1077,1855,1590,314,51,825,560,3728,3993,3219,3482,2710,2975,2197,2460,1692,1941,1183,1430,666,915,153,400,3840,3593,3331,3082,2822,2575,2309,2060,1804,1541,1295,1030,778,515,265,0]),qu=new Int32Array([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,9,8,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,2,10,0,2,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,8,3,2,10,8,10,9,8,-1,-1,-1,-1,-1,-1,-1,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,8,11,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,11,2,1,9,11,9,8,11,-1,-1,-1,-1,-1,-1,-1,3,10,1,11,10,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,10,1,0,8,10,8,11,10,-1,-1,-1,-1,-1,-1,-1,3,9,0,3,11,9,11,10,9,-1,-1,-1,-1,-1,-1,-1,9,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,7,3,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,1,9,4,7,1,7,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,4,7,3,0,4,1,2,10,-1,-1,-1,-1,-1,-1,-1,9,2,10,9,0,2,8,4,7,-1,-1,-1,-1,-1,-1,-1,2,10,9,2,9,7,2,7,3,7,9,4,-1,-1,-1,-1,8,4,7,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,4,7,11,2,4,2,0,4,-1,-1,-1,-1,-1,-1,-1,9,0,1,8,4,7,2,3,11,-1,-1,-1,-1,-1,-1,-1,4,7,11,9,4,11,9,11,2,9,2,1,-1,-1,-1,-1,3,10,1,3,11,10,7,8,4,-1,-1,-1,-1,-1,-1,-1,1,11,10,1,4,11,1,0,4,7,11,4,-1,-1,-1,-1,4,7,8,9,0,11,9,11,10,11,0,3,-1,-1,-1,-1,4,7,11,4,11,9,9,11,10,-1,-1,-1,-1,-1,-1,-1,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,5,4,1,5,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,5,4,8,3,5,3,1,5,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,10,4,9,5,-1,-1,-1,-1,-1,-1,-1,5,2,10,5,4,2,4,0,2,-1,-1,-1,-1,-1,-1,-1,2,10,5,3,2,5,3,5,4,3,4,8,-1,-1,-1,-1,9,5,4,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,0,8,11,4,9,5,-1,-1,-1,-1,-1,-1,-1,0,5,4,0,1,5,2,3,11,-1,-1,-1,-1,-1,-1,-1,2,1,5,2,5,8,2,8,11,4,8,5,-1,-1,-1,-1,10,3,11,10,1,3,9,5,4,-1,-1,-1,-1,-1,-1,-1,4,9,5,0,8,1,8,10,1,8,11,10,-1,-1,-1,-1,5,4,0,5,0,11,5,11,10,11,0,3,-1,-1,-1,-1,5,4,8,5,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,9,7,8,5,7,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,3,0,9,5,3,5,7,3,-1,-1,-1,-1,-1,-1,-1,0,7,8,0,1,7,1,5,7,-1,-1,-1,-1,-1,-1,-1,1,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,7,8,9,5,7,10,1,2,-1,-1,-1,-1,-1,-1,-1,10,1,2,9,5,0,5,3,0,5,7,3,-1,-1,-1,-1,8,0,2,8,2,5,8,5,7,10,5,2,-1,-1,-1,-1,2,10,5,2,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,7,9,5,7,8,9,3,11,2,-1,-1,-1,-1,-1,-1,-1,9,5,7,9,7,2,9,2,0,2,7,11,-1,-1,-1,-1,2,3,11,0,1,8,1,7,8,1,5,7,-1,-1,-1,-1,11,2,1,11,1,7,7,1,5,-1,-1,-1,-1,-1,-1,-1,9,5,8,8,5,7,10,1,3,10,3,11,-1,-1,-1,-1,5,7,0,5,0,9,7,11,0,1,0,10,11,10,0,-1,11,10,0,11,0,3,10,5,0,8,0,7,5,7,0,-1,11,10,5,7,11,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,0,1,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,1,9,8,5,10,6,-1,-1,-1,-1,-1,-1,-1,1,6,5,2,6,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,6,5,1,2,6,3,0,8,-1,-1,-1,-1,-1,-1,-1,9,6,5,9,0,6,0,2,6,-1,-1,-1,-1,-1,-1,-1,5,9,8,5,8,2,5,2,6,3,2,8,-1,-1,-1,-1,2,3,11,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,0,8,11,2,0,10,6,5,-1,-1,-1,-1,-1,-1,-1,0,1,9,2,3,11,5,10,6,-1,-1,-1,-1,-1,-1,-1,5,10,6,1,9,2,9,11,2,9,8,11,-1,-1,-1,-1,6,3,11,6,5,3,5,1,3,-1,-1,-1,-1,-1,-1,-1,0,8,11,0,11,5,0,5,1,5,11,6,-1,-1,-1,-1,3,11,6,0,3,6,0,6,5,0,5,9,-1,-1,-1,-1,6,5,9,6,9,11,11,9,8,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,4,7,3,6,5,10,-1,-1,-1,-1,-1,-1,-1,1,9,0,5,10,6,8,4,7,-1,-1,-1,-1,-1,-1,-1,10,6,5,1,9,7,1,7,3,7,9,4,-1,-1,-1,-1,6,1,2,6,5,1,4,7,8,-1,-1,-1,-1,-1,-1,-1,1,2,5,5,2,6,3,0,4,3,4,7,-1,-1,-1,-1,8,4,7,9,0,5,0,6,5,0,2,6,-1,-1,-1,-1,7,3,9,7,9,4,3,2,9,5,9,6,2,6,9,-1,3,11,2,7,8,4,10,6,5,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,2,4,2,0,2,7,11,-1,-1,-1,-1,0,1,9,4,7,8,2,3,11,5,10,6,-1,-1,-1,-1,9,2,1,9,11,2,9,4,11,7,11,4,5,10,6,-1,8,4,7,3,11,5,3,5,1,5,11,6,-1,-1,-1,-1,5,1,11,5,11,6,1,0,11,7,11,4,0,4,11,-1,0,5,9,0,6,5,0,3,6,11,6,3,8,4,7,-1,6,5,9,6,9,11,4,7,9,7,11,9,-1,-1,-1,-1,10,4,9,6,4,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,10,6,4,9,10,0,8,3,-1,-1,-1,-1,-1,-1,-1,10,0,1,10,6,0,6,4,0,-1,-1,-1,-1,-1,-1,-1,8,3,1,8,1,6,8,6,4,6,1,10,-1,-1,-1,-1,1,4,9,1,2,4,2,6,4,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,9,2,4,9,2,6,4,-1,-1,-1,-1,0,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,3,2,8,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,10,4,9,10,6,4,11,2,3,-1,-1,-1,-1,-1,-1,-1,0,8,2,2,8,11,4,9,10,4,10,6,-1,-1,-1,-1,3,11,2,0,1,6,0,6,4,6,1,10,-1,-1,-1,-1,6,4,1,6,1,10,4,8,1,2,1,11,8,11,1,-1,9,6,4,9,3,6,9,1,3,11,6,3,-1,-1,-1,-1,8,11,1,8,1,0,11,6,1,9,1,4,6,4,1,-1,3,11,6,3,6,0,0,6,4,-1,-1,-1,-1,-1,-1,-1,6,4,8,11,6,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,10,6,7,8,10,8,9,10,-1,-1,-1,-1,-1,-1,-1,0,7,3,0,10,7,0,9,10,6,7,10,-1,-1,-1,-1,10,6,7,1,10,7,1,7,8,1,8,0,-1,-1,-1,-1,10,6,7,10,7,1,1,7,3,-1,-1,-1,-1,-1,-1,-1,1,2,6,1,6,8,1,8,9,8,6,7,-1,-1,-1,-1,2,6,9,2,9,1,6,7,9,0,9,3,7,3,9,-1,7,8,0,7,0,6,6,0,2,-1,-1,-1,-1,-1,-1,-1,7,3,2,6,7,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,11,10,6,8,10,8,9,8,6,7,-1,-1,-1,-1,2,0,7,2,7,11,0,9,7,6,7,10,9,10,7,-1,1,8,0,1,7,8,1,10,7,6,7,10,2,3,11,-1,11,2,1,11,1,7,10,6,1,6,7,1,-1,-1,-1,-1,8,9,6,8,6,7,9,1,6,11,6,3,1,3,6,-1,0,9,1,11,6,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,8,0,7,0,6,3,11,0,11,6,0,-1,-1,-1,-1,7,11,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,1,9,8,3,1,11,7,6,-1,-1,-1,-1,-1,-1,-1,10,1,2,6,11,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,8,6,11,7,-1,-1,-1,-1,-1,-1,-1,2,9,0,2,10,9,6,11,7,-1,-1,-1,-1,-1,-1,-1,6,11,7,2,10,3,10,8,3,10,9,8,-1,-1,-1,-1,7,2,3,6,2,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,0,8,7,6,0,6,2,0,-1,-1,-1,-1,-1,-1,-1,2,7,6,2,3,7,0,1,9,-1,-1,-1,-1,-1,-1,-1,1,6,2,1,8,6,1,9,8,8,7,6,-1,-1,-1,-1,10,7,6,10,1,7,1,3,7,-1,-1,-1,-1,-1,-1,-1,10,7,6,1,7,10,1,8,7,1,0,8,-1,-1,-1,-1,0,3,7,0,7,10,0,10,9,6,10,7,-1,-1,-1,-1,7,6,10,7,10,8,8,10,9,-1,-1,-1,-1,-1,-1,-1,6,8,4,11,8,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,6,11,3,0,6,0,4,6,-1,-1,-1,-1,-1,-1,-1,8,6,11,8,4,6,9,0,1,-1,-1,-1,-1,-1,-1,-1,9,4,6,9,6,3,9,3,1,11,3,6,-1,-1,-1,-1,6,8,4,6,11,8,2,10,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,11,0,6,11,0,4,6,-1,-1,-1,-1,4,11,8,4,6,11,0,2,9,2,10,9,-1,-1,-1,-1,10,9,3,10,3,2,9,4,3,11,3,6,4,6,3,-1,8,2,3,8,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,0,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,4,2,4,6,4,3,8,-1,-1,-1,-1,1,9,4,1,4,2,2,4,6,-1,-1,-1,-1,-1,-1,-1,8,1,3,8,6,1,8,4,6,6,10,1,-1,-1,-1,-1,10,1,0,10,0,6,6,0,4,-1,-1,-1,-1,-1,-1,-1,4,6,3,4,3,8,6,10,3,0,3,9,10,9,3,-1,10,9,4,6,10,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,5,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,5,11,7,6,-1,-1,-1,-1,-1,-1,-1,5,0,1,5,4,0,7,6,11,-1,-1,-1,-1,-1,-1,-1,11,7,6,8,3,4,3,5,4,3,1,5,-1,-1,-1,-1,9,5,4,10,1,2,7,6,11,-1,-1,-1,-1,-1,-1,-1,6,11,7,1,2,10,0,8,3,4,9,5,-1,-1,-1,-1,7,6,11,5,4,10,4,2,10,4,0,2,-1,-1,-1,-1,3,4,8,3,5,4,3,2,5,10,5,2,11,7,6,-1,7,2,3,7,6,2,5,4,9,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,6,0,6,2,6,8,7,-1,-1,-1,-1,3,6,2,3,7,6,1,5,0,5,4,0,-1,-1,-1,-1,6,2,8,6,8,7,2,1,8,4,8,5,1,5,8,-1,9,5,4,10,1,6,1,7,6,1,3,7,-1,-1,-1,-1,1,6,10,1,7,6,1,0,7,8,7,0,9,5,4,-1,4,0,10,4,10,5,0,3,10,6,10,7,3,7,10,-1,7,6,10,7,10,8,5,4,10,4,8,10,-1,-1,-1,-1,6,9,5,6,11,9,11,8,9,-1,-1,-1,-1,-1,-1,-1,3,6,11,0,6,3,0,5,6,0,9,5,-1,-1,-1,-1,0,11,8,0,5,11,0,1,5,5,6,11,-1,-1,-1,-1,6,11,3,6,3,5,5,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,11,9,11,8,11,5,6,-1,-1,-1,-1,0,11,3,0,6,11,0,9,6,5,6,9,1,2,10,-1,11,8,5,11,5,6,8,0,5,10,5,2,0,2,5,-1,6,11,3,6,3,5,2,10,3,10,5,3,-1,-1,-1,-1,5,8,9,5,2,8,5,6,2,3,8,2,-1,-1,-1,-1,9,5,6,9,6,0,0,6,2,-1,-1,-1,-1,-1,-1,-1,1,5,8,1,8,0,5,6,8,3,8,2,6,2,8,-1,1,5,6,2,1,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,6,1,6,10,3,8,6,5,6,9,8,9,6,-1,10,1,0,10,0,6,9,5,0,5,6,0,-1,-1,-1,-1,0,3,8,5,6,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,5,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,7,5,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,11,7,5,8,3,0,-1,-1,-1,-1,-1,-1,-1,5,11,7,5,10,11,1,9,0,-1,-1,-1,-1,-1,-1,-1,10,7,5,10,11,7,9,8,1,8,3,1,-1,-1,-1,-1,11,1,2,11,7,1,7,5,1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,7,1,7,5,7,2,11,-1,-1,-1,-1,9,7,5,9,2,7,9,0,2,2,11,7,-1,-1,-1,-1,7,5,2,7,2,11,5,9,2,3,2,8,9,8,2,-1,2,5,10,2,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,8,2,0,8,5,2,8,7,5,10,2,5,-1,-1,-1,-1,9,0,1,5,10,3,5,3,7,3,10,2,-1,-1,-1,-1,9,8,2,9,2,1,8,7,2,10,2,5,7,5,2,-1,1,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,7,0,7,1,1,7,5,-1,-1,-1,-1,-1,-1,-1,9,0,3,9,3,5,5,3,7,-1,-1,-1,-1,-1,-1,-1,9,8,7,5,9,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5,8,4,5,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,5,0,4,5,11,0,5,10,11,11,3,0,-1,-1,-1,-1,0,1,9,8,4,10,8,10,11,10,4,5,-1,-1,-1,-1,10,11,4,10,4,5,11,3,4,9,4,1,3,1,4,-1,2,5,1,2,8,5,2,11,8,4,5,8,-1,-1,-1,-1,0,4,11,0,11,3,4,5,11,2,11,1,5,1,11,-1,0,2,5,0,5,9,2,11,5,4,5,8,11,8,5,-1,9,4,5,2,11,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,5,10,3,5,2,3,4,5,3,8,4,-1,-1,-1,-1,5,10,2,5,2,4,4,2,0,-1,-1,-1,-1,-1,-1,-1,3,10,2,3,5,10,3,8,5,4,5,8,0,1,9,-1,5,10,2,5,2,4,1,9,2,9,4,2,-1,-1,-1,-1,8,4,5,8,5,3,3,5,1,-1,-1,-1,-1,-1,-1,-1,0,4,5,1,0,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,4,5,8,5,3,9,0,5,0,3,5,-1,-1,-1,-1,9,4,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,11,7,4,9,11,9,10,11,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,7,9,11,7,9,10,11,-1,-1,-1,-1,1,10,11,1,11,4,1,4,0,7,4,11,-1,-1,-1,-1,3,1,4,3,4,8,1,10,4,7,4,11,10,11,4,-1,4,11,7,9,11,4,9,2,11,9,1,2,-1,-1,-1,-1,9,7,4,9,11,7,9,1,11,2,11,1,0,8,3,-1,11,7,4,11,4,2,2,4,0,-1,-1,-1,-1,-1,-1,-1,11,7,4,11,4,2,8,3,4,3,2,4,-1,-1,-1,-1,2,9,10,2,7,9,2,3,7,7,4,9,-1,-1,-1,-1,9,10,7,9,7,4,10,2,7,8,7,0,2,0,7,-1,3,7,10,3,10,2,7,4,10,1,10,0,4,0,10,-1,1,10,2,8,7,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,7,1,3,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,0,8,1,8,7,1,-1,-1,-1,-1,4,0,3,7,4,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,8,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,11,9,10,-1,-1,-1,-1,-1,-1,-1,0,1,10,0,10,8,8,10,11,-1,-1,-1,-1,-1,-1,-1,3,1,10,11,3,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,11,1,11,9,9,11,8,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,1,2,9,2,11,9,-1,-1,-1,-1,0,2,11,8,0,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,2,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,10,8,9,-1,-1,-1,-1,-1,-1,-1,9,10,2,0,9,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,0,1,8,1,10,8,-1,-1,-1,-1,1,10,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,8,9,1,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,9,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,3,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]);var Ou=class extends Wr{constructor(t){super(t)}load(t,e,i,s){let r=this,o=new Fl(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(a){let c=r.parse(JSON.parse(a));e&&e(c)},i,s)}parse(t){return new g0(t)}},g0=class{constructor(t){this.isFont=!0,this.type="Font",this.data=t}generateShapes(t,e=100){let i=[],s=yy(t,e,this.data);for(let r=0,o=s.length;r<o;r++)i.push(...s[r].toShapes());return i}};function yy(n,t,e){let i=Array.from(n),s=t/e.resolution,r=(e.boundingBox.yMax-e.boundingBox.yMin+e.underlineThickness)*s,o=[],a=0,c=0;for(let l=0;l<i.length;l++){let h=i[l];if(h===`
`)a=0,c-=r;else{let u=vy(h,s,a,c,e);a+=u.offsetX,o.push(u.path)}}return o}function vy(n,t,e,i,s){let r=s.glyphs[n]||s.glyphs["?"];if(!r){console.error('THREE.Font: character "'+n+'" does not exists in font family '+s.familyName+".");return}let o=new Ol,a,c,l,h,u,d,p,g;if(r.o){let x=r._cachedOutline||(r._cachedOutline=r.o.split(" "));for(let m=0,f=x.length;m<f;)switch(x[m++]){case"m":a=x[m++]*t+e,c=x[m++]*t+i,o.moveTo(a,c);break;case"l":a=x[m++]*t+e,c=x[m++]*t+i,o.lineTo(a,c);break;case"q":l=x[m++]*t+e,h=x[m++]*t+i,u=x[m++]*t+e,d=x[m++]*t+i,o.quadraticCurveTo(u,d,l,h);break;case"b":l=x[m++]*t+e,h=x[m++]*t+i,u=x[m++]*t+e,d=x[m++]*t+i,p=x[m++]*t+e,g=x[m++]*t+i,o.bezierCurveTo(u,d,p,g,l,h);break}}return{offsetX:r.ha*t,path:o}}var Im={glyphs:{\u03BF:{x_min:0,x_max:764,ha:863,o:"m 380 -25 q 105 87 211 -25 q 0 372 0 200 q 104 660 0 545 q 380 775 209 775 q 658 659 552 775 q 764 372 764 544 q 658 87 764 200 q 380 -25 552 -25 m 379 142 q 515 216 466 142 q 557 373 557 280 q 515 530 557 465 q 379 607 466 607 q 245 530 294 607 q 204 373 204 465 q 245 218 204 283 q 379 142 294 142 "},S:{x_min:0,x_max:826,ha:915,o:"m 826 306 q 701 55 826 148 q 423 -29 587 -29 q 138 60 255 -29 q 0 318 13 154 l 208 318 q 288 192 216 238 q 437 152 352 152 q 559 181 506 152 q 623 282 623 217 q 466 411 623 372 q 176 487 197 478 q 18 719 18 557 q 136 958 18 869 q 399 1040 244 1040 q 670 956 561 1040 q 791 713 791 864 l 591 713 q 526 826 583 786 q 393 866 469 866 q 277 838 326 866 q 218 742 218 804 q 374 617 218 655 q 667 542 646 552 q 826 306 826 471 "},"\xA6":{x_min:0,x_max:143,ha:240,o:"m 143 462 l 0 462 l 0 984 l 143 984 l 143 462 m 143 -242 l 0 -242 l 0 280 l 143 280 l 143 -242 "},"/":{x_min:196.109375,x_max:632.5625,ha:828,o:"m 632 1040 l 289 -128 l 196 -128 l 538 1040 l 632 1040 "},\u03A4:{x_min:-.609375,x_max:808,ha:878,o:"m 808 831 l 508 831 l 508 0 l 298 0 l 298 831 l 0 831 l 0 1013 l 808 1013 l 808 831 "},y:{x_min:0,x_max:738.890625,ha:828,o:"m 738 749 l 444 -107 q 361 -238 413 -199 q 213 -277 308 -277 q 156 -275 176 -277 q 120 -271 131 -271 l 120 -110 q 147 -113 134 -111 q 179 -116 161 -116 q 247 -91 226 -116 q 269 -17 269 -67 q 206 173 269 -4 q 84 515 162 301 q 0 749 41 632 l 218 749 l 376 207 l 529 749 l 738 749 "},\u03A0:{x_min:0,x_max:809,ha:922,o:"m 809 0 l 598 0 l 598 836 l 208 836 l 208 0 l 0 0 l 0 1012 l 809 1012 l 809 0 "},\u0390:{x_min:-162,x_max:364,ha:364,o:"m 364 810 l 235 810 l 235 952 l 364 952 l 364 810 m 301 1064 l 86 810 l -12 810 l 123 1064 l 301 1064 m -33 810 l -162 810 l -162 952 l -33 952 l -33 810 m 200 0 l 0 0 l 0 748 l 200 748 l 200 0 "},g:{x_min:0,x_max:724,ha:839,o:"m 724 48 q 637 -223 724 -142 q 357 -304 551 -304 q 140 -253 226 -304 q 23 -72 36 -192 l 243 -72 q 290 -127 255 -110 q 368 -144 324 -144 q 504 -82 470 -144 q 530 71 530 -38 l 530 105 q 441 25 496 51 q 319 0 386 0 q 79 115 166 0 q 0 377 0 219 q 77 647 0 534 q 317 775 166 775 q 534 656 456 775 l 534 748 l 724 748 l 724 48 m 368 167 q 492 237 447 167 q 530 382 530 297 q 490 529 530 466 q 364 603 444 603 q 240 532 284 603 q 201 386 201 471 q 240 239 201 300 q 368 167 286 167 "},"\xB2":{x_min:0,x_max:463,ha:560,o:"m 463 791 q 365 627 463 706 q 151 483 258 555 l 455 483 l 455 382 l 0 382 q 84 565 0 488 q 244 672 97 576 q 331 784 331 727 q 299 850 331 824 q 228 876 268 876 q 159 848 187 876 q 132 762 132 820 l 10 762 q 78 924 10 866 q 228 976 137 976 q 392 925 322 976 q 463 791 463 874 "},"\u2013":{x_min:0,x_max:704.171875,ha:801,o:"m 704 297 l 0 297 l 0 450 l 704 450 l 704 297 "},\u039A:{x_min:0,x_max:899.671875,ha:969,o:"m 899 0 l 646 0 l 316 462 l 208 355 l 208 0 l 0 0 l 0 1013 l 208 1013 l 208 596 l 603 1013 l 863 1013 l 460 603 l 899 0 "},\u0192:{x_min:-46,x_max:440,ha:525,o:"m 440 609 l 316 609 l 149 -277 l -46 -277 l 121 609 l 14 609 l 14 749 l 121 749 q 159 949 121 894 q 344 1019 208 1019 l 440 1015 l 440 855 l 377 855 q 326 841 338 855 q 314 797 314 827 q 314 773 314 786 q 314 749 314 761 l 440 749 l 440 609 "},e:{x_min:0,x_max:708,ha:808,o:"m 708 321 l 207 321 q 254 186 207 236 q 362 141 298 141 q 501 227 453 141 l 700 227 q 566 36 662 104 q 362 -26 477 -26 q 112 72 213 -26 q 0 369 0 182 q 95 683 0 573 q 358 793 191 793 q 619 677 531 793 q 708 321 708 561 m 501 453 q 460 571 501 531 q 353 612 420 612 q 247 570 287 612 q 207 453 207 529 l 501 453 "},\u03CC:{x_min:0,x_max:764,ha:863,o:"m 380 -25 q 105 87 211 -25 q 0 372 0 200 q 104 660 0 545 q 380 775 209 775 q 658 659 552 775 q 764 372 764 544 q 658 87 764 200 q 380 -25 552 -25 m 379 142 q 515 216 466 142 q 557 373 557 280 q 515 530 557 465 q 379 607 466 607 q 245 530 294 607 q 204 373 204 465 q 245 218 204 283 q 379 142 294 142 m 593 1039 l 391 823 l 293 823 l 415 1039 l 593 1039 "},J:{x_min:0,x_max:649,ha:760,o:"m 649 294 q 573 48 649 125 q 327 -29 497 -29 q 61 82 136 -29 q 0 375 0 173 l 200 375 l 199 309 q 219 194 199 230 q 321 145 249 145 q 418 193 390 145 q 441 307 441 232 l 441 1013 l 649 1013 l 649 294 "},"\xBB":{x_min:-.234375,x_max:526,ha:624,o:"m 526 286 l 297 87 l 296 250 l 437 373 l 297 495 l 297 660 l 526 461 l 526 286 m 229 286 l 0 87 l 0 250 l 140 373 l 0 495 l 0 660 l 229 461 l 229 286 "},"\xA9":{x_min:3,x_max:1007,ha:1104,o:"m 507 -6 q 129 153 269 -6 q 3 506 3 298 q 127 857 3 713 q 502 1017 266 1017 q 880 855 740 1017 q 1007 502 1007 711 q 882 152 1007 295 q 507 -6 743 -6 m 502 934 q 184 800 302 934 q 79 505 79 680 q 184 210 79 331 q 501 76 302 76 q 819 210 701 76 q 925 507 925 331 q 820 800 925 682 q 502 934 704 934 m 758 410 q 676 255 748 313 q 506 197 605 197 q 298 291 374 197 q 229 499 229 377 q 297 713 229 624 q 494 811 372 811 q 666 760 593 811 q 752 616 739 710 l 621 616 q 587 688 621 658 q 509 719 554 719 q 404 658 441 719 q 368 511 368 598 q 403 362 368 427 q 498 298 438 298 q 624 410 606 298 l 758 410 "},\u03CE:{x_min:0,x_max:945,ha:1051,o:"m 566 528 l 372 528 l 372 323 q 372 298 372 311 q 373 271 372 285 q 360 183 373 211 q 292 142 342 142 q 219 222 243 142 q 203 365 203 279 q 241 565 203 461 q 334 748 273 650 l 130 748 q 36 552 68 650 q 0 337 0 444 q 69 96 0 204 q 276 -29 149 -29 q 390 0 337 -29 q 470 78 444 28 q 551 0 495 30 q 668 -29 608 -29 q 874 96 793 -29 q 945 337 945 205 q 910 547 945 444 q 814 748 876 650 l 610 748 q 703 565 671 650 q 742 365 742 462 q 718 189 742 237 q 651 142 694 142 q 577 190 597 142 q 565 289 565 221 l 565 323 l 566 528 m 718 1039 l 516 823 l 417 823 l 540 1039 l 718 1039 "},"^":{x_min:197.21875,x_max:630.5625,ha:828,o:"m 630 836 l 536 836 l 413 987 l 294 836 l 197 836 l 331 1090 l 493 1090 l 630 836 "},"\xAB":{x_min:0,x_max:526.546875,ha:624,o:"m 526 87 l 297 286 l 297 461 l 526 660 l 526 495 l 385 373 l 526 250 l 526 87 m 229 87 l 0 286 l 0 461 l 229 660 l 229 495 l 88 373 l 229 250 l 229 87 "},D:{x_min:0,x_max:864,ha:968,o:"m 400 1013 q 736 874 608 1013 q 864 523 864 735 q 717 146 864 293 q 340 0 570 0 l 0 0 l 0 1013 l 400 1013 m 398 837 l 206 837 l 206 182 l 372 182 q 584 276 507 182 q 657 504 657 365 q 594 727 657 632 q 398 837 522 837 "},"\u2219":{x_min:0,x_max:207,ha:304,o:"m 207 528 l 0 528 l 0 735 l 207 735 l 207 528 "},\u00FF:{x_min:0,x_max:47,ha:125,o:"m 47 3 q 37 -7 47 -7 q 28 0 30 -7 q 39 -4 32 -4 q 45 3 45 -1 l 37 0 q 28 9 28 0 q 39 19 28 19 l 47 16 l 47 19 l 47 3 m 37 1 q 44 8 44 1 q 37 16 44 16 q 30 8 30 16 q 37 1 30 1 m 26 1 l 23 22 l 14 0 l 3 22 l 3 3 l 0 25 l 13 1 l 22 25 l 26 1 "},w:{x_min:0,x_max:1056.953125,ha:1150,o:"m 1056 749 l 848 0 l 647 0 l 527 536 l 412 0 l 211 0 l 0 749 l 202 749 l 325 226 l 429 748 l 633 748 l 740 229 l 864 749 l 1056 749 "},$:{x_min:0,x_max:704,ha:800,o:"m 682 693 l 495 693 q 468 782 491 749 q 391 831 441 824 l 391 579 q 633 462 562 534 q 704 259 704 389 q 616 57 704 136 q 391 -22 528 -22 l 391 -156 l 308 -156 l 308 -22 q 76 69 152 -7 q 0 300 0 147 l 183 300 q 215 191 190 230 q 308 128 245 143 l 308 414 q 84 505 157 432 q 12 700 12 578 q 89 902 12 824 q 308 981 166 981 l 308 1069 l 391 1069 l 391 981 q 595 905 521 981 q 682 693 670 829 m 308 599 l 308 831 q 228 796 256 831 q 200 712 200 762 q 225 642 200 668 q 308 599 251 617 m 391 128 q 476 174 449 140 q 504 258 504 207 q 391 388 504 354 l 391 128 "},"\\":{x_min:-.03125,x_max:434.765625,ha:532,o:"m 434 -128 l 341 -128 l 0 1039 l 91 1040 l 434 -128 "},\u00B5:{x_min:0,x_max:647,ha:754,o:"m 647 0 l 478 0 l 478 68 q 412 9 448 30 q 330 -11 375 -11 q 261 3 296 -11 q 199 43 226 18 l 199 -277 l 0 -277 l 0 749 l 199 749 l 199 358 q 216 221 199 267 q 322 151 244 151 q 435 240 410 151 q 448 401 448 283 l 448 749 l 647 749 l 647 0 "},\u0399:{x_min:42,x_max:250,ha:413,o:"m 250 0 l 42 0 l 42 1013 l 250 1013 l 250 0 "},\u038E:{x_min:0,x_max:1211.15625,ha:1289,o:"m 1211 1012 l 907 376 l 907 0 l 697 0 l 697 376 l 374 1012 l 583 1012 l 802 576 l 1001 1012 l 1211 1012 m 313 1035 l 98 780 l 0 780 l 136 1035 l 313 1035 "},"\u2019":{x_min:0,x_max:192,ha:289,o:"m 192 834 q 137 692 192 751 q 0 626 83 634 l 0 697 q 101 831 101 723 l 0 831 l 0 1013 l 192 1013 l 192 834 "},\u039D:{x_min:0,x_max:833,ha:946,o:"m 833 0 l 617 0 l 206 696 l 206 0 l 0 0 l 0 1013 l 216 1013 l 629 315 l 629 1013 l 833 1013 l 833 0 "},"-":{x_min:27.78125,x_max:413.890625,ha:525,o:"m 413 279 l 27 279 l 27 468 l 413 468 l 413 279 "},Q:{x_min:0,x_max:995.59375,ha:1096,o:"m 995 49 l 885 -70 l 762 42 q 641 -12 709 4 q 497 -29 572 -29 q 135 123 271 -29 q 0 504 0 276 q 131 881 0 731 q 497 1040 270 1040 q 859 883 719 1040 q 994 506 994 731 q 966 321 994 413 q 884 152 938 229 l 995 49 m 730 299 q 767 395 755 344 q 779 504 779 446 q 713 743 779 644 q 505 857 638 857 q 284 745 366 857 q 210 501 210 644 q 279 265 210 361 q 492 157 357 157 q 615 181 557 157 l 508 287 l 620 405 l 730 299 "},\u03C2:{x_min:0,x_max:731.78125,ha:768,o:"m 731 448 l 547 448 q 485 571 531 533 q 369 610 440 610 q 245 537 292 610 q 204 394 204 473 q 322 186 204 238 q 540 133 430 159 q 659 -15 659 98 q 643 -141 659 -80 q 595 -278 627 -202 l 423 -278 q 458 -186 448 -215 q 474 -88 474 -133 q 352 0 474 -27 q 123 80 181 38 q 0 382 0 170 q 98 660 0 549 q 367 777 202 777 q 622 683 513 777 q 731 448 731 589 "},M:{x_min:0,x_max:1019,ha:1135,o:"m 1019 0 l 823 0 l 823 819 l 618 0 l 402 0 l 194 818 l 194 0 l 0 0 l 0 1013 l 309 1012 l 510 241 l 707 1013 l 1019 1013 l 1019 0 "},\u03A8:{x_min:0,x_max:995,ha:1085,o:"m 995 698 q 924 340 995 437 q 590 200 841 227 l 590 0 l 404 0 l 404 200 q 70 340 152 227 q 0 698 0 437 l 0 1013 l 188 1013 l 188 694 q 212 472 188 525 q 404 383 254 383 l 404 1013 l 590 1013 l 590 383 q 781 472 740 383 q 807 694 807 525 l 807 1013 l 995 1013 l 995 698 "},C:{x_min:0,x_max:970.828125,ha:1043,o:"m 970 345 q 802 70 933 169 q 490 -29 672 -29 q 130 130 268 -29 q 0 506 0 281 q 134 885 0 737 q 502 1040 275 1040 q 802 939 668 1040 q 965 679 936 838 l 745 679 q 649 809 716 761 q 495 857 582 857 q 283 747 361 857 q 214 508 214 648 q 282 267 214 367 q 493 154 359 154 q 651 204 584 154 q 752 345 718 255 l 970 345 "},"!":{x_min:0,x_max:204,ha:307,o:"m 204 739 q 182 515 204 686 q 152 282 167 398 l 52 282 q 13 589 27 473 q 0 739 0 704 l 0 1013 l 204 1013 l 204 739 m 204 0 l 0 0 l 0 203 l 204 203 l 204 0 "},"{":{x_min:0,x_max:501.390625,ha:599,o:"m 501 -285 q 229 -209 301 -285 q 176 -35 176 -155 q 182 47 176 -8 q 189 126 189 103 q 156 245 189 209 q 0 294 112 294 l 0 438 q 154 485 111 438 q 189 603 189 522 q 186 666 189 636 q 176 783 176 772 q 231 945 176 894 q 501 1015 306 1015 l 501 872 q 370 833 408 872 q 340 737 340 801 q 342 677 340 705 q 353 569 353 579 q 326 451 353 496 q 207 366 291 393 q 327 289 294 346 q 353 164 353 246 q 348 79 353 132 q 344 17 344 26 q 372 -95 344 -58 q 501 -141 408 -141 l 501 -285 "},X:{x_min:0,x_max:894.453125,ha:999,o:"m 894 0 l 654 0 l 445 351 l 238 0 l 0 0 l 316 516 l 0 1013 l 238 1013 l 445 659 l 652 1013 l 894 1013 l 577 519 l 894 0 "},"#":{x_min:0,x_max:1019.453125,ha:1117,o:"m 1019 722 l 969 582 l 776 581 l 717 417 l 919 417 l 868 279 l 668 278 l 566 -6 l 413 -5 l 516 279 l 348 279 l 247 -6 l 94 -6 l 196 278 l 0 279 l 49 417 l 245 417 l 304 581 l 98 582 l 150 722 l 354 721 l 455 1006 l 606 1006 l 507 721 l 673 722 l 776 1006 l 927 1006 l 826 721 l 1019 722 m 627 581 l 454 581 l 394 417 l 567 417 l 627 581 "},\u03B9:{x_min:42,x_max:242,ha:389,o:"m 242 0 l 42 0 l 42 749 l 242 749 l 242 0 "},\u0386:{x_min:0,x_max:995.828125,ha:1072,o:"m 313 1035 l 98 780 l 0 780 l 136 1035 l 313 1035 m 995 0 l 776 0 l 708 208 l 315 208 l 247 0 l 29 0 l 390 1012 l 629 1012 l 995 0 m 652 376 l 509 809 l 369 376 l 652 376 "},")":{x_min:0,x_max:389,ha:486,o:"m 389 357 q 319 14 389 187 q 145 -293 259 -134 l 0 -293 q 139 22 90 -142 q 189 358 189 187 q 139 689 189 525 q 0 1013 90 853 l 145 1013 q 319 703 258 857 q 389 357 389 528 "},\u03B5:{x_min:16.671875,x_max:652.78125,ha:742,o:"m 652 259 q 565 49 652 123 q 340 -25 479 -25 q 102 39 188 -25 q 16 197 16 104 q 45 299 16 249 q 134 390 75 348 q 58 456 86 419 q 25 552 25 502 q 120 717 25 653 q 322 776 208 776 q 537 710 456 776 q 625 508 625 639 l 445 508 q 415 585 445 563 q 327 608 386 608 q 254 590 293 608 q 215 544 215 573 q 252 469 215 490 q 336 453 280 453 q 369 455 347 453 q 400 456 391 456 l 400 308 l 329 308 q 247 291 280 308 q 204 223 204 269 q 255 154 204 172 q 345 143 286 143 q 426 174 398 143 q 454 259 454 206 l 652 259 "},\u0394:{x_min:0,x_max:981.953125,ha:1057,o:"m 981 0 l 0 0 l 386 1013 l 594 1013 l 981 0 m 715 175 l 490 765 l 266 175 l 715 175 "},"}":{x_min:0,x_max:500,ha:597,o:"m 500 294 q 348 246 390 294 q 315 128 315 209 q 320 42 315 101 q 326 -48 326 -17 q 270 -214 326 -161 q 0 -285 196 -285 l 0 -141 q 126 -97 90 -141 q 154 8 154 -64 q 150 91 154 37 q 146 157 146 145 q 172 281 146 235 q 294 366 206 339 q 173 451 208 390 q 146 576 146 500 q 150 655 146 603 q 154 731 154 708 q 126 831 154 799 q 0 872 90 872 l 0 1015 q 270 944 196 1015 q 326 777 326 891 q 322 707 326 747 q 313 593 313 612 q 347 482 313 518 q 500 438 390 438 l 500 294 "},"\u2030":{x_min:0,x_max:1681,ha:1775,o:"m 861 484 q 1048 404 979 484 q 1111 228 1111 332 q 1048 51 1111 123 q 859 -29 979 -29 q 672 50 740 -29 q 610 227 610 122 q 672 403 610 331 q 861 484 741 484 m 861 120 q 939 151 911 120 q 967 226 967 183 q 942 299 967 270 q 861 333 912 333 q 783 301 811 333 q 756 226 756 269 q 783 151 756 182 q 861 120 810 120 m 904 984 l 316 -28 l 205 -29 l 793 983 l 904 984 m 250 984 q 436 904 366 984 q 499 730 499 832 q 436 552 499 626 q 248 472 366 472 q 62 552 132 472 q 0 728 0 624 q 62 903 0 831 q 250 984 132 984 m 249 835 q 169 801 198 835 q 140 725 140 768 q 167 652 140 683 q 247 621 195 621 q 327 654 298 621 q 357 730 357 687 q 329 803 357 772 q 249 835 301 835 m 1430 484 q 1618 404 1548 484 q 1681 228 1681 332 q 1618 51 1681 123 q 1429 -29 1548 -29 q 1241 50 1309 -29 q 1179 227 1179 122 q 1241 403 1179 331 q 1430 484 1311 484 m 1431 120 q 1509 151 1481 120 q 1537 226 1537 183 q 1511 299 1537 270 q 1431 333 1482 333 q 1352 301 1380 333 q 1325 226 1325 269 q 1352 151 1325 182 q 1431 120 1379 120 "},a:{x_min:0,x_max:700,ha:786,o:"m 700 0 l 488 0 q 465 93 469 45 q 365 5 427 37 q 233 -26 303 -26 q 65 37 130 -26 q 0 205 0 101 q 120 409 0 355 q 343 452 168 431 q 465 522 465 468 q 424 588 465 565 q 337 611 384 611 q 250 581 285 611 q 215 503 215 552 l 26 503 q 113 707 26 633 q 328 775 194 775 q 538 723 444 775 q 657 554 657 659 l 657 137 q 666 73 657 101 q 700 33 675 45 l 700 0 m 465 297 l 465 367 q 299 322 358 340 q 193 217 193 287 q 223 150 193 174 q 298 127 254 127 q 417 175 370 127 q 465 297 465 224 "},"\u2014":{x_min:0,x_max:941.671875,ha:1039,o:"m 941 297 l 0 297 l 0 450 l 941 450 l 941 297 "},"=":{x_min:29.171875,x_max:798.609375,ha:828,o:"m 798 502 l 29 502 l 29 635 l 798 635 l 798 502 m 798 204 l 29 204 l 29 339 l 798 339 l 798 204 "},N:{x_min:0,x_max:833,ha:949,o:"m 833 0 l 617 0 l 206 695 l 206 0 l 0 0 l 0 1013 l 216 1013 l 629 315 l 629 1013 l 833 1013 l 833 0 "},\u03C1:{x_min:0,x_max:722,ha:810,o:"m 364 -17 q 271 0 313 -17 q 194 48 230 16 l 194 -278 l 0 -278 l 0 370 q 87 656 0 548 q 358 775 183 775 q 626 655 524 775 q 722 372 722 541 q 621 95 722 208 q 364 -17 520 -17 m 360 607 q 237 529 280 607 q 201 377 201 463 q 234 229 201 292 q 355 147 277 147 q 467 210 419 147 q 515 374 515 273 q 471 537 515 468 q 360 607 428 607 "},"2":{x_min:64,x_max:764,ha:828,o:"m 764 685 q 675 452 764 541 q 484 325 637 415 q 307 168 357 250 l 754 168 l 754 0 l 64 0 q 193 301 64 175 q 433 480 202 311 q 564 673 564 576 q 519 780 564 737 q 416 824 475 824 q 318 780 358 824 q 262 633 270 730 l 80 633 q 184 903 80 807 q 415 988 276 988 q 654 907 552 988 q 764 685 764 819 "},"\xAF":{x_min:0,x_max:775,ha:771,o:"m 775 958 l 0 958 l 0 1111 l 775 1111 l 775 958 "},Z:{x_min:0,x_max:804.171875,ha:906,o:"m 804 836 l 251 182 l 793 182 l 793 0 l 0 0 l 0 176 l 551 830 l 11 830 l 11 1013 l 804 1013 l 804 836 "},u:{x_min:0,x_max:668,ha:782,o:"m 668 0 l 474 0 l 474 89 q 363 9 425 37 q 233 -19 301 -19 q 61 53 123 -19 q 0 239 0 126 l 0 749 l 199 749 l 199 296 q 225 193 199 233 q 316 146 257 146 q 424 193 380 146 q 469 304 469 240 l 469 749 l 668 749 l 668 0 "},k:{x_min:0,x_max:688.890625,ha:771,o:"m 688 0 l 450 0 l 270 316 l 196 237 l 196 0 l 0 0 l 0 1013 l 196 1013 l 196 483 l 433 748 l 675 748 l 413 469 l 688 0 "},\u0397:{x_min:0,x_max:837,ha:950,o:"m 837 0 l 627 0 l 627 450 l 210 450 l 210 0 l 0 0 l 0 1013 l 210 1013 l 210 635 l 627 635 l 627 1013 l 837 1013 l 837 0 "},\u0391:{x_min:0,x_max:966.671875,ha:1043,o:"m 966 0 l 747 0 l 679 208 l 286 208 l 218 0 l 0 0 l 361 1013 l 600 1013 l 966 0 m 623 376 l 480 809 l 340 376 l 623 376 "},s:{x_min:0,x_max:681,ha:775,o:"m 681 229 q 568 33 681 105 q 340 -29 471 -29 q 107 39 202 -29 q 0 245 0 114 l 201 245 q 252 155 201 189 q 358 128 295 128 q 436 144 401 128 q 482 205 482 166 q 363 284 482 255 q 143 348 181 329 q 25 533 25 408 q 129 716 25 647 q 340 778 220 778 q 554 710 465 778 q 658 522 643 643 l 463 522 q 419 596 458 570 q 327 622 380 622 q 255 606 290 622 q 221 556 221 590 q 339 473 221 506 q 561 404 528 420 q 681 229 681 344 "},B:{x_min:0,x_max:835,ha:938,o:"m 674 547 q 791 450 747 518 q 835 304 835 383 q 718 75 835 158 q 461 0 612 0 l 0 0 l 0 1013 l 477 1013 q 697 951 609 1013 q 797 754 797 880 q 765 630 797 686 q 674 547 734 575 m 438 621 q 538 646 495 621 q 590 730 590 676 q 537 814 590 785 q 436 838 494 838 l 199 838 l 199 621 l 438 621 m 445 182 q 561 211 513 182 q 618 311 618 247 q 565 410 618 375 q 444 446 512 446 l 199 446 l 199 182 l 445 182 "},"\u2026":{x_min:0,x_max:819,ha:963,o:"m 206 0 l 0 0 l 0 207 l 206 207 l 206 0 m 512 0 l 306 0 l 306 207 l 512 207 l 512 0 m 819 0 l 613 0 l 613 207 l 819 207 l 819 0 "},"?":{x_min:1,x_max:687,ha:785,o:"m 687 734 q 621 563 687 634 q 501 454 560 508 q 436 293 436 386 l 251 293 l 251 391 q 363 557 251 462 q 476 724 476 653 q 432 827 476 788 q 332 866 389 866 q 238 827 275 866 q 195 699 195 781 l 1 699 q 110 955 1 861 q 352 1040 210 1040 q 582 963 489 1040 q 687 734 687 878 m 446 0 l 243 0 l 243 203 l 446 203 l 446 0 "},H:{x_min:0,x_max:838,ha:953,o:"m 838 0 l 628 0 l 628 450 l 210 450 l 210 0 l 0 0 l 0 1013 l 210 1013 l 210 635 l 628 635 l 628 1013 l 838 1013 l 838 0 "},\u03BD:{x_min:0,x_max:740.28125,ha:828,o:"m 740 749 l 473 0 l 266 0 l 0 749 l 222 749 l 373 211 l 529 749 l 740 749 "},c:{x_min:0,x_max:751.390625,ha:828,o:"m 751 282 q 625 58 725 142 q 384 -26 526 -26 q 107 84 215 -26 q 0 366 0 195 q 98 651 0 536 q 370 774 204 774 q 616 700 518 774 q 751 486 715 626 l 536 486 q 477 570 516 538 q 380 607 434 607 q 248 533 298 607 q 204 378 204 466 q 242 219 204 285 q 377 139 290 139 q 483 179 438 139 q 543 282 527 220 l 751 282 "},"\xB6":{x_min:0,x_max:566.671875,ha:678,o:"m 21 892 l 52 892 l 98 761 l 145 892 l 176 892 l 178 741 l 157 741 l 157 867 l 108 741 l 88 741 l 40 871 l 40 741 l 21 741 l 21 892 m 308 854 l 308 731 q 252 691 308 691 q 227 691 240 691 q 207 696 213 695 l 207 712 l 253 706 q 288 733 288 706 l 288 763 q 244 741 279 741 q 193 797 193 741 q 261 860 193 860 q 287 860 273 860 q 308 854 302 855 m 288 842 l 263 843 q 213 796 213 843 q 248 756 213 756 q 288 796 288 756 l 288 842 m 566 988 l 502 988 l 502 -1 l 439 -1 l 439 988 l 317 988 l 317 -1 l 252 -1 l 252 602 q 81 653 155 602 q 0 805 0 711 q 101 989 0 918 q 309 1053 194 1053 l 566 1053 l 566 988 "},\u03B2:{x_min:0,x_max:703,ha:789,o:"m 510 539 q 651 429 600 501 q 703 262 703 357 q 617 53 703 136 q 404 -29 532 -29 q 199 51 279 -29 l 199 -278 l 0 -278 l 0 627 q 77 911 0 812 q 343 1021 163 1021 q 551 957 464 1021 q 649 769 649 886 q 613 638 649 697 q 510 539 577 579 m 344 136 q 452 181 408 136 q 497 291 497 227 q 435 409 497 369 q 299 444 381 444 l 299 600 q 407 634 363 600 q 452 731 452 669 q 417 820 452 784 q 329 857 382 857 q 217 775 246 857 q 199 622 199 725 l 199 393 q 221 226 199 284 q 344 136 254 136 "},\u039C:{x_min:0,x_max:1019,ha:1132,o:"m 1019 0 l 823 0 l 823 818 l 617 0 l 402 0 l 194 818 l 194 0 l 0 0 l 0 1013 l 309 1013 l 509 241 l 708 1013 l 1019 1013 l 1019 0 "},\u038C:{x_min:.15625,x_max:1174,ha:1271,o:"m 676 -29 q 312 127 451 -29 q 179 505 179 277 q 311 883 179 733 q 676 1040 449 1040 q 1040 883 901 1040 q 1174 505 1174 733 q 1041 127 1174 277 q 676 -29 903 -29 m 676 154 q 890 266 811 154 q 961 506 961 366 q 891 745 961 648 q 676 857 812 857 q 462 747 541 857 q 392 506 392 648 q 461 266 392 365 q 676 154 540 154 m 314 1034 l 98 779 l 0 779 l 136 1034 l 314 1034 "},\u0389:{x_min:0,x_max:1248,ha:1361,o:"m 1248 0 l 1038 0 l 1038 450 l 621 450 l 621 0 l 411 0 l 411 1012 l 621 1012 l 621 635 l 1038 635 l 1038 1012 l 1248 1012 l 1248 0 m 313 1035 l 98 780 l 0 780 l 136 1035 l 313 1035 "},"\u2022":{x_min:-27.78125,x_max:691.671875,ha:775,o:"m 691 508 q 588 252 691 358 q 331 147 486 147 q 77 251 183 147 q -27 508 -27 355 q 75 761 -27 655 q 331 868 179 868 q 585 763 479 868 q 691 508 691 658 "},"\xA5":{x_min:0,x_max:836,ha:931,o:"m 195 625 l 0 1013 l 208 1013 l 427 576 l 626 1013 l 836 1013 l 650 625 l 777 625 l 777 472 l 578 472 l 538 389 l 777 389 l 777 236 l 532 236 l 532 0 l 322 0 l 322 236 l 79 236 l 79 389 l 315 389 l 273 472 l 79 472 l 79 625 l 195 625 "},"(":{x_min:0,x_max:388.890625,ha:486,o:"m 388 -293 l 243 -293 q 70 14 130 -134 q 0 357 0 189 q 69 703 0 526 q 243 1013 129 856 l 388 1013 q 248 695 297 860 q 200 358 200 530 q 248 24 200 187 q 388 -293 297 -138 "},U:{x_min:0,x_max:813,ha:926,o:"m 813 362 q 697 79 813 187 q 405 -29 582 -29 q 114 78 229 -29 q 0 362 0 186 l 0 1013 l 210 1013 l 210 387 q 260 226 210 291 q 408 154 315 154 q 554 226 500 154 q 603 387 603 291 l 603 1013 l 813 1013 l 813 362 "},\u03B3:{x_min:.0625,x_max:729.234375,ha:815,o:"m 729 749 l 457 37 l 457 -278 l 257 -278 l 257 37 q 218 155 243 95 q 170 275 194 215 l 0 749 l 207 749 l 363 284 l 522 749 l 729 749 "},\u03B1:{x_min:-1,x_max:722,ha:835,o:"m 722 0 l 531 0 l 530 101 q 433 8 491 41 q 304 -25 375 -25 q 72 104 157 -25 q -1 372 -1 216 q 72 643 -1 530 q 308 775 158 775 q 433 744 375 775 q 528 656 491 713 l 528 749 l 722 749 l 722 0 m 361 601 q 233 527 277 601 q 196 375 196 464 q 232 224 196 288 q 358 144 277 144 q 487 217 441 144 q 528 370 528 281 q 489 523 528 457 q 361 601 443 601 "},F:{x_min:0,x_max:706.953125,ha:778,o:"m 706 837 l 206 837 l 206 606 l 645 606 l 645 431 l 206 431 l 206 0 l 0 0 l 0 1013 l 706 1013 l 706 837 "},"\xAD":{x_min:0,x_max:704.171875,ha:801,o:"m 704 297 l 0 297 l 0 450 l 704 450 l 704 297 "},":":{x_min:0,x_max:207,ha:304,o:"m 207 528 l 0 528 l 0 735 l 207 735 l 207 528 m 207 0 l 0 0 l 0 207 l 207 207 l 207 0 "},\u03A7:{x_min:0,x_max:894.453125,ha:978,o:"m 894 0 l 654 0 l 445 351 l 238 0 l 0 0 l 316 516 l 0 1013 l 238 1013 l 445 660 l 652 1013 l 894 1013 l 577 519 l 894 0 "},"*":{x_min:115,x_max:713,ha:828,o:"m 713 740 l 518 688 l 651 525 l 531 438 l 412 612 l 290 439 l 173 523 l 308 688 l 115 741 l 159 880 l 342 816 l 343 1013 l 482 1013 l 481 816 l 664 880 l 713 740 "},"\u2020":{x_min:0,x_max:809,ha:894,o:"m 509 804 l 809 804 l 809 621 l 509 621 l 509 0 l 299 0 l 299 621 l 0 621 l 0 804 l 299 804 l 299 1011 l 509 1011 l 509 804 "},"\xB0":{x_min:-1,x_max:363,ha:460,o:"m 181 808 q 46 862 94 808 q -1 992 -1 917 q 44 1118 -1 1066 q 181 1175 96 1175 q 317 1118 265 1175 q 363 991 363 1066 q 315 862 363 917 q 181 808 267 808 m 181 908 q 240 933 218 908 q 263 992 263 958 q 242 1051 263 1027 q 181 1075 221 1075 q 120 1050 142 1075 q 99 991 99 1026 q 120 933 99 958 q 181 908 142 908 "},V:{x_min:0,x_max:895.828125,ha:997,o:"m 895 1013 l 550 0 l 347 0 l 0 1013 l 231 1013 l 447 256 l 666 1013 l 895 1013 "},\u039E:{x_min:0,x_max:751.390625,ha:800,o:"m 733 826 l 5 826 l 5 1012 l 733 1012 l 733 826 m 681 432 l 65 432 l 65 617 l 681 617 l 681 432 m 751 0 l 0 0 l 0 183 l 751 183 l 751 0 "},"\xA0":{x_min:0,x_max:0,ha:853},\u03AB:{x_min:-.21875,x_max:836.171875,ha:914,o:"m 610 1046 l 454 1046 l 454 1215 l 610 1215 l 610 1046 m 369 1046 l 212 1046 l 212 1215 l 369 1215 l 369 1046 m 836 1012 l 532 376 l 532 0 l 322 0 l 322 376 l 0 1012 l 208 1012 l 427 576 l 626 1012 l 836 1012 "},"0":{x_min:51,x_max:779,ha:828,o:"m 415 -26 q 142 129 242 -26 q 51 476 51 271 q 141 825 51 683 q 415 984 242 984 q 687 825 585 984 q 779 476 779 682 q 688 131 779 271 q 415 -26 587 -26 m 415 137 q 529 242 485 137 q 568 477 568 338 q 530 713 568 619 q 415 821 488 821 q 303 718 344 821 q 262 477 262 616 q 301 237 262 337 q 415 137 341 137 "},"\u201D":{x_min:0,x_max:469,ha:567,o:"m 192 834 q 137 692 192 751 q 0 626 83 634 l 0 697 q 101 831 101 723 l 0 831 l 0 1013 l 192 1013 l 192 834 m 469 834 q 414 692 469 751 q 277 626 360 634 l 277 697 q 379 831 379 723 l 277 831 l 277 1013 l 469 1013 l 469 834 "},"@":{x_min:0,x_max:1276,ha:1374,o:"m 1115 -52 q 895 -170 1015 -130 q 647 -211 776 -211 q 158 -34 334 -211 q 0 360 0 123 q 179 810 0 621 q 698 1019 377 1019 q 1138 859 981 1019 q 1276 514 1276 720 q 1173 210 1276 335 q 884 75 1062 75 q 784 90 810 75 q 737 186 749 112 q 647 104 698 133 q 532 75 596 75 q 360 144 420 75 q 308 308 308 205 q 398 568 308 451 q 638 696 497 696 q 731 671 690 696 q 805 604 772 647 l 840 673 l 964 673 q 886 373 915 490 q 856 239 856 257 q 876 201 856 214 q 920 188 895 188 q 1084 284 1019 188 q 1150 511 1150 380 q 1051 779 1150 672 q 715 905 934 905 q 272 734 439 905 q 121 363 121 580 q 250 41 121 170 q 647 -103 394 -103 q 863 -67 751 -103 q 1061 26 975 -32 l 1115 -52 m 769 483 q 770 500 770 489 q 733 567 770 539 q 651 596 695 596 q 508 504 566 596 q 457 322 457 422 q 483 215 457 256 q 561 175 509 175 q 671 221 625 175 q 733 333 718 268 l 769 483 "},\u038A:{x_min:0,x_max:619,ha:732,o:"m 313 1035 l 98 780 l 0 780 l 136 1035 l 313 1035 m 619 0 l 411 0 l 411 1012 l 619 1012 l 619 0 "},i:{x_min:14,x_max:214,ha:326,o:"m 214 830 l 14 830 l 14 1013 l 214 1013 l 214 830 m 214 0 l 14 0 l 14 748 l 214 748 l 214 0 "},\u0392:{x_min:0,x_max:835,ha:961,o:"m 675 547 q 791 450 747 518 q 835 304 835 383 q 718 75 835 158 q 461 0 612 0 l 0 0 l 0 1013 l 477 1013 q 697 951 609 1013 q 797 754 797 880 q 766 630 797 686 q 675 547 734 575 m 439 621 q 539 646 496 621 q 590 730 590 676 q 537 814 590 785 q 436 838 494 838 l 199 838 l 199 621 l 439 621 m 445 182 q 561 211 513 182 q 618 311 618 247 q 565 410 618 375 q 444 446 512 446 l 199 446 l 199 182 l 445 182 "},\u03C5:{x_min:0,x_max:656,ha:767,o:"m 656 416 q 568 55 656 145 q 326 -25 490 -25 q 59 97 137 -25 q 0 369 0 191 l 0 749 l 200 749 l 200 369 q 216 222 200 268 q 326 142 245 142 q 440 247 411 142 q 456 422 456 304 l 456 749 l 656 749 l 656 416 "},"]":{x_min:0,x_max:349,ha:446,o:"m 349 -300 l 0 -300 l 0 -154 l 163 -154 l 163 866 l 0 866 l 0 1013 l 349 1013 l 349 -300 "},m:{x_min:0,x_max:1065,ha:1174,o:"m 1065 0 l 866 0 l 866 483 q 836 564 866 532 q 759 596 807 596 q 663 555 700 596 q 627 454 627 514 l 627 0 l 433 0 l 433 481 q 403 563 433 531 q 323 596 374 596 q 231 554 265 596 q 197 453 197 513 l 197 0 l 0 0 l 0 748 l 189 748 l 189 665 q 279 745 226 715 q 392 775 333 775 q 509 744 455 775 q 606 659 563 713 q 695 744 640 713 q 814 775 749 775 q 992 702 920 775 q 1065 523 1065 630 l 1065 0 "},\u03C7:{x_min:0,x_max:759.71875,ha:847,o:"m 759 -299 l 548 -299 l 379 66 l 215 -299 l 0 -299 l 261 233 l 13 749 l 230 749 l 379 400 l 527 749 l 738 749 l 500 238 l 759 -299 "},"8":{x_min:57,x_max:770,ha:828,o:"m 625 516 q 733 416 697 477 q 770 284 770 355 q 675 69 770 161 q 415 -29 574 -29 q 145 65 244 -29 q 57 273 57 150 q 93 413 57 350 q 204 516 130 477 q 112 609 142 556 q 83 718 83 662 q 177 905 83 824 q 414 986 272 986 q 650 904 555 986 q 745 715 745 822 q 716 608 745 658 q 625 516 688 558 m 414 590 q 516 624 479 590 q 553 706 553 659 q 516 791 553 755 q 414 828 480 828 q 311 792 348 828 q 275 706 275 757 q 310 624 275 658 q 414 590 345 590 m 413 135 q 527 179 487 135 q 564 279 564 218 q 525 386 564 341 q 411 436 482 436 q 298 387 341 436 q 261 282 261 344 q 300 178 261 222 q 413 135 340 135 "},\u03AF:{x_min:42,x_max:371.171875,ha:389,o:"m 242 0 l 42 0 l 42 748 l 242 748 l 242 0 m 371 1039 l 169 823 l 71 823 l 193 1039 l 371 1039 "},\u0396:{x_min:0,x_max:804.171875,ha:886,o:"m 804 835 l 251 182 l 793 182 l 793 0 l 0 0 l 0 176 l 551 829 l 11 829 l 11 1012 l 804 1012 l 804 835 "},R:{x_min:0,x_max:836.109375,ha:947,o:"m 836 0 l 608 0 q 588 53 596 20 q 581 144 581 86 q 581 179 581 162 q 581 215 581 197 q 553 345 581 306 q 428 393 518 393 l 208 393 l 208 0 l 0 0 l 0 1013 l 491 1013 q 720 944 630 1013 q 819 734 819 869 q 778 584 819 654 q 664 485 738 513 q 757 415 727 463 q 794 231 794 358 l 794 170 q 800 84 794 116 q 836 31 806 51 l 836 0 m 462 838 l 208 838 l 208 572 l 452 572 q 562 604 517 572 q 612 704 612 640 q 568 801 612 765 q 462 838 525 838 "},o:{x_min:0,x_max:764,ha:871,o:"m 380 -26 q 105 86 211 -26 q 0 371 0 199 q 104 660 0 545 q 380 775 209 775 q 658 659 552 775 q 764 371 764 544 q 658 86 764 199 q 380 -26 552 -26 m 379 141 q 515 216 466 141 q 557 373 557 280 q 515 530 557 465 q 379 607 466 607 q 245 530 294 607 q 204 373 204 465 q 245 217 204 282 q 379 141 294 141 "},"5":{x_min:59,x_max:767,ha:828,o:"m 767 319 q 644 59 767 158 q 382 -29 533 -29 q 158 43 247 -29 q 59 264 59 123 l 252 264 q 295 165 252 201 q 400 129 339 129 q 512 172 466 129 q 564 308 564 220 q 514 437 564 387 q 398 488 464 488 q 329 472 361 488 q 271 420 297 456 l 93 428 l 157 958 l 722 958 l 722 790 l 295 790 l 271 593 q 348 635 306 621 q 431 649 389 649 q 663 551 560 649 q 767 319 767 453 "},"7":{x_min:65.28125,x_max:762.5,ha:828,o:"m 762 808 q 521 435 604 626 q 409 0 438 244 l 205 0 q 313 422 227 234 q 548 789 387 583 l 65 789 l 65 958 l 762 958 l 762 808 "},K:{x_min:0,x_max:900,ha:996,o:"m 900 0 l 647 0 l 316 462 l 208 355 l 208 0 l 0 0 l 0 1013 l 208 1013 l 208 595 l 604 1013 l 863 1013 l 461 603 l 900 0 "},",":{x_min:0,x_max:206,ha:303,o:"m 206 5 q 150 -151 206 -88 q 0 -238 94 -213 l 0 -159 q 84 -100 56 -137 q 111 -2 111 -62 l 0 -2 l 0 205 l 206 205 l 206 5 "},d:{x_min:0,x_max:722,ha:836,o:"m 722 0 l 530 0 l 530 101 q 303 -26 449 -26 q 72 103 155 -26 q 0 373 0 214 q 72 642 0 528 q 305 775 156 775 q 433 743 373 775 q 530 656 492 712 l 530 1013 l 722 1013 l 722 0 m 361 600 q 234 523 280 600 q 196 372 196 458 q 233 220 196 286 q 358 143 278 143 q 489 216 442 143 q 530 369 530 280 q 491 522 530 456 q 361 600 443 600 "},"\xA8":{x_min:212,x_max:609,ha:933,o:"m 609 1046 l 453 1046 l 453 1216 l 609 1216 l 609 1046 m 369 1046 l 212 1046 l 212 1216 l 369 1216 l 369 1046 "},E:{x_min:0,x_max:761.109375,ha:824,o:"m 761 0 l 0 0 l 0 1013 l 734 1013 l 734 837 l 206 837 l 206 621 l 690 621 l 690 446 l 206 446 l 206 186 l 761 186 l 761 0 "},Y:{x_min:0,x_max:836,ha:931,o:"m 836 1013 l 532 376 l 532 0 l 322 0 l 322 376 l 0 1013 l 208 1013 l 427 576 l 626 1013 l 836 1013 "},'"':{x_min:0,x_max:357,ha:454,o:"m 357 604 l 225 604 l 225 988 l 357 988 l 357 604 m 132 604 l 0 604 l 0 988 l 132 988 l 132 604 "},"\u2039":{x_min:35.984375,x_max:791.671875,ha:828,o:"m 791 17 l 36 352 l 35 487 l 791 823 l 791 672 l 229 421 l 791 168 l 791 17 "},"\u201E":{x_min:0,x_max:483,ha:588,o:"m 206 5 q 150 -151 206 -88 q 0 -238 94 -213 l 0 -159 q 84 -100 56 -137 q 111 -2 111 -62 l 0 -2 l 0 205 l 206 205 l 206 5 m 483 5 q 427 -151 483 -88 q 277 -238 371 -213 l 277 -159 q 361 -100 334 -137 q 388 -2 388 -62 l 277 -2 l 277 205 l 483 205 l 483 5 "},\u03B4:{x_min:6,x_max:732,ha:835,o:"m 732 352 q 630 76 732 177 q 354 -25 529 -25 q 101 74 197 -25 q 6 333 6 174 q 89 581 6 480 q 323 690 178 690 q 66 864 201 787 l 66 1013 l 669 1013 l 669 856 l 348 856 q 532 729 461 789 q 673 566 625 651 q 732 352 732 465 m 419 551 q 259 496 321 551 q 198 344 198 441 q 238 208 198 267 q 357 140 283 140 q 484 203 437 140 q 526 344 526 260 q 499 466 526 410 q 419 551 473 521 "},\u03AD:{x_min:16.671875,x_max:652.78125,ha:742,o:"m 652 259 q 565 49 652 123 q 340 -25 479 -25 q 102 39 188 -25 q 16 197 16 104 q 45 299 16 250 q 134 390 75 348 q 58 456 86 419 q 25 552 25 502 q 120 717 25 653 q 322 776 208 776 q 537 710 456 776 q 625 508 625 639 l 445 508 q 415 585 445 563 q 327 608 386 608 q 254 590 293 608 q 215 544 215 573 q 252 469 215 490 q 336 453 280 453 q 369 455 347 453 q 400 456 391 456 l 400 308 l 329 308 q 247 291 280 308 q 204 223 204 269 q 255 154 204 172 q 345 143 286 143 q 426 174 398 143 q 454 259 454 206 l 652 259 m 579 1039 l 377 823 l 279 823 l 401 1039 l 579 1039 "},\u03C9:{x_min:0,x_max:945,ha:1051,o:"m 565 323 l 565 289 q 577 190 565 221 q 651 142 597 142 q 718 189 694 142 q 742 365 742 237 q 703 565 742 462 q 610 749 671 650 l 814 749 q 910 547 876 650 q 945 337 945 444 q 874 96 945 205 q 668 -29 793 -29 q 551 0 608 -29 q 470 78 495 30 q 390 0 444 28 q 276 -29 337 -29 q 69 96 149 -29 q 0 337 0 204 q 36 553 0 444 q 130 749 68 650 l 334 749 q 241 565 273 650 q 203 365 203 461 q 219 222 203 279 q 292 142 243 142 q 360 183 342 142 q 373 271 373 211 q 372 298 372 285 q 372 323 372 311 l 372 528 l 566 528 l 565 323 "},"\xB4":{x_min:0,x_max:132,ha:299,o:"m 132 604 l 0 604 l 0 988 l 132 988 l 132 604 "},"\xB1":{x_min:29,x_max:798,ha:828,o:"m 798 480 l 484 480 l 484 254 l 344 254 l 344 480 l 29 480 l 29 615 l 344 615 l 344 842 l 484 842 l 484 615 l 798 615 l 798 480 m 798 0 l 29 0 l 29 136 l 798 136 l 798 0 "},"|":{x_min:0,x_max:143,ha:240,o:"m 143 462 l 0 462 l 0 984 l 143 984 l 143 462 m 143 -242 l 0 -242 l 0 280 l 143 280 l 143 -242 "},\u03CB:{x_min:0,x_max:656,ha:767,o:"m 535 810 l 406 810 l 406 952 l 535 952 l 535 810 m 271 810 l 142 810 l 142 952 l 271 952 l 271 810 m 656 417 q 568 55 656 146 q 326 -25 490 -25 q 59 97 137 -25 q 0 369 0 192 l 0 748 l 200 748 l 200 369 q 216 222 200 268 q 326 142 245 142 q 440 247 411 142 q 456 422 456 304 l 456 748 l 656 748 l 656 417 "},"\xA7":{x_min:0,x_max:633,ha:731,o:"m 633 469 q 601 356 633 406 q 512 274 569 305 q 570 197 548 242 q 593 105 593 152 q 501 -76 593 -5 q 301 -142 416 -142 q 122 -82 193 -142 q 43 108 43 -15 l 212 108 q 251 27 220 53 q 321 1 283 1 q 389 23 360 1 q 419 83 419 46 q 310 194 419 139 q 108 297 111 295 q 0 476 0 372 q 33 584 0 537 q 120 659 62 626 q 72 720 91 686 q 53 790 53 755 q 133 978 53 908 q 312 1042 207 1042 q 483 984 412 1042 q 574 807 562 921 l 409 807 q 379 875 409 851 q 307 900 349 900 q 244 881 270 900 q 218 829 218 862 q 324 731 218 781 q 524 636 506 647 q 633 469 633 565 m 419 334 q 473 411 473 372 q 451 459 473 436 q 390 502 430 481 l 209 595 q 167 557 182 577 q 153 520 153 537 q 187 461 153 491 q 263 413 212 440 l 419 334 "},b:{x_min:0,x_max:722,ha:822,o:"m 416 -26 q 289 6 346 -26 q 192 101 232 39 l 192 0 l 0 0 l 0 1013 l 192 1013 l 192 656 q 286 743 226 712 q 415 775 346 775 q 649 644 564 775 q 722 374 722 533 q 649 106 722 218 q 416 -26 565 -26 m 361 600 q 232 524 279 600 q 192 371 192 459 q 229 221 192 284 q 357 145 275 145 q 487 221 441 145 q 526 374 526 285 q 488 523 526 460 q 361 600 442 600 "},q:{x_min:0,x_max:722,ha:833,o:"m 722 -298 l 530 -298 l 530 97 q 306 -25 449 -25 q 73 104 159 -25 q 0 372 0 216 q 72 643 0 529 q 305 775 156 775 q 430 742 371 775 q 530 654 488 709 l 530 750 l 722 750 l 722 -298 m 360 601 q 234 527 278 601 q 197 378 197 466 q 233 225 197 291 q 357 144 277 144 q 488 217 441 144 q 530 370 530 282 q 491 523 530 459 q 360 601 443 601 "},\u03A9:{x_min:-.03125,x_max:1008.53125,ha:1108,o:"m 1008 0 l 589 0 l 589 199 q 717 368 670 265 q 764 580 764 471 q 698 778 764 706 q 504 855 629 855 q 311 773 380 855 q 243 563 243 691 q 289 360 243 458 q 419 199 336 262 l 419 0 l 0 0 l 0 176 l 202 176 q 77 355 123 251 q 32 569 32 459 q 165 908 32 776 q 505 1040 298 1040 q 844 912 711 1040 q 977 578 977 785 q 931 362 977 467 q 805 176 886 256 l 1008 176 l 1008 0 "},\u03CD:{x_min:0,x_max:656,ha:767,o:"m 656 417 q 568 55 656 146 q 326 -25 490 -25 q 59 97 137 -25 q 0 369 0 192 l 0 748 l 200 748 l 201 369 q 218 222 201 269 q 326 142 245 142 q 440 247 411 142 q 456 422 456 304 l 456 748 l 656 748 l 656 417 m 579 1039 l 378 823 l 279 823 l 401 1039 l 579 1039 "},z:{x_min:0,x_max:663.890625,ha:753,o:"m 663 0 l 0 0 l 0 154 l 411 591 l 25 591 l 25 749 l 650 749 l 650 584 l 245 165 l 663 165 l 663 0 "},"\u2122":{x_min:0,x_max:951,ha:1063,o:"m 405 921 l 255 921 l 255 506 l 149 506 l 149 921 l 0 921 l 0 1013 l 405 1013 l 405 921 m 951 506 l 852 506 l 852 916 l 750 506 l 643 506 l 539 915 l 539 506 l 442 506 l 442 1013 l 595 1012 l 695 625 l 794 1013 l 951 1013 l 951 506 "},\u03AE:{x_min:0,x_max:669,ha:779,o:"m 669 -278 l 469 -278 l 469 390 q 448 526 469 473 q 348 606 417 606 q 244 553 288 606 q 201 441 201 501 l 201 0 l 0 0 l 0 749 l 201 749 l 201 665 q 301 744 244 715 q 423 774 359 774 q 606 685 538 774 q 669 484 669 603 l 669 -278 m 495 1039 l 293 823 l 195 823 l 317 1039 l 495 1039 "},\u0398:{x_min:0,x_max:993,ha:1092,o:"m 497 -29 q 133 127 272 -29 q 0 505 0 277 q 133 883 0 733 q 497 1040 272 1040 q 861 883 722 1040 q 993 505 993 733 q 861 127 993 277 q 497 -29 722 -29 m 497 154 q 711 266 631 154 q 782 506 782 367 q 712 746 782 648 q 497 858 634 858 q 281 746 361 858 q 211 506 211 648 q 280 266 211 365 q 497 154 359 154 m 676 430 l 316 430 l 316 593 l 676 593 l 676 430 "},"\xAE":{x_min:3,x_max:1007,ha:1104,o:"m 507 -6 q 129 153 269 -6 q 3 506 3 298 q 127 857 3 713 q 502 1017 266 1017 q 880 855 740 1017 q 1007 502 1007 711 q 882 152 1007 295 q 507 -6 743 -6 m 502 934 q 184 800 302 934 q 79 505 79 680 q 184 210 79 331 q 501 76 302 76 q 819 210 701 76 q 925 507 925 331 q 820 800 925 682 q 502 934 704 934 m 782 190 l 639 190 q 627 225 632 202 q 623 285 623 248 l 623 326 q 603 411 623 384 q 527 439 584 439 l 388 439 l 388 190 l 257 190 l 257 829 l 566 829 q 709 787 654 829 q 772 654 772 740 q 746 559 772 604 q 675 497 720 514 q 735 451 714 483 q 756 341 756 419 l 756 299 q 760 244 756 265 q 782 212 764 223 l 782 190 m 546 718 l 388 718 l 388 552 l 541 552 q 612 572 584 552 q 641 635 641 593 q 614 695 641 672 q 546 718 587 718 "},"~":{x_min:0,x_max:851,ha:949,o:"m 851 968 q 795 750 851 831 q 599 656 730 656 q 406 744 506 656 q 259 832 305 832 q 162 775 193 832 q 139 656 139 730 l 0 656 q 58 871 0 787 q 251 968 124 968 q 442 879 341 968 q 596 791 544 791 q 691 849 663 791 q 712 968 712 892 l 851 968 "},\u0395:{x_min:0,x_max:761.546875,ha:824,o:"m 761 0 l 0 0 l 0 1012 l 735 1012 l 735 836 l 206 836 l 206 621 l 690 621 l 690 446 l 206 446 l 206 186 l 761 186 l 761 0 "},"\xB3":{x_min:0,x_max:467,ha:564,o:"m 467 555 q 393 413 467 466 q 229 365 325 365 q 70 413 134 365 q 0 565 0 467 l 123 565 q 163 484 131 512 q 229 461 190 461 q 299 486 269 461 q 329 553 329 512 q 281 627 329 607 q 187 641 248 641 l 187 722 q 268 737 237 722 q 312 804 312 758 q 285 859 312 837 q 224 882 259 882 q 165 858 189 882 q 135 783 140 834 l 12 783 q 86 930 20 878 q 230 976 145 976 q 379 931 314 976 q 444 813 444 887 q 423 744 444 773 q 365 695 402 716 q 439 640 412 676 q 467 555 467 605 "},"[":{x_min:0,x_max:347.21875,ha:444,o:"m 347 -300 l 0 -300 l 0 1013 l 347 1013 l 347 866 l 188 866 l 188 -154 l 347 -154 l 347 -300 "},L:{x_min:0,x_max:704.171875,ha:763,o:"m 704 0 l 0 0 l 0 1013 l 208 1013 l 208 186 l 704 186 l 704 0 "},\u03C3:{x_min:0,x_max:851.3125,ha:940,o:"m 851 594 l 712 594 q 761 369 761 485 q 658 83 761 191 q 379 -25 555 -25 q 104 87 208 -25 q 0 372 0 200 q 103 659 0 544 q 378 775 207 775 q 464 762 407 775 q 549 750 521 750 l 851 750 l 851 594 m 379 142 q 515 216 466 142 q 557 373 557 280 q 515 530 557 465 q 379 608 465 608 q 244 530 293 608 q 203 373 203 465 q 244 218 203 283 q 379 142 293 142 "},\u03B6:{x_min:0,x_max:622,ha:701,o:"m 622 -32 q 604 -158 622 -98 q 551 -278 587 -218 l 373 -278 q 426 -180 406 -229 q 446 -80 446 -131 q 421 -22 446 -37 q 354 -8 397 -8 q 316 -9 341 -8 q 280 -11 291 -11 q 75 69 150 -11 q 0 283 0 150 q 87 596 0 437 q 291 856 162 730 l 47 856 l 47 1013 l 592 1013 l 592 904 q 317 660 422 800 q 197 318 197 497 q 306 141 197 169 q 510 123 408 131 q 622 -32 622 102 "},\u03B8:{x_min:0,x_max:714,ha:817,o:"m 357 1022 q 633 833 534 1022 q 714 486 714 679 q 634 148 714 288 q 354 -25 536 -25 q 79 147 175 -25 q 0 481 0 288 q 79 831 0 679 q 357 1022 177 1022 m 510 590 q 475 763 510 687 q 351 862 430 862 q 233 763 272 862 q 204 590 204 689 l 510 590 m 510 440 l 204 440 q 233 251 204 337 q 355 131 274 131 q 478 248 434 131 q 510 440 510 337 "},\u039F:{x_min:0,x_max:995,ha:1092,o:"m 497 -29 q 133 127 272 -29 q 0 505 0 277 q 132 883 0 733 q 497 1040 270 1040 q 861 883 722 1040 q 995 505 995 733 q 862 127 995 277 q 497 -29 724 -29 m 497 154 q 711 266 632 154 q 781 506 781 365 q 711 745 781 647 q 497 857 632 857 q 283 747 361 857 q 213 506 213 647 q 282 266 213 365 q 497 154 361 154 "},\u0393:{x_min:0,x_max:703.84375,ha:742,o:"m 703 836 l 208 836 l 208 0 l 0 0 l 0 1012 l 703 1012 l 703 836 "}," ":{x_min:0,x_max:0,ha:375},"%":{x_min:0,x_max:1111,ha:1213,o:"m 861 484 q 1048 404 979 484 q 1111 228 1111 332 q 1048 51 1111 123 q 859 -29 979 -29 q 672 50 740 -29 q 610 227 610 122 q 672 403 610 331 q 861 484 741 484 m 861 120 q 939 151 911 120 q 967 226 967 183 q 942 299 967 270 q 861 333 912 333 q 783 301 811 333 q 756 226 756 269 q 783 151 756 182 q 861 120 810 120 m 904 984 l 316 -28 l 205 -29 l 793 983 l 904 984 m 250 984 q 436 904 366 984 q 499 730 499 832 q 436 552 499 626 q 248 472 366 472 q 62 552 132 472 q 0 728 0 624 q 62 903 0 831 q 250 984 132 984 m 249 835 q 169 801 198 835 q 140 725 140 768 q 167 652 140 683 q 247 621 195 621 q 327 654 298 621 q 357 730 357 687 q 329 803 357 772 q 249 835 301 835 "},P:{x_min:0,x_max:771,ha:838,o:"m 208 361 l 208 0 l 0 0 l 0 1013 l 450 1013 q 682 919 593 1013 q 771 682 771 826 q 687 452 771 544 q 466 361 604 361 l 208 361 m 421 837 l 208 837 l 208 544 l 410 544 q 525 579 480 544 q 571 683 571 615 q 527 792 571 747 q 421 837 484 837 "},\u0388:{x_min:0,x_max:1172.546875,ha:1235,o:"m 1172 0 l 411 0 l 411 1012 l 1146 1012 l 1146 836 l 617 836 l 617 621 l 1101 621 l 1101 446 l 617 446 l 617 186 l 1172 186 l 1172 0 m 313 1035 l 98 780 l 0 780 l 136 1035 l 313 1035 "},\u038F:{x_min:.4375,x_max:1189.546875,ha:1289,o:"m 1189 0 l 770 0 l 770 199 q 897 369 849 263 q 945 580 945 474 q 879 778 945 706 q 685 855 810 855 q 492 773 561 855 q 424 563 424 691 q 470 360 424 458 q 600 199 517 262 l 600 0 l 180 0 l 180 176 l 383 176 q 258 355 304 251 q 213 569 213 459 q 346 908 213 776 q 686 1040 479 1040 q 1025 912 892 1040 q 1158 578 1158 785 q 1112 362 1158 467 q 986 176 1067 256 l 1189 176 l 1189 0 m 314 1092 l 99 837 l 0 837 l 136 1092 l 314 1092 "},_:{x_min:61.109375,x_max:766.671875,ha:828,o:"m 766 -333 l 61 -333 l 61 -190 l 766 -190 l 766 -333 "},\u03AA:{x_min:-56,x_max:342,ha:503,o:"m 342 1046 l 186 1046 l 186 1215 l 342 1215 l 342 1046 m 101 1046 l -56 1046 l -56 1215 l 101 1215 l 101 1046 m 249 0 l 41 0 l 41 1012 l 249 1012 l 249 0 "},"+":{x_min:43,x_max:784,ha:828,o:"m 784 353 l 483 353 l 483 0 l 343 0 l 343 353 l 43 353 l 43 489 l 343 489 l 343 840 l 483 840 l 483 489 l 784 489 l 784 353 "},"\xBD":{x_min:0,x_max:1090,ha:1188,o:"m 1090 380 q 992 230 1090 301 q 779 101 886 165 q 822 94 784 95 q 924 93 859 93 l 951 93 l 973 93 l 992 93 l 1009 93 q 1046 93 1027 93 q 1085 93 1066 93 l 1085 0 l 650 0 l 654 38 q 815 233 665 137 q 965 376 965 330 q 936 436 965 412 q 869 461 908 461 q 806 435 831 461 q 774 354 780 409 l 659 354 q 724 505 659 451 q 870 554 783 554 q 1024 506 958 554 q 1090 380 1090 459 m 868 998 l 268 -28 l 154 -27 l 757 999 l 868 998 m 272 422 l 147 422 l 147 799 l 0 799 l 0 875 q 126 900 91 875 q 170 973 162 926 l 272 973 l 272 422 "},\u03A1:{x_min:0,x_max:771,ha:838,o:"m 208 361 l 208 0 l 0 0 l 0 1012 l 450 1012 q 682 919 593 1012 q 771 681 771 826 q 687 452 771 544 q 466 361 604 361 l 208 361 m 422 836 l 209 836 l 209 544 l 410 544 q 525 579 480 544 q 571 683 571 614 q 527 791 571 747 q 422 836 484 836 "},"'":{x_min:0,x_max:192,ha:289,o:"m 192 834 q 137 692 192 751 q 0 626 82 632 l 0 697 q 101 830 101 726 l 0 830 l 0 1013 l 192 1013 l 192 834 "},\u00AA:{x_min:0,x_max:350,ha:393,o:"m 350 625 l 245 625 q 237 648 241 636 q 233 672 233 661 q 117 611 192 611 q 33 643 66 611 q 0 727 0 675 q 116 846 0 828 q 233 886 233 864 q 211 919 233 907 q 168 931 190 931 q 108 877 108 931 l 14 877 q 56 977 14 942 q 165 1013 98 1013 q 270 987 224 1013 q 329 903 329 955 l 329 694 q 332 661 329 675 q 350 641 336 648 l 350 625 m 233 774 l 233 809 q 151 786 180 796 q 97 733 97 768 q 111 700 97 712 q 149 689 126 689 q 210 713 187 689 q 233 774 233 737 "},"\u0385":{x_min:57,x_max:584,ha:753,o:"m 584 810 l 455 810 l 455 952 l 584 952 l 584 810 m 521 1064 l 305 810 l 207 810 l 343 1064 l 521 1064 m 186 810 l 57 810 l 57 952 l 186 952 l 186 810 "},T:{x_min:0,x_max:809,ha:894,o:"m 809 831 l 509 831 l 509 0 l 299 0 l 299 831 l 0 831 l 0 1013 l 809 1013 l 809 831 "},\u03A6:{x_min:0,x_max:949,ha:1032,o:"m 566 0 l 385 0 l 385 121 q 111 230 222 121 q 0 508 0 340 q 112 775 0 669 q 385 892 219 875 l 385 1013 l 566 1013 l 566 892 q 836 776 732 875 q 949 507 949 671 q 838 231 949 341 q 566 121 728 121 l 566 0 m 566 285 q 701 352 650 285 q 753 508 753 419 q 703 658 753 597 q 566 729 653 720 l 566 285 m 385 285 l 385 729 q 245 661 297 717 q 193 516 193 604 q 246 356 193 427 q 385 285 300 285 "},j:{x_min:-45.828125,x_max:242,ha:361,o:"m 242 830 l 42 830 l 42 1013 l 242 1013 l 242 830 m 242 -119 q 180 -267 242 -221 q 20 -308 127 -308 l -45 -308 l -45 -140 l -24 -140 q 25 -130 8 -140 q 42 -88 42 -120 l 42 748 l 242 748 l 242 -119 "},\u03A3:{x_min:0,x_max:772.21875,ha:849,o:"m 772 0 l 0 0 l 0 140 l 368 526 l 18 862 l 18 1012 l 740 1012 l 740 836 l 315 836 l 619 523 l 298 175 l 772 175 l 772 0 "},"1":{x_min:197.609375,x_max:628,ha:828,o:"m 628 0 l 434 0 l 434 674 l 197 674 l 197 810 q 373 837 318 810 q 468 984 450 876 l 628 984 l 628 0 "},"\u203A":{x_min:36.109375,x_max:792,ha:828,o:"m 792 352 l 36 17 l 36 168 l 594 420 l 36 672 l 36 823 l 792 487 l 792 352 "},"<":{x_min:35.984375,x_max:791.671875,ha:828,o:"m 791 17 l 36 352 l 35 487 l 791 823 l 791 672 l 229 421 l 791 168 l 791 17 "},"\xA3":{x_min:0,x_max:716.546875,ha:814,o:"m 716 38 q 603 -9 658 5 q 502 -24 548 -24 q 398 -10 451 -24 q 239 25 266 25 q 161 12 200 25 q 77 -29 122 0 l 0 113 q 110 211 81 174 q 151 315 151 259 q 117 440 151 365 l 0 440 l 0 515 l 73 515 q 35 610 52 560 q 15 710 15 671 q 119 910 15 831 q 349 984 216 984 q 570 910 480 984 q 693 668 674 826 l 501 668 q 455 791 501 746 q 353 830 414 830 q 256 795 298 830 q 215 705 215 760 q 249 583 215 655 q 283 515 266 548 l 479 515 l 479 440 l 309 440 q 316 394 313 413 q 319 355 319 374 q 287 241 319 291 q 188 135 263 205 q 262 160 225 152 q 332 168 298 168 q 455 151 368 168 q 523 143 500 143 q 588 152 558 143 q 654 189 617 162 l 716 38 "},t:{x_min:0,x_max:412,ha:511,o:"m 412 -6 q 349 -8 391 -6 q 287 -11 307 -11 q 137 38 177 -11 q 97 203 97 87 l 97 609 l 0 609 l 0 749 l 97 749 l 97 951 l 297 951 l 297 749 l 412 749 l 412 609 l 297 609 l 297 191 q 315 152 297 162 q 366 143 334 143 q 389 143 378 143 q 412 143 400 143 l 412 -6 "},"\xAC":{x_min:0,x_max:704,ha:801,o:"m 704 93 l 551 93 l 551 297 l 0 297 l 0 450 l 704 450 l 704 93 "},\u03BB:{x_min:0,x_max:701.390625,ha:775,o:"m 701 0 l 491 0 l 345 444 l 195 0 l 0 0 l 238 697 l 131 1013 l 334 1013 l 701 0 "},W:{x_min:0,x_max:1291.671875,ha:1399,o:"m 1291 1013 l 1002 0 l 802 0 l 645 777 l 490 0 l 288 0 l 0 1013 l 215 1013 l 388 298 l 534 1012 l 757 1013 l 904 299 l 1076 1013 l 1291 1013 "},">":{x_min:36.109375,x_max:792,ha:828,o:"m 792 352 l 36 17 l 36 168 l 594 420 l 36 672 l 36 823 l 792 487 l 792 352 "},v:{x_min:0,x_max:740.28125,ha:828,o:"m 740 749 l 473 0 l 266 0 l 0 749 l 222 749 l 373 211 l 529 749 l 740 749 "},\u03C4:{x_min:.28125,x_max:618.734375,ha:699,o:"m 618 593 l 409 593 l 409 0 l 210 0 l 210 593 l 0 593 l 0 749 l 618 749 l 618 593 "},\u03BE:{x_min:0,x_max:640,ha:715,o:"m 640 -14 q 619 -157 640 -84 q 563 -299 599 -230 l 399 -299 q 442 -194 433 -223 q 468 -85 468 -126 q 440 -25 468 -41 q 368 -10 412 -10 q 333 -11 355 -10 q 302 -13 311 -13 q 91 60 179 -13 q 0 259 0 138 q 56 426 0 354 q 201 530 109 493 q 106 594 144 553 q 65 699 65 642 q 94 787 65 747 q 169 856 123 828 l 22 856 l 22 1013 l 597 1013 l 597 856 l 497 857 q 345 840 398 857 q 257 736 257 812 q 366 614 257 642 q 552 602 416 602 l 552 446 l 513 446 q 313 425 379 446 q 199 284 199 389 q 312 162 199 184 q 524 136 418 148 q 640 -14 640 105 "},"&":{x_min:-1,x_max:910.109375,ha:1007,o:"m 910 -1 l 676 -1 l 607 83 q 291 -47 439 -47 q 50 100 135 -47 q -1 273 -1 190 q 51 431 -1 357 q 218 568 104 505 q 151 661 169 629 q 120 769 120 717 q 201 951 120 885 q 382 1013 276 1013 q 555 957 485 1013 q 635 789 635 894 q 584 644 635 709 q 468 539 548 597 l 615 359 q 664 527 654 440 l 844 527 q 725 223 824 359 l 910 -1 m 461 787 q 436 848 461 826 q 381 870 412 870 q 325 849 349 870 q 301 792 301 829 q 324 719 301 757 q 372 660 335 703 q 430 714 405 680 q 461 787 461 753 m 500 214 l 318 441 q 198 286 198 363 q 225 204 198 248 q 347 135 268 135 q 425 153 388 135 q 500 214 462 172 "},\u039B:{x_min:0,x_max:894.453125,ha:974,o:"m 894 0 l 666 0 l 447 757 l 225 0 l 0 0 l 344 1013 l 547 1013 l 894 0 "},I:{x_min:41,x_max:249,ha:365,o:"m 249 0 l 41 0 l 41 1013 l 249 1013 l 249 0 "},G:{x_min:0,x_max:971,ha:1057,o:"m 971 -1 l 829 -1 l 805 118 q 479 -29 670 -29 q 126 133 261 -29 q 0 509 0 286 q 130 884 0 737 q 493 1040 268 1040 q 790 948 659 1040 q 961 698 920 857 l 736 698 q 643 813 709 769 q 500 857 578 857 q 285 746 364 857 q 213 504 213 644 q 285 263 213 361 q 505 154 365 154 q 667 217 598 154 q 761 374 736 280 l 548 374 l 548 548 l 971 548 l 971 -1 "},\u03B0:{x_min:0,x_max:655,ha:767,o:"m 583 810 l 454 810 l 454 952 l 583 952 l 583 810 m 186 810 l 57 809 l 57 952 l 186 952 l 186 810 m 516 1039 l 315 823 l 216 823 l 338 1039 l 516 1039 m 655 417 q 567 55 655 146 q 326 -25 489 -25 q 59 97 137 -25 q 0 369 0 192 l 0 748 l 200 748 l 201 369 q 218 222 201 269 q 326 142 245 142 q 439 247 410 142 q 455 422 455 304 l 455 748 l 655 748 l 655 417 "},"`":{x_min:0,x_max:190,ha:288,o:"m 190 654 l 0 654 l 0 830 q 55 970 0 909 q 190 1040 110 1031 l 190 969 q 111 922 134 952 q 88 836 88 892 l 190 836 l 190 654 "},"\xB7":{x_min:0,x_max:207,ha:304,o:"m 207 528 l 0 528 l 0 735 l 207 735 l 207 528 "},\u03A5:{x_min:-.21875,x_max:836.171875,ha:914,o:"m 836 1013 l 532 376 l 532 0 l 322 0 l 322 376 l 0 1013 l 208 1013 l 427 576 l 626 1013 l 836 1013 "},r:{x_min:0,x_max:431.9375,ha:513,o:"m 431 564 q 269 536 320 564 q 200 395 200 498 l 200 0 l 0 0 l 0 748 l 183 748 l 183 618 q 285 731 224 694 q 431 768 345 768 l 431 564 "},x:{x_min:0,x_max:738.890625,ha:826,o:"m 738 0 l 504 0 l 366 238 l 230 0 l 0 0 l 252 382 l 11 749 l 238 749 l 372 522 l 502 749 l 725 749 l 488 384 l 738 0 "},\u03BC:{x_min:0,x_max:647,ha:754,o:"m 647 0 l 477 0 l 477 68 q 411 9 448 30 q 330 -11 374 -11 q 261 3 295 -11 q 199 43 226 18 l 199 -278 l 0 -278 l 0 749 l 199 749 l 199 358 q 216 222 199 268 q 322 152 244 152 q 435 240 410 152 q 448 401 448 283 l 448 749 l 647 749 l 647 0 "},h:{x_min:0,x_max:669,ha:782,o:"m 669 0 l 469 0 l 469 390 q 449 526 469 472 q 353 607 420 607 q 248 554 295 607 q 201 441 201 501 l 201 0 l 0 0 l 0 1013 l 201 1013 l 201 665 q 303 743 245 715 q 425 772 362 772 q 609 684 542 772 q 669 484 669 605 l 669 0 "},".":{x_min:0,x_max:206,ha:303,o:"m 206 0 l 0 0 l 0 207 l 206 207 l 206 0 "},\u03C6:{x_min:-1,x_max:921,ha:990,o:"m 542 -278 l 367 -278 l 367 -22 q 99 92 200 -22 q -1 376 -1 206 q 72 627 -1 520 q 288 769 151 742 l 288 581 q 222 495 243 550 q 202 378 202 439 q 240 228 202 291 q 367 145 285 157 l 367 776 l 515 776 q 807 667 694 776 q 921 379 921 558 q 815 93 921 209 q 542 -22 709 -22 l 542 -278 m 542 145 q 672 225 625 145 q 713 381 713 291 q 671 536 713 470 q 542 611 624 611 l 542 145 "},";":{x_min:0,x_max:208,ha:306,o:"m 208 528 l 0 528 l 0 735 l 208 735 l 208 528 m 208 6 q 152 -151 208 -89 q 0 -238 96 -212 l 0 -158 q 87 -100 61 -136 q 113 0 113 -65 l 0 0 l 0 207 l 208 207 l 208 6 "},f:{x_min:0,x_max:424,ha:525,o:"m 424 609 l 300 609 l 300 0 l 107 0 l 107 609 l 0 609 l 0 749 l 107 749 q 145 949 107 894 q 328 1019 193 1019 l 424 1015 l 424 855 l 362 855 q 312 841 324 855 q 300 797 300 827 q 300 773 300 786 q 300 749 300 761 l 424 749 l 424 609 "},"\u201C":{x_min:0,x_max:468,ha:567,o:"m 190 631 l 0 631 l 0 807 q 55 947 0 885 q 190 1017 110 1010 l 190 947 q 88 813 88 921 l 190 813 l 190 631 m 468 631 l 278 631 l 278 807 q 333 947 278 885 q 468 1017 388 1010 l 468 947 q 366 813 366 921 l 468 813 l 468 631 "},A:{x_min:0,x_max:966.671875,ha:1069,o:"m 966 0 l 747 0 l 679 208 l 286 208 l 218 0 l 0 0 l 361 1013 l 600 1013 l 966 0 m 623 376 l 480 810 l 340 376 l 623 376 "},"6":{x_min:57,x_max:771,ha:828,o:"m 744 734 l 544 734 q 500 802 533 776 q 425 828 466 828 q 315 769 359 828 q 264 571 264 701 q 451 638 343 638 q 691 537 602 638 q 771 315 771 449 q 683 79 771 176 q 420 -29 586 -29 q 134 123 227 -29 q 57 455 57 250 q 184 865 57 721 q 452 988 293 988 q 657 916 570 988 q 744 734 744 845 m 426 128 q 538 178 498 128 q 578 300 578 229 q 538 422 578 372 q 415 479 493 479 q 303 430 342 479 q 264 313 264 381 q 308 184 264 240 q 426 128 352 128 "},"\u2018":{x_min:0,x_max:190,ha:289,o:"m 190 631 l 0 631 l 0 807 q 55 947 0 885 q 190 1017 110 1010 l 190 947 q 88 813 88 921 l 190 813 l 190 631 "},\u03CA:{x_min:-55,x_max:337,ha:389,o:"m 337 810 l 208 810 l 208 952 l 337 952 l 337 810 m 74 810 l -55 810 l -55 952 l 74 952 l 74 810 m 242 0 l 42 0 l 42 748 l 242 748 l 242 0 "},\u03C0:{x_min:.5,x_max:838.890625,ha:938,o:"m 838 593 l 750 593 l 750 0 l 549 0 l 549 593 l 287 593 l 287 0 l 88 0 l 88 593 l 0 593 l 0 749 l 838 749 l 838 593 "},\u03AC:{x_min:-1,x_max:722,ha:835,o:"m 722 0 l 531 0 l 530 101 q 433 8 491 41 q 304 -25 375 -25 q 72 104 157 -25 q -1 372 -1 216 q 72 643 -1 530 q 308 775 158 775 q 433 744 375 775 q 528 656 491 713 l 528 749 l 722 749 l 722 0 m 361 601 q 233 527 277 601 q 196 375 196 464 q 232 224 196 288 q 358 144 277 144 q 487 217 441 144 q 528 370 528 281 q 489 523 528 457 q 361 601 443 601 m 579 1039 l 377 823 l 279 823 l 401 1039 l 579 1039 "},O:{x_min:0,x_max:994,ha:1094,o:"m 497 -29 q 133 127 272 -29 q 0 505 0 277 q 131 883 0 733 q 497 1040 270 1040 q 860 883 721 1040 q 994 505 994 733 q 862 127 994 277 q 497 -29 723 -29 m 497 154 q 710 266 631 154 q 780 506 780 365 q 710 745 780 647 q 497 857 631 857 q 283 747 361 857 q 213 506 213 647 q 282 266 213 365 q 497 154 361 154 "},n:{x_min:0,x_max:669,ha:782,o:"m 669 0 l 469 0 l 469 452 q 442 553 469 513 q 352 601 412 601 q 245 553 290 601 q 200 441 200 505 l 200 0 l 0 0 l 0 748 l 194 748 l 194 659 q 289 744 230 713 q 416 775 349 775 q 600 700 531 775 q 669 509 669 626 l 669 0 "},"3":{x_min:61,x_max:767,ha:828,o:"m 767 290 q 653 51 767 143 q 402 -32 548 -32 q 168 48 262 -32 q 61 300 61 140 l 250 300 q 298 173 250 219 q 405 132 343 132 q 514 169 471 132 q 563 282 563 211 q 491 405 563 369 q 343 432 439 432 l 343 568 q 472 592 425 568 q 534 701 534 626 q 493 793 534 758 q 398 829 453 829 q 306 789 344 829 q 268 669 268 749 l 80 669 q 182 909 80 823 q 410 986 274 986 q 633 916 540 986 q 735 719 735 840 q 703 608 735 656 q 615 522 672 561 q 727 427 687 486 q 767 290 767 369 "},"9":{x_min:58,x_max:769,ha:828,o:"m 769 492 q 646 90 769 232 q 384 -33 539 -33 q 187 35 271 -33 q 83 224 98 107 l 282 224 q 323 154 286 182 q 404 127 359 127 q 513 182 471 127 q 563 384 563 248 q 475 335 532 355 q 372 315 418 315 q 137 416 224 315 q 58 642 58 507 q 144 877 58 781 q 407 984 239 984 q 694 827 602 984 q 769 492 769 699 m 416 476 q 525 521 488 476 q 563 632 563 566 q 521 764 563 709 q 403 826 474 826 q 297 773 337 826 q 258 649 258 720 q 295 530 258 577 q 416 476 339 476 "},l:{x_min:41,x_max:240,ha:363,o:"m 240 0 l 41 0 l 41 1013 l 240 1013 l 240 0 "},"\xA4":{x_min:40.265625,x_max:727.203125,ha:825,o:"m 727 792 l 594 659 q 620 552 620 609 q 598 459 620 504 l 725 331 l 620 224 l 491 352 q 382 331 443 331 q 273 352 322 331 l 144 224 l 40 330 l 167 459 q 147 552 147 501 q 172 658 147 608 l 40 794 l 147 898 l 283 759 q 383 776 330 776 q 482 759 434 776 l 620 898 l 727 792 m 383 644 q 308 617 334 644 q 283 551 283 590 q 309 489 283 517 q 381 462 335 462 q 456 488 430 462 q 482 554 482 515 q 455 616 482 588 q 383 644 429 644 "},\u03BA:{x_min:0,x_max:691.84375,ha:779,o:"m 691 0 l 479 0 l 284 343 l 196 252 l 196 0 l 0 0 l 0 749 l 196 749 l 196 490 l 440 749 l 677 749 l 416 479 l 691 0 "},"4":{x_min:53,x_max:775.21875,ha:828,o:"m 775 213 l 660 213 l 660 0 l 470 0 l 470 213 l 53 213 l 53 384 l 416 958 l 660 958 l 660 370 l 775 370 l 775 213 m 474 364 l 474 786 l 204 363 l 474 364 "},p:{x_min:0,x_max:722,ha:824,o:"m 415 -26 q 287 4 346 -26 q 192 92 228 34 l 192 -298 l 0 -298 l 0 750 l 192 750 l 192 647 q 289 740 230 706 q 416 775 347 775 q 649 645 566 775 q 722 375 722 534 q 649 106 722 218 q 415 -26 564 -26 m 363 603 q 232 529 278 603 q 192 375 192 465 q 230 222 192 286 q 360 146 276 146 q 487 221 441 146 q 526 371 526 285 q 488 523 526 458 q 363 603 443 603 "},"\u2021":{x_min:0,x_max:809,ha:894,o:"m 299 621 l 0 621 l 0 804 l 299 804 l 299 1011 l 509 1011 l 509 804 l 809 804 l 809 621 l 509 621 l 509 387 l 809 387 l 809 205 l 509 205 l 509 0 l 299 0 l 299 205 l 0 205 l 0 387 l 299 387 l 299 621 "},\u03C8:{x_min:0,x_max:875,ha:979,o:"m 522 142 q 657 274 620 163 q 671 352 671 316 l 671 748 l 875 748 l 875 402 q 806 134 875 240 q 525 -22 719 -1 l 525 -278 l 349 -278 l 349 -22 q 65 135 152 -1 q 0 402 0 238 l 0 748 l 204 748 l 204 352 q 231 240 204 295 q 353 142 272 159 l 353 922 l 524 922 l 522 142 "},\u03B7:{x_min:0,x_max:669,ha:779,o:"m 669 -278 l 469 -278 l 469 390 q 448 526 469 473 q 348 606 417 606 q 244 553 288 606 q 201 441 201 501 l 201 0 l 0 0 l 0 749 l 201 749 l 201 665 q 301 744 244 715 q 423 774 359 774 q 606 685 538 774 q 669 484 669 603 l 669 -278 "}},cssFontWeight:"bold",ascender:1216,underlinePosition:-100,cssFontStyle:"normal",boundingBox:{yMin:-333,xMin:-162,yMax:1216,xMax:1681},resolution:1e3,original_font_information:{postscript_name:"Helvetiker-Bold",version_string:"Version 1.00 2004 initial release",vendor_url:"http://www.magenta.gr",full_font_name:"Helvetiker Bold",font_family_name:"Helvetiker",copyright:"Copyright (c) Magenta ltd, 2004.",description:"",trademark:"",designer:"",designer_url:"",unique_font_identifier:"Magenta ltd:Helvetiker Bold:22-10-104",license_url:"http://www.ellak.gr/fonts/MgOpen/license.html",license_description:`Copyright (c) 2004 by MAGENTA Ltd. All Rights Reserved.\r
\r
Permission is hereby granted, free of charge, to any person obtaining a copy of the fonts accompanying this license ("Fonts") and associated documentation files (the "Font Software"), to reproduce and distribute the Font Software, including without limitation the rights to use, copy, merge, publish, distribute, and/or sell copies of the Font Software, and to permit persons to whom the Font Software is furnished to do so, subject to the following conditions: \r
\r
The above copyright and this permission notice shall be included in all copies of one or more of the Font Software typefaces.\r
\r
The Font Software may be modified, altered, or added to, and in particular the designs of glyphs or characters in the Fonts may be modified and additional glyphs or characters may be added to the Fonts, only if the fonts are renamed to names not containing the word "MgOpen", or if the modifications are accepted for inclusion in the Font Software itself by the each appointed Administrator.\r
\r
This License becomes null and void to the extent applicable to Fonts or Font Software that has been modified and is distributed under the "MgOpen" name.\r
\r
The Font Software may be sold as part of a larger software package but no copy of one or more of the Font Software typefaces may be sold by itself. \r
\r
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL MAGENTA OR PERSONS OR BODIES IN CHARGE OF ADMINISTRATION AND MAINTENANCE OF THE FONT SOFTWARE BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM OTHER DEALINGS IN THE FONT SOFTWARE.`,manufacturer_name:"Magenta ltd",font_sub_family_name:"Bold"},descender:-334,familyName:"Helvetiker",lineHeight:1549,underlineThickness:50};var by=[["\u8282\u594F\u8BAD\u7EC3\u5BB6","#7740dc","#dbc5ff","#302052","#b183ff","phones"],["\u8D5B\u573A\u6311\u6218\u8005","#107875","#7bffdb","#112940","#59ffe4","bib"],["\u56E2\u8BFE\u540C\u8DEF\u4EBA","#e24f5b","#ffe39e","#562236","#ff9071","ribbon"],["\u521D\u6B21\u767B\u573A","#3974cc","#b4edff","#202a68","#7abaff","star"],["\u529B\u91CF\u8FDB\u9636\u8005","#c44723","#ffc163","#301e33","#ff9836","wraps"],["\u57CE\u5E02\u63A2\u7D22\u5BB6","#3762be","#b3fff3","#28234c","#5abaff","pin"],["\u65E5\u5E38\u884C\u52A8\u6D3E","#b83781","#ffd0e5","#4e264d","#ffa7ee","watch"],["\u5E74\u5EA6\u5E38\u5BA2","#243057","#fbd473","#161a43","#ffcb74","gold"]],Sy=[["\u6797\u9065","bun","#e85e86"],["\u9648\u68EE","crop","#26bdaa"],["\u5468\u6674","bun","#faad42"]],wy=["\u5FD9\u65F6\u7EC3\u4E00\u4F1A\u513F\uFF0C\u95F2\u65F6\u591A\u4E00\u7EC4\u3002\u4F60\u627E\u5230\u4E86\u81EA\u5DF1\u7684\u8282\u594F\u3002","\u8BA1\u65F6\u5668\u505C\u4E86\uFF0C\u6562\u7AD9\u4E0A\u8D77\u70B9\u7684\u52C7\u6C14\u8FD8\u5728\u3002","\u8DDF\u7740\u5927\u5BB6\u591A\u505A\u7684\u90A3\u4E00\u7EC4\uFF0C\u4E5F\u6210\u4E86\u4F60\u7684\u529B\u91CF\u3002","\u4ECE\u7B2C\u4E00\u6B21\u8D70\u8FDB\u8BAD\u7EC3\u9986\uFF0C\u5230\u5F00\u59CB\u671F\u5F85\u4E0B\u4E00\u6B21\u3002","\u518D\u591A\u4E3E\u8D77\u4E00\u70B9\uFF0C\u662F\u4F60\u7ED9\u81EA\u5DF1\u7684\u56DE\u7B54\u3002","\u6362\u4E86\u57CE\u5E02\uFF0C\u4E5F\u6CA1\u843D\u4E0B\u8BAD\u7EC3\u3002","\u90A3\u4E9B\u7167\u5E38\u53BB\u7EC3\u7684\u65E5\u5B50\uFF0C\u6084\u6084\u6539\u53D8\u4E86\u4F60\u3002","\u8FD9\u4E00\u5E74\uFF0C\u8BAD\u7EC3\u9986\u91CC\u603B\u6709\u4E00\u4E2A\u719F\u6089\u7684\u8EAB\u5F71\u3002"],Pm=new URLSearchParams(location.search);function Ty({id:n,name:t,hair:e,lessons:i,days:s,span:r,age:o,gain:a,waist:c,fat:l,weight:h,coaches:u,races:d,clock:p,groups:g,locations:x,station:m="",first:f,race:v="MOVE"}){let _=x.map(([H,lt])=>({name:H,count:lt})),y=f?Math.round((Date.UTC(2026,f[0]-1,f[1])-Date.UTC(2026,0,1))/864e5):null,M=f?f.join(" \u6708 ")+" \u65E5":"",w=u.map((H,lt)=>{let[pt,_t,Vt]=Sy[u.length===1?1:lt];return{name:pt,style:_t,color:Vt,count:H}}),E=w.findIndex(H=>H.style==="crop");E>0&&w.unshift(w.splice(E,1)[0]);let C=_.reduce((H,lt)=>H+lt.count,0),S=_.length,b=[s>=100?6:1,d*1.63,g*.36,r<60?15:0,a>=2.5?8:0,C>=4?7:0,s/r*10,i>=175?12:0],[I,D,q,O,V,G]=by[b.indexOf(Math.max(...b))],it=e==="crop"?["#152336","#274061"]:e==="bun"?["#562331","#78383b"]:["#421d39","#6d2c52"];return{locations:_,race:v,station:m,firstDay:y,firstLabel:M,trainers:w,ending:wy[b.indexOf(Math.max(...b))],id:n,name:t,hair:e,lessons:i,days:s,span:r,age:o,muscle:a,waist:c,fat:l,weight:h,coaches:u,races:d,clock:p,groups:g,cities:S,stores:C,hasTest:a!=null,title:I,ink:D,trim:q,pants:O,glow:V,gear:G,locks:it}}var Hm=Object.prototype.hasOwnProperty.call(records,Pm.get("member"))?records[Pm.get("member")]:Object.values(records)[0],st=Ty(Hm),Ee=[0,st.hasTest?1:null,st.age?2:null,st.races?3:null,st.coaches.length?4:null,st.locations.length>1?5:null,st.groups?6:null,7].filter(n=>n!==null),x0={bib:3,ribbon:6,pin:5,watch:4}[st.gear];x0&&Ee.includes(x0)&&Ee.splice(1,0,Ee.splice(Ee.indexOf(x0),1)[0]);var Ey={phones:"\u8FD9\u4E00\u5E74\uFF0C\u6709 "+st.days+" \u5929\uFF0C\u4F60\u628A\u65F6\u95F4\u7559\u7ED9\u4E86\u81EA\u5DF1\u3002",bib:st.races+" \u6B21\u7AD9\u4E0A\u8D77\u70B9\uFF0C\u8FD9\u4E00\u6B21\uFF0C\u56DE\u5230\u4F60\u7684\u8D5B\u9053\u3002",ribbon:st.groups+" \u573A\u56E2\u8BFE\uFF0C\u548C\u4F60\u4E00\u8D77\u52A8\u8D77\u6765\u7684\u4EBA\u8FD8\u8BB0\u5F97\u5417\uFF1F",star:"\u8FD9\u4E00\u5E74\u7684\u6545\u4E8B\uFF0C\u4ECE\u8FC8\u8FDB\u8BAD\u7EC3\u9986\u7684\u90A3\u5929\u5F00\u59CB\u3002",wraps:"\u4ECE\u63E1\u4F4F\u7B2C\u4E00\u53EA\u54D1\u94C3\uFF0C\u5230\u7A33\u7A33\u4E3E\u5B8C\u6700\u540E\u4E00\u7EC4\u3002",pin:st.stores+" \u5BB6\u8BAD\u7EC3\u9986\uFF0C\u62FC\u51FA\u4F60\u8FD9\u4E00\u5E74\u7684\u8DB3\u8FF9\u3002",watch:"\u5E73\u5E38\u7684\u65E5\u5B50\u91CC\uFF0C\u4F60\u4E3A\u81EA\u5DF1\u7559\u4E86 "+st.days+" \u5929\u3002",gold:st.lessons+" \u8282\u8BFE\uFF0C\u8BAD\u7EC3\u9986\u91CC\u6709\u4F60\u719F\u6089\u7684\u4F4D\u7F6E\u3002"}[st.gear];function Ay(){return Hm.dates.slice().sort((n,t)=>n-t)}var ye=matchMedia("(prefers-reduced-motion:reduce)").matches;window.yearSummary=st.name+" \xB7 "+st.title+`
`+st.lessons+" \u8282\u79C1\u6559\u8BFE \xB7 "+st.days+` \u4E2A\u8BAD\u7EC3\u65E5
`+st.ending;var xa=st.hair==="crop",va=Xt(st.ink,.37,.15),Pn=Xt(st.trim,.29,.27);document.documentElement.style.setProperty("--beam",st.glow);document.documentElement.style.setProperty("--suit",st.ink);document.title="\u628A\u575A\u6301\u94F8\u6210\u5149 \xB7 "+st.name+"\u7684\u6211\u7684\u5E74\u5EA6\u62A5\u544A";var St=n=>document.querySelector(n),gf=n=>Array.from(document.querySelectorAll(n)),mt=Math.PI,se=2*mt,{sin:X,cos:qt,pow:fo,sqrt:Di,abs:nn,min:ae,max:Jt}=Math,Pt=(n=0,t=0,e=0)=>new U(n,t,e),es=n=>ae(1,Jt(0,n)),Zt=(n,t,e)=>n+(t-n)*e;function N(n,t,e){let i=es((e-n)/(t-n));return i*i*(3-2*i)}var Qn=St("canvas"),ce;try{ce=new Lu({canvas:Qn,alpha:!0,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1})}catch(n){throw window.showFailure(!0),n}ce.toneMapping=Gh;ce.shadowMap.enabled=!0;ce.shadowMap.type=Uh;var tn=new Wi,Kt=new Mn(33,1,.06,85),Wm=new pa(ce),Xm=new Nu;tn.environment=Wm.fromScene(Xm,.025).texture;Wm.dispose();Xm.dispose();function tt(n,t=0,e=0,i=0){let s=new Mi;return s.position.set(t,e,i),n.add(s),s}var Pe=tt(tn),ti=tt(Pe),Ua=tt(Pe),kn=tt(Pe),xs=tt(Pe),On=new Xi(16774379,2.24),$i=new Xi(16763629,2.7),B0=new Us(16775679,16768723,.76);tn.add(B0,On,$i);On.position.set(-3.8,7.3,5.4);$i.position.set(3.2,4.8,-4.3);On.castShadow=!0;Object.assign(On.shadow.camera,{left:-4.45,right:4.45,top:4.6,bottom:-3.8,near:1,far:18});On.shadow.mapSize.set(1024,1024);On.shadow.normalBias=.012;On.shadow.bias=-22e-5;var _0=new Map,y0=new Map;function Xt(n,t=.45,e=0,i={}){return new Ds({color:n,roughness:t,metalness:e,...i})}function Cy(n){return n?.isMaterial?n:(_0.has(n)||_0.set(n,Xt(n)),_0.get(n))}var ve=(n,t={})=>new Br({color:n,toneMapped:!1,...t}),gc=(n,t=.5)=>Xt(n,.33,.08,{emissive:n,emissiveIntensity:t}),Oe=Xt("#dbdefa",.16,.86),me=Xt("#fff8ff",.28,.12),ji=Xt("#26243c",.41,.23),Xe=Xt("#ffb966",.22,.69),Ry=Xt("#f65f67",.36),po=Xt("#3c3458",.59);function xf(n,t){return y0.has(n)||y0.set(n,t()),y0.get(n)}function $e(n,t,e,i=0,s=0,r=0,o=!0){let a=new ke(t,Cy(e));return n.add(a),a.position.set(i,s,r),a.castShadow=o,a.receiveShadow=!0,a}function K(n,t,e,i,s,r,o,a,c=0){return $e(n,xf([s,r,o,c].join(","),()=>c?new Uu(s,r,o,2,c):new Ei(s,r,o)),a,t,e,i)}function oe(n,t,e,i,s,r,o,a){let c=s>.35?36:s>.075?20:12,l=$e(n,xf("ball"+c,()=>new ia(1,c,c*.67|0)),a,t,e,i);return l.scale.set(s,r,o),l}function Tt(n,t,e,i,s,r,o,a="y",c=s){let l=s>1?144:s>.3?48:s>.07?24:14,h=$e(n,xf("c"+[s,r,c,l],()=>new ar(s,c,r,l)),o,t,e,i);return a==="z"&&(h.rotation.x=mt/2),a==="x"&&(h.rotation.z=-mt/2),h}function Ot(n,t,e,i,s,r,o,a="y",c=se){let l=$e(n,xf("r"+[s,r,c],()=>new Ul(s,r,10,s>1?132:40,c)),o,t,e,i);return a==="y"?l.rotation.x=-mt/2:a==="x"&&(l.rotation.y=mt/2),l}var ac=ni(1240,160,n=>{n.font="italic 900 135px Arial",n.fillStyle="white",n.fillText("M O M E N T S",16,130,1190)});St("header img").src=ac.image.toDataURL();var Iy=ni(416,256,n=>{n.fillStyle="white",n.fill(new Path2D("M208 5L242 95L370 128L242 161L208 251L174 161L46 128L174 95Z"))});function hs(n,t,e,i,s,r="#ffffff",o=!1){let a=ln(n,t,e,i,s,s*(o?.6153846153846154:.12903225806451613),ve(r,{map:o?Iy:ac,transparent:!0,depthWrite:!1}));return a.renderOrder=4,a}var Ym=Pt(0,1,0);function cs(n,t,e){n.position.lerpVectors(t,e,.5);let i=e.clone().sub(t);return n.scale.y=i.length(),n.quaternion.setFromUnitVectors(Ym,i.normalize()),n}function Ju(n,t,e,i,s,r=i){return cs(Tt(n,0,0,0,i,1,s,"y",r),Pt(...t),Pt(...e))}function Zn(n,t,e,i){let s=new lr(t.map(r=>Pt(...r)));return $e(n,new Gr(s,t.length*4,e,7,!1),i)}function ni(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new wl(i);return s.colorSpace=Nn,s.anisotropy=4,s}function ln(n,t,e,i,s,r,o){return $e(n,new Vr(s,r),o,t,e,i,!1)}function En(n,t,e,i,s,r,o,a="#ffffff",c=!1){let l=ni(1024,256,(u,d,p)=>{u.font=(c?"italic ":"")+"1000 168px Arial, sans-serif",u.textAlign="center",u.textBaseline="middle",u.fillStyle=a,u.translate(d/2,p/2),u.scale(930/u.measureText(t).width,1.31),u.fillText(t,0,7)}),h=ln(n,e,i,s,r,o,ve(16777215,{map:l,transparent:!0,depthWrite:!1}));return h.renderOrder=4,h}var Ln=ni(128,128,(n,t,e)=>{let i=n.createRadialGradient(64,64,0,64,64,64);i.addColorStop(0,"white"),i.addColorStop(.35,"#ffffffbb"),i.addColorStop(.72,"#ffffff35"),i.addColorStop(1,"#fff0"),n.fillStyle=i,n.fillRect(0,0,t,e)});function ei(n,t,e,i,s,r,o=.34){let a=ln(n,t,e,i,s,r,ve("#311339",{map:Ln,transparent:!0,opacity:o,depthWrite:!1}));return a.rotation.x=-mt/2,a}function Ae(n){let t=new Map;n.updateWorldMatrix(!0,!0);let e=n.matrixWorld.clone().invert();n.traverse(i=>{if(!i.isMesh||i.material.transparent||i.userData.keep)return;let s=i.material.uuid+i.castShadow;t.has(s)||t.set(s,[]),t.get(s).push(i)});for(let i of t.values()){if(i.length<2)continue;let s=Rm(i.map(r=>(r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone()).applyMatrix4(new Me().multiplyMatrices(e,r.matrixWorld))));if(s){$e(n,s,i[0].material,0,0,0,i[0].castShadow);for(let r of i)r.removeFromParent()}}}var Zm=[["#d8cdff","#fcfbff","#8564eb","#a38aff","#987ac6","#ffe0ec","#835ec5","#e3ccff","#e1d9ff","#fff6ff","#f694b4"],["#f5c486","#fff2d0","#347970","#5a9589","#ac6534","#ffebbf","#e9633f","#ffcf68","#fae0b8","#fff3cb","#ff845e"],["#173075","#4562a5","#362f95","#12dfea","#382281","#292675","#7f72fa","#50fcff","#273976","#f5f6ff","#ff8946"]],Jm=Zm[0].map((n,t)=>Xt(n,t===4||t===6?.23:.42,[4,6,7].includes(t)?.48:.1)),[Na,gi,qa,Fa,we,$m,_f,Oi,Py,Ly,Jn]=Jm,fi=Xt("#8876d6",.18,.52),$u=Xt("#bba6ff",.15,.24,{transparent:!0,opacity:.42,depthWrite:!1,side:Rn}),xc=[tt(Pe)],Dy=0;function Uy(n){Dy=n,document.body.dataset.look=n,Jm.forEach((t,e)=>{t.color.set(Zm[n][e]),[7,3,10].includes(e)&&(t.emissive.copy(t.color),t.emissiveIntensity=e===7?n===2?1.95:.68:n===2?.42:.04)}),fi.color.set(["#9972db","#b16734","#2d449d"][n]),$u.color.set(["#dfc8ff","#ffb864","#42caff"][n]),On.color.set([16774126,16767923,11918591][n]),$i.color.set([16764401,16757337,9568254][n]),On.intensity=[2.12,2.44,1.77][n],$i.intensity=[2.65,3.5,3.34][n],tn.environmentIntensity=[.75,.66,.47][n],ce.toneMappingExposure=[.91,.91,.97][n],Na.color.set("#b28cde"),$m.color.set("#e2b5e1"),Jn.color.set("#ff7838"),qa.color.set("#9761d4"),fi.color.set("#bd7cf7"),$u.opacity=.28,On.color.set("#ffe7d7"),$i.color.set("#ffd3ff"),$i.position.set(-2,4.25,-4.8),tn.fog=new vl(16763631,.008),tn.environmentIntensity=[.52,.46,.37][n],B0.intensity=.49,On.intensity=2.17,$i.intensity=3.45,tn.environmentIntensity=.46,Py.color.set("#ffe5fd"),xc.forEach((t,e)=>t.visible=n===e),gf("[data-style]").forEach((t,e)=>t.setAttribute("aria-pressed",n===e))}function Aa(n,t,e,i){let s=new lr(t.map(c=>Pt(...c))),r=16,o=new Gr(s,r,e,12,!1),a=o.attributes.position;for(let c=0;c<=r;c++){let l=c/r,h=s.getPointAt(l),u=1.08-.23*l+.035*X(mt*3*l);for(let d=0;d<=12;d++){let p=c*13+d,g=Pt().fromBufferAttribute(a,p).sub(h).multiplyScalar(u).add(h);a.setXYZ(p,g.x,g.y,g.z)}}o.computeVertexNormals(),$e(n,o,i);for(let[c,l]of[[t[0],1.08],[t[t.length-1],.85]])oe(n,...c,e*l,e*l,e*l,i)}function Ny(n,t){let e=_s(n,1.21,_f);oe(n,0,-.044,-.049,.106,.068,.069,t),oe(n,0,-.018,-.095,.083,.07,.064,t);for(let i=0;i<4;i++){let s=(i-1.5)*.05,r=[0,.002,.005,.012][i];Aa(n,[[s,-.062,-.038],[s,-.073,.012],[s,-.049,.06],[s,-.006,.077],[s,.043,.063],[s+.004,.069,.024+r],[s+.003,.069,-.016+r]],i===3?.024:.027,t)}oe(n,-.073,-.009,-.065,.047,.064,.049,t),Aa(n,[[-.071,-.032,-.068],[-.104,.013,-.057],[-.103,.066,-.02],[-.076,.089,.014],[-.037,.09,.036]],.032,t);for(let i of[-1,1])Tt(n,i*.138,0,0,.055,.018,we,"x"),Ot(n,i*.338,0,0,.034,.004,Xe,"x");return e}var lc,Lm="";function qy(n){let t=n.name+n.count;if(t===Lm)return;Lm=t;let e=lc.image.getContext("2d");e.resetTransform(),e.clearRect(0,0,512,512),e.textAlign="center",e.fillStyle="#fff",e.font="bold 115px sans-serif",e.fillText(n.name,256,175,500),e.fillStyle="#ffe5a0",e.font="bold 143px sans-serif",e.fillText(n.count+" \u6B21",256,387),lc.needsUpdate=!0}function Fy(n,t){let e=tt(n,.074,-.076,.031);e.rotation.y=.37,e.rotation.z=.12,K(e,0,0,0,.296,.393,.052,ji,.022),K(e,0,.171,.03,.133,.046,.015,Oe,.007),K(e,0,.177,.037,.065,.012,.005,po,.002),lc=ni(512,512,()=>{}),ln(e,0,-.02,.029,.255,.254,ve("white",{map:lc,transparent:!0,depthWrite:!1})),oe(e,-.091,.09,-.079,.092,.092,.065,t);for(let i=0;i<4;i++){let s=.017+i*.044;Aa(e,[[-.1,s,-.073],[-.154,s,-.042],[-.168,s,0],[-.151,s+.001,.039],[-.127,s+.005,.046]],.023,t)}Aa(e,[[-.058,.143,-.065],[-.023,.204,-.034],[-.015,.211,.024],[-.041,.157,.061],[-.069,.114,.058]],.031,t)}function Ma(n,t,e,i){let s=[],r=[],o=[],c=u=>Math.sign(u)*fo(nn(u),e);t.forEach(([u,d,p,g],x)=>{for(let m=0;m<32;m++){let f=se*m/32;if(s.push(d*c(qt(f)),(p+g+(g-p)*c(X(f)))*.5,u),r.push(m/32,x/(t.length-1)),x){let v=(x-1)*32+m,_=(x-1)*32+(m+1)%32;o.push(v,_,v+32,_,_+32,v+32)}}});let l=(t.length-1)*32;for(let u=1;u<31;u++)o.push(0,u+1,u,l,l+u,l+u+1);let h=new Re;h.setAttribute("position",new ge(s,3)),h.setAttribute("uv",new ge(r,2)),h.setIndex(o),h.computeVertexNormals(),$e(n,h,i)}function Oy(n,t,e,i=!1){let s=e?we:po,r=e?Fa:Xe,o=[[-.192,.046,.055,.1],[-.18,.106,.035,.114],[-.14,.148,.028,.116],[-.08,.16,.028,.11],[.016,.153,.042,.103],[.085,.158,.033,.099],[.155,.169,.028,.101],[.229,.166,.028,.11],[.27,.159,.03,.118],[.295,.149,.035,.126],[.314,.131,.04,.131],[.33,.105,.047,.135],[.342,.078,.051,.136],[.349,.05,.054,.135],[.353,.022,.055,.134],[.354,.003,.055,.134]];Ma(n,o,.46,me),Ma(n,o.map(([l,h,u,d])=>[l*.997,h*.985,u-.011,u+.019]),.46,t);for(let[l,h]of[[-.13,.214],[-.086,.237],[-.042,.226],[.115,.245],[.16,.275],[.205,.271],[.25,.245],[.288,.181]])for(let u of[-1,1]){let d=K(n,u*h*.254,l>.27?.026:.018,l,h*.47,.017,.028,s,.007);d.rotation.y=.21*u}if(Ma(n,[[-.178,.038,.099,.187],[-.164,.099,.081,.223],[-.123,.138,.075,.247],[-.05,.15,.076,.258],[.02,.147,.077,.261],[.087,.145,.077,.253],[.144,.156,.081,.23],[.19,.159,.08,.213],[.208,.156,.08,.2],[.215,.14,.08,.189]],.72,t),Ma(n,[[.19,.144,.077,.2],[.202,.16,.078,.211],[.223,.161,.079,.209],[.253,.154,.08,.204],[.277,.146,.081,.197],[.301,.13,.087,.188],[.32,.108,.092,.176],[.334,.076,.104,.161],[.341,.044,.116,.149],[.343,.015,.124,.138]],.73,me),i)Tt(n,0,.259,-.009,.11,.007,po),Ot(n,0,.265,-.009,.101,.009,s);else{Tt(n,0,.297,0,.11,.136,me);for(let l=0;l<24;l++)Tt(n,.11*qt(se*l/24),.311,.11*X(se*l/24),.0035,.091,me);for(let l of[.322,.348])Tt(n,0,l,0,.116,l>.33?.018:.009,t)}Ot(n,0,.253,-.009,.119,.022,r).scale.y=1.06,Zn(n,[[0,.155,-.166],[0,.24,-.195],[0,.279,-.186],[0,.25,-.138]],.016,s);for(let l of[-1,1])Zn(n,[[l*.134,.14,-.135],[l*.151,.118,-.067],[l*.148,.119,.034],[l*.159,.126,.13],[l*.163,.139,.202]],.008,r),Zn(n,[[l*.15,.193,-.038],[l*.152,.144,.008],[l*.148,.177,.046],[l*.15,.146,.081],[l*.151,.195,.118]],.011,me),Zn(n,[[l*.072,.198,.206],[l*.127,.182,.206],[l*.159,.147,.208],[l*.159,.099,.211]],.005,r);let a=K(n,0,.239,.139,.155,.066,.183,s,.03);a.rotation.x=.45;let c=K(n,0,.301,.097,.079,.013,.041,r,.006);c.rotation.x=.45;for(let l of[-1,1]){Zn(n,[[l*.07,.247,.084],[l*.077,.269,.102],[l*.094,.233,.166],[l*.098,.208,.205],[l*.096,.184,.22]],.02,t);for(let h=0;h<3;h++){let u=.273-h*.022,d=.119+h*.038,p=.08+.009*h;Ot(n,l*p,u,d,.013,.004,Oe).rotation.x=-1.11,Zn(n,[[l*p,u-.012,d],[l*p,u+.009,d],[0,u+.016+l*.006,d+.014],[-l*p,u-.009,d+.029],[-l*p,u-.046,d+.032]],.009,me)}}for(let l=-2;l<=2;l++){let h=oe(n,l*.032,.201-.0015*l*l,.267-.003*l*l,.006,.003,.006,r);h.rotation.x=.32}}function By(){let t=new Fu(56,me,!1,!1,25e3);t.isolation=0;let e=.188,i=.033,s=2*e/56,r=[];function o(g,x,m,f,v){let[_,y,M]=g,w=x[0]-_,E=x[1]-y,C=x[2]-M;r.push({x:_,y,z:M,dx:w,dy:E,dz:C,h:1/(w*w+E*E+C*C),r:m,t:f,k:v})}for(let g=0;g<4;g++){let x=(g-1.5)*.043,m=[.119,.148,.163,.145][g],f=[.022,.024,.0245,.024][g];o([.001,.035,x],[.008,m*.72,x*1.13],f*1.2,f,.009),o([.008,m*.72,x*1.13],[.032,m,x*1.26],f,f*.91,.006)}o([.009,-.038,.05],[.013,.002,.086],.041,.033,.021),o([.013,.002,.086],[.014,.043,.113],.033,.027,.012);for(let g=0,x=0;g<56;g++)for(let m=0;m<56;m++)for(let f=0;f<56;f++,x++){let v=f*s-e,_=m*s-e+i,y=g*s-e,M=.054*(1-Di((v/.054)**2+((_-.001)/.093)**2+(y/.096)**2)),w=.064-Di((v+.015)**2+(_+.055)**2+y*y);M=Jt(M,w)+.006*Jt(0,1-nn(M-w)/.024)**2;for(let E of r){let C=v-E.x,S=_-E.y,b=y-E.z,I=es((C*E.dx+S*E.dy+b*E.dz)*E.h),D=Zt(E.r,E.t,I)-Di((C-I*E.dx)**2+(S-I*E.dy)**2+(b-I*E.dz)**2);M=Jt(M,D)+.25*E.k*Jt(0,1-nn(M-D)/E.k)**2}t.field[x]=ae(M,_+.109)}t.update();let a=new Re;for(let g of["position","normal"]){let x=t.geometry.attributes[g].array.slice(0,3*t.count);a.setAttribute(g,new qe(x,3))}t.geometry.dispose(),a.scale(e,e,e),a.translate(0,i,0),a.normalizeNormals();let c=a.attributes.position,l=a.attributes.normal,h=c.clone(),u=l.clone();for(let g=0;g<c.count;g++){let x=c.getX(g),m=c.getY(g),f=c.getZ(g),v=Zt(.063,.102,N(-.06,.068,f)),_=.042,y=Jt(0,m-_)/v,M=N(.06,.124,f)*N(-.062,.025,m),w=l.getX(g),E=l.getY(g);h.setXYZ(g,x*qt(y)+v*(1-qt(y))+.051*M,ae(m,_)+(v-x)*X(y)+.023*M,f*(1-.19*N(.033,.136,m))-.046*M),u.setXYZ(g,w*qt(y)+E*X(y),E*qt(y)-w*X(y),l.getZ(g))}let d=c.clone(),p=l.clone();for(let g=0;g<c.count;g++){let x=c.getX(g),m=c.getY(g),f=c.getZ(g),v=.026,_=ae(3.33,Jt(0,m-v)/.039),y=.045-x,M=N(.064,.126,f)*N(-.06,.016,m),w=l.getX(g),E=l.getY(g);d.setXYZ(g,.045-y*qt(_)+.063*M,ae(m,v)+y*X(_)+.023*M,f-.06*M),p.setXYZ(g,w*qt(_)+E*X(_),E*qt(_)-w*X(_),l.getZ(g))}return a.morphAttributes.position=[h,d],a.morphAttributes.normal=[u,p],a}var zy=By();function ky(n,t,e,i,s,r){let o=t.getWorldQuaternion(new Yn).invert(),a=Pt(e*(.305*(1-i)+.62*s),-qt(mt*i),.15*(1-i)+.72*s).normalize(),c=Pt(-e*1.16,-.14,1).normalize().lerp(Pt(X(r),0,qt(r)).applyQuaternion(o),N(.47,1,i)),l=Pt().crossVectors(a,c).normalize();c.crossVectors(l,a),n.hand.quaternion.setFromRotationMatrix(new Me().makeBasis(l,a,c)),n.fingers.morphTargetInfluences[0]=1-N(.12,.78,i)}function _s(n,t,e=_f){let i=tt(n);i.scale.setScalar(t),Tt(i,0,0,0,.039,.54,Oe,"x");for(let s of[-1,1]){for(let r=0;r<2;r++){let o=s*(.16+r*.058);Tt(i,o,0,0,.126-r*.014,.063,e,"x"),Ot(i,o+s*.024,0,0,.112-r*.014,.011,gi,"x")}Tt(i,s*.26,0,0,.045,.033,Oe,"x"),Tt(i,s*.278,0,0,.022,.008,ji,"x")}return i}function un(n,t,e,i,s=.65){let r=new lr(t.map(c=>Pt(...c))),o=new Gr(r,15,e,10,!1),a=o.attributes.position;for(let c=0;c<=15;c++){let l=c/15,h=r.getPointAt(l),u=.012+.988*fo(X(mt*l),.42)*(1.3-.67*l);for(let d=0;d<=10;d++){let p=c*11+d,g=Pt().fromBufferAttribute(a,p).sub(h);a.setXYZ(p,h.x+g.x*u,h.y+g.y*u,h.z+g.z*u*s)}}return o.computeVertexNormals(),$e(n,o,i)}function Km(n){let t=n?1:-1,e=tt(Ua,-t*.979,0,n?.49:.415);e.rotation.y=t*.18;let i=Xt(n?"#ffb786":"#ed9562",.52),s=Xt(n?"#f58775":"#db7055",.55),r=Xt(n?st.locks[0]:"#231b25",.31),o=Xt(n?st.locks[1]:"#302532",.36),a=n?va:Jn,c=Xt("#161831",.6),l=n?va:c,h=n?Xt(st.pants,.6):Xt("#303351",.52),u=Xt("#21162a",.22),d=Xt("#70313b",.6),p=tt(e,0,.73,0),g=tt(p),x=tt(p,0,1.091,.014),m=tt(x),f=tt(x),v=[],_=[],y=[],M=[],w=[],E=[],C=[],S=!n||xa,b=S?1.08:1;x.scale.setScalar(S?.914:.938),ei(e,0,.012,0,1.36,.84,.284);for(let z of[-1,1]){let ut=tt(e,z*.238,0,z*t*.036);ut.rotation.y=.23*z,ut.scale.set(1.11,1.02,1.11),ei(ut,0,.017,.065,.55,.75,.54),Oy(ut,a,n);let ot=tt(e),Ct=tt(ot);Ct.rotation.x=-mt/2,Ct.position.y=-.5,Ma(Ct,[[0,.082,-.08,.078],[.28,.09,-.09,.09],[.57,.11,-.094,.117],[.76,.111,-.096,.116],[1,.101,-.093,.096]],.96,i);let jt=Tt(e,0,0,0,.141,1,i,"y",.104),P=Tt(e,0,0,0,.144,1,h,"y",.157),rt=oe(e,0,0,0,.106,.104,.106,i),nt=Tt(e,0,0,0,.149,1,n?Pn:Jn);_.push({s:z,boot:ut,shin:ot,thigh:jt,hem:P,piping:nt,knee:rt}),Ae(ut)}K(g,0,.002,0,.539,.214,.363,h,.092);let I=tt(g);I.rotation.x=-mt/2,Ma(I,[[.04,.249,-.152,.15],[.09,.273,-.177,.159],[.145,.267,-.179,.164],[.224,.246,-.157,.156],[.306,.263,-.172,.168],[.406,.314,-.205,.183],[.472,.354,-.211,.186],[.517,.339,-.191,.174],[.56,.273,-.158,.161],[.594,.159,-.136,.131]].map(([z,ut,ot,Ct])=>[z,ut*b,ot,Ct]),.87,l);let D=Ot(g,0,.098,0,.269*b,.016,n?Pn:Jn);D.scale.y=.637,Tt(g,0,.634,0,.136,.224,i);let q=Ot(g,0,.587,0,.159,.022,n?gi:Jn);if(q.scale.y=.86,n){hs(g,.043,.402,.213,.156,"#ffffff",!0),hs(g,0,.437,-.195,.408).rotation.y=mt;for(let z of[-1,1])Zn(g,[[z*.203,.555,.12],[z*.209,.46,.172],[z*.168,.29,.132],[z*.195,.112,.131]],.009,Pn),Zn(g,[[z*.184,.045,.135],[z*.23,.013,.105],[z*.263,-.047,.055]],.012,Pn)}else hs(g,0,.434,.218,.377),En(g,"COACH",0,.353,.209,.22,.052,"#ffdfbb"),hs(g,0,.432,-.195,.401).rotation.y=mt;let O=new ia(1,80,56),V=O.attributes.position,G=[],it=new Wt(n?"#ffc097":"#efa270"),H=new Wt(n?"#fc5557":"#eb5146"),lt=new Wt("#c86952");for(let z=0;z<V.count;z++){let ut=V.getX(z),ot=V.getY(z),Ct=V.getZ(z),jt=nn(ut),P=Math.exp(-(((jt-.57)/.216)**2+((ot+.297)/.163)**2))*N(.1,.62,Ct);V.setXYZ(z,ut*.545*(1+.036*Math.exp(-(((ot+.32)/.24)**2))),ot*.49,.02+Ct*.506);let rt=it.clone().lerp(H,P*.82).lerp(lt,.3*N(.08,.6,ot)+.24*N(.7,1,-ot));G.push(rt.r,rt.g,rt.b)}O.setAttribute("color",new ge(G,3)),O.computeVertexNormals(),$e(m,O,Xt(16777215,.59,0,{vertexColors:!0}));for(let z of[-1,1]){oe(m,.523*z,-.071,.001,.101,.115,.082,i),oe(m,.566*z,-.062,.055,.033,.065,.024,s);let ut=tt(m,.206*z,-.042,.488);ut.rotation.y=.38*z,oe(ut,0,0,0,.052,.073,.022,u),oe(ut,-.013,.03,.022,.014,.016,.006,ve("#fff")),oe(ut,.022,-.023,.021,.006,.007,.003,me),n&&!xa&&Zn(ut,[[0,.062,.012],[.04*z,.051,.006],[.071*z,.064,0]],.008,u),M.push(ut);let ot=tt(m,.208*z,-.045,.488);if(ot.rotation.y=.38*z,Zn(ot,[[-.064,-.029,0],[-.05,.004,.003],[-.025,.026,.005],[0,.033,.006],[.025,.026,.005],[.05,.004,.003],[.064,-.029,0]],.015,u),E.push(ot),n&&!xa)for(let Ct=0;Ct<2;Ct++)Zn(ot,[[.048*z,.011,.006],[.069*z,.014+.013*Ct,.005],[.084*z,.02+.021*Ct,.004]],.0085,u);w.push(un(m,[[z*.122,.079,.506],[z*.162,.106,.495],[z*.225,.113,.469],[z*.291,.08,.434]],n?.019:.032,r,.58));for(let Ct=0;Ct<3;Ct++){let jt=z*(.285+.023*Ct),P=-.145+.004*X(Ct),rt=.024+.506*Di(1-(jt/.562)**2-(P/.49)**2),nt=oe(m,jt,P,rt,.004,.012,.005,n?"#ffb1a1":"#ffac91");nt.rotation.z=-.37}}oe(m,0,-.106,.514,.026,.018,.017,i);let pt=tt(m,0,-.168,.497);pt.rotation.x=.36,Zn(pt,[[-.058,.016,0],[-.026,-.006,.004],[.012,-.009,.006],[.048,.004,.002],[.064,.021,0]],.009,d);let _t=tt(m,0,-.18,.5);_t.rotation.x=.37;let Vt=new Hn;Vt.moveTo(-.096,.059),Vt.quadraticCurveTo(0,.032,.096,.059),Vt.bezierCurveTo(.085,-.13,-.085,-.13,-.096,.059),$e(_t,new na(Vt),Xt("#721d26",.78)),oe(_t,0,-.039,.005,.061,.032,.006,"#ff747d"),oe(f,0,.108,-.126,.576,.511,.5,r),oe(f,0,.293,-.032,.568,.339,.527,r);for(let z of[-1,1]){let ut=oe(f,z*.472,.089,.086,.112,.273,.234,r);ut.rotation.z=-z*.12,n&&!xa&&un(f,[[z*.342,.338,.22],[z*.468,.208,.31],[z*.478,-.072,.286],[z*.45,-.26,.25]],.073,o)}let Bt=n?f:tt(x);if(n&&!xa){let z=tt(f,-.21,.562,-.288);if(z.rotation.z=.43,st.hair==="pony"){z.position.set(0,.415,-.43),z.rotation.z=0,oe(z,0,.037,0,.219,.184,.165,o);for(let ot=-1;ot<=1;ot++)un(z,[[.05*ot,0,0],[.114*ot,.06,-.198],[.162*ot,-.182,-.286],[.168*ot,-.532,-.283],[.18*ot,-.747,-.12]],.154,r,.84);Ot(z,0,-.023,.034,.17,.055,Pn,"z")}else{oe(z,0,.077,0,.316,.27,.27,r);for(let ot=-1;ot<=1;ot++){let Ct=oe(z,ot*.124,.064,.015,.159,.286-.033*nn(ot),.269-nn(ot)*.023,ot?r:o);Ct.rotation.z=-.2}Ot(z,0,-.118,0,.247,.049,Pn)}un(f,[[-.23,.54,.194],[-.14,.437,.434],[.048,.32,.508],[.11,.234,.483],[.071,.149,.493]],.138,o,.64),un(f,[[-.16,.55,.142],[.092,.444,.402],[.221,.332,.435],[.249,.246,.414],[.203,.163,.467]],.121,r,.72),un(f,[[.054,.539,.15],[.296,.403,.326],[.373,.232,.332],[.415,.109,.315]],.116,o,.7),un(f,[[-.08,.53,.22],[-.239,.406,.38],[-.325,.225,.418],[-.436,.084,.31]],.145,r,.7),un(f,[[-.37,.26,.29],[-.442,.044,.343],[-.406,-.144,.341],[-.34,-.205,.36]],.067,o),un(f,[[-.33,.53,-.315],[-.491,.095,-.361],[-.541,-.187,-.379],[-.467,-.258,-.423]],.114,r);let ut=tt(f);Zn(ut,[[-.577,0,0],[-.554,.313,-.05],[-.363,.568,-.05],[0,.653,-.01],[.363,.568,-.05],[.554,.313,-.05],[.577,0,0]],.049,Pn);for(let ot of[-1,1]){let Ct=tt(ut,.571*ot,-.045,.029);Tt(Ct,0,0,0,.194,.098,we,"x"),oe(Ct,ot*.056,0,0,.078,.188,.171,Pn),Tt(Ct,ot*.12,0,0,.122,.037,gi,"x"),Ot(Ct,ot*.138,0,0,.103,.009,Oe,"x"),Ju(Ct,[ot*.146,0,-.071],[ot*.146,0,.071],.009,va);for(let jt of[-1,1])K(Ct,ot*.146,0,.044*jt,.013,.072,.025,qa,.005)}}else un(Bt,[[-.406,.145,.305],[-.309,.341,.388],[-.178,.502,.323],[-.334,.637,.183]],.158,o,.86),un(Bt,[[-.251,.207,.414],[-.12,.415,.445],[-.143,.563,.315],[-.337,.699,.272]],.191,r,.94),un(Bt,[[-.19,.214,.459],[.063,.405,.444],[.076,.585,.356],[-.121,.747,.222]],.184,o,.95),un(Bt,[[.032,.256,.482],[.243,.385,.407],[.303,.532,.215],[.144,.642,.026]],.148,r,.94),un(Bt,[[.177,.365,.396],[.368,.38,.326],[.511,.269,.211],[.59,.2,.081]],.146,o,.87),un(Bt,[[.227,.296,.418],[.432,.274,.346],[.491,.12,.201],[.575,.049,.147]],.096,r,.87),un(Bt,[[-.296,.216,.401],[-.465,.329,.232],[-.546,.229,.095],[-.604,.16,.074]],.098,r,.87);if(n&&xa){let z=Ot(f,0,.119,0,.558,.043,Pn);z.scale.y=.91;for(let ut of[-1,1])oe(f,.575*ut,-.091,.123,.046,.055,.039,Pn)}if(n){if(st.gear==="ribbon")for(let z of[-1,1])oe(f,.159*z,.479,-.457,.184,.109,.123,Pn).rotation.z=z*.32;if(st.gear==="bib"&&(K(g,0,.325,.217,.327,.195,.038,me,.018),En(g,"026",0,.333,.241,.275,.144,"#1f3451")),["gold","star","pin"].includes(st.gear)){let z=tt(g,-.155,.439,.193);Tt(z,0,0,0,.068,.034,Xe,"z"),Ot(z,0,0,.016,.056,.008,me,"z"),En(z,st.gear==="gold"?"\u2605":st.gear==="pin"?"N":"1",0,0,.021,.065,.081,"#522880")}}Ae(f),Ae(g);let he=Xt("#ef8065",.28,.32),ne=tt(x);if(!n){un(ne,[[-.24,.51,.19],[-.16,.438,.437],[.04,.34,.49],[.38,.18,.35]],.151,o,.72),un(ne,[[-.14,.53,.22],[-.27,.37,.406],[-.4,.19,.37],[-.48,-.09,.29]],.128,r,.74),oe(ne,0,.676,-.325,.34,.337,.32,o),Ot(ne,0,.542,-.325,.295,.041,he);for(let z of[-1,1])un(ne,[[z*.45,.23,.22],[z*.52,-.03,.23],[z*.49,-.36,.18],[z*.38,-.46,.14]],.085,r)}function Q(z){ne.visible=z.style==="bun",Bt.visible=!ne.visible,he.color.set(z.color),qy(z)}for(let z of[-1,1]){let ut=Tt(p,0,0,0,.123,1,l,"y",.137),ot=Tt(p,0,0,0,.126,1,n?gi:Jn),Ct=oe(p,z*(S?.353:.326),.441,0,.133,.131,.133,l),jt=Tt(p,0,0,0,.089,1,i,"y",.102),P=Tt(p,0,0,0,.074,1,i,"y",.09),rt=oe(p,0,0,0,.091,.091,.091,i),nt=Tt(p,0,0,0,.085,1,n?va:he),$=tt(p),j=tt($),gt;(z===t||n)&&(gt=$e($,zy,i),gt.scale.x=z),z!==t&&(n?Ny(j,i):Fy(j,i),Ae(j));let ft=oe(p,0,0,0,.074,.074,.074,i),wt=Ot(p,0,0,0,.077,.009,n?Pn:Jn),$t=tt(p);if(n&&z===-1&&((st.gear==="watch"||st.gear==="gold")&&(Tt($t,-.027,0,.071,.071,.036,ji,"z"),Ot($t,-.027,0,.094,.068,.008,Xe,"z"),Ju($t,[-.027,0,.097],[-.027,.045,.097],.006,me)),st.gear==="wraps"))for(let te=-1;te<=1;te++)Tt($t,0,.024*te,0,.088,.011,Pn);y.push({side:z,sleeve:ut,band:ot,shoulder:Ct,upper:jt,fore:P,elbow:rt,wrist:nt,hand:$,joint:ft,cuff:wt,fingers:gt,held:j,accessory:$t})}function at(z,ut,ot,Ct,jt,P=!1,rt=!1,nt=0,$=null,j=1){let gt=$?.rest||0,ft=z+($?.idle||0)+gt,wt=X(ft*3.31+(n?0:.86))*.009+.018*X(gt*2.46),$t=X(ut*mt),te=n?.038*(1-jt)*(1-ot):.015*X(z*2.25),R=ut;if(p.position.set(t*(R*(n?.129:.107)-(rt?.049:0)),.943+wt-te-.043*ut,.084*ut),p.rotation.x=0,p.rotation.z=t*(-.079*ut+(rt?.062:.011)*qt(z*1.9)),p.rotation.y=t*(.099*Ct+.024*X(z*1.81)),e.rotation.y=t*(.205+.123*Ct),x.rotation.y=t*(.18*Ct+.023+.056*X(z*1.8)),x.position.y=1.094,x.rotation.x=(n?.13*(1-jt)*(1-ot):.025)+.032*X(z*3.4)-.068*ut,x.rotation.z=t*(-.038*ot+.107*ut+.029*qt(2.1*z)),f.rotation.z=.014*X(z*4)*t,$&&$.body(e,p,x),gt>0){let L=.024*X(gt*1.63);p.rotation.z+=L,p.rotation.x+=.015*X(gt*2.46),x.rotation.y+=.083*X(gt*1.31)*t,x.rotation.z-=L*1.84,x.rotation.x+=.044*X(gt*2.46),f.rotation.z+=.028*X(gt*2.46-.23)*N(0,.3,gt)}let T=$?.smile??(z>6.64&&z<8.04||ot>.98);for(let L=0;L<2;L++){let W=M[L];W.visible=!T,E[L].visible=T,W.scale.y=(1+.24*($?.wonder||0))*(1-.965*fo(Jt(0,qt(2.08*ft+(n?2.5:1.25))),95));let et=$?.focus||0;w[L].rotation.z=(L?1:-1)*et*.22,w[L].position.y=-.061*et+.035*($?.wonder||0)}pt.scale.set(1-.31*($?.focus||0),1-.81*($?.focus||0),1),x.rotation.x-=.076*($?.wonder||0),pt.visible=!T,_t.visible=T;for(let L of _){let W=n&&L.s===-1?ut:0;L.boot.position.set(L.s*(.238+.222*W),.293*W,L.s*t*.036-.349*W),L.boot.position.applyAxisAngle(Ym,-t*.123*Ct*(1-W)),L.boot.rotation.x=W*.68,L.boot.rotation.z=-W*.44,L.boot.rotation.y=.23*L.s-t*.123*Ct*(1-W),$&&$.step(L),L.boot.children[0].visible=L.boot.position.y<.06;let et=Pt(L.s*.14,0,0).applyQuaternion(p.quaternion).add(p.position),J=L.boot.localToWorld(Pt(0,.293,0));e.worldToLocal(J);let Lt=J.clone().sub(et),ct=Lt.clone().normalize(),Et=Pt(L.s*.179,0,1);Et.addScaledVector(ct,-Et.dot(ct)).normalize();let Nt=Jt(.01,Lt.length()),dt=n?.367:.371,At=n?.316:.32,Yt=(Nt*Nt+dt**2-At**2)/(2*Nt),Ft=et.clone().addScaledVector(ct,Yt).addScaledVector(Et,Di(Jt(.0016,dt**2-Yt**2)));L.knee.position.copy(Ft),cs(L.shin,J,Ft),cs(L.thigh,Ft,et),cs(L.hem,et,Ft.clone().lerp(et,.415)),cs(L.piping,Ft.clone().lerp(et,.425),Ft.clone().lerp(et,.481))}p.updateWorldMatrix(!0,!1);for(let L of y){let W=L.side,et=W===t||P,J=W===t?ut:0;L.shoulder.position.set(W*(S?.353:.326),.441+.11*J,J*(n?.113:.138));let Lt=L.shoulder.position.clone();L.fingers&&(L.fingers.visible=et,L.fingers.morphTargetInfluences[1]=0),L.held.visible=!et;let ct,Et;if(L.hand.scale.setScalar(1),rt){let At=X(z*2.42)*.034*(1-nt);if(W===1){ct=Pt(.466+At*.36,-.225,.184).lerp(Pt(.646+At,.706+.033*qt(z*2.42),.495),j),ct.z+=.13*X(mt*j),ct.lerp(Pt(.303,.711,.879),nt);let Yt=ct.clone().sub(Lt).normalize(),Ft=ct.distanceTo(Lt),Rt=Pt(1,-1,-.25);Rt.addScaledVector(Yt,-Rt.dot(Yt)).normalize(),Et=Lt.clone().lerp(ct,.471).addScaledVector(Rt,Di(Jt(.004,.441**2-(Ft*.471)**2))),L.hand.scale.setScalar(1+.1*j),L.hand.rotation.set(Zt(-.42,.07,j),Zt(-.43,-mt/2+.21*(1-nt),j),Zt(2.68,-.21-At,j),"ZXY"),L.fingers.morphTargetInfluences[0]=.76}else Et=Pt(-.569,.135,-.049),ct=Pt(-.38,-.094,.224),L.hand.rotation.set(-.52,.43,-2.68,"YXZ"),L.fingers.morphTargetInfluences[0]=.92}else if(et){let Yt=p.worldToLocal(Pt(-t*.058*qt(.52),2.022,.866+t*.058*X(.52)));ct=Pt(W*.474,-.384,.177).lerp(Yt,ut),ct.y+=$t*.067,ct.z+=.24*$t,ct.x-=W*.238*$t,ky(L,p,W,ut,$t,.52);let Rt=ct.clone().lerp(Lt,.5),le=ct.clone().sub(Lt).normalize(),F=Pt(W*.39,-.42,-.354).lerp(Pt(-W*.54,-.82,.263),N(.33,.9,ut));F.addScaledVector(le,-F.dot(le)).normalize(),Et=Rt.addScaledVector(F,Di(Jt(.003,.441**2-Lt.distanceToSquared(ct)/4)))}else if(Et=Pt(W*.413,.031,.037),ct=Pt(W*.443,-.21,.235),n){let At=.37+1.86*jt*(1-ot*.85)+ut*1.54;Et.set(W*.449,.028,.077+.056*jt),L.hand.rotation.set(mt/2-At,-.092,-.045,"YXZ"),ct.copy(Et).add(Pt(0,0,.408).applyQuaternion(L.hand.quaternion))}else ct.set(W*.473,.024,.406),L.hand.rotation.x=-.16;L.wrap&&(L.wrap.visible=!1),$&&et&&$.reach(L,Lt,Et,ct,p),L.hand.position.copy(ct),L.elbow.position.copy(Et);let Nt=ct.clone().add(Pt(...L.wrap?.visible?[0,-.025,-.106]:et?[0,-.063,0]:n?[0,-.012,-.103]:[0,.022,-.064]).applyQuaternion(L.hand.quaternion));L.joint.visible=!et,L.joint.position.copy(Nt);let dt=Et.clone().lerp(Nt,et?.952:.87);cs(L.upper,Lt,Et),cs(L.sleeve,Lt,Lt.clone().lerp(Et,.61)),cs(L.band,Lt.clone().lerp(Et,.53),Lt.clone().lerp(Et,.612)),cs(L.fore,Et,Et.clone().lerp(Nt,.83)),cs(L.wrist,Et.clone().lerp(Nt,.59),dt),L.accessory.position.copy(L.wrist.position),L.accessory.quaternion.copy(L.wrist.quaternion),L.cuff.position.copy(dt),L.cuff.quaternion.copy(L.wrist.quaternion),L.cuff.rotateX(mt/2)}}return{root:e,dress:Q,pose:at,grasp:y.find(z=>z.side!==t).hand,limbs:y,legs:_,head:x,spine:p}}var We=Km(!0),ds=Km(!1),jm=new Ou().parse(Im);function yf(n,t,e,i,s,r,o){let a=new Ls(jm.generateShapes(t,r),{depth:.046,bevelEnabled:!0,bevelSize:.005,bevelThickness:.005,bevelSegments:2,curveSegments:5});return a.center(),$e(n,a,o,e,i,s)}var v0=3195;function fn(){return v0=Math.imul(1664525,v0)+1013904223>>>0,v0/4294967296}var Qm=2.73;Tt(kn,0,-.303,0,Qm,.437,$u);for(let n of[-.579,-.55,-.11,-.059])Ot(kn,0,n,0,Qm-.064,.045,n===-.55||n===-.11?Oi:we);Tt(kn,0,-.597,0,2.62,.074,we);Tt(kn,0,-.049,0,2.68,.084,$m);Ot(kn,0,-.009,0,2.54,.017,Oi);Ot(kn,0,-.01,0,2.48,.012,Oe);for(let n=0;n<120;n++){let t=n/120*se,e=2.656;n%2===0&&Tt(kn,(e+.041)*X(t),-.321,(e+.041)*qt(t),.009,.36,$u)}for(let n of[-1,1]){let t=tt(kn,n*1.91,-.316,1.93);t.rotation.y=n*.775,K(t,0,0,-.025,.714,.216,.099,we,.073),K(t,0,0,.019,.564,.116,.047,fi,.023),K(t,0,0,.039,.51,.039,.024,Oi,.01)}var vf=tt(kn,0,-.318,2.722);K(vf,0,0,0,1.29,.415,.11,Oe,.055);K(vf,0,0,.058,1.23,.362,.038,gi,.038);for(let n=0;n<4;n++)yf(vf,"2026"[n],(n-1.5)*.212,0,.104,.217,we).rotation.z=-.09;for(let n of[-1,1])for(let t of[-1,1])oe(vf,n*.54,t*.105,.081,.027,.027,.015,Xe);var Ui=Ay(st),di=[0,31,59,90,120,151,181,212,243,273,304,334,365],us=di.slice(0,12).map((n,t)=>Ui.filter(e=>e>=n&&e<di[t+1]).map(e=>e-n+1)),Qi=tt(Pe),Ki=[];for(let n=0;n<12;n++){let t=tt(Qi);t.rotation.y=-n*se/12,K(t,0,.004,2.287,.022,.009,.164,we,.002);let e=En(t,String(n+1).padStart(2,"0"),0,.008,2.1,.157,.098,"#6a5984");e.rotation.x=-mt/2}for(let n of Ui){let t=di.findIndex(s=>s>n)-1,e=tt(Qi);e.rotation.y=-(t+(n-di[t]+.5)/(di[t+1]-di[t]))*se/12;let i=K(e,0,.006,2.344,.022,.012,.131,qa,.004);Ki.push(i)}var Vy=ni(2048,2048,n=>{n.translate(1024,1024),n.font="bold 13px Arial",n.textAlign="center",n.textBaseline="middle";for(let t=0;t<12;t++){let e=di[t+1]-di[t];for(let i=0;i<e;i++){n.save(),n.rotate((t+(i+.5)/e)*se/12);let s=us[t].includes(i+1);n.fillStyle=s?"#55267d":"#b798bf",n.translate(0,963),n.rotate(mt*.5),n.fillText(String(i+1).padStart(2,"0"),0,0),n.restore()}}}),Gy=ln(Qi,0,.016,0,5.19,5.19,ve("#ffffff",{map:Vy,transparent:!0,depthWrite:!1}));Gy.rotation.x=-mt/2;var Vs=1.75,Hy=2.02,z0=1.48,mo=-1.34;function k0(n,t,e,i,s,r,o){let a=new Hn;a.moveTo(-e,0),a.lineTo(-e,i),a.absarc(0,i,e,mt,0,!0),a.lineTo(e,0),a.lineTo(t,0),a.lineTo(t,i),a.absarc(0,i,t,0,mt,!1),a.lineTo(-t,0),a.closePath();let c=new Ls(a,{depth:r,bevelThickness:.025,bevelSize:.025,bevelSegments:3,curveSegments:40});return $e(n,c,o,0,0,s)}k0(ti,z0,Hy,Vs,mo,.285,Na);for(let[n,t,e]of[[2.02,.037,we],[1.488,.035,Oi],[1.545,.012,Oe],[1.97,.009,Ly]]){Ot(ti,0,Vs,mo+.318,n,t,e,"z",mt);for(let i of[-1,1])Tt(ti,i*n,Vs/2,mo+.318,t,Vs,e)}for(let n=0;n<7;n++){let t=(n-3)*.201,e=yf(ti,"MOMENTS"[n],1.751*X(t),Vs+1.751*qt(t),mo+.371,.267,me);e.rotation.z=-t}function Wy(n){let t=ni(1024,1024,(a,c,l)=>{let h=a.createLinearGradient(0,0,0,l);[["#8796f1","#e4bcfa","#ffd3e4","#fff4e6"],["#f6836f","#ffd283","#fff7be","#d78f70"],["#071333","#394998","#f79aab","#3c6ab4"]][n].forEach((g,x)=>h.addColorStop(x/3,g)),a.fillStyle=h,a.fillRect(0,0,c,l);let u=n===1?613:370,d=n===1?302:224,p=a.createRadialGradient(u,d,5,u,d,303);if(p.addColorStop(0,"#fffdebe8"),p.addColorStop(.62,n===2?"#c682f140":"#ffe5c95c"),p.addColorStop(1,"#ffae8f00"),a.fillStyle=p,a.fillRect(0,0,c,l),n===2)for(let g=0;g<215;g++)a.fillStyle="#ffffffcd",a.beginPath(),a.arc(fn()*c,fn()*540,fn()*2.1,0,se),a.fill();if(n!==2)for(let g=0;g<118;g++){let x=fn()*c,m=fn()*585;a.fillStyle=n===0?"#fff7ff49":"#fffbe334",a.beginPath(),a.ellipse(x,m,28+fn()*107,5+fn()*22,-.05,0,se),a.fill()}a.shadowColor=n===2?"#bad1ff":"#fffac2",a.shadowBlur=38,a.fillStyle="#fffed8",a.beginPath(),a.arc(u,d,n===1?64:39,0,se),a.fill(),a.shadowBlur=0;for(let g=0;g<70;g++){let x=fn()*c,m=388+fn()*300;a.fillStyle=n===2?"#252861cd":n===1?"#af60554d":"#a87dc445",a.fillRect(x,m,50,l);for(let f=0;f<8;f++)for(let v=0;v<3;v++)fn()>.42||(a.fillStyle=n===2?"#ffbd76":"#fff8df75",a.fillRect(x+5+v*13,m+7+f*18,7,10))}}),e=new Hn;e.moveTo(-1.54,0),e.lineTo(-1.54,Vs),e.absarc(0,Vs,1.54,mt,0,!0),e.lineTo(1.54,0),e.closePath();let i=new na(e,48),s=i.attributes.uv,r=i.attributes.position;for(let a=0;a<s.count;a++)s.setXY(a,(r.getX(a)+1.54)/3.08,r.getY(a)/3.29);let o=$e(xc[n],i,ve("#ffffff",{map:t,side:Rn}),0,0,mo+.025,!1)}Wy(0);for(let n of[-.83,0,.83]){let t=Vs+Di(z0**2-n**2);K(ti,n,t/2,mo+.066,.029,t,.05,we,.009)}for(let n of[.98,1.82,2.485])K(ti,0,n,mo+.068,2*Di(z0**2-Jt(0,n-Vs)**2),.033,.047,we,.006);for(let n of[-1,1]){let t=tt(ti,n*1.866,0,-1.04);t.rotation.y=-n*.45,K(t,0,1,0,.647,2,.44,Na,.086);for(let e of[.08,1.94])K(t,0,e,.052,.753,.1,.6,we,.036);K(t,0,1.04,.233,.48,1.62,.024,we,.008);for(let e of[-1,1])K(t,e*.202,1,.26,.014,1.47,.034,Oi,.004)}function Oa(n,t,e,i,s){let r=tt(n,t,e,i);r.scale.setScalar(s),Tt(r,0,.155,0,.213,.31,gi,"y",.161),Ot(r,0,.315,0,.21,.023,we),Tt(r,0,.313,0,.188,.02,"#714651");let o=["#196450","#328660","#8cc769","#b6de7c"];for(let a=0;a<13;a++){let c=.31+fn()*.55,l=a*2.39,h=tt(r,0,.28,0);h.rotation.y=l;let u=.34+fn()*.24;Zn(h,[[0,0,0],[0,c*.58,.065],[0,c*.88,u*.59]],.008,"#388345");let d=oe(h,0,c*.79,u*.46,.083+fn()*.04,.016,c*.39,o[a%4]);d.rotation.x=-.39-fn()*.56,d.rotation.y=fn()*.32}ei(r,0,.008,0,.72,.67,.4)}Oa(ti,1.88,2,-1,.88);Oa(ti,-1.89,2,-1,.78);Oa(ti,2.075,0,-.265,1.29);var Ca=tt(xs,-1.586,.004,-.419);Ca.rotation.y=.17;ei(Ca,0,.007,0,1.95,.974);for(let n of[-1,1])K(Ca,n*.683,.47,0,.073,.938,.125,Oe,.017),K(Ca,n*.683,.039,0,.172,.08,.576,ji,.019);for(let n of[0,1]){K(Ca,0,.311+n*.481,0,1.42,.06,.25,Oe,.019);for(let t of[-1,1])_s(Ca,1.19,n?_f:Fa).position.set(.329*t,.49+n*.48,0)}for(let n of[0,1]){let t=tt(xs,1.75+n*.13,.135+n*.276,.29-n*.15);t.rotation.z=.014,Tt(t,0,0,0,.151,.705,Fa,"x");for(let e of[.084,.131])Ot(t,.351,0,0,e,.007,me,"x")}for(let n of[0,1]){let t=_s(xs,1.14,n?we:_f);t.position.set(-.31+n*.415,.15,1.418+n*.322),t.rotation.y=-.42+n*.947,ei(xs,t.position.x,.012,t.position.z,1,.46,.44)}var _c=tt(xs,1.573,0,1.095);Tt(_c,0,.19,0,.104,.38,Jn);Tt(_c,0,.407,0,.106,.065,ji);K(_c,0,.45,0,.106,.05,.088,ji,.013);En(_c,"26",0,.22,.107,.144,.075);ei(_c,0,.008,0,.48,.47);Ae(xc[0]);Ae(kn);Ae(xs);Ae(ti);var io=ei(tn,0,-.69,0,8.7,7.9,.58),t2=new rs("#ff88cb",6.2,6);t2.position.set(3.3,1.8,.35);tn.add(t2);var e2=new rs("#ffd3aa",6,6);e2.position.set(-.4,3.3,2.47);tn.add(e2);var S0=ei(tn,0,-.659,0,6.9,6.9,.48);ei(Pe,0,.012,-.86,5.9,1.71,.23);ei(Pe,1.92,.012,.34,1.53,1.7,.38);ei(Pe,-1.55,.014,-.42,2.17,1.71,.3);var pr=tt(Pe,0,2.12,1.06);for(let n=-1;n<=1;n++){let t=tt(pr);t.rotation.z=n*.637,K(t,0,.16,0,.051,.172,.053,gc("#ffae26",.63),.021)}var Tr=ni(128,128,n=>{n.fillStyle="#fff",n.translate(64,64),n.beginPath(),n.moveTo(0,-64);for(let t=0;t<4;t++)n.quadraticCurveTo(0,0,64,0),n.rotate(mt/2);n.fill()}),w0=Array.from({length:65},(n,t)=>{let e=new Ai(new ai({map:t%3?Ln:Tr,color:t%4?"#ffffff":"#ffe49d",transparent:!0,depthWrite:!1,toneMapped:!1,blending:hi}));return tn.add(e),{sp:e,i:t,a:fn()*se,y:fn()*4.57,r:1.95+fn()*1.71,s:.058+fn()*.139}}),go=[[0,"\u5E74\u5EA6\u8BAD\u7EC3","\u6BCF\u4E00\u6B21\u53D1\u529B\uFF0C\u90FD\u7B97\u6570",""],[8,"\u529B\u91CF\u50A8\u84C4","\u6700\u540E\u4E00\u7EC4\uFF0C\u4E00\u8D77\u7EC3","\u6512\u4E0B\u7684\u529B\u91CF\uFF0C\u85CF\u5728\u6BCF\u6B21\u53D1\u529B\u91CC\u3002"],[16,"\u6D3B\u529B\u56DE\u62A5","\u8EAB\u4F53\u5E74\u9F84\uFF0C"+(st.age??"\u2014")+" \u5C81","\u4F53\u6D4B\u5355\u4E0A\uFF0C\u8EAB\u4F53\u7ED9\u4E86\u4F60\u53E6\u4E00\u79CD\u7B54\u6848\u3002"],[24,"\u5E74\u5EA6\u9AD8\u5149","\u7AD9\u4E0A\u8D77\u70B9\uFF0C\u8BD5\u8BD5\u8EAB\u624B","\u5168\u5E74 "+st.races+" \u6B21\u4F53\u80FD\u6311\u6218  \xB7  "+st.race+" "+st.station],[32,"\u8BAD\u7EC3\u5408\u4F19\u4EBA","\u8C01\u966A\u4F60\u6570\u5B8C\u6700\u540E\u4E00\u7EC4\uFF1F","\u6709\u4E9B\u575A\u6301\uFF0C\u9760\u7684\u662F\u8EAB\u8FB9\u90A3\u53E5\u300C\u518D\u6765\u4E00\u4E2A\u300D\u3002"],[40,"\u5065\u5EB7\u8DB3\u8FF9","\u4E24\u5EA7\u57CE\uFF0C\u540C\u4E00\u4E2A\u8D26\u6237",st.locations.map(n=>n.name+" "+n.count+" \u5BB6").join("\uFF0C")+"\u3002\u6BCF\u4E00\u7EC3\u90FD\u7B97\u6570\u3002"],[48,"\u65B0\u4F53\u9A8C","\u7ED9\u5065\u5EB7\u8D26\u6237\u6DFB\u70B9\u65B0\u9C9C\u611F",st.firstLabel+"\uFF0C\u7B2C\u4E00\u6B21\u6765\u5230 MOVE\u3002"],[56,"\u5E74\u5EA6\u73CD\u85CF","\u4F60\u7684\u575A\u6301\uFF0C\u6709\u4E86\u6A21\u6837",st.lessons+" \u8282\u79C1\u6559\u8BFE\uFF0C"+st.days+" \u4E2A\u8BAD\u7EC3\u65E5\u3002"]],an=64.8,yn={},V0=st.hasTest?[["\u9AA8\u9ABC\u808C","+"+st.muscle,"kg","\u808C\u8089\u5B58\u6B3E\uFF0C\u6210\u529F\u5165\u8D26","\u9AA8\u9ABC\u808C\u589E\u52A0 "+st.muscle+" kg\uFF0C\u4E00\u7EC4\u4E00\u7EC4\u7EC3\u51FA\u6765\u7684\u3002"],["\u8170\u56F4","\u2212"+st.waist,"cm","\u8170\u56F4\u7684\u53D8\u5316\uFF0C\u4E5F\u8BB0\u4E00\u7B14","\u4F53\u6D4B\u8BB0\u5F55\u91CC\uFF0C\u8170\u56F4\u51CF\u5C11\u4E86 "+st.waist+" cm\u3002"],["\u4F53\u8102\u7387","\u2212"+st.fat,"\u4E2A\u767E\u5206\u70B9","\u8FD9\u6B21\uFF0C\u7FFB\u5230\u4F53\u8102\u7387","\u4F53\u8102\u7387\u4E0B\u964D "+st.fat+" \u4E2A\u767E\u5206\u70B9\u3002"],["\u4F53\u91CD","\u2212"+st.weight,"kg","\u8D26\u5355\u91CC\u7684\u4F53\u91CD\u8BB0\u5F55","\u4F53\u91CD\u51CF\u5C11 "+st.weight+" kg\u3002\u6570\u5B57\u53EA\u8BB0\u5F55\u53D8\u5316\u7684\u4E00\u90E8\u5206\u3002"]]:[],Bs=st.trainers.map(n=>[n.name,n.count]),Gs=0,$n=0,ps=-1,vr=0,qi=Xt("#ab81fc",.28,.25),Vn=Xt("#442673",.36,.18),Ba=Xt("#ff68a8",.26,.17),ms=Xt("#ff9459",.28,.35),n2=Xt("#76d7f6",.21,.36),Ql=Xt("#ffe18e",.22,.42),ts=new sa({color:"#ffcbe7",metalness:.28,roughness:.2,clearcoat:1,iridescence:.95}),i2=new bn({transparent:!0,depthWrite:!1,vertexShader:`
 varying vec3 norm,eye;void main(){vec4 p=modelViewMatrix*vec4(position,1.);eye=-p.xyz;norm=normalMatrix*normal;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec3 norm,eye;void main(){
 vec3 n=normalize(norm),v=normalize(eye);float f=1.-max(dot(n,v),0.);
 vec3 tint=.78+.22*cos(vec3(.3,2.,4.)+f*9.+n.y*3.);
 float gleam=pow(max(0.,dot(n,normalize(vec3(-.45,.7,.55)))),72.);
 float rim=pow(f,1.7);gl_FragColor=vec4(tint+vec3(gleam+rim*.54),.105+rim*.9+gleam*.84);
 }`});function G0(n,t,e,i,s,r){let o=new Hn;return o.moveTo(0,s),o.quadraticCurveTo(.1*s,.09*s,.78*s,0),o.quadraticCurveTo(.09*s,-.11*s,0,-s),o.quadraticCurveTo(-.1*s,-.09*s,-.78*s,0),o.quadraticCurveTo(-.09*s,.12*s,0,s),$e(n,new Ls(o,{depth:.034,bevelSize:.016,bevelThickness:.019,bevelSegments:3}),r,t,e,i)}function H0(n,t,e,i,s){let r=yf(n,t,0,0,0,e,s);return r.scale.z=i,r}function s2(n,t,e,i){for(let s=0;s<e;s++){let r=s*se/e;oe(n,t*qt(r),0,t*X(r),.028,.028,.028,i)}}var Ii=[null,tt(Pe),tt(Pe),tt(Pe),null,tt(Pe),tt(Pe),null],vo=[];{let n=Ii[1],t=tt(n,0,1.92,0),e=tt(t);yn.meter=t,Tt(t,0,0,0,1.305,.34,qi,"z"),Tt(t,0,0,.187,1.17,.064,Vn,"z");for(let r of[-1,1]){Ot(e,0,0,r*.18,1.245,.056,Xe,"z"),Ot(e,0,0,r*.22,1.07,.019,me,"z");for(let o=0;o<48;o++){let a=o*se/48;K(e,1.153*X(a),1.153*qt(a),r*.21,.021,o%4?.072:.116,.023,o%4?gi:Xe,.008).rotation.z=-a}}hs(t,0,.696,.232,1.15,"#f6d6ff");let i=V0.map(([r,o,a])=>{let c=tt(t);return H0(c,o.replace("\u2212","-"),.495,1.5,me).position.set(0,.071,.275),En(c,a,0,-.487,.238,a.length===2?.37:.86,.234,"#ffe299"),c}),s=[];for(let r of[-1,1]){let o=_s(n,2.06,r===1?Ba:qa);o.position.set(1.43*r,1.8,.38),o.rotation.z=r*.55,o.rotation.y=-.43,s.push(o),G0(n,r*1.6,2.07-r*.56,-.45,.18,Ql)}Ae(e),vo[1]=(r,o)=>{t.rotation.set(-.095,.34*qt(r*1.39)+se*N(0,1.19,r),-.076),t.position.y=1.93+.086*X(o*2);let a=X(mt*mi);e.rotation.z=-r*.13+.85*a,t.rotation.z+=.16*a,i.forEach((c,l)=>{c.visible=l===(mi<.35?xg:Gs),c.scale.setScalar(1-.45*X(mt*ae(1,mi/.7))+.09*X(mt*N(.7,1,mi)))}),s.forEach((c,l)=>{c.position.y=1.76+(l?.79:-.79)+.15*X(o*2+l*3),c.rotation.x=o*.82})}}{let n=Ii[2],t=tt(n,0,1.92,0);yn.age=t,oe(t,0,0,0,1.395,1.395,1.395,i2).castShadow=!1;let e=st.age==null?tt(t):H0(t,String(st.age),1.08,4,Ba);e.position.set(-.028,.04,.23),En(t,"\u8EAB\u4F53\u5E74\u9F84",0,.897,.19,1.02,.306,"#753760"),En(t,"\u5C81",0,-.75,.27,.203,.31,"#753760");let i=tt(t);i.rotation.z=.22,i.rotation.x=1.45,i.position.z=-.19,Ot(i,0,0,0,1.68,.023,Oe),Ot(i,0,0,0,1.746,.012,me),s2(i,1.83,44,Xe);for(let s=0;s<6;s++){let r=s*1.047,o=s%2?.08:.134;oe(i,1.68*qt(r),0,1.68*X(r),o,o,o,[ts,qi,Xe][s%3])}for(let s of[-1,1])G0(t,s*1.25,.94*s,.36,.191,Xe),oe(t,1.61*s,-.87*s,-.23,.226,.226,.226,ts);Ae(i),vo[2]=(s,r)=>{t.position.y=1.93+.083*X(s*2),t.scale.setScalar(1+.055*X(4*s)*Math.exp(-s*.25)),i.rotation.y=s*1.07,e.rotation.y=.2*X(1.6*s)}}{let n=Ii[3],t=tt(n),e=tt(n),i=[];Object.assign(yn,{sled:e,track:t}),K(t,0,.05,0,2.51,.094,15,Vn,.044);for(let o of[-1,1]){for(let a=0;a<37;a++)K(t,o*.76,.106,-7.2+.4*a,.039,.014,.233,me);K(t,o*1.152,.11,0,.081,.015,15,Jn),K(t,o*1.21,1.76,.12,.193,3.4,.316,ms,.058),K(t,o*1.21,1.34,.287,.093,2.08,.014,me);for(let a=0;a<3;a++)K(t,o*1.21,2.05-a*.21,.304,.13,.078,.02,Jn).rotation.z=.47;K(t,o*1.21,.19,.12,.45,.335,.61,we,.074);for(let a=0;a<3;a++){let c=o*(2.36+a*.205),l=-2.91+a*.36;o<0&&(Tt(t,c,.557,l,.198,1.07,a%2?we:qi),Tt(t,c,1.09,l,.197,.038,Xe))}}for(let o=0;o<14;o++)for(let a=0;a<2;a++)K(t,(o-6.5)*.152,.114,.22+a*.151,.153,.016,.15,(a+o)%2?me:ji);K(t,0,3.62,.12,2.96,.786,.45,Jn,.12),K(t,0,3.62,.349,2.64,.564,.08,ji,.038),yn.timer=En(t,st.clock||"00:00:00",0,3.62,.393,2.4,.49,"#ffda8e");for(let o of[-1,1])hs(t,o*1.142,4.18,.123,.33,"#7e324a",!0);En(t,st.race+" "+st.station,0,4.18,.118,1.83,.406,"#622344",!0);for(let o of[-1,1]){K(e,o*.46,.1,0,.156,.162,1.04,Oe,.062);for(let a of[-1,1]){let c=a<0?.146:0;Tt(e,o*.46,.722-c/2,a*.369,.047,1.36-c,Oe),Tt(e,o*.46,1.25-c,a*.369,.058,.361,we)}}K(e,0,.21,0,1.13,.131,.801,ms,.044),Tt(e,0,.784,0,.06,1.08,Oe);for(let o=0;o<4;o++)Tt(e,0,.36+.153*o,0,.392,.15,o%2?ms:Jn),Ot(e,0,.413+.153*o,0,.39,.016,me);ei(e,0,.012,0,1.6,1.75,.72);for(let o=0;o<47;o++)i.push(K(n,0,0,0,.055,.135,.022,[Ql,Ba,me,n2][o%4]));Ae(t),Ae(e);let s=K(n,0,1.42,.28,2.34,.12,.025,gc("#fff2be",1.3)),r=new Ai(new ai({map:Ln,color:"#ffeb9a",transparent:!0,depthWrite:!1,blending:hi}));n.add(r),r.position.set(0,1.48,.69),vo[3]=o=>{let a=N(3.11,3.54,o);s.scale.x=1-a,s.visible=a<1,r.scale.setScalar(3.8*X(mt*a)),e.position.set(0,.124,dc(o)),i.forEach((c,l)=>{let h=(o-4.016-l%8*.056)/3.47;c.visible=h>0&&h<1,c.position.set((l%2?1:-1)*(1.1+X(h*4+l)*.68),2.52+h*(4+l%6*.51)-9.6*h*h,.3+Math.cos(l)*.81+h),c.rotation.set(l+h*8,h*15,l+h*10)})}}{let n=Ii[5],t=tt(n),e=[],i=[],s=Xt("#83cbed",.27,.42);Tt(t,0,.067,0,2.131,.125,s);for(let o of[-1,1]){let a=tt(t,o*1.138,.175,-.17*o);Tt(a,0,0,0,.935,.206,qi),Tt(a,0,.103,0,.91,.045,gi),Ot(a,0,.084,0,.923,.021,Xe);for(let u=0;u<9;u++){let d=.63*qt(.69*u),p=.62*X(.69*u),g=(2+u*7%5)*.153,x=tt(a,d,.121,p);if(u%4===0)Tt(x,0,.178,0,.032,.34,we),oe(x,0,.38,0,.156,.25,.156,n2);else{K(x,0,g/2,0,.28,g,.262,u%2?qi:ts,.029);for(let m=0;m<3;m++)K(x,0,g*(.268+m*.232),.134,.191,.039,.01,me)}}let c=tt(n,o*1.138,2.05,-o*.17),l=o<0?Ba:qa;Tt(c,0,-.446,0,.319,.617,l,"y",.019),oe(c,0,0,0,.427,.427,.17,l),Tt(c,0,0,.164,.25,.027,me,"z");let h=yf(c,String((st.locations[o<0?0:1]||st.locations[0]).count),0,0,.19,.267,l);h.rotation.z=-.12,K(c,0,.718,0,1.08,.385,.102,Vn,.05),En(c,(st.locations[o<0?0:1]||st.locations[0]).name,0,.718,.061,.61,.33),hs(c,0,-.492,.313,.203,"#ffffff",!0),e.push(c),Ae(c)}K(t,0,.254,.52,1.653,.088,.42,me,.04);for(let o of[.34,.7])for(let a of[-1,1]){K(t,.372*a,.64,o,.059,.878,.065,Xe);for(let c=-2;c<=2;c++)Ju(t,[.372*a,1.03,o],[.372*a+c*.156,.286,o],.01,we)}let r=Array.from({length:23},(o,a)=>[-1.138+2.276*a/22,1.33+.45*X(mt*a/22),.17-.34*a/22]);for(let o=0;o<r.length;o++)i.push(oe(n,...r[o],.048,.048,.048,Xe));Ae(t),vo[5]=(o,a)=>{e.forEach((c,l)=>{c.position.y=2.05+.078*X(2.4*o+l),c.scale.setScalar((1+nn(mf())*(mf()>0==(l===1)?.18:-.22))*(.32+.68*N(.04+l*.37,1+l*.37,o)))}),i.forEach((c,l)=>{c.visible=o>.42+l*.064,c.scale.setScalar(.048+.059*Math.exp(-((a*12%30-l)**2)/3))})}}{let n=Ii[6],t=tt(n,0,1.82,0),e=tt(t),i=tt(t),s=tt(t);yn.system=t;for(let a=0;a<24;a++){let c=tt(s);c.rotation.y=a*se/24,K(c,0,0,1.77,.443,.465,.045,a%2?ms:Ql,.021);for(let l of[-.181,.181])for(let h=-1;h<=1;h++)K(c,h*.12,l,1.798,.073,.052,.016,me,.007);a%2===0&&hs(c,0,0,1.801,.29,"#a54a28",!0)}Ae(s);let r=oe(t,0,0,0,1.186,1.186,1.186,ms);oe(t,0,0,0,1.27,1.27,1.27,i2).castShadow=!1;for(let a=0;a<10;a++){let c=(a-4.5)*.199;Ot(t,0,c,0,Di(1.4-c*c),.012,Ql)}for(let a=0;a<6;a++)Ot(e,0,0,0,1.42+a*.119,a===1?.085:.018,[me,Xe,ts][a%3]);s2(e,2.157,47,gi);let o=H0(t,"MOVE",.389,2.6,gi);o.position.set(0,.169,1.292),o.rotation.z=.158;for(let a=0;a<st.groups;a++){let c=tt(i);c.rotation.y=a*se/st.groups;let l=tt(c,1.856,0,0);oe(l,0,0,0,.217,.217,.217,a%2?qi:ts),_s(l,.567,a%2?Xe:Jn).position.z=.199}for(let a of[-1,1])G0(n,1.33*a,2.89-a*.293,-.27,.218,Ql);Ae(i),Ae(e),vo[6]=(a,c)=>{t.position.y=1.845+.107*X(c*1.6),e.rotation.set(.295,0,.241),i.rotation.set(.295,a*.724,.241,"ZXY");let l=Zt(_g,vr,mi);s.visible=l>0,s.scale.setScalar(l),s.rotation.set(-.27,.25*a+.6*(1-l),-.21),i.visible=e.visible=l<1,i.scale.setScalar(1-l),e.scale.setScalar(1-l),o.rotation.z=.147+.043*X(c*2),t.rotation.y=.19*X(a*1.86)+l*mt*.07}}var xn=tt(Pe),r2=tt(Pe),Ie=tt(Pe),$s=tt(Pe),Ku=Xt("#ffdbf3",.5),Mf=Xt("#c49ee8",.46),Xy=Xt("#ffe3ee",.48);K(xn,0,-.088,0,19,.155,18,Xy);for(let n=-10;n<=10;n++)K(xn,n*.615,-.009,0,.012,.006,12,Na);for(let n=0;n<15;n++)K(xn,0,-.009,-2+n*.73,13,.007,.009,Na);var Yy=Xt("#dec9fe",.28,.1,{transparent:!0,opacity:.95});for(let n of[-1,1]){K(xn,n*4.07,1.97,-1.61,4.5,4,.172,Ku,.067);for(let t=0;t<17;t++)K(xn,n*(2.15+t*.185),1.96,-1.485,.098,3.85,.112,t%5?Mf:gi,.025);for(let t of[.167,3.73,3.88])K(xn,n*3.49,t,-1.354,3.1,.047,.13,Oi,.018);for(let t of[2.52,3.11,3.7])K(xn,n*3.67,t,.08,2.16,.053,1.28,Fa,.02);K(xn,n*2.43,1.44,.29,.09,2.88,2.08,Yy,.033),K(xn,n*2.421,2.87,.29,.123,.062,2.1,Oe),K(xn,n*2.431,1.45,1.31,.11,2.9,.083,we),K(xn,n*2.45,.001,.35,.065,.012,7.8,we),Oa(xn,n*2.186,.008,.83,.95)}Ae(xn);var o2=[];xn.traverse(n=>{if(!n.isMesh)return;let t=n.material.clone();o2.push([t,t.opacity]),n.material=t,t.transparent=!0});var so=tt(Pe,0,0,2.85);for(let n of[-1,1]){let t=tt(so,n*1.91,0,0);Tt(t,0,1.72,0,.056,5.81,we),Tt(t,.065*n,1.72,0,.022,5.81,Oi)}K(so,0,-.42,0,5.822,.166,.27,me,.052);K(so,0,4.03,0,5.822,.095,.23,we,.043);var Mo=tt(Ii[2],0,0,-.382),W0=Xt("#a8b1ee",.17,.56);k0(Mo,1.655,1.811,1.984,-.18,.181,Oe);k0(Mo,1.558,1.638,1.984,-.087,.114,Oi);K(Mo,0,1,-.14,3.18,2,.125,W0,.052);Tt(Mo,0,1.98,-.14,1.591,.126,W0,"z");for(let n=0;n<2;n++)K(Mo,-.574+n*.307,2.12,-.064,n?.043:.162,2.506,.016,ts).rotation.z=-.463;Ae(Mo);var a2=Xt("#cab1ff",.2,.35,{transparent:!0,opacity:.83,depthWrite:!1}),T0=Xt("#d0cbff",.18,.52,{transparent:!0,opacity:.83,depthWrite:!1}),l2=[];for(let n of[-1,1]){let t=tt(r2,2.27*n,3.95,-.19);K(t,-n*1.127,0,0,2.257,.109,3.73,a2,.05);for(let e=-2;e<=2;e++)K(t,-n*1.121,.027,e*.922,2.244,.085,.041,T0);for(let e of[0,2.234])K(t,-n*e,.018,0,.052,.087,3.75,T0);l2.push(t)}var c2=Xt("#ffe8ff",.13,.18,{transparent:!0,opacity:.068,depthWrite:!1,side:Rn}),h2=Xt("#f3eaff",.22,.52,{transparent:!0,opacity:.77}),Ra=2.58,Zy=$e(Ie,new ar(Ra,Ra,4.12,112,1,!0),c2,0,2.06,0,!1);Zy.receiveShadow=!1;for(let n of[.028,4.128])Ot(Ie,0,n,0,Ra,.024,h2);Tt(Ie,0,4.118,0,Ra,.018,c2).castShadow=!1;for(let n of[-1.26,1.31,-1.16,1.265]){let t=n===1.31?.018:.009;Tt(Ie,Ra*X(n),2.056,Ra*qt(n),t,4.082,h2).castShadow=!1}var Jy=Xt("#fad7dd",.51,.08);Tt($s,0,-.782,0,4.48,.22,Jy);Ot($s,0,-.872,0,4.47,.021,Xe);var u2=_s($s,.945,ts);u2.position.set(-2.771,-.542,.732);u2.rotation.y=.48;for(let n=0;n<2;n++){let t=1.15+.266*n,e=tt($s,2.973+n*.32,-.61,t);Tt(e,0,0,0,.292,.109,n?Xe:we),Ot(e,0,.056,0,.23,.016,me)}var f2=Pe.children.filter(n=>n.isMesh),Ia=tt(Pe),SM=K(Ia,0,-.325,-2.75,8,.361,.898,Na,.093);K(Ia,0,3.741,-2.01,5.208,.105,.2,we,.028);for(let n of[-1,1]){K(Ia,n*2.14,1.888,-2.001,.058,3.76,.07,we);for(let t=0;t<6;t++){let e=.41+t*739%13*.152;K(Ia,n*(.43+t*.61),e*.5-.26,-2.61,e*.281,e,.385,Mf,.042)}}function $y(n,t,e){let i=n===7,s=i?N(.161,2.907,t):0,r=n===3?1:N(-.18,.865,t),o=n===7?0:N(go[n+1][0]-.65,go[n+1][0]+.04,e),a=n===1||n===4||i,c=n!==5;xn.visible=c&&s<.835,Ia.visible=n===5,Ua.visible=c,xs.visible=a||n===6,ds.root.visible=n===4||n===6||i,We.root.position.x=[-1.051,-.823,-.93,-1.413,-.959,-.959,-.959,-.959][n],ds.root.position.x=.959,We.root.position.z=[.526,.55,.739,.623,.49,.49,.49,.49][n],ti.visible=c,xc[0].visible=c,f2.forEach(l=>l.visible=a),o2.forEach(([l,h])=>l.opacity=h*(1-N(.071,.835,s))),so.visible=n===5,so.scale.x=.26+1.52*N(0,1.72,t),so.position.z=2.02+.55*N(0,2,t),xn.scale.set(1,1,1),xn.position.y=-s*.712,kn.visible=Qi.visible=$s.visible=i,Ie.visible=i&&t>8.82,Ie.position.y=6.72*(1-N(8.82,11.695,t))+.025+.043*X(25*Jt(0,t-11.695))*Math.exp(-10*Jt(0,t-11.695)),a2.opacity=T0.opacity=.823*(1-N(.27,.886,s)),l2.forEach((l,h)=>{l.rotation.z=(h?-1:1)*s*1.56,l.position.y=3.95+s*.31,l.position.x=(h?1:-1)*(2.27+.54*s)}),r2.visible=i&&s<.888,Ii.forEach((l,h)=>{if(!l||(l.visible=h===n,!l.visible))return;let u=[0,.648,.715,.821,0,1.005,.952][h];l.scale.setScalar(u*(.68+.32*r-.105*o)),l.rotation.y=.52*(1-r)-.39*o,l.position.set([0,.959,.805,.326,0,0,0][h],h===6?3.11+.99*r:0,[0,.411,.22,.396,0,0,.373][h]);let d=bc(n)*(n===6?.58:.8);vo[h](t+d,e+d)})}var vn=new Wi,ju=tt(vn),wa=tt(vn,0,1.456,-.665);vn.environment=tn.environment;vn.environmentIntensity=.52;var bf=new Xi("#fff2e3",2.46),Sf=new Xi(st.glow,5.1);bf.position.set(-3,4,4.7);Sf.position.set(2,2,-2.65);var wf=new rs("#ffcaf8",5.7,5.6);wf.position.set(-1.45,2.76,-1.12);var X0=new Us(16772607,12422901,.2);vn.add(bf,Sf,wf,X0);var Bi={transparent:!0,depthWrite:!1,blending:hi},Bu=$e(vn,new ar(.35,1.13,4.9,64,1,!0),new bn({...Bi,uniforms:{power:{value:0},reach:{value:0}},vertexShader:`varying vec2 coord;
 void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float power,reach;varying vec2 coord;
 void main(){
  float y=coord.y,x=sin(6.283185*coord.x);
  float fog=smoothstep(0.,.8,y)*smoothstep(1.-reach,1.24-reach,y);
  gl_FragColor=vec4(1.,.69,1.,power*fog*pow(max(0.,1.-x*x),1.4));
 }`}),0,2.45,0,!1),Qu=tt(vn),Ky=Ot(Qu,0,0,0,.87,.009,ve("#fff5df",Bi)),jy=Ot(Qu,0,0,0,.87,.047,ve(st.glow,Bi)),Pa=ve(st.glow),xo=ve("#fffbe4"),Qy=Xt("#241a48",.21,.63),d2=ve(st.glow,{transparent:!0,opacity:.47,depthWrite:!1,blending:hi}),Y0=tt(vn);for(let[n,t,e]of[[.911,.009,xo],[.938,.019,Pa],[1.06,.004,Pa],[1.169,.0035,xo]])Ot(Y0,0,.005,0,n,t,e);var tv=ei(vn,0,.009,0,2.7,1.52,.88);for(let n of[-1,1])ei(ju,.242*n,.015,.045,.61,.88,.97);var Z0=tt(Y0);for(let n=0;n<365;n++){let t=se*n/365,e=Ui.includes(n);K(Z0,1.113*X(t),.003,1.113*qt(t),.009,.009,e?.092:.022,e?xo:Pa).rotation.y=t}Ae(Z0);for(let[n,t,e,i]of[[1.508,.008,Pa,se],[1.473,.019,xo,1.35],[1.417,.004,xo,se],[1.606,.012,Pa,2.51]]){let s=Ot(wa,0,0,0,n,t,e,"z",i);s.rotation.z=i*2.13}for(let n=0;n<72;n++){let t=se*n/72;K(wa,1.527*X(t),1.527*qt(t),0,n%6?.008:.024,n%6?.045:.115,.01,n%6?d2:xo).rotation.z=-t}var p2=ve("#fffbe4",{transparent:!0,depthWrite:!1}),m2=ve(st.glow,{transparent:!0,depthWrite:!1});for(let n of wa.children)n.material===xo&&(n.material=p2),n.material===Pa&&(n.material=m2);var g2=[];for(let n=0;n<4;n++){let t=tt(vn);if(n%2){Tt(t,0,0,0,.225,.083,Qy,"z"),Ot(t,0,0,.047,.192,.023,Pn,"z"),Ot(t,0,0,.047,.077,.024,Oe,"z"),Tt(t,0,0,.049,.049,.031,Oe,"z");for(let e=0;e<3;e++){let i=e*se/3;K(t,.136*X(i),.136*qt(i),.046,.079,.028,.016,va,.008).rotation.z=-i}}else _s(t,1.22,n?va:Pn);n%2&&(Ot(t,0,0,-.047,.192,.023,Pn,"z"),Ot(t,0,0,-.047,.077,.024,Oe,"z"),Tt(t,0,0,-.049,.049,.031,Oe,"z")),Ae(t),g2.push(t)}var ev=Array.from({length:52},(n,t)=>{let e=new ai({map:t%4?Ln:Tr,color:t%3?st.glow:"#fffdeb",transparent:!0,depthWrite:!1,blending:hi,toneMapped:!1}),i=new Ai(e);return vn.add(i),{o:i,phase:t*2.399,speed:.096+t%5*.026,r:1.17+t%11*.112}});We.root.position.set(0,0,0);We.pose(.43,0,0,0,1,!0);We.root.rotation.y=0;We.root.updateWorldMatrix(!0,!0);var J0=3;We.root.traverse(n=>n.layers.enable(J0));for(let n of[bf,Sf,wf,X0])n.layers.enable(J0);var to=new bi(16,16,{depthTexture:new zr(16,16),minFilter:Xn,magFilter:Xn}),x2=new bn({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{imageMap:{value:to.texture},depthMap:{value:to.depthTexture},worldFromClip:{value:new Me},px:{value:new xt},wave:{value:0},lightUp:{value:0},time:{value:0}},vertexShader:`varying vec2 st;
 void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
 varying vec2 st;
 uniform sampler2D imageMap,depthMap;
 uniform mat4 worldFromClip;
 uniform vec2 px;
 uniform float wave,lightUp,time;
 void main(){
  vec4 src=texture2D(imageMap,st);
  vec2 x=vec2(px.x,0.),y=vec2(0.,px.y);
  vec4 edge=texture2D(imageMap,st+x)+texture2D(imageMap,st-x)+texture2D(imageMap,st+y)+texture2D(imageMap,st-y);
  float outline=abs(src.a-.25*edge.a);
  if(src.a<.01&&outline<.01)discard;
  float d=texture2D(depthMap,st).r;
  vec4 p=worldFromClip*vec4(st*2.-1.,2.*d-1.,1.);
  vec3 v=p.xyz/p.w;
  float z=wave-v.y+.034*sin(v.x*13.+time*3.)+.018*sin(v.z*28.+4.*time);
  float k=smoothstep(-.106,.162,z);
  float lines=pow(.5+.5*sin(147.*v.y-time*5.),3.);
  float frontier=exp(-abs(z)*11.)*src.a;
  vec3 ghost=mix(vec3(.13,.073,.47),vec3(.47,.31,1.),lines);
  vec3 real=src.rgb/max(src.a,.001);
  float a=mix(src.a*(.086+.091*lines),src.a,k);
  vec3 col=mix(ghost,real,k)+vec3(1.05,.59,1.95)*frontier;
  if(src.a<.01){col=vec3(.54,.37,1.);a=outline*.48*(1.-smoothstep(2.7,3.3,wave));}
  else{col+=vec3(.36,.24,.74)*outline*(1.-k);a+=.65*outline*(1.-k)+frontier*.58;}
  gl_FragColor=vec4(col,clamp(a*lightUp,0.,1.));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`}),cc=ln(vn,0,0,0,2,2,x2);cc.frustumCulled=!1;cc.renderOrder=3;cc.visible=!1;var _2=[],tc=[],tf=[];We.root.traverseVisible(n=>{if(!n.isMesh||n.material.transparent)return;let t=n.geometry.attributes.position,e=Jt(3,Math.ceil(t.count/195)),i=tc.length/3;for(let s=0;s<t.count;s+=e)tc.push(t.getX(s),t.getY(s),t.getZ(s)),tf.push((tf.length*.61803398875+.457)%1);_2.push({o:n,base:i,end:tc.length/3})});var Tf=new Re,ef=new ge(tc,3);Tf.setAttribute("position",ef.setUsage(as));Tf.setAttribute("seed",new ge(tf,1));var Ta=new bn({...Bi,uniforms:{lag:{value:0},wave:{value:0},beam:{value:new Wt(st.glow)},res:{value:1},time:{value:0}},vertexShader:`attribute float seed;uniform float wave,res,time,lag;varying float sparkle,tone;
 void main(){
  vec3 v=position;float delta=wave-v.y-lag;
  float spread=1.-smoothstep(-1.19,.012,delta-seed*.075);
  float a=seed*52.+spread*1.49+time*.88;
  float r=spread*(.24+1.76*fract(seed*17.));
  v.xz+=r*vec2(sin(a),cos(a));v.y+=spread*(fract(seed*71.)-.5)*1.31;
  float incoming=smoothstep(-1.51,-.19,delta);
  sparkle=smoothstep(.018,.46,time)*(.134+.866*incoming)*(1.-smoothstep(.0,.26,delta))*(.26+.68*fract(seed*41.));
  if(lag>0.)sparkle*=smoothstep(.1,.46,spread)*.73*(1.-lag*6.2);
  sparkle*=1.-smoothstep(3.03,3.42,wave);
  tone=fract(seed*131.);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
  gl_PointSize=(1.88+3.2*pow(seed,5.)+4.6*step(.958,seed))*res*(1.-lag*3.3);
 }`,fragmentShader:`uniform vec3 beam;varying float sparkle,tone;
 void main(){
  float d=length(gl_PointCoord-vec2(.5));
  vec3 color=tone>.81?vec3(1.,.88,.49):mix(beam,vec3(1.,.91,1.),tone);
  gl_FragColor=vec4(color,(1.-smoothstep(.035,.5,d))*sparkle*.84);
 }`}),_o=new Ps(Tf,Ta);vn.add(_o);_o.frustumCulled=!1;_o.renderOrder=4;var Ef=new Re;Ef.setAttribute("position",ef);Ef.setAttribute("seed",Tf.attributes.seed);Ef.setIndex(tf.flatMap((n,t)=>n>.932?[t]:[]));for(let n=1;n<=5;n++){let t=Ta.clone();t.uniforms={...Ta.uniforms,lag:{value:n*.024}};let e=new Ps(Ef,t);e.frustumCulled=!1,e.renderOrder=4,_o.add(e)}var zu=Pt(),M0=!1;function nv(n,t){if(n>=1.97||ye){M0&&(to.dispose(),M0=!1),ce.render(vn,Kt);return}M0=!0;let e=ae(ce.getPixelRatio(),1.75,Math.sqrt(135e4/(zn*_n))),i=Math.ceil(zn*e),s=Math.ceil(_n*e);(to.width!==i||to.height!==s)&&to.setSize(i,s),Kt.layers.set(J0),ce.setRenderTarget(to),ce.render(vn,Kt),ce.setRenderTarget(null),Kt.layers.set(0);let r=x2.uniforms;r.worldFromClip.value.multiplyMatrices(Kt.matrixWorld,Kt.projectionMatrixInverse),r.px.value.set(2.4*e/i,2.4*e/s),r.time.value=Ta.uniforms.time.value=n,r.lightUp.value=N(0,.43,n),r.wave.value=Ta.uniforms.wave.value=t,Ta.uniforms.res.value=ce.getPixelRatio();for(let{o,base:a,end:c}of _2)for(let l=a;l<c;l++)zu.fromArray(tc,l*3).applyMatrix4(o.matrixWorld),ef.setXYZ(l,zu.x,zu.y,zu.z);ef.needsUpdate=!0,We.root.visible=!1,cc.visible=_o.visible=!0,ce.render(vn,Kt),We.root.visible=!0,cc.visible=_o.visible=!1}_o.visible=!1;var mn=!0,fs=!1,Mr=!1,Pi=0,y2=0,hc=0,wn=null,ro=!1,v2=St("#gate"),Af=St("#enter"),Zl=St("#curtain");St("#welcome").textContent=st.name+"\uFF0C\u628A\u575A\u6301\u94F8\u6210\u5149";St("#stageCopy small").textContent=Ey;St("#loadCopy").textContent="\u6B63\u5728\u6C47\u805A\u4F60\u7684 "+Ui.length+" \u4E2A\u8BAD\u7EC3\u65E5";St("#identity").textContent="\u4F1A\u5458\u5E74\u62A5";St("#persona").textContent=st.name+" \xB7 \u4F1A\u5458\u5E74\u62A5";function Cf(){no.hidden=!0,A0.style.opacity=0,Ha(!1),Xa(),St("#arc").classList.remove("used"),Wa(),Ar(!1,!0),Bf.hidden=!0,ks.hidden=!0,St("#duoNow").hidden=!0,lg.style.opacity=cg.style.opacity=0,c6(),Ya(),jn.clear(),bt=null,dn=!1,on=!1,mn=!0,fs=!1,Mr=!1,ro=!1,hc=0,wn=null,ec=0,Pi=ye?3:0,ju.add(We.root),We.root.position.set(0,0,0),ka(!1),pi?(pi.hush(),ye||wo("form")):If(!0),document.body.classList.add("entrance"),document.body.classList.remove("ready","launched"),document.body.style.removeProperty("--veil"),St("#status").hidden=!0,document.body.style.setProperty("--lit",ye?1:0),St("#loadCopy").style.opacity=ye?0:1,Af.disabled=!0,v2.hidden=!1,pn=performance.now(),Zl.style.opacity=0}function $0(){!mn||Mr||!fs||(If(),ye||wo("launch"),y2=Pi,pn=performance.now(),Mr=!0,ro=!1,wn=null,Af.disabled=!0,document.body.classList.add("launched"))}Af.onclick=$0;var gr=null,ec=0;window.addEventListener("pointerdown",n=>{gr=mn&&!fs&&Pi>=.45&&n.isPrimary&&!n.target.closest("button")?{id:n.pointerId,x:n.clientX,y:n.clientY,time:n.timeStamp}:null},!0);window.addEventListener("pointermove",n=>{gr&&Math.hypot(n.clientX-gr.x,n.clientY-gr.y)>=8&&(gr=null)},!0);window.addEventListener("pointercancel",()=>gr=null,!0);window.addEventListener("pointerup",n=>{let t=gr;gr=null,!(!t||t.id!==n.pointerId||!mn||fs||n.timeStamp-t.time>400||Math.hypot(n.clientX-t.x,n.clientY-t.y)>=8)&&(ec=Pi,Pi=2.35,pn=performance.now())},!0);var uc=St("#turn");uc.onpointerdown=n=>{!fs||Mr||(uc.setPointerCapture(n.pointerId),wn={x:n.clientX,y:n.clientY,angle:hc,id:n.pointerId},ro=!1)};uc.onpointermove=n=>{wn&&n.pointerId===wn.id&&(Math.hypot(n.clientX-wn.x,n.clientY-wn.y)>=8&&(wn.moved=!0,St("#arc").classList.add("used")),hc=wn.angle+(n.clientX-wn.x)*.013,ro=!1)};uc.onpointerup=n=>{if(!wn||wn.id!==n.pointerId)return;let t=n.clientX-wn.x,e=wn.y-n.clientY;(!wn.moved&&Math.hypot(t,e)<8&&gg(We.root,n.clientX,n.clientY)||e>55&&e>nn(t)*1.4)&&$0(),wn=null};uc.onpointercancel=()=>wn=null;function iv(n){if(Mc&&(Ja(),ro=!1),ro){pn=n;return}Pi+=Jt(0,ae(.105,(n-pn)*.001)),pn=n,Pi>=2.51&&(ec=0);let t=ec?Zt(ec,Pi,N(2.35,2.51,Pi)):Pi,e=Mr?ye?1:es((t-y2)/.85):0;if(e>=1){mn=!1,Ua.add(We.root),v2.hidden=!0,document.body.classList.remove("entrance","ready","launched"),d6(),Zl.style.opacity=0,ye||Zl.animate([{opacity:1},{opacity:0}],{duration:93,easing:"ease-out"}),pn=performance.now();return}let i=N(.04,.68,t),s=N(.27,1.965,t),r=N(.87,1.56,t),o=Zt(-.39,3.42,s),a=N(1.58,2.28,t),c=N(1.72,2.29,t);(t<1.55||!fs)&&(document.body.style.setProperty("--lit",i),St("#loadCopy").style.opacity=1-N(1.04,1.45,t)),!fs&&t>=2.25&&(fs=!0,document.body.classList.add("ready"),Af.disabled=!1);let l=N(.03,.71,e),h=ye?.26:t;ug(t),bf.intensity=.15+2.4*r,X0.intensity=.2+.71*s,Sf.intensity=5.1*i,wf.intensity=5.7*i,vn.environmentIntensity=.035+.485*s,Bu.material.uniforms.reach.value=1.24*i,Bu.material.uniforms.power.value=i*(.126-.066*r+.21*l),Bu.scale.x=Bu.scale.z=1+l*2,We.pose(h,0,0,0,1,!0,!1,0,zv(t,e)),ju.rotation.y=(Math.atan2(X(hc),qt(hc))-.95*(1-s)+.056*X(h*1.07)*a)*(1-N(0,.55,e)),ju.position.y=-.14*(1-s);let u=N(.416,.736,t)*(1-N(1.45,1.769,t));Qu.visible=!ye&&u>0,Qu.position.y=o,Ky.material.opacity=.49*u,jy.material.opacity=.08*u;let d=N(.12,.68,t);tv.visible=d>0,Y0.scale.setScalar(.001+.999*d),wa.visible=c>0,wa.scale.setScalar(.96+.04*c+1.8*l),wa.rotation.z=h*.067,p2.opacity=m2.opacity=c,d2.opacity=.47*c,Z0.rotation.y=-h*.13,g2.forEach((_,y)=>{let M=h*.62+y*2.1,w=y<2?-1:1;_.position.set(w*(1.09+.103*qt(M)+l),[.69,2.49,2.12,.725][y]+.114*X(M),[-.053,-.75,-.52,.298][y]+.13*qt(M)),_.rotation.set(X(M)*.45,-w*.51+.34*X(M),w*.62+.28*qt(M)),_.scale.setScalar(.01+N(1.76+y*.045,2.24+y*.05,t)*(.77+.076*qt(M)))}),ev.forEach(({o:_,phase:y,speed:M,r:w},E)=>{let C=y+h*M;_.position.set(w*qt(C),1.47+w*X(C),-.63+.95*X(2*C)),_.visible=!ye,_.scale.setScalar(i*(E%4?.068:.154)*(.81+.44*X(y+h*1.43))*(1+l*2))}),Kt.layers.set(0),Kt.fov=33;let p=Jt(5.86,2.95/Kt.aspect),g=p/(2*Math.tan(Kt.fov*mt/360)),x=e<.14?0:fo((e-.14)/.86,1.39),m=1-N(.36,1.72,t),f=Jt(2.97*(_n<620?1.167:1),1.586/Kt.aspect),v=f/(2*Math.tan(mt*33/360));Kt.position.set(Zt(-.68*m,.166+v*.363,x),Zt(1.852-.472*m,.56+.014*f+v*.048,x),Zt(g*(1-.18*m),.04+v*.931,x)),Kt.lookAt(.166*x,Zt(1.43-.05*m,.56+.014*f,x),.04*x),Zl.style.opacity=.004+.996*N(.89,1,e),Zl.style.opacity=N(.911,1,e),nv(t,o),ye&&fs&&!Mr&&(ro=!0)}var bo=new Wi,Jl=new Ns(-1,1,1,-1,.05,20);Jl.position.set(0,0,6);bo.environment=tn.environment;bo.environmentIntensity=.75;var M2=new Xi("#ffedff",2.68);M2.position.set(-2,4,5);bo.add(M2,new Us(16774399,13671167,1.24));var Kn=Array.from({length:7},()=>tt(bo)),K0=Xt("#9669ef",.24,.41),E0=Xt("#ffebff",.16,.55);for(let n of[0,1,6]){let t=Kn[n],e=n===6?Xe:K0;Tt(t,0,0,0,1.04,.235,n===6?ms:qi,"z");for(let i of[.24,.72,.81,.988,1.16])Ot(t,0,0,.132,i,i===.988?.042:.013,i>.85?e:E0,"z");for(let i=0;i<60;i++){let s=i*se/60;K(t,.893*X(s),.893*qt(s),.125,.012,i%5?.061:.134,.022,me).rotation.z=-s}Tt(t,0,0,.122,.197,.091,E0,"z"),Tt(t,0,0,.177,.098,.032,Vn,"z"),En(t,n===6?"2026":n===0?String(st.lessons):"\u529B\u91CF",0,.459,.144,n===6?.638:.479,.249,"#ffeabb",!0),n===6&&(Ot(t,0,0,.184,1.37,.045,Xe,"z"),Ot(t,0,0,.189,1.5,.008,me,"z")),Ae(t)}for(let n of[-1,1]){for(let t=0;t<4;t++)K(Kn[2],n*(.92+t*.11),0,.14,.042,6,.018,t%2?Xe:me);K(Kn[4],n*.65,0,.13,.057,5,.13,Oe);for(let t=0;t<3;t++)K(Kn[4],n*(.78+t*.09),0,.14,.032,5,.014,t%2?gi:qi)}var sv=ni(512,512,n=>{n.translate(256,256),n.rotate(-.24),n.strokeStyle=n.fillStyle="#a02260";for(let t of[199,215])n.lineWidth=t===215?11:3,n.beginPath(),n.arc(0,0,t,0,se),n.stroke();n.font='900 104px "Microsoft YaHei"',n.textAlign="center",n.fillText("\u5DF2\u5165\u8D26",0,36),n.font="900 40px Arial",n.fillText("2026",0,-88),n.font='700 34px "Microsoft YaHei"',n.fillText("\u5065 \u840C \u5065 \u8EAB",0,128)});ln(Kn[0],.32,-.326,.061,.812,.812,ve("#ffffff",{map:sv,transparent:!0}));K(Kn[2],0,0,0,1.645,6,.107,W0);K(Kn[2],0,0,.055,.482,6,.051,Oi);K(Kn[3],0,0,0,6,1.272,.077,K0);for(let n=-12;n<=12;n++)for(let t of[-1,1])K(Kn[3],n*.256,t*.458,.042,.256,.17,.012,n%2?me:Vn);En(Kn[3],"FINISH",0,0,.047,.612,.184,"#fff8ed",!0);K(Kn[4],0,0,0,1.16,5,.115,ts);for(let n=0;n<7;n++){let t=n*.088;Ot(Kn[5],0,-2.7,.112,2.54+t,.039,[Xe,E0,Oi,K0][n%4],"z")}var b2=[];for(let n=0;n<24;n++){let t=new Ai(new ai({map:n%6?Ln:Tr,color:n%2?"#fce8ad":"#f2c5ff",transparent:!0,depthWrite:!1,toneMapped:!1}));bo.add(t),b2.push(t)}var rv=Array.from({length:22},(n,t)=>{let e=new Ai(new ai({map:t%4?Ln:Tr,color:t%2?"#fff2aa":"#ffffff",transparent:!0,depthWrite:!1,toneMapped:!1}));return bo.add(e),e}),A0=St("#wash"),Dm=["#170e36 #532283 #100a25","#bdacff #d1c0ff #b4a7ed","#b2edea #e1f8ff #b3ece8","#ffa378 #ffe8cd #ec9fc1","#fbc3b7 #ffeedc #ffcb9e","#ada2ff #dfd7ff #b69dff","#2d184f #442587 #241043","#d2c4fa #f8e5f5 #ecb6da"].map(n=>n.split(" ").map(t=>new Wt(t)));function ov(n){let t=document.body.style;if(A0.style.opacity=N(.2,.435,n)*(1-N(.565,.8,n)),A0.classList.toggle("deposit",!!bt?.skip),!bt){for(let r of["--top","--bg","--end"])t.removeProperty(r);return}let e=Dm[Ee[bt.from]],i=Dm[Ee[bt.to]],s=N(.2,.8,n);["--top","--bg","--end"].forEach((r,o)=>t.setProperty(r,"#"+e[o].clone().lerp(i[o],s).getHexString()))}function av(n,t){t=N(.12,.88,t);let e=Kt.aspect,i=Jt(1,e),s=N(0,1,t),r=X(mt*s),o=Kn[n];Jl.left=-e,Jl.right=e,Jl.updateProjectionMatrix(),Kn.forEach(c=>c.visible=c===o);let a=s*2-1;switch(o.position.set(0,0,0),o.rotation.set(0,0,0),o.scale.setScalar(i),n){case 0:o.position.y=a*2.61*i,o.rotation.set(-.63*a,.43*a,a*2.51),o.scale.setScalar(i*(.62+1.09*r));break;case 1:case 6:{o.position.set(-a*2.58*i,a*.413,0),o.scale.setScalar(i*(.59+r*.98)),o.rotation.set((n===6?1.09:-.46)*a,.65*a,s*2.5);break}case 2:o.position.x=-a*2.89*i,o.rotation.z=-.419,o.scale.setScalar(i*1.63);break;case 3:o.position.y=a*2.454*i,o.rotation.z=.255*qt(s*mt),o.scale.setScalar(i*1.648);break;case 4:o.position.x=a*3.781*i,o.scale.setScalar(i*1.839),o.rotation.y=.51*a;break;case 5:o.position.y=-a*2.16*i,o.rotation.z=-.19,o.scale.setScalar(i*1.51);break}b2.forEach((c,l)=>{let h=s-l*.0097,u=n%2?-1:1,d=X(h*se*1.161+n*.427)*.62;c.position.set(e*d*u,h*2.86-1.319,3.2),c.scale.setScalar(r*(1-l/24)*(l?.093:.215))}),rv.forEach((c,l)=>{let h=(.72+.263*qt(l*7.3))*(.1+1.431*s),u=l*2.395+t;c.position.set(h*qt(u)*i,h*X(u),2.718),c.scale.setScalar(r*(.035+l%5*.023))}),ce.autoClear=!1,ce.clearDepth(),ce.render(bo,Jl),ce.autoClear=!0}var Bn=Ee.slice(0,-1),S2=["\u575A\u6301","\u529B\u91CF","\u6D3B\u529B","\u7A81\u7834","\u966A\u4F34","\u8DB3\u8FF9","\u63A2\u7D22"],ui=new Set,lv=[],cv=["#702bc0","#5832b1","#087b91","#ca4824","#bf356e","#454bc7","#8c31bf"],_r=new Wi,$l=new Ns(-1,1,1,-1,.05,16);$l.position.z=6;_r.environment=tn.environment;_r.environmentIntensity=.64;var w2=new Xi("#fff6dc",3.45);w2.position.set(-4,6,4);_r.add(w2,new Us("#fff1ff","#d090ff",1.31));var Hs=Xt("#ffd785",.167,.69),xr=Xt("#efe9ff",.18,.61),Rf=tt(Pe),Gu=tt(Pe),hv=S2.map((n,t)=>ni(512,512,(e,i,s)=>{e.translate(256,256),e.textAlign="center",e.textBaseline="middle",e.fillStyle="#fff6da",e.font='900 66px "Microsoft YaHei",sans-serif',e.fillText(n,0,-135);let r="MOMENTS";e.font="900 37px Arial";for(let o=0;o<r.length;o++)e.save(),e.rotate((3-o)*.211),e.fillText(r[o],0,166),e.restore();for(let o of[-1,1])e.save(),e.translate(157*o,0),e.rotate(mt/4),e.fillRect(-13,-13,26,26),e.restore()})),j0=new Hn;j0.absarc(0,0,.969,0,se,!1);var T2=new cr;T2.absarc(0,0,.202,0,se,!0);j0.holes.push(T2);var E2=new Ls(j0,{depth:.18,bevelThickness:.029,bevelSize:.028,bevelSegments:3,curveSegments:45});E2.center();var oo=Bn.map((n,t)=>{let e=tt(Gu),i=new sa({color:cv[n],metalness:.36,roughness:.203,clearcoat:1,clearcoatRoughness:.095,iridescence:.43});$e(e,E2,i);for(let s of[-1,1]){Ot(e,0,0,s*.11,.906,.029,Hs,"z"),Ot(e,0,0,s*.124,.792,.014,xr,"z"),Ot(e,0,0,s*.114,.245,.051,xr,"z"),Ot(e,0,0,s*.118,.313,.018,Hs,"z");let r=ln(e,0,0,s*.125,1.896,1.896,ve("#fff",{map:hv[n],transparent:!0,depthWrite:!1}));s<0&&(r.rotation.y=mt)}Ot(e,0,0,0,.997,.012,t%2?xr:Hs,"z");for(let s=0;s<48;s++){let r=s/48*se,o=.995;K(e,o*qt(r),o*X(r),0,.008,.024,s%4?.109:.163,s%4?we:xr).rotation.z=r}return Ae(e),e.visible=!1,e}),uv=Array.from({length:30},(n,t)=>{let e=new Ai(new ai({map:t%4?Ln:Tr,color:t%3?"#fffbd1":"#e5bcff",transparent:!0,depthWrite:!1,toneMapped:!1}));return _r.add(e),e}),nf=tt(Rf),fv=Xt("#eee4ff",.14,.4,{transparent:!0,opacity:.47,depthWrite:!1});Tt(nf,0,-.047,0,2.655,.079,fv).castShadow=!1;Ot(nf,0,-.041,0,2.65,.022,xr);var ku=Ot(Rf,0,0,0,1,.029,ve("#fff5c2",{transparent:!0,opacity:1,depthWrite:!1,blending:hi})),dv=Array.from({length:57},(n,t)=>{let e=new Ai(new ai({map:t%3?Tr:Ln,color:t%3?"#fff6bf":"#ffffff",transparent:!0,depthWrite:!1,toneMapped:!1}));return Rf.add(e),e}),pv=["\u575A\u6301\u5DF2\u5B58\u5165","\u529B\u91CF\u5DF2\u5B58\u5165","\u6D3B\u529B\u5DF2\u5B58\u5165","\u7A81\u7834\u5DF2\u5B58\u5165","\u966A\u4F34\u5DF2\u5B58\u5165","\u8DB3\u8FF9\u5DF2\u5B58\u5165","\u65B0\u4F53\u9A8C\u5DF2\u5B58\u5165"],_a=St("#receiptNote");function mv(){ui.clear(),lv.length=0}function sf(n,t=!1){n===7||ui.has(n)||(ui.add(n),t&&wo("coin"))}var Q0=!0,Ji=tt(_r),ba=tt(Ji,0,-2.062,0),xi=tt(ba),t1=tt(Ie,0,4.131,-2.47),e1=tt(t1,0,0,2.47),wM=Ot(Ie,0,.046,0,2.56,.046,Hs);Ot(e1,0,.062,0,2.55,.054,Hs);Ot(e1,0,.114,0,2.43,.028,xr);var So=tt(e1);Tt(So,0,.052,0,2.524,.139,Vn);Tt(So,0,.134,0,2.31,.052,xr);K(So,0,.172,0,3.049,.086,.346,Vn,.039);for(let n of[-1,1])K(So,0,.193,n*.216,3.15,.058,.059,Hs,.023);var n1=tt(So,0,-.048,0);n1.rotation.x=mt/2;Ot(n1,0,0,0,1.886,.043,Hs,"z");En(n1,"2026",0,0,.011,2.716,.826,"#fff5c7",!0);Tt(xi,0,.004,0,2.651,.38,Vn);Tt(xi,0,.214,0,2.568,.106,fi);Ot(xi,0,-.127,0,2.62,.057,Hs);Ot(xi,0,.247,0,2.539,.071,xr);var A2=Xt("#9871ff",.16,.35,{transparent:!0,opacity:.37,depthWrite:!1,side:Rn}),gv=ve("#fff4ff",{transparent:!0,opacity:.64,depthWrite:!1}),TM=$e(xi,new ar(2.535,2.535,3.87,72,1,!0),A2,0,2.16,0,!1);for(let n of[-1.27,-.991,1.27,1.352])Tt(xi,2.59*X(n),2.148,2.59*qt(n),n===-.991?.081:.029,3.58,gv);var i1=tt(xi,0,2.45,2.6);Tt(i1,0,0,0,.755,.14,Vn,"z");Ot(i1,0,0,.068,.704,.059,Hs,"z");hs(i1,0,0,.1,1.03,"#ffedbb",!0);var C2=ln(Ji,0,0,-3.05,11,10,ve("#edbaff",{map:Ln,...Bi,opacity:.38})),xv=ln(Ji,0,-2.397,0,7.93,5.51,ve("#1b082e",{map:Ln,transparent:!0,opacity:.66,depthWrite:!1}));xv.rotation.x=-mt/2;var Hu=Ot(Ji,0,2.098,0,2.62,.062,ve("#ffedac",{...Bi})),s1=n=>.554+n*.449;function R2(n,t,e=!1){if(_a.hidden=!0,bt&&bt.step===1&&!bt.held&&!bt.returning&&bt.p>=.47&&sf(bt.kind),n===7){bt||Bn.forEach(S=>ui.add(S));return}let i=Bn.indexOf(n),s=Kt.aspect,r=t-je(n),o=es((t-Ni(n)+1.56)/1.525),a=bc(n),l=!(ui.has(n)&&(!Q0||n!==be()))&&!ye&&n===be();!e&&!bt&&o>=.728&&sf(n,l);let h=l&&o>0&&o<1,u=h?N(.091,.358,o)*(1-N(.679,.864,o)):0,d=N(.019,.34,o)*(1-N(.773,1,o)),p=l?d:0,g=n===0?N(.761,1,o):0,x=ae(.025,s*.059)+ae(.037,s*.067)*p+g*ae(.041,s*.085),m=n===0?N(.47,1.17,r):1,f=n===0?N(.855,1,o):0,v=n===0?N(.73,.93,o):0,_=n===0?.079*s*X(mt*N(.675,.995,o)):0,y=Zt(Zt(ae(.719,s*.773),ae(.344,s*.532),p),0,f)+_,M=Zt(Zt(-.441,-.303,p),.334,v)+.013*X(a*2.016);Ji.scale.setScalar(x*m),Ji.position.set(y,M,0),Ji.rotation.set(.28+.077*u,-.126+.113*X(a*1.62),-.03+.043*X(mt*o)),xi.parent!==ba&&ba.add(xi),xi.visible=!0,Ie.parent!==ba&&ba.add(Ie),Ie.visible=!0,Ie.position.set(0,0,0),Ie.rotation.set(0,0,0),Ie.scale.setScalar(1),t1.rotation.x=-2.24*u,So.visible=!0,C2.material.opacity=.235+p*.39,i6(n,ui.size,y,M,!e&&n===be()&&r>=pg[n]),Hu.visible=h&&o>.618,Hu.scale.setScalar(1+.41*N(.628,.92,o)),Hu.material.opacity=X(mt*N(.62,.92,o));let w=!bt||bt.p<.47||bt.p>.537;Ji.visible=w&&m>.001;let E=.728,C=[...Bn.filter(S=>ui.has(S)&&S!==n)];ui.has(n)&&!l&&C.push(n),C.sort((S,b)=>S-b);for(let[S,b]of oo.entries()){let I=Bn[S],D=C.indexOf(I),q=I===n&&h;if(b.parent!==_r&&_r.add(b),b.visible=w&&(D>=0||I===n&&(q||o>=1)),!b.visible)continue;let O=D<0?C.length:D,V=N(.26,.532,o),G=N(.455,E,o),it=Zt(5.297,s1(O)-2.062,q?G:1),H=Pt(0,it,0).applyQuaternion(Ji.quaternion).multiplyScalar(x*m).add(Ji.position),lt=q?N(.17,.5,o):1,pt=q?Zt(ae(.168,.31*s),x*2.025,V)*N(0,.155,o):x*2.025*m,_t=q&&o>E?.018*nn(X(25*(o-E)))*Math.exp(-12*(o-E)):0;b.position.set(Zt(n===0?0:s*.275,H.x,lt)+.11*X(mt*lt)*ae(s*2,1),Zt(n===0?.36:.064,H.y,lt)+_t,H.z+.92*(1-lt)),b.scale.set(pt,pt,pt*Zt(1,.869,lt)),b.rotation.set(Zt(.024,-mt/2+Ji.rotation.x,lt),q?se*(1-N(0,.266,o)):0,.041+S*.17*lt,"ZXY")}uv.forEach((S,b)=>{if(S.visible=h&&o>.665&&o<.93,!S.visible)return;let I=N(.665,.93,o),D=b*2.4;S.position.set(y+qt(D)*x*(2.5+I*2.26),M+x*(1.8+X(D)*I*3.4),.543),S.scale.setScalar((b%4?.028:.063)*X(mt*I))}),!e&&l&&!bt&&o>.71&&o<.98&&(_a.hidden=!1,_a.textContent=pv[n],_a.style.top="76%",_a.style.opacity=N(.71,.776,o)*(1-N(.88,.98,o))),$l.left=-s,$l.right=s,$l.updateProjectionMatrix(),ce.autoClear=!1,ce.clearDepth(),ce.render(_r,$l),ce.autoClear=!0}function _v(n){Ie.parent!==Pe&&Pe.add(Ie);let t=N(.52,2.362,n),e=n<2.363;xi.parent!==Ie&&Ie.add(xi),xi.visible=e,So.visible=e,t1.rotation.x=e?-1.59*N(.085,.813,n):0,e?(Ie.visible=!0,Ie.position.set(0,2.675+t*5.78,.962),Ie.scale.setScalar(.269+.211*t),Ie.rotation.set(0,-.14+.347*t,0)):(Ie.position.x=Ie.position.z=0,Ie.rotation.set(0,0,0),Ie.scale.set(1.02,1.025,1.02))}function yv(n,t){if(Gu.visible=Rf.visible=t,!t){io.visible=!0,io.position.y=-.69;for(let h of oo)h.visible=!1;return}_v(n);let e=oo.length,i=.472/e,s=N(5.416,6.536,n),r=-.609*(1-s),o=-100;for(let[h,u]of oo.entries()){u.parent!==Gu&&Gu.add(u),u.children.forEach(O=>{O.material?.iridescence&&(O.material.emissiveIntensity=0)});let d=e>1?h/(e-1):0,p=N(.27+.09*(e-1-h),1.921+.042*(e-1-h),n),g=ae(.83,1.698/Jt(1,e-1)),x=2.784+h*g,m=x+1.343,f=N(x,m,n),v=N(x+.53,m,n),_=se*((h+.07)/e)+.274*X(n*.75),y=_+f*1.613,M=Zt(3.111,2.542,N(1.95,3.21,n)),w=0,E=M*X(y),C=M*qt(y),S=1.644+2.247*qt(_)+.155*X(h+n*2.45),b=n>m?.089*Math.exp(-9*(n-m))*nn(X(17*(n-m))):0;u.visible=!0;let I=-.567+(h+.5)*i+r+b,D=N(x+.32,m-.045,n);u.position.set(Zt(w,E,p)*(1-D),Zt(Zt(2.675+.269*s1(h),S,p),I,N(x,m-.161,n)),Zt(.962,C*.263+1.91,p)*(1-D));let q=Zt(Zt(.544,.48+.044*qt(h+n*2),p),2.667,v);u.scale.set(q,q,Zt(.51,i/.237,v)),u.rotation.order="YXZ",u.rotation.set(Zt(Zt(-mt/2,.116*X(_),p),-mt/2,N(x,m-.335,n)),(.34*X(_+n)+se*(p-1))*(1-f),-.22*qt(_)+f*se,"YXZ"),n>m&&(o=Jt(o,m))}nf.visible=n>=.35&&n<6.57,nf.scale.setScalar(.935+.065*N(.46,3.26,n));let a=6.54;n>=a&&(o=a);let c=es((n-o)/.426);ku.visible=c<1,ku.position.y=r-.127,ku.scale.setScalar(2.19+.632*c),ku.material.opacity=1-c;let l=N(5.21,6.523,n)*(1-N(7.31,8.974,n));dv.forEach((h,u)=>{let d=se*u/57+n*.34,p=2.36+.216*X(u*1.63+n*2);h.position.set(X(d)*p,-.08+.623*(.5+.5*X(2.53*n+u*4.2)),qt(d)*p),h.scale.setScalar(.224*l*(.5+.5*qt(9*n+u)))}),$s.position.y=r-4.97*(1-N(2.49,4.324,n)),$s.visible=n>2.49,kn.visible=n>5.21,kn.scale.y=.008+.992*N(5.23,6.49,n),kn.position.y=r,Qi.visible=n>=6.37,io.position.y=-.69+r,io.visible=n>4.022}function vv(n){let t=new Set,e=new Map;function i(r,o,a=1,c=1){let l=/breeze|rain|snow|orbit|glide|slide|lift|leaf|push|launch|scan|water|form/i.test(r),h=l?.38:/step|grip|tap|switch/.test(r)?.075:.16;if(!e.has(r)){let p=n.createBuffer(1,Math.ceil(h*n.sampleRate),n.sampleRate),g=p.getChannelData(0),x=0;for(let m=0;m<g.length;m++){let f=m/g.length,v=Math.random()*2-1;x=x*.88+v*.12;let _=l?Math.sin(Math.PI*f)**2:Math.pow(1-f,5);g[m]=(l?x:x+(r==="clap"?.48:.14)*v)*_}e.set(r,p)}let u=n.createBufferSource(),d=n.createGain();d.gain.value=.68*a,u.buffer=e.get(r),u.playbackRate.value=c,u.connect(d),d.connect(n.destination),t.add(u),u.onended=()=>t.delete(u),u.start(o)}function s(){for(let r of t)r.stop();t.clear()}return{play:i,hush:s}}function Mv(n,t){let e=[[[.46,"step"],[3.08,"reveal"]],[[.052,"grip"],[.34,"lift",.81],[2.03,"lift",.9,.978],[3.79,"lift",1.02,.907]],[[.16,"scan"],[1.36,"returnScan"],[2.64,"bubble"]],[[.47,"skid"],[3.225,"finish"],[4.04,"complete"]],[[4.04,"clap"]],[[2.18,"orbit",.69],[3.04,"pin"],[3.43,"pin",.94,1.08]],[[.52,"orbit"],[2.53,"film",.72]],[[.19,"launch",.86],[1.22,"orbit"],[6.54,"lock"],[11.69,"glass"]]][n];if(n===3)for(let i=0;i<9;i++){let s=(i+.5)/9,o=.39+5.41*(.5-X(Math.asin(1-2*s)/3));e.push([o,"push",(.66+.34*X(mt*s))*(o>3.94?.19:1),.91+.18*X(mt*s)+i%2*.042])}if(n===7){for(let i=0;i<t;i++)e.push([4.127+i*ae(.83,1.698/Jt(1,t-1)),"plate",.88+.08*(i%2),1+.037*(i%2)]);for(let i of e)i[0]*=8.8/12.8}return e.sort((i,s)=>i[0]-s[0])}var nc=St("#soundSwitch"),C0=window.AudioContext||window.webkitAudioContext,Tn,pi,zs=!1,rf=!1,za=!1,I2=[];nc.hidden=!C0;function Er(){if(!Tn)return;zs||rf||za||document.hidden||window.failed?Tn.state==="running"&&Tn.suspend().catch(()=>{}):Tn.state!=="running"&&Tn.resume().catch(()=>{})}function If(n=!1){if(!(!C0||zs||za||document.hidden||window.failed))try{if(Tn||(Tn=new C0),n&&Tn.state!=="running")return;pi||(pi=vv(Tn),mn&&!ye&&Pi<1.35&&pi.play("form",Tn.currentTime,.92,1+Pi*.58)),Er()}catch{nc.hidden=!0,Tn?.close().catch(()=>{}),Tn=pi=null}}function wo(n,t=1,e=1){!pi||Tn.state!=="running"||zs||rf||za||document.hidden||window.failed||pi.play(n,Tn.currentTime,t,e)}function ka(n){rf!==n&&(rf=n,Er())}function bv(n){I2=Mv(n,Bn.length),ka(!1)}function Um(n,t){for(let[e,i,s,r]of I2)n<e&&e<=t&&wo(i,s,r)}function P2(){ka(!1),ye||(pi?.hush(),wo("glide"))}nc.onclick=()=>{zs=!zs,nc.setAttribute("aria-pressed",String(!zs)),nc.setAttribute("aria-label",zs?"\u5F00\u542F\u52A8\u4F5C\u97F3\u6548":"\u5173\u95ED\u52A8\u4F5C\u97F3\u6548"),zs?(pi?.hush(),Er()):If()};function Sv(n){n.target.closest?.("#soundSwitch")||zs||(!pi||Tn.state!=="running")&&If()}for(let n of["pointerdown","pointerup","keydown"])window.addEventListener(n,Sv,!0);document.addEventListener("visibilitychange",Er);window.addEventListener("pagehide",n=>{za=!0,Er(),!n.persisted&&Tn&&Tn.close().catch(()=>{})});window.addEventListener("pageshow",()=>{za=!1,pn=performance.now(),Er()});window.addEventListener("error",Er);Qn.addEventListener("webglcontextlost",Er);var of=0,eo=[],af=null,Nm,Wu=0,He=St("#preview"),Vu=St("#print"),ic=St("#saveFile"),R0=St("#sendFile"),qm=["\u5E74\u5EA6\u624B\u529E","\u8BAD\u7EC3\u5E74\u5386","\u51FB\u638C\u5408\u5F71","\u5B8C\u8D5B\u7EAA\u5FF5","\u6211\u7684\u89C6\u89D2"],L2=St("#omitNumbers");function wv(n,t){let e=n===2,i=n===3,s=n===4,r=document.createElement("canvas");r.width=1080,r.height=1620;let o=r.getContext("2d"),a=ce.getPixelRatio(),c=o.createLinearGradient(0,0,950,1550),l=e?["#592055","#f68062","#ffbb67","#782845"]:i?["#1c103a","#6a1d55","#fa7247","#281239"]:["#1b0e39","#633dbe","#eba9db","#341364"];l.forEach((f,v)=>c.addColorStop(v/3,f)),o.fillStyle=c,o.fillRect(0,0,1080,1620);let h=(f,v,_,y,M="#fff",w="left",E=949)=>{o.textAlign=w,o.font="900 "+y+'px Arial,"Microsoft YaHei",sans-serif',o.fillStyle=M,o.fillText(f,v,_,E)},u=[];function d(f){f.visible&&(f.visible=!1,u.push(f))}let p=Fi,g=mi;try{Fi=0,mi=1;let f=e?je(4)+4.4:i?je(3)+2.03:zf(an);Vf(f),ds.root.traverse(_=>{_.material?.map===lc&&d(_)});for(let{id:_,slot:y}of La)_===2&&d(y);if(t&&d(Qi),Kt.aspect=1,Kt.layers.set(0),Kt.fov=33,s)Kt.aspect=zn/_n,g1(f),Kt.fov=2*Math.atan(Math.tan(33*mt/360)*ae(1,Kt.aspect)*1.105)*180/mt,Kt.aspect=1,d($s),d(io),d(S0);else if(e)Kt.position.set(-.26,1.92,7.07),Kt.lookAt(0,1.46,.68);else{let _=dc(2.03);Kt.position.set(6.37,1.56,_+1.32),Kt.lookAt(0,1.39,_-.86)}Kt.updateProjectionMatrix(),ce.setPixelRatio(1),ce.setSize(1260,1260,!1),ce.render(tn,Kt),o.save(),o.translate(540,803),o.rotate(s?0:e?-.041:.031),o.shadowColor="#21073477",o.shadowBlur=51,o.shadowOffsetY=27,o.fillStyle="#fff9f4",o.fillRect(-488,-496,976,1024),o.shadowColor="transparent";let v=o.createLinearGradient(0,-467,0,467);v.addColorStop(0,l[2]),v.addColorStop(1,e?"#ffeddd":"#efe4ff"),o.fillStyle=v,o.fillRect(-466,-474,932,932),o.drawImage(Qn,-466,-474,932,932),h(e?"MOMENTS   /   TRAINING PARTNERS":i?"MOVE   /   FINISH":"MOMENTS   /   MY COLLECTION",-452,505,24,"#552557"),h("2026",450,505,28,"#552557","right"),o.restore()}finally{for(let f of u)f.visible=!0;Fi=p,mi=g,ce.setPixelRatio(a),Ja(),Sc()}o.drawImage(ac.image,59,53,349,45),h("\u6211\u7684\u5E74\u5EA6\u62A5\u544A   /   2026",1016,88,29,"#fff","right"),h(e?"\u8FD9\u4E00\u638C\uFF0C\u9001\u7ED9\u6211\u4EEC":i?"\u51B2\u8FC7\u7EC8\u70B9\u7684\u6211":"\u6211\u7684\u8FF7\u4F60\u8BAD\u7EC3\u9986",540,238,86,"#fff","center");let x=e?"\u4E00\u8D77\u7EC3\u4E86 "+Bs[$n][1]+" \u6B21":i?"\u5B8C\u8D5B  "+st.clock:st.title;return h(t?e?"\u8C22\u8C22\u4F60\uFF0C\u966A\u6211\u7EC3\u5230\u6700\u540E\u4E00\u7EC4":i?"\u8FD9\u4E00\u6B21\uFF0C\u6211\u505A\u5230\u4E86":"\u6211\u7684\u5E74\u5EA6\u6536\u85CF":x,540,1453,t?57:80,"#fff","center"),h(e?"\u6709\u4EBA\u966A\u7740\uFF0C\u6700\u540E\u4E00\u7EC4\u4E5F\u80FD\u518D\u6765\u4E00\u4E2A\u3002":i?"\u4ECE\u7AD9\u4E0A\u8D77\u70B9\uFF0C\u5230\u8D8A\u8FC7\u7EC8\u70B9\u3002":"\u4F60\u6765\u8FC7\u7684\u6BCF\u4E00\u5929\uFF0C\u90FD\u5728\u8FD9\u91CC\u3002",540,1523,33,"#fff7ed","center"),h("\u5E74\u5EA6\u8FD0\u52A8   \xB7   \u793A\u4F8B\u6570\u636E",540,1594,22,"#fff4ec","center"),r}function Fm(n=!1){let t=document.createElement("canvas");t.width=1240,t.height=1130;let e=ce.getPixelRatio(),i=[gs,ho,Ys],s=La.find(o=>o.id===5)?.slot,r=s?.position.x;try{ce.setPixelRatio(1),ce.setSize(t.width,t.height,!1),Kt.aspect=t.width/t.height,gs=0,ho=0,Ys=1,Vf(zf(an)),Kt.fov=33,Kt.position.set(-.91,3.73,11.24),Kt.lookAt(0,1.751,.12),Kt.updateProjectionMatrix(),ds.root.visible=pr.visible=!1,We.root.position.set(0,0,.38),We.pose(7.15,0,1,0,.6,!1,!1,0,{body(a,c,l){a.rotation.y=-.1,c.rotation.z=-.07,l.rotation.z=.09},step(){},reach(a,c,l,h){Ws(a,c,l,h,Pt(.84,.993,.28),1,Pt(.77,-.6,-.17),Sr(Pt(.19,1,0),Pt(-1,.19,.17))),a.fingers.morphTargetInfluences[0]=0}});for(let{id:a,slot:c}of La)c.visible=[0,3,5,6].includes(a);s&&(s.position.x=-.744);for(let a of w0)a.sp.visible=!1;n&&(Qi.visible=!1),$s.visible=!1,io.visible=!1,S0.visible=!1,ce.render(tn,Kt),t.getContext("2d").drawImage(Qn,0,0)}finally{s&&(s.position.x=r);for(let o of w0)o.sp.visible=!0;S0.visible=!0,[gs,ho,Ys]=i,ce.setPixelRatio(e),Ja(),Sc()}return t}function Tv(){let n=new Wi,t=new Ns(0,4,3,0,.1,20);t.position.z=8,n.environment=tn.environment,n.environmentIntensity=.87;let e=new Xi("#fff0dc",2.65);e.position.set(-3,5,4),n.add(e,new Us("#fff6ff","#b98af1",1.88));let i=[Ee.includes(1)?"lift":"coin",Ee.includes(5)?"city":"jar",Ee.includes(3)?"race":"coin",Ee.includes(6)?"planet":"trophy"];function s(a,c,l,h,u){let d=a.clone(!0);if(d.visible=!0,d.position.set(0,0,0),d.rotation.set(l,h,u),d.scale.setScalar(1),a===Ie&&d.traverse(f=>f.visible=!0),a===yn.sled)for(let f of[...d.children])f.material?.transparent&&f.removeFromParent();let p=new Si().setFromObject(d,!0),g=p.getSize(Pt()),x=p.getCenter(Pt()),m=.962/Jt(g.x,g.y);d.scale.setScalar(m),d.position.set(c%4+.5,2.5-Math.floor(c/4),0).addScaledVector(x,-m),n.add(d)}i.forEach((a,c)=>{a==="lift"&&s(_s(new Mi,1),c,.145,-.522,.384),a==="race"&&s(yn.sled,c,.352,-.578,.084),a==="city"&&s(Ga,c,.245,-.41,-.23),a==="planet"&&s(yn.system,c,.075,-.12,.105),a==="jar"&&s(Ie,c,.28,-.372,-.142),a==="coin"&&s(oo[0],c,.09,-.54,.16),a==="trophy"&&s(yc,c,.216,-.344,.055)}),oo.forEach((a,c)=>s(a,4+c,-.06,.163,.018));let r=document.createElement("canvas");r.width=1280,r.height=960;let o=ce.getPixelRatio();try{ce.setPixelRatio(1),ce.setSize(1280,960,!1),ce.render(n,t),r.getContext("2d").drawImage(Qn,0,0)}finally{ce.setPixelRatio(o),Ja(),Sc()}return r}function Ev(n,t,e=!1){let i=[0,1,2,3].filter(m=>us.slice(m*3,m*3+3).some(f=>f.length)),s=document.createElement("canvas");s.width=1080,s.height=n?1240+i.length*650:1620;let r=s.getContext("2d"),o="#25183f",a=(m,f,v,_,...y)=>{let M=r.createLinearGradient(m,f,v,_);return y.forEach((w,E)=>M.addColorStop(E/(y.length-1),w)),M};function c(m,f,v,_,y){if(r.beginPath(),r.roundRect){r.roundRect(m,f,v,_,y);return}let M=Math.min(y,v/2,_/2);r.moveTo(m+M,f),r.arcTo(m+v,f,m+v,f+_,M),r.arcTo(m+v,f+_,m,f+_,M),r.arcTo(m,f+_,m,f,M),r.arcTo(m,f,m+v,f,M),r.closePath()}let l=(m,f,v,_,y,M)=>{r.fillStyle=M,c(m,f,v,_,y),r.fill()},h=(m,f,v,_,y=700,M=o,w="left",E=960)=>{r.fillStyle=M,r.textAlign=w,r.font=y+" "+_+'px Arial,"Microsoft YaHei",sans-serif',r.fillText(m,f,v,E)};function u(m,f,v,_,y){r.save(),r.translate(m,f),r.scale(v,_);let M=r.createRadialGradient(0,0,0,0,0,1);M.addColorStop(0,y),M.addColorStop(1,y.slice(0,7)+"00"),r.fillStyle=M,r.fillRect(-1,-1,2,2),r.restore()}function d(){r.drawImage(ac.image,60,45,372,48),h("2026  \u6211\u7684\u5E74\u5EA6\u62A5\u544A",1016,81,30,700,"#fff","right")}function p(m,f,v,_){r.save(),r.shadowColor=v,r.shadowBlur=m,r.shadowOffsetY=f,_(),r.restore()}let g=(m,f,v,_,y,M,w=1.5)=>{r.strokeStyle=M,r.lineWidth=w,r.beginPath(),r.ellipse(m,f,v,_,y,0,se),r.stroke()},x=(m,f,v)=>{u(m,f,v*1.67,v*1.67,"#ffd28b9e"),r.save(),r.translate(m,f),r.scale(v,v*1.28),r.fillStyle="#fff6cc",r.fill(new Path2D("M0 -1Q.06 -.06 1 0Q.06 .06 0 1Q-.06 .06 -1 0Q-.06 -.06 0 -1")),r.restore()};if(n){let m=Tv(),f=690+i.length*650,v=(M,w,E,C)=>r.drawImage(m,M%4*320,Math.floor(M/4)*320,320,320,w-C/2,E-C/2,C,C);l(0,0,1080,s.height,0,a(0,0,0,s.height,"#42208b","#d0aafa","#ffc7ec","#a890fa","#382073")),l(0,f-55,1080,605,0,a(0,f-55,0,f+550,"#25064000","#3e16614f","#291445ad")),u(60,415,807,700,"#ed367eb5"),u(951,342,669,786,"#ffb9de");for(let M=0;M<4;M++)g(795,433,747,178+12*M,-.51,"#fff5ff48",2);u(768,531,289,82,"#63237197"),d(),r.drawImage(t,477,106,609,555);for(let M of[[515,257,18],[939,160,14],[956,569,21],[569,464,11],[478,398,10]])x(...M);h("\u5065\u8EAB\u5E74\u5386",59,263,105,1e3,"#fff"),h("2026   /   "+st.title,65,331,39,700,"#fff0cd");for(let[M,w,E]of[[161,st.days,"\u8BAD\u7EC3\u65E5 \xB7 \u5929"],[394,st.lessons,"\u79C1\u6559\u8BFE \xB7 \u8282"]])h(w,M,492,99,950,"white","center"),h(E,M,551,32,650,"#fff5ff","center");l(276,419,2,134,1,"#fff3ff70");for(let M=0;M<3;M++)l(74+32*M,611,24,24,6,["#fff","#ffffff4d","#fff"][M]);h("\u4E00\u683C\u4EAE\u8D77\uFF0C\u8BAD\u7EC3\u4E00\u5929",186,634,31,600,"#fff");let _=[["#6f36d3","#af60ff","#e7dbff","#f0edf8"],["#087d82","#11c1b1","#b9f4eb","#e7f2f2"],["#d44835","#ff925b","#ffddc6","#f6eee9"],["#a62a86","#f758a1","#ffd8f2","#f5ecf5"]];i.forEach((M,w)=>{let E=703+w*650,[C,S,b,I]=_[M],D=us.slice(3*M,3*M+3).reduce((V,G)=>V+G.length,0);p(34,20,"#3a176435",()=>l(47,E+10,986,607,44,"#efe6fc")),l(36,E,1008,604,46,a(0,E,0,E+352,b,"#fff","#fff")),r.save(),c(36,E,1008,604,46),r.clip();for(let V=0;V<3;V++)g(931,E+68,382,62+V*14,-.26,"#ffffffc9",2.4);u(800,E+27,291,161,"#ffffffbb"),r.restore(),r.save(),r.translate(87,E+141),r.transform(1,0,-.15,1,0,0),h("Q"+(M+1),0,0,119,1e3,a(0,-87,0,24,C,S)),r.restore(),h("\u7B2C"+"\u4E00\u4E8C\u4E09\u56DB"[M]+"\u5B63\u5EA6",304,E+87,35,700,C),h(D+" \u4E2A\u8BAD\u7EC3\u65E5",302,E+153,54,900,o);let q=M===0&&Ee.includes(1)||M===3&&Ee.includes(6)?247:181;u(849,E+182,133,22,C+"40"),p(15,9,C+"35",()=>v(M,844,E+104,q)),x(697,E+102,21),x(974,E+46,17),x(945,E+149,11);let O=a(185,0,874,0,C,S);for(let V=0;V<3;V++){let G=M*3+V,it=E+226+128*V;h(G+1+"\u6708",84,it+51,34,800,o,"left",85);for(let H=1;H<=di[G+1]-di[G];H++){let lt=193+(H-1)%16*43,pt=it+Math.floor((H-1)/16)*43,_t=us[G].includes(H);l(lt,pt,35,35,8,_t?O:I),_t&&l(lt+5,pt+3,25,4,2,"#ffffff4f")}h(us[G].length+" \u5929",992,it+51,29,700,C,"right")}}),u(540,f+215,704,288,"#bda0ff61"),h("\u8FD9\u4E00\u5E74\uFF0C\u6512\u4E0B\u7684\u529B\u91CF",540,f+96,61,900,"white","center");let y=ae(169,904/Bn.length);Bn.forEach((M,w)=>{let E=540+y*(w-(Bn.length-1)/2);p(13,11,"#2f0e698c",()=>v(w+4,E,f+218,y*.96))}),h(st.ending,540,f+363,34,600,"#fff4eb","center",936),l(65,f+419,950,1,0,"#ddd2ff77"),r.drawImage(ac.image,64,f+459,297,38),h("\u5E74\u5EA6\u8FD0\u52A8   \xB7   \u793A\u4F8B\u6570\u636E",1012,f+490,26,600,"#ece1ff","right")}else{l(0,0,1080,1620,0,a(0,0,0,1620,"#180f35","#43217b","#8e5cda","#38226c","#160e33")),u(109,423,619,850,"#9864ff91"),u(1044,455,681,717,"#ff9ab390"),u(550,669,770,552,"#f8cbff"),u(519,980,748,178,"#faadff9d"),d();let m=a(0,-214,0,18,"#fffdf8","#fff7f5","#f1d8ff","#c8a6fc","#9970eb");r.save(),r.translate(517,345),r.transform(1,0,-.174,1,0,0),r.scale(1.408,1),p(26,10,"#32094d61",()=>h("2026",0,0,301,1e3,m,"center",662)),r.restore();for(let v=0;v<3;v++)g(539,680,850,239+v*15,-.428,"#fff0ff55");u(542,1057,529,121,"#200637f2"),g(540,1040,492,121,0,"#e8b9ff84",2),g(540,1040,539,147,0,"#f6c5ff42");for(let v=1;v<=132;v++){let _=540+541*X(v*75.131),y=128+951*(v*.61803%1),M=1+v%3*.48;r.fillStyle="#fce3ffa8",r.beginPath(),r.arc(_,y,M,0,se),r.fill()}for(let v of[[83,521,23],[983,348,33],[157,387,11],[953,728,18],[84,866,16],[885,524,10]])x(...v);r.drawImage(t,55,264,970,884);let f=a(0,1187,0,1290,"#ffffff","#fff6ec","#ffdaae");for(let v of[-1,1]){let _=540+v*315;x(_,1252,16),l(_+(v<0?-153:27),1251,126,2,1,a(_,0,_+v*153,0,"#ffdeac","#ffeac300"))}if(h(st.title,540,1290,100,950,f,"center",876),e)h("\u6BCF\u4E00\u6B21\u575A\u6301\uFF0C\u90FD\u6709\u4E86\u6A21\u6837\u3002",540,1419,44,700,"white","center");else{for(let[v,_,y]of[[334,st.lessons,"\u8282\u79C1\u6559\u8BFE"],[746,st.days,"\u4E2A\u8BAD\u7EC3\u65E5"]])h(_,v,1424,96,900,"#fff","center"),h(y,v,1471,30,600,"#e0cffc","center");l(539,1364,2,102,1,"#dcd5fc66")}l(66,1526,948,1,0,"#e4c9ff55"),h("\u628A\u575A\u6301\u94F8\u6210\u5149",66,1581,29,700,"#ffe4b7"),h("\u5E74\u5EA6\u8FD0\u52A8   \xB7   \u793A\u4F8B\u6570\u636E",1014,1580,24,550,"#c9b8e6","right")}return s}function r1(n){let t=n===1,e=!t&&L2.checked,i=n+"-"+e+(n===2?"-"+$n:"");of=n;let s=++Wu,r=!eo[i];St("#privacy").hidden=t,He.classList.toggle("calendar",t),St("#paperScroll").scrollTop=0,St("#shareNote").textContent=t?"\u4E0A\u4E0B\u6ED1\u52A8\u67E5\u770B\u5E74\u5386\uFF0C\u957F\u6309\u6216\u4FDD\u5B58\u56FE\u7247":n===4?"\u6309\u5F53\u524D\u89D2\u5EA6\u53D6\u666F \xB7 \u5DF2\u9690\u53BB\u59D3\u540D\u4E0E\u4F53\u6D4B\u4FE1\u606F":"\u957F\u6309\u6216\u4FDD\u5B58\u56FE\u7247\u540E\u5206\u4EAB",eo[i]||(n>=2?eo[i]=wv(n,e):(Nm??(Nm=Fm()),eo[i]=Ev(t,e?Fm(!0):Nm,e)));let o=eo[i];/MicroMessenger/i.test(navigator.userAgent)&&(St("#shareNote").className="wechat",St("#shareNote").textContent=t?"\u4E0A\u4E0B\u6ED1\u52A8\u67E5\u770B\u5E74\u5386\uFF0C\u957F\u6309\u56FE\u7247\u4FDD\u5B58":"\u957F\u6309\u4E0A\u65B9\u56FE\u7247\u4FDD\u5B58\u5230\u76F8\u518C");let a=o.toDataURL("image/png");Vu.src=a,ic.href=a;let c=()=>requestAnimationFrame(()=>{s===Wu&&He.open&&wo(r?"snapshot":"tap",r?1:.66)});Vu.decode?Vu.decode().then(c,()=>{}):c(),ic.download="\u8FD0\u52A82026-"+qm[n]+".png",Vu.alt="\u6211\u7684"+qm[n],gf("[data-save]").forEach((l,h)=>l.setAttribute("aria-pressed",String(h===n))),af=null,R0.hidden=!0,navigator.share&&navigator.canShare&&o.toBlob(l=>{if(s!==Wu||n!==of||!l)return;let h=new File([l],ic.download,{type:"image/png"});navigator.canShare({files:[h]})&&(af=h,R0.hidden=!1)})}var o1=typeof He.showModal=="function"&&typeof He.close=="function",D2=St("#previewShade"),U2;function N2(){if(o1){He.close();return}He.open=!1,He.removeAttribute("open"),D2.hidden=!0,He.dispatchEvent(new Event("close")),U2?.focus()}o1||(He.classList.add("inlinePreview"),He.addEventListener("keydown",n=>{if(n.key==="Escape"&&(n.preventDefault(),N2()),n.key!=="Tab")return;let t=He.querySelector("[data-save]:not([hidden])");n.shiftKey&&n.target===t&&(n.preventDefault(),ic.focus()),!n.shiftKey&&n.target===ic&&(n.preventDefault(),t.focus())}));function a1(n){let t=be()===4&&_e===Ni(4)&&n===2;if(!(_e!==an&&!t||bt||mn)){if(Zs=0,gf("[data-save]").forEach((e,i)=>e.hidden=t?i!==2:i===2?!Ee.includes(4):i===3&&!Ee.includes(3)),delete eo["4-true"],delete eo["4-false"],r1(n),o1){He.showModal();return}U2=document.activeElement,D2.hidden=!1,He.open=!0,He.setAttribute("open",""),St("#exitPrint").focus()}}R0.onclick=async()=>{if(af)try{await navigator.share({files:[af]})}catch(n){n.name!=="AbortError"&&(St("#shareNote").textContent="\u53EF\u4FDD\u5B58\u56FE\u7247\u540E\u5206\u4EAB")}};L2.onchange=()=>r1(of);gf("[data-save]").forEach((n,t)=>n.onclick=()=>{t!==of&&r1(t)});St("#exitPrint").onclick=N2;He.addEventListener("close",()=>{Wu++,pn=performance.now(),Fe=!0});var q2=Array.from({length:7},()=>tt(Pe)),[ao,Av,Pf,Cv,Rv,F2,O2]=q2,fc=gc("#ffd7a4",1.28),sc=gc("#beffef",1.03),l1=gc("#ac82ff",1.24),B2=ve("#ebffff",{transparent:!0,opacity:.123,depthWrite:!1,side:Rn});function br(n,t,e,i,s,r,o){let a=ni(8,512,(l,h,u)=>{let d=l.createLinearGradient(0,0,0,u);o.forEach((p,g)=>d.addColorStop(g/(o.length-1),p)),l.fillStyle=d,l.fillRect(0,0,h,u)}),c=ln(n,t,e,i,s,r,ve("#fff",{map:a}));return c.receiveShadow=!1,c}function Lf(n,t,e,i=1.5,s=0){K(n,0,s-.094,0,45,.18,40,t);for(let r=-9;r<=9;r++)K(n,r*i,s-.002,0,.012,.003,28,e),K(n,0,s-.002,r*i,28,.003,.012,e)}function z2(n,t,e,i,s,r,o=26){for(let a=0;a<o;a++)K(n,t+a*.148,e,i,.088,s,.12,r,.02)}function lf(n,t,e,i,s){for(let r=-i;r<=i;r++){let o=.58+(r+i+9)*37%17*.16,a=r*.74,c=t+.25*qt(4*r);K(n,a,e+o/2,c,.711,o,.672,s[(r+i)%s.length]);for(let l=1;l*.3<o;l++)for(let h=-1;h<=1;h++)(l+r*h)%3&&K(n,a+.178*h,e+l*.3,c+.339,.105,.119,.009,(l+r)%4?fc:ts)}}{let n=Av,t=Xt("#3b3158",.68,.07);Lf(n,t,fi,1.25),K(n,0,2,-3.12,36,9,.21,ji),z2(n,-6,2,-2.87,7,po,85);for(let i=-5;i<=5;i++)K(n,i*1.24,2.381,-2.75,.039,4.7,.054,i%3?l1:sc),K(n,i*1.24,4.731,.07,.044,.062,5.7,Oi);yn.strengthSign=En(n,"STRENGTH",0,3.78,-2.68,3.482,.514,"#ecdfff",!0);for(let i of[-1,1]){let s=tt(n,i*2.17,0,-1.386);s.rotation.y=-i*.53;for(let r of[-1,1])Ju(s,[r*1.08,0,.1],[r*1.08,1.625,-.19],.064,Oe);for(let r=0;r<3;r++){K(s,0,.313+r*.465,-.091*r,2.39,.088,.53,we,.041);for(let o=-2;o<=2;o++){let a=_s(s,1.39,r%2?fi:po);a.position.set(o*.45,.501+r*.465,-.091*r),a.rotation.y=mt/2}}}let e=tt(n,-.6,0,-.874);e.rotation.y=-.44;for(let i of[-1,1])Tt(e,i*.78,.271,0,.059,.54,Oe),Tt(e,i*.78,.06,0,.063,.68,ji,"z");K(e,0,.588,0,2.15,.156,.528,Fa,.072);for(let i of[-1.86,.31])K(n,i,0,.68,.039,.004,4.39,Oi);Ae(n)}var k2=tt(Pf),V2=We.root.clone(!0),G2=[];k2.scale.z=-1;k2.add(V2);function H2(n,t){t.castShadow=!1,G2.push([n,t]),n.children.forEach((e,i)=>H2(e,t.children[i]))}H2(We.root,V2);function Iv(){for(let[n,t]of G2)t.position.copy(n.position),t.quaternion.copy(n.quaternion),t.scale.copy(n.scale),t.visible=n.visible,n.morphTargetInfluences&&(t.morphTargetInfluences[0]=n.morphTargetInfluences[0])}var I0=tt(Pf),Xu=tt(Pf,.075,1.65,.082),Pv=ni(1024,1024,(n,t,e)=>{n.strokeStyle="#007b9254",n.lineWidth=2,n.beginPath();for(let i=1;i<16;i++)n.moveTo(i*64,0),n.lineTo(i*64,e),n.moveTo(0,i*64),n.lineTo(t,i*64);n.stroke();for(let i of[0,t])for(let s of[0,e]){n.save(),n.translate(i,s),n.scale(i?-1:1,s?-1:1),n.shadowBlur=17,n.shadowColor="#2fffff",n.lineWidth=14,n.strokeStyle="#008896",n.beginPath(),n.moveTo(9,97),n.lineTo(9,9),n.lineTo(97,9),n.stroke(),n.lineWidth=6,n.strokeStyle="white",n.stroke();for(let r=0;r<19;r++)n.fillStyle=r%4?"#108990a8":"#00678b",n.fillRect(6,124+20*r,r%4?14:29,4);n.restore()}}),Lv=ni(1024,256,(n,t,e)=>{let i=n.createLinearGradient(0,0,0,e);for(let[s,r]of[[0,"#09faef00"],[.37,"#00e9f556"],[.461,"#00a6b7e6"],[.485,"#3cfff9"],[.492,"white"],[.516,"white"],[.526,"#9fffff"],[.55,"#0199aff0"],[.63,"#08ffff8c"],[1,"#00ffff00"]])i.addColorStop(s,r);n.fillStyle=i,n.fillRect(0,0,t,e);for(let s=0;s<42;s++)n.fillStyle="#ebffffd9",n.fillRect(s*25,123-6*(s%5===0?3:1),3,8*(s%5===0?3:1));for(let s of[33,991]){let r=n.createRadialGradient(s,128,0,s,128,37);r.addColorStop(0,"white"),r.addColorStop(.36,"#fff"),r.addColorStop(1,"#6fffff00"),n.fillStyle=r,n.fillRect(s-38,90,76,76)}}),W2=ln(Xu,0,0,0,2.47,3.035,ve("#fff",{map:Pv,transparent:!0,depthWrite:!1})),X2=ln(I0,0,0,0,2.7,.72,ve("#fff",{map:Lv,transparent:!0,depthWrite:!1}));W2.renderOrder=5;X2.renderOrder=6;function Dv(n,t){let e=t>0?(t+1)%7:0,i=e>4.9,s=i?(e-4.9)*1.34:n,r=ye?0:N(.015,.235,s)*(1-N(2.37,2.82,s))*(i?.52:1);if(Xu.visible=I0.visible=r>.001,!Xu.visible)return;let o=N(.05,1.285,s),a=N(1.28,2.54,s);I0.position.set(.075,3.059-2.836*(o-a),.116),X2.material.opacity=r,W2.material.opacity=r*(.78+.22*X(mt*s*2)),Xu.scale.setScalar(1.105-.105*N(0,.29,s)-.092*N(2.34,2.81,s))}{let n=tt(Pf);Lf(n,Xt("#c6e7ed",.24,.2),me),br(n,0,2,-4.25,32,11,["#69a7c4","#b6f2ed","#ffdfed"]);for(let t=-5;t<=5;t++)K(n,t*.834,2,-3.4,.034,6,.071,sc);ln(n,0,1.99,0,4.34,3.95,B2);for(let t of[-1,1])K(n,t*5.18,2,0,6,6,.2,Ku),z2(n,t>0?2.26:-6,2,.11,5,gi),K(n,t*2.18,2,.056,.108,4.17,.12,Oe,.05),Tt(n,t*2.109,2,.086,.039,4.02,sc),K(n,0,1.998+t*1.969,.042,4.29,.057,.133,sc,.026),Oa(n,t*2.52,0,.407,1.05);K(n,0,4.93,0,9,1.74,.144,Ku),hs(n,0,3.51,.078,1.5,"#187c86"),Mo.visible=!1,Ae(n)}{let n=Cv;Lf(n,Xt("#bc564c",.63),ms,1.32);for(let t of[-1,1]){let e=tt(n,t<0?-4.3:23,0,0);e.rotation.y=-t*mt/2,br(e,0,2,-1,35,18,["#fd768b","#ffdeb0","#e37867"]);for(let i=0;i<6;i++){K(e,0,.31*i,-.35*i,20,.342,.44,i%2?Jn:ms);for(let s=-14;s<=14;s++)K(e,s*.58,.31*i+.225,-.35*i,.44,.215,.349,(s+i)%4?Ry:me,.054)}K(e,0,.58,1.131,22,1.16,.183,po);for(let i=-3;i<=3;i++)En(e,"MOVE",i*3,.574,1.234,2.19,.479,"#ffbc79",!0);for(let i of[1.18,.092])K(e,0,i,1.142,21,.045,.211,fc)}br(n,0,2,-7.81,29,15,["#e67aaf","#ffd3a2","#ff935c"]);for(let t of[-1,1])for(let e=-3;e<=3;e++){let i=tt(n,t<0?-3.93:22.64,2.83,e*2.71);i.rotation.y=-t*.92,Tt(i,0,-1.28,0,.055,3.12,Vn),K(i,0,0,0,1.317,.635,.105,po,.041);for(let s=-2;s<=2;s++)for(let r of[-1,1])Tt(i,s*.247,r*.139,.082,.091,.09,fc,"z")}Ae(n)}{let n=Rv;Lf(n,Xt("#f4bf91",.4),ms,.85),br(n,0,2.1,-7.24,30,12,["#a97ef3","#fc9e97","#ffe6aa","#fdccce"]),lf(n,-5.31,-1.23,11,[Mf,qi,Ku]),Tt(n,1.49,2.14,-6.49,1.55,.05,fc,"z");for(let t=-5;t<=5;t++)K(n,t*1.62,2,-2.55,.051,6,.121,we);for(let t of[.16,3.79,4.26])K(n,0,t,-2.55,16,.109,.145,me);for(let t of[-1,1]){let e=tt(n,t*2.44,0,-1.18);e.rotation.y=-t*.72;for(let i=0;i<3;i++)Tt(e,.44*i-.44,.7,0,.195,1.4,[qi,ts,ms][i]),Tt(e,.44*i-.44,1.401,0,.138,.014,me);oe(e,-t*.73,.566,.39,.57,.57,.57,t===1?ts:qi),Oa(e,.824*t,0,0,1.24)}K(n,0,.001,.451,3.85,.011,1.572,Fa,.005),Ae(n)}var Kl=tt(F2);{let n=tt(F2);br(n,0,1,-24,64,40,["#190f54","#7045c7","#ffacba","#423785"]),lf(n,-20,-.76,16,[Vn,we,fi]);for(let t of[-1,1]){let e=tt(n,t*4.043,0,-17);e.rotation.y=-t*1.18,lf(e,0,-1.23,5,[Vn,fi,we])}K(n,0,-1.53,-14,30,.15,36,Vn);for(let t=0;t<7;t++)Ot(n,0,-.61-t*.025,-16.91,2.32+t*.293,.011,t%2?sc:l1);K(Kl,0,-.092,5,21,.18,10,Mf);for(let t=-4;t<=4;t++)K(Kl,t*2.65+1.325,2.32,0,.065,4.65,.127,Oe);K(Kl,0,.093,0,19,.19,.39,me),ln(Kl,0,2.33,.014,17,4.71,B2),Ae(n)}var cf=tt(O2);{let n=O2,t=ln(n,0,5.83,-3.2,11,11,ve("#c74aaf",{map:Ln,transparent:!0,opacity:.62,blending:hi,depthWrite:!1}));t.receiveShadow=!1,br(n,0,5,-12,54,36,["#201137","#201454","#7942ae","#ee8aba"]);let e=[];for(let s=0;s<1040;s++)e.push(X(s*756.47)*16,6+11*qt(s*256.2),-3.4+X(s*.37)*2.48);let i=new Re;i.setAttribute("position",new ge(e,3)),cf.add(new Ps(i,new or({map:Tr,size:.121,opacity:.83,transparent:!0,depthWrite:!1,blending:hi})));for(let s=0;s<3;s++)Ot(cf,0,.08,-.91,4.52+s*.967,.008,s%2?fc:l1).rotation.z=.23;K(n,0,-.068,0,20,.13,18,Vn),lf(n,-6,-.933,11,[fi,Vn,ji])}var Om=[["#fff3dc","#ffc799"],["#eee5ff","#ac9bff"],["#ffefe4","#9efff6"],["#ffe2be","#ff986f"],["#ffe5cd","#ffae66"],["#e9d7ff","#95e9ff"],["#dccdff","#80eaff"],["#ffe7d7","#ffd3ff"]];function Uv(n){q2.forEach((r,o)=>r.visible=o===n);let t=bt?Ee[bt.from]:n,e=bt?Ee[bt.to]:n,i=bt?N(.2,.8,bt.p):0,s=r=>Zt(r[t],r[e],i);for(let[r,o]of[On,$i].entries())o.color.set(Om[t][r]).lerp(new Wt(Om[e][r]),i);On.intensity=s([2.38,1.92,2.06,2.73,2.02,1.94,1.58,2.17]),$i.intensity=s([3.89,3.82,3.11,3.65,4.4,3.51,4.38,3.45]),tn.environmentIntensity=s([.51,.39,.61,.5,.49,.43,.35,.46]),B0.intensity=s([.49,.47,.51,.49,.49,.46,.34,.49]),n!==7&&(io.visible=xn.visible=xs.visible=ti.visible=xc[0].visible=so.visible=Ia.visible=!1,f2.forEach(r=>r.visible=!1),ds.root.visible=n===4,Ua.visible=!0)}function dc(n){let t=N(.39,5.8,n);return-2.32+4.64*(t-.16*X(se*9*t)/(se*9))}var Y2=yn.timer.material.map,b0=Y2.image,Nv=st.clock.split(":").reduce((n,t)=>n*60+Number(t),0),Bm=-1;function qv(n){let t=Nv-Math.ceil(Jt(0,4.04-n));if(t===Bm)return;Bm=t;let e=[Math.floor(t/3600),Math.floor(t/60)%60,t%60].map(l=>String(l).padStart(2,"0")).join(":"),i=b0.getContext("2d"),s=b0.width,r=b0.height;i.resetTransform(),i.clearRect(0,0,s,r),i.save(),i.textAlign="left",i.textBaseline="alphabetic",i.fillStyle="#ffdf8d",i.font="bold 210px Consolas,monospace";let o=i.measureText(e),a=o.actualBoundingBoxLeft+o.actualBoundingBoxRight,c=o.actualBoundingBoxAscent+o.actualBoundingBoxDescent;i.translate(s/2,r/2),i.scale(.92*s/a,.68*r/c),i.fillText(e,(o.actualBoundingBoxLeft-o.actualBoundingBoxRight)/2,(o.actualBoundingBoxAscent-o.actualBoundingBoxDescent)/2),i.restore(),Y2.needsUpdate=!0}for(let n of We.limbs){let t=n.side,e=n.fingers.material,i=n.wrap=tt(n.hand);oe(i,t*.052,0,-.06,.077,.115,.064,e),oe(i,t*.015,-.012,-.111,.079,.085,.067,e);for(let s=0;s<4;s++){let r=.078-s*.049;Aa(i,[[t*.075,r,-.055],[t*.089,r,.016],[t*.054,r,.072],[-t*.017,r,.085],[-t*.057,r,.052]],.025,e)}Aa(i,[[.02*t,.05,-.086],[-t*.058,.058,-.065],[-t*.086,.069,.002],[-t*.062,.066,.056]],.032,e),Ae(i),i.visible=!1}function Ws(n,t,e,i,s,r,o,a){i.lerp(s,r);let c=i.clone().sub(t).normalize();o.addScaledVector(c,-o.dot(c)).normalize(),e.lerp(t.clone().lerp(i,.5).addScaledVector(o,Di(Jt(.003,.436**2-i.distanceToSquared(t)/4))),r),a&&n.hand.quaternion.slerp(a,r)}function Sr(n,t){n.normalize();let e=Pt().crossVectors(n,t).normalize();return new Yn().setFromRotationMatrix(new Me().makeBasis(e,n,t.crossVectors(e,n)))}function zm(n,t){if(n.visible=t>0,!(!t||t===1&&!n.userData.fading)){if(!n.userData.fading){let e=[];n.traverse(i=>{if(!i.isMesh)return;let s=i.material,r=s.clone();r.transparent=!0,r.depthWrite=!1,e.push({o:i,original:s,ghost:r})}),n.userData.fading=e}for(let{o:e,original:i,ghost:s}of n.userData.fading)s.opacity=i.opacity*t,e.material=t===1?i:s}}function Fv(n){let t=X(Fi*3.6)*(1-N(2.59,3.06,n)),e=X(mt*mi),i=N(.36,1.67,n)*(1-N(3.64,4.18,n));return{idle:Fi,body(s,r,o){o.rotation.y-=.19*i+.18*e,o.rotation.x+=.074*i+.047*t+.135*e},step(){},reach(s,r,o,a,c){let l=c.getWorldQuaternion(new Yn).invert(),h=Sr(Pt(-.1,1,.1),Pt(.58,.05,1)).premultiply(l);Ws(s,r,o,a,c.worldToLocal(Pt(.203+.025*t,1.926+.031*t,.948+.022*t)),i,Pt(-.56,-1,-.37),h),s.fingers.morphTargetInfluences[0]*=1-i}}}function Z2(n,t){let e=(i,s,r,o,a)=>N(s,r,i)*(1-N(o,a,i));return t>0?.883*e(t%5.96,1.028,1.88,2.224,3.447):.945*e(n,.182,.819,.98,1.73)+e(n,1.86,2.491,2.655,3.437)+e(n,3.62,4.377,4.749,5.897)}function Ov(n,t){Uv(n),Kv(n,t),zm(Ua,n===5?1-N(2.37,3.39,t):n===6?1-N(2.91,3.85,t):1),n===5&&zm(Kl,1-N(2.88,3.8,t));let e=We.root;if(e.position.y=0,n===7)return null;if(n===4)return{idle:Fi,body(){},step(){},reach(){}};if(n===0)return $v(t);let i=bc(n),s=n===1?Z2(t,i):0,r=.205,o=0,a=0;if(n===1){let g=Ii[1],x=N(2.76,3.768,t);yn.strengthSign.material.opacity=N(2.817,3.581,t),g.visible=x>.002,g.position.set(.992,.391,.177),g.rotation.y=.47*(1-x),g.scale.setScalar(.607*x),yn.meter.rotation.y=.22*qt(2*t+i*.82)+se*x,r=.24+.094*s}if(n===2){let g=Ii[2],x=N(2.394,3.226,t);r=mt-.066-.227*N(2.12,3.62,t),e.position.set(-.612,0,1.214),Dv(t,i),g.visible=x>.001,g.position.set(1.006,1.927,0),g.scale.setScalar(.534*x),g.rotation.y=.12,yn.age.position.y=.058*X(2*t+i*1.56)}if(n===3){let g=Ii[3],x=dc(t);g.position.set(0,0,0),g.scale.setScalar(1),g.rotation.y=0,qv(t),o=x+2.32,a=N(.36,1.08,t)*(1-N(5.11,5.88,t)),r=0,e.position.set(0,.123,x-1.555)}if(n===5){let g=N(.04,2.09,t),x=Ii[5];o=Math.hypot(.279,1.68)*g,a=N(.01,.49,t)*(1-N(1.51,2.09,t)),r=mt-Math.atan2(.279,1.68),e.position.set(-.959+.279*g,0,3.06-o),x.position.set(0,0,-16.91),x.scale.setScalar(1),x.rotation.y=0,vo[5](Jt(0,t-2.394)+i*.67,t+i*.67)}if(n===6){r=.37,e.position.set(-.446,0,.715);let g=Ii[6];g.position.set(0,4.023,2.184),g.rotation.y=.074,g.scale.setScalar(.95),cf.rotation.y=(t+i)*.031,cf.position.y=4.15}let c=n===5?Math.hypot(.279,1.68):4.64,l=c/(n===5?4:9),h=o/l,u=N(5.09,5.79,t),d=N(5.29,6.12,t),p=N(5.74,6.51,t)+.09*X(mt*N(6.51,6.96,t));return{focus:n===1?s:n===3?a:0,wonder:n===2?N(2.21,2.96,t)*(1-N(3.21,3.55,t)):n===6?N(.3,1.27,t):0,smile:n===1?t>5.48&&t<5.876:n===2?t>3.54&&t<4.53:n===3?t>5.82:n===6?t>2.18:!1,body(g,x,m){if(g.rotation.y=r,a>0&&(x.position.y-=a*(.023+.016*qt(se*h)),x.rotation.y+=.087*a*qt(mt*h),x.rotation.z+=.032*a*qt(mt*h)),n===1&&(x.rotation.x=.049-.053*s,m.rotation.x+=.124*s,m.rotation.y-=.245*s-.251*N(3.13,4.49,t)),n===2&&(m.rotation.x=.046+.143*X(4.8*Jt(0,t-2.71))*N(2.71,3.44,t)*(1-N(3.88,4.6,t)),m.rotation.y=-.195*N(2.11,3.46,t),m.rotation.z+=.08*N(3.56,4.56,t)),n===3){let f=qt(se*h)*a,v=X(mt*h)*a,_=.566+.146*a+.039*f;x.position.set(.054*v,Zt(.86-.021*a-.023*f,.945,d),(.121+.018*f)*(1-d)),x.rotation.set(_*(1-d)-.05*p,.073*v,.038*v),m.rotation.x=Zt(-.67*_,-.061,d),m.rotation.y=-.046*v}n===5&&(m.rotation.y=-.293*Bv(t)),n===6&&(m.rotation.x=-.08-.552*N(.12,1.628,t),m.rotation.y=-.3*N(.27,1.72,t),x.rotation.x=-.113)},step(g){if(n!==3&&n!==5)return;let x=Math.floor((h+(g.s>0?1.5:.5))/2)*2-(g.s>0?1:0),m=x<0&&n===3?-.22:Jt(0,x*l),f=ae(c,(x+2)*l),v=es((o-Jt(0,(x+.5)*l))/Jt(.001,ae(c,(x+1.5)*l)-Jt(0,(x+.5)*l))),_=X(mt*v),y=Zt(m,f,N(0,1,v))-o;if(n===3){let w=.154*(N(.097,.282,-y)*(1-N(.2,.58,v)))+.276*_*(1-v);g.boot.position.set(.211*g.s,.084*_+.259*X(w),y+.259*(1-qt(w))),g.boot.rotation.set(w,.072*g.s,0)}else g.boot.position.set(.212*g.s,.064*_,y),g.boot.rotation.set(-.086*_,.14*g.s,0)},reach(g,x,m,f,v){let _=g.side;if(n===3){let y=1-u;g.wrap.visible=y>.52,g.fingers.visible=!g.wrap.visible;let M=v.worldToLocal(Pt(_*.46,1.255,dc(t)-.369));if(Ws(g,x,m,f,M,y,Pt(.719*_,-.71,-.21),v.getWorldQuaternion(new Yn).invert()),_===1){let w=ae(1,p);Ws(g,x,m,f,Pt(.81+.052*X(i*2.46),1.09+.035*X(i*2.46)+.12*(p-1),.21),w,Pt(.86,-.34,-.29),Sr(Pt(.22,1,0),Pt(-1,.15,.4))),g.fingers.morphTargetInfluences[0]=ae(1,y+w)}return}if(a){let y=_*.189*qt(mt*h);Ws(g,x,m,f,Pt(_*.479,-.345,.122+y),a,Pt(.226*_,-.283,-.78),Sr(Pt(.145*_,-1,.26+y*2),Pt(-_*.84,0,1)))}}}}function Bv(n){return N(.32,1.98,n)}function J2(n,t,e,i,s,r,o){let a=n.side,c=Pt(a*(.443+.028*r),.031+.233*r,.443-.086*r),l=a<0?Pt(.036,.214,.49):Pt(-.092,.164,.571),h=Sr(Pt(-a*(.26+.78*s),.51+r*.45,.91-.66*s),Pt(-a*.65,.91,-.27));Ws(n,t,e,i,c.lerp(l,s),1-o,Pt(.42*a,-1,-.423),h);let u=es((.68+r*.47)*(1-s)*(1-o));n.fingers.morphTargetInfluences[1]=u,n.fingers.morphTargetInfluences[0]=Zt(a>0?.94-.34*s:.98,1,o)*(1-u)}function zv(n,t){let e=N(.86,1.36,n)*(1-N(1.69,2.22,n)),i=N(1.69,2.33,n),s=N(.03,.65,t),r=X(mt*N(1.31,1.69,n)),o=i*(1-s),a=N(1.82,2.41,n)*(1-N(3.01,3.73,n))*(1-s);return{smile:n>2.07&&n<2.86&&!Mr,focus:s*.71,body(c,l,h){c.rotation.y=0,l.position.y-=.063*s+.025*e,l.position.x-=.069*o,l.rotation.set(.092*e+.154*s,-.121*e-.172*i+.29*s,-.072*i+.072*s),h.rotation.set(.38*e-.059*i+.121*s+.023*X(n*2.41),.172*i-.17*s,-.126*i-.067*a+.051*s)},step(c){if(c.s===1){let l=.236*o;c.boot.position.set(.238+.053*o,.307*X(l),.036-.122*o),c.boot.quaternion.setFromEuler(new Fn(l,.23+.11*o,0,"YXZ"))}},reach(c,l,h,u){let d=(c.side<0?.86:.16)*i*(1-s);if(J2(c,l,h,u,e,s+.36*i*(1-s),d),c.side===1){u.x-=.058*r,u.y-=.024*r;let p=.113*X(12.1*n);Ws(c,l,h,u,Pt(.754+p,.802,.428),a,Pt(.88,-1,-.28),Sr(Pt(.35+p*4,1,.08),Pt(-1,.42,.12))),c.fingers.morphTargetInfluences[0]*=1-a,c.fingers.morphTargetInfluences[1]*=1-a}}}}var kv=tt(ao),$2=[],K2=[],jl=[],ya=Xt("#342355",.23,.63),Vv=Xt("#1d1735",.68,.32),EM=ve("#fff5ef"),Gv=ve("#b496ff");function Ea(n,t,e,i,s,r,o,a){let c=ln(n,t,e,i,s,r,ve(o,{...Bi,map:Ln,opacity:a}));return c.receiveShadow=!1,c}{let n=kv;br(n,0,3,-14,80,25,["#090622","#120c32","#492282","#1d0e38"]);let t=ni(512,512,(i,s,r)=>{i.fillStyle="#221437",i.fillRect(0,0,s,r);for(let o=0;o<6e3;o++)i.fillStyle=o%2?"#ad8fe918":"#0a001c44",i.fillRect(o*73%512,(o*o*31+o*719)%511,1+o%6,1)});t.wrapS=t.wrapT=Ho,t.repeat.set(11,11),K(n,0,-.104,0,42,.2,44,Xt("#ffffff",.32,.42,{map:t}));for(let i of[-1,1]){for(let o=0;o<3;o++)K(n,i*(.99+o*.115),.001,-5,o===0?.027:.011,.002,23,o?ya:fi);let s=tt(n,i*2.79,0,-2.17);s.rotation.y=-i*.72;for(let o of[-1.02,1.02]){K(s,o,1.77,0,.11,3.55,.122,ya,.035),K(s,o+.046,.04,0,.261,.078,.871,fi,.032);for(let a=0;a<18;a++)Tt(s,o,.53+a*.159,.063,.021,.012,Oe,"z")}for(let o of[1.665,3.51])Tt(s,0,o,.053,.042,o>3?2.15:2.817,Oe,"x");for(let o of[-1,1]){for(let a=0;a<3;a++)Tt(s,o*(1.12+.084*a),1.665,.053,.407-.076*a,.082,a===1?we:Vv,"x");Ot(s,o*1.33,1.665,.053,.211,.014,Oe,"x")}for(let o=0;o<2;o++){K(s,0,.26+o*.426,.24,1.89,.061,.437,ya);for(let a=-2;a<=2;a++){let c=_s(s,1.15,fi);c.position.set(a*.365,.417+o*.426,.24),c.rotation.y=mt/2}}let r=tt(n,i<0?-6.65:24,0,0);r.rotation.y=-i*mt/2,br(r,0,3,-1,42,18,["#120825","#412475","#1c112e"]);for(let o=-7;o<=7;o++)K(r,o*1.31,2.172,0,.099,4.345,.13,ya),K(r,o*1.31,2.172,.07,.032,4.345,.016,Gv);for(let o of[.22,3.77])K(r,0,o,0,20,.065,.104,fi)}for(let i=0;i<6;i++){let s=-1.275-i*1.798,r=tt(ao,0,0,s),o=ve("#211135"),a=ve("#9b53ff",{...Bi,map:Ln,opacity:0});$2.push({lamp:o,aura:a});for(let c of[-1,1]){let l=c*3.63;K(r,l,2.32,0,.173,4.64,.21,ya,.045),K(r,l,2.32,.115,.057,4.63,.024,o),ln(r,l,2.32,.135,.973,6.3,a);let h=ln(r,l,.005,1.34,.61,5.72,a);h.rotation.x=-mt/2;let u=c*(1.149+.06*(i%2));K(r,u,.009,1.34,.042,.015,1.725,o),K(r,c*2.653,4.498,0,1.923,.041,.107,o),K(r,c*.975,.008,1.46,.079,.014,.025,o)}Ae(r)}let e=Ea(n,0,2.72,-8,17,14,"#6438c5",.344);for(let i of[-1,1]){let s=Ea(n,1.54*i,2.66,-1.416,1.616,7.31,"#8576ff",.271);s.rotation.z=-i*.381;let r=Ea(n,i*1.47,.011,-1.76,.462,10,"#ac6bff",.356);r.rotation.x=-mt/2}for(let i=0;i<3;i++){let s=Ot(ao,.25,.013,1.196,1,i===1?.047:.012,ve(i?"#c7a0ff":"#ffffde",{...Bi}));K2.push(s)}for(let i of["#b477ff","#ffcc9d"]){let s=new rs(i,0,5.2);ao.add(s),jl.push(s)}Ae(n)}var Df=oo[0].clone(!0);Df.visible=!0;var yc=new Mi;Tt(yc,0,.123,0,1.116,.243,ya);Ot(yc,0,.241,0,1.056,.039,Xe);Df.position.y=1.223;Df.rotation.x=-.159;yc.add(Df);var c1=tt(ao,0,3.958,.408),lo=tt(c1),Va=new Ls(jm.generateShapes(String(st.lessons),1.36),{depth:.194,bevelEnabled:!0,bevelSize:.019,bevelThickness:.036,bevelSegments:4,curveSegments:12});Va.center();Va.computeBoundingBox();var hf=Va.boundingBox.getSize(Pt()),Uf=ae(3.22/hf.x,1.35/hf.y),j2=new bn({uniforms:{shine:{value:0},lengthY:{value:hf.y}},vertexShader:`varying vec3 N;varying vec3 pos;
 void main(){N=normalize(normalMatrix*normal);pos=position;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float shine,lengthY;varying vec3 N;varying vec3 pos;
 void main(){
 vec3 n=normalize(N);float y=pos.y/lengthY+.5;
 float q=y-.107*pos.x;
 vec3 col=mix(vec3(.41,.24,.93),vec3(.93,.84,1.),smoothstep(.08,.8,q));
 col=mix(col,vec3(1.,.96,.88),.88*smoothstep(.77,.96,q)+.77*(1.-smoothstep(-.04,.18,q)));
 col+=vec3(.22,.23,.14)*exp(-abs(q-.41)*32.);
 float l=dot(n,normalize(vec3(-.65,.9,.35)));
 vec3 edge=mix(vec3(.20,.035,.416),vec3(.85,.65,1.),smoothstep(-.87,.6,l));
 edge+=pow(abs(l),7.)*vec3(.87,.82,.53);
 col=mix(edge,col,smoothstep(.94,.989,n.z));
 col+=exp(-pow(abs(pos.x-.58*pos.y-shine)*3.45,2.))*.48;
 gl_FragColor=vec4(col,1.);}`}),Q2=$e(lo,Va,j2);Q2.scale.setScalar(Uf);Q2.castShadow=!1;var tg=$e(lo,Va,Xt("#a166ff",.22,.36),0,-.052,-.08);tg.scale.setScalar(Uf);tg.castShadow=!1;var Hv=En(lo,"\u8282  \u79C1  \u6559  \u8BFE",0,-.894,.235,1.227,.254,"#ffffd9"),Wv=Ea(c1,0,0,-.37,6.93,3.6,"#c670ff",.64),Xv=[[-1.41,.399],[1.362,-.425],[.51,.69]].map(([n,t])=>{let e=new Ai(new ai({map:Tr,...Bi,color:"#fff3b2"}));return lo.add(e),e.position.set(n*ae(1,hf.x*Uf/3.31),t,.214),e}),P0=tt(c1),pc=st.lessons,co=11,mr=new Float32Array(pc*co*6),eg=new Float32Array(mr.length),Yu=new Float32Array(pc*3),Nf=new Re,h1=new Re;Nf.setAttribute("position",new qe(mr,3).setUsage(as));Nf.setAttribute("color",new qe(eg,3));h1.setAttribute("position",new qe(Yu,3).setUsage(as));var ng=new Sl(Nf,new Qo({...Bi,vertexColors:!0})),ig=new Ps(h1,new or({...Bi,map:Ln,size:.099,color:"#fffbea"}));ng.frustumCulled=ig.frustumCulled=!1;P0.add(ng,ig);var Yv=Array.from({length:pc},(n,t)=>{let e=Va.attributes.position,i=Pt().fromBufferAttribute(e,Math.floor((t*.618034+.157)%1*e.count)).multiplyScalar(Uf),s=t%4===0?[1,.83,.41]:t%3?[.67,.356,1]:[.98,.845,1];for(let r=0;r<co*2;r++){let o=fo(r/(co*2),2);for(let a=0;a<3;a++)eg[(t*co*2+r)*3+a]=s[a]*o}return i});function Zv(n){let t=n>=5.03;if(P0.visible=n>1.32&&n<3.69||t&&n<6.157,!!P0.visible){for(let e=0;e<pc;e++){let i=Yv[e],s=e/pc,r=se*s*3,o=i.x>0?1:-1,a=t?(n-5.03-s*.271)/.59:(n-1.32-s*.883)/1.177,c,l,h;for(let u=0;u<=co;u++){let d=es(a-.276*(1-u/co)),p=N(0,1,d),g=X(mt*p),x=1.318+qt(r)*.38,m,f,v;if(t)m=i.x*(1-p)+g*x*qt(r+se*p),f=i.y*(1-p)+g*x*.74*X(r+se*p),v=.23+g*.436;else{let _=N(.72,1,p),y=o*(1.28+.398*X(r+p*2.75));m=Zt(y+o*.964*g,i.x,_),f=Zt(-3.902,0,p)+g*(.6+s*.46)+i.y*_,v=Zt(-5.7+2.117*s,.21,p)-g*1.45}if(u>0){let _=(e*co+u-1)*6;mr[_]=c,mr[_+1]=l,mr[_+2]=h,mr[_+3]=m,mr[_+4]=f,mr[_+5]=v}c=m,l=f,h=v}Yu[e*3]=c,Yu[e*3+1]=l,Yu[e*3+2]=a<=0||a>=1?-80:h}Nf.attributes.position.needsUpdate=h1.attributes.position.needsUpdate=!0}}var Jv=Ea(ao,0,3.835,.85,6.8,1.99,"#fff5bd",0),sg=Ea(ao,.25,.017,1.196,2.67,2.7,"#eaadff",0);sg.rotation.x=-mt/2;function $v(n){let t=N(.014,.46,n),e=N(.415,.486,n)*(1-N(.51,1.16,n)),i=N(.43,1.28,n),s=X(mt*t),r=X(mt*N(.36,.84,n)),o=N(1.583,3.16,n),a=N(4.37,5.37,n),c=N(2.86,3.438,n),l=N(5.21,5.982,n),h=We.root,u=bc(0),d=N(4.18,5.16,n),p=N(4.55,5.18,n),g=X(mt*N(4.2,4.81,n))+.6*X(mt*N(6.35,6.74,n)),x=X(mt*N(4.74,5.59,n))+.91*X(mt*N(6.58,7.24,n)),m=X(u*1.63),f=X(u*2.46),v=.386*d+.085*x+.022*m;h.position.set(0,0,.866),On.color.set("#ffe7e5"),$i.color.set("#dcabff"),On.intensity=2.26+.52*e,$i.intensity=4.36+e*3.34,tn.environmentIntensity=.412,sg.material.opacity=.075+e*.89,jl[0].position.set(.18,.346,1.66),jl[0].intensity=1.15+e*4.43,jl[1].position.set(-.38,3.129,1.78),jl[1].intensity=1.5+c*2.6,K2.forEach((y,M)=>{let w=es((n-.428-M*.059)/1.18);y.visible=w>0&&w<1,y.scale.setScalar(.187+5.23*(1-fo(1-w,2))),y.material.opacity=(1-w)*(M===1?.49:.97)}),$2.forEach(({lamp:y,aura:M},w)=>{let E=N(.453+w*.16,.721+w*.16,n);y.color.set("#271641").lerp(new Wt(w%2?"#996cff":"#ffdfa8"),E*(1-.6*c)),M.opacity=E*.285});let _=c*(1+.086*X(mt*N(3.18,3.716,n)))*(1-l);return lo.visible=_>.001,lo.scale.set(Jt(.001,_),Jt(.001,_),Jt(.001,_)),lo.rotation.set(.232*(1-c),-.9*(1-c)+.092*X(n*1.86),.084*(1-c)-.23*l),Hv.material.opacity=N(3.42,3.74,n)*(1-N(5.03,5.34,n)),j2.uniforms.shine.value=Zt(-3,3,N(3.37,4.64,n)),Xv.forEach((y,M)=>y.scale.setScalar(.09+.32*fo(.5+.5*X(M*2.163+n*5.93),3))),Jv.material.opacity=.306*X(mt*N(3.07,3.7,n))+.488*X(mt*N(5.68,6.16,n)),Wv.material.opacity=.324*c,Zv(n),{focus:1-i,smile:n>3.665&&n<4.462||n>4.87&&n<5.73||n>6.47,body(y,M,w){y.rotation.y=-.076,M.position.set(.041*t+.081*d+.012*m,.878-.045*r+.043*i-.052*g+.024*x+.009*f,.048+.063*t+.058*d),M.rotation.set(.138*(1-i)-.083*o+.135*g+.119*a-.106*x,-.184+.288*t+.354*o-.159*a+.13*x+.029*m,-.06*r-.115*d-.066*x+.058*g),w.rotation.set(.119*(1-i)-.335*o+.301*a+.045*X(n*3.97)+.094*g-.062*x,-.18+.382*o-.559*a-.078*x,.065*o+.19*a+.105*x)},step(y){if(y.s===1)y.boot.position.set(.24,.107*s,.036+t*.283),y.boot.rotation.set(-.114*s,.16,0);else{let w=X(mt*d);y.boot.position.set(-.24-.069*d,.307*X(v)+.052*w+.037*x,-.036+.307*(1-qt(v))),y.boot.quaternion.setFromEuler(new Fn(v,-.16-.159*d,0,"YXZ"))}},reach(y,M,w,E){let C=y.side;if(J2(y,M,w,E,0,1-i,.843*i),C===-1){let S=Pt(-.759-.115*x,.68+.24*x-.123*g+.033*f,.428-.098*x);Ws(y,M,w,E,S,p,Pt(-.76,-1,-.18),Sr(Pt(.143,1,.245),Pt(1,-.12,.26)));let b=Jt(1-i,p);y.fingers.morphTargetInfluences[1]=b,y.fingers.morphTargetInfluences[0]=1-b}else Ws(y,M,w,E,Pt(.348,.064,.131),d,Pt(1,-.261,-.18),Sr(Pt(-.875,-.45,.35),Pt(-.49,.89,.17))),y.fingers.morphTargetInfluences[0]=Zt(y.fingers.morphTargetInfluences[0],.79,d),y.fingers.morphTargetInfluences[1]*=1-d}}}var Li=!1,rn=!1,u1=!1;function qf(){rn=!1,u1=!0,on=!0,pn=performance.now(),Fe=!0}var rg=tt(Pe),La=[];function vc(n,t,e,i,s,r,o){if(!Ee.includes(n))return;let a=tt(rg,e,i,s),c=t.clone(!0);return a.rotation.y=o,c.position.set(0,0,0),c.rotation.set(0,0,0),c.scale.setScalar(r),a.add(c),La.push({id:n,slot:a,base:i}),c}vc(0,yc,-1.42,.012,1.453,.255,.341);vc(3,yn.sled,1.069,0,1.686,.411,-.42);vc(6,yn.system,1.768,2.746,.458,.214,-.33);vc(2,yn.age,-1.754,2.772,.291,.217,.32);var Ga=new Mi;Tt(Ga,0,.043,0,.31,.083,qi);Tt(Ga,0,.22,0,.161,.342,Ba,"y",.023);oe(Ga,0,.417,0,.205,.205,.094,Ba);Tt(Ga,0,.417,.084,.114,.031,me,"z");vc(5,Ga,.047,.002,1.148,.898,.105);function Kv(n,t){if(rg.visible=n===7,n===7)for(let{slot:e,id:i,base:s}of La){let r=N(.41+i*.108,2.29+i*.121,t);e.position.y=s+(ye?0:.032*X(Fi*2.1+i)*N(11.7,12.8,t)),e.scale.setScalar(.001+.999*r+.104*X(mt*r)),e.visible=r>0}}var Da=St("#archive"),f1=St("#memories");function Ha(n){Da.hidden=!n,f1.setAttribute("aria-expanded",String(n))}function og(n){let t=Ee.indexOf(n);bt||mn||He.open||t<0||be()!==7||_e!==an||(Ar(!1,!0),Ha(!1),Li=!0,dn=!1,Za(t))}function ag(){Li=!1,dn=!1,Za(Ee.length-1),_e=an,on=!1}for(let n of Ee.slice(0,-1)){let t=document.createElement("button");t.textContent=go[n][1],t.onclick=()=>og(n),Da.append(t)}f1.onclick=()=>Ha(Da.hidden);document.addEventListener("pointerdown",n=>{!Da.hidden&&!Da.contains(n.target)&&n.target!==f1&&Ha(!1)});window.addEventListener("keydown",n=>{n.key==="Escape"&&!Da.hidden&&Ha(!1)});function jv(n,t){if(Qe>=0)return;let e=Pt(0,-.22,0).project(Kt);if(Math.abs(t-(1-e.y)*_n/2)<_n*.062&&nn(n-zn*.5)<zn*.4){Ar(!0);return}let i=new oa;i.setFromCamera(new xt(n/zn*2-1,1-t/_n*2),Kt);let s=[...La,{slot:We.root,id:0},{slot:ds.root,id:4},{slot:xs,id:1}].filter(a=>Ee.includes(a.id)),r=1/0,o=-1;for(let{slot:a,id:c}of s){let l=i.intersectObject(a,!0);for(let h of l){if(h.distance>=r||h.object.material.opacity<.5)continue;let u=!0;for(let d=h.object;d;d=d.parent)d.visible||(u=!1);if(u){o=c,r=h.distance;break}}}o>=0&&og(o)}var L0=St("#dateStream"),lg=St("#exposure"),cg=St("#captureFrame"),Qv=Array.from({length:ae(6,Ui.length)},(n,t)=>{let e=Math.round(t*(Ui.length-1)/Jt(1,ae(6,Ui.length)-1)),i=Ui[e],s=di.findIndex(o=>o>i)-1,r=document.createElement("span");return r.textContent=String(s+1).padStart(2,"0")+" / "+String(i-di[s]+1).padStart(2,"0"),L0.append(r),{tag:r,k:e}}),Ff=tt(Pe),t6=ve("#ffcf64",{toneMapped:!1}),e6=Ui.map((n,t)=>{let e=tt(Ff);e.rotation.y=Ki[t].parent.rotation.y;let i=ln(e,0,.019,2.344,.22,.31,ve("#fbd262",{map:Ln,transparent:!0,depthWrite:!1}));return i.rotation.x=-mt/2,{p:e,glint:i,month:di.findIndex(s=>s>n)-1}});Ff.visible=!1;var uf=tt(Ff);for(let[n,t]of[[2.51,"#ff9961"],[2.49,"#fff4a4"]]){let e=Ot(uf,0,.042,0,n,.027,ve(t),"y",se/12);e.rotation.z=-mt/2-mt/12}for(let n of[-1,1])oe(uf,2.51*X(n*mt/12),.04,2.51*qt(n*mt/12),.064,.064,.064,Xe);var hg=new Re,D0=new qe(new Float32Array(Ui.length*5*3),3);hg.setAttribute("position",D0);var Qr=new Ps(hg,new or({map:Ln,color:"#ffdc8e",size:.073,transparent:!0,depthWrite:!1,blending:hi}));Qr.frustumCulled=!1;function n6(n,t){let e=t?5.58:.04,i=t?3.5:2.26;if(Qr.visible=!ye&&n>e&&n<e+i,!Qr.visible)return;let s=t?Pe:vn;Qr.parent!==s&&s.add(Qr);let r=(n-e)/i;Qr.material.opacity=X(mt*r)**.61,Qr.material.size=t?.148:.071;for(let o=0;o<Ui.length;o++){let a=Ki[o].parent.rotation.y,c=o/Jt(1,Ui.length-1);for(let l=0;l<5;l++){let h=N(.54*c,.54*c+.415,r-.01*l),u=a+(t?1-h:h)*3.64,d=t?2.345+(1-h)*2.16:2.11-1.61*h,p=t?.063+(1-h)*(2.33+X(o*8))*1.019:.026+1.46*(1-h)+h*(.217+2.17*c)+.5*X(o*3)*(1-h);D0.setXYZ(o*5+l,d*X(u),p,d*qt(u))}}D0.needsUpdate=!0}function ug(n,t=!1){n6(n,t);let e=!ye&&(t?n>5.97&&n<9.47:n<2.19);if(L0.hidden=!e,!e)return;L0.classList.toggle("return",t);let i=ae(zn,_n*.55);Qv.forEach(({tag:s,k:r},o)=>{let a=o%2?1:-1,c=t?N(6.02+o*.33,7.36+o*.37,n):N(.23+o*.108,1.43+o*.133,n),l=t?Ki[r].getWorldPosition(Pt()).project(Kt):null,h=Zt(a*i*.369,t?l.x*zn*.5:0,c)+a*.045*i*X(c*mt),u=Zt((Math.floor(o/2)-1)*i*.305,t?-l.y*_n*.5:i*(.263-o*.089),c)-.069*i*X(c*mt);s.style.opacity=t?X(mt*c)**.61:N(.06,.47,n)*(1-N(.24,.87,c)),s.style.transform="translate(-50%,-50%) translate("+h+"px,"+u+"px) scale("+(1-.69*c*c)+")"})}var ff=["#a083ff","#865bff","#27bfc2","#ff8043","#f0529a","#508dff","#ed92ff"],km=Bn.map((n,t)=>Ot(ba,0,s1(t),0,2.516,.068,ve(ff[n]))),ks=St("#bankTap"),mc=St("#stash");function i6(n,t,e,i,s){for(let o=0;o<km.length;o++)km[o].visible=o<t;let r=ff[Bn[Jt(0,t-1)]];C2.material.color.set(r),A2.color.set(r),Hu.material.color.set(ff[n]),ks.hidden=!s||bt||mn,ks.hidden||(ks.style.left=(.5+e/(2*Kt.aspect))*zn+"px",ks.style.top=(.5-i*.5)*_n+"px",ks.setAttribute("aria-label","\u67E5\u770B\u50A8\u84C4\u7F50\uFF0C\u5DF2\u5B58\u5165 "+t+" \u7247"))}function Of(n){mc.hidden=!n,n?(St("#total").textContent="\u5DF2\u5B58\u5165 "+ui.size+" / "+Bn.length+" \u7247",St("#coins").replaceChildren(...Bn.map(t=>{let e=document.createElement("span");return e.style.setProperty("--tone",ff[t]),ui.has(t)||(e.className="pending"),e.append(document.createElement("i"),S2[t]),e})),St("#shut").focus()):(pn=performance.now(),ks.focus())}ks.onclick=()=>Of(!0);St("#shut").onclick=()=>Of(!1);mc.onclick=n=>{n.target===mc&&Of(!1)};var s6=St("#monthRail"),Bf=St("#walkMonths"),rc=St("#monthSlider"),Qe=-1,Xs=0,yo=0,r6=us.map((n,t)=>n.length?t:-1).filter(n=>n>=0);function d1(n){Qe=n,rc.value=n+1;let t=n+1+" \u6708 \xB7 "+us[n].length+" \u4E2A\u8BAD\u7EC3\u65E5";St("#monthCount").textContent=n+1+" \u6708\u8BAD\u7EC3\u65E5",rc.setAttribute("aria-valuetext",t),St("#monthLine").textContent=us[n].length?us[n].map(i=>String(i).padStart(2,"0")).join("  "):"\u8FD9\u4E2A\u6708\u6CA1\u6709\u8BAD\u7EC3\u8BB0\u5F55",rc.style.setProperty("--played",n/11*100+"%");let e=-(n+.5)*se/12;ye&&(yo=e),Zs=0,Fe=!0}function Ar(n,t=!1){n?(yo=gs,d1(r6[0]??0)):Qe=-1,s6.hidden=!n,Bf.hidden=n,St("#hint").hidden=n,St("#lastActions").hidden=n,t&&(Xs=0),Fe=!0}Bf.onclick=()=>Ar(!0);rc.oninput=()=>d1(+rc.value-1);St("#closeMonth").onclick=()=>Ar(!1);function o6(n){if(!(Qe<0&&!Xs)){if(Xs=ye?Qe>=0?1:0:es(Xs+n*(Qe>=0?2:-2)),Qe>=0){let t=-(Qe+.5)*se/12-yo;yo+=Math.atan2(X(t),qt(t))*(ye?1:1-Math.exp(-9*n))}Fe=!0}}function a6(n){if(Ff.visible=Qi.visible&&(n>0&&n<1||Qe>=0),uf.visible=Qe>=0,uf.rotation.y=-(Qe+.5)*se/12,!!Qi.visible)for(let[t,e]of Ki.entries()){let i=e6[t],s=Qe===i.month,r=n-t/Ki.length;e.material=s?t6:qa,e.scale.x=s?2.04:1,e.scale.z=s?1.68:1,i.p.visible=s||r>=0&&r<.087,i.p.visible&&(i.glint.material.opacity=s?.57:1-N(0,.087,r))}}var fg,df=!1;function Wa(){clearTimeout(fg),df&&(df=!1,document.body.classList.remove("clean"),pn=performance.now(),Fe=!0)}function l6(n){if(Wa(),jn.size!==1)return;let t=n.pointerId;fg=setTimeout(()=>{let e=jn.get(t);!e||e.mode||bt||He.open||mn||(e.mode="still",df=!0,document.body.classList.add("clean"))},460)}Qn.oncontextmenu=n=>n.preventDefault();window.addEventListener("blur",Wa);var U0="year:crystal:2026:"+st.id,Yl=St("#resume"),N0=0;function dg(n){try{n>0?sessionStorage.setItem(U0,String(n)):sessionStorage.removeItem(U0)}catch{}}function c6(){let n=0;try{n=Number(sessionStorage.getItem(U0))}catch{}Yl.hidden=!(Ee[n]&&n>0),document.body.classList.toggle("resuming",!Yl.hidden),Yl.hidden||(Yl.textContent=n===Ee.length-1?"\u56DE\u5230\u6536\u85CF":"\u7EE7\u7EED\u7B2C "+(n+1)+" \u5E55",Yl.onclick=()=>{fs&&!Mr&&(N0=n,$0())})}function h6(n,t){let e=n===4&&!bt&&!ye,i=e?N(3.76,4.07,t)*(1-N(4.68,5.13,t)):0;cg.style.opacity=i,lg.style.opacity=e?.81*X(mt*N(4.01,4.26,t))**2:0,ug(n===7&&!bt?t:0,!0),ks.hidden=!0}var _n=0,zn=0,gs=0,ho=0,Ys=1,_e=0,on=!1,Zs=0,pn=0,Mc=!0,Fe=!0,Ks=0,dn=!1,bt=null,u6=0,yr=0,q0="",F0=0,f6=0,jn=new Map,pg=[7.28,6.86,6.62,7.36,6.72,6.1,5.83,an-56],je=n=>go[n][0],Ni=n=>je(n)+pg[n],be=()=>Ee[Ks],Zu=St("#advance"),O0=St("#run"),mg=St("#previous"),Vm=St(".center"),uo=St("#tools"),oc=St("#toolsPanel"),no=St("#palm");function Xa(){oc.hidden=!0,uo.setAttribute("aria-expanded","false")}uo.onclick=()=>{oc.hidden=!oc.hidden,uo.setAttribute("aria-expanded",String(!oc.hidden))};uo.hidden=ye;oc.onclick=Xa;document.addEventListener("pointerdown",n=>{n.target.closest("#controls")||Xa()});document.addEventListener("keydown",n=>{n.key==="Escape"&&Xa()});St("#replay").onclick=Mg;no.onclick=()=>{rn&&!bt&&qf()};function gg(n,t,e){let i=new oa;return i.setFromCamera(new xt(t/zn*2-1,1-e/_n*2),Kt),i.intersectObject(n,!0).some(s=>{for(let r=s.object;r;r=r.parent)if(!r.visible)return!1;return!0})}var mi=1,Sa=1,xg=0,_g=0,yg=0,Fi=0,pf=0,Js=!1;function bc(n){return!ye&&n<7&&n===be()&&_e>=Ni(n)?pf:0}var mf=()=>Zt(yg,ps<0?0:ps?1:-1,mi),p1=(n,t)=>!bt&&t>=je(n)+({1:3.4,4:2.59,5:4.2,6:3}[n]??1/0),zf=n=>n<56?n:56+(n-56)*12.8/(an-56);function kf(n){let t=0;for(;t<7&&n>=go[t+1][0];)t++;return t}function Ya(){gs=ho=Zs=0,Ys=1}function d6(){Li=!1,Ks=0,dn=!1,bt=null,Gs=$n=vr=0,ps=-1,yr=0,q0="",Ya(),mv();let n=N0;N0=0,Bn.slice(0,n).forEach(t=>ui.add(t)),Za(n),be()===7&&(_e=an,on=!1),Sc()}function Za(n){Wa(),(Qe>=0||Xs)&&Ar(!1,!0),Li||dg(n),Xa(),mi=Sa=1,Fi=pf=0,Js=!1,rn=u1=!1,Ks=n,Ya(),jn.clear(),bt=null,yr=0,u6=0,f6=0,Q0=!ui.has(be()),bv(be()),_e=ye?Ni(be()):je(be()),on=!ye,pn=performance.now(),Fe=!0}function m1(n,t=!1){if(bt||mn||He.open)return!1;if(Li)return ag(),!1;if(rn&&n===1)return!1;let e=Ks+n;return e<0||e>=Ee.length?!1:ye?(n>0&&sf(be()),Za(e),!0):(bt={skip:n>0&&!ui.has(be()),to:e,from:Ks,old:_e,step:n,prior:on,held:t,p:0,returning:!1,kind:n===1?be():Ee[e]},t||P2(),on=!1,Zs=0,Fe=!0,!0)}function vg(){ye||mn||bt||He.open||_e>=an||rn||(_e>=Ni(be())?(Js=!Js,yr=0,pn=performance.now()):(on=!on,yr=0,pn=performance.now()),on||(dn=!1),ka(_e>=Ni(be())?Js:!on),Fe=!0)}function p6(n){let t=kf(n),e=n-je(t),i=[...go[t]];return t===0&&st.gear==="star"&&(i[2]="\u8FD8\u8BB0\u5F97\u7B2C\u4E00\u6B21\u6765\u5417\uFF1F",i[3]="\u6545\u4E8B\u4ECE\u7B2C\u4E00\u6B21\u63A8\u5F00\u8BAD\u7EC3\u9986\u7684\u95E8\u5F00\u59CB\u3002"),t===0&&e>=2.34&&(i[2]=e>=5.48?"\u8FD9\u4E00\u5E74\uFF0C\u5B58\u4E0B "+st.lessons+" \u8282\u79C1\u6559\u8BFE":"\u8FD9\u4E00\u5E74\uFF0C\u4F60\u4E3A\u81EA\u5DF1\u5B58\u4E0B\u4E86",st.gear==="star"&&e<5.48&&(i[2]="\u4ECE\u7B2C\u4E00\u8282\uFF0C\u5230\u4ECA\u5929"),i[3]=e>=5.48?st.days+" \u4E2A\u8BAD\u7EC3\u65E5\uFF0C\u90FD\u662F\u4F60\u4E3A\u81EA\u5DF1\u7559\u7684\u65F6\u95F4\u3002":""),t===1&&e>=2.8&&(i[2]=["\u6512\u4E0B\u7684\u529B\u91CF\uFF0C\u770B\u5F97\u89C1\u4E86","\u8170\u56F4\uFF0C\u4E5F\u6709\u4E86\u53D8\u5316","\u4ECE\u4F53\u6D4B\u770B\u8FD9\u4E00\u5E74\u7684\u53D8\u5316","\u4F53\u91CD\u53EA\u662F\u5176\u4E2D\u4E00\u4E2A\u6570\u5B57"][Gs],i[3]=["\u9AA8\u9ABC\u808C\u53D8\u5316","\u8170\u56F4\u53D8\u5316","\u4F53\u8102\u7387\u53D8\u5316","\u4F53\u91CD\u53D8\u5316"][Gs]+" \xB7 \u4E24\u6B21\u4F53\u6D4B\u5BF9\u6BD4"),t===2&&e>=2.55&&(i[2]="\u955C\u5B50\u91CC\u7684\u4F60\uFF0C\u6D3B\u529B\u51E0\u5C81\uFF1F",i[3]="\u8EAB\u4F53\u5E74\u9F84\u6765\u81EA\u4F53\u6D4B\u8BB0\u5F55\u3002"),t===2&&e<2.55&&(i[2]="\u65F6\u95F4\u5F80\u524D\u8D70\uFF0C\u8EAB\u4F53\u5462\uFF1F",i[3]="\u7167\u7167\u955C\u5B50\uFF0C\u770B\u770B\u575A\u6301\u5E26\u6765\u7684\u56DE\u62A5\u3002"),t===3&&e>=1.44&&(i[2]="\u6700\u540E\u51E0\u6B65\uFF0C\u63A8\u8FC7\u53BB\uFF01",i[3]=st.race+" "+st.station+" \xB7 \u96EA\u6A47\u63A8\u884C"),t===3&&e>=4.04&&(i[2]="\u5B8C\u8D5B\u7528\u65F6 "+st.clock,i[3]="\u5168\u5E74 "+st.races+" \u6B21\u4F53\u80FD\u6311\u6218\uFF0C\u8BB0\u4E0B"+st.station+"\u8FD9\u4E00\u523B\u3002"),t===4&&e<4.04&&(i[2]="\u8C01\u966A\u4F60\u6570\u5B8C\u6700\u540E\u4E00\u7EC4\uFF1F",i[3]="\u7EC3\u5230\u6700\u540E\uFF0C\u8FD8\u6709\u4EBA\u548C\u4F60\u4E00\u8D77\u6570\u3002"),t===4&&e>=4.04&&(i[2]="\u8FD9\u4E00\u638C\uFF0C\u9001\u7ED9\u8BAD\u7EC3\u642D\u5B50",i[3]=Bs[$n][1]===st.lessons?"\u6BCF\u4E00\u8282\uFF0C"+Bs[$n][0]+"\u6559\u7EC3\u90FD\u5728\u3002":"\u8FD9\u4E00\u638C\uFF0C\u9001\u7ED9\u966A\u4F60\u8BAD\u7EC3\u7684"+Bs[$n][0]+"\u6559\u7EC3\u3002"),rn&&t===4&&(i[2]=Bs[$n][1]===st.lessons?"\u8FD9 "+st.lessons+" \u8282\u8BFE\uFF0C\u90FD\u6709\u540C\u4E00\u4E2A\u4EBA":"\u8FD8\u6709\u4E00\u638C\uFF0C\u7B49\u4F60\u6765\u51FB",i[3]="\u8F7B\u89E6\u638C\u5FC3\uFF0C\u548C"+Bs[$n][0]+"\u6559\u7EC3\u4E00\u8D77\u5E86\u795D\u3002"),t===5&&e<2.5&&(i[2]="\u53BB\u8FC7\u7684\u8BAD\u7EC3\u9986\uFF0C\u4EAE\u8D77\u6765\u4E86",i[3]="\u4ECE\u7A97\u8FB9\u671B\u51FA\u53BB\uFF0C\u770B\u770B\u4ECA\u5E74\u7EC3\u8FC7\u7684\u5730\u65B9\u3002"),t===5&&ps>=0&&(i[2]=st.locations[ps].name+" \xB7 "+st.locations[ps].count+" \u5BB6\u95E8\u5E97",i[3]="\u4E0D\u540C\u7684\u57CE\u5E02\uFF0C\u6512\u8FDB\u540C\u4E00\u4EFD\u5065\u5EB7\u8D26\u5355\u3002"),t===6&&e>=2.06&&(i[2]=vr?"\u4E0B\u6B21\uFF0C\u4E00\u8D77\u7EC3\u70B9\u65B0\u7684":"\u70B9\u4EAE MOVE \u661F\u7403",i[3]=vr?"\u5E26\u4E0A\u642D\u5B50\uFF0C\u4E00\u8D77\u89E3\u9501\u4E0B\u4E00\u6B21\u7EFC\u5408\u8BAD\u7EC3\u3002":"\u4ECE "+st.firstLabel+"\u7684\u7B2C\u4E00\u6B21\uFF0C\u5230 "+st.groups+" \u573A\u7EFC\u5408\u8BAD\u7EC3\u56E2\u8BFE\u3002"),t===7&&(e<2.39?(i[1]="\u5065\u5EB7\u50A8\u84C4\u8D26\u6237",i[2]="\u6253\u5F00\u4F60\u7684\u5065\u5EB7\u50A8\u84C4\u7F50",i[3]=""):e<6.58?(i[1]="\u5E74\u5EA6\u7ED3\u5B58",i[2]="\u4E00\u7247\u4E00\u7247\uFF0C\u6258\u8D77\u8FD9\u4E00\u5E74",i[3]=Bn.length+" \u679A\u6760\u94C3\u7247\uFF0C\u62FC\u51FA\u4F60\u7684\u8BAD\u7EC3\u9986\u3002"):e<9.72?(i[1]="\u8BAD\u7EC3\u5E74\u5386",i[2]="\u4F60\u6765\u8FC7\u7684\u6BCF\u4E00\u5929",i[3]=st.days+" \u4E2A\u8BAD\u7EC3\u65E5\uFF0C\u90FD\u523B\u5728\u4E86\u8FD9\u91CC\u3002"):Qe>=0?(i[1]="\u6211\u7684\u8BAD\u7EC3\u523B\u5EA6",i[2]=Qe+1+" \u6708 \xB7 "+us[Qe].length+" \u4E2A\u8BAD\u7EC3\u65E5",i[3]="\u6CBF\u7740\u5E95\u5EA7\u8F6C\u4E00\u8F6C\uFF0C\u56DE\u5230\u6BCF\u4E00\u4E2A\u6708\u3002"):(i[1]="\u4F60\u7684\u5E74\u5EA6\u79F0\u53F7",i[2]=st.title,i[3]=st.ending)),i}function Mg(){bt||ye||mn||He.open||(pi?.hush(),Za(Ks),on=!0)}function bg(n){return n===1?V0.map(t=>t[0]):n===4&&Bs.length>1?Bs.map(t=>t[0]):n===5?[...st.locations.map(t=>t.name),"\u4E24\u5EA7\u57CE"]:n===6?["\u521D\u4F53\u9A8C","\u4E0B\u4E00\u7AD9"]:[]}function Sg(n,t){!p1(n,_e)||be()!==n||(yg=mf(),xg=Gs,_g=vr,wo(n===6?"film":n===5?"pin":"tap",.82),n===1&&(Gs=t),n===4&&($n=t),n===5&&(ps=t===2?-1:t),n===6&&(vr=t),mi=Sa=ye?1:0,Fe=!0)}function m6(n,t,e){let[,i,s,r]=p6(zf(n)),o=n-je(t),a=p1(t,n),c=String(Ee.indexOf(t)+1).padStart(2,"0")+" / "+String(Ee.length).padStart(2,"0")+" \xB7 "+i,l=St("h1"),h=St("#detail");St("#kicker").textContent!==c&&(St("#kicker").textContent=c);let u="",d="",p="";if(t===0&&(e*=N(.62,1.24,o)*(1-.96*X(mt*N(5.27,5.69,o)))),t===1&&o>=4.54){let[_,y,M]=V0[Gs];u=_+" ",d=y,p=" "+M}t===2&&o>=4.77&&(u="\u8EAB\u4F53\u5E74\u9F84 ",d=String(st.age),p=" \u5C81"),t===3&&o>=4.04&&(u="\u5B8C\u8D5B ",d=st.clock),t===4&&o>=4.04&&(u="\u4E00\u8D77\u7EC3\u4E86 ",d=String(Bs[$n][1]),p=" \u6B21"),t===7&&s===st.title&&(d=s);let g=d?u+d+p:s;if(l.textContent!==g)if(d){let _=document.createElement("b");_.textContent=d,l.replaceChildren(u,_,p)}else l.textContent=g;h.textContent!==r&&(h.textContent=r),l.style.opacity=bt&&bt.p>.5?N(.75,.96,bt.p):1,h.style.opacity=bt&&bt.p>.5?N(.81,1,bt.p):1,Vm.style.opacity=e,Vm.style.transform="translateY("+(1-e)*12+"px)";let x=t===7&&n>=an&&!bt,m=n>=Ni(t)&&!bt,f=bt?"travel":x?"end":m?"rest":on?"play":"pause",v=[t,f,Js,a,Qe>=0,rn,Li,dn,Gs,$n,ps,vr].join("-");if(q0!==v){q0=v,document.body.dataset.part=t,document.body.dataset.mode=f,mg.disabled=Li||Ks===0||!!bt,x||Ha(!1),St("#chain").hidden=Li,O0.hidden=rn||x,O0.textContent=m?Js?"\u7EE7\u7EED\u52A8\u6548":"\u6682\u505C\u52A8\u6548":on?"\u6682\u505C":"\u7EE7\u7EED",document.body.classList.toggle("frozen",!bt&&!mn&&(Js||f==="pause"&&!rn)),uo.textContent=dn?"\u8FDE\u64AD\u4E2D \xB7\xB7\xB7":"\u2022\u2022\u2022",uo.classList.toggle("active",dn),uo.setAttribute("aria-label",dn?"\u64AD\u653E\u83DC\u5355\uFF0C\u8FDE\u64AD\u4E2D":"\u64AD\u653E\u83DC\u5355"),(x||bt)&&Xa(),Qn.setAttribute("aria-label",x?"\u8F6C\u52A8\u624B\u529E\uFF0C\u70B9\u7EAA\u5FF5\u7269\u56DE\u770B":rn?"\u70B9\u51FB\u638C\u5FC3\u6216\u51FB\u638C\u6309\u94AE":"\u4E0A\u6ED1\u524D\u8FDB\uFF0C\u4E0B\u6ED1\u56DE\u770B\uFF0C\u83DC\u5355\u63A7\u5236\u64AD\u653E"),St("#chain").setAttribute("aria-pressed",String(dn)),St("#chain").textContent=dn?"\u8FDE\u64AD\u4E2D":"\u8FDE\u64AD";let _=!rn&&!Li;Zu.classList.toggle("cue",_);let y=rn?"\u51FB\u4E2A\u638C":Li?"\u8FD4\u56DE\u6536\u85CF":t===7?"\u67E5\u770B\u6536\u85CF":Ee[Ks+1]===7?"\u4E0A\u6ED1\u63ED\u6653":"\u4E0A\u6ED1\u7EE7\u7EED";Zu.setAttribute("aria-label",y),Zu.textContent=_?"":y,St("#hint").textContent=t===7?x?"\u65CB\u8F6C\u624B\u529E \xB7 \u70B9\u7269\u4EF6\u56DE\u770B":"":t===5?"\u57CE\u5E02\u4F4D\u7F6E\u4E3A\u793A\u610F":t===0&&m?"\u8F7B\u89E6\u50A8\u84C4\u7F50\uFF0C\u67E5\u770B\u6536\u85CF":"",St("#duoNow").hidden=!(t===4&&m),Bf.hidden=!x||Qe>=0,St("#choices").replaceChildren(...(a?bg(t):[]).map((M,w)=>{let E=document.createElement("button");return E.textContent=M,E.setAttribute("aria-pressed",String(w===(t===1?Gs:t===4?$n:t===5?ps<0?2:ps:vr))),E.onclick=()=>Sg(t,w),E})),St("#lastActions").hidden=!x||Qe>=0,St("#reading").hidden=x,St("#controls").hidden=x,St("#after").hidden=!x}}function wr(n){if(!(mn||bt||He.open)){if(rn&&n===1){qf();return}if(Qe>=0){Ar(!1);return}if(Li){ag();return}if(n===1&&be()===7){pi?.hush(),ka(!1),_e=an,dn=on=!1,Ya(),Fe=!0;return}if(n<0&&Ks===0){Cf();return}m1(n)}}St("#chain").onclick=()=>{bt||ye||(dn=!dn,yr=0,dn&&(Js=!1),rn&&qf(),dn&&(ka(!1),_e>=Ni(be())?wr(1):on=!0),Fe=!0)};mg.onclick=()=>wr(-1);O0.onclick=vg;Zu.onclick=()=>{bt||(rn?qf():wr(1))};St("#home").onclick=()=>{Ya(),Fe=!0};St("#again").onclick=()=>{dg(0),Cf()};St("#backStory").onclick=()=>wr(-1);St("#posterBtn").onclick=()=>a1(0);St("#duoNow").onclick=()=>a1(2);St("#calendarBtn").onclick=()=>a1(1);var g6=[[[0,.166,.56,.906,.372,.048,1.586,2.97],[.396,.255,.243,1.19,.69,.021,1.118,2.13],[.91,.15,.504,.98,.904,.036,2.32,4.05],[1.71,0,1.37,.65,1.033,-.038,2.854,5.2],[2.49,0,1.702,.665,.474,-.022,2.34,4.33],[3.28,0,2.38,.278,-.125,.003,4.416,8.23],[3.76,0,2.27,.162,-.098,.017,4.015,7.92],[5.39,0,2.282,.17,.098,.039,4.04,7.84],[6.33,0,2.39,.245,.033,.021,3.99,8.31],[7.28,0,2.36,.252,.018,.03,4.02,8.35]],[[0,-1.014,.529,.83,-.54,-.035,1.56,2.74],[.72,-1.206,1.395,1.037,-.654,.041,2.34,4.27],[1.35,-1.043,1.505,.884,-.52,-.04,2.6,4.74],[2.18,-.984,1.491,.954,-.366,.015,2.611,4.76],[2.72,-.648,1.45,.674,-.16,.019,3.02,5.32],[3.47,.005,1.485,.496,-.058,.038,4.23,6.77],[4.41,.031,1.49,.49,.054,.025,4.179,6.58],[6.86,.025,1.49,.49,.042,.03,4.153,6.61]],[[0,-.47,1.83,-.71,.62,.033,2.66,4.68],[1.29,-.29,1.55,-.56,.542,.049,3.38,5.9],[2.44,-.286,1.76,-.72,.519,.026,3.04,5.54],[3.69,.86,1.92,.04,.204,.026,2.41,4.31],[4.46,.89,1.91,.041,.19,.02,2.47,4.31],[6.62,.08,1.58,-.22,.392,.065,4.29,6.91]],[[0,0,.521,-3.72,1.668,.089,1.927,3.26],[.832,0,1.13,-2.98,1.479,.047,3.324,5.45],[2.46,0,1.183,-1.79,1.551,.042,3.459,5.866],[3.51,0,1.229,-.437,1.753,.082,3.818,6.31],[3.52,0,1.242,.053,.323,-.033,3.21,5.73],[4.36,0,1.629,.72,.161,.009,3.89,6.69],[5.61,0,2.11,.97,.031,.028,4.68,8.32],[7.36,0,1.93,.85,-.163,.016,4.86,8.13]],[[0,.99,1.99,.59,.386,.018,2.02,3.76],[1.56,.32,1.79,.643,.27,.028,3.74,6.36],[2.63,0,1.75,.71,.051,.017,4.17,6.48],[3.52,.015,2.04,.836,-.155,-.02,2.74,4.58],[4.04,0,1.98,.861,-.044,.015,3.148,5.32],[4.68,0,1.98,.861,-.044,.015,3.148,5.32],[5.25,0,1.77,.68,.086,.014,3.85,6.67],[6.72,.001,1.62,.62,.016,.056,4.05,6.55]],[[0,-.61,1.864,3.953,.92,.025,2.77,4.74],[1.51,-.43,1.997,1.64,.384,.013,3.51,5.72],[2.3,.143,2.133,-2.86,.064,.03,2.53,4.2],[3.46,0,1.51,-13.31,.024,.19,3.44,6.25],[4.78,0,1.29,-16.91,-.227,.576,5.53,8.79],[6.1,0,1.26,-16.91,.193,.359,5.09,8.11]],[[0,-.524,1.77,.72,.714,-.108,2.48,4.35],[1.43,-.18,2.86,.83,.416,-.202,3.97,7.21],[2.58,0,4.138,1.56,.244,-.155,5.44,9.88],[4.03,0,5.932,2.17,-.24,-.068,4.03,6.77],[5.83,.015,5.57,2.17,.036,.069,5.28,8.35]],[[0,0,1.782,.283,-.089,.099,4.735,8.01],[1.45,0,1.557,.465,.139,.398,6.11,9.515],[2.85,0,1.521,.479,.025,.204,7.903,11.49],[4.17,0,.936,.218,-.154,.141,7.48,11.26],[5.839,0,.342,.323,-.066,.048,6.284,9.017],[6.583,0,.55,.265,.085,.154,5.747,8.852],[8.421,0,.485,.038,.645,1.347,6.24,8.625],[9.806,0,1.163,.09,.391,.643,6.388,9.029],[11.73,0,1.627,.084,-.076,.252,6.376,9.826],[12.8,0,1.708,.067,-.026,.19,6.295,9.853]]];function x6(n){let t=kf(n),e=n-je(t),i=g6[t],s=0;for(;s<i.length-2&&i[s+1][0]<e;)s++;let r=i[s],o=i[s+1],a=es((e-r[0])/(o[0]-r[0])),c=r.map((l,h)=>{let u=o[h],d=i[Jt(s-1,0)][h],p=i[ae(i.length-1,s+2)][h];if(t===3&&s===3)return l;let g=(l-d)*(u-l)>0?.375*(u-d):0,x=(u-l)*(p-u)>0?.375*(p-l):0;return Zt(l,u,a*a*(3-2*a))+g*a*(1-a)*(1-a)-x*a*a*(1-a)});if(t===3&&e<3.52&&(c[3]=dc(e)-Zt(1.543,.853,N(.2,1.08,e))),t===0&&Q0&&!ye&&(c[1]+=.48*N(5.64,6.28,e)*(1-N(6.93,7.28,e))),t===5&&e>=4.2){let l=mf(),h=nn(l);c[1]=Zt(c[1],Math.sign(l)*1.07,h),c[6]=Zt(c[6],3.63,h),c[7]=Zt(c[7],6.33,h)}if(bt&&bt.p<.5&&(c[6]*=1-.07*N(0,.25,bt.p),c[7]*=1-.07*N(0,.25,bt.p)),bt&&bt.p<.5&&bt.step===1&&e>2.6){let l=.52*N(0,.47,bt.p),[h,u,d]=[[0,2.76,.3],[.959,1.58,.411],[.97,1.91,.08],[.04,2.11,1.31],[0,1.99,.85],[0,2.13,-16.91],[0,5.807,2.21]][bt.kind];c[1]=Zt(c[1],h,.857*l),c[2]=Zt(c[2],u,.864*l),c[3]=Zt(c[3],d,.89*l),c[6]*=1-.594*l,c[7]*=1-.594*l}return c}function Ja(){zn=innerWidth,_n=innerHeight,ce.setPixelRatio(ae(devicePixelRatio,2.5,Di(218e4/(zn*_n)))),ce.setSize(zn,_n,!1),Kt.aspect=zn/_n,Kt.updateProjectionMatrix(),Mc=!1}function g1(n){let[,t,e,i,s,r,o,a]=x6(n);Kt.layers.set(0),Kt.fov=33;let c=Jt(a*(_n<620?1.167:1),o/Kt.aspect),l=N(0,1,Xs),h=Pt(t,Zt(e+.014*c,.94,l),i),u=s+gs+l*Math.atan2(X(yo-s-gs),qt(yo-s-gs)),d=Zt(Jt(-.335,ae(1.37,r+ho)),1.202,l),p=Zt(c/Ys,Jt(6.58/Kt.aspect,9.5),l)/(2*Math.tan(Kt.fov*mt/360));Kt.position.copy(h).addScaledVector(Pt(X(u)*qt(d),X(d),qt(u)*qt(d)),p),Kt.lookAt(h),Kt.updateProjectionMatrix()}function Vf(n){let t=kf(n),e=n-go[t][0],i=t===4&&e>4.32?4.32+Jt(0,e-4.78)*(6.72-4.32)/(6.72-4.78):e,s=t===1?ae(4,Jt(0,i-.72)):t===4?ae(7.19,3.98+.444*ae(i,2.59)+.897*Jt(0,i-2.59)):t===7?ae(15,7.78+i*.626):.16,r=t===1?i:t===4||t===7?s:n,o=bc(t),a=n+o+.53*(t===7||t===4?Fi:0),c=N(3.65,5.82,s)*(1-N(7.34,10.23,s))+.39*N(11.6,13.7,s),l=N(6.21,7.4,s),h=N(5.42,6.53,s)*(1-N(7.23,8.81,s))+N(11.49,13.34,s),u=t===1?.05+.91*Z2(i,o):.05+.91*N(.22,1.81,s)*(1-N(2.2,3.56,s));$y(t,i,n),yv(i,t===7),t===7&&Xs>0&&(Ie.position.y+=10.2*N(0,.83,Xs),Xs>.82&&(Ie.visible=!1));let d=Ov(t,i);d&&(d.rest=o),We.pose(r,h,l,c+.16*l,u,t!==1&&t!==4&&t!==7,!1,0,d),st.trainers[$n]?ds.dress(st.trainers[$n]):ds.root.visible=!1;let p=t===4?Fv(i):null;p&&(p.rest=o),ds.pose(r,h,l,c+.2*l,u,!1,!1,0,p),t===2&&Iv(),pr.position.set(0,2.267,.866),pr.visible=h>.86,pr.scale.setScalar(.01+.99*N(.87,1,h)+.12*X(r*6+o*2));let g=N(6.435,8.721,i);if(pr.visible=pr.visible&&(t===4||t===7),t===4&&pr.scale.multiplyScalar(1+.35*X(mt*N(3.89,4.27,i))),Qi.visible)for(let m=0;m<Ki.length;m++){let f=g>=m/Ki.length;Ki[m].visible=f,f&&(Ki[m].scale.y=1+2*(1-N(0,.14,g-m/Ki.length)))}a6(g);let x=N(6.35,6.66,s)*(1-N(6.72,7.52,s));for(let m of w0){let f=m.a+a*.19;if(x>0&&m.i<28){let v=N(6.35,7.5,s);m.sp.position.set(qt(f)*v*m.r*.53,2.022+X(f)*v*1.07,.866+v*qt(f*3)),m.sp.scale.setScalar(m.s*x*.52)}else m.sp.position.set(m.r*qt(f),m.y+.118*X(2*f+a),m.r*X(f)),m.sp.scale.setScalar(m.s*(.59+.43*X(a*2.6+m.i*2.14))*N(.45,3,n)*(t===1&&i<2?.15:1))}}function Sc(){Mc&&Ja();let n=_e,t=1,e=0;if(bt){if(e=bt.p,e>=.5){let a=Ee[bt.to];n=je(a)+.28*N(.5,1,e)}t=e<.5?1-N(0,.25,e):N(.72,.93,e)}let i=kf(n),s=zf(n);if(Vf(s),g1(s),Kt.updateMatrixWorld(),h6(i,s-je(i)),no.hidden=!(rn&&!bt&&i===4),!no.hidden){let a=ds.limbs.find(c=>c.side===-1).hand.localToWorld(Pt(0,.07,0)).project(Kt);no.style.left=(a.x+1)*zn/2+"px",no.style.top=(1-a.y)*_n/2+"px",no.style.transform="translate(-50%,-50%) scale("+(1+.085*X(Fi*3.8))+")"}ov(e),m6(n,i,t);let r=N(6.32,7.1,s-je(7))*(1-N(9.36,10.17,s-je(7)));document.body.style.setProperty("--veil",i===7?1-N(.837,2.16,s-je(7))+.827*r:1);let o=St("#vault");o.style.opacity=i===7?String(N(.47,1.92,s-je(7))*(1-N(6.34,8.72,s-je(7)))):"0",ce.render(tn,Kt),R2(i,n),bt&&av(bt.kind,bt.step===1?e:1-e,e)}function wg(){let[n,t]=Array.from(jn.values());return Math.hypot(n.x-t.x,n.y-t.y)}Qn.onpointerdown=n=>{mn||He.open||bt||(Qn.setPointerCapture(n.pointerId),jn.set(n.pointerId,{x:n.clientX,y:n.clientY,x0:n.clientX,y0:n.clientY,mode:"",at:performance.now()}),Zs=0,l6(n),jn.size>=2&&(F0=wg(),jn.forEach(t=>t.mode="pinch")))};Qn.onpointermove=n=>{let t=jn.get(n.pointerId);if(!t)return;let e=n.clientX-t.x,i=n.clientY-t.y,s=n.clientX-t.x0,r=n.clientY-t.y0;if(t.x=n.clientX,t.y=n.clientY,t.mode!=="still"){if(nn(s)+nn(r)>7&&Wa(),Qe>=0){t.mode="month",nn(e)>0&&(t.dial=(t.dial??yo)-e*.009,d1((Math.round(-t.dial*12/se-.5)%12+12)%12));return}if(jn.size>1){if(_e===an){let o=wg();Ys=ae(2.12,Jt(.8,Ys*o/Jt(1,F0))),F0=o,Fe=!0}return}t.mode!=="pinch"&&(!t.mode&&Math.hypot(s,r)>8&&(nn(r)>nn(s)*1.16&&_e<an?(t.mode="swipe",t.dir=r<0?1:-1,!Li&&(!rn||t.dir<0)&&!ye&&!(be()===7&&t.dir===1)&&m1(t.dir,!0)):t.mode="spin"),t.mode==="swipe"&&bt?.held&&(bt.p=ae(.84,Jt(0,-r*t.dir/Jt(134,_n*.49))),Fe=!0),t.mode==="spin"&&_e===an&&(gs-=e*.008,ho=ae(.96,Jt(-.15,ho+i*.006)),Zs=Jt(-.039,ae(.039,-e*.003)),Fe=!0))}};function Tg(n,t=!1){let e=jn.get(n.pointerId);if(!e||(jn.delete(n.pointerId),Wa(),e.mode==="still"||e.mode==="month"))return;let i=e.x-e.x0,s=e.y-e.y0;if(bt?.held){bt.held=!1,bt.returning=t||-s*e.dir<ae(62,Jt(27,(performance.now()-e.at)*.213)),bt.returning||P2(),Fe=!0;return}if(!(t||e.mode==="pinch")){if(e.mode==="swipe"&&nn(s)>34){wr(e.dir);return}if(e.mode==="spin"&&nn(i)>44&&_e<an){let r=be(),o=bg(r).length;if(o&&p1(r,_e)){let a=Array.from(St("#choices").children).findIndex(c=>c.getAttribute("aria-pressed")==="true");Sg(r,(a+o+(i<0?1:-1))%o)}return}if(!bt&&!e.mode&&_e===an){jv(e.x,e.y);return}if(!e.mode&&_e<an&&!bt){let r=be()===2?yn.age:be()===3?yn.sled:null;r&&gg(r,e.x,e.y)&&Mg()}}}Qn.onpointerup=n=>Tg(n);Qn.onpointercancel=n=>Tg(n,!0);Qn.ondblclick=()=>{_e===an&&(Ya(),Fe=!0)};var Gm=-1500;Qn.onwheel=n=>{mn||He.open||n.ctrlKey||(n.preventDefault(),_e===an?(Ys=Jt(.8,ae(2.12,Ys*Math.exp(-n.deltaY*.0013))),Fe=!0):nn(n.deltaY)>12&&performance.now()-Gm>780&&(Gm=performance.now(),wr(n.deltaY>0?1:-1)))};window.addEventListener("keydown",n=>{if(!mc.hidden){n.key==="Escape"&&Of(!1);return}if(Qe>=0){n.key==="Escape"&&Ar(!1);return}He.open||n.altKey||n.ctrlKey||n.metaKey||mn||(n.code==="Space"&&n.target.tagName!=="BUTTON"&&(n.preventDefault(),vg()),["ArrowDown","ArrowRight","PageDown"].includes(n.key)&&wr(1),["ArrowUp","ArrowLeft","PageUp"].includes(n.key)&&wr(-1),n.key==="Home"&&Cf())});document.addEventListener("visibilitychange",()=>{pn=performance.now(),Fe=!0});window.onresize=()=>Mc=Fe=!0;function _6(n){if(o6(n),!bt&&Sa<1&&(Sa=ae(1,Sa+n/.39),mi=N(0,1,Sa),Fe=!0),!bt&&!ye&&!Js&&(rn||_e>=Ni(be()))){let t=rn||_e===an,e=t?Fi:pf;t?Fi+=n:pf+=n,Math.floor(e*24)!==Math.floor((e+n)*24)&&(Fe=!0)}if(bt){if(bt.held)return;if(bt.p+=ae(n,.085)*(bt.returning?-3.3:1.58),bt.p<=0)on=bt.prior,bt=null;else if(bt.p>=1){let t=bt.to;bt.step>0&&sf(be()),Za(t),_e=je(be())+.28,Um(0,.28)}Fe=!0;return}if(!jn.size&&nn(Zs)>21e-5&&(gs+=Zs,Zs*=.874,Fe=!0),on){let t=_e-je(be());_e=ae(_e+n,Ni(be())),be()===4&&!dn&&!ye&&_e>=je(4)+2.59&&!u1&&_e-n<=je(4)+2.59&&(_e=je(4)+2.59,rn=!0,on=!1),Um(t,_e-je(be())),_e>=Ni(be())&&(on=!1,yr=0,be()===7&&(dn=!1)),Fe=!0}else dn&&_e>=Ni(be())&&be()!==7&&!jn.size&&(yr+=n,yr>=1.08&&m1(1))}function Eg(n){if(window.failed||(requestAnimationFrame(Eg),df||!mc.hidden||za||document.hidden||He.open))return;if(mn){iv(n);return}let t=Jt(0,ae(.25,(n-pn)/1e3));pn=n,_6(t),(Fe||Mc)&&(Sc(),Fe=!1)}kn.scale.set(1.015,1,1.015);Qi.scale.set(1,1,1);ti.scale.set(.96,1,1);xs.scale.set(.94,1,.92);function y6(){try{ce.setScissor(0,0,3,3),ce.setScissorTest(!0),Ua.add(We.root);for(let n of[0,.2,3.91,6.33])Vf(n),g1(n),ce.render(tn,Kt),R2(0,n,!0)}finally{ce.setScissorTest(!1),ce.clear(),_a.hidden=!0,Cf(),pn=performance.now()}}Uy(0);Ja();y6();requestAnimationFrame(Eg);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
