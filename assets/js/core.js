// Общие помощники для генераторов. Задание: {type,q,a,s,h?,tol?,shown?}
var R=(a,b)=>Math.floor(Math.random()*(b-a+1))+a, P=a=>a[R(0,a.length-1)];
var K=(d,...v)=>v[Math.min(d,v.length)-1];               // выбор по уровню 1..3
var RK=(d,...v)=>{const r=K(d,...v);return R(r[0],r[1])}; // случайное из диапазона уровня
var gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a), lcm=(a,b)=>a/gcd(a,b)*b;
var sg=n=>n<0?`(${dec(n)})`:`${dec(n)}`, pm=n=>n<0?`− ${dec(-n)}`:`+ ${dec(n)}`;
var fs=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;n/=g;d/=g;return d==1?`${n}`:`${n}/${d}`};
var dec=x=>String(+(+x).toFixed(6)).replace('.',',').replace('-','−');
var shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
function ch(q,right,wrong,s,h){const o=[String(right)];for(const w of wrong){if(o.length>=4)break;if(!o.includes(String(w)))o.push(String(w))}const opts=shuf(o);return{type:'choice',q,opts,a:opts.indexOf(String(right)),s,h,shown:String(right)}}
var num=(q,a,s,tol,h)=>({type:'num',q,a,s,tol,h});
var fr=(q,n,d,s,h)=>({type:'num',q:q+' <span class="meta">(дробью, например 3/4)</span>',a:n/d,s,tol:1e-6,h,shown:fs(n,d)});
var ord=(q,vals,lab,s)=>{const v=shuf(vals.map((x,i)=>[x,lab?lab[i]:dec(x)])),srt=v.slice().sort((a,b)=>a[0]-b[0]);return{type:'order',q,items:v.map(x=>x[1]),a:v.map(x=>srt.indexOf(x)),shown:srt.map(x=>x[1]).join(' < '),s:s||('По возрастанию: '+srt.map(x=>x[1]).join(' < '))}};
var tf=(q,ok,s)=>ch(q,ok?'Верно':'Неверно',[ok?'Неверно':'Верно'],s);
var pick=(...fns)=>P(fns)();
var F=s=>`<div class="f">${s}</div>`, EX=(q,a)=>`<div class="ex"><b>Пример.</b> ${q}<br><span>${a}</span></div>`;
var fact=n=>{let f=1;for(let i=2;i<=n;i++)f*=i;return f}, C2=(n,k)=>fact(n)/fact(k)/fact(n-k);
var isPrime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i==0)return false;return true};
var T3=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[12,16,20],[20,21,29]];
var U=[]; // разделы: {id,name,g,topics:[{id,name,h,gen,th,demo}]}
var cl=s=>typeof s!='string'?s:s.replace(/(^|[\s(−-])1([a-zx])(?![\d])/g,'$1$2').replace(/ [+−] 0([a-zx])(?![\d²³⁴])/g,'').replace(/ [+−] 0(?=\s*(=|<|>|≤|≥|\)|$|\.(?!\d)))/g,'');
var clean=t=>{if(!t)return t;t.q=cl(t.q);t.s=cl(t.s);if(t.opts)t.opts=t.opts.map(cl);if(t.items)t.items=t.items.map(cl);if(t.shown)t.shown=cl(t.shown);return t};
function unit(id,name,g,list){U.push({id,name,g,topics:list.map(t=>({id:t[0],name:t[1],h:t[2],gen:d=>clean(t[3](d||1)),th:t[4],demo:t[5]||''}))})}
