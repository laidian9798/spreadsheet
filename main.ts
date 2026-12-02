import f from'fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',U=e.MAKEFUN_OUTPUT_DIR??'/output';
const EC='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' '),E=i=>({e:EC[i]}),er=v=>v&&v.e,V=E(1),Y=E(5),X=E(4);
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const fin=v=>isFinite(v)?v:Y;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function N(v){if(v==null||v===+v)return v||0;if(er(v))return v;if(typeof v=='boolean')return+v;const m=NR.exec(v);return m?m[1]/(m[2]?100:1):V}
function T(v){if(typeof v=='string')return v;if(v==null)return '';if(er(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return''+(+v.toPrecision(15))}
function B(v){if(typeof v=='boolean')return v;if(er(v))return v;if(v==null)return false;if(typeof v=='number')return!!v;return{TRUE:true,FALSE:false}[v.toUpperCase()]??V}
const R=v=>v===+v?0:typeof v=='string'?1:2;
const z=w=>w===+w?0:typeof w=='string'?'':false;
function O(a,b){if(a==null)a=z(b);if(b==null)b=z(a);if(R(a)!=R(b))return R(a)<R(b)?-1:1;if(typeof a=='string')a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0}
const EP=Date.UTC(1899,11,30);
const P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function parse(src){const ts=[];let m,i=0;const k=()=>ts[i]?.[5];TOK.lastIndex=0;while(TOK.lastIndex<src.length&&(m=TOK.exec(src)))ts.push(m);
const g=p=>{let a;const t=ts[i];
if('+-'.includes(t[5])){i++;a=['n',t[5],g(6)]}else if(t[5]=='('){i++;a=g(0);i++}else if(t[1]||t[2]){i++;a=['l',t[1]?+t[1]:t[2].slice(1,-1).replaceAll('""','"')]}else if(t[3]){i++;const v=t[3].replaceAll('$','').split(':').map(at),q=v[0],w=v[1]||q;a=['g',[q[0]<w[0]?q[0]:w[0],q[1]<w[1]?q[1]:w[1],q[0]>w[0]?q[0]:w[0],q[1]>w[1]?q[1]:w[1]],!v[1]]}else if(t[4]){i++;const w=t[4].toUpperCase();if(k()=='('){i++;const A=[];if(k()!=')'){do{A.push(g(0))}while(k()==','&&i++);}i++;a=['f',w,A]}else a={TRUE:['l',true],FALSE:['l',false]}[w]||['m',w]}
for(;;){while(k()=='%'){i++;a=['p',a]}
const o=k(),q=P[o];if(!(q>=p))break;i++;a=['b',o,a,g(q+1)]}return a};return g(0)}
function wb(text){const cells={},fs=[];for(const line of text.split('\n').filter(Boolean)){const[ref,s='']=line.split('\t'),[c,r]=at(ref),x={c,r,f:ref};if(s[0]=='='){x.a=parse(s.slice(1));fs.push(x)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;cells[r*32+c]=x}
const walk=(n,s)=>{if(n[0]=='g'){const q=n[1];if(n[2]){const x=cells[q[1]*32+q[0]];if(x?.a)s.add(x)}else for(const y of fs)if(y.c>=q[0]&&y.c<=q[2]&&y.r>=q[1]&&y.r<=q[3])s.add(y)}else for(const x of n)if(x?.map)walk(x,s)};
const nbs=y=>{const s=new Set();walk(y.a,s);return[...s]};
for(const y of fs){const seen=new Set([y]),st=nbs(y);while(st.length){const w=st.pop();if(w===y){y.v=E(6);break}if(!seen.has(w))seen.add(w),st.push(...nbs(w))}}
const get=(c,r)=>{const x=cells[r*32+c];if(!x)return null;if(!x.a)return x.v;return x.v??=ev(x.a)??0};
const rect=n=>n[0]=='g'?n[1]:null;
const all=(q,j)=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=(j??q[2]);c++)o.push(get(c,r));return o};
const S=x=>x.reduce((s,v)=>s+v,0);
const Z=n=>{const v=N(ev(n));return er(v)?v:Math.trunc(v)};
const look=(v,l,t)=>{let k=-1;for(let j=0;j<l.length;j++){const x=l[j];if(typeof x!=typeof v)continue;const d=O(x,v);if(t==0){if(d==0)return j}else if(t==1?d<=0:d>=0)k=j;else break}return k};
const side=(a,l)=>{const t=T(ev(a[0]));if(er(t))return t;const n=a[1]?Z(a[1]):1;if(er(n))return n;if(n<0)return V;return l?t.slice(0,n):n?t.slice(-n):''};
const part=(a,k)=>{let n=N(ev(a[0]));if(er(n))return n;n=Math.floor(n);if(n<61||n>2958465)return Y;const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const agg=(a,f)=>{const o=[];for(const n of a){const q=rect(n);if(q)for(const v of all(q)){if(er(v))return v;if(v===+v)o.push(v)}else{const v=N(ev(n));if(er(v))return v;o.push(v)}}return f(o)};
const H={SUM:[99,a=>agg(a,x=>fin(S(x)))],AVERAGE:[99,a=>agg(a,x=>x.length?fin(S(x)/x.length):E(0))],MIN:[99,a=>agg(a,x=>x.sort((a,b)=>a-b)[0]??0)],MAX:[99,a=>agg(a,x=>x.sort((a,b)=>b-a)[0]??0)],COUNT:[99,a=>{let n=0;
for(const x of a){const q=rect(x);if(q)for(const v of all(q))n+=v===+v;else{const v=ev(x);n+=v===+v||typeof v=='boolean'||typeof v=='string'&&!er(N(v))}}return n}],IF:[203,a=>{const c=B(ev(a[0]));if(er(c))return c;return c?ev(a[1]):a[2]?ev(a[2]):false}],VLOOKUP:[304,a=>{const v=ev(a[0]);if(er(v))return v;if(v==null)return X;const q=rect(a[1]);if(!q)return V;const col=Z(a[2]);if(er(col))return col;const ap=a[3]?B(ev(a[3])):true;if(er(ap))return ap;if(col<1)return V;if(col>q[2]-q[0]+1)return E(2);const k=look(v,all(q,q[0]),ap?1:0);return k<0?X:get(q[0]+col-1,q[1]+k)}],INDEX:[203,a=>{const q=rect(a[0]);if(!q)return V;let r=Z(a[1]);if(er(r))return r;let c=1;if(a[2]){c=Z(a[2]);if(er(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E(2);return get(q[0]+c-1,q[1]+r-1)}],MATCH:[203,a=>{const v=ev(a[0]);if(er(v))return v;if(v==null)return X;const q=rect(a[1]);if(!q)return V;let t=1;if(a[2]){t=Z(a[2]);if(er(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return X;const k=look(v,all(q),t);return k<0?X:k+1}],CONCAT:[99,a=>{let s='';for(const x of a){const q=rect(x);for(const v of q?all(q):[ev(x)]){const t=T(v);if(er(t))return t;s+=t}}return s}],LEFT:[102,a=>side(a,1)],RIGHT:[102,a=>side(a,0)],LEN:[101,a=>{const t=T(ev(a[0]));return er(t)?t:t.length}],DATE:[303,a=>{const y=Z(a[0]);if(er(y))return y;const m=Z(a[1]);if(er(m))return m;const d=Z(a[2]);if(er(d))return d;if(y<1900||y>9999)return Y;const s=(Date.UTC(y,m-1,d)-EP)/864e5;return s>=61&&s<=2958465?s:Y}],YEAR:[101,a=>part(a,0)],MONTH:[101,a=>part(a,1)],DAY:[101,a=>part(a,2)],};
function ev(n){const[k,a,b,c]=n;if(k=='l')return a;if(k=='m')return E(3);if(k=='g')return b?get(a[0],a[1]):V;if(k=='n'){const v=a=='+'?ev(b):N(ev(b));return a=='+'||er(v)?v:-v}if(k=='p'){const v=N(ev(a));return er(v)?v:v/100}if(k=='f'){const F=H[a];if(!F)return E(3);const d=n[2],w=F[0];return d.length<(w/100|0)|d.length>w%100?V:F[1](d)}
const l=ev(b),r=ev(c);if(a=='&'){const s=T(l);if(er(s))return s;const t=T(r);return er(t)?t:s+t}if(/^[=<>]/.test(a)){if(er(l))return l;if(er(r))return r;const d=O(l,r);return a=='='?d==0:a=='<>'?d!=0:a[0]=='<'?(a[1]=='='?d<=0:d<0):a[1]=='='?d>=0:d>0}const x=N(l);if(er(x))return x;const y=N(r);if(er(y))return y;if(a!='^')return a=='/'?y==0?E(0):fin(x/y):fin(a=='+'?x+y:a=='-'?x-y:x*y);if(x==0)return y==0?Y:y<0?E(0):0;const p=x**y;return p!=p?Y:fin(p)}
return fs.map(x=>{const v=get(x.c,x.r);return x.f+'\t'+(er(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v||0)+'\n'}).join('')}
for(const id of f.readdirSync(I)){const d=U+'/'+id;f.mkdirSync(d,{recursive:true});f.writeFileSync(d+'/values.txt',wb(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}