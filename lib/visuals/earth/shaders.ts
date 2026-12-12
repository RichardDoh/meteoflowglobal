/**
 * GLSL for the MeteoFlow atmospheric Earth.
 *
 * Simplex noise: "webgl-noise" by Ian McEwan & Stefan Gustavson (Ashima Arts),
 * MIT licence — https://github.com/ashima/webgl-noise. See docs/VISUAL_ASSET_REGISTRY.md.
 */
export const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+10.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.5-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;
  return 105.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
float fbm(vec3 p){float f=0.0;float a=0.5;for(int i=0;i<5;i++){f+=a*snoise(p);p*=2.03;a*=0.5;}return f;}
`;

const surfaceVertex = /* glsl */ `
varying vec2 vUv; varying vec3 vNormalW; varying vec3 vPosW; varying vec3 vPosL;
void main(){
  vUv=uv; vPosL=position;
  vec4 w=modelMatrix*vec4(position,1.0); vPosW=w.xyz;
  vNormalW=normalize(mat3(modelMatrix)*normal);
  gl_Position=projectionMatrix*viewMatrix*w;
}`;

export const earthVertex = surfaceVertex;

export const earthFragment = /* glsl */ `
uniform sampler2D uColor; uniform sampler2D uMask; uniform vec3 uSun; uniform float uGrid;
varying vec2 vUv; varying vec3 vNormalW; varying vec3 vPosW;
float gridLine(float v, float step){ float d=abs(fract(v/step+0.5)-0.5)*step; float w=fwidth(v)*1.1; return 1.0-smoothstep(0.0,w,d); }
void main(){
  vec3 n=normalize(vNormalW); vec3 sun=normalize(uSun); vec3 viewDir=normalize(cameraPosition-vPosW);
  vec3 base=texture2D(uColor,vUv).rgb; float land=texture2D(uMask,vUv).r;
  float ndl=dot(n,sun); float day=smoothstep(-0.18,0.32,ndl);
  vec3 h=normalize(sun+viewDir); float spec=pow(max(dot(n,h),0.0),140.0)*(1.0-land)*0.22*day;
  float lon=vUv.x*360.0; float lat=vUv.y*180.0;
  float g=max(gridLine(lon,15.0),gridLine(lat,15.0));
  vec3 dayCol=base*(0.22+1.05*max(ndl,0.0))+spec*vec3(0.75,0.9,1.0)+vec3(0.02,0.07,0.12)*(1.0-land)*max(ndl,0.0);
  vec3 nightCol=base*0.10+land*vec3(0.02,0.16,0.18)*0.6;
  vec3 col=mix(nightCol,dayCol,day);
  col+=vec3(0.38,0.86,0.83)*g*uGrid*(0.10+0.22*(1.0-day));
  float fres=pow(1.0-max(dot(n,viewDir),0.0),2.6);
  col+=vec3(0.36,0.62,1.0)*fres*(0.18+0.55*day);
  gl_FragColor=vec4(col,1.0);
}`;

export const cloudVertex = surfaceVertex;

export const cloudFragment = /* glsl */ `
uniform vec3 uSun; uniform float uTime; uniform float uOpacity;
varying vec3 vNormalW; varying vec3 vPosW; varying vec3 vPosL;
${NOISE}
void main(){
  vec3 p=normalize(vPosL);
  float lat=asin(clamp(p.y,-1.0,1.0));
  float cover=0.40+0.22*exp(-pow(lat/0.14,2.0))+0.20*exp(-pow((abs(lat)-0.92)/0.22,2.0));
  vec3 q=p*2.4+vec3(uTime*0.012,0.0,uTime*0.006);
  float f=fbm(q+0.6*vec3(fbm(q*1.7+3.1),0.0,fbm(q*1.7-2.3)));
  float c=smoothstep(1.0-cover+0.02,1.0-cover+0.24,f*0.5+0.5);
  vec3 n=normalize(vNormalW); float ndl=dot(n,normalize(uSun)); float day=smoothstep(-0.12,0.35,ndl);
  vec3 col=vec3(0.93,0.96,1.0)*(0.18+0.95*max(ndl,0.0));
  gl_FragColor=vec4(col,c*uOpacity*(0.18+0.82*day));
}`;

export const atmosphereVertex = /* glsl */ `
varying vec3 vNormalV; varying vec3 vNormalW;
void main(){ vNormalV=normalize(normalMatrix*normal); vNormalW=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`;

export const atmosphereFragment = /* glsl */ `
uniform vec3 uSun; uniform float uStrength;
varying vec3 vNormalV; varying vec3 vNormalW;
void main(){
  float rim=pow(clamp(0.78-dot(vNormalV,vec3(0.0,0.0,1.0)),0.0,1.0),3.2);
  float lit=0.35+0.65*smoothstep(-0.35,0.5,dot(normalize(vNormalW),normalize(uSun)));
  vec3 col=mix(vec3(0.33,0.41,1.0),vec3(0.38,0.86,0.83),0.45);
  gl_FragColor=vec4(col*rim*lit*uStrength,rim*lit);
}`;
