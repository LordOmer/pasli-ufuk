import{Fn as e,H as t,T as n,Xn as r,ct as i,gr as a,kn as o,lt as s,qt as c,rr as l,w as u,wn as d}from"./three.core-DrUcC0MO.js";import{l as f,u as p}from"./index-ChlNhQU6.js";import{t as m}from"./dunya-CFFtxGtl.js";import{n as h,t as g}from"./cuval_bezi_renk-DRjPJmpU.js";import{n as _,t as v}from"./pasli_levha_renk-DIF5EOvw.js";import{t as y}from"./gemi_levhasi_renk-DPqyprO9.js";var b=[1,0,-1,0,0,1,0,-1,.7071,.7071,-.7071,.7071,.7071,-.7071,-.7071,-.7071];function x(e,t,n){let r=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,1274126177);return r=Math.imul(r^r>>>13,1274126177),(r^r>>>16)>>>0}var S=(e,t,n=0)=>x(e|0,t|0,n)/4294967296;function C(e,t,n=0){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*a*(a*(a*6-15)+10),c=o*o*o*(o*(o*6-15)+10),l=(x(r,i,n)&7)*2,u=(x(r+1,i,n)&7)*2,d=(x(r,i+1,n)&7)*2,f=(x(r+1,i+1,n)&7)*2,p=b[l]*a+b[l+1]*o,m=b[u]*(a-1)+b[u+1]*o,h=b[d]*a+b[d+1]*(o-1),g=b[f]*(a-1)+b[f+1]*(o-1),_=p+s*(m-p);return(_+c*(h+s*(g-h)-_))*1.55}function ee(e,t,n,r=0){let i=0,a=.5,o=0;for(let s=0;s<n;s++)i+=a*C(e,t,r+s*17),o+=a,a*=.5,e=e*2.03+11.3,t=t*2.03-7.1;return i/o}var te=new URL(`ahsap_gri_arm-LdXagUII.webp`,import.meta.url).href,ne=new URL(`ahsap_gri_normal-Cifqz8l1.webp`,import.meta.url).href,re=new URL(`ahsap_gri_renk-B4gdyQqi.webp`,import.meta.url).href,ie=new URL(`ahsap_kahve_arm-Dml451Mo.webp`,import.meta.url).href,w=new URL(`ahsap_kahve_normal-DSnnSju_.webp`,import.meta.url).href,T=new URL(`ahsap_kahve_renk-CwWH1Hjy.webp`,import.meta.url).href,E=new URL(`cakilli_kum_arm-f1wvIbmB.webp`,import.meta.url).href,D=new URL(`cakilli_kum_normal-CtMR1aS9.webp`,import.meta.url).href,ae=new URL(`cakilli_kum_renk-CeRqwdRK.webp`,import.meta.url).href,oe=new URL(`cuval_bezi_arm-CRAUIdnL.webp`,import.meta.url).href,se=new URL(`gemi_levhasi_normal-DkdkMQd1.webp`,import.meta.url).href,ce=new URL(`kaya_duvar_arm-CDH4TWBa.webp`,import.meta.url).href,O=new URL(`kaya_duvar_normal-DyVc5Klw.webp`,import.meta.url).href,k=new URL(`kaya_duvar_renk-vWV4A3R7.webp`,import.meta.url).href,A=new URL(`kumtasi_arm-DcRYnEs_.webp`,import.meta.url).href,j=new URL(`kumtasi_normal-BNKG9EqM.webp`,import.meta.url).href,M=new URL(`kumtasi_renk-Cv-qWAmO.webp`,import.meta.url).href,N=new URL(`metal_zemin_arm-CSzc7vyM.webp`,import.meta.url).href,P=new URL(`metal_zemin_normal-FJKYTkfL.webp`,import.meta.url).href,F=new URL(`metal_zemin_renk-B2u4hpJ2.webp`,import.meta.url).href,I=new URL(`oluklu_sac_arm-BPHaKZ6r.webp`,import.meta.url).href,L=new URL(`oluklu_sac_normal-Bc9fiRf4.webp`,import.meta.url).href,R=new URL(`oluklu_sac_renk-DJJtBkb2.webp`,import.meta.url).href,z=new URL(`pasli_levha_arm-wREDJAZG.webp`,import.meta.url).href,B=new URL(`pasli_levha_normal-CJYJAcVq.webp`,import.meta.url).href,V=Object.assign({"../../assets/textures/ahsap_gri_arm.webp":te,"../../assets/textures/ahsap_gri_normal.webp":ne,"../../assets/textures/ahsap_gri_renk.webp":re,"../../assets/textures/ahsap_kahve_arm.webp":ie,"../../assets/textures/ahsap_kahve_normal.webp":w,"../../assets/textures/ahsap_kahve_renk.webp":T,"../../assets/textures/cakilli_kum_arm.webp":E,"../../assets/textures/cakilli_kum_normal.webp":D,"../../assets/textures/cakilli_kum_renk.webp":ae,"../../assets/textures/cuval_bezi_arm.webp":oe,"../../assets/textures/cuval_bezi_normal.webp":h,"../../assets/textures/cuval_bezi_renk.webp":g,"../../assets/textures/gemi_levhasi_arm.webp":_,"../../assets/textures/gemi_levhasi_normal.webp":se,"../../assets/textures/gemi_levhasi_renk.webp":y,"../../assets/textures/kaya_duvar_arm.webp":ce,"../../assets/textures/kaya_duvar_normal.webp":O,"../../assets/textures/kaya_duvar_renk.webp":k,"../../assets/textures/kumtasi_arm.webp":A,"../../assets/textures/kumtasi_normal.webp":j,"../../assets/textures/kumtasi_renk.webp":M,"../../assets/textures/metal_zemin_arm.webp":N,"../../assets/textures/metal_zemin_normal.webp":P,"../../assets/textures/metal_zemin_renk.webp":F,"../../assets/textures/oluklu_sac_arm.webp":I,"../../assets/textures/oluklu_sac_normal.webp":L,"../../assets/textures/oluklu_sac_renk.webp":R,"../../assets/textures/pasli_levha_arm.webp":z,"../../assets/textures/pasli_levha_normal.webp":B,"../../assets/textures/pasli_levha_renk.webp":v}),H=new r,U=new Map,W=[];function le(t){let n=U.get(t);if(!n){let r=n=>{let r=V[`../../assets/textures/${t}_${n}.webp`];if(!r)throw Error(`doku yok: ${t}_${n}`);let i=()=>void 0;W.push(new Promise(e=>{i=e}));let a=H.load(r,()=>i(),void 0,()=>{console.warn(`doku yüklenemedi: ${t}_${n}`),i()});return a.wrapS=a.wrapT=o,a.anisotropy=n===`renk`?8:4,n===`renk`&&(a.colorSpace=e),a};U.set(t,n={renk:r(`renk`),normal:r(`normal`),arm:r(`arm`)})}return n}var ue=async()=>{await Promise.all(W),W.length=0},G=new Float32Array(56),K=m.boyut+2*m.kenarPayi,q=Math.round(K/m.hucre)+1,J=new a(q,q,{type:t,format:d,minFilter:i,magFilter:i,depthBuffer:!1,generateMipmaps:!1});J.texture.clone=()=>J.texture;var Y=null;function de(){if(Y)return Y;let e=new Uint8Array(1048576),t=(e,t)=>{let n=new Float32Array(e*e);for(let r=0;r<n.length;r++)n[r]=S(r%e,Math.floor(r/e),t);return n},n=(e,n,r,i)=>{let a=new Float32Array(262144),o=.5,s=0;for(let c=0;c<n;c++,o*=.52){let n=e<<c,l=t(n,r+c),u=n/512;s+=o;for(let e=0;e<512;e++){let t=e*u,r=Math.floor(t),s=t-r,c=s*s*s*(s*(s*6-15)+10),d=r*n,f=(r+1)%n*n;for(let t=0;t<512;t++){let r=t*u,s=Math.floor(r),p=r-s,m=p*p*p*(p*(p*6-15)+10),h=(s+1)%n,g=l[d+s],_=l[d+h],v=l[f+s],y=l[f+h],b=g+(_-g)*m+(v+(y-v)*m-g-(_-g)*m)*c;i&&(b=1-Math.abs(b*2-1)),a[t+e*512]+=o*b}}}let c=1/0,l=-1/0;for(let e of a)c=Math.min(c,e),l=Math.max(l,e);for(let e=0;e<a.length;e++)a[e]=(a[e]-c)/(l-c);return a},r=n(4,6,101,!1),a=n(4,6,202,!1),d=n(4,6,303,!0);for(let t=0;t<262144;t++)e[t*4]=r[t]*255,e[t*4+1]=a[t]*255,e[t*4+2]=d[t]*255,e[t*4+3]=S(t%512,Math.floor(t/512),404)*255;return Y=new u(e,512,512,c,l),Y.wrapS=Y.wrapT=o,Y.minFilter=s,Y.magFilter=i,Y.generateMipmaps=!0,Y.anisotropy=4,Y.needsUpdate=!0,Y.clone=()=>Y,Y}var X=null;function fe(){if(X)return X;let e=new Uint16Array(65536),r=(e,t,n)=>{let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=(r,i)=>{let a=S((r%8+8)%8,(i%8+8)%8,n)*Math.PI*2;return Math.cos(a)*(e-r)+Math.sin(a)*(t-i)},c=a*a*a*(a*(a*6-15)+10),l=o*o*o*(o*(o*6-15)+10),u=s(r,i)+c*(s(r+1,i)-s(r,i));return(u+l*(s(r,i+1)+c*(s(r+1,i+1)-s(r,i+1))-u))*1.5};for(let t=0;t<128;t++)for(let i=0;i<128;i++)for(let a=0;a<4;a++)e[(i+t*128)*4+a]=n.toHalfFloat(r(i/128*8,t/128*8,501+a));return X=new u(e,128,128,c,t),X.wrapS=X.wrapT=o,X.minFilter=X.magFilter=i,X.needsUpdate=!0,X.clone=()=>X,X}var Z=`
#ifndef ORTAK_VAR
#define ORTAK_VAR
uniform vec4 uOrtam[14];
uniform sampler2D uAraziGolge[1];
#define oGunes uOrtam[0].xyz
#define oGunduz uOrtam[0].w
#define oAnaYon uOrtam[1].xyz
#define oZaman uOrtam[1].w
#define oUfuk uOrtam[2].rgb
#define oSisTaban uOrtam[2].w
#define oGunesUfku uOrtam[3].rgb
#define oSisYer uOrtam[3].w
#define oOrta uOrtam[4].rgb
#define oSisOlcek uOrtam[4].w
#define oTepe uOrtam[5].rgb
#define oSisY uOrtam[5].w
#define oHale uOrtam[6].rgb
#define oGece uOrtam[6].w
#define oAnaRenk uOrtam[7].rgb
#define oGolgeVar uOrtam[7].w
#define oCevre uOrtam[8].rgb
#define oRuzgar uOrtam[9].xy
// 0: açık hava, 1: kum fırtınasının içi
#define oFirtina uOrtam[9].z
#define oDolgu uOrtam[13].rgb
#define oGezegenYon uOrtam[10].xyz
#define oGezegenYaricap uOrtam[10].w

// Gezegen, bulut ve güneş diski olmadan göğün rengi. d birim vektör. Sis de bunu kullanır: ufukta dikiş olmaz.
vec3 gokTaban( vec3 d ) {
  float y = max( d.y, 0.0 );
  vec3 r = mix( oUfuk, oOrta, 1.0 - exp( - y * 4.2 ) );
  r = mix( r, oTepe, smoothstep( 0.12, 0.95, y ) );
  float c = dot( d, oGunes ), yan = c * 0.5 + 0.5;
  r = mix( r, oGunesUfku, pow( yan, 5.0 ) * exp( - y * 5.0 ) * 0.62 );
  r += oHale * ( 0.34 * pow( yan, 22.0 ) + 0.05 * pow( yan, 3.0 ) );
  return r;
}
// Gölgedeki yüzeye vuran gök ışığı: tepeden mor-mavi, güneşin battığı ufuktan daha güçlü. Dalgacıklar gölgede de okunur.
vec3 dolguIsigi( vec3 n ) {
  vec2 g = oGunes.xz / max( length( oGunes.xz ), 1e-3 ); float y = max( dot( n, vec3( g.x * 0.8, 0.6, g.y * 0.8 ) ), 0.0 );
  return oDolgu * ( 0.30 + 0.30 * n.y ) + mix( oDolgu, oGunesUfku, 0.30 ) * 1.25 * y * y;
}
// rgb: sisin rengi, a: miktarı. v: kameradan noktaya vektör.
vec4 sisHesapla( vec3 v, float kamY ) {
  float u = length( v ); vec3 d = v / max( u, 1e-4 );
  float h = max( kamY - oSisY, -20.0 ) * oSisOlcek, dy = clamp( v.y * oSisOlcek, -6.0, 12.0 );
  float yol = exp( - h ) * ( abs( dy ) > 1e-3 ? ( 1.0 - exp( - dy ) ) / dy : 1.0 );
  float m = 1.0 - exp( - u * ( oSisTaban + oSisYer * yol ) );
  return vec4( gokTaban( normalize( vec3( d.x, max( d.y, 0.0 ) + 0.012, d.z ) ) ), m );
}
vec3 sisUygula( vec3 renk, vec3 v ) { vec4 s = sisHesapla( v, cameraPosition.y ); return mix( renk, s.rgb, s.a ); }
// 1: güneş görüyor, 0: bir kumulun ya da kayalığın gölgesinde.
float araziGolgesi( vec3 p ) {
  if ( oGolgeVar < 0.5 ) return 1.0;
  vec2 uv = ( p.zx + ${(K/2).toFixed(1)} ) / ${m.hucre.toFixed(1)} + 0.5; uv /= ${q.toFixed(1)};
  if ( uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0 ) return 1.0;
  vec2 g = texture2D( uAraziGolge[0], uv ).rg;
  float w = 0.16 + g.g * 0.02;
  return smoothstep( - w * 0.6, w, p.y - g.r );
}
#endif
`,Q=()=>({uOrtam:{value:G},uAraziGolge:{value:[J.texture]}}),$=!1;function pe(){if($)return;$=!0;let e=f;e.fog_pars_vertex=`#ifdef USE_FOG
 varying vec3 vSisYolu;
#endif`,e.fog_vertex=`#ifdef USE_FOG
 vSisYolu = ( vec4( mvPosition.xyz, 0.0 ) * viewMatrix ).xyz;
#endif`,e.fog_pars_fragment=`#ifdef USE_FOG\n varying vec3 vSisYolu;\n${Z}\n#endif`,e.fog_fragment=`#ifdef USE_FOG
 gl_FragColor.rgb = sisUygula( gl_FragColor.rgb, vSisYolu );
#endif`,e.lights_pars_begin=Z+e.lights_pars_begin;let t=e.lights_fragment_begin.replace(/(getPointLightInfo\([^;]*;[\s\S]*?)RE_Direct\(/,`$1if ( directLight.visible ) RE_Direct(`);if(t=t.replace(`getSunLightInfo( sunLight, directLight );`,`getSunLightInfo( sunLight, directLight );
		directLight.color *= araziGolgesi( ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz );`),t.split(`araziGolgesi`).length!==2||!t.includes(`if ( directLight.visible ) RE_Direct(`))throw Error(`Three.js ışık parçası beklenenden farklı: ortak.ts güncellenmeli`);if(t=t.replace(`vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );`,`vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	irradiance += dolguIsigi( transformNormalByInverseViewMatrix( geometryNormal, viewMatrix ) );`),!t.includes(`dolguIsigi`))throw Error(`Three.js çevre ışığı parçası beklenenden farklı: ortak.ts güncellenmeli`);e.lights_fragment_begin=t;for(let e of Object.values(p))Object.assign(e.uniforms,Q())}export{J as a,Q as c,C as d,ee as f,fe as i,le as l,Z as n,de as o,S as p,G as r,pe as s,q as t,ue as u};