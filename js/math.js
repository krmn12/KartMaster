/* ---------- MATEMATİK: vektör, kuaterniyon, sütun öncelikli mat4 ---------- */
const V={add:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul:(a,s)=>[a[0]*s,a[1]*s,a[2]*s],
 mad:(a,b,s)=>[a[0]+b[0]*s,a[1]+b[1]*s,a[2]+b[2]*s],dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],
 cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len:a=>Math.hypot(a[0],a[1],a[2]),
 norm:a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]},mix:(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]};
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,sstep=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const M={
 mul(a,b){const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o},
 basis:(x,y,z,t)=>new Float32Array([...x,0,...y,0,...z,0,...t,1]),
 tr:t=>M.basis([1,0,0],[0,1,0],[0,0,1],t),scale:s=>new Float32Array([s,0,0,0,0,s,0,0,0,0,s,0,0,0,0,1]),
 axis(u,a){const[x,y,z]=u,c=Math.cos(a),s=Math.sin(a),k=1-c;return M.basis([x*x*k+c,x*y*k+z*s,x*z*k-y*s],[x*y*k-z*s,y*y*k+c,y*z*k+x*s],[x*z*k+y*s,y*z*k-x*s,z*z*k+c],[0,0,0])},
 about:(p,u,a)=>M.mul(M.mul(M.tr(p),M.axis(u,a)),M.tr(V.mul(p,-1))),
 pt:(m,p)=>[0,1,2].map(i=>m[i]*p[0]+m[4+i]*p[1]+m[8+i]*p[2]+m[12+i]),
 dir:(m,p)=>[0,1,2].map(i=>m[i]*p[0]+m[4+i]*p[1]+m[8+i]*p[2]),
 persp(f,asp,n,fa){const t=1/Math.tan(f/2);return new Float32Array([t/asp,0,0,0,0,t,0,0,0,0,(fa+n)/(n-fa),-1,0,0,2*fa*n/(n-fa),0])},
 ortho:(w,h,n,f)=>new Float32Array([1/w,0,0,0,0,1/h,0,0,0,0,-2/(f-n),0,0,0,-(f+n)/(f-n),1]),
 look(e,t,up=[0,1,0]){const z=V.norm(V.sub(e,t)),x=V.norm(V.cross(up,z));return M.basis(x,V.cross(z,x),z,e)},
 inv(a){ /* genel tersi */
  const b=Array.from(a),o=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];
  for(let i=0;i<4;i++){let p=i;for(let r=i;r<4;r++)if(Math.abs(b[r*4+i])>Math.abs(b[p*4+i]))p=r;
   for(let c=0;c<4;c++){[b[i*4+c],b[p*4+c]]=[b[p*4+c],b[i*4+c]];[o[i*4+c],o[p*4+c]]=[o[p*4+c],o[i*4+c]]}
   const d=b[i*4+i];for(let c=0;c<4;c++){b[i*4+c]/=d;o[i*4+c]/=d}
   for(let r=0;r<4;r++)if(r!=i){const f=b[r*4+i];for(let c=0;c<4;c++){b[r*4+c]-=f*b[i*4+c];o[r*4+c]-=f*o[i*4+c]}}}
  return new Float32Array(o)}
};
function rng(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
