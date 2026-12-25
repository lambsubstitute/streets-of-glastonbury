// Enemy sprites: loads the sheets exported from art/foes/*.aseprite (see export-sprites.bat) and hands out frames.
'use strict';
const FW=200,FH=156,FAX=100,FAY=138; // frame size and where the feet stand in it; every enemy faces right
function gem(p,x,y){p.part([['p',[x,y-7,x+4,y-3,x+4,y+3,x,y+6,x-4,y+3,x-4,y-3],['#7a3fae','#b678e6','#f0ccff']]],'#3a1c5c');p.line(x-1,y-5,x-1,y+3,'#fff')}
const FOE_ANIMS={},FOE_VARS={},_sheet={},_ff={};
for(const n in FOE_DATA){const k=n.replace(/\d+$/,'');FOE_VARS[k]=(FOE_VARS[k]||0)+1;FOE_ANIMS[k]=FOE_ANIMS[k]||FOE_DATA[n]}
const _ver=()=>{const v=document.documentElement.dataset.version;return v?'?v='+v:''};
const loadFoes=()=>Promise.all(Object.keys(FOE_DATA).map(n=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>{_sheet[n]=i;ok()};i.onerror=()=>no(new Error('Could not load img/foes/'+n+'.png'));i.src='img/foes/'+n+'.png'+_ver()})));
function foeFrame(kind,vi,anim,i){const n=kind+vi,k=n+anim+i;let c=_ff[k];if(c)return c;
 const[,x,y,w,h,ox,oy]=FOE_DATA[n][anim][i],m=mk(FW,FH);m[1].drawImage(_sheet[n],x,y,w,h,FAX-ox,FAY-oy,w,h);return _ff[k]=m[0]}
