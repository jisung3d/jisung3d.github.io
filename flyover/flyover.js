'use strict';
const isKo=document.documentElement.lang==='ko';
function buildDistrict(){
 const mesh=[],splat=[],shade=[],C={},rgb=v=>typeof v==='string'?(C[v]||=v.match(/../g).map(c=>parseInt(c,16))):v;
 const mix=(a,b,t)=>rgb(a).map((v,i)=>v+(rgb(b)[i]-v)*t);
 let seed=92031;
 const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 const select=xs=>xs[Math.floor(rand()*xs.length)];
 function quad(a,b,c,d,t){mesh.push([a,b,c,rgb(t)],[a,c,d,rgb(t)])}
 const plane=(x,y,X,Y,z,t)=>quad([x,y,z],[X,y,z],[X,Y,z],[x,Y,z],t);
 const front=(x,X,y,z,Z,t)=>quad([x,y,z],[X,y,z],[X,y,Z],[x,y,Z],t);
 const side=(y,Y,x,z,Z,t)=>quad([x,y,z],[x,Y,z],[x,Y,Z],[x,y,Z],t);
 function box(x,y,X,Y,z,Z,t,wall,end){
   let a=wall||mix(t,'71859d',.14),b=end||mix(a,'425b80',.26);
   plane(x,y,X,Y,Z,t);front(x,X,Y,z,Z,a);front(x,X,y,z,Z,mix(a,'627da1',.16));
   side(y,Y,X,z,Z,b);side(y,Y,x,z,Z,mix(a,'537998',.10));
 }
 function rail(x,y,X,Y,z,Z,d,t){
   box(x,y,X,y+d,z,Z,t);box(x,Y-d,X,Y,z,Z,t);
   box(x,y+d,x+d,Y-d,z,Z,t);box(X-d,y+d,X,Y-d,z,Z,t);
 }
 function disk(x,y,z,rx,ry,t,n=14){
   for(let i=0;i<n;i++){let phi=i*6.283185/n,a=phi+6.283185/n;
    mesh.push([[x,y,z],[x+Math.cos(phi)*rx,y+Math.sin(phi)*ry,z],[x+Math.cos(a)*rx,y+Math.sin(a)*ry,z],rgb(t)])}
 }
 function rod(a,b,r,t){
   const [x,y,z]=a,[X,Y,Z]=b;
   quad([x-r,y,z],[x+r,y,z],[X+r,Y,Z],[X-r,Y,Z],t)
 }
 function building(x,y,X,Y,N,M,K,kind){
   const H=.745,Z=N*H+.28;
   const wall=['f3f4ed','e8e8e1','e4ab84','f8f4e9'][kind],edge=['f6f5ee','e4eee9','efd7ba','ffffff'][kind];
   const blue=['245578','376673','374f64','4f7290'][kind],sky=['88caef','9fdad8','a9cdde','a5c9ea'][kind];
   const band=kind===2?.20:.085;
   box(x,y,X,Y,0,Z,edge,wall);
   for(let n=0;n<N;n++){
    let z=.155+n*H,ratio=n/N;
    for(const [len,m,yaxis,offset,sgn] of [[X-x,M,false,Y,1],[X-x,M,false,y,-1],[Y-y,K,true,X,1],[Y-y,K,true,x,-1]]){
      let start=yaxis?y:x;
      function face(a,b,d,f,g,t){
       let color=yaxis?mix(t,sgn>0?'253e66':'7797b9',sgn>0?.3:.12):sgn===1?t:mix(t,'526e89',.19);
       if(yaxis)side(a,b,offset+d*sgn,f,g,color);else front(a,b,offset+d*sgn,f,g,color)
      }
      face(start,start+len,.003,z,z+H,wall);
      for(let i=0;i<m;i++){
       let a=start+len*i/m+band*.46,b=start+len*(i+1)/m-band*.46;
       let l=z+band*.65,h=z+H-band*.6;
       const tint=Math.min(.97,.25+.48*ratio+.22*rand()+.13*Math.sin(i*.75+n*.3)-(rand()<.13?.3:0));
       face(a,b,.009,l,h,'355165');
       let glass=mix(blue,sky,tint);
       face(a+.018,b-.018,.014,l+.015,h-.036,glass);
       face(a+.018,b-.018,.018,h-.13,h-.038,mix(glass,'ffffff',.19));
       if(kind!==2)face(a+.018,b-.018,.018,l+.019,l+.095,mix(glass,'153653',.23));
       if((kind===1||kind===2)&&i%2===0)face((a+b)/2-.012,(a+b)/2+.012,.021,l,h,'617787');
       if(n===0&&i%3===0)face(a+.02,b-.02,.023,l+.06,l+.36,'416781');
      }
    }
    if(kind!==2||n===0||n===N-1)box(x-.063,y-.063,X+.063,Y+.063,z+H-.041,z+H+.046,edge,edge);
   }
   if(kind===0||kind===3){
    for(let i=0;i<=M;i+=kind===0?3:2){
     let a=x+(X-x)*i/M;
     for(const f of [Y+.05,y-.05])box(a-.042,f-.048,a+.042,f+.048,.1,Z,'f4f4ec');
    }
   }
   plane(x+.06,y+.06,X-.06,Y-.06,Z+.004,'c3cdd3');
   rail(x-.045,y-.045,X+.045,Y+.045,Z,Z+.127,.094,'fbfaf2');
   const ww=(X-x)*.42,hh=(Y-y)*.37;
   box(x+.3,y+.29,x+ww,y+hh,Z+.007,Z+.42,'e6e9e9','c4cfd4');
   box(x+.245,y+.24,x+ww+.04,y+hh+.04,Z+.41,Z+.485,'f9f7f1');
   for(let n=0;n<3;n++){
    let v=x+.25+n*.396;
    box(v,Y-.807,v+.345,Y-.39,Z+.01,Z+.19,'e5e8e5');
    disk(v+.17,Y-.599,Z+.196,.139,.139,'758b9b',12);
    disk(v+.17,Y-.599,Z+.202,.056,.056,'b5c6cf',8);
   }
   for(let q=0;q<3;q++)for(let r=0;r<2;r++){
     let a=X-.27-(q+1)*.344,b=Y-.36-(r+1)*.55;
     box(a,b,a+.31,b+.51,Z+.02,Z+.12,'577991');
     plane(a+.136,b,a+.15,b+.51,Z+.127,'a9bfd0')
   }
   let mid=(x+X)/2;
   box(mid-.64,Y+.021,mid+.64,Y+.15,.02,.75,'364c64');
   front(mid-.24,mid+.24,Y+.155,.08,.72,'81b9ce');
   front(mid-.015,mid+.015,Y+.157,.08,.72,'c5d7da');
   box(mid-.83,Y+.01,mid+.83,Y+.58,.765,.85,kind===2?'2a727e':'e8ebed');
 }
 // A 3D street block with two intersecting streets, paved sidewalks and planted areas.
 box(-7.53,-5.65,7.53,5.65,-.58,-.48,'b9c9d7','c2cdd9','91aac3');
 box(-7.58,-5.7,7.58,5.7,-.48,-.09,'e6ebef','e3eaf1','ccd8e6');
 box(-7.58,-5.7,7.58,5.7,-.09,0,'d8dadd','becbd2');
 const road='738394',paint='f8faf3';
 plane(-7.58,2.10,7.58,4.18,.006,road);plane(-6.97,-5.7,-5.14,5.7,.009,road);
 for(let i=0;i<11;i++)plane(-4.5+i*1.12,3.115,-3.9+i*1.12,3.162,.017,paint)
 for(let i=0;i<7;i++)plane(-6.08,-5.45+i*1.055,-6.038,-4.88+i*1.055,.018,paint)
 for(const y of [2.226,4.032])plane(-5.09,y,7.58,y+.031,.022,paint);
 for(const x of [-6.84,-5.29])plane(x,-5.7,x+.03,2.075,.021,paint);
 for(let n=0;n<8;n++){
  for(const x of [-4.96,3.53])plane(x,2.29+n*.22,x+.58,2.394+n*.22,.027,paint)
  plane(-6.85+n*.22,1.43,-6.74+n*.22,2,.028,paint)
 }
 for(const [x,y,X,Y] of [[-5.14,-5.7,7.58,2.10],[-5.14,4.18,7.58,5.7],[-7.58,-5.7,-6.97,2.10],[-7.58,4.18,-6.97,5.7]]){
   box(x,y,X,Y,.012,.07,'e5e4de','ebefef');
   for(let i=x+.68;i<X;i+=.68)plane(i-.012,y,i,Y,.075,'ced2d0');
   for(let j=y+.62;j<Y;j+=.62)plane(x,j-.012,X,j,.076,'d1d4d3')
 }
 function lawn(x,y,X,Y){
   box(x-.057,y-.057,X+.057,Y+.057,.077,.155,'f2f3ea');
   plane(x,y,X,Y,.16,'8cbb67');
   for(let i=0;i<28;i++){
     let a=x+rand()*(X-x-.1),b=y+rand()*(Y-y-.12);
     plane(a,b,a+.098,b+.109,.168,select(['a8c978','9ac568','88b85e']))
   }
 }
 lawn(-4.96,-5.46,7.33,-4.18);lawn(5.81,-3.95,7.31,1.83);
 lawn(-4.69,4.81,-1.45,5.56);lawn(.03,4.75,2.93,5.56);lawn(4.62,4.8,7.22,5.56);
 lawn(2.74,-.48,5.33,1.01);
 building(-4.22,-3.48,-.6,.36,7,9,8,0);
 building(-.38,-2.89,2.16,.44,3,6,7,1);
 building(2.54,-3.76,5.51,-.95,4,6,6,2);
 function car(x,y,t,turn=0){
   function part(a,b,A,B,z,Z,col){if(turn)box(x+b,y+a,x+B,y+A,z,Z,col);else box(x+a,y+b,x+A,y+B,z,Z,col)}
   part(-.37,-.185,.37,.185,.023,.15,'243747');part(-.45,-.19,.45,.19,.089,.226,t);
   part(-.285,-.177,.223,.177,.22,.327,'365468');part(-.182,-.164,.133,.164,.322,.356,t);
   for(const a of [-.315,.247])for(const b of [-.199,.177])part(a,b,a+.09,b+.025,.035,.157,'20394f');
   for(const b of [-.15,.07])part(.443,b,.456,b+.084,.15,.204,'fdf6dc');
 }
 car(-2.78,2.62,'dee8ea');car(.67,3.65,'357cc7');car(5.88,2.65,'faf7e9');car(-5.59,-1.42,'e8f3f5',1);car(-6.46,-3.88,'ecb257',1);
 function bench(x,y){
   box(x-.37,y-.106,x+.37,y+.106,.191,.242,'ab7448');box(x-.37,y+.085,x+.37,y+.128,.24,.388,'dba773');
   for(const f of [-.27,.23])box(x+f,y-.079,x+.052+f,y+.079,.064,.2,'3b5364')
 }
 bench(-.91,4.79);bench(4.15,4.89);bench(4.15,1.26);
 for(let [x,y,d] of [[-4.3,1.9,1],[2,1.9,1],[6.77,1.9,1],[-2.28,4.37,-1],[3.2,4.35,-1]]){
   box(x-.027,y-.027,x+.027,y+.027,.08,1.19,'445c6c');
   box(x-.046,y+Math.min(-.05,d*.365),x+.046,y+Math.max(.05,d*.365),1.16,1.211,'546f80');
   box(x-.06,y+d*.34-.12,x+.06,y+d*.34+.12,1.13,1.217,'9cb1b8')
 }

 const trees=[[-4.69,-3.57,.78],[-4.65,-1.56,.65],[-4.52,1.02,.68],[-3.51,1.42,.49],[-1.13,1.26,.73],[.07,1.32,.49],[2.49,1.03,.75],[3.41,.2,.76],[4.98,.16,.9],[6.46,-.45,1.22],[6.43,-2.68,.95],[6.61,-4.54,.89],[-3.3,-4.71,.95],[-.49,-4.64,1.13],[1.28,-4.82,1.02],[4.56,-4.77,.73],[-4.15,5.1,.66],[-2.73,5.11,.64],[.76,5.16,.65],[2.11,5.15,.62],[5.36,5.19,.8],[6.74,5.08,.58]];
 for(const [x,y,k] of trees){
   if(y>1&&y<2||x< -4.55){box(x-.315*k,y-.315*k,x+.315*k,y+.315*k,.082,.135,'b4bca5');disk(x,y,.139,k*.28,k*.28,'837d61')}
   box(x-.058*k,y-.058*k,x+.058*k,y+.058*k,.11,1.94*k,'876244','755741');
   for(let j of [-1,1]){
    rod([x,y,k*.82],[x+.43*k*j,y+.13*j,k*1.63],.032*k,'775845');
    rod([x,y,k*.98],[x+.18*j*k,y-.42*k*j,k*1.71],.032*k,'72543b')
   }
   let spring=rand(),green=mix('217450','78a733',spring);
   for(let i=0;i<10;i++){
    const p=i*2.4,hr=.61*Math.sqrt(i/10),cx=Math.cos(p)*hr,cy=Math.sin(p)*hr,cz=2.55-1.34*hr+.26*(rand()-.5);
    shade.push([x+k*cx,y+k*cy,k*cz,.413*k]);
    for(let q=0;q<92;q++){
     let a=rand()*6.283,b=rand()*2-1,r=.478*Math.cbrt(rand()),h=Math.sqrt(1-b*b)*r;
     let dx=cx+h*Math.cos(a),dy=cy+h*Math.sin(a),dz=cz+r*b;
     const X=x+k*dx,Y=y+k*dy,Z=k*dz,v=rand()*6.28,R=(.182+.207*rand())*k;
     const phi=q*2.39996+i*.392,cp=Math.cos(phi),sp=Math.sin(phi),tilt=.5+.49*Math.sin(q*1.89+i),ct=Math.sqrt(1-tilt*tilt);
     const corner=j=>{let w=v+j*2.0944,u=R*Math.cos(w),l=R*Math.sin(w);return [X+u*cp-l*tilt*sp,Y+u*sp+l*tilt*cp,Z+ct*l]};
     let light=Math.min(1,Math.max(0,.38*(dz-1.42)-.34*dx+.16*dy+rand()*.54-.15));
     const tint=light<.45?mix('114936',green,light/.45):mix(green,mix('8bc750','c2d956',spring),(light-.45)/.55);
     splat.push([corner(0),corner(1),corner(2),tint,[X,Y,Z]])
    }
   }
 }
 return {mesh,splat,shade}
}
function cityRenderer(){
 const {mesh,splat,shade}=buildDistrict(),N=1024,map=new Float32Array(N*N).fill(-5),R=N/21;
 const sun=p=>[(p[0]+.58*p[2])*R+N*.43,(p[1]-.29*p[2])*R+N*.55,p[2]];
 let w=N,h=N,pixels,depth=map;
 function raster(A,B,C,col,alpha,ignore){
   const x0=A[0],y0=A[1],x1=B[0],y1=B[1],x2=C[0],y2=C[1];
   const den=(y1-y2)*(x0-x2)+(x2-x1)*(y0-y2);if(Math.abs(den)<.001)return;
   const l=Math.max(0,Math.floor(Math.min(x0,x1,x2))),r=Math.min(w-1,Math.ceil(Math.max(x0,x1,x2))),top=Math.max(0,Math.floor(Math.min(y0,y1,y2))),btm=Math.min(h-1,Math.ceil(Math.max(y0,y1,y2)));
   const au=(y1-y2)/den,av=(x2-x1)/den,bu=(y2-y0)/den,bv=(x0-x2)/den;
   for(let j=top;j<=btm;j++){
    let a=au*(l+.5-x2)+av*(j+.5-y2),b=bu*(l+.5-x2)+bv*(j+.5-y2),t=j*w+l;
    for(let i=l;i<=r;i++,a+=au,b+=bu,t++){
     const c=1-a-b;if(a<-.00001||b<-.00001||c<-.00001)continue;
     const z=a*A[2]+b*B[2]+c*C[2],m=t*4;
     if(!ignore&&z+1e-6<depth[t])continue;
     if(!col){depth[t]=z;continue}
     if(!alpha){
       depth[t]=z;
       const u=(a*A[3]+b*B[3]+c*C[3])|0,v=(a*A[4]+b*B[4]+c*C[4])|0;
       const test=a*A[5]+b*B[5]+c*C[5]+.063,idx=v*N+u;
       let dark=(+(map[idx]>test)+ +(map[idx+1]>test)+ +(map[idx+N]>test)+ +(map[idx+1+N]>test))*.25;
       pixels[m]=col[0]*(1-.29*dark);pixels[m+1]=col[1]*(1-.223*dark);pixels[m+2]=col[2]*(1-.13*dark);pixels[m+3]=255;
     }else{
       const s=27*a*b*c,k=.93*s*s,old=pixels[m+3]/255*(1-k),sum=old+k;if(sum<.002)continue;
       for(let d=0;d<3;d++)pixels[m+d]=(old*pixels[m+d]+k*col[d])/sum;
       pixels[m+3]=sum*255;
     }
    }
   }
 }
 for(const f of mesh)raster(sun(f[0]),sun(f[1]),sun(f[2]),null);
 for(const t of shade){
   const [x,y,z]=sun(t),r=t[3]*R;
   for(let j=Math.floor(y-r);j<=y+r;j++)for(let i=Math.floor(x-r);i<=x+r;i++){
     if((i-x)**2+(j-y)**2<r*r)map[j*N+i]=Math.max(map[j*N+i],z)
   }
 }
 const prep=faces=>{for(const f of faces)for(let i=0;i<3;i++){const p=f[i];if(p.length===3){const s=sun(p);p.push(s[0],s[1],[])}}}
 prep(mesh);prep(splat);
 return function render(width,height,yaw,elev,zoom,mode,check){
   w=width;h=height;
   if(!pixels||pixels.length!==w*h*4){pixels=new Uint8ClampedArray(w*h*4);depth=new Float32Array(w*h)}
   pixels.fill(0);depth.fill(-1e6);
   const rad=Math.PI/180,s=Math.sin(yaw*rad),c=Math.cos(yaw*rad),se=Math.sin(elev*rad),ce=Math.cos(elev*rad);
   const scale=.96*zoom*Math.min(w/19.02,h/(2*Math.max(9.48*se+ce*1.81,5.63*se+ce*4.76)));
   function project(p){
     const x=p[0],y=p[1],z=p[2]-1.23,q=s*x+c*y;
     let o=p[5]||[];o[0]=w/2+scale*(c*x-s*y);o[1]=h/2+scale*(se*q-ce*z);o[2]=ce*q+se*z;o[3]=p[3];o[4]=p[4];o[5]=p[2];return o
   }
   if(mode!==2)for(const f of mesh)raster(project(f[0]),project(f[1]),project(f[2]),f[3],false,false)
   if(mode!==1){
    for(const t of splat){let p=t[4];t[5]=ce*(s*p[0]+c*p[1])+se*p[2]}
    splat.sort((a,b)=>a[5]-b[5]);
    for(const t of splat)raster(project(t[0]),project(t[1]),project(t[2]),t[3],true,!check);
   }
   return {data:pixels,w,h,anchors:[project([-2.94,-1.82,6.02]),project([6.45,-.45,2.62])]}
 }
}
'use strict';
const $=sel=>document.querySelector(sel),$$=sel=>[...document.querySelectorAll(sel)];
const canvas=$('#city'),ctx=canvas.getContext('2d'),render=cityRenderer(),modes=$$('.modes button'),depth=$('#depth'),spin=$('#spin'),expand=$('#expand');
const clamp=(v,min,max)=>Math.min(max,Math.max(min,v)),deg=v=>(v+3600)%360;
let yaw=31,pitch=30,zoom=1,mode=0,auto=false,big=false,drag=null,ticket,previous=0,moveTimer,scaling=false;
const request=()=>{if(!ticket)ticket=requestAnimationFrame(paint)};
function paint(t){
 ticket=0;
 if(auto){yaw=deg(yaw+Math.min(90,t-previous)*.014);previous=t}
 const fast=drag||auto||scaling;
 const w=canvas.clientWidth,h=canvas.clientHeight;
 if(!w||!h)return;
 const ratio=Math.min(fast?1:2,(fast?623:1600)/Math.max(w,h));
 let W=Math.round(ratio*w),H=Math.round(ratio*h);
 if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
 const {data,anchors}=render(W,H,yaw,pitch,zoom,mode,depth.checked);
 ctx.putImageData(new ImageData(data,W,H),0,0);
 $$('.marker').forEach((e,i)=>{
   const x=anchors[i][0]/W,y=anchors[i][1]/H;
   e.classList.toggle('out',!!fast||mode===(i?1:2)||Math.abs(yaw-31)>7||Math.abs(pitch-30)>5||Math.abs(zoom-1)>.05||big);
   e.style.top=y*100+'%';e.style.left=x*100+'%';
 });
 if(auto)request();
}
function rotate(on){
 auto=on;spin.setAttribute('aria-pressed',String(on));previous=performance.now();
 spin.title=on?(isKo?'자동 회전 정지':'Pause rotation'):(isKo?'자동 회전':'Auto-rotate');spin.setAttribute('aria-label',spin.title);request()
}
spin.onclick=()=>rotate(!auto);
function magnify(factor){
 zoom=clamp(zoom*factor,.72,2.7);
 $('#less').disabled=zoom<=.72;$('#more').disabled=zoom>=2.7;request()
}
function reset(){rotate(false);yaw=31;pitch=30;zoom=1;magnify(1)}
$('#reset').onclick=reset;
$('#less').onclick=()=>magnify(1/1.16);$('#more').onclick=()=>magnify(1.16);
canvas.addEventListener('wheel',e=>{
 if(e.metaKey||e.ctrlKey)return;
 const factor=Math.exp(clamp(-e.deltaY*.0015,-.24,.24));
 if((zoom===2.7&&factor>1)||(zoom===.72&&factor<1))return;
 e.preventDefault();scaling=true;magnify(factor);clearTimeout(moveTimer);moveTimer=setTimeout(()=>{scaling=false;request()},154)
},{passive:false});
canvas.addEventListener('pointerdown',e=>{
 if(drag||e.button!==0)return;rotate(false);canvas.setPointerCapture(e.pointerId);
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,a:yaw,p:pitch,w:Math.min(canvas.clientWidth,canvas.clientHeight*1.5)}
});
canvas.addEventListener('pointermove',e=>{
 if(!drag||e.pointerId!==drag.id)return;
 yaw=deg(drag.a-(e.clientX-drag.x)*255/drag.w);pitch=clamp(drag.p+(e.clientY-drag.y)*104/drag.w,9,79);request()
});
for(const name of ['pointerup','lostpointercapture','pointercancel'])canvas.addEventListener(name,e=>{if(e.pointerId===drag?.id){drag=null;request()}});
canvas.onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','-','_','+','=','r','R',' '].includes(e.key))return;
 e.preventDefault();
 if(e.key===' '){rotate(!auto);return}
 rotate(false);if(e.key==='ArrowLeft')yaw=deg(yaw-8);if(e.key==='ArrowRight')yaw=deg(yaw+8);
 if(e.key==='ArrowUp')pitch=clamp(pitch+5,9,79);if(e.key==='ArrowDown')pitch=clamp(pitch-5,9,79);
 if(['+','='].includes(e.key))magnify(1.16);if(['-','_'].includes(e.key))magnify(1/1.16);if(e.key.toLowerCase()==='r')reset()
};
function setBig(on){
 big=on;document.body.classList.toggle('big',on);expand.setAttribute('aria-pressed',String(on));
 expand.title=on?(isKo?'크게 보기 닫기':'Exit expanded view'):(isKo?'크게 보기':'Expand view');expand.setAttribute('aria-label',expand.title);
 $$('.topBar,.story,aside,.article,footer').forEach(e=>e.inert=on);
 $('#depthText').hidden=true;$('#aboutDepth').setAttribute('aria-expanded','false');request()
}
expand.onclick=()=>setBig(!big);
function choose(i){
 mode=i;modes.forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));depth.disabled=mode!==0;
 $('#modeText').textContent=[depth.checked?(isKo?'건물에 가려진 잎은 보이지 않습니다.':'The building hides the leaves behind it.'):(isKo?'건물 뒤에 있는 잎도 벽 위에 겹쳐 보입니다.':'Leaves behind the wall show through it.'),(isKo?'건물, 도로, 나무줄기를 이루는 면만 보입니다.':'Only the buildings, streets and tree trunks remain.'),(isKo?'수관을 이루는 반투명 삼각형만 보입니다.':'Only the translucent triangles in the tree crowns remain.')][mode];request();
}
modes.forEach((b,i)=>b.onclick=()=>choose(i));depth.onchange=()=>choose(mode);
function hint(on){$('#depthText').hidden=!on;$('#aboutDepth').setAttribute('aria-expanded',String(on))}
$('#aboutDepth').onclick=()=>hint($('#depthText').hidden);
function navOpen(on){$('#menu').setAttribute('aria-expanded',String(on));$('#mainnav').classList.toggle('open',on)}
$('#menu').onclick=()=>navOpen(!$('#mainnav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))navOpen(false);if(!e.target.closest('.depthrow'))hint(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){navOpen(false);hint(false);if(big)setBig(false)}});
/* Keep the visible section when a reader switches languages or shares a link. */
function readingAnchor(){
 const bar=document.querySelector('.topBar').getBoundingClientRect().bottom;
 const fragment=location.hash ? document.getElementById(location.hash.slice(1)) : null;
 if(fragment){
  const r=fragment.getBoundingClientRect();
  if(r.height&&r.top<=bar+28&&r.bottom>bar)return location.hash;
 }
 let anchor='';
 for(const s of document.querySelectorAll('#places, .verified[id], #tower-profile[open], #waikiki, #render, #research, #patent')){
  const r=s.getBoundingClientRect();
  if(r.height && r.top<=bar+56 && r.bottom>bar){
   if(s.matches('[hidden], [data-category="num"]'))continue;
   anchor='#'+s.id;
  }
 }
 return anchor;
}
for(const link of document.querySelectorAll('.languages a')){
 link.addEventListener('click',event=>{
  if(link.hasAttribute('aria-current')){event.preventDefault();return}
  link.hash=readingAnchor();
 });
}

let toastTimer;
$('#share').onclick=async()=>{
 const url=new URL(location.href);url.hash=readingAnchor();url.search='';
 try{await navigator.clipboard.writeText(url.href);let n=$('#notice');n.textContent=(isKo?'링크를 복사했습니다.':'Link copied.');n.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>n.hidden=true,2100)}
 catch{ $('#linkUrl').value=url.href;$('#copyDialog').showModal();$('#linkUrl').select() }
};
const links=$$('#mainnav a'),targets=links.map(e=>$(e.hash));
function scrollNav(){
 let active=targets.reduce((j,s,i)=>s.getBoundingClientRect().top<=135?i:j,0);
 links.forEach((e,i)=>i===active?e.setAttribute('aria-current','location'):e.removeAttribute('aria-current'));
 if(auto&&!big&&canvas.getBoundingClientRect().bottom<0)rotate(false)
}
window.addEventListener('scroll',scrollNav,{passive:true});scrollNav();
document.addEventListener('visibilitychange',()=>{if(document.hidden)rotate(false)});
new ResizeObserver(request).observe(canvas);request();
function footprints(){
 const gamma=+$('#exponent').value;$('output').textContent=gamma.toFixed(2);
 $$('.three canvas').forEach((el,kind)=>{
   const W=400,H=258;el.width=W;el.height=H;
   const data=new Uint8ClampedArray(4*W*H);
   for(let j=0;j<H;j++)for(let i=0;i<W;i++){
     const x=(i+.5)/W,y=(j+.5)/H;
     const p=(.82-y)/.72,r=(x-.14-.36*p)/.72,q=1-p-r;
     const inTri=p>=0&&q>=0&&r>=0;
     const f=x-.5,g=y-.58;
     let a=kind===2?Math.exp(-.5*((f/.139)**2+((g-.21*f)/.116)**2)):inTri?(kind===0?1:(27*p*q*r)**gamma):0;
     if(kind===1&&inTri&&Math.min(p,q,r)<.006)a=Math.max(a,.32);
     const idx=4*(j*W+i);data[idx]=34;data[idx+1]=96;data[idx+2]=231;data[idx+3]=255*a;
   }
   el.getContext('2d').putImageData(new ImageData(data,W,H),0,0)
 })
}
$('#exponent').oninput=footprints;footprints();
const observer=new IntersectionObserver(items=>{
 if(!items.some(x=>x.isIntersecting))return;observer.disconnect();
 $$('.depthCompare canvas').forEach((el,i)=>{
   let w=720,h=436;el.width=w;el.height=h;const frame=render(w,h,22,19,1.24,0,!i);
   el.getContext('2d').putImageData(new ImageData(frame.data,w,h),0,0)
 })
},{rootMargin:'350px'});
observer.observe($('.depthCompare'));


/* Two published opacity functions evaluated on the same projected triangle. */
(()=>{
 const input=$('#ptShape'), results=$$('#ptHeat canvas');
 function fields(t){
   const A=[24,169], B=[316,169], C=[t,23];
   const length=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
   const d=[length(B,C),length(C,A),length(A,B)],per=d[0]+d[1]+d[2];
   const center=weights=>[0,1].map(i=>weights[0]*A[i]+weights[1]*B[i]+weights[2]*C[i]);
   const centers=[center([1/3,1/3,1/3]),center(d.map(x=>x/per))];
   function sample(x,y){
     const c=(169-y)/146,b=(x-24-(t-24)*c)/292,a=1-b-c;
     if(Math.min(a,b,c)<=0)return [0,0];
     return [(27*a*b*c)**2,per*Math.min(a/d[0],b/d[1],c/d[2])];
   }
   return {A,B,C,centers,sample};
 }
 function draw(){
   const {A,B,C,centers,sample}=fields(Number(input.value));
   const gap=Math.hypot(centers[1][0]-centers[0][0],centers[1][1]-centers[0][1]);
   $('#ptDist').textContent=(100*gap/292).toFixed(1)+'%';
   const paints=[[26,82,197],[0,118,99]];
   results.forEach((el,k)=>{
     const g=el.getContext('2d'), w=el.width, h=el.height;
     const m=g.createImageData(w,h), data=m.data;
     for(let y=0;y<h;y++)for(let x=0;x<w;x++){
       const i=4*(y*w+x),z=sample((x+.5)/2,(y+.5)/2)[k];
       data[i]=paints[k][0]; data[i+1]=paints[k][1]; data[i+2]=paints[k][2]; data[i+3]=Math.round(255*z);
     }
     g.putImageData(m,0,0);g.save();g.scale(2,2);
     g.beginPath();g.moveTo(...A);g.lineTo(...B);g.lineTo(...C);g.closePath();
     g.lineWidth=1.35;g.strokeStyle='#7089a9';g.stroke();
     g.beginPath();g.arc(...centers[k],5,0,Math.PI*2);g.fillStyle='#fff';g.fill();
     g.lineWidth=1.8;g.strokeStyle='#102744';g.stroke();g.restore();
   });
 }
 input.addEventListener('input',draw);draw();
})();

/* Open the inline comparison at a readable scale, including on narrow screens. */
(()=>{
 const modal=$('#layerView'), pane=$('#layerScroll');
 for(const btn of $$('.layerOpen')){
   btn.addEventListener('click',()=>{
     const frame=btn.querySelector('.layerFrame').cloneNode(true);
     const img=frame.querySelector('img');
     frame.style.setProperty('--pix',img.getAttribute('width')+'px');
     img.loading='eager';
     pane.replaceChildren(frame);
     $('#layerTitle').textContent=btn.closest('li').querySelector('h3').textContent;
     $('#layerCredit').textContent=btn.closest('figure').querySelector('figcaption').textContent;
     modal.showModal();
     pane.scrollTop=0;
     pane.scrollLeft=0;
   });
 }
 modal.addEventListener('click',e=>{
   if(e.target!==modal)return;
   const r=modal.getBoundingClientRect();
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();
 });
 modal.addEventListener('close',()=>pane.replaceChildren());
})();

/* Independent report counts by z20 column, from the linked Oahu study. */
(()=>{
const cells=[["A1","21.284096,-157.838001",5067,16274,[[0,3938,9284],[1,1129,6990]]],["B1","21.284096,-157.837658",8914,34053,[[0,2869,9350],[1,1565,8252],[2,1443,7839],[3,3037,8612]]],["C1","21.284096,-157.837315",9757,64110,[[0,668,7586],[1,2513,19879],[2,2082,18506],[3,4494,18139]]],["D1","21.284096,-157.836971",3191,23909,[[0,564,9127],[1,791,5363],[2,845,5419],[3,991,4000]]],["E1","21.284096,-157.836628",2721,7686,[[0,2721,7686]]],["F1","21.284096,-157.836285",5886,34022,[[0,2395,15346],[1,3491,18676]]],["G1","21.284096,-157.835941",5069,15969,[[0,4358,10270],[1,711,5699]]],["H1","21.284096,-157.835598",7872,3269,[[0,7872,3269]]],["A2","21.283776,-157.838001",2489,9581,[[0,2489,9581]]],["B2","21.283776,-157.837658",4617,24694,[[0,2415,12432],[1,651,4197],[2,521,3316],[3,1030,4749]]],["C2","21.283776,-157.837315",1005,6132,[[0,689,5016],[2,67,347],[3,249,769]]],["D2","21.283776,-157.836971",142,2250,[[0,142,2250]]],["E2","21.283776,-157.836628",393,2239,[[0,393,2239]]],["F2","21.283776,-157.836285",4701,23564,[[0,2399,11705],[1,2302,11859]]],["G2","21.283776,-157.835941",5190,21179,[[0,3171,10598],[1,2019,10581]]],["H2","21.283776,-157.835598",5517,2552,[[0,5517,2552]]],["A3","21.283456,-157.838001",4257,26139,[[0,1978,15480],[1,2279,10659]]],["B3","21.283456,-157.837658",2133,11124,[[0,2133,11124]]],["C3","21.283456,-157.837315",538,4572,[[0,538,4572]]],["D3","21.283456,-157.836971",1311,7045,[[0,1311,7045]]],["E3","21.283456,-157.836628",1340,7449,[[0,1340,7449]]],["F3","21.283456,-157.836285",5679,5503,[[0,5679,5503]]],["G3","21.283456,-157.835941",6211,6610,[[0,6211,6610]]],["H3","21.283456,-157.835598",7377,6322,[[0,7377,6322]]],["A4","21.283136,-157.838001",6806,6982,[[0,6574,4802],[1,232,2180]]],["B4","21.283136,-157.837658",2922,9683,[[0,2922,9683]]],["C4","21.283136,-157.837315",3801,10718,[[0,3801,10718]]],["D4","21.283136,-157.836971",11305,8013,[[0,11305,8013]]],["E4","21.283136,-157.836628",6548,13811,[[0,6065,8358],[1,94,1652],[2,120,1685],[3,269,2116]]],["F4","21.283136,-157.836285",6414,40896,[[0,2578,10882],[1,759,8869],[2,844,9044],[3,2233,12101]]],["G4","21.283136,-157.835941",1343,14025,[[0,657,6470],[1,157,2172],[2,182,2892],[3,347,2491]]],["H4","21.283136,-157.835598",2370,7591,[[0,2370,7591]]],["A5","21.282816,-157.838001",7716,4170,[[0,7716,4170]]],["B5","21.282816,-157.837658",5500,4990,[[0,5500,4990]]],["C5","21.282816,-157.837315",7188,6330,[[0,7188,6330]]],["D5","21.282816,-157.836971",7847,7486,[[0,7847,7486]]],["E5","21.282816,-157.836628",9422,59153,[[0,3447,18586],[1,1633,17197],[2,4342,23370]]],["F5","21.282816,-157.836285",3810,37983,[[0,303,9192],[1,477,10475],[2,2538,17861],[3,492,455]]],["G5","21.282816,-157.835941",2621,25951,[[0,770,9378],[1,456,6209],[2,1395,10364]]],["H5","21.282816,-157.835598",5254,38245,[[0,626,7962],[1,613,8142],[2,854,8836],[3,3161,13305]]],["A6","21.282496,-157.838001",4839,23368,[[0,3502,12525],[2,596,6238],[3,741,4605]]],["B6","21.282496,-157.837658",5328,7697,[[0,5328,7697]]],["C6","21.282496,-157.837315",3006,6758,[[0,3006,6758]]],["D6","21.282496,-157.836971",8158,6080,[[0,8158,6080]]],["E6","21.282496,-157.836628",7703,15725,[[0,6467,10503],[1,191,2197],[2,509,3025],[3,536,0]]],["F6","21.282496,-157.836285",3325,10535,[[0,3110,8820],[1,215,1715]]],["G6","21.282496,-157.835941",6528,38582,[[0,1632,13398],[1,1523,10496],[2,3373,14688]]],["H6","21.282496,-157.835598",5645,35454,[[0,2660,12371],[1,471,5482],[2,418,7560],[3,2096,10041]]],["A7","21.282177,-157.838001",8931,20503,[[0,6851,10590],[2,1058,5491],[3,1022,4422]]],["B7","21.282177,-157.837658",7466,4712,[[0,7466,4712]]],["C7","21.282177,-157.837315",4923,5626,[[0,4923,5626]]],["D7","21.282177,-157.836971",4606,8415,[[0,4190,6738],[1,416,1677]]],["E7","21.282177,-157.836628",4447,13871,[[0,3192,6955],[1,1255,6916]]],["F7","21.282177,-157.836285",3327,23444,[[0,810,10014],[1,2517,13430]]],["G7","21.282177,-157.835941",5136,14561,[[0,4309,10940],[1,827,3621]]],["H7","21.282177,-157.835598",7772,7038,[[0,7772,7038]]],["A8","21.281857,-157.838001",8062,6354,[[0,8062,6354]]],["B8","21.281857,-157.837658",6934,5972,[[0,6934,5972]]],["C8","21.281857,-157.837315",4884,24836,[[0,3464,13450],[1,1420,11386]]],["D8","21.281857,-157.836971",1887,19647,[[0,987,9791],[1,900,9856]]],["E8","21.281857,-157.836628",3866,26020,[[0,1684,15193],[1,2182,10827]]],["F8","21.281857,-157.836285",6280,6576,[[0,6280,6576]]],["G8","21.281857,-157.835941",8167,5161,[[0,8167,5161]]],["H8","21.281857,-157.835598",4697,3473,[[0,4697,3473]]],["A9","21.281537,-157.838001",2605,2851,[[0,2605,2851]]],["B9","21.281537,-157.837658",8856,4159,[[0,8856,4159]]],["C9","21.281537,-157.837315",5312,12042,[[0,4996,9029],[1,316,3013]]],["D9","21.281537,-157.836971",5826,23012,[[0,4242,12236],[1,1584,10776]]],["E9","21.281537,-157.836628",11768,5207,[[0,11768,5207]]],["F9","21.281537,-157.836285",9008,2570,[[0,9008,2570]]],["G9","21.281537,-157.835941",8091,5795,[[0,8091,5795]]],["H9","21.281537,-157.835598",2501,5761,[[0,2474,5597],[1,27,164]]]];
const grid=$('#gridXY'),picks=$$('.quickPick button'),fmt=n=>n.toLocaleString('en-US');
const mark=(s)=>{const label=document.createElement('span');label.textContent=s;label.setAttribute('aria-hidden','true');grid.appendChild(label)};
mark('');for(const letter of 'ABCDEFGH')mark(letter);
const heatButtons=cells.map(([label,coord,s,m],i)=>{
 if(i%8===0)mark(String(1+Math.floor(i/8)));
 const btn=document.createElement('button'),v=s/11768;
 const title=label+(isKo?' · 스플랫 '+fmt(s)+'개 · 메시 '+fmt(m)+'면':' · '+fmt(s)+' splats · '+fmt(m)+' mesh faces');
 btn.title=title;btn.setAttribute('aria-label',title);
 btn.style.backgroundColor='rgb('+[230-209*v,242-176*v,255-89*v].map(Math.round).join(',')+')';
 if([44,65,68].includes(i))btn.textContent=label;
 btn.style.color=v>.53?'white':'#112854';
 btn.onclick=()=>select(i);
 btn.onkeydown=e=>{
 const delta={ArrowDown:8,ArrowUp:-8,ArrowRight:1,ArrowLeft:-1}[e.key];if(!delta)return;
 e.preventDefault();
 if((delta===1&&i%8===7)||(delta===-1&&i%8===0))return;
 const next=i+delta;if(next>=0&&next<cells.length){select(next);heatButtons[next].focus()}
 };
 grid.appendChild(btn);return btn
});
function select(i){
 const [label,coord,s,m,layers]=cells[i];
 heatButtons.forEach((btn,j)=>{btn.tabIndex=j===i?0:-1;btn.setAttribute('aria-pressed',String(j===i))});
 picks.forEach(btn=>btn.setAttribute('aria-pressed',String(Number(btn.dataset.heat)===i)));
 $('#cellIndex').textContent='z20 · x'+(64551+i%8)+' · y'+(460816+Math.floor(i/8));
 $('#cellName').textContent=label;$('#cellS').textContent=fmt(s);$('#cellM').textContent=fmt(m);
 $('#cellCenter').textContent=coord.replace(',',', ');
 $('#cellNote').textContent=(i===44?(isKo?'h3만 보면 스플랫 536개, 메시 0면입니다. 아래 구간에는 메시가 있습니다. ':'Layer h3 has 536 splats and no mesh faces. Lower layers contain mesh faces. '):i===65?(isKo?'수영장과 모래사장 사이 야자수를 찾기 위한 출발점입니다. ':'Look for the palms between the pool and the beach. '):i===68?(isKo?'72칸 중 스플랫 레코드가 가장 많습니다. ':'This cell has the most splat records of all 72 cells. '):'')+(isKo?'높이별 스플랫 수 · ':'Splats by height · ')+layers.map(([h,n])=>'h'+h+' '+fmt(n)).join(' / ');
 const btn=$('.heatBtns .coordCopy');btn.dataset.point=coord;btn.title=coord;btn.setAttribute('aria-label',label+(isKo?' 중심 좌표 복사 ':' · Copy center coordinates ')+coord);
 const app=$('.heatBtns .launch3d'),pin=$('.heatBtns .placeLink');
 app.href='maps://maps.apple.com/frame?center='+coord+'&distance=245&heading=24&map=hybrid&pitch=55&span=0.0018,0.0025';
 pin.href='https://maps.apple.com/place?coordinate='+coord+'&name=Waikiki%20'+label+'&map=hybrid';
 app.setAttribute('aria-label',label+(isKo?' 지도 앱에서 3D로 열기':' · Open in 3D in Maps'));pin.setAttribute('aria-label',label+(isKo?' 장소 핀 열기':' · Open map pin'))
}
picks.forEach(btn=>btn.onclick=()=>select(Number(btn.dataset.heat)));
select(65);
})();

function revealTowerStats(){if(location.hash==='#tower-profile')$('#tower-profile').open=true}
window.addEventListener('hashchange',revealTowerStats);revealTowerStats();
$('a[href="#tower-profile"]').addEventListener('click',()=>{$('#tower-profile').open=true});
const filterButtons=$$('.spotFilters button'),spotRows=$$('.primarySpots .spot');
filterButtons.forEach(button=>button.addEventListener('click',()=>{
 const choice=button.dataset.focus;
 filterButtons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 spotRows.forEach(row=>{row.hidden=choice!=='all'&&!row.dataset.category.split(' ').includes(choice)});
}));
$$('.coordCopy').forEach(button=>button.addEventListener('click',async()=>{
 const coordinates=button.dataset.point;
 try{
  await navigator.clipboard.writeText(coordinates);
  const n=$('#notice');n.textContent=(isKo?'좌표를 복사했습니다.':'Coordinates copied.');n.hidden=false;
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>{n.hidden=true},2100)
 }catch{
  $('#coordValue').value=coordinates;$('#coordDialog').showModal();$('#coordValue').select()
 }
}));
