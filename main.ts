import fs from'node:fs';
const I='/input',O='/output',B=-22091616e5;
const E=c=>{throw{e:c}},V=()=>E('#VALUE!'),N=()=>E('#NUM!');
const tn=v=>{if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v===null)return 0;let s=v.trim(),p=s.endsWith('%');if(p)s=s.slice(0,-1);if(!/^[+-]?(\d*\.?\d+)([eE][+-]?\d+)?$/.test(s))E('#VALUE!');return p?+s/100:+s;};
const tt=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const tb=v=>typeof v=='boolean'?v:typeof v=='number'?v!==0:v===null?false:{true:true,false:false}[v.toLowerCase()]??E('#VALUE!');
const ti=v=>tn(v)|0;
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const Z=[0,'',false];
function cmp(a,b){a=a??Z[R(b)];b=b??Z[R(a)];let x=R(a),y=R(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase();}return(a>b)-(a<b)}
let T,p,DP;
const P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const pk=()=>T[p]in P||T[p]=='%'?T[p]:null;
function parse(s){DP=new Set();T=s.match(/"((""|[^"])*)"|\$?[a-z]+\$?\d*|\d*\.?\d+|<=|>=|<>|[<>=&+*/^%(),:-]/gi)||[];p=0;return pe(0)}
function pe(m){let l=pu();for(;;){let o=pk();if(o==null||o=='%'||P[o]<m)return l;p++;l=[7,o,l,pe(P[o]+1)];}}
function pu(){let o=pk();if(o=='-'||o=='+'){p++;return[6,o,pu()];}let l=pr();while(pk()=='%'){p++;l=[8,l];}return l}
function rf(w){let m=/^\$?([A-Za-z])\$?(\d+)$/i.exec(w);return m?[(m[1].charCodeAt(0)%32-1)*1000+ +m[2]]:null}
function pr(){let t=T[p++];
if(t&&+t==t)return[0,+t];
if(t&&t[0]=='"')return[1,t.slice(1,-1).replace(/""/g,'"')];
if(t=='('){let a=pe(0);p++;return[10,a];}
if(t&&/[A-Za-z$]/.test(t[0])){let w=t;
if(T[p]=='('){p++;let a=[];for(;T[p]!=')';){a.push(pe(0));if(T[p]!=',')break;p++;}p++;return[5,w.toUpperCase(),a];}
let r=rf(w);
if(r){let a=r[0];DP.add(a);if(T[p]==':'){p++;let s=rf(T[p++]);if(s){let b=s[0],g=a/1000|0,h=a%1000,i=b/1000|0,j=b%1000,c=g<i?g:i,d=h<j?h:j,e=g>i?g:i,f=h>j?h:j;for(let x=d;x<=f;x++)for(let y=c;y<=e;y++)DP.add(y*1000+x);return[4,c,d,e,f];}}return[3,r[0]];}
return/^(TRUE|FALSE)$/i.test(w)?[2,/^true$/i.test(w)]:[9,'#NAME?'];}
return[9,'#NAME?'];}
let cells={},memo={};
function get(id){let c=cells[id];if(c===undefined)return null;if(typeof c!='object')return c;if(c.c)E('#CIRC!');let v=memo[id];if(v!==undefined){if(v&&v.e)throw v;return v;}try{v=ev(c.f);memo[id]=v;return v}catch(e){memo[id]=e;throw e}}
const g=id=>{try{return get(id)}catch{return null}};
function*gn(n){if(n[0]==3){yield n[1];return;}for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)yield c*1000+r;}
const rc=n=>n[0]==3||n[0]==4?gn(n):null;
const dm=n=>n[0]==3?[n[1]/1000|0,n[1]%1000,n[1]/1000|0,n[1]%1000]:n[0]==4?n.slice(1):null;
function look(vs,v,t){let b=-1;for(let i=0;i<vs.length;i++){let c=vs[i];if(c===null||R(c)!=R(v))continue;let d=cmp(c,v);if(!t&&!d)return i;if(t&&d*t>0)break;if(t)b=i;}return b}
function ev(n){let k=n[0];if(k<3)return n[1];if(k==9)E(n[1]);if(k==3)return get(n[1]);if(k==4)V();if(k==10)return ev(n[1]);if(k==8)return tn(ev(n[1]))/100;if(k==6){let v=ev(n[2]);return n[1]=='+'?v:-tn(v);}if(k==7)return bn(n);return fn(n)}
function bn(n){let o=n[1],l=ev(n[2]),r=ev(n[3]);
if(o=='&')return tt(l)+tt(r);
if(o[0]>='<'&&o[0]<='>'){let c=cmp(l,r);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0;}
let x=tn(l),y=tn(r),z;
if(o=='/'){if(y==0)E('#DIV/0!');z=x/y;}
else if(o=='^'){z=Math.pow(x,y);if(x==0&&y<=0)E(y==0?'#NUM!':'#DIV/0!');if(Number.isNaN(z))N();}
else z=o=='+'?x+y:o=='-'?x-y:x*y;
if(!isFinite(z))N();return z}
function fn(n){let f=n[1],a=n[2];if(!a.length)V();
if(f=='SUM'||f=='AVERAGE'||f=='MIN'||f=='MAX'){let s=0,c=0,mn=Infinity,mx=-Infinity;const ad=x=>{s+=x;c++;mn=x<mn?x:mn;mx=x>mx?x:mx;};
for(let x of a){let i=rc(x);if(i)for(let id of i){let v=get(id);if(typeof v=='number')ad(v);}else ad(tn(ev(x)));}
if(f=='SUM'){if(!isFinite(s))N();return s;}
if(f=='AVERAGE'){if(!c)E('#DIV/0!');let z=s/c;if(!isFinite(z))N();return z}
if(f=='MIN')return c?mn:0;return c?mx:0;}
if(f=='COUNT'){let c=0;
for(let x of a){let i=rc(x);if(i){for(let id of i)if(typeof g(id)=='number')c++;}else{try{let v=ev(x);if(v!==null&&typeof v!='string'||typeof v=='string'&&(tn(v),1))c++;}catch{}}}
return c;}
if(f=='IF'){if(a.length<2||a.length>3)V();let b=tb(ev(a[0]));return b?ev(a[1]):a.length==3?ev(a[2]):false;}
if(f=='CONCAT'){let s='';
for(let x of a){let i=rc(x);if(i)for(let id of i)s+=tt(get(id));else s+=tt(ev(x));}
return s;}
if(f=='VLOOKUP'){if(a.length<3||a.length>4)V();let v=ev(a[0]);if(v===null)E('#N/A');let d=dm(a[1]);if(!d)V();let col=ti(ev(a[2])),ap=true;if(a.length==4)ap=tb(ev(a[3]));if(col<1)V();if(col>d[2]-d[0]+1)E('#REF!');let vs=[];for(let r=d[1];r<=d[3];r++)vs.push(g(d[0]*1000+r));let i=look(vs,v,ap?1:0);if(i<0)E('#N/A');return get((d[0]+col-1)*1000+d[1]+i);}
if(f=='INDEX'){if(a.length<2||a.length>3)V();let d=dm(a[0]);if(!d)V();let h=d[3]-d[1]+1,w=d[2]-d[0]+1,x=ti(ev(a[1])),y=a.length==3?ti(ev(a[2])):1,row=x,col=y;if(a.length==2&&h==1&&w>1){row=1;col=x;}if(row<1||col<1)V();if(row>h||col>w)E('#REF!');return get((d[0]+col-1)*1000+d[1]+row-1);}
if(f=='MATCH'){if(a.length<2||a.length>3)V();let v=ev(a[0]);if(v===null)E('#N/A');let d=dm(a[1]);if(!d)V();let t=a.length==3?Math.sign(ti(ev(a[2]))):1,h=d[3]-d[1]+1,w=d[2]-d[0]+1;if(h>1&&w>1)E('#N/A');let vs=[];for(let r=d[1];r<=d[3];r++)for(let c=d[0];c<=d[2];c++)vs.push(g(c*1000+r));let i=look(vs,v,t);return i<0?E('#N/A'):i+1;}
if(f=='LEFT'||f=='RIGHT'){if(a.length<1||a.length>2)V();let s=tt(ev(a[0])),q=1;if(a.length==2)q=ti(ev(a[1]));if(q<0)V();return f=='LEFT'?s.slice(0,q):q?s.slice(-q):'';}
if(f=='LEN'){if(a.length!=1)V();return tt(ev(a[0])).length;}
if(f=='DATE'){if(a.length!=3)V();let[y,m,d]=a.map(x=>ti(ev(x)));if(y<1900||y>9999)N();let s=(Date.UTC(y,m-1,d)-B)/864e5;if(!(s>=61)||s>2958465)N();return s;}
if(f=='YEAR'||f=='MONTH'||f=='DAY'){if(a.length!=1)V();let s=Math.floor(tn(ev(a[0])));if(!(s>=61)||s>2958465)N();let d=new Date(B+s*864e5);return f=='YEAR'?d.getUTCFullYear():f=='MONTH'?d.getUTCMonth()+1:d.getUTCDate();}
E('#NAME?')}
const ind=(u,v)=>cells[u].d.has(v);
for(let k=1;k<=10;k++){let D='i'+('00'+k).slice(-3),txt=fs.readFileSync(I+'/'+D+'/workbook.txt')+'';
cells={};memo={};let fl=[];
for(let ln of txt.split('\n')){if(!ln)continue;let q=ln.split('\t'),ref=q[0],ct=q[1],cid=(ref.charCodeAt(0)-65)*1000+ +ref.slice(1);
if(ct[0]=='='){cells[cid]={f:parse(ct.slice(1)),d:DP};fl.push([ref,cid]);}
else cells[cid]=ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d*\.?\d+$/.test(ct)?+ct:ct;}
let F=fl.map(x=>x[1]);
for(let u of F){let s={[u]:1},st=[u];while(st.length){let x=st.pop();for(let v of F){if(!ind(x,v))continue;if(v==u){cells[u].c=1;st.length=0;break;}if(!s[v])s[v]=1,st.push(v);}}}
let out='';for(let[ref,cid]of fl){let v,w;try{v=get(cid)}catch(e){v=e.e;w=1}out+=ref+'\t'+(w?v:v===null?'0':typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):v?'TRUE':'FALSE')+'\n';}
fs.mkdirSync(O+'/'+D,{recursive:true});fs.writeFileSync(O+'/'+D+'/values.txt',out);}
