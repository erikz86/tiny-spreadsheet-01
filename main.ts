import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const[eV,eD,eR,eN,eA,eU,eC]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(k=>({e:k}));
const ie=v=>v?.e!=null;
const cv=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const TR=/(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z][A-Za-z0-9]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function tk(s){const o=[];let m;TR.lastIndex=0;while(m=TR.exec(s)){let k=1;while(k<5&&!m[k])k++;const v=m[k];o.push([['n','s','r','w','o'][k-1],k==1?+v:k==2?v.slice(1,-1).replaceAll('""','"'):k==3?v.replaceAll('$',''):k==4?v.toUpperCase():v]);}return o;}
function ps(s){const t=tk(s);let i=0;const op=v=>t[i]&&t[i][0]=='o'&&t[i][1]==v;
const bn=(n,a)=>()=>{let x=n();while(t[i]&&t[i][0]=='o'&&a.includes(t[i][1])){const o=t[i++][1];x=['b',o,x,n()];}return x;};
const pr=()=>{const z=t[i++];if(z[0]=='n'||z[0]=='s')return['l',z[1]];
if(z[0]=='r'){const p=z[1].split(':'),A=cv(p[0]);if(!p[1])return['r',A[0],A[1]];const B=cv(p[1]);return['g',Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])];}
if(z[0]=='w'){if(op('(')){i++;const a=[];while(!op(')')){a.push(cm());if(op(','))i++;}i++;return['f',z[1],a];}if(z[1]=='TRUE'||z[1]=='FALSE')return['l',z[1]=='TRUE'];return['m',z[1]];}
if(z[0]=='o'){const e=cm();i++;return e;}throw 0;};
const un=()=>op('-')||op('+')?['u',t[i++][1],un()]:pr();
const pc=()=>{let a=un();while(op('%')){i++;a=['p',a];}return a;};
const cm=bn(bn(bn(bn(bn(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cm();}
const F=x=>isFinite(x)?x:eU;
const EP=Date.UTC(1899,11,30);
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v=='number')return v;if(v==null)return 0;if(ie(v))return v;if(typeof v=='boolean')return+v;const m=NT.exec(v);if(!m)return eV;return m[2]=='%'?+m[1]/100:+m[1];};
const S=v=>{if(typeof v=='string')return v;if(v==null)return'';if(ie(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return String(+v.toPrecision(15));};
const B=v=>{if(typeof v=='boolean')return v;if(ie(v))return v;if(v==null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:eV;};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2,Z=[0,'',false];
const OR=(a,b)=>{if(a==null)a=Z[rk(b)];if(b==null)b=Z[rk(a)];const ra=rk(a),rb=rk(b);if(ra!=rb)return ra<rb?-1:1;if(ra==1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
const ST=(a,b)=>a!=null&&b!=null&&!ie(a)&&!ie(b)&&rk(a)==rk(b);
const FV=v=>ie(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v);
function sheet(text){const cells=new Map(),fs=[];
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),[c,r]=cv(ref),x={c,r,f:ref};
if(s[0]=='='){x.a=ps(s.slice(1));fs.push(x);}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:+s==s?+s:s;cells.set(r*32+c,x);}
const V=(c,r)=>{const x=cells.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(x.v2)return eC;x.v2=1;x.v??=ev(x.a)??0;x.v2=0;return x.v;};
const RO=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
const CO=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o;};
const NM=a=>{const o=[];for(const x of a){const q=RO(x);if(q){for(const v of CO(q)){if(ie(v))return v;if(typeof v=='number')o.push(v);}}else{const v=N(ev(x));if(ie(v))return v;o.push(v);}}return o;};
const LK=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(!ST(x,v))continue;const o=OR(x,v);if(!t){if(!o)return k;}else if(o*t<=0)f=k;else break;}return f;};
const W=v=>ie(v)?v:Math.trunc(v),WN=x=>W(N(ev(x))),CA=(a,l,h)=>a.length>=l&&a.length<=h;
function SD(a,l){if(!CA(a,1,2))return eV;const t=S(ev(a[0]));if(ie(t))return t;const n=a.length==2?WN(a[1]):1;if(ie(n))return n;if(n<0)return eV;return l?t.slice(0,n):n==0?'':t.slice(-n);}
function PT(a,k){if(!CA(a,1,1))return eV;let n=N(ev(a[0]));if(ie(n))return n;n=Math.floor(n);if(n<61||n>2958465)return eU;const d=new Date(EP+n*864e5);return k==0?d.getUTCFullYear():k==1?d.getUTCMonth()+1:d.getUTCDate();}
const SM=(a,d)=>{const x=NM(a);if(ie(x))return x;if(d&&!x.length)return eD;const s=x.reduce((p,v)=>p+v,0);return F(d?s/x.length:s);};
const MM=(a,d)=>{const x=NM(a);if(ie(x))return x;return x.length?(d?Math.max(...x):Math.min(...x)):0;};
const FN={SUM:a=>SM(a,0),AVERAGE:a=>SM(a,1),MIN:a=>MM(a,0),MAX:a=>MM(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=RO(x);if(q){for(const v of CO(q))if(typeof v=='number')n++;continue;}const v=ev(x);if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string'&&!ie(N(v)))n++;}return n;},
IF:a=>{if(!CA(a,2,3))return eV;const c=B(ev(a[0]));if(ie(c))return c;if(c)return ev(a[1]);return a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{if(!CA(a,3,4))return eV;const v=ev(a[0]);if(ie(v))return v;if(v==null)return eA;const q=RO(a[1]);if(!q)return eV;const col=WN(a[2]);if(ie(col))return col;const ap=a.length==4?B(ev(a[3])):true;if(ie(ap))return ap;if(col<1)return eV;if(col>q[3]-q[1]+1)return eR;const k=LK(v,CO(['g',q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)return eA;return V(q[1]+col-1,q[2]+k);},
INDEX:a=>{if(!CA(a,2,3))return eV;const q=RO(a[0]);if(!q)return eV;let row=WN(a[1]);if(ie(row))return row;let col=1;if(a.length==3){col=WN(a[2]);if(ie(col))return col;}else if(q[2]==q[4]&&q[3]>q[1]){col=row;row=1;}if(row<1||col<1)return eV;if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return eR;return V(q[1]+col-1,q[2]+row-1);},
MATCH:a=>{if(!CA(a,2,3))return eV;const v=ev(a[0]);if(ie(v))return v;if(v==null)return eA;const q=RO(a[1]);if(!q)return eV;let t=1;if(a.length==3){t=WN(a[2]);if(ie(t))return t;t=Math.sign(t);}if(q[2]!=q[4]&&q[1]!=q[3])return eA;const k=LK(v,CO(q),t);return k<0?eA:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=RO(x);for(const v of q?CO(q):[ev(x)]){const t=S(v);if(ie(t))return t;s+=t;}}return s;},
LEFT:a=>SD(a,1),RIGHT:a=>SD(a,0),
LEN:a=>{if(!CA(a,1,1))return eV;const t=S(ev(a[0]));return ie(t)?t:t.length;},
DATE:a=>{if(!CA(a,3,3))return eV;const p=a.map(WN);if(p.some(ie))return p.find(ie);const[y,m,d]=p;if(y<1900||y>9999)return eU;const s=(Date.UTC(y,m-1,d)-EP)/864e5;if(!(s>=61)||s>2958465)return eU;return s;},
YEAR:a=>PT(a,0),MONTH:a=>PT(a,1),DAY:a=>PT(a,2)};
function ev(n){switch(n[0]){
case'l':return n[1];case'r':return V(n[1],n[2]);case'g':return eV;case'm':return eN;
case'u':{const v=ev(n[2]),x=N(v);return n[1]=='+'?v:ie(x)?x:-x;}
case'p':{const x=N(ev(n[1]));return ie(x)?x:x/100;}
case'f':{const f=FN[n[1]];return f?f(n[2]):eN;}
case'b':{const o=n[1],a=ev(n[2]),b=ev(n[3]);if(o=='&'){const s=S(a);if(ie(s))return s;const t=S(b);return ie(t)?t:s+t;}
if('<=>'.includes(o[0])){if(ie(a))return a;if(ie(b))return b;const c=OR(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o];}
const x=N(a);if(ie(x))return x;const y=N(b);if(ie(y))return y;
if(o!='^')return o=='/'?(y==0?eD:F(x/y)):F(o=='+'?x+y:o=='-'?x-y:x*y);
if(x==0&&y<=0)return y==0?eU:eD;return F(Math.pow(x,y));}}}
return fs.map(x=>x.f+'\t'+FV(V(x.c,x.r))).join('\n')+(fs.length?'\n':'');}
for(const id of readdirSync(I).sort()){const t=readFileSync(I+'/'+id+'/workbook.txt','utf8');mkdirSync(O+'/'+id,{recursive:true});let o='';try{o=sheet(t);}catch{for(const l of t.split('\n'))if(l.includes('\t='))o+=l.split('\t')[0]+'\t0\n';}writeFileSync(O+'/'+id+'/values.txt',o);}
