// 双曲线：沿曲线扫描边长差的变号零点，独立计数
const html=require('fs').readFileSync(process.argv[2]||require('path').join(__dirname,'..','index.html'),'utf8'),core=html.match(/<script id="core">([\s\S]*?)<\/script>/)[1];
const {hcand,PAIRS,verts}=new Function(core+';return{hcand,PAIRS,verts}')();let bad=0;
for(const a2 of [4,9,100,2026]){
  const V=verts(a2),a=Math.sqrt(a2),d=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]),N=600000,B=[],per=[];
  PAIRS.forEach(([x,y],p)=>{const A=V[x],C=V[y],L=d(A,C);
    [P=>d(P,A)-d(P,C),P=>d(P,A)-L,P=>d(P,C)-L].forEach((f,k)=>[-1,1].forEach(s=>{
      const pt=u=>[s*a*Math.cosh(u),Math.sinh(u)],R=9;let t0=-R+1.234e-6,f0=f(pt(t0));
      for(let i=1;i<=N;i++){const t=-R+1.234e-6+2*R*i/N,f1=f(pt(t));
        if(f0*f1<0){let l=t0,h=t,fl=f0;for(let j=0;j<60;j++){const m=(l+h)/2,fm=f(pt(m));if(fl*fm<=0)h=m;else{l=m;fl=fm}}
          const P=pt((l+h)/2);if(Object.values(V).every(v=>d(v,P)>1e-5))B.push({p,k,P})}
        t0=t;f0=f1}}))});
  const T=PAIRS.flatMap((_,p)=>hcand(p,a2).filter(c=>c.ok));
  const ok=T.length===B.length&&T.every(t=>B.some(b=>b.p===t.p&&b.k==={line:0,c1:1,c2:2}[t.con]&&d(b.P,t.P)<1e-4));if(!ok)bad=1;
  console.log('双曲线 a2='+a2,'解析',T.length,'扫描',B.length,'各组',PAIRS.map((_,p)=>B.filter(b=>b.p===p).length).join('/'),ok?'OK':'不一致');
}
process.exit(bad);
