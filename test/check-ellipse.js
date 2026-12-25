// 独立核对：不看解析解，直接在椭圆上扫描 f=边长差 的变号零点来计数
const fs=require('fs');
const html=fs.readFileSync(process.argv[2]||require('path').join(__dirname,'..','index.html'),'utf8');
const core=html.match(/<script id="core">([\s\S]*?)<\/script>/)[1];
const {triangles,PAIRS,verts}=new Function(core+';return{triangles,PAIRS,verts}')();
function brute(a2){
  const V=verts(a2),a=Math.sqrt(a2),N=400000,res=[];
  const pt=t=>[a*Math.cos(t),Math.sin(t)],d=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
  PAIRS.forEach(([x,y],p)=>{
    const A=V[x],B=V[y],L=d(A,B);
    [P=>d(P,A)-d(P,B),P=>d(P,A)-L,P=>d(P,B)-L].forEach((f,k)=>{
      const off=0.1234567/N; let t0=off,f0=f(pt(t0));
      for(let i=1;i<=N;i++){const t=off+2*Math.PI*i/N,f1=f(pt(t));
        if(f0*f1<0){let l=t0,h=t,fl=f0;for(let j=0;j<60;j++){const m=(l+h)/2,fm=f(pt(m));if(fl*fm<=0)h=m;else{l=m;fl=fm}}
          const P=pt((l+h)/2);if(Object.values(V).every(v=>d(v,P)>1e-5))res.push({p,k,P})}
        t0=t;f0=f1}
    });
  });
  return res;
}
let bad=0;
for(const a2 of [1.1,1.5,1.95,2,2.05,2.5,2.95,3,3.05,4,6,8,100,2026]){
  const T=triangles(a2),B=brute(a2);
  // 每个解析解都应：在椭圆上、确为等腰、非顶点，并能与扫描结果配对
  const V=verts(a2),d=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
  const okEach=T.every(t=>{const[x,y]=PAIRS[t.p].map(k=>V[k]),P=t.P,k={line:0,c1:1,c2:2}[t.con];
    const e=[d(P,x)-d(P,y),d(P,x)-d(x,y),d(P,y)-d(x,y)][k];
    return Math.abs(P[0]**2/a2+P[1]**2-1)<1e-9&&Math.abs(e)<1e-8&&B.some(b=>b.p===t.p&&b.k===k&&d(b.P,P)<1e-4)});
  const pass=T.length===B.length&&okEach;if(!pass)bad++;
  console.log('a2='+a2,'解析',T.length,'扫描',B.length,pass?'OK':'不一致');
}
process.exit(bad?1:0);
