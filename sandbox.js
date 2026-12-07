// ================== CHẾ ĐỘ TỰ DO (trước đây gọi là Sandbox) ==================
// Hòn đảo trống chia lưới: tự đặt đường, quy hoạch ô đất rồi xây công trình lên ô đất. Đường và ô đất tốn xu theo từng ô (xóa thì hoàn 50%), cầu miễn phí; công trình tốn xu và kiếm xu theo giây như chế độ Thường (bắt đầu 500 xu).
// Nạp SAU script.js. Chỉ khi địa chỉ có #sandbox thì tệp này mới thay các hàm của game thường.
// Bản lưu riêng nên không đụng tới thành phố ở chế độ thường.
(function(){
function go(on){save();location.hash=on?"sandbox":"";location.reload()}
// Menu "Chơi" (script.js) chọn thành phố Sandbox: mỗi thành phố có khóa lưu + tên riêng, được truyền qua localStorage trước khi tải lại với #sandbox
var DKEY="thanh-pho-xu-sandbox-v1",SBNAME="Tự do";
function rd(k){try{return localStorage.getItem(k)}catch(e){return null}}
var SKEY0=rd("tpx_sbkey")||DKEY;SBNAME=rd("tpx_sbname")||SBNAME;
// ---------- Các dạng đảo ----------
var N=160,C=SZ+GP,MG=100,MID=MG+N*C/2,ISLR=64*C;
// Con sông lớn chảy ngang qua đảo, uốn lượn nhẹ: tâm sông y = y0 + A·sin(k·x + p), nửa bề rộng bờ cỏ hw (đổi nhẹ dọc dòng).
var RIV={y0:MID+6*C,A:5.6*C,k:2*Math.PI/(56*C),p:.9,hw:7.2*C,wa:.12,wk:.00105,wp:2};
function riverEdge(x,y){ // >0: ngoài sông (bờ cỏ), <0: trong lòng sông
  var ph=x*RIV.k+RIV.p,m=RIV.A*RIV.k*Math.cos(ph),hw=RIV.hw*(1+RIV.wa*Math.sin(x*RIV.wk+RIV.wp));
  return Math.abs(y-RIV.y0-RIV.A*Math.sin(ph))/Math.sqrt(1+m*m)-hw;
}
// mảng đất bờ uốn lượn, tâm lệch (dx,dy) ô so với giữa bản đồ, bán kính r ô; ph xoay hình cho mỗi mảng một kiểu
function blob(x,y,dx,dy,r,ph){
  var px=x-MID-dx*C,py=y-MID-dy*C,a=Math.atan2(py,px)+ph;
  return r*C*(1+.11*Math.sin(2*a+1.3)+.08*Math.sin(3*a+4.1)+.05*Math.sin(5*a+2.2)+.02*Math.sin(9*a+.7))-Math.hypot(px,py);
}
// f(x,y)>0: trên cỏ. at: ô (so với giữa bản đồ) được đưa ra giữa màn hình khi vào chơi
var ISLES={
  river:{n:"Đảo sông",d:"Sông lớn chảy ngang",at:[0,0],f:function(x,y){return Math.min(blob(x,y,0,0,64,0),riverEdge(x,y))}},
  big:{n:"Đảo lớn",d:"Một khối đất liền",at:[0,0],f:function(x,y){return blob(x,y,0,0,64,2.4)}},
  group:{n:"Quần đảo",d:"5 đảo, nối bằng cầu",at:[0,0],f:function(x,y){
    return Math.max(blob(x,y,0,0,25,.4),blob(x,y,-46,-43,21,1.9),blob(x,y,47,-44,19,3.3),blob(x,y,45,45,22,5.1),blob(x,y,-45,46,18,.9))}},
  atoll:{n:"Vành khuyên",d:"Đầm giữa có đảo nhỏ",at:[0,-45],f:function(x,y){
    return Math.max(Math.min(blob(x,y,0,0,66,.7),-blob(x,y,0,0,29,2.1)),blob(x,y,0,0,10,4))}},
  bay:{n:"Trăng khuyết",d:"Ôm lấy một vịnh lớn",at:[0,-22],f:function(x,y){return Math.min(blob(x,y,0,0,65,1.2),-blob(x,y,6,44,39,.3))}}
};
function beachW(a){return 60+22*Math.sin(7*a+.5)} // bề rộng bãi cát

// ---------- Chọn dạng đảo trong hộp thoại tạo thành phố ----------
var picked="river";
function preview(cv2,f){ // hình xem trước vẽ từ đúng công thức của đảo
  var g=cv2.getContext("2d"),W=cv2.width,span=N*C*1.04,i,j;
  for(j=0;j<W;j++)for(i=0;i<W;i++){
    var x=MID+((i+.5)/W-.5)*span,y=MID+((j+.5)/W-.5)*span,v=f(x,y);
    g.fillStyle=v>0?"#8fcf6b":v>-170?"#ebd7a1":"#3fb2dd";g.fillRect(i,j,1,1);
  }
}
(function(){
  var modes=document.querySelector("#start .modes");if(!modes)return;
  var box=document.createElement("div");box.className="isles";box.hidden=true;
  box.innerHTML="<h3>Chọn dạng đảo</h3>";
  var list=document.createElement("div");list.className="isle-list";list.setAttribute("role","radiogroup");list.setAttribute("aria-label","Dạng đảo");
  box.appendChild(list);
  Object.keys(ISLES).forEach(function(k){
    var b=document.createElement("button");b.type="button";b.className="isle";b.dataset.isle=k;b.setAttribute("role","radio");
    var c=document.createElement("canvas");c.width=c.height=96;c.setAttribute("aria-hidden","true");preview(c,ISLES[k].f);
    var t=document.createElement("b"),d=document.createElement("small");t.textContent=ISLES[k].n;d.textContent=ISLES[k].d;
    b.appendChild(c);b.appendChild(t);b.appendChild(d);
    b.onclick=function(){pick(k)};list.appendChild(b);
  });
  function pick(k){
    picked=k;
    Array.prototype.forEach.call(list.children,function(b){var on=b.dataset.isle===k;b.classList.toggle("on",on);b.setAttribute("aria-checked",on)});
  }
  pick(picked);
  modes.parentNode.insertBefore(box,modes.nextSibling);
  var sb=modes.querySelector('[data-mode="sandbox"]');
  if(sb)new MutationObserver(function(){box.hidden=!sb.classList.contains("on")}).observe(sb,{attributes:true,attributeFilter:["class"]});
})();

window.tpxSandbox={enter:function(key,name){try{localStorage.setItem("tpx_sbkey",key);localStorage.setItem("tpx_sbname",name);localStorage.setItem("tpx_sbisle",picked)}catch(e){}go(true)}};

if(location.hash!=="#sandbox")return; // chế độ thường: không làm gì, menu Chơi sẽ gọi window.tpxSandbox.enter()

var TOTAL=N*N,ROAD=1,LAND=2,SKEY=SKEY0;
var cellsDirty=true;
var ROAD_COST=10,LAND_COST=40; // xu cho mỗi ô; xóa ô hoàn lại 50%
function cellCost(v){return v===ROAD?ROAD_COST:v===LAND?LAND_COST:0}
var tool=null; // null = di chuyển/chọn; "road" | "land" | "erase"

// dạng đảo của thành phố này: lấy từ bản lưu (bản cũ chưa ghi → đảo sông); thành phố mới thì theo lựa chọn trong menu
var ISLE=(function(){
  try{var d=JSON.parse(localStorage.getItem(SKEY));if(d&&d.g)return ISLES[d.isle]?d.isle:"river"}catch(e){}
  var k=rd("tpx_sbisle");return ISLES[k]?k:"river";
})();
function landF(x,y){return ISLES[ISLE].f(x,y)} // >0: trên cỏ
var NATURAL=(function(){ // ô xây được: cả 4 góc nằm trên cỏ
  var a=[],i,x,y;
  for(i=0;i<TOTAL;i++){x=MG+(i%N)*C;y=MG+(i/N|0)*C;a.push([[0,0],[C,0],[0,C],[C,C]].every(function(q){return landF(x+q[0],y+q[1])>4}))}
  return a;
})();

// ---------- Dữ liệu ----------
// g: nền từng ô (0 trống, 1 đường, 2 ô đất); slots: công trình (ô gốc +mã, ô phụ -mã); own: ô gốc+1 của công trình đang chiếm ô
// ext: các ô được bồi thêm vào đảo (chỉ có khi bản lưu cũ có công trình nằm ngoài đường bờ)
function blank(){return{coins:500,city:SBNAME,g:new Array(TOTAL).fill(0),slots:new Array(TOTAL).fill(0),own:new Array(TOTAL).fill(0),ext:[],br:[],rot:{},ov:{},isle:ISLE}} // br: các cây cầu {x,y: ô đầu; d: 0 ngang / 1 dọc; L: số ô; h: nấc cao}; rot: {ô gốc: số lần xoay 90° (1..3)} của công trình đã xoay

// bản lưu lưới cũ (28×28 hoặc 40×40): dời cả cụm đã xây về bờ bắc của sông, giữ nguyên cách sắp xếp
function migrate(o,ON){
  var d=blank(),used=[],i,VOFF=-28;
  for(i=0;i<ON*ON;i++)if(o.g[i]||o.slots[i])used.push([i%ON,i/ON|0,i]);
  if(!used.length)return d;
  var xs=used.map(function(u){return u[0]}),ys=used.map(function(u){return u[1]}),
      dx=Math.round((N-1-Math.min.apply(null,xs)-Math.max.apply(null,xs))/2),
      dy=Math.max(-Math.min.apply(null,ys),Math.round((N-1-Math.min.apply(null,ys)-Math.max.apply(null,ys))/2)+VOFF);
  function to(k){return(k/ON|0)*N+dy*N+k%ON+dx}
  used.forEach(function(u){
    var k=u[2],n=to(k);
    d.g[n]=o.g[k];d.slots[n]=o.slots[k];d.own[n]=o.own[k]?to(o.own[k]-1)+1:0;
    if(!NATURAL[n])d.ext.push(n);
  });
  return d;
}
function loadSB(){
  try{var d=JSON.parse(localStorage.getItem(SKEY));
    if(d&&d.g&&d.slots&&d.own){
      var ach=d.ach; // thành tựu đã đạt: giữ nguyên khi chuyển bản lưu sang lưới mới
      if(d.g.length===28*28)d=migrate(d,28);else if(d.g.length===40*40)d=migrate(d,40);else if(d.g.length===80*80)d=migrate(d,80);
      if(d.g.length===TOTAL){d.ext=d.ext||[];d.br=d.br||[];d.rot=d.rot||{};d.ov=d.ov||{};d.isle=ISLE;d.coins=(typeof d.coins==="number"&&isFinite(d.coins))?d.coins:100;d.city=SBNAME;d.ach=ach||d.ach||{};return d}
    }
  }catch(e){}
  return blank();
}
KEY=SKEY;S=loadSB();sel=null;
var TPX_VO_HAN_TIEN=true; // TẠM THỜI: true = vô hạn tiền ở chế độ Tự do; xoá dòng dưới (hoặc đặt false) để tắt
if(TPX_VO_HAN_TIEN)S.coins=1e15;
(function(){ // bản lưu cũ: cầu từng nằm trong slots (dọc, dài 15–24 ô) → chuyển sang danh sách S.br
  for(var k=0;k<TOTAL;k++){
    var v=S.slots[k],L=v>0&&B[v-1]?B[v-1].br:0;if(!L)continue;
    S.br.push({x:k%N,y:k/N|0,d:1,L:L,h:0});
    for(var n=0;n<L;n++){var c=k+n*N;S.slots[c]=0;S.own[c]=0}
  }
})();
(function(){ // bản lưu cũ: sân bay / Công viên Trung tâm từng chiếm 5×3 và 5×4 ô, nay chỉ 4×3 → trả các ô thừa về đất trống
  for(var k=0;k<TOTAL;k++){
    if(!S.own[k])continue;
    var a=S.own[k]-1,v=S.slots[a];if(v<=0){S.own[k]=0;S.slots[k]=0;continue}
    var s=size(v-1,frot(a));
    if(k%N-a%N>=s[0]||(k/N|0)-(a/N|0)>=s[1]){S.own[k]=0;S.slots[k]=0}
  }
})();
(function(){ // chung cư / tòa văn phòng nay chiếm 2×2 ô: bản lưu cũ chỉ có 1 ô → mở rộng nếu đủ đất trống, không thì gỡ bỏ
  for(var a=0;a<TOTAL;a++){
    var v=S.slots[a];if(v<=0||S.own[a]!==a+1||!B[v-1]||B[v-1].span!==4)continue;
    var cs=[a+1,a+N,a+N+1],ok=a%N<N-1&&(a/N|0)<N-1;
    if(ok)cs.forEach(function(k){if(S.g[k]!==LAND||S.slots[k]||S.own[k])ok=false});
    if(S.own[a+1]===a+1||S.slots[a+1]===-v)continue;
    if(!ok){S.own[a]=0;S.slots[a]=0;continue}
    cs.forEach(function(k){S.slots[k]=-v;S.own[k]=a+1});
  }
})(); // đổi KEY trước hết: mọi lệnh save() từ đây ghi vào bản lưu sandbox

// kích thước chiếm chỗ [rộng, cao] tính theo ô, và độ lệch để mô hình nằm giữa khu đất
function size(j,r){var c=B[j],s=c.ap?[5,2]:c.cp?[4,3]:c.pk?[2,4]:c.span===4?[2,2]:c.span===2?[2,1]:[1,1];return r&1?[s[1],s[0]]:s} // r: số lần xoay 90° (lẻ thì đảo rộng/cao)
// Xoay "cưỡng bức": khi không đủ chỗ, mô hình vẫn xoay nhưng khu đất chiếm giữ nguyên hướng cũ. S.rot[ô gốc] = hướng mô hình (số lần 90°),
// S.ov[ô gốc] = hướng khu đất thực chiếm (chỉ có khi hai hướng lệch nhau). Hai công trình có hình chữ nhật phủ chồng lên nhau thì hiện đỏ.
function frot(a){var o=S.ov?S.ov[a]:undefined;return(o===undefined?S.rot[a]:o)||0}
function vrect(a){ // hình chữ nhật [x, y, rộng, cao] (đơn vị ô) mà mô hình thực sự phủ: xoay quanh tâm khu đất đã chiếm
  var j=S.slots[a]-1,sf=size(j,frot(a)),sv=size(j,S.rot[a]||0),cx=a%N+sf[0]/2,cy=(a/N|0)+sf[1]/2;
  return[cx-sv[0]/2,cy-sv[1]/2,sv[0],sv[1]];
}
function forcedKeys(){return Object.keys(S.ov||{}).map(Number).filter(function(a){return S.slots[a]>0&&S.own[a]===a+1})}
function overlapSet(){ // các công trình đang lồng vào công trình khác: {ô gốc: 1}
  var res={},f=forcedKeys(),list=[],k;
  if(!f.length)return res;
  for(k=0;k<TOTAL;k++)if(S.slots[k]>0&&S.own[k]===k+1)list.push(k);
  f.forEach(function(a){
    var ra=vrect(a);
    list.forEach(function(b){
      if(b===a)return;
      var rb=vrect(b);
      if(ra[0]<rb[0]+rb[2]-.01&&rb[0]<ra[0]+ra[2]-.01&&ra[1]<rb[1]+rb[3]-.01&&rb[1]<ra[1]+ra[3]-.01){res[a]=1;res[b]=1}
    });
  });
  return res;
}
function coverCells(skip){ // các ô bị mô hình xoay cưỡng bức phủ lên (kể cả phần ló ra ngoài khu đất chiếm)
  var cv={};
  forcedKeys().forEach(function(a){
    if(a===skip)return;
    var r=vrect(a),x,y;
    for(y=Math.floor(r[1]+.01);y<Math.ceil(r[1]+r[3]-.01);y++)for(x=Math.floor(r[0]+.01);x<Math.ceil(r[0]+r[2]-.01);x++)
      if(x>=0&&y>=0&&x<N&&y<N)cv[y*N+x]=1;
  });
  return cv;
}
function shift(j){var c=B[j];return c.ap?[11,8]:c.cp?[18,7]:c.pk?[-1,23]:c.span===4?[3,3]:[0,0]}
// sân bay (mô hình 300×160) và Công viên Trung tâm (300×240) vốn thiết kế cho khu lớn hơn: thu nhỏ đều để nằm gọn trong khu đất (sân bay 5×2, công viên 4×3)
function mscale(j){var c=B[j];return c.ap?.78:c.cp?.82:c.span===4?2:1}
function cellX(i){return MG+(i%N)*C}
function cellY(i){return MG+(i/N|0)*C}
function buildable(i){return NATURAL[i]||S.ext.indexOf(i)>=0}

// ---------- Thay hình học bản đồ ----------
NSL=TOTAL;WW=WH=N*C+2*MG;
slotX=function(i){return cellX(i)+GP/2};
slotY=function(i){return cellY(i)+GP/2};
inBig=function(){return false};
// ---------- Xoay công trình (phím Q / Shift+Q, hoặc nút ↻) ----------
// Mô hình được xoay quanh tâm khu đất nó chiếm (shader đã có sẵn uR = cos, sin). Công trình không vuông (2×1, 4×3, 5×2, 2×4) khi xoay 90° thì đảo rộng/cao
// nên cần đủ ô đất trống quanh nó. Hướng lưu ở S.rot[ô gốc]; đang xoay thì có hoạt ảnh ngắn (rotAnim, không lưu).
var RQ=Math.PI/2,RTAU=2*Math.PI,RANIM=260,rotAnim={};
function visual(i){ // góc xoay (rad) và tâm khu đất (x,y) của công trình ở ô gốc i, đã tính hoạt ảnh
  var r=S.rot[i]||0,s=size(cur[i]-1,frot(i)),th=r*RQ,cx=cellX(i)+s[0]*C/2,cy=cellY(i)+s[1]*C/2,A=rotAnim[i];
  if(A){
    var u=(performance.now()-A.t0)/RANIM;
    if(u>=1)delete rotAnim[i];
    else{u=1-Math.pow(1-u,3);th=A.th0+(A.th1-A.th0)*u;cx=A.cx0+(cx-A.cx0)*u;cy=A.cy0+(cy-A.cy0)*u}
  }
  return[th,cx,cy];
}
// [gốc x, gốc y, z, tỉ lệ, cos, sin]: đặt mô hình bằng setT(gốc..., cos, sin) thì mô hình quay quanh tâm khu đất
bpos=function(i){
  var j=cur[i]-1,d=shift(j),s0=size(j,0),v=visual(i),
      pv=[s0[0]*C/2-GP/2-d[0],s0[1]*C/2-GP/2-d[1]], // từ gốc mô hình tới tâm khu đất khi chưa xoay
      c=Math.cos(v[0]),s=Math.sin(v[0]);
  if(Math.abs(c)<1e-9)c=0;if(Math.abs(s)<1e-9)s=0;
  return[v[1]-(c*pv[0]-s*pv[1]),v[2]-(s*pv[0]+c*pv[1]),PZ+BZ,mscale(j),c,s];
};
setB=function(i,rz,a){var q=bpos(i);setT(q[0],q[1],q[2],q[3],q[3],q[3]*rz,q[4],q[5],a)};
(function(){ // khói ống khói cũng phải xoay theo công trình: vá đúng hai biểu thức vị trí trong frame()
  try{
    var src=frame.toString(),a="q[0]+n*sm[0]",b="q[1]+n*sm[1]";
    if(src.indexOf(a)<0||src.indexOf(b)<0)return;
    src=src.split(a).join("q[0]+n*(q[4]*sm[0]-q[5]*sm[1])").split(b).join("q[1]+n*(q[5]*sm[0]+q[4]*sm[1])");
    frame=(0,eval)("("+src+")");
  }catch(e){}
})();

function field(x,y){ // như landF() nhưng cộng thêm phần đất bồi
  var f=landF(x,y);
  S.ext.forEach(function(i){
    var cx=cellX(i),cy=cellY(i);
    f=Math.max(f,30-Math.hypot(Math.max(cx-x,0,x-cx-C),Math.max(cy-y,0,y-cy-C)));
  });
  return f;
}
// phủ phẳng vùng val>=0 ở cao độ z (marching squares: đường bờ cong mượt); wall: dựng vách xuống mặt nước dọc mép
function cover(o,val,V,n,step,x0,z,col,wall){
  var st=fs(col),ws2=fs(col.map(function(v){return v*.8})),i,j,k;
  for(j=0;j<n;j++){
    var run=-1,y=x0+j*step;
    for(i=0;i<=n;i++){
      var P=null,full=false;
      if(i<n){
        var x=x0+i*step,v=[val(V[j*(n+1)+i]),val(V[j*(n+1)+i+1]),val(V[(j+1)*(n+1)+i+1]),val(V[(j+1)*(n+1)+i])];
        full=v[0]>=0&&v[1]>=0&&v[2]>=0&&v[3]>=0;
        if(!full&&(v[0]>=0||v[1]>=0||v[2]>=0||v[3]>=0))P={x:x,v:v};
      }
      if(full){if(run<0)run=i;continue}
      if(run>=0){fl(o,x0+run*step,y,z,(i-run)*step,step,st);run=-1} // gộp các ô đầy liền nhau
      if(!P)continue;
      var Q=[[P.x,y],[P.x+step,y],[P.x+step,y+step],[P.x,y+step]],poly=[];
      for(k=0;k<4;k++){
        var a=P.v[k],b=P.v[(k+1)%4],p=Q[k],q=Q[(k+1)%4];
        if(a>=0)poly.push([p[0],p[1],false]);
        if((a>=0)!==(b>=0)){var t=a/(a-b);poly.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,true])}
      }
      for(k=1;k+1<poly.length;k++)fq(o,[poly[0][0],poly[0][1],z],[poly[k][0],poly[k][1],z],[poly[k+1][0],poly[k+1][1],z],[poly[k+1][0],poly[k+1][1],z],step,step,1,st);
      if(wall)for(k=0;k<poly.length;k++){
        var e=poly[k],g=poly[(k+1)%poly.length];
        if(e[2]&&g[2])fq(o,[e[0],e[1],-3.2],[g[0],g[1],-3.2],[g[0],g[1],z],[e[0],e[1],z],step,z+3.2,1,ws2);
      }
    }
  }
}
function ground(){
  var F=30000,step=24,x0=-210,n=Math.ceil((WW+420)/step),V=[],i,j;
  for(j=0;j<=n;j++)for(i=0;i<=n;i++){
    var x=x0+i*step,y=x0+j*step,a=Math.atan2(y-MID,x-MID);
    V.push([field(x,y),beachW(a)]);
  }
  var sand=cssc("--sand"),grass=cssc("--grass");
  cellsDirty=true;
  return mesh(function(m){cub(m,{raw:function(o){
    fl(o,-F,-F,-14,WW+2*F,WH+2*F,fs([.93,.85,.64]));   // đáy cát
    fl(o,-F,-F,-3,WW+2*F,WH+2*F,fs(cssc("--water")));  // mặt biển
    cover(o,function(v){return v[0]+v[1]},V,n,step,x0,-.8,sand,true);
    cover(o,function(v){return v[0]},V,n,step,x0,0,grass,false);
  }})});
}
buildStatic=ground; // (được gọi lại khi đổi giao diện sáng/tối)
rm(ST);ST=ground();
var none=mesh(function(){});RNG=none;HLB=none;BRG=none; // không trồng cây quanh đảo
rm(PQ);PQ=(function(){var a=[];for(var i=0;i<TOTAL;i++){var s=buildable(i)?C:0;fl(a,cellX(i),cellY(i),.6,s,s,fs([0,0,0]))}return mk(a)})();

// phạm vi bóng đổ theo bản đồ mới
(function(){
  FMN=[1e9,1e9,1e9];FMX=[-1e9,-1e9,-1e9];
  for(var i=0;i<8;i++){var P=[i&1?WW:0,i&2?WH:0,i&4?900:-30];
    [LR,LU,LL].forEach(function(a,k){var q=P[0]*a[0]+P[1]*a[1]+P[2]*a[2];FMN[k]=Math.min(FMN[k],q);FMX[k]=Math.max(FMX[k],q)})}
  LHZ=(FMX[2]-FMN[2])/2;LCZ=(FMX[2]+FMN[2])/2;HFULL=Math.max(FMX[0]-FMN[0],FMX[1]-FMN[1])/2;
  gl.uniform1f(UL.uSB,.35/(2*LHZ));
})();
gl.uniform2f(UL.uWH,WW,WH);gl.uniform1f(UL.uSeaY,-1e5); // cả bản đồ dùng kiểu nước biển
// biển phủ kín mọi góc màn hình: không mờ dần ở xa, tăng tầm sâu camera để không bị cắt, bỏ viền tối ở góc
gl.uniform2f(UL.uFR,1e6,2e6);CAMR=40000;
(function(){var st=document.createElement("style");st.textContent="#stage::after{display:none}";document.head.appendChild(st)})();
(function(){ // ảnh khoảng cách tới mép cát cho shader nước (nông ven bờ, sâu dần ra xa)
  var R=1024,X0=-1500,SPAN=WW+3000,data=new Uint8Array(R*R),i,j;
  for(j=0;j<R;j++){
    var y=X0+(j+.5)/R*SPAN;
    for(i=0;i<R;i++){
      var x=X0+(i+.5)/R*SPAN,d=-field(x,y)-beachW(Math.atan2(y-MID,x-MID));
      data[j*R+i]=Math.max(0,Math.min(255,(d+64)/4));
    }
  }
  var t=gl.createTexture();
  gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,t);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,R,R,0,gl.RED,gl.UNSIGNED_BYTE,data);
  [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER].forEach(function(q){gl.texParameteri(gl.TEXTURE_2D,q,gl.LINEAR)});
  [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(function(q){gl.texParameteri(gl.TEXTURE_2D,q,gl.CLAMP_TO_EDGE)});
  gl.activeTexture(gl.TEXTURE0);
  gl.uniform4f(gl.getUniformLocation(PRG,"uIsl"),X0,X0,SPAN,1);
})();

// ---------- Hình đường + ô đất ----------
var DIRS=[[1,0],[0,1],[-1,0],[0,-1]];
var brMap={}; // ô → chỉ số cây cầu trong S.br
function brCell(b,n){return b.d?(b.y+n)*N+b.x:b.y*N+b.x+n}
function indexBridges(){brMap={};S.br.forEach(function(b,k){for(var n=0;n<b.L;n++)brMap[brCell(b,n)]=k})}
function roadAt(i){return S.g[i]===ROAD||brMap[i]!==undefined}
function isRoad(x,y){return x>=0&&y>=0&&x<N&&y<N&&roadAt(y*N+x)}
function link(i,k){ // từ ô i đi được theo hướng k không
  var x=i%N+DIRS[k][0],y=(i/N|0)+DIRS[k][1];if(!isRoad(x,y))return false;
  var a=brMap[i],b=brMap[y*N+x];
  return(a===undefined||S.br[a].d===k%2)&&(b===undefined||S.br[b].d===k%2);
}
function roadCell(m,i){
  var cx=i%N,cy=i/N|0,x=cellX(i),y=cellY(i),W=8,
      n=DIRS.map(function(d,k){return link(i,k)}),cnt=n.filter(Boolean).length;
  function box(a,b,w,d,z,h,c){cub(m,{x:a,y:b,z:z,w:w,d:d,h:h,c:c,tc:c})}
  function flat(a,b,w,d,z,c){cub(m,{raw:function(o){fl(o,a,b,z,w,d,fs(c))}})}
  var road=cssc("--road"),line=road.map(function(v){return v+(1-v)*.6});
  flat(x,y,C,C,.2,road);
  // vỉa hè ở cạnh không nối đường
  if(!n[0])box(x+C-W,y,W,C,0,.8,"#c9ced3");
  if(!n[1])box(x,y+C-W,C,W,0,.8,"#c9ced3");
  if(!n[2])box(x,y,W,C,0,.8,"#c9ced3");
  if(!n[3])box(x,y,C,W,0,.8,"#c9ced3");
  // góc vỉa hè ở khúc cua / ngã tư
  [[0,1,C-W,C-W],[1,2,0,C-W],[2,3,0,0],[3,0,C-W,0]].forEach(function(q){
    if(n[q[0]]&&n[q[1]]&&!isRoad(cx+DIRS[q[0]][0]+DIRS[q[1]][0],cy+DIRS[q[0]][1]+DIRS[q[1]][1]))box(x+q[2],y+q[3],W,W,0,.8,"#c9ced3");
  });
  // vạch kẻ: từ tâm ô ra các cạnh nối đường (ngã ba/ngã tư chừa trống ở giữa)
  var mid=C/2;
  DIRS.forEach(function(d,k){
    if(!n[k])return;
    [[6,12],[24,11]].forEach(function(s){
      if(cnt>2&&s[0]<20)return;
      var a=s[0],L=s[1];
      if(d[0])flat(x+mid+(d[0]>0?a:-a-L),y+mid-1.2,L,2.4,.35,line);
      else flat(x+mid-1.2,y+mid+(d[1]>0?a:-a-L),2.4,L,.35,line);
    });
  });
}
function cellsMesh(){
  var plot=cssc("--plot"),edge=plot.map(function(v){return v*.78});
  return mesh(function(m){
    for(var i=0;i<TOTAL;i++){
      if(S.g[i]===ROAD)roadCell(m,i);
      else if(S.g[i]===LAND)(function(x,y){cub(m,{raw:function(o){fl(o,x,y,.25,C,C,fs(edge));fl(o,x+1.5,y+1.5,.4,C-3,C-3,fs(plot))}})})(cellX(i),cellY(i));
    }
  });
}
buildDecals=function(){
  var a=[],b=[],f=[],ln=fs(cssc("--line")),sl=fs(cssc("--slot")),mu=fs(cssc("--muted")),se=fs(cssc("--sel")),i,x,y,w,h;
  if(cellsDirty){rm(SCN);SCN=cellsMesh();cellsDirty=false;camMoved=1}
  if(tool)for(i=0;i<TOTAL;i++)if(buildable(i)){x=cellX(i);y=cellY(i);fl(a,x,y,.9,C,1.2,ln);fl(a,x,y,.9,1.2,C,ln);fl(a,x,y+C-1.2,.9,C,1.2,ln);fl(a,x+C-1.2,y,.9,1.2,C,ln)} // lưới khi đang quy hoạch
  for(i=0;i<TOTAL;i++)if(S.g[i]===LAND&&!S.slots[i]){
    x=slotX(i);y=slotY(i);
    fl(a,x+8,y+8,PZ+.3,SZ-16,SZ-16,ln);fl(a,x+10,y+10,PZ+.35,SZ-20,SZ-20,sl);
    fl(a,x+SZ/2-11,y+SZ/2-1.5,PZ+.4,22,3,mu);fl(a,x+SZ/2-1.5,y+SZ/2-11,PZ+.4,3,22,mu);
  }
  var OVL=overlapSet(),RED=fs([.86,.15,.15]);
  function edges(o,br,col){ // viền hai bên cầu, uốn theo dốc
    var X0=cellX(brCell(br,0)),Y0=cellY(brCell(br,0)),k,step=C/5;
    function P(u,v){var h=PZ+1+rise(br,u);return br.d?[X0+v,Y0+u,h]:[X0+u,Y0+v,h]}
    for(k=0;k<br.L*5;k++)[0,C-3].forEach(function(v){fq(o,P(k*step,v),P(k*step+step,v),P(k*step+step,v+3),P(k*step,v+3),1,1,1,col)});
  }
  if(drag){ // xem trước cầu đang kéo (đỏ: không xây được)
    var pl=drag.plan,n;
    edges(b,pl,pl.ok?se:fs([.86,.15,.15]));
    if(!pl.ok)for(n=0;n<pl.L;n++){i=brCell(pl,n);fl(f,cellX(i),cellY(i),PZ+1,C,C,fs([.86,.15,.15]))}
  }
  if(sel!==null&&brMap[sel]!==undefined&&!tool)edges(b,S.br[brMap[sel]],se);
  else if(sel!==null&&!tool){
    var v=S.slots[sel],s=v>0?vrect(sel):[sel%N,sel/N|0,1,1];
    x=MG+s[0]*C;y=MG+s[1]*C;w=s[2]*C;h=s[3]*C;
    var sc=OVL[sel]?RED:se;
    fl(b,x,y,PZ+1.6,w,3,sc);fl(b,x,y+h-3,PZ+1.6,w,3,sc);fl(b,x,y+3,PZ+1.6,3,h-6,sc);fl(b,x+w-3,y+3,PZ+1.6,3,h-6,sc);
    if(!v)fl(f,x,y,PZ+.5,w,h,se);
  }
  Object.keys(OVL).forEach(function(k){ // công trình bị lồng vào nhau: tô đỏ khu đất mô hình phủ lên
    k=+k;var r=vrect(k),rx=MG+r[0]*C,ry=MG+r[1]*C,rw=r[2]*C,rh=r[3]*C;
    fl(f,rx,ry,PZ+1,rw,rh,RED);
    if(k!==sel){fl(b,rx,ry,PZ+1.6,rw,3,RED);fl(b,rx,ry+rh-3,PZ+1.6,rw,3,RED);fl(b,rx,ry+3,PZ+1.6,3,rh-6,RED);fl(b,rx+rw-3,ry+3,PZ+1.6,3,rh-6,RED)}
  });
  rm(DA);rm(DS);rm(DF);DA=mk(a);DS=mk(b);DF=mk(f);dirtyDec=0;
};

// ---------- Xe chạy ngẫu nhiên trên đường đã đặt ----------
cars.length=0;
function nextDir(cell,din){
  var o=[];
  DIRS.forEach(function(d,k){if(k!==(din+2)%4&&link(cell,k))o.push(k)});
  return o.length?o[Math.random()*o.length|0]:(din+2)%4; // đường cụt: quay đầu
}
function walker(cell){
  var start=[0,1,2,3].filter(function(k){return link(cell,k)})[0];
  var st={cell:cell,din:start||0,dout:0,t:Math.random(),last:null};
  st.dout=nextDir(cell,st.din);
  st.at=function(s){
    var step=st.last===null?0:Math.max(0,s-st.last);st.last=s;st.t+=step/C;
    while(st.t>=1){
      st.t-=1;
      var d=DIRS[st.dout],x=st.cell%N+d[0],y=(st.cell/N|0)+d[1];
      st.din=st.dout;
      if(link(st.cell,st.dout))st.cell=y*N+x; else st.din=(st.dout+2)%4;
      st.dout=nextDir(st.cell,st.din);
    }
    // cung Bezier từ mép vào tới mép ra, lệch sang làn bên phải
    var a=DIRS[st.din],b=DIRS[st.dout],mx=cellX(st.cell)+C/2,my=cellY(st.cell)+C/2,L=12,H=C/2,
        p0=[mx-a[0]*H-a[1]*L,my-a[1]*H+a[0]*L],p2=[mx+b[0]*H-b[1]*L,my+b[1]*H+b[0]*L],p1;
    if(st.din===st.dout)p1=[mx-a[1]*L,my+a[0]*L];
    else if((st.din+2)%4===st.dout)p1=[mx+a[0]*30,my+a[1]*30];
    else p1=[mx-a[1]*L-b[1]*L,my+a[0]*L+b[0]*L];
    var t=st.t,u=1-t,px=u*u*p0[0]+2*u*t*p1[0]+t*t*p2[0],py=u*u*p0[1]+2*u*t*p1[1]+t*t*p2[1],
        tx=u*(p1[0]-p0[0])+t*(p2[0]-p1[0]),ty=u*(p1[1]-p0[1])+t*(p2[1]-p1[1]);
    return[px,py,Math.atan2(ty,tx)*180/Math.PI];
  };
  return st;
}
function syncCars(){
  var roads=[],i;
  for(i=0;i<TOTAL;i++)if(roadAt(i))roads.push(i);
  for(i=cars.length-1;i>=0;i--)if(!roadAt(cars[i].p.cell))cars.splice(i,1);
  var want=Math.min(120,roads.length/6|0);
  if(cars.length>want)cars.length=want;
  while(cars.length<want)cars.push({m:carMesh(CARC[cars.length%CARC.length]),p:walker(roads[Math.random()*roads.length|0]),cw:true,s:0,v:34+Math.random()*14,x:-999,y:-999,ca:1,sa:0,
    zf:function(){return deckZ(this.x,this.y)+.95}}); // xe leo theo mặt cầu
}
// ---------- Đường băng dài hơn ----------
// Mô hình sân bay gốc có đường băng dài 300; ở sandbox kéo dài thêm RWE về phía đông (cùng chiều máy bay hạ cánh).
// Sửa thẳng mã nguồn của hàm dựng mô hình (các hằng số của đường băng, đường lăn, vạch sơn, đèn) rồi dựng lại.
var RWE=120;
(function(){
  var j=B.findIndex(function(c){return c.ap});
  if(j<0||typeof MODELS[j]!=="function")return;
  var src=MODELS[j].toString(),ok=true;
  function sub(a,b){if(src.indexOf(a)<0){ok=false;return}src=src.split(a).join(b)}
  sub("x:-8,y:8,z:-1,w:300,d:44","x:-8,y:8,z:-1,w:"+(300+RWE)+",d:44");
  sub("j<276;j+=24","j<"+(276+RWE)+";j+=24");
  sub("flr(m,-2,10.4,.1,288,1.2","flr(m,-2,10.4,.1,"+(288+RWE)+",1.2");
  sub("flr(m,-2,48.4,.1,288,1.2","flr(m,-2,48.4,.1,"+(288+RWE)+",1.2");
  sub("flr(m,275,12.2","flr(m,"+(275+RWE)+",12.2");
  sub("flr(m,231,17","flr(m,"+(231+RWE)+",17");
  sub("flr(m,231,36","flr(m,"+(231+RWE)+",36");
  sub("j=-4;j<292;j+=20","j=-4;j<"+(292+RWE)+";j+=20");
  sub("x:-8,y:60,z:-1,w:300,d:14","x:-8,y:60,z:-1,w:"+(300+RWE)+",d:14");
  sub("x:252,y:52","x:"+(252+RWE)+",y:52");
  sub("flr(m,258.4,52","flr(m,"+(258.4+RWE)+",52");
  sub("j=-4;j<288;j+=16","j=-4;j<"+(288+RWE)+";j+=16");
  if(!ok){RWE=0;return}
  try{MODELS[j]=(0,eval)("("+src+")");delete MESH[j]}catch(e){RWE=0}
})();
var basePS=planeState;
planeState=function(t){ // kéo dãn đường chạy của máy bay theo đường băng dài hơn
  var st=basePS(t);if(!st||!RWE)return st;
  var x=st[0];
  if(x>292)x+=RWE;else if(x>30)x=30+(x-30)*(262+RWE)/262;
  return[x,st[1],st[2],st[3]];
};
updatePlanes=function(t){
  planeList.length=0;
  for(var i=0;i<TOTAL;i++){
    if(!(cur[i]>0&&B[cur[i]-1].ap)||t-riseT[i]<700)continue;
    var q=bpos(i),pm=planeMeshes();
    for(var k=0;k<2;k++){
      var st=planeState(((t/1000+k*PLCYC/2)%PLCYC+PLCYC)%PLCYC);
      if(st){var th=Math.atan2(q[5],q[4]);planeList.push({m:pm[k],x:q[0]+q[3]*(q[4]*st[0]-q[5]*30.5),y:q[1]+q[3]*(q[5]*st[0]+q[4]*30.5),z:PZ+BZ+st[1]*q[3],ca:Math.cos(st[2]+th),sa:Math.sin(st[2]+th),f:st[3]})}
    }
  }
};

// ---------- Cầu dây văng kéo dài tự do ----------
// Kéo từ đầu này tới đầu kia (ngang hoặc dọc, dài bao nhiêu cũng được, qua đất trống, sông hay biển).
// Kéo tiếp từ đầu một cây cầu (cùng hướng) thì cầu được nối dài. Phím R nâng mặt cầu theo nấc, Shift+R hạ.
var BRJ=B.findIndex(function(c){return c.bridge}),LVH=16,LVMAX=6,BRMIN=3;
var drag=null,lvl=0,lastBr=null,brMesh=null;
function maxLvl(L){return Math.min(LVMAX,Math.floor(L*C/2*.4/LVH))} // cầu ngắn không nâng cao được (dốc quá)
function rise(b,u){ // độ nâng của mặt cầu tại vị trí u: hai đầu bằng mặt đường, dốc lên dần vào giữa
  var e=Math.min(b.h,maxLvl(b.L))*LVH;if(!e)return 0;
  var len=b.L*C,R=Math.min(len/2,Math.max(C,e/.35)),t=Math.max(0,Math.min(1,Math.min(u,len-u)/R));
  return e*t*t*(3-2*t);
}
function deckZ(x,y){ // cao độ mặt đường tại điểm (x,y)
  var cx=Math.floor((x-MG)/C),cy=Math.floor((y-MG)/C),k=cx>=0&&cy>=0&&cx<N&&cy<N?brMap[cy*N+cx]:undefined;
  if(k===undefined)return .25;
  var b=S.br[k];return .25+rise(b,b.d?y-cellY(brCell(b,0)):x-cellX(brCell(b,0)));
}
function drawBridge(m,b){
  var X0=cellX(brCell(b,0)),Y0=cellY(brCell(b,0)),LEN=b.L*C,W=C,i,u,k;
  function z(u){return .25+rise(b,u)}
  function P(u,v,h){return b.d?[X0+v,Y0+u,h]:[X0+u,Y0+v,h]}
  function box(u,v,h0,du,dv,h,c,tc){var p=P(u,v,0);cub(m,{x:p[0],y:p[1],z:h0,w:b.d?dv:du,d:b.d?du:dv,h:h,c:c,tc:tc||c})}
  function quad(a,bb,cc,d,col){var st=fs(hx(col));cub(m,{raw:function(o){fq(o,a,bb,cc,d,1,1,1,st)}})}
  function strip(u0,u1,v0,v1,dz,col){quad(P(u0,v0,z(u0)+dz),P(u1,v0,z(u1)+dz),P(u1,v1,z(u1)+dz),P(u0,v1,z(u0)+dz),col)} // dải phẳng bám mặt cầu
  function wall(u0,u1,v,lo,hi,col){quad(P(u0,v,z(u0)+lo),P(u1,v,z(u1)+lo),P(u1,v,z(u1)+hi),P(u0,v,z(u0)+hi),col)}
  // dầm + mặt đường + vỉa hè + lan can, chia đoạn ngắn để uốn theo dốc
  var step=C/5;
  for(i=0;i<b.L*5;i++){
    var u0=i*step,u1=u0+step;
    strip(u0,u1,0,W,0,"#4f5762");strip(u0,u1,0,8,.7,"#d6dade");strip(u0,u1,W-8,W,.7,"#d6dade");strip(u0,u1,0,W,-3.6,"#8f969d");
    [0,W].forEach(function(v){wall(u0,u1,v,-3.6,.7,"#aab1b8");wall(u0,u1,v,2.6,3.8,"#f1f3f5")});
    if(i%3===0){wall(u0,u0+1.2,0,.7,2.6,"#dfe3e6");wall(u0,u0+1.2,W,.7,2.6,"#dfe3e6")}
  }
  for(u=10;u<LEN-18;u+=30)strip(u,u+14,W/2-1.2,W/2+1.2,.15,"#f4f4f4");
  for(u=40;u<LEN-30;u+=105)[3.2,W-4.2].forEach(function(v){
    box(u,v,z(u),1,1,15,"#8d949b","#a4abb2");box(u-1,v-1.8,z(u)+15,3,4.6,1.4,"#fff2bd","#fff8d8");
  });
  // tháp: 1 tháp giữa nếu cầu ngắn, 2 tháp, rồi thêm dần theo chiều dài
  var n=b.L<4?0:b.L<8?1:Math.max(2,Math.round(b.L/9)),TS=[],TH=Math.max(70,Math.min(190,LEN*.18));
  for(i=0;i<n;i++)TS.push(LEN*(n===2?[.3,.7][i]:(i+.5)/n));
  for(u=C*2;u<LEN-C;u+=C*2){ // trụ đỡ
    if(TS.some(function(t){return Math.abs(t-u)<C}))continue;
    box(u-4,W/2-12,-18,8,24,z(u)+14.4,"#9ea3a8","#b4b9be");
  }
  TS.forEach(function(TY){
    var base=z(TY),h,f,wd,dp;
    box(TY-11,6,-18,22,W-12,base-3.6+18,"#9ea3a8","#b4b9be");
    [4,W-4].forEach(function(v){
      for(h=0;h<TH;h+=14){f=h/TH;wd=8-3.4*f;dp=11-4.4*f;box(TY-dp/2,v-wd/2,base+h,dp,wd,Math.min(14.4,TH-h),"#ece8df","#f8f6f1")}
    });
    box(TY-3.4,3,base+TH-20,6.8,W-6,5,"#e3dfd5","#f3f0e9");
    box(TY-3.8,3,base+TH*.62,7.6,W-6,4.4,"#e3dfd5","#f3f0e9");
    box(TY-1,W/2-1,base+TH,2,2,14,"#d63b3b","#ef5350");
  });
  // dây văng hình quạt về hai phía mỗi tháp
  TS.forEach(function(TY,ti){
    var left=Math.min(380,ti?(TY-TS[ti-1])/2-14:TY-14),right=Math.min(380,ti<n-1?(TS[ti+1]-TY)/2-14:LEN-TY-14);
    [4,W-4].forEach(function(v){
      [[-1,left],[1,right]].forEach(function(side){
        for(k=0;k<9;k++){
          var zt=z(TY)+TH-14-k*TH*.04,ue=TY+side[0]*(34+k*Math.max(0,side[1]-34)/8),ze=z(ue)+3.5;
          quad(P(TY,v,zt),P(ue,v,ze),P(ue,v,ze+1.2),P(TY,v,zt+1.2),"#f5f7fa");
          quad(P(TY,v-.7,zt),P(ue,v-.7,ze),P(ue,v+.7,ze),P(TY,v+.7,zt),"#f5f7fa");
        }
      });
    });
  });
}
function drawBridges(){ // mọi cây cầu + cây cầu đang kéo (xem trước)
  var list=S.br,pl=drag&&drag.plan;
  if(pl&&pl.ok)list=list.filter(function(b,k){return pl.merge.indexOf(k)<0}).concat([pl]);
  if(brMesh)rm(brMesh);
  brMesh=HLB=mesh(function(m){list.forEach(function(b){drawBridge(m,b)})});
  dirtyDec=1;camMoved=1;
}
function buildPQ(){ // ô bấm được: ô trên đảo + mọi ô có cầu (đặt đúng cao độ mặt cầu)
  var a=[];
  for(var i=0;i<TOTAL;i++){
    var on=buildable(i)||brMap[i]!==undefined,s=on?C:0;
    fl(a,cellX(i),cellY(i),brMap[i]!==undefined?deckZ(cellX(i)+C/2,cellY(i)+C/2)+.4:.6,s,s,fs([0,0,0]));
  }
  rm(PQ);PQ=mk(a);
}
function bridgesChanged(){indexBridges();buildPQ();drawBridges();cellsDirty=true;syncCars()}

// tính cây cầu khi kéo từ ô a tới ô b: gộp với cầu cùng hàng chạm vào, bỏ phần đè lên đường ở hai đầu
function planBridge(a,b){
  var ax=a%N,ay=a/N|0,bx=b%N,by=b/N|0,d=Math.abs(bx-ax)>=Math.abs(by-ay)?0:1,
      line=d?ax:ay,lo=Math.min(d?ay:ax,d?by:bx),hi=Math.max(d?ay:ax,d?by:bx),merge=[],h=lvl;
  function cell(n){return d?n*N+line:line*N+n}
  function road(n){return S.g[cell(n)]===ROAD&&brMap[cell(n)]===undefined}
  while(lo<hi&&road(lo))lo++;
  while(hi>lo&&road(hi))hi--;
  S.br.forEach(function(o,k){
    var s=d?o.y:o.x,e=s+o.L-1;
    if(o.d!==d||(d?o.x:o.y)!==line||e<lo-1||s>hi+1)return;
    merge.push(k);lo=Math.min(lo,s);hi=Math.max(hi,e);h=Math.max(h,o.h);
  });
  var ok=hi-lo+1>=BRMIN,n,c;
  for(n=lo;n<=hi&&ok;n++){c=cell(n);if(S.slots[c]||S.g[c]||(brMap[c]!==undefined&&merge.indexOf(brMap[c])<0))ok=false}
  return{x:d?line:lo,y:d?lo:line,d:d,L:hi-lo+1,h:Math.min(h,maxLvl(hi-lo+1)),merge:merge,ok:ok};
}
function commitBridge(pl){
  if(!pl.ok){say(pl.L<BRMIN?"Hãy kéo để vẽ cầu dài ít nhất "+BRMIN+" ô.":"Không xây được: cầu vướng đường, ô đất, công trình hoặc cầu khác.");return}
  S.br=S.br.filter(function(o,k){return pl.merge.indexOf(k)<0});
  lastBr={x:pl.x,y:pl.y,d:pl.d,L:pl.L,h:pl.h};S.br.push(lastBr);
  say("Cầu dài "+pl.L+" ô, độ cao "+pl.h+"/"+maxLvl(pl.L)+". Nhấn R để nâng cầu.");
}
function raise(dir){ // R: nâng (Shift+R: hạ); tới nấc cao nhất thì quay về sát mặt đất
  function next(h,max){return(h+dir+max+1)%(max+1)}
  if(drag){ // đang kéo
    var m=maxLvl(drag.plan.L);lvl=next(drag.plan.h,m);
    drag.plan.h=lvl;drawBridges();say("Độ cao cầu "+lvl+"/"+m+".");return;
  }
  var b=tool==="bridge"?lastBr:(sel!==null&&brMap[sel]!==undefined?S.br[brMap[sel]]:null);
  if(b){
    var mx=maxLvl(b.L);if(!mx){say("Cầu quá ngắn để nâng cao, hãy kéo dài thêm.");return}
    b.h=next(Math.min(b.h,mx),mx);if(tool==="bridge")lvl=b.h;
    bridgesChanged();save();render();say("Độ cao cầu "+b.h+"/"+mx+".");
  }else if(tool==="bridge"){lvl=next(lvl,LVMAX);say("Cầu tiếp theo sẽ cao nấc "+lvl+"/"+LVMAX+".")}
}
document.addEventListener("keydown",function(e){
  if(e.code!=="KeyR"||e.ctrlKey||e.metaKey||e.altKey||e.repeat||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;
  raise(e.shiftKey?-1:1);
});

// ---------- Xây / gỡ công trình ----------
// tìm ô gốc để công trình j (chứa ô đang chọn) nằm trọn trên các ô đất trống; -1 nếu không có
var foundRot=0; // hướng (0 ngang / 1 dọc) mà anchorFor vừa tìm được chỗ
function anchorFor(j){
  var a=anchorForR(j,0);foundRot=0;
  if(a<0&&size(j,0)[0]!==size(j,0)[1]){a=anchorForR(j,1);if(a>=0)foundRot=1} // không vừa chiều ngang thì thử xoay 90°
  return a;
}
function anchorForR(j,r){
  if(sel===null)return -1;
  var s=size(j,r),sx=sel%N,sy=sel/N|0,ox,oy,x,y,cv=coverCells(-1);
  for(oy=0;oy<s[1];oy++)for(ox=0;ox<s[0];ox++){
    var ax=sx-ox,ay=sy-oy,ok=ax>=0&&ay>=0&&ax+s[0]<=N&&ay+s[1]<=N;
    for(y=0;ok&&y<s[1];y++)for(x=0;x<s[0];x++){var k=(ay+y)*N+ax+x;if(S.g[k]!==LAND||S.slots[k]||cv[k]){ok=false;break}}
    if(ok)return ay*N+ax;
  }
  return -1;
}

fits=function(j){var c=B[j];if(c.bridge)return true;if(c.br)return false;return anchorFor(j)>=0};
// giá công trình dùng price() gốc của script.js (tốn xu như chế độ Thường); đường và ô đất tính theo ô (ROAD_COST, LAND_COST), chỉ cầu là miễn phí
place=function(j){
  if(B[j].bridge){setTool("bridge");return}
  var a=anchorFor(j),r=foundRot,s=size(j,r),x,y;if(a<0)return;
  for(y=0;y<s[1];y++)for(x=0;x<s[0];x++){var k=a+y*N+x;S.slots[k]=x||y?-(j+1):j+1;S.own[k]=a+1}
  delete S.rot[a];delete S.ov[a];if(r)S.rot[a]=r;sel=a;
};
function demolish(a){
  var name=B[S.slots[a]-1].n;
  for(var k=0;k<TOTAL;k++)if(S.own[k]===a+1){S.own[k]=0;S.slots[k]=0}
  delete S.rot[a];delete S.ov[a];delete rotAnim[a];
  syncCars();
  return name;
}
choose=function(i){
  if(tool||(!buildable(i)&&brMap[i]===undefined))return;
  if(S.own[i])i=S.own[i]-1;
  sel=sel===i?null:i;say("");render(); // bấm lại ô đang chọn thì bỏ chọn
};
$("sell").onclick=function(){
  if(sel!==null&&brMap[sel]!==undefined){S.br.splice(brMap[sel],1);lastBr=null;sel=null;bridgesChanged();say("Đã gỡ Cầu dây văng.");save();render();return}
  if(sel===null||S.slots[sel]<=0)return;
  var back=Math.floor(B[S.slots[sel]-1].p/2);S.coins+=back; // gỡ công trình: hoàn 50% giá gốc như nút Bán lại của chế độ Thường
  say("Đã gỡ "+demolish(sel)+", hoàn lại "+fmt(back)+" xu.");save();render();
};
var armed=false;
$("reset").textContent="Xóa bản đồ";
$("reset").onclick=function(){
  var b=$("reset");
  if(!armed){armed=true;b.textContent="Nhấn lần nữa để xác nhận";setTimeout(function(){armed=false;b.textContent="Xóa bản đồ"},3000);return}
  armed=false;b.textContent="Xóa bản đồ";var had=S.ext.length,keepAch=S.ach;S=blank();S.ach=keepAch||{};sel=null;lastBr=null;cellsDirty=true;if(had){save();location.reload();return}bridgesChanged();say("Đã xóa bản đồ chế độ Tự do.");save();render();
};
var back=document.createElement("button");
back.type="button";back.className="btn";back.textContent="↩ Về menu";back.onclick=function(){go(false)};
document.querySelector(".panel .row").appendChild(back);
var mb=$("menuBtn");if(mb)mb.hidden=true; // đã có nút "Về menu" của chế độ Sandbox


// ---------- Xoay công trình đang chọn ----------
function rotateSel(dir){
  if(tool)return;
  if(sel===null||S.slots[sel]<=0){say("Hãy chọn một công trình rồi nhấn Q để xoay.");return}
  var a=sel,j=S.slots[a]-1,r=S.rot[a]||0,r2=(r+dir+4)%4,fr=frot(a),s=size(j,fr),s2=size(j,r2),cv=coverCells(a),
      cx=a%N+s[0]/2,cy=(a/N|0)+s[1]/2,nx=cx-s2[0]/2,ny=cy-s2[1]/2,
      xs=nx%1?[nx-.5,nx+.5]:[nx],ys=ny%1?[ny-.5,ny+.5]:[ny],best=-1,x,y,i,k;
  function ok(ax,ay){ // khu đất mới nằm trọn trong bản đồ, toàn ô đất, và chỉ đè lên chính công trình này
    if(ax<0||ay<0||ax+s2[0]>N||ay+s2[1]>N)return false;
    for(var yy=0;yy<s2[1];yy++)for(var xx=0;xx<s2[0];xx++){
      var q=(ay+yy)*N+ax+xx;
      if(S.g[q]!==LAND||(S.slots[q]&&S.own[q]!==a+1)||cv[q])return false;
    }
    return true;
  }
  var cand=[],ox=a%N,oy=a/N|0; // các vị trí khả dĩ giữ nguyên tâm; ưu tiên vị trí gần ô gốc cũ nhất để công trình không bị trôi khi xoay liên tục
  xs.forEach(function(px){ys.forEach(function(py){cand.push([px,py,Math.abs(px-ox)+Math.abs(py-oy)])})});
  cand.sort(function(p,q){return p[2]-q[2]});
  for(i=0;i<cand.length;i++)if(ok(cand[i][0],cand[i][1])){best=cand[i][1]*N+cand[i][0];break}
  if(best<0){ // không giữ được tâm: thử mọi vị trí khác còn chạm vào khu đất cũ (kể cả lệch sang ô đất trống bên cạnh)
    var bd=1e9;
    for(var ay2=oy-s2[1]+1;ay2<oy+s[1];ay2++)for(var ax2=ox-s2[0]+1;ax2<ox+s[0];ax2++)
      if(ok(ax2,ay2)){var dd=Math.abs(ax2-nx)+Math.abs(ay2-ny);if(dd<bd){bd=dd;best=ay2*N+ax2}}
  }
  var v0=visual(a),d=(((r2*RQ-v0[0])%RTAU)+RTAU)%RTAU; // góc quay tiếp từ tư thế hiện tại (kể cả đang xoay dở)
  if(dir<0&&d>0)d-=RTAU;
  if(best<0){ // không đủ chỗ: vẫn xoay mô hình, giữ nguyên khu đất đã chiếm; chỗ nào lồng vào công trình khác sẽ hiện đỏ
    delete S.rot[a];if(r2)S.rot[a]=r2;S.ov[a]=fr;
    delete rotAnim[a];rotAnim[a]={t0:performance.now(),th0:v0[0],th1:v0[0]+d,cx0:v0[1],cy0:v0[2]};
    camMoved=1;render();save();
    say(overlapSet()[a]?"Đã xoay "+B[j].n+" nhưng đang bị lồng vào công trình khác (hiện đỏ). Xoay tiếp, gỡ hoặc dời công trình bên cạnh để hết đỏ.":"Đã xoay "+B[j].n+" "+(dir>0?"+90°":"-90°")+" (đang "+r2*90+"°).");
    return;
  }
  for(k=0;k<TOTAL;k++)if(S.own[k]===a+1){S.own[k]=0;S.slots[k]=0}
  for(y=0;y<s2[1];y++)for(x=0;x<s2[0];x++){k=best+y*N+x;S.slots[k]=x||y?-(j+1):j+1;S.own[k]=best+1}
  delete S.rot[a];delete S.ov[a];delete rotAnim[a];delete S.ov[best];
  if(r2)S.rot[best]=r2;
  rotAnim[best]={t0:performance.now(),th0:v0[0],th1:v0[0]+d,cx0:v0[1],cy0:v0[2]};
  sel=best;camMoved=1;
  render();riseT[best]=-1e9; // đổi ô gốc: không chạy lại hoạt ảnh mọc lên
  save();
  say("Đã xoay "+B[j].n+" "+(dir>0?"+90°":"-90°")+" (đang "+r2*90+"°).");
}
document.addEventListener("keydown",function(e){
  if(e.code!=="KeyQ"||e.ctrlKey||e.metaKey||e.altKey||e.repeat||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;
  if(!document.body.classList.contains("splash-on"))rotateSel(e.shiftKey?-1:1);
});
var rotBtn=document.createElement("button"); // nút ↻ cạnh các nút điều khiển bản đồ (dùng được cả trên điện thoại)
rotBtn.type="button";rotBtn.className="cbtn";rotBtn.id="rotBtn";rotBtn.textContent="↻";rotBtn.hidden=true;
rotBtn.title="Xoay công trình (Q)";rotBtn.setAttribute("aria-label","Xoay công trình (Q)");
rotBtn.onclick=function(){rotateSel(1)};
(function(){var c=document.querySelector(".ctl"),w=c&&c.querySelector(".setwrap");if(c)c.insertBefore(rotBtn,w||null)})();

// ---------- Quy hoạch: Đường và Ô đất (chỉ có ở sandbox) ----------
var TOOLS={road:{e:"🛣️",n:"Đường",d:"Kéo trên bản đồ để vẽ đường, tự nối ngã rẽ (tốn "+ROAD_COST+" xu/ô)"},
           land:{e:"🟩",n:"Ô đất",d:"Kéo trên bản đồ để quy hoạch đất xây dựng (tốn "+LAND_COST+" xu/ô)"},
           trash:{e:"🗑️",n:"Gỡ công trình",d:"Nhấn vào công trình (hoặc cầu) để gỡ ngay, hoàn lại 50% xu"},
           erase:{e:"🧽",n:"Xóa",d:"Xóa đường hoặc ô đất trống (hoàn lại 50% xu)"},
           bridge:{e:"🌉",n:"Cầu",d:"Kéo để vẽ cầu, kéo tiếp từ đầu cầu để nối dài · R: nâng, Shift+R: hạ"}};
var bar=document.createElement("div");bar.className="sb-bar";bar.hidden=true;
["road","land","bridge","trash","erase",null].forEach(function(k){
  var b=document.createElement("button");b.type="button";b.dataset.tool=k||"";
  b.textContent=k?TOOLS[k].e+" "+TOOLS[k].n:"✓ Xong";
  b.onclick=function(){setTool(k)};bar.appendChild(b);
});
var upBtn=document.createElement("button");upBtn.type="button";upBtn.textContent="⬆ Độ cao (R)";upBtn.hidden=true;
upBtn.onclick=function(){raise(1)};bar.insertBefore(upBtn,bar.lastChild);
document.body.appendChild(bar);
function setTool(k){
  tool=k;sel=null;stroke=null;lastBr=null;lvl=0;upBtn.hidden=k!=="bridge";
  if(drag){drag=null;drawBridges()}
  bar.hidden=!k;stage.classList.toggle("painting",!!k);
  Array.prototype.forEach.call(bar.children,function(b){if(b!==upBtn)b.setAttribute("aria-pressed",!!k&&b.dataset.tool===k)});
  if(k&&!$("panel").hidden)$("buildToggle").click(); // đóng bảng để thấy bản đồ
  say(k?TOOLS[k].d+" (chuột phải: di chuyển bản đồ).":"");
  render();
}

CATS.forEach(function(g){if(g.n==="Giao thông")g.l.push(BRJ)}); // Cầu dây văng nằm trong mục Giao thông (chỉ ở Sandbox)
CATS.push({n:"Quy hoạch",e:"📐",l:[]});
var PLAN=CATS.length-1,planBtns=["road","land","trash"].map(function(k){
  var it=document.createElement("button");it.type="button";it.className="item";
  it.innerHTML='<span class="e">'+TOOLS[k].e+'</span><span class="t">'+TOOLS[k].n+'<small class="perk">'+TOOLS[k].d+'</small></span><span class="p">'+(k==="trash"?'hoàn 50%':fmt(cellCost(k==="road"?ROAD:LAND))+' xu/ô')+'</span>';
  it.onclick=function(){setTool(k)};
  $("shop").appendChild(it);return it;
});
var tab=document.createElement("button");
tab.type="button";tab.className="tab";tab.setAttribute("role","tab");tab.innerHTML="📐 Quy hoạch";
tab.onclick=function(){cat=PLAN;showCat()};
$("tabs").insertBefore(tab,$("tabs").firstChild);tabBtns[PLAN]=tab;
var baseShowCat=showCat;
showCat=function(){baseShowCat();planBtns.forEach(function(b){b.hidden=cat!==PLAN})};
cat=PLAN;showCat();

// mô tả công trình trong cửa hàng: ghi số ô đất cần (bỏ các điều kiện khu đất của chế độ thường)
ORDER.forEach(function(j,k){
  var s=size(j);
  shopBtns[k].querySelector(".t small").textContent="+"+fmt(B[j].i)+" xu/giây"+(s[0]*s[1]>1?" · cần "+s[0]+"×"+s[1]+" ô đất liền nhau":"");
});
(function(){var bi=ORDER.indexOf(BRJ);if(bi<0)return;
  shopBtns[bi].querySelector(".t small").textContent="Kéo vẽ cầu dài tùy ý · nhấn R để nâng độ cao";
  shopBtns[bi].onclick=function(){setTool("bridge")};
})();
var raiseBtn=document.createElement("button");raiseBtn.type="button";raiseBtn.className="btn";raiseBtn.textContent="⬆ Độ cao cầu (R)";raiseBtn.hidden=true;
raiseBtn.onclick=function(){raise(1)};document.querySelector(".panel .row").insertBefore(raiseBtn,$("sell"));
refreshShop=function(){
  ORDER.forEach(function(j,k){
    var lk=lockUI(k,j),free=B[j].bridge,cost=free?0:price(j); // cầu vẽ bằng công cụ nên miễn phí
    shopBtns[k].disabled=!lk&&(!fits(j)||S.coins<cost);
    shopBtns[k].querySelector(".p").textContent=(lk?"🔒 ":"")+(free?"Miễn phí":fmt(cost)+" xu");
  });
};

// ---------- Vẽ bằng chuột / ngón tay ----------
var stroke=null; // {x,y} điểm trước đó khi đang kéo vẽ, hoặc đang kéo chuột phải để di chuyển
function cellAt(px,py){ // giao tia nhìn với mặt đất (camera trực giao nên giải ngược ma trận)
  var r=cv.getBoundingClientRect(),m=curM,det=m[0]*m[5]-m[4]*m[1],
      xx=(px-r.left)/cssW*2-1-m[12],yy=1-(py-r.top)/cssH*2-m[13],
      x=Math.floor(((xx*m[5]-m[4]*yy)/det-MG)/C),y=Math.floor(((m[0]*yy-m[1]*xx)/det-MG)/C);
  return x>=0&&y>=0&&x<N&&y<N?y*N+x:-1;
}
var shortCoin=false;
function paintCell(i){
  if(i<0||!buildable(i)||S.slots[i]||brMap[i]!==undefined)return false; // ô có công trình được giữ nguyên
  var v=tool==="road"?ROAD:tool==="land"?LAND:0;
  var old=S.g[i];
  if(old===v)return false;
  var net=cellCost(v)-Math.floor(cellCost(old)/2); // giá ô mới trừ đi tiền hoàn của ô cũ bị thay/xóa
  if(net>S.coins){shortCoin=true;return false}
  S.coins-=net;S.g[i]=v;return true;
}
function paintLine(x0,y0,x1,y1){
  var n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)/3)),k,ch=false;
  for(k=0;k<=n;k++)if(paintCell(cellAt(x0+(x1-x0)*k/n,y0+(y1-y0)*k/n)))ch=true;
  if(ch){cellsDirty=true;dirtyDec=1;syncCars();renderStats();$("coins").textContent=fmt(S.coins);refreshShop()}
  if(shortCoin){shortCoin=false;if(stroke&&!stroke.warned){stroke.warned=true;say("Không đủ xu: mỗi ô "+(tool==="road"?"đường tốn "+ROAD_COST:"đất tốn "+LAND_COST)+" xu.")}}
}
stage.addEventListener("pointerdown",function(e){
  if(!tool||e.target.closest(".ctl"))return;
  if(e.pointerType==="mouse"&&e.button===2){stroke={pan:true,x:e.clientX,y:e.clientY,p:pan,px:panX,id:e.pointerId};return}
  if(e.pointerType==="mouse"&&e.button!==0)return;
  e.stopPropagation(); // không kéo bản đồ khi đang vẽ
  if(stroke)return;
  if(tool==="bridge"){
    var r=cv.getBoundingClientRect(),hit=pickAt(e.clientX-r.left,e.clientY-r.top), // bấm trúng mặt cầu cao thì lấy đúng ô đó
        a=hit>=0&&brMap[hit]!==undefined?hit:cellAt(e.clientX,e.clientY);
    if(a<0)return;
    if(brMap[a]!==undefined)lvl=S.br[brMap[a]].h;
    stroke={bridge:true,a:a,b:a,id:e.pointerId};drag={plan:planBridge(a,a)};drawBridges();return;
  }
  if(tool==="trash"){ // thùng rác: nhấn vào công trình/cầu để gỡ
    var rt=cv.getBoundingClientRect(),ht=pickAt(e.clientX-rt.left,e.clientY-rt.top),c=ht>=0?ht:cellAt(e.clientX,e.clientY);
    if(c<0)return;
    if(brMap[c]!==undefined){S.br.splice(brMap[c],1);lastBr=null;bridgesChanged();say("Đã gỡ Cầu dây văng.");renderStats();save();render();return}
    if(S.own[c])c=S.own[c]-1;
    if(S.slots[c]>0){var bk=Math.floor(B[S.slots[c]-1].p/2);S.coins+=bk;say("Đã gỡ "+demolish(c)+", hoàn lại "+fmt(bk)+" xu.");renderStats();$("coins").textContent=fmt(S.coins);save();render()}
    return;
  }
  stroke={x:e.clientX,y:e.clientY,id:e.pointerId};
  paintLine(e.clientX,e.clientY,e.clientX,e.clientY);
},true);
window.addEventListener("pointermove",function(e){
  if(!stroke||e.pointerId!==stroke.id)return;
  if(stroke.pan){pan=clampPan(stroke.p+e.clientY-stroke.y);panX=clampPanX(stroke.px+e.clientX-stroke.x);apply();return}
  if(stroke.bridge){
    var c=cellAt(e.clientX,e.clientY);
    if(c>=0&&c!==stroke.b){stroke.b=c;drag.plan=planBridge(stroke.a,c);drawBridges();
      say("Cầu dài "+drag.plan.L+" ô"+(drag.plan.ok?" · độ cao "+drag.plan.h+"/"+maxLvl(drag.plan.L):""))}
    return;
  }
  paintLine(stroke.x,stroke.y,e.clientX,e.clientY);stroke.x=e.clientX;stroke.y=e.clientY;
});
function endStroke(e){
  if(!stroke||e.pointerId!==stroke.id)return;
  var st=stroke;stroke=null;
  if(st.bridge){
    var pl=drag.plan;drag=null;
    if(e.type==="pointerup"){commitBridge(pl);bridgesChanged();renderStats();save()}else drawBridges();
    return;
  }
  if(!st.pan)save();
}
window.addEventListener("pointerup",endStroke);
window.addEventListener("pointercancel",endStroke);
stage.addEventListener("contextmenu",function(e){if(tool)e.preventDefault()});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&tool)setTool(null)});

// ---------- Giao diện ----------
updateTitle=function(){$("title").textContent="🧱 Chế độ Tự do";document.title="Chế độ Tự do · Thành Phố Xu"};
render=function(){
  syncSlots();
  checkAch();renderAchBtn();
  $("coins").textContent=fmt(S.coins);
  $("income").textContent=fmt(income());
  renderStats();
  var v=sel===null?0:S.slots[sel];
  $("hint").textContent=sel===null?"Chế độ Tự do: mở mục Quy hoạch để đặt đường và ô đất, sau đó chạm vào một ô đất và chọn công trình. Đường và ô đất tốn xu theo từng ô (xóa thì hoàn 50%), cầu miễn phí, công trình cũng tốn xu (kiếm xu theo giây như chế độ Thường). Các công trình Landmark, sân bay, biệt thự đảo cần mở khóa bằng thành tựu 🏆.":
    v>0?"Đang chọn: "+B[v-1].n+". Nhấn Q để xoay 90° (Shift+Q: xoay ngược), hoặc gỡ / chọn ô khác.":
    S.g[sel]===LAND?"Đã chọn ô đất trống. Chọn công trình bên dưới để xây.":"Ô này chưa phải ô đất. Vào mục Quy hoạch → Ô đất trước.";
  var br=sel!==null&&brMap[sel]!==undefined?S.br[brMap[sel]]:null;
  if(br)$("hint").textContent="Đang chọn: Cầu dây văng dài "+br.L+" ô, độ cao "+Math.min(br.h,maxLvl(br.L))+"/"+maxLvl(br.L)+". Nhấn R để nâng, Shift+R để hạ.";
  raiseBtn.hidden=!br;
  rotBtn.hidden=!(v>0&&!tool);
  refreshShop();
  var sl=$("sell");sl.hidden=!(v>0||br);sl.textContent="Gỡ công trình";
  updateTitle();
};
document.querySelector(".tip").textContent="Kéo để di chuyển · Lăn chuột để phóng to · Chọn công trình rồi nhấn Q để xoay · 🔨 → Quy hoạch để đặt đường, ô đất";

// ---------- Khởi động ----------
save(); // ghi lại ngay nếu vừa chuyển bản lưu cũ sang lưới mới
cur=S.slots.slice();riseT=new Array(TOTAL).fill(-1e9);
// bản đồ rộng gấp đôi mỗi chiều nên mở đầu phóng gấp đôi (cùng tầm nhìn như trước) và cho phóng tối đa gấp đôi nữa
ZMIN=1.5;PANM=-1200;PANV=.6; // Sandbox: bản đồ rất rộng, giữ tâm màn hình quanh đảo để không lộ mép biển
setZoom=function(z){zoom=Math.max(ZMIN,Math.min(24,z));pan=clampPan(pan);panX=clampPanX(panX);apply()};
bridgesChanged();zoom=7.2;measure();apply();
(function(){ // đưa phần đất của đảo ra giữa màn hình
  var at=ISLES[ISLE].at,x=MID+at[0]*C,y=MID+at[1]*C,m;
  if(!at[0]&&!at[1])return;
  camMat();m=curM;
  panX=clampPanX(panX-(m[0]*x+m[4]*y+m[12])/2*cssW);pan=clampPan(pan+(m[1]*x+m[5]*y+m[13])/2*cssH);apply();
})();
render();
$("playBtn").onclick(); // vào thẳng game, bỏ màn hình chờ
say("Chế độ Tự do: bấm 🔨 → Quy hoạch để đặt đường và ô đất.");
})();
