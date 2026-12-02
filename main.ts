import fs from'node:fs'
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output'
let V,F
const e=v=>v&&v.e,Y={e:'#VALUE!'},D={e:'#DIV/0!'},U={e:'#NUM!'},G={e:'#REF!'},H={e:'#N/A'},A={e:'#NAME?'},C={e:'#CIRC!'}
const R=/\s*"((?:""|[^"])*)"|\s*(\d*\.?\d+)|\s*\$?([A-Za-z]+)\$?(\d*)|\s*(<>|<=|>=)|\s*(.)/y
function B(v){if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v===null)return 0;if(e(v))throw v;let t=v.trim();if(!/^[+-]?(\d*\.?\d+)([eE][+-]?\d+)?%?$/.test(t))throw Y;let n=parseFloat(t);return t.endsWith('%')?n/100:n}
function S(v){if(e(v))throw v;if(typeof v=='string')return v;if(v===null)return'';if(typeof v=='boolean')return v?'TRUE':'FALSE';return''+(+v.toPrecision(15))}
function L(v){if(e(v))throw v;if(typeof v=='boolean')return v;if(typeof v=='number')return v!=0;if(v===null)return false;let l=v.toLowerCase();if(l=='true'||l=='false')return l=='true';throw Y}
function z(v,o){return v===null?typeof o=='number'?0:typeof o=='string'?'':false:v}
function P(x,y){if(typeof x!=typeof y)return typeof x=='number'?-1:typeof x=='string'?(typeof y=='number'?1:-1):1;if(typeof x=='string'){x=x.toLowerCase();y=y.toLowerCase()}return x<y?-1:x>y?1:0}
let T,J
const KN=' SUM AVERAGE MIN MAX COUNT IF VLOOKUP INDEX MATCH CONCAT LEFT RIGHT LEN DATE YEAR MONTH DAY '
function X(q){let t=[],m,i=0;while(i<q.length){R.lastIndex=i;m=R.exec(q);if(!m)break;i=R.lastIndex;if(m[1]!==undefined)t.push(['s',m[1].replaceAll('""','"')]);else if(m[2])t.push(['n',+m[2]]);else if(m[3])t.push(m[4]?['r',m[3]+m[4]]:['w',m[3]]);else t.push(['o',m[5]||m[6]])}return t}
function W(s){return+s.slice(1)*26+s.toUpperCase().charCodeAt(0)-65}
function ex(m){let a=un();while(T[J][0]=='o'&&'+-*/^&=<>'.includes(T[J][1][0])){let o=T[J][1],p={'^':5,'*':4,'/':4,'+':3,'-':3,'&':2}[o[0]]||1;if(p<m)break;J++;let b=ex(p+1);a=p<2?['c',o,a,b]:[o,a,b]}return a}
function un(){if(T[J][0]=='o'&&'+-'.includes(T[J][1])){let o=T[J++][1];return o=='-'?['neg',un()]:un()}let a=pri();while(T[J][0]=='o'&&T[J][1]=='%'){J++;a=['%',a]}return a}
function pri(){let t=T[J++];if('nsb'.includes(t[0]))return[t[0],t[1]];if(t[0]=='o'){let a=ex(1);J++;return a}if(t[0]=='r'){let a=W(t[1]);if(T[J][0]=='o'&&T[J][1]==':'){J++;let b=W(T[J++][1]),c1=a%26,r1=(a/26)|0,c2=b%26,r2=(b/26)|0;return['R',Math.min(c1,c2),Math.min(r1,r2),Math.max(c1,c2),Math.max(r1,r2)]}return['r',a]}let w=t[1].toUpperCase();if(w=='TRUE'||w=='FALSE')return['b',w=='TRUE'];if(T[J][0]=='o'&&T[J][1]=='('){J++;let a=[];while(T[J][1]!=')'){a.push(ex(1));if(T[J][1]==',')J++}J++;return KN.includes(' '+w+' ')?['f',w,a]:['e',A]}return['e',A]}
function E(k){let v=V[k];if(v!==undefined)return v;if(!F[k])return null;V[k]=C;try{V[k]=ev(F[k])}catch(e){V[k]=e}return V[k]}
function M(a){let d=a[0]=='r'?[a[1]%26,(a[1]/26)|0,a[1]%26,(a[1]/26)|0]:a[0]=='R'?a.slice(1):null;if(!d)return null;let k=[];for(let r=d[1];r<=d[3];r++)for(let c=d[0];c<=d[2];c++)k.push(r*26+c);return[k,d]}
function Q(g,f,a){for(let q of g){let x=M(q);if(x)for(let k of x[0])a=f(a,E(k));else{let v;try{v=ev(q)}catch(e){v=e}a=f(a,v,1)}}return a}
function K(v,ks,ty){let b=-1;for(let i=0;i<ks.length;i++){let x=E(ks[i]);if(e(x)||typeof x!=typeof v)continue;let r=P(x,v);if(!ty){if(!r)return i+1}else if(ty==1?r>0:r<0)break;else b=i+1}return b}
function N(v){return Math.trunc(B(v))}
function ev(a){let t=a[0];if('nsb'.includes(t))return a[1];if(t=='e')throw a[1];if(t=='r')return E(a[1]);if(t=='R')throw Y;if(t=='neg')return-B(ev(a[1]));if(t=='%')return B(ev(a[1]))/100;if(t=='&')return S(ev(a[1]))+S(ev(a[2]));if(t=='c'){let x=ev(a[2]);if(e(x))throw x;let y=ev(a[3]);if(e(y))throw y;x=z(x,y);y=z(y,x);let r=P(x,y),o=a[1];return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0}if('+-*/^'.includes(t)){let x=B(ev(a[1])),y=B(ev(a[2]));if(t=='/'&&y==0)throw D;if(t=='^'&&x==0){if(!y)throw U;if(y<0)throw D}let r=t=='+'?x+y:t=='-'?x-y:t=='*'?x*y:t=='/'?x/y:Math.pow(x,y);if(!isFinite(r))throw U;return r}if(t!='f')throw Y;let n=a[1],g=a[2];if(!g.length)throw Y
if('SUM,AVERAGE,MIN,MAX'.includes(n)){let o=Q(g,(a,v,w)=>{if(w)v=B(v);else if(e(v))throw v;if(typeof v=='number')a.push(v);return a},[]),s=o.reduce((a,b)=>a+b,0);if(n=='SUM'){if(!isFinite(s))throw U;return s}if(n=='AVERAGE'){if(!o.length)throw D;if(!isFinite(s))throw U;return s/o.length}return o.length?(n=='MIN'?Math.min(...o):Math.max(...o)):0}
if(n=='COUNT'){let c=Q(g,(a,v,w)=>{if(w){try{if(typeof v=='number'||typeof v=='boolean')a++;else if(typeof v=='string'&&!e(B(v)))a++}catch(e){}}else if(typeof v=='number')a++;return a},0);return c}
if(n=='IF'){if(g.length<2||g.length>3)throw Y;let c=L(ev(g[0]));return c?ev(g[1]):g.length>2?ev(g[2]):false}
if(n=='VLOOKUP'){if(g.length<3||g.length>4)throw Y;let v=ev(g[0]);if(v===null)throw H;let x=M(g[1]);if(!x)throw Y;let d=x[1],w=d[2]-d[0]+1,col=N(ev(g[2])),ap=true;if(g.length>3)ap=L(ev(g[3]));if(col<1)throw Y;if(col>w)throw G;let p=K(v,x[0].filter((_,i)=>i%w==0),ap?1:0);if(p<0)throw H;return E((d[1]+p-1)*26+d[0]+col-1)}
if(n=='INDEX'){if(g.length<2||g.length>3)throw Y;let x=M(g[0]);if(!x)throw Y;let d=x[1],w=d[2]-d[0]+1,h=d[3]-d[1]+1,row,col,u=N(ev(g[1]));if(g.length==2){if(h==1&&w>1){col=u;row=1}else{row=u;col=1}}else{row=u;col=N(ev(g[2]))}if(row<1||col<1)throw Y;if(row>h||col>w)throw G;return E((d[1]+row-1)*26+d[0]+col-1)}
if(n=='MATCH'){if(g.length<2||g.length>3)throw Y;let v=ev(g[0]);if(v===null)throw H;let x=M(g[1]);if(!x)throw Y;let d=x[1],ty=1;if(g.length>2)ty=Math.sign(N(ev(g[2])));if(d[3]-d[1]>0&&d[2]-d[0]>0)throw H;let p=K(v,x[0],ty);if(p<0)throw H;return p}
if(n=='CONCAT'){return Q(g,(a,v)=>{if(e(v))throw v;return a+S(v)},'')}
if('LEFT,RIGHT'.includes(n)){if(g.length<1||g.length>2)throw Y;let s=S(ev(g[0])),u=1;if(g.length>1)u=N(ev(g[1]));if(u<0)throw Y;return n=='LEFT'?s.slice(0,u):u==0?'':s.slice(-u)}
if(n=='LEN'){if(g.length!=1)throw Y;return S(ev(g[0])).length}
if(n=='DATE'){if(g.length!=3)throw Y;let v=g.map(x=>N(ev(x))),y=v[0],m=v[1],d=v[2];if(y<1900||y>9999)throw U;let w=(Date.UTC(y,m-1,1)+(d-1)*864e5)/864e5,s=w+25568+(w>=-25508);if(!(s>=61)||s>2958465)throw U;return s}
if('YEAR,MONTH,DAY'.includes(n)){if(g.length!=1)throw Y;let v=N(ev(g[0]));if(v<61||v>2958465)throw U;let d=new Date((v-25569)*864e5);return n=='YEAR'?d.getUTCFullYear():n=='MONTH'?d.getUTCMonth()+1:d.getUTCDate()}
}
function Z(v){return v===null?'0':e(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':''+v}
for(let id of fs.readdirSync(I)){V={};F={};let q=[],d=I+'/'+id,e=O+'/'+id;for(let l of fs.readFileSync(d+'/workbook.txt','utf8').split('\n')){if(!l)continue;let[r,c]=l.split('\t'),k=W(r);if(c[0]=='='){T=X(c.slice(1));T.push(['o','']);J=0;F[k]=ex(1);q.push([r,k])}else V[k]=c[0]=="'"?c.slice(1):c=='TRUE'||c=='FALSE'?c[0]=='T':/^-?\d+(\.\d+)?$/.test(c)?+c:c}let o='';for(let x of q)o+=x[0]+'\t'+Z(E(x[1]))+'\n';fs.mkdirSync(e,{recursive:!0});fs.writeFileSync(e+'/values.txt',o)}
