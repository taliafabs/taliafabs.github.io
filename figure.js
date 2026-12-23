// Figure 1: the interactive poodle example. Written by Claude.
{
// Gaussian-process inverse problem with an exact linear-Gaussian posterior.
// Prior: squared-exponential covariance. Forward model: Gaussian blur, sampled on a grid, plus noise.
const N=48, LEN=2.6, BLUR=1.1, SD=.33, MEAN=.3;
const truth=Float64Array.from('0000000000000000000000000000000000000000000000000000000000000000000000000135202452000000000000000000000000000000000000003cgihdehjf400000000000000000000000000000000005bcgkkklkkklngae91000000000000000000000000000008kkkkkkkkkkkkkkkmod10000000000000000000000000024hkkjjjkkkkkkkkkklnl410000000000000000000000004egkkjijjkkkkkkkkkkkllhg800000000000000000000001bkkkkjkkkkjkkkkkkkkkkkmoj50000000000000000000001dkkkkkkkkijijkkkkkkkkkmon80000000000000000000009ikkkjjjkklkkjjjjikkkkklnmb100000000000000000002jkkkkijikkkkiikjkkkkkkkklnma00000000000000000007kkkkkkkjhiijjjkklmkllkkklnol00000000000000000006mkkkkkkhkkikkkkkkkkmmllklooi00000000000000000002kkkkkkkjlkkkjiijjkkjmmlkloo900000000000000000005kkkkkkklmijkjkkjkiijkkkklnog00000000000000000008mkkkkkkkjljjkllknmmkklmnmool00000000000000000002lmkkkkkkjkkllmmklmlmmmonoond000000000000000000005gkkkkkkkkkmmmlkllmmnmoopnd1000000000000000000001dlkkkkkkkklnnmlmmmmmmmnoo80000000000000000000000boolkkkkkklmlmmmmmmmmmmnpa00000000000000000000004jomkkkkkkllklmmmmmmmmmmpb1000000000000000000001cklmmmmlkkkllmmmmmmmmmmmmmf20000000000000000026bjkmqpoonmlmnmmmmmmmmmmmmmnpc00000000000000028dgjklhltonmoooonmmmmlmmlmmmmnph00000000000014bghjkkknpsunkkmooonmmmmllkkmlmmopb000000024236cgikkkkkkmtvsmkkklllmmmmmmlllllnnnob2000009kklggikkkkkkkkkmomkkkkkklmmlmmmklmlnooonoc00002qqtvtkkkkkkkkkkkkkkkkkkkkmmmklkllmmmnnmnnpi20005twwwtkkkkkkkkkkkkkkkkkkkknnmmlmmmmmmmmmmoqi20003pwwuokkkkkkkkkkkkkkkkkkkkmnmmmmmmmmmmmmnpob00000bqqnlkkkkklmlkkkkkkkkkkkklmmmnlmlllnonmmnl3000002kmnmmmnnprqmkkkkkkkkkkkkmmmmnmklkmlnommmod0000009lqrsssrqpooonmlllllllllmmmmmnnmmnnmmmmnqi20000006dhjklooooooooooonnnnnopommmmlmnnmmmmnpqi20000000134569dimooooooooooooopommmlmlmommmmnpoa000000000000001237cinoooooooooonmmmmmmlnmmmmnp810000000000000000000016bglmnooooommmmmmmmmmnnnpb0000000000000000000000000147ejnoponmmmmmmnooopqh0000000000000000000000000000147bgonmmmmmmmnnpqqb000000000000000000000000000000002dnmmmmmmmmnppe100000000000000000000000000000000007onmonnnnppa0000000000000000000000000000000000007ppoopopqqpa0000000000000000000000000000000000001emppqpqpng3000000000000000000000000000000000000013gpqqqi3100000000000000000000000000000000000000002db9d200000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000',c=>parseInt(c,36)/35);
const $=id=>document.getElementById(id);
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*Math.max(0,Math.min(1,t)));
const RED=[[255,247,244],[226,128,86],[110,38,20]], BLUE=[[255,255,255],[110,126,245],[27,27,110]];
const ramp=(m,t)=>t<.5?mix(m[0],m[1],t*2):mix(m[1],m[2],t*2-1);
let seed=7;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
const eps=Array.from({length:400},()=>Math.sqrt(-2*Math.log(rnd()+1e-9))*Math.cos(6.283185*rnd()));
function blurAt(x,y){let s=0,w=0;for(let j=Math.max(0,Math.floor(y-4));j<=Math.min(N-1,y+4);j++)for(let i=Math.max(0,Math.floor(x-4));i<=Math.min(N-1,x+4);i++){const k=Math.exp(-((i-x)**2+(j-y)**2)/(2*BLUR*BLUR));s+=k*truth[j*N+i];w+=k}return s/w}
function paint(id,vals,map){const c=$(id);c.width=c.height=N;const g=c.getContext('2d'),im=g.createImageData(N,N);vals.forEach((v,i)=>{im.data.set([...ramp(map,v),255],i*4)});g.putImageData(im,0,0)}
function solve(){
  const g=+$('grid').value, noise=+$('noise').value/100, gap=$('gap').checked, P=[];
  for(let j=0;j<g;j++)for(let i=0;i<g;i++){const x=(i+.5)*N/g-.5,y=(j+.5)*N/g-.5;if(gap&&(x-31)**2+(y-30)**2<49)continue;P.push([x,y,blurAt(x,y)+noise*eps[j*g+i]])}
  const m=P.length, vy=LEN**2+2*BLUR**2, vx=LEN**2+BLUR**2, ay=SD**2*LEN**2/vy, ax=SD**2*LEN**2/vx;
  const L=Array.from({length:m},()=>new Float64Array(m)), z=new Float64Array(m);
  for(let a=0;a<m;a++){for(let b=0;b<=a;b++){let s=ay*Math.exp(-((P[a][0]-P[b][0])**2+(P[a][1]-P[b][1])**2)/(2*vy))+(a===b?noise**2:0);const A=L[a],B=L[b];for(let k=0;k<b;k++)s-=A[k]*B[k];A[b]=a===b?Math.sqrt(s):s/B[b]}
    let s=P[a][2]-MEAN;for(let k=0;k<a;k++)s-=L[a][k]*z[k];z[a]=s/L[a][a]}
  const mean=new Float64Array(N*N), sd=new Float64Array(N*N), v=new Float64Array(m);
  for(let q=0;q<N*N;q++){const x=q%N,y=(q/N)|0;let mu=MEAN,va=SD**2;for(let a=0;a<m;a++){let s=ax*Math.exp(-((P[a][0]-x)**2+(P[a][1]-y)**2)/(2*vx));const A=L[a];for(let k=0;k<a;k++)s-=A[k]*v[k];v[a]=s/A[a];mu+=v[a]*z[a];va-=v[a]**2}mean[q]=mu;sd[q]=Math.sqrt(Math.max(0,va))/SD}
  paint('c2',mean,RED);paint('c3',sd,BLUE);
  const c=$('c1');c.width=c.height=480;const h=c.getContext('2d');for(const[x,y,o]of P){h.fillStyle=`rgb(${ramp(RED,o).map(Math.round)})`;h.strokeStyle='#d9a08a';h.beginPath();h.arc((x+.5)*10,(y+.5)*10,480/g*.36,0,7);h.fill();h.stroke()}
  $('n').textContent=`${m} observations of ${(N*N).toLocaleString('en')} unknown pixels`;
}
let busy=0;const ask=()=>{if(!busy)busy=requestAnimationFrame(()=>{busy=0;solve()})};
paint('c0',truth,RED);solve();
for(const id of['grid','noise','gap'])$(id).addEventListener('input',ask);
}
