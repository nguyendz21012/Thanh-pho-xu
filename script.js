// Mỗi công trình có một mô hình 3D tương ứng trong mảng MODELS (cùng thứ tự)
var B=[
 {e:"🏠",n:"Biệt thự",p:50,i:1},
 {e:"🏪",n:"Cửa hàng",p:200,i:4},
 {e:"🍜",n:"Quán ăn",p:800,i:15},
 {e:"🏭",n:"Nhà máy",p:3000,i:50},
 {e:"🏢",n:"Tòa văn phòng",p:12000,i:180,span:4},
 {e:"🏬",n:"Trung tâm thương mại",p:50000,i:650},
 {e:"🌳",n:"Công viên",p:400,i:7},
 {e:"🏫",n:"Trường học",p:1500,i:27,del:1}, // đã gỡ khỏi cửa hàng (giữ chỗ chỉ số để không đổi dữ liệu lưu game; ô đã xây sẽ được dọn khi tải game)
 {e:"🏘️",n:"Tòa chung cư",p:6000,i:95,span:4},
 {e:"🏥",n:"Bệnh viện",p:25000,i:340},
 {e:"🏞️",n:"Công viên lớn",p:2500,i:45,span:2},
 {e:"🌿",n:"Chung cư xanh cao cấp",p:18000,i:270,span:4},
 {e:"🏙️",n:"Tòa nhà văn phòng cao cấp",p:400,i:8,span:4},
 {e:"🌲",n:"Chung cư xanh cao cấp 2",p:35000,i:480,span:4},
 {e:"🏢",n:"Tòa nhà văn phòng đôi",p:30000,i:420,span:4},
 {e:"🗼",n:"Willis Tower",p:90000,i:1100,span:4},
 {e:"🏙️",n:"Tòa nhà văn phòng Lotte",p:140000,i:1700,span:4},
 {e:"🛍️",n:"Trung tâm thương mại lớn",p:110000,i:1500,span:2},
 // Biệt thự sang trọng theo cấp bậc (chỉ xây được trên khu đảo, isl:1)
 {e:"🥉",n:"Biệt thự Đồng · Bậc I",p:20000,i:300,isl:1},
 {e:"🥈",n:"Biệt thự Bạc · Bậc II",p:45000,i:700,isl:1},
 {e:"🥇",n:"Biệt thự Vàng · Bậc III",p:100000,i:1600,isl:1},
 {e:"💠",n:"Biệt thự Bạch Kim · Bậc IV",p:220000,i:3600,isl:1},
 {e:"💎",n:"Biệt thự Kim Cương · Bậc V",p:480000,i:8000,isl:1},
 {e:"👑",n:"Biệt thự Hoàng Gia · Bậc VI",p:1000000,i:17000,isl:1},
 // Sân bay: chiếm trọn khu đất 8 ô ở rìa đông ngoại ô (đường băng 4 ô + nhà ga 2 ô + sân đỗ & tháp không lưu 2 ô)
 {e:"✈️",n:"Sân bay quốc tế",p:3000000,i:52000,span:8,ap:1},
 // Biệt thự phong cách (chỉ xây trên khu đảo): chỉ số 25..29, thêm sau sân bay để không đổi dữ liệu lưu game
 {e:"🏖️",n:"Biệt thự Địa Trung Hải",p:30000,i:480,isl:1},
 {e:"🌴",n:"Biệt thự Nhiệt Đới nhà sàn",p:65000,i:1050,isl:1},
 {e:"⛩️",n:"Biệt thự Nhật Bản",p:150000,i:2500,isl:1},
 {e:"🌊",n:"Biệt thự Kính Mặt Nước",p:330000,i:5500,isl:1},
 {e:"🏰",n:"Biệt thự Lâu Đài Châu Âu",p:700000,i:12000,isl:1},
 // Biệt thự nhà ở (chỉ số 30..34): xây được trên mọi mảnh đất thường, thêm cuối để không đổi dữ liệu lưu game
 {e:"🏡",n:"Biệt thự Vườn Xanh",p:3500,i:52},
 {e:"🏔️",n:"Biệt thự Gỗ Alpine",p:9000,i:140},
 {e:"🏛️",n:"Biệt thự Tân Cổ Điển",p:20000,i:310},
 {e:"🪟",n:"Biệt thự Hiện Đại Mái Bằng",p:42000,i:660},
 {e:"⚜️",n:"Biệt thự Kiểu Pháp",p:80000,i:1280},
 // Giải trí (chỉ số 35)
 {e:"🎬",n:"Rạp chiếu phim",p:22000,i:330},
 // Công viên giải trí (chỉ số 36): chiếm khu đất 3 mảnh xếp dọc (6 ô) ở ngoại ô, pk:1
 {e:"🎢",n:"Công viên giải trí",p:650000,i:11500,span:6,pk:1},
 // Biệt thự hiện đại nhà ở (chỉ số 37..41): xây được trên mọi mảnh đất thường
 {e:"🏢",n:"Biệt thự Hộp Kính Tối Giản",p:55000,i:880},
 {e:"🏗️",n:"Biệt thự Hiện Đại Chữ L",p:70000,i:1100},
 {e:"🧱",n:"Biệt thự Bê Tông Mộc",p:95000,i:1500},
 {e:"🌆",n:"Biệt thự Penthouse Xếp Tầng",p:130000,i:2050},
 {e:"🔆",n:"Biệt thự Hiện Đại Năng Lượng Mặt Trời",p:170000,i:2700},
 // Tổ hợp Landmark 72 (chỉ số 42): chiếm 1 ô
 {e:"🌃",n:"Landmark 72",p:420000,i:6800,span:4},
 // Landmark 81 (chỉ số 43): chiếm 1 ô, tòa nhà cao nhất Việt Nam
 {e:"🌇",n:"Landmark 81",p:850000,i:14500,span:4},
 // Công viên Trung tâm (chỉ số 44): chiếm khu đất 6 mảnh (2x3 = 12 ô) ở cột đông ngoại ô, cp:1
 {e:"🛶",n:"Công viên Trung tâm (Central Park)",p:2000000,i:33000,span:12,cp:1},
 // Chung cư hiện đại có hồ bơi & cây xanh (chỉ số 45..48): xây được trên mọi mảnh đất thường, thêm cuối để không đổi dữ liệu lưu game
 {e:"🏊",n:"Chung cư Địa Trung Hải",p:12000,i:185,span:4},
 {e:"🏨",n:"Chung cư Tháp Kính Xanh",p:28000,i:400,span:4},
 {e:"🌤️",n:"Chung cư Song Tháp Sky Pool",p:60000,i:900,span:4},
 {e:"🪴",n:"Chung cư Bậc Thang Xanh Resort",p:110000,i:1650,span:4},
 // Saigon Marina IFC (chỉ số 49): chiếm 1 ô, tháp tài chính 55 tầng cao ~240 m bên sông Sài Gòn (Ba Son), thêm cuối để không đổi dữ liệu lưu game
 {e:"🏦",n:"Saigon Marina IFC",p:620000,i:10500,span:4},
 // Giáo dục (chỉ số 50..54): xây được trên mọi mảnh đất thường, thêm cuối để không đổi dữ liệu lưu game
 {e:"🧸",n:"Trường mầm non",p:1200,i:20},
 {e:"🎒",n:"Trường tiểu học (cấp 1)",p:3500,i:60},
 {e:"📚",n:"Trường THCS (cấp 2)",p:9000,i:150},
 {e:"🎓",n:"Trường THPT (cấp 3)",p:22000,i:360},
 // Đại học chiếm trọn 1 mảnh đất (2 ô xây, span:2) nên mô hình rộng 134 x 64
 {e:"🏛️",n:"Đại học",p:260000,i:4200,span:2},
 // Khu thể thao (chỉ số 55): chiếm 2 ô (1 mảnh đất, span:2): 2 sân cầu lông bên trái + 2 sân bóng đá bên phải
 {e:"🎾",n:"Khu sân chơi thể thao",p:120000,i:1900,span:2},
 // Hạ tầng (chỉ số 56..58): không sinh xu, cung cấp an ninh / nước / điện; thêm cuối để không đổi dữ liệu lưu game
 {e:"🚓",n:"Đồn công an",p:5000,i:0},
 {e:"🚰",n:"Nhà máy nước",p:8000,i:0},
 {e:"⚡",n:"Nhà máy điện",p:10000,i:0},
 // One World Trade Center (chỉ số 59): chiếm 1 ô, tòa nhà cao nhất Tây bán cầu (541 m, New York), thêm cuối để không đổi dữ liệu lưu game
 {e:"🗽",n:"One World Trade Center",p:1500000,i:24000,span:4},
 // Union Square Tower (chỉ số 60): chiếm 1 ô, tháp kính 107 khối kiểu Minecraft, thêm cuối để không đổi dữ liệu lưu game
 {e:"🔷",n:"Union Square Tower",p:450000,i:7600,span:4},
 // Trung tâm Tài chính Thế giới Thượng Hải (chỉ số 61): chiếm 1 ô, tháp 492 m có lỗ hình thang trên đỉnh, thêm cuối để không đổi dữ liệu lưu game
 {e:"🐉",n:"Trung tâm Tài chính Thế giới Thượng Hải",p:1300000,i:20500,span:4},
 // Bệnh viện đa khoa lớn (chỉ số 62): chiếm 2 ô (1 mảnh đất, span:2), thêm cuối để không đổi dữ liệu lưu game
 {e:"🏥",n:"Bệnh viện đa khoa lớn",p:180000,i:2800,span:2},
 // Trạm cứu hỏa (chỉ số 63): hạ tầng, chiếm 1 ô, tăng an ninh / phòng cháy, không sinh xu
 {e:"🚒",n:"Trạm cứu hỏa",p:15000,i:0},
 // Cầu dây văng (chỉ số 64 + 10 biến thể dài 15..24 ô ở chỉ số 65..74): chỉ có ở chế độ Tự do, bắc qua con sông lớn nối hai bờ.
 // 64 là mục trong cửa hàng (bridge:1); 65..74 là bản đã đặt (br = số ô theo chiều dài cầu), thêm cuối để không đổi dữ liệu lưu game
 {e:"🌉",n:"Cầu dây văng",p:1200000,i:0,bridge:1},
 {e:"🌉",n:"Cầu dây văng",p:1200000,i:0,br:15},{e:"🌉",n:"Cầu dây văng",p:1200000,i:0,br:16},{e:"🌉",n:"Cầu dây văng",p:1200000,i:0,br:17},
 {e:"🌉",n:"Cầu dây văng",p:1200000,i:0,br:18},{e:"🌉",n:"Cầu dây văng",p:1200000,i:0,br:19},{e:"🌉",n:"Cầu dây văng",p:1200000,i:0,br:20},
 {e:"🌉",n:"Cầu dây văng",p:1200000,i:0,br:21},{e:"🌉",n:"Cầu dây văng",p:1200000,i:0,br:22},{e:"🌉",n:"Cầu dây văng",p:1200000,i:0,br:23},
 {e:"🌉",n:"Cầu dây văng",p:1200000,i:0,br:24},
 // Burj Khalifa (chỉ số 75): chiếm 1 ô, tòa nhà cao nhất thế giới (828 m, Dubai), mở khóa bằng thành tựu xây 20 cao ốc, thêm cuối để không đổi dữ liệu lưu game
 {e:"🏜️",n:"Burj Khalifa",p:2000000,i:32000,span:4},
 // Nhà máy xử lý rác thải (chỉ số 76): hạ tầng, chiếm 1 ô, xử lý rác của dân; để rác tồn đọng lâu sẽ ô nhiễm, giảm Vui vẻ và Sức khỏe. Thêm cuối để không đổi dữ liệu lưu game
 {e:"♻️",n:"Nhà máy xử lý rác thải",p:9000,i:0},
 // Kênh thoát nước (chỉ số 77): hạ tầng, chiếm 1 ô, thoát nước mưa cho dân; thiếu kênh quá 1 ngày game thì thành phố ngập (giảm Vui vẻ, Việc làm, Giáo dục). Thêm cuối để không đổi dữ liệu lưu game
 {e:"🌊",n:"Kênh thoát nước",p:7000,i:0},
 // Dãy nhà phố xanh (chỉ số 78): chiếm 2 ô, thêm cuối để không đổi dữ liệu lưu game
 {e:"🌿",n:"Dãy nhà phố xanh",p:60000,i:950,span:2},
 // Rừng cây (chỉ số 79): chiếm 1 ô, cả ô chỉ toàn cây, thêm cuối để không đổi dữ liệu lưu game
 {e:"🌲",n:"Rừng cây",p:1200,i:18},
 // Hồ cảnh quan (chỉ số 80): công trình mặt nước, chiếm trọn 1 mảnh đất (2 ô, span:2), thêm cuối để không đổi dữ liệu lưu game
 {e:"🏞️",n:"Hồ cảnh quan",p:6000,i:100,span:2}
];
// ---------- Chỉ số thành phố ----------
// [số dân, số việc làm] của từng công trình, theo chỉ số trong B
var PJ={0:[5,0],1:[0,8],2:[0,12],3:[0,150],4:[0,200],5:[0,500],6:[0,5],8:[300,5],9:[0,300],10:[0,15],11:[450,10],12:[0,40],13:[600,15],14:[0,600],15:[0,1200],16:[0,1500],17:[0,900],
 18:[6,2],19:[6,3],20:[8,3],21:[8,4],22:[10,5],23:[12,8],24:[0,3000],25:[6,2],26:[6,3],27:[8,3],28:[8,4],29:[10,6],30:[5,0],31:[5,0],32:[6,1],33:[6,1],34:[8,2],35:[0,60],36:[0,800],
 37:[6,1],38:[6,1],39:[6,2],40:[8,2],41:[8,2],42:[900,2000],43:[1200,2500],44:[0,200],45:[350,8],46:[500,12],47:[700,18],48:[900,25],49:[0,2200],50:[0,15],51:[0,30],52:[0,40],53:[0,60],54:[0,400],55:[0,40],56:[0,50],57:[0,40],58:[0,80],59:[0,3500],60:[0,1800],61:[0,3200],62:[0,1200],63:[0,60],75:[0,4200],76:[0,60],77:[0,25],78:[160,60],79:[0,3],80:[0,12]};
// Công trình có người làm việc cũng thêm dân (số dân = số việc làm), trừ công viên (kể cả công viên giải trí) và khu sân chơi thể thao
var NOPOP=[6,10,36,44,55,79,80];
Object.keys(PJ).forEach(function(j){if(!PJ[j][0]&&NOPOP.indexOf(+j)<0)PJ[j][0]=PJ[j][1]});
var SEATS={50:60,51:200,52:300,53:400,54:2000};      // chỗ học
var HEALTH={9:3000,62:10000},SAFE={56:1500,63:2500},WATER={57:4000},POWER={58:5000},WASTE={76:12000},DRAIN={77:3000};  // số dân được bảo vệ, lượng nước / điện cung cấp
// Các mục (tab) trong cửa hàng: danh sách chỉ số công trình trong B
var CATS=[
 {n:"Nhà ở",e:"🏠",l:[0,30,31,32,33,34,37,38,39,40,41,78]},
 {n:"Chung cư",e:"🏘️",l:[8,11,13,45,46,47,48]},
 {n:"Thương mại",e:"🏬",l:[1,2,5,17]},
 {n:"Văn phòng",e:"🏢",l:[4,12,14,15,16,42,43,49,59,60,61,75]},
 {n:"Công nghiệp",e:"🏭",l:[3]},
 {n:"Công cộng & xanh",e:"🌳",l:[6,79,80,9,62,10,44]},
  {n:"Giáo dục",e:"🏫",l:[50,51,52,53,54]},
 {n:"Giải trí",e:"🎢",l:[35,36,55]},
 {n:"Biệt thự đảo",e:"🏝️",l:[18,19,20,21,22,23,25,26,27,28,29]},
 {n:"Giao thông",e:"✈️",l:[24]},
 {n:"Hạ tầng",e:"⚡",l:[56,63,57,58,76,77]}
],cat=0;
// Thứ tự hiển thị trong cửa hàng: theo giá tăng dần (không đổi chỉ số lưu game)
var ORDER=B.map(function(c,j){return j}).filter(function(j){return !B[j].del}).sort(function(a,b){return B[a].p-B[b].p});
// Ngoại ô (phía đông, qua cầu): mỗi "vùng" là một cụm 2-3 mảnh đất liền nhau (mỗi mảnh 2 ô xây) => vùng đất lớn 4 hoặc 6 ô xây.
// u,v: góc trái-trên của vùng so với gốc ngoại ô; p: vị trí từng mảnh đất trong vùng, tính theo [cột,hàng] (mỗi mảnh 150 x 80).
var SUR=[
 {u:72,v:71,p:[[0,0],[1,0],[0,1]]},       // A · 6 ô hình chữ L
 {u:79,v:335,p:[[0,0],[1,0]]},            // B · 4 ô hàng ngang
 {u:438,v:294,p:[[0,0],[0,1]]},           // C · 4 ô
 {u:72,v:514,p:[[0,0],[0,1]]},            // D · 4 ô
 {u:436,v:528,p:[[0,0],[0,1],[0,2]]},     // E · 6 ô
 {u:598,v:528,p:[[0,0],[0,1]]},           // F · 4 ô
 {u:72,v:850,p:[[0,0],[0,1],[0,2]]},      // G · 6 ô
 {u:238,v:850,p:[[0,0],[0,1]]},           // H · 4 ô
 {u:440,v:838,p:[[0,0],[1,0]]},           // I · 4 ô hàng ngang
 {u:806,v:294,p:[[0,0],[1,0],[0,1],[1,1]]}, // J · khu sân bay 8 ô (2x2 mảnh đất) trong khối đường mới ở rìa đông; phải đứng ở vị trí số 9 (xem AP0)
 // Các khu đất mới ở cột đông (thêm sau sân bay để không đổi chỉ số lưu game)
 {u:806,v:71,p:[[0,0],[1,0],[0,1],[1,1]]},                    // K · 8 ô (2x2 mảnh), khối đông bắc
 {u:806,v:528,p:[[0,0],[1,0],[0,1],[1,1],[0,2],[1,2]]},       // L · 12 ô (2x3 mảnh), khối đông giữa phía nam sân bay
 {u:806,v:850,p:[[0,0],[1,0],[0,1],[1,1],[0,2],[1,2]]}        // M · 12 ô (2x3 mảnh), khối đông nam
],NS=SUR.reduce(function(a,g){return a+g.p.length},0);
// Mở rộng ngoài biển (thêm CUỐI danh sách mảnh đất nên không đổi chỉ số lưu game):
// - Phía tây: quận đất liền có lưới đường như thành phố, DNC cột x DNR hàng mảnh đất, nằm sát bờ tây con sông cũ, nối với thành phố bằng cầu qua sông.
// - Phía đông: các nhánh đảo nối thẳng với đường ngoại ô; EBN[b] = số mảnh đất mỗi hàng của nhánh b (mỗi nhánh 2 hàng).
var DNC=4,DNR=8,EBN=[5,6,5,4],XN=DNC*DNR+2*EBN.reduce(function(a,n){return a+n},0);
// Lưới đất liền 6 cột x 9 hàng: 30 mảnh gốc (NB) + 24 mảnh ở 4 hàng mới phía nam (NM, đánh số sau khu đảo để không đổi chỉ số lưu game).
// Khu đảo có 4 nhánh (BN = số mảnh đất mỗi hàng của từng nhánh, mỗi nhánh có 2 hàng). Mỗi mảnh đất có 2 ô xây.
var BN=[4,6,5,4],NC=6,NR=9,NB=30,NI=2*(BN[0]+BN[1]+BN[2]+BN[3]),NM=NC*(NR-5),NP=NB+NI+NM+NS+XN,NSL=NP*2,ISL0=NB*2,ISL1=(NB+NI)*2,AP0=(NB+NI+NM+SUR.slice(0,9).reduce(function(a,g){return a+g.p.length},0))*2,AP1=AP0+8; // AP0..AP1: 8 ô của khu sân bay
var XL0=(NB+NI+NM+NS)*2,XL1=NSL; // XL0..XL1: ô xây trên các đảo hai bên (cho phép cả biệt thự đảo)
// Ô đất lớn: 4 mảnh (8 ô cũ) của vùng K ở góc đông bắc ngoại ô gộp thành 1 chỗ xây (khi trống vẫn hiện 8 ô nhỏ như khu sân bay). Công trình lưu ở ô BIG0, 7 ô còn lại luôn bằng 0 (giữ nguyên cách đánh số ô).
var BIG0=(NB+NI+NM+SUR.slice(0,10).reduce(function(a,g){return a+g.p.length},0))*2,PBIG=BIG0>>1;
function inBig(i){return i!==null&&i>=BIG0&&i<BIG0+8}
// dữ liệu lưu cũ: công trình nằm ở 7 ô đã bị gộp được dọn đi và hoàn lại đủ tiền (ô đầu BIG0 giữ nguyên công trình)
function mergeBig(d){for(var k=BIG0+1;k<BIG0+8;k++){var v=d.slots[k];if(v>0&&B[v-1])d.coins+=B[v-1].p;d.slots[k]=0}if(d.slots[BIG0]<0)d.slots[BIG0]=0}
var KEY="thanh-pho-xu-v1",S,sel=null,resetArm=false,ready=false;
function fresh(){return{coins:100,city:"",slots:new Array(NSL).fill(0),ach:{}}}
// Chung cư chiếm 4 ô (span:4) = khối 2x2 ô: 1 mảnh đất + mảnh đất ngay phía dưới (cùng cột) trong thành phố chính.
// Ô đầu của mảnh TRÊN lưu mã (+), 3 ô còn lại lưu số âm. (Không dùng PCOL/PROW vì load() chạy trước khi chúng được tạo.)
function mcol(p){return p<NB?(p<16?p&3:p<24?4+((p-16)&1):p-24):(p-NB-NI)%NC}
function mrow(p){return p<NB?(p<16?p>>2:p<24?(p-16)>>1:4):5+(((p-NB-NI)/NC)|0)}
function pidx(c,r){return r<4?(c<4?r*4+c:16+r*2+(c-4)):r===4?24+c:NB+NI+(r-5)*NC+c}
function inMainP(p){return p>=0&&(p<NB||(p>=NB+NI&&p<NB+NI+NM))}
function pBelow(p){return inMainP(p)&&mrow(p)<NR-1?pidx(mcol(p),mrow(p)+1):-1}
function pAbove(p){return inMainP(p)&&mrow(p)>0?pidx(mcol(p),mrow(p)-1):-1}
function inMain(i){return i!==null&&inMainP(i>>1)}
function g4(a){var q=pBelow(a>>1);return[a,a+1,q*2,q*2+1]} // 4 ô của chung cư có ô đầu là a
function a4(i){var v=-S_get(i),p=i>>1,u;if(v<=0)return -1; // tìm ô đầu của chung cư chứa ô âm i
  if(SL[2*p]===v)return 2*p;u=pAbove(p);if(u>=0&&SL[2*u]===v)return 2*u;return -1}
var SL=null;function S_get(i){return SL[i]}
function free4(top){var q=pBelow(top);if(q<0||!inMainP(top))return false;return !S.slots[2*top]&&!S.slots[2*top+1]&&!S.slots[2*q]&&!S.slots[2*q+1]}
// dữ liệu lưu cũ: chung cư không hợp lệ (1 ô, hoặc xếp ngang) được dọn đi và hoàn lại đủ tiền
function fix4(d){var i,v,q;SL=d.slots;
  for(i=0;i<d.slots.length;i++){v=d.slots[i];
    if(v>0&&B[v-1]&&B[v-1].span===4){q=pBelow(i>>1);var ok=i%2===0&&q>=0&&d.slots[i+1]===-v&&d.slots[q*2]===-v&&d.slots[q*2+1]===-v;if(!ok){d.coins+=B[v-1].p;d.slots[i]=0}}}
  for(i=0;i<d.slots.length;i++){v=d.slots[i];
    if(v<0&&B[-v-1]&&B[-v-1].span===4){var an=a4(i);if(an<0||g4(an).indexOf(i)<0)d.slots[i]=0}}}
function load(){try{var d=JSON.parse(localStorage.getItem(KEY));if(d&&d.slots&&d.slots.length<=NSL){while(d.slots.length<NSL)d.slots.push(0);d.slots=d.slots.map(function(v){if(v&&!B[Math.abs(v)-1])return 0;if(v&&B[Math.abs(v)-1]&&B[Math.abs(v)-1].del)return 0;return v<0&&B[-v-1]&&!B[-v-1].span?0:v});mergeBig(d);fix4(d);return d}}catch(e){}return fresh()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
S=load();
var $=function(id){return document.getElementById(id)};
function ico(c){return c.img?'<img src="'+c.img+'" alt="'+c.n+'">':c.e}
function fmt(n){return Math.floor(n).toLocaleString("vi-VN")}
function baseIncome(){return S.slots.reduce(function(a,v){return a+(v>0?B[v-1].i:0)},0)}
// Thiếu điện, nước làm giảm thu nhập: mỗi loại tối đa 25% (thiếu cả hai vẫn còn 50%, để không bị kẹt)
function utilFactor(t){
  t=t||cityStats();var w=t.waterUse?Math.min(1,t.water/t.waterUse):1,p=t.powerUse?Math.min(1,t.power/t.powerUse):1;
  return .5+.25*w+.25*p;
}
// Vui vẻ cũng ảnh hưởng thu nhập: 0% -> x0,6; 80% -> x1,0 (bình thường); 100% -> x1,1. Chưa có dân (không có Vui vẻ) -> x1.
function moodFactor(t){var h=happiness(t||cityStats());return h===null?1:h<MOOD_LOW?.6+.4*h/MOOD_LOW:h<80?1:1+.1*(h-80)/20} // chỉ giảm thu nhập khi Vui vẻ dưới MOOD_LOW% (0% → −40%); từ MOOD_LOW% đến dưới 80% giữ nguyên
function income(){var t=cityStats();return baseIncome()*utilFactor(t)*moodFactor(t)}
// Giá xây tăng theo thu nhập: cứ thêm PRICE_STEP xu/giây thì giá tăng thêm 100% giá gốc.
// Dùng thu nhập gốc (chưa trừ do thiếu điện/nước). Bán lại vẫn hoàn 50% giá gốc để không thể mua rẻ rồi bán lấy lời.
var PRICE_STEP=10000;
function price(j){return Math.round(B[j].p*(1+baseIncome()/PRICE_STEP))}
var FREE=100; // lượng điện, nước có sẵn miễn phí cho thành phố mới
function cityStats(raw){ // raw=true: chỉ số gốc, chưa trừ phạt do dân bất mãn (S.mood.pen)
  var t={pop:0,jobs:0,seats:0,safe:0,health:0,water:FREE,power:FREE,waste:FREE,drain:FREE};
  S.slots.forEach(function(v){
    if(v<=0)return;
    var j=v-1,q=PJ[j]||[0,0];
    t.pop+=q[0];t.jobs+=q[1];t.seats+=SEATS[j]||0;t.safe+=SAFE[j]||0;t.health+=HEALTH[j]||0;t.water+=WATER[j]||0;t.power+=POWER[j]||0;t.waste+=WASTE[j]||0;t.drain+=DRAIN[j]||0;
  });
  var pen=raw?0:(S.mood&&S.mood.pen)||0;           // dân bất mãn kéo dài: nguồn cung các chỉ số bị trừ theo tỉ lệ pen
  if(pen>0){var f=1-pen;t.seats=Math.floor(t.seats*f);t.safe=Math.floor(t.safe*f);t.health=Math.floor(t.health*f);t.jobs=Math.floor(t.jobs*f);t.water=Math.floor(t.water*f);t.power=Math.floor(t.power*f);t.waste=Math.floor(t.waste*f);t.drain=Math.floor(t.drain*f)}
  t.pol=raw?0:Math.min(POL_MAX,(S.pol&&S.pol.lvl)||0); // ô nhiễm do rác tồn đọng: giảm Sức khỏe (và Vui vẻ, xem happiness)
  if(t.pol>0)t.health=Math.floor(t.health*(1-t.pol));
  t.flood=raw?0:Math.min(FLOOD_MAX,(S.flood&&S.flood.lvl)||0); // ngập nước: giảm chỗ học và việc làm, trừ Vui vẻ (xem happiness)
  if(t.flood>0){t.seats=Math.floor(t.seats*(1-t.flood));t.jobs=Math.floor(t.jobs*(1-t.flood))}
  t.students=Math.ceil(t.pop*.2);                 // 20% dân số đi học
  t.workers=Math.ceil(t.pop*.5);                  // 50% dân số đi làm
  t.waterUse=t.pop+Math.ceil(t.jobs*.5);
  t.powerUse=t.pop+t.jobs;
  t.drainUse=Math.ceil((t.pop+t.jobs*.3)*(typeof RAIN!=="undefined"&&RAIN.k>.3?1.5:1)); // nước mưa: mỗi dân 1 đơn vị, mưa to thì nhu cầu thoát nước tăng 50%
  t.wasteUse=t.pop+Math.ceil(t.jobs*.3);           // rác thải: mỗi dân 1 đơn vị, mỗi 10 việc làm thêm 3
  return t;
}
// Mức đáp ứng 0..100 (%); null = chưa có nhu cầu
function pct(have,need){return need?Math.min(100,Math.floor(have/need*100)):null}
var STATS=[
 {id:"edu",n:"Giáo dục",f:function(t){return[t.seats,t.students,"chỗ học","học sinh","Xây thêm trường (mục Giáo dục)."]}},
 {id:"safe",n:"An ninh",f:function(t){return[t.safe,t.pop,"dân được bảo vệ","dân","Xây thêm đồn công an hoặc trạm cứu hỏa (mục Hạ tầng)."]}},
 {id:"health",n:"Sức khỏe",f:function(t){return[t.health,t.pop,"dân được chăm sóc y tế","dân","Xây thêm bệnh viện (mục Công cộng & xanh)."]}},
 {id:"job",n:"Việc làm",f:function(t){return[t.jobs,t.workers,"việc làm","người lao động","Xây thêm cửa hàng, văn phòng, nhà máy."]}},
 {id:"water",n:"Nước",f:function(t){return[t.water,t.waterUse,"đơn vị cấp","đơn vị cần","Xây thêm nhà máy nước (mục Hạ tầng)."]}},
 {id:"power",n:"Điện",f:function(t){return[t.power,t.powerUse,"đơn vị cấp","đơn vị cần","Xây thêm nhà máy điện (mục Hạ tầng)."]}},
 {id:"drain",n:"Thoát nước",f:function(t){return[t.drain,t.drainUse,"đơn vị thoát được","đơn vị nước mưa","Xây thêm kênh thoát nước (mục Hạ tầng)."]}},
 {id:"waste",n:"Rác thải",f:function(t){return[t.waste,t.wasteUse,"đơn vị rác xử lý được","đơn vị rác thải","Xây thêm nhà máy xử lý rác thải (mục Hạ tầng)."]}}
];
// ===== Vui vẻ: trung bình có trọng số mức đáp ứng của 6 chỉ số khác (an ninh & sức khỏe quan trọng nhất); không tính chỉ số chưa có nhu cầu =====
var MOODW={safe:.25,health:.2,edu:.15,job:.15,water:.125,power:.125};
function moodParts(t){return STATS.map(function(s){var r=s.f(t);return{id:s.id,n:s.n,w:MOODW[s.id]||0,p:pct(r[0],r[1])}}).filter(function(x){return x.p!==null})}
function happiness(t){
  if(!t.pop)return null;
  var a=moodParts(t),sw=0,sp=0;a.forEach(function(x){sw+=x.w;sp+=x.w*x.p});
  return sw?Math.max(0,Math.floor(sp/sw)-Math.round((t.pol||0)*50)-Math.round((t.flood||0)*60)):null; // ô nhiễm trừ tối đa 30 điểm, ngập nước trừ tối đa 30 điểm Vui vẻ
}
// Ngược lại, vui vẻ thấp kéo dài làm các chỉ số khác giảm: nếu Vui vẻ (tính trên chỉ số gốc, chưa bị phạt) dưới MOOD_LOW% suốt MOOD_DAYS ngày game
// thì mỗi ngày game tiếp theo, nguồn cung của 6 chỉ số kia (chỗ học, an ninh, y tế, việc làm, nước, điện) bị trừ thêm MOOD_RATE, tối đa MOOD_MAX.
// Khi Vui vẻ gốc quay lại từ MOOD_LOW% trở lên thì hồi phục nhanh gấp đôi. Chỉ áp dụng khi có từ MOOD_MINPOP dân (thị trấn rất nhỏ không bị phạt).
// Trạng thái lưu trong S.mood={low: giây game đã bất mãn, pen: tỉ lệ bị trừ 0..MOOD_MAX, on: đang bất mãn}. 1 ngày game = DAY_LEN giây thật.
var MOOD_LOW=20,MOOD_DAYS=2,MOOD_RATE=.15,MOOD_MAX=.6,MOOD_MINPOP=200,moodAcc=0;
function moodStep(dt){
  moodAcc+=dt;if(moodAcc<1)return;
  var s=moodAcc;moodAcc=0;
  if(!S||!S.slots)return;
  var m=S.mood||(S.mood={low:0,pen:0,on:false}),raw=cityStats(true),h=raw.pop>=MOOD_MINPOP?happiness(raw):null,
      day=s/DAY_LEN,limit=MOOD_DAYS*DAY_LEN,low0=m.low||0,pen0=m.pen||0;
  m.low=low0;m.pen=pen0;
  if(h!==null&&h<MOOD_LOW){
    m.on=true;m.low+=s;
    if(m.low>=limit)m.pen=Math.min(MOOD_MAX,m.pen+day*MOOD_RATE);
  }else{
    m.on=false;m.low=Math.max(0,m.low-2*s);m.pen=Math.max(0,m.pen-2*day*MOOD_RATE);
  }
  if(low0===0&&m.low>0)say("😟 Dân cư đang bất mãn (Vui vẻ dưới "+MOOD_LOW+"%). Sau "+MOOD_DAYS+" ngày game nếu không cải thiện, các chỉ số khác sẽ giảm.");
  if(pen0===0&&m.pen>0)say("😡 Dân cư bất mãn kéo dài! Các chỉ số đang giảm dần. Hãy bổ sung an ninh, y tế, giáo dục, việc làm, nước, điện.");
  if(pen0>0&&m.pen===0)say("😊 Dân cư đã bình tĩnh lại, các chỉ số được hồi phục.");
  if(m.low>0||m.pen>0||pen0>0||low0>0)renderStats();
}
// ===== Ô nhiễm rác thải: nếu năng lực xử lý rác dưới POL_LOW% nhu cầu suốt POL_DAYS ngày game (và có từ MOOD_MINPOP dân) thì thành phố bắt đầu ô nhiễm:
// mỗi ngày game tiếp theo mức ô nhiễm lvl tăng thêm POL_RATE (tối đa POL_MAX). Ô nhiễm làm Sức khỏe giảm lvl% và Vui vẻ giảm tới 30 điểm.
// Xử lý rác đủ lại thì ô nhiễm giảm dần (nhanh gấp đôi). Trạng thái lưu trong S.pol={low: giây game rác tồn đọng, lvl: 0..POL_MAX, on}. =====
var POL_LOW=60,POL_DAYS=2,POL_RATE=.1,POL_MAX=.6,polAcc=0;
function polStep(dt){
  polAcc+=dt;if(polAcc<1)return;
  var s=polAcc;polAcc=0;
  if(!S||!S.slots)return;
  var p=S.pol||(S.pol={low:0,lvl:0,on:false}),raw=cityStats(true),w=raw.pop>=MOOD_MINPOP?pct(raw.waste,raw.wasteUse):null,
      day=s/DAY_LEN,limit=POL_DAYS*DAY_LEN,low0=p.low||0,lvl0=p.lvl||0;
  p.low=low0;p.lvl=lvl0;
  if(w!==null&&w<POL_LOW){
    p.on=true;p.low+=s;
    if(p.low>=limit)p.lvl=Math.min(POL_MAX,p.lvl+day*POL_RATE);
  }else{
    p.on=false;p.low=Math.max(0,p.low-2*s);p.lvl=Math.max(0,p.lvl-2*day*POL_RATE);
  }
  if(low0===0&&p.low>0)say("🗑️ Rác thải đang ùn ứ (xử lý được dưới "+POL_LOW+"% nhu cầu). Sau "+POL_DAYS+" ngày game nếu không xây nhà máy xử lý rác, thành phố sẽ ô nhiễm.");
  if(lvl0===0&&p.lvl>0)say("🏭 Thành phố đang ô nhiễm vì rác thải! Sức khỏe và Vui vẻ giảm dần. Hãy xây nhà máy xử lý rác thải (mục Hạ tầng).");
  if(lvl0>0&&p.lvl===0)say("🌿 Rác thải đã được xử lý, không khí trong lành trở lại.");
  if(p.low>0||p.lvl>0||lvl0>0||low0>0)renderStats();
}
// ===== Ngập nước: nếu năng lực thoát nước dưới FLOOD_LOW% nhu cầu suốt FLOOD_DAYS ngày game (và có từ MOOD_MINPOP dân) thì thành phố bị ngập:
// mỗi ngày game tiếp theo mức ngập lvl tăng thêm FLOOD_RATE (tối đa FLOOD_MAX). Ngập làm chỗ học và việc làm giảm lvl%, Vui vẻ giảm tới 30 điểm.
// Có đủ kênh thoát nước thì nước rút dần (nhanh gấp đôi). Trạng thái lưu trong S.flood={low: giây game thiếu thoát nước, lvl: 0..FLOOD_MAX, on}. =====
var FLOOD_LOW=60,FLOOD_DAYS=1,FLOOD_RATE=.15,FLOOD_MAX=.5,floodAcc=0,FLOODEL=null;
function floodStep(dt){
  floodAcc+=dt;if(floodAcc<1)return;
  var s=floodAcc;floodAcc=0;
  if(!S||!S.slots)return;
  var f=S.flood||(S.flood={low:0,lvl:0,on:false}),raw=cityStats(true),w=raw.pop>=MOOD_MINPOP?pct(raw.drain,raw.drainUse):null,
      day=s/DAY_LEN,limit=FLOOD_DAYS*DAY_LEN,low0=f.low||0,lvl0=f.lvl||0;
  f.low=low0;f.lvl=lvl0;
  if(w!==null&&w<FLOOD_LOW){
    f.on=true;f.low+=s;
    if(f.low>=limit)f.lvl=Math.min(FLOOD_MAX,f.lvl+day*FLOOD_RATE);
  }else{
    f.on=false;f.low=Math.max(0,f.low-2*s);f.lvl=Math.max(0,f.lvl-2*day*FLOOD_RATE);
  }
  if(low0===0&&f.low>0)say("🌊 Thành phố thiếu kênh thoát nước. Sau "+FLOOD_DAYS+" ngày game nếu không xây thêm kênh thoát nước, thành phố sẽ bị ngập.");
  if(lvl0===0&&f.lvl>0)say("🌊 Thành phố bị ngập nước! Vui vẻ, việc làm và giáo dục giảm dần. Hãy xây kênh thoát nước (mục Hạ tầng).");
  if(lvl0>0&&f.lvl===0)say("☀️ Nước đã rút, thành phố trở lại bình thường.");
  if(!FLOODEL){var st=$("stage");if(st){FLOODEL=document.createElement("div");FLOODEL.className="flood";FLOODEL.setAttribute("aria-hidden","true");st.insertBefore(FLOODEL,$("gl").nextSibling)}}
  if(FLOODEL)FLOODEL.style.opacity=(f.lvl/FLOOD_MAX).toFixed(2);
  if(f.low>0||f.lvl>0||lvl0>0||low0>0)renderStats();
}
function setStat(id,p){
  $("v-"+id).textContent=p===null?"—":p+"%";
  $("m-"+id).style.width=(p||0)+"%";
  $("s-"+id).dataset.level=p===null?"":p>=80?"good":p>=50?"mid":"low";
}
// ===== Cấp độ thành phố: tính theo số dân. Lên cấp lần đầu được thưởng xu (chỉ chế độ Thường; S.lvl nhớ cấp cao nhất đã nhận nên bán đi xây lại không nhận lặp) =====
// pop: số dân tối thiểu để đạt cấp; bonus: xu thưởng khi lên cấp. Muốn chỉnh độ khó/thưởng thì sửa bảng này.
var LEVELS=[
  {n:"Làng nhỏ",e:"🏡",pop:0,bonus:0},
  {n:"Thị trấn",e:"🏘️",pop:200,bonus:1000},
  {n:"Thị xã",e:"🏙️",pop:1500,bonus:5000},
  {n:"Thành phố nhỏ",e:"🌆",pop:6000,bonus:25000},
  {n:"Thành phố",e:"🌇",pop:20000,bonus:100000},
  {n:"Đô thị lớn",e:"🌃",pop:50000,bonus:400000},
  {n:"Đại đô thị",e:"🗼",pop:120000,bonus:1500000},
  {n:"Siêu đô thị",e:"🌌",pop:250000,bonus:5000000}
];
function levelOf(pop){var k=0;while(k+1<LEVELS.length&&pop>=LEVELS[k+1].pop)k++;return k}
var lvShown=-1;
function renderLevel(t){
  var k=levelOf(t.pop),L=LEVELS[k],N=LEVELS[k+1],p=N?Math.min(1,(t.pop-L.pop)/(N.pop-L.pop)):1;
  if(typeof S.lvl!=="number")S.lvl=k; // bản lưu cũ: ghi nhận cấp hiện tại, không thưởng
  if(k>S.lvl){ // lên cấp: thưởng mọi cấp mới vượt qua
    var gain=0,q;for(q=S.lvl+1;q<=k;q++)gain+=LEVELS[q].bonus;
    S.lvl=k;
    if(isFinite(S.coins)&&gain){S.coins+=gain;$("coins").textContent=fmt(S.coins)}
    say("🎉 Thành phố lên Cấp "+(k+1)+" · "+L.n+"!"+(isFinite(S.coins)&&gain?" Thưởng "+fmt(gain)+" xu.":""));
    var b=$("lvlBadge");b.classList.remove("up");void b.offsetWidth;b.classList.add("up");
    save();
  }
  if(k===lvShown&&p===renderLevel.p)return;
  lvShown=k;renderLevel.p=p;
  $("lvlIcon").textContent=L.e;$("lvlNum").textContent="Cấp "+(k+1);$("lvlName").textContent=L.n;
  $("lvlBar").style.width=Math.round(p*100)+"%";
  $("lvlBadge").title=N?"Cần thêm "+fmt(N.pop-t.pop)+" dân để lên Cấp "+(k+2)+" ("+N.n+", thưởng "+fmt(N.bonus)+" xu)":"Đã đạt cấp cao nhất";
}
function explainLevel(){
  var t=cityStats(),k=levelOf(t.pop),L=LEVELS[k],N=LEVELS[k+1];
  say("Cấp "+(k+1)+" · "+L.n+": "+fmt(t.pop)+" dân."+(N?" Cần "+fmt(N.pop)+" dân để lên Cấp "+(k+2)+" ("+N.n+")"+(N.bonus&&isFinite(S.coins)?", thưởng "+fmt(N.bonus)+" xu.":"."):" Đã đạt cấp cao nhất!"));
}
function renderStats(){
  var t=cityStats();
  $("v-pop").textContent=fmt(t.pop);
  renderLevel(t);
  STATS.forEach(function(s){
    var r=s.f(t);setStat(s.id,pct(r[0],r[1]));
  });
  setStat("happy",happiness(t));
  var cut=Math.round((1-utilFactor())*100);
  $("cut").textContent=cut&&baseIncome()?"Thiếu điện/nước: −"+cut+"%":"";
  var jf=Math.round((moodFactor(t)-1)*100);
  $("joy").textContent=jf&&baseIncome()?"Vui vẻ: thu nhập "+(jf>0?"+":"−")+Math.abs(jf)+"%":"";
  $("joy").classList.toggle("up",jf>0);
  var mm=S.mood||{},mp=Math.round((mm.pen||0)*100),left=Math.max(0,MOOD_DAYS-(mm.low||0)/DAY_LEN);
  var pp=S.pol||{},pl=Math.round((pp.lvl||0)*100),pleft=Math.max(0,POL_DAYS-(pp.low||0)/DAY_LEN);
  $("pol").textContent=pl?"Ô nhiễm rác thải: Sức khỏe −"+pl+"%, Vui vẻ −"+Math.round(pl/2)+" điểm":(pp.on&&pp.low>0?"Rác ùn ứ: còn "+(Math.ceil(pleft*10)/10).toString().replace(".",",")+" ngày game là ô nhiễm":"");
  var fd=S.flood||{},fl=Math.round((fd.lvl||0)*100),fleft=Math.max(0,FLOOD_DAYS-(fd.low||0)/DAY_LEN);
  $("flood").textContent=fl?"Ngập nước: việc làm, giáo dục −"+fl+"%, Vui vẻ −"+Math.round(fl*.6)+" điểm":(fd.on&&fd.low>0?"Thiếu kênh thoát nước: còn "+(Math.ceil(fleft*10)/10).toString().replace(".",",")+" ngày game là ngập":"");
  $("mood").textContent=mp?"Dân bất mãn: các chỉ số −"+mp+"%":(mm.on&&mm.low>0?"Dân bất mãn: còn "+(Math.ceil(left*10)/10).toString().replace(".",",")+" ngày game":"");
}
function explainStat(id){
  var t=cityStats();
  if(id==="pop"){say("Dân cư: "+fmt(t.pop)+" người. Xây thêm công trình (trừ công viên, sân chơi thể thao) để tăng dân.");return}
  if(id==="happy"){
    var h=happiness(t);
    if(h===null){say("Vui vẻ: chưa có dân.");return}
    var worst=moodParts(t).sort(function(a,b){return b.w*(100-b.p)-a.w*(100-a.p)})[0],mm=S.mood||{},msg="Vui vẻ: "+h+"%, tính từ an ninh, sức khỏe, giáo dục, việc làm, nước và điện.";
    if(worst&&worst.p<100)msg+=" Đang thiếu nhất: "+worst.n+" ("+worst.p+"%).";
    msg+=" Vui vẻ cũng ảnh hưởng thu nhập: chỉ khi dưới "+MOOD_LOW+"% thì mới giảm (tới −40% khi 0%), từ 80% trở lên thì tăng (tối đa +10%).";
    msg+=mm.pen>0?" Dân đang bất mãn nên các chỉ số khác bị giảm "+Math.round(mm.pen*100)+"%.":" Dưới "+MOOD_LOW+"% suốt "+MOOD_DAYS+" ngày game thì các chỉ số khác sẽ giảm dần.";
    if((t.pol||0)>0)msg+=" Thành phố đang ô nhiễm vì rác thải nên Vui vẻ bị trừ "+Math.round(t.pol*50)+" điểm.";
    if((t.flood||0)>0)msg+=" Thành phố đang bị ngập nên Vui vẻ bị trừ "+Math.round(t.flood*60)+" điểm.";
    say(msg);return}
  var s=STATS.filter(function(q){return q.id===id})[0],r=s.f(t);
  say(s.n+": "+fmt(r[0])+" "+r[2]+" / "+fmt(r[1])+" "+r[3]+"."+(r[0]<r[1]?" "+r[4]:""));
}
// Dòng mô tả tác dụng của công trình trong cửa hàng
function perks(j){
  var q=PJ[j]||[0,0],a=[];
  if(q[0])a.push(fmt(q[0])+" dân");
  if(q[1])a.push(fmt(q[1])+" việc làm");
  if(SEATS[j])a.push(fmt(SEATS[j])+" chỗ học");
  if(HEALTH[j])a.push("chăm sóc y tế cho "+fmt(HEALTH[j])+" dân");
  if(SAFE[j])a.push((j===63?"phòng cháy & an ninh cho ":"an ninh cho ")+fmt(SAFE[j])+" dân");
  if(WATER[j])a.push("cấp "+fmt(WATER[j])+" nước");
  if(POWER[j])a.push("cấp "+fmt(POWER[j])+" điện");
  if(WASTE[j])a.push("xử lý rác cho "+fmt(WASTE[j])+" dân");
  if(DRAIN[j])a.push("thoát nước, chống ngập cho "+fmt(DRAIN[j])+" dân");
  return a.join(" · ");
}
// Công trình span:2 chiếm cả 2 ô của một mảnh đất: ô trái lưu mã công trình (+), ô phải lưu số âm
function inAP(i){return i!==null&&i>=AP0&&i<AP1}
// Công viên giải trí cần khu đất 3 mảnh thẳng hàng (6 ô) ở ngoại ô: vùng E (mảnh 9-11) và vùng G (mảnh 14-16) của SUR
var PKZ=[(NB+NI+NM+9)*2,(NB+NI+NM+14)*2];
// Công viên Trung tâm cần khu đất 6 mảnh (2 cột x 3 hàng = 12 ô) ở cột đông ngoại ô: nhóm L và M của SUR (số 11 và 12)
var CPZ=[11,12].map(function(g){return(NB+NI+NM+SUR.slice(0,g).reduce(function(a,q){return a+q.p.length},0))*2});
function cpZone(i){if(i===null)return -1;for(var z=0;z<CPZ.length;z++)if(i>=CPZ[z]&&i<CPZ[z]+12)return CPZ[z];return -1}
function parkZone(i){if(i===null)return -1;for(var z=0;z<PKZ.length;z++)if(i>=PKZ[z]&&i<PKZ[z]+6)return PKZ[z];return -1}
function fits(j){
  if(sel===null)return false;
  var c=B[j],k;
  if(c.ap){if(inBig(sel))return !S.slots[BIG0];if(!inAP(sel))return false;for(k=AP0;k<AP1;k++)if(S.slots[k])return false;return true} // sân bay: cần đủ 8 ô trống của khu sân bay
  if(c.cp){var z2=cpZone(sel);if(z2<0)return false;for(k=0;k<12;k++)if(S.slots[z2+k])return false;return true} // Công viên Trung tâm: đủ 12 ô trống của một khu 6 mảnh
  if(c.pk){var z=parkZone(sel);if(z<0)return false;for(k=0;k<6;k++)if(S.slots[z+k])return false;return true} // công viên giải trí: đủ 6 ô trống của một khu 3 mảnh
  if(inAP(sel))return false; // khu sân bay chỉ dành cho sân bay
  if(c.isl&&!(sel>=ISL0&&sel<ISL1)&&!(sel>=XL0&&sel<XL1))return false;
  if(c.span===4){if(!inMain(sel))return false;SL=S.slots;return free4(sel>>1)||free4(pAbove(sel>>1))} // chung cư: đủ 4 ô trống (khối 2x2)
  if(inBig(sel))return !S.slots[BIG0]; // ô đất lớn: chỉ chứa 1 công trình
  if(c.span===2){var m=sel-(sel%2);return !S.slots[m]&&!S.slots[m+1]}
  return !S.slots[sel];
}
// đặt công trình: ô đầu lưu mã (+), các ô còn lại của công trình nhiều ô lưu số âm
function place(j){
  var c=B[j],k;
  if(c.ap&&inBig(sel)){sel=BIG0;S.slots[BIG0]=j+1} // sân bay trên ô đất lớn: lưu ở ô BIG0 như mọi công trình khác
  else if(c.ap){sel=AP0;for(k=0;k<8;k++)S.slots[AP0+k]=k?-(j+1):j+1}
  else if(c.cp){var z3=cpZone(sel);sel=z3;for(k=0;k<12;k++)S.slots[z3+k]=k?-(j+1):j+1}
  else if(c.pk){var z=parkZone(sel);sel=z;for(k=0;k<6;k++)S.slots[z+k]=k?-(j+1):j+1}
  else if(c.span===4){var tp=free4(sel>>1)?sel>>1:pAbove(sel>>1),gg=g4(tp*2);sel=gg[0];for(k=0;k<4;k++)S.slots[gg[k]]=k?-(j+1):j+1}
  else if(inBig(sel)){sel=BIG0;S.slots[BIG0]=j+1}
  else if(c.span===2){sel=sel-(sel%2);S.slots[sel]=j+1;S.slots[sel+1]=-(j+1)}
  else S.slots[sel]=j+1;
}
function say(m){$("toast").textContent=m}

// ---------- Hình học bản đồ 3D ----------
var ELEV=30;                 // góc nhìn cố định: camera nâng cao 30° so với mặt đất (không xoay được)
var TILT=90-ELEV;            // góc nghiêng so với phương thẳng đứng
var SZ=64,GP=6,PD=8;         // ô xây, khoảng cách 2 ô, viền mảnh đất
var PW=2*SZ+GP+2*PD,PH=SZ+2*PD; // kích thước mảnh đất
var GX=46,GY=60,M=44;        // khoảng đường giữa các mảnh, lề
var SINK=-1.05,PZ=-SINK,GD=22;
var BZ=-.4;                    // độ cao gốc công trình so với mặt mảnh đất (trước là +1 nên bệ cỏ biệt thự nổi cao ~2 đơn vị trên mặt ô đất; -.4 => bệ cỏ chỉ cao hơn mặt đất .6)    // SINK: mảnh đất chìm thấp hơn mặt đường; PZ: cao độ mặt mảnh đất; GD: độ dày nền
var OX=76,RX=14,BC=340,SA=62; // OX: dải sông phía tây (nước rộng từ RX tới OX-16); BC: vùng cát + biển phía nam (SA: dải cát)
var LW=OX+NC*PW+(NC-1)*GX+2*M,EX=134+Math.max(BN[0],BN[1],BN[2],BN[3])*156,IE=LW+EX,SUBW=1172,WW=IE+SUBW,PYE=NR*PH+(NR-1)*GY+2*M,WH=PYE+BC;
var PCOL=[],PROW=[];
// Bố cục thành phố chính "ngẫu nhiên hơn": mỗi con đường có bề rộng khác nhau (tổng bề rộng giữ nguyên nên bản đồ không đổi kích thước)
// và mỗi mảnh đất lệch nhẹ khỏi lưới. Ngẫu nhiên cố định theo số thứ tự nên mỗi lần mở game bố cục vẫn như cũ.
var CXS=[],RYS=[],GXS=[],GYS=[];
function rh(n){var v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v)}
function jx(p){return(rh(p*7+1)-.5)*8}   // lệch ngang tối đa ±4
function jy(p){return(rh(p*13+5)-.5)*10} // lệch dọc tối đa ±5
(function(){var i,t,w;
  w=[];t=0;for(i=0;i<NC-1;i++){w[i]=.8+.4*rh(i*5+2);t+=w[i]}
  for(i=0;i<NC-1;i++)GXS[i]=w[i]/t*(NC-1)*GX;
  w=[];t=0;for(i=0;i<NR-1;i++){w[i]=.78+.44*rh(i*9+4);t+=w[i]}
  for(i=0;i<NR-1;i++)GYS[i]=w[i]/t*(NR-1)*GY;
  CXS[0]=OX+M;for(i=1;i<NC;i++)CXS[i]=CXS[i-1]+PW+GXS[i-1];
  RYS[0]=M;for(i=1;i<NR;i++)RYS[i]=RYS[i-1]+PH+GYS[i-1];
})();
(function(){for(var p=0;p<NB;p++){
  if(p<16){PCOL[p]=p&3;PROW[p]=p>>2}              // 16 mảnh gốc giữ nguyên chỉ số
  else if(p<24){PCOL[p]=4+((p-16)&1);PROW[p]=(p-16)>>1} // 2 cột mới bên phải
  else{PCOL[p]=p-24;PROW[p]=4}                    // hàng mới phía dưới
}})();
// Khu đảo biệt thự dạng xương cá (đầm nước phía đông): đê trục chạy dọc phía tây + 3 nhánh đường nằm ngang (3/4/3 mảnh đất mỗi hàng).
// Mỗi nhánh: đường 2 làn ở giữa, 2 hàng mảnh đất hai bên, quảng trường có đài phun nước ở cuối.
var SPW=36,BX=LW+SPW,BSH=202,BY=[],BL=[],BYC=[],IPX=[],IPY=[];
var PYB=1176,LWS=LW-1234; // PYB: chiều cao nền gốc của khu đảo/ngoại ô (không đổi khi đường thành phố rộng ra); LWS: độ dịch ngang của cầu dây văng
var BG=Math.round((PYB-22-BN.length*BSH)/(BN.length-1)*.75); // khoảng nước giữa các nhánh (~86, gần hơn 1/4 so với bản trước); phần đầm còn dư dồn lên phía bắc thành mặt nước
(function(){for(var b=0;b<BN.length;b++){BY[b]=Math.round(PYB-11-BN.length*BSH-(BN.length-1)*BG+b*(BSH+BG));BL[b]=BN[b]*156+36;BYC[b]=BY[b]+101; // BL: chiều dài nhánh (gồm quảng trường 28 ở cuối)
  for(var r=0;r<2;r++)for(var c=0;c<BN[b];c++){IPX.push(BX+10+c*156);IPY.push(BY[b]+(r?116:6))}}})();
var MBL=Math.max.apply(null,BL);
// Cầu dây văng: đi qua kênh nước giữa nhánh BRC và nhánh BRC+1 (0 = giữa nhánh 1-2, 1 = giữa nhánh 2-3, 2 = giữa nhánh 3-4 tính từ phía bắc); BRY = trục giữa kênh
// BRC=-1: cầu ở ngoài cùng, trên vùng nước phía bắc (trục y=40 trùng đường ngang trên cùng của ngoại ô)
var BRC=-1,BRY=BRC<0?40:(BY[BRC]+BSH+BY[BRC+1])/2;
// Ngoại ô: lưới đường 3 dọc x 5 ngang (SVR/SHR = tâm đường, tính từ gốc ngoại ô tại x=IE), mỗi khối có 1-2 vùng đất lớn hoặc hồ.
var SVR=[50,412,774,1136],SHR=[40,263,486,811,1136],SRW=24,SVE=SVR[SVR.length-1],SPX=[],SPY=[];
(function(){SUR.forEach(function(g){g.p.forEach(function(q){SPX.push(IE+g.u+q[0]*PW);SPY.push(g.v+q[1]*PH)})})})();
// Hồ: mỗi hồ là hợp của vài hình chữ nhật [u,v,w,h] (nên hình dạng không đều), hồ nhỏ (P) là ao.
// b: đường chạy thuyền [u1,v1,u2,v2,bán kính góc]; i: đảo nhỏ giữa hồ [u,v,w,h]
var SLK=[
 {n:"L1",r:[[438,96,310,110],[468,66,250,170]],b:[488,118,678,186,24],i:[565,135,50,36]},
 {n:"L2",r:[[612,290,128,170],[600,318,150,114]],b:[636,330,716,420,30]},
 {n:"L3",r:[[252,516,128,190],[270,696,106,86]],b:[282,556,350,740,30]},
 {n:"L4",r:[[440,948,310,160],[470,938,250,170]],b:[490,975,700,1080,36],i:[585,1000,50,36]},
 {n:"P1",r:[[234,165,130,61]]},{n:"P2",r:[[250,432,98,34]]},{n:"P3",r:[[80,708,120,67]]},
 {n:"P4",r:[[606,710,136,66]]},{n:"P5",r:[[246,1030,136,70]]}
];
// phủ hình chữ nhật [x0,y0,x1,y1] bằng các hình chữ nhật không chồng nhau, trừ phần bị các "lỗ" (hồ) che
function carve(x0,y0,x1,y1,holes){
  var ys=[y0,y1],out=[],i;
  holes.forEach(function(h){ys.push(Math.max(y0,Math.min(y1,h[1])),Math.max(y0,Math.min(y1,h[1]+h[3])))});
  ys.sort(function(a,b){return a-b});
  for(i=0;i<ys.length-1;i++){
    var a=ys[i],b=ys[i+1];if(b-a<.01)continue;
    var mid=(a+b)/2,iv=[],cx=x0;
    holes.forEach(function(h){if(h[1]<mid&&mid<h[1]+h[3])iv.push([Math.max(x0,h[0]),Math.min(x1,h[0]+h[2])])});
    iv.sort(function(p,q){return p[0]-q[0]});
    iv.forEach(function(v){if(v[0]>cx)out.push([cx,a,v[0]-cx,b-a]);cx=Math.max(cx,v[1])});
    if(cx<x1)out.push([cx,a,x1-cx,b-a]);
  }
  return out;
}
// vẽ một khối nền nhưng khoét sẵn các hố (mảnh đất chìm) nằm trọn trong khối
function bxc(o,x,y,z,w,d,h,sf,holes){
  var hs=holes.filter(function(q){return q[0]>=x&&q[1]>=y&&q[0]+q[2]<=x+w&&q[1]+q[3]<=y+d});
  carve(x,y,x+w,y+d,hs).forEach(function(r){bx(o,r[0],r[1],z,r[2],r[3],h,sf)});
}
var XPX=[],XPY=[],XD=null,DRX=[],DRY=[],EB=[],EBY=[],DGAP=0; // khoảng biển giữa quận tây và bờ tây con sông cũ: 0 = quận tây liền sát bờ sông, chỉ ngăn cách bởi sông
(function(){
  var DW=2*M+DNC*PW+(DNC-1)*GX,DH=2*M+DNR*PH+(DNR-1)*GY,DX=-DGAP-DW,DY=Math.round(roadY(2)-(M+PH+GY/2)),r,c,b,i,yc;
  XD=[DX,DY,DW,DH,DX+DW,roadY(2)]; // quận tây: x,y,rộng,cao, mép đông, trục đường ra cầu
  for(r=0;r<DNR;r++)for(c=0;c<DNC;c++){XPX.push(DX+M+c*(PW+GX));XPY.push(DY+M+r*(PH+GY))}
  for(i=0;i<=DNC;i++)DRX.push(i===0?DX+M/2:i===DNC?DX+DW-M/2:DX+M+(i-1)*(PW+GX)+PW+GX/2);
  for(i=0;i<=DNR;i++)DRY.push(i===0?DY+M/2:i===DNR?DY+DH-M/2:DY+M+(i-1)*(PH+GY)+PH+GY/2);
  for(b=0;b<EBN.length;b++){ // nhánh đảo phía đông: xuất phát từ đường ngang SHR[b+1] của ngoại ô
    yc=SHR[b+1];EB.push([WW,yc,EBN[b]*156+36]);EBY.push(yc);
    for(r=0;r<2;r++)for(c=0;c<EBN[b];c++){XPX.push(WW+10+c*156);XPY.push(yc-101+(r?116:6))}
  }
})();
// Các cầu nối quận tây với thành phố qua con sông cũ: mỗi cầu nằm trên một đường ngang của quận tây (BRK = chỉ số đường ngang, 0..DNR).
// Muốn thêm/bớt cầu chỉ cần sửa danh sách này (nên chọn số 1..DNR-1 để cầu thẳng hàng với đường trong quận).
var BRK=[1,3,5,7],RBY=BRK.map(function(k){return DRY[k]});
// ---- Con sông cũ kéo dài về phía bắc, ngoằn ngoèo xuyên qua rừng (y < 0) ----
// Tâm sông x = rvC(y); t = -y là khoảng cách về phía bắc. Hai sóng sin chồng nhau, biên độ tăng dần trong RVR đơn vị đầu nên chỗ nối với sông trong bản đồ vẫn thẳng.
// Muốn sông cong nhiều/ít hơn: đổi RVA (biên độ) hoặc RVK (độ dài sóng). Cùng công thức này được chép sang shader để tô độ sâu nước.
var NRC=414,FMG=1800,RVA=[190,60],RVK=[2*Math.PI/800,2*Math.PI/300],RVP=[.6,2.1],RVR=220,RVW=OX-16-RX,RVX=60,RVCS=8,RVN=FMG/RVCS,RVWATER=[],RVBED=[],RVROW=[];
function rvW(y){var r=Math.max(0,Math.min(1,-y/RVR));r=r*r*(3-2*r);return RVW+RVX*r} // bề rộng sông chính: bằng RVW ở chỗ nối bản đồ, nở dần tới RVW+RVX trong rừng (RVX = phần rộng thêm; = NRW - RVW để khớp sông nhánh)
function rvC(y){var t=-y,r=Math.max(0,Math.min(1,t/RVR));r=r*r*(3-2*r);return RX+RVW/2+r*(RVA[0]*Math.sin(t*RVK[0]+RVP[0])+RVA[1]*Math.sin(t*RVK[1]+RVP[1]))}
(function(){ // chia sông thành các dải ngang cao RVCS; bề rộng mỗi dải bù theo độ dốc để dòng sông luôn rộng đều RVW
  function ribbon(hw,j){var ya=-FMG+j*RVCS,lo=1e9,hi=-1e9,k,y,c,m,h,hf=typeof hw==="function"?hw:function(){return hw};
    for(k=0;k<=RVCS;k++){y=ya+k;c=rvC(y);m=rvC(y+.5)-rvC(y-.5);h=hf(y)*Math.sqrt(1+m*m);lo=Math.min(lo,c-h);hi=Math.max(hi,c+h)}
    return[lo,ya,hi-lo,RVCS]}
  for(var j=0;j<RVN;j++){var w=ribbon(function(y){return rvW(y)/2},j);if(w[1]+RVCS<=-NRC){RVROW.push([1e9,-1e9]);continue} // đoạn sông chính xa hơn NRC về phía bắc bỏ đi: sông nhánh NRVS thay thế
    RVWATER.push(w);RVBED.push(ribbon(function(y){return rvW(y)/2+26},j));RVROW.push([w[0],w[0]+w[2]])}
})();
function rvHit(x,y,s){var j0=Math.max(0,Math.floor((y-4+FMG)/RVCS)),j1=Math.min(RVN-1,Math.floor((y+s+4+FMG)/RVCS)),j;for(j=j0;j<=j1;j++)if(x+s+4>RVROW[j][0]&&x-4<RVROW[j][1])return true;return false} // khối rừng (x,y,cạnh s) có đè lên sông không
// ---- Hồ + sông nhánh trong rừng phía bắc (y < 0), dựng theo ảnh mẫu ----
// NLK: mỗi hồ có tâm c, nửa trục a (hướng đông-bắc <-> tây-nam, nằm ngang trên màn hình), b (hướng đông-nam <-> tây-bắc)
// và 3 pha p làm méo viền thành dạng "đám mây" nhiều thùy. Muốn dời/đổi cỡ hồ: sửa c, a, b. Muốn thêm hồ: thêm một dòng.
var NLK=[
 {c:[-780,-470],a:309,b:218,p:[.4,1.9,3.1]},
 {c:[113,-1213],a:404,b:281,p:[1.57,.6,1.1]},
 {c:[803,-613],a:337,b:246,p:[1.57,2.7,.3]},
 {c:[1123,-1161],a:165,b:119,p:[3.0,1.4,2.2]},
 {c:[2210,-1374],a:351,b:281,p:[.9,3.3,1.7]},
 {c:[1470,-367],a:239,b:189,p:[2.6,2.0,.8]},
 {c:[2572,-506],a:495,b:288,p:[1.57,.2,2.9]},
 {c:[4050,-470],a:340,b:190,p:[2.2,.9,2.6],m:1}, // hồ lớn phủ khu rừng phía đông (4 hình elip ghép lại thành một hồ)
 {c:[4330,-640],a:300,b:250,p:[1.0,2.0,.5],m:1},
 {c:[4350,-330],a:230,b:90,p:[2.9,.4,1.3],m:1},
 {c:[3700,-300],a:170,b:70,p:[.5,1.2,2.0],m:1}
];
// NRVS: các đường tâm sông trong rừng (đi qua giữa các hồ; đường đầu nối tiếp sông chính phía tây tại y = -NRC); NRW: bề rộng nước
var NRVS=[
 [[rvC(-NRC),-NRC],[59,-470],[163,-640],[411,-766],[525,-1049],[733,-1337],[835,-1657],[1006,-1610],[1254,-1610],[1552,-1511],[1701,-1312],[1624,-1116],[1602,-866],[1632,-747],[1778,-714],[1999,-766],[2222,-841],[2520,-940],[2793,-1064],[3066,-1139],[3339,-1213],[3636,-1312],[4008,-1337]],
 [[3150,-250],[3326,-307],[3562,-345],[3750,-404],[3785,-618],[3785,-866],[3884,-1015],[4083,-1064],[4405,-1089]],
 [[rvC(-NRC),-NRC],[-195,-637],[-279,-861],[-438,-980],[-629,-987],[-763,-972]]
],
    NRW=RVW+RVX,NCS=8,NRIM=7,NGX0=-1500,NGY0=-1760,NGW=Math.ceil(6000/NCS),NGH=Math.ceil(1700/NCS),
    NG=new Uint8Array(NGW*NGH),NEX=new Uint8Array(NGW*NGH),NWAT=[],NRM=[],NFM=[];
// NG: 0 đất, 1 bờ cát, 2 nước hồ, 3 nước sông nhánh; NEX: vùng cấm hồ (quanh hai con sông)
function lkR(k,th){var p=k.p;return 1+.2*Math.sin(2*th+p[0])+.12*Math.sin(3*th+p[1])+.08*Math.sin(5*th+p[2])}
function lkD(k,x,y){ // >0 trong hồ, xấp xỉ khoảng cách tới bờ (cùng công thức với shader lakeD)
  var dx=x-k.c[0],dy=y-k.c[1],nu=(dx-dy)*.70711/k.a,nv=(dx+dy)*.70711/k.b;
  return (lkR(k,Math.atan2(nv,nu))-Math.hypot(nu,nv))*Math.min(k.a,k.b)}
(function(){
  var i,j,k,s,P,pts=[];
  function crs(P,step){var out=[],i,t,n,p0,p1,p2,p3,L,u,u2,u3;
    for(i=0;i<P.length-1;i++){p0=P[Math.max(0,i-1)];p1=P[i];p2=P[i+1];p3=P[Math.min(P.length-1,i+2)];
      L=Math.hypot(p2[0]-p1[0],p2[1]-p1[1]);n=Math.max(2,Math.ceil(L/step));
      for(t=0;t<n;t++){u=t/n;u2=u*u;u3=u2*u;
        out.push([.5*(2*p1[0]+(p2[0]-p0[0])*u+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*u2+(3*p1[0]-p0[0]-3*p2[0]+p3[0])*u3),
                  .5*(2*p1[1]+(p2[1]-p0[1])*u+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*u2+(3*p1[1]-p0[1]-3*p2[1]+p3[1])*u3)])}}
    out.push(P[P.length-1]);return out}
  function stamp(G,cx,cy,r,v,keep){var i0=Math.max(0,Math.floor((cx-r-NGX0)/NCS)),i1=Math.min(NGW-1,Math.ceil((cx+r-NGX0)/NCS)),
      j0=Math.max(0,Math.floor((cy-r-NGY0)/NCS)),j1=Math.min(NGH-1,Math.ceil((cy+r-NGY0)/NCS)),a,b,dx,dy;
    for(b=j0;b<=j1;b++)for(a=i0;a<=i1;a++){dx=NGX0+(a+.5)*NCS-cx;dy=NGY0+(b+.5)*NCS-cy;if(dx*dx+dy*dy<=r*r&&(!keep||!G[b*NGW+a]))G[b*NGW+a]=v}}
  NRVS.forEach(function(P){crs(P,5).forEach(function(q){stamp(NG,q[0],q[1],NRW/2,3);stamp(NEX,q[0],q[1],NRW/2+NRIM+14,1)})});
  // vùng cấm quanh sông chính phía tây (x = rvC(y)), chỉ phần y > -NRC còn tồn tại
  for(j=0;j<NGH;j++){var yy=NGY0+(j+.5)*NCS;if(yy>-20)break;if(yy<-NRC-60)continue;var cx=rvC(yy),hw=rvW(yy)/2+NRIM+14,a0=Math.max(0,Math.floor((cx-hw-NGX0)/NCS)),a1=Math.min(NGW-1,Math.ceil((cx+hw+30-NGX0)/NCS));for(i=a0;i<=a1;i++)NEX[j*NGW+i]=1}
  NLK.forEach(function(k){var R=(k.a+k.b)*1.25,i0=Math.max(0,Math.floor((k.c[0]-R-NGX0)/NCS)),i1=Math.min(NGW-1,Math.ceil((k.c[0]+R-NGX0)/NCS)),
      j0=Math.max(0,Math.floor((k.c[1]-R-NGY0)/NCS)),j1=Math.min(NGH-1,Math.ceil((k.c[1]+R-NGY0)/NCS)),d,id;
    for(j=j0;j<=j1;j++)for(i=i0;i<=i1;i++){id=j*NGW+i;if((NEX[id]&&!k.m)||NG[id]===3)continue; // k.m: hồ đè lên dải cỏ chừa quanh sông (nước hồ liền với nước sông)
      d=lkD(k,NGX0+(i+.5)*NCS,NGY0+(j+.5)*NCS);
      if(d>0)NG[id]=2;else if(d>-NRIM&&!NG[id])NG[id]=1}});
  // gộp các ô thành hình chữ nhật (chạy ngang, rồi gộp theo chiều dọc khi trùng đoạn)
  function rects(pred){var out=[],open={},j,i,st,key,nx={},r;
    for(j=0;j<=NGH;j++){nx={};
      if(j<NGH)for(i=0;i<NGW;i++){if(!pred(NG[j*NGW+i]))continue;st=i;while(i+1<NGW&&pred(NG[j*NGW+i+1]))i++;
        key=st+","+i;r=open[key];if(r){r[3]+=NCS;nx[key]=r;delete open[key]}else{r=[NGX0+st*NCS,NGY0+j*NCS,(i-st+1)*NCS,NCS];out.push(r);nx[key]=r}}
      open=nx}
    return out}
  NWAT=rects(function(v){return v>=2});NRM=rects(function(v){return v===1});
  // bọt trắng dọc hai bờ sông nhánh (hồ đã có bọt từ shader): các dải mỏng 3 đơn vị, ngắt quãng ngẫu nhiên
  for(j=0;j<NGH;j++)for(i=0;i<NGW;i++){if(NG[j*NGW+i]!==3||rh(i*7+j*13)>.82)continue;
    var fx=NGX0+i*NCS,fy=NGY0+j*NCS;
    if(i>0&&NG[j*NGW+i-1]<2)NFM.push([fx,fy,3,NCS]);if(i<NGW-1&&NG[j*NGW+i+1]<2)NFM.push([fx+NCS-3,fy,3,NCS]);
    if(j>0&&NG[(j-1)*NGW+i]<2)NFM.push([fx,fy,NCS,3]);if(j<NGH-1&&NG[(j+1)*NGW+i]<2)NFM.push([fx,fy+NCS-3,NCS,3])}
})();
function nHit(x,y,s){ // khối rừng (x,y,cạnh s) có đè lên hồ / sông nhánh / bờ cát không
  var M2=4,i0=Math.max(0,Math.floor((x-M2-NGX0)/NCS)),i1=Math.min(NGW-1,Math.floor((x+s+M2-NGX0)/NCS)),j0=Math.max(0,Math.floor((y-M2-NGY0)/NCS)),j1=Math.min(NGH-1,Math.floor((y+s+M2-NGY0)/NCS)),i,j; // M2: dải cỏ chừa trống quanh nước
  for(j=j0;j<=j1;j++)for(i=i0;i<=i1;i++)if(NG[j*NGW+i])return true;
  return false}

// Cùng công thức lkR/lkD, viết lại bằng GLSL để tô độ sâu nước và bọt ven bờ cho các hồ
var LKG=(function(){var n=NLK.length;
  return "const vec4 LKA["+n+"]=vec4["+n+"]("+NLK.map(function(k){return "vec4("+[k.c[0],k.c[1],k.a,k.b].map(function(v){return v.toFixed(1)}).join(",")+")"}).join(",")+");\n"+
  "const vec3 LKP["+n+"]=vec3["+n+"]("+NLK.map(function(k){return "vec3("+k.p.map(function(v){return v.toFixed(4)}).join(",")+")"}).join(",")+");\n"+
  "float lakeD(vec2 p){float best=-1e4;for(int i=0;i<"+n+";i++){vec4 L=LKA[i];vec3 Q=LKP[i];float dx=p.x-L.x,dy=p.y-L.y,nu=(dx-dy)*.70711/L.z,nv=(dx+dy)*.70711/L.w,th=atan(nv,nu);\n"+
  "float f=1.+.2*sin(2.*th+Q.x)+.12*sin(3.*th+Q.y)+.08*sin(5.*th+Q.z);best=max(best,(f-length(vec2(nu,nv)))*min(L.z,L.w));}return min(best,45.);} // >0: trong hồ (sâu dần vào giữa), <=0: ngoài hồ\n"})();
function plotX(p){return p<NB?CXS[PCOL[p]]+jx(p):p<NB+NI?IPX[p-NB]:p<NB+NI+NM?CXS[(p-NB-NI)%NC]+jx(p):p<NB+NI+NM+NS?SPX[p-NB-NI-NM]:XPX[p-NB-NI-NM-NS]}
function plotY(p){return p<NB?RYS[PROW[p]]+jy(p):p<NB+NI?IPY[p-NB]:p<NB+NI+NM?RYS[5+((p-NB-NI)/NC|0)]+jy(p):p<NB+NI+NM+NS?SPY[p-NB-NI-NM]:XPY[p-NB-NI-NM-NS]}

// ================== RENDERER GPU (WebGL2) ==================
// Hình học được dựng 1 lần vào VBO nằm trên GPU. Mỗi khung hình CPU chỉ cập nhật vị trí xe
// rồi gửi vài lệnh vẽ; cửa kính, viền, ánh bóng... đều do fragment shader tính.
var SHADE={n:.72,s:.96,w:.6,e:.82};
var cv=$("gl"),gl=cv.getContext("webgl2",{antialias:true,alpha:true,premultipliedAlpha:true,stencil:true,powerPreference:"high-performance"});
if(!gl){document.body.insertAdjacentHTML("afterbegin",'<p style="padding:20px">Trình duyệt không hỗ trợ WebGL2.</p>');throw new Error("WebGL2")}
cv.addEventListener("webglcontextlost",function(e){e.preventDefault()});
cv.addEventListener("webglcontextrestored",function(){location.reload()});

var VS=`#version 300 es
layout(location=0)in vec3 aP;layout(location=1)in vec4 aC;layout(location=2)in vec4 aU;layout(location=3)in vec4 aW;
layout(location=4)in vec4 aG;layout(location=5)in vec4 aF;layout(location=6)in vec4 aB;
uniform mat4 uM,uLM;uniform vec3 uOff,uS;uniform vec2 uR;uniform vec3 uL;uniform float uSh,uZg,uRfl,uT,uFX;
flat out vec4 vC,vW,vG,vF,vB;out vec4 vU;out vec3 vP;
void main(){
  vec3 p=aP*uS;
  p=vec3(p.x*uR.x-p.y*uR.y,p.x*uR.y+p.y*uR.x,p.z)+uOff;
  float sw=floor(aC.w/4.);
  if(uFX>.5&&sw>0.){ // gió: tán cây/cỏ đung đưa, tầng càng cao (sw lớn) càng lắc mạnh; trường dịch chuyển liên tục nên không hở khe giữa các khối
    float ph=p.x*.045+p.y*.037;
    float g=sin(uT*1.7+ph)+.5*sin(uT*3.1+ph*1.9+1.3);
    float gust=.65+.35*sin(uT*.45+p.x*.006-p.y*.004);
    p.xy+=vec2(.85,.5)*g*gust*sw*.2;
    p.z-=abs(g)*gust*sw*.03;
  }
  vP=p;
  if(uRfl>.5)p.z=-6.-p.z; // pass phản chiếu: lật cảnh qua mặt nước z=-3
  if(uSh>.5&&uSh<1.5){float dz=max(p.z-uZg,0.);p.xy-=uL.xy/uL.z*dz;p.z=uZg+.05;} // bóng đổ: chiếu phẳng xuống mặt đất theo hướng nắng
  gl_Position=uSh>1.5?uLM*vec4(p,1.):uM*vec4(p,1.);
  vC=aC;vU=aU;vW=aW;vG=aG;vF=aF;vB=aB;
}`;
var FS=`#version 300 es
precision highp float;
flat in vec4 vC,vW,vG,vF,vB;in vec4 vU;in vec3 vP;
uniform vec4 uIsl;uniform sampler2D uIslT; // đảo sandbox: uIsl=(gốc x, gốc y, cạnh, bật); uIslT = khoảng cách tới mép cát do sandbox.js tính
uniform float uA;uniform vec4 uPick;uniform vec3 uL,uV;uniform float uSh,uT,uLit,uDk,uZg,uSeaY,uSB;uniform vec4 uWR;uniform mat4 uLM;uniform highp sampler2DShadow uSM;uniform float uRfl,uWP,uFX;uniform vec2 uVP,uWH,uFR;uniform highp sampler2D uRF;uniform highp sampler2D uT0,uT1,uT2;out vec4 o;
float F(float x,float p,float w){float k=floor(x/p);return k*w+min(x-k*p,w);}
// độ phủ của dải [0,w) trong chu kỳ p, lọc theo pixel -> không bị rung/moire khi xoay hoặc thu nhỏ
float cov(float x,float p,float w){float h=fwidth(x)*.5+1e-4;return clamp((F(x+h,p,w)-F(x-h,p,w))/(2.*h),0.,1.);}
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float rvX(float y,out float m){float t=-y,R=${RVR.toFixed(7)},r=clamp(t/R,0.,1.),dr=(t>0.&&t<R)?6.*r*(1.-r)/R:0.;r=r*r*(3.-2.*r);
  float a=t*${RVK[0].toFixed(9)}+${RVP[0].toFixed(7)},b=t*${RVK[1].toFixed(9)}+${RVP[1].toFixed(7)};
  float f=${RVA[0].toFixed(7)}*sin(a)+${RVA[1].toFixed(7)}*sin(b),df=${(RVA[0]*RVK[0]).toFixed(9)}*cos(a)+${(RVA[1]*RVK[1]).toFixed(9)}*cos(b);
  m=dr*f+r*df;return ${(RX+RVW/2).toFixed(7)}+r*f;} // tâm sông ngoằn ngoèo trong rừng (cùng công thức rvC) + độ dốc
float gW=0.; // =1 khi fragment là nước/đáy nước: phần xa hòa sang màu biển thay vì mờ vào bầu trời
float seaK(float y){return smoothstep(uSeaY-260.,uSeaY+260.,y);} // trọng số biển: chuyển mượt từ đầm/sông sang biển, không còn ranh giới cứng
${LKG}
float shoreD0(vec3 P){ // khoảng cách tới bờ (biển / sông / hồ) để chọn độ sâu; liên tục khi đi từ đầm ra biển
  if(P.y<-${FMG.toFixed(1)})return -${FMG.toFixed(1)}-P.y; // biển bao quanh bản đồ: sâu dần theo khoảng cách ra khơi
  if(P.y<0.){float m;float cx=rvX(P.y,m);float rw=clamp(-P.y/${RVR.toFixed(7)},0.,1.);rw=rw*rw*(3.-2.*rw);float dr=(${RVW.toFixed(7)}+${RVX.toFixed(7)}*rw)*.5-abs(P.x-cx)/sqrt(1.+m*m);
    if(P.y>-${NRC.toFixed(1)}&&dr>-2.)return max(dr,0.); // sông chính trong rừng: sâu dần từ bờ vào giữa như sông trong bản đồ
    float dl=lakeD(P.xy);return dl>0.?dl:${(NRW/2).toFixed(1)};} // hồ: sâu dần vào giữa; sông nhánh: độ sâu đều (không bọt ven bờ)
  float dl=60.;
  if(P.x<uWR.y)dl=min(P.x-uWR.x,uWR.y-P.x);
  else if(P.x>uWR.z&&P.x<uWR.w)dl=min(P.x-uWR.z,uWR.w-P.x);
  dl=max(dl,0.);
  float ds=max(P.y-uSeaY,0.),k=seaK(P.y);
  return mix(dl,ds+60.*(1.-smoothstep(0.,60.,ds)),k);
}
float shoreD(vec3 P){
  if(uIsl.w>0.)return max(textureLod(uIslT,(P.xy-uIsl.xy)/uIsl.z,0.).r*1020.-64.,0.);
  float ox=max(max(-P.x,P.x-uWH.x),0.);P.x=clamp(P.x,0.,uWH.x);return shoreD0(P)+ox;} // ngoài mép trái/phải: kéo dài liên tục từ giá trị tại mép, không còn vạch nối
void body(){
  if(uPick.a>0.){o=vec4(uPick.rgb,1.);return;}
  if(uSh>1.5){o=vec4(0.);return;}
  if(uSh>.5){o=vec4(vec3(.03,.05,.12)*uA,uA);return;}
  if(uRfl>.5&&vP.z<-2.5)discard; // pass phản chiếu: bỏ phần dưới mặt nước
  float cw=cov(vU.x,max(vW.y,1.),vW.x),ch=cov(vU.y,max(vW.w,1.),vW.z),cs=cov(vU.x,max(2.*vB.w,1.),vB.w),cb=cov(vU.y,5.,1.);
  vec3 c=vC.rgb;float gs=mod(vC.w,2.),br=step(1.5,mod(vC.w,4.)),ly=vU.w;
  if(vF.w>vG.w&&ly>=vG.w&&ly<vF.w)c=vB.rgb;
  if(vB.w>0.)c=mix(vB.rgb,c,cs);
  if(br>0.&&vW.y<=0.)c=mix(c,vec3(1.),.22*cb);
  if(vW.y>0.)c=mix(mix(vF.rgb,vG.rgb,ch),vF.rgb,cw);
  if(gs>0.){float t=(vU.z+1.-vU.w)*.5;float a=t<.45?mix(.32,0.,t/.45):mix(0.,.14,(t-.45)/.55);c=mix(c,vec3(1.),a);}
  // mô hình 3D có texture (Landmark 81): vW.x<0 => lớp texture = -vW.x-1 (0..2); vB.x = độ bóng kính, vB.y = hệ số sáng
  bool tmode=vW.x<0.;
  if(tmode){
    vec2 tdx=dFdx(vU.xy),tdy=dFdy(vU.xy);float tl=-vW.x;
    c=(tl<1.5?textureGrad(uT0,vU.xy,tdx,tdy):tl<2.5?textureGrad(uT1,vU.xy,tdx,tdy):textureGrad(uT2,vU.xy,tdx,tdy)).rgb*vB.y;
  }
  if(uLit<.5){if(uLit>.1)c*=mix(vec3(1.),vec3(.3,.36,.58),uDk);o=vec4(c*uA,uA);return;} // uLit=.25: vạch/decal có tối theo đêm; 0: không đổi (khung chọn, bóng xem trước)
  // ===== Ánh sáng kiểu BSL: tuyến tính + bóng mềm + phản chiếu + tonemap ACES =====
  vec3 cr=cross(dFdx(vP),dFdy(vP));float cl=length(cr);vec3 n=cl>1e-6?cr/cl:vec3(0.,0.,1.);
  if(dot(n,uV)<0.)n=-n;
  vec3 V=uV;
  float glassM=vW.y>0.?(1.-cw)*ch:(tmode?vB.x:0.);
  bool bed=n.z>.9&&vP.z<-9.;
  bool water=n.z>.9&&vP.z<-2.4&&!bed;bool seaW=water;
  bool uw=vP.z<-2.5&&abs(n.z)<.5;
  bool seam=abs(vP.x)<.05||abs(vP.x-uWH.x)<.05||abs(vP.y-uWH.y)<.05||(abs(vP.y)<.05&&vP.x>uWR.x-.05&&vP.x<uWR.y+.05); // mối nối giữa biển trong bản đồ và biển bao quanh (x=0, x=WW, y=WH): không phải bờ thật nên không vẽ
  if(uw&&(seam||!(vP.x<.6||vP.x>uWH.x-.6||vP.y<.6||vP.y>uWH.y-.6)))discard; // tường chìm bên trong: bỏ để nhìn xuyên thấy đáy
  if(uFX<.5){ // shader tắt: tô bóng phẳng theo hướng mặt như bản gốc, nước vẽ đục, không đáy/không phản chiếu
    if(bed)discard;
    float d0=max(dot(n,uL),0.);
    c*=(.9+.22*d0)*mix(vec3(.92,.96,1.04),vec3(1.06,1.02,.94),d0);
    o=vec4(c*uA,uA);return;
  }
  gW=(water||bed)?1.:0.;
  if(water!=(uWP>.5))discard; // pass 1: đục (không có nước); pass 2: chỉ mặt nước, trộn trong suốt
float wShal=0.,wd=60.,foamK=0.,sandK=0.,wh=0.;vec3 wcol=vec3(.3,.8,.8);
  float fdW=length(max(abs(vP.xy-uWH*.5)-uWH*.5,0.)),hfW=uIsl.w>0.?1.:1.-smoothstep(250.,1100.,fdW); // sandbox: gợn sóng nhỏ phủ khắp biển
  if(water){
    vec2 p=vP.xy+6.*sin(vP.yx*.021+uT*.35);
    vec2 g=vec2(.8,.6)*cos(dot(p,vec2(.8,.6))*.045+uT*.9)*.085
          +vec2(-.5,.86)*cos(dot(p,vec2(-.5,.86))*.07-uT*1.1)*.07
          +(vec2(.96,-.28)*cos(dot(p,vec2(.96,-.28))*.13+uT*1.5)*.045
          +vec2(-.2,-.98)*cos(dot(p,vec2(-.2,-.98))*.23-uT*1.9)*.03
          +vec2(.6,-.8)*cos(dot(p,vec2(.6,-.8))*.41+uT*2.4)*.018)*(seaW?.5:1.)*hfW;
    if(seaW)g+=vec2(.3,.95)*cos(dot(p,vec2(.3,.95))*.021+uT*.55)*.17+vec2(-.8,.55)*cos(dot(p,vec2(-.8,.55))*.032-uT*.45)*.13;
    if(uIsl.w>0.)g*=.8; // quanh đảo sandbox: sóng dịu hơn biển thường một chút
    n=normalize(vec3(g,1.));
    wh=(sin(dot(p,vec2(.8,.6))*.045+uT*.9)*.5+sin(dot(p,vec2(-.5,.86))*.07-uT*1.1)*.4+sin(dot(p,vec2(.3,.95))*.021+uT*.55)*.9+sin(dot(p,vec2(-.8,.55))*.032-uT*.45)*.7)/2.5;
    if(uIsl.w>0.)wh*=.65;
  }
  float ndl=dot(n,uL);
  float sh=1.;
  vec3 sc=(uLM*vec4(vP+n*.5,1.)).xyz*.5+.5;
  if(sc.x>0.&&sc.x<1.&&sc.y>0.&&sc.y<1.&&sc.z<1.){
    float ts=1./float(textureSize(uSM,0).x),a=0.;sc.z-=uSB;
    for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)a+=textureLod(uSM,vec3(sc.xy+vec2(float(i),float(j))*ts*1.6,sc.z),0.);
    sh=a/9.;
  }
  sh*=smoothstep(0.,.12,ndl);
  if(bed){ // lòng nước: cát sáng ở ven bờ, sẫm dần khi sâu
    float dd=shoreD(vP),bd=smoothstep(0.,mix(60.,560.,seaK(vP.y)),dd);
    vec2 sp=vP.xy*.02;float sn=.5+.25*sin(sp.x*3.1+sin(sp.y*2.3))+.25*sin(sp.y*2.7-sin(sp.x*1.9));
    c=mix(vec3(.94,.86,.64),vec3(.26,.62,.68),bd)*(.9+.2*sn);
  }
  vec3 alb=pow(c,vec3(2.2));
  if(water){ // màu nước theo độ sâu: ngọc lam trong ở ven bờ -> xanh lam thẫm ngoài xa
    float seaW2=seaK(vP.y);wd=shoreD(vP);
    float tg=clamp((c.g/max(c.b,.01)-.78)*4.,0.,1.);
    float dp=smoothstep(0.,mix(38.,120.,seaW2),wd);
    float pn=.5+.5*sin(vP.x*.011+sin(vP.y*.017)*2.)*sin(vP.y*.013+1.3);
    dp=clamp(dp+(pn-.5)*.25,0.,1.);
    vec3 deep=mix(vec3(.015,.15,.34),vec3(.02,.27,.36),tg);
    vec3 wc=mix(vec3(.16,.64,.62),deep,pow(dp,.7));
    { // toàn bộ mặt nước (biển, sông, hồ) ngọc lam trong như nước nhiệt đới: thấy cả đáy cát sáng xuyên qua
      float dq=smoothstep(0.,mix(60.,560.,seaW2),wd);
      wc=mix(vec3(.34,.94,.88),vec3(.22,.82,.90),smoothstep(0.,.45,dq));
      wc=mix(wc,vec3(.16,.68,.92),smoothstep(.4,1.,dq));
      vec2 sp=vP.xy*.013+vec2(sin(vP.y*.011+uT*.07),cos(vP.x*.009-uT*.06))*1.2;
      float sn=.5+.25*sin(sp.x*3.1+sin(sp.y*2.3))+.25*sin(sp.y*2.7-sin(sp.x*1.9));
      sandK=smoothstep(.55,.85,sn)*(1.-dq)*.8;
      wc=mix(wc,vec3(.80,1.,.92),sandK*.15);
      wc*=clamp(1.+(n.x*.6+n.y*.8)*2.2,.82,1.18);   // dải sáng/tối theo mặt sóng
      wc=mix(wc,vec3(.88,1.,.98),smoothstep(.4,1.,wh)*.42);wc*=1.+wh*.1;   // đỉnh sóng sáng, hõm sóng thẫm hơn
      wcol=wc;
    }
    float shn=smoothstep(.9,.98,c.r);
    float edge=wd+(sin(vP.x*.21+uT*1.3)+.6*sin(vP.y*.17-uT*1.1))*.9;
    shn=max(shn,(1.-smoothstep(0.,2.6,edge))*mix(.45,.7,seaW2));
    float sf=max(smoothstep(uSeaY,uSeaY+70.,vP.y),smoothstep(0.,150.,fdW));
    if(uIsl.w>0.){ // đảo sandbox: các đợt sóng bạc nối nhau chạy vào bờ + ngọn sóng rải rác ngoài khơi
      float k=wd/105.+uT*.22+sin(vP.x*.012+sin(vP.y*.009))*.22+sin(vP.y*.017-vP.x*.006)*.18,f=fract(k);
      float line=smoothstep(0.,.1,f)*(1.-smoothstep(.1,.34,f));
      float brk=smoothstep(-.35,.55,sin(vP.x*.023+floor(k)*2.4)+sin(vP.y*.019-floor(k)*1.7)); // đứt đoạn cho tự nhiên
      shn=max(shn,line*brk*(1.-smoothstep(90.,420.,wd))*smoothstep(4.,30.,wd)*.7);
      vec2 q=vec2(dot(vP.xy,vec2(.8,.6)),dot(vP.xy,vec2(-.6,.8)));
      float s3=q.x*.0125+sin(q.y*.006)*.9+uT*.2,c3=floor(s3),f3=fract(s3),t3=q.y*.0075+c3*.37;
      float env3=sin(fract(t3)*3.14159),crest3=smoothstep(0.,.07,f3)*(1.-smoothstep(.07,.4,f3));
      shn=max(shn,step(.6,hs(vec2(c3,floor(t3))))*env3*env3*crest3*smoothstep(180.,420.,wd)*.6);
      sf=0.;
    }
    if(sf>0.){ // vài ngọn sóng thưa ngoài khơi chạy vào bờ
      float s2=vP.y*.034+sin(vP.x*.004)*1.3+sin(vP.x*.013)*.25+uT*.28;
      float cell=floor(s2),f=fract(s2),sx=vP.x*.0042+cell*.37;
      float rnd=hs(vec2(cell,floor(sx))),env=sin(fract(sx)*3.14159);
      float crest=smoothstep(0.,.05,f)*(1.-smoothstep(.05,.6,f));
      shn=max(shn,clamp(step(.72,rnd)*env*env*crest*sf*.5,0.,.45));
    }
    foamK=shn;
    alb=pow(mix(wc,vec3(1.),shn),vec3(2.2));
    wShal=1.-dp;
  }
  sh=mix(sh,1.,uDk*.6); // ban đêm bóng đổ nhạt hơn (ánh trăng yếu)
  float up=n.z*.5+.5;
  float ao=1.-(1.-smoothstep(0.,26.,vP.z-uZg))*.5*(1.-abs(n.z));      // tối dần ở chân tường
  vec3 amb=mix(vec3(.15,.14,.11),vec3(.30,.44,.74),up)*ao;
  vec3 sunC=vec3(1.,.80,.58)*2.3;
  // ngày -> hoàng hôn (cam ấm) -> đêm (ánh trăng xanh yếu, môi trường tối, bóng mềm); uDk liên tục 0..1
  float dsk=sin(3.14159*uDk);
  sunC=mix(sunC,vec3(1.,.5,.26)*1.7,dsk*.75);
  amb*=mix(vec3(1.),vec3(1.18,.94,.82),dsk*.6);
  sunC=mix(sunC,vec3(.5,.62,1.)*.24,smoothstep(.45,1.,uDk));
  amb=mix(amb,mix(vec3(.045,.055,.10),vec3(.15,.20,.40),up)*ao,smoothstep(.1,1.,uDk));
  vec3 lit=water?alb*(amb*(seaW?1.7:1.35)+sunC*max(ndl,0.)*sh*.3):alb*(amb+sunC*max(ndl,0.)*sh);
  if(water){ // caustics dưới đáy vùng nông
    vec2 cp=vP.xy*.09;
    float ca=sin(cp.x*2.+uT*.9+sin(cp.y*2.3-uT*.6)*1.7)*sin(cp.y*2.1-uT*.8+sin(cp.x*1.9+uT*.5)*1.7);
    lit+=alb*sunC*sh*wShal*.3*pow(abs(ca),6.)*(1.-foamK);
    if(seaW){float cs=.5+.5*ca;lit+=alb*sunC*sh*wShal*.2*smoothstep(.5,1.,cs)*(1.-foamK);}
  }
  if(bed){ // vệt nắng loang (caustics) trên đáy, rõ ở vùng nông
    vec2 cp=vP.xy*.07;
    float ca=sin(cp.x*2.+uT*.8+sin(cp.y*2.3-uT*.55)*1.7)*sin(cp.y*2.1-uT*.7+sin(cp.x*1.9+uT*.45)*1.7);
    lit+=alb*sunC*sh*(1.-smoothstep(0.,mix(50.,420.,seaK(vP.y)),shoreD(vP)))*.9*smoothstep(.45,1.,.5+.5*ca);
  }
  vec3 H=normalize(uL+V);float nh=max(dot(n,H),0.);
  float fr=pow(1.-max(dot(n,V),0.),5.);
  vec3 rv=reflect(-V,n);
  vec3 skyR=mix(vec3(.78,.86,.95),vec3(.24,.46,.88),clamp(rv.z,0.,1.));skyR=mix(skyR,skyR*vec3(.12,.16,.3),uDk);
  float gl2=gs>0.?.45:0.;
  lit+=skyR*glassM*(.14+fr)*1.3+skyR*gl2*(.05+fr);
  lit*=mix(1.,.8,uDk); // ban đêm hạ nhẹ độ sáng chung: màu trắng (tán cây hoa, tường kem) không còn chói
  float bh=vP.z-uZg;
  if(uDk>.02&&!water&&abs(n.z)<.5&&bh>3.){ // ban đêm: nhà thấp (biệt thự...) sáng đèn đều ở mọi ô kính; tòa nhà cao sáng ngẫu nhiên từng ô/tầng (cả ô xanh sẫm của khối)
    vec2 wc2=floor(vec2(vP.x+vP.y,vP.z)*vec2(.11,.19));
    float lc=dot(c,vec3(.299,.587,.114));
    float navy=step(c.r*1.25,c.b)*step(c.g*1.15,c.b)*(1.-smoothstep(.35,.6,lc)); // xanh lam sẫm thật sự (không lẫn xanh lá của cây)
    float wmG=clamp(glassM+gl2*.5,0.,1.);
    float rnd=step(.4,hs(wc2*1.37+7.1))*(.85+.15*sin(uT*.15+hs(wc2)*6.28));
    float tw=smoothstep(30.,46.,bh);
    float em=mix(wmG*.7*smoothstep(.2,.4,lc),max(wmG,navy)*rnd,tw); // nhà thấp: viền/khung tối (đen, xám đậm) không sáng, chỉ mặt kính sáng màu mới sáng
    lit+=vec3(1.,.74,.38)*em*smoothstep(.15,.8,uDk)*2.6;
  }
  lit+=sunC*pow(nh,glassM>0.?150.:70.)*sh*(glassM*1.6+gl2*.7);
  if(water){ // mặt nước trong suốt: màu thân nước + phản chiếu cảnh (planar) trộn alpha lên đáy
    float sgl=max(dot(rv,uL),0.);
    float bodyA=mix(mix(.6,.2,wShal),1.,foamK);
    vec3 bl=pow(mix(wcol,vec3(1.),foamK),vec3(2.2))*(.8+.3*sh)*1.1;
    bl+=sunC*(pow(sgl,600.)*.5+pow(sgl,60.)*.04)*sh*(1.-foamK);
    vec3 bg=pow(clamp(bl,0.,1.),vec3(1./2.2));
    bg=mix(bg,bg*vec3(.12,.2,.34),uDk);
    vec2 ruv=gl_FragCoord.xy/uVP+n.xy*.07;
    vec4 rf=textureLod(uRF,ruv,0.);
    vec3 rc=rf.rgb+skyR*.9*(1.-rf.a);
    float fw=clamp(.12+(.02+.98*fr)*2.0,0.,.6)*(1.-foamK);
    vec3 prem=min(bg*bodyA+rc*fw,vec3(1.));
    o=vec4(prem*uA,clamp(bodyA+fw,0.,1.)*uA);return;
  }
  vec3 x=lit*.62;
  x=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);
  x=pow(clamp(x,0.,1.),vec3(1./2.2));
  float lm=dot(x,vec3(.299,.587,.114));
  x=mix(vec3(lm),x,1.2);                 // độ bão hòa
  c=mix(x,x*x*(3.-2.*x),.28);            // tương phản nhẹ
  o=vec4(c*uA,uA);
}
void main(){ // mép xa của đất/biển mờ dần vào nền trời => không thấy điểm dừng
  gW=0.;body();
  float fd=length(max(abs(vP.xy-uWH*.5)-uWH*.5,0.));
  float fa=smoothstep(uFR.x,uFR.y,fd);
  if(gW>.5&&uFX>.5){ // nước xa: giữ màu biển (không nhạt dần vào trời); đáy nước hòa sang màu chân trời biển, mặt nước trong suốt để lộ nó
    vec3 hz=mix(vec3(.31,.74,.86),vec3(.17,.23,.32),uDk);
    if(uWP>.5)o*=1.-fa; else o=mix(o,vec4(hz*uA,uA),fa);
  } else o*=1.-fa;
}`;
function shd(t,s){var h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(h));return h}
var PRG=gl.createProgram();
gl.attachShader(PRG,shd(gl.VERTEX_SHADER,VS));gl.attachShader(PRG,shd(gl.FRAGMENT_SHADER,FS));
gl.linkProgram(PRG);gl.useProgram(PRG);
var UL={};["uM","uOff","uS","uR","uA","uPick","uL","uV","uSh","uZg","uLM","uSM","uT","uLit","uDk","uSeaY","uSB","uWR","uRfl","uWP","uVP","uWH","uRF","uFX","uFR","uT0","uT1","uT2"].forEach(function(n){UL[n]=gl.getUniformLocation(PRG,n)});
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
// Mặt trời: hướng từ mặt đất lên mặt trời (tây-nam, cao ~60°), bóng đổ về đông-bắc
var SUN=(function(){var x=-.62,y=.42,z=1.0,l=Math.sqrt(x*x+y*y+z*z);return[x/l,y/l,z/l]})(),SHZ=3.05;
gl.uniform3f(UL.uL,SUN[0],SUN[1],SUN[2]);gl.uniform1f(UL.uSh,0);gl.uniform1f(UL.uZg,SHZ);gl.uniform1f(UL.uLit,1);gl.uniform1f(UL.uDk,0);gl.uniform1i(UL.uSM,0);gl.uniform1f(UL.uSeaY,PYE+SA);gl.uniform1i(UL.uRF,1);gl.uniform1f(UL.uFX,1);gl.uniform2f(UL.uFR,1000,1800);gl.uniform1f(UL.uRfl,0);gl.uniform1f(UL.uWP,0);gl.uniform2f(UL.uWH,WW,WH);gl.uniform4f(UL.uWR,RX,OX-16,LW,IE);
// ---------- Texture cho mô hình 3D (Landmark 81) ----------
// 3 ảnh JPEG nằm trong landmark81.js (window.LM81), gán cố định vào đơn vị texture 2..4 (0 = bản đồ bóng, 1 = phản chiếu).
// Sampler luôn phải trỏ đúng đơn vị, nếu không sẽ trùng đơn vị 0 với sampler2DShadow và lệnh vẽ bị lỗi.
gl.uniform1i(gl.getUniformLocation(PRG,"uIslT"),7); // không được trùng ô 0 của bóng đổ
gl.uniform1i(UL.uT0,2);gl.uniform1i(UL.uT1,3);gl.uniform1i(UL.uT2,4);
(function(){
  var X=window.LM81;if(!X)return;
  var an=gl.getExtension("EXT_texture_filter_anisotropic"),mxA=an?Math.min(8,gl.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT)):0;
  X.tex.forEach(function(src,k){
    var t=gl.createTexture(),a=X.parts[k].avg,im=new Image();
    gl.activeTexture(gl.TEXTURE2+k);gl.bindTexture(gl.TEXTURE_2D,t);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([a[0],a[1],a[2],255])); // màu trung bình tạm cho tới khi ảnh giải mã xong
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);
    im.onload=function(){
      gl.activeTexture(gl.TEXTURE2+k);gl.bindTexture(gl.TEXTURE_2D,t);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
      if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,mxA);
      gl.activeTexture(gl.TEXTURE0);
    };
    im.src=src;
  });
  gl.activeTexture(gl.TEXTURE0);
})();
// ---------- Shadow map (bóng đổ mềm từ mặt trời) ----------
var SMS=gl.getParameter(gl.MAX_TEXTURE_SIZE)>=8192?4096:2048,SMT=gl.createTexture(),SMF=gl.createFramebuffer(),LM=new Float32Array(16);
gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,SMT);
gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,SMS,SMS,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL);
gl.bindFramebuffer(gl.FRAMEBUFFER,SMF);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,SMT,0);
gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
var LL=SUN,LR,LU,LCZ=0,LHZ=1,FMN=[1e9,1e9,1e9],FMX=[-1e9,-1e9,-1e9],HFULL=1;
function setLM(hx,hy,cx,cy){ // ma trận chiếu trực giao nhìn theo hướng nắng, phạm vi (hx,hy) quanh tâm (cx,cy) trong hệ ánh sáng
  var R=LR,U=LU,L=LL,a=[R[0]/hx,R[1]/hx,R[2]/hx,-cx/hx],b=[U[0]/hy,U[1]/hy,U[2]/hy,-cy/hy],z=[-L[0]/LHZ,-L[1]/LHZ,-L[2]/LHZ,LCZ/LHZ];
  for(var c2=0;c2<4;c2++){LM[c2*4]=a[c2];LM[c2*4+1]=b[c2];LM[c2*4+2]=z[c2];LM[c2*4+3]=c2===3?1:0}
  gl.uniformMatrix4fv(UL.uLM,false,LM);
}
(function(){
  var L=LL,f=[-L[0],-L[1],-L[2]],u=[0,1,0];
  function cr(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
  function nm(a){var l=Math.hypot(a[0],a[1],a[2]);return[a[0]/l,a[1]/l,a[2]/l]}
  function dt(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]}
  LR=nm(cr(f,u));LU=cr(LR,f);var ZM=900;
  for(var i=0;i<8;i++){var P=[i&1?WW:0,i&2?WH:0,i&4?ZM:-30],q=[dt(P,LR),dt(P,LU),dt(P,L)];for(var k=0;k<3;k++){FMN[k]=Math.min(FMN[k],q[k]);FMX[k]=Math.max(FMX[k],q[k])}}
  LHZ=(FMX[2]-FMN[2])/2;LCZ=(FMX[2]+FMN[2])/2;
  HFULL=Math.max(FMX[0]-FMN[0],FMX[1]-FMN[1])/2;
  setLM(HFULL,HFULL,(FMX[0]+FMN[0])/2,(FMX[1]+FMN[1])/2);
  gl.uniform1f(UL.uSB,.35/(2*LHZ));
})();
function lightFit(){ // bản đồ bóng chỉ phủ vùng đang nhìn thấy: phóng to thì bóng nét hơn nhiều
  var m=curM,det=m[0]*m[5]-m[4]*m[1],mnR=1e9,mxR=-1e9,mnU=1e9,mxU=-1e9,i,j,Z,nx,ny,xx,yy,X,Y,q0,q1;
  if(Math.abs(det)<1e-12){setLM(HFULL,HFULL,(FMX[0]+FMN[0])/2,(FMX[1]+FMN[1])/2);return}
  for(j=0;j<2;j++){Z=j?220:0;for(i=0;i<4;i++){
    nx=i&1?1:-1;ny=i&2?1:-1;xx=nx-m[12];yy=ny-m[13]-m[9]*Z;
    X=(xx*m[5]-m[4]*yy)/det;Y=(m[0]*yy-m[1]*xx)/det;
    q0=X*LR[0]+Y*LR[1]+Z*LR[2];q1=X*LU[0]+Y*LU[1]+Z*LU[2];
    mnR=Math.min(mnR,q0);mxR=Math.max(mxR,q0);mnU=Math.min(mnU,q1);mxU=Math.max(mxU,q1);
  }}
  var pad=14;mnR=Math.max(mnR-pad,FMN[0]);mxR=Math.min(mxR+pad,FMX[0]);mnU=Math.max(mnU-pad,FMN[1]);mxU=Math.min(mxU+pad,FMX[1]);
  if(mxR<=mnR){mnR=FMN[0];mxR=FMX[0]}if(mxU<=mnU){mnU=FMN[1];mxU=FMX[1]}
  var h=Math.max((mxR-mnR)/2,(mxU-mnU)/2,60);
  h=Math.min(HFULL,Math.exp(Math.ceil(Math.log(h)*8)/8));            // làm tròn theo bậc để bóng không rung khi zoom
  var tx=2*h/SMS,cr2=Math.round((mnR+mxR)/2/tx)*tx,cu=Math.round((mnU+mxU)/2/tx)*tx; // bám theo texel để không nhấp nháy khi kéo
  setLM(h,h,cr2,cu);
}

// ---------- Dựng hình học (chạy 1 lần cho mỗi loại mô hình) ----------
var NF=27; // số float mỗi đỉnh
function hx(h,k){var n=parseInt(h.slice(1),16);k=k||1;return[Math.min(1,(n>>16)/255*k),Math.min(1,((n>>8)&255)/255*k),Math.min(1,(n&255)/255*k)]}
function cssc(n){return hx(getComputedStyle(document.documentElement).getPropertyValue(n).trim())}
function fs(c){return{c:[c[0],c[1],c[2],0],w:[0,0,0,0],g:[0,0,0,0],f:[0,0,0,0],b:[0,0,0,0]}}
function fq(o,a,b,c,d,LU,LV,uk,st){
  var Q=[a,b,c,d],L=[0,0,1,0,1,1,0,1],I=[0,1,2,0,2,3];
  for(var n=0;n<6;n++){var i=I[n],p=Q[i],lx=L[i*2],ly=L[i*2+1];
    o.push(p[0],p[1],p[2],st.c[0],st.c[1],st.c[2],st.c[3],lx*LU*uk,ly*LV,lx,ly,
      st.w[0],st.w[1],st.w[2],st.w[3],st.g[0],st.g[1],st.g[2],st.g[3],st.f[0],st.f[1],st.f[2],st.f[3],st.b[0],st.b[1],st.b[2],st.b[3])}
}
function bx(o,x,y,z,w,d,h,sf,uk,sk){
  var X=x+w,Y=y+d,T=z+h;uk=uk||{};sk=sk||{};
  if(!sk.n)fq(o,[x,y,z],[X,y,z],[X,y,T],[x,y,T],w,h,uk.n||1,sf("n"));
  if(!sk.s)fq(o,[x,Y,z],[X,Y,z],[X,Y,T],[x,Y,T],w,h,uk.s||1,sf("s"));
  if(!sk.w)fq(o,[x,y,z],[x,Y,z],[x,Y,T],[x,y,T],d,h,uk.w||1,sf("w"));
  if(!sk.e)fq(o,[X,y,z],[X,Y,z],[X,Y,T],[X,y,T],d,h,uk.e||1,sf("e"));
  fq(o,[x,y,T],[X,y,T],[X,Y,T],[x,Y,T],w,d,1,sf("t"));
}
function fl(o,x,y,z,w,d,st){fq(o,[x,y,z],[x+w,y,z],[x+w,y+d,z],[x,y+d,z],w,d,1,st)}
// kiểu vật liệu của một mặt tường (tương đương wallBg cũ)
function ws(q,k){
  var s={c:hx(q.c,k).concat(0),w:[0,0,0,0],g:[0,0,0,0],f:[0,0,0,0],b:[0,0,0,0]},wn=q.win,F=q.fac;
  if(F)wn={g:F.glass,f:F.slab,fx:1.2,pw:7.5,gh:F.gh,ph:F.ph};
  if(wn){s.w=[wn.fx,wn.pw,wn.gh,wn.ph];s.g=hx(wn.g,k).concat(0);s.f=hx(wn.f||q.c,k).concat(0)}
  if(q.band){var b=q.band;s.g[3]=b.a/100;s.f[3]=b.b/100;s.b=hx(b.c,k).concat(0)}
  if(q.stripe){var p=q.stripe;s.c=hx(p.a,k).concat(0);s.b=hx(p.b,k).concat(p.w)}
  if(q.gloss)s.c[3]+=1;
  if(q.brick)s.c[3]+=2;
  if(q.sway)s.c[3]+=4*q.sway; // cờ gió: 4*mức lắc (1..4)
  return s;
}
// t = phép biến đổi của khối con (tháp xoay 90° + co trục x), giữ đúng dáng cũ
function emitCub(o,q,t){
  var x=q.x,y=q.y,w=q.w,d=q.d,h=q.h,z=q.z||0,w0=w,k,sk={},uk={},pm={n:"n",s:"s",w:"w",e:"e"};
  var th={n:Math.min(w,h)<.7,s:Math.min(w,h)<.7,w:Math.min(d,h)<.7,e:Math.min(d,h)<.7};
  if(t){x=2*t.cx-q.y-d;y=t.cy+t.sx*(q.x-t.cx);w=d;d=w0*t.sx;pm={e:"n",w:"s",n:"w",s:"e"};uk={e:1/t.sx,w:1/t.sx}}
  for(k in pm)sk[k]=th[pm[k]];
  bx(o,x,y,z,w,d,h,function(k){if(k==="t"){var ts=fs(hx(q.tc||q.c,1.1));if(q.sway)ts.c[3]+=4*q.sway;return ts}return ws(q,SHADE[pm[k]])},uk,sk);
}
function mk(o){
  var v=gl.createVertexArray(),b=gl.createBuffer(),st=NF*4;
  gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,b);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(o),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,st,0);
  for(var i=1;i<7;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,st,12+(i-1)*16)}
  return{v:v,b:b,n:o.length/NF}
}
function rm(m){if(m){gl.deleteVertexArray(m.v);gl.deleteBuffer(m.b)}}

// API mà các hàm MODELS cũ vẫn gọi: cub / tree / smoke / sub
function cub(par,o){par.l.push({q:o,t:par.t})}
function smoke(m,x,y,z0,dl){m.sm.push([x,y,z0,dl])}
function sub(m){return{l:m.l,sm:m.sm,t:{cx:32,cy:32,sx:.5}}}
function mesh(fn){var c={l:[],sm:[],t:null},o=[];fn(c);c.l.forEach(function(e){if(e.q.raw)e.q.raw(o);else emitCub(o,e.q,e.t)});var m=mk(o);m.sm=c.sm;return m}
var MESH={},CARM={};
function getMesh(j){return MESH[j]||(MESH[j]=mesh(MODELS[j]||function(q){cub(q,{x:12,y:12,w:40,d:40,h:30,c:"#cccccc"})}))}
function carMesh(col){return CARM[col]||(CARM[col]=mesh(function(c){
  cub(c,{x:-7,y:-3.5,z:-.8,w:14,d:7,h:3.4,c:col});            // thân hạ thấp: gầm chỉ cách đường ~0.4
  cub(c,{x:-4,y:-3,z:2.6,w:7,d:6,h:2.8,c:"#bfe3f6",tc:col});
  [-1,1].forEach(function(sx){[-1,1].forEach(function(sy){ // 4 bánh xe + nắp bánh (hubcap)
    var wy=sy>0?2.2:-3.9,hy=sy>0?3.9:-4.1;
    cub(c,{x:sx*4.6-1.5,y:wy,z:-1.2,w:3,d:1.7,h:2.8,c:"#26272b",tc:"#3a3c42"});
    cub(c,{x:sx*4.6-.7,y:hy,z:-.5,w:1.4,d:.2,h:1.4,c:"#c9ccd1",tc:"#dfe2e6"});
  })});
}))}
var PUFF=mesh(function(c){cub(c,{x:-3,y:-3,w:6,d:6,h:6,c:"#e4e4e4",tc:"#f6f6f6"})});

function slotX(i){return plotX(i>>1)+PD+(i&1)*(SZ+GP)}
function slotY(i){return plotY(i>>1)+PD}

// Nền đường + mảnh đất (màu lấy từ biến CSS, dựng lại khi đổi sáng/tối)
function buildStatic(){
  var o=[],road=cssc("--road"),gs=cssc("--gside"),ps=cssc("--pside"),ps2=cssc("--pside2"),pl=cssc("--plot"),
      wt=cssc("--water"),se=cssc("--sea"),sd=cssc("--sand"),gr=cssc("--grass"),PE=PYE,RW2=OX-16-RX,i,a,b,p,
      lt=function(c,k){return c.map(function(v){return v+(1-v)*k})},
      dk=function(c,k){return c.map(function(v){return v*k})},
      top=function(c,sd2){return function(k){return fs(k==="t"?c:sd2)}};
  // đất liền: đường + nền
  fl(o,0,0,-14,WW,WH,fs([.93,.85,.64])); // lòng nước (cát) nằm dưới toàn bản đồ
  // con sông cũ ngoằn ngoèo qua rừng phía bắc: lòng cát rộng hơn mặt nước (để không hở dưới bờ) + mặt nước
  RVBED.forEach(function(r){fl(o,r[0],r[1],-14,r[2],r[3],fs([.93,.85,.64]))});
  RVWATER.forEach(function(r){fl(o,r[0],r[1],-3,r[2],r[3],fs(wt))});
  // hồ + sông nhánh trong rừng: mặt nước (kéo rộng 3 mỗi bên để lấp khe dưới bờ) và lòng cát bên dưới cả nước lẫn bờ cát
  NWAT.forEach(function(r){fl(o,r[0]-3,r[1],-3,r[2]+6,r[3],fs(wt))});
  NWAT.concat(NRM).forEach(function(r){fl(o,r[0],r[1],-14,r[2],r[3],fs([.93,.85,.64]))});
  // (đã bỏ dải bọt trắng dọc bờ sông nhánh)
  var PH_MAIN=[],PH_ISL=[],PH_SUB=[];
  for(p=0;p<NP;p++){var hr=[plotX(p),plotY(p),PW,PH];if(p<NB||(p>=NB+NI&&p<NB+NI+NM))PH_MAIN.push(hr);else if(p<NB+NI)PH_ISL.push(hr);else if(p<NB+NI+NM+NS)PH_SUB.push(hr)}
  bxc(o,OX,0,-GD,LW-OX,PE,GD,top(road,gs),PH_MAIN);
  // sông phía tây và biển phía nam: mặt nước thấp hơn đất liền 3 đơn vị
  bx(o,RX,0,-GD,RW2,PE+SA,GD-3,top(wt,dk(wt,.7)));
  // biển: chia dải ngang, màu chuyển dần từ xanh dương gần bờ sang xanh ngọc (teal) trong vịnh Hạ Long
  var tl=[se[0]*.55,Math.min(1,se[1]*1.08),se[2]*.82],BH=12,bc,bd;
  function bayCol(yy){var t=Math.max(0,Math.min(1,(yy-(PE+SA+36))/90));return se.map(function(v,q){return v+(tl[q]-v)*t})}
  for(a=PE+SA;a<WH;a+=BH){bd=Math.min(BH,WH-a);bc=bayCol(a+bd/2);bx(o,0,a,-GD,WW,bd,GD-3,top(bc,dk(bc,.7)),null,{n:a>PE+SA,s:a+bd<WH})}
  // hai bờ sông (cỏ) và bãi cát phía nam
  bx(o,0,0,-GD,RX,PE,GD,top(gr,gs));
  bx(o,OX-16,0,-GD,16,PE,GD,top(gr,gs));
  bx(o,0,PE,-GD,RX,SA,GD,top(sd,dk(sd,.72)));
  bx(o,OX-16,PE,-GD,WW-OX+16,SA,GD,top(sd,dk(sd,.72)));
  // đầm nước phía đông + đê trục + bờ cỏ phía đông + 4 nhánh đất
  bx(o,LW,0,-GD,EX,PE,GD-3,top(wt,dk(wt,.7)));
  bx(o,LW,0,-GD,SPW,PE,GD,top(road,gs));
  bx(o,IE-22,0,-GD,22,PE,GD,top(gr,gs));
  var gk=dk(gr,.55),pz=top(sd,dk(sd,.72)),bi,by,bl;
  for(bi=0;bi<BN.length;bi++){
    by=BY[bi];bl=BL[bi]-28;
    bxc(o,BX,by,-GD,bl,90,GD,top(gr,gk),PH_ISL);        // đất bắc (hàng mảnh đất phía bắc)
    bx(o,BX,by+90,-GD,bl,22,GD,top(road,gs));   // đường nhánh
    bxc(o,BX,by+112,-GD,bl,90,GD,top(gr,gk),PH_ISL);    // đất nam
    bx(o,BX+bl,by,-GD,28,BSH,GD,pz);            // quảng trường cuối nhánh
    if(bi===1)fl(o,BX+bl,BYC[bi]-11,.2,28,22,fs(road)); // đường nhánh chạy xuyên quảng trường sang cầu
  }
  // ---- ngoại ô phía đông: nền cỏ (khoét hồ), hồ + đảo nhỏ, thảm cỏ quanh vùng đất lớn, đường, cầu nối từ nhánh đảo ----
  var sh=[],sr=SRW/2,sk2=top(lt(gr,.2),dk(gr,.7)),rd=fs(road),lk=fs(lt(road,.55)),bx0=BX+BL[1];
  SLK.forEach(function(k){k.r.forEach(function(r){sh.push([IE+r[0],r[1],r[2],r[3]])})});
  carve(IE,0,WW,PE,sh.concat(PH_SUB)).forEach(function(r){bx(o,r[0],r[1],-GD,r[2],r[3],GD,top(gr,gk))});
  sh.forEach(function(r){bx(o,r[0],r[1],-GD,r[2],r[3],GD-3,top(wt,dk(wt,.7)))});
  SLK.forEach(function(k){if(k.i)bx(o,IE+k.i[0],k.i[1],-GD,k.i[2],k.i[3],GD,top(gr,gk))});
  SVR.forEach(function(u){fl(o,IE+u-sr,SHR[0]-sr,.2,SRW,SHR[4]-SHR[0]+SRW,rd)});
  SHR.forEach(function(v){fl(o,IE+SVR[0]-sr,v-sr,.2,SVE-SVR[0]+SRW,SRW,rd)});
  SVR.forEach(function(u){for(a=SHR[0];a<SHR[4];a+=28)fl(o,IE+u-1.5,a,.3,3,Math.min(14,SHR[4]-a),lk)});
  SHR.forEach(function(v){for(b=SVR[0];b<SVE;b+=28)fl(o,IE+b,v-1.5,.3,Math.min(14,SVE-b),3,lk)});
  bx(o,bx0,BYC[1]-11,-2.5,IE+SVR[0]-sr-bx0,22,2.6,top(road,gs)); // cầu từ nhánh đảo dài nhất sang ngoại ô
  for(b=bx0;b<IE+SVR[0]-sr;b+=28)fl(o,b,BYC[1]-1.5,.4,Math.min(14,IE+SVR[0]-sr-b),3,lk);
  // vạch kẻ đường
  var lc=fs(lt(road,.55));
  for(i=0;i<=NC;i++){var rx=roadX(i);for(a=0;a<PE;a+=28)fl(o,rx-1.5,a,.3,3,Math.min(14,PE-a),lc)}
  for(i=0;i<=NR;i++){var ry=roadY(i);for(b=OX;b<LW;b+=28)fl(o,b,ry-1.5,.3,Math.min(14,LW-b),3,lc)}
  for(a=0;a<PE;a+=28)fl(o,LW+16.5,a,.3,3,Math.min(14,PE-a),lc);
  for(var bj=0;bj<BN.length;bj++)for(b=BX;b<BX+BL[bj]-28;b+=28)fl(o,b,BYC[bj]-1.5,.3,Math.min(14,BX+BL[bj]-28-b),3,lc);
  fl(o,BX+BL[1]-28+7,BYC[1]-1.5,.3,14,3,lc); // vạch kẻ trên đoạn đường qua quảng trường
  // sóng nước trên sông và biển, bọt trắng dọc bờ cát
  var wl=fs(lt(wt,.45)),sl2=fs(lt(se,.4)),foam=fs([1,1,1]);
  for(b=0;b<WW;b+=18){fl(o,b+(b/18%2)*5,PE+SA+.8,-2.9,12,2.4,foam);if((b/18)%3===0)fl(o,b+3,PE+SA+5,-2.9,9,1.6,foam)}
  // quận phía tây: viền cát + nền đường + vạch kẻ + cầu nối thành phố
  (function(){
    var xd=XD,i,a,e,xb,yc,bl,y0,xe,sdc=top(sd,dk(sd,.72));
    bx(o,xd[0]-36,xd[1],-2.45,xd[2]+36+Math.min(36,DGAP),xd[3]+36,2.45,sdc); // viền cát tây/nam; phía bắc là đất cỏ nối với rừng, phía đông chỉ có cát khi còn khoảng biển (không tràn lên mặt sông)
    bx(o,xd[0],xd[1],-2.45,xd[2],xd[3],2.55,top(road,gs));
    for(i=0;i<=DNC;i++)for(a=xd[1];a<xd[1]+xd[3];a+=28)fl(o,DRX[i]-1.5,a,.3,3,Math.min(14,xd[1]+xd[3]-a),lc);
    for(i=0;i<=DNR;i++)for(a=xd[0];a<xd[0]+xd[2];a+=28)fl(o,a,DRY[i]-1.5,.3,Math.min(14,xd[0]+xd[2]-a),3,lc);
    RBY.forEach(function(yb2){ // đường nối quận tây <-> đầu dốc cầu sông <-> đường vành đai thành phố (nếu còn khoảng biển thì là cầu qua biển)
      bx(o,xd[4],yb2-8,-2.5,-xd[4]+2,16,2.6,top(road,gs));
      for(a=xd[4];a<0;a+=28)fl(o,a,yb2-1.5,.3,Math.min(14,0-a),3,lc);
      bx(o,RX+RW2+12,yb2-8,-2.5,OX-(RX+RW2+12),16,2.6,top(road,gs)); // đoạn nối từ chân dốc phía đông vào đường vành đai thành phố
    });
    // các nhánh đảo phía đông: đất cỏ hai bên, đường giữa, quảng trường cát cuối nhánh, nối đường ngoại ô
    EB.forEach(function(e){
      xb=e[0];yc=e[1];bl=e[2]-28;y0=yc-101;xe=IE+SVE;
      bx(o,xb,y0,-2.45,bl,90,2.55,top(gr,gk));bx(o,xb,y0+112,-2.45,bl,90,2.55,top(gr,gk));
      bx(o,xb,yc-11,-2.45,bl,22,2.55,top(road,gs));bx(o,xb+bl,y0,-2.45,28,202,2.55,sdc);
      fl(o,xe,yc-11,.2,xb-xe,22,fs(road));
      for(a=xe+4;a<xb+bl;a+=28)fl(o,a,yc-1.5,.3,Math.min(14,xb+bl-a),3,lc);
    });
  })();
  // mảnh đất chìm: sàn thấp hơn mặt đường SINK đơn vị, bốn vách cỏ nằm sát mép hố
  var e=.06,wn=fs(ps),ww=fs(ps2),fp=fs(pl);
  for(p=0;p<NP;p++){
    var px=plotX(p)+e,py=plotY(p)+e,pw=PW-2*e,pd=PH-2*e;
    fl(o,px,py,PZ,pw,pd,fp);
    fq(o,[px,py,PZ],[px+pw,py,PZ],[px+pw,py,0],[px,py,0],pw,SINK,1,wn);
    fq(o,[px,py+pd,PZ],[px+pw,py+pd,PZ],[px+pw,py+pd,0],[px,py+pd,0],pw,SINK,1,wn);
    fq(o,[px,py,PZ],[px,py+pd,PZ],[px,py+pd,0],[px,py,0],pd,SINK,1,ww);
    fq(o,[px+pw,py,PZ],[px+pw,py+pd,PZ],[px+pw,py+pd,0],[px+pw,py,0],pd,SINK,1,ww);
  }
  return mk(o);
}
var ST=buildStatic(),DA=null,DS=null,DF=null,PQ;
(function(){var a=[];for(var i=0;i<NSL;i++)fl(a,slotX(i),slotY(i),PZ+.5,SZ,SZ,fs([0,0,0]));PQ=mk(a)})();

// ---------- Trạng thái ô + hình ô trống / viền chọn ----------
var cur=new Array(NSL).fill(0),riseT=new Array(NSL).fill(-1e9),dirtyDec=1;
function syncSlots(){
  var now=performance.now();
  for(var i=0;i<NSL;i++){var v=S.slots[i];if(cur[i]!==v){if(ready&&cur[i]===0&&v>0)riseT[i]=now;cur[i]=v}}
  dirtyDec=1;
}
function buildDecals(){
  var a=[],b=[],f=[],ln=fs(cssc("--line")),sl=fs(cssc("--slot")),mu=fs(cssc("--muted")),se=fs(cssc("--sel"));
  for(var i=0;i<NSL;i++)if(!cur[i]&&!(inBig(i)&&cur[BIG0])){ // khu 8 ô đã gộp: có công trình thì ẩn cả 8 ô trống
    var x=slotX(i),y=slotY(i);
    fl(a,x,y,PZ+.3,SZ,SZ,ln);fl(a,x+2,y+2,PZ+.35,SZ-4,SZ-4,sl);
    fl(a,x+SZ/2-11,y+SZ/2-1.5,PZ+.4,22,3,mu);fl(a,x+SZ/2-1.5,y+SZ/2-11,PZ+.4,3,22,mu);
  }
  if(sel!==null){
    var v=cur[sel],x,y,w,h;
    if(inBig(sel)){x=plotX(PBIG);y=plotY(PBIG);w=2*PW;h=2*PH}
    else if((v>0&&B[v-1].ap)||(!v&&inAP(sel))){x=plotX(AP0>>1);y=plotY(AP0>>1);w=2*PW;h=2*PH}
    else if(v>0&&B[v-1].cp){var p2=sel>>1;x=plotX(p2);y=plotY(p2);w=2*PW;h=3*PH}
    else if(v>0&&B[v-1].pk){var p0=sel>>1;x=plotX(p0);y=plotY(p0);w=PW;h=3*PH}
    else if(v>0&&B[v-1].span===4){var p4=sel>>1;x=plotX(p4);y=plotY(p4);w=PW;h=plotY(pBelow(p4))+PH-y}
    else if(v>0&&B[v-1].span===2){var p=sel>>1;x=plotX(p);y=plotY(p);w=PW;h=PH}
    else{x=slotX(sel);y=slotY(sel);w=h=SZ}
    fl(b,x,y,PZ+1.6,w,3,se);fl(b,x,y+h-3,PZ+1.6,w,3,se);fl(b,x,y+3,PZ+1.6,3,h-6,se);fl(b,x+w-3,y+3,PZ+1.6,3,h-6,se);
    if(!v)fl(f,x,y,PZ+.5,w,h,se);
  }
  rm(DA);rm(DS);rm(DF);DA=mk(a);DS=mk(b);DF=mk(f);dirtyDec=0;
}

// ---------- Camera (chiếu trực giao, khớp transform CSS cũ) ----------
var CAMR=7000; // tầm sâu của camera (mặt ở xa hơn bị cắt)
var curM=new Float32Array(16),camDirty=1,cssW=1,cssH=1,res=1;
function camMat(){
  var W=cssW,H=cssH,sc=fit*zoom,r=rot*Math.PI/180,c=Math.cos(r),s=Math.sin(r),A=TILT*Math.PI/180,
      ca=Math.cos(A),sa=Math.sin(A),R=CAMR,cx=WW/2,cy=WH/2,kx=sc*2/W,ky=sc*2/H,m=curM;
  m[0]=kx*c;m[4]=-kx*s;m[8]=0;m[12]=kx*(s*cy-c*cx)+panX*2/W;
  m[1]=-ky*ca*s;m[5]=-ky*ca*c;m[9]=ky*sa;m[13]=ky*ca*(s*cx+c*cy)-100/H-pan*2/H;
  m[2]=-sa*s/R;m[6]=-sa*c/R;m[10]=-ca/R;m[14]=sa*(s*cx+c*cy)/R;
  m[3]=0;m[7]=0;m[11]=0;m[15]=1;
  gl.uniform3f(UL.uV,sa*s,sa*c,ca); // hướng nhìn của camera (để lật pháp tuyến mặt về phía người xem)
}
function fitCanvas(){
  var w=stage.clientWidth,h=stage.clientHeight,r=Math.min(window.devicePixelRatio||1,2)*res;
  cssW=w;cssH=h;cv.width=Math.max(1,Math.round(w*r));cv.height=Math.max(1,Math.round(h*r));
  gl.viewport(0,0,cv.width,cv.height);camDirty=1;rflSize();
}

// ---------- Vẽ ----------
function setT(ox,oy,oz,sx,sy,sz,rc,rs,a){gl.uniform3f(UL.uOff,ox,oy,oz);gl.uniform3f(UL.uS,sx,sy,sz);gl.uniform2f(UL.uR,rc,rs);gl.uniform1f(UL.uA,a)}
function drawM(m){if(m.n){gl.bindVertexArray(m.v);gl.drawArrays(gl.TRIANGLES,0,m.n)}}
// gốc [x,y,z] và tỉ lệ của công trình ở ô i; trên ô đất lớn công trình được phóng to gấp đôi và canh giữa
function bpos(i){
  var b4=B[cur[i]-1];
  if(b4&&b4.span===4){var q0=i>>1,q1=pBelow(q0),qx=plotX(q0)+PW/2,qy=(plotY(q0)+plotY(q1)+PH)/2;return[qx-SZ,qy-SZ,PZ+2*BZ,2]} // chung cư: 4 ô, gấp đôi mỗi chiều (diện tích gấp 4)
  if(i!==BIG0||B[cur[i]-1].ap)return[slotX(i),slotY(i),PZ+BZ,1];
  var w=B[cur[i]-1].span===2?2*SZ+GP:SZ;
  return[plotX(PBIG)+PW-w,plotY(PBIG)+PH-SZ,PZ+2*BZ,2];
}
function setB(i,rz,a){var q=bpos(i);setT(q[0],q[1],q[2],q[3],q[3],q[3]*rz,1,0,a)}
// Bóng đổ cơ bản: chiếu hình học (cây, công trình, xe) lên mặt phẳng đất theo hướng nắng; stencil giúp các bóng chồng nhau không bị tối kép
function shadowPass(t){
  var i,c,m,e,rz;
  gl.enable(gl.STENCIL_TEST);gl.stencilFunc(gl.EQUAL,0,255);gl.stencilOp(gl.KEEP,gl.KEEP,gl.INCR);
  gl.depthMask(false);gl.uniform1f(UL.uSh,1);
  setT(0,0,0,1,1,1,1,0,.3);drawM(SCN);
  for(i=0;i<NSL;i++)if(cur[i]>0){
    m=getMesh(cur[i]-1);e=(t-riseT[i])/450;rz=1;
    if(e<1)rz=.02+.98*(1-Math.pow(1-Math.max(e,0),3));
    setB(i,rz,.3);drawM(m);
  }
  for(i=0;i<cars.length;i++){c=cars[i];setT(c.x,c.y,c.z||1.2,1,1,1,c.ca,c.sa,.3);drawM(c.m)}drawPlanes(.3);
  gl.uniform1f(UL.uSh,0);gl.depthMask(true);gl.disable(gl.STENCIL_TEST);
}
var RFT=gl.createTexture(),RFF=gl.createFramebuffer(),RFD=gl.createRenderbuffer(),RFW=2,RFH=2;
function rflSize(){ // texture phản chiếu: nửa độ phân giải, tự làm mềm
  RFW=Math.max(2,cv.width>>1);RFH=Math.max(2,cv.height>>1);
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,RFT);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,RFW,RFH,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.bindRenderbuffer(gl.RENDERBUFFER,RFD);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,RFW,RFH);
  gl.bindFramebuffer(gl.FRAMEBUFFER,RFF);
  gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,RFT,0);
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,RFD);
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.activeTexture(gl.TEXTURE0);
  gl.uniform2f(UL.uVP,cv.width,cv.height);
}
function reflPass(t){ // vẽ cảnh lật qua mặt nước vào texture, mặt nước sẽ lấy mẫu để phản chiếu
  var i,c,m,e,rz;
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,null);gl.activeTexture(gl.TEXTURE0);
  gl.bindFramebuffer(gl.FRAMEBUFFER,RFF);gl.viewport(0,0,RFW,RFH);
  gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.uniformMatrix4fv(UL.uM,false,curM);gl.uniform1f(UL.uRfl,1);gl.uniform4f(UL.uPick,0,0,0,0);
  setT(0,0,0,1,1,1,1,0,1);drawM(ST);drawM(SCN);drawM(HLB);drawM(BRG);
  for(i=0;i<NSL;i++)if(cur[i]>0){
    m=getMesh(cur[i]-1);e=(t-riseT[i])/450;rz=1;
    if(e<1)rz=.02+.98*(1-Math.pow(1-Math.max(e,0),3));
    setB(i,rz,1);drawM(m);
  }
  for(i=0;i<cars.length;i++){c=cars[i];setT(c.x,c.y,c.z||1.2,1,1,1,c.ca,c.sa,1);drawM(c.m)}drawPlanes(1);
  gl.uniform1f(UL.uRfl,0);
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,RFT);gl.activeTexture(gl.TEXTURE0);
}
var fcnt=0,camMoved=1,FX=true;
try{if(localStorage.getItem("tpx_fx")==="0")FX=false}catch(e){}
function setFX(on,quiet){ // bật/tắt shader (nhớ lựa chọn)
  FX=!!on;gl.uniform1f(UL.uFX,FX?1:0);camMoved=1;
  stage.classList.toggle("fx-off",!FX);
  var b=$("fxBtn");
  if(b){b.setAttribute("aria-pressed",FX?"true":"false");b.classList.toggle("off",!FX);b.title=FX?"Shader: đang bật (bấm để tắt)":"Shader: đang tắt (bấm để bật)";var tx=$("fxTxt");if(tx)tx.textContent=FX?"Shader: Bật":"Shader: Tắt"}
  try{localStorage.setItem("tpx_fx",FX?"1":"0")}catch(e){}
}
var DKQ=matchMedia("(prefers-color-scheme: dark)");
function shadowMap(t){
  var i,c,m,e,rz;
  lightFit();
  gl.bindFramebuffer(gl.FRAMEBUFFER,SMF);gl.viewport(0,0,SMS,SMS);
  gl.bindTexture(gl.TEXTURE_2D,null);
  gl.disable(gl.BLEND);gl.colorMask(false,false,false,false);
  gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.clear(gl.DEPTH_BUFFER_BIT);
  gl.uniform1f(UL.uSh,2);gl.uniform4f(UL.uPick,0,0,0,0);
  setT(0,0,0,1,1,1,1,0,1);drawM(SCN);drawM(HLB);drawM(BRG);
  for(i=0;i<NSL;i++)if(cur[i]>0){
    m=getMesh(cur[i]-1);e=(t-riseT[i])/450;rz=1;
    if(e<1)rz=.02+.98*(1-Math.pow(1-Math.max(e,0),3));
    setB(i,rz,1);drawM(m);
  }
  for(i=0;i<cars.length;i++){c=cars[i];setT(c.x,c.y,c.z||1.2,1,1,1,c.ca,c.sa,1);drawM(c.m)}drawPlanes(1);
  gl.uniform1f(UL.uSh,0);gl.colorMask(true,true,true,true);gl.enable(gl.BLEND);
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);
  gl.bindTexture(gl.TEXTURE_2D,SMT);
}
// ===== Chu kỳ ngày – đêm: 1 ngày game (một vòng ngày + đêm) = DAY_LEN giây thật = 15 phút; CYC_LEN = DAY_LEN nên bộ đếm bất mãn/ô nhiễm/ngập cũng tính theo đúng ngày này.
// Menu có vòng riêng MENU_LEN = 30 giây (chỉ hiệu ứng nhìn, không ảnh hưởng giờ trong game). Chuyển sáng↔tối mượt ở bình minh/hoàng hôn. =====
// Giờ game = 6 + 24*pha. 7h-17h ban ngày, 17h-19h hoàng hôn, 19h-5h ban đêm, 5h-7h bình minh. Bắt đầu lúc 9h sáng.
var DAY_LEN=900,CYC_LEN=DAY_LEN,MENU_LEN=30,dayT=CYC_LEN*3/24,menuT=MENU_LEN*3/24,DK=0,dkSky=-1,dkClk="";
function sm01(a,b,x){x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)}
function dkAt(h){return h<5?1:h<7?1-sm01(5,7,h):h<17?0:h<19?sm01(17,19,h):1} // 0 = ban ngày, 1 = ban đêm
function mixc(a,b,k){return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k]}
function rgbs(c){return"rgb("+Math.round(c[0])+","+Math.round(c[1])+","+Math.round(c[2])+")"}
var NSKY=null,DKTAG=null,DKSTAGE=null,DKPAUSE=false,DKSL=null,DKDRAG=false; // DKPAUSE/DKSL/bảng #dayTest: công cụ chỉnh giờ TẠM THỜI để kiểm tra, xóa khi không cần
function updateDay(dt){
  var inSplash=document.body.classList.contains("splash-on");
  if(inSplash)menuT=(menuT+dt)%MENU_LEN; // menu có đồng hồ ngày–đêm riêng (chỉ hiệu ứng nhìn), không ảnh hưởng giờ trong game
  else if(!DKPAUSE){dayT=(dayT+dt)%CYC_LEN;moodStep(dt);polStep(dt);floodStep(dt)} // giờ trong game và các bộ đếm gameplay chỉ chạy khi đã vào game
  weatherStep(dt); // moodStep: vui vẻ thấp kéo dài theo ngày game
  var h=(6+24*(inSplash?menuT/MENU_LEN:dayT/CYC_LEN))%24;
  DK=dkAt(h);
  document.body.classList.toggle("night",DK>.5); // ban đêm: giao diện giữ kiểu cũ; ban ngày: nút Chơi nền xanh chữ trắng (xem style.css)
  if(!DKSTAGE){DKSTAGE=$("stage");DKTAG=$("dayTag");
    var pn=$("dayTest");DKSL=$("dayHour");
    if(pn&&DKSL){
      ["pointerdown","mousedown","touchstart","wheel","click"].forEach(function(ev){pn.addEventListener(ev,function(e){e.stopPropagation()},{passive:true})});
      DKTAG.style.cursor="pointer";DKTAG.addEventListener("click",function(){pn.hidden=!pn.hidden});
      DKSL.addEventListener("input",function(){DKDRAG=true;dayT=(((+DKSL.value)-6+24)%24)/24*CYC_LEN;dkSky=-1});
      DKSL.addEventListener("change",function(){DKDRAG=false});
      $("dayPause").addEventListener("change",function(){DKPAUSE=this.checked});
      pn.addEventListener("click",function(e){var b=e.target.closest("[data-h]");if(b){dayT=((+b.dataset.h-6+24)%24)/24*CYC_LEN;dkSky=-1}});
    }
    NSKY=document.createElement("div");NSKY.className="night-sky";NSKY.setAttribute("aria-hidden","true");DKSTAGE.insertBefore(NSKY,DKSTAGE.firstChild)}
  var hh=Math.floor(h),mm=Math.floor((h-hh)*60/10)*10,clk=(hh<10?"0":"")+hh+":"+(mm<10?"0":"")+mm;
  if(Math.abs(DK-dkSky)>.004||clk!==dkClk){
    dkSky=DK;
    var dusk=Math.sin(Math.PI*DK)*.75,
        t0=mixc(mixc([102,178,230],[11,21,48],DK),[236,120,96],dusk*.8),
        t1=mixc(mixc([88,186,221],[26,39,72],DK),[250,166,104],dusk),
        t2=mixc(mixc([79,189,219],[44,58,82],DK),[255,205,140],dusk*.8);
    DKSTAGE.style.setProperty("--sky-bg","linear-gradient("+rgbs(t0)+" 0%,"+rgbs(t1)+" 40%,"+rgbs(t2)+" 100%)");
    DKSTAGE.style.setProperty("--dk",DK.toFixed(3));
    var rs=document.documentElement.style; // màu menu theo ngày/đêm: lớp phủ đêm (--dk) và dãy nhà ở chân màn hình chờ
    rs.setProperty("--dk",DK.toFixed(3));
    rs.setProperty("--sp-f",rgbs(mixc([156,195,238],[53,80,138],DK)));
    rs.setProperty("--sp-n",rgbs(mixc([94,143,208],[20,36,71],DK)));
    rs.setProperty("--sp-w",rgbs(mixc([228,241,255],[255,216,115],DK)));
    DKSTAGE.style.setProperty("--sunk",(1-DK).toFixed(3));
    if(DKTAG&&clk!==dkClk){var ic=RAIN.k>.5?"🌧️":DK>.85?"🌙":DK<.15?"☀️":(h<12?"🌄":"🌇");DKTAG.textContent=ic+" "+clk;DKTAG.title="Giờ trong game · 1 ngày = 15 phút thật"}
    dkClk=clk;
  }
  if(DKSL&&!DKDRAG)DKSL.value=h.toFixed(2);
}
// ===== Thời tiết mưa: lớp phủ 2D phía trên bản đồ (hạt mưa + tối trời + thỉnh thoảng chớp), tự mưa ngẫu nhiên, nút 🌧️ để bật/tắt thủ công =====
// Trời quang kéo dài RAIN_CLEAR[0..1] giây thật, mưa kéo dài RAIN_LAST[0..1] giây thật; mưa/tạnh chuyển dần trong khoảng 4 giây.
var RAIN_CLEAR=[240,600],RAIN_LAST=[60,180],RAIN={on:false,k:0,t:RAIN_CLEAR[0]*.5+Math.random()*RAIN_CLEAR[0]*.5,drops:[],flash:0,raf:0,last:0,cv:null,cx:null,tint:null,w:0,h:0,dpr:1};
function rnd(a,b){return a+Math.random()*(b-a)}
function setRain(on,manual){
  if(RAIN.on===on)return;
  RAIN.on=on;RAIN.t=on?rnd(RAIN_LAST[0],RAIN_LAST[1]):rnd(RAIN_CLEAR[0],RAIN_CLEAR[1]);
  if(manual)RAIN.t=on?rnd(RAIN_LAST[0],RAIN_LAST[1]):rnd(RAIN_CLEAR[0],RAIN_CLEAR[1]);
  var b=$("rainBtn");if(b){b.setAttribute("aria-pressed",on?"true":"false");b.classList.toggle("on",on)}
  if(typeof say==="function")say(on?"🌧️ Trời bắt đầu mưa.":"🌤️ Trời đã tạnh mưa.");
  rainLoop();
}
function weatherStep(dt){
  if(document.body.classList.contains("splash-on"))return;
  RAIN.t-=dt;if(RAIN.t<=0)setRain(!RAIN.on,false);
}
function rainLoop(){if(!RAIN.raf)RAIN.raf=requestAnimationFrame(rainDraw)}
function rainDraw(ts){
  RAIN.raf=0;
  var R=RAIN,dt=Math.min(.1,R.last?(ts-R.last)/1000:.016);R.last=ts;
  if(!R.cv){var st=$("stage");if(!st)return;
    R.cv=document.createElement("canvas");R.cv.className="rain";R.cv.setAttribute("aria-hidden","true");
    R.tint=document.createElement("div");R.tint.className="rain-tint";R.tint.setAttribute("aria-hidden","true");
    st.insertBefore(R.tint,$("gl").nextSibling);st.insertBefore(R.cv,R.tint.nextSibling);R.cx=R.cv.getContext("2d")}
  R.k=Math.max(0,Math.min(1,R.k+(R.on?1:-1)*dt/4)); // chuyển dần vào / ra khỏi mưa
  var cv=R.cv,cx=R.cx,w=cv.parentNode.clientWidth,h=cv.parentNode.clientHeight,dpr=Math.min(2,window.devicePixelRatio||1);
  if(w!==R.w||h!==R.h||dpr!==R.dpr){R.w=w;R.h=h;R.dpr=dpr;cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);cv.style.width=w+"px";cv.style.height=h+"px"}
  cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,w,h);
  var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches,
      want=Math.round(R.k*Math.min(700,w*h/2200)*(reduce?.4:1)),wind=.22,d=R.drops;
  while(d.length<want)d.push({x:Math.random()*(w+120)-60,y:Math.random()*h,v:rnd(620,900),l:rnd(9,18)});
  if(d.length>want)d.length=want;
  cx.lineWidth=1.1;cx.strokeStyle="rgba(200,220,245,"+(.28+.3*R.k).toFixed(2)+")";cx.beginPath();
  for(var i=0;i<d.length;i++){var p=d[i];
    cx.moveTo(p.x,p.y);cx.lineTo(p.x+p.l*wind,p.y+p.l);
    p.y+=p.v*dt;p.x+=p.v*dt*wind;
    if(p.y>h){p.y=-p.l;p.x=Math.random()*(w+120)-60}}
  cx.stroke();
  var fl=0;
  if(R.k>.9&&!reduce&&Math.random()<dt*.04)R.flash=.5;   // thỉnh thoảng chớp sáng
  if(R.flash>0){fl=R.flash;R.flash=Math.max(0,R.flash-dt*3)}
  R.tint.style.opacity=(R.k*.42).toFixed(3);
  R.tint.style.setProperty("--flash",fl.toFixed(2));
  if(R.k>0||R.on)rainLoop();
  else{cx.clearRect(0,0,w,h);R.last=0}
}
function frame(t,pm){ // pm != null: pass lấy ID ô (picking) vào framebuffer 1x1
  var pk=!!pm,i,k,m,c;
  if(!pk&&FX){
    fcnt++;
    gl.uniform1f(UL.uDk,DK);                // độ tối ban đêm (0..1) cho mọi pass
    gl.uniform1f(UL.uT,t/1000);             // đặt thời gian trước các pass để gió/nước đồng bộ ở bóng đổ + phản chiếu
    if(camMoved||fcnt%2===0)shadowMap(t);   // đứng yên: cập nhật bóng mỗi 2 khung (xe chạy), kéo/zoom: mỗi khung
    if(camMoved||fcnt%3===0)reflPass(t);    // phản chiếu mỗi 3 khung khi đứng yên
    camMoved=0;
  }
  gl.enable(gl.DEPTH_TEST);gl.depthMask(true);
  gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT|gl.STENCIL_BUFFER_BIT);
  gl.uniformMatrix4fv(UL.uM,false,pm||curM);
  setT(0,0,0,1,1,1,1,0,1);
  if(pk){gl.bindVertexArray(PQ.v);for(i=0;i<NSL;i++){gl.uniform4f(UL.uPick,((i+1)&255)/255,((i+1)>>8)/255,0,1);gl.drawArrays(gl.TRIANGLES,i*6,6)}}
  else{gl.uniform4f(UL.uPick,0,0,0,0);drawM(ST);drawM(RNG);drawM(SCN);drawM(HLB);drawM(BRG);if(dirtyDec)buildDecals();gl.uniform1f(UL.uLit,.25);drawM(DA);gl.uniform1f(UL.uLit,1);if(!FX)shadowPass(t)}
  for(i=0;i<NSL;i++){
    if(cur[i]>0){
      m=getMesh(cur[i]-1);var e=(t-riseT[i])/450,rz=1;
      if(e<1)rz=.02+.98*(1-Math.pow(1-Math.max(e,0),3));
      setB(i,rz,1);
      if(pk)gl.uniform4f(UL.uPick,((i+1)&255)/255,((i+1)>>8)/255,0,1);
      drawM(m);
    }
  }
  if(pk)return;
  for(i=0;i<cars.length;i++){c=cars[i];setT(c.x,c.y,c.z||1.2,1,1,1,c.ca,c.sa,1);drawM(c.m)}drawPlanes(1);
  if(FX){gl.uniform1f(UL.uWP,1);gl.depthMask(false);setT(0,0,0,1,1,1,1,0,1);drawM(ST);drawM(RNG);gl.uniform1f(UL.uWP,0)} // mặt nước trong suốt vẽ sau cùng
  gl.depthMask(false);
  var ts=t/1000;
  for(i=0;i<NSL;i++){
    if(cur[i]>0){
      m=getMesh(cur[i]-1);
      for(k=0;k<m.sm.length;k++){
        var sm=m.sm[k],ph=(((ts-sm[3])%3.4)+3.4)%3.4/3.4,al=ph<.15?.9*ph/.15:.9*(1-ph)/.85,sc=.5+1.2*ph;
        var q=bpos(i),n=q[3];setT(q[0]+n*sm[0]+3-8*ph,q[1]+n*sm[1]+3-6*ph,q[2]+n*sm[2]+48*ph,n*sc,n*sc,n*sc,1,0,al);drawM(PUFF);
      }
    }
  }
  gl.uniform1f(UL.uLit,0);setT(0,0,0,1,1,1,1,0,.25);drawM(DF);
  gl.disable(gl.DEPTH_TEST);setT(0,0,0,1,1,1,1,0,.9);drawM(DS);gl.uniform1f(UL.uLit,1);
}

// Chọn ô bằng GPU: vẽ ID vào framebuffer 1x1 quanh điểm bấm, đọc đúng 1 pixel
var pfb=null;
function pickAt(px,py){
  if(!pfb){
    pfb=gl.createFramebuffer();var rc=gl.createRenderbuffer(),rd=gl.createRenderbuffer();
    gl.bindRenderbuffer(gl.RENDERBUFFER,rc);gl.renderbufferStorage(gl.RENDERBUFFER,gl.RGBA8,1,1);
    gl.bindRenderbuffer(gl.RENDERBUFFER,rd);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,1,1);
    gl.bindFramebuffer(gl.FRAMEBUFFER,pfb);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,rc);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,rd);
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER,pfb);gl.viewport(0,0,1,1);
  var nx=px/cssW*2-1,ny=1-py/cssH*2,m=curM,p=new Float32Array(m);
  p[0]*=cssW;p[4]*=cssW;p[8]*=cssW;p[12]=(m[12]-nx)*cssW;
  p[1]*=cssH;p[5]*=cssH;p[9]*=cssH;p[13]=(m[13]-ny)*cssH;
  gl.disable(gl.BLEND);frame(performance.now(),p);
  var r=new Uint8Array(4);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,r);
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);gl.enable(gl.BLEND);
  return r[3]?r[0]+r[1]*256-1:-1;
}
function choose(i){if(inBig(i))i=BIG0;if(S.slots[i]<0&&B[-S.slots[i]-1].span===4){SL=S.slots;var an=a4(i);if(an>=0)i=an}else while(i>0&&S.slots[i]<0)i--;sel=sel===i?null:i;say("");render()} // bấm lại ô đang chọn thì bỏ chọn (ô xanh biến mất)
// Cây chi tiết dùng chung: gốc loe, thân thon có cành, tán nhiều khối lệch nhau + mũ tán; màu xanh đậm/nhạt ngẫu nhiên theo vị trí
var TGR=[["#1f5e33","#368f4a"],["#25693a","#3f9e55"],["#2c7a39","#4fae5c"],["#37893f","#5cbc66"],["#438f4a","#6ac772"],["#5f9f33","#8fcb4f"],["#6bb03c","#a3d95e"],["#76ba44","#b2e26c"]];
function ftree(m,x,y,t,s,z,sd,cp){ // (x,y): góc tán; t: chiều cao thân; s: bề rộng tán; z: độ cao chân cây; cp: cặp màu [thân tán, mặt trên] ép sẵn (tuỳ chọn)
  sd=sd===undefined?x*131+y*17+(z||0)*7:sd;z=z||0;
  var K=1.3;x-=s*(K-1)/2;y-=s*(K-1)/2;s*=K;t*=1.25; // phóng to cây (giữ nguyên tâm)
  var cx=x+s/2,cy=y+s/2,hv=.4+rh(sd+3)*.25,ch=s*hv,i1=Math.floor(rh(sd+1)*8),i2=Math.max(0,Math.min(7,i1+(rh(sd+2)<.5?-2:2))),
      a=cp||TGR[i1],b=cp?[a[0],a[1]]:TGR[i2],ox=(rh(sd+4)-.5)*s*.25,oy=(rh(sd+5)-.5)*s*.25,
      tw=Math.max(.9,s*.16),fw=tw*2,fh=Math.max(.5,s*.1),zt=z+t,big=s>=6;
  cub(m,{x:cx-fw/2,y:cy-fw/2,z:z,w:fw,d:fw,h:fh,c:"#5a3d24",tc:"#5a3d24"});
  cub(m,{x:cx-tw/2,y:cy-tw/2,z:z+fh,w:tw,d:tw,h:Math.max(.2,(t-fh)*.55),c:"#6b4a2d",tc:"#7a5736"});
  cub(m,{x:cx-tw*.37,y:cy-tw*.37,z:z+fh+(t-fh)*.55,w:tw*.75,d:tw*.75,h:Math.max(.2,(t-fh)*.45)+.3,c:"#6b4a2d",tc:"#7a5736"});
  if(big){
    cub(m,{x:cx-s*.3+ox*.5,y:cy-.4,z:zt-.8,w:s*.3,d:.8,h:.7,c:"#6b4a2d"});
    cub(m,{x:cx-.4,y:cy+.8,z:zt-1,w:.8,d:s*.3,h:.7,c:"#6b4a2d"});
  }
  cub(m,{x:x,y:y,z:zt,w:s,d:s,h:ch,c:a[0],tc:a[1],sway:1});
  cub(m,{x:x-s*.12+ox,y:y+s*.18,z:zt+ch*.2,w:s*.42,d:s*.5,h:ch*.55,c:b[0],tc:b[1],sway:2});
  cub(m,{x:x+s*.7+oy*.5,y:y-s*.1+oy,z:zt+ch*.15,w:s*.42,d:s*.45,h:ch*.5,c:b[0],tc:b[1],sway:2});
  cub(m,{x:x+s*.14+ox,y:y+s*.14+oy,z:zt+ch,w:s*.72,d:s*.72,h:ch*.5,c:a[0],tc:a[1],sway:3});
  cub(m,{x:x+s*.3+ox,y:y+s*.3+oy,z:zt+ch*1.5,w:s*.4,d:s*.4,h:ch*.3,c:b[0],tc:b[1],sway:4});
}
function tree(m,x,y,hh,s,z){ftree(m,x,y,hh,s,z||0)}
// Bụi cỏ: vài ngọn cỏ nhọn cao thấp khác nhau, xanh đậm nhạt ngẫu nhiên
var GBL=[["#2f7a2a","#4fae3f"],["#3f8f2f","#62b747"],["#4fa23a","#78c850"],["#62b747","#9bd965"],["#76ba44","#b2e26c"]];
function gtuft(m,x,y,z,sd){
  var n=2+Math.floor(rh(sd)*3),i,c,h,w,dx,dy;
  for(i=0;i<n;i++){
    c=GBL[Math.floor(rh(sd+i*7+1)*5)];h=1.1+rh(sd+i*7+2)*1.9;w=.5+rh(sd+i*7+3)*.35;
    dx=(rh(sd+i*7+4)-.5)*2.4;dy=(rh(sd+i*7+5)-.5)*2.4;
    cub(m,{x:x+dx-w/2,y:y+dy-w/2,z:z,w:w,d:w,h:h,c:c[0],tc:c[1],sway:1});
    if(h>2.2)cub(m,{x:x+dx-w*.3,y:y+dy-w*.3,z:z+h,w:w*.6,d:w*.6,h:.6,c:c[1],tc:c[1],sway:2}); // ngọn cỏ mảnh hơn
  }
}
var RW="repeating-linear-gradient(90deg,#d63b3b 0 6px,#ffffff 6px 12px)";
var MODELS=[
 function(m){
  cub(m,{x:6,y:42,w:52,d:20,h:1,c:"#e3dccd"});
  cub(m,{x:12,y:46,z:1,w:36,d:10,h:.6,c:"#39b8f0",tc:"#7fdcff"});
  cub(m,{x:51,y:46,z:1,w:4,d:8,h:1.5,c:"#ffffff"});
  cub(m,{x:6,y:14,w:44,d:26,h:14,c:"#e9edf0",win:{g:"#8cc7ea",f:"#e9edf0",fx:2,pw:14,gh:12,ph:14},gloss:1});
  cub(m,{x:4,y:12,w:6,d:30,h:15,c:"#a8794c",tc:"#8a5e37"});
  cub(m,{x:14,y:12,z:14,w:46,d:24,h:13,c:"#454b54",win:{g:"#a8d4ee",f:"#454b54",fx:2,pw:40,gh:7,ph:13},gloss:1});
  cub(m,{x:12,y:10,z:27,w:50,d:28,h:1.5,c:"#f2f2f2",tc:"#e4e6e8"});
  cub(m,{x:14,y:36,z:13,w:32,d:5,h:1.3,c:"#f2f2f2"});
  cub(m,{x:14,y:40.5,z:14.3,w:32,d:.5,h:3.7,c:"#bfe3f5"});
  cub(m,{x:12,y:16,z:14,w:5,d:5,h:3,c:"#3b9a52",tc:"#57c273"});
  tree(m,52,0,8,9);
  tree(m,0,48,7,8,1);
 },
 function(m){
  cub(m,{x:10,y:10,w:44,d:36,h:22,c:"#d6e6f5",win:{g:"#9fd0ee",fx:5,pw:15,gh:10,ph:20}});
  cub(m,{x:8,y:8,z:22,w:48,d:40,h:3,c:"#7ea0bd"});
  cub(m,{x:22,y:46,z:17,w:20,d:1.8,h:6,c:"#ffffff",tc:"#e8eef4"});
  cub(m,{x:10,y:46,z:11,w:44,d:9,h:3,c:"#2f86c9",stripe:{a:"#2f86c9",b:"#ffffff",w:6},tc:"#2f86c9",topImg:"repeating-linear-gradient(90deg,#2f86c9 0 6px,#ffffff 6px 12px)"});
  cub(m,{x:12,y:56,w:5,d:5,h:6,c:"#3b9a52",tc:"#57c273"});
  cub(m,{x:47,y:56,w:5,d:5,h:6,c:"#3b9a52",tc:"#57c273"});
 },
 function(m){
  cub(m,{x:6,y:46,w:53,d:16,h:1,c:"#d9b98c"});
  cub(m,{x:14,y:6,w:36,d:36,h:24,c:"#b4503a",brick:1,win:{g:"#a8d8ee",fx:6,pw:12,gh:7,ph:14}});
  cub(m,{x:12,y:4,z:24,w:40,d:40,h:3,c:"#3f7a50",tc:"#52956a"});
  cub(m,{x:14,y:42,z:13,w:36,d:7,h:3,c:"#d63b3b",stripe:{a:"#d63b3b",b:"#ffffff",w:6},tc:"#d63b3b",topImg:RW});
  cub(m,{x:15,y:52,z:1,w:8,d:8,h:5,c:"#7a4e2d",tc:"#a56a3e"});
  cub(m,{x:36,y:52,z:1,w:8,d:8,h:5,c:"#7a4e2d",tc:"#a56a3e"});
  tree(m,1,47,8,10);
  tree(m,52,47,8,10);
 },
 function(m){
  cub(m,{x:6,y:28,w:52,d:30,h:20,c:"#c7d1db",band:{a:55,b:75,c:"#e8782a"}});
  cub(m,{x:5,y:27,z:20,w:54,d:32,h:2,c:"#6f7c8a"});
  cub(m,{x:6,y:6,w:30,d:22,h:34,c:"#a9b7c5",win:{g:"#7fb0d8",fx:5,pw:10,gh:6,ph:12}});
  cub(m,{x:5,y:5,z:34,w:32,d:24,h:2,c:"#5f6c7a"});
  cub(m,{x:43,y:6,w:7,d:7,h:50,c:"#8f9ba7"});
  cub(m,{x:42,y:5,z:42,w:9,d:9,h:4,c:"#e8782a"});
  cub(m,{x:51,y:14,w:7,d:7,h:42,c:"#8f9ba7"});
  cub(m,{x:50,y:13,z:34,w:9,d:9,h:4,c:"#e8782a"});
  smoke(m,43.5,6.5,50,0);smoke(m,43.5,6.5,50,-1.7);
  smoke(m,51.5,14.5,42,-0.9);smoke(m,51.5,14.5,42,-2.6);
 },
 function(m){
  var GL={g:"#4f9bd0",f:"#cfe3ee",fx:1.5,pw:6,gh:5,ph:7};
  cub(m,{x:2,y:20,w:60,d:40,h:12,c:"#8fa0ae",tc:"#6f7f8d",win:{g:"#7fb7dd",f:"#8fa0ae",fx:3,pw:10,gh:6,ph:12},gloss:1});
  cub(m,{x:18,y:60,z:5,w:28,d:1.2,h:5,c:"#d6212b"});
  cub(m,{x:22,y:56,z:8,w:20,d:6,h:1.5,c:"#e8eef4"});
  cub(m,{x:14,y:10,z:12,w:30,d:30,h:90,c:"#9cc3dc",tc:"#5d7f95",win:GL,gloss:1});
  cub(m,{x:44,y:20,z:12,w:16,d:24,h:58,c:"#9cc3dc",tc:"#5d7f95",win:GL,gloss:1});
  cub(m,{x:18,y:14,z:102,w:22,d:22,h:12,c:"#9cc3dc",tc:"#5d7f95",win:GL,gloss:1});
  cub(m,{x:22,y:18,z:114,w:14,d:14,h:12,c:"#bfe6f8",tc:"#f1faff",win:{g:"#eaf7ff",f:"#bfe6f8",fx:1.5,pw:6,gh:5,ph:7},gloss:1});
  cub(m,{x:28.2,y:24.2,z:126,w:1.6,d:1.6,h:14,c:"#d0d6dc"});
 },
 function(m){
  function pk(x,y,c){cub(m,{x:x,y:y,z:1,w:8,d:4,h:2.5,c:c});cub(m,{x:x+2,y:y+.5,z:3.5,w:4,d:3,h:2,c:"#bfe3f6",tc:c})}
  cub(m,{x:0,y:46,w:64,d:17,h:1,c:"#59616d",topImg:"repeating-linear-gradient(90deg,transparent 0 9px,rgba(255,255,255,.45) 9px 10px)"});
  pk(3,51,"#d63b3b");pk(15,51,"#f1f1f1");pk(29,51,"#2b6cb0");pk(43,51,"#f4c542");pk(54,51,"#3aa66a");
  pk(7,57,"#222a35");pk(21,57,"#f1f1f1");pk(35,57,"#e8782a");pk(49,57,"#7c5cc4");
  cub(m,{x:3,y:8,w:58,d:36,h:32,c:"#eceff2",win:{g:"#76aedb",f:"#eceff2",fx:2,pw:22,gh:6,ph:10}});
  cub(m,{x:3,y:7,z:32,w:58,d:38,h:3,c:"#d5dae0",tc:"#c3cad2"});
  cub(m,{x:10,y:14,z:35,w:10,d:8,h:4,c:"#b8c0c8"});
  cub(m,{x:40,y:16,z:35,w:12,d:8,h:5,c:"#b8c0c8"});
  cub(m,{x:26,y:12,z:35,w:8,d:6,h:3,c:"#b8c0c8"});
  cub(m,{x:2.5,y:34,w:12.5,d:11.5,h:38,c:"#b5006b",tc:"#8f0055",win:{g:"#f0a9d2",f:"#b5006b",fx:2,pw:14,gh:3,ph:8}});
  cub(m,{x:49,y:34,w:12.5,d:11.5,h:38,c:"#b5006b",tc:"#8f0055",win:{g:"#f0a9d2",f:"#b5006b",fx:2,pw:14,gh:3,ph:8}});
  cub(m,{x:18,y:38,w:28,d:10,h:24,c:"#cfe6f5",tc:"#d5dae0",win:{g:"#6fb0e0",f:"#dfe9f2",fx:2,pw:7,gh:6,ph:9}});
  cub(m,{x:16,y:37,z:24,w:33,d:12,h:2,c:"#ffffff",tc:"#e3e8ed"});
  cub(m,{x:16.5,y:42,z:26,w:32,d:3.4,h:11,c:"#b5006b",tc:"#8f0055"});
  var LT={A:[[0,1,1,4],[3,1,1,4],[1,0,2,1],[1,2,2,1]],E:[[0,0,1,5],[1,0,3,1],[1,2,2,1],[1,4,3,1]],
          O:[[0,1,1,3],[3,1,1,3],[1,0,2,1],[1,4,2,1]],N:[[0,0,1,5],[3,0,1,5],[1,0,1,2],[2,2,1,2]]},cs=1.6;
  "AEON".split("").forEach(function(ch,k){
    LT[ch].forEach(function(r){
      cub(m,{x:17.4+k*(4*cs+1.6)+r[0]*cs,y:45.2,z:27.5+(5-r[1]-r[3])*cs,w:r[2]*cs,d:.8,h:r[3]*cs,c:"#ffffff"});
    });
  });
 },
 function(m){
  cub(m,{x:2,y:2,w:60,d:60,h:1,c:"#78c95e"});
  cub(m,{x:28,y:2,z:1,w:8,d:60,h:.6,c:"#eadfc2"});
  cub(m,{x:2,y:28,z:1.05,w:60,d:8,h:.6,c:"#eadfc2"});
  cub(m,{x:5,y:5,z:1,w:20,d:18,h:.6,c:"#4fb8ee",tc:"#8fd8ff"});
  cub(m,{x:26,y:26,z:1.6,w:12,d:12,h:3,c:"#c8c8c8"});
  cub(m,{x:28,y:28,z:4.6,w:8,d:8,h:.6,c:"#5ac0f5",tc:"#9fdcff"});
  cub(m,{x:31,y:31,z:4.6,w:2,d:2,h:7,c:"#e8f6ff"});
  tree(m,40,6,10,12,1);tree(m,48,42,10,13,1);tree(m,8,42,9,12,1);tree(m,34,46,8,10,1);
  cub(m,{x:39,y:18,z:1.6,w:10,d:3,h:3,c:"#8a5a3b"});
  cub(m,{x:12,y:32,z:1,w:3,d:3,h:2,c:"#e84a7f"});
  cub(m,{x:18,y:34,z:1,w:3,d:3,h:2,c:"#f4c542"});
  cub(m,{x:8,y:36,z:1,w:3,d:3,h:2,c:"#ffffff"});
 },
 function(m){
  cub(m,{x:2,y:40,w:60,d:22,h:1,c:"#cfc8b4"});
  cub(m,{x:34,y:44,z:1,w:26,d:14,h:.6,c:"#d9684a"});
  cub(m,{x:4,y:8,w:56,d:28,h:24,c:"#f2d98a",win:{g:"#8fc9ee",f:"#f2d98a",fx:6,pw:12,gh:8,ph:12}});
  cub(m,{x:2,y:6,z:24,w:60,d:32,h:3,c:"#c0483a"});
  cub(m,{x:24,y:12,z:27,w:16,d:16,h:16,c:"#f2d98a",win:{g:"#8fc9ee",f:"#f2d98a",fx:5,pw:11,gh:6,ph:12}});
  cub(m,{x:22,y:10,z:43,w:20,d:20,h:3,c:"#c0483a"});
  cub(m,{x:29,y:28,z:33,w:6,d:1,h:6,c:"#ffffff"});
  cub(m,{x:26,y:36,w:12,d:4,h:8,c:"#c0483a"});
  cub(m,{x:6,y:44,z:1,w:2,d:2,h:30,c:"#bfc5cc"});
  cub(m,{x:8,y:44.5,z:20,w:8,d:1,h:6,c:"#d63b3b"});
  tree(m,14,48,8,9,1);
 },
 function(m){
  cub(m,{x:3,y:36,w:58,d:24,h:6,c:"#9aa3ad",win:{g:"#f0c36a",f:"#9aa3ad",fx:6,pw:12,gh:4,ph:6}});
  cub(m,{x:6,y:6,w:26,d:28,h:80,c:"#e8dfd1",tc:"#7a828c",win:{g:"#9fc4e0",f:"#e8dfd1",fx:4,pw:10,gh:6,ph:12}});
  cub(m,{x:5,y:5,w:6,d:30,h:81,c:"#c97b5a"});
  cub(m,{x:14,y:16,z:80,w:10,d:10,h:5,c:"#b5bcc5"});
  cub(m,{x:34,y:12,w:26,d:22,h:58,c:"#d9c9b3",tc:"#7a828c",win:{g:"#9fc4e0",f:"#d9c9b3",fx:4,pw:10,gh:6,ph:12}});
  cub(m,{x:53,y:11,w:6,d:24,h:59,c:"#c97b5a"});
  tree(m,8,44,6,8,6);tree(m,48,46,6,8,6);
 },
 function(m){
  cub(m,{x:2,y:44,w:60,d:18,h:1,c:"#7b8794"});
  cub(m,{x:6,y:8,w:52,d:34,h:30,c:"#f3f5f7",win:{g:"#8fc9ee",f:"#f3f5f7",fx:6,pw:12,gh:8,ph:14}});
  cub(m,{x:5,y:7,z:30,w:54,d:36,h:2,c:"#c9d2da"});
  cub(m,{x:29,y:16,z:32,w:6,d:18,h:1.5,c:"#d63b3b"});
  cub(m,{x:23,y:22,z:32.05,w:18,d:6,h:1.5,c:"#d63b3b"});
  cub(m,{x:22,y:42,w:20,d:6,h:12,c:"#dbe7ee",tc:"#2a9d8f",win:{g:"#8fc9ee",f:"#dbe7ee",fx:4,pw:10,gh:6,ph:12}});
  cub(m,{x:6,y:50,z:1,w:14,d:7,h:5,c:"#ffffff",band:{a:30,b:48,c:"#d63b3b"}});
  cub(m,{x:15,y:50.5,z:1,w:5.4,d:6,h:7,c:"#9ed3ef",tc:"#ffffff"});
  cub(m,{x:9,y:52,z:6,w:3,d:3,h:1.5,c:"#d63b3b"});
  cub(m,{x:36,y:52,z:1,w:12,d:6,h:3,c:"#2b6cb0"});
  cub(m,{x:39,y:52.5,z:4,w:6,d:5,h:3,c:"#bfe3f6",tc:"#2b6cb0"});
  tree(m,52,48,7,8,1);
 },
 function(m){
  cub(m,{x:-6,y:-6,z:-1,w:146,d:74,h:1.3,c:"#78c95e",tc:"#86d36a"});
  cub(m,{x:-6,y:26,z:.3,w:146,d:8,h:.5,c:"#eadfc2"});
  cub(m,{x:63,y:-6,z:.35,w:8,d:74,h:.5,c:"#eadfc2"});
  cub(m,{x:55,y:22,z:.4,w:24,d:16,h:.5,c:"#e3d6b4"});
  cub(m,{x:60,y:25,z:.8,w:14,d:10,h:3,c:"#c9ccd1"});
  cub(m,{x:62,y:27,z:3.8,w:10,d:6,h:.6,c:"#5ac0f5",tc:"#9fdcff"});
  cub(m,{x:66,y:29.5,z:3.8,w:2,d:2,h:8,c:"#e8f6ff"});
  cub(m,{x:4,y:2,z:.3,w:40,d:20,h:.6,c:"#4fb8ee",tc:"#8fd8ff"});
  cub(m,{x:30,y:8,z:.9,w:6,d:5,h:2,c:"#9aa3ad"});
  cub(m,{x:88,y:36,z:.3,w:34,d:26,h:.5,c:"#d9b98a"});
  cub(m,{x:92,y:40,z:.8,w:2,d:2,h:11,c:"#d63b3b"});cub(m,{x:106,y:40,z:.8,w:2,d:2,h:11,c:"#d63b3b"});
  cub(m,{x:92,y:40,z:11.8,w:16,d:2,h:2,c:"#d63b3b"});
  cub(m,{x:97,y:40.2,z:4,w:3,d:1.6,h:1,c:"#f4c542"});cub(m,{x:102,y:40.2,z:4,w:3,d:1.6,h:1,c:"#f4c542"});
  cub(m,{x:112,y:46,z:.8,w:6,d:6,h:10,c:"#2b6cb0",tc:"#4a8fd6"});
  cub(m,{x:6,y:42,z:.3,w:22,d:18,h:.5,c:"#e3d6b4"});
  cub(m,{x:8,y:44,z:.8,w:2,d:2,h:12,c:"#e9e2d0"});cub(m,{x:24,y:44,z:.8,w:2,d:2,h:12,c:"#e9e2d0"});
  cub(m,{x:8,y:56,z:.8,w:2,d:2,h:12,c:"#e9e2d0"});cub(m,{x:24,y:56,z:.8,w:2,d:2,h:12,c:"#e9e2d0"});
  cub(m,{x:6,y:42,z:12.8,w:22,d:18,h:2,c:"#c0483a",tc:"#d86a5a"});
  cub(m,{x:12,y:50,z:.8,w:9,d:3,h:3,c:"#8a5a3b"});
  cub(m,{x:46,y:14,z:.3,w:10,d:6,h:1.6,c:"#e84a7f"});cub(m,{x:80,y:14,z:.3,w:10,d:6,h:1.6,c:"#f4c542"});
  cub(m,{x:46,y:44,z:.3,w:10,d:6,h:1.6,c:"#ffffff"});cub(m,{x:80,y:62,z:.3,w:10,d:5,h:1.6,c:"#b06ad8"});
  cub(m,{x:40,y:21,z:.8,w:9,d:3,h:3,c:"#8a5a3b"});cub(m,{x:84,y:21,z:.8,w:9,d:3,h:3,c:"#8a5a3b"});
  tree(m,90,-3,10,12,.3);tree(m,108,3,11,13,.3);tree(m,126,-2,9,12,.3);tree(m,130,12,8,10,.3);
  tree(m,-6.5,46,9,12,.3);tree(m,36,52,10,13,.3);tree(m,50,58,8,10,.3);
  tree(m,126,38,10,13,.3);tree(m,128,56,9,12,.3);tree(m,100,60,8,10,.3);
  tree(m,-4,28.5,8,10,.3);tree(m,50,-3,9,11,.3);
 },
 function(m){
  function FAC(seed,ph,gh){return{wood:"#c28d55",frame:"#6e4e2e",glass:"#5f9fc9",glass2:"#b4dcf2",slab:"#ece3cf",ph:ph||7,gh:gh||5.2,seed:seed}}
  function tw(x,y,z,h,seed){cub(m,{x:x,y:y,z:z,w:22,d:22,h:h,c:"#b4824f",tc:"#c9b38a",fac:FAC(seed)})}
  function H(a,b,c){var n=(a*374761393+b*668265263+c*2147483647+1274126177)|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)%100}
  var GR=["#3f9a4a","#2f8a45","#4aa957","#368f48"],GT=["#5cc06a","#4fb85c","#6acb77","#58bd66"];
  // Thêm ban công xanh quanh 1 khối tháp (không đổi khối): sàn cắm 0.3 vào tường, bỏ tầng trên cùng để không đụng mái/khối trên
  function wrap(x,y,w,d,z0,fl,sd,k0){
    var P=2.6,k,f,r,zz,len,a,L,n,s,i,pos,ph,ci;
    for(k=k0;k<fl-1;k++){
      zz=z0+k*7+5.2;
      for(f=0;f<4;f++){
        r=H(k,f,sd);if(r<14)continue;
        len=(f<2?w:d)-4;a=2;L=len;
        if(r<40){L=len/2-.5;if(r&1)a+=len/2+.5}
        if(f===0)cub(m,{x:x+a,y:y+d-.3,z:zz,w:L,d:P+.3,h:.9,c:"#f3efe4"});
        else if(f===1)cub(m,{x:x+a,y:y-P,z:zz,w:L,d:P+.3,h:.9,c:"#f3efe4"});
        else if(f===2)cub(m,{x:x+w-.3,y:y+a,z:zz,w:P+.3,d:L,h:.9,c:"#f3efe4"});
        else cub(m,{x:x-P,y:y+a,z:zz,w:P+.3,d:L,h:.9,c:"#f3efe4"});
        n=L>10?2:1;s=(L-.6-(n-1)*.5)/n;
        for(i=0;i<n;i++){
          pos=a+.3+i*(s+.5);ph=2.2+(H(k,f,sd+i+7)%4)*.7;ci=H(k+i,f,sd+3)%4;
          if(f===0)cub(m,{x:x+pos,y:y+d+.8,z:zz+.9,w:s,d:1.6,h:ph,c:GR[ci],tc:GT[ci]});
          else if(f===1)cub(m,{x:x+pos,y:y-2.4,z:zz+.9,w:s,d:1.6,h:ph,c:GR[ci],tc:GT[ci]});
          else if(f===2)cub(m,{x:x+w+.8,y:y+pos,z:zz+.9,w:1.6,d:s,h:ph,c:GR[ci],tc:GT[ci]});
          else cub(m,{x:x-2.4,y:y+pos,z:zz+.9,w:1.6,d:s,h:ph,c:GR[ci],tc:GT[ci]});
        }
      }
    }
  }
  function bal(x,y,z,w,d,px,py,pw,pd){
   cub(m,{x:x,y:y,z:z,w:w,d:d,h:1.2,c:"#f3efe4"});
   cub(m,{x:px,y:py,z:z+1.2,w:pw,d:pd,h:3.5,c:"#3f9a4a",tc:"#5cc06a"});
  }
  cub(m,{x:0,y:30,w:64,d:34,h:1,c:"#6fb85a",tc:"#7fcb66"});
  cub(m,{x:4,y:52,z:1,w:38,d:9,h:.6,c:"#4fb8ee",tc:"#8fd8ff"});
  cub(m,{x:45,y:52,z:1,w:16,d:10,h:.6,c:"#eadfc2"});
  cub(m,{x:10,y:36,z:1,w:44,d:12,h:6,c:"#b4824f",tc:"#c9b38a",fac:FAC(5,6,4.2)});
  cub(m,{x:8,y:34,z:7,w:48,d:16,h:1.4,c:"#f6f3ea"});
  cub(m,{x:12,y:37,z:8.4,w:10,d:8,h:2.2,c:"#3f9a4a",tc:"#5cc06a"});
  cub(m,{x:40,y:38,z:8.4,w:12,d:7,h:2.2,c:"#3f9a4a",tc:"#5cc06a"});
  tw(6,8,0,42,11);tw(4,10,42,35,23);wrap(6,8,22,22,0,6,11,1);wrap(4,10,22,22,42,5,23,0);
  cub(m,{x:2,y:8,z:77,w:26,d:26,h:1.6,c:"#f4f1e8"});
  cub(m,{x:6,y:12,z:78.6,w:18,d:18,h:2,c:"#3f9a4a",tc:"#5cc06a"});
  tree(m,12,16,4,7,80.6);
  tw(36,6,0,56,37);tw(39,3,56,42,41);wrap(36,6,22,22,0,8,37,1);wrap(39,3,22,22,56,6,41,0);
  cub(m,{x:37,y:1,z:98,w:26,d:26,h:1.6,c:"#f4f1e8"});
  cub(m,{x:31,y:-3,z:98,w:12,d:9,h:1.2,c:"#f4f1e8"});
  cub(m,{x:41,y:5,z:99.6,w:18,d:18,h:2,c:"#3f9a4a",tc:"#5cc06a"});
  tree(m,47,10,4,7,101.6);
  tree(m,50,54,7,9,1);tree(m,2,44,6,8,1);
 }
 ,
 function(m){
  m=sub(m);
  var glass={g:"#4f9bc4",f:"#b8d8e8",fx:1.4,pw:6,gh:5.2,ph:6.8};
  // Khối đế trung tâm thương mại/văn phòng
  cub(m,{x:2,y:10,w:60,d:48,h:13,c:"#b9c7ce",tc:"#d8e1e4",win:{g:"#6daac7",f:"#c6d8df",fx:3,pw:12,gh:7,ph:10},gloss:1});
  cub(m,{x:0,y:8,z:13,w:64,d:52,h:2.5,c:"#d8e0e2",tc:"#f0f3f3"});
  cub(m,{x:4,y:12,z:15.5,w:56,d:44,h:2,c:"#8daab7",tc:"#b8d0dc"});
  // Thân tháp kính cao, hơi thu nhỏ về phía đỉnh
  cub(m,{x:8,y:13,z:17.5,w:47,d:38,h:125,c:"#6f9fb8",tc:"#c3e2ef",win:glass,gloss:1});
  cub(m,{x:5,y:14,z:17.5,w:5,d:36,h:126,c:"#173f5c",tc:"#245a79",win:{g:"#245a79",f:"#315f79",fx:1,pw:4,gh:5,ph:7}});
  cub(m,{x:53,y:14,z:17.5,w:4,d:36,h:126,c:"#8bb7cc",tc:"#c4e3ef",win:glass,gloss:1});
  // Dải lõi tối chạy dọc mặt tiền, tạo dáng giống tòa tháp trong ảnh
  cub(m,{x:27,y:12.4,z:17.5,w:5,d:1.8,h:124.4,c:"#244e68",tc:"#326a87"});
  cub(m,{x:29,y:11.5,z:17.5,w:1.5,d:2,h:126,c:"#193e58",tc:"#285b78"});
  // Tầng mái giật cấp và chóp kỹ thuật
  cub(m,{x:10,y:15,z:142.5,w:43,d:34,h:4,c:"#426b82",tc:"#6f9bb0"});
  cub(m,{x:14,y:18,z:146.5,w:35,d:28,h:5,c:"#a8cbdc",tc:"#d8edf5",win:glass});
  cub(m,{x:20,y:22,z:151.5,w:23,d:20,h:3,c:"#47758e",tc:"#8bb6ca"});
  // Cụm mái đế và lối vào
  cub(m,{x:18,y:58,z:15.5,w:28,d:3,h:5,c:"#dce5e8",tc:"#f5f7f7"});
  cub(m,{x:24,y:57.5,z:20.5,w:16,d:1.5,h:7,c:"#275a76",tc:"#5b91ad"});
  cub(m,{x:3,y:9,z:15.5,w:58,d:1.2,h:1.2,c:"#e8eeee",tc:"#ffffff"});
 }
 ,
 function(m){
  // Chung cư xanh cao cấp 2 (kiểu Bosco Verticale): 2 tháp cao bằng nhau, ban công bê tông trắng, cây xanh dày phủ kín mặt tiền
  var FL=17,TH=FL*7,Z0=4,R=Z0+TH,P=3;
  function H(a,b,c){var n=(a*374761393+b*668265263+c*2147483647+1274126177)|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)%100}
  var GR=["#2c7a39","#25693a","#37893f","#2d7438","#438f4a","#1f5e33"],GT=["#4fae5c","#3f9e55","#5cbc66","#48a85a","#6ac772","#368f4a"];
  function plant(x,y,z,w,d,h,ci){cub(m,{x:x,y:y,z:z,w:w,d:d,h:h,c:GR[ci],tc:GT[ci]})}
  function wrap(x,y,w,d,sd){
    var k,f,zz,pos,s,ph,ci,r,i,ln,st,q;
    for(k=0;k<FL-1;k++){
      zz=Z0+k*7+5;
      cub(m,{x:x-P,y:y+d-.3,z:zz,w:w+2*P,d:P+.3,h:.9,c:"#f1eee6",tc:"#e4e1d8"});
      cub(m,{x:x-P,y:y-P,z:zz,w:w+2*P,d:P+.3,h:.9,c:"#f1eee6",tc:"#e4e1d8"});
      cub(m,{x:x+w-.3,y:y,z:zz,w:P+.3,d:d,h:.9,c:"#f1eee6",tc:"#e4e1d8"});
      cub(m,{x:x-P,y:y,z:zz,w:P+.3,d:d,h:.9,c:"#f1eee6",tc:"#e4e1d8"});
      for(f=0;f<4;f++){
        ln=f<2?w+2*P:d;st=f<2?x-P:y;pos=.4;i=0;
        while(pos<ln-3){
          r=H(k*7+i,f,sd+i);s=3+r%3;if(pos+s>ln-.4)s=ln-.4-pos;
          if(r>=9){
            ph=3+(r%6)*.9;ci=H(k,i+f*5,sd+9)%6;
            if(f===0)plant(st+pos,y+d+.6,zz+.9,s,2,ph,ci);
            else if(f===1)plant(st+pos,y-2.6,zz+.9,s,2,ph,ci);
            else if(f===2)plant(x+w+.6,st+pos,zz+.9,2,s,ph,ci);
            else plant(x-2.6,st+pos,zz+.9,2,s,ph,ci);
          }
          pos+=s+.4;i++;
        }
      }
    }
  }
  function tower(x,y,w,d,sd){
    cub(m,{x:x-P-1,y:y-P-1,z:1,w:w+2*P+2,d:d+2*P+2,h:3,c:"#d9d6cc",tc:"#e8e5dc"});
    cub(m,{x:x,y:y,z:Z0,w:w,d:d,h:TH,c:"#d6d2c6",tc:"#c9c5b8",win:{g:"#5f8da6",f:"#d6d2c6",fx:1.2,pw:6,gh:4.6,ph:7},gloss:1});
    wrap(x,y,w,d,sd);
    // mái: tấm bê tông, mảng cây, pin mặt trời và cây lớn
    cub(m,{x:x-P,y:y-P,z:R,w:w+2*P,d:d+2*P,h:1.4,c:"#f1eee6",tc:"#e4e1d8"});
    cub(m,{x:x-P+.8,y:y-P+.8,z:R+1.4,w:w+2*P-1.6,d:d+2*P-1.6,h:1.8,c:"#2c7a39",tc:"#4fae5c"});
    cub(m,{x:x+2,y:y+2,z:R+1.4,w:9,d:6,h:2.6,c:"#2a3f5c",tc:"#456a96"});
    cub(m,{x:x+12,y:y+2,z:R+1.4,w:8,d:6,h:2.6,c:"#2a3f5c",tc:"#456a96"});
    cub(m,{x:x+3,y:y+d-9,z:R+1.4,w:7,d:5,h:2.6,c:"#2a3f5c",tc:"#456a96"});
    tree(m,x+w-9,y+d-10,4,8,R+3.2);tree(m,x-1,y+d-2,3,7,R+3.2);tree(m,x+w-5,y+4,3,7,R+3.2);tree(m,x-P+1,y-P+1,3,6,R+3.2);
  }
  // nền cỏ, đường phía trước
  cub(m,{x:0,y:0,w:64,d:64,h:1,c:"#6fb85a",tc:"#7fcb66"});
  cub(m,{x:0,y:56,z:1,w:64,d:7,h:.3,c:"#6b7480",tc:"#7b8794"});
  for(var rx=2;rx<62;rx+=9)cub(m,{x:rx,y:59.2,z:1.3,w:5,d:.6,h:.1,c:"#f2f2f2"});
  // 2 tháp cao bằng nhau, đặt chéo nhau như thực tế
  tower(4,6,22,22,17);
  tower(36,26,22,22,53);
  // lối đi và vườn giữa 2 tháp (phía trước tháp trái)
  cub(m,{x:2,y:36,z:1,w:50,d:3,h:.3,c:"#eadfc2"});
  cub(m,{x:29.5,y:10,z:1,w:3,d:28,h:.3,c:"#eadfc2"});
  cub(m,{x:6,y:42,z:1,w:20,d:12,h:.3,c:"#8fd078",tc:"#a2de8a"});
  cub(m,{x:10,y:45,z:1.2,w:10,d:6,h:.4,c:"#38c0e8",tc:"#7fe0ff"});
  // nhà thấp gạch đỏ phía sau
  cub(m,{x:38,y:3,z:1,w:15,d:12,h:12,c:"#b4503a",brick:1,win:{g:"#a8d8ee",f:"#b4503a",fx:1.6,pw:6,gh:4,ph:6}});
  cub(m,{x:37,y:2,z:13,w:17,d:14,h:1.4,c:"#e4e1d8",tc:"#f1eee6"});
  cub(m,{x:40,y:5,z:14.4,w:6,d:4,h:2.2,c:"#2a3f5c",tc:"#456a96"});
  // cây quanh công trình
  tree(m,2,38,6,8,1);tree(m,28,38,6,8,1);tree(m,54,54,5,7,1);tree(m,0,52,5,6,1);tree(m,58,8,6,8,1);tree(m,56,18,6,8,1);tree(m,30,3,6,8,1);
  for(var tx=8;tx<60;tx+=11)tree(m,tx,55,4,5,1);
 }
 ,
 function(m){
  // Tòa nhà văn phòng đôi: 2 tháp kính cao thấp khác nhau, khoảng trống ở giữa, hộp cây ở mặt tiền, vườn trên mái
  var Z=13.2,gl1={g:"#5d86b8",f:"#c3d3e6",fx:.8,pw:3.6,gh:3.2,ph:4.4};
  function box(x,y,z,w,h){
    cub(m,{x:x,y:y,z:z,w:w,d:.8,h:h,c:"#1f2a2e"});
    cub(m,{x:x+.6,y:y+.4,z:z+.6,w:w-1.2,d:.6,h:h-1.2,c:"#2f9e4f",tc:"#4cbf6b"});
  }
  function ledges(x,y,w,d,n){for(var k=0;k<n;k++)cub(m,{x:x,y:y,z:Z+3.5+k*4.4,w:w,d:d,h:.5,c:"#e8ecef"})}
  // nền, vỉa hè, mặt nước phía trước
  cub(m,{x:0,y:0,w:64,d:54,h:1,c:"#cfd8cb",tc:"#dfe6da"});
  cub(m,{x:0,y:50,z:1,w:64,d:4,h:.3,c:"#eadfc2"});
  cub(m,{x:0,y:54,w:64,d:10,h:.7,c:"#4fb8ee",tc:"#8fd8ff"});
  // đế thương mại kính + mái
  cub(m,{x:3,y:10,z:1,w:58,d:40,h:12,c:"#9db8cf",tc:"#d8e1e4",win:{g:"#6e93b8",f:"#c9d6e3",fx:1,pw:5,gh:4.5,ph:6},gloss:1});
  cub(m,{x:2,y:9,z:13,w:60,d:42,h:.2,c:"#e6e9ec"});
  // tháp trái (thấp hơn) + dải ban công
  cub(m,{x:7,y:14,z:Z,w:17,d:26,h:92,c:"#6f93bd",tc:"#c3d8ea",win:gl1,gloss:1});
  cub(m,{x:5.5,y:14,z:Z,w:1.6,d:26,h:92,c:"#3b3f4e",tc:"#4a4f60"});
  cub(m,{x:24,y:16,z:Z,w:4.5,d:10,h:66,c:"#8aa3be",tc:"#d8e4ee",win:{g:"#4d6f98",f:"#dfe6ec",fx:.8,pw:3,gh:3,ph:4.4}});
  ledges(23.5,15.5,6,11,15);
  cub(m,{x:7,y:14,z:Z+92,w:17,d:26,h:1.2,c:"#dfe5ea",tc:"#f1f4f6"});
  tree(m,8,16,3,5,Z+93.2);tree(m,15,22,3,5,Z+93.2);tree(m,19,34,3,4.5,Z+93.2);tree(m,12,36,3,4.5,Z+93.2);
  // tháp phải (cao hơn) + dải ban công
  cub(m,{x:36,y:14,z:Z,w:21,d:28,h:124,c:"#6788b6",tc:"#bcd2e8",win:gl1,gloss:1});
  cub(m,{x:30,y:16,z:Z,w:6,d:10,h:82,c:"#8aa3be",tc:"#d8e4ee",win:{g:"#4d6f98",f:"#dfe6ec",fx:.8,pw:3,gh:3,ph:4.4}});
  ledges(29.5,15.5,7,11,18);
  cub(m,{x:36,y:14,z:Z+124,w:21,d:28,h:1.2,c:"#dfe5ea",tc:"#f1f4f6"});
  tree(m,38,16,3,5,Z+125.2);tree(m,46,30,3,5,Z+125.2);tree(m,52,18,3,4.5,Z+125.2);
  // khối nâu nối giữa 2 tháp + cây trên mái
  cub(m,{x:27,y:26,z:Z,w:10,d:20,h:42,c:"#b8a08a",tc:"#cdbfae",stripe:{a:"#b8a08a",b:"#9c836d",w:1.2}});
  cub(m,{x:27,y:26,z:Z+42,w:10,d:20,h:1,c:"#e3dccd"});
  tree(m,28,30,3,5,Z+43);tree(m,32,38,4,6,Z+43);
  // hộp cây ở mặt tiền 2 tháp
  box(10,40,Z+55,4,10);box(18,40,Z+34,4,10);box(10,40,Z+20,4,9);
  box(41,42,Z+88,4,10);box(50,42,Z+66,4,10);box(40,42,Z+44,4,10);box(50,42,Z+24,4,9);
  // sảnh vào + cây sân vườn đế
  cub(m,{x:18,y:50,z:9,w:26,d:4,h:1,c:"#f3f5f6"});
  cub(m,{x:46,y:50,z:2,w:9,d:.6,h:6,c:"#2b2f38"});
  tree(m,6,44,3,5,Z);tree(m,54,46,3,5,Z);
  for(var x=4;x<=56;x+=8)tree(m,x,51,4,5,1.3);
 }

 ,
 function(m){
  // Willis Tower (dựng theo số liệu thật): 9 ống vuông 75ft x 75ft ghép 3x3 (đế 225ft), mái chính 442m, ăng-ten cao nhất 527m
  // Bắc ở phía y nhỏ. Số tầng kết thúc của từng ống: TB=50, B=90, ĐB=66 | T=108, giữa=108, Đ=90 | TN=66, N=90, ĐN=50
  var T=11,X0=15.5,Y0=15.5,Z=3,w=T-.3,FH=442/108*(3*T/68.7),i,j,f,h,x,y,
      FL=[[50,90,66],[108,108,90],[66,90,50]],
      LV=[[29,32],[64,65],[88,89],[104,108]], // các dải lam gió đen che giàn giằng (tầng 29-32, 64-65, 88-89, 104-108)
      win={g:"#4a3f34",f:"#0d0d0f",fx:.4,pw:1.6,gh:1.4,ph:1.97};
  cub(m,{x:0,y:0,w:64,d:64,h:1,c:"#c9d0cb",tc:"#d8ddd9"});
  cub(m,{x:9,y:9,z:1,w:46,d:46,h:2,c:"#e4e1d8",tc:"#f1eee6"});
  for(j=0;j<3;j++)for(i=0;i<3;i++){
    f=FL[j][i];h=f*FH;x=X0+i*T+.15;y=Y0+j*T+.15;
    cub(m,{x:x,y:y,z:Z,w:w,d:w,h:h,c:"#141416",tc:"#2a2b2f",win:win,gloss:1});
    LV.forEach(function(b){
      if(b[1]<=f)cub(m,{x:x-.18,y:y-.18,z:Z+(b[0]-1)*FH,w:w+.36,d:w+.36,h:(b[1]-b[0]+1)*FH,c:"#0a0a0b",tc:"#0a0a0b",stripe:{a:"#0a0a0b",b:"#2b2c30",w:.28}});
    });
    cub(m,{x:x-.2,y:y-.2,z:Z+h,w:w+.4,d:w+.4,h:.5,c:"#3b3e44",tc:"#575b62"});
    if(f===108){
      cub(m,{x:x+w*.28,y:y+w*.28,z:Z+h+.5,w:w*.44,d:w*.44,h:3.5,c:"#1c1e22",tc:"#33363c"});
      // ăng-ten: ống phía tây cao tới 527m (+85m), ống giữa tới 520m (+78m)
      var L=(i===0?85:78)*(3*T/68.7),cx=x+w/2,cy=y+w/2,z0=Z+h+4;
      cub(m,{x:cx-1,y:cy-1,z:z0,w:2,d:2,h:12,c:"#23262b",tc:"#3a3e44"});
      cub(m,{x:cx-.45,y:cy-.45,z:z0+12,w:.9,d:.9,h:L-4-12-1.5,c:"#d3d8dd",tc:"#ffffff"});
      cub(m,{x:cx-.3,y:cy-.3,z:z0+L-4-1.5,w:.6,d:.6,h:1.5,c:"#d6212b",tc:"#ff4a4a"});
    }
  }
  // dải trắng ở quảng trường và cây quanh chân tháp
  cub(m,{x:X0+3*T+2,y:22,z:3,w:4,d:20,h:.4,c:"#e8e5dc"});
  tree(m,10,10,3,5,3);tree(m,49,10,3,5,3);tree(m,10,49,3,5,3);tree(m,49,49,3,5,3);tree(m,52,44,3,4,3);tree(m,52,16,3,4,3);
 }

 ,
 function(m){
  // Lotte Center Hanoi (Hà Nội), dựng theo ảnh thật: 65 tầng nổi, cao 272m; một khối kính xanh đậm hai cánh cao bằng nhau, giữa là "sống lưng" hình nêm hẹp dần lên đỉnh; mái phẳng có chữ LOTTE đỏ; đế thương mại 6 tầng với màn hình LED xanh ở hai góc mặt tiền
  var s=3*11/68.7,FH=245/65*s,G=1,Zp=G+6*FH,z32=G+31*FH,z65=G+65*FH,k,n=14,
      X0=15,X1=49,Y0=29,Y1=43,cx=32,cy=36,
      win={g:"#1d4d8c",f:"#6d93c4",fx:.6,pw:2.2,gh:FH*.82,ph:FH},
      sp={g:"#0f3556",f:"#8fb0c9",fx:.5,pw:1.6,gh:FH*.8,ph:FH};
  // nền và quảng trường
  cub(m,{x:0,y:0,w:64,d:64,h:G,c:"#c9d0cb",tc:"#d8ddd9"});
  cub(m,{x:3,y:3,z:G,w:58,d:58,h:.5,c:"#e4e1d8",tc:"#f1eee6"});
  // đế thương mại 6 tầng: hai khối màn hình LED xanh ở hai góc, sảnh kính ở giữa
  cub(m,{x:11,y:24,z:G,w:42,d:24.8,h:6*FH-.1,c:"#2a5ad0",tc:"#cfd8e3",gloss:1}); // lõi đế thụt vào trong 3 khối mặt tiền để không trùng mặt phẳng
  cub(m,{x:10,y:23,z:G,w:16,d:26.4,h:6*FH,c:"#2f63e0",tc:"#cfd8e3",win:{g:"#3b78ff",f:"#1d3f9a",fx:.5,pw:5,gh:FH*.85,ph:FH},gloss:1});
  cub(m,{x:38,y:23,z:G,w:16,d:26.4,h:6*FH,c:"#2f63e0",tc:"#cfd8e3",win:{g:"#3b78ff",f:"#1d3f9a",fx:.5,pw:5,gh:FH*.85,ph:FH},gloss:1});
  cub(m,{x:26,y:23,z:G,w:12,d:26.6,h:6*FH-.05,c:"#9fb7cc",tc:"#dfe6ec",win:{g:"#e9c77a",f:"#b9c8d6",fx:.6,pw:3,gh:FH*.7,ph:FH},gloss:1});
  cub(m,{x:26,y:49,z:G+2,w:12,d:2.6,h:.5,c:"#e8ecef",tc:"#ffffff"});
  cub(m,{x:9.6,y:22.6,z:Zp,w:44.8,d:26.8,h:.7,c:"#e8ecef",tc:"#f5f7f8"});
  // hai cánh kính xanh đậm (mỗi cánh rộng 12; tháp mỏng theo bề dày: sâu 14 thay vì 28), cao tới tầng 65
  var r=2.4,HW=z65-Zp-.7,XL=X0+12,XR=X1-12;
  cub(m,{x:XL-12,y:Y0,z:Zp+.7,w:12,d:Y1-Y0,h:HW,c:"#1d4d8c",tc:"#6f8fb8",win:win,gloss:1});
  cub(m,{x:XR,y:Y0,z:Zp+.7,w:12,d:Y1-Y0,h:HW,c:"#1d4d8c",tc:"#6f8fb8",win:win,gloss:1});
  // lõi giữa lùi vào 2 phía (rãnh lún), tối màu hơn
  cub(m,{x:XL,y:Y0+r,z:Zp+.7,w:XR-XL,d:Y1-Y0-2*r,h:HW,c:"#143a66",tc:"#3f628f",win:{g:"#0f3050",f:"#4c75a3",fx:.6,pw:2.2,gh:FH*.82,ph:FH},gloss:1});
  // tầng kỹ thuật 32: dải tối màu quanh hai cánh và lõi
  cub(m,{x:XL-12.2,y:Y0-.2,z:z32,w:12.2,d:Y1-Y0+.4,h:FH,c:"#0d2447",tc:"#0d2447",stripe:{a:"#0d2447",b:"#2b4a78",w:.3}});
  cub(m,{x:XR,y:Y0-.2,z:z32,w:12.2,d:Y1-Y0+.4,h:FH,c:"#0d2447",tc:"#0d2447",stripe:{a:"#0d2447",b:"#2b4a78",w:.3}});
  cub(m,{x:XL,y:Y0+r-.2,z:z32,w:XR-XL,d:Y1-Y0-2*r+.4,h:FH,c:"#0d2447",tc:"#0d2447",stripe:{a:"#0d2447",b:"#2b4a78",w:.3}});
  // rãnh hình nêm trên lõi (mặt trước và sau): rộng ở chân, hẹp dần lên đỉnh, xếp bậc
  for(k=0;k<n;k++){
    var zz=Zp+.7+k*HW/n,hh=HW/n+.05,w1=9*(1-k/n)+1.4,w2=w1+1.2;
    cub(m,{x:cx-w2/2,y:Y1-r,z:zz,w:w2,d:.35,h:hh,c:"#9cb6d1",tc:"#cfdce8"});
    cub(m,{x:cx-w2/2,y:Y0+r-.35,z:zz,w:w2,d:.35,h:hh,c:"#9cb6d1",tc:"#cfdce8"});
    cub(m,{x:cx-w1/2,y:Y1-r,z:zz,w:w1,d:.7,h:hh,c:"#14436b",tc:"#14436b",win:sp,gloss:1});
    cub(m,{x:cx-w1/2,y:Y0+r-.7,z:zz,w:w1,d:.7,h:hh,c:"#14436b",tc:"#14436b",win:sp,gloss:1});
  }
  // mái phẳng (hai cánh + lõi) và chữ LOTTE đỏ trên đỉnh
  cub(m,{x:XL-12.3,y:Y0-.3,z:z65,w:12.3,d:Y1-Y0+.6,h:.8,c:"#c8d3de",tc:"#e6ebef"});
  cub(m,{x:XR,y:Y0-.3,z:z65,w:12.3,d:Y1-Y0+.6,h:.8,c:"#c8d3de",tc:"#e6ebef"});
  cub(m,{x:XL,y:Y0+r,z:z65,w:XR-XL,d:Y1-Y0-2*r,h:.8,c:"#c8d3de",tc:"#e6ebef"});
  cub(m,{x:cx-8,y:Y1-1.6,z:z65+.8,w:16,d:.8,h:2.4,c:"#e0262f",tc:"#ff5a5a"});
  cub(m,{x:XR+12-1.6,y:cy-5,z:z65+.8,w:.8,d:10,h:2.4,c:"#e0262f",tc:"#ff5a5a"});
  cub(m,{x:cx-3,y:cy-3,z:z65+.8,w:6,d:6,h:1.6,c:"#9aa6b2",tc:"#c6d0d9"});
  // cây quanh quảng trường
  tree(m,4,4,3,5,G);tree(m,55,4,3,5,G);tree(m,4,56,3,5,G);tree(m,55,56,3,5,G);
  for(k=0;k<3;k++){tree(m,4,18+k*10,3,4,G);tree(m,56,18+k*10,3,4,G)}
 }
 ,
 function(m){
  // Vincom Mega Mall Ocean Park (Gia Lâm, Hà Nội), chiếm 2 ô: khối mall dài 4 tầng màu trắng kem với dải cửa sổ ngang,
  // các tấm lam trắng uốn sóng chạy ngang mặt tiền, sảnh trung tâm kính lồi cao có biển VINCOM đỏ, hai tháp đầu hồi sọc be,
  // tầng trệt kính, sân đón khách có cột cờ, bãi đỗ xe phía trước và hồ nước phía sau
  var i,k,f,x,y,r,c,a,rowS,u=1,ZG=.3,FH=8.2,
      CC=["#d63b3b","#2b6cb0","#f1f1f1","#f4c542","#3aa66a","#222a35","#e8782a","#7c5cc4"],
      gw={g:"#8fb5d3",f:"#f3f1ea",fx:.9,pw:12.8,gh:4.6,ph:FH};
  // nền cỏ, hồ phía sau, sân đón khách, bãi đỗ xe
  cub(m,{x:-6,y:-6,z:-1,w:146,d:74,h:1.3,c:"#7fb86a",tc:"#8fc878"});
  cub(m,{x:-6,y:-6,z:.2,w:146,d:10,h:.5,c:"#4fb8ee",tc:"#8fd8ff"});
  cub(m,{x:0,y:44,z:ZG,w:134,d:10,h:.15,c:"#e0dcd0",tc:"#ece8de"});
  cub(m,{x:0,y:54,z:ZG,w:134,d:14,h:.15,c:"#555b63",tc:"#656b73"});
  for(i=0;i<=14;i++)cub(m,{x:3+i*9,y:55,z:ZG+.15,w:.5,d:5,h:.1,c:"#ffffff"});
  for(i=0;i<=14;i++)cub(m,{x:3+i*9,y:61,z:ZG+.15,w:.5,d:5,h:.1,c:"#ffffff"});
  for(i=0;i<14;i++){
    if(hlh(i,3)<.35)continue;
    x=5+i*9;col2=CC[(i*3)%8];
    cub(m,{x:x,y:56.6,z:ZG+.2,w:6,d:3,h:1.8,c:col2,tc:col2});
    cub(m,{x:x+1.6,y:56.9,z:ZG+2,w:3,d:2.4,h:1.3,c:"#bfe3f5",tc:col2});
  }
  for(i=0;i<14;i++){
    if(hlh(i,9)<.45)continue;
    x=5+i*9;var col2=CC[(i*5+2)%8];
    cub(m,{x:x,y:62.6,z:ZG+.2,w:6,d:3,h:1.8,c:col2,tc:col2});
    cub(m,{x:x+1.6,y:62.9,z:ZG+2,w:3,d:2.4,h:1.3,c:"#bfe3f5",tc:col2});
  }
  // khối mall chính 4 tầng: thân trắng kem, dải cửa sổ ngang
  cub(m,{x:4,y:8,z:ZG,w:128,d:32,h:33,c:"#f3f1ea",tc:"#e2dfd6",win:gw});
  // tầng trệt kính (cửa hàng)
  cub(m,{x:4.1,y:8.1,z:ZG,w:127.8,d:32.5,h:8,c:"#e8e6df",win:{g:"#5f8fb3",f:"#e8e6df",fx:1,pw:8,gh:6,ph:8},gloss:1});
  // mái, lan can và phòng kỹ thuật
  cub(m,{x:3,y:7,z:33.3,w:130,d:34,h:1.4,c:"#ffffff",tc:"#f0eee8"});
  cub(m,{x:20,y:14,z:34.7,w:14,d:8,h:4,c:"#b8c0c8",tc:"#d2d8dd"});
  cub(m,{x:100,y:16,z:34.7,w:16,d:9,h:4,c:"#b8c0c8",tc:"#d2d8dd"});
  cub(m,{x:60,y:12,z:34.7,w:10,d:6,h:3,c:"#b8c0c8",tc:"#d2d8dd"});
  // tấm lam trắng uốn sóng chạy ngang mặt tiền ở các tầng 2-4
  for(f=1;f<4;f++)for(i=0;i<16;i++){
    if(i>=5&&i<=10)continue; // chừa chỗ cho sảnh kính
    cub(m,{x:4+i*8,y:39.9,z:ZG+f*FH,w:8.1,d:1.3+1.4*(.5+.5*Math.sin(i*.75+f*1.3)),h:.9,c:"#ffffff",tc:"#ffffff"});
  }
  // hai tháp đầu hồi sọc be
  [4,118].forEach(function(tx){
    var tox=tx<60?-.6:0;
    cub(m,{x:tx+tox,y:10,z:ZG,w:14.6,d:30.8,h:38,c:"#e3d9c2",tc:"#d2c6aa",stripe:{a:"#e9e0cb",b:"#c9bc9c",w:1.4}});
    cub(m,{x:tx-1,y:9,z:38.3,w:16,d:32,h:1.4,c:"#ffffff",tc:"#f0eee8"});
    cub(m,{x:tx+2,y:40.8,z:ZG+8,w:10,d:.5,h:26,c:"#8fb5d3",win:{g:"#5f8fb3",f:"#e3d9c2",fx:.8,pw:10,gh:5,ph:8.2}});
  });
  // sảnh trung tâm kính lồi, mái giật cấp có viền đỏ
  cub(m,{x:44,y:38,z:ZG,w:48,d:8,h:35,c:"#a9d0ea",tc:"#e6f3fb",win:{g:"#5f9fcb",f:"#eef3f6",fx:.7,pw:6,gh:6.6,ph:FH},gloss:1});
  cub(m,{x:42,y:36,z:35.3,w:52,d:12,h:1.6,c:"#ffffff",tc:"#f4f4f2"});
  cub(m,{x:46,y:38,z:36.9,w:44,d:8,h:1.2,c:"#d3202a",tc:"#e8454d"});
  // mái đón khách + cột
  cub(m,{x:48,y:45.8,z:9.5,w:40,d:7.2,h:1.2,c:"#ffffff",tc:"#f4f4f2"});
  [49.5,85].forEach(function(px){cub(m,{x:px,y:51.4,z:ZG,w:1.4,d:1.4,h:9.2,c:"#e6e6e6"})});
  // biển VINCOM đỏ trên nền trắng ở mặt tiền sảnh (phông pixel 5x7)
  cub(m,{x:48,y:46.1,z:23,w:40,d:.6,h:10,c:"#ffffff",tc:"#ffffff"});
  var G={V:["10001","10001","10001","10001","01010","01010","00100"],I:["11111","00100","00100","00100","00100","00100","11111"],
         N:["10001","11001","10101","10101","10011","10001","10001"],C:["01110","10001","10000","10000","10000","10001","01110"],
         O:["01110","10001","10001","10001","10001","10001","01110"],M:["10001","11011","10101","10101","10001","10001","10001"]};
  "VINCOM".split("").forEach(function(ch,q){
    for(r=0;r<7;r++){rowS=G[ch][r];c=0;
      while(c<5){
        if(rowS[c]==="1"){a=c;while(c<5&&rowS[c]==="1")c++;
          cub(m,{x:50.5+q*6+a*u,y:46.7,z:24.5+(6-r)*u,w:(c-a)*u,d:.5,h:u,c:"#d3202a",tc:"#d3202a"});
        }else c++;
      }
    }
  });
  // cột cờ có băng rôn đỏ ở sân đón khách
  [[36,48],[100,48]].forEach(function(p){
    cub(m,{x:p[0],y:p[1],z:ZG,w:.8,d:.8,h:20,c:"#cfd6dc"});
    cub(m,{x:p[0]+.8,y:p[1]+.1,z:12,w:5,d:.5,h:7,c:"#d3202a",tc:"#e8454d"});
  });
  // cây xanh quanh sân và bờ hồ
  for(x=6;x<132;x+=14)tree(m,x,46,4,5,ZG);
  tree(m,-4,20,6,8,ZG);tree(m,-4,34,6,8,ZG);tree(m,134,20,6,8,ZG);tree(m,134,34,6,8,ZG);
  palm(m,138,46);palm(m,-3,46);palm(m,20,2);palm(m,64,2);palm(m,110,2);
}

];

// ---------- Biệt thự sang trọng trên đảo (6 bậc, chỉ số 18..23 khớp mảng B) ----------
function vLawn(m,nd){
  cub(m,{x:0,y:0,w:64,d:64,h:1,c:"#5fae4f",tc:"#79c862"});
  if(!nd)cub(m,{x:27,y:44,z:1,w:10,d:20,h:.3,c:"#e8dfc8"});
}
function vPool(m,x,y,w,d,c){
  cub(m,{x:x-1.2,y:y-1.2,z:1,w:w+2.4,d:d+2.4,h:.7,c:c||"#f3f1ea",tc:"#ffffff"});
  cub(m,{x:x,y:y,z:1.7,w:w,d:d,h:.15,c:"#38c0e8",tc:"#8fe3ff"});
}
function vWin(c,pw,ph){return{g:"#6fa8cf",f:c,fx:2,pw:pw||9,gh:(ph||7)*.62,ph:ph||7}}
function vTr(m,x,y,s,t){tree(m,x,y,t||5,s||8,1)}
MODELS.push(
 // Bậc I · Đồng: biệt thự 2 tầng mái đồng, hồ bơi nhỏ
 function(m){
  vLawn(m);vPool(m,6,40,18,12);
  cub(m,{x:8,y:8,z:1,w:46,d:28,h:8,c:"#efe3cf",win:vWin("#efe3cf",9,8),gloss:1});
  cub(m,{x:16,y:10,z:9,w:38,d:24,h:7.5,c:"#e0d2b8",win:vWin("#e0d2b8",9,7.5)});
  cub(m,{x:6,y:6,z:16.5,w:50,d:32,h:1.6,c:"#b87333",tc:"#d48f4c"});
  cub(m,{x:22,y:36,z:1,w:2,d:2,h:8,c:"#b87333"});cub(m,{x:36,y:36,z:1,w:2,d:2,h:8,c:"#b87333"});
  cub(m,{x:20,y:34,z:9,w:20,d:5,h:.9,c:"#b87333"});
  vTr(m,44,42,9,6);vTr(m,52,50,8,5);vTr(m,2,56,8,5);
 },
 // Bậc II · Bạc: 2 tầng + sảnh phụ, ban công kính, gara
 function(m){
  vLawn(m);vPool(m,6,42,20,12,"#dfe3e8");
  cub(m,{x:6,y:6,z:1,w:34,d:30,h:15,c:"#eceff3",win:vWin("#eceff3",8,7.5),gloss:1});
  cub(m,{x:30,y:14,z:1,w:28,d:24,h:8,c:"#dfe3e8",win:vWin("#dfe3e8",8,8)});
  cub(m,{x:8,y:10,z:16,w:36,d:26,h:7.5,c:"#cfd5dc",win:vWin("#cfd5dc",8,7.5),gloss:1});
  cub(m,{x:4,y:4,z:23.5,w:42,d:34,h:1.8,c:"#9aa3b0",tc:"#c3cad4"});
  cub(m,{x:30,y:12,z:9,w:30,d:28,h:1.2,c:"#9aa3b0",tc:"#c3cad4"});
  cub(m,{x:8,y:36,z:16,w:28,d:5,h:.8,c:"#b8c0cb"});cub(m,{x:8,y:40.5,z:16.8,w:28,d:.5,h:3.4,c:"#bfe3f5"});
  cub(m,{x:40,y:40,z:1,w:18,d:16,h:7,c:"#dfe3e8"});cub(m,{x:38.5,y:39,z:8,w:21,d:18,h:1.2,c:"#9aa3b0",tc:"#c3cad4"});
  cub(m,{x:43,y:55.6,z:1,w:12,d:.6,h:5,c:"#59616d"});
  vTr(m,2,36,8,6);vTr(m,58,6,8,6);vTr(m,2,58,7,5);
 },
 // Bậc III · Vàng: 3 tầng, cột vàng, đài phun nước
 function(m){
  var i;
  vLawn(m);
  cub(m,{x:20,y:46,z:1,w:24,d:14,h:.5,c:"#e8dfc8"});
  cub(m,{x:26,y:48,z:1.5,w:12,d:10,h:1.4,c:"#d4af37",tc:"#f0cf63"});
  cub(m,{x:27.2,y:49.2,z:2.9,w:9.6,d:7.6,h:.1,c:"#38c0e8",tc:"#8fe3ff"});
  cub(m,{x:31,y:52,z:2.9,w:2,d:2,h:5,c:"#f0cf63"});
  cub(m,{x:6,y:6,z:1,w:52,d:32,h:21,c:"#f6edd3",win:vWin("#f6edd3",8,7),gloss:1});
  cub(m,{x:4,y:4,z:22,w:56,d:36,h:2,c:"#d4af37",tc:"#f0cf63"});
  cub(m,{x:14,y:10,z:24,w:36,d:24,h:7,c:"#efe3bd",win:vWin("#efe3bd",8,7)});
  cub(m,{x:12,y:8,z:31,w:40,d:28,h:2,c:"#d4af37",tc:"#f0cf63"});
  for(i=0;i<5;i++)cub(m,{x:12+i*9,y:40,z:1,w:2.4,d:2.4,h:21,c:"#fff6d8",tc:"#f0cf63"});
  cub(m,{x:10,y:40,z:22,w:44,d:5,h:2,c:"#d4af37",tc:"#f0cf63"});
  vTr(m,1,44,9,6);vTr(m,54,46,9,6);vTr(m,2,58,7,5);vTr(m,56,58,7,5);
 },
 // Bậc IV · Bạch Kim: hiện đại, khối nhô, kính, hồ bơi vô cực, vườn mái
 function(m){
  vLawn(m,1);vPool(m,6,44,40,10,"#e5e4e2");
  cub(m,{x:4,y:10,z:1,w:56,d:30,h:1,c:"#d9dadc",tc:"#eceded"});
  cub(m,{x:6,y:12,z:2,w:36,d:26,h:9,c:"#cfe8f5",win:{g:"#8cc6e8",f:"#e5e4e2",fx:1.2,pw:6,gh:7,ph:9},gloss:1});
  cub(m,{x:14,y:8,z:11,w:46,d:30,h:9,c:"#eef0f2",win:{g:"#9ccdea",f:"#eef0f2",fx:1.6,pw:11,gh:6,ph:9},gloss:1});
  cub(m,{x:58,y:36,z:2,w:2,d:2,h:9,c:"#4a5360"});
  cub(m,{x:12,y:6,z:20,w:50,d:34,h:1.6,c:"#4a5360",tc:"#6d7886"});
  cub(m,{x:18,y:12,z:21.6,w:14,d:12,h:1.4,c:"#3f9a4a",tc:"#5cc06a"});
  cub(m,{x:32,y:14,z:21.6,w:26,d:20,h:8,c:"#e5e4e2",win:{g:"#9ccdea",f:"#e5e4e2",fx:1.6,pw:13,gh:5,ph:8},gloss:1});
  cub(m,{x:30,y:12,z:29.6,w:30,d:24,h:1.4,c:"#4a5360",tc:"#6d7886"});
  vTr(m,50,46,9,6);vTr(m,57,54,8,5);vTr(m,1,58,7,5);
 },
 // Bậc V · Kim Cương: cung điện pha lê xanh băng, mái kim tự tháp
 function(m){
  var k;
  vLawn(m);vPool(m,4,44,20,14,"#e0f7ff");
  cub(m,{x:2,y:6,z:1,w:60,d:34,h:2,c:"#e8f4fb",tc:"#ffffff"});
  var cw={g:"#7fd1f2",f:"#d7f1fb",fx:1,pw:5,gh:4.4,ph:6.6};
  cub(m,{x:4,y:8,z:3,w:20,d:30,h:20,c:"#a8def5",tc:"#e8fbff",win:cw,gloss:1});
  cub(m,{x:40,y:8,z:3,w:20,d:30,h:20,c:"#a8def5",tc:"#e8fbff",win:cw,gloss:1});
  cub(m,{x:22,y:12,z:3,w:20,d:24,h:34,c:"#bff0ff",tc:"#ffffff",win:cw,gloss:1});
  for(k=0;k<5;k++)cub(m,{x:22+k*2,y:12+k*2,z:37+k*2.2,w:20-k*4,d:24-k*4,h:2.2,c:"#d9f6ff",tc:"#ffffff",gloss:1});
  for(k=0;k<3;k++){
    cub(m,{x:3+k*2,y:7+k*2,z:23+k*2,w:22-k*4,d:32-k*4,h:2,c:"#d9f6ff",tc:"#ffffff",gloss:1});
    cub(m,{x:39+k*2,y:7+k*2,z:23+k*2,w:22-k*4,d:32-k*4,h:2,c:"#d9f6ff",tc:"#ffffff",gloss:1});
  }
  cub(m,{x:26,y:38,z:3,w:2,d:2,h:20,c:"#7fe6ff",tc:"#ffffff"});cub(m,{x:36,y:38,z:3,w:2,d:2,h:20,c:"#7fe6ff",tc:"#ffffff"});
  cub(m,{x:25,y:38,z:22,w:14,d:3,h:1.4,c:"#e8fbff",tc:"#ffffff"});
  vTr(m,50,48,9,6);vTr(m,57,56,8,5);
 },
 // Bậc VI · Hoàng Gia: cung điện mái ngói đỏ, mái vòm vàng, 2 tháp, cột cờ
 function(m){
  var k,i;
  vLawn(m);
  cub(m,{x:26,y:50,z:1,w:12,d:10,h:1.4,c:"#d4af37",tc:"#f0cf63"});
  cub(m,{x:27.2,y:51.2,z:2.4,w:9.6,d:7.6,h:.1,c:"#38c0e8",tc:"#8fe3ff"});
  cub(m,{x:31,y:54,z:2.4,w:2,d:2,h:5,c:"#f0cf63"});
  cub(m,{x:14,y:8,z:1,w:36,d:30,h:24,c:"#f6ecd0",win:vWin("#f6ecd0",7,8),gloss:1});
  cub(m,{x:2,y:14,z:1,w:14,d:24,h:18,c:"#f2e5c2",win:vWin("#f2e5c2",7,6)});
  cub(m,{x:48,y:14,z:1,w:14,d:24,h:18,c:"#f2e5c2",win:vWin("#f2e5c2",7,6)});
  cub(m,{x:0,y:12,z:19,w:18,d:28,h:3,c:"#9b1c2e",tc:"#c0344a"});
  cub(m,{x:46,y:12,z:19,w:18,d:28,h:3,c:"#9b1c2e",tc:"#c0344a"});
  cub(m,{x:12,y:6,z:25,w:40,d:34,h:2.5,c:"#9b1c2e",tc:"#c0344a"});
  cub(m,{x:24,y:14,z:27.5,w:16,d:16,h:6,c:"#f6ecd0",win:vWin("#f6ecd0",5,6)});
  for(k=0;k<6;k++)cub(m,{x:24+k*1.4,y:14+k*1.4,z:33.5+k*2.2,w:16-k*2.8,d:16-k*2.8,h:2.2,c:"#d4af37",tc:"#f0cf63",gloss:1});
  cub(m,{x:31.2,y:21.2,z:46.7,w:1.6,d:1.6,h:8,c:"#f0cf63"});
  cub(m,{x:32.8,y:21.6,z:52.5,w:5,d:.6,h:2.8,c:"#d6212b"});
  cub(m,{x:4,y:30,z:1,w:9,d:9,h:30,c:"#f2e5c2",win:vWin("#f2e5c2",4.5,6),gloss:1});
  cub(m,{x:51,y:30,z:1,w:9,d:9,h:30,c:"#f2e5c2",win:vWin("#f2e5c2",4.5,6),gloss:1});
  for(k=0;k<3;k++){
    cub(m,{x:3+k*1.3,y:29+k*1.3,z:31+k*2.6,w:11-k*2.6,d:11-k*2.6,h:2.6,c:k?"#d4af37":"#9b1c2e",tc:k?"#f0cf63":"#c0344a"});
    cub(m,{x:50+k*1.3,y:29+k*1.3,z:31+k*2.6,w:11-k*2.6,d:11-k*2.6,h:2.6,c:k?"#d4af37":"#9b1c2e",tc:k?"#f0cf63":"#c0344a"});
  }
  cub(m,{x:23,y:38,z:1,w:18,d:3,h:1.2,c:"#efe5cc"});cub(m,{x:24,y:41,z:1,w:16,d:3,h:.6,c:"#efe5cc"});
  for(i=0;i<4;i++)cub(m,{x:20+i*7.6,y:38,z:2,w:1.8,d:1.8,h:19,c:"#fff6d8",tc:"#f0cf63"});
  cub(m,{x:19,y:37,z:21,w:26,d:4,h:1.6,c:"#d4af37",tc:"#f0cf63"});
  vTr(m,1,50,9,6);vTr(m,54,50,9,6);vTr(m,6,58,7,5);vTr(m,50,58,7,5);
 }
);

// ---------- Sân bay (chỉ số 24 khớp mảng B): 8 ô = 2x2 mảnh đất, gốc tọa độ ở góc ô đầu tiên ----------
// Hàng trên (ô 0-3, 4 ô): đường băng dài 300 + đường lăn song song. Hàng dưới: nhà ga (ô 4-5, 2 ô) bên trái;
// sân đỗ máy bay + tháp không lưu + nhà chứa máy bay (ô 6-7, 2 ô) bên phải. Toàn khu rộng x -8..292, y -8..152.
function flr(m,x,y,z,w,d,col){var st=fs(hx(col));cub(m,{raw:function(o){fl(o,x,y,z,w,d,st)}})} // vạch sơn phẳng
function jet(m,x,y,dir,col,zb,kind){ // kind: mặc định Boeing 787 (thân ~38, sải cánh ~36); "a350" = Airbus A350 (thân dài hơn, "mặt nạ" buồng lái tối màu, đầu cánh cong lên). (x,y) là tâm thân; dir=1 mũi hướng +x, -1 hướng -x
  var X=function(u,w){return dir>0?x+u:x-u-w},s,i,yo,yy,
      W="#ffffff",WT="#f1f5f8",G="#c8d0d7",DK="#2b2f36",a=kind==="a350",nA=a?15:14,tt=a?-16:-15,t0=a?-13:-12,tl=a?28:26,MK=a?"#0d1b27":"#1f3f5a";
  function P(u,w,y0,d,z,h,c,tc,win){var o={x:X(u,w),y:y+y0,z:zb+z,w:w,d:d,h:h,c:c,tc:tc||c};if(win)o.win=win;cub(m,o)} // u: vị trí dọc thân (mũi > 0), y0: lệch ngang so với trục thân
  // càng đáp
  P(nA,2,-.9,1.8,0,2.8,DK);P(-4,5,-4.8,2.2,0,2.8,DK);P(-4,5,2.6,2.2,0,2.8,DK);
  // thân: ống tròn (bụng xám + thân trắng có cửa sổ + nắp trên) và vệt màu hãng dưới hàng cửa sổ
  P(t0,tl,-2,4,2.2,.9,G);
  P(t0,tl,-2.5,5,3.1,4.2,W,WT,{g:"#5a8fb8",f:W,fx:1,pw:3.4,gh:1.2,ph:4.2});
  P(t0,tl,-1.8,3.6,7.3,.6,WT);
  P(t0,tl,-2.55,5.1,2.9,.7,col);
  // mũi bo tròn thấp dần + kính buồng lái
  P(nA,2,-2.2,4.4,2.6,4.7,W,WT);P(nA+2,1.7,-1.7,3.4,2.9,3.7,W,WT);P(nA+3.7,1.3,-1,2,3.3,2.4,W,WT);
  P(nA+1.4,2.1,-1.8,3.6,5.3,1.3,MK,a?"#1b3446":"#2b5578");
  if(a){P(nA+.6,2.2,-2.3,.6,4.6,1.5,MK);P(nA+.6,2.2,1.7,.6,4.6,1.5,MK)} // A350: kính buồng lái ôm vòng hai bên mũi như "mặt nạ"
  // đuôi thon dần lên trên (cụm đuôi màu hãng)
  P(tt,3,-2.3,4.6,2.6,4.4,W,WT);P(tt-2,2,-1.7,3.4,3.2,3.4,col);P(tt-4,2,-1.1,2.2,3.9,2.2,col);
  // cánh xuôi sau 7 bậc, hơi cong lên về phía đầu cánh, đầu cánh vát nhọn (không có cánh nhỏ dựng đứng)
  var WS=[[10,3.0,2.6],[8.8,1.6,2.6],[7.6,.2,2.6],[6.4,-1.2,2.6],[5.2,-2.6,2.4],[3.8,-4.2,1.6],[2.4,-6.2,1.1]];
  for(s=-1;s<=1;s+=2){
    yo=2.4;
    WS.forEach(function(q,k){yy=s>0?yo:-yo-q[2];P(q[1]-q[0],q[0],yy,q[2],2.6+k*.28,k?.8:1.3,"#e1e7ec","#eff3f6");yo+=q[2]});
    if(a){P(-8.6,2.4,s>0?17.4:-18.1,.7,4.4,1.4,W,"#eff3f6");P(-9.2,1.8,s>0?17.7:-18.4,.7,5.6,1.3,col)} // A350: đầu cánh cong lên (winglet)
    P(-5,11,s>0?2.4:-3.6,1.2,2.0,2.2,"#e1e7ec","#eff3f6");                                           // chỗ nối cánh – thân
    yy=s>0?5.5:-8.9;                                                                    // động cơ lớn dưới cánh
    P(-1.4,6.6,yy,3.4,.3,3.0,"#cdd5dc","#e2e7ec");
    P(5.2,.6,yy+.5,2.4,.8,2.0,"#3a4048");                                               // miệng hút
    P(4.6,.6,yy+.2,3,.5,2.6,col);                                                       // viền màu hãng quanh miệng hút
    if(!a)P(-2.2,.8,yy+.4,2.6,.8,1.8,"#9aa3ab");                                              // miệng xả
    P(.6,3.6,yy+1.2,1,2.9,1.0,W);                                                       // giá treo
  }
  // vây đuôi đứng xuôi sau 5 bậc (màu hãng)
  for(i=0;i<5;i++)P(-8.4-i*1.3-(9-i*1.6),9-i*1.6,-.55,1.1,7.1+i*2,2.1,col);
  // đuôi ngang xuôi sau
  var HS=[[6,-11,2.2],[4.6,-12.4,2.2],[3.2,-13.8,2.2]];
  for(s=-1;s<=1;s+=2){yo=2.0;HS.forEach(function(q){yy=s>0?yo:-yo-q[2];P(q[1]-q[0],q[0],yy,q[2],4.7,.7,"#e1e7ec","#eff3f6");yo+=q[2]})}
}
function pcar(m,x,y,col){cub(m,{x:x,y:y,z:-1,w:7,d:3.6,h:1.8,c:col,tc:col});cub(m,{x:x+1.8,y:y+.4,z:.8,w:3.4,d:2.8,h:1.4,c:"#bfe3f5",tc:"#d8f0fb"})}
MODELS.push(function(m){
  var AS="#3d424a",AT="#4b5159",CC="#b9bec4",CT="#c9ced3",j,k;
  // ===== đường băng (4 ô: hàng trên) =====
  cub(m,{x:-8,y:8,z:-1,w:300,d:44,h:.9,c:AS,tc:AT});
  for(j=14;j<276;j+=24)flr(m,j,29.2,.1,12,1.6,"#ffffff");                     // vạch giữa
  flr(m,-2,10.4,.1,288,1.2,"#ffffff");flr(m,-2,48.4,.1,288,1.2,"#ffffff");       // vạch mép
  for(k=0;k<8;k++){flr(m,0,12.2+k*4.4,.1,9,2.2,"#ffffff");flr(m,275,12.2+k*4.4,.1,9,2.2,"#ffffff")} // vạch ngưỡng
  flr(m,40,17,.1,13,3,"#ffffff");flr(m,40,36,.1,13,3,"#ffffff");flr(m,231,17,.1,13,3,"#ffffff");flr(m,231,36,.1,13,3,"#ffffff"); // vạch điểm tiếp đất
  for(j=-4;j<292;j+=20){cub(m,{x:j,y:6.6,z:-1,w:1.2,d:1.2,h:1.4,c:"#ffd24a",tc:"#fff0a8"});cub(m,{x:j,y:52.6,z:-1,w:1.2,d:1.2,h:1.4,c:"#ffd24a",tc:"#fff0a8"})} // đèn mép đường băng
  // ===== đường lăn song song + 2 đường nối =====
  cub(m,{x:-8,y:60,z:-1,w:300,d:14,h:.9,c:AS,tc:AT});
  cub(m,{x:20,y:52,z:-1,w:14,d:8,h:.9,c:AS,tc:AT});cub(m,{x:252,y:52,z:-1,w:14,d:8,h:.9,c:AS,tc:AT});
  for(j=-4;j<288;j+=16)flr(m,j,66.4,.1,9,1.2,"#f2c230");
  flr(m,26.4,52,.1,1.2,8,"#f2c230");flr(m,258.4,52,.1,1.2,8,"#f2c230");
  // ===== sân đỗ + sân trước nhà ga =====
  cub(m,{x:130,y:74,z:-1,w:162,d:78,h:.9,c:CC,tc:CT});                          // sân đỗ (ô 6-7)
  cub(m,{x:4,y:74,z:-1,w:126,d:14,h:.9,c:CC,tc:CT});                            // dải sân đỗ phía bắc nhà ga
  cub(m,{x:4,y:88,z:-1,w:126,d:64,h:.9,c:"#d3d7da",tc:"#e1e4e6"});              // sân trước nhà ga
  flr(m,152,94.4,.1,90,1.2,"#f2c230");flr(m,152,132.4,.1,90,1.2,"#f2c230");      // vạch dẫn vào vị trí đỗ
  // ===== nhà ga (2 ô: ô 4-5) =====
  cub(m,{x:6,y:92,z:-.1,w:120,d:50,h:11,c:"#eef1f4",tc:"#e2e6ea",win:{g:"#7fb5d9",f:"#eef1f4",fx:1.2,pw:7.5,gh:6.2,ph:11},gloss:1});
  cub(m,{x:3,y:89,z:10.9,w:126,d:56,h:1.3,c:"#f7f8fa",tc:"#ffffff"});               // mái đua
  cub(m,{x:18,y:98,z:12.2,w:96,d:38,h:6.5,c:"#dfe6ec",tc:"#d4dce3",win:{g:"#8cc2e6",f:"#dfe6ec",fx:1.2,pw:7.5,gh:4.4,ph:6.5},gloss:1});
  cub(m,{x:15,y:95,z:18.7,w:102,d:44,h:1.3,c:"#3b6ea5",tc:"#4a82bd"});              // mái tầng trên (xanh)
  cub(m,{x:36,y:119,z:19.9,w:60,d:1.2,h:.9,c:"#ffffff"});                           // dải sáng trên mái
  for(k=0;k<2;k++){var by=k?133:95;                                                  // 2 cầu nối ra máy bay
    cub(m,{x:126,y:by-3.2,z:-.1,w:5,d:6.4,h:7,c:"#c9d4dc",tc:"#dde6ec"});            // đầu cầu ở nhà ga
    cub(m,{x:131,y:by-1.5,z:3.6,w:24,d:3,h:3.4,c:"#9fb8c8",tc:"#c3d6e2",win:{g:"#6fa0c4",f:"#9fb8c8",fx:1,pw:3,gh:1.8,ph:3.4}});
    cub(m,{x:152,y:by-2.4,z:-.1,w:1.6,d:1.6,h:3.8,c:"#555d66"});cub(m,{x:152,y:by+.8,z:-.1,w:1.6,d:1.6,h:3.8,c:"#555d66"}); // chân cầu
  }
  cub(m,{x:40,y:142,z:5,w:52,d:9,h:1.3,c:"#f4f4f4",tc:"#ffffff"});                   // mái đón khách
  [42,88].forEach(function(px){cub(m,{x:px,y:148.4,z:-.1,w:1.6,d:1.6,h:5.1,c:"#e6e6e6"})});
  pcar(m,104,144,"#d63b3b");pcar(m,113,144,"#2b6cb0");pcar(m,121,144,"#ffffff");pcar(m,10,144,"#f4c542");pcar(m,19,144,"#3aa66a");
  tree(m,-6,98,6,7,-1);tree(m,-6,114,6,7,-1);tree(m,-6,130,6,7,-1);
  // ===== máy bay: 787 chờ cất cánh + A350 xếp hàng sau trên đường băng, 2 chiếc 787 đỗ ở cầu nối =====
  jet(m,175,95,-1,"#2b6cb0",-.1);jet(m,175,133,-1,"#e8782a",-.1);
  // 787 đỏ và A350 xanh trên đường băng là máy bay động (xem updatePlanes): hạ cánh, dừng, rồi cất cánh
  // ===== tháp không lưu =====
  cub(m,{x:244,y:84,z:-.1,w:16,d:16,h:6,c:"#e6e9ec",tc:"#f1f3f5",win:{g:"#8cc2e6",f:"#e6e9ec",fx:1,pw:5,gh:2.6,ph:6}});
  cub(m,{x:249,y:89,z:5.9,w:6,d:6,h:28,c:"#d9dde1",tc:"#e8ebee"});
  cub(m,{x:244.5,y:84.5,z:33.9,w:15,d:15,h:6.5,c:"#dcdcdc",tc:"#e8e8e8",win:{g:"#7fc0ea",f:"#d4d8dc",fx:1,pw:3.7,gh:5,ph:6.5},gloss:1});
  cub(m,{x:243,y:83,z:40.4,w:18,d:18,h:1.6,c:"#d63b3b",tc:"#e85a5a"});
  cub(m,{x:251.6,y:91.6,z:42,w:.9,d:.9,h:8,c:"#8a8f96"});cub(m,{x:250.8,y:90.8,z:49.2,w:2.5,d:2.5,h:1.2,c:"#ff4a4a",tc:"#ff8a8a"});
  // ===== nhà chứa máy bay + xe phục vụ =====
  cub(m,{x:222,y:116,z:-.1,w:62,d:32,h:10,c:"#cfd6dc",tc:"#b9c3cb"});
  for(k=0;k<4;k++)cub(m,{x:222+3.5*k,y:116,z:9.9+k*2.2,w:62-7*k,d:32,h:2.4,c:k%2?"#8fa4b5":"#a1b3c1",tc:"#b7c6d2"}); // mái vòm xếp bậc
  cub(m,{x:233,y:147.6,z:-.1,w:40,d:.5,h:8,c:"#6e7f8c"});                           // cửa nhà chứa
  cub(m,{x:226,y:100,z:-.1,w:7,d:3.6,h:2.4,c:"#f4c542",tc:"#f4c542"});cub(m,{x:230,y:104.6,z:-.1,w:7,d:3.6,h:2.4,c:"#ffffff",tc:"#f4f4f4"});
  cub(m,{x:268,y:100,z:-.1,w:10,d:5,h:3.4,c:"#e0443e",tc:"#e0443e"});               // xe chở nhiên liệu
});

// ---------- Biệt thự phong cách (chỉ số 25..29 khớp mảng B) ----------
// mái dốc xếp bậc: n bậc, mỗi bậc thu vào st
function vHip(m,x,y,w,d,z,c,tc,n,st,h){
  h=h||1.8;
  for(var k=0;k<n;k++){var a=w-2*k*st,b=d-2*k*st;if(a<=1||b<=1)break;
    cub(m,{x:x+k*st,y:y+k*st,z:z+k*h*.9,w:a,d:b,h:h,c:c,tc:tc||c})}
}
// chóp nón xếp bậc
function vSpire(m,cx,cy,w,z,c,tc,n){
  for(var k=0;k<n;k++){var s=w*(1-k/n);cub(m,{x:cx-s/2,y:cy-s/2,z:z+k*2.2,w:s,d:s,h:2.3,c:c,tc:tc||c})}
}
function vSak(m,x,y,t,s){
  cub(m,{x:x+s/2-1,y:y+s/2-1,z:1,w:2,d:2,h:t,c:"#6b4423"});
  cub(m,{x:x,y:y,z:1+t,w:s,d:s,h:s*.8,c:"#f4a6c0",tc:"#fbd0df"});
  cub(m,{x:x+s*.2,y:y+s*.2,z:1+t+s*.8,w:s*.6,d:s*.6,h:s*.3,c:"#f08fb0",tc:"#f9c2d6"});
}
MODELS.push(
 // 25 · Địa Trung Hải: tường trắng, mái ngói cam, mái vòm xanh, mái hiên sọc, hồ bơi
 function(m){
  vLawn(m);vPool(m,4,44,28,12,"#f3f1ea");
  cub(m,{x:8,y:8,z:1,w:48,d:28,h:12,c:"#fbf6ea",win:vWin("#fbf6ea",8,6),gloss:1});
  vHip(m,6,6,52,32,13,"#d9693a","#ec8a58",3,3);
  cub(m,{x:16,y:12,z:19,w:32,d:20,h:9,c:"#f6efdd",win:vWin("#f6efdd",8,9)});
  vHip(m,13,9,38,26,28,"#d9693a","#ec8a58",4,3);
  cub(m,{x:12,y:36,z:7,w:40,d:5,h:1,c:"#2f6fb5",stripe:{a:"#2f6fb5",b:"#ffffff",w:5},tc:"#2f6fb5"});
  cub(m,{x:12,y:39.6,z:1,w:1.6,d:1.6,h:6,c:"#ffffff"});cub(m,{x:50.4,y:39.6,z:1,w:1.6,d:1.6,h:6,c:"#ffffff"});
  cub(m,{x:52,y:34,z:1,w:9,d:9,h:24,c:"#fbf6ea",win:vWin("#fbf6ea",4.5,6),gloss:1});
  cub(m,{x:51,y:33,z:25,w:11,d:11,h:1.4,c:"#2f6fb5",tc:"#4a8fd6"});
  vSpire(m,56.5,38.5,8,26.4,"#2f6fb5","#4a8fd6",3);
  cub(m,{x:36,y:44,z:1,w:6,d:2.6,h:1,c:"#ffffff"});cub(m,{x:44,y:44,z:1,w:6,d:2.6,h:1,c:"#ffffff"});
  cub(m,{x:18,y:20.4,z:3,w:6,d:.6,h:5,c:"#2f6fb5"});cub(m,{x:40,y:20.4,z:3,w:6,d:.6,h:5,c:"#2f6fb5"});
  vTr(m,2,24,8,6);vTr(m,2,58,7,5);vTr(m,56,52,9,6);
 },
 // 26 · Nhiệt đới: nhà sàn gỗ, mái tranh, bậc thang, hồ bơi, cọ
 function(m){
  var i;
  vLawn(m,1);vPool(m,34,42,24,14,"#e8d9b8");
  [[8,10],[8,34],[30,10],[30,34],[52,10],[52,34]].forEach(function(p){cub(m,{x:p[0],y:p[1],z:1,w:2,d:2,h:6.4,c:"#6b4a2f"})});
  cub(m,{x:6,y:8,z:7,w:52,d:30,h:1.2,c:"#a8733f",tc:"#c18b52"});
  cub(m,{x:10,y:12,z:8.2,w:30,d:22,h:9,c:"#c99a62",win:{g:"#9fd1e6",f:"#c99a62",fx:2,pw:8,gh:5,ph:9}});
  cub(m,{x:42,y:14,z:8.2,w:14,d:16,h:8,c:"#b88650",win:{g:"#9fd1e6",f:"#b88650",fx:2,pw:7,gh:5,ph:8}});
  vHip(m,6,8,38,30,17.2,"#c9a24d","#e0bd68",5,3.2,2.2);
  vHip(m,39,11,20,22,16.2,"#c9a24d","#e0bd68",4,2.6,2);
  cub(m,{x:26,y:38,z:1,w:6,d:2,h:6,c:"#a8733f",tc:"#c18b52"});
  cub(m,{x:26,y:40,z:1,w:6,d:2,h:4,c:"#a8733f",tc:"#c18b52"});
  cub(m,{x:26,y:42,z:1,w:6,d:2,h:2,c:"#a8733f",tc:"#c18b52"});
  for(i=0;i<2;i++)cub(m,{x:36+i*10,y:57,z:1.7,w:6,d:2.4,h:1,c:"#ffffff"});
  cub(m,{x:12,y:38.4,z:8.2,w:12,d:.6,h:3,c:"#6b4a2f"});
  palm(m,6,46);palm(m,12,58);palm(m,60,60);palm(m,4,30);
  vTr(m,56,38,8,6);
 },
 // 27 · Nhật Bản: nhà gỗ mái cong 2 tầng, vườn sỏi, ao + cầu đỏ, cổng torii, hoa anh đào
 function(m){
  vLawn(m,1);
  cub(m,{x:2,y:34,z:1,w:60,d:28,h:.3,c:"#e6e0d0",tc:"#f0ebde"});
  cub(m,{x:4,y:40,z:1.3,w:26,d:16,h:.3,c:"#38c0e8",tc:"#8fe3ff"});
  cub(m,{x:15,y:38.6,z:1.6,w:5,d:18.8,h:1.2,c:"#c0392b",tc:"#d9503f"});
  cub(m,{x:15,y:38.6,z:2.8,w:.8,d:18.8,h:1.6,c:"#8c2a20"});cub(m,{x:19.2,y:38.6,z:2.8,w:.8,d:18.8,h:1.6,c:"#8c2a20"});
  cub(m,{x:10,y:8,z:1,w:44,d:24,h:3,c:"#8c8577",tc:"#a39c8d"});
  cub(m,{x:12,y:10,z:4,w:40,d:20,h:9,c:"#f3ecdc",win:{g:"#e9dfc4",f:"#6b4a2f",fx:2,pw:7,gh:5,ph:9},gloss:0});
  vHip(m,6,6,52,28,13,"#4a4f58","#6a707a",4,3.2,2);
  [[5,5],[56,5],[5,31],[56,31]].forEach(function(p){cub(m,{x:p[0],y:p[1],z:13.6,w:3,d:3,h:2.4,c:"#4a4f58",tc:"#6a707a"})});
  cub(m,{x:20,y:14,z:19,w:24,d:12,h:7,c:"#f3ecdc",win:{g:"#e9dfc4",f:"#6b4a2f",fx:2,pw:6,gh:4.5,ph:7}});
  vHip(m,16,10,32,20,26,"#4a4f58","#6a707a",3,3.4,1.8);
  cub(m,{x:46,y:46,z:1,w:2,d:2,h:12,c:"#d63b3b"});cub(m,{x:56,y:46,z:1,w:2,d:2,h:12,c:"#d63b3b"});
  cub(m,{x:44.5,y:46,z:9.5,w:15,d:2,h:2,c:"#d63b3b"});
  cub(m,{x:43,y:45.7,z:12,w:18,d:2.6,h:1.4,c:"#26262b",tc:"#3a3a42"});
  cub(m,{x:36,y:36,z:1.3,w:3,d:3,h:3,c:"#9aa3a0"});cub(m,{x:35,y:35,z:4.3,w:5,d:5,h:1,c:"#8f9895"});
  vSak(m,2,56,6,9);vSak(m,34,52,6,9);vSak(m,54,30,6,9);vSak(m,2,24,5,8);
 },
 // 28 · Kính Mặt Nước: hiện đại, hộp kính trên hồ nước, tấm sàn trắng đua, vườn mái, lối đi gỗ
 function(m){
  vLawn(m,1);
  cub(m,{x:3,y:12,z:1,w:58,d:46,h:.5,c:"#38c0e8",tc:"#8fe3ff"});
  cub(m,{x:26,y:38,z:1.2,w:10,d:26,h:.9,c:"#a8733f",tc:"#c18b52"});
  [[8,16],[8,34],[50,16],[50,34],[30,16]].forEach(function(p){cub(m,{x:p[0],y:p[1],z:1,w:2,d:2,h:6,c:"#e5e4e2"})});
  cub(m,{x:10,y:16,z:1.5,w:42,d:22,h:5.5,c:"#bfe3f5",win:{g:"#5fa3cf",f:"#e9eef2",fx:1,pw:12,gh:5,ph:5.5},gloss:1});
  cub(m,{x:6,y:12,z:7,w:50,d:30,h:1.6,c:"#f4f4f2",tc:"#ffffff"});
  cub(m,{x:20,y:18,z:8.6,w:38,d:20,h:6.5,c:"#bfe3f5",win:{g:"#5fa3cf",f:"#e9eef2",fx:1,pw:13,gh:5.5,ph:6.5},gloss:1});
  cub(m,{x:16,y:14,z:15.1,w:46,d:28,h:1.6,c:"#3a3f47",tc:"#5a616c"});
  cub(m,{x:20,y:18,z:16.7,w:12,d:10,h:1.4,c:"#3f9a4a",tc:"#5cc06a"});
  cub(m,{x:36,y:30,z:16.7,w:8,d:8,h:1.4,c:"#3f9a4a",tc:"#5cc06a"});
  cub(m,{x:8,y:28,z:8.6,w:12,d:12,h:.8,c:"#a8733f",tc:"#c18b52"});
  cub(m,{x:9,y:29,z:9.4,w:4,d:2.4,h:1,c:"#ffffff"});
  vTr(m,2,50,8,6);vTr(m,52,52,8,6);vTr(m,56,2,8,6);vTr(m,2,2,7,5);
 },
 // 29 · Lâu đài châu Âu: hào nước, tường thành, 4 tháp chóp, tòa chính và tháp vàng
 function(m){
  var i;
  vLawn(m,1);
  cub(m,{x:2,y:2,z:1,w:60,d:60,h:.4,c:"#38c0e8",tc:"#8fe3ff"});
  cub(m,{x:6,y:6,z:1,w:52,d:52,h:2.4,c:"#bdb6a4",tc:"#d1cabb"});
  cub(m,{x:28,y:58,z:1,w:8,d:5,h:1.8,c:"#8a5a33",tc:"#a8733f"});
  cub(m,{x:8,y:8,z:3.4,w:48,d:4,h:8,c:"#d8cfbd",brick:1});
  cub(m,{x:8,y:52,z:3.4,w:20,d:4,h:8,c:"#d8cfbd",brick:1});cub(m,{x:36,y:52,z:3.4,w:20,d:4,h:8,c:"#d8cfbd",brick:1});
  cub(m,{x:8,y:8,z:3.4,w:4,d:48,h:8,c:"#d8cfbd",brick:1});cub(m,{x:52,y:8,z:3.4,w:4,d:48,h:8,c:"#d8cfbd",brick:1});
  cub(m,{x:28,y:52,z:11,w:8,d:4,h:2.4,c:"#bdb6a4",tc:"#d1cabb"});
  [[6,6],[48,6],[6,48],[48,48]].forEach(function(p,k){
    cub(m,{x:p[0],y:p[1],z:3.4,w:10,d:10,h:20,c:"#d3c9b5",win:{g:"#8c6a4a",f:"#d3c9b5",fx:1,pw:5,gh:3,ph:7},gloss:0});
    cub(m,{x:p[0]-.8,y:p[1]-.8,z:23.4,w:11.6,d:11.6,h:1.4,c:"#a39b87",tc:"#bdb6a4"});
    vSpire(m,p[0]+5,p[1]+5,10,24.8,k%2?"#2f6fb5":"#b0302a",k%2?"#4a8fd6":"#d0493f",5);
  });
  cub(m,{x:20,y:18,z:3.4,w:24,d:24,h:22,c:"#e8dfcc",win:{g:"#8fb8d8",f:"#e8dfcc",fx:2,pw:7,gh:5,ph:7},gloss:1});
  cub(m,{x:18,y:16,z:25.4,w:28,d:28,h:1.6,c:"#b0302a",tc:"#d0493f"});
  vHip(m,20,18,24,24,27,"#b0302a","#d0493f",4,3,2);
  cub(m,{x:28,y:26,z:25.4,w:8,d:8,h:14,c:"#e8dfcc",win:{g:"#8fb8d8",f:"#e8dfcc",fx:1,pw:4,gh:3.5,ph:7}});
  vSpire(m,32,30,9,39.4,"#d4af37","#f0cf63",5);
  cub(m,{x:31.2,y:29.2,z:50.4,w:1.6,d:1.6,h:6,c:"#f0cf63"});cub(m,{x:32.8,y:29.5,z:54.4,w:5,d:.6,h:2.8,c:"#d6212b"});
  for(i=0;i<3;i++)cub(m,{x:20+i*8,y:42,z:3.4,w:1.6,d:1.6,h:12,c:"#fff6d8",tc:"#f0cf63"});
 }
);

// ---------- Biệt thự nhà ở (chỉ số 30..34 khớp mảng B, xây được trên mọi mảnh đất thường) ----------
function vPine(m,x,y,s){
  cub(m,{x:x-1,y:y-1,z:1,w:2,d:2,h:4,c:"#6b4423"});
  vSpire(m,x,y,s,5,"#2f7a46","#4aa062",5);
}
function vHedge(m,x,y,w,d){cub(m,{x:x,y:y,z:1,w:w,d:d,h:2.2,c:"#2f7a3a",tc:"#4aa653"})}
function vFlower(m,x,y,c){cub(m,{x:x,y:y,z:1,w:2.2,d:2.2,h:1.4,c:c,tc:c})}
MODELS.push(
 // 30 · Vườn Xanh: nhà vườn mái ngói đỏ, hiên gỗ, ống khói, hàng rào trắng, luống hoa
 function(m){
  vLawn(m,1);
  cub(m,{x:26,y:36,z:1,w:8,d:24,h:.3,c:"#e8dfc8"});
  cub(m,{x:10,y:10,z:1,w:40,d:26,h:9,c:"#f7efdc",win:vWin("#f7efdc",8,9),gloss:1});
  vHip(m,8,8,44,30,10,"#b9552f","#d4733f",4,3.4,2);
  cub(m,{x:38,y:12,z:11,w:4,d:4,h:9,c:"#a8654a",brick:1});
  cub(m,{x:36,y:11,z:20,w:6,d:6,h:1,c:"#6b4a3a"});
  cub(m,{x:20,y:35,z:1,w:20,d:6,h:.8,c:"#c99a62",tc:"#dcb27a"});
  cub(m,{x:20.4,y:39,z:1.8,w:1.6,d:1.6,h:6,c:"#ffffff"});cub(m,{x:38,y:39,z:1.8,w:1.6,d:1.6,h:6,c:"#ffffff"});
  cub(m,{x:18,y:34,z:8,w:24,d:8,h:1.2,c:"#b9552f",tc:"#d4733f"});
  cub(m,{x:4,y:58,z:1,w:56,d:.8,h:2.2,c:"#ffffff"});
  cub(m,{x:4,y:44,z:1,w:.8,d:14,h:2.2,c:"#ffffff"});cub(m,{x:59.2,y:44,z:1,w:.8,d:14,h:2.2,c:"#ffffff"});
  vFlower(m,8,46,"#f06292");vFlower(m,12,50,"#ffd54f");vFlower(m,8,54,"#ffffff");vFlower(m,14,46,"#ba68c8");
  vFlower(m,46,48,"#f06292");vFlower(m,50,52,"#ffd54f");vFlower(m,54,46,"#ffffff");vFlower(m,46,54,"#ba68c8");
  vTr(m,2,26,9,6);vTr(m,54,24,9,6);vTr(m,52,38,8,5);
 },
 // 31 · Gỗ Alpine: chalet 2 tầng chân đá, tường gỗ, mái dốc phủ tuyết, ban công, thông
 function(m){
  vLawn(m,1);
  cub(m,{x:8,y:10,z:1,w:46,d:28,h:4,c:"#9a958a",brick:1});
  cub(m,{x:8,y:10,z:5,w:46,d:28,h:9,c:"#a8703f",win:vWin("#a8703f",8,9),gloss:1});
  cub(m,{x:12,y:12,z:14,w:38,d:24,h:8,c:"#b97d48",win:vWin("#b97d48",8,8)});
  cub(m,{x:12,y:36,z:14,w:34,d:5,h:.8,c:"#6b4423",tc:"#8a5a33"});
  cub(m,{x:12,y:40.4,z:14.8,w:34,d:.6,h:2.6,c:"#6b4423"});
  cub(m,{x:12,y:36,z:14.8,w:.6,d:5,h:2.6,c:"#6b4423"});cub(m,{x:45.4,y:36,z:14.8,w:.6,d:5,h:2.6,c:"#6b4423"});
  vHip(m,8,8,50,32,22,"#4a2f1c","#6b4529",6,2.6,2.2);
  vHip(m,10,10,46,28,23,"#f5f8fb","#ffffff",2,2.6,1);
  cub(m,{x:44,y:14,z:22,w:5,d:5,h:8,c:"#8c877c",brick:1});
  cub(m,{x:43,y:13,z:30,w:7,d:7,h:1,c:"#f5f8fb",tc:"#ffffff"});
  cub(m,{x:22,y:38,z:1,w:6,d:2,h:3,c:"#8c877c",brick:1});cub(m,{x:22,y:40,z:1,w:6,d:2,h:2,c:"#8c877c",brick:1});
  cub(m,{x:48,y:40,z:1,w:8,d:3,h:2,c:"#6b4423"});cub(m,{x:48.5,y:40.5,z:3,w:7,d:2,h:1.2,c:"#8a5a33"});
  vPine(m,4,50,10);vPine(m,12,56,8);vPine(m,56,48,10);vPine(m,4,24,8);vPine(m,58,26,8);
 },
 // 32 · Tân Cổ Điển: tòa trắng ngà, 4 cột & đầu hồi, 2 cánh phụ, mái xám, đài phun nước
 function(m){
  vLawn(m,1);
  cub(m,{x:12,y:8,z:1,w:40,d:28,h:15,c:"#f4eee0",win:vWin("#f4eee0",8,7.5),gloss:1});
  cub(m,{x:2,y:12,z:1,w:12,d:22,h:10,c:"#efe8d6",win:vWin("#efe8d6",6,10)});
  cub(m,{x:50,y:12,z:1,w:12,d:22,h:10,c:"#efe8d6",win:vWin("#efe8d6",6,10)});
  cub(m,{x:0,y:10,z:11,w:16,d:26,h:1.6,c:"#5b6573",tc:"#7a8494"});
  cub(m,{x:48,y:10,z:11,w:16,d:26,h:1.6,c:"#5b6573",tc:"#7a8494"});
  vHip(m,10,6,44,32,16,"#5b6573","#7a8494",3,3.4,2.2);
  var i;
  for(i=0;i<4;i++)cub(m,{x:20+i*7.6,y:37,z:1,w:2,d:2,h:14,c:"#ffffff",tc:"#f0cf63"});
  cub(m,{x:18,y:35.5,z:15,w:28,d:5.5,h:1.2,c:"#fffaf0",tc:"#ffffff"});
  cub(m,{x:20,y:36,z:16.2,w:24,d:4.5,h:1.2,c:"#fffaf0",tc:"#ffffff"});
  cub(m,{x:24,y:36,z:17.4,w:16,d:4.5,h:1.2,c:"#fffaf0",tc:"#ffffff"});
  cub(m,{x:28,y:36,z:18.6,w:8,d:4.5,h:1.2,c:"#fffaf0",tc:"#ffffff"});
  cub(m,{x:17,y:40,z:1,w:30,d:3,h:.6,c:"#e8dfc8"});cub(m,{x:19,y:38.5,z:1,w:26,d:2,h:.4,c:"#e8dfc8"});
  cub(m,{x:26,y:47,z:1,w:12,d:10,h:1.2,c:"#e8dfc8",tc:"#f4eee0"});
  cub(m,{x:27,y:48,z:2.2,w:10,d:8,h:.3,c:"#38c0e8",tc:"#8fe3ff"});
  cub(m,{x:31,y:51,z:2.2,w:2,d:2,h:4,c:"#f0cf63"});
  vHedge(m,4,46,16,2.4);vHedge(m,44,46,16,2.4);vHedge(m,4,58,18,2.4);vHedge(m,42,58,18,2.4);
  vTr(m,2,38,9,6);vTr(m,54,38,9,6);
 },
 // 33 · Hiện đại mái bằng: 2 khối trắng lệch tầng, ốp gỗ, kính lớn, sân thượng cây, hồ bơi
 function(m){
  vLawn(m,1);vPool(m,8,42,30,12,"#eceff1");
  cub(m,{x:6,y:10,z:1,w:36,d:24,h:9,c:"#f2f3f5",win:{g:"#8cc6e8",f:"#f2f3f5",fx:1.2,pw:12,gh:6,ph:9},gloss:1});
  cub(m,{x:5.6,y:9.7,z:1,w:10.4,d:24.6,h:9.15,c:"#b07a48",tc:"#c89560"}); // ốp gỗ nhô ra khỏi mặt tường để không trùng mặt phẳng
  cub(m,{x:20,y:8,z:10,w:42,d:22,h:8,c:"#e8eaee",win:{g:"#8cc6e8",f:"#e8eaee",fx:1.2,pw:14,gh:5.5,ph:8},gloss:1});
  cub(m,{x:58,y:26,z:1,w:2,d:2,h:9.3,c:"#3a3f47"});
  cub(m,{x:18,y:6,z:18,w:46,d:26,h:1.4,c:"#3a3f47",tc:"#5a616c"});
  cub(m,{x:4,y:8,z:10.15,w:16.4,d:28,h:.5,c:"#b07a48",tc:"#c89560"});
  cub(m,{x:6,y:14,z:10.5,w:6,d:8,h:1.4,c:"#3f9a4a",tc:"#5cc06a"});
  cub(m,{x:4,y:35.4,z:10.5,w:16,d:.6,h:2.4,c:"#bfe3f5"});
  cub(m,{x:44,y:36,z:1,w:16,d:20,h:.5,c:"#d9dadc",tc:"#eceded"});
  cub(m,{x:46,y:40,z:1.5,w:8,d:4,h:3,c:"#c0392b",tc:"#d9503f"});
  vTr(m,52,50,8,6);vTr(m,58,56,8,5);vTr(m,2,58,7,5);vTr(m,2,2,7,5);
 },
 // 34 · Kiểu Pháp: tòa đá kem, mái mansard xanh xám, cửa sổ mái, tháp chóp, vườn hàng rào
 function(m){
  vLawn(m,1);
  cub(m,{x:26,y:44,z:1,w:12,d:18,h:.3,c:"#e8dfc8"});
  cub(m,{x:16,y:8,z:1,w:32,d:26,h:14,c:"#efe6d2",win:vWin("#efe6d2",8,7),gloss:1});
  cub(m,{x:6,y:8,z:1,w:12,d:34,h:14,c:"#efe6d2",win:vWin("#efe6d2",6,7)});
  cub(m,{x:46,y:8,z:1,w:12,d:34,h:14,c:"#efe6d2",win:vWin("#efe6d2",6,7)});
  vHip(m,4,6,16,38,15,"#4f6a86","#6d8aa8",3,2.4,2.2);
  vHip(m,44,6,16,38,15,"#4f6a86","#6d8aa8",3,2.4,2.2);
  vHip(m,14,6,36,30,15,"#4f6a86","#6d8aa8",4,3.2,2.2);
  [[20,31],[38,31]].forEach(function(p){
    cub(m,{x:p[0],y:p[1],z:15.4,w:5,d:3,h:4,c:"#efe6d2",win:{g:"#8fb8d8",f:"#efe6d2",fx:1,pw:5,gh:3,ph:4}});
    cub(m,{x:p[0]-.6,y:p[1]-.6,z:19.4,w:6.2,d:4.2,h:1.1,c:"#4f6a86",tc:"#6d8aa8"});
  });
  cub(m,{x:26,y:31,z:1,w:12,d:10,h:22,c:"#f3ead6",win:vWin("#f3ead6",6,7),gloss:1});
  vSpire(m,32,36,14,23,"#4f6a86","#6d8aa8",5);
  cub(m,{x:31.2,y:35.2,z:34.2,w:1.6,d:1.6,h:4,c:"#f0cf63"});
  cub(m,{x:20,y:12,z:21,w:3,d:3,h:6,c:"#a8654a",brick:1});cub(m,{x:41,y:12,z:21,w:3,d:3,h:6,c:"#a8654a",brick:1});
  cub(m,{x:6,y:42,z:1,w:12,d:.8,h:3,c:"#efe6d2"});cub(m,{x:46,y:42,z:1,w:12,d:.8,h:3,c:"#efe6d2"});
  vHedge(m,4,48,18,3);vHedge(m,42,48,18,3);vHedge(m,4,57,20,3);vHedge(m,40,57,20,3);
  cub(m,{x:29,y:55,z:1,w:6,d:5,h:1,c:"#e8dfc8",tc:"#f4eee0"});cub(m,{x:30,y:56,z:2,w:4,d:3,h:.3,c:"#38c0e8",tc:"#8fe3ff"});
  vTr(m,58,46,9,6);vTr(m,0,46,9,6);
 }
);

// ---------- Giải trí: Rạp chiếu phim (chỉ số 35 khớp mảng B) ----------
MODELS.push(
 // 35 · Rạp chiếu phim: khối hộp chiếu phim, mái hiên sọc đỏ trắng, bảng hiệu đứng, quầy bắp rang, quảng trường
 function(m){
  var i;
  cub(m,{x:0,y:0,z:0,w:64,d:64,h:1,c:"#8a8f98",tc:"#a3a8b0"});
  cub(m,{x:2,y:44,z:1,w:60,d:18,h:.3,c:"#c9ccd2",tc:"#dcdfe4"});
  cub(m,{x:6,y:6,z:1,w:52,d:32,h:18,c:"#3a2430",win:{g:"#6fa8cf",f:"#3a2430",fx:2,pw:18,gh:5,ph:18},gloss:1});
  cub(m,{x:4,y:4,z:19,w:56,d:36,h:1.6,c:"#2a2a30",tc:"#44444c"});
  cub(m,{x:6,y:6,z:20.6,w:24,d:26,h:6,c:"#2a2a30",tc:"#44444c"});
  cub(m,{x:12,y:38,z:1,w:40,d:6,h:.5,c:"#c0392b",tc:"#d9503f"});
  cub(m,{x:10,y:36,z:9,w:44,d:8,h:2.4,c:"#d63b3b",stripe:{a:"#d63b3b",b:"#ffffff",w:6},tc:"#d63b3b"});
  for(i=0;i<7;i++)cub(m,{x:11+i*7,y:43.4,z:8.2,w:1.6,d:1.6,h:1.6,c:"#ffd24a",tc:"#fff0a8"});
  cub(m,{x:12,y:36.4,z:1,w:2,d:2,h:8,c:"#fff6d8"});cub(m,{x:50,y:36.4,z:1,w:2,d:2,h:8,c:"#fff6d8"});
  [[11,8],[22,8],[42,8],[53,8]].forEach(function(p,k){cub(m,{x:p[0]-1,y:37,z:3.4,w:5,d:.6,h:5.4,c:["#d63b3b","#2f6fb5","#f2b01e","#3f9a4a"][k]})});
  cub(m,{x:56,y:30,z:1,w:4,d:4,h:26,c:"#d63b3b",tc:"#f0615b"});
  cub(m,{x:52,y:28.6,z:20,w:12,d:1.4,h:9,c:"#2a2a30",tc:"#44444c"});
  cub(m,{x:53,y:28.2,z:21,w:10,d:.6,h:7,c:"#ffd24a",tc:"#fff0a8"});
  cub(m,{x:2,y:46,z:1,w:10,d:8,h:6,c:"#f2f2f2",win:{g:"#8cc7ea",f:"#f2f2f2",fx:1,pw:5,gh:3,ph:6}});
  cub(m,{x:1,y:45,z:7,w:12,d:10,h:1.2,c:"#d63b3b",stripe:{a:"#d63b3b",b:"#ffffff",w:3},tc:"#d63b3b"});
  cub(m,{x:48,y:48,z:1,w:6,d:6,h:2.6,c:"#ffffff",stripe:{a:"#d63b3b",b:"#ffffff",w:3}});
  cub(m,{x:47,y:47,z:3.6,w:8,d:8,h:1.4,c:"#ffd24a",tc:"#fff0a8"});
  cub(m,{x:30,y:50,z:1.3,w:6,d:6,h:.5,c:"#2a2a30",tc:"#44444c"});
  // biển chữ CINEMA (phông pixel 5x7) đặt trên mái, hướng ra mặt tiền
  var G={C:["01110","10001","10000","10000","10000","10001","01110"],I:["11111","00100","00100","00100","00100","00100","11111"],N:["10001","11001","10101","10101","10011","10001","10001"],E:["11111","10000","10000","11110","10000","10000","11111"],M:["10001","11011","10101","10101","10001","10001","10001"],A:["01110","10001","10001","11111","10001","10001","10001"]},
      u=1.15,lx=8.1,lz=21.6,r,c,a,b,rowS;
  cub(m,{x:6,y:35,z:20.6,w:44,d:1.6,h:10,c:"#1b1b20",tc:"#33333b"});
  "CINEMA".split("").forEach(function(ch,k){
    for(r=0;r<7;r++){
      rowS=G[ch][r];c=0;
      while(c<5){
        if(rowS[c]==="1"){a=c;while(c<5&&rowS[c]==="1")c++;
          cub(m,{x:lx+k*6.9+a*u,y:36.6,z:lz+(6-r)*u,w:(c-a)*u,d:.6,h:u,c:"#ffffff",tc:"#ffffff"});
        }else c++;
      }
    }
  });
  tree(m,58,52,6,7,1);tree(m,16,54,6,7,1);
 }
);

// ---------- Giải trí: Công viên giải trí (chỉ số 36 khớp mảng B) ----------
// Mô hình phủ khu đất 3 mảnh xếp dọc: gốc (0,0) là góc ô đầu tiên, vùng đất rộng khoảng x -8..142, y -8..232 (phía bắc y nhỏ, cổng vào ở phía nam).
// đường thẳng trong mặt phẳng x-z (y cố định) dựng bằng chuỗi khối nhỏ
function pkLine(m,x1,z1,x2,z2,y,t,c,tc){
  var n=Math.max(1,Math.ceil(Math.max(Math.abs(x2-x1),Math.abs(z2-z1))/(t*.8))),i,px,pz;
  for(i=0;i<=n;i++){px=x1+(x2-x1)*i/n;pz=z1+(z2-z1)*i/n;cub(m,{x:px-t/2,y:y-t/2,z:pz-t/2,w:t,d:t,h:t,c:c,tc:tc||c})}
}
// hình bát giác gần tròn từ 3 khối chồng nhau (r = nửa chiều rộng)
function pkOct(m,cx,cy,r,z,h,c,tc){
  tc=tc||c;
  cub(m,{x:cx-r,y:cy-r*.7,z:z,w:2*r,d:1.4*r,h:h,c:c,tc:tc});
  cub(m,{x:cx-r*.7,y:cy-r,z:z,w:1.4*r,d:2*r,h:h,c:c,tc:tc});
  cub(m,{x:cx-r*.87,y:cy-r*.87,z:z,w:1.74*r,d:1.74*r,h:h,c:c,tc:tc});
}
// nội suy tuyến tính độ cao ray theo toạ độ dọc đường
function pkY(pts,a){
  for(var i=1;i<pts.length;i++)if(a<=pts[i][0]||i===pts.length-1)return pts[i-1][1]+(pts[i][1]-pts[i-1][1])*Math.max(0,Math.min(1,(a-pts[i-1][0])/(pts[i][0]-pts[i-1][0])));
}
// một cạnh đường ray tàu lượn: ax=1 chạy dọc trục x tại y=fixed, ax=0 chạy dọc trục y tại x=fixed; pts: [[toạ độ, độ cao]...]
function pkTrack(m,ax,fixed,a0,a1,pts){
  var n=Math.max(1,Math.round((a1-a0)/4)),s=(a1-a0)/n,i,p,z0,z1,lo,hh,mid;
  for(i=0;i<n;i++){
    p=a0+i*s;z0=pkY(pts,p);z1=pkY(pts,p+s);lo=Math.min(z0,z1);hh=1.6+Math.abs(z1-z0);
    if(ax)cub(m,{x:p,y:fixed-1.8,z:lo,w:s+.2,d:3.6,h:hh,c:"#d63b3b",tc:"#ff7a6b"});
    else cub(m,{x:fixed-1.8,y:p,z:lo,w:3.6,d:s+.2,h:hh,c:"#d63b3b",tc:"#ff7a6b"});
    if(i%2===0&&lo>3.5){mid=p+s/2;cub(m,{x:(ax?mid:fixed)-.7,y:(ax?fixed:mid)-.7,z:.8,w:1.4,d:1.4,h:lo-.8,c:"#f2f2f2",tc:"#ffffff"})}
  }
}
MODELS.push(function(m){
  var i,k,a,px,pz,py,r,c,a2,rowS,u,
      CL=["#e8453c","#f2b01e","#2f9ae0","#3fb35c"];
  // ===== nền: cỏ + quảng trường lát gạch phía nam + nền các trò chơi =====
  cub(m,{x:-6,y:-6,z:0,w:146,d:236,h:.8,c:"#5fae4f",tc:"#79c862"});
  cub(m,{x:-6,y:146,z:.8,w:146,d:84,h:.3,c:"#e6dcc3",tc:"#f1e9d4"});
  cub(m,{x:78,y:14,z:.8,w:54,d:36,h:.3,c:"#e6dcc3",tc:"#f1e9d4"});   // nền vòng quay
  cub(m,{x:8,y:12,z:.8,w:30,d:32,h:.3,c:"#e6dcc3",tc:"#f1e9d4"});    // nền tháp rơi
  cub(m,{x:42,y:22,z:.8,w:42,d:30,h:.3,c:"#e6dcc3",tc:"#f1e9d4"});   // nền thuyền hải tặc
  cub(m,{x:90,y:98,z:.8,w:34,d:34,h:.3,c:"#e6dcc3",tc:"#f1e9d4"});   // nền xích đu bay
  cub(m,{x:56,y:50,z:.8,w:14,d:96,h:.3,c:"#e6dcc3",tc:"#f1e9d4"});   // lối đi giữa công viên
  cub(m,{x:56,y:60,z:.8,w:72,d:6,h:.3,c:"#e6dcc3",tc:"#f1e9d4"});
  // ===== TÀU LƯỢN SIÊU TỐC: vòng ray khép kín, đồi dốc đầu tiên cao nhất =====
  pkTrack(m,1,76,10,128,[[10,2],[46,34],[54,34],[76,4],[98,20],[104,20],[128,3]]);   // cạnh bắc: dốc kéo + 2 đồi
  pkTrack(m,0,128,76,140,[[76,3],[90,3],[100,14],[110,3],[120,3],[130,10],[140,3]]); // cạnh đông: đồi nhỏ
  pkTrack(m,1,140,10,128,[[10,3],[40,3],[60,11],[80,3],[128,3]]);                    // cạnh nam
  pkTrack(m,0,10,76,140,[[76,2],[140,3]]);                                           // cạnh tây (nhà ga)
  for(k=0;k<3;k++)cub(m,{x:127-1.5,y:78+k*5.4,z:4.6,w:3,d:4.8,h:2.4,c:k===1?"#2f9ae0":"#f2b01e",tc:"#ffd24a"}); // đoàn tàu trên cạnh đông
  cub(m,{x:14,y:100,z:.8,w:8,d:30,h:1.6,c:"#c9ccd2",tc:"#dcdfe4"});                  // sân ga
  cub(m,{x:12,y:100,z:11,w:12,d:30,h:1.4,c:"#d63b3b",tc:"#f0615b"});                 // mái ga
  [[12,100],[12,128],[22.5,100],[22.5,128]].forEach(function(p){cub(m,{x:p[0],y:p[1],z:.8,w:1.4,d:1.4,h:10.2,c:"#f2f2f2"})});
  // ===== VÒNG QUAY MẶT TRỜI (đu quay khổng lồ): vành đôi, 8 nan hoa, 8 cabin, chân chữ A =====
  var wx=104,wy=34,wz=31,wr=22;
  for(k=0;k<40;k++){a=k*Math.PI/20;px=wx+wr*Math.cos(a);pz=wz+wr*Math.sin(a);
    cub(m,{x:px-1.6,y:wy+1.4,z:pz-1.6,w:3.2,d:1.8,h:3.2,c:"#2f6fb5",tc:"#4a8fd6"});
    cub(m,{x:px-1.6,y:wy-3.2,z:pz-1.6,w:3.2,d:1.8,h:3.2,c:"#2a5f9e",tc:"#3f76bd"});
  }
  for(k=0;k<8;k++){a=k*Math.PI/4;pkLine(m,wx,wz,wx+wr*Math.cos(a),wz+wr*Math.sin(a),wy,1.8,"#f4f4f4","#ffffff")}
  for(k=0;k<8;k++){a=(k+.5)*Math.PI/4;px=wx+wr*Math.cos(a);pz=wz+wr*Math.sin(a);
    cub(m,{x:px-2.6,y:wy-2.2,z:pz-5.2,w:5.2,d:4.4,h:4.6,c:CL[k%4],tc:"#ffffff"});
    cub(m,{x:px-3.2,y:wy-2.8,z:pz-.6,w:6.4,d:5.6,h:.8,c:"#f4f4f4"});
  }
  [wy+8,wy-8].forEach(function(yy){pkLine(m,wx-18,.8,wx,wz,yy,2.4,"#eceef0","#ffffff");pkLine(m,wx+18,.8,wx,wz,yy,2.4,"#eceef0","#ffffff")});
  cub(m,{x:wx-16.5,y:wy-8,z:5.5,w:3,d:16,h:1.6,c:"#d9dde1"});cub(m,{x:wx+13.5,y:wy-8,z:5.5,w:3,d:16,h:1.6,c:"#d9dde1"});
  cub(m,{x:wx-3,y:wy-9,z:wz-3,w:6,d:18,h:6,c:"#f2b01e",tc:"#ffd24a"});
  // ===== THÁP RƠI TỰ DO =====
  cub(m,{x:12,y:16,z:.8,w:20,d:20,h:2,c:"#8a8f98",tc:"#a3a8b0"});
  for(k=0;k<8;k++)cub(m,{x:19,y:23,z:2.8+k*6,w:6,d:6,h:6,c:k%2?"#f4f4f4":"#2f6fb5",tc:"#ffffff"});
  cub(m,{x:15,y:19,z:50.8,w:14,d:14,h:3,c:"#d63b3b",tc:"#f0615b"});
  cub(m,{x:20.5,y:24.5,z:53.8,w:3,d:3,h:6,c:"#f2b01e",tc:"#ffd24a"});
  cub(m,{x:13,y:17,z:20,w:18,d:18,h:2.2,c:"#f2b01e",tc:"#ffd24a"});
  [[13,24],[28.2,24],[21,17],[21,31.2]].forEach(function(p,q){cub(m,{x:p[0],y:p[1],z:16,w:3.8,d:3.8,h:4,c:CL[q]})});
  // ===== THUYỀN HẢI TẶC: khung chữ A, 2 tay đòn, thân thuyền lệch sang một bên =====
  var sx=60,sy=36,sz=24;
  [sy+7,sy-7].forEach(function(yy){pkLine(m,sx-14,.8,sx,sz,yy,2.2,"#9aa3ab","#b9c1c8");pkLine(m,sx+14,.8,sx,sz,yy,2.2,"#9aa3ab","#b9c1c8")});
  cub(m,{x:sx-2,y:sy-9,z:sz-2,w:4,d:18,h:4,c:"#d63b3b",tc:"#f0615b"});
  [sy+3,sy-3].forEach(function(yy){pkLine(m,sx,sz,sx+9,12,yy,1.4,"#6b7480","#8a93a0")});
  cub(m,{x:sx-4,y:sy-4.5,z:8,w:26,d:9,h:2.2,c:"#7a4e2d",tc:"#9a6a3f"});
  cub(m,{x:sx-8,y:sy-4.5,z:10.2,w:32,d:9,h:2.4,c:"#8a5a33",tc:"#a8733f"});
  cub(m,{x:sx-10,y:sy-4.5,z:12.6,w:36,d:9,h:2.2,c:"#c0392b",tc:"#d9503f"});
  cub(m,{x:sx+8.4,y:sy-.6,z:14.8,w:1.2,d:1.2,h:13,c:"#6b4423"});
  cub(m,{x:sx+3,y:sy-.3,z:18,w:11,d:.6,h:9,c:"#f4f4f4",tc:"#ffffff"});
  cub(m,{x:sx+9.6,y:sy-.3,z:25,w:5,d:.6,h:3,c:"#1b1b20",tc:"#33333b"});
  // ===== ĐU QUAY NGỰA GỖ =====
  var cx=62,cy=108;
  pkOct(m,cx,cy,18,.8,2,"#f2ece0","#fffaf0");
  pkOct(m,cx,cy,15,2.8,.8,"#e8453c","#f0615b");
  cub(m,{x:cx-3,y:cy-3,z:3.6,w:6,d:6,h:17,c:"#f2b01e",tc:"#ffd24a"});
  for(k=0;k<8;k++){a=k*Math.PI/4;px=cx+12*Math.cos(a);py=cy+12*Math.sin(a);
    cub(m,{x:px-.6,y:py-.6,z:3.6,w:1.2,d:1.2,h:14,c:"#ffd24a"});
    cub(m,{x:px-1.6,y:py-1,z:5.4,w:3.2,d:2,h:2.4,c:k%2?"#f4f4f4":"#8a5a33"});
    cub(m,{x:px-.8,y:py-.8,z:7.8,w:1.6,d:1.6,h:1.6,c:k%2?"#f4f4f4":"#8a5a33"});
  }
  [[19,"#d63b3b"],[15,"#f4f4f4"],[11,"#d63b3b"],[7,"#f4f4f4"],[3.5,"#d63b3b"]].forEach(function(l,q){pkOct(m,cx,cy,l[0],17.6+q*1.7,1.7,l[1],l[1])});
  cub(m,{x:cx-.8,y:cy-.8,z:26.1,w:1.6,d:1.6,h:5,c:"#ffd24a"});cub(m,{x:cx-1.6,y:cy-1.6,z:31,w:3.2,d:3.2,h:3.2,c:"#ffd24a",tc:"#fff0a8"});
  // ===== XÍCH ĐU BAY =====
  var qx=106,qy=114;
  pkOct(m,qx,qy,10,1.1,1,"#bdb6a4","#d1cabb");
  cub(m,{x:qx-2,y:qy-2,z:2.1,w:4,d:4,h:26,c:"#e9edf1",tc:"#ffffff"});
  pkOct(m,qx,qy,12,28.1,2,"#d63b3b","#f0615b");pkOct(m,qx,qy,7,30.1,2,"#f2b01e","#ffd24a");
  cub(m,{x:qx-1,y:qy-1,z:32.1,w:2,d:2,h:4,c:"#fff6d8"});
  for(k=0;k<8;k++){a=k*Math.PI/4;px=qx+9.5*Math.cos(a);py=qy+9.5*Math.sin(a);
    cub(m,{x:px-.25,y:py-.25,z:15.8,w:.5,d:.5,h:12.3,c:"#cfd6dc"});
    cub(m,{x:px-1.4,y:py-1.4,z:14,w:2.8,d:2.8,h:2.4,c:CL[k%4],tc:"#ffffff"});
  }
  // ===== XE ĐIỆN ĐỤNG =====
  cub(m,{x:4,y:156,z:.8,w:58,d:40,h:.5,c:"#2f5f9e",tc:"#3f76bd"});
  cub(m,{x:2,y:154,z:.8,w:62,d:2.4,h:3,c:"#d63b3b",tc:"#f0615b"});cub(m,{x:2,y:196,z:.8,w:62,d:2.4,h:3,c:"#d63b3b",tc:"#f0615b"});
  cub(m,{x:2,y:154,z:.8,w:2.4,d:44,h:3,c:"#d63b3b",tc:"#f0615b"});cub(m,{x:63.6,y:154,z:.8,w:2.4,d:44,h:3,c:"#d63b3b",tc:"#f0615b"});
  [[12,164],[34,162],[48,170],[16,182],[38,184],[52,190],[26,172]].forEach(function(p,q){
    cub(m,{x:p[0],y:p[1],z:1.3,w:8,d:5.4,h:2.6,c:CL[q%4],tc:CL[q%4]});
    cub(m,{x:p[0]+2.4,y:p[1]+.8,z:3.9,w:3.6,d:3.8,h:1.8,c:"#f4f4f4"});
    cub(m,{x:p[0]+3.8,y:p[1]+2.4,z:5.7,w:.5,d:.5,h:7,c:"#9aa3ab"});
  });
  [[3,155],[64,155],[3,197],[64,197]].forEach(function(p){cub(m,{x:p[0],y:p[1],z:3.8,w:1.4,d:1.4,h:9,c:"#555d66"});cub(m,{x:p[0]-.4,y:p[1]-.4,z:12.8,w:2.2,d:2.2,h:2.2,c:"#ffd24a",tc:"#fff0a8"})});
  // ===== QUẦY HÀNG: kẹo bông, nước giải khát, bắp rang =====
  [["#e8453c",0],["#f2b01e",1],["#2f9ae0",2]].forEach(function(q){
    var x0=76+q[1]*20;
    cub(m,{x:x0,y:162,z:1.1,w:16,d:10,h:6,c:"#f4f4f4",tc:"#ffffff"});
    cub(m,{x:x0-1,y:158,z:9,w:18,d:15,h:1.4,c:q[0],stripe:{a:q[0],b:"#ffffff",w:3},tc:q[0]});
    cub(m,{x:x0,y:168,z:1.1,w:1.2,d:1.2,h:7.9,c:"#fff6d8"});cub(m,{x:x0+14.8,y:168,z:1.1,w:1.2,d:1.2,h:7.9,c:"#fff6d8"});
    cub(m,{x:x0+3,y:168.6,z:7.1,w:10,d:.6,h:1.6,c:q[0]});
  });
  // ===== ĐÀI PHUN NƯỚC =====
  pkOct(m,104,192,14,1.1,2.4,"#bdb6a4","#d1cabb");pkOct(m,104,192,12,3.5,.3,"#38c0e8","#8fe3ff");
  cub(m,{x:102.5,y:190.5,z:3.5,w:3,d:3,h:7,c:"#d1cabb",tc:"#e6e0d0"});cub(m,{x:103.4,y:191.4,z:10.5,w:1.2,d:1.2,h:2.5,c:"#8fe3ff",tc:"#d8f6ff"});
  // ===== CỔNG VÀO: 2 tháp sọc, xà ngang có biển VUI, cờ =====
  [[36,"#d63b3b"],[90,"#2f6fb5"]].forEach(function(t){
    cub(m,{x:t[0],y:216,z:.8,w:14,d:10,h:16,c:t[1],stripe:{a:t[1],b:"#ffffff",w:3.5},tc:t[1]});
    cub(m,{x:t[0]-2,y:214,z:16.8,w:18,d:14,h:2,c:"#f2b01e",tc:"#ffd24a"});
    cub(m,{x:t[0]+3,y:219,z:18.8,w:8,d:4,h:3,c:t[1],tc:t[1]});
    cub(m,{x:t[0]+6.6,y:220.6,z:21.8,w:.8,d:.8,h:8,c:"#6b4423"});cub(m,{x:t[0]+7.4,y:220.4,z:26,w:5,d:.6,h:3,c:"#ffd24a",tc:"#fff0a8"});
  });
  cub(m,{x:50,y:218,z:8,w:40,d:6,h:8,c:"#f2b01e",tc:"#ffd24a"});
  var G={V:["10001","10001","10001","10001","01010","01010","00100"],U:["10001","10001","10001","10001","10001","10001","01110"],I:["11111","00100","00100","00100","00100","00100","11111"]};
  u=.9;
  "VUI".split("").forEach(function(ch,q){
    for(r=0;r<7;r++){rowS=G[ch][r];c=0;
      while(c<5){
        if(rowS[c]==="1"){a2=c;while(c<5&&rowS[c]==="1")c++;
          cub(m,{x:61.6+q*6.1+a2*u,y:224,z:8.9+(6-r)*u,w:(c-a2)*u,d:.6,h:u,c:"#b0302a",tc:"#b0302a"});
        }else c++;
      }
    }
  });
  for(k=0;k<8;k++)cub(m,{x:52+k*5,y:218.6,z:16.1,w:1.6,d:1.6,h:1.6,c:CL[k%4],tc:"#ffffff"});
  // quầy bán vé
  cub(m,{x:64,y:204,z:1.1,w:12,d:8,h:8,c:"#f4f4f4",win:{g:"#8cc7ea",f:"#f4f4f4",fx:1,pw:4,gh:3,ph:8}});
  cub(m,{x:63,y:203,z:9,w:14,d:10,h:1.4,c:"#d63b3b",stripe:{a:"#d63b3b",b:"#ffffff",w:3},tc:"#d63b3b"});
  // bóng bay + đèn đường + cây xanh + bồn hoa
  cub(m,{x:119.7,y:206.7,z:1.1,w:.6,d:.6,h:6,c:"#cfd6dc"});
  [[118,205,9],[121,204,11],[124,206,8.5],[119,208.6,12],[122.6,208,9.5]].forEach(function(b,q){cub(m,{x:b[0],y:b[1],z:b[2],w:3,d:3,h:3.6,c:CL[q%4],tc:"#ffffff"})});
  [[30,148],[100,148],[2,212],[132,150],[130,212]].forEach(function(p){
    cub(m,{x:p[0],y:p[1],z:1.1,w:1,d:1,h:9,c:"#555d66"});cub(m,{x:p[0]-.6,y:p[1]-.6,z:10.1,w:2.2,d:2.2,h:2.2,c:"#ffd24a",tc:"#fff0a8"});
  });
  tree(m,0,52,6,8,.8);tree(m,8,64,6,7,.8);tree(m,128,52,6,8,.8);tree(m,134,62,6,7,.8);tree(m,-2,206,6,7,1.1);tree(m,132,226,6,7,.8);tree(m,70,130,6,7,.8);tree(m,0,144,6,7,.8);
  [[20,58,"#e8453c"],[28,60,"#f2b01e"],[36,58,"#ff8fb5"],[88,56,"#f2b01e"],[96,58,"#e8453c"],[104,56,"#ff8fb5"]].forEach(function(f){cub(m,{x:f[0],y:f[1],z:.8,w:6,d:3.2,h:1.2,c:f[2],tc:f[2]})});
});

// ---------- Biệt thự hiện đại nhà ở (chỉ số 37..41 khớp mảng B) ----------
MODELS.push(
 // 37 · Hộp kính tối giản: hộp trắng 2 tầng, tầng trên lệch, kính toàn bộ mặt tiền, mái bằng viền mỏng, hồ bơi dài
 function(m){
  vLawn(m,1);vPool(m,6,46,34,10,"#eceff1");
  cub(m,{x:6,y:8,z:1,w:44,d:26,h:8,c:"#f4f5f7",win:{g:"#7fb8dc",f:"#f4f5f7",fx:.8,pw:14,gh:6.4,ph:8},gloss:1});
  cub(m,{x:14,y:10,z:9,w:46,d:22,h:8,c:"#2f343b",win:{g:"#8cc6e8",f:"#2f343b",fx:.8,pw:15,gh:6.2,ph:8},gloss:1});
  cub(m,{x:12,y:8,z:17,w:50,d:26,h:1.2,c:"#ffffff",tc:"#ffffff"});
  cub(m,{x:6,y:34,z:1,w:44,d:.6,h:8,c:"#bfe3f5"});
  cub(m,{x:44,y:34,z:1,w:20,d:12,h:.4,c:"#b07a48",tc:"#c89560"});
  cub(m,{x:48,y:38,z:1.4,w:8,d:4,h:2.4,c:"#2f343b",tc:"#4a4f58"});
  cub(m,{x:28,y:58,z:1,w:14,d:5,h:.3,c:"#d9dadc",tc:"#eceded"});
  vTr(m,54,50,8,6);vTr(m,58,56,8,5);vTr(m,2,2,7,5);vTr(m,2,58,7,5);
 },
 // 38 · Chữ L: hai cánh vuông góc ôm sân trong có hồ bơi, mái bằng so le, ốp gỗ, cổng gara
 function(m){
  vLawn(m,1);vPool(m,26,28,22,12,"#eceff1");
  cub(m,{x:20,y:6,z:1,w:16,d:16,h:9,c:"#eef0f3",win:{g:"#8cc6e8",f:"#eef0f3",fx:1.2,pw:13,gh:6,ph:9},gloss:1}); // cánh ngang: x20..36 (x4..20 đã thuộc cánh dọc), phần x36..60 là khối ốp gỗ
  cub(m,{x:4,y:6,z:1,w:16,d:44,h:12,c:"#3a3f47",win:{g:"#8cc6e8",f:"#3a3f47",fx:1.2,pw:11,gh:7.4,ph:12},gloss:1});
  cub(m,{x:2,y:4,z:13,w:20,d:48,h:1.4,c:"#f4f4f4",tc:"#ffffff"});
  cub(m,{x:2,y:4,z:10,w:60,d:20,h:1.2,c:"#f4f4f4",tc:"#ffffff"});
  cub(m,{x:36,y:6,z:1,w:24,d:16,h:9,c:"#b07a48",tc:"#c89560"});
  cub(m,{x:40,y:22.1,z:1,w:16,d:.5,h:7,c:"#8a8f98"}); // cổng gara: nhô ra khỏi mặt gỗ 0.1 để không bị chập (z-fighting) với tường
  cub(m,{x:22,y:50,z:1,w:38,d:12,h:.3,c:"#d9dadc",tc:"#eceded"});
  cub(m,{x:44,y:50,z:1.3,w:8,d:4,h:3,c:"#2f6fb5",tc:"#4a8fd6"});
  vTr(m,56,34,8,6);vTr(m,30,52,8,5);vTr(m,2,56,7,5);
 },
 // 39 · Bê tông mộc: khối bê tông xám thô, mảng gỗ ấm, cửa kính cao, mái bằng nhô, sân đá, cây bụi
 function(m){
  vLawn(m,1);
  cub(m,{x:4,y:44,z:1,w:56,d:16,h:.4,c:"#a9a79f",tc:"#bdbbb2"});
  cub(m,{x:6,y:10,z:1,w:30,d:28,h:16,c:"#9a9a96",tc:"#b0b0ab",brick:1});
  cub(m,{x:34,y:14,z:1,w:26,d:24,h:9,c:"#a8a8a3",tc:"#bdbdb7",brick:1});
  cub(m,{x:10,y:38,z:1,w:20,d:.6,h:12,c:"#7fb8dc"});
  cub(m,{x:36,y:38,z:1,w:22,d:.6,h:7,c:"#7fb8dc"});
  cub(m,{x:34,y:30,z:1,w:20,d:8,h:9,c:"#b07a48",tc:"#c89560"});
  cub(m,{x:2,y:6,z:17,w:38,d:36,h:1.8,c:"#8c8c88",tc:"#a3a39e"});
  cub(m,{x:31,y:10,z:10,w:34,d:32,h:1.6,c:"#8c8c88",tc:"#a3a39e"});
  cub(m,{x:10,y:20,z:17.8,w:12,d:10,h:1.6,c:"#3f9a4a",tc:"#5cc06a"});
  cub(m,{x:14,y:48,z:.7,w:6,d:6,h:2,c:"#4f8f3f",tc:"#6bb356"});cub(m,{x:26,y:50,z:.7,w:5,d:5,h:1.6,c:"#4f8f3f",tc:"#6bb356"});
  vTr(m,56,48,8,6);vTr(m,2,52,7,5);
 },
 // 40 · Penthouse xếp tầng: 3 tầng thu dần, ban công kính, sân thượng có hồ bơi, thang máy
 function(m){
  vLawn(m,1);
  cub(m,{x:6,y:12,z:1,w:52,d:34,h:8,c:"#f1f2f4",win:{g:"#7fb8dc",f:"#f1f2f4",fx:1,pw:13,gh:5.4,ph:8},gloss:1});
  cub(m,{x:4,y:10,z:9,w:56,d:38,h:1.2,c:"#3a3f47",tc:"#5a616c"});
  cub(m,{x:12,y:16,z:10.2,w:40,d:24,h:8,c:"#2f343b",win:{g:"#8cc6e8",f:"#2f343b",fx:1,pw:12,gh:5.4,ph:8},gloss:1});
  cub(m,{x:10,y:14,z:18.2,w:44,d:28,h:1.2,c:"#f4f4f4",tc:"#ffffff"});
  cub(m,{x:18,y:20,z:19.4,w:28,d:16,h:7,c:"#f1f2f4",win:{g:"#8cc6e8",f:"#f1f2f4",fx:1,pw:14,gh:5,ph:7},gloss:1});
  cub(m,{x:16,y:18,z:26.4,w:32,d:20,h:1.2,c:"#3a3f47",tc:"#5a616c"});
  cub(m,{x:6,y:46,z:9.2,w:52,d:.6,h:2.6,c:"#bfe3f5"});
  cub(m,{x:12,y:40,z:19.4,w:6,d:6,h:.3,c:"#38c0e8",tc:"#8fe3ff"});
  cub(m,{x:48,y:34,z:19.4,w:5,d:5,h:6,c:"#8a8f98",tc:"#a3a8b0"});
  cub(m,{x:26,y:48,z:1,w:12,d:12,h:.3,c:"#d9dadc",tc:"#eceded"});
  vTr(m,2,50,8,6);vTr(m,56,52,8,6);vTr(m,2,2,7,5);vTr(m,58,2,7,5);
 },
 // 41 · Năng lượng mặt trời: mái lệch phủ pin mặt trời, tường trắng + kính, ốp gỗ, tuabin gió nhỏ, hồ bơi
 function(m){
  var k;
  vLawn(m,1);vPool(m,36,46,22,10,"#eceff1");
  cub(m,{x:6,y:10,z:1,w:46,d:28,h:11,c:"#f4f5f7",win:{g:"#8cc6e8",f:"#f4f5f7",fx:1,pw:13,gh:6.6,ph:11},gloss:1});
  cub(m,{x:6,y:10,z:1,w:12,d:28,h:11,c:"#b07a48",tc:"#c89560"});
  for(k=0;k<5;k++)cub(m,{x:4,y:8,z:12+k*2.2,w:50,d:32-k*6,h:2.2,c:"#233a63",tc:"#2f5fa8"});
  for(k=0;k<5;k++)cub(m,{x:8+k*9.4,y:10,z:11.2,w:.5,d:24,h:.4,c:"#8fb4e8"});
  cub(m,{x:6,y:38,z:1,w:46,d:.6,h:8,c:"#bfe3f5"});
  cub(m,{x:56,y:12,z:1,w:1.6,d:1.6,h:20,c:"#e8e8ea"});
  cub(m,{x:51.5,y:12.4,z:20.4,w:11,d:.8,h:1.2,c:"#ffffff"});cub(m,{x:56.4,y:12.2,z:15.5,w:.8,d:1.2,h:10,c:"#ffffff"});
  cub(m,{x:56,y:50,z:1,w:8,d:10,h:5,c:"#3f9a4a",tc:"#5cc06a"});
  cub(m,{x:20,y:46,z:1,w:10,d:6,h:.3,c:"#d9dadc",tc:"#eceded"});cub(m,{x:22,y:48,z:1.3,w:6,d:3,h:2.4,c:"#2f9e4f",tc:"#58c775"});
  vTr(m,2,50,8,6);vTr(m,2,2,7,5);
 }
);

// ---------- Tổ hợp Landmark 72 (chỉ số 42 khớp mảng B, chiếm 1 ô 64x64) ----------
// Dựng theo ảnh thật: tháp trung tâm 72 tầng bên phải (kính xanh sáng, nhiều ô sáng đèn vàng, hai tầng kỹ thuật tối màu,
// biển LANDMARK 72 gần đỉnh, cột ăng-ten ở mép phải), hai tháp căn hộ bo tròn bên trái (kính xanh, dải trắng ngang,
// ô sáng đèn vàng, đỉnh viền vàng kem; tháp trước cao hơn tháp sau), đế thương mại thấp có khối mall kính tối phía trước.
MODELS.push(function(m){
  var S0=.5,FH=3.15,FB=4.5,Z0=17.5,k,r,c,a2,rowS,u,
      wT={g:"#2a68b4",f:"#a9c9e8",fx:.25,pw:2.2,gh:FB*.82,ph:FB},
      LIT=["#ffd27a","#ffe3a0","#ffc45a"];
  // cub cục bộ: nhân mọi kích thước (cả cửa sổ, đường kẻ và khối raw) với S0 để cả tổ hợp nằm gọn trong 1 ô
  function cub(par,o){
    var q={},kk,w2;
    for(kk in o)q[kk]=o[kk];
    if(o.raw){
      q.raw=function(out){
        var tmp=[],i,j;o.raw(tmp);
        for(i=0;i<tmp.length;i+=27){
          tmp[i]*=S0;tmp[i+1]*=S0;tmp[i+2]*=S0;tmp[i+7]*=S0;tmp[i+8]*=S0;
          for(j=11;j<15;j++)tmp[i+j]*=S0;
          tmp[i+26]*=S0;
        }
        for(i=0;i<tmp.length;i++)out.push(tmp[i]);
      };
    }else{
      q.x=o.x*S0;q.y=o.y*S0;q.z=(o.z||0)*S0;q.w=o.w*S0;q.d=o.d*S0;q.h=o.h*S0;
      if(o.win){w2={};for(kk in o.win)w2[kk]=o.win[kk];w2.fx*=S0;w2.pw*=S0;w2.gh*=S0;w2.ph*=S0;q.win=w2}
      if(o.stripe){w2={};for(kk in o.stripe)w2[kk]=o.stripe[kk];w2.w*=S0;q.stripe=w2}
    }
    par.l.push({q:q,t:par.t});
  }
  function tr(x,y,hh,sz,z){tree(m,x*S0,y*S0,hh,sz*S0*1.4,z*S0)}
  function seg(cx,cy,w,d,z,fl,wn,col,tc){cub(m,{x:cx-w/2,y:cy-d/2,z:z,w:w,d:d,h:fl*FB,c:col,tc:tc,win:wn,gloss:1});return z+fl*FB}
  function ring(cx,cy,w,d,z){cub(m,{x:cx-w/2-.4,y:cy-d/2-.4,z:z,w:w+.8,d:d+.8,h:FB,c:"#12294a",tc:"#2c4a74",stripe:{a:"#12294a",b:"#355a8c",w:.5}})}
  // ô cửa sổ sáng đèn trên bốn mặt của tháp chữ nhật (mỗi ô là một mặt phẳng nhỏ nổi nhẹ ra khỏi tường)
  function litBox(cx,cy,w,d,fa,fb,seed,skipS){
    cub(m,{raw:function(o){
      var f,j,cl,x0,y0,z0,n,face,len,st,e=.12,hh=FB*.82-.3,dn,cols,nm;
      for(face=0;face<4;face++){
        len=(face<2)?w:d;cols=Math.floor(len/2.2)-0;
        for(f=fa;f<=fb;f++){
          dn=.2+.4*hlh(seed+face,(f>>2)+90);
          for(j=0;j<cols;j++){
            if(skipS&&f>=skipS[0]&&f<=skipS[1])continue;
            if(hlh(seed*13+face*101+j,f)>dn)continue;
            st=fs(hx(LIT[Math.floor(hlh(j+face,f+7)*3)]));
            z0=Z0+f*FB+.12;
            if(face===0){x0=cx-w/2+j*2.2+.4;fq(o,[x0,cy+d/2+e,z0],[x0+1.5,cy+d/2+e,z0],[x0+1.5,cy+d/2+e,z0+hh],[x0,cy+d/2+e,z0+hh],1.5,hh,1,st)}
            else if(face===1){x0=cx-w/2+j*2.2+.4;fq(o,[x0,cy-d/2-e,z0],[x0+1.5,cy-d/2-e,z0],[x0+1.5,cy-d/2-e,z0+hh],[x0,cy-d/2-e,z0+hh],1.5,hh,1,st)}
            else if(face===2){y0=cy-d/2+j*2.2+.4;fq(o,[cx+w/2+e,y0,z0],[cx+w/2+e,y0+1.5,z0],[cx+w/2+e,y0+1.5,z0+hh],[cx+w/2+e,y0,z0+hh],1.5,hh,1,st)}
            else{y0=cy-d/2+j*2.2+.4;fq(o,[cx-w/2-e,y0,z0],[cx-w/2-e,y0+1.5,z0],[cx-w/2-e,y0+1.5,z0+hh],[cx-w/2-e,y0,z0+hh],1.5,hh,1,st)}
          }
        }
      }
    }});
  }
  // mặt cắt tam giác bo tròn 3 góc: tam giác trong bán kính ngoại tiếp Ri, mỗi góc bo cung bán kính rc (flip=1: một đỉnh hướng nam, 0: hướng bắc)
  function tri(cx,cy,Ri,rc,flip){
    var base=flip?Math.PI/2:-Math.PI/2,P=[],v,i,th,ax,ay,a,nx,ny,fx,fy,e,ne,L,j,
        AR=8,vx=[],vy=[],arcs=[];
    for(v=0;v<3;v++){
      th=base+v*Math.PI*2/3;ax=cx+Ri*Math.cos(th);ay=cy+Ri*Math.sin(th);arcs[v]=[];
      for(i=0;i<=AR;i++){a=th-Math.PI/3+i*(Math.PI*2/3)/AR;arcs[v].push([ax+rc*Math.cos(a),ay+rc*Math.sin(a)])}
    }
    for(v=0;v<3;v++){
      for(i=0;i<=AR;i++)P.push(arcs[v][i]);
      e=arcs[v][AR];ne=arcs[(v+1)%3][0];
      L=Math.sqrt((ne[0]-e[0])*(ne[0]-e[0])+(ne[1]-e[1])*(ne[1]-e[1]));
      j=Math.max(1,Math.round(L/3.2));
      for(i=1;i<j;i++)P.push([e[0]+(ne[0]-e[0])*i/j,e[1]+(ne[1]-e[1])*i/j]);
    }
    return P;
  }
  // thân tháp lăng trụ theo đường viền pts (đa giác lồi quanh tâm cx,cy): mỗi cạnh một ô cửa sổ, đổ bóng theo hướng mặt; seed>0 thì thêm ô sáng đèn vàng
  function prism(cx,cy,pts,z,h,col,tc,wn,seed){
    cub(m,{raw:function(o){
      var i,j,n=pts.length,p0,p1,x0,y0,x1,y1,mx,my,nx,ny,l,kk,st,len,q,ts=fs(hx(tc,1.1)),fl=Math.round(h/FH),t0,t1,dn,e=.12,ls,zz;
      for(i=0;i<n;i++){
        p0=pts[i];p1=pts[(i+1)%n];x0=p0[0];y0=p0[1];x1=p1[0];y1=p1[1];
        len=Math.sqrt((x1-x0)*(x1-x0)+(y1-y0)*(y1-y0));if(len<.01)continue;
        nx=y1-y0;ny=-(x1-x0);mx=(x0+x1)/2-cx;my=(y0+y1)/2-cy;
        if(nx*mx+ny*my<0){nx=-nx;ny=-ny}
        l=Math.sqrt(nx*nx+ny*ny);nx/=l;ny/=l;
        kk=.6+.36*Math.max(0,Math.min(1,(nx*.35+ny*.9+1)/2));
        q={c:col,gloss:1,win:{g:wn.g,f:wn.f,fx:wn.fx,pw:len,gh:wn.gh,ph:wn.ph}};
        st=ws(q,kk);
        fq(o,[x0,y0,z],[x1,y1,z],[x1,y1,z+h],[x0,y0,z+h],len,h,1,st);
        fq(o,[cx,cy,z+h],[x0,y0,z+h],[x1,y1,z+h],[x1,y1,z+h],len,len,1,ts);
        if(seed){
          for(j=0;j<fl;j++){
            dn=.18+.4*hlh(seed,(j>>2)+60);
            if(hlh(seed*17+i,j)>dn)continue;
            ls=fs(hx(LIT[Math.floor(hlh(i+3,j+seed)*3)]));zz=z+j*FH+.1;
            t0=.18;t1=.82;
            fq(o,[x0+(x1-x0)*t0+nx*e,y0+(y1-y0)*t0+ny*e,zz],[x0+(x1-x0)*t1+nx*e,y0+(y1-y0)*t1+ny*e,zz],
                 [x0+(x1-x0)*t1+nx*e,y0+(y1-y0)*t1+ny*e,zz+1.7],[x0+(x1-x0)*t0+nx*e,y0+(y1-y0)*t0+ny*e,zz+1.7],len*.64,1.7,1,ls);
          }
        }
      }
    }});
    return z+h;
  }
  // nền quảng trường + đế thương mại (không gian 128x128)
  cub(m,{x:1,y:1,z:-1,w:126,d:126,h:1.3,c:"#cfd4d6",tc:"#dde1e3"});
  cub(m,{x:6,y:6,z:.3,w:116,d:106,h:12.7,c:"#dfe4e8",tc:"#eef1f4",win:{g:"#6f93b3",f:"#dfe4e8",fx:.8,pw:4,gh:3.2,ph:4.2},gloss:1});
  cub(m,{x:4,y:4,z:13,w:120,d:110,h:1,c:"#f4f6f8",tc:"#ffffff"});
  cub(m,{x:10,y:10,z:14,w:108,d:98,h:3.5,c:"#cfd7de",tc:"#e6ebef",win:{g:"#8fb3cf",f:"#cfd7de",fx:.8,pw:4,gh:2,ph:3.5}});
  cub(m,{x:8,y:8,z:17.5,w:112,d:102,h:.4,c:"#dfe5ea",tc:"#eef2f5"});
  // mall thấp nằm giữa hai tháp trắng: khung trắng, kính tối, biển đỏ ở góc trái
  cub(m,{x:10,y:53,z:17.9,w:46,d:12,h:9,c:"#e4e8ec",tc:"#f7f9fa",win:{g:"#33465c",f:"#e4e8ec",fx:.7,pw:4.2,gh:3,ph:4.5},gloss:1});
  cub(m,{x:8.5,y:51.5,z:26.9,w:49,d:15,h:.9,c:"#f2f4f6",tc:"#ffffff"});
  cub(m,{x:12,y:64.8,z:23.4,w:9,d:.4,h:1.6,c:"#d8262f",tc:"#d8262f"});
  // sảnh kính + mái đón ở tầng trệt
  cub(m,{x:50,y:112.6,z:.3,w:28,d:2.8,h:11.4,c:"#a5cbe6",tc:"#d6e8f4",win:{g:"#86b6da",f:"#eef3f7",fx:.5,pw:2.6,gh:3,ph:3.8},gloss:1});
  cub(m,{x:48,y:111.4,z:9.4,w:32,d:7,h:.8,c:"#f4f6f8",tc:"#ffffff"});
  // tháp trung tâm Landmark 72: 72 tầng = 23 + 1 (kỹ thuật) + 32 + 1 (kỹ thuật) + 12 + 3, thân thẳng
  var z=Z0,cx=96,cy=59,MW=39.4,MD=90; // tháp xanh xoay 90° (mặt rộng quay về đông/tây), kích thước chân đế gấp 3 lần (17,5x30 -> 52,5x90), sau đó mỏng đi 1/4 bề dày: 52,5 -> 39,4
  z=seg(cx,cy,MW,MD,z,23,wT,"#2563b0","#8fb4dc");ring(cx,cy,MW,MD,z);z+=FB;
  z=seg(cx,cy,MW,MD,z,32,wT,"#2260ac","#8fb4dc");ring(cx,cy,MW,MD,z);z+=FB;
  z=seg(cx,cy,MW,MD,z,12,wT,"#2563b0","#8fb4dc");
  z=seg(cx,cy,MW-2,MD-2,z,3,wT,"#2563b0","#a5c4e4");
  // biển chữ LANDMARK 72 gần đỉnh mặt nam, chữ pixel 5x7
  var G={L:["10000","10000","10000","10000","10000","10000","11111"],A:["01110","10001","10001","11111","10001","10001","10001"],
         N:["10001","11001","10101","10101","10011","10001","10001"],D:["11110","10001","10001","10001","10001","10001","11110"],
         M:["10001","11011","10101","10101","10001","10001","10001"],R:["11110","10001","10001","11110","10100","10010","10001"],
         K:["10001","10010","10100","11000","10100","10010","10001"],"7":["11111","00001","00010","00100","01000","01000","01000"],
         "2":["01110","10001","00001","00010","00100","01000","11111"]," ":["00000","00000","00000","00000","00000","00000","00000"]};
  u=.75;
  // mái tháp xanh: bỏ vành trắng và biển chữ trắng trên thân; mái xanh đậm, phòng kỹ thuật dời về đầu phía bắc, ăng-ten xám xanh
  cub(m,{x:cx-MW/2+1,y:cy-MD/2+1,z:z,w:MW-2,d:MD-2,h:2.4,c:"#244d85",tc:"#2f6aab"});z+=2.4;
  var zr=z;
  cub(m,{x:cx-10,y:cy-MD/2+6,z:zr,w:20,d:22,h:5,c:"#2a5a98",tc:"#3c78bd",win:{g:"#7fa6d0",f:"#2a5a98",fx:.6,pw:2.4,gh:2.4,ph:5}});
  cub(m,{x:cx+6,y:cy-MD/2+14,z:zr+5,w:1.8,d:1.8,h:20,c:"#5d6f84",tc:"#7f93aa"});
  cub(m,{x:cx+6.1,y:cy-MD/2+14.1,z:zr+25,w:1.6,d:1.6,h:2,c:"#d6212b",tc:"#ff4a4a"});
  // hai tháp căn hộ có mặt cắt tam giác bo tròn 3 góc, cạnh phẳng quay vào nhau (tháp bắc đỉnh hướng bắc, tháp nam đỉnh hướng nam), cách xa nhau, cao bằng nhau 48 tầng
  var wR={g:"#2c68ad",f:"#e6eef6",fx:.5,pw:2.7,gh:FH*.71,ph:FH},Ri=18,rc=6.5;
  [[30,34,0,0],[30,84,1,0]].forEach(function(t){
    var tx=t[0],ty=t[1],fp=t[2],zz=Z0;
    zz=prism(tx,ty,tri(tx,ty,Ri,rc,fp),zz,48*FH,"#3a74b4","#6f9fd0",wR,t[3]);
    zz=prism(tx,ty,tri(tx,ty,Ri,rc+1.6,fp),zz,2.4,"#d8c48f","#eadcae",wR);
    zz=prism(tx,ty,tri(tx,ty,Ri-8,rc,fp),zz,5,"#8fb6dc","#c8dcf0",{g:"#3b78b8",f:"#d8c48f",fx:.6,pw:2.7,gh:2.8,ph:5});
    cub(m,{x:tx-1.5,y:ty-1.5,z:zz,w:3,d:3,h:9,c:"#e8e8ea",tc:"#ffffff"});
  });
  // cây quanh đế
  [[6,118],[118,118],[30,122],[100,122]].forEach(function(p){tr(p[0],p[1],3,5,.3)});
  tr(62,30,3,5,17.9);tr(62,76,3,5,17.9);tr(62,104,3,5,17.9);tr(12,106,3,5,17.9);tr(112,108,3,5,17.9);
  cub(m,{x:34,y:116,z:.3,w:8,d:2.6,h:.8,c:"#e8453c",tc:"#e8453c"});cub(m,{x:84,y:116,z:.3,w:8,d:2.6,h:.8,c:"#f2b01e",tc:"#f2b01e"});
});

// ---------- Landmark 81 (chỉ số 43 khớp mảng B, chiếm 1 ô 64x64) ----------
// Tòa nhà cao nhất Việt Nam (81 tầng, 461 m, TP.HCM): đế thương mại kính, thân tháp "bó tre" gồm lõi giữa vươn tới đỉnh
// và 4 trụ bên cao thấp khác nhau, thu nhỏ từng bậc, kính xanh đậm gân dọc bạc, đài ngắm SkyView, mũ kính nhọn + ăng-ten đỏ.
// Bản chính dùng mô hình 3D thật (dữ liệu trong landmark81.js, xem lm81Model bên dưới); hàm này chỉ là dự phòng khi thiếu file đó.
function lm81Old(m){
  var FH=2.25,cx=32,cy=32,Z0=8.9,u=.8,k,r,c,a2,rowS,z=Z0,zs,zc,
      gA={g:"#27598a",f:"#c9d8e6",fx:.34,pw:1.7,gh:FH*.84,ph:FH},
      gB={g:"#3a79a8",f:"#dbe6ef",fx:.3,pw:1.5,gh:FH*.84,ph:FH},
      gC={g:"#1f4a78",f:"#b9cbdd",fx:.34,pw:1.6,gh:FH*.84,ph:FH};
  // khối thân: tâm lệch (ox,oy) so với tâm ô, rộng w x sâu d, bắt đầu ở độ cao z, fl tầng; trả về độ cao đỉnh
  function sh(ox,oy,w,d,z,fl,wn,col){cub(m,{x:cx+ox-w/2,y:cy+oy-d/2,z:z,w:w,d:d,h:fl*FH,c:col,tc:"#9ec0e0",win:wn,gloss:1});return z+fl*FH}
  function cap(ox,oy,w,d,z){cub(m,{x:cx+ox-w/2-.3,y:cy+oy-d/2-.3,z:z,w:w+.6,d:d+.6,h:.5,c:"#e6edf4",tc:"#ffffff"})}
  function ring(w,d,z){cub(m,{x:cx-w/2-.35,y:cy-d/2-.35,z:z,w:w+.7,d:d+.7,h:FH,c:"#16304f",tc:"#38557c"})}
  // nền quảng trường, thảm cỏ phía trước, đế thương mại 2 bậc, sảnh kính
  cub(m,{x:-3,y:-3,z:-.5,w:70,d:70,h:.8,c:"#cfd4d6",tc:"#dde1e3"});
  cub(m,{x:3,y:59,z:.3,w:58,d:4,h:.3,c:"#4fa24a",tc:"#6cc267"});
  cub(m,{x:5,y:7,z:.3,w:54,d:50,h:5.2,c:"#dfe4e8",tc:"#eef1f4",win:{g:"#5d86ab",f:"#dfe4e8",fx:.4,pw:2,gh:1.6,ph:2.6},gloss:1});
  cub(m,{x:4,y:6,z:5.5,w:56,d:52,h:.6,c:"#f4f6f8",tc:"#ffffff"});
  cub(m,{x:9,y:10,z:6.1,w:46,d:44,h:2.4,c:"#cfd7de",tc:"#e6ebef",win:{g:"#7fa6c6",f:"#cfd7de",fx:.4,pw:2,gh:1.5,ph:2.4}});
  cub(m,{x:8,y:9,z:8.5,w:48,d:46,h:.4,c:"#e4eaef",tc:"#f1f5f8"});
  cub(m,{x:24,y:56.6,z:.3,w:16,d:2.2,h:4.6,c:"#a5cbe6",tc:"#d6e8f4",win:{g:"#86b6da",f:"#eef3f7",fx:.4,pw:2.2,gh:1.6,ph:2.3},gloss:1});
  cub(m,{x:22,y:56,z:4.6,w:20,d:5,h:.6,c:"#f4f6f8",tc:"#ffffff"});
  // lõi giữa: 81 tầng = 34 + 1 (kỹ thuật) + 23 + 1 (kỹ thuật) + 16 + 6, thu nhỏ từng bậc
  z=sh(0,0,17,17,z,34,gA,"#2c5f94");ring(17,17,z);z+=FH;
  z=sh(0,0,15,15,z,23,gB,"#3b7bb0");ring(15,15,z);z+=FH;
  z=sh(0,0,12.5,12.5,z,16,gA,"#2c5f94");
  z=sh(0,0,9.5,9.5,z,6,gC,"#24527f");
  cub(m,{x:cx-5.6,y:cy-5.6,z:z-FH*2.2,w:11.2,d:11.2,h:.6,c:"#e9dcae",tc:"#f6ecc8"}); // vành đài ngắm SkyView (tầng 79-81)
  cap(0,0,9.5,9.5,z);z+=.5;
  // 4 trụ bên cao thấp khác nhau (dáng bó tre): tây 58 tầng, đông 66 tầng, nam 46 tầng, bắc 40 tầng
  zs=sh(-11.5,0,7,15,Z0,58,gB,"#3b7bb0");cap(-11.5,0,7,15,zs);
  zs=sh(11.5,0,7,15,Z0,66,gC,"#24527f");cap(11.5,0,7,15,zs);
  zs=sh(0,11,15,6,Z0,46,gC,"#24527f");cap(0,11,15,6,zs);
  zs=sh(0,-11,15,6,Z0,40,gB,"#3b7bb0");cap(0,-11,15,6,zs);
  // mũ kính thu nhọn + cột ăng-ten, đèn đỏ trên đỉnh
  zc=z;
  [[7.4,4],[5.4,5],[3.6,6],[2.4,7]].forEach(function(t){
    cub(m,{x:cx-t[0]/2,y:cy-t[0]/2,z:zc,w:t[0],d:t[0],h:t[1],c:"#7fa9d3",tc:"#d6e8f6",win:{g:"#4f86bd",f:"#e1ecf6",fx:.3,pw:1.2,gh:FH*.8,ph:FH},gloss:1});zc+=t[1];
  });
  cub(m,{x:cx-.7,y:cy-.7,z:zc,w:1.4,d:1.4,h:14,c:"#9aa8b8",tc:"#c3cdd9"});zc+=14;
  cub(m,{x:cx-.35,y:cy-.35,z:zc,w:.7,d:.7,h:8,c:"#c9d2dc",tc:"#e3e9ef"});zc+=8;
  cub(m,{x:cx-.7,y:cy-.7,z:zc,w:1.4,d:1.4,h:1.4,c:"#d6212b",tc:"#ff4a4a"});
  // chữ "81" đỏ trên mái đế, chữ pixel 5x7 (đọc theo chiều đông, từ phía nam nhìn lên)
  var G={"8":["01110","10001","10001","01110","10001","10001","01110"],"1":["00100","01100","00100","00100","00100","00100","01110"]};
  "81".split("").forEach(function(ch,q){
    for(r=0;r<7;r++){rowS=G[ch][r];c=0;
      while(c<5){
        if(rowS[c]==="1"){a2=c;while(c<5&&rowS[c]==="1")c++;
          cub(m,{x:cx-5.2+q*5.6+a2*u,y:47.6+r*u,z:Z0,w:(c-a2)*u,d:u,h:.4,c:"#e53935",tc:"#e53935"});
        }else c++;
      }
    }
  });
  // cây quanh quảng trường
  [[6,61],[16,61],[48,61],[58,61],[2.2,14],[2.2,34],[2.2,52],[61.8,14],[61.8,34],[61.8,52]].forEach(function(p){tree(m,p[0],p[1],3,3.5,.3)});
}
// Mô hình 3D thật của Landmark 81 (Dave Love, Sketchfab, CC BY 4.0): 3 phần, mỗi phần một texture (xem shader: vW.x<0 => dùng texture)
//   phần 0 = mặt đứng/sàn (atlas lm81), phần 1 = thân tháp kính, phần 2 = đế đá + đỉnh ăng-ten.
function lm81B64(s){var b=atob(s),n=b.length,u=new Uint8Array(n);for(var i=0;i<n;i++)u[i]=b.charCodeAt(i);return u.buffer}
function lm81Model(m){
  var X=window.LM81,bx=X.box,PLAZA=0.3; // PLAZA: cao độ mặt quảng trường, chân tháp đặt đúng lên đó
  // quảng trường nền (giữ như bản cũ để ô đất có viền sạch quanh công trình)
  cub(m,{x:-3,y:-3,z:-.5,w:70,d:70,h:.8,c:"#cfd4d6",tc:"#dde1e3"});
  X.parts.forEach(function(p,pi){
    var pos=new Uint16Array(lm81B64(p.pos)),uv=new Float32Array(lm81B64(p.uv)),idx=new Uint16Array(lm81B64(p.idx)),
        sx=(bx[3]-bx[0])/65535,sy=(bx[4]-bx[1])/65535,sz=(bx[5]-bx[2])/65535,gl2=p.gloss||0,gain=p.gain||1,tl=-1-p.layer;
    cub(m,{raw:function(o){
      var i,v,a=p.avg;
      for(i=0;i<idx.length;i++){
        v=idx[i];
        o.push(bx[0]+pos[v*3]*sx,bx[1]+pos[v*3+1]*sy,bx[2]+pos[v*3+2]*sz+PLAZA, // x,y,z
          a[0]/255,a[1]/255,a[2]/255,0,   // aC: màu trung bình (chỉ dùng khi texture chưa nạp xong)
          uv[v*2],uv[v*2+1],0,0,           // aU: toạ độ texture
          tl,0,0,0,                        // aW.x < 0 => bật chế độ texture, giá trị = -1 - số lớp
          0,0,0,0, 0,0,0,0,                // aG, aF
          gl2,gain,0,0);                   // aB.x = độ bóng kính, aB.y = hệ số sáng
      }
    }});
  });
}
MODELS.push(function(m){return window.LM81?lm81Model(m):lm81Old(m)});

// ---------- Công viên Trung tâm / Central Park New York (chỉ số 44 khớp mảng B, chiếm 12 ô) ----------
// Phủ khu đất 6 mảnh (2 cột x 3 hàng) ở ngoại ô phía đông: gốc (0,0) là góc ô đầu tiên, vùng rộng x -8..292, y -8..232 (bắc ở phía y nhỏ).
// Bố cục lấy cảm hứng từ Central Park: đại lộ The Mall có hàng cây du, sân Bethesda với đài phun nước thiên thần, đồng cỏ Sheep Meadow có đàn cừu,
// hồ chữ S với cầu vòm Bow Bridge, hồ chứa Reservoir có đường chạy bộ, lâu đài Belvedere, hồ thuyền mô hình, Great Lawn với sân bóng chày,
// rừng Ramble, nhà thuyền; cây xanh phủ dày khắp công viên, hai cạnh phía trước có tường đá thấp.
MODELS.push(function(m){
  var i,j,k,x,y,s,t,OB=[],TB=[],ZL=.8,
      PATH="#e6dcc3",PT="#f1e9d4",RIM="#c9bea2",RT="#dcd2b6",WA="#4fb8ee",WT="#8fd8ff",LAWN="#8fd078",LT="#a2de8a",
      GR=[["#2f9e4f","#4cbf6b"],["#2c7a39","#4fae5c"],["#3a8a45","#5cbc66"],["#438f4a","#6ac772"],["#25693a","#3f9e55"]],
      AU=[["#d9842f","#f0a94a"],["#c9552f","#e8774a"],["#e0b13a","#f5d46a"]],
      BC=["#d9cdb4","#b89b80","#c0714f","#e8e4da","#a9b4bf","#cfc5ae"];
  function ob(x,y,w,d){OB.push([x,y,w,d])}
  function slab(x,y,w,d,z,h,c,tc){cub(m,{x:x,y:y,z:z,w:w,d:d,h:h,c:c,tc:tc||c})}
  // hình chữ nhật bo góc (3 khối chồng nhau)
  function rr(x,y,w,d,z,h,r,c,tc){slab(x+r,y,w-2*r,d,z,h,c,tc);slab(x,y+r,w,d-2*r,z,h,c,tc);slab(x+r*.35,y+r*.35,w-r*.7,d-r*.7,z,h,c,tc)}
  function path(x,y,w,d){slab(x,y,w,d,ZL,.15,PATH,PT);ob(x-2,y-2,w+4,d+4)}
  // mặt nước nâng cao hơn viền đá; các hồ ghép nhau: vẽ viền trước, nước sau
  function rims(L,r){L.forEach(function(q){rr(q[0]-2.5,q[1]-2.5,q[2]+5,q[3]+5,ZL,.4,r+2.5,RIM,RT);ob(q[0]-5,q[1]-5,q[2]+10,q[3]+10)})}
  function waters(L,r){L.forEach(function(q){rr(q[0],q[1],q[2],q[3],ZL,.55,r,WA,WT)})}
  function lamp(x,y){slab(x,y,1,1,ZL,7,"#3a3f47");slab(x-.6,y-.6,2.2,2.2,ZL+7,1.4,"#ffe28a","#fff2bd")}
  function ct(x,y,t,s,c){ftree(m,x,y,t,s,ZL,x*3.1+y*1.7,AU.indexOf(c)>=0?c:null)}
  function free(x,y,s){
    if(x<-6||y<-6||x+s>288||y+s>228)return false;
    for(var q=0;q<OB.length;q++){var o=OB[q];if(x-1<o[0]+o[2]&&x+s+1>o[0]&&y-1<o[1]+o[3]&&y+s+1>o[1])return false}
    for(q=0;q<TB.length;q++){var o2=TB[q];if(x-.3<o2[0]+o2[2]&&x+s+.3>o2[0]&&y-.3<o2[1]+o2[3]&&y+s+.3>o2[1])return false}
    return true;
  }
  // ===== nền cỏ =====
  slab(-8,-8,300,240,0,.8,"#5fae4f","#79c862");
  // ===== tường đá thấp quanh cạnh nam và đông =====
  slab(-8,230,300,2,ZL,2,"#b9b3a3","#d0cab9");slab(290,-8,2,238,ZL,2,"#b9b3a3","#d0cab9");
  // ===== đồng cỏ Sheep Meadow + đàn cừu =====
  slab(54,10,78,82,ZL,.15,LAWN,LT);ob(54,10,78,82);
  [[70,30],[78,40],[90,26],[96,50],[110,40],[84,64],[104,70],[118,28]].forEach(function(p){
    slab(p[0],p[1],3,1.8,ZL+.15,1.8,"#f6f6f2");slab(p[0]+3,p[1]+.4,1,1,ZL+.4,1,"#3a3a3a");
  });
  // ===== The Mall: đại lộ lát đá (đèn đường hai bên) =====
  path(30,8,12,84);
  ob(18,10,12,82);ob(42,10,12,82); // đã bỏ hai hàng cây du, giữ trống hai bên đại lộ để cây rải ngẫu nhiên không mọc chen vào
  for(y=16;y<90;y+=24){lamp(28,y);lamp(43,y)}
  // ===== sân Bethesda + đài phun nước thiên thần =====
  slab(16,92,56,22,ZL,.25,"#e0d6bd","#efe6cf");ob(14,90,60,26);
  slab(18,114,52,2.5,ZL,.5,"#cfc6ad","#e0d8c0");slab(20,116.5,48,2,ZL,.3,"#cfc6ad","#e0d8c0");
  pkOct(m,44,103,10,ZL+.25,2,"#bdb6a4","#d1cabb");pkOct(m,44,103,8.4,ZL+2.25,.3,"#38c0e8","#8fe3ff");
  slab(42.6,101.6,2.8,2.8,ZL+2.5,6,"#d1cabb","#e6e0d0");slab(43.4,102.4,1.2,1.2,ZL+8.5,3,"#f4f4f0");
  slab(40.6,102.7,5.2,.5,ZL+9.6,1.8,"#f4f4f0");
  lamp(16,92);lamp(70,92);lamp(16,111);lamp(70,111);
  // ===== lâu đài Belvedere trên mỏm đá =====
  slab(110,92,28,24,ZL,3,"#8a867c","#a39f94");slab(113,95,22,18,ZL+3,2.5,"#9a968b","#b3afa3");ob(106,88,36,32);
  cub(m,{x:116,y:98,z:ZL+5.5,w:16,d:12,h:8,c:"#c9bfa6",tc:"#ddd3ba",win:{g:"#5d6a78",f:"#c9bfa6",fx:1,pw:4,gh:2.8,ph:8}});
  cub(m,{x:126,y:96,z:ZL+5.5,w:8,d:8,h:16,c:"#c9bfa6",tc:"#ddd3ba",win:{g:"#5d6a78",f:"#c9bfa6",fx:1,pw:4,gh:3,ph:8}});
  slab(125.4,95.4,9.2,9.2,ZL+21.5,1.2,"#b5ab92","#cfc5ac");
  vSpire(m,130,100,8,ZL+22.7,"#5b6573","#7a8494",4);
  slab(129.4,99.4,1.2,1.2,ZL+31.5,5,"#d4af37","#f0cf63");slab(130.6,99.7,4,.5,ZL+34,2.2,"#d6212b");
  // ===== hồ chữ S + cầu vòm Bow Bridge =====
  var LK=[[20,130,100,26],[96,152,70,30],[130,176,50,30],[34,154,40,18]];
  rims(LK,5);waters(LK,5);
  var yc=151,dd,zz;
  for(y=124;y<178;y+=6){
    dd=Math.abs(y+3-yc)/27;zz=ZL+1.2+3.4*(1-dd*dd);
    slab(66.5,y,7,6.2,zz,1,"#f4f4f4","#ffffff");
    slab(66.5,y,.8,6.2,zz+1,1.6,"#f4f4f4");slab(72.7,y,.8,6.2,zz+1,1.6,"#f4f4f4");
    if(y>140&&y<160){slab(67.5,y,1.4,6,ZL+.5,zz-ZL-.5,"#d9d9d5");slab(71.1,y,1.4,6,ZL+.5,zz-ZL-.5,"#d9d9d5")}
  }
  ob(62,120,16,62);
  // ===== hồ chứa Reservoir + đường chạy bộ =====
  rr(142,8,128,102,ZL,.15,18,"#d9c6a0","#e6d6b4");ob(138,4,136,110);
  rr(148,14,116,90,ZL,.4,15,RIM,RT);rr(151,17,110,84,ZL,.55,12,WA,WT);
  path(154,108,6,12);
  // ===== hồ thuyền mô hình (Conservatory Water) =====
  var CW=[[150,128,34,18]];rims(CW,4);waters(CW,4);
  [[154,134],[165,138],[174,131]].forEach(function(p){
    slab(p[0],p[1],4,1.6,ZL+.55,.8,"#8a5a33","#a8733f");slab(p[0]+1.6,p[1]+.7,.3,.3,ZL+1.35,1,"#dcdcdc");slab(p[0]+.8,p[1]+.65,2.4,.3,ZL+1.5,3,"#ffffff");
  });
  // ===== đường dạo: ngang phía nam sân Bethesda, dọc bên Great Lawn, qua rừng Ramble =====
  path(16,118,176,6);path(186,108,6,118);
  for(x=40;x<190;x+=30)lamp(x,125);
  // ===== Great Lawn: bãi cỏ lớn, 4 sân bóng chày, khăn trải dã ngoại =====
  slab(196,116,88,106,ZL,.15,LAWN,LT);ob(194,114,92,110);
  [[220,142],[262,142],[220,196],[262,196]].forEach(function(p){
    var cx=p[0],cy=p[1];
    slab(cx-8,cy-8,16,16,ZL+.15,.12,"#e3c98f","#efdba6");slab(cx-4,cy-4,8,8,ZL+.27,.1,LAWN,LT);
    slab(cx-8.6,cy-8.6,1.6,1.6,ZL+.27,.6,"#ffffff");slab(cx+7,cy-8.6,1.6,1.6,ZL+.27,.6,"#ffffff");slab(cx+7,cy+7,1.6,1.6,ZL+.27,.6,"#ffffff");slab(cx-8.6,cy+7,1.6,1.6,ZL+.27,.6,"#ffffff");
    slab(cx-.9,cy-.9,1.8,1.8,ZL+.27,.5,"#b08b5a");
    slab(cx-12,cy+11,24,.4,ZL+.15,2.4,"#555d66");slab(cx-12.4,cy-12,.4,24,ZL+.15,2.4,"#555d66");
  });
  [[207,166,"#e8453c"],[240,166,"#2f9ae0"],[240,214,"#f2b01e"],[206,214,"#3fb35c"],[84,76,"#e84a7f"],[118,16,"#f2b01e"],[274,166,"#b06ad8"]].forEach(function(b){
    slab(b[0],b[1],5,4,ZL+.15,.15,b[2]);slab(b[0]+1.6,b[1]+1.2,1.4,1.4,ZL+.3,1.6,"#2f6fb5");slab(b[0]+1.7,b[1]+1.3,1.2,1.2,ZL+1.9,1.1,"#f2c9a0");
  });
  // ===== rừng Ramble (đường mòn ngoằn ngoèo) + nhà thuyền Loeb =====
  [[20,176,5,22],[20,196,34,5],[52,196,5,24],[28,212,32,5],[66,172,6,54]].forEach(function(p){path(p[0],p[1],p[2],p[3])});
  cub(m,{x:148,y:210,z:ZL,w:24,d:12,h:7,c:"#9b6b43",tc:"#b78655",win:{g:"#f0d28a",f:"#9b6b43",fx:1.4,pw:4.5,gh:3,ph:7}});
  slab(146,208,28,16,ZL+7,1.6,"#5a3a2a","#6e4a38");slab(152,204,6,6,ZL,.5,"#a8733f","#c18b52");ob(142,200,36,26);
  // ===== vài cây lớn đứng lẻ trên các bãi cỏ mở =====
  [[60,16,10],[124,36,10],[60,78,10],[120,76,10],[100,56,11],[200,120,10],[274,120,10],[200,212,10],[272,212,10],[228,166,9],[250,176,9],[236,124,9]].forEach(function(q,n){
    ct(q[0],q[1],4.5,q[2],GR[n%5]);TB.push([q[0],q[1],q[2],q[2]]);
  });
  // ===== cây rải khắp công viên (rừng Ramble dày hơn, có vài cây lá vàng cam) =====
  for(i=0;i<30;i++)for(j=0;j<24;j++){
    x=-4+i*10+(hlh(i,j+3)-.5)*5;y=-4+j*10+(hlh(j,i+7)-.5)*5;
    var dens=(x<95&&y>172)?.97:.68;
    if(hlh(i*31+j,11)>dens)continue;
    s=8+hlh(i,j+19)*5;t=3.5+hlh(j,i+23)*3.5;
    if(!free(x,y,s))continue;
    ct(x,y,t,s,hlh(i+5,j+9)<.15?AU[(i+j)%3]:GR[(i*3+j)%5]);
    TB.push([x,y,s,s]); // đánh dấu chỗ đã có cây để cây sau không chồng lên
  }
  // đợt 2: cây nhỏ, bụi và cây hoa rải rác lấp vào các khoảng trống (vẫn tránh mọi vật thể và cây đã có)
  var FL=[["#f4a6c0","#fbd0df"],["#f08fb0","#f9c2d6"],["#f6e27a","#fbf0a8"],["#ffffff","#f4f4f4"]];
  for(i=0;i<48;i++)for(j=0;j<38;j++){
    x=-6+i*6.2+(hlh(i+50,j+3)-.5)*3;y=-6+j*6.2+(hlh(j+50,i+7)-.5)*3;
    if(hlh(i*37+j,13)>.45)continue;
    s=3.6+hlh(i+9,j+29)*2.6;
    if(!free(x,y,s))continue;
    if(hlh(i,j+31)<.18){slab(x,y,s,s,ZL,s*.7,FL[(i+j)%4][0],FL[(i+j)%4][1])}
    else ct(x,y,1.5+hlh(j,i+37)*2,s,GR[(i+j*2)%5]);
    TB.push([x,y,s,s]);
  }
});

// ---------- Chung cư hiện đại có hồ bơi & cây xanh (chỉ số 45..48 khớp mảng B) · mỗi tòa một phong cách ----------
(function(){
  function AW(c,g){return{g:g||"#6fa8cf",f:c,fx:1.4,pw:6,gh:4.4,ph:7}}
  function gr(m,x,y,w,d,z,h){cub(m,{x:x,y:y,z:z,w:w,d:d,h:h,c:"#2f8a45",tc:"#4fb85c"})} // luống cây xanh
  function wp(m,x,y,w,d,z){ // hồ bơi: viền trắng + mặt nước
    cub(m,{x:x-1.2,y:y-1.2,z:z,w:w+2.4,d:d+2.4,h:.7,c:"#f3f1ea",tc:"#ffffff"});
    cub(m,{x:x,y:y,z:z+.7,w:w,d:d,h:.15,c:"#38c0e8",tc:"#8fe3ff"});
  }
  function lg(m,x,y,z,n,dx,dy){for(var i=0;i<n;i++)cub(m,{x:x+i*dx,y:y+i*dy,z:z,w:4,d:1.6,h:.8,c:"#ffffff",tc:"#f6c94a"})} // ghế nằm
  function um(m,x,y,z,c){cub(m,{x:x,y:y,z:z,w:.8,d:.8,h:5,c:"#ffffff"});cub(m,{x:x-2,y:y-2,z:z+5,w:4.8,d:4.8,h:.6,c:c,tc:c})} // dù che nắng
  function hip(m,x,y,w,d,z,c,tc){for(var i=0;i<3;i++)cub(m,{x:x+i*2.4,y:y+i*2.4,z:z+i*1.8,w:w-i*4.8,d:d-i*4.8,h:1.8,c:c,tc:tc})} // mái ngói chồm 4 mái
  function bal(m,x,y,w,z0,k0,k1){ // ban công mỗi tầng: sàn trắng + luống cây xen lan can kính
    for(var k=k0,z;k<=k1;k++){z=z0+k*7;
      cub(m,{x:x,y:y-.3,z:z,w:w,d:2.6,h:.7,c:"#ffffff",tc:"#e9e6dc"});
      if(k%2)cub(m,{x:x+1,y:y+1,z:z+.7,w:w-2,d:1.1,h:1.5,c:"#2f8a45",tc:"#4fb85c"});
      else cub(m,{x:x,y:y+2,z:z+.7,w:w,d:.4,h:2,c:"#bfe3f5",tc:"#e8f6ff"});
    }
  }
  MODELS.push(
   // 45 · Địa Trung Hải: thấp 4 tầng, tường kem, mái ngói đỏ, 3 cánh hình chữ U ôm hồ bơi giữa sân, mái hiên xanh, hoa giấy, cọ
   function(m){
    var W=AW("#f6e9d0","#7fb8dc"),R="#c0583a",RT="#d8734f";
    vLawn(m,1);
    cub(m,{x:20,y:22,z:1,w:24,d:36,h:.4,c:"#ecdcb4",tc:"#ecdcb4"});
    wp(m,24,27,16,16,1.4);lg(m,22,48,1.4,3,7,0);um(m,40,53,1.4,"#2a6fb0");
    cub(m,{x:4,y:4,z:1,w:56,d:18,h:28,c:"#f6e9d0",tc:"#e8d7b4",win:W,gloss:1});
    cub(m,{x:4,y:22,z:1,w:16,d:32,h:28,c:"#f6e9d0",tc:"#e8d7b4",win:W});
    cub(m,{x:44,y:22,z:1,w:16,d:32,h:28,c:"#f6e9d0",tc:"#e8d7b4",win:W});
    bal(m,20,22,24,1,1,3);
    hip(m,2,2,60,22,29,R,RT);hip(m,2,22,20,34,29,R,RT);hip(m,42,22,20,34,29,R,RT);
    cub(m,{x:26,y:6,z:35,w:12,d:12,h:8,c:"#f6e9d0",win:W});hip(m,25,5,14,14,43,R,RT);
    cub(m,{x:4,y:54,z:5,w:16,d:3,h:.8,c:"#2a6fb0"});cub(m,{x:44,y:54,z:5,w:16,d:3,h:.8,c:"#2a6fb0"});
    cub(m,{x:6,y:58,z:1,w:12,d:3,h:1.4,c:"#e84a7f",tc:"#f78fb3"});cub(m,{x:46,y:58,z:1,w:12,d:3,h:1.4,c:"#e84a7f",tc:"#f78fb3"});
    palm(m,3,58);palm(m,61,58);tree(m,-2,30,5,6,1);tree(m,60,30,5,4,1);
   },
   // 46 · Tháp Kính Xanh: tháp kính xanh đậm mảnh và cao, nan đứng sáng, thu nhỏ dần thành chóp + đèn đỏ, hồ bơi dài trên đế thấp
   function(m){
    var G={g:"#1f4e6e",f:"#2f6f94",fx:1,pw:4,gh:4.2,ph:5.6},i;
    vLawn(m);
    cub(m,{x:4,y:36,z:1,w:56,d:20,h:5,c:"#cfd8de",tc:"#dfe6ea"});
    wp(m,8,40,36,6,6);lg(m,10,49,6,4,6,0);um(m,46,50,6,"#2fb5a6");
    gr(m,4,54,56,2,6,1.8);tree(m,50,38,3,5,6);tree(m,55,44,3,5,6);
    cub(m,{x:18,y:10,z:1,w:28,d:26,h:92,c:"#2f6f94",tc:"#9fd0e6",win:G,gloss:1});
    for(i=0;i<7;i++)cub(m,{x:18+i*4.6,y:35.4,z:1,w:1.2,d:1.4,h:92,c:"#d6ecf5",tc:"#ffffff"});
    cub(m,{x:21,y:13,z:93,w:22,d:20,h:12,c:"#3b84ae",tc:"#bfe3f2",win:G,gloss:1});
    cub(m,{x:25,y:17,z:105,w:14,d:12,h:10,c:"#3b84ae",tc:"#bfe3f2",win:G,gloss:1});
    cub(m,{x:31.4,y:22.4,z:115,w:1.2,d:1.2,h:16,c:"#d0d6dc"});cub(m,{x:30.8,y:21.8,z:131,w:2.4,d:2.4,h:2.4,c:"#ff5a4f",tc:"#ff8a80"});
    tree(m,2,14,7,8,1);tree(m,50,12,7,8,1);tree(m,54,24,6,8,1);tree(m,2,30,6,8,1);tree(m,4,58,5,6,1);tree(m,56,58,5,6,1);
   },
   // 47 · Song Tháp Sky Pool: 2 tháp trắng cao thấp khác nhau, nan cam, cầu trời nối giữa, hồ bơi trên tháp thấp, vườn mái tháp cao
   function(m){
    var G={g:"#5f94b8",f:"#f4f1ea",fx:1.2,pw:6,gh:4.6,ph:7},i,O="#f08a3c";
    vLawn(m,1);
    cub(m,{x:16,y:40,z:1,w:32,d:20,h:.4,c:"#eadfc2",tc:"#eadfc2"});
    wp(m,20,43,24,8,1.4);lg(m,20,54,1.4,4,6,0);um(m,46,55,1.4,O);
    cub(m,{x:4,y:6,z:1,w:20,d:26,h:60,c:"#f4f1ea",tc:"#e0dcd0",win:G,gloss:1});
    cub(m,{x:40,y:6,z:1,w:20,d:26,h:78,c:"#f4f1ea",tc:"#e0dcd0",win:G,gloss:1});
    cub(m,{x:24,y:8,z:45,w:16,d:22,h:10,c:"#9db8cf",tc:"#d5dde3",win:G,gloss:1});
    for(i=0;i<4;i++){cub(m,{x:5+i*5.2,y:31.4,z:1,w:1.4,d:1.6,h:60,c:O});cub(m,{x:41+i*5.2,y:31.4,z:1,w:1.4,d:1.6,h:78,c:O})}
    cub(m,{x:2,y:4,z:61,w:24,d:30,h:1.6,c:"#f4f1ea",tc:"#e3dfd2"});
    wp(m,5,9,18,10,62.6);lg(m,6,24,62.6,3,6,0);cub(m,{x:2,y:33.4,z:62.6,w:24,d:.5,h:3,c:"#bfe3f5",tc:"#e8f6ff"});
    cub(m,{x:38,y:4,z:79,w:24,d:30,h:1.4,c:"#dfe5ea",tc:"#f1f4f6"});gr(m,40,8,20,16,80.4,1.6);
    tree(m,44,12,3,5,82);tree(m,52,18,3,5,82);tree(m,56,10,3,5,82);
    gr(m,26,10,12,22,1,1.2);palm(m,11,50);
    tree(m,0,38,6,8,1);tree(m,56,38,6,8,1);tree(m,2,58,5,6,1);tree(m,56,46,5,6,1);
   },
   // 48 · Bậc Thang Xanh: kim tự tháp gỗ nâu 5 bậc, mỗi thềm phủ cỏ + hàng cây, hồ bơi trên thềm 1 và trên đỉnh, đầm nước + cọ phía trước
   function(m){
    var k,D,z,x,w,i,T=["#b98a5a","#a67848"];
    vLawn(m,1);wp(m,12,56,40,6,1);palm(m,6,58);palm(m,58,58);
    for(k=0;k<5;k++){
      D=46-8*k;z=1+14*k;x=4+k*4;w=56-k*8;
      cub(m,{x:x,y:6,z:z,w:w,d:D,h:14,c:T[k%2],tc:k?"#5fc24a":"#eadfc2",win:AW(T[k%2],"#cfe9f5"),gloss:1});
      if(k<4){
        gr(m,x,6+D-1.6,w,1.6,z+14,1.8);
        if(k===0){wp(m,10,45.5,34,3.5,15);lg(m,46,46.5,15,2,5,0)}
        else for(i=0;i<4;i++)tree(m,x+4+i*(w-12)/3,6+D-7.5,2,5,z+14);
      }
    }
    wp(m,24,9,16,6,71);tree(m,22,16.5,2,4,71);tree(m,38,16.5,2,4,71);
    tree(m,0,14,6,4,1);tree(m,60,14,6,4,1);
   }
  );
})();

// ---------- Saigon Marina IFC (chỉ số 49 khớp mảng B, chiếm 1 ô 64x64) ----------
// Theo ảnh thật: tháp 55 tầng dạng khối chữ nhật thẳng, kính xanh đậm; giữa thân (~3/4 chiều cao) là dải các bậc sàn nhô ra
// viền đèn vàng ("tầng sảnh trời"), phía trên là khối kính 12 tầng, mái phẳng có hốc nhỏ. Đế thấp, rộng, xếp bậc có viền đèn vàng; trước tháp là hồ nhạc nước.
MODELS.push(function(m){
  // Cả cụm công trình (đế + tháp + hồ nhạc nước) được phóng K lần và dời về chính giữa ô đất; nền & cây vẽ theo toạ độ ô gốc
  var K=1.15,OX=38.5,OY=29.75;
  function sc(mm,o){
    var q={},k;for(k in o)q[k]=o[k];
    q.x=32+K*(o.x-OX);q.y=32+K*(o.y-OY);q.w=o.w*K;q.d=o.d*K;q.h=o.h*K;q.z=(o.z||0)*K;
    if(o.win){q.win={};for(k in o.win)q.win[k]=o.win[k];q.win.pw*=K;q.win.gh*=K;q.win.ph*=K}
    cub(mm,q);
  }
  var FH=2.3,cx=32,cy=22,W=30,D=28,Z0=11.4,z,i,
      gA={g:"#0f3563",f:"#1a4a86",fx:.18,pw:1.6,gh:FH*.88,ph:FH},
      gT={g:"#0b2850",f:"#143b6e",fx:.18,pw:1.6,gh:FH*.88,ph:FH},
      GOLD="#f3c969",GOLDT="#ffe7a3";
  // nền quảng trường + thảm cỏ phía trước
  cub(m,{x:0,y:0,z:-.5,w:64,d:64,h:.8,c:"#cfd4d6",tc:"#dde1e3"});
  cub(m,{x:2,y:59,z:.3,w:60,d:4,h:.3,c:"#4fa24a",tc:"#6cc267"});
  // đế theo ảnh thật: khối ngang thấp 4 tầng nằm lệch về một phía tháp, các dải sàn trắng nhô ra xen kính; tầng trệt thụt vào có hàng cột
  var PX=15,PY=4,PW=47,PD=33,PO=[0,0,10,24],k,lx,lw; // đế lệch sang bên phải tháp (phía đông), bậc cao nhất sát tháp, các bậc thấp hạ dần sang bên phải
  sc(m,{x:PX+1,y:PY+1,z:.3,w:PW-2,d:PD-2,h:2.5,c:"#0b0f14",tc:"#f4f6f8",gloss:1}); // tầng trệt kính tối thụt vào
  for(i=0;i<7;i++){sc(m,{x:PX+1+i*7,y:PY+PD-1.4,z:.3,w:.9,d:.9,h:2.6,c:"#e6edf4",tc:"#ffffff"});sc(m,{x:PX+1+i*7,y:PY+.5,z:.3,w:.9,d:.9,h:2.6,c:"#e6edf4",tc:"#ffffff"})} // cột
  for(k=0;k<4;k++){
    lx=PX;lw=PW-PO[k];
    sc(m,{x:lx,y:PY-1,z:2.8+k*2.5,w:lw,d:PD+2,h:.5,c:"#f1f4f7",tc:"#ffffff"}); // dải sàn trắng nhô ra
    if(k<3)sc(m,{x:lx+.8,y:PY,z:3.3+k*2.5,w:lw-1.6,d:PD,h:2,c:"#0b0f14",tc:"#f4f6f8",gloss:1}); // dải kính đen liền, không chia ô cửa sổ
  }
  sc(m,{x:PX,y:PY-1,z:12.8,w:PW-PO[3],d:PD+2,h:.4,c:"#dfe6ec",tc:"#f4f6f8"}); // mái sân thượng bậc cao nhất
  // thân dưới: 35 tầng kính xanh đậm
  sc(m,{x:cx-W/2,y:cy-D/2,z:.3,w:W,d:D,h:Z0-.3+35*FH,c:"#14407a",tc:"#a9cbe6",win:gA,gloss:1});
  z=Z0+35*FH;
  // dải bậc phát sáng (tầng sảnh trời): lõi tối thu nhỏ + 7 sàn nhô ra viền vàng
  sc(m,{x:cx-W/2+1,y:cy-D/2+1,z:z,w:W-2,d:D-2,h:8*FH,c:"#1d3a5e",tc:"#2f4f73"});
  for(i=0;i<7;i++){
    sc(m,{x:cx-W/2-1.8,y:cy-D/2-1.8,z:z+i*2.5,w:W+3.6,d:D+3.6,h:.55,c:GOLD,tc:GOLDT});
    sc(m,{x:cx-W/2-.8,y:cy-D/2-.8,z:z+i*2.5+.55,w:W+1.6,d:D+1.6,h:.7,c:"#e6edf4",tc:"#ffffff"});
  }
  z+=8*FH;
  // khối kính trên cùng: 12 tầng, đậm hơn
  sc(m,{x:cx-W/2,y:cy-D/2,z:z,w:W,d:D,h:12*FH,c:"#0f305f",tc:"#a9cbe6",win:gT,gloss:1});
  z+=12*FH;
  // mái phẳng có hốc kỹ thuật nhỏ
  sc(m,{x:cx-W/2-.4,y:cy-D/2-.4,z:z,w:W+.8,d:D+.8,h:.6,c:"#e6edf4",tc:"#ffffff"});
  sc(m,{x:cx-7,y:cy-1.7,z:z+.6,w:14,d:3.4,h:.5,c:"#142a46",tc:"#1c3a60"});
  // quảng trường nhạc nước phía trước: hồ nước viền trắng + các tia phun
  sc(m,{x:16,y:50,z:.3,w:32,d:6.5,h:.7,c:"#f3f1ea",tc:"#ffffff"});
  sc(m,{x:17.2,y:51.2,z:1,w:29.6,d:4.1,h:.15,c:"#38c0e8",tc:"#8fe3ff"});
  for(i=0;i<4;i++)sc(m,{x:21.5+i*7-.4,y:53.2-.4,z:1.1,w:.8,d:.8,h:2+(i%2)*1.6,c:"#f4fbff",tc:"#ffffff"});
  // cây (cọ) quanh quảng trường
  [[2,12],[2,30],[2,48],[61,61],[8,61],[22,61],[42,61],[54,61]].forEach(function(p){tree(m,p[0],p[1],3,3.5,.3)});
});

// ---------- Giáo dục (chỉ số 50..54 khớp mảng B): mầm non, cấp 1, cấp 2, cấp 3, đại học ----------
(function(){
  function SW(c,pw,ph,g){return{g:g||"#8cc6e8",f:c,fx:1.2,pw:pw,gh:ph*.62,ph:ph}}
  MODELS.push(
   // 50 · Mầm non: nhà thấp 1 tầng màu kem, mái đỏ + tầng gác xanh, sân chơi có xích đu, cầu trượt, hố cát
   function(m){
    var i;
    vLawn(m,1);
    cub(m,{x:4,y:36,z:1,w:56,d:24,h:.2,c:"#f2d98a",tc:"#f6e4a6"});
    cub(m,{x:8,y:8,z:1,w:48,d:24,h:7,c:"#fbe7a8",win:SW("#fbe7a8",8,7),gloss:1});
    cub(m,{x:6,y:6,z:8,w:52,d:28,h:1.4,c:"#e8553d",tc:"#f07a5e"});
    cub(m,{x:22,y:14,z:9.4,w:20,d:12,h:5,c:"#9ad3ea",win:SW("#9ad3ea",6,5,"#5fb0d6"),gloss:1});
    cub(m,{x:20,y:12,z:14.4,w:24,d:16,h:1.2,c:"#f2b01e",tc:"#f7c84a"});
    cub(m,{x:26,y:31.8,z:1,w:12,d:3.4,h:5,c:"#6dbf6a",win:SW("#6dbf6a",6,5),gloss:1});
    cub(m,{x:24,y:31.8,z:6,w:16,d:5,h:.8,c:"#f2b01e",tc:"#f7c84a"});
    // xích đu
    cub(m,{x:12,y:44,z:1.2,w:.8,d:.8,h:5,c:"#e8553d"});cub(m,{x:22,y:44,z:1.2,w:.8,d:.8,h:5,c:"#e8553d"});
    cub(m,{x:11.8,y:43.8,z:6.2,w:11.2,d:1.2,h:.8,c:"#e8553d"});
    cub(m,{x:15,y:44.1,z:2.4,w:1.6,d:.6,h:.5,c:"#2f86d6"});cub(m,{x:18,y:44.1,z:2.4,w:1.6,d:.6,h:.5,c:"#2f86d6"});
    // cầu trượt
    cub(m,{x:42,y:44,z:1.2,w:4,d:4,h:5,c:"#2f86d6",tc:"#4a9ee8"});
    for(i=0;i<5;i++)cub(m,{x:46+i*1.6,y:44.6,z:1.2,w:1.6,d:2.8,h:4.4-i*.9,c:"#f2b01e",tc:"#f7c84a"});
    // hố cát
    cub(m,{x:28,y:48,z:1.2,w:12,d:8,h:.6,c:"#b07a48",tc:"#c89560"});cub(m,{x:28.6,y:48.6,z:1.8,w:10.8,d:6.8,h:.1,c:"#ecd08a",tc:"#f4dca0"});
    vTr(m,2,4,8,6);vTr(m,56,4,8,6);vTr(m,2,56,7,5);vTr(m,56,56,7,5);
   },
   // 51 · Cấp 1 (tiểu học): chữ U 2 tầng màu kem, mái ngói đỏ, sảnh giữa có tháp, sân trường có cột cờ
   function(m){
    vLawn(m,1);
    cub(m,{x:20,y:34,z:1,w:24,d:24,h:.2,c:"#d8c9a8",tc:"#e4d7ba"});
    cub(m,{x:6,y:8,z:1,w:52,d:22,h:14,c:"#f4ead2",win:SW("#f4ead2",8,7),gloss:1});
    cub(m,{x:6,y:29.8,z:1,w:14,d:18.2,h:14,c:"#f4ead2",win:SW("#f4ead2",8,7)});
    cub(m,{x:44,y:29.8,z:1,w:14,d:18.2,h:14,c:"#f4ead2",win:SW("#f4ead2",8,7)});
    cub(m,{x:4,y:6,z:15,w:56,d:26,h:1.4,c:"#c94b3a",tc:"#e1654f"});
    cub(m,{x:4,y:30,z:15.3,w:18,d:20,h:1.4,c:"#c94b3a",tc:"#e1654f"});
    cub(m,{x:42,y:30,z:15.3,w:18,d:20,h:1.4,c:"#c94b3a",tc:"#e1654f"});
    cub(m,{x:26,y:29.8,z:1,w:12,d:5.2,h:17,c:"#fff7e0",win:SW("#fff7e0",6,6),gloss:1});
    cub(m,{x:24.6,y:28.6,z:18,w:14.8,d:7.6,h:1.2,c:"#c94b3a",tc:"#e1654f"});
    cub(m,{x:29,y:31,z:19.2,w:6,d:3,h:4,c:"#fff7e0",win:SW("#fff7e0",3,4)});
    cub(m,{x:28,y:30,z:23.2,w:8,d:5,h:1,c:"#c94b3a",tc:"#e1654f"});
    // cột cờ
    cub(m,{x:31.6,y:44,z:1.2,w:.8,d:.8,h:12,c:"#cfd6dc"});cub(m,{x:32.4,y:44.1,z:9.2,w:4.4,d:.5,h:3,c:"#d3202a",tc:"#e8454d"});
    // bàn ghế ngoài sân + bồn hoa
    cub(m,{x:23,y:52,z:1.2,w:5,d:2,h:1,c:"#b07a48",tc:"#c89560"});cub(m,{x:36,y:52,z:1.2,w:5,d:2,h:1,c:"#b07a48",tc:"#c89560"});
    vHedge(m,4,56,22,3);vHedge(m,38,56,22,3);
    vTr(m,2,4,8,6);vTr(m,56,2,8,6);vTr(m,2,36,8,6);vTr(m,57,38,8,6);
   },
   // 52 · Cấp 2 (THCS): khối 3 tầng trắng xanh, dải gờ xanh dương, sảnh giữa, sân bóng rổ và nhà để xe
   function(m){
    var i;
    vLawn(m,1);
    cub(m,{x:6,y:8,z:1,w:52,d:20,h:18,c:"#e9eef5",win:SW("#e9eef5",8,6,"#7fb4dc"),gloss:1});
    for(i=0;i<2;i++)cub(m,{x:5.5,y:7.5,z:7+i*6,w:53,d:21,h:.8,c:"#2b6cb0",tc:"#4a8bd0"});
    cub(m,{x:4,y:6,z:19,w:56,d:24,h:1.2,c:"#2b6cb0",tc:"#4a8bd0"});
    cub(m,{x:20,y:10,z:20.2,w:22,d:10,h:3,c:"#b8c0c8",tc:"#d2d8dd"});
    cub(m,{x:26,y:27.8,z:1,w:12,d:4.2,h:10,c:"#ffffff",win:SW("#ffffff",6,5,"#7fb4dc"),gloss:1});
    cub(m,{x:24.6,y:26.8,z:11,w:14.8,d:6.4,h:.8,c:"#2b6cb0",tc:"#4a8bd0"});
    // sân bóng rổ
    cub(m,{x:8,y:36,z:1,w:30,d:22,h:.2,c:"#3f8a5a",tc:"#4fa06a"});
    cub(m,{x:22.8,y:36,z:1.2,w:.5,d:22,h:.05,c:"#ffffff",tc:"#ffffff"});
    cub(m,{x:8,y:36,z:1.2,w:30,d:.5,h:.05,c:"#ffffff",tc:"#ffffff"});cub(m,{x:8,y:57.5,z:1.2,w:30,d:.5,h:.05,c:"#ffffff",tc:"#ffffff"});
    cub(m,{x:8,y:36,z:1.2,w:.5,d:22,h:.05,c:"#ffffff",tc:"#ffffff"});cub(m,{x:37.5,y:36,z:1.2,w:.5,d:22,h:.05,c:"#ffffff",tc:"#ffffff"});
    [[9,46],[35.4,46]].forEach(function(p){
      cub(m,{x:p[0],y:p[1]+1,z:1.2,w:.8,d:.8,h:6,c:"#555d66"});
      cub(m,{x:p[0]-.4,y:p[1],z:6,w:1.6,d:3,h:2.4,c:"#ffffff",tc:"#ffffff"});
    });
    // nhà để xe
    cub(m,{x:42,y:38,z:1,w:.8,d:.8,h:3.4,c:"#59616d"});cub(m,{x:56,y:38,z:1,w:.8,d:.8,h:3.4,c:"#59616d"});
    cub(m,{x:42,y:48,z:1,w:.8,d:.8,h:3.4,c:"#59616d"});cub(m,{x:56,y:48,z:1,w:.8,d:.8,h:3.4,c:"#59616d"});
    cub(m,{x:41,y:37,z:4.4,w:17,d:12,h:.7,c:"#9aa3b0",tc:"#c3cad4"});
    for(i=0;i<5;i++)cub(m,{x:43+i*2.8,y:42,z:1.2,w:1.4,d:4,h:1.2,c:["#d63b3b","#2b6cb0","#f4c542","#3aa66a","#e8782a"][i]});
    vTr(m,2,4,8,6);vTr(m,58,4,8,6);vTr(m,2,58,7,5);vTr(m,40,56,8,6);
   },
   // 53 · Cấp 3 (THPT): khối 4 tầng hiện đại trắng + cam, sảnh kính, sân vận động có đường chạy
   function(m){
    vLawn(m,1);
    cub(m,{x:6,y:6,z:1,w:52,d:22,h:22,c:"#f5f1ea",win:SW("#f5f1ea",8,5.5),gloss:1});
    cub(m,{x:10,y:27.9,z:1,w:6,d:.6,h:22,c:"#e8782a",tc:"#f09a52"});
    cub(m,{x:48,y:27.9,z:1,w:6,d:.6,h:22,c:"#e8782a",tc:"#f09a52"});
    cub(m,{x:23.5,y:26.8,z:1,w:17,d:6.4,h:16,c:"#bfe3f5",win:{g:"#6fb3df",f:"#eaf6fc",fx:.8,pw:3,gh:4.2,ph:5.5},gloss:1});
    cub(m,{x:22.5,y:25.8,z:17,w:19,d:8.4,h:1,c:"#e8782a",tc:"#f09a52"});
    cub(m,{x:4,y:4,z:23,w:56,d:26,h:1.2,c:"#d9d6cf",tc:"#ece9e3"});
    cub(m,{x:20,y:10,z:24.2,w:20,d:10,h:3,c:"#b8c0c8",tc:"#d2d8dd"});
    // sân vận động: đường chạy đỏ + sân cỏ + khung thành
    cub(m,{x:6,y:36,z:1,w:52,d:24,h:.2,c:"#c8573a",tc:"#d86a4c"});
    cub(m,{x:12,y:40,z:1.2,w:40,d:16,h:.1,c:"#4fa24a",tc:"#6cc267"});
    cub(m,{x:31.7,y:40,z:1.3,w:.6,d:16,h:.05,c:"#ffffff",tc:"#ffffff"});
    [[12.2,46],[50.6,46]].forEach(function(p){cub(m,{x:p[0],y:p[1],z:1.3,w:.4,d:4,h:2.4,c:"#ffffff",tc:"#ffffff"})});
    vTr(m,2,4,8,6);vTr(m,58,2,8,6);vTr(m,2,58,7,5);vTr(m,58,58,7,5);
   },
   // 54 · Đại học (chiếm 2 ô, mô hình rộng 134 x 64): sảnh chính có hàng cột + đầu hồi + mái vòm xanh ngọc, hai cánh bên, hai khối hiện đại ở hai đầu,
   // quảng trường đài phun nước, sân vận động ở góc phải
   function(m){
    var i,ZG=.3,Z=ZG;
    function hd(x,y,w,d){cub(m,{x:x,y:y,z:ZG,w:w,d:d,h:2.2,c:"#2f7a3a",tc:"#4fae3f"})}
    cub(m,{x:-6,y:-6,z:-1,w:146,d:76,h:1.3,c:"#7fb86a",tc:"#8fc878"});
    cub(m,{x:4,y:34,z:ZG,w:126,d:26,h:.2,c:"#e4dccb",tc:"#efe8d8"});
    // sảnh chính
    cub(m,{x:47,y:8,z:Z,w:40,d:24,h:20,c:"#efe6d2",win:SW("#efe6d2",8,8),gloss:1});
    cub(m,{x:46,y:7,z:Z+20,w:42,d:26,h:.9,c:"#d9cfb8",tc:"#e8dfc9"});
    // hai cánh bên
    cub(m,{x:32,y:10,z:Z,w:16,d:20,h:13,c:"#efe6d2",win:SW("#efe6d2",6,6.5)});
    cub(m,{x:86,y:10,z:Z,w:16,d:20,h:13,c:"#efe6d2",win:SW("#efe6d2",6,6.5)});
    cub(m,{x:31,y:9,z:Z+13,w:18,d:22,h:.8,c:"#d9cfb8",tc:"#e8dfc9"});
    cub(m,{x:85,y:9,z:Z+13,w:18,d:22,h:.8,c:"#d9cfb8",tc:"#e8dfc9"});
    // hai khối hiện đại ở hai đầu (thư viện / phòng thí nghiệm)
    cub(m,{x:6,y:10,z:Z,w:26.2,d:20,h:17,c:"#f2f4f6",win:{g:"#6fb3df",f:"#f2f4f6",fx:.8,pw:4,gh:3.6,ph:5.6},gloss:1});
    cub(m,{x:101.8,y:10,z:Z,w:26.2,d:20,h:17,c:"#f2f4f6",win:{g:"#6fb3df",f:"#f2f4f6",fx:.8,pw:4,gh:3.6,ph:5.6},gloss:1});
    cub(m,{x:5,y:9,z:Z+17,w:28.2,d:22,h:.8,c:"#3f9a9a",tc:"#5cc0bf"});
    cub(m,{x:100.8,y:9,z:Z+17,w:28.2,d:22,h:.8,c:"#3f9a9a",tc:"#5cc0bf"});
    // hàng cột + đầu hồi
    for(i=0;i<8;i++)cub(m,{x:49+i*5.2,y:33,z:Z,w:1.7,d:1.7,h:16,c:"#fffaf0",tc:"#ffffff"});
    cub(m,{x:47,y:30.4,z:Z+16,w:40,d:5.6,h:1.4,c:"#d9cfb8",tc:"#e8dfc9"});
    cub(m,{x:51,y:30.4,z:Z+17.4,w:32,d:4.4,h:1.2,c:"#efe6d2",tc:"#f6efe0"});
    cub(m,{x:57,y:30.4,z:Z+18.6,w:20,d:4.4,h:1.2,c:"#efe6d2",tc:"#f6efe0"});
    cub(m,{x:63,y:30.4,z:Z+19.8,w:8,d:4.4,h:1.2,c:"#efe6d2",tc:"#f6efe0"});
    // mái vòm xanh ngọc
    cub(m,{x:57,y:13,z:Z+20.9,w:20,d:14,h:5,c:"#efe6d2",win:SW("#efe6d2",5,5),gloss:1});
    cub(m,{x:56,y:12,z:Z+25.9,w:22,d:16,h:.8,c:"#d9cfb8",tc:"#e8dfc9"});
    cub(m,{x:58.5,y:14,z:Z+26.7,w:17,d:12,h:2.4,c:"#3f9a9a",tc:"#5cc0bf"});
    cub(m,{x:60.5,y:16,z:Z+29.1,w:13,d:8,h:2.4,c:"#3f9a9a",tc:"#5cc0bf"});
    cub(m,{x:62.8,y:18,z:Z+31.5,w:8.4,d:4,h:2.4,c:"#3f9a9a",tc:"#5cc0bf"});
    cub(m,{x:66.2,y:19.4,z:Z+33.9,w:1.6,d:1.2,h:6,c:"#d4af37",tc:"#f0cf63"});
    // đài phun nước giữa quảng trường + hai cột cờ
    cub(m,{x:57,y:41,z:Z+.2,w:20,d:14,h:.7,c:"#f3f1ea",tc:"#ffffff"});
    cub(m,{x:58.4,y:42.4,z:Z+.9,w:17.2,d:11.2,h:.12,c:"#38c0e8",tc:"#8fe3ff"});
    cub(m,{x:66.4,y:47,z:Z+1,w:1.2,d:1.2,h:4,c:"#f4fbff",tc:"#ffffff"});
    [[44,40],[90,40]].forEach(function(p){cub(m,{x:p[0],y:p[1],z:Z+.2,w:.8,d:.8,h:12,c:"#cfd6dc"});cub(m,{x:p[0]+.8,y:p[1]+.1,z:Z+8.2,w:4.4,d:.5,h:3,c:"#d3202a",tc:"#e8454d"})});
    // sân vận động ở góc phải: đường chạy đỏ + sân cỏ + khung thành
    cub(m,{x:98,y:38,z:Z+.2,w:32,d:20,h:.15,c:"#c8573a",tc:"#d86a4c"});
    cub(m,{x:101,y:41,z:Z+.35,w:26,d:14,h:.1,c:"#4fa24a",tc:"#6cc267"});
    cub(m,{x:113.7,y:41,z:Z+.45,w:.6,d:14,h:.05,c:"#ffffff",tc:"#ffffff"});
    [[101.2,46],[126.4,46]].forEach(function(p){cub(m,{x:p[0],y:p[1],z:Z+.45,w:.4,d:4,h:2.4,c:"#ffffff",tc:"#ffffff"})});
    // hàng rào cây + cây xanh
    hd(6,60,34,3);hd(94,60,34,3);
    for(i=0;i<5;i++)tree(m,6+i*13,36,4,6,ZG);
    tree(m,-2,2,6,8,ZG);tree(m,-2,56,6,8,ZG);tree(m,134,2,6,8,ZG);tree(m,134,56,6,8,ZG);
    tree(m,40,52,5,7,ZG);tree(m,86,52,5,7,ZG);
   }
,
   // 55 · Khu thể thao (chiếm 2 ô, mô hình rộng 134 x 64): trái 2 sân cầu lông có lưới, phải 2 sân bóng đá cỏ sọc có khung thành, cột đèn pha
   function(m){
    var i,a,ZG=.3,L="#ffffff";
    function ln(x,y,w,d,z){cub(m,{x:x,y:y,z:z,w:w,d:d,h:.05,c:L,tc:L})}
    function pole(x,y){cub(m,{x:x,y:y,z:ZG,w:.8,d:.8,h:14,c:"#9aa3b0",tc:"#c3cad4"});cub(m,{x:x-1.2,y:y-.7,z:ZG+14,w:3.2,d:2.2,h:1,c:"#fff4c2",tc:"#fffbe0"})}
    cub(m,{x:-6,y:-6,z:-1,w:146,d:76,h:1.3,c:"#7fb86a",tc:"#8fc878"});
    // ===== trái: 2 sân cầu lông =====
    cub(m,{x:2,y:2,z:ZG,w:60,d:60,h:.2,c:"#3f8a5a",tc:"#4fa06a"});
    [4,34].forEach(function(y0){
      var X=10,Wc=44,Dc=20,Y=y0+4;
      cub(m,{x:X,y:Y,z:ZG+.2,w:Wc,d:Dc,h:.1,c:"#2f6fb0",tc:"#3b82cc"});
      // vạch biên, biên đơn, vạch giao cầu ngắn và đường giữa
      ln(X,Y,Wc,.3,ZG+.3);ln(X,Y+Dc-.3,Wc,.3,ZG+.3);ln(X,Y,.3,Dc,ZG+.3);ln(X+Wc-.3,Y,.3,Dc,ZG+.3);
      ln(X,Y+1.5,Wc,.25,ZG+.3);ln(X,Y+Dc-1.75,Wc,.25,ZG+.3);
      ln(X+Wc/2-6.5,Y,.25,Dc,ZG+.3);ln(X+Wc/2+6.25,Y,.25,Dc,ZG+.3);
      ln(X,Y+Dc/2-.12,Wc/2-6.5,.25,ZG+.3);ln(X+Wc/2+6.5,Y+Dc/2-.12,Wc/2-6.5,.25,ZG+.3);
      // lưới + trụ lưới
      cub(m,{x:X+Wc/2-.15,y:Y-.6,z:ZG+.3,w:.3,d:Dc+1.2,h:2.2,c:"#f4f4f4",tc:"#ffffff"});
      cub(m,{x:X+Wc/2-.4,y:Y-1,z:ZG+.3,w:.8,d:.8,h:3.2,c:"#555d66"});cub(m,{x:X+Wc/2-.4,y:Y+Dc+.2,z:ZG+.3,w:.8,d:.8,h:3.2,c:"#555d66"});
    });
    // ghế dài ven sân
    cub(m,{x:6,y:29.6,z:ZG+.2,w:8,d:1.4,h:1,c:"#b07a48",tc:"#c89560"});cub(m,{x:50,y:29.6,z:ZG+.2,w:8,d:1.4,h:1,c:"#b07a48",tc:"#c89560"});
    // ===== phải: 2 sân bóng đá =====
    cub(m,{x:70,y:2,z:ZG,w:64,d:60,h:.2,c:"#2f7a3a",tc:"#3a8a45"});
    [4,34].forEach(function(y0){
      var X=73,Lf=58,Wf=26,Y=y0;
      for(i=0;i<8;i++)cub(m,{x:X+i*Lf/8,y:Y,z:ZG+.2,w:Lf/8,d:Wf,h:.1,c:i%2?"#47a853":"#3a9446",tc:i%2?"#52b85f":"#43a050"});
      ln(X,Y,Lf,.4,ZG+.3);ln(X,Y+Wf-.4,Lf,.4,ZG+.3);ln(X,Y,.4,Wf,ZG+.3);ln(X+Lf-.4,Y,.4,Wf,ZG+.3);
      ln(X+Lf/2-.2,Y,.4,Wf,ZG+.3);
      for(a=0;a<16;a++)cub(m,{x:X+Lf/2+Math.cos(a*Math.PI/8)*3.6-.3,y:Y+Wf/2+Math.sin(a*Math.PI/8)*3.6-.3,z:ZG+.3,w:.6,d:.6,h:.05,c:L,tc:L});
      // vòng cấm hai đầu + khung thành
      [0,1].forEach(function(e){
        var bx=e?X+Lf-7:X;
        ln(bx,Y+Wf/2-7,7,.3,ZG+.3);ln(bx,Y+Wf/2+7-.3,7,.3,ZG+.3);ln(e?bx:bx+7-.3,Y+Wf/2-7,.3,14,ZG+.3);
        cub(m,{x:e?X+Lf:X-1.8,y:Y+Wf/2-2.6,z:ZG+.2,w:1.8,d:5.2,h:2.4,c:"#e4eaef",tc:"#ffffff"});
      });
    });
    // cột đèn pha ở các góc, cây dải giữa hai khu
    pole(0,0);pole(62,0);pole(0,62);pole(62,62);pole(70,0);pole(132,0);pole(70,62);pole(132,62);
    for(i=0;i<4;i++)tree(m,64.6,6+i*16,4,5,ZG);
    tree(m,-3,32,5,7,ZG);tree(m,136,32,5,7,ZG);
   }
  );
})();

// ---------- Cảnh nền: cầu qua sông, cây cọ, ô dù, cầu cảng + đèn biển, thuyền ----------
function palm(m,x,y,t){
  cub(m,{x:x-.8,y:y-.8,z:0,w:1.6,d:1.6,h:7,c:"#8a5a33",tc:"#a8733f"});
  cub(m,{x:x-1.2,y:y-1.2,z:6.6,w:2.4,d:2.4,h:1.2,c:"#6b4423"});
  cub(m,{x:x-7,y:y-.8,z:8,w:14,d:1.6,h:1,c:"#2f9e4f",tc:"#58c775",sway:3});
  cub(m,{x:x-.8,y:y-7,z:8.4,w:1.6,d:14,h:1,c:"#3fb35c",tc:"#6ad384",sway:3});
  cub(m,{x:x-4.5,y:y-4.5,z:9,w:9,d:9,h:.9,c:"#2f9e4f",tc:"#58c775",sway:3});
}
// ---------- Vịnh Hạ Long: đảo phủ rừng + vách đá vôi, hòn Trống Mái, làng chài nổi, du thuyền neo ----------
function hlh(a,b){var n=Math.imul(a*2654435761+b*40503+11,2246822519);n=Math.imul(n^(n>>>15),3266489917);return((n^(n>>>13))>>>0)%1000/1000}
// (x,y): tâm chân đảo; s: cạnh chân; h: cao trên mặt nước (z=-3); rock: trụ đá dựng đứng thay vì đảo rừng
function karst(m,x,y,s,h,sd,rock){
  var G=[["#2f7d3f","#4fae5c"],["#3a8a45","#5cbc66"],["#2a7338","#46a057"],["#4a9a3f","#8fb84e"]],
      R=[["#d9d4c4","#ece8da"],["#cbc6b5","#dfdbcc"],["#bdb8a7","#d1cdbe"]],
      n=Math.max(5,Math.round(h/5)),lh=h/n,nb=rock?n:Math.max(2,Math.round(n*.28)),
      e=rock?.85:1.5,f=rock?.64:.72,ln=(hlh(sd,7)-.5)*.5*s,ln2=(hlh(sd,8)-.5)*.3*s,
      k,t,w,cx,cy,z,c,g,sd2,L,off;
  cub(m,{x:x-s*.46,y:y-s*.46,z:-3.1,w:s*.92,d:s*.92,h:3.2,c:"#7d7b70",tc:"#8f8d82"}); // chân đá bị sóng xói
  for(k=0;k<n;k++){
    t=k/n;w=s*(1-f*Math.pow(t,e))*(.95+hlh(sd,k)*.08);
    cx=x+ln*t+(hlh(sd,k+20)-.5)*s*.05;cy=y+ln2*t+(hlh(sd,k+40)-.5)*s*.05;z=.2+k*lh;
    if(k<nb){
      c=R[(k+sd)%3];
      cub(m,{x:cx-w/2,y:cy-w/2,z:z,w:w,d:w,h:lh+.25,c:c[0],tc:c[1]});
    }else{
      g=G[hlh(sd,k+80)>.82?3:(k+sd)%3];
      cub(m,{x:cx-w/2,y:cy-w/2,z:z,w:w,d:w,h:lh+.25,c:g[0],tc:g[1]});
      // mảng vách đá vôi lộ ra trên sườn rừng
      if(k<n-1)for(sd2=0;sd2<4;sd2++){
        if(hlh(sd*13+k,100+sd2)>.38)continue;
        L=w*(.35+hlh(sd*13+k,110+sd2)*.4);off=(w-L)*hlh(sd*13+k,120+sd2);c=R[(k+sd2)%3];
        if(sd2===0)cub(m,{x:cx-w/2+off,y:cy-w/2-.5,z:z,w:L,d:.9,h:lh+.1,c:c[0],tc:c[1]});
        else if(sd2===1)cub(m,{x:cx-w/2+off,y:cy+w/2-.4,z:z,w:L,d:.9,h:lh+.1,c:c[0],tc:c[1]});
        else if(sd2===2)cub(m,{x:cx-w/2-.5,y:cy-w/2+off,z:z,w:.9,d:L,h:lh+.1,c:c[0],tc:c[1]});
        else cub(m,{x:cx+w/2-.4,y:cy-w/2+off,z:z,w:.9,d:L,h:lh+.1,c:c[0],tc:c[1]});
      }
    }
  }
  // mũ rừng trên đỉnh
  t=(n-1)/n;w=s*(1-f*Math.pow(t,e))*.95;cx=x+ln*t;cy=y+ln2*t;
  cub(m,{x:cx-w/2,y:cy-w/2,z:.2+n*lh,w:w,d:w,h:2.4,c:"#2f7d3f",tc:"#52b062"});
  cub(m,{x:cx-w*.3,y:cy-w*.3,z:.2+n*lh+2.4,w:w*.6,d:w*.6,h:1.8,c:"#276a35",tc:"#46a057"});
}
// du thuyền trắng neo: vài chiếc xoay hai hướng
function anchorage(m,x,y,n,sd){
  var i,bx2,by2,v,W,D;
  for(i=0;i<n;i++){
    v=hlh(sd,i)>.5;W=v?4.4:11;D=v?11:4.4;
    bx2=x+(i%4)*14+1.5+(hlh(sd,i+30)-.5)*2;by2=y+Math.floor(i/4)*14+1.5+(hlh(sd,i+60)-.5)*2;
    cub(m,{x:bx2,y:by2,z:-4.2,w:W,d:D,h:3.4,c:"#fafafa",tc:"#ffffff"});
    cub(m,{x:bx2+(v?.7:1.6),y:by2+(v?1.6:.7),z:-.8,w:v?3:7,d:v?7:3,h:2.6,c:"#ffffff",win:{g:"#8fc9ee",f:"#ffffff",fx:1,pw:2,gh:1.4,ph:2.6}});
    cub(m,{x:bx2+(v?.4:1.2),y:by2+(v?1.2:.4),z:1.8,w:v?3.8:7.8,d:v?7.8:3.8,h:.6,c:"#8a5a33",tc:"#a8733f"});
  }
}
var HLB=mesh(function(m){
  var PE=PYE,x0=PE+SA,xs=[],ys=[],ss=[],i,j,x,y,s,h,ok,tries,d,cx,cy,hx0,hy0,sid=1,rk,tt,cnt,
      TI=[[8,38,60,.08],[16,20,34,.35],[18,9,16,.5]];
  function put(px,py,ps){xs.push(px);ys.push(py);ss.push(ps)}
  // hòn Trống Mái: hai trụ đá dính nhau (một cao, một thấp) + bệ chung
  cx=IE*.34;cy=x0+170;
  put(cx,cy,34);
  cub(m,{x:cx-9,y:cy-4,z:-3,w:20,d:10,h:5,c:"#7d7b70",tc:"#8f8d82"});
  karst(m,cx-3,cy,15,46,901,1);karst(m,cx+8,cy+2,11,32,902,1);
  // làng chài nổi: nhà nhỏ trên bè gỗ, mái đỏ
  hx0=IE*.66;hy0=x0+150;put(hx0+30,hy0+14,80);
  var HC=["#f6efe0","#8fc9ee","#f4c542","#e0886e","#a8d58a"];
  for(i=0;i<9;i++){
    x=hx0+(i%5)*16+(i>4?8:0);y=hy0+(i>4?20:0)+(hlh(i,5)-.5)*4;
    cub(m,{x:x,y:y,z:-3.3,w:12,d:9,h:.9,c:"#a8733f",tc:"#c18b52"});
    cub(m,{x:x+1.5,y:y+1.5,z:-2.4,w:8,d:6,h:4,c:HC[i%5],win:{g:"#6fa8cf",f:HC[i%5],fx:1,pw:3,gh:2,ph:4}});
    cub(m,{x:x+.5,y:y+.7,z:1.6,w:10,d:7.6,h:1.3,c:"#c0503a",tc:"#e0705a"});
  }
  // 3 bãi neo du thuyền trắng (chừa chỗ trước khi rải đảo)
  [[.2,.5],[.5,.82],[.84,.4]].forEach(function(a,q){
    var ax=40+a[0]*(IE-160),ay=x0+98+a[1]*110;
    put(ax+28,ay+14,56);anchorage(m,ax,ay,q===1?8:7,q+1);
  });
  // đảo rải khắp vịnh: lớn -> vừa -> nhỏ, không chồng nhau, chừa luồng cho thuyền
  for(tt=0;tt<TI.length;tt++){
    cnt=0;
    for(tries=0;tries<300&&cnt<TI[tt][0];tries++,sid++){
      rk=hlh(sid,9)<TI[tt][3];
      s=TI[tt][1]+hlh(sid,3)*(TI[tt][2]-TI[tt][1]);
      if(rk)s*=.7;
      h=rk?s*1.5+14:(tt===0?24+s*.4:tt===1?18+s*.5:8+s*.8);
      x=40+hlh(sid,1)*(IE-80);
      y=x0+98+s/2+hlh(sid,2)*(BC-SA-98-36-s);
      ok=true;
      for(j=0;j<xs.length;j++){d=Math.hypot(x-xs[j],y-ys[j]);if(d<(s+ss[j])/2+9){ok=false;break}}
      if(!ok)continue;
      put(x,y,s);karst(m,x,y,s,h,sid,rk);cnt++;
    }
  }
  // đoạn vịnh mở rộng dưới ngoại ô: rải thêm đảo (nối tiếp dòng ngẫu nhiên, không đổi các đảo đã có)
  var TX=[3,6,6];
  for(tt=0;tt<TI.length;tt++){
    cnt=0;
    for(tries=0;tries<300&&cnt<TX[tt];tries++,sid++){
      rk=hlh(sid,9)<TI[tt][3];
      s=TI[tt][1]+hlh(sid,3)*(TI[tt][2]-TI[tt][1]);
      if(rk)s*=.7;
      h=rk?s*1.5+14:(tt===0?24+s*.4:tt===1?18+s*.5:8+s*.8);
      x=IE-20+hlh(sid,1)*(SUBW-20);
      y=x0+98+s/2+hlh(sid,2)*(BC-SA-98-36-s);
      ok=true;
      for(j=0;j<xs.length;j++){d=Math.hypot(x-xs[j],y-ys[j]);if(d<(s+ss[j])/2+9){ok=false;break}}
      if(!ok)continue;
      put(x,y,s);karst(m,x,y,s,h,sid,rk);cnt++;
    }
  }
});
// ---------- Trang trí ngoại ô: đèn đường, cây, lau sậy, bến gỗ, chòi trên đảo nhỏ, lan can cầu ----------
function subDecor(m){
  var GN=["#2c7a39","#25693a","#37893f","#2d7438","#438f4a","#1f5e33"],GT=["#4fae5c","#3f9e55","#5cbc66","#48a85a","#6ac772","#368f4a"],
      PE=PYE,sr=SRW/2,obs=[],i,j,x,y,r,s,t,tx,ty;
  function H(a,b){var n=Math.imul(a*131+b*17+7,2654435761);n=Math.imul(n^(n>>>15),2246822519);return((n^(n>>>13))>>>0)%1000/1000}
  function tr(x,y,t,s,ci){ftree(m,x,y,t,s,0)}
  function lamp(x,y){cub(m,{x:x,y:y,z:0,w:1.2,d:1.2,h:9,c:"#3a3f47"});cub(m,{x:x-1,y:y-.4,z:9,w:3.2,d:2,h:1.4,c:"#ffe28a",tc:"#fff2bd"})}
  function free(x,y,s){for(var q=0;q<obs.length;q++){var o=obs[q];if(x<o[0]+o[2]&&x+s>o[0]&&y<o[1]+o[3]&&y+s>o[1])return false}return true}
  function inLake(k,x,y){for(var q=0;q<k.r.length;q++){var e=k.r[q];if(x>=IE+e[0]&&x<=IE+e[0]+e[2]&&y>=e[1]&&y<=e[1]+e[3])return true}return false}
  function pier(x,y,len){
    cub(m,{x:x,y:y,z:-1.4,w:len,d:6,h:1.5,c:"#a8733f",tc:"#c18b52"});
    for(var q=0;q<len;q+=9){cub(m,{x:x+q,y:y-.6,z:-6,w:1.4,d:1.4,h:5,c:"#5a3a1f"});cub(m,{x:x+q,y:y+5.2,z:-6,w:1.4,d:1.4,h:5,c:"#5a3a1f"})}
  }
  function gazebo(x,y,roof){ // chòi nghỉ 16x16 trên đảo nhỏ giữa hồ
    cub(m,{x:x,y:y,z:0,w:16,d:16,h:1.2,c:"#e8dfc8",tc:"#f3ecd8"});
    [[1,1],[13.6,1],[1,13.6],[13.6,13.6]].forEach(function(q){cub(m,{x:x+q[0],y:y+q[1],z:1.2,w:1.4,d:1.4,h:7.6,c:"#fff6e0",tc:"#ffffff"})});
    cub(m,{x:x-1.5,y:y-1.5,z:8.8,w:19,d:19,h:1.4,c:roof,tc:roof});
    cub(m,{x:x+2,y:y+2,z:10.2,w:12,d:12,h:1.4,c:roof,tc:roof});
    cub(m,{x:x+5,y:y+5,z:11.6,w:6,d:6,h:1.6,c:"#d4af37",tc:"#f0cf63"});
  }
  // vật cản cho cây: hồ, thảm cỏ quanh các mảnh đất, đường
  SLK.forEach(function(k){k.r.forEach(function(e){obs.push([IE+e[0]-1,e[1]-1,e[2]+2,e[3]+2])})});
  for(i=0;i<NS;i++)obs.push([SPX[i]-10,SPY[i]-10,PW+20,PH+20]);
  obs.push([IE-30,BRY-24,80,48]); // chừa chỗ cho đầu cầu dây văng
  EBY.forEach(function(v){obs.push([IE+SVE-10,v-26,70,52])});
  obs.push([IE-30,BYC[1]-18,80,36]); // chừa chỗ cho đầu cầu nối nhánh đảo
  SVR.forEach(function(u){obs.push([IE+u-sr-4,SHR[0]-sr-4,SRW+8,SHR[4]-SHR[0]+SRW+8])});
  SHR.forEach(function(v){obs.push([IE+SVR[0]-sr-4,v-sr-4,SVE-SVR[0]+SRW+8,SRW+8])});
  // cây rải trong các khoảng cỏ trống
  for(i=0,x=IE+5;x<WW-12;x+=19,i++)for(j=0,y=5;y<PE-12;y+=19,j++){
    if(H(i*97+j,5)>.42)continue;
    s=7+H(i,j+9)*4;t=3+H(i+3,j)*4;tx=x+(H(i,j)-.5)*8;ty=y+(H(j,i+2)-.5)*8;
    if(free(tx,ty,s))tr(tx,ty,t,s,(i*3+j)%6);
  }
  for(y=8;y<PE-10;y+=20){r=H(y,3);if(EBY.some(function(v){return Math.abs(y-v)<24}))continue;tr(WW-18,y,4+r*3,11+r*2,(y/20|0)%6)} // hàng cây bờ đông
  // đèn đường dọc các đường (tránh ngã tư)
  // lau sậy mọc dọc mép hồ (chỉ đặt ở điểm nằm trên biên hợp các hình chữ nhật của hồ)
  SLK.forEach(function(k,ki){k.r.forEach(function(e,ri){
    var x0=IE+e[0],y0=e[1],x1=x0+e[2],y1=y0+e[3],c,n,q,px,py,dx,dy,sd;
    for(c=0;c<4;c++){
      n=Math.floor((c<2?e[2]:e[3])/30);dx=c>1?(c===2?-5:5):0;dy=c<2?(c===0?-5:5):0;
      for(q=0;q<n;q++){
        sd=ki*500+ri*70+c*9+q;if(H(sd,2)>.4)continue;
        if(c===0){px=x0+8+q*30+H(sd,3)*14;py=y0+2.5}else if(c===1){px=x0+8+q*30+H(sd,3)*14;py=y1-3.5}
        else if(c===2){px=x0+2.5;py=y0+8+q*30+H(sd,3)*14}else{px=x1-3.5;py=y0+8+q*30+H(sd,3)*14}
        if(inLake(k,px+dx,py+dy))continue;
        for(t=0;t<3;t++)cub(m,{x:px+t*1.8,y:py+(t%2)*1.6,z:-3,w:.9,d:.9,h:5+H(sd,t+4)*4,c:"#4f7a3a",tc:"#7a8f3a"});
      }
    }
  })});
  // bến gỗ + chòi nghỉ trên đảo nhỏ
  pier(IE+436,150,36);pier(IE+716,1020,36);
  gazebo(IE+582,145,"#c0503a");gazebo(IE+602,1010,"#3b82c4");
  tr(IE+566,137,3,8,0);tr(IE+604,160,3,8,2);tr(IE+588,1002,3,8,1);tr(IE+620,1026,3,8,3);
  // lan can + đèn trên cầu nối nhánh đảo với ngoại ô (chỉ đoạn qua nước)
  var b0=BX+BL[1],b1=IE-22;
  [BYC[1]-11,BYC[1]+10].forEach(function(yy){
    cub(m,{x:b0,y:yy,z:.1,w:b1-b0,d:1,h:2.2,c:"#c7ccd2",tc:"#e3e6ea"});
    for(x=b0;x<b1;x+=10)cub(m,{x:x,y:yy-.2,z:.1,w:1.2,d:1.4,h:3.4,c:"#8a8f96"});
  });
}
var SCN=mesh(function(m){
  var RW2=OX-16-RX,PE=PYE,i,k,x,y,
      UC=["#e0443e","#f4c542","#2b8fe0","#3aa66a"];
  // các cầu đường bộ qua sông (mặt cầu cao 6, thuyền chạy được bên dưới) + dốc hai đầu + lan can + cột chống
  RBY.forEach(function(yb){
  cub(m,{x:RX,y:yb-8,z:6,w:RW2,d:16,h:1.4,c:"#6b7480",tc:"#7b8794"});
  for(k=0;k<3;k++){
    cub(m,{x:RX-4*(k+1),y:yb-8,z:0,w:4,d:16,h:4.5-1.5*k,c:"#6b7480",tc:"#7b8794"});
    cub(m,{x:RX+RW2+4*k,y:yb-8,z:0,w:4,d:16,h:4.5-1.5*k,c:"#6b7480",tc:"#7b8794"});
  }
  for(x=RX+3;x<RX+RW2-2;x+=9)cub(m,{x:x,y:yb-.4,z:7.4,w:5,d:.8,h:.1,c:"#f2f2f2"});
  cub(m,{x:RX,y:yb-8,z:7.4,w:RW2,d:1,h:2.2,c:"#c7ccd2",tc:"#e3e6ea"});
  cub(m,{x:RX,y:yb+7,z:7.4,w:RW2,d:1,h:2.2,c:"#c7ccd2",tc:"#e3e6ea"});
  for(k=0;k<4;k++)cub(m,{x:RX+6+k*(RW2-16)/3,y:yb-6,z:-6,w:4,d:12,h:12,c:"#8a8f96",tc:"#a4a9b0"});
  });
  // dải phân cách giữa các con đường của thành phố chính: bồn cỏ nâng cao có viền đá, trồng một hàng cây ở giữa (hai làn xe chạy hai bên)
  (function(){
    var GRN2=["#5f9f33","#6bb03c","#559a30","#76ba44","#62a838"],GTP2=["#8fcb4f","#a3d95e","#86c24a","#b2e26c","#98d055"],
        MW=7,NT=6,a,c,j,n,half,ctr,p,sz,tt,ci,k;
    function st(x,y,t,s,ci2,k2){ftree(m,x,y,t,s,.7,k2)}
    // đường dọc (chạy theo trục y): dải phân cách chạy dọc từng hàng mảnh đất, bỏ trống ở ngã tư
    for(a=0;a<=NC;a++){
      ctr=roadX(a);
      for(j=0;j<NR;j++){
        cub(m,{x:ctr-MW/2,y:RYS[j],z:0,w:MW,d:PH,h:.7,c:"#d8d3c4",tc:"#6fae4f"});
        for(n=0;n<9;n++)gtuft(m,ctr+(rh(a*41+j*7+n)-.5)*(MW-2),RYS[j]+3+rh(a*43+j*5+n+9)*(PH-6),.7,a*1009+j*101+n*13);
        for(n=0;n<NT;n++){
          p=RYS[j]+7+n*(PH-14)/(NT-1);k=a*131+j*17+n*5;
          if(rh(k)<.05)continue;
          sz=5.6+rh(k+1)*3;tt=2.4+rh(k+2)*2.6;ci=(a+j+n)%5;
          st(ctr-sz/2,p-sz/2,tt,sz,ci,k);
        }
      }
    }
    // đường ngang (chạy theo trục x): dải phân cách chạy dọc từng cột mảnh đất
    for(a=0;a<=NR;a++){
      ctr=roadY(a);
      for(c=0;c<NC;c++){
        cub(m,{x:CXS[c],y:ctr-MW/2,z:0,w:PW,d:MW,h:.7,c:"#d8d3c4",tc:"#6fae4f"});
        for(n=0;n<9;n++)gtuft(m,CXS[c]+3+rh(a*47+c*7+n)*(PW-6),ctr+(rh(a*53+c*5+n+9)-.5)*(MW-2),.7,a*1013+c*103+n*17+500);
        for(n=0;n<NT;n++){
          p=CXS[c]+7+n*(PW-14)/(NT-1);k=a*137+c*19+n*7+400;
          if(rh(k)<.05)continue;
          sz=5.6+rh(k+1)*3;tt=2.4+rh(k+2)*2.6;ci=(a+c+n)%5;
          st(p-sz/2,ctr-sz/2,tt,sz,ci,k);
        }
      }
    }
  })();
  // quận tây: cũng có dải phân cách bồn cỏ + hàng cây xanh giữa các con đường như thành phố chính
  (function(){
    var MW=7,NT=6,a,c,j,n,p,sz,tt,k,ctr,q0,Z=.8;
    for(a=0;a<=DNC;a++){ // đường dọc: dải chạy dọc từng hàng mảnh đất
      ctr=DRX[a];
      for(j=0;j<DNR;j++){
        q0=XD[1]+M+j*(PH+GY);
        cub(m,{x:ctr-MW/2,y:q0,z:0,w:MW,d:PH,h:Z,c:"#d8d3c4",tc:"#6fae4f"});
        for(n=0;n<9;n++)gtuft(m,ctr+(rh(a*41+j*7+n+7000)-.5)*(MW-2),q0+3+rh(a*43+j*5+n+7009)*(PH-6),Z,a*1009+j*101+n*13+7000);
        for(n=0;n<NT;n++){
          p=q0+7+n*(PH-14)/(NT-1);k=a*131+j*17+n*5+7000;
          if(rh(k)<.05)continue;
          sz=5.6+rh(k+1)*3;tt=2.4+rh(k+2)*2.6;
          ftree(m,ctr-sz/2,p-sz/2,tt,sz,Z,k);
        }
      }
    }
    for(a=0;a<=DNR;a++){ // đường ngang: dải chạy dọc từng cột mảnh đất
      ctr=DRY[a];
      for(c=0;c<DNC;c++){
        q0=XD[0]+M+c*(PW+GX);
        cub(m,{x:q0,y:ctr-MW/2,z:0,w:PW,d:MW,h:Z,c:"#d8d3c4",tc:"#6fae4f"});
        for(n=0;n<9;n++)gtuft(m,q0+3+rh(a*47+c*7+n+7100)*(PW-6),ctr+(rh(a*53+c*5+n+7109)-.5)*(MW-2),Z,a*1013+c*103+n*17+7500);
        for(n=0;n<NT;n++){
          p=q0+7+n*(PW-14)/(NT-1);k=a*137+c*19+n*7+7400;
          if(rh(k)<.05)continue;
          sz=5.6+rh(k+1)*3;tt=2.4+rh(k+2)*2.6;
          ftree(m,p-sz/2,ctr-sz/2,tt,sz,Z,k);
        }
      }
    }
  })();
  // cây hai bên bờ sông
  for(y=14;y<PE;y+=34){
    if(RBY.some(function(v){return Math.abs(y-v)<20}))continue;
    tree(m,3,y,4,6,0);tree(m,OX-13,y+8,3,5,0);
  }
  // bãi biển: cọ dọc mép cát, ô dù + ghế nằm
  for(x=OX+6,i=0;x<WW-10;x+=52,i++)palm(m,x,PE+4+(i%2)*3);
  for(x=OX+26,i=0;x<WW-30;x+=64,i++){
    y=PE+16+(i%2)*6;
    cub(m,{x:x-.5,y:y-.5,z:0,w:1,d:1,h:9,c:"#e8e8e8"});
    cub(m,{x:x-6,y:y-6,z:9,w:12,d:12,h:1.4,c:UC[i%4],tc:UC[i%4]});
    cub(m,{x:x-2,y:y-2,z:10.4,w:4,d:4,h:1,c:UC[i%4],tc:UC[i%4]});
    cub(m,{x:x+7,y:y-4,z:0,w:3.2,d:9,h:1,c:"#ffffff",tc:"#f4f4f4"});
    cub(m,{x:x-10,y:y-4,z:0,w:3.2,d:9,h:1,c:UC[(i+1)%4],tc:UC[(i+1)%4]});
  }
  // quán kem
  x=OX+(IE-OX)*.15;y=PE+38;
  cub(m,{x:x,y:y,z:0,w:16,d:10,h:8,c:"#f6efe0",win:{g:"#8fc9ee",f:"#f6efe0",fx:2,pw:6,gh:3,ph:8}});
  cub(m,{x:x-1.5,y:y-1.5,z:8,w:19,d:13,h:1.6,c:"#e0443e",tc:"#f26b64"});
  // chòi cứu hộ
  x=OX+(IE-OX)*.45;y=PE+38;
  for(i=0;i<4;i++)cub(m,{x:x+(i&1)*7,y:y+(i>>1)*7,z:0,w:1.2,d:1.2,h:6,c:"#8a5a33"});
  cub(m,{x:x-.6,y:y-.6,z:6,w:9,d:9,h:.8,c:"#a8733f",tc:"#c18b52"});
  cub(m,{x:x+1,y:y+1,z:6.8,w:6,d:6,h:5,c:"#f6efe0",win:{g:"#8fc9ee",f:"#f6efe0",fx:1,pw:3,gh:2,ph:5}});
  cub(m,{x:x-.8,y:y-.8,z:11.8,w:10,d:10,h:1.4,c:"#d6212b",tc:"#ff4a4a"});
  // cầu cảng ra biển + đèn biển sọc đỏ trắng
  var px=OX+(IE-OX)*.78,pe=PE+SA+34;
  cub(m,{x:px-5,y:PE+40,z:.4,w:10,d:pe-PE-40+4,h:1.2,c:"#a8733f",tc:"#c18b52"});
  for(y=PE+SA+4;y<pe+4;y+=10){cub(m,{x:px-5,y:y,z:-7,w:1.6,d:1.6,h:7.4,c:"#5a3a1f"});cub(m,{x:px+3.4,y:y,z:-7,w:1.6,d:1.6,h:7.4,c:"#5a3a1f"})}
  [[9,6,"#d6212b"],[8,6,"#ffffff"],[7,6,"#d6212b"],[6.2,6,"#ffffff"]].forEach(function(g,j){
    cub(m,{x:px-g[0]/2,y:pe-g[0]/2,z:1.6+j*6,w:g[0],d:g[0],h:g[1],c:g[2],tc:g[2]});
  });
  cub(m,{x:px-4.5,y:pe-4.5,z:25.6,w:9,d:9,h:.8,c:"#555b63"});
  cub(m,{x:px-1.8,y:pe-1.8,z:26.4,w:3.6,d:3.6,h:4,c:"#ffe28a",tc:"#fff2bd"});
  cub(m,{x:px-3,y:pe-3,z:30.4,w:6,d:6,h:1.6,c:"#d6212b",tc:"#ff4a4a"});
  // ----- khu biệt thự đảo (xương cá, chưa có nhà): đèn đường, quảng trường, dải cây, đảo rừng -----
  var GRN=["#2c7a39","#25693a","#37893f","#2d7438","#438f4a","#1f5e33"],GTP=["#4fae5c","#3f9e55","#5cbc66","#48a85a","#6ac772","#368f4a"],ii,q,r,y0,yc,pe2,x2;
  function hh(a,b){var n=Math.imul(a*131+b*17+7,2654435761);n=Math.imul(n^(n>>>15),2246822519);return((n^(n>>>13))>>>0)%1000/1000}
  function itree(x,y,t,s,ci){ftree(m,x,y,t,s,0)}
  for(ii=0;ii<BN.length;ii++){
    y0=BY[ii];yc=BYC[ii];pe2=BX+BL[ii];
    for(x=BX+2,k=0;x<pe2-34;x+=8,k++){ // dải cây thấp ở mép bắc/nam nhánh
      r=hh(ii*100+k,1);
      itree(x,y0+.2,2+r*2,6,(k+ii)%6);
      itree(x+3,y0+BSH-6.2,2+r*2,6,(k+ii+2)%6);
    }
    // quảng trường cuối nhánh: đài phun nước + cây
    var fy=ii===1?yc-40:yc; // nhánh có cầu: đài phun nước dời sang bên để không chắn đường
    cub(m,{x:pe2-21,y:fy-7,z:0,w:14,d:14,h:2,c:"#c8c8c8",tc:"#e0e0e0"});
    cub(m,{x:pe2-19.5,y:fy-5.5,z:2,w:11,d:11,h:.2,c:"#38c0e8",tc:"#8fe3ff"});
    cub(m,{x:pe2-15,y:fy-1,z:2,w:2,d:2,h:6,c:"#e8f6ff"});
    for(k=0;k<4;k++){itree(pe2-24,y0+12+k*8,3,8,(k+ii)%6);itree(pe2-24,y0+BSH-20-k*8,3,8,(k+ii+3)%6)}
    for(k=0;k<3;k++){itree(pe2-12,y0+12+k*10,3,8,(k+ii+1)%6);itree(pe2-12,y0+BSH-20-k*10,3,8,(k+ii+4)%6)}
  }
  for(y=8;y<PE-10;y+=22){if(Math.abs(y-BRY)<=30||Math.abs(y-BYC[1])<=26)continue;r=hh(y,3);itree(IE-18,y,4+r*3,11+r*2,(y/22|0)%6)} // bờ cây phía đông
  // cỏ mọc ở viền các mảnh đất và khe giữa hai ô xây (tránh khu sân bay / công viên lớn)
  (function(){
    var p,q,x0,y0,tx,ty,n,tries,sx,ok,z0=PZ,sd;
    for(p=0;p<NP;p++){
      if(inAP(2*p)||parkZone(2*p)>=0||cpZone(2*p)>=0||inBig(2*p))continue;
      x0=plotX(p);y0=plotY(p);
      for(n=0,tries=0;n<12&&tries<40;tries++){
        sd=p*977+tries*31;tx=x0+3+rh(sd)*(PW-6);ty=y0+3+rh(sd+1)*(PH-6);ok=true;
        for(q=0;q<2;q++){sx=x0+PD+q*(SZ+GP);if(tx>sx-1.5&&tx<sx+SZ+1.5&&ty>y0+PD-1.5&&ty<y0+PD+SZ+1.5){ok=false;break}}
        if(!ok)continue;
        gtuft(m,tx,ty,z0,sd+7);n++;
      }
    }
  })();
  subDecor(m);
});
// ---------- Vành đai quanh bản đồ: bãi cát ven bờ + rừng cây dày phủ kín khoảng trống ----------
var RNG=mesh(function(m){
  var MG=FMG,BW=170,Z0=-2.45,H=2.45,SAND=[.93,.85,.64],GRN=[.5,.76,.38],
      SE=[.18,.61,.85],TL=[SE[0]*.55,Math.min(1,SE[1]*1.08),SE[2]*.82],i,j,k,x,y,tx,ty,s,ch,c,d,ok,IS=[],
      GR=[[-MG,-MG,WW+2*MG,MG],[XD[0]-36,0,XD[2]+36+Math.min(36,DGAP),XD[1]]]; // mảng đất cỏ để đặt rừng: dải phía bắc + mảnh đất cỏ nối rừng với quận tây
  function top(c){var sd=c.map(function(v){return v*.72});return function(k){return fs(k==="t"?c:sd)}}
  function inG(x,y,s){for(var q=0;q<GR.length;q++){var g=GR[q];if(x>=g[0]&&y>=g[1]&&x+s<=g[0]+g[2]&&y+s<=g[1]+g[3])return true}return false}
  cub(m,{raw:function(o){
    function B(x,y,w,d,c){bx(o,x,y,Z0,w,d,H,top(c))}
    // nền rừng
    GR.forEach(function(g,gi){if(gi===0)carve(g[0],g[1],g[0]+g[2],g[1]+g[3],RVWATER.concat(NWAT,NRM)).forEach(function(r){B(r[0],r[1],r[2],r[3],GRN)}); // dải rừng phía bắc: khoét theo dòng sông, hồ, sông nhánh và bờ cát của chúng
      else B(g[0],g[1],g[2],g[3],GRN)});
    NRM.forEach(function(r){bx(o,r[0],r[1],Z0,r[2],r[3],1.45,top([.95,.88,.66]))}); // bờ cát quanh hồ: thấp hơn mặt rừng một chút, cao hơn mặt nước
    // biển vô tận phía nam: lòng cát + mặt nước, rộng hết vành đai (mép xa mờ dần vào chân trời)
    [[-MG,WH,WW+2*MG,MG],[-MG,0,MG,WH],[WW,0,MG,WH]].forEach(function(r){ // biển bao cả phía nam và hai bên (tây/đông)
      fl(o,r[0],r[1],-14,r[2],r[3],fs(SAND));
      bx(o,r[0],r[1],-GD,r[2],r[3],GD-3,top(TL));
    });
  }});
  // đảo đá vôi rải khắp biển
  for(k=0;k<900&&IS.length<46;k++){
    s=40+hlh(k,41)*70;x=-MG+100+hlh(k,42)*(WW+2*MG-200);y=WH+90+hlh(k,43)*(MG-190);ok=true;
    if(x>-60&&x<WW+60&&y<WH+130)continue;
    for(j=0;j<IS.length;j++){d=Math.hypot(x-IS[j][0],y-IS[j][1]);if(d<(s+IS[j][2])/2+30){ok=false;break}}
    if(!ok)continue;
    IS.push([x,y,s]);j=hlh(k,44)<.3;
    karst(m,x,y,j?s*.6:s,j?s*1.5+14:20+s*.5,500+k,j);
  }
  // dừa quanh quận tây, lan can cầu, dừa + cây ở quảng trường các nhánh đảo phía đông
  (function(){var a,L=-XD[4]+2;
    for(a=XD[0]-36;a<XD[0]+XD[2]+Math.min(36,DGAP);a+=48)palm(m,a,XD[1]+XD[3]+24);
    for(a=XD[1]+30;a<XD[1]+XD[3];a+=60){palm(m,XD[0]-24,a);if(DGAP>=36&&Math.abs(a-XD[5])>40)palm(m,XD[4]+24,a)}
    RBY.reduce(function(r,v){return r.concat([v-8,v+7])},[]).forEach(function(yy){
      cub(m,{x:XD[4],y:yy,z:.1,w:L,d:1,h:2.2,c:"#c7ccd2",tc:"#e3e6ea"});
      for(a=XD[4];a<0;a+=10)cub(m,{x:a,y:yy-.2,z:.1,w:1.2,d:1.4,h:3.4,c:"#8a8f96"});
    });
    EB.forEach(function(e,b){var bl=e[2]-28,y0=e[1]-101,k;
      for(k=0;k<4;k++){palm(m,e[0]+bl+14,y0+26+k*50+(k>1?26:0));ftree(m,e[0]+bl+4,y0+14+k*54+(k>1?26:0),3,8,.1,b*91+k)}
    });
  })();
  // hàng dừa dọc bãi cát
  // rừng: cây nhỏ có thân + tán 2-3 bậc (lắc theo gió khi bật shader), rải dày theo cụm, chừa dải cỏ quanh hồ/sông như ảnh mẫu
  // RKP=[1,1]: ô nào còn đất cũng có cây (rừng phủ kín). RSP = bước lưới (nhỏ hơn -> rừng dày hơn, nhưng mesh nặng hơn); RKP = tỉ lệ ô có cây (thấp..cao theo cụm); RS0/RS1 = cạnh tán nhỏ nhất/lớn nhất
  var RSP=45,RS0=48,RS1=64,RDK=1.9,CVC=10,CVW=Math.ceil((WW+2*MG)/CVC),CV=new Uint8Array(CVW*Math.ceil((WH+MG)/CVC)),cx0,cy0;
  // ===== Rừng: chỉ dựng những mặt thật sự nhìn thấy =====
  // Camera cố định (rot=45°, nghiêng TILT, chiếu trực giao) nhìn từ phía (+x,+y,+z) nên chỉ thấy mặt NAM (y lớn), mặt ĐÔNG (x lớn) và mặt TRÊN của mỗi khối.
  //  - mặt bắc / tây / đáy: không bao giờ lên màn hình => không dựng.
  //  - mặt nam / đông / trên mà MỌI tia nhìn từ mặt đó về phía camera đều chạm một khối tán khác (kể cả tầng tán của chính cây đó) => không dựng.
  //  - thân cây: chỉ dựng đoạn thấp chưa bị tán che.
  // Các khối che được co biên (fmx/fmz) lớn hơn độ lắc của gió (~2 đơn vị) nên khi tán đung đưa cũng không lộ khe hở.
  // Cây được dựng theo thứ tự gần camera -> xa để GPU loại sớm các điểm ảnh phía sau.
  // LƯU Ý: nếu sau này cho phép xoay camera (đổi rot/TILT) thì phải xem lại cả đoạn này.
  var fvh=Math.sin(TILT*Math.PI/180)*Math.SQRT1_2,fvz=Math.cos(TILT*Math.PI/180),fkx=fvh/fvz, // hướng tới camera = (fvh,fvh,fvz); fkx = độ dịch x (và y) của tia khi lên cao thêm 1 đơn vị
      ftrs=[],fgh=new Map(),fgc=64,fmx=2.5,fmz=.6,fdep=5,fzmx=0,fstamp=0,fstc={},
      fTS=ws({c:"#5f4129",tc:"#6e4c30"},SHADE.s),fTE=ws({c:"#5f4129",tc:"#6e4c30"},SHADE.e);
  // một khối tán: hộp gốc + hộp đã co biên (dùng làm vật che) được đăng ký vào lưới băm theo x,y
  function fbox(T,x0,y0,z0,w,d,h,sw){
    var B={x0:x0,y0:y0,z0:z0,x1:x0+w,y1:y0+d,z1:z0+h,sw:sw,st:0,sx0:x0+fmx,sy0:y0+fmx,sz0:z0+fmz,sx1:x0+w-fmx,sy1:y0+d-fmx,sz1:z0+h-fmz},gx,gy,k,g0,g1;
    if(B.z1>fzmx)fzmx=B.z1;
    if(B.sx1>B.sx0&&B.sy1>B.sy0&&B.sz1>B.sz0){
      g0=Math.floor(B.y0/fgc);g1=Math.floor(B.y1/fgc);
      for(gx=Math.floor(B.x0/fgc);gx<=Math.floor(B.x1/fgc);gx++)for(gy=g0;gy<=g1;gy++){
        k=(gx+256)*1024+gy+256;
        if(!fgh.has(k))fgh.set(k,[]);
        fgh.get(k).push(B);
      }
    }
    return B;
  }
  // các khối có thể che một mặt nằm trong hộp [x0,x1]x[y0,y1], điểm thấp nhất ở độ cao z0 (trừ khối chứa chính mặt đó)
  function fcands(x0,y0,z0,x1,y1,self){
    var R=[],gx,gy,gx1=Math.floor((x1+fkx*(fzmx-z0))/fgc),gy1=Math.floor((y1+fkx*(fzmx-z0))/fgc),gy0=Math.floor(y0/fgc),L,k,B,dz;
    fstamp++;
    for(gx=Math.floor(x0/fgc);gx<=gx1;gx++)for(gy=gy0;gy<=gy1;gy++){
      L=fgh.get((gx+256)*1024+gy+256);if(!L)continue;
      for(k=0;k<L.length;k++){
        B=L[k];if(B.st===fstamp||B===self)continue;B.st=fstamp;
        dz=fkx*(B.sz1-z0);
        if(B.sx1>x0&&B.sy1>y0&&B.sz1>z0&&B.sx0<x1+dz&&B.sy0<y1+dz)R.push(B);
      }
    }
    return R;
  }
  // tia từ điểm trên mặt (ax: 0=mặt đông x=cc, 1=mặt nam y=cc, 2=mặt trên z=cc) theo hướng camera có chạm khối B (đã co biên) không
  function fhit(ax,cc,u,v,B){
    var px,py,pz,lo,hi;
    if(ax===0){px=cc;py=u;pz=v}else if(ax===1){px=u;py=cc;pz=v}else{px=u;py=v;pz=cc}
    lo=Math.max((B.sx0-px)/fvh,(B.sy0-py)/fvh,(B.sz0-pz)/fvz);
    hi=Math.min((B.sx1-px)/fvh,(B.sy1-py)/fvh,(B.sz1-pz)/fvz);
    return hi>lo&&hi>0;
  }
  // hình chữ nhật [u0,u1]x[v0,v1] trên mặt bị che hoàn toàn? Một khối che trọn cả 4 góc thì che trọn cả hình (tập tia chạm một khối lồi là lồi); nếu không, chia đôi rồi xét từng nửa
  function fhid(ax,cc,u0,u1,v0,v1,L,dep){
    var n=L.length,k,B,m;
    for(k=0;k<n;k++){
      B=L[k];
      if(fhit(ax,cc,u0,v0,B)&&fhit(ax,cc,u1,v0,B)&&fhit(ax,cc,u1,v1,B)&&fhit(ax,cc,u0,v1,B)){
        if(k){L[k]=L[0];L[0]=B} // khối vừa che được lên đầu danh sách để thử trước ở hình kế tiếp
        return true;
      }
    }
    if(dep<=0)return false;
    if(u1-u0>=v1-v0){m=(u0+u1)/2;return fhid(ax,cc,u0,m,v0,v1,L,dep-1)&&fhid(ax,cc,m,u1,v0,v1,L,dep-1)}
    m=(v0+v1)/2;return fhid(ax,cc,u0,u1,v0,m,L,dep-1)&&fhid(ax,cc,u0,u1,m,v1,L,dep-1);
  }
  function fst(ci,sw,f){ // kiểu vật liệu của tán: f=0 nam, 1 đông, 2 mặt trên (giống emitCub)
    var k=ci*100+sw*10+f,s=fstc[k],q;
    if(!s){q={c:TGR[ci][0],tc:TGR[ci][1],sway:sw};
      if(f===2){s=fs(hx(q.tc,1.1));s.c[3]+=4*sw}else s=ws(q,f?SHADE.e:SHADE.s);
      fstc[k]=s}
    return s;
  }
  // plant: một cây (thân + 2-3 bậc tán) cạnh s tại (tx,ty); chỉ ghi lại các khối, hình học được dựng sau khi biết hết mọi cây (để xét che khuất giữa các cây)
  // đồng thời đánh dấu ô đã có tán vào CV để lượt lấp chỗ trống biết chỗ nào còn hở
  function plant(tx,ty,s,i,j){var ci=1+Math.floor(Math.pow(rh(i*3+j*17),RDK)*7),r1=rh(i*5+j*11),ch=s*(.3+.12*r1),tt=11+r1*5,tw=Math.max(3,s*.1),p,q,
      T={tx:tx,ty:ty,s:s,ci:ci,tw:tw,tt:tt,bx:[]};
    T.bx.push(fbox(T,tx,ty,tt,s,s,ch,1)); // tán bậc dưới (rộng)
    T.bx.push(fbox(T,tx+s*.1,ty+s*.1,tt+ch,s*.8,s*.8,ch*.7,3)); // tán bậc trên (thấp, rộng)
    if(r1>.72)T.bx.push(fbox(T,tx+s*.3,ty+s*.3,tt+ch*1.7,s*.4,s*.4,ch*.45,4)); // chóp nhỏ cho một số cây cao
    ftrs.push(T);
    for(p=Math.floor((tx+MG)/CVC);p<=Math.floor((tx+s+MG)/CVC);p++)for(q=Math.floor((ty+MG)/CVC);q<=Math.floor((ty+s+MG)/CVC);q++)CV[q*CVW+p]=1}
  // lượt 1: lưới cây lớn, ô nào còn đất cũng có cây (không chừa dải cỏ, không mọc đè hồ/sông/bờ cát)
  for(i=0,x=-MG+20;x<WW+MG-80;x+=RSP,i++)for(j=0,y=-MG+20;y<WH-40;y+=RSP,j++){
    tx=x+(rh(i*91+j)-.5)*RSP*.5;ty=y+(rh(j*57+i+3)-.5)*RSP*.5;s=RS0+Math.pow(rh(i*13+j*7),1.4)*(RS1-RS0);
    if(!inG(tx,ty,s)||rvHit(tx,ty,s)||nHit(tx,ty,s))continue;
    plant(tx,ty,s,i,j);
  }
  // lượt 2: lấp mọi kẽ hở còn sót (dải đất hẹp ven nước, chỗ cây lớn không vừa) bằng cây nhỏ trên lưới 18; chỉ trồng ở ô chưa có tán
  for(i=0,x=-MG+20;x<WW+MG-80;x+=18,i++)for(j=0,y=-MG+20;y<WH-40;y+=18,j++){
    s=22+rh(i*7+j*19+500)*12;
    if(!inG(x,y,s)||rvHit(x,y,s)||nHit(x,y,s))continue;
    cx0=Math.floor((x+s/2+MG)/CVC);cy0=Math.floor((y+s/2+MG)/CVC);
    if(CV[cy0*CVW+cx0])continue;
    plant(x,y,s,i+500,j+500);
  }
  // dựng hình: duyệt cây từ gần camera ra xa, mỗi khối chỉ xuất mặt nam / đông / trên chưa bị che
  cub(m,{raw:function(o){
    var order=ftrs.slice().sort(function(a,b){return(b.tx+b.ty+b.s)-(a.tx+a.ty+a.s)}),ti,bi,T,B,L,zc,ts,dd,hw;
    for(ti=0;ti<order.length;ti++){
      T=order[ti];
      for(bi=T.bx.length-1;bi>=0;bi--){
        B=T.bx[bi];
        L=fcands(B.x0,B.y1,B.z0,B.x1,B.y1,B); // mặt nam
        if(!fhid(1,B.y1,B.x0,B.x1,B.z0,B.z1,L,fdep))fq(o,[B.x0,B.y1,B.z0],[B.x1,B.y1,B.z0],[B.x1,B.y1,B.z1],[B.x0,B.y1,B.z1],B.x1-B.x0,B.z1-B.z0,1,fst(T.ci,B.sw,0));
        L=fcands(B.x1,B.y0,B.z0,B.x1,B.y1,B); // mặt đông
        if(!fhid(0,B.x1,B.y0,B.y1,B.z0,B.z1,L,fdep))fq(o,[B.x1,B.y0,B.z0],[B.x1,B.y1,B.z0],[B.x1,B.y1,B.z1],[B.x1,B.y0,B.z1],B.y1-B.y0,B.z1-B.z0,1,fst(T.ci,B.sw,1));
        L=fcands(B.x0,B.y0,B.z1,B.x1,B.y1,B); // mặt trên
        if(!fhid(2,B.z1,B.x0,B.x1,B.y0,B.y1,L,fdep))fq(o,[B.x0,B.y0,B.z1],[B.x1,B.y0,B.z1],[B.x1,B.y1,B.z1],[B.x0,B.y1,B.z1],B.x1-B.x0,B.y1-B.y0,1,fst(T.ci,B.sw,2));
      }
      // thân: từ độ cao zc trở lên nằm trọn dưới tán bậc dưới (tia từ cạnh thân chạm tán trước khi ra khỏi mép tán) nên chỉ dựng đoạn 0..zc, và chỉ mặt nam + đông
      zc=T.tt+fmz-(T.s/2-T.tw/2-fmx)/fkx;
      if(zc>.3){
        ts=T.tx+T.s/2;dd=T.ty+T.s/2;hw=T.tw/2;
        fq(o,[ts-hw,dd+hw,0],[ts+hw,dd+hw,0],[ts+hw,dd+hw,zc],[ts-hw,dd+hw,zc],T.tw,zc,1,fTS);
        fq(o,[ts+hw,dd-hw,0],[ts+hw,dd+hw,0],[ts+hw,dd+hw,zc],[ts+hw,dd-hw,zc],T.tw,zc,1,fTE);
      }
    }
  }});
});
var BTM={};
function boatMesh(kind,col){return BTM[kind+col]||(BTM[kind+col]=mesh(function(c){
  var j,w;
  if(kind==="junk"){ // thuyền buồm nâu Hạ Long: thân gỗ, mũi/đuôi cong, 2 cột, buồm có nan ngang
    cub(c,{x:-9,y:-3,z:-3.2,w:18,d:6,h:2.2,c:"#6e4a2b",tc:"#8a5a33"});
    cub(c,{x:-9,y:-3,z:-4.4,w:18,d:6,h:1.2,c:"#2b3a52"});
    cub(c,{x:-9.4,y:-2.4,z:-1,w:3.4,d:4.8,h:3,c:"#6e4a2b",tc:"#8a5a33"});
    cub(c,{x:7,y:-1.4,z:-1,w:2.6,d:2.8,h:2,c:"#6e4a2b",tc:"#8a5a33"});
    [[-3.2,17,0],[3.4,13,1]].forEach(function(M){
      cub(c,{x:M[0]-.4,y:-.4,z:-1,w:.8,d:.8,h:M[1],c:"#5a3a1f"});
      for(j=0;j<5;j++)cub(c,{x:M[0]-5.6+j*.45,y:-.2,z:.2+j*(M[1]-2)/5,w:5.8-j*.35,d:.4,h:(M[1]-2)/5+.1,c:(j+M[2])%2?"#bf4f2c":"#a63d22"});
    });
  }else if(kind==="cruise"){ // du thuyền 2 tầng
    cub(c,{x:-11,y:-3.5,z:-3.2,w:22,d:7,h:2.4,c:col,tc:"#ffffff"});
    cub(c,{x:-11,y:-3.5,z:-4.4,w:22,d:7,h:1.2,c:"#2b3a52"});
    cub(c,{x:-9,y:-3,z:-.8,w:17,d:6,h:3.4,c:"#ffffff",win:{g:"#8fc9ee",f:"#ffffff",fx:1,pw:2.4,gh:1.7,ph:3.4}});
    cub(c,{x:-7,y:-2.6,z:2.6,w:12,d:5.2,h:3,c:"#f6efe0",win:{g:"#8fc9ee",f:"#f6efe0",fx:1,pw:2.4,gh:1.5,ph:3}});
    cub(c,{x:-7.6,y:-3.1,z:5.6,w:13.2,d:6.2,h:.8,c:"#8a5a33",tc:"#a8733f"});
    cub(c,{x:1,y:-.5,z:6.4,w:1,d:1,h:3,c:"#dcdcdc"});
    return;
  }
  if(kind==="junk")return;
  cub(c,{x:-8,y:-3,z:-3.2,w:16,d:6,h:2.2,c:col,tc:"#f2f2f2"});
  cub(c,{x:-8,y:-3,z:-4.4,w:16,d:6,h:1.2,c:"#2b3a52"});
  if(kind==="sail"){
    cub(c,{x:-.4,y:-.4,z:-1,w:.8,d:.8,h:17,c:"#dcdcdc"});
    for(j=0;j<7;j++){w=5.6*(1-j/7);cub(c,{x:-.4-w,y:-.2,z:.2+j*2,w:w,d:.4,h:2.1,c:"#ffffff"})} // buồm chính hình tam giác, nằm sau cột
    for(j=0;j<5;j++){w=5*(1-j/5);cub(c,{x:.4,y:-.2,z:.2+j*1.7,w:w,d:.4,h:1.8,c:"#f7e9c0"})} // buồm mũi hình tam giác, nằm trước cột
  }else{
    cub(c,{x:-3,y:-2,z:-1,w:7,d:4,h:3.4,c:"#ffffff",win:{g:"#8fc9ee",f:"#ffffff",fx:1,pw:2,gh:1.6,ph:3.4}});
    cub(c,{x:-3.5,y:-2.5,z:2.4,w:8,d:5,h:.6,c:col,tc:col});
  }
}))}
function linePath(x1,y1,x2,y2){var dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),a=Math.atan2(dy,dx)*180/Math.PI;return{tot:L,at:function(s){s=((s%L)+L)%L;return[x1+dx*s/L,y1+dy*s/L,a]}}}
function addBoat(m,p,v,off){cars.push({m:m,p:p,cw:true,s:off,v:v,x:0,y:0,ca:1,sa:0})}

// ---------- Xe chạy trên đường ----------
var CARC=["#d63b3b","#2b6cb0","#f4c542","#ffffff","#3aa66a","#e8782a","#7c5cc4","#222a35"];
function roadX(i){return i===0?OX+M/2:i===NC?LW-M/2:CXS[i-1]+PW+GXS[i-1]/2}
function roadY(i){return i===0?M/2:i===NR?PYE-M/2:RYS[i-1]+PH+GYS[i-1]/2}
function mkPath(x1,y1,x2,y2,R){
  var W=x2-x1-2*R,H=y2-y1-2*R,A=Math.PI*R/2,D=180/Math.PI,P=Math.PI,segs=[
   {l:W,f:function(u){return[x1+R+u,y1,0]}},
   {l:A,f:function(u){var a=-P/2+u/R;return[x2-R+R*Math.cos(a),y1+R+R*Math.sin(a),a*D+90]}},
   {l:H,f:function(u){return[x2,y1+R+u,90]}},
   {l:A,f:function(u){var a=u/R;return[x2-R+R*Math.cos(a),y2-R+R*Math.sin(a),a*D+90]}},
   {l:W,f:function(u){return[x2-R-u,y2,180]}},
   {l:A,f:function(u){var a=P/2+u/R;return[x1+R+R*Math.cos(a),y2-R+R*Math.sin(a),a*D+90]}},
   {l:H,f:function(u){return[x1,y2-R-u,270]}},
   {l:A,f:function(u){var a=P+u/R;return[x1+R+R*Math.cos(a),y1+R+R*Math.sin(a),a*D+90]}}
  ],tot=0;
  segs.forEach(function(s){tot+=s.l});
  return{tot:tot,at:function(s){
    s=((s%tot)+tot)%tot;
    for(var i=0;i<segs.length;i++){if(s<segs[i].l)return segs[i].f(s);s-=segs[i].l}
    return segs[0].f(0);
  }};
}
var cars=[];
function addLoop(xa,xb,ya,yb,cw,n){
  var L=6,x1,x2,y1,y2;
  if(cw){x1=roadX(xa)+L;x2=roadX(xb)-L;y1=roadY(ya)+L;y2=roadY(yb)-L}
  else{x1=roadX(xa)-L;x2=roadX(xb)+L;y1=roadY(ya)-L;y2=roadY(yb)+L}
  var p=mkPath(x1,y1,x2,y2,10);
  for(var i=0;i<n;i++){
    var col=CARC[(cars.length*3+i)%CARC.length];
    cars.push({m:carMesh(col),p:p,cw:cw,s:i*p.tot/n+Math.random()*30,v:40+Math.random()*14,x:0,y:0,ca:1,sa:0});
  }
}
addLoop(0,NC,0,NR,true,9);
addLoop(1,NC-1,1,NR-1,false,4);
addLoop(2,4,0,2,true,2);
addLoop(3,NC,2,NR,true,2);
addLoop(0,3,2,NR,false,2);
addLoop(1,NC-1,4,NR,true,3);
addLoop(2,4,6,NR,false,2);
// xe chạy trong khu biệt thự đảo: 1 vòng trên đê trục + 1 vòng trên mỗi nhánh (2 làn, quay đầu ở hai đầu)
function addRect(x1,y1,x2,y2,R,n){
  var p=mkPath(x1,y1,x2,y2,R);
  for(var i=0;i<n;i++){
    var col=CARC[(cars.length*3+i)%CARC.length];
    cars.push({m:carMesh(col),p:p,cw:true,s:i*p.tot/n+Math.random()*30,v:36+Math.random()*12,x:0,y:0,ca:1,sa:0});
  }
}
addRect(LW+10,14,LW+26,PYE-14,7,8);
for(var bi=0;bi<BN.length;bi++)addRect(LW+12,BYC[bi]-6,bi===1?IE+SVR[0]+6:BX+BL[bi]-30,BYC[bi]+6,5,BN[bi]+1);
// thuyền chạy vòng trong mặt nước phía bắc và các kênh nước giữa các nhánh đảo
(function(){var cl=["#e0443e","#2b8fe0","#f4c542","#3aa66a","#7c5cc4","#ffffff"],k=0,b,j,y1,y2,p;
  for(b=-1;b<BN.length-1;b++){
    y1=b<0?(BRC<0?6:24):BY[b]+BSH+26;y2=BY[b+1]-(b<0?24:26);
    p=b===BRC?mkPath(BX+170,y1,IE-224,y2,Math.min(24,(y2-y1)/2)):mkPath(BX+36,y1,IE-60,y2,Math.min(24,(y2-y1)/2)); // kênh có cầu: thuyền chạy ngắn lại để không đâm vào đường dốc
    for(j=0;j<(b<0?4:2);j++)addBoat(boatMesh(j===1?"sail":"motor",cl[k++%cl.length]),p,16,j*p.tot/(b<0?4:2)); // cùng một tốc độ trên mỗi vòng -> khoảng cách giữa các thuyền không đổi, không đuổi kịp rồi chồng lên nhau
  }
})();
// xe chạy trong ngoại ô: mỗi khối đường 1 vòng (2 xe), cùng chiều kim đồng hồ nên hai khối kề nhau chạy ngược chiều trên cùng một con đường; + vòng ngắn trên cầu
// thuyền buồm / thuyền máy chạy vòng trong các hồ lớn
(function(){var ln=SRW/4,c,r,cl=["#e0443e","#2b8fe0","#f4c542","#3aa66a"];
  for(r=0;r<4;r++)for(c=0;c<SVR.length-1;c++)addRect(IE+SVR[c]+SRW/2-ln,SHR[r]+SRW/2-ln,IE+SVR[c+1]-SRW/2+ln,SHR[r+1]-SRW/2+ln,8,2);
  addRect(BX+BL[1]-20,BYC[1]-5,IE+SVR[0]+6,BYC[1]+5,4,2);
  SLK.forEach(function(k,i){if(!k.b)return;var b=k.b,p=mkPath(IE+b[0],b[1],IE+b[2],b[3],b[4]);
    addBoat(boatMesh("sail",cl[i%4]),p,13,0);
    if(k.r.length>1&&i%2===0)addBoat(boatMesh("motor",cl[(i+2)%4]),p,13,p.tot/2); // cùng tốc độ với thuyền buồm (13) để không chồng lên nhau
  });
})();
// thuyền máy trên sông (hai làn xuôi/ngược dòng) và thuyền buồm ngoài biển
(function(){var cx1=RX+(OX-16-RX)*.3,cx2=RX+(OX-16-RX)*.7,ye=PYE+SA+10;
  addBoat(boatMesh("motor","#e0443e"),linePath(cx1,6,cx1,ye),22,0);
  addBoat(boatMesh("motor","#2b8fe0"),linePath(cx1,6,cx1,ye),22,ye*.5);
  addBoat(boatMesh("motor","#f4c542"),linePath(cx2,ye,cx2,6),18,30);
  var y1=PYE+SA+50,y2=PYE+SA+60;
  addBoat(boatMesh("sail","#ffffff"),linePath(0,y1,WW,y1),14,0);
  addBoat(boatMesh("sail","#e0443e"),linePath(0,y1,WW,y1),14,WW*.55);
  addBoat(boatMesh("sail","#2b8fe0"),linePath(WW,y2,0,y2),11,WW*.3);
  // Vịnh Hạ Long: thuyền buồm nâu + du thuyền chạy trong các luồng giữa đảo đá
  // mỗi làn chỉ chạy MỘT chiều với MỘT tốc độ -> thuyền không bao giờ cắt ngang/chồng lên nhau
  var x0=PYE+SA,lA=x0+72,lB=x0+86,lC=x0+254,lD=x0+268;
  addBoat(boatMesh("junk","#6e4a2b"),linePath(0,lA,WW,lA),9,WW*.1);
  addBoat(boatMesh("junk","#6e4a2b"),linePath(0,lA,WW,lA),9,WW*.62);
  addBoat(boatMesh("cruise","#f4f1e8"),linePath(WW,lB,0,lB),7,WW*.4);
  addBoat(boatMesh("cruise","#f4f1e8"),linePath(WW,lB,0,lB),7,WW*.9);
  addBoat(boatMesh("cruise","#f4f1e8"),linePath(0,lC,WW,lC),8,WW*.25);
  addBoat(boatMesh("cruise","#f4f1e8"),linePath(0,lC,WW,lC),8,WW*.75);
  addBoat(boatMesh("junk","#6e4a2b"),linePath(WW,lD,0,lD),10,WW*.7);
  addBoat(boatMesh("junk","#6e4a2b"),linePath(WW,lD,0,lD),10,WW*.2);
})();

// xe chạy trong quận tây (2 vòng) + cầu nối, và trên mỗi nhánh đảo phía đông
addRect(DRX[0]+6,DRY[0]+6,DRX[DNC]-6,DRY[DNR]-6,10,6);
addRect(DRX[1]+6,DRY[1]+6,DRX[DNC-1]-6,DRY[DNR-1]-6,10,3);
if(DGAP>=60)addRect(XD[4]-30,XD[5]-5,0,XD[5]+5,4,2);
EB.forEach(function(e,b){addRect(e[0]-30,e[1]-6,e[0]+e[2]-30,e[1]+6,5,EBN[b]+1)});

// ---------- Cầu dây văng nối đê trục (thành phố) với ngoại ô phía đông ----------
// Mặt cầu cao BRZ, dốc lên ở đầu tây, dốc xuống ở đầu đông; 2 tháp cao có dây văng hình quạt, trụ đỡ ở các nhịp biên
var BRX0=LW+26,BRX1=IE+SVR[0]-SRW/2,BRZ=22,BRU=BRX0+138,BRD=BRX1-142,BRW=14,BRT=2.4,BRTW=[1650+LWS,1950+LWS],BRTZ=BRZ+84;
function bz(x){var t;
  if(x<BRU){t=(x-BRX0)/(BRU-BRX0);return .3+(BRZ-.3)*Math.max(0,t)}
  if(x>BRD){t=(BRX1-x)/(BRX1-BRD);return .3+(BRZ-.3)*Math.max(0,t)}
  return BRZ;
}
// khối lăng trụ nghiêng: mặt trên cao za (tại xa) -> zb (tại xb), dày th
function slabQ(o,xa,xb,za,zb,ya,yb,th,tc,sc){
  var T=fs(hx(tc)),S=fs(hx(sc));
  fq(o,[xa,ya,za],[xb,ya,zb],[xb,yb,zb],[xa,yb,za],xb-xa,yb-ya,1,T);
  fq(o,[xa,ya,za-th],[xb,ya,zb-th],[xb,yb,zb-th],[xa,yb,za-th],xb-xa,yb-ya,1,S);
  fq(o,[xa,ya,za-th],[xb,ya,zb-th],[xb,ya,zb],[xa,ya,za],xb-xa,th,1,S);
  fq(o,[xa,yb,za-th],[xb,yb,zb-th],[xb,yb,zb],[xa,yb,za],xb-xa,th,1,S);
  fq(o,[xa,ya,za-th],[xa,yb,za-th],[xa,yb,za],[xa,ya,za],yb-ya,th,1,S);
  fq(o,[xb,ya,zb-th],[xb,yb,zb-th],[xb,yb,zb],[xb,ya,zb],yb-ya,th,1,S);
}
// dây văng: dải mỏng nghiêng trong mặt phẳng x-z (một dải đứng + một dải ngang để nhìn từ trên cũng thấy)
function cabQ(o,x1,z1,x2,z2,y){
  var st=fs([.96,.97,.98]);
  fq(o,[x1,y,z1],[x2,y,z2],[x2,y,z2+1.2],[x1,y,z1+1.2],1,1,1,st);
  fq(o,[x1,y-.7,z1],[x2,y-.7,z2],[x2,y+.7,z2],[x1,y+.7,z1],1,1,1,st);
}
var BRG=mesh(function(m){
  var yc=BRY,x,z,i,k,sx,sy,sd,d,zt,ly,f,wd,
      PK=[1300,1350,1500,1580,2030,2150,2250,2300].map(function(v){return v+LWS}),DW=fs([1,1,1]);
  // mặt cầu + lan can (3 đoạn: dốc lên, nhịp phẳng, dốc xuống)
  [[BRX0,BRU],[BRU,BRD],[BRD,BRX1]].forEach(function(r){
    cub(m,{raw:function(o){
      slabQ(o,r[0],r[1],bz(r[0]),bz(r[1]),yc-BRW,yc+BRW,BRT,"#6b7480","#8a8f96");
      slabQ(o,r[0],r[1],bz(r[0])+2.4,bz(r[1])+2.4,yc-BRW,yc-BRW+1,2.4,"#d3d8dd","#aeb4ba");
      slabQ(o,r[0],r[1],bz(r[0])+2.4,bz(r[1])+2.4,yc+BRW-1,yc+BRW,2.4,"#d3d8dd","#aeb4ba");
    }});
  });
  // vạch kẻ giữa đường
  cub(m,{raw:function(o){
    for(var xx=BRX0+8;xx<BRX1-14;xx+=18)
      fq(o,[xx,yc-.7,bz(xx)+.15],[xx+8,yc-.7,bz(xx+8)+.15],[xx+8,yc+.7,bz(xx+8)+.15],[xx,yc+.7,bz(xx)+.15],8,1.4,1,DW);
  }});
  // trụ đỡ dưới dốc và các nhịp biên (nhịp chính giữa hai tháp để trống cho thuyền)
  PK.forEach(function(px){
    cub(m,{x:px-3,y:yc-10,z:-3.2,w:6,d:20,h:bz(px)-BRT+3.8,c:"#9ea3a8",tc:"#b4b9be"});
  });
  // hai tháp: mỗi tháp 2 chân thon dần, xà ngang, dây văng hình quạt về hai phía
  BRTW.forEach(function(TX){
    [-1,1].forEach(function(sy){
      ly=yc+sy*12;
      cub(m,{x:TX-5.5,y:ly-2.7,z:-4,w:11,d:5.4,h:5,c:"#a3a8ad",tc:"#bcc1c6"});
      for(z=-1;z<BRTZ;z+=9){
        f=(z+1)/(BRTZ+1);wd=7.4-3.2*f;
        cub(m,{x:TX-wd/2,y:ly-2.2,z:z,w:wd,d:4.4,h:Math.min(9.3,BRTZ-z),c:"#e9e6de",tc:"#f6f4ee"});
      }
      cub(m,{x:TX-2,y:ly-2.6,z:BRTZ,w:4,d:5.2,h:1.6,c:"#c9ccd0",tc:"#dde0e3"});
    });
    cub(m,{x:TX-2.6,y:yc-9.8,z:BRZ+15,w:5.2,d:19.6,h:3,c:"#e0ddd4",tc:"#f1efe8"});
    cub(m,{x:TX-2.2,y:yc-9.8,z:BRTZ-20,w:4.4,d:19.6,h:2.6,c:"#e0ddd4",tc:"#f1efe8"});
    cub(m,{x:TX-2,y:yc-9.8,z:BRTZ-6,w:4,d:19.6,h:2.4,c:"#e0ddd4",tc:"#f1efe8"});
    cub(m,{raw:function(o){
      for(i=0;i<9;i++){
        zt=BRTZ-4-i*3.6;d=30+i*14.5;
        [-1,1].forEach(function(sy2){[-1,1].forEach(function(sd2){
          cabQ(o,TX,zt,TX+sd2*d,BRZ+.4,yc+sy2*12);
        })});
      }
    }});
    for(i=0;i<9;i++){
      d=30+i*14.5;
      [-1,1].forEach(function(sy2){[-1,1].forEach(function(sd2){
        cub(m,{x:TX+sd2*d-1,y:yc+sy2*12-1.5,z:BRZ,w:2,d:3,h:1.4,c:"#e0e3e6",tc:"#f1f3f5"});
      })});
    }
  });
});
// xe chạy trên cầu (2 làn, quay đầu ở hai đầu); độ cao theo mặt cầu
(function(){
  var p=mkPath(BRX0+8,BRY-4,BRX1-8,BRY+4,3.9),n=9,i,col;
  for(i=0;i<n;i++){
    col=CARC[(i*3+1)%CARC.length];
    cars.push({m:carMesh(col),p:p,cw:true,s:i*p.tot/n+Math.random()*20,v:34+Math.random()*10,x:0,y:0,ca:1,sa:0,zf:function(x){return bz(x)+1.2}});
  }
})();

// ---------- Vòng lặp: CPU chỉ cập nhật xe rồi gửi lệnh vẽ ----------

// ---------- Máy bay động ở sân bay: hạ cánh (từ phía đông) → lăn → quay đầu → chạy đà từ đầu đường băng → cất cánh → bay đi ----------
// Mỗi sân bay có 2 máy bay (787 đỏ, A350 xanh) lệch nhau nửa chu kỳ 50 giây trên cùng đường băng (y = 30.5, hướng +x).
var planeList=[],PLM=null,PLCYC=50;
function planeMeshes(){return PLM||(PLM=[mesh(function(c){jet(c,0,0,1,"#d63b3b",-.1)}),mesh(function(c){jet(c,0,0,1,"#1b3f8f",-.1,"a350")})])}
function planeState(t){ // t: giây trong chu kỳ; trả về [x, z, góc quay, độ mờ] theo toạ độ sân bay, hoặc null khi đã bay khuất
  var u,tau,d,x,PI=Math.PI;
  if(t<5){u=t/5;return[600-330*u,100*(1-u),PI,Math.min(1,t/.8)]}                  // vào đường hạ cánh từ phía đông (hướng -x)
  if(t<12.27){u=(t-5)/7.27;return[270-480*(u-u*u/2),0,PI,1]}                      // chạy đà giảm tốc sau khi chạm bánh
  if(t<13.77){u=(t-12.27)/1.5;u=u*u*(3-2*u);return[30,0,PI*(1-u),1]}               // quay đầu 180° ở cuối đường băng
  if(t<15.77)return[30,0,0,1];                                                   // dừng ở ĐẦU đường băng chờ cất cánh
  if(t<21.77){tau=t-15.77;return[30+7.28*tau*tau,0,0,1]}                          // chạy đà tăng tốc từ đầu đường băng
  if(t<29.77){tau=t-21.77;x=292+87.4*tau+3*tau*tau;d=x-292;return[x,Math.min(.25*d,.002*d*d),0,tau>6.5?(8-tau)/1.5:1]} // rời đất và bay lên
  return null;
}
function updatePlanes(t){
  planeList.length=0;
  var ap=[AP0,BIG0],a,k,i,st,pm;
  for(a=0;a<2;a++){
    i=ap[a];
    if(!(cur[i]>0&&B[cur[i]-1]&&B[cur[i]-1].ap)||t-riseT[i]<700)continue;
    pm=planeMeshes();
    for(k=0;k<2;k++){
      st=planeState(((t/1000+k*PLCYC/2)%PLCYC+PLCYC)%PLCYC);
      if(st)planeList.push({m:pm[k],x:slotX(i)+st[0],y:slotY(i)+30.5,z:PZ+BZ+st[1],ca:Math.cos(st[2]),sa:Math.sin(st[2]),f:st[3]});
    }
  }
}
function drawPlanes(a){for(var i=0;i<planeList.length;i++){var p=planeList[i];setT(p.x,p.y,p.z,1,1,1,p.ca,p.sa,a*p.f);drawM(p.m)}}
var lastT=performance.now(),fT=0,fN=0;
// Hiện FPS: bấm nút "FPS" để bật/tắt (nhớ lựa chọn); chỉ đếm khung hình khi đang bật nên không tốn thêm khi tắt
var FPS={on:false,n:0,t0:0,el:null};
(function(){
  var b=$("fpsBtn"),el=$("fpsTag");FPS.el=el;
  try{FPS.on=localStorage.getItem("fps-on")==="1"}catch(e){}
  function ui(){if(b){b.setAttribute("aria-pressed",FPS.on?"true":"false");b.classList.toggle("on",FPS.on)}if(el)el.hidden=!FPS.on;FPS.n=0;FPS.t0=0}
  if(b)b.onclick=function(){FPS.on=!FPS.on;try{localStorage.setItem("fps-on",FPS.on?"1":"0")}catch(e){}ui()};
  ui();
})();
// Giới hạn FPS: kéo thanh trượt trong ⚙️ (10–149 FPS; kéo hết cỡ = không giới hạn). Nhớ lựa chọn cho lần sau.
var FPSCAP={max:150,cap:0,iv:0,next:0};
(function(){
  var r=$("fpsCap"),tx=$("fpsCapTxt"),v=FPSCAP.max;
  try{var q=parseInt(localStorage.getItem("fps-cap"),10);if(q>=10&&q<=FPSCAP.max)v=q}catch(e){}
  function apply(v,save){
    FPSCAP.cap=v>=FPSCAP.max?0:v;FPSCAP.iv=FPSCAP.cap?1000/FPSCAP.cap:0;FPSCAP.next=0;
    if(tx)tx.textContent="Giới hạn FPS: "+(FPSCAP.cap?FPSCAP.cap:"không giới hạn");
    if(save){try{localStorage.setItem("fps-cap",String(v))}catch(e){}}
  }
  if(r){r.value=v;r.oninput=function(){apply(+r.value,true)}}
  apply(v,false);
})();
function fpsTick(t){
  if(!FPS.on||!FPS.el)return;
  if(!FPS.t0){FPS.t0=t;FPS.n=0;return}
  FPS.n++;
  var d=t-FPS.t0;
  if(d>=500){var f=Math.round(FPS.n*1000/d);FPS.el.textContent="FPS "+f;FPS.el.className="fpstag "+(f>=50?"hi":f>=30?"mid":"lo");FPS.n=0;FPS.t0=t}
}
function drive(t){
  requestAnimationFrame(drive);
  if(FPSCAP.cap){ // bỏ qua khung hình thừa để trung bình đúng mức giới hạn
    if(t<FPSCAP.next-2)return;
    FPSCAP.next=Math.max(FPSCAP.next+FPSCAP.iv,t-FPSCAP.iv);
  }
  var raw=t-lastT,dt=Math.min(.05,raw/1000);lastT=t;
  fpsTick(t);
  updateDay(Math.min(1,raw/1000));
  // GPU yếu: tự giảm độ phân giải thay vì tụt FPS
  if(raw<250&&!FPSCAP.cap){fT+=raw;if(++fN===90){var av=fT/fN;if(av>30&&res>.85){res=Math.max(.85,res*.92);fitCanvas()}else if(av<17.5&&res<1){res=Math.min(1,res*1.08);fitCanvas()}fT=fN=0}}
  for(var i=0;i<cars.length;i++){
    var c=cars[i];c.s+=c.v*dt;
    var q=c.cw?c.p.at(c.s):c.p.at(c.p.tot-c.s),a=(q[2]+(c.cw?0:180))*Math.PI/180;
    c.x=q[0];c.y=q[1];c.ca=Math.cos(a);c.sa=Math.sin(a);if(c.zf)c.z=c.zf(c.x);
  }
  updatePlanes(t);
  if(camDirty){camMat();camDirty=0;camMoved=1}
  frame(t,null);
}

// ---------- Hạ tầng (chỉ số 56..58 khớp mảng B): đồn công an, nhà máy nước, nhà máy điện ----------
MODELS.push(
 function(m){ // đồn công an
  cub(m,{x:4,y:4,w:56,d:56,h:1,c:"#c9ced3"});
  cub(m,{x:10,y:8,z:1,w:44,d:28,h:24,c:"#f2e3b3",win:{g:"#8cc7ea",f:"#ffffff",fx:2,pw:9,gh:5,ph:8}});
  cub(m,{x:8,y:6,z:25,w:48,d:32,h:2.5,c:"#b8332e",tc:"#d2483f"});
  cub(m,{x:24,y:36,z:1,w:16,d:6,h:10,c:"#2d5f9e",tc:"#3f78bd"});
  cub(m,{x:29,y:19,z:27.5,w:6,d:6,h:3,c:"#e53935",tc:"#ff6b60"});
  [12,38].forEach(function(x){ // 2 xe tuần tra
    cub(m,{x:x,y:48,z:1,w:14,d:7,h:3.5,c:"#ffffff",tc:"#e8eef4"});
    cub(m,{x:x+3,y:48.5,z:4.5,w:7,d:6,h:3,c:"#2d5f9e"});
    cub(m,{x:x+5,y:50,z:7.5,w:3,d:3,h:1,c:"#e53935"});
  });
  cub(m,{x:6,y:42,z:1,w:1,d:1,h:30,c:"#dddddd"});
  cub(m,{x:7,y:42,z:25,w:9,d:.6,h:5.5,c:"#da251d",tc:"#da251d",sway:2});
 },
 function(m){ // nhà máy nước
  cub(m,{x:4,y:4,w:56,d:56,h:1,c:"#b9c4b4"});
  [[8,8],[34,8]].forEach(function(p){ // 2 bể lắng
    cub(m,{x:p[0],y:p[1],z:1,w:22,d:22,h:4,c:"#aab2ba",tc:"#d5dbe0"});
    cub(m,{x:p[0]+2,y:p[1]+2,z:5,w:18,d:18,h:.4,c:"#2f9bd8",tc:"#58c4f2"});
  });
  [[10,40],[20,40],[10,50],[20,50]].forEach(function(p){cub(m,{x:p[0],y:p[1],z:1,w:2,d:2,h:24,c:"#7d8790"})}); // tháp nước
  cub(m,{x:7,y:37,z:25,w:18,d:18,h:13,c:"#3f8fd0",tc:"#6fb4e8"});
  cub(m,{x:11,y:41,z:38,w:10,d:10,h:3,c:"#2f6fa8"});
  cub(m,{x:34,y:38,z:1,w:22,d:18,h:12,c:"#e9edf0",win:{g:"#8cc7ea",f:"#e9edf0",fx:2,pw:7,gh:5,ph:10}});
  cub(m,{x:32,y:36,z:13,w:26,d:22,h:2,c:"#3f8fd0",tc:"#5ba6de"});
  cub(m,{x:29,y:18,z:2,w:6,d:3,h:3,c:"#2f6fa8"});
 },
 function(m){ // nhà máy điện
  cub(m,{x:4,y:4,w:56,d:56,h:1,c:"#bcbfc4"});
  cub(m,{x:8,y:30,z:1,w:32,d:24,h:18,c:"#d9dde2",win:{g:"#f5d76a",f:"#d9dde2",fx:2,pw:8,gh:5,ph:9}});
  cub(m,{x:6,y:28,z:19,w:36,d:28,h:2,c:"#e0a020",tc:"#f4bc3c"});
  [[10,8],[28,8]].forEach(function(p,k){ // 2 ống khói sọc đỏ trắng
    for(var i=0;i<6;i++)cub(m,{x:p[0],y:p[1],z:1+i*8,w:9,d:9,h:8,c:i%2?"#ffffff":"#d6403a",tc:"#55585e"});
    smoke(m,p[0]+4.5,p[1]+4.5,50,k*1.7);
  });
  [44,52].forEach(function(x){[10,24,38].forEach(function(y){ // trạm biến áp
    cub(m,{x:x,y:y,z:1,w:5,d:8,h:6,c:"#6d7782",tc:"#8b96a2"});
    cub(m,{x:x+2,y:y+3,z:7,w:1,d:1,h:7,c:"#e0a020"});
  })});
 }
);

// ---------- One World Trade Center (chỉ số 59 khớp mảng B, chiếm 1 ô 64x64) ----------
// Tòa nhà cao nhất Tây bán cầu (541 m, New York): đế vuông, thân vát cạnh thành bát giác ở giữa rồi thu về hình vuông xoay 45° trên mái, cột ăng-ten cao.
// Bản chính dùng mô hình 3D thật của NanoRay (Sketchfab, CC BY 4.0), dữ liệu trong cong-trinh-3D/one-world-trade-center.js (window.OWTC);
// hàm owtcOld chỉ là bản dự phòng bằng các khối hộp khi thiếu file đó.
function owtcB64(s){var b=atob(s),n=b.length,u=new Uint8Array(n);for(var i=0;i<n;i++)u[i]=b.charCodeAt(i);return u.buffer}
function owtcPlaza(m){
  // nền quảng trường, hồ tưởng niệm nhỏ ở góc đông nam, cây quanh quảng trường
  cub(m,{x:-3,y:-3,z:-.5,w:70,d:70,h:.8,c:"#cfd4d6",tc:"#dde1e3"});
  cub(m,{x:49,y:49,z:.3,w:12,d:12,h:.5,c:"#2b2f35",tc:"#3a3f47"});
  cub(m,{x:50.2,y:50.2,z:.8,w:9.6,d:9.6,h:.25,c:"#4fb8ee",tc:"#8fd8ff"});
  [[6,6],[16,6],[48,6],[58,6],[6,20],[6,44],[6,58],[20,58],[44,58],[58,24],[58,40],[32,60]].forEach(function(p){tree(m,p[0],p[1],3,3.5,.3)});
}
function owtcModel(m){
  var X=window.OWTC,bx=X.box,PL=.3; // PL: cao độ mặt quảng trường, chân tháp đặt đúng lên đó
  owtcPlaza(m);
  X.parts.forEach(function(p){
    var pos=new Uint16Array(owtcB64(p.pos)),idx=new Uint16Array(owtcB64(p.idx)),
        sx=(bx[3]-bx[0])/65535,sy=(bx[4]-bx[1])/65535,sz=(bx[5]-bx[2])/65535,
        cr=p.c[0]/255,cg=p.c[1]/255,cb=p.c[2]/255,
        gr=Math.min(1,cr*1.15),gg=Math.min(1,cg*1.15),gb=Math.min(1,cb*1.15),          // màu kính
        fr=gr*.5+.36,fg=gg*.5+.39,fb=gb*.5+.42;                                       // màu khung nhôm bạc
    cub(m,{raw:function(o){
      var i,k,a,b,c,v,x,y,z,e1,e2,nx,ny,nz,l,h,tx,ty,win,P=[[0,0,0],[0,0,0],[0,0,0]],ix=[0,0,0];
      for(i=0;i<idx.length;i+=3){
        ix[0]=idx[i];ix[1]=idx[i+1];ix[2]=idx[i+2];
        for(k=0;k<3;k++){v=ix[k];P[k][0]=bx[0]+pos[v*3]*sx;P[k][1]=bx[1]+pos[v*3+1]*sy;P[k][2]=bx[2]+pos[v*3+2]*sz+PL}
        e1=[P[1][0]-P[0][0],P[1][1]-P[0][1],P[1][2]-P[0][2]];e2=[P[2][0]-P[0][0],P[2][1]-P[0][1],P[2][2]-P[0][2]];
        nx=e1[1]*e2[2]-e1[2]*e2[1];ny=e1[2]*e2[0]-e1[0]*e2[2];nz=e1[0]*e2[1]-e1[1]*e2[0];
        l=Math.sqrt(nx*nx+ny*ny+nz*nz);if(l<1e-9)continue;
        h=Math.sqrt(nx*nx+ny*ny);
        win=p.win&&Math.abs(nz)/l<.55&&h>1e-9;          // chỉ mặt đứng bằng kính mới có lưới ô cửa; mái/đỉnh để màu đặc
        tx=win?-ny/h:0;ty=win?nx/h:0;
        for(k=0;k<3;k++){
          x=P[k][0];y=P[k][1];z=P[k][2];
          o.push(x,y,z,
            win?gr:cr,win?gg:cg,win?gb:cb,0,                    // aC: màu (kính nếu có ô cửa)
            win?x*tx+y*ty:0,win?z:0,0,0,                        // aU: toạ độ ngang theo mặt (dọc theo cạnh) / độ cao
            win?.3:0,win?1.9:0,win?2.1:0,win?2.6:0,             // aW: [bề rộng khung, bước ô, cao kính, bước tầng] (1 tầng ≈ 2,6 đơn vị)
            win?gr:0,win?gg:0,win?gb:0,0,                       // aG: màu kính
            win?fr:0,win?fg:0,win?fb:0,0,                       // aF: màu khung
            0,0,0,0);                                           // aB
        }
      }
    }});
  });
}
// Bản dự phòng: đế vuông + thân thu nhỏ vát cạnh (xấp xỉ bát giác bằng 3 hộp chồng) + ăng-ten
function owtcOld(m){
  var cx=32,cy=32,N=22,z=14.3,k,t,q,W,sh=(208-14.3)/N,
      gl={g:"#2771ab",f:"#b9c9d8",fx:.3,pw:1.9,gh:2.1,ph:2.6};
  function bxc(w,d,z0,h,c,tc,win){cub(m,{x:cx-w/2,y:cy-d/2,z:z0,w:w,d:d,h:h,c:c,tc:tc,win:win,gloss:win?1:0})}
  owtcPlaza(m);
  bxc(33,33,.3,14,"#cfd6dc","#e3e8ec");
  for(k=0;k<N;k++){
    t=k/(N-1);q=Math.sin(Math.PI*t);W=32-3*t;
    bxc(W,W*(1-.42*q),z,sh+.05,"#3a79a8","#9ec0e0",gl);
    bxc(W*(1-.42*q),W,z,sh+.05,"#3a79a8","#9ec0e0",gl);
    bxc(W*(1-.18*q),W*(1-.18*q),z,sh+.05,"#3a79a8","#9ec0e0",gl);
    z+=sh;
  }
  bxc(20,20,z,.8,"#e6edf4","#ffffff");z+=.8;
  [[3.2,22],[2.2,22],[1.4,18]].forEach(function(s){bxc(s[0],s[0],z,s[1],"#c9d2dc","#e3e9ef");z+=s[1]});
  bxc(1.2,1.2,z,1.2,"#d6212b","#ff4a4a");
}
MODELS.push(function(m){return window.OWTC?owtcModel(m):owtcOld(m)});

// ---------- Union Square Tower | Building 38 (chỉ số 60 khớp mảng B, chiếm 1 ô 64x64) ----------
// Tháp kính 107 khối kiểu Minecraft (Fenrate, Sketchfab, CC BY 4.0): thân kính xanh, cánh bê tông trắng mặt bắc (đã xoay 90° sang trái), đế gara 3 tầng, vườn cây phía trước.
// Dữ liệu trong cong-trinh-3D/union-square-tower.js (window.USQ); mặt kính vẽ bằng kiểu "ô cửa" của shader nên có phản chiếu trời + vạch tầng.
// usqOld chỉ là bản dự phòng bằng các khối hộp khi thiếu file đó.
function usqModel(m){
  var X=window.USQ,bx=X.box,PL=.3,KH=1.1,KV=1.3; // KH: phóng ngang (57 -> ~63, vừa ô đất 64), KV: phóng chiều cao (150 -> 195)
  cub(m,{x:-3,y:-3,z:-.5,w:70,d:70,h:.8,c:"#cfd4d6",tc:"#dde1e3"});
  X.parts.forEach(function(p){
    var pos=new Uint16Array(owtcB64(p.pos)),idx=new Uint16Array(owtcB64(p.idx)),
        sx=(bx[3]-bx[0])/65535,sy=(bx[4]-bx[1])/65535,sz=(bx[5]-bx[2])/65535,
        cr=p.c[0]/255,cg=p.c[1]/255,cb=p.c[2]/255,
        gr=Math.min(1,cr*1.1),gg=Math.min(1,cg*1.1),gb=Math.min(1,cb*1.1),fr=gr*.72,fg=gg*.74,fb=gb*.78; // kính / dải sàn tối hơn
    cub(m,{raw:function(o){
      var i,k,v,x,y,z,nx,ny,nz,l,h,tx,ty,win,P=[[0,0,0],[0,0,0],[0,0,0]],ix=[0,0,0],e1,e2;
      for(i=0;i<idx.length;i+=3){
        ix[0]=idx[i];ix[1]=idx[i+1];ix[2]=idx[i+2];
        for(k=0;k<3;k++){v=ix[k];P[k][0]=32+(bx[1]+pos[v*3+1]*sy-32)*KH;P[k][1]=32+(32-(bx[0]+pos[v*3]*sx))*KH;P[k][2]=(bx[2]+pos[v*3+2]*sz)*KV+PL}
        e1=[P[1][0]-P[0][0],P[1][1]-P[0][1],P[1][2]-P[0][2]];e2=[P[2][0]-P[0][0],P[2][1]-P[0][1],P[2][2]-P[0][2]];
        nx=e1[1]*e2[2]-e1[2]*e2[1];ny=e1[2]*e2[0]-e1[0]*e2[2];nz=e1[0]*e2[1]-e1[1]*e2[0];
        l=Math.sqrt(nx*nx+ny*ny+nz*nz);if(l<1e-9)continue;
        h=Math.sqrt(nx*nx+ny*ny);
        win=p.win&&Math.abs(nz)/l<.55&&h>1e-9;     // chỉ mặt đứng bằng kính mới có phản chiếu + vạch tầng
        tx=win?-ny/h:0;ty=win?nx/h:0;
        for(k=0;k<3;k++){
          x=P[k][0];y=P[k][1];z=P[k][2];
          o.push(x,y,z, win?gr:cr,win?gg:cg,win?gb:cb,0,
            win?x*tx+y*ty:0,win?z:0,0,0,
            win?.001:0,win?4:0,win?6.3*KV:0,win?7*KV:0,    // aW: không khung đứng, 1 tầng = 9,1 đơn vị (5 khối), dải sàn 0,7
            win?gr:0,win?gg:0,win?gb:0,0,
            win?fr:0,win?fg:0,win?fb:0,0,
            0,0,0,0);
        }
      }
    }});
  });
}
function usqOld(m){
  var cx=32,cy=32,gl={g:"#3e7090",f:"#2f566f",fx:.3,pw:3,gh:8.2,ph:9.1};
  cub(m,{x:-3,y:-3,z:-.5,w:70,d:70,h:.8,c:"#cfd4d6",tc:"#dde1e3"});
  cub(m,{x:cx-26,y:cy-24,z:.3,w:52,d:48,h:26,c:"#c4c9cc",tc:"#e1e5e7"});
  cub(m,{x:cx-22,y:cy-24,z:26.3,w:44,d:48,h:164,c:"#3e7090",tc:"#9ec0e0",win:gl,gloss:1});
  cub(m,{x:cx-23,y:cy-25,z:190.3,w:46,d:50,h:1,c:"#e6edf4",tc:"#ffffff"});
  [[6,6],[58,6],[6,58],[58,58]].forEach(function(p){tree(m,p[0],p[1],3,3.5,.3)});
}
MODELS.push(function(m){return window.USQ?usqModel(m):usqOld(m)});

// ---------- Trung tâm Tài chính Thế giới Thượng Hải / Shanghai WFC (chỉ số 61 khớp mảng B, chiếm 1 ô 64x64) ----------
// Tháp 101 tầng cao 492 m: thân vuông vát cạnh thu nhỏ dần, đỉnh có lỗ hình thang ("cái mở nắp chai").
// Mô hình 3D của NanoRay (Sketchfab, CC BY 4.0), dữ liệu trong cong-trinh-3D/shanghai-wfc.js (window.SWFC);
// mặt kính chính vẽ bằng kiểu "ô cửa" của shader (phản chiếu trời + khung mảnh); swfcOld là bản dự phòng bằng khối hộp.
function swfcModel(m){
  var X=window.SWFC,bx=X.box,PL=.3,SC=.85,RA=Math.PI,RC=Math.cos(RA),RS=Math.sin(RA); // thu nhỏ 15% và xoay 180° quanh tâm ô đất (32,32)
  cub(m,{x:-3,y:-3,z:-.5,w:70,d:70,h:.8,c:"#cfd4d6",tc:"#dde1e3"});
  [[6,6],[16,6],[48,6],[58,6],[6,20],[6,44],[6,58],[16,58],[48,58],[58,58],[58,20],[58,44]].forEach(function(p){tree(m,p[0],p[1],3,3.5,.3)});
  X.parts.forEach(function(p){
    var pos=new Uint16Array(owtcB64(p.pos)),idx=new Uint16Array(owtcB64(p.idx)),
        sx=(bx[3]-bx[0])/65535,sy=(bx[4]-bx[1])/65535,sz=(bx[5]-bx[2])/65535,
        cr=p.c[0]/255,cg=p.c[1]/255,cb=p.c[2]/255,
        gr=Math.min(1,cr*1.2),gg=Math.min(1,cg*1.2),gb=Math.min(1,cb*1.2),fr=gr*.5+.34,fg=gg*.5+.37,fb=gb*.5+.40; // kính / khung bạc
    cub(m,{raw:function(o){
      var i,k,v,x,y,z,nx,ny,nz,l,h,tx,ty,win,P=[[0,0,0],[0,0,0],[0,0,0]],ix=[0,0,0],e1,e2;
      for(i=0;i<idx.length;i+=3){
        ix[0]=idx[i];ix[1]=idx[i+1];ix[2]=idx[i+2];
        for(k=0;k<3;k++){v=ix[k];x=bx[0]+pos[v*3]*sx-32;y=bx[1]+pos[v*3+1]*sy-32;P[k][0]=32+SC*(x*RC-y*RS);P[k][1]=32+SC*(x*RS+y*RC);P[k][2]=(bx[2]+pos[v*3+2]*sz)*SC+PL}
        e1=[P[1][0]-P[0][0],P[1][1]-P[0][1],P[1][2]-P[0][2]];e2=[P[2][0]-P[0][0],P[2][1]-P[0][1],P[2][2]-P[0][2]];
        nx=e1[1]*e2[2]-e1[2]*e2[1];ny=e1[2]*e2[0]-e1[0]*e2[2];nz=e1[0]*e2[1]-e1[1]*e2[0];
        l=Math.sqrt(nx*nx+ny*ny+nz*nz);if(l<1e-9)continue;
        h=Math.sqrt(nx*nx+ny*ny);
        win=p.win&&Math.abs(nz)/l<.55&&h>1e-9;     // chỉ mặt đứng bằng kính mới có lưới ô cửa
        tx=win?-ny/h:0;ty=win?nx/h:0;
        for(k=0;k<3;k++){
          x=P[k][0];y=P[k][1];z=P[k][2];
          o.push(x,y,z, win?gr:cr,win?gg:cg,win?gb:cb,0,
            win?x*tx+y*ty:0,win?z:0,0,0,
            win?.25*SC:0,win?1.9*SC:0,win?2.0*SC:0,win?2.44*SC:0,   // aW: [khung, bước ô, cao kính, bước tầng] (101 tầng ~ 2,44 đơn vị / tầng)
            win?gr:0,win?gg:0,win?gb:0,0,
            win?fr:0,win?fg:0,win?fb:0,0,
            0,0,0,0);
        }
      }
    }});
  });
}
function swfcOld(m){
  var cx=32,cy=32,gl={g:"#2c5fa8",f:"#b9c9d8",fx:.3,pw:1.9,gh:2,ph:2.44};
  cub(m,{x:-3,y:-3,z:-.5,w:70,d:70,h:.8,c:"#cfd4d6",tc:"#dde1e3"});
  cub(m,{x:cx-17,y:cy-17,z:.3,w:34,d:34,h:176,c:"#2c5fa8",tc:"#9ec0e0",win:gl,gloss:1});
  cub(m,{x:cx-16,y:cy-16,z:176.3,w:11,d:32,h:70,c:"#2c5fa8",tc:"#9ec0e0",win:gl,gloss:1});
  cub(m,{x:cx+5,y:cy-16,z:176.3,w:11,d:32,h:70,c:"#2c5fa8",tc:"#9ec0e0",win:gl,gloss:1});
  cub(m,{x:cx-16,y:cy-16,z:232.3,w:32,d:32,h:14,c:"#2c5fa8",tc:"#9ec0e0",win:gl,gloss:1});
  [[6,6],[58,6],[6,58],[58,58]].forEach(function(p){tree(m,p[0],p[1],3,3.5,.3)});
}
MODELS.push(function(m){return window.SWFC?swfcModel(m):swfcOld(m)});

// ---------- Bệnh viện đa khoa lớn (chỉ số 62, chiếm 2 ô, mô hình rộng 134 x 64) & Trạm cứu hỏa (chỉ số 63, chiếm 1 ô 64x64) ----------
// thêm cuối để không đổi dữ liệu lưu game
// 62 · Bệnh viện đa khoa lớn: tháp điều trị giữa có chữ thập đỏ, 2 cánh bệnh phòng, sảnh đón có mái hiên đỏ, khu cấp cứu + xe cứu thương, bãi đáp trực thăng, bãi đỗ xe, vườn cây
MODELS[62]=function(m){
  var i,ZG=.3,Z=ZG,W="#f4f6f8",GL={g:"#6fb3df",f:W,fx:.8,pw:4,gh:3.2,ph:5};
  function amb(x,y){ // xe cứu thương quay đầu về +x
    cub(m,{x:x,y:y,z:Z+.4,w:10,d:6.5,h:5,c:"#ffffff",tc:"#f0f4f8"});
    cub(m,{x:x+10,y:y,z:Z+.4,w:4.5,d:6.5,h:3.4,c:"#ffffff",tc:"#f0f4f8"});
    cub(m,{x:x+14.3,y:y+.8,z:Z+1.6,w:.4,d:4.9,h:1.6,c:"#8fc9ee",tc:"#8fc9ee"});
    cub(m,{x:x,y:y+6.3,z:Z+1.4,w:14.5,d:.4,h:1,c:"#d63b3b",tc:"#d63b3b"});
    cub(m,{x:x+3,y:y+6.3,z:Z+2.6,w:3.6,d:.4,h:1.2,c:"#d63b3b",tc:"#d63b3b"});cub(m,{x:x+4.2,y:y+6.3,z:Z+2.2,w:1.2,d:.4,h:3.6,c:"#d63b3b",tc:"#d63b3b"});
    cub(m,{x:x+4,y:y+2,z:Z+5.4,w:3,d:2.4,h:.7,c:"#e53935",tc:"#ff6b60"});
    [2,10].forEach(function(px){cub(m,{x:x+px,y:y-.3,z:Z,w:3,d:.8,h:1.8,c:"#26272b",tc:"#3a3c42"});cub(m,{x:x+px,y:y+6,z:Z,w:3,d:.8,h:1.8,c:"#26272b",tc:"#3a3c42"})});
  }
  function car(x,y,c){
    cub(m,{x:x,y:y,z:Z+.3,w:8,d:4,h:2,c:c,tc:c});cub(m,{x:x+2,y:y+.4,z:Z+2.3,w:4,d:3.2,h:1.6,c:"#bfe3f6",tc:c});
  }
  cub(m,{x:-6,y:-6,z:-1,w:146,d:76,h:1.3,c:"#7fb86a",tc:"#8fc878"});
  // sân trước + bãi đỗ xe
  cub(m,{x:4,y:36,z:ZG,w:126,d:24,h:.2,c:"#d9dde2",tc:"#e8ebef"});
  cub(m,{x:84,y:44,z:ZG+.2,w:44,d:14,h:.1,c:"#59616d",tc:"#6b7480"});
  for(i=0;i<9;i++)cub(m,{x:85+i*5,y:44,z:ZG+.3,w:.4,d:8,h:.05,c:"#ffffff",tc:"#ffffff"});
  car(87,47,"#d63b3b");car(97,47,"#2d5f9e");car(112,47,"#f2b01e");car(92,53,"#e8eef4");car(117,53,"#3f9a5a");
  // 2 cánh bệnh phòng
  cub(m,{x:6,y:10,z:Z,w:41.2,d:22,h:19,c:W,win:GL,gloss:1});
  cub(m,{x:86.8,y:10,z:Z,w:41.2,d:22,h:19,c:W,win:GL,gloss:1});
  cub(m,{x:5,y:9,z:Z+19,w:43.2,d:24,h:.8,c:"#9aa6b2",tc:"#b9c3cd"});
  cub(m,{x:85.8,y:9,z:Z+19,w:43.2,d:24,h:.8,c:"#9aa6b2",tc:"#b9c3cd"});
  cub(m,{x:6,y:31.9,z:Z+9.4,w:41.2,d:.5,h:1.2,c:"#2fa36b",tc:"#2fa36b"});
  cub(m,{x:86.8,y:31.9,z:Z+9.4,w:41.2,d:.5,h:1.2,c:"#2fa36b",tc:"#2fa36b"});
  // máy lạnh trên mái cánh trái
  [10,20,30].forEach(function(x){cub(m,{x:x,y:14,z:Z+19.8,w:6,d:5,h:2.4,c:"#cfd6dc",tc:"#e6ebef"})});
  // podium sảnh + tháp điều trị
  cub(m,{x:47,y:8,z:Z,w:40,d:26,h:11,c:W,win:GL,gloss:1});
  cub(m,{x:46,y:7,z:Z+11,w:42,d:28,h:.8,c:"#9aa6b2",tc:"#b9c3cd"});
  cub(m,{x:52,y:10,z:Z+11.8,w:30,d:18,h:30,c:W,win:GL,gloss:1});
  cub(m,{x:51,y:9,z:Z+41.8,w:32,d:20,h:.8,c:"#9aa6b2",tc:"#b9c3cd"});
  cub(m,{x:62.4,y:17.4,z:Z+42.6,w:9.2,d:2.6,h:.4,c:"#d63b3b",tc:"#ef5350"});cub(m,{x:65.7,y:14.1,z:Z+42.6,w:2.6,d:9.2,h:.4,c:"#d63b3b",tc:"#ef5350"});
  // chữ thập đỏ trên mặt tiền tháp
  cub(m,{x:62,y:27.9,z:Z+30.2,w:10,d:.5,h:9.8,c:"#ffffff",tc:"#ffffff"});
  cub(m,{x:63,y:28.2,z:Z+34,w:8,d:.6,h:2.4,c:"#d63b3b",tc:"#d63b3b"});cub(m,{x:65.8,y:28.2,z:Z+31.2,w:2.4,d:.6,h:8,c:"#d63b3b",tc:"#d63b3b"});
  // cửa kính chính + mái hiên đỏ
  cub(m,{x:62,y:33.9,z:Z,w:10,d:.5,h:7,c:"#bfe3f5",tc:"#bfe3f5"});
  cub(m,{x:56,y:33,z:Z+8,w:22,d:6,h:.8,c:"#d63b3b",tc:"#ef5350"});
  cub(m,{x:57,y:37.4,z:Z,w:1.2,d:1.2,h:8,c:"#f4f6f8",tc:"#ffffff"});cub(m,{x:75.8,y:37.4,z:Z,w:1.2,d:1.2,h:8,c:"#f4f6f8",tc:"#ffffff"});
  // khu cấp cứu + xe cứu thương
  cub(m,{x:12,y:32,z:Z+7,w:28,d:7,h:.8,c:"#d63b3b",tc:"#ef5350"});
  cub(m,{x:13,y:37.4,z:Z,w:1.2,d:1.2,h:7,c:"#f4f6f8",tc:"#ffffff"});cub(m,{x:37.8,y:37.4,z:Z,w:1.2,d:1.2,h:7,c:"#f4f6f8",tc:"#ffffff"});
  cub(m,{x:16,y:31.9,z:Z,w:20,d:.4,h:6,c:"#bfe3f5",tc:"#bfe3f5"});
  amb(16,34.5);amb(30,41);
  // bãi đáp trực thăng trên mái cánh phải
  cub(m,{x:99,y:13,z:Z+19.8,w:16,d:16,h:.4,c:"#3a3f47",tc:"#4a4f58"});
  cub(m,{x:99,y:13,z:Z+20.2,w:16,d:.5,h:.05,c:"#f2c230",tc:"#f2c230"});cub(m,{x:99,y:28.5,z:Z+20.2,w:16,d:.5,h:.05,c:"#f2c230",tc:"#f2c230"});
  cub(m,{x:99,y:13,z:Z+20.2,w:.5,d:16,h:.05,c:"#f2c230",tc:"#f2c230"});cub(m,{x:114.5,y:13,z:Z+20.2,w:.5,d:16,h:.05,c:"#f2c230",tc:"#f2c230"});
  cub(m,{x:103,y:17,z:Z+20.3,w:1.8,d:8,h:.05,c:"#ffffff",tc:"#ffffff"});cub(m,{x:110.2,y:17,z:Z+20.3,w:1.8,d:8,h:.05,c:"#ffffff",tc:"#ffffff"});cub(m,{x:103,y:20.1,z:Z+20.3,w:9,d:1.8,h:.05,c:"#ffffff",tc:"#ffffff"});
  // cột cờ + vườn cây
  cub(m,{x:48,y:42,z:ZG,w:1,d:1,h:24,c:"#dddddd"});cub(m,{x:49,y:42,z:ZG+18.5,w:9,d:.6,h:5.5,c:"#da251d",tc:"#da251d",sway:2});
  for(i=0;i<5;i++)tree(m,6+i*5,52,4,6,ZG);
  tree(m,-2,2,6,8,ZG);tree(m,-2,56,6,8,ZG);tree(m,134,2,6,8,ZG);tree(m,134,56,6,8,ZG);
  tree(m,60,52,5,7,ZG);tree(m,72,52,5,7,ZG);tree(m,124,36,5,7,ZG);tree(m,52,2,5,7,ZG);tree(m,78,2,5,7,ZG);
};
// 63 · Trạm cứu hỏa: khoang xe đỏ với 3 cửa cuốn, tháp sấy vòi có đèn báo, 2 xe cứu hỏa trên sân, cột cờ, trụ nước
MODELS[63]=function(m){
  function truck(x,y){ // xe cứu hỏa quay đầu về +x
    cub(m,{x:x,y:y,z:1.8,w:13,d:8,h:5.5,c:"#d63b3b",tc:"#ef5350"});
    cub(m,{x:x+13,y:y,z:1.8,w:7,d:8,h:5,c:"#d63b3b",tc:"#ef5350"});
    cub(m,{x:x+19.7,y:y+1,z:3.8,w:.5,d:6,h:2.2,c:"#bfe3f5",tc:"#bfe3f5"});
    cub(m,{x:x,y:y+7.8,z:3.6,w:20,d:.4,h:1,c:"#ffffff",tc:"#ffffff"});
    cub(m,{x:x+1,y:y+2.2,z:7.3,w:16,d:.7,h:.7,c:"#cfd6dc",tc:"#e6ebef"});cub(m,{x:x+1,y:y+5.2,z:7.3,w:16,d:.7,h:.7,c:"#cfd6dc",tc:"#e6ebef"});
    for(var k=0;k<6;k++)cub(m,{x:x+2+k*2.8,y:y+2.2,z:7.3,w:.5,d:3.7,h:.5,c:"#cfd6dc",tc:"#e6ebef"});
    cub(m,{x:x+15,y:y+2,z:6.8,w:3,d:4,h:.8,c:"#2d5f9e",tc:"#4a8fd6"});
    [3,15].forEach(function(px){cub(m,{x:x+px,y:y-.5,z:1,w:3.6,d:1,h:3,c:"#26272b",tc:"#3a3c42"});cub(m,{x:x+px,y:y+7.5,z:1,w:3.6,d:1,h:3,c:"#26272b",tc:"#3a3c42"})});
  }
  cub(m,{x:4,y:4,w:56,d:56,h:1,c:"#c9ced3"});
  cub(m,{x:4,y:35.4,z:1,w:56,d:.8,h:.1,c:"#f2c230",tc:"#f2c230"});
  // khoang xe
  cub(m,{x:6,y:6,z:1,w:40,d:28,h:14,c:"#e5483f",tc:"#f0665c"});
  cub(m,{x:5,y:5,z:15,w:42,d:30,h:1.4,c:"#8f2b28",tc:"#b0403b"});
  [8,20,32].forEach(function(x){
    cub(m,{x:x,y:33.8,z:1,w:10,d:.5,h:9,c:"#e8ecef",tc:"#ffffff"});
    for(var k=0;k<4;k++)cub(m,{x:x,y:34.2,z:2.6+k*2.1,w:10,d:.2,h:.35,c:"#aab2ba",tc:"#aab2ba"});
  });
  cub(m,{x:6,y:33.9,z:11.4,w:40,d:.5,h:1.2,c:"#f5c53a",tc:"#f5c53a"});
  cub(m,{x:24,y:18,z:16.4,w:6,d:4,h:2,c:"#e53935",tc:"#ff6b60"});
  // tháp sấy vòi
  cub(m,{x:48,y:8,z:1,w:11,d:11,h:36,c:"#d9433a",win:{g:"#8cc7ea",f:"#d9433a",fx:1.2,pw:5,gh:3,ph:7}});
  cub(m,{x:47,y:7,z:37,w:13,d:13,h:1.6,c:"#8f2b28",tc:"#b0403b"});
  cub(m,{x:53,y:13,z:38.6,w:.8,d:.8,h:8,c:"#dddddd"});
  cub(m,{x:52.6,y:12.6,z:46.6,w:1.6,d:1.6,h:1.6,c:"#ff3b30",tc:"#ff6b60"});
  // 2 xe cứu hỏa trên sân
  truck(8,38);truck(28,49);
  // trụ nước + cột cờ
  cub(m,{x:52,y:44,z:1,w:2,d:2,h:3,c:"#d63b3b",tc:"#ef5350"});
  cub(m,{x:52,y:38,z:1,w:1,d:1,h:21,c:"#dddddd"});cub(m,{x:53,y:38,z:17,w:7,d:.6,h:4.4,c:"#da251d",tc:"#da251d",sway:2});
  vTr(m,2,56,8,5);vTr(m,56,56,7,5);
};

// 76 · Nhà máy xử lý rác thải: nhà tập kết rác có băng chuyền, lò đốt với ống khói, 2 bể xử lý, kho tái chế, xe thu gom, hàng rào xanh
MODELS[76]=function(m){
  function truck(x,y){ // xe rác quay đầu về +x
    cub(m,{x:x,y:y,z:1.8,w:12,d:7,h:5,c:"#3f8f4a",tc:"#5db36a"});
    cub(m,{x:x+12,y:y,z:1.8,w:6,d:7,h:4.2,c:"#e8ecef",tc:"#ffffff"});
    cub(m,{x:x+17.7,y:y+1,z:3.4,w:.5,d:5,h:1.8,c:"#bfe3f5",tc:"#bfe3f5"});
    [3,14].forEach(function(px){cub(m,{x:x+px,y:y-.5,z:1,w:3.4,d:1,h:2.8,c:"#26272b",tc:"#3a3c42"});cub(m,{x:x+px,y:y+6.5,z:1,w:3.4,d:1,h:2.8,c:"#26272b",tc:"#3a3c42"})});
  }
  cub(m,{x:4,y:4,w:56,d:56,h:1,c:"#c9ced3"});
  // nhà tập kết rác
  cub(m,{x:6,y:6,z:1,w:30,d:24,h:15,c:"#6b8f71",tc:"#86ad8d"});
  cub(m,{x:5,y:5,z:16,w:32,d:26,h:1.4,c:"#3d5a42",tc:"#55775b"});
  for(var k=0;k<3;k++)cub(m,{x:9+k*9,y:29.8,z:1,w:7,d:.5,h:8,c:"#e8ecef",tc:"#ffffff"});
  cub(m,{x:6,y:29.9,z:10.6,w:30,d:.5,h:1.2,c:"#f5c53a",tc:"#f5c53a"});
  // băng chuyền nghiêng lên lò đốt
  for(var q=0;q<8;q++)cub(m,{x:37+q*2,y:12,z:6+q*1.6,w:2.4,d:4,h:1,c:"#4b5159",tc:"#6b727b"});
  // lò đốt + ống khói
  cub(m,{x:50,y:6,z:1,w:10,d:16,h:26,c:"#9aa3ab",win:{g:"#8cc7ea",f:"#9aa3ab",fx:1.2,pw:3,gh:2,ph:6}});
  cub(m,{x:49,y:5,z:27,w:12,d:18,h:1.6,c:"#5c646c",tc:"#7a828a"});
  cub(m,{x:53,y:9,z:28.6,w:4,d:4,h:20,c:"#c9532f",tc:"#e0693f"});
  cub(m,{x:52.4,y:8.4,z:48,w:5.2,d:5.2,h:1.4,c:"#2d3238",tc:"#454c54"});
  smoke(m,55,11,50,0);smoke(m,55,11,50,-1.5);
  // 2 bể xử lý
  cub(m,{x:8,y:36,z:1,w:20,d:12,h:3,c:"#8fa3ad",tc:"#6fb7d6"});
  cub(m,{x:8,y:36,z:4,w:20,d:12,h:.2,c:"#4aa3c7",tc:"#4aa3c7"});
  cub(m,{x:8,y:50,z:1,w:20,d:8,h:3,c:"#8fa3ad",tc:"#6fb7d6"});
  cub(m,{x:8,y:50,z:4,w:20,d:8,h:.2,c:"#4aa3c7",tc:"#4aa3c7"});
  // kho tái chế
  cub(m,{x:34,y:36,z:1,w:14,d:12,h:8,c:"#e8b84a",tc:"#f2cd72"});
  cub(m,{x:33,y:35,z:9,w:16,d:14,h:1.2,c:"#8f6a1f",tc:"#b0873a"});
  cub(m,{x:36,y:47.8,z:1,w:10,d:.4,h:6,c:"#e8ecef",tc:"#ffffff"});
  // thùng phân loại
  ["#3f8f4a","#2d6fb3","#d9a01e"].forEach(function(c,i){cub(m,{x:52+i*3,y:36,z:1,w:2.4,d:2.4,h:3.4,c:c,tc:c})});
  truck(32,50);
  vTr(m,2,56,8,5);vTr(m,56,56,7,5);vTr(m,56,34,7,5);
};

// 77 · Kênh thoát nước: kênh bê tông có nước chảy, hai bờ kè, cầu bộ hành nhỏ, trạm bơm có đèn báo, cửa van, cây xanh hai bên
MODELS[77]=function(m){
  cub(m,{x:4,y:4,w:56,d:56,h:1,c:"#c9ced3"});
  cub(m,{x:4,y:20,z:1,w:56,d:24,h:2.4,c:"#a9b2b9",tc:"#c4ccd2"});
  cub(m,{x:5,y:23,z:1.4,w:54,d:18,h:1.4,c:"#3f87b5",tc:"#5db6e4"});
  cub(m,{x:5,y:22,z:3.4,w:54,d:1,h:1,c:"#8d979f",tc:"#b2bbc2"});cub(m,{x:5,y:41,z:3.4,w:54,d:1,h:1,c:"#8d979f",tc:"#b2bbc2"});
  for(var k=0;k<5;k++)cub(m,{x:8+k*11,y:29+(k%2)*5,z:2.8,w:6,d:.8,h:.15,c:"#bfe3f5",tc:"#d8f0fb"});
  cub(m,{x:26,y:19,z:3.4,w:7,d:26,h:1,c:"#d8dde1",tc:"#eef1f3"});
  cub(m,{x:26,y:19,z:4.4,w:.7,d:26,h:2,c:"#6b737a",tc:"#8a929a"});cub(m,{x:32.3,y:19,z:4.4,w:.7,d:26,h:2,c:"#6b737a",tc:"#8a929a"});
  cub(m,{x:48,y:20,z:1,w:2,d:3,h:9,c:"#6b737a",tc:"#8a929a"});cub(m,{x:48,y:41,z:1,w:2,d:3,h:9,c:"#6b737a",tc:"#8a929a"});
  cub(m,{x:47,y:20,z:9.5,w:4,d:24,h:1.2,c:"#e5483f",tc:"#f0665c"});
  cub(m,{x:8,y:46,z:1,w:16,d:11,h:9,c:"#4d86b3",tc:"#6aa4d0"});
  cub(m,{x:7,y:45,z:10,w:18,d:13,h:1.4,c:"#2d4f6b",tc:"#44708f"});
  cub(m,{x:12,y:57.6,z:1,w:4,d:.4,h:5,c:"#e8ecef",tc:"#ffffff"});
  cub(m,{x:19,y:49,z:11.4,w:1,d:1,h:5,c:"#dddddd"});cub(m,{x:18.6,y:48.6,z:16.4,w:1.8,d:1.8,h:1.6,c:"#ffb300",tc:"#ffd54f"});
  cub(m,{x:26,y:50,z:1,w:3,d:3,h:5,c:"#8d979f",tc:"#b2bbc2"});
  vTr(m,34,8,8,5);vTr(m,52,8,7,5);vTr(m,34,54,8,5);vTr(m,54,54,7,5);vTr(m,8,8,7,5);
};

// Rừng cây: 1 ô, nền đất cỏ phủ kín bởi 6 hàng cây xếp so le, kích thước và độ cao lệch nhau (không có nhà, không lối đi), nền là bãi cỏ um tùm
MODELS[79]=function(m){
  var r,c,k,an,rd,n=0,nc,cx,cy,sz,GC=[["#4a9a38","#68bb48"],["#55a642","#78c952"],["#46933a","#62b445"]];
  // cỏ um tùm: mảng cỏ cao thấp khác nhau (màu gần màu nền, không có chấm tối/sáng lạc tông), cao tới ~3 để che gốc cây
  function gcl(x,y,sd){
    var g=GC[Math.floor(rh(sd)*3)],w=2+rh(sd+1)*1.8,h=1.2+rh(sd+2)*1.6;
    cub(m,{x:x-w/2,y:y-w/2,z:1,w:w,d:w,h:h,c:g[0],tc:g[1],sway:1});
    if(rh(sd+3)<.6)cub(m,{x:x-w*.2+.5,y:y-w*.2-.4,z:1+h,w:w*.55,d:w*.55,h:.7+rh(sd+4),c:g[1],tc:g[1],sway:2});
  }
  cub(m,{x:-8,y:-8,z:.3,w:80,d:80,h:.695,c:"#3b6f31",tc:"#4a8a3c"}); // lớp nền ngoài phủ viền vỉa (PD=8): mặt trên .995, chỉ thấp hơn nền trong (1) .005 nên không lộ bậc thang; mép bên nằm trong khối nền của ô bên cạnh nên bị che hẳn
  cub(m,{x:0,y:0,z:0,w:64,d:64,h:1,c:"#3b6f31",tc:"#4a8a3c"});
  for(r=0;r<6;r++){
    nc=r%2?5:6;
    for(c=0;c<nc;c++){
      n++;
      cx=(r%2?14:9.5)+c*9+(rh(n*7+1)-.5)*3;
      cy=9.5+r*9+(rh(n*7+2)-.5)*3;
      sz=7.5+rh(n*7+3)*3;
      for(k=0;k<4;k++){ // cỏ mọc quanh gốc cây
        an=rh(n*19+k*3+1)*6.283;rd=1.2+rh(n*19+k*3+2)*sz*.5;
        gcl(cx+Math.cos(an)*rd,cy+Math.sin(an)*rd,n*101+k*13);
      }
      ftree(m,cx-sz/2,cy-sz/2,6+rh(n*7+4)*6,sz,1);
    }
  }
  var gi,gj,gk=0; // cỏ phủ kín cả ô đất (kể cả viền ngoài -5..69): lưới 16x16 lệch ngẫu nhiên, mảng rộng nên chồng lên nhau thành thảm cỏ
  for(gi=0;gi<16;gi++)for(gj=0;gj<16;gj++){gk++;gcl(-4.5+gi*4.7+(rh(gk*5+1)-.5)*3,-4.5+gj*4.7+(rh(gk*5+2)-.5)*3,gk*61+7000)}
};
// 80 · Hồ cảnh quan (chiếm 2 ô, mô hình rộng 134 x 64): hồ nước lớn viền đá, cầu gỗ cong, chòi nghỉ giữa hồ, bến thuyền + thuyền, sen, lau sậy, đường dạo và cây xanh quanh bờ
MODELS[80]=function(m){
  var i,k,ZG=.3,WZ=ZG+.5,RIM="#c9bea2",RT="#dcd2b6",WA="#3fb0e6",WT="#8fdcff";
  function slab(x,y,w,d,z,h,c,tc){cub(m,{x:x,y:y,z:z,w:w,d:d,h:h,c:c,tc:tc||c})}
  function rr(x,y,w,d,z,h,r,c,tc){slab(x+r,y,w-2*r,d,z,h,c,tc);slab(x,y+r,w,d-2*r,z,h,c,tc);slab(x+r*.35,y+r*.35,w-r*.7,d-r*.7,z,h,c,tc)}
  function lily(x,y,s){slab(x,y,s,s*.85,WZ+.55,.12,"#3f9a4a","#5cc06a");if(s>3)slab(x+s*.35,y+s*.3,s*.3,s*.3,WZ+.67,.35,"#f4a6c0","#fbd0df")}
  function reed(x,y,sd){for(var q=0;q<3;q++)cub(m,{x:x+q*1.6,y:y+(q%2)*1.4,z:ZG,w:.9,d:.9,h:4+rh(sd+q)*4,c:"#4f7a3a",tc:"#7a8f3a",sway:2})}
  function boat(x,y,c){
    slab(x,y,9,3.6,WZ+.5,1.2,c,"#f2f2f2");slab(x+1.5,y+.6,6,2.4,WZ+1.7,.5,"#8a5a33","#a8733f");
    slab(x+4.2,y+1.4,.5,.5,WZ+1.7,7,"#dcdcdc");slab(x+.5,y+1.5,3.7,.3,WZ+2.8,5,"#ffffff");
  }
  // nền cỏ + lối đi sỏi quanh hồ
  slab(-6,-6,146,76,-1,1.3,"#78c95e","#86d36a");
  slab(0,0,134,64,ZG,.15,"#e6dcc3","#f1e9d4");
  // hồ chính: viền đá thấp, mặt nước nâng cao hơn viền
  rr(5,5,124,54,ZG,.5,14,RIM,RT);
  rr(8,8,118,48,ZG,.75,12,WA,WT);
  // vài mảng nước sáng (gợn sóng)
  [[24,16,12],[58,40,16],[92,18,12],[104,42,10],[40,26,8]].forEach(function(r){slab(r[0],r[1],r[2],1.1,WZ+.5,.06,"#bfeaff","#e2f6ff")});
  // đảo nhỏ giữa hồ + chòi nghỉ
  rr(52,22,30,20,ZG,1.2,6,"#6fbf5a","#86d36a");
  slab(57,26,20,12,ZG+1.2,.4,"#e8dfc8","#f3ecd8");
  [[58,27],[74.4,27],[58,35.4],[74.4,35.4]].forEach(function(p){slab(p[0],p[1],1.4,1.4,ZG+1.6,7,"#fff6e0","#ffffff")});
  slab(55.5,24.5,25,15,ZG+8.6,1.4,"#c0503a","#d8705a");
  slab(59.5,28,17,8,ZG+10,1.4,"#c0503a","#d8705a");
  slab(64,30.5,8,3,ZG+11.4,1.6,"#d4af37","#f0cf63");
  tree(m,53,24,3,6,ZG+1.2);tree(m,76,36,3,6,ZG+1.2);
  // cầu gỗ vòm nối bờ bắc với đảo (3 nhịp nhô cao ở giữa)
  for(i=0;i<6;i++){var zz=ZG+.9+Math.sin((i+.5)/6*Math.PI)*2.6;slab(64,8+i*2.4,5,2.5,zz,.8,"#a8733f","#c18b52")}
  slab(63.4,8,.8,14,ZG+1.5,1.6,"#8a5a33");slab(68.8,8,.8,14,ZG+1.5,1.6,"#8a5a33");
  // bến thuyền gỗ ở bờ nam + 3 thuyền
  slab(18,52,22,5,WZ+.2,1,"#a8733f","#c18b52");
  for(i=0;i<5;i++){slab(19+i*4.5,56.6,1.3,1.3,ZG,3,"#5a3a1f");slab(19+i*4.5,51.4,1.3,1.3,ZG,3,"#5a3a1f")}
  boat(14,44,"#e0443e");boat(88,34,"#2b8fe0");boat(100,20,"#f4c542");
  // sen
  [[22,24,5],[28,30,4],[16,34,4],[100,44,5],[108,36,4],[94,48,4],[44,44,4],[38,18,3.4],[112,22,4]].forEach(function(l){lily(l[0],l[1],l[2])});
  // lau sậy + đá cảnh quanh bờ
  for(i=0;i<10;i++){reed(12+i*12,3.5,i*7+1);reed(14+i*12,59,i*7+40)}
  [[4,18],[4,38],[126,26],[126,42],[110,6],[24,58]].forEach(function(p,q){slab(p[0],p[1],3.4,2.6,ZG,2+q%2,"#9a968b","#b3afa3")});
  // ghế đá + đèn đường
  [[44,60],[84,60],[8,30],[124,30]].forEach(function(p){slab(p[0],p[1],5,1.6,ZG,1.4,"#b07a48","#c89560")});
  [[2,2],[130,2],[2,60],[130,60]].forEach(function(p){slab(p[0],p[1],1,1,ZG,8,"#3a3f47");slab(p[0]-.6,p[1]-.6,2.2,2.2,ZG+8,1.4,"#ffe28a","#fff2bd")});
  // cây xanh bao quanh
  for(k=0;k<6;k++){tree(m,6+k*22,-4,6,9,ZG);tree(m,14+k*22,61,6,9,ZG)}
  tree(m,-4,22,6,9,ZG);tree(m,-4,42,6,9,ZG);tree(m,134,22,6,9,ZG);tree(m,134,42,6,9,ZG);
  palm(m,-2,4);palm(m,136,58);
};
// Dãy nhà phố xanh: 8 căn liền kề, tầng trệt kính + cột đá, 3 tầng lùi dần phủ cây leo
MODELS[78]=function(m){
  var i,k,j,GL={g:"#7fb6c9",f:"#e9ecee",fx:.6,pw:8,gh:7,ph:9},U=16.25,X0=2,W=130,Y0=3;
  cub(m,{x:-2,y:-2,z:-1,w:138,d:68,h:1.6,c:"#9aa1a8",tc:"#aab1b8"}); // nền xám nhạt (khác màu vạch kẻ đường), phủ kín 2 ô
  // tầng trệt kính + cột đá
  cub(m,{x:X0,y:Y0,z:1,w:W,d:55,h:9,c:"#8f959a",tc:"#a6acb0",win:GL,gloss:1});
  for(i=0;i<=8;i++)cub(m,{x:X0-.8+i*U,y:Y0+53,z:1,w:1.8,d:3.4,h:9,c:"#7d8388",tc:"#9aa0a5"});
  cub(m,{x:X0-1,y:Y0+54,z:10,w:W+2,d:5,h:.8,c:"#f4f4f2",tc:"#ffffff"});
  var lv=[{z:10.8,d:55},{z:20.3,d:45},{z:29.8,d:35}];
  for(k=0;k<3;k++){var L=lv[k],fy=Y0+L.d;
    cub(m,{x:X0,y:Y0,z:L.z,w:W,d:L.d,h:8.5,c:k%2?"#a3a8ad":"#9a9fa4",tc:"#b6bbbf",
      win:{g:"#8dbfd0",f:"#d9dde0",fx:.8,pw:8,gh:5,ph:8.5},gloss:1});
    for(i=0;i<=8;i++)cub(m,{x:X0-.7+i*U,y:fy-1.4,z:L.z,w:1.7,d:2.4,h:8.5,c:"#868c91",tc:"#a2a8ac"});
    cub(m,{x:X0-1,y:fy-1.2,z:L.z+8.5,w:W+2,d:5,h:.8,c:"#f2f2f0",tc:"#ffffff"});
    for(i=0;i<8;i++){
      cub(m,{x:X0+1+i*U,y:fy+1.4,z:L.z+9.3,w:U-2,d:2.2,h:1.4,c:"#6d5a45",tc:"#8a7358"});
      for(j=0;j<5;j++){var r=rh(i*17+j*5+k*31),vx=X0+1.5+i*U+j*3+r*1.2,vh=2+r*6;
        cub(m,{x:vx,y:fy+1.4,z:L.z+10.7,w:2.8+r*1.4,d:2.8,h:1.8,c:"#2f8a3c",tc:"#52b050",sway:1});
        cub(m,{x:vx+.5,y:fy+2.6,z:L.z+9-vh,w:1.3,d:1.1,h:vh+.8,c:"#2c7d38",tc:"#3f9e48",sway:1});}
    }
  }
  // mái: vườn
  cub(m,{x:X0,y:Y0,z:38.3,w:W,d:35,h:.8,c:"#9a9fa4",tc:"#b6bbbf"});
  cub(m,{x:X0+3,y:Y0+4,z:39.1,w:W-6,d:6,h:1.2,c:"#3c9a45",tc:"#5fbf5a"});
  for(i=0;i<8;i++)cub(m,{x:X0+4+i*U,y:Y0+14,z:39.1,w:8,d:6,h:2.5+rh(i)*2.5,c:"#2f8a3c",tc:"#52b050",sway:1});
};

// ---------- Camera: xoay / phóng to ----------
var ZMIN=1.8,rot=45,zoom=ZMIN,fit=1,anim=0,pend=0,pan=0,panX=0,stage=$("stage");
function measure(){
  var sw=stage.clientWidth,sh=stage.clientHeight,diag=(WW+WH)/Math.SQRT2;
  fit=Math.min(sw/(diag+30),sh/(diag*Math.cos(TILT*Math.PI/180)+240));
}
function paint(){pend=0;camDirty=1}
function apply(){clampView();if(!pend){pend=1;requestAnimationFrame(paint)}}
// Giới hạn di chuyển: điểm mặt đất ở giữa màn hình không được ra khỏi khung bản đồ (xung quanh là vùng biển/rừng được vẽ).
// PANM: phần nới thêm ra ngoài khung (đơn vị bản đồ); tăng để đi xa hơn, số âm để bó hẹp hơn.
var PANM=0,PANV=0; // PANV: thu hẹp thêm theo bề rộng đang nhìn thấy (0 = không), để khi thu nhỏ thì đi được ít hơn
function clampView(){
  var sc=fit*zoom,r=rot*Math.PI/180,c=Math.cos(r),s=Math.sin(r),ca=Math.cos(TILT*Math.PI/180);
  if(!(sc>0))return;
  var u=-panX/sc,v=-(50+pan)/(sc*ca),cut=PANV*cssW/(2*sc),hx=Math.max(0,WW/2+PANM-cut),hy=Math.max(0,WH/2+PANM-cut), // lệch của tâm màn hình so với tâm bản đồ
      dx=c*u+s*v,dy=c*v-s*u,x=Math.max(-hx,Math.min(hx,dx)),y=Math.max(-hy,Math.min(hy,dy));
  if(x===dx&&y===dy)return;
  panX=-(c*x-s*y)*sc;pan=-(s*x+c*y)*sc*ca-50;
}
function clampPan(v){return v} // việc giới hạn nay làm chung cả hai chiều trong clampView()
function clampPanX(v){return v}
function setZoom(z){zoom=Math.max(ZMIN,Math.min(6,z));pan=clampPan(pan);panX=clampPanX(panX);apply()}
$("zin").onclick=function(){setZoom(zoom*1.2)};
$("zout").onclick=function(){setZoom(zoom/1.2)};
$("home").onclick=function(){zoom=ZMIN;pan=0;panX=0;paint()};
stage.addEventListener("wheel",function(e){e.preventDefault();setZoom(zoom*(e.deltaY<0?1.1:.9))},{passive:false});

var drag=null,moved=false;
stage.addEventListener("pointerdown",function(e){
  moved=false;
  if(e.target.closest(".ctl"))return;
  if(e.pointerType==="mouse"&&e.button!==0)return;
  drag={x:e.clientX,y:e.clientY,p:pan,px:panX};
});
window.addEventListener("pointermove",function(e){
  if(!drag)return;
  var dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!moved&&Math.hypot(dx,dy)>6){moved=true;stage.classList.add("drag")}
  if(moved){pan=clampPan(drag.p+dy);panX=clampPanX(drag.px+dx);apply()}
});
function endDrag(){drag=null;stage.classList.remove("drag")}
window.addEventListener("pointerup",endDrag);
window.addEventListener("pointercancel",endDrag);
stage.addEventListener("click",function(e){if(moved){e.stopPropagation();moved=false}},true);
// ---------- Chọn ô (GPU picking), đổi kích thước, bàn phím, đổi giao diện sáng/tối ----------
stage.addEventListener("click",function(e){
  if(e.target.closest(".ctl"))return;
  var r=cv.getBoundingClientRect(),id=pickAt(e.clientX-r.left,e.clientY-r.top);
  if(id>=0)choose(id);
});
stage.tabIndex=0;
stage.addEventListener("keydown",function(e){
  var d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!d)return;
  e.preventDefault();
  if(sel===null){choose(0);return}
  var x0=slotX(sel),y0=slotY(sel),best=-1,bs=1e9,j,dx,dy,sc;
  for(j=0;j<NSL;j++){
    if(j===sel||S.slots[j]<0||(inBig(j)&&j!==BIG0))continue;
    dx=slotX(j)-x0;dy=slotY(j)-y0;
    if(d[0]){if(Math.abs(dy)>1||dx*d[0]<=0)continue;sc=Math.abs(dx)}
    else{if(dy*d[1]<=0)continue;sc=Math.abs(dy)*1000+Math.abs(dx)}
    if(sc<bs){bs=sc;best=j}
  }
  if(best>=0)choose(best);
});
new ResizeObserver(function(){measure();fitCanvas();clampView()}).observe(stage);
matchMedia("(prefers-color-scheme: dark)").addEventListener("change",function(){rm(ST);ST=buildStatic();dirtyDec=1});

// ---------- Cầu dây văng (chỉ số 64..74) ----------
// Cầu chạy dọc theo trục y của mô hình, rộng đúng 1 ô (bằng một ô đường), dài L ô; mặt cầu phẳng ngang đường để xe chạy nối liền.
// Hai tháp 2 chân (đặt ở hai mép mặt cầu) ở 30% và 70% chiều dài, dây văng hình quạt về cả hai phía, trụ cầu chìm xuống đáy sông.
function bridgeModel(L){return function(m){
  var CC=SZ+GP,LEN=L*CC,X0=-GP/2,Y0=-GP/2,DW=CC,ZT=-1.5,TH=190,TS=[LEN*.3,LEN*.7],k,y;
  var sideReach=Math.min(380,TS[0]-14),mainReach=Math.min(380,(TS[1]-TS[0])/2-14);
  // dầm + mặt đường + vỉa hè + lan can
  cub(m,{x:X0,y:Y0,z:ZT-3.4,w:DW,d:LEN,h:3.4,c:"#aab1b8",tc:"#4f5762"});
  cub(m,{x:X0,y:Y0,z:ZT-3.4,w:8,d:LEN,h:4.2,c:"#c4c9ce",tc:"#d6dade"});
  cub(m,{x:X0+DW-8,y:Y0,z:ZT-3.4,w:8,d:LEN,h:4.2,c:"#c4c9ce",tc:"#d6dade"});
  cub(m,{x:X0,y:Y0,z:ZT+.8,w:1.2,d:LEN,h:3.2,c:"#dfe3e6",tc:"#f1f3f5"});
  cub(m,{x:X0+DW-1.2,y:Y0,z:ZT+.8,w:1.2,d:LEN,h:3.2,c:"#dfe3e6",tc:"#f1f3f5"});
  for(y=Y0+10;y<Y0+LEN-18;y+=30)cub(m,{x:X0+DW/2-1.2,y:y,z:ZT,w:2.4,d:14,h:.12,c:"#f4f4f4",tc:"#f4f4f4"}); // vạch kẻ giữa đường
  // đèn đường dọc hai mép
  for(y=Y0+40;y<Y0+LEN-30;y+=105){
    [X0+3.2,X0+DW-4.2].forEach(function(lx){
      cub(m,{x:lx,y:y,z:ZT+.8,w:1,d:1,h:15,c:"#8d949b",tc:"#a4abb2"});
      cub(m,{x:lx-1.8,y:y-1,z:ZT+15.8,w:4.6,d:3,h:1.4,c:"#fff2bd",tc:"#fff8d8"});
    });
  }
  TS.forEach(function(TY){
    // trụ chìm xuống đáy sông
    cub(m,{x:X0+6,y:TY-11,z:-18,w:DW-12,d:22,h:ZT-3.4+18,c:"#9ea3a8",tc:"#b4b9be"});
    // hai chân tháp thon dần
    [X0+4,X0+DW-4].forEach(function(cx){
      for(var z=ZT;z<ZT+TH;z+=14){
        var f=(z-ZT)/TH,wd=8-3.4*f,dp=11-4.4*f;
        cub(m,{x:cx-wd/2,y:TY-dp/2,z:z,w:wd,d:dp,h:Math.min(14.4,ZT+TH-z),c:"#ece8df",tc:"#f8f6f1"});
      }
    });
    // xà ngang giữa hai chân + cột đèn báo trên đỉnh
    cub(m,{x:X0+3,y:TY-3.4,z:ZT+TH-20,w:DW-6,d:6.8,h:5,c:"#e3dfd5",tc:"#f3f0e9"});
    cub(m,{x:X0+3,y:TY-3.8,z:ZT+TH-72,w:DW-6,d:7.6,h:4.4,c:"#e3dfd5",tc:"#f3f0e9"});
    cub(m,{x:X0+DW/2-1,y:TY-1,z:ZT+TH,w:2,d:2,h:14,c:"#d63b3b",tc:"#ef5350"});
  });
  // dây văng hình quạt: từ mỗi chân tháp xuống mép mặt cầu, về hai phía (ti=0: tháp phía bắc, bờ ở hướng -y; ti=1: tháp phía nam, bờ ở hướng +y)
  cub(m,{raw:function(o){
    var st=fs([.96,.97,.98]);
    function cab(y1,z1,y2,z2,x){
      fq(o,[x,y1,z1],[x,y2,z2],[x,y2,z2+1.2],[x,y1,z1+1.2],1,1,1,st);
      fq(o,[x-.7,y1,z1],[x-.7,y2,z2],[x+.7,y2,z2],[x+.7,y1,z1],1,1,1,st);
    }
    TS.forEach(function(TY,ti){
      var bank=ti?1:-1;
      [X0+4,X0+DW-4].forEach(function(cx){
        for(k=0;k<9;k++){
          var zt=ZT+TH-14-k*7.6,za=ZT+4.2,dS=34+k*(sideReach-34)/8,dM=34+k*(mainReach-34)/8;
          cab(TY,zt,TY+bank*dS,za,cx);   // về phía bờ
          cab(TY,zt,TY-bank*dM,za,cx);   // về phía giữa sông
        }
      });
    });
  }});
}}
for(var bl=15;bl<=24;bl++)MODELS[65+bl-15]=bridgeModel(bl);
MODELS[64]=bridgeModel(18);

// ---------- Burj Khalifa (chỉ số 75 khớp mảng B, chiếm 1 ô 64x64) ----------
// Tòa nhà cao nhất thế giới (828 m, Dubai): đế hình cánh bướm, thân chữ Y thu nhỏ dần theo các tầng lùi, chóp ăng-ten. Cao ~337 đơn vị (sau khi phóng to), cao nhất game.
// Mô hình 3D của SDC PERFORMANCE (Sketchfab, CC BY 4.0) đã giản lược, dữ liệu trong cong-trinh-3D/burj-khalifa.js (window.BURJ), toạ độ đặt sẵn trong ô đất;
// mặt kính vẽ bằng kiểu "ô cửa" của shader (phản chiếu trời + khung bạc). burjOld là bản dự phòng bằng khối hộp khi thiếu file đó.
function burjModel(m){
  var X=window.BURJ,bx=X.box,PL=.3,RA=Math.PI*135/180,RC=Math.cos(RA),RS=Math.sin(RA),DX=-8.5,DY=-8.5,SC=1.35; // RA: góc xoay quanh tâm ô đất (32,32) so với mô hình gốc (đã xoay 45° + 45° + 45° + 20° - 20° = 135°); DX,DY: dịch để chân đế nằm giữa ô (phụ thuộc RA); SC: hệ số phóng to (cao ~337). Đổi RA/SC thì phải tính lại DX,DY và vị trí cây
  cub(m,{x:-3,y:-3,z:-.5,w:70,d:70,h:.8,c:"#cfd4d6",tc:"#dde1e3"});
  [[60,4],[4,60],[60,60],[54,6],[54,58],[6,54],[58,46],[46,4],[46,60],[32,3],[32,61],[3,32]].forEach(function(p){tree(m,p[0],p[1],3,3.5,.3)});
  X.parts.forEach(function(p){
    var pos=new Uint16Array(owtcB64(p.pos)),idx=new Uint16Array(owtcB64(p.idx)),
        sx=(bx[3]-bx[0])/65535,sy=(bx[4]-bx[1])/65535,sz=(bx[5]-bx[2])/65535,
        cr=p.c[0]/255,cg=p.c[1]/255,cb=p.c[2]/255,
        gr=Math.min(1,cr*1.15),gg=Math.min(1,cg*1.15),gb=Math.min(1,cb*1.15),fr=gr*.5+.36,fg=gg*.5+.39,fb=gb*.5+.42; // kính / khung nhôm bạc
    cub(m,{raw:function(o){
      var i,k,v,x,y,z,nx,ny,nz,l,h,tx,ty,win,P=[[0,0,0],[0,0,0],[0,0,0]],ix=[0,0,0],e1,e2;
      for(i=0;i<idx.length;i+=3){
        ix[0]=idx[i];ix[1]=idx[i+1];ix[2]=idx[i+2];
        for(k=0;k<3;k++){v=ix[k];x=bx[0]+pos[v*3]*sx-32;y=bx[1]+pos[v*3+1]*sy-32;P[k][0]=32+(x*RC-y*RS+DX)*SC;P[k][1]=32+(x*RS+y*RC+DY)*SC;P[k][2]=(bx[2]+pos[v*3+2]*sz)*SC+PL}
        e1=[P[1][0]-P[0][0],P[1][1]-P[0][1],P[1][2]-P[0][2]];e2=[P[2][0]-P[0][0],P[2][1]-P[0][1],P[2][2]-P[0][2]];
        nx=e1[1]*e2[2]-e1[2]*e2[1];ny=e1[2]*e2[0]-e1[0]*e2[2];nz=e1[0]*e2[1]-e1[1]*e2[0];
        l=Math.sqrt(nx*nx+ny*ny+nz*nz);if(l<1e-9)continue;
        h=Math.sqrt(nx*nx+ny*ny);
        win=p.win&&Math.abs(nz)/l<.55&&h>1e-9;     // chỉ mặt đứng bằng kính mới có lưới ô cửa; mái/chóp để màu đặc
        tx=win?-ny/h:0;ty=win?nx/h:0;
        for(k=0;k<3;k++){
          x=P[k][0];y=P[k][1];z=P[k][2];
          o.push(x,y,z, win?gr:cr,win?gg:cg,win?gb:cb,0,
            win?x*tx+y*ty:0,win?z:0,0,0,
            win?.25*SC:0,win?1.8*SC:0,win?2.0*SC:0,win?2.4*SC:0,       // aW: [khung, bước ô, cao kính, bước tầng] (nhân SC cho khớp mô hình đã phóng to)
            win?gr:0,win?gg:0,win?gb:0,0,
            win?fr:0,win?fg:0,win?fb:0,0,
            0,0,0,0);
        }
      }
    }});
  });
}
function burjOld(m){
  var cx=32,cy=32,gl={g:"#4a6a8e",f:"#b9c9d8",fx:.3,pw:1.8,gh:2,ph:2.4},z=.3,i,W=[30,22,17,13,10,7.5,5.5];
  cub(m,{x:-3,y:-3,z:-.5,w:70,d:70,h:.8,c:"#cfd4d6",tc:"#dde1e3"});
  for(i=0;i<W.length;i++){cub(m,{x:cx-W[i]/2,y:cy-W[i]/2,z:z,w:W[i],d:W[i],h:32,c:"#4a6a8e",tc:"#c8ced5",win:gl,gloss:1});z+=32}
  cub(m,{x:cx-.5,y:cy-.5,z:z,w:1,d:1,h:26,c:"#c8ced5",tc:"#e3e8ec"});
}
MODELS[75]=function(m){return window.BURJ?burjModel(m):burjOld(m)};

// ---------- Thành tựu: mở khóa công trình Landmark (áp dụng cho cả chế độ Thường và chế độ Tự do) ----------
// Mỗi thành tựu có các điều kiện req(t) => [[nhãn, hiện có, cần đạt, hậu tố], ...]; đạt đủ thì được ghi vào S.ach (nhớ vĩnh viễn, bán công trình đi cũng không khóa lại).
// unlock: chỉ số công trình trong B được mở khóa; reward: xu thưởng. Muốn chỉnh độ khó thì sửa các con số trong bảng này.
function isSB(){return location.hash==="#sandbox"}
var VILLA={0:1,30:1,31:1,32:1,33:1,34:1,37:1,38:1,39:1,40:1,41:1}; // biệt thự thường (mục Nhà ở), không gồm biệt thự đảo
function villaCount(){var n=0;for(var k=0;k<S.slots.length;k++)if(S.slots[k]>0&&VILLA[S.slots[k]-1])n++;return n}
function islCount(){var n=0;for(var k=0;k<S.slots.length;k++)if(S.slots[k]>0&&B[S.slots[k]-1].isl)n++;return n} // biệt thự đảo đang có
var SKY={4:1,12:1,14:1,15:1,16:1,42:1,43:1,49:1,59:1,60:1,61:1}; // "cao ốc" = các tháp văn phòng trong mục Văn phòng (không tính chính Burj Khalifa)
function skyCount(){var n=0;for(var k=0;k<S.slots.length;k++)if(S.slots[k]>0&&SKY[S.slots[k]-1])n++;return n}
function ulist(a){return a.unlock===undefined?[]:[].concat(a.unlock)}            // danh sách chỉ số công trình mà thành tựu mở khóa
function ulabel(a){var u=ulist(a);return u.length===1?B[u[0]].n:(a.ul||"")}       // tên hiển thị
function uline(a){var u=ulist(a);return u.length===1?B[u[0]].e+" "+B[u[0]].n+" (+"+fmt(B[u[0]].i)+" xu/giây)":(a.ue||"")+" "+(a.ul||"")+" ("+u.length+" công trình)"}
function owned(j){var n=0;for(var k=0;k<S.slots.length;k++)if(S.slots[k]===j+1)n++;return n}
function builtCount(){var n=0;for(var k=0;k<S.slots.length;k++)if(S.slots[k]>0)n++;return n}
var ACH=[
 {id:"lm81",e:"🌇",n:"Biểu tượng Sài Gòn",d:"Một đô thị đủ lớn mới xứng có tòa tháp cao nhất Việt Nam.",unlock:43,
  req:function(t){return[
   ["Đạt Cấp 4 · "+LEVELS[3].n+" (dân cư)",t.pop,LEVELS[3].pop,""],
   ["Xây Landmark 72",owned(42),1,""],
   ["An ninh",pct(t.safe,t.pop)||0,50,"%"]]}},
 {id:"swfc",e:"🐉",n:"Rồng châu Á",d:"Trở thành trung tâm tài chính để đón tòa tháp “khui chai” của Thượng Hải.",unlock:61,
  req:function(t){return[
   ["Đạt Cấp 5 · "+LEVELS[4].n+" (dân cư)",t.pop,LEVELS[4].pop,""],
   ["Xây Saigon Marina IFC",owned(49),1,""],
   ["Việc làm",pct(t.jobs,t.workers)||0,80,"%"],
   ["Thu nhập gốc (xu/giây)",baseIncome(),15000,""]]}},
 {id:"owtc",e:"🗽",n:"Giấc mơ New York",d:"Đưa thành phố lên đẳng cấp thế giới để xây tòa nhà cao nhất Tây bán cầu.",unlock:59,
  req:function(t){return[
   ["Đạt Cấp 6 · "+LEVELS[5].n+" (dân cư)",t.pop,LEVELS[5].pop,""],
   ["Xây Landmark 81",owned(43),1,""],
   ["Xây Willis Tower",owned(15),1,""],
   ["An ninh",pct(t.safe,t.pop)||0,80,"%"],
   ["Sức khỏe",pct(t.health,t.pop)||0,80,"%"]]}},
 {id:"burj",e:"🏙️",n:"Thành phố chọc trời",d:"Dựng nên cả một đường chân trời cao ốc để xứng đáng đón tòa nhà cao nhất thế giới.",unlock:75,
  req:function(t){return[
   ["Cao ốc đã xây (mục Văn phòng)",skyCount(),20,""]]}},
 // unlock có thể là một mảng chỉ số công trình; ul/ue: tên và biểu tượng chung khi mở khóa nhiều công trình cùng lúc
 {id:"isle",e:"🏝️",n:"Chủ nhân hòn đảo",d:"Chỉ một thành phố giàu có, khỏe mạnh và hạnh phúc mới xứng đáng mở khu nghỉ dưỡng trên đảo.",unlock:[18,19,20,21,22,23,25,26,27,28,29],ul:"toàn bộ Biệt thự đảo",ue:"🏝️",
  req:function(t){return[
   ["Đạt Cấp 4 · "+LEVELS[3].n+" (dân cư)",t.pop,LEVELS[3].pop,""],
   ["Xây biệt thự thường",villaCount(),20,""],
   ["Sức khỏe",pct(t.health,t.pop)||0,70,"%"],
   ["Vui vẻ",happiness(t)||0,80,"%"],
   ["Thu nhập gốc (xu/giây)",baseIncome(),5000,""]]}},
 {id:"airport",e:"✈️",n:"Cửa ngõ quốc tế",d:"Du lịch, thương mại và dân cư đã đủ lớn để thành phố cần một sân bay quốc tế.",unlock:24,
  req:function(t){return[
   ["Đạt Cấp 5 · "+LEVELS[4].n+" (dân cư)",t.pop,LEVELS[4].pop,""],
   ["Xây Biệt thự đảo (du lịch)",islCount(),3,""],
   ["Xây Trung tâm thương mại lớn",owned(17),1,""],
   ["Thu nhập gốc (xu/giây)",baseIncome(),25000,""],
   ["Vui vẻ",happiness(t)||0,70,"%"]]}},
 // Thành tựu phụ: chỉ có xu thưởng
 {id:"first",e:"🔨",n:"Khởi nghiệp",d:"Xây công trình đầu tiên.",reward:100,
  req:function(t){return[["Công trình đã xây",builtCount(),1,""]]}},
 {id:"pop1k",e:"👥",n:"Thị trấn đông vui",d:"Dân cư đạt 1.000 người.",reward:2000,
  req:function(t){return[["Dân cư",t.pop,1000,""]]}},
 {id:"utils",e:"💡",n:"Hạ tầng vững vàng",d:"Đủ điện, nước cho một thành phố có từ 1.000 dân.",reward:5000,
  req:function(t){return[["Dân cư",t.pop,1000,""],["Nước",pct(t.water,t.waterUse)||0,100,"%"],["Điện",pct(t.power,t.powerUse)||0,100,"%"]]}},
 {id:"edu",e:"🎓",n:"Thành phố học tập",d:"Mọi học sinh đều có chỗ học.",reward:10000,
  req:function(t){return[["Dân cư",t.pop,500,""],["Giáo dục",pct(t.seats,t.students)||0,100,"%"]]}},
 {id:"rich",e:"💰",n:"Triệu phú xu",d:"Có trong tay 1.000.000 xu.",reward:50000,money:1,
  req:function(t){return[["Số xu đang có",S.coins,1000000,""]]}},
 {id:"b10",e:"🏗️",n:"Thợ xây chăm chỉ",d:"Có 10 công trình trong thành phố.",reward:500,
  req:function(t){return[["Công trình",builtCount(),10,""]]}},
 {id:"b50",e:"🏘️",n:"Quy hoạch đô thị",d:"Có 50 công trình trong thành phố.",reward:3000,
  req:function(t){return[["Công trình",builtCount(),50,""]]}},
 {id:"b100",e:"🌆",n:"Kiến trúc sư trưởng",d:"Có 100 công trình trong thành phố.",reward:10000,
  req:function(t){return[["Công trình",builtCount(),100,""]]}},
 {id:"pop10k",e:"🏙️",n:"Đô thị sầm uất",d:"Dân cư đạt 10.000 người.",reward:10000,
  req:function(t){return[["Dân cư",t.pop,10000,""]]}},
 {id:"lv3",e:"⭐",n:"Thăng hạng",d:"Đưa thành phố lên cấp 3.",reward:3000,
  req:function(t){return[["Cấp thành phố",levelOf(t.pop)+1,3,""]]}},
 {id:"lv5",e:"🌟",n:"Thành phố vươn tầm",d:"Đưa thành phố lên cấp 5.",reward:20000,
  req:function(t){return[["Cấp thành phố",levelOf(t.pop)+1,5,""]]}},
 {id:"inc1k",e:"📈",n:"Dòng tiền ổn định",d:"Thu nhập cơ bản đạt 1.000 xu/giây.",reward:5000,
  req:function(t){return[["Thu nhập cơ bản",baseIncome(),1000,""]]}},
 {id:"inc10k",e:"🚀",n:"Cỗ máy kiếm xu",d:"Thu nhập cơ bản đạt 10.000 xu/giây.",reward:30000,
  req:function(t){return[["Thu nhập cơ bản",baseIncome(),10000,""]]}},
 {id:"safe",e:"🛡️",n:"Bình yên phố thị",d:"An ninh và sức khỏe đạt 100% khi có từ 1.000 dân.",reward:8000,
  req:function(t){return[["Dân cư",t.pop,1000,""],["An ninh",pct(t.safe,t.pop)||0,100,"%"],["Sức khỏe",pct(t.health,t.pop)||0,100,"%"]]}},
 {id:"happy",e:"😊",n:"Thành phố hạnh phúc",d:"Chỉ số Vui vẻ đạt 90% khi có từ 1.000 dân.",reward:15000,
  req:function(t){return[["Dân cư",t.pop,1000,""],["Vui vẻ",happiness(t)||0,90,"%"]]}},
 {id:"green",e:"🌳",n:"Thành phố xanh",d:"Xây 10 công viên.",reward:4000,
  req:function(t){return[["Công viên",owned(6),10,""]]}},
 {id:"villa10",e:"🏡",n:"Nhà giàu xóm",d:"Sở hữu 10 biệt thự.",reward:8000,
  req:function(t){return[["Biệt thự",villaCount(),10,""]]}},
 {id:"uni",e:"🎓",n:"Mái trường đại học",d:"Xây một trường Đại học.",reward:6000,
  req:function(t){return[["Đại học",owned(54),1,""]]}},
 {id:"sky5",e:"🏢",n:"Chọc trời bước đầu",d:"Sở hữu 5 tòa nhà chọc trời.",reward:12000,
  req:function(t){return[["Tòa nhà chọc trời",skyCount(),5,""]]}},
 {id:"rich10m",e:"💎",n:"Đại gia xu",d:"Có trong tay 10.000.000 xu.",reward:200000,money:1,
  req:function(t){return[["Số xu đang có",S.coins,10000000,""]]}}
],ACHBY={},ACHLOCK={},achUnseen=0,achFocus=null,achPrevFocus=null;
function achList(){return ACH} // chế độ Tự do cũng có xu nên dùng chung danh sách thành tựu
ACH.forEach(function(a){ACHBY[a.id]=a;ulist(a).forEach(function(j){ACHLOCK[j]=a})});
function achDone(a){return !!(S.ach&&S.ach[a.id])}
function achOk(r){return r[1]>=r[2]}
// thành tựu đang khóa công trình j (null nếu đã mở khóa)
function lockOf(j){var a=ACHLOCK[j];return a&&!achDone(a)?a:null}
// cập nhật nhãn khóa của mục k trong cửa hàng; trả về thành tựu đang khóa (hoặc null)
function lockUI(k,j){
  var lk=lockOf(j);
  shopBtns[k].classList.toggle("locked",!!lk);
  shopBtns[k].querySelector(".lock").textContent=lk?"🔒 Cần thành tựu “"+lk.n+"” · chạm để xem điều kiện":"";
  return lk;
}
var achPopT=0;
function popAch(a){
  var el=$("achPop");
  if(!el){el=document.createElement("div");el.id="achPop";el.className="ach-pop";el.setAttribute("role","status");document.body.appendChild(el)}
  el.innerHTML='<span class="ap-ico">'+a.e+'</span><span><small>Thành tựu mới</small><b>'+a.n+'</b>'+(a.unlock!==undefined?'<em>Mở khóa '+ulabel(a)+'</em>':'')+'</span>';
  void el.offsetWidth;el.classList.add("show");
  clearTimeout(achPopT);achPopT=setTimeout(function(){el.classList.remove("show")},4500);
}
function checkAch(){
  if(!S.slots||document.body.classList.contains("splash-on"))return; // chưa vào game (đang ở màn hình chờ/menu) thì chưa xét
  if(!S.ach)S.ach={};
  var t=cityStats(),got=false;
  achList().forEach(function(a){
    if(S.ach[a.id])return;
    if(ulist(a).some(function(j){return owned(j)>0})){S.ach[a.id]=1;got=true;return} // bản lưu cũ đã xây sẵn công trình này: coi như đã mở khóa, không thưởng
    if(!a.req(t).every(achOk))return;
    S.ach[a.id]=1;got=true;achUnseen++;
    var rw=a.reward&&isFinite(S.coins)?a.reward:0;
    if(rw){S.coins+=rw;$("coins").textContent=fmt(S.coins)}
    say("🏆 Thành tựu: "+a.n+"!"+(a.unlock!==undefined?" Đã mở khóa "+ulabel(a)+".":"")+(rw?" Thưởng "+fmt(rw)+" xu.":""));
    popAch(a);
  });
  if(got){save();renderAchBtn();if(!$("ach").hidden)renderAch()}
}
function renderAchBtn(){
  var b=$("achBtn");if(!b)return;
  b.classList.toggle("dot",achUnseen>0);
  var n=achList().filter(achDone).length;
  b.title="Thành tựu ("+n+"/"+achList().length+")";
}
function renderAch(){
  var t=cityStats(),L=achList(),n=L.filter(achDone).length,html="";
  $("achSum").textContent="Đã đạt "+n+"/"+L.length+" · Hoàn thành thành tựu để mở khóa Landmark, sân bay và biệt thự đảo.";
  function card(a){
    var done=achDone(a),h='<div class="ach-card'+(done?" done":"")+(achFocus===a.id?" focus":"")+'" id="ach-'+a.id+'"><div class="ach-ico" aria-hidden="true">'+a.e+'</div><div class="ach-body">'
      +'<div class="ach-top"><b>'+a.n+'</b><span class="ach-state">'+(done?"✅ Đã đạt":"🔒 Chưa đạt")+'</span></div><p>'+a.d+'</p>';
    if(!done){
      h+='<ul class="ach-req">';
      a.req(t).forEach(function(r){
        var ok=achOk(r),w=Math.max(0,Math.min(100,r[1]/r[2]*100));
        h+='<li'+(ok?' class="ok"':'')+'><span>'+(ok?"✔ ":"")+r[0]+'</span><i><i style="width:'+w.toFixed(1)+'%"></i></i><em>'+fmt(Math.min(r[1],r[2]))+(r[3]||"")+' / '+fmt(r[2])+(r[3]||"")+'</em></li>';
      });
      h+='</ul>';
    }
    var rw=[];
    if(a.unlock!==undefined)rw.push((done?"Đã mở khóa: ":"Mở khóa: ")+uline(a));
    if(a.reward&&isFinite(S.coins))rw.push((done?"Đã nhận ":"Thưởng ")+fmt(a.reward)+" xu");
    return h+'<div class="ach-rw">🎁 '+rw.join(" · ")+'</div></div></div>';
  }
  html+='<h3>Mở khóa công trình</h3>'+L.filter(function(a){return a.unlock!==undefined}).map(card).join("");
  html+='<h3>Thành tựu khác</h3>'+L.filter(function(a){return a.unlock===undefined}).map(card).join("");
  $("achList").innerHTML=html;
}
function openAch(id){
  achFocus=id||null;achUnseen=0;renderAchBtn();renderAch();
  achPrevFocus=document.activeElement;
  $("ach").hidden=false;$("achClose").focus();
  if(id){var el=$("ach-"+id);if(el&&el.scrollIntoView)el.scrollIntoView({block:"center"})}
}
function closeAch(){
  if($("ach").hidden)return;
  $("ach").hidden=true;achFocus=null;
  if(achPrevFocus&&achPrevFocus.focus)achPrevFocus.focus();
}
$("achBtn").onclick=function(){openAch()};
$("achClose").onclick=closeAch;
$("ach").addEventListener("click",function(e){if(e.target===this)closeAch()});
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeAch()});

// ---------- Vẽ lại giao diện ----------
var shopBtns=[],tabBtns=[];
function showCat(){
  ORDER.forEach(function(j,k){shopBtns[k].hidden=CATS[cat].l.indexOf(j)<0});
  tabBtns.forEach(function(t,k){t.classList.toggle("on",k===cat);t.setAttribute("aria-selected",k===cat)});
}
function buildShop(){
  var sh=$("shop"),tb=$("tabs");
  CATS.forEach(function(g,k){
    var t=document.createElement("button");t.className="tab";t.setAttribute("role","tab");
    t.innerHTML=g.e+" "+g.n;t.onclick=function(){cat=k;showCat()};
    tb.appendChild(t);tabBtns.push(t);
  });
  ORDER.forEach(function(j){
    var c=B[j],it=document.createElement("button");it.className="item";
    it.innerHTML='<span class="e">'+ico(c)+'</span><span class="t">'+c.n+'<small>+'+fmt(c.i)+' xu/giây'+(c.span>1?' · chiếm '+c.span+' ô':'')+(c.isl?' · chỉ xây trên đảo':'')+(c.cp?' · cần khu đất 6 mảnh (12 ô trống) ở cột đông ngoại ô':'')+(c.pk?' · cần khu đất 3 mảnh (6 ô trống) ở ngoại ô phía đông':'')+(c.ap?' · nhà ga 2 ô + đường băng 4 ô + sân đỗ & tháp 2 ô · chỉ xây ở khu sân bay phía đông ngoại ô hoặc trên ô đất lớn 8 ô':'')+'</small><small class="perk">'+perks(j)+'</small><small class="lock"></small></span><span class="p">'+fmt(c.p)+' xu</span>';
    it.onclick=function(){
      var lk=lockOf(j);
      if(lk){say("🔒 "+c.n+" cần hoàn thành thành tựu “"+lk.n+"”.");openAch(lk.id);return}
      if(!fits(j)){say(c.cp?"Công viên Trung tâm cần cả khu đất 6 mảnh (12 ô trống) ở cột đông ngoại ô, cạnh khu sân bay. Hãy chọn một ô trống trong khu đó.":c.pk?"Công viên giải trí cần cả khu đất 3 mảnh xếp dọc (6 ô trống) ở ngoại ô phía đông, qua cầu dài nhất của khu đảo. Hãy chọn một ô trống trong khu đó.":c.ap?(!inAP(sel)&&!inBig(sel)?"Sân bay chỉ xây được trên khu đất 8 ô (khu sân bay ở rìa đông, hoặc ô đất lớn 8 ô ở góc đông bắc ngoại ô).":inBig(sel)?"Ô đất lớn này đã có công trình.":"Sân bay cần đủ 8 ô trống trong khu sân bay."):inAP(sel)?"Khu đất 8 ô này dành riêng cho sân bay.":c.isl&&sel!==null&&!S.slots[sel]&&!(sel>=ISL0&&sel<ISL1)&&!(sel>=XL0&&sel<XL1)?"Biệt thự sang trọng chỉ xây được trên khu đảo ở phía đông bản đồ.":c.span===4?"Công trình này cần khối 4 ô trống (2x2: một mảnh đất và mảnh ngay phía dưới) trong thành phố chính. Hãy chọn một ô trống ở khu đó.":c.span===2?"Công trình này cần cả 2 ô trống trong cùng một mảnh đất.":"Hãy chọn một ô trống trước.");return}
      var cost=price(j); // chốt giá trước khi đặt, vì đặt xong thu nhập sẽ tăng
      if(S.coins<cost){say("Chưa đủ xu.");return}
      place(j);
      S.coins-=cost;say("Đã xây "+c.n+"!");save();render();
    };
    sh.appendChild(it);shopBtns.push(it);
  });
  showCat();
}
function refreshShop(){
  for(var k=0;k<ORDER.length;k++){
    var j=ORDER[k],cost=price(j),lk=lockUI(k,j);
    shopBtns[k].disabled=!lk&&(!fits(j)||S.coins<cost); // công trình đang khóa vẫn bấm được để xem điều kiện thành tựu
    shopBtns[k].querySelector(".p").textContent=(lk?"🔒 ":"")+fmt(cost)+" xu";
  }
}
function render(){
  syncSlots();
  checkAch();renderAchBtn();
  $("coins").textContent=fmt(S.coins);
  $("income").textContent=fmt(income());
  renderStats();
  var empty=sel!==null&&!S.slots[sel],full=sel!==null&&S.slots[sel];
  $("hint").textContent=sel===null?"Chạm vào một ô vuông trên bản đồ, rồi chọn công trình để xây. Mỗi mảnh đất có 2 chỗ xây. Biệt thự sang trọng chỉ xây được trên khu đảo phía đông. Qua cầu dài nhất của khu đảo là ngoại ô với các vùng đất lớn 4–6 ô; đi hết về phía đông là khu đất 8 ô dành cho Sân bay. Kéo chuột trái (lên/xuống/trái/phải) để di chuyển bản đồ.":
    empty?(inBig(sel)?"Đã chọn khu đất 8 ô. Một công trình sẽ chiếm trọn khu này (phóng to gấp đôi).":"Đã chọn ô trống. Chọn công trình bên dưới để xây."):"Đang chọn: "+B[S.slots[sel]-1].n+". Bạn có thể bán lại hoặc chọn ô khác.";
  refreshShop();
  var sl=$("sell");sl.hidden=!full;
  if(full)sl.textContent="Bán lại (+"+fmt(B[S.slots[sel]-1].p/2)+" xu)";
  updateTitle();
}
$("sell").onclick=function(){
  if(sel===null||!S.slots[sel])return;
  var c=B[S.slots[sel]-1];S.coins+=c.p/2;if(c.span===4)g4(sel).forEach(function(k){S.slots[k]=0});S.slots[sel]=0;for(var q=1;q<(c.span===4?1:(c.span||1));q++)S.slots[sel+q]=0;say("Đã bán "+c.n+".");save();render();
};
$("reset").onclick=function(){
  if(!resetArm){resetArm=true;$("reset").textContent="Nhấn lần nữa để xác nhận";setTimeout(function(){resetArm=false;$("reset").textContent="Chơi lại"},3000);return}
  var nm=S.city,md=S.mode;S=fresh();S.city=nm;S.mode=md;sel=null;resetArm=false;$("reset").textContent="Chơi lại";say("Bắt đầu lại từ đầu.");save();render();
};
$("menuBtn").onclick=function(){save();location.reload()};
var tk=0;
setInterval(function(){
  var i=income();checkAch();if(!i)return;
  S.coins+=i;if(++tk%5===0)save();
  $("coins").textContent=fmt(S.coins);refreshShop();
},1000);
document.addEventListener("visibilitychange",function(){if(document.hidden)save()});
window.addEventListener("pagehide",save);

var lastTitle="";
function updateTitle(){
  var t=S.city?"Thành phố "+S.city:"Thành Phố Xu";
  if(t===lastTitle)return;lastTitle=t;
  $("title").textContent="🏙️ "+t;
  document.title=t;
}
function showCity(open){
  $("city").hidden=!open;
  $("cityToggle").setAttribute("aria-expanded",open);
  $("cityArrow").textContent=open?"▴":"▾";
}
$("cityToggle").onclick=function(){showCity($("city").hidden)};
$("lvlBadge").onclick=explainLevel;
document.addEventListener("keydown",function(e){if(e.key==="Escape")showCity(false)});
Array.prototype.forEach.call(document.querySelectorAll(".idx"),function(b){b.onclick=function(){explainStat(b.id.slice(2))}});
var rb=$("rainBtn");if(rb)rb.onclick=function(){setRain(!RAIN.on,true)};
var fxb=$("fxBtn");if(fxb)fxb.onclick=function(){setFX(!FX)};setFX(FX,true);
buildShop();measure();fitCanvas();paint();render();ready=true;requestAnimationFrame(drive);
// ---------- Menu: bấm "Chơi" -> chọn thành phố đã lưu hoặc tạo mới (Thường / Tự do); mỗi thành phố được lưu riêng ----------
(function(){
  var sp=$("splash"),pb=$("playBtn"),dlg=$("start"),LIST="tpx_cities",LAST="tpx_last",mode="normal";
  var SBDEF="thanh-pho-xu-sandbox-v1",sandboxPage=location.hash==="#sandbox";
  var wantFX=FX;
  if(!FX){setFX(true,true);try{localStorage.setItem("tpx_fx","0")}catch(e){}} // nền menu luôn bật shader
  function readList(){try{var l=JSON.parse(localStorage.getItem(LIST));if(Array.isArray(l))return l}catch(e){}return[]}
  function writeList(l){try{localStorage.setItem(LIST,JSON.stringify(l))}catch(e){}}
  var cities=readList();
  // thành phố thường đã lưu từ phiên bản cũ (chưa có danh sách) -> đưa vào danh sách
  if(!cities.length&&S.city&&!sandboxPage){cities.push({id:"c0",name:S.city,mode:"normal",key:KEY,t:Date.now()});writeList(cities)}
  // bản Sandbox cũ (một bản lưu duy nhất) -> đưa vào danh sách
  try{if(localStorage.getItem(SBDEF)&&!cities.some(function(c){return c.key===SBDEF})){cities.push({id:"sb0",name:"Tự do",mode:"sandbox",key:SBDEF,t:Date.now()-1});writeList(cities)}}catch(e){}
  function modeName(m){return m==="sandbox"?"🧪 Tự do":"🏗️ Thường"}
  function coinsOf(key){try{var d=JSON.parse(localStorage.getItem(key));return d&&typeof d.coins==="number"?d.coins:0}catch(e){return 0}}
  function sub(){$("splashSub").textContent=cities.length?"Bạn có "+cities.length+" thành phố đã lưu":"Xây dựng thành phố của riêng bạn"}
  function closeMenu(){
    dlg.hidden=true;
    document.body.classList.remove("splash-on");
    if(!wantFX)setFX(false,true);
    sp.classList.add("out");
    setTimeout(function(){sp.hidden=true},350);
  }
  function setMode(m){
    mode=m;
    Array.prototype.forEach.call(dlg.querySelectorAll(".mode"),function(b){
      var on=b.getAttribute("data-mode")===m;b.classList.toggle("on",on);b.setAttribute("aria-checked",on);
    });
  }
  // Sandbox chạy ở trang #sandbox (sandbox.js): truyền khóa lưu + tên thành phố rồi tải lại; chế độ Thường vào thẳng game
  function launch(c){
    if(c.mode==="sandbox"){
      if(window.tpxSandbox){window.tpxSandbox.enter(c.key,c.name);return}
      say("Không tìm thấy chế độ Tự do (sandbox.js chưa được tải).");
      return;
    }
    closeMenu();
  }
  function enter(c){
    try{localStorage.setItem(LAST,c.id)}catch(e){}
    c.t=Date.now();writeList(cities);
    if(c.mode==="sandbox"){launch(c);return}
    KEY=c.key;S=load();if(!S.city)S.city=c.name;S.mode="normal";sel=null;
    render();say("Chào mừng đến với thành phố "+c.name+"!");
    launch(c);
  }
  function renderSaves(){
    var box=$("saves"),list=$("saveList");list.innerHTML="";
    box.hidden=!cities.length;
    cities.slice().sort(function(a,b){return b.t-a.t}).forEach(function(c){
      var row=document.createElement("div");row.className="save-row";
      var go=document.createElement("button");go.type="button";go.className="save-go";
      var nm=document.createElement("b");nm.textContent=c.name;
      var inf=document.createElement("small");
      inf.textContent=modeName(c.mode)+(c.mode==="sandbox"?" · Tự do":" · "+fmt(coinsOf(c.key))+" xu");
      go.appendChild(nm);go.appendChild(inf);go.onclick=function(){enter(c)};
      var del=document.createElement("button");del.type="button";del.className="save-del";del.textContent="🗑";
      del.setAttribute("aria-label","Xóa thành phố "+c.name);
      var arm=false;
      del.onclick=function(){
        if(!arm){arm=true;del.classList.add("arm");del.textContent="Xóa?";setTimeout(function(){arm=false;del.classList.remove("arm");del.textContent="🗑"},3000);return}
        try{localStorage.removeItem(c.key)}catch(e){}
        if(c.mode!=="sandbox"&&c.key===KEY){S=fresh();render()} // tránh việc tự lưu ghi đè lại dữ liệu vừa xóa
        cities=cities.filter(function(x){return x!==c});writeList(cities);sub();renderSaves();
      };
      row.appendChild(go);row.appendChild(del);list.appendChild(row);
    });
  }
  function openMenu(){
    renderSaves();$("nameErr").textContent="";$("cityName").value="";setMode("normal");
    dlg.hidden=false;
    setTimeout(function(){(cities.length?dlg.querySelector(".save-go"):$("cityName")).focus()},50);
  }
  function create(){
    var n=$("cityName").value.replace(/\s+/g," ").trim();
    if(!n){$("nameErr").textContent="Bạn chưa nhập tên thành phố.";return}
    var id="c"+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
    var c={id:id,name:n,mode:mode,key:(mode==="sandbox"?"thanh-pho-xu-sandbox-":"thanh-pho-xu-")+id,t:Date.now()};
    cities.push(c);writeList(cities);
    try{localStorage.setItem(LAST,id)}catch(e){}
    if(mode==="sandbox"){launch(c);return} // bản lưu Sandbox do sandbox.js tạo khi tải lại với #sandbox
    KEY=c.key;S=fresh();S.city=n;S.mode=mode;sel=null;save();
    render();say("Chào mừng đến với thành phố "+n+"!");
    launch(c);
  }
  Array.prototype.forEach.call(dlg.querySelectorAll(".mode"),function(b){b.onclick=function(){setMode(b.getAttribute("data-mode"))}});
  $("startBtn").onclick=create;
  $("cityName").onkeydown=function(e){if(e.key==="Enter")create()};
  $("backBtn").onclick=function(){dlg.hidden=true;pb.focus()};
  pb.onclick=sandboxPage?closeMenu:openMenu; // trang #sandbox: sandbox.js gọi playBtn.onclick() để vào thẳng game
  sub();
  setTimeout(function(){pb.focus()},50);
})();
