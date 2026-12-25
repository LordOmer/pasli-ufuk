import{Tt as e,fr as t,g as n,pr as r}from"./three.core-DrUcC0MO.js";import{l as i,o as a,p as o,s}from"./ortak-CW_SmTtg.js";var c=`
varying vec3 vYerel, vYerelN; varying vec2 vUst;
uniform vec4 uKaydir;`,l=`
#ifdef USE_INSTANCING
  mat4 mY = modelMatrix * instanceMatrix;
#else
  mat4 mY = modelMatrix;
#endif
#ifdef DUNYA_UZAYI
  vYerel = ( mY * vec4( position, 1.0 ) ).xyz; vYerelN = normalize( mat3( mY ) * normal );
#else
  vYerel = position * vec3( length( mY[ 0 ].xyz ), length( mY[ 1 ].xyz ), length( mY[ 2 ].xyz ) ) + uKaydir.xyz; vYerelN = normal;
  #ifdef USE_INSTANCING
    vYerel += fract( mY[ 3 ].zxy * 0.137 ) * 7.0;
  #endif
#endif
vUst = vec2( normalize( mat3( mY ) * normal ).y, position.y * length( mY[ 1 ].xyz ) );
`,u=`
varying vec3 vYerel, vYerelN; varying vec2 vUst;
uniform sampler2D uRenkD, uNormalD, uArmD, uPasD, uGurultu;
uniform vec3 uBoya; uniform vec4 uAyar; // boya gücü, pas, toz, metal çarpanı
uniform vec4 uYuzey; // 1/ölçek, pürüz çarpanı, normal gücü, parlaklık
vec3 yRenk; float yPuruz, yMetal, yOrtu; vec3 yNormal; vec2 yUv, yDx, yDy;
vec3 cerceve( vec3 N, vec2 dx, vec2 dy, vec3 n ) {
  vec3 q0 = dFdx( - vViewPosition ), q1 = dFdy( - vViewPosition ), q1p = cross( q1, N ), q0p = cross( N, q0 );
  vec3 T = q1p * dx.x + q0p * dy.x, B = q1p * dx.y + q0p * dy.y; float d = max( dot( T, T ), dot( B, B ) );
  return normalize( ( T * n.x + B * n.y ) * ( d == 0.0 ? 0.0 : inversesqrt( d ) ) + N * n.z );
}
vec2 cevirUv( vec2 u ) {
#ifdef CEVIR
  return vec2( u.y, - u.x );
#else
  return u;
#endif
}
`,d=`
{
  vec3 a = abs( vYerelN ), p = vYerel * uYuzey.x;
  vec2 ux = cevirUv( p.zy ), uy = cevirUv( p.xz ), uz = cevirUv( p.xy );
  vec2 dxx = dFdx( ux ), dxy = dFdy( ux ), dyx = dFdx( uy ), dyy = dFdy( uy ), dzx = dFdx( uz ), dzy = dFdy( uz );
  vec3 arm;
#ifdef YUMUSAK
  vec3 w = pow( a, vec3( 5.0 ) ); w /= w.x + w.y + w.z;
  yRenk = texture2D( uRenkD, ux ).rgb * w.x + texture2D( uRenkD, uy ).rgb * w.y + texture2D( uRenkD, uz ).rgb * w.z;
  arm = texture2D( uArmD, ux ).rgb * w.x + texture2D( uArmD, uy ).rgb * w.y + texture2D( uArmD, uz ).rgb * w.z;
#endif
  if ( a.x > a.y && a.x > a.z ) { yUv = ux; yDx = dxx; yDy = dxy; } else if ( a.y > a.z ) { yUv = uy; yDx = dyx; yDy = dyy; } else { yUv = uz; yDx = dzx; yDy = dzy; }
#ifndef YUMUSAK
  yRenk = textureGrad( uRenkD, yUv, yDx, yDy ).rgb; arm = textureGrad( uArmD, yUv, yDx, yDy ).rgb;
#endif
  yNormal = textureGrad( uNormalD, yUv, yDx, yDy ).xyz * 2.0 - 1.0; yNormal.xy *= uYuzey.z;
  float dikey = 1.0 - smoothstep( 0.5, 0.8, a.y );
  // Metre cinsinden düzlem koordinatı: yıpranma dokudan bağımsız ölçekte
  vec2 m = yUv / uYuzey.x, mdx = yDx / uYuzey.x, mdy = yDy / uYuzey.x;
#ifdef CEVIR
  m = vec2( - m.y, m.x );
#endif
  vec4 n1 = texture2D( uGurultu, m / 6.7 + uKaydir2 ), n2 = texture2D( uGurultu, mat2( 0.80, 0.60, -0.60, 0.80 ) * m / 1.47 + uKaydir2.yx + n1.gb * 0.55 ), n3 = texture2D( uGurultu, mat2( 0.45, 0.893, -0.893, 0.45 ) * m / 0.43 + n1.rg * 1.3 + n2.rg * 0.5 ); // döndürülüp kaydırılır: küçük ölçekli gürültü ızgara gibi tekrar etmez
  float par = dot( yRenk, vec3( 0.333 ) ) * uYuzey.w; // dokunun ortalaması 1 olacak biçimde
  yMetal = arm.b * uAyar.w; yPuruz = arm.g * uYuzey.y; yOrtu = arm.r;
  float ciplakK = 1.0;
#ifdef BOYALI
  // Boya kabarıp dökülür: iri lekeler + ince kenar kırıkları
  float asin = n1.r * 0.55 + n2.g * 0.36 + n3.r * 0.16 + ( 1.0 - arm.r ) * 0.35;
  float dur = 1.0 - smoothstep( 0.0, 0.05, asin - mix( 0.36, 0.80, uAyar.x ) );
  float kenarK = smoothstep( -0.06, 0.0, asin - mix( 0.36, 0.80, uAyar.x ) ) * dur;
  vec3 boya = uBoya * ( 0.62 + 0.38 * par ) * ( 0.80 + 0.36 * n1.g ) * ( 0.94 + 0.1 * n3.g );
  boya = mix( boya, vec3( dot( boya, vec3( 0.333 ) ) ) * 1.25, 0.22 * n2.r ); // güneş soldurması
  vec3 ciplak = mix( yRenk * 1.25, vec3( 0.30, 0.285, 0.27 ) * par, 0.45 );
  yRenk = mix( ciplak, boya, dur ) * ( 1.0 - 0.35 * kenarK );
  yMetal = mix( yMetal, 0.05, dur ); yPuruz = mix( yPuruz, 0.62 + 0.2 * n2.g, dur );
  yNormal.xy += ( n2.rg - 0.5 ) * 0.10;
  ciplakK = smoothstep( -0.10, 0.10, asin - mix( 0.36, 0.80, uAyar.x ) );
#endif
#ifdef PASLI
  float pasB = n1.g * 0.62 + n2.r * 0.36 + n3.g * 0.12;
  // Aşağı akan pas izleri
  float ak = texture2D( uGurultu, vec2( m.x * 1.9, m.y * 0.085 ) + uKaydir2 ).r * texture2D( uGurultu, vec2( m.x * 0.43, m.y * 0.05 + 0.5 ) ).g;
  float pk = smoothstep( 1.0 - uAyar.y * 0.55, 1.10 - uAyar.y * 0.55, pasB + 0.16 ) * mix( 0.10, 1.0, ciplakK ) + 0.55 * uAyar.y * ciplakK * smoothstep( 0.3, 0.7, n2.r );
  float ai = smoothstep( 0.26, 0.46, ak ) * dikey * uAyar.y * 1.1;
  vec3 pr = texture2D( uPasD, mat2( 0.88, 0.47, -0.47, 0.88 ) * m / 2.3 + n1.rb * 0.35 ).rgb; vec3 pasR = mix( vec3( 0.085, 0.043, 0.028 ), vec3( 0.21, 0.102, 0.050 ), n3.r * 0.6 + n2.b * 0.4 ) * ( 0.6 + 1.1 * pr.r );
  float p2 = clamp( pk + ai * 0.7, 0.0, 1.0 );
  yRenk = mix( yRenk, pasR, p2 * 0.88 ); yMetal *= 1.0 - p2 * 0.9; yPuruz = mix( yPuruz, 0.93, p2 ); yNormal.xy += ( n3.rg - 0.5 ) * 0.5 * pk;
  // İnce çizikler: çıplak metal parlar
  float cz = smoothstep( 0.80, 0.86, texture2D( uGurultu, vec2( m.x * 0.31 + m.y * 0.05, m.y * 5.3 - m.x * 0.7 ) ).b ) * smoothstep( 0.55, 0.75, n1.b );
  yRenk = mix( yRenk, vec3( 0.46, 0.44, 0.41 ), cz * 0.4 * ( 1.0 - pk ) ); yMetal = mix( yMetal, 0.8, cz * 0.4 * ( 1.0 - pk ) ); yPuruz -= cz * 0.15;
#endif
  // Kum: üste bakan yüzde kalın, dikey yüzde girintilerde ve alt kenarda ince
  float tz = uAyar.z * clamp( smoothstep( 0.35, 0.95, vUst.x ) * ( 0.45 + 0.75 * n2.g ) + dikey * 0.34 * n1.g * ( 0.5 + ( 1.0 - arm.r ) * 1.6 ) + 0.05, 0.0, 1.0 );
  yRenk = mix( yRenk, vec3( 0.47, 0.30, 0.175 ) * ( 0.85 + 0.3 * n3.g ), tz * 0.85 ); yMetal *= 1.0 - tz; yPuruz = mix( yPuruz, 0.94, tz ); yNormal.xy *= 1.0 - tz * 0.55;
  yPuruz = clamp( yPuruz, 0.16, 1.0 );
}
diffuseColor.rgb *= yRenk;
`,f={cakilli_kum:6,kumtasi:2.4,kaya_duvar:7,ahsap_kahve:11,ahsap_gri:19,gemi_levhasi:15,pasli_levha:5,oluklu_sac:1.9,metal_zemin:30,cuval_bezi:4.2};function p(p){s();let m=i(p.doku),h=p.tohum??0,g=e=>o(h,e,71),_=new e({color:16777215,roughness:1,metalness:1,...p.ikiYuz?{side:2}:{}}),v=p.boya!==void 0,y=(p.pas??0)>0,b={uRenkD:{value:m.renk},uNormalD:{value:m.normal},uArmD:{value:m.arm},uGurultu:{value:a()},uPasD:{value:y?i(`pasli_levha`).renk:m.renk},uBoya:{value:new n(p.boya??16777215)},uAyar:{value:new r(p.boyaGucu??.7,p.pas??0,p.toz??.3,p.metal??1)},uYuzey:{value:new r(1/p.olcek,p.puruz??1,p.normalGucu??1,f[p.doku])},uKaydir:{value:new r(g(1)*9,g(2)*9,g(3)*9,0)},uKaydir2:{value:new t(g(4),g(5),0)}},x=[v&&`BOYALI`,y&&`PASLI`,p.uzay===`dunya`&&`DUNYA_UZAYI`,p.cevir&&`CEVIR`,p.yumusakGecis&&`YUMUSAK`].filter(Boolean),S=x.map(e=>`#define ${e}\n`).join(``);return _.onBeforeCompile=e=>{Object.assign(e.uniforms,b),e.vertexShader=S+e.vertexShader.replace(`#include <common>`,`#include <common>\n${c}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\n${l}`),e.fragmentShader=S+e.fragmentShader.replace(`#include <common>`,`#include <common>\nuniform vec3 uKaydir2X;\n#define uKaydir2 uKaydir2X.xy\n${u}`).replace(`#include <color_fragment>`,`#include <color_fragment>\n${d}`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = roughness * yPuruz;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = metalness * yMetal;`).replace(`#include <normal_fragment_maps>`,`normal = cerceve( normal, yDx, yDy, normalize( yNormal ) );`).replace(`#include <aomap_fragment>`,`reflectedLight.indirectDiffuse *= yOrtu; reflectedLight.indirectSpecular *= yOrtu;`),e.uniforms.uKaydir2X=b.uKaydir2},_.customProgramCacheKey=()=>`yuzey:${x.join(`+`)}`,_.name=`yuzey_${p.doku}`,_}var m=new Map,h=(e,t)=>{let n=m.get(e);return n||m.set(e,n=t()),n},g=(e,t,n)=>e[Math.floor(o(t,n,91)*e.length)];function _(t,r=3){s();let i=new n(t),a=new e({color:i.clone().multiplyScalar(.25),emissive:i,emissiveIntensity:r,roughness:.35,metalness:0});return a.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`
    { float o = pow( saturate( dot( normalize( normal ), normalize( vViewPosition ) ) ), 2.5 ); float t = max( totalEmissiveRadiance.r, max( totalEmissiveRadiance.g, totalEmissiveRadiance.b ) );
      totalEmissiveRadiance = mix( totalEmissiveRadiance, t * sqrt( totalEmissiveRadiance / max( t, 1e-4 ) ), 0.85 * o * o ) * ( 0.42 + 0.72 * o ); }`)},a.customProgramCacheKey=()=>`neon`,a.name=`neon`,a}var v=(e=0)=>h(`gemi${e}`,()=>p({doku:`gemi_levhasi`,olcek:2.6,tohum:e,boya:g([12167308,8161920,10115644,11045454,7305862,12760736],e,1),boyaGucu:.62+.28*o(e,2),pas:.35+.4*o(e,3),toz:.3,metal:.85,puruz:.95,normalGucu:1.5})),y=(e=0)=>h(`pasli${e}`,()=>p({doku:`pasli_levha`,olcek:2.2,tohum:e,pas:.55+.3*o(e,3),toz:.35,metal:.9,normalGucu:1.4})),b=(e=0)=>h(`oluk${e}`,()=>p({doku:`oluklu_sac`,olcek:1.8,tohum:e,boya:g([10133658,9075302,8360072,10515546],e,1),boyaGucu:.72,pas:.4+.3*o(e,3),toz:.4,metal:.8,puruz:1.1,normalGucu:1.3})),x=(e=0)=>h(`zemin${e}`,()=>p({doku:`metal_zemin`,olcek:1.4,tohum:e,boya:7039074,boyaGucu:.45,pas:.4,toz:.35,metal:.9,normalGucu:1.2})),S=(e=0,t=o(e,5)>.5)=>h(`ahsap${e}${t}`,()=>p({doku:t?`ahsap_gri`:`ahsap_kahve`,olcek:t?1.7:2.1,tohum:e,boya:g([10848874,9863274,11573884,9072472,8227462],e,1),boyaGucu:.3+.35*o(e,2),toz:.28,metal:0,puruz:1.05,normalGucu:1.2})),C=(e=0,t=`nesne`)=>h(`kaya${e}${t}`,()=>p({doku:e%2?`kumtasi`:`kaya_duvar`,olcek:3.4,tohum:e,toz:.5,metal:0,normalGucu:1.3,yumusakGecis:!0,uzay:t})),w=(e=0,t)=>h(`bez${e}${String(t)}`,()=>p({doku:`cuval_bezi`,olcek:.7,tohum:e,boya:t??g([11569756,10242612,9208936,6257272],e,1),boyaGucu:1.1,toz:.3,metal:0,puruz:1.1,ikiYuz:!0}));export{_ as a,S as c,x as i,p as l,v as n,b as o,C as r,y as s,w as t};