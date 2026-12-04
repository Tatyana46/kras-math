// Перевод формул, записанных обычным текстом (x², √3, 3/4, ≤ …), в LaTeX и отрисовка MathJax
(function(){
const SUP={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','ⁿ':'n','ᵐ':'m','ᵏ':'k','⁻':'-','⁺':'+'},SUB={'₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9','ₙ':'n','ₖ':'k'};
const SYM=[['−','-'],['·','\\cdot '],['×','\\times '],['≤','\\le '],['≥','\\ge '],['≠','\\ne '],['≈','\\approx '],['∞','\\infty '],['∪','\\cup '],['∩','\\cap '],['π','\\pi '],['°','^\\circ '],['⇒','\\Rightarrow '],['⇔','\\Leftrightarrow '],['∠','\\angle '],['△','\\triangle '],['∥','\\parallel '],['⊥','\\perp '],['±','\\pm '],['∓','\\mp '],['…','\\ldots '],['α','\\alpha '],['β','\\beta '],['γ','\\gamma '],['φ','\\varphi '],['%','\\%'],['ℕ','\\mathbb{N}'],['ℤ','\\mathbb{Z}'],['ℚ','\\mathbb{Q}'],['ℝ','\\mathbb{R}'],['∈','\\in '],['∉','\\notin '],['⊂','\\subset ']];
const M='∈∉⊂0-9A-Za-z+\\-−·×=<>≤≥≠≈()\\[\\]{}|/^_.,;:!\'%°√π∞∪∩⇒⇔∠△∥⊥±∓…⁰¹²³⁴⁵⁶⁷⁸⁹ⁿᵐᵏ⁻⁺₀₁₂₃₄₅₆₇₈₉ₙₖαβγφℕℤℚℝ\\\\ ';
const RUN=new RegExp('['+M+']+','g');
const P0='(?:[0-9]+(?:,[0-9]+)?[A-Za-z]*|[A-Za-z])';
function conv(r){
 r=r.replace(/\^\(([^()]*)\)/g,'^{$1}').replace(/\^(−?-?[0-9a-z]+)/g,'^{$1}');
 r=r.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹ⁿᵐᵏ⁻⁺]+/g,m=>'^{'+[...m].map(c=>SUP[c]).join('')+'}').replace(/[₀₁₂₃₄₅₆₇₈₉ₙₖ]+/g,m=>'_{'+[...m].map(c=>SUB[c]).join('')+'}');
 for(let k=0;k<3;k++)r=r.replace(/√\(([^()]*)\)/g,'\\sqrt{$1}');
 r=r.replace(new RegExp('√('+P0+')','g'),'\\sqrt{$1}');
 r=r.replace(/((?:\([^()]+\)){2,})\/\(([^()]+)\)/g,'\\frac{$1}{$2}');
 r=r.replace(/\(([^()]+)\)\/\(([^()]+)\)/g,'\\frac{$1}{$2}').replace(new RegExp('('+P0+'(?:\\^\\{[^}]*\\})?)\\/\\(([^()]+)\\)','g'),'\\frac{$1}{$2}').replace(new RegExp('\\(([^()]+)\\)\\/('+P0+')','g'),'\\frac{$1}{$2}');
 r=r.replace(new RegExp('(\\\\sqrt\\{[^}]*\\}|'+P0+'(?:\\^\\{[^}]*\\})?)\\/(\\\\sqrt\\{[^}]*\\}|'+P0+'(?:\\^\\{[^}]*\\})?)','g'),'\\frac{$1}{$2}');
 r=r.replace(/(^|[^A-Za-z0-9])([a-zA-Z])(\d+)(?![\d,])/g,'$1$2_{$3}');
 for(const[a,b]of SYM)r=r.split(a).join(b);
 r=r.replace(/(\d),(\d)/g,'$1{,}$2').replace(/\b(sin|cos|ln|log)\b/g,'\\$1').replace(/\b(tg|ctg)\b/g,'\\operatorname{$1}');
 return r}
function texText(s){if(/\\\(|\\\[/.test(s))return null;let out='',last=0,ch=false;s.replace(RUN,(m,off)=>{let core=m,pre='',post='';const lt=core.match(/^[\s.,;:!?)]*/)[0];pre=lt;core=core.slice(lt.length);const tt=core.match(/[\s.,;:!?]*$/)[0];post=tt;core=core.slice(0,core.length-tt.length);
  const op=(core.match(/\(/g)||[]).length,cp=(core.match(/\)/g)||[]).length;if(cp>op&&core.endsWith(')')){let k=cp-op;while(k-->0&&core.endsWith(')')){core=core.slice(0,-1);post=')'+post}}if(op>cp&&core.endsWith('(')){core=core.slice(0,-1).trimEnd();post=' ('+post}if(op>cp&&core.startsWith('(')){let k=op-cp;while(k-->0&&core.startsWith('(')){core=core.slice(1);pre+='('}}
  if(!/[0-9A-Za-z√π∞ℕℤℚℝ]/.test(core)||core.length>160){return m}
  out+=s.slice(last,off)+pre+'\\('+conv(core)+'\\)'+post;last=off+m.length;ch=true;return m});
 return ch?out+s.slice(last):null}
const CONT='.q,.opt,.fb,.hint,.art,.f,.ex,.res,.sol,.print,.key,.rl,.xart,.shp,.task,.cres';
const SKIP='svg,mjx-container,input,textarea,script,style,.btn,.pill,.meta,i,.nb,nav,label,.sq,.dtx,select,summary b,.nok';
function texify(root){if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),L=[];let n;while(n=w.nextNode()){const p=n.parentElement;if(!p||!n.nodeValue.trim())continue;if(p.closest(SKIP)||!p.closest(CONT))continue;L.push(n)}L.forEach(n=>{const t=texText(n.nodeValue);if(t!=null)n.nodeValue=t})}
window.texify=texify;window.texText=texText;
window.tex=(el,n=0)=>{if(!el)return;if(!n)texify(el);if(window.MathJax&&MathJax.typesetPromise){MathJax.typesetPromise([el]).catch(()=>{})}else if(n<60)setTimeout(()=>window.tex(el,n+1),250)};
})();
