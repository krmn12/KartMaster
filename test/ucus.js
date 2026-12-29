/* uçuş ölçümü: çözücü sapması, eski önizleme (parabol) ile gerçek uçuş farkı, zayıf atışta kavis büyümesi */
require('./sim.js');
const a=[.12,1.36,0],n0=V.norm([-.2,.95,.24]);
function uc(q,k,hz,or=1,spin=46,f2=1){const D=V.len(V.sub(q,a)),T=ucusSn(D,hz),fal=KAVIS.fal(D,hz,k);const v=V.mul(solveThrow(a,q,n0,spin,hz,-fal,[1,0,0]),or),s={p:a.slice(),v,n0,spin,fal:-fal*f2,fy:[1,0,0]},P=[[0,...a]];let t=0;while(s.p[2]>q[2]&&t<3&&s.p[1]>-1){flightStep(s,1/480);t+=1/480;P.push([t,...s.p])}return{P,D,T}}
let en=0,ye=0,yv=0;for(let D=4;D<=13;D+=1)for(const k of[-1,-.5,0,.5,1])for(const x of[-.6,0,.6]){const q=[x,1.2,-D],r=uc(q,k,17),e=r.P[r.P.length-1];en=Math.max(en,V.len(V.sub(e.slice(1),q)));
 for(let u=.1;u<1;u+=.1){const p=r.P[Math.round(u*(r.P.length-1))].slice(1),y=KAVIS.yer(a,q,k*KAVIS.en(r.D),r.T,u);ye=Math.max(ye,Math.hypot(p[0]-y[0],p[2]-y[2]));yv=Math.max(yv,Math.abs(p[1]-y[1]))}}
console.log('cozucu en buyuk sapma cm',(en*100).toFixed(1),'| parabol-gercek yatay cm',(ye*100).toFixed(1),'dikey cm',(yv*100).toFixed(1));
for(const or of[.6,.8,1])for(const f of[1,or*or]){const r=uc([0,1.2,-8],1,17,or,46,f);let m=0;for(const p of r.P)m=Math.max(m,Math.abs(p[1]-.12*(1+p[3]/8)));const e=r.P[r.P.length-1];console.log('guc',or,'fal carpani',f.toFixed(2),'en genis aciklik m',m.toFixed(2),'varis x',e[1].toFixed(2),'y',e[2].toFixed(2))}
let t=process.hrtime.bigint();for(let i=0;i<200;i++)solveThrow(a,[.3,1.2,-9],n0,46,17,3,[1,0,0]);console.log('cozucu ms',Number(process.hrtime.bigint()-t)/2e8);
