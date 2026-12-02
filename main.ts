import{mkdirSync as k,readdirSync as d,readFileSync as r,writeFileSync as w}from'node:fs';
const E=c=>({e:c}),IE=v=>v&&v.e;
const VE=E('#VALUE!'),DE=E('#DIV/0!'),NE=E('#NUM!'),RE=E('#REF!'),AE=E('#N/A'),ME=E('#NAME?');
const NN=v=>typeof v=='number',SS=v=>typeof v=='string',BB=v=>typeof v=='boolean';
const NRE=/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?%?$/;
const TN=v=>{if(v==null)return 0;if(NN(v))return v;if(BB(v))return v?1:0;const s=v.trim();if(!NRE.test(s))throw VE;return s.endsWith('%')?Number(s.slice(0,-1))/100:Number(s)};
const TT=v=>v==null?'':SS(v)?v:BB(v)?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const TB=v=>{if(BB(v))return v;if(NN(v))return v!==0;if(v==null)return false;v=v.toLowerCase();if(v=='true')return true;if(v=='false')return false;throw VE};
const D0=Date.UTC(1899,11,30),RC=k=>[k.charCodeAt(0)-65,+k.slice(1)],KC=c=>String.fromCharCode(65+c);
function TK(s){const T=[];let m;const R=/\s+|"((?:[^"]|"")*)"|\$?([A-Za-z])\$?(\d+)|([A-Za-z]+)|(\d*\.?\d+)|(<>|<=|>=|.)/g;while((m=R.exec(s))){if(m[1]!=null)T.push(['s',m[1].replace(/""/g,'"')]);else if(m[2])T.push(['r',m[2].toUpperCase()+m[3]]);else if(m[4])T.push(['w',m[4].toUpperCase()]);else if(m[5])T.push(['n',+m[5]]);else if(m[6])T.push(['o',m[6]])}return T}
function PR(s){const T=TK(s);let p=0;const K=()=>T[p],N=()=>T[p++],B={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function X(m){let t=N(),x;
if(t[0]=='n'|t[0]=='s')x=t;
else if(t[0]=='w'){if(t[1]=='TRUE'|t[1]=='FALSE')x=['b',t[1]=='TRUE'];else if(K()&&K()[1]=='('){N();const a=[];if(K()[1]!=')')for(;;){a.push(X(0));if(K()[1]==','){N();continue}break}N();x=['c',t[1],a]}else x=['w',t[1]]}
else if(t[0]=='r'){if(K()&&K()[1]==':'){N();const u=N(),q=RC(t[1]),z=RC(u[1]);x=['g',Math.min(q[0],z[0]),Math.min(q[1],z[1]),Math.max(q[0],z[0]),Math.max(q[1],z[1])]}else x=['r',t[1]]}
else if(t[0]=='o'&&t[1]=='('){x=X(0);N()}
else if(t[0]=='o'&(t[1]=='-'|t[1]=='+')){x=X(6);if(t[1]=='-')x=['u',x]}
else throw VE;
for(;;){const k=K();if(!k||k[0]!='o')break;if(k[1]=='%'){N();x=['p',x];continue}const b=B[k[1]];if(!b|b<m)break;N();x=['o',k[1],x,X(b+1)]}return x}
return X(0)}
const cells=new Map(),CYC=new Set();
const KL=b=>{const l=[];for(let r=b[1];r<=b[3];r++)for(let c=b[0];c<=b[2];c++)l.push(KC(c)+r);return l};
const RF=a=>{if(!a)return null;if(a[0]=='r'){const k=RC(a[1]);return[...k,...k]}if(a[0]=='g')return a.slice(1);return null};
const CV=k=>{const c=cells.get(k);if(!c)return;if(!c.f)return c.v;if(CYC.has(k))return E('#CIRC!');if('m'in c)return c.m;try{return c.m=ev(c.f)}catch(e){return c.m=e}};
const CM=(a,b)=>{if(SS(a)){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)};
const LK=(v,ks,t)=>{let l=-1;for(let i=0;i<ks.length;i++){const x=CV(ks[i]);if(x==null||IE(x)||typeof x!=typeof v)continue;const c=CM(x,v);if(!t&!c)return i;if(t==1&c>0|t==-1&c<0)break;if(t)l=i}return l};
function CP(o,l,r){const d=(x,y)=>x==null?(NN(y)?0:SS(y)?'':false):x;l=d(l,r);r=d(r,l);const a=NN(l)?0:SS(l)?1:2,b=NN(r)?0:SS(r)?1:2,c=a-b||CM(l,r);return o=='='?!c:o=='<>'?!!c:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
const GI=a=>TN(ev(a))|0;
const EA=(x,f)=>{const b=RF(x);if(b)for(const k of KL(b))f(CV(k),1);else f(ev(x))};
function AG(a){const n=[];for(const x of a)EA(x,(v,r)=>{if(IE(v))throw v;r?NN(v)&&n.push(v):n.push(TN(v))});return n}
const SM=n=>{let s=0;n.forEach(x=>s+=x);if(!isFinite(s))throw NE;return s};
function ev(n){if(!n)throw VE;switch(n[0]){
case'n':case's':case'b':return n[1];
case'w':throw ME;
case'r':{const v=CV(n[1]);if(IE(v))throw v;return v}
case'g':throw VE;
case'p':case'u':{const x=TN(ev(n[1]));return n[0]=='p'?x/100:-x}
case'o':{const l=ev(n[2]),r=ev(n[3]),o=n[1];
if(o=='&')return TT(l)+TT(r);
if(!'+-*/^'.includes(o))return CP(o,l,r);
const a=TN(l),b=TN(r);
if(o=='/'){if(!b)throw DE;const z=a/b;if(!isFinite(z))throw NE;return z}
if(o=='^'){if(!a){if(!b)throw NE;if(b<0)throw DE}const y=Math.pow(a,b);if(!isFinite(y))throw NE;return y}
const z=o=='+'?a+b:o=='-'?a-b:a*b;if(!isFinite(z))throw NE;return z}
case'c':return FN(n[1],n[2]);
}}
function FN(f,a){
if(f=='SUM'|f=='AVERAGE'|f=='MIN'|f=='MAX'){const n=AG(a);if(f=='SUM')return SM(n);if(f=='AVERAGE'){if(!n.length)throw DE;return SM(n)/n.length}return n.length?(f=='MIN'?Math.min(...n):Math.max(...n)):0}
if(f=='COUNT'){let c=0;for(const x of a){try{EA(x,(v,r)=>{if(r){if(NN(v))c++}else if(v!=null){TN(v);c++}})}catch(e){}}return c}
if(f=='IF')return TB(ev(a[0]))?ev(a[1]):a.length==3?ev(a[2]):false;
if(f=='CONCAT'){let s='';for(const x of a)EA(x,v=>{if(IE(v))throw v;s+=TT(v)});return s}
if(f=='LEFT'|f=='RIGHT'){const s=TT(ev(a[0]));const n=a.length==2?GI(a[1]):1;if(n<0)throw VE;return f=='LEFT'?s.slice(0,n):s.slice(Math.max(0,s.length-n))}
if(f=='LEN')return TT(ev(a[0])).length;
if(f=='DATE'){const y=GI(a[0]),m=GI(a[1]),d=GI(a[2]);if(y<1900|y>9999)throw NE;const s=(Date.UTC(y,m-1,d)-D0)/864e5;if(s<61|s>2958465)throw NE;return s}
if(f=='YEAR'|f=='MONTH'|f=='DAY'){const s=GI(a[0]);if(s<61|s>2958465)throw NE;const t=new Date(s*864e5+D0);return f=='YEAR'?t.getUTCFullYear():f=='MONTH'?t.getUTCMonth()+1:t.getUTCDate()}
if(f=='VLOOKUP'){const v=ev(a[0]);if(v==null)throw AE;const b=RF(a[1]);if(!b)throw VE;const c=GI(a[2]);const p=a.length<4||TB(ev(a[3]));if(c<1)throw VE;if(c>b[2]-b[0]+1)throw RE;const i=LK(v,KL([b[0],b[1],b[0],b[3]]),p?1:0);if(i<0)throw AE;return CV(KC(b[0]+c-1)+(b[1]+i))}
if(f=='INDEX'){const b=RF(a[0]);if(!b)throw VE;let r=GI(a[1]),w=a.length==2?1:GI(a[2]);if(a.length==2&b[3]==b[1]){w=r;r=1}if(r<1)throw VE;if(r>b[3]-b[1]+1)throw RE;if(w<1)throw VE;if(w>b[2]-b[0]+1)throw RE;return CV(KC(b[0]+w-1)+(b[1]+r-1))}
if(f=='MATCH'){const v=ev(a[0]);if(v==null)throw AE;const b=RF(a[1]);if(!b)throw VE;const t=a.length==3?Math.sign(GI(a[2])):1;if(b[3]>b[1]&b[2]>b[0])throw AE;const i=LK(v,KL(b),t);if(i<0)throw AE;return i+1}
throw ME}
function CL(n,s){if(n[0]=='r'){if(cells.get(n[1])?.f)s.add(n[1]);return}if(n[0]=='g'){for(const k of KL(n.slice(1)))if(cells.get(k)?.f)s.add(k);return}for(const x of n)if(Array.isArray(x))CL(x,s)}
const LT=c=>c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c;
const FM=v=>v==null?'0':NN(v)?''+v:SS(v)?JSON.stringify(v):BB(v)?v?'TRUE':'FALSE':v.e;
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(const id of d(I).sort()){
cells.clear();CYC.clear();
const F=new Map(),forms=[];
for(const l of r(`${I}/${id}/workbook.txt`,'utf8').split('\n')){if(!l)continue;const[ref,ct]=l.split('\t');if(ct[0]=='='){cells.set(ref,{f:PR(ct.slice(1))});forms.push(ref)}else cells.set(ref,{v:LT(ct)})}
for(const ref of forms){const s=new Set();CL(cells.get(ref).f,s);F.set(ref,s)}
for(const f of forms){const seen=new Set([f]),st=[...F.get(f)];while(st.length){const x=st.pop();if(x===f){CYC.add(f);break}if(seen.has(x))continue;seen.add(x);st.push(...F.get(x))}}
let out='';for(const ref of forms)out+=ref+'\t'+FM(CV(ref))+'\n';
k(`${O}/${id}`,{recursive:true});w(`${O}/${id}/values.txt`,out);
}
