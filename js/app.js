(function(){
"use strict";

/* ---------- 1. Iconos pixel-art de 8 bits ---------- */
var ICONS={
  spool:["..kkkkkk..",".kooooook.","kooooooook","kookkkkook","kokwwwwkok","kokwwwwkok","kookkkkook","kooooooook",".kooooook.","..kkkkkk.."],
  mascot:[".kkkkkkkkkkkkkk.",".kggggggggggggk.",".kgkkggggggkkgk.",".kggggggggLgggk.",".kkkkkkkkkkkkkk.",".kttttttttttttk.",".ktkkkkkkkkkktk.",".kttttkookttttk.",".ktttttkktttttk.",".kttttttttttttk.",".ktttttooottttk.",".ktttttooottttk.",".kyyyyyyyyyyyyk.",".kkkkkkkkkkkkkk.",".kk..........kk.","................"],
  bulb:["..kkkk..",".kyyyyk.","kyywyyyk","kyyyyyyk",".kyyyyk.","..kggk..","..kggk..","...kk..."],
  printer:["kkkkkkkk","kttttttk","kttkkttk","kttttttk","kttoottk","kggggggk","kkkkkkkk","kk....kk"],
  chest:[".kkkkkk.","kooooook","kooooook","kkkyykkk","kooyyook","kooooook","kooooook","kkkkkkkk"],
  layers:["kkkkkkkk","kttttttk","kkkkkkkk","kooooook","kkkkkkkk","kyyyyyyk","kkkkkkkk"],
  pencil:["......kk",".....kok","....kook","...kook.","..kook..",".kyok...","kwyk....","kk......"],
  trophy:["..kkkkkk..","kkkyyywkkk","k.kyyyyk.k","k.kyyyyk.k","kkkyyyykkk","...kyyk...","....kk....","...kyyk...","..kkkkkk..","..kooook..","..kkkkkk.."],
  medkit:["...kkk...","..k...k..","kkkkkkkkk","kwwwrwwwk","kwwrrrwwk","kwwwrwwwk","kwwwwwwwk","kkkkkkkkk"],
  warn:["....k....","...kyk...","...kyk...","..kykyk..","..kykyk..",".kyyyyyk.",".kyykyyk.","kkkkkkkkk"],
  star:["....k....","...kyk...","kkkyyykkk",".kyyyyyk.","..kyyyk..","..kyyyk..",".kyykyyk.",".kk...kk."],
  calc:["kkkkkkkk","kttttttk","kkkkkkkk","kwkwkook","kkkkkkkk","kwkwkook","kkkkkkkk"],
  leaf:["....kkkk","..kknnnk",".knnnnnk","knnnknnk","knnknnk.","knknnk..","kknkk...","k......."],
  column:["...kk...",".kkwwkk.","kwwwwwwk","kkkkkkkk","kg.gg.gk","kg.gg.gk","kg.gg.gk","kkkkkkkk"],
  chip:["..k..k..",".kkkkkk.","kkttttkk",".ktootk.",".ktootk.","kkttttkk",".kkkkkk.","..k..k.."],
  heart:[".kk..kk.","krrkkrrk","kwrrrrrk","krrrrrrk",".krrrrk.","..krrk..","...kk..."],
  apple:["....k...","...knn..",".kkkkkk.","krwrrrrk","krrrrrrk","krrrrrrk",".krrrrk.","..kkkk.."],
  shield:["kkkkkkkk","knnnnnnk","knnnnnwk","knnnnwnk","knwnwnnk",".knwnnk.","..knnk..","...kk..."],
  book:["kkkkkkkk","kwwwwwwk","kokkkkwk","kwwwwwwk","kokkkkwk","kwwwwwwk","kokkkkwk","kkkkkkkk"],
  nozzle:["kkkkkkkkkk","kggggggggk","kgkkggkkgk","kggggggggk","kkkkkkkkkk","...kggk...","...kggk...","....kk....","....oo....","...oooo..."],
  bed:["...oooo...","...oooo...","kkkkkkkkkk","kyyyyyyyyk","kkkkkkkkkk","r.r.r.r.r."],
  ams:["kkkkkkkkk","koktkyknk","koktkyknk","koktkyknk","kkkkkkkkk","kgggggggk","kkkkkkkkk"],
  camera:["..kkk....","kkkkkkkkk","kggkkkggk","kggktkggk","kggkkkggk","kgggggggk","kkkkkkkkk"],
  purge:["..o..o...","....o..o.",".o.......","k.......k","k..o.o..k","k.ooooo.k","kgggggggk","kkkkkkkkk"],
  target:["....k....","..kkkkk..",".k..k..k.",".k.....k.","kkk.o.kkk",".k.....k.",".k..k..k.","..kkkkk..","....k...."],
  thermo:["..kk..",".kwwk.",".kwwk.",".krrk.",".krrk.",".krrk.","krrrrk","krrrrk",".kkkk."],
  drop:["...k...","..ktk..",".ktttk.","ktttttk","ktwtttk","ktttttk",".kkkkk."],
  bag:["kkkkkkkk","kttttttk","kkkkkkkk","kwwwwwwk","kwwoowwk","kwowwowk","kwwoowwk","kkkkkkkk"],
  wifi:[".ttttttt.","t.......t","..ttttt..",".t.....t.","...ttt...",".........","....o...."],
  sd:["..kkkkk",".kyyyyk","kgggggk","kgggggk","kgwwwgk","kgggggk","kgggggk","kkkkkkk"],
  cube:["...kkk...",".kkwwwkk.","kwwwwwwwk","kokwwwktk","kookkktk k","kooookttk",".kookktk.","...kkk..."]
};
ICONS.extruder=[
  "......kook......",
  "......kook......",
  "..kkkkkkkkkkkk..",
  "..klllllllllmk..",
  "..kllwwlllllmk..",
  "..klldddddllmk..",
  "..kldmmmmmdlmk..",
  "..kldmkkkmdlmk..",
  "..kldmmmmmdlmk..",
  "..klldddddllmk..",
  "..kmmmmmmmmmmk..",
  "..kkkkkkkkkkkk..",
  ".....khhhhk.....",
  ".....kbbbBk.....",
  "......kbBk......",
  ".......oo......."];
ICONS.cube=["...kkk...",".kkwwwkk.","kwwwwwwwk","kkkwwwkkk","kookkkttk","kooookttk",".kookttk.","...kkk..."];

/* Pixel art de 16 bits con paleta fija (objetos reales) */
function pxRects(rows,pal,cls){
  var s="";rows.forEach(function(row,y){var x=0;while(x<row.length){var c=row.charAt(x);if(c==="."){x++;continue;}var n=1;while(row.charAt(x+n)===c)n++;
    s+='<rect x="'+x+'" y="'+y+'" width="'+n+'" height="1" fill="'+(pal[c]||"#f0f")+'"'+(cls&&cls[c]?' class="'+cls[c]+'"':"")+'/>';x+=n;}});return s;}
var PAL16={k:"#15161a",L:"#f4f5f7",l:"#d9dce0",s:"#a9aeb5",S:"#6e747c",f:"#3a3e46",o:"#e2672e",O:"#f39a62",r:"#d8432f",R:"#9e2a1d",b:"#e3b552",B:"#9a6f1e",w:"#ffffff",g:"#7ddc5a",
  q:"#2c2f35",d:"#3d4149",i:"#1c1e23",I:"#25282e",m:"#8a9099",v:"#fff2c4",c:"#b9dcf2",P:"#c49a52",Q:"#8b6b33",t:"#1d7386",T:"#4bb0c3",W:"#c9c7c0",e:"#e2ad1f",E:"#b88a10",z:"#0d0e10",p:"#9be15d",N:"#7ddc5a"};
var EXTRUDER16=(function(){var inner=["LLLLLLLLLLls","LlllllllllsS","LllSSSSSllsS","LlSffffffSsS","LlSfSkkSfSsS","LlSfkwwkfSsS","LlSfSkkSfSsS","LlSffffffSsS","LllSSSSSllsS","LllllgllllsS","SsssssssssSS"];
  var r=["........kook........","........kOok........","...kkkkkkkkkkkkkk..."];inner.forEach(function(x){r.push("...k"+x+"k....".slice(0,4));});
  r=r.map(function(x){return x.length<20?x+".".repeat(20-x.length):x.slice(0,20);});
  r.push("...kkkkkkkkkkkkkk...",".....kRrrrrrrRk.....",".....kRrrrrrrRk.....",".......kbbbBk.......","........kbBk........",".........oO.........");return r;})();
function extruderSVG(){return '<svg viewBox="0 0 20 20" shape-rendering="crispEdges" aria-hidden="true" focusable="false">'+pxRects(EXTRUDER16,PAL16)+'</svg>';}
function p1sAmsSVG(){
  var sp=function(a,b,c){return "k"+a+b+b+c+"k";};
  var spoolRow=".kc"+sp("O","o","o")+"c"+sp("T","t","t")+"c"+sp("w","w","W")+"c"+sp("e","e","E")+"cccck.";
  var led=".kq"+"dddd"+"N"+"q"+"dddd"+"N"+"q"+"dddd"+"N"+"q"+"dddd"+"N"+"qqqqk.";
  var inner=function(mid){return ".kqk"+mid+"kqk.";},rods="im"+"i".repeat(20)+"mi";
  var rows=["..kkkkkkkkkkkkkkkkkkkkkkkkkkkk..",".k"+"c".repeat(28)+"k.",spoolRow,spoolRow,spoolRow,".k"+"q".repeat(28)+"k.",led,".k"+"q".repeat(28)+"k.","..kkkkkkkkkkkkkkkkkkkkkkkkkkkk..",
    ".kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk.",".k"+"d".repeat(28)+"k.",".kqk"+"k".repeat(24)+"kqk.",inner("v".repeat(24)),inner("i".repeat(24)),inner("m".repeat(24))];
  for(var y=15;y<28;y++)rows.push(inner(rods));
  rows.push(inner("im"+"Q"+"P".repeat(18)+"Q"+"mi"),inner("im"+"S".repeat(20)+"mi"),inner(rods),inner(rods),".kqk"+"k".repeat(24)+"kqk.",".k"+"q".repeat(28)+"k.",
    ".kq"+"zppppz"+"q"+"ss"+"q".repeat(18)+"k.",".kq"+"zzzzzz"+"q".repeat(21)+"k.",".kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk.","..kk"+".".repeat(24)+"kk..");
  rows=rows.map(function(x){return x.length<32?x+".".repeat(32-x.length):x.slice(0,32);});
  var head=pxRects(["kkkkkk","kLllsk","klkklk","kLllsk","kkkkkk",".kRrk.","..bb.."],PAL16);
  var obj='<g class="pm-obj"><rect x="13" y="22" width="6" height="6" fill="#e2672e"/><rect x="13" y="22" width="1" height="6" fill="#f39a62"/><rect x="18" y="22" width="1" height="6" fill="#b04a1c"/></g>';
  var glass='<g fill="#ffffff" opacity=".10"><rect x="20" y="15" width="1" height="1"/><rect x="21" y="16" width="1" height="1"/><rect x="22" y="17" width="1" height="1"/><rect x="23" y="18" width="1" height="1"/><rect x="24" y="16" width="1" height="1"/><rect x="25" y="17" width="1" height="1"/></g>';
  return '<svg viewBox="0 0 32 38" shape-rendering="crispEdges" aria-hidden="true" focusable="false">'+pxRects(rows,PAL16,{N:"led"})+obj+'<g class="pm-head"><g transform="translate(8 12)">'+head+'</g></g>'+glass+'</svg>';
}
/*ICON16-INI*/
var ICP={"k":"#1d1f24","1":"#f6a36d","2":"#e2672e","3":"#a8461b","4":"#ffe08a","5":"#f2c230","6":"#b88a10","7":"#9fdcec","8":"#2c9cbc","9":"#1d6680","a":"#a6e98a","b":"#4fbf3c","c":"#2e7d25","d":"#f39a8b","e":"#d8432f","f":"#8e2418","g":"#ffffff","h":"#d9dce0","i":"#9aa0a8","j":"#6e747c","m":"#454a53","n":"#24272d","p":"#e8b56c","q":"#b07a35","r":"#6e4a1c","s":"#cfa6f0","t":"#8e4bb5","u":"#5a2b7a"};
var ICON16={"bulb":[".......kk.......",".....kk44kk.....","....k445544k....","...k45g55554k...","..k45g4555554k..","..k55g5555556k..","..k5545555556k..","..k5556556556k..","..k6554664556k..","...k65566556k...","....k554456k....","....kggggggk....","....kjjjjjjk....",".....kggggk.....","......kkkk......","................"],
"printer":[".kkkkkkkkkkkkkk.","kjjjjjjjjjjjjjjk","kmmmmmmmmmmmmmnk","kmm777gggg777mnk","kmmiiihhhhiiimnk","kmm777hhhh777mnk","kmm7777nn7777mnk","kmm7777777777mnk","kmm7771111777mnk","kmm7772222777mnk","kmmnnnnnnnnnnmnk","kggggggggggggggk","khhbbbbhhhhjjhik","khhbbbbhhhhgghik","kiiggggiiiiiiiik",".kkkkkkkkkkkkkk."],
"chest":["................","...k........k...","..k6kkkkkkkk6k..","..k6pppppppp6k..",".kp6qqqqqqqq6pk.","kpq6qqqqqqqq6qpk","krr6rr4444rr6rrk","kpp6pp5555pp6ppk","kqq6qq5nn5qq6qrk","kqq6qq5445qq6qrk","kqq6qqppppqq6qrk","kqq6qqqqqqqq6qrk","kqq6qqqqqqqq6qrk","krr6rrrrrrrr6rrk","kppppppppppppppk",".kkkkkkkkkkkkkk."],
"layers":["................",".kkkkkkkkkkkkkk.","k7gg77777777777k","k87788888888889k","k99999999999999k",".kkkkkkkkkkkkkk.","k1gg11111111111k","k21122222222223k","k33333333333333k",".kkkkkkkkkkkkkk.","k4gg44444444444k","k54455555555556k","k66666666666666k",".kkkkkkkkkkkkkk.","................","................"],
"pencil":[".............kk.","............kddk","...........kdefk","..........kgefk.",".........kghfk..","........k4hik...",".......k45ik....","......k456k.....",".....k456k......","....k456k.......","...kp56k........","..kpp6k.........",".knppk..........",".knpk...........",".knk............","..k............."],
"trophy":["....kkkkkkkk....","..kk44444444kk..",".k5k5g555556k5k.",".k5k54g55556k5k.","..k555g555555k..","..k5554555555k..","...k65555556k...","....k655556k....",".....k6556k.....","......k66k......","......k66k......","....kkk66kkk....","...kppppppppk...","...kqq5555qrk...","...krrpppprrk...","....kkkkkkkk...."],
"book":["..kkkkkkkkkkkk..",".kffddddddddddk.",".kffeeeeeeeeefk.",".kffeeeeeeeeefk.",".kffeeggggggefk.",".kffeegiiiigefk.",".kffeeggggggefk.",".kffeeddddddefk.",".kffeeeeeeeeefk.",".kffeeeeeeeeefk.",".kffeeeeeeeeefk.",".kffeeeeeeeeefk.",".kffeeeeeeeeefk.",".kffggggggggggk.","..kkhhhhhhhhhhk.","....kkkkkkkkkk.."],
"apple":[".......k........","......krkkkk....","......krkbbbk...","......krkbbk....","....kkdrkdkk....","...kddeddeddk...","..kdegeeeeeedk..","..kegdeeeeeefk..","..kegeeeeeeefk..","..kedeeeeeeefk..","..keeeeeeeeefk..","..keeeeeeeeefk..","..kfeeeeeeeefk..","...kffeeeeffk...","....kkffffkk....","......kkkk......"],
"chip":["....kk.kk.kk....","...kiikiikiik...","...kiikiikiik...",".kkjjjjjjjjjjkk.","kiimmmmmmmmmmiik","kiimm777777mmiik",".kkmm8gg888mnkk.","kiimm877888mmiik","kiimm888888mmiik",".kkmm888888mnkk.","kiimm888888mmiik","kiimmjjjjjjmmiik",".kknmmnmmnmmnkk.","...kiikiikiik...","...kiikiikiik...","....kk.kk.kk...."],
"leaf":["................",".............k..","...kkkk.....kck.","..kaaaakk..kck..","..kbbbbaakkck...","..kbbbbbback....","..kcbbbbbcak....","...kbbbbcabak...","...kcbbcabbck...","....kbcabbbbak..","....kcabbbbbck..","...kckkccbbbck..","..kck..kkcccck..",".krk.....kkkk...","krk.............",".k.............."],
"column":["......kkkk......","....kkggggkk....","...kgghhhhggk...",".kkghhhhhhhhgkk.","kgghhhhhhhhhhggk","kiiiiiiiiiiiiiik",".kggkkkggkkkggk.",".khik.khik.khik.",".khik.khik.khik.",".khik.khik.khik.",".khik.khik.khik.",".khikkkhikkkhik.","kghhggghhggghhgk","khhhhhhhhhhhhhik","kiiiiiiiiiiiiiik",".kkkkkkkkkkkkkk."],
"calc":["..kkkkkkkkkkkk..",".kjjjjjjjjjjjjk.",".kmmmmmmmmmmmnk.",".kmmaaaaaaaamnk.",".kmmaaaacccamnk.",".kmmaaaaaaaamnk.",".kmmjjjjjjjjmnk.",".kmmggmggmggmnk.",".kmmhhmhhmhhmnk.",".kmmjjmjjmjjmnk.",".kmmggmggmggmnk.",".kmmhhmhhmhhmnk.",".kmmjjmjjmjjmnk.",".kmmggmggm11mnk.",".knnjjnjjnjjnnk.","..kkkkkkkkkkkk.."],
"heart":["................","...kkkk..kkkk...","..kdgddkkddddk..",".kdgdeeddeeeedk.",".kegeeeeeeeeefk.","kdedeeeeeeeeeedk","keeeeeeeeeeeeefk","kfeeeeeeeeeeeefk",".kfeeeeeeeeeefk.","..kfeeeeeeeefk..","...kfeeeeeefk...","....kfeeeefk....",".....kfeefk.....","......kffk......",".......kk.......","................"],
"shield":["..kkkkkkkkkkkk..",".k777777777777k.",".k888888888889k.",".k888888888889k.",".k888888888889k.",".k888888888g89k.",".k88888888g789k.",".k8888888g7889k.",".k98g888g78889k.","..k97g8g78889k..","...k97g78889k...","....k978889k....",".....k9889k.....","......k99k......",".......kk.......","................"],
"warn":["................",".......kk.......","......k44k......","......k56k......",".....k4554k.....",".....k5nn6k.....","....k45nn54k....","...k455nn554k...","...k555nn556k...","..k4555nn5554k..","..k5555445556k..",".k45555nn55554k.",".k55555nn55556k.","k45555544555554k","k66666666666666k",".kkkkkkkkkkkkkk."],
"star":[".......k........","......k4k.......","......k6k.......",".....k454k......",".....k5g6k......",".kkkk45454kkkk..","k44445g5554444k.",".k65554555556k..","..k655555556k...","...k5555556k....","...k5555556k....","...k5566656k....","...k66kkk66k....","..k4kk...kk4k...","...k.......k....","................"],
"medkit":[".....kkkkkk.....","....kjjjjjjk....","....kmkkkkmk....",".kkkkmkkkkmkkkk.","kggggggggggggggk","khhhhhhhhhhhhhik","khhhhhhddhhhhhik","khhhhhheehhhhhik","khhhdddeedddhhik","khhheeeeeeeehhik","khhheeeeeeeehhik","khhhgggeeggghhik","khhhhhheehhhhhik","khhhhhhgghhhhhik","kiiiiiiiiiiiiiik",".kkkkkkkkkkkkkk."],
"wifi":["................","...........kkk..","..........k777k.","..........k889k.","..........k889k.","......kkk.k889k.",".....k777kk889k.",".....k889kk889k.",".....k889kk889k.",".kkk.k889kk889k.","k777kk889kk889k.","k889kk889kk889k.","k889kk889kk889k.","k889kk889kk889k.","k999kk999kk999k.",".kkk..kkk..kkk.."],
"sd":["...kkkkkkk......","..kjjjjjjjk.....","..kmmpmpmpjk....","..kmmpmpmpmjk...","..kmmpmpmpmmjk..","..kmmjmjmjmmnk..","..kmmmmmmmmmnk..","..kmmmmmmmmmnk..","..km88888888nk..","..km87777778nk..","..km88888888nk..","..km88888888nk..","..km88888888nk..","..kmjjjjjjjjnk..","..knnnnnnnnnnk..","...kkkkkkkkkk..."],
"thermo":["......kkkk......",".....kggggk.....",".....khhhikk....",".....khhhikjk...",".....kheeikk....",".....kheeikjk...",".....kheeikk....",".....kheeikjk...",".....kheeikk....",".....kdeedk.....","....kdeeeedk....","....keeeeefk....","....keeeeefk....","....kfeeeefk....",".....kffffk.....","......kkkk......"],
"drop":["................",".......kk.......","......k77k......",".....k7887k.....",".....k8889k.....","....k788887k....","...k78888887k...","...k88g88889k...","...k8g788889k...","..k78g8888887k..","..k9878888889k..","...k88888889k...","...k98888889k...","....k998899k....",".....kk99kk.....",".......kk......."],
"bag":[".......kk.......","......kmmk......",".....kmkkmk.....","....kmk..kmk....","..kkkmkkkkmkkk..",".k111m1111m111k.",".k222122221223k.",".k222222222223k.",".k222222222223k.",".k222gggggg223k.",".k222gggggg223k.",".k222gggggg223k.",".k222111111223k.",".k222222222223k.",".k333333333333k.","..kkkkkkkkkkkk.."],
"cube":["................","......kkkk......","....kk1111kk....",".kkk11gg1111kkk.","k21111111111113k","k22111111111133k","k22221111113333k","k22222211333333k","k22222223333333k","k22222223333333k","k22222223333333k",".k222222333333k.","..kk22223333kk..","....kk2233kk....","......kkkk......","................"],
"target":[".......kk.......","....kkkddkkk....","...kdddeedddk...","..kdeeeggeeedk..",".kdeeggggggeedk.",".keegggddgggefk.",".keeggdeedggefk.","kdeggdeggedggedk","kfeggeeggeeggefk",".kedggeddeggdfk.",".keegggeegggefk.",".kfedggggggdefk.","..kfeddggddefk..","...kfffddfffk...","....kkkffkkk....",".......kk......."],
"nozzle":["...kkkkkkkkkk...","..kggggggggggk..","..kiiiiiiiiiik..","..kggggggggggk..","..kiiiiiiiiiik..","..kggggggggggk..","...kddddddddk...","...kfeeeeeefk...","....kppppppk....","....krqqqqrk....",".....krqqrk.....","......krrk......",".......kk.......","......k11k......","......k33k......",".......kk......."],
"bed":["................","................","....k...k...k...","...k2k.k2k.k2k..","..k2k.k2k.k2k...","..k2k.k2k.k2k...","...k2k.k2k.k2k..","...k2k.k2k.k2k..","..k2k.k2k.k2k...",".kkkkkkkkkkkkkk.","kjjjjjjjjjjjjjjk","kmjmmjmmjmmjmmjk","kmmmmmmmmmmmmmnk","knnnnnnnnnnnnnnk","knnnnnnnnnnnnnnk",".kkkkkkkkkkkkkk."],
"ams":[".kkkkkkkkkkkkkk.","k77777777777777k","k77777777777777k","k77777777777777k","kjjjjjjjjjjjjjjk","km111777ggg444nk","km222888hhh555nk","km222888hhh555nk","km222888hhh555nk","km222888hhh555nk","km222888hhh555nk","kmjjjjjjjjjjjjnk","knnnnnnnnnnnnnnk","kjjbjjbjjbjjbjjk","knnjnnjnnjnnjnnk",".kkkkkkkkkkkkkk."],
"camera":["................","....kkkkk.......","...kjjjjjk......",".kkkmmmmnkkkkkk.","kjjjmmmmmjjjjjjk","kmmmmmmmmmmm55nk","kmmmmmmnnnmmjjnk","kmmmmmn777nmmmnk","kmmmmn7g887nmmnk","kmmmmn87888nmmnk","kmmmmn88888nmmnk","kmmmmjn888njmmnk","kmmmmmjnnnjmmmnk","knnnnnnjjjnnnnnk",".kkkkkkkkkkkkkk.","................"],
"purge":[".......kk.......","......keek......","......kkek......",".....k4444k.....",".....k5556k.....",".....k5556k.....","....kk5556kk....","...k77777777k...","...k88888889k...","...k88888889k...","..kk88888889kk..",".k111111111111k.",".k222222222223k.",".k222222222223k.",".k333333333333k.","..kkkkkkkkkkkk.."],
"spool":["......kkkk......","....kkjjjjkk....","...kjjmmmmjjk...","..kjm111111mjk..",".kjm12222221mjk.",".km1222222221nk.","kjm222gggg222mjk","kmm222hnnh222mnk","kmm222hnnh222mnk","knm222hggh222mnk",".km2221111222nk.",".knj22222222jnk.","..knj222222jnk..","...knjjjjjjnk...","....kknnnnkk....","......kkkk......"],
"hotend":[".......kk.......",".....kk22kk.....","..kkkmmmmmmkkk..",".khhiiiiiiiiiik.","..kkkkjjjjkkkk..",".khhiiiiiiiiiik.","..kkkkjjjjkkkk..",".khhiiiiiiiiiik.","..kkkkjjjjkkkk..","...kkkkmmkkkk...",".kkggggggggggk..","keehhnhhheeeik..",".kkiighhhgggik..","...kkppppppkk...",".....kkqqkk.....",".......kk......."]};
/*ICON16-FIN*/
function px(name){
  if(name==="extruder") return extruderSVG();
  if(name==="p1sams") return p1sAmsSVG();
  if(ICON16[name]) return '<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true" focusable="false" class="i16">'+pxRects(ICON16[name],ICP)+'</svg>';
  var m=ICONS[name]; if(!m) return "";
  var h=m.length,w=0,s="";
  m.forEach(function(r){if(r.length>w)w=r.length;});
  m.forEach(function(row,y){
    var x=0;
    while(x<row.length){
      var c=row.charAt(x);
      if(c==="."||c===" "){x++;continue;}
      var n=1; while(row.charAt(x+n)===c) n++;
      s+='<rect x="'+x+'" y="'+y+'" width="'+n+'" height="1" class="c-'+c+(c==="L"?" led":"")+'"/>';
      x+=n;
    }
  });
  return '<svg viewBox="0 0 '+w+' '+h+'" shape-rendering="crispEdges" aria-hidden="true" focusable="false">'+s+'</svg>';
}
/* Favicon: el mismo extrusor de 16 bits con colores fijos */
function setFavicon(){
  var l=document.querySelector('link[rel="icon"]');if(l&&!/favicon\.svg/.test(l.getAttribute("href")||""))l.setAttribute("href","img/favicon.svg");
}
function paintIcons(root){
  (root||document).querySelectorAll("[data-px]").forEach(function(el){ if(!el.firstChild) el.innerHTML=px(el.getAttribute("data-px")); });
}

/* ---------- 2. Primitivas SVG para las animaciones ---------- */
function R(x,y,w,h,c,rx){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"'+(rx?' rx="'+rx+'"':'')+' class="'+c+'"/>';}
function C(x,y,r,c){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" class="'+c+'"/>';}
function E(x,y,rx,ry,c){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" class="'+c+'"/>';}
function P(p,c){return '<polygon points="'+p+'" class="'+c+'"/>';}
function L(a,b,c2,d,c){return '<line x1="'+a+'" y1="'+b+'" x2="'+c2+'" y2="'+d+'" class="'+c+'"/>';}
function T(x,y,t,c,s,anchor){return '<text x="'+x+'" y="'+y+'" class="'+c+'" font-size="'+(s||10)+'" text-anchor="'+(anchor||"middle")+'">'+t+'</text>';}
function PA(d,c){return '<path d="'+d+'" class="'+c+'"/>';}
function G(a,inner){return '<g '+a+'>'+inner+'</g>';}
function f1(n){return Math.round(n*10)/10;}
function star(cx,cy,Ro,ri,c){var p=[];for(var i=0;i<10;i++){var r=i%2?ri:Ro,a=-Math.PI/2+i*Math.PI/5;p.push(f1(cx+r*Math.cos(a))+","+f1(cy+r*Math.sin(a)));}return P(p.join(" "),c);}
function rpoly(pts,d,c){
  var n=pts.length,s="";
  for(var i=0;i<n;i++){
    var p=pts[i],a=pts[(i+n-1)%n],b=pts[(i+1)%n];
    var tw=function(q){var dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);return f1(p[0]+dx/l*d)+" "+f1(p[1]+dy/l*d);};
    s+=(i?"L":"M")+tw(a)+" Q"+p[0]+" "+p[1]+" "+tw(b)+" ";
  }
  return PA(s+"Z",c);
}
var GRID=(function(){var g="";for(var x=20;x<260;x+=20)g+=L(x,0,x,102,"gl");for(var y=20;y<102;y+=20)g+=L(0,y,260,y,"gl");return g;})();

/* ---------- 3. Definición de las animaciones (4 fotogramas) ---------- */
var A={};
(function(){ // 01 Regla
  var base=R(20,52,200,40,"sol"),dim=T(120,40,"100 × 20 × 3 mm","dt"),tk="",nm="";
  for(var i=0;i<=10;i++){var x=20+i*20;tk+=R(Math.min(Math.max(x-1.5,21),216),53,3,i%5?11:18,"sec");nm+=T(Math.min(Math.max(x,27),213),86,i,"emb",10);}
  A.p01={l:["Prisma base","Marcas cada 10 mm","Numeración en relieve","Agrupar y exportar"],
    f:[base+dim,base+dim+tk,base+dim+tk+nm,base+tk+nm+R(14,46,212,52,"sel")+T(120,116,"Ctrl + G","dt")]};
})();
(function(){ // 02 Moneda
  var b=C(120,62,46,"sol"),rim=C(120,62,46,"sol")+C(120,62,39,"lite"),d=T(120,124,"Ø 35 × 3 mm","dt");
  var book=P("98,58 118,52 118,76 98,82","bgc")+P("142,58 122,52 122,76 142,82","bgc")+L(120,52,120,78,"ln");
  var tx=T(120,100,"BIBLIOCOIN","emb",8)+T(120,46,"1","emb",11);
  A.p02={l:["Disco Ø 35 × 3 mm","Borde en relieve","Libro abierto en relieve","Valor y nombre: Bibliocoin"],f:[b+d,rim+d,rim+book+d,rim+book+tx]};
})();
(function(){ // 03 Identificador
  var pl=R(40,40,160,66,"sol",12),d=T(120,28,"60 × 25 × 4 mm","dt"),h=C(66,73,8,"hol"),n=T(140,81,"ALEX","emb",22);
  A.p03={l:["Placa de esquinas redondeadas","Cilindro hueco Ø 6 mm","Nombre en relieve","Agrupar: perforación"],
    f:[pl+d,pl+d+h,pl+d+h+n,pl+C(66,73,8,"bgc")+n+T(120,124,"el hueco atraviesa la placa","dt")]};
})();
(function(){ // 04 Dado
  var cube=P("120,22 165,44 120,66 75,44","lite")+P("75,44 120,66 120,114 75,92","sol")+P("120,66 165,44 165,92 120,114","solD"),d=T(204,124,"25 mm","dt");
  var wp=P("120,66 165,44 165,92 120,114","wp")+T(143,86,"W","emb",16);
  var dots=E(120,44,6,3.2,"dotc")+E(88.5,65,3.4,4.6,"dotc")+E(106.5,93,3.4,4.6,"dotc")+E(131,72.5,3.4,4.6,"dotc")+E(142.5,79,3.4,4.6,"dotc")+E(154,85.5,3.4,4.6,"dotc");
  var al=L(120,8,120,126,"dl")+L(52,44,188,44,"dl")+T(204,32,"L","emb",14);
  A.p04={l:["Cubo de 25 mm","Plano de trabajo (W)","Valores en cada cara","Alinear (L) y agrupar"],f:[cube+d,cube+wp+d,cube+dots+d,cube+dots+al]};
})();
(function(){ // 05 Pirámide
  var py=P("40,112 200,112 120,30","sol"),d=T(120,126,"50 × 50 × 35 mm","dt"),ho=R(120,24,88,92,"hol");
  var ch=R(124,82,26,14,"sec")+L(150,89,162,83,"secl");
  var fin=P("40,112 120,112 120,30","sol")+P("120,30 120,112 200,112","lite")+R(124,82,26,14,"bgc")+L(150,89,162,83,"ln");
  A.p05={l:["Pirámide 50 × 50 × 35 mm","Hueco sobre un cuarto","Cámara y corredor","Sección resultante"],f:[py+d,py+ho+d,py+ho+ch,fin+d]};
})();
(function(){ // 06 Soporte inclinado
  var b=R(30,100,180,10,"sol"),d=T(130,126,"base 60 × 50 × 4 mm","dt"),gh=R(56,12,10,88,"ghost");
  var rest=G('transform="rotate(25 56 100)"',R(56,12,10,90,"sol"));
  var arc=PA("M86 100 A30 30 0 0 0 68.7 72.8","ln")+T(102,86,"65°","emb",12);
  var lip=R(30,85,8,15,"sol"),dev=G('transform="rotate(25 42 99)"',R(42,14,7,84,"ghost"));
  A.p06={l:["Base 60 × 50 × 4 mm","Respaldo vertical","Rotación: 65° sobre la base","Pestaña frontal de 5 mm"],f:[b+d,b+gh+d,b+gh+rest+arc,b+rest+lip+dev+arc]};
})();
(function(){ // 07 Sello
  var base=R(30,92,90,16,"sol"),hd=R(62,50,26,42,"sec"),uc=C(182,66,40,"sol"),cap=T(75,126,"alzado","dt")+T(182,126,"cara inferior","dt");
  var tx=T(182,74,"ABC","emb",22),mir=G('transform="translate(364 0) scale(-1 1)"',T(182,74,"ABC","emb",22));
  A.p07={l:["Base cilíndrica Ø 30 mm","Mango superior","Texto bajo la base","Simetría (M): texto en espejo"],f:[base+uc+cap,base+hd+uc+cap,base+hd+uc+tx+cap,base+hd+uc+mir+cap]};
})();
(function(){ // 08 Braille
  var pl=R(60,22,120,90,"sol"),d=T(120,126,"40 × 30 × 3 mm","dt"),g="";
  for(var x=66;x<180;x+=6)g+=L(x,22,x,112,"gf");for(var y=28;y<112;y+=6)g+=L(60,y,180,y,"gf");
  var pos=[[105,42],[135,42],[105,67],[135,67],[105,92],[135,92]];
  var dot=function(p){return C(p[0],p[1],7,"dotS");};
  A.p08={l:["Placa 40 × 30 × 3 mm","Rejilla de ajuste 0,5 mm","Primer punto Ø 1,5 mm","Duplicar: matriz 2 × 3"],
    f:[pl+d,pl+g+d,pl+g+dot(pos[0])+d,pl+pos.map(dot).join("")+T(211,70,"Ctrl+D","dt",9)+d]};
})();
(function(){ // 09 Molécula H2O
  var O=[120,50],HL=[75.7,84.3],HR=[164.3,84.3];
  var bond=function(h){return L(O[0],O[1],h[0],h[1],"bond");};
  var o=function(c){return C(O[0],O[1],26,c);},hl=function(c){return C(HL[0],HL[1],15.6,c);},hr=function(c){return C(HR[0],HR[1],15.6,c);};
  var arc=PA("M93.1 70.8 A34 34 0 0 0 146.9 70.8","ln")+T(120,104,"104,5°","emb",11);
  A.p09={l:["Oxígeno: esfera Ø 20 mm","Enlace girado 52,25°","Simetría: ángulo de 104,5°","Código de colores CPK"],
    f:[o("sol")+T(120,55,"O","emb",14)+T(120,104,"Ø 20 mm","dt"),
       bond(HL)+o("sol")+hl("sol"),
       bond(HL)+bond(HR)+o("sol")+hl("sol")+hr("sol")+arc,
       bond(HL)+bond(HR)+o("oxy")+hl("hyd")+hr("hyd")+arc+T(120,124,"O rojo · H blanco","dt")]};
})();
(function(){ // 10 Remezcla
  var doc=R(16,18,30,38,"wht")+T(31,42,"STL","dt",9),base=R(50,96,140,14,"sol"),d=T(120,126,"base Ø 50 × 4 mm","dt");
  A.p10={l:["Importar modelo .STL","Base circular Ø 50 × 4 mm","Centrar y apoyar (L, D)","Fusionar y etiquetar"],
    f:[doc+star(120,58,34,14,"ext"),doc+star(120,40,34,14,"ext")+base+d,star(120,69,34,14,"ext")+base+L(120,8,120,96,"dl")+d,star(120,69,34,14,"sol")+base+T(120,107,"3.º B · G2","embw",9)+d]};
})();
(function(){ // Reto 01 Adaptador
  var tri=rpoly([[120,24],[168,106],[72,106]],14,"sol"),d=T(120,124,"sección · 22 mm de lado","dt"),h=C(120,79,11,"hol");
  var al=L(120,12,120,118,"dl")+L(56,79,184,79,"dl")+T(204,40,"L","emb",14);
  var sm=G('transform="translate(20 22) scale(.6)"',tri+C(120,79,11,"bgc"));
  var side=R(134,44,96,44,"sol",8)+L(134,58,230,58,"dlk")+L(134,74,230,74,"dlk")+T(182,104,"longitud 45 mm","dt");
  A.r1={l:["Perfil triangular redondeado","Cilindro hueco Ø 8,2 mm","Centrado con Alinear (L)","Canal pasante: sección y alzado"],f:[tri+d,tri+h+d,tri+h+al,sm+side]};
})();
(function(){ // Reto 02 Volcán
  var base=R(30,100,180,12,"sec"),cone=P("50,100 104,32 136,32 190,100","sol"),d=T(120,126,"base 90 × 90 mm · altura 55 mm","dt");
  var cr=P("106,32 134,32 125,48 115,48","hol")+R(116,48,8,40,"hol")+E(120,90,18,7,"hol");
  var fin=base+P("50,100 104,32 120,32 120,100","sol")+P("120,32 136,32 190,100 120,100","lite")+P("120,32 134,32 125,48 120,48","mag")+R(120,48,4,40,"mag")+PA("M120 83 A18 7 0 0 1 120 97 Z","mag")+L(120,18,120,114,"dl")+T(162,22,"corte a 90°","dt");
  A.r2={l:["Base 90 × 90 mm","Relieve de 55 mm","Cráter, chimenea y cámara","Corte transversal a 90°"],f:[base+d,base+cone+d,base+cone+cr+d,fin+d]};
})();
(function(){ // Reto 03 Reloj de sol
  var cx=120,cy=70,disc=C(cx,cy,54,"sol"),phi=37*Math.PI/180,mk="",nb="";
  for(var h=-6;h<=6;h++){
    var th=Math.abs(h)===6?Math.PI/2:Math.atan(Math.sin(phi)*Math.tan(Math.abs(h)*15*Math.PI/180));
    var sx=Math.sign(h)*Math.sin(th),cyy=Math.cos(th);
    mk+=L(f1(cx+sx*40),f1(cy-cyy*40),f1(cx+sx*51),f1(cy-cyy*51),"mk");
    if(h%3===0 && h!==0) nb+=T(f1(cx+sx*31),f1(cy-cyy*31+3),12+h,"emb",8);
  }
  nb+=T(cx,cy-28,12,"emb",8);
  var side=R(40,104,160,8,"sol")+P("70,104 170,104 170,29","sec")+PA("M100 104 A30 30 0 0 0 94 86","ln")+T(116,98,"37°","emb",11)+T(214,110,"N","dt",10);
  var gn=R(117.5,18,5,52,"sec")+P("120,2 114,12 126,12","dotc")+T(132,11,"N","dt",9,"start");
  A.r3={l:["Esfera Ø 100 × 4 mm","Marcas horarias para φ = 37°","Gnomon inclinado a 37°","Gnomon orientado al norte"],f:[disc,disc+mk+nb,side,disc+mk+gn]};
})();
(function(){ // Reto 04 HC-SR04
  var pl=R(14,24,212,96,"sol"),h=C(68,66,32,"hol")+C(172,66,32,"hol");
  var xt=R(102,40,36,14,"bgc")+T(120,36,"cristal","dt",9),m2=C(24,32,3,"hol")+C(216,32,3,"hol")+C(24,112,3,"hol")+C(216,112,3,"hol");
  var dm=L(68,66,172,66,"dlk")+T(120,90,"26 mm","emb",11)+T(68,112,"Ø 16,4","dt")+T(172,112,"Ø 16,4","dt");
  var side=R(70,30,10,90,"sol")+R(80,30,90,10,"sol")+P("80,40 80,70 110,40","sec")+R(40,60,30,50,"ghost")+T(55,52,"sensor","dt",9)+R(46,110,4,14,"mag")+R(56,110,4,14,"mag")+T(140,60,"pestaña arriba","dt",9)+T(70,132,"pines libres","dt",9);
  A.r4={l:["Placa 52 × 26 × 2,5 mm","Orificios Ø 16,4 a 26 mm","Ranura del cristal y taladros M2","Pestaña arriba: pines libres"],f:[pl,pl+h+dm,pl+h+xt+m2,side]};
})();
(function(){ // Retos 06–10
  var robot=R(60,40,120,60,"ghost")+C(80,104,12,"ghost")+C(160,104,12,"ghost");
  var pala=P("40,96 200,96 196,110 44,110","sol"),arms=R(70,70,10,30,"sec")+R(160,70,10,30,"sec")+R(70,78,10,3,"bgc")+R(160,78,10,3,"bgc");
  A.r6={l:["Medir el robot","Pala 90 × 30 mm","Brazos con ranura de 1,8 mm","Huecos para los sensores"],f:[robot+T(120,30,"ancho del chasis","dt"),robot+pala,robot+pala+arms,robot+pala+arms+R(110,98,20,8,"bgc")]};
  var pala7=P("30,96 210,96 210,110 30,110","sol")+P("30,96 14,80 14,94 30,110","lite")+P("210,96 226,80 226,94 210,110","lite"),sop=R(95,60,50,30,"sec")+R(103,66,8,18,"bgc",4)+R(129,66,8,18,"bgc",4);
  A.r7={l:["Medir los taladros delanteros","Pala con alas a 45°","Soporte con colisos M3","Montaje con tornillos"],f:[robot+C(100,46,4,"mag")+C(140,46,4,"mag"),robot+pala7,robot+pala7+sop,robot+pala7+sop+T(120,50,"M3","emb",11)]};
  var base8=R(30,96,180,14,"sol")+R(46,64,10,32,"sol")+R(184,64,10,32,"sol"),arm=P("51,72 200,30 204,38 55,80","lite")+C(51,76,6,"bgc")+C(51,76,4,"sec")+C(204,32,12,"sec")+C(204,32,7,"bgc");
  A.r8={l:["Base y soportes","Brazo con eje Ø 4 mm","Cazoleta y tope a 45°","Holgura de 0,4 mm"],f:[base8,base8+arm,base8+arm+P("150,96 180,64 186,70 162,96","sec"),base8+arm+C(51,76,9,"dlk")+T(80,120,"0,4 mm","dt")]};
  var cells="";for(var i=0;i<3;i++)for(var j=0;j<2;j++)cells+=R(50+i*46,24+j*46,44,44,"ghost");
  var bins=R(50,24,90,44,"sol",4)+R(142,24,44,90,"lite",4)+R(50,70,44,44,"sec",4);
  A.r9={l:["Retícula de 42 mm","Cubetas de 1 y 2 celdas","Separadores interiores","Etiquetas en relieve"],f:[cells,cells+bins,cells+bins+L(95,24,95,68,"ln")+L(142,68,186,68,"ln"),cells+bins+T(95,50,"ROTUL.","emb",8)]};
  var map=P("24,70 52,44 96,40 132,30 176,38 214,58 204,86 150,104 96,108 52,98","sol"),prov=L(70,42,66,104,"dl")+L(110,36,110,108,"dl")+L(150,34,160,100,"dl"),caps=C(60,80,4,"bgc")+C(128,72,4,"bgc")+C(188,62,4,"bgc");
  A.r10={l:["Contorno en relieve","Provincias con surcos","Capitales y braille","Leyenda táctil"],f:[map,map+prov,map+prov+caps+C(66,88,1.6,"emb")+C(66,92,1.6,"emb"),map+prov+caps+T(120,126,"LEYENDA EN RELIEVE","dt")]};
})();
(function(){ // Reto 05 Medalla
  var ringO=C(120,22,11,"sec"),base=C(120,78,48,"sec"),ringH=C(120,22,5,"bgc"),frm=C(120,78,44,"frm"),em=star(120,78,26,11,"yel");
  var side=R(30,100,180,12,"sec")+R(30,91,14,9,"sol")+R(196,91,14,9,"sol")+R(92,82,56,18,"yel")+T(37,86,"3,5","dt",9)+T(120,76,"5 mm","dt",9)+T(120,126,"base 2 mm","dt",9);
  A.r5={l:["Base Ø 65 × 2 mm y anilla","Marco perimetral a 3,5 mm","Emblema central a 5 mm","Perfil: tres niveles de color"],
    f:[ringO+base+ringH,ringO+base+ringH+frm,ringO+base+ringH+frm+em,side]};
})();

(function(){
  var ring=C(168,62,24,"sol")+C(168,62,15,"bgc"),cup=P("92,112 148,112 158,22 82,22","sol"),hole=P("97,108 143,108 152,22 88,22","bgc");
  A.p11={l:["Cono truncado Ø 54 → Ø 74 × 85 mm","Cono hueco: pared y fondo de 3 mm","Asa: toroide girado 90° y agrupar"],
    f:[cup+T(196,30,"Ø 74","dt")+T(196,112,"Ø 54","dt"),cup+hole+T(196,60,"pared 3 mm","dt"),ring+cup+hole]};
  var brick=R(56,50,128,38,"sol"),studs="";for(var k=0;k<4;k++)studs+=R(63+k*32,42,18,8,"sol");
  var tab=R(184,56,30,26,"sol",8)+C(201,69,6,"bgc");
  A.p12={l:["Bloque 32 × 16 × 9,6 mm","8 tetones Ø 4,8 mm cada 8 mm","Nombre en relieve y anilla"],
    f:[brick+T(120,108,"32 × 16 × 9,6 mm","dt"),brick+studs+T(120,30,"paso 8 mm","dt"),brick+studs+tab+T(120,76,"LUCÍA","emb",15)]};
  
})();
/* Motor estandarizado: viewBox 260 × 120, ciclo de 3 pasos (step-1, step-2, step-3) */
var STEPS={r6:[1,2,3],r7:[1,2,3],r8:[1,2,3],r9:[1,2,3],r10:[0,2,3],p11:[0,1,2],p12:[0,1,2],p01:[0,1,3],p04:[0,1,3],p05:[0,1,3],p10:[0,1,3],r1:[0,1,3],p07:[1,2,3],r2:[1,2,3],r3:[1,2,3],r4:[1,2,3],r5:[1,2,3]};
function animSVG(key){
  var a=A[key]; if(!a) return "";
  var ks=STEPS[key]||[0,2,3],labels=[];
  var fr=ks.map(function(k,i){
    var ind="";for(var j=0;j<3;j++)ind+=R(8+j*11,107,7,7,"ph"+(j===i?" on":""));
    labels.push(a.l[k]);
    return '<g class="step step-'+(i+1)+'">'+G('transform="translate(39 1) scale(.76)"',a.f[k])+R(0,102,260,18,"fstrip")+ind+T(46,114,(i+1)+"/3 · "+a.l[k],"flab",9,"start")+'</g>';
  }).join("");
  return '<svg class="anim" viewBox="0 0 260 120" role="img" aria-label="Evolución constructiva: '+labels.join(" → ")+'"><title>Clic para pausar o reanudar</title>'+GRID+fr+'</svg>';
}
/* Áreas para el filtro (data-area) */
var AREA={p01:"matematicas",p02:"matematicas",p03:"",p04:"matematicas",p05:"historia ciencias",p06:"robotica",p07:"matematicas",p08:"inclusion",p09:"ciencias",p10:"robotica",p11:"",p12:"matematicas",
  cs1:"ciencias robotica",cs2:"ciencias robotica",r1:"inclusion",r2:"ciencias",r3:"ciencias matematicas",r4:"robotica",r5:"",r6:"robotica",r7:"robotica",r8:"ciencias matematicas",r9:"matematicas",r10:"ciencias inclusion"};

/* Animaciones de las prácticas de Layerling (3 fotogramas) */
function gear(cx,cy,rp,z,c){var p=[],t=2*Math.PI/z,ro=rp-4,rt=rp+4;for(var i=0;i<z;i++){var a=i*t;[[a,ro],[a+.2*t,rt],[a+.5*t,rt],[a+.7*t,ro]].forEach(function(q){p.push(f1(cx+q[1]*Math.cos(q[0]))+","+f1(cy+q[1]*Math.sin(q[0])));});}return P(p.join(" "),c);}
(function(){
  var b1=R(80,20,80,100,"sol"),b2=R(80,20,80,100,"sol",14);
  A.l01={l:["Caja 70 × 70 × 100 mm","Redondeo R 8 mm (B)","Vaciar: pared de 2 mm"],f:[b1+T(196,64,"70×70×100","dt"),b2+T(196,40,"R 8 mm","dt")+PA("M146 20 A14 14 0 0 1 160 34","ln"),
    b2+R(88,12,64,100,"bgc",8)+L(160,70,186,58,"dl")+T(200,54,"pared 2 mm","dt")+T(120,66,"abierta","dt")+T(120,78,"arriba","dt")]};
  var head=R(66,22,52,20,"sol",3)+L(84,22,84,42,"ln")+L(100,22,100,42,"ln"),shaft=R(80,42,24,76,"lite");var th="";for(var y=48;y<116;y+=8)th+=L(80,y,104,y+5,"ln");
  var hx=[];for(var k=0;k<6;k++){var a=Math.PI/6+k*Math.PI/3;hx.push(f1(180+32*Math.cos(a))+","+f1(76+32*Math.sin(a)));}
  A.l02={l:["Tornillo M10 × 30","Rosca métrica","Tuerca M10 a juego"],f:[head+shaft+T(150,80,"M10 × 30","dt","","start"),head+shaft+th+T(130,80,"rosca","dt","","start"),
    head+shaft+th+P(hx.join(" "),"sol")+C(180,76,14,"bgc")+C(180,76,11,"dl")]};
  var g1=gear(90,66,40,20,"sol")+C(90,66,6,"bgc"),g2=gear(150,66,20,10,"sec")+C(150,66,4,"bgc");
  A.l03={l:["Engranaje de 20 dientes","Engranaje de 10 dientes","Centros a 30 mm · 2:1"],f:[g1+T(188,30,"módulo 2","dt"),g1+g2,g1+g2+L(90,66,150,66,"dlk")+T(120,58,"30 mm","emb",10)+T(200,120,"2 : 1","emb",12)]};
  var d=C(120,64,54,"sol"),mk="";for(var j=0;j<12;j++)mk+=G('transform="rotate('+(j*30)+' 120 64)"',R(118,14,4,11,"yel"));
  var arc='<defs><path id="arcL04" d="M84 64 A36 36 0 0 1 156 64"/></defs><text class="emb" font-size="9.5"><textPath href="#arcL04" startOffset="50%" text-anchor="middle">CEIP · AULA 3D</textPath></text>';
  A.l04={l:["Disco Ø 90 × 3 mm","Patrón en círculo: 12 × 30°","Texto en arco"],f:[d+T(196,22,"Ø 90 mm","dt"),d+mk+T(204,22,"30°","emb",11),d+mk+arc+C(120,64,3,"dotc")]};
  var fish=E(108,66,58,26,"sol")+P("162,66 200,40 200,92","sol")+C(70,58,4,"bgc"),cuts="";for(var x=78;x<=158;x+=16)cuts+=L(x,36,x,96,"dl");
  var segs="";for(var s2=0;s2<7;s2++){var cx=52+s2*18,cy=66+11*Math.sin(s2*.8),h=46-s2*4,an=f1(14*Math.cos(s2*.8));segs+=G('transform="rotate('+an+' '+cx+' '+f1(cy)+')"',R(cx-8,f1(cy-h/2),16,h,"sol",4));}
  segs+=P("178,"+f1(66+11*Math.sin(5.6))+" 210,44 210,96","sol")+C(50,60,3.5,"bgc");
  A.l05={l:["Silueta de 120 × 40 × 6 mm","Articulaciones flexi (8)","Figura articulada sin soportes"],f:[fish,fish+cuts,segs]};
  var bed=R(56,24,128,94,"ghost")+T(120,114,"cama P1S · 256 mm","dt");
  A.l06={l:["Regla de 400 mm: no cabe","Dividir con un plano","Unión en cola de milano"],f:[bed+R(20,56,200,16,"sol")+R(20,56,36,16,"mag")+R(184,56,36,16,"mag")+T(120,44,"sobresale 72 mm por lado","dt"),
    bed+R(20,56,200,16,"sol")+P("116,36 126,30 126,92 116,98","wp"),
    R(12,56,100,16,"sol")+P("112,58 124,54 124,74 112,70","sol")+R(132,56,100,16,"sol")+P("132,58 144,54 144,74 132,70","bgc")+T(120,96,"cola de milano","dt")]};
  var bx=R(70,40,110,70,"sol",10),hol=R(78,40,94,62,"bgc",6),lid=R(70,22,110,10,"lite",4)+R(78,32,94,6,"lite");
  A.l07={l:["Caja redondeada 80 × 60 × 40","Vaciar: pared 2 mm, abierta arriba","Tapa «Por dentro» · holgura 0,2 mm"],f:[bx+T(196,30,"80 × 60 × 40","dt"),bx+hol+T(200,60,"pared 2 mm","dt"),bx+hol+lid+T(204,30,"tapa","dt")]};
  var dk=R(40,58,160,24,"sol"),dr=P("40,82 40,64 46,58 194,58 200,64 200,82","sol"),dc=P("43,82 40,79 40,64 46,58 194,58 200,64 200,79 197,82","sol");
  A.l08={l:["Cilindro Ø 90 × 5 mm","Redondeo: aristas superiores R 2","Chaflán redondeado en el pie"],f:[dk+T(120,48,"Ø 90 × 5 mm","dt"),dr+T(120,48,"R 2 mm","dt"),dc+R(60,58,120,3,"bgc")+T(120,48,"pie sin pata de elefante","dt")]};
  var body=R(102,48,36,70,"sol"),nose=P("102,48 120,8 138,48","lite"),cav=R(106,72,28,46,"bgc")+T(120,98,"bote","dt",9),fins=P("102,96 82,118 102,118","sec")+P("138,96 158,118 138,118","sec");
  A.l09={l:["Cuerpo Ø 36 mm y ojiva","Hueco Ø 32,5 × 52 mm para el bote","Tres aletas con «Patrón» a 120°"],f:[body+nose+T(176,70,"Ø 36 mm","dt"),body+nose+cav,body+nose+cav+fins]};
  ["l01","l02","l03","l04","l05","l06","l07","l08","l09"].forEach(function(k){STEPS[k]=[0,1,2];});
})();
var LY=[
 {id:"l01",t:"Portalápices con paredes uniformes",a:"Organización de aula",ar:"",tech:"Redondeo y Vaciar",
  s:"Caja de <b>70 × 70 × 100 mm</b> con aristas verticales redondeadas (<b>R 8 mm</b>) y vaciada con pared de <b>2 mm</b>, abierta por arriba.",
  st:["Añadir una <em>Caja</em> de 70 × 70 × 100 mm y fijar las medidas en las propiedades.","Con la caja seleccionada, pulsar <kbd>B</kbd> (Redondeo), elegir «Aristas verticales», radio 8 mm y Aplicar.","Clic derecho → «Vaciar»: grosor de pared 2 mm, lado abierto «Arriba» y aristas interiores redondeadas.","Ejecutar «Comprobar impresión» para confirmar que no hay paredes finas (mínimo 0,8 mm con boquilla de 0,4).","Exportar en STL o 3MF."],
  tips:["En Tinkercad este vaciado exige restar a mano una segunda caja; aquí el grosor es uniforme y se puede cambiar después.","Con el lado «Delante» abierto se obtiene el hueco de un cajón."],tools:["ly_caja","redondeo","vaciar","comprobar","ly_exportar"]},
 {id:"l02",t:"Tornillo y tuerca M10",a:"Tecnología",ar:"robotica",tech:"Roscas métricas",
  s:"Tornillo <b>M10 × 30 mm</b> de cabeza hexagonal y su tuerca, generados con roscas métricas que encajan entre sí.",
  st:["Elegir «Rosca» en la biblioteca de formas, «Tipo»: Tornillo, métrica M10, longitud 30 mm y cabeza «Hexagonal».","Añadir otra «Rosca» con «Tipo»: Tuerca y la misma métrica M10.","Separar las dos piezas sobre la placa y ejecutar «Comprobar holguras».","Exportar en 3MF: la tuerca se imprime plana y el tornillo, de pie.","Laminar con el perfil <code>0.12mm Fine</code> para definir mejor la rosca."],
  tips:["Si el ajuste resulta duro, revisar el apartado «Roscas para impresión 3D» de la guía de layerling para dar más holgura.","Permite trabajar en Tecnología la designación de tornillos (M10 = 10 mm de diámetro nominal)."],tools:["rosca","holguras","ly_exportar"]},
 {id:"l03",t:"Engranajes que encajan",a:"Matemáticas · Tecnología",ar:"matematicas robotica",tech:"Engranajes paramétricos",
  s:"Dos engranajes rectos de <b>módulo 2</b>: uno de <b>20 dientes</b> (Ø exterior 44 mm) y otro de <b>10 dientes</b>, con centros a <b>30 mm</b>.",
  st:["Elegir «Engranaje» recto en la biblioteca: 20 dientes y módulo 2 (diámetro exterior = 2 × (20 + 2) = 44 mm).","Añadir un segundo engranaje de 10 dientes con el mismo módulo y el mismo ángulo de presión (20°).","Seleccionar los dos: el panel indica la distancia entre centros (30 mm). Colocarlos a esa distancia.","Hacer en cada engranaje un orificio central de Ø 5,4 mm.","Añadir una placa de 90 × 50 × 4 mm con dos ejes de Ø 5 mm separados 30 mm; agrupar y exportar."],
  tips:["Dos engranajes solo encajan si tienen el mismo módulo y el mismo ángulo de presión.","Relación de transmisión 20 / 10 = 2: el pequeño da dos vueltas por cada vuelta del grande."],tools:["engranaje","ly_cilindro","ly_caja","ly_agrupar","ly_exportar"]},
 {id:"l04",t:"Esfera de reloj con patrón y texto en arco",a:"Matemáticas",ar:"matematicas",tech:"Patrón circular y texto en arco",
  s:"Disco de <b>Ø 90 × 3 mm</b> con <b>12 marcas</b> repartidas cada <b>30°</b> y el nombre del centro siguiendo un arco.",
  st:["Añadir un <em>Cilindro</em> de Ø 90 × 3 mm.","Crear una marca con una caja de 2 × 8 × 1,5 mm en el borde superior del disco.","Seleccionar la marca → «Patrón», modo «Círculo», 12 copias alrededor del centro del disco.","Añadir un <em>Texto</em> con el nombre del centro y hacer que siga un arco de circunferencia de unos 35 mm de radio.","Agrupar y exportar."],
  tips:["360° / 12 = 30°: cada marca equivale a una hora o a cinco minutos.","En Tinkercad habría que girar y duplicar cada marca por separado; el patrón lo resuelve en un paso."],tools:["ly_cilindro","ly_caja","patron","textoarco","ly_agrupar"]},
 {id:"l05",t:"Pez articulado de una pieza",a:"Biología · Infantil",ar:"ciencias",tech:"Articulaciones flexi",
  s:"Silueta de pez de <b>120 × 40 × 6 mm</b> convertida en figura articulada con <b>8 articulaciones</b>, impresa de una pieza y sin soportes.",
  st:["Cambiar a «Boceto», dibujar el contorno del pez (o importar un SVG) y extruirlo 6 mm.","Seleccionar el cuerpo y elegir «Articulaciones flexi».","Ajustar «Lado más largo», 8 articulaciones y una holgura de 0,4 mm.","Revisar con «Comprobar impresión».","Exportar e imprimir sin soportes."],
  tips:["Las pendientes de las articulaciones están a 45°: por eso no necesita soportes.","Sirve para cualquier animal estudiado en clase: serpiente, lagarto, dragón…"],tools:["boceto","flexi","comprobar","ly_exportar"]},
 {id:"l06",t:"Regla de 40 cm dividida",a:"Matemáticas",ar:"matematicas",tech:"Dividir y cola de milano",
  s:"Regla de <b>400 × 30 × 4 mm</b> que no cabe en la cama de <b>256 mm</b>: se divide en dos mitades unidas con <b>cola de milano</b>.",
  st:["En Ajustes → Plano de trabajo, elegir la impresora Bambu Lab P1S: la placa toma el tamaño de 256 × 256 mm.","Crear la regla de 400 × 30 × 4 mm: layerling avisa de cuánto sobresale.","«Dividir» la regla con un plano vertical en el centro.","Añadir una «Cola de milano» en la unión: saliente en una mitad y hueco en la otra.","Ejecutar «Comprobar holguras», apoyar ambas mitades sobre la placa y exportar."],
  tips:["Con la impresora elegida, el aviso aparece antes de llegar al laminador.","Las marcas cada 10 mm se pueden hacer con «Patrón» en modo «Fila»."],tools:["ajustes","ly_caja","dividir","colamilano","holguras","ly_exportar"]},
 {id:"l07",t:"Caja con tapa encajable",a:"Organización de aula",ar:"",tech:"Vaciar y Tapa",
  s:"Caja redondeada de <b>80 × 60 × 40 mm</b> con pared de <b>2 mm</b> y su tapa «Por dentro» con <b>0,2 mm</b> de holgura.",
  st:["Añadir una «Caja redondeada» de 80 × 60 × 40 mm.","Seleccionarla y pulsar «Vaciar»: grosor de pared 2 mm y solo «Arriba» abierto.","Con la caja seleccionada, pulsar «Tapa», tipo «Por dentro», grosor 2 mm y «Ajuste» normal (0,2 mm).","«Crear tapa»: aparece junto a la caja, boca abajo, lista para imprimir sin soportes.","Añadir un texto en relieve en la tapa y exportar las dos piezas."],
  tips:["Imprimir antes una caja pequeña de prueba: si la tapa entra muy justa, elegir el ajuste suelto (0,3 mm).","Otros tipos de tapa: «De corredera» para un plumier, «De rosca» para un bote redondo, o con «Bisagra»."],tools:["ly_caja","vaciar","tapa","ly_texto","ly_exportar"]},
 {id:"l08",t:"Posavasos con cantos suaves",a:"Iniciación · Tecnología",ar:"",tech:"Redondeo y chaflán por grupos de aristas",
  s:"Disco de <b>Ø 90 × 5 mm</b> con el canto superior redondeado (<b>R 2 mm</b>), el pie con «Chaflán redondeado» y un rebaje central de 1 mm.",
  st:["Añadir un «Cilindro» de Ø 90 × 5 mm.","Pulsar <kbd>B</kbd> (Redondeo), elegir «Aristas superiores», radio 2 mm y «Aplicar».","Pulsar <kbd>Mayús</kbd>+<kbd>B</kbd> (Chaflán), elegir «Chaflán redondeado» y «Aristas inferiores», 0,6 mm.","Restar un cilindro de Ø 76 × 1 mm en la cara superior para el rebaje.","Exportar en STL."],
  tips:["«Todas las aristas vivas» redondea cualquier pieza con un clic: útil en llaveros e identificadores.","El chaflán del pie se imprime sin soportes y evita la pata de elefante; un redondeo en la base, no."],tools:["ly_cilindro","redondeo","chaflan","ly_exportar"]},
 {id:"l09",t:"Minicohete de pastilla efervescente",a:"Física y Química",ar:"ciencias",tech:"Vaciar, Paraboloide y Patrón circular",
  s:"Cohete de <b>Ø 36 × 120 mm</b> con un hueco inferior de <b>Ø 32,5 × 52 mm</b> para un bote de carrete fotográfico y tres aletas a 120°.",
  st:["Medir el bote (habitual: Ø 31–32 mm y 50 mm de alto) y sumar entre 0,5 y 1 mm de holgura al diámetro.","Añadir un «Cilindro» de Ø 36 × 75 mm y, encima, un «Paraboloide» de Ø 36 × 45 mm como ojiva; agrupar.","Restar desde la base un cilindro de Ø 32,5 × 52 mm (o «Vaciar» con pared de 1,6 mm y solo «Abajo» abierto).","Crear una aleta con una «Cuña» de 30 × 2 × 35 mm apoyada en la base y repetirla con «Patrón» en modo «Círculo», 3 copias.","«Comprobar impresión» y exportar; imprimir de pie, con las aletas sobre la placa."],
  tips:["Funcionan mejor los botes de tapa interior (translúcidos). Lanzar al aire libre, con gafas y a 3 m: un tercio de agua y media pastilla; tapar, dar la vuelta y apartarse.","Medir el alcance cambiando la cantidad de agua o de pastilla: práctica de control de variables."],tools:["ly_cilindro","paraboloide","vaciar","cuna","patron","comprobar"]}
];


/* CanSat: chasis cilíndrico para Tinkercad y Layerling */
(function(){
  var body=R(80,26,80,90,"sol")+R(86,26,68,84,"bgc"),base=R(80,110,80,6,"sol"),slots="";for(var k=0;k<3;k++)slots+=R(92+k*20,56,8,24,"bgc");
  var lid=R(78,14,84,8,"lite")+R(84,22,72,5,"lite"),ring=C(120,8,7,"sec")+C(120,8,3.5,"bgc");
  A.cs1={l:["Tubo Ø 66 mm y fondo","Ranuras de ventilación","Tapa con anclajes"],f:[body+base+T(196,70,"Ø 66 mm","dt")+T(196,84,"115 mm","dt"),body+base+slots+T(200,70,"6 ranuras","dt"),body+base+slots+lid+ring+T(204,20,"paracaídas","dt")]};
  var body2=R(80,26,80,90,"sol",3)+R(84,26,72,86,"bgc"),sl2="";for(var j=0;j<3;j++)sl2+=R(92+j*20,40,8,20,"bgc")+R(102+j*20,74,8,20,"bgc");
  var bay=R(78,12,84,10,"lite",3)+R(88,22,8,6,"sec")+R(144,22,8,6,"sec");
  A.cs2={l:["Cilindro vaciado: pared 1,6 mm","Dos coronas de ranuras (Patrón)","Tapa de bayoneta y argolla"],f:[body2+T(196,70,"Ø 66 × 112","dt"),body2+sl2,body2+sl2+bay+ring]};
  STEPS.cs1=[0,1,2];STEPS.cs2=[0,1,2];
})();
var CANSAT=[
 {id:"cs1",t:"CanSat: chasis cilíndrico con tapa",a:"Física · Tecnología · ESERO",ar:"ciencias robotica",tech:"Tubo, ranuras repetidas y tapa encajable",
  s:"Lata de <b>Ø 66 × 115 mm</b> como máximo, con pared de 2 mm, fondo cerrado, <b>6 ranuras de ventilación</b> frente a los sensores, carriles para la placa y tapa encajable con <b>anclajes para el paracaídas</b>.",
  st:["Insertar un <em>Tubo</em>: radio 33 mm, pared 2 mm, altura 107 mm y 64 lados. Es el cuerpo.",
      "Cerrar el fondo con un <em>Cilindro</em> de Ø 66 × 3 mm alineado con el tubo (<kbd>L</kbd>) en Z = 0, y subir el tubo a Z = 3 mm.",
      "Crear una ranura con una <em>Caja</em> hueca de 4 × 6 × 24 mm que atraviese la pared a media altura; duplicarla (<kbd>Ctrl</kbd>+<kbd>D</kbd>) y girarla 60° alrededor del eje del tubo hasta tener 6 ranuras.",
      "Añadir dos carriles interiores de 4 × 6 × 95 mm con una ranura hueca de 1,8 mm, separados lo justo para la placa (52 mm para una micro:bit).",
      "Tapa: cilindro de Ø 66 × 3 mm con un reborde inferior (tubo de Ø 61,6 mm, pared 2 mm, 5 mm de alto) que encaje con 0,2 mm de holgura. Añadir cuatro orificios de Ø 3 mm a 25 mm del centro para los cordones del paracaídas y una argolla central (toroide de Ø 16 mm). Agrupar y exportar cuerpo y tapa por separado."],
  tips:["Altura: 3 (fondo) + 107 (tubo) + 3 (tapa) = 113 mm. La argolla y cualquier pieza exterior cuentan para el tamaño máximo: si no caben, usar solo los cuatro orificios con cordón. Comprobar siempre las bases vigentes de la convocatoria (medidas, masa y sujeción del paracaídas).","Colocar las ranuras frente al sensor de presión y temperatura; imprimir en PETG si la lata va a estar al sol antes del lanzamiento."],
  tools:["tubo","cilindro","caja","hueco","duplicar","girar","toroide","alinear","agrupar","exportar"]},
 {id:"cs2",t:"CanSat: chasis con vaciado, patrón y tapa de bayoneta",a:"Física · Tecnología · ESERO",ar:"ciencias robotica",tech:"Vaciar, Patrón, Tapa y comprobaciones",
  s:"Cuerpo de <b>Ø 66 × 112 mm</b> vaciado con pared de <b>1,6 mm</b>, <b>12 ranuras de ventilación</b> en dos coronas, tapa de <b>bayoneta</b> generada automáticamente y argolla con orificios para el paracaídas.",
  st:["Añadir un «Cilindro» de Ø 66 × 112 mm y «Vaciar»: pared 1,6 mm, solo «Arriba» abierto.",
      "Crear una ranura con una «Caja» de 3 × 8 × 20 mm convertida en «Orificio» (<kbd>H</kbd>) que atraviese la pared; «Patrón» en modo «Círculo», 6 copias. Repetir 30 mm más arriba, girada 30°, para la segunda corona; agrupar.",
      "Con el cuerpo seleccionado, «Tapa» › tipo «De bayoneta» (o «De rosca»), ajuste normal de 0,2 mm: la tapa aparece al lado, boca abajo.",
      "Sobre la tapa, añadir un «Toroide» de Ø 18 mm como argolla y cuatro orificios de Ø 3 mm con «Patrón de orificios» para los cordones.",
      "«Comprobar holguras» y «Comprobar impresión»; con «Placas de impresión» separar cuerpo y tapa y exportar en 3MF."],
  tips:["«Canal para cable» abre un paso para la antena o el cable de un sensor exterior.","Medir el conjunto cerrado con la «Cinta métrica»: no debe superar Ø 66 × 115 mm. Pesar después la lata con la electrónica: la masa también está limitada por las bases."],
  tools:["ly_cilindro","vaciar","ly_caja","patron","tapa","holguras","comprobar"]}];
function renderCanSat(){
  var a=document.getElementById("cansatTc"),b=document.getElementById("cansatLy");
  if(a)a.innerHTML=practiceCard(CANSAT[0],0,{pre:"cansat-",code:"CS",level:"Avanzado",app:"Tinkercad",track:"cs-"});
  if(b)b.innerHTML=practiceCard(CANSAT[1],1,{pre:"cansat-",code:"CS",level:"Avanzado",app:"Layerling",track:"cs-"});
}

/* ---------- 4. Prácticas de diseño (sección 05) ---------- */
var K=function(k){return "<kbd>"+k+"</kbd>";};
var PR=[
 {id:"p01",t:"Regla escolar milimetrada",a:"Matemáticas",tech:"Escalado preciso",
  s:"Prisma de <b>100 × 20 × 3 mm</b> con marcas en relieve cada <b>10 mm</b> y numeración de 0 a 10.",
  st:["Arrastrar una <em>Caja</em> al plano de trabajo e introducir 100 (largo), 20 (ancho) y 3 (alto) mm en el panel de forma.",
      "Crear la primera marca con una caja de 0,8 × 6 × 1 mm y elevarla hasta Z = 3 mm para que apoye sobre la cara superior.",
      "Fijar la <em>Rejilla de ajuste</em> en 1 mm, duplicar con "+K("Ctrl")+"+"+K("D")+" y desplazar 10 mm; al repetir "+K("Ctrl")+"+"+K("D")+", Tinkercad reproduce el mismo desplazamiento.",
      "Alargar a 10 mm las marcas de 0, 50 y 100 e incorporar los números con la forma <em>Texto</em> (4 mm de altura de letra y 1 mm de relieve).",
      "Seleccionar todo, agrupar con "+K("Ctrl")+"+"+K("G")+" y exportar en <code>.STL</code>."],
  n:"Al medir la regla impresa con un pie de rey, el alumnado compara la medida nominal con la real y calcula el error relativo."},
 {id:"p02",t:"Bibliocoin para el proyecto de biblioteca",a:"Biblioteca · Matemáticas",tech:"Tubo, texto y agrupar",
  s:"Moneda de <b>Ø 35 × 3 mm</b> con borde en relieve, un libro abierto y la palabra <b>BIBLIOCOIN</b>: se entrega por cada libro leído y se canjea en la biblioteca del centro.",
  st:["Insertar un <em>Cilindro</em> de Ø 35 × 3 mm y subir los <em>Lados</em> a 64 para que el contorno sea redondo.",
      "Añadir un <em>Tubo</em> de Ø 35 mm, pared de 2 mm y 1 mm de alto, centrado con "+K("L")+" sobre la moneda: es el borde.",
      "Dibujar el libro abierto con dos cajas de 9 × 12 × 1 mm giradas ±15° y unidas en el centro.",
      "Añadir el valor («1») y la palabra «BIBLIOCOIN» con la forma <em>Texto</em>: letra de 4 mm y 0,8 mm de relieve.",
      "Agrupar y exportar. Para monedas de 5 y 10, duplicar el conjunto y cambiar solo el valor."],
  n:"Sirve para un plan lector o una economía de aula: contar, sumar valores y llevar un registro de préstamos."},
 {id:"p03",t:"Identificador de mochila con pasador",a:"Organización de aula",tech:"Sólido + Hueco + Agrupar",
  s:"Placa redondeada de <b>60 × 25 × 4 mm</b> con perforación de <b>Ø 6 mm</b> y nombre en relieve.",
  st:["Insertar una <em>Caja</em> de 60 × 25 × 4 mm y asignar un <em>Radio</em> de 3 mm para redondear las esquinas.",
      "Crear un <em>Cilindro</em> de Ø 6 mm y 6 mm de altura, convertirlo en <em>Hueco</em> y situarlo a 7 mm del borde izquierdo, centrado en el ancho.",
      "Escribir el nombre o el alias con la forma <em>Texto</em> (1 mm de relieve) y colocarlo sobre la placa.",
      "Seleccionar todo y agrupar con "+K("Ctrl")+"+"+K("G")+": el cilindro hueco perfora la placa.",
      "Exportar en <code>.STL</code> comprobando que el texto no invade la zona de la perforación."],
  n:"El hueco debe sobresalir por encima y por debajo de la placa: si sus caras coinciden exactamente con las de la placa, puede quedar una lámina residual."},
 {id:"p04",t:"Dado matemático o de emociones",a:"Probabilidad · Tutoría",tech:"Plano de trabajo "+K("W")+" y Alinear "+K("L"),
  s:"Cubo de <b>25 × 25 × 25 mm</b> con valores o iconos en sus seis caras.",
  st:["Insertar una <em>Caja</em> de 25 × 25 × 25 mm con un <em>Radio</em> de 2 mm para suavizar las aristas.",
      "Pulsar "+K("W")+" y hacer clic sobre una cara lateral: el plano de trabajo se sitúa sobre ella y las nuevas formas se apoyan en esa cara.",
      "Añadir puntos (semiesferas huecas de Ø 5 mm) o pictogramas en bajorrelieve de 1 mm; repetir la operación en cada cara.",
      "Centrar los elementos de cada cara con "+K("L")+" y comprobar que las caras opuestas suman 7.",
      "Agrupar y exportar. Para restablecer el plano, pulsar "+K("W")+" y hacer clic en una zona vacía."],
  n:"El bajorrelieve evita soportes en la cara que apoya sobre la placa. En Tutoría, los valores se sustituyen por pictogramas de emociones."},
 {id:"p05",t:"Pirámide de Keops seccionada",a:"Geografía e Historia",tech:"Corte booleano",
  s:"Pirámide de <b>50 × 50 × 35 mm</b> con un cuarto frontal sustraído para observar una cámara interior.",
  st:["Insertar la forma <em>Pirámide</em> y fijar 50 × 50 × 35 mm.",
      "Crear una caja de 25 × 25 × 40 mm, convertirla en <em>Hueco</em> y situarla sobre el cuadrante frontal derecho, desde el eje central hasta las caras exteriores.",
      "Modelar la cámara con una caja hueca de 8 × 6 × 5 mm a 12 mm de altura, de forma que corte las caras expuestas por la sustracción.",
      "Añadir un corredor ascendente con una caja hueca estrecha girada 26°.",
      "Agrupar, exportar e imprimir apoyando la base cuadrada sobre la placa."],
  n:"Puede vincularse con el volumen de la pirámide (V = ⅓ · B · h): la pieza resultante conserva exactamente tres cuartas partes del volumen original."},
 {id:"p06",t:"Soporte inclinado para Micro:bit o dispositivo móvil",a:"Tecnología y Robótica",tech:"Rotación por grados",
  s:"Base de <b>60 × 50 × 4 mm</b> con respaldo inclinado a <b>65°</b> y pestaña frontal de <b>5 mm</b>.",
  st:["Insertar una <em>Caja</em> de 60 × 50 × 4 mm como base.",
      "Crear el respaldo con una caja de 60 × 4 × 55 mm situada a 12 mm del borde frontal.",
      "Seleccionar la flecha curva de rotación e introducir 25° hacia la parte posterior: el respaldo queda a 65° respecto a la base.",
      "Introducir 1 mm el respaldo en la base y añadir la pestaña frontal con una caja de 60 × 3 × 5 mm alineada con el borde delantero.",
      "Agrupar y exportar. Comprobar que el espacio entre pestaña y respaldo admite el grosor del dispositivo."],
  n:"La placa Micro:bit mide 52 × 42 mm. Con un respaldo a 65°, el voladizo es de 25° respecto a la vertical y la pieza no necesita soportes."},
 {id:"p08",t:"Ficha táctil en braille",a:"Inclusión PT/AL",tech:"Rejilla 0,5 mm y Duplicar",
  s:"Placa de <b>40 × 30 × 3 mm</b> con puntos semiesféricos de <b>Ø 1,5 mm</b> dispuestos en matriz <b>2 × 3</b>.",
  st:["Insertar una <em>Caja</em> de 40 × 30 × 3 mm y fijar la <em>Rejilla de ajuste</em> en 0,5 mm.",
      "Crear el primer punto con una <em>Semiesfera</em> de Ø 1,5 mm y 0,6 mm de altura, apoyada sobre la cara superior.",
      "Duplicar con "+K("Ctrl")+"+"+K("D")+" y desplazar 2,5 mm en horizontal para formar la segunda columna.",
      "Completar las tres filas con una separación vertical de 2,5 mm y eliminar los puntos que no correspondan a la letra elegida.",
      "Para palabras, repetir la celda con 6 mm entre puntos homólogos de celdas contiguas; agrupar y exportar."],
  n:"Imprimir con el perfil 0.12mm Fine. Conviene validar la ficha con una persona usuaria de braille, con el equipo de orientación o con la ONCE."},
 {id:"p09",t:"Molécula de agua (H<sub>2</sub>O)",a:"Física y Química",tech:"Rotación y código de colores",
  s:"Esfera central de <b>Ø 20 mm</b> unida a dos esferas de <b>Ø 12 mm</b> mediante cilindros que forman un ángulo de <b>104,5°</b>.",
  st:["Insertar una <em>Esfera</em> de Ø 20 mm (oxígeno) en el centro del plano de trabajo.",
      "Crear un enlace con un <em>Cilindro</em> de Ø 4 × 22 mm, girarlo 52,25° respecto a la vertical y situar uno de sus extremos dentro de la esfera central.",
      "Duplicar el enlace, aplicar "+K("M")+" sobre el eje horizontal y colocarlo al otro lado: el ángulo entre ambos es de 104,5°.",
      "Colocar una esfera de Ø 12 mm (hidrógeno) en el extremo libre de cada enlace.",
      "Asignar el código de colores CPK (oxígeno rojo, hidrógeno blanco), agrupar y exportar."],
  n:"Para imprimirla sin soportes, cortar la molécula en Bambu Studio por el plano que contiene los tres núcleos (práctica BS-03) y unir las dos mitades."},
 {id:"p10",t:"Remezcla de un archivo .STL",a:"Flujo Repositorio → CAD",tech:"Importar y combinar",
  s:"Modelo externo fusionado sobre una base circular de <b>Ø 50 × 4 mm</b> con etiqueta identificativa.",
  st:["Descargar un modelo <code>.STL</code> cuya licencia permita la modificación (por ejemplo, CC BY o CC BY-SA).",
      "Usar <em>Importar</em> (esquina superior derecha) y escalar el modelo de forma proporcional manteniendo pulsada "+K("Mayús")+".",
      "Insertar un cilindro de Ø 50 × 4 mm, centrar el modelo sobre él con "+K("L")+", situar el plano con "+K("W")+" sobre la base y pulsar "+K("D")+" para apoyarlo.",
      "Hundir el modelo 0,5 mm en la base para asegurar la unión y añadir una etiqueta de texto.",
      "Agrupar, exportar y citar la autoría y la licencia del modelo original."],
  n:"Las licencias con cláusula ND (sin obras derivadas) no permiten distribuir versiones modificadas del modelo."},
 {id:"p11",t:"Taza con asa",a:"Formación docente · Tecnología",tech:"Cono, toroide y hueco",
  s:"Taza de <b>Ø 54 → Ø 74 × 85 mm</b> con pared de <b>3 mm</b> y asa de toroide. <a href='https://www.tinkercad.com/things/a9V4UROQF06-funky-juttuli-jaiks?sharecode=u_0J7EgSV_sbVkeylUq-CDUyewztiOovcZwWOFN8N5k' target='_blank' rel='noopener noreferrer'>Ver el diseño de ejemplo en Tinkercad ↗</a>",
  st:["Insertar un <em>Cono</em> y fijar radio de base 27 mm, radio superior 37 mm y altura 85 mm; subir los <em>Lados</em> a 64.",
      "Duplicar el cono ("+K("Ctrl")+"+"+K("D")+"), cambiar sus radios a 24 y 34 mm, convertirlo en <em>Hueco</em> ("+K("H")+") y elevarlo 3 mm: será el interior con fondo de 3 mm.",
      "Centrar ambos conos con "+K("L")+" y comprobar en vista lateral que el hueco sobresale por arriba.",
      "Insertar un <em>Toroide</em> (radio 18 mm, tubo 4 mm), girarlo 90° para ponerlo de pie y acercarlo al lado de la taza hasta que la mitad quede dentro de la pared, a media altura.",
      "Seleccionar todo y agrupar: el hueco vacía el interior y recorta la parte del asa que quedaba dentro. Exportar en <code>.STL</code>."],
  n:"Es una pieza decorativa o portalápices: el PLA impreso no es apto para bebidas ni alimentos."},
 {id:"p12",t:"Llavero tipo Lego con nombre",a:"Formación docente · Matemáticas",tech:"Medidas exactas y repetición",
  s:"Ladrillo 2 × 4 de <b>32 × 16 × 9,6 mm</b> con <b>8 tetones</b>, nombre en relieve en el lateral y anilla. <a href='https://www.tinkercad.com/things/f6sdUwNuN3Y-fichalegopablo?sharecode=S_udm74q1_ncgOnh7R0q2ijXrx8olKxlExdFKFzaDuY' target='_blank' rel='noopener noreferrer'>Ver el diseño de ejemplo en Tinkercad ↗</a>",
  st:["Insertar una <em>Caja</em> de 31,8 × 15,8 × 9,6 mm.",
      "Crear un tetón con un <em>Cilindro</em> de Ø 4,8 × 1,8 mm, apoyarlo sobre la cara superior a 4 mm de dos bordes y duplicarlo cada 8 mm hasta tener 2 × 4.",
      "Pulsar "+K("W")+" sobre la cara lateral larga y escribir el nombre con la forma <em>Texto</em>: altura de letra 5 mm y relieve 0,8 mm, centrado con "+K("L")+".",
      "Añadir en un extremo una pestaña de 8 × 8 × 3 mm con esquinas redondeadas y un cilindro <em>Hueco</em> de Ø 4 mm que la atraviese: es la anilla del llavero.",
      "Agrupar y exportar. Imprimir con el nombre hacia arriba o de lado, según se quiera ver mejor el texto o los tetones."],
  n:"Las piezas de Lego siguen una retícula de 8 mm: con esas medidas el ladrillo impreso encaja sobre uno real. Si queda justo, reducir los tetones a Ø 4,7 mm."}
];

function chk(id,txt){
  return '<label class="chk"><input type="checkbox" class="track" data-id="'+id+'"><span class="off">'+(txt||"Marcar como completada")+'</span><span class="on">Completada</span></label>';
}
/* Tareas «Ahora con Asistente» */
var AS=[
 {t:"Caja redonda con pared fina",a:"Organización de aula",
  p:"Usa las herramientas de layerling y constrúyeme una caja redonda de 60 mm de diámetro y 40 mm de alto, con una pared de 2,5 mm y abierta por arriba. Redondea 1 mm el borde superior, ejecuta «Comprobar impresión» y exporta la pieza en STL.",
  ok:["Diámetro 60 mm y altura 40 mm en las propiedades.","Pared uniforme de 2,5 mm, abierta solo por arriba.","«Comprobar impresión» sin paredes finas."],
  it:"Ahora añade una tapa de 62 mm de diámetro y 4 mm de alto con un reborde interior que encaje con 0,3 mm de holgura."},
 {t:"Llavero con el nombre del aula",a:"Organización de aula",
  p:"Crea en layerling un llavero rectangular de 50 × 20 × 3 mm con esquinas redondeadas de 4 mm, un orificio de 5 mm de diámetro centrado a 5 mm del borde izquierdo y el texto «AULA 3D» en relieve de 1 mm centrado en el espacio restante. Haz una captura para comprobarlo y exporta en STL.",
  ok:["Medidas 50 × 20 × 3 mm y esquinas redondeadas.","El orificio atraviesa la placa por completo.","El texto no invade la zona del orificio."],
  it:"Cambia el texto por «3.º B», usa la fuente Rounded y aumenta el relieve a 1,2 mm."},
 {t:"Dado de 20 mm con puntos rehundidos",a:"Matemáticas",
  p:"Construye en layerling un dado cúbico de 20 mm de lado con las aristas redondeadas 2 mm y puntos rehundidos de 3 mm de diámetro y 1 mm de profundidad en sus seis caras, de modo que las caras opuestas sumen 7. Comprueba el resultado con capturas desde varias vistas y exporta en STL.",
  ok:["Cubo de 20 mm con aristas redondeadas.","Caras con 1 a 6 puntos y opuestas que suman 7.","Puntos rehundidos, no en relieve, para imprimir sin soportes."],
  it:"Compara el resultado con la práctica 04 de Tinkercad: ¿qué pasos te ha ahorrado el asistente y qué has tenido que revisar tú?"}
];
function renderAsistente(){
  var h=document.getElementById("tareasAsistente"); if(!h) return;
  h.innerHTML=AS.map(function(a,i){var n=String(i+1).padStart(2,"0");
    return '<article class="task"><div class="task-h"><span class="code">AS-'+n+'</span><h4>'+a.t+'</h4></div>'+
      '<div class="meta"><span class="tag">'+a.a+'</span><span class="tag">Iniciación</span><span class="tag">Layerling + IA</span></div>'+
      '<details class="ayuda" open><summary>💬 Prompt</summary><p class="small" style="margin:10px 14px">'+a.p+'</p><p style="margin:0 14px 12px"><button type="button" class="reset copy-prompt" data-i="'+i+'">Copiar prompt</button></p></details>'+
      '<details class="ayuda"><summary>✅ Cómo comprobar el resultado</summary><ul class="pist">'+a.ok.map(function(x){return "<li>"+x+"</li>";}).join("")+'</ul></details>'+
      '<details class="ayuda"><summary>🔁 Pide una mejora</summary><p class="small" style="margin:10px 14px 12px">'+a.it+'</p></details>'+
      '<p style="margin:14px 0 0">'+chk("as-"+n)+'</p></article>';}).join("");
  h.querySelectorAll(".copy-prompt").forEach(function(b){b.addEventListener("click",function(){var txt=AS[+b.getAttribute("data-i")].p;
    copyText(txt,b);});});
}
/* Iconos orientativos de las herramientas (24 × 24) */
var TI={
 caja:'<polygon points="12,3 21,7 12,11 3,7" fill="#f0645f" stroke="#8f1b18"/><polygon points="3,7 12,11 12,21 3,17" fill="#e0312c" stroke="#8f1b18"/><polygon points="12,11 21,7 21,17 12,21" fill="#b8231f" stroke="#8f1b18"/>',
 cilindro:'<ellipse cx="12" cy="6" rx="8" ry="3" fill="#f6b45a" stroke="#a8620c"/><path d="M4 6v12a8 3 0 0 0 16 0V6" fill="#f49b24" stroke="#a8620c"/><ellipse cx="12" cy="6" rx="8" ry="3" fill="#f6b45a" stroke="#a8620c"/>',
 esfera:'<circle cx="12" cy="12" r="9" fill="#1e88c8" stroke="#0f5a87"/><circle cx="9" cy="9" r="3" fill="#fff" opacity=".45"/>',
 semiesfera:'<path d="M3 16a9 9 0 0 1 18 0z" fill="#e84f9a" stroke="#9c2463"/>',
 piramide:'<polygon points="12,3 21,19 3,19" fill="#f4c724" stroke="#a88a0c"/><path d="M12 3v16" stroke="#a88a0c"/>',
 texto:'<text x="12" y="19" text-anchor="middle" font-size="19" font-weight="800" font-family="Arial" fill="#e0312c">T</text>',
 hueco:'<polygon points="12,3 21,7 12,11 3,7" fill="#e3e6ea" stroke="#6b7078" stroke-dasharray="2 1.5"/><polygon points="3,7 12,11 12,21 3,17" fill="#d0d4d9" stroke="#6b7078" stroke-dasharray="2 1.5"/><polygon points="12,11 21,7 21,17 12,21" fill="#bfc4ca" stroke="#6b7078" stroke-dasharray="2 1.5"/>',
 agrupar:'<rect x="3" y="3" width="11" height="11" rx="1.5" fill="#4a90d9"/><rect x="10" y="10" width="11" height="11" rx="1.5" fill="#1477d2"/>',
 alinear:'<path d="M4 3v18" stroke="#30343a" stroke-width="2"/><rect x="6" y="5" width="14" height="5" rx="1" fill="#1477d2"/><rect x="6" y="14" width="9" height="5" rx="1" fill="#1477d2"/>',
 simetria:'<path d="M12 2v20" stroke="#30343a" stroke-dasharray="2 2"/><polygon points="10,6 3,12 10,18" fill="#1477d2"/><polygon points="14,6 21,12 14,18" fill="none" stroke="#1477d2" stroke-width="1.5"/>',
 plano:'<polygon points="2,18 18,18 22,8 6,8" fill="#d7ebf8" stroke="#1e88c8"/><path d="M6 8 2 18" stroke="#f49b24" stroke-width="2"/>',
 rejilla:'<path d="M3 3h18v18H3zM9 3v18M15 3v18M3 9h18M3 15h18" fill="none" stroke="#6b7078"/>',
 girar:'<path d="M18 8a8 8 0 1 0 1 7" fill="none" stroke="#1477d2" stroke-width="2.4"/><polygon points="20,3 20,10 13,9" fill="#1477d2"/>',
 duplicar:'<rect x="3" y="8" width="11" height="11" rx="1.5" fill="none" stroke="#6b7078" stroke-dasharray="2 1.5"/><rect x="9" y="3" width="11" height="11" rx="1.5" fill="#e0312c"/>',
 importar:'<path d="M12 3v11M7 9l5 5 5-5" fill="none" stroke="#1477d2" stroke-width="2.2"/><path d="M4 16v4h16v-4" fill="none" stroke="#30343a" stroke-width="2"/>',
 exportar:'<path d="M12 14V3M7 8l5-5 5 5" fill="none" stroke="#1477d2" stroke-width="2.2"/><path d="M4 16v4h16v-4" fill="none" stroke="#30343a" stroke-width="2"/>',
 apoyar:'<path d="M12 3v12M7 10l5 5 5-5" fill="none" stroke="#1477d2" stroke-width="2.2"/><path d="M3 20h18" stroke="#30343a" stroke-width="2.5"/>',
 redondeo:'<path d="M4 20V4h9a7 7 0 0 1 7 7v9z" fill="#f6a56c" stroke="#9c3f14"/><path d="M13 4a7 7 0 0 1 7 7" fill="none" stroke="#3c8a46" stroke-width="2.6"/>',
 chaflan:'<path d="M4 20V4h10l6 6v10z" fill="#f6a56c" stroke="#9c3f14"/><path d="M14 4l6 6" stroke="#3c8a46" stroke-width="2.6"/>',
 vaciar:'<rect x="3" y="5" width="18" height="16" rx="2" fill="#e2672e" stroke="#9c3f14"/><rect x="6" y="5" width="12" height="13" rx="1" fill="#fff" stroke="#9c3f14"/>',
 rosca:'<polygon points="7,2 17,2 19,6 5,6" fill="#9aa0a8" stroke="#4a4f57"/><rect x="9" y="6" width="6" height="16" fill="#c3c7cc" stroke="#4a4f57"/><path d="M9 9l6 2M9 13l6 2M9 17l6 2" stroke="#4a4f57"/>',
 engranaje:'<circle cx="12" cy="12" r="6.5" fill="#3c8a46"/><g fill="#3c8a46"><rect x="10.5" y="1.5" width="3" height="5"/><rect x="10.5" y="17.5" width="3" height="5"/><rect x="1.5" y="10.5" width="5" height="3"/><rect x="17.5" y="10.5" width="5" height="3"/><rect x="10.5" y="1.5" width="3" height="5" transform="rotate(45 12 12)"/><rect x="10.5" y="17.5" width="3" height="5" transform="rotate(45 12 12)"/><rect x="1.5" y="10.5" width="5" height="3" transform="rotate(45 12 12)"/><rect x="17.5" y="10.5" width="5" height="3" transform="rotate(45 12 12)"/></g><circle cx="12" cy="12" r="2.5" fill="#fff"/>',
 patron:'<circle cx="12" cy="12" r="8" fill="none" stroke="#c9ccd1" stroke-dasharray="2 2"/><g fill="#3c8a46"><circle cx="12" cy="4" r="2"/><circle cx="20" cy="12" r="2"/><circle cx="12" cy="20" r="2"/><circle cx="4" cy="12" r="2"/><circle cx="17.7" cy="6.3" r="2"/><circle cx="6.3" cy="17.7" r="2"/><circle cx="17.7" cy="17.7" r="2"/><circle cx="6.3" cy="6.3" r="2"/></g>',
 textoarco:'<path id="tiArc" d="M3 17a9 9 0 0 1 18 0" fill="none" stroke="#c9ccd1"/><text font-size="7.5" font-weight="800" font-family="Arial" fill="#3c8a46"><textPath href="#tiArc" startOffset="50%" text-anchor="middle">ABC</textPath></text>',
 flexi:'<g fill="#3c8a46"><rect x="2" y="8" width="4" height="8" rx="1" transform="rotate(-10 4 12)"/><rect x="7" y="7" width="4" height="10" rx="1"/><rect x="12" y="7.5" width="4" height="9" rx="1" transform="rotate(8 14 12)"/></g><polygon points="17,12 22,7 22,17" fill="#3c8a46"/>',
 dividir:'<rect x="3" y="7" width="18" height="10" rx="1.5" fill="#e2672e" stroke="#9c3f14"/><polygon points="10,3 15,3 14,21 9,21" fill="#3b82f6" opacity=".55"/>',
 colamilano:'<path d="M2 7h8l-2 3 2 0v4h-2l2 3H2z" fill="#e2672e" stroke="#9c3f14"/><path d="M22 7h-9l3 3-3 0v4h3l-3 3h9z" fill="#f6a56c" stroke="#9c3f14"/>',
 comprobar:'<circle cx="10" cy="10" r="7" fill="none" stroke="#30343a" stroke-width="2"/><path d="M15 15l6 6" stroke="#30343a" stroke-width="2.5"/><path d="M6.5 10l2.5 2.5 4.5-5" fill="none" stroke="#3c8a46" stroke-width="2.2"/>',
 holguras:'<rect x="3" y="6" width="7" height="12" fill="#e2672e"/><rect x="14" y="6" width="7" height="12" fill="#f6a56c"/><path d="M10 12h4M10 10v4M14 10v4" stroke="#30343a"/>',
 ajustes:'<circle cx="12" cy="12" r="5" fill="none" stroke="#4a4f57" stroke-width="3"/><g stroke="#4a4f57" stroke-width="3"><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/></g>',
 boceto:'<path d="M3 3h18v18H3z" fill="#f4f6f8" stroke="#c9ccd1"/><path d="M5 17c3-8 6 2 9-6" fill="none" stroke="#3c8a46" stroke-width="2"/><path d="M15 15l5-5 2 2-5 5h-2z" fill="#f4c724" stroke="#a88a0c"/>',
 cono:'<ellipse cx="12" cy="19" rx="8" ry="2.6" fill="#8e4bb5" stroke="#5a2b7a"/><polygon points="12,3 20,19 4,19" fill="#a46ad0" stroke="#5a2b7a"/>',
 toroide:'<ellipse cx="12" cy="12" rx="10" ry="6" fill="#f49b24" stroke="#a8620c"/><ellipse cx="12" cy="11" rx="4.5" ry="2.2" fill="#fff" stroke="#a8620c"/>',
 tapa:'<rect x="3" y="11" width="18" height="10" rx="2" fill="#e2672e" stroke="#9c3f14"/><rect x="2" y="5" width="20" height="4" rx="1.5" fill="#f6a56c" stroke="#9c3f14"/><rect x="5" y="9" width="14" height="2" fill="#f6a56c"/>',
 cuna:'<polygon points="3,20 21,20 3,6" fill="#3c8a46" stroke="#24572b"/>',
 paraboloide:'<path d="M4 20 C4 8 9 3 12 3 C15 3 20 8 20 20 Z" fill="#3c8a46" stroke="#24572b"/>',
 tubo:'<ellipse cx="12" cy="12" rx="9" ry="6" fill="#f49b24" stroke="#a8620c"/><ellipse cx="12" cy="11" rx="4" ry="2.4" fill="#fff" stroke="#a8620c"/>',
 ia:'<rect x="3" y="5" width="18" height="14" rx="4" fill="#3c8a46"/><circle cx="9" cy="12" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><path d="M12 2v3" stroke="#3c8a46" stroke-width="2"/>'
};
var TOOLS={
 caja:["caja","Caja","Formas básicas"],cilindro:["cilindro","Cilindro","Formas básicas"],esfera:["esfera","Esfera","Formas básicas"],semiesfera:["semiesfera","Media esfera","Formas básicas"],
 piramide:["piramide","Pirámide","Formas básicas"],texto:["texto","Texto","Formas básicas"],hueco:["hueco","Hueco","Inspector · tecla H"],agrupar:["agrupar","Agrupar","Barra superior · Ctrl+G"],
 alinear:["alinear","Alinear","Barra superior · L"],simetria:["simetria","Simetría","Barra superior · M"],plano:["plano","Plano de trabajo","Formas · tecla W"],rejilla:["rejilla","Rejilla de ajuste","Abajo a la derecha"],
 girar:["girar","Girar","Flechas curvas del objeto"],duplicar:["duplicar","Duplicar y repetir","Ctrl+D"],importar:["importar","Importar","Arriba a la derecha"],exportar:["exportar","Exportar","Arriba a la derecha · .STL"],apoyar:["apoyar","Apoyar en el plano","Tecla D"],
 ly_caja:["caja","Caja","Añadir forma"],ly_cilindro:["cilindro","Cilindro","Añadir forma"],ly_texto:["texto","Texto","Añadir forma"],ly_agrupar:["agrupar","Agrupar","Ctrl+G"],ly_exportar:["exportar","Exportar","STL o 3MF"],
 redondeo:["redondeo","Redondeo","Cinta · tecla B"],chaflan:["chaflan","Chaflán","Cinta · Mayús+B"],vaciar:["vaciar","Vaciar","Cinta o clic derecho"],rosca:["rosca","Rosca","Biblioteca de formas"],
 engranaje:["engranaje","Engranaje","Biblioteca de formas"],patron:["patron","Patrón · Círculo","Cinta · Patrón"],textoarco:["textoarco","Texto en arco","Propiedades del texto"],flexi:["flexi","Articulaciones flexi","Cinta"],
 dividir:["dividir","Dividir","Cinta · plano móvil"],colamilano:["colamilano","Cola de milano","Biblioteca de formas"],comprobar:["comprobar","Comprobar impresión","Grupo «Combinar»"],holguras:["holguras","Comprobar holguras","Grupo «Combinar»"],
 ajustes:["ajustes","Ajustes · Impresora","Rueda dentada del título"],cono:["cono","Cono","Formas básicas"],toroide:["toroide","Toroide","Formas básicas"],tubo:["tubo","Tubo","Formas básicas"],tapa:["tapa","Tapa","Cinta · tipos: por dentro, rosca…"],cuna:["cuna","Cuña","Añadir forma"],paraboloide:["paraboloide","Paraboloide","Añadir forma"],boceto:["boceto","Boceto · Extruir","Editor 3D → Boceto"],ia:["ia","Asistente de IA (MCP)","Copia local de layerling"]
};
function toolChips(keys){
  return '<div class="toolset">'+keys.map(function(k){var t=TOOLS[k];return '<div class="tool">'+(TIMG[k]?'<img src="'+TIMG[k]+'" alt="" class="real">':'<svg viewBox="0 0 24 24" aria-hidden="true">'+TI[t[0]]+'</svg>')+'<div><b>'+t[1]+'</b><small>'+t[2]+'</small></div></div>';}).join("")+'</div><p class="tools-note">Iconos capturados de Tinkercad y de Layerling; los que no aparecen en la cinta son orientativos. El aspecto puede variar con cada versión.</p>';
}
var TC_TOOLS={p01:["caja","rejilla","duplicar","texto","agrupar","exportar"],p02:["cilindro","tubo","caja","texto","alinear","agrupar"],p03:["caja","cilindro","hueco","texto","agrupar"],
 p04:["caja","plano","semiesfera","hueco","alinear","agrupar"],p05:["piramide","caja","hueco","girar","agrupar"],p06:["caja","girar","alinear","agrupar"],
 p08:["caja","rejilla","semiesfera","duplicar","agrupar"],p09:["esfera","cilindro","girar","simetria","agrupar"],p10:["importar","cilindro","plano","apoyar","texto","agrupar","exportar"],
 p11:["cono","duplicar","hueco","toroide","girar","alinear","agrupar"],p12:["caja","cilindro","duplicar","plano","texto","hueco","agrupar"]};
var TC_TIPS={p01:"Para que todas las marcas queden a la misma altura, seleccionarlas juntas y usar Alinear (L).",p02:"Si el texto queda enterrado, elevarlo con el cono negro superior hasta que apoye sobre la cara de la moneda (Z = 3 mm).",
 p03:"Comprobar en vista lateral que el cilindro hueco atraviesa la placa por completo antes de agrupar.",p04:"Trabajar cara a cara: tras cada cara, volver al plano por defecto con W y un clic en una zona vacía.",
 p05:"Mostrar la pieza con la cámara frontal para que la sección sea visible al alumnado.",p06:"Escribir el ángulo en el campo de rotación es más preciso que arrastrar la flecha curva.",
 p08:"Si los puntos no apoyan bien, bajar la rejilla a 0,1 mm para colocarlos con precisión.",
 p09:"Agrupar por partes (oxígeno con un enlace, luego el segundo) facilita corregir errores.",p10:"Si el modelo importado pesa demasiado, simplificarlo antes en el laminador o elegir una versión de menos detalle.",
 p11:"Si el asa queda flotando, bajarla con el cono negro hasta que toque la pared en toda su sección.",p12:"Seleccionar los ocho tetones y agruparlos antes de moverlos: así la retícula de 8 mm no se descoloca."};
/* Una solución posible: árbol de formas (forma, modo, medidas en mm, posición) */
var SOL={
 p01:[["Caja","Sólido","100 × 20 × 3","Base, Z = 0"],["Caja × 3 (marcas largas)","Sólido","0,8 × 10 × 1","X = 0, 50 y 100 · Z = 3"],["Caja × 8 (marcas cortas)","Sólido","0,8 × 6 × 1","Cada 10 mm · Z = 3"],["Texto 0 … 10","Sólido","Letra 4 · relieve 1","Bajo cada marca · Z = 3"]],
 p02:[["Cilindro (64 lados)","Sólido","Ø 35 × 3","Centro"],["Tubo (borde)","Sólido","Ø 35 · pared 2 · alto 1","Centrado · Z = 3"],["Caja × 2 (libro)","Sólido","9 × 12 × 1 · ±15°","Centro · Z = 3"],["Texto «1» y «BIBLIOCOIN»","Sólido","Letra 4 · relieve 0,8","Arriba y abajo del libro · Z = 3"]],
 p03:[["Caja (radio 3)","Sólido","60 × 25 × 4","Base"],["Cilindro","Hueco","Ø 6 × 6","A 7 mm del borde izquierdo · Z = −1"],["Texto (alias)","Sólido","Letra 8 · relieve 1","Zona derecha · Z = 4"]],
 p04:[["Caja (radio 2)","Sólido","25 × 25 × 25","Centro"],["Media esfera × 21","Hueco","Ø 5 · profundidad 2","1 a 6 puntos por cara; opuestas suman 7"]],
 p05:[["Pirámide","Sólido","50 × 50 × 35","Centro"],["Caja (corte)","Hueco","25 × 25 × 40","Cuadrante frontal derecho · Z = −1"],["Caja (cámara)","Hueco","8 × 6 × 5","Z = 12, cruzando las caras del corte"],["Caja (corredor)","Hueco","3 × 20 × 3 · girada 26°","Desde la cámara hacia fuera"]],
 p06:[["Caja (base)","Sólido","60 × 50 × 4","Base"],["Caja (respaldo)","Sólido","60 × 4 × 55 · girada 25°","A 12 mm del borde frontal · hundida 1"],["Caja (pestaña)","Sólido","60 × 3 × 5","Borde frontal · Z = 4"]],
 p08:[["Caja","Sólido","40 × 30 × 3","Base · rejilla 0,5"],["Media esfera × 6","Sólido","Ø 1,5 × 0,6","Matriz 2 × 3 · 2,5 entre puntos · Z = 3"]],
 p09:[["Esfera (oxígeno, roja)","Sólido","Ø 20","Centro"],["Cilindro × 2 (enlaces)","Sólido","Ø 4 × 22 · ± 52,25°","Desde el centro del oxígeno"],["Esfera × 2 (hidrógeno, blanca)","Sólido","Ø 12","Extremo de cada enlace"]],
 p10:[["Cilindro (base)","Sólido","Ø 50 × 4","Centro"],["Modelo importado","Sólido","Escala proporcional","Sobre la base · hundido 0,5"],["Texto (etiqueta)","Sólido","Letra 5 · relieve 1","Canto o cara superior"]],
 p11:[["Cono (64 lados)","Sólido","R base 27 · R sup. 37 · alto 85","Centro"],["Cono (interior)","Hueco","R base 24 · R sup. 34 · alto 85","Centrado · Z = 3"],["Toroide girado 90°","Sólido","Radio 18 · tubo 4","Lateral, mitad dentro de la pared · Z ≈ 45"]],
 p12:[["Caja","Sólido","31,8 × 15,8 × 9,6","Base"],["Cilindro × 8 (tetones)","Sólido","Ø 4,8 × 1,8","Retícula 2 × 4 cada 8 mm · Z = 9,6"],["Texto (nombre)","Sólido","Letra 5 · relieve 0,8","Cara lateral larga, centrado"],["Caja (pestaña, radio 2)","Sólido","8 × 8 × 3","En un extremo · Z = 0"],["Cilindro","Hueco","Ø 4 × 5","Centro de la pestaña"]],
 cs1:[["Tubo (64 lados)","Sólido","Ø 66 · pared 2 · alto 107","Z = 3"],["Cilindro (fondo)","Sólido","Ø 66 × 3","Z = 0"],["Caja × 6 (ranuras)","Hueco","4 × 6 × 24 · cada 60°","Media altura, atravesando la pared"],["Caja × 2 (carriles)","Sólido","4 × 6 × 95 · ranura 1,8","Interior, a 52 mm"],["Cilindro + tubo (tapa)","Sólido","Ø 66 × 3 · reborde Ø 61,6 × 5","Pieza aparte"],["Toroide y 4 cilindros","Sólido / Hueco","Ø 16 · orificios Ø 3 a 25 mm","Sobre la tapa"]],
 cs2:[["Cilindro vaciado","Sólido","Ø 66 × 112 · pared 1,6","Abierto arriba"],["Caja × 12 (ranuras)","Orificio","3 × 8 × 20 · Patrón círculo 6 + 6","Dos coronas, giro de 30°"],["Tapa de bayoneta","Sólido","generada · holgura 0,2","Pieza aparte"],["Toroide (argolla)","Sólido","Ø 18","Centro de la tapa"],["Orificios × 4","Orificio","Ø 3","Patrón de orificios en la tapa"]],
 r1:[["Polígono de 3 lados (prisma)","Sólido","Lado 22 · largo 45 · aristas R 3","De pie"],["Cilindro","Hueco","Ø 8,2 × 50","Centrado en el baricentro"]],
 r2:[["Caja (base)","Sólido","90 × 90 × 4","Base"],["Paraboloide o cono","Sólido","Ø 90 × 55","Centrado · Z = 4"],["Cono invertido (cráter)","Hueco","Ø 14 × 10","Cima"],["Cilindro (chimenea)","Hueco","Ø 6 × 45","Eje central"],["Esfera achatada (cámara)","Hueco","30 × 30 × 12","Z = 8"],["Caja (sección)","Hueco","90 × 45 × 60","Mitad frontal"]],
 r3:[["Cilindro (esfera)","Sólido","Ø 100 × 4","Centro"],["Caja × 13 (marcas)","Sólido","1,5 × 100 × 1 · girada θ","Centrada en el disco · Z = 4"],["Cilindro (recorte)","Hueco","Ø 80 × 6","Centro"],["Caja (mitad sur)","Hueco","100 × 50 × 6","Mitad inferior"],["Cuña (gnomon)","Sólido","50 × 3 × 37,7","Sobre la línea del mediodía"]],
 r4:[["Caja (placa frontal)","Sólido","52 × 26 × 2,5","De pie"],["Cilindro × 2","Hueco","Ø 16,4 × 5","Centros a ± 13 mm"],["Caja (cristal)","Hueco","12 × 5 × 5","Entre los orificios, arriba"],["Cilindro × 4","Hueco","Ø 2,2 × 5","Taladros M2 medidos (≈ 41 × 16)"],["Caja (pestaña)","Sólido","52 × 12 × 3","Borde superior, a 90°"],["Cuña (refuerzo)","Sólido","12 × 3 × 12","Entre placa y pestaña"]],
 r6:[["Caja (pala)","Sólido","90 × 2,5 × 30 · chaflán inferior","Delante del robot, a 3 mm del suelo"],["Caja × 2 (brazos)","Sólido","40 × 8 × 6","A los lados del chasis"],["Caja × 2 (ranura)","Hueco","40 × 1,8 × 10","A la altura de la placa del robot"],["Cuña × 2","Sólido","15 × 3 × 15","Refuerzo pala-brazo"]],
 r7:[["Caja (pala)","Sólido","120 × 3 × 35","Frontal"],["Caja × 2 (alas)","Sólido","25 × 3 × 35 · girada 45°","Extremos de la pala"],["Caja (soporte)","Sólido","50 × 15 × 4","Detrás de la pala"],["Caja redondeada × 2 (colisos)","Hueco","3,4 × 8 × 6","A la distancia medida entre taladros"],["Cuña (refuerzo)","Sólido","15 × 4 × 15","Soporte-pala"]],
 r8:[["Caja (base)","Sólido","80 × 40 × 6","Base"],["Caja × 2 (soportes)","Sólido","8 × 6 × 26","Laterales"],["Cilindro × 2","Hueco","Ø 4,8 × 10","Orificios de los soportes"],["Caja + cilindro (brazo y eje)","Sólido","90 × 8 × 5 · eje Ø 4","Eje entre los soportes"],["Semiesfera vaciada (cazoleta)","Sólido","Ø 18","Extremo del brazo"],["Cuña (tope)","Sólido","20 × 30 × 20","Base, delante del brazo"]],
 r9:[["Caja vaciada · Fondo Gridfinity","Sólido","84 × 42 × 35 · pared 1,2","Celdas 2 × 1"],["Separadores","Sólido","grosor 1,2","Transversales"],["Texto (etiqueta)","Sólido","Letra 6 · relieve 0,8","Frente"]],
 r10:[["Caja (base)","Sólido","160 × 90 × 3","Base"],["SVG importado (Andalucía)","Sólido","150 de ancho · extruido 2","Centrado · Z = 3"],["Trazos (límites)","Hueco","1 de ancho · 1 de fondo","Fronteras provinciales"],["Cilindro × 8 (capitales)","Sólido","Ø 3 × 1","Cada capital"],["Semiesferas (braille)","Sólido","Ø 1,5 × 0,6 · paso 2,5","Junto a cada capital"]],
 r5:[["Cilindro (base)","Sólido","Ø 65 × 2","Centro"],["Cilindro (marco)","Sólido","Ø 65 × 3,5","Centro"],["Cilindro","Hueco","Ø 57 × 4","Centro · deja el marco de 4 mm"],["Emblema (SVG o texto)","Sólido","Altura total 5","Centro"],["Toroide o tubo (anilla)","Sólido","Ø interior 5","Borde superior"]]
};
var DL={p01:"dp-01-regla",p03:"dp-03-identificador",p04:"dp-04-dado",p05:"dp-05-piramide",p06:"dp-06-soporte",p08:"dp-08-braille",
  p09:"dp-09-media-molecula-h2o",p10:"dp-10-base-remezcla",r1:"reto-01-adaptador-lapiz",r2:"reto-02-volcan-seccion",r3:"reto-03-reloj-sol",r4:"reto-04-soporte-hcsr04",r5:"reto-05-medalla",
  l01:"ly-01-portalapices",l04:"ly-04-esfera-reloj",l06:"ly-06-regla-40cm-dividida"};
var DL_NOTE={p09:"Media molécula cortada por el plano de los núcleos: imprimir dos copias sin soportes y unirlas.",p10:"La estrella es una figura de ejemplo: sustituirla por el modelo importado.",
  r2:"Mitad del volcán orientada con la cara de corte sobre la placa.",l06:"Las dos mitades se imprimen una junto a otra y encajan por la cola de milano (holgura 0,2 mm).",r3:"Gnomon calculado para 37° de latitud: ajustarlo a la del centro."};
function dlHTML(id){
  var f=DL[id]; if(!f) return "";
  return '<div class="dl"><img src="soluciones/img/'+f+'.jpg" alt="Vista previa del modelo '+f+'" loading="lazy" width="320" height="240">'+
    '<div><p class="small" style="margin:0 0 8px">'+(DL_NOTE[id]||"Modelo listo para abrir en Bambu Studio.")+'</p>'+
    '<a class="btn-dl" href="soluciones/stl/'+f+'.stl" download>⬇ Descargar STL</a> <a class="btn-dl alt" href="soluciones/scad/'+f+'.scad" download>⬇ Fuente OpenSCAD</a></div></div>';
}
function solHTML(id){
  var s=SOL[id],d=dlHTML(id); if(!s&&!d) return "";
  var tbl=s?'<div class="tbl" style="margin:12px 14px;box-shadow:none"><table style="min-width:0"><thead><tr><th>Forma</th><th>Modo</th><th>Medidas (mm)</th><th>Posición</th></tr></thead><tbody>'+
    s.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+(r[1]==="Hueco"?'<span class="tag" style="background:#e3e6ea">Hueco</span>':'<span class="tag" style="background:#fbe3dc;color:#9c3f14">Sólido</span>')+'</td><td>'+r[2]+'</td><td>'+r[3]+'</td></tr>';}).join("")+
    '</tbody></table></div><p class="tools-note">Seleccionar todo y agrupar (Ctrl+G) al final. Las medidas son orientativas: comprobar con la pieza impresa.</p>':"";
  return '<details class="ayuda"><summary>✅ Ayuda: una solución posible</summary>'+d+tbl+'</details>';
}
function practiceCard(p,i,o){
  var n=String(i+1).padStart(2,"0");
  return '<article class="task practice" id="'+o.pre+n+'" data-area="'+(AREA[p.id]||p.ar||"")+'">'+
    '<div>'+animSVG(p.id)+'<div class="anim-cap"><span>Evolución constructiva</span><span>3 pasos</span></div></div>'+
    '<div><div class="task-h"><h4>'+p.t+'</h4></div>'+
    '<div class="meta"><span class="code">'+o.code+'-'+n+'</span><span class="tag">'+p.a+'</span><span class="tag">'+o.level+'</span><span class="tag">'+o.app+'</span></div>'+
    '<p class="spec">'+p.s+'<br><span class="muted small">Técnica que introduce: '+p.tech+'</span></p>'+
    '<details class="ayuda"><summary>📋 Paso a paso</summary><ol class="steps">'+p.st.map(function(s){return "<li>"+s+"</li>";}).join("")+'</ol></details>'+
    '<details class="ayuda"><summary>🆘 Ayuda: pistas</summary><ul class="pist">'+p.tips.map(function(t){return "<li>"+t+"</li>";}).join("")+'</ul></details>'+
    '<details class="ayuda"><summary>🧰 Ayuda: herramientas e iconos</summary>'+toolChips(p.tools)+'</details>'+
    solHTML(p.id)+
    '<p style="margin:14px 0 0">'+chk(o.track+n)+'</p></div></article>';
}
function renderPractices(){
  var host=document.getElementById("practicas"),ly=document.getElementById("practicasLy");
  if(host) host.innerHTML=PR.map(function(p,i){p.tips=[p.n,TC_TIPS[p.id]];p.tools=TC_TOOLS[p.id];return practiceCard(p,i,{pre:"practica-",code:"DP",level:"Iniciación",app:"Tinkercad",track:"dp-"});}).join("");
  if(ly) ly.innerHTML=LY.map(function(p,i){return practiceCard(p,i,{pre:"layerling-",code:"LY",level:"Avanzado",app:"Layerling",track:"ly-"});}).join("");
}

/* ---------- 5. Retos (sección 06) ---------- */
var RT=[
 {id:"r1",t:"Adaptador ergonómico triangular para lápiz",a:"Inclusión PT/AL",
  spec:["Cuerpo de <b>45 mm</b> de longitud con sección triangular de <b>22 mm</b> de lado.","Aristas redondeadas con radio mínimo de 3 mm.","Canal pasante cilíndrico de <b>Ø 8,2 mm</b> centrado en el baricentro de la sección.","Pieza de prueba previa con canales de 8,0 · 8,2 · 8,4 mm para ajustar la tolerancia."],
  did:["Favorece el agarre en trípode y la motricidad fina en alumnado con dificultades de prensión.","Proyecto de aprendizaje-servicio: el alumnado de Secundaria diseña para el de Primaria o para el aula específica.","Introduce el concepto de tolerancia dimensional entre piezas que encajan."],
  est:["Crear un prisma triangular (Tinkercad: <em>Polígono</em> de 3 lados; Layerling: primitiva prismática o poligonal equivalente) de 45 mm de longitud.","Redondear las aristas con el parámetro de radio o combinando cilindros en los vértices.","Añadir un cilindro hueco de Ø 8,2 mm más largo que el cuerpo.","Seleccionar ambos y centrarlos con la herramienta Alinear.","Agrupar (sustracción) y exportar en <code>.STL</code>."],
  lam:["Imprimir de pie, con el canal en vertical: el orificio resulta circular y preciso.","Perfil <code>0.20mm Standard</code>, 3 perímetros y relleno del 15 %.","No requiere soportes."]},
 {id:"r2",t:"Maqueta de volcán o célula en sección",a:"Biología y Geología",
  spec:["Base de <b>90 × 90 mm</b> y 4 mm de espesor.","Relieve de <b>55 mm</b> de altura (cono de perfil suavizado o semiesfera achatada para la célula).","Cráter, chimenea y cámara magmática vaciados; en la célula, núcleo y orgánulos como piezas independientes.","Corte transversal a <b>90°</b> respecto a la base, por el plano que contiene el eje."],
  did:["Hace visible la estructura interna: cámara magmática, chimenea, cráter y coladas.","Versión celular: comparación entre célula animal y vegetal con orgánulos encajables.","Permite relacionar el modelo con el relieve volcánico de la península y de Canarias."],
  est:["Crear la base con una caja de 90 × 90 × 4 mm.","Añadir un cono o paraboloide de 55 mm de altura centrado sobre la base.","Restar un cono invertido (cráter), un cilindro estrecho (chimenea) y un elipsoide (cámara).","Restar una caja de 90 × 45 × 60 mm que cubra media maqueta para obtener la sección.","Agrupar y exportar. Como alternativa, cortar la pieza completa en Bambu Studio."],
  lam:["Imprimir la mitad con la cara de corte apoyada en la placa: no necesita soportes.","Perfil <code>0.28mm Extra Draft</code> o <code>0.20mm Standard</code>, relleno del 10 %.","Colorear el interior después o cambiar de filamento por capas si se imprime en horizontal."]},
 {id:"r3",t:"Reloj de sol horizontal calibrado para Andalucía",a:"Geografía y Física",
  spec:["Esfera circular de <b>Ø 100 × 4 mm</b>.","Trece marcas horarias en relieve de 1 mm, de las 6 a las 18 h solares.","Ángulo de cada marca respecto a la línea del mediodía: tan θ = sen φ · tan(15° · t).","Gnomon triangular central de 3 mm de espesor con su arista inclinada a <b>37°</b>, igual a la latitud."],
  did:["Relaciona latitud, orientación y movimiento aparente del Sol.","Aplicación de la trigonometría en 4.º de ESO: cálculo de las marcas para φ = 37° (1 h: 9,2° · 2 h: 19,2° · 3 h: 31,0° · 4 h: 46,2° · 5 h: 66,0° · 6 h: 90°).","El gnomon puede ajustarse a la latitud de cada localidad (Cádiz 36,5° · Sevilla 37,4° · Córdoba 37,9°).","La lectura corresponde a la hora solar local; su comparación con la hora oficial introduce el huso horario, la longitud y la ecuación del tiempo."],
  est:["Crear el disco de Ø 100 × 4 mm.","Para cada marca, crear una barra fina que atraviese todo el diámetro centrada en el disco y girarla el ángulo θ calculado.","Restar un cilindro central de Ø 80 mm y una caja sobre la mitad sur para conservar solo los extremos útiles de las marcas.","Crear el gnomon con una cuña de 50 mm de base y 37,7 mm de altura (50 · tan 37°) y alinearlo con la línea del mediodía.","Agrupar y exportar."],
  lam:["Imprimir en una sola pieza, con el disco sobre la placa; la cuña no presenta voladizos.","Perfil <code>0.20mm Standard</code> y relleno del 15 %.","El PLA se reblandece con la exposición solar continuada: para una instalación exterior permanente, valorar PETG."]},
 {id:"r4",t:"Soporte frontal para sensor ultrasónico HC-SR04",a:"Robótica · Escuela 4.0",
  spec:["Placa frontal de <b>52 × 26 × 2,5 mm</b> para un módulo de 45 × 20 mm.","Dos orificios de <b>Ø 16,4 mm</b> a <b>26 mm</b> entre centros, a la altura de los transductores.","Ranura de <b>12 × 5 mm</b> entre los orificios para el cristal oscilador, que sobresale por delante del módulo.","Cuatro taladros de <b>Ø 2,2 mm</b> para tornillos M2 en las posiciones de los del módulo (≈ 41 × 16 mm; medir con pie de rey).","Pestaña de fijación en el borde <b>superior</b>: el inferior queda libre para los cuatro pines (VCC, Trig, Echo, GND)."],
  did:["Integra el diseño con los kits de robótica: medición de distancias y detección de obstáculos.","Diseñar a partir del objeto real: el cristal y los pines obligan a observar antes de modelar.","Ajuste a presión, tolerancias y tornillería normalizada (M2 y M3)."],
  est:["Medir el módulo: placa, diámetro de los transductores, distancia entre centros, cristal y taladros.","Crear la placa de 52 × 26 × 2,5 mm y dos cilindros huecos de Ø 16,4 mm separados 26 mm.","Añadir una caja hueca de 12 × 5 mm centrada entre los orificios para el cristal.","Añadir cuatro cilindros huecos de Ø 2,2 mm en las posiciones medidas de los taladros.","Añadir en el borde superior una pestaña de 52 × 12 × 3 mm a 90° con dos orificios de Ø 3,2 mm y un refuerzo triangular; agrupar y exportar."],
  lam:["Imprimir con la placa frontal apoyada: los orificios salen redondos.","Perfil <code>0.20mm Standard</code>, 3 perímetros y relleno del 20 %.","Imprimir antes solo la placa frontal para comprobar el encaje del módulo."]},
 {id:"r5",t:"Medalla conmemorativa del centro en 3 niveles de altura",a:"Eventos STEAM",
  spec:["Base de <b>Ø 65 × 2 mm</b>.","Marco perimetral elevado hasta <b>3,5 mm</b> de altura total.","Emblema central hasta <b>5 mm</b> de altura total.","Anilla superior con orificio interior de <b>Ø 5 mm</b>."],
  did:["Reconocimiento en ferias STEAM, jornadas de puertas abiertas o el 11 de febrero (Día de la Mujer y la Niña en la Ciencia).","Trabajo de identidad visual del centro y del concepto de capa como unidad de fabricación.","Permite obtener una pieza en tres colores sin necesidad de AMS."],
  est:["Crear la base con un cilindro de Ø 65 × 2 mm.","Construir el marco restando a un cilindro de Ø 65 × 3,5 mm otro cilindro hueco de Ø 57 mm.","Importar el emblema en <code>.SVG</code> (o construirlo con primitivas) y extruirlo hasta 5 mm de altura.","Añadir la anilla con un toroide o un cilindro con orificio de Ø 5 mm.","Agrupar y exportar."],
  lam:["En la pestaña <b>Vista previa</b>, añadir un cambio de filamento o una pausa en la primera capa por encima de 2 mm y otra por encima de 3,5 mm.","Sin AMS, cambiar el filamento manualmente durante cada pausa.","Perfil <code>0.20mm Standard</code>; las alturas de 2 y 3,5 mm coinciden con límites de capa."]},
 {id:"r6",t:"Pala empujadora para micro:Maqueen Lite",a:"Robótica · Escuela 4.0",
  spec:["Pala frontal de <b>90 × 30 mm</b> y 2,5 mm de espesor, a <b>3 mm</b> del suelo.","Dos brazos de 40 mm que abrazan el borde de la placa del robot con una ranura de <b>1,8 mm</b> (placa de 1,6 mm).","Huecos que dejan libres el sensor ultrasónico y los sensores de línea.","Medidas de partida orientativas: verificar el ancho del chasis y la altura de la placa con pie de rey."],
  did:["Retos de sumo o de recogida de objetos con micro:bit.","Diseño a partir de un objeto real: medir, prototipar, probar y corregir.","Holgura de encaje y equilibrio entre rigidez y peso."],
  est:["Medir el ancho del chasis, el grosor de la placa (≈ 1,6 mm) y su altura sobre el suelo.","Crear la pala: caja de 90 × 30 × 2,5 mm con chaflán inferior, o un tubo de radio 60 mm cortado a 90° para que sea curva.","Crear dos brazos de 40 × 8 × 6 mm con una ranura hueca de 1,8 mm a la altura de la placa.","Unir pala y brazos con refuerzos triangulares y abrir los huecos de los sensores.","Imprimir antes una pieza corta solo con la ranura para ajustar el encaje."],
  lam:["Imprimir con la pala apoyada sobre su cara trasera; soportes solo bajo la ranura si hacen falta.","PLA, <code>0.20mm Standard</code>, 4 perímetros y relleno del 25 %: la pala recibe golpes.","Brim si los brazos tienen poca superficie de apoyo."]},
 {id:"r7",t:"Pala empujadora atornillada para micro:Maqueen Plus V2",a:"Robótica · Escuela 4.0",
  spec:["Pala de <b>120 × 35 mm</b> y 3 mm de espesor con alas laterales a 45°.","Fijación con tornillos <b>M3</b> a los puntos de montaje delanteros del robot, con colisos de 8 mm para ajustar la altura.","Altura libre al suelo de <b>3–4 mm</b>, sin tapar el ultrasonido ni los sensores de línea.","Modelo paramétrico: medir antes la separación de los taladros del robot."],
  did:["Retos de empuje y de sumo con la versión Plus.","Tornillería normalizada y colisos para ajustar la posición.","Comparar con la pala de Maqueen Lite: dos robots, dos soluciones de fijación."],
  est:["Medir con pie de rey la distancia entre los taladros delanteros y su altura sobre el suelo.","Crear la pala con una caja de 120 × 3 × 35 mm y dos alas de 25 mm giradas 45°.","Crear el soporte: placa de 50 × 15 × 4 mm con dos colisos (caja hueca redondeada de 3,4 × 8 mm) a la distancia medida.","Unir soporte y pala con un refuerzo triangular y redondear las aristas expuestas.","Agrupar, exportar y montar con dos tornillos M3 y tuercas."],
  lam:["Imprimir la pala tumbada, con la cara frontal sobre la placa.","PLA o PETG, 4 perímetros, relleno del 25–30 %.","Colisos en vertical para que salgan limpios sin soportes."]},
 {id:"r8",t:"Catapulta con bisagra impresa en una sola pieza",a:"Física · Tecnología",
  spec:["Base de <b>80 × 40 × 6 mm</b> con dos soportes laterales.","Brazo de <b>90 mm</b> con cazoleta de Ø 18 mm unido a la base por una <b>bisagra impresa en el sitio</b>: eje de Ø 4 mm en orificios de Ø 4,8 mm.","Tope inclinado que limita el recorrido del brazo a 45°.","Propulsión con una goma elástica entre el brazo y la base."],
  did:["Energía potencial elástica, palancas y tiro parabólico.","Alcance según el ángulo del tope: tabla de datos y gráfica.","Tolerancias: la bisagra solo gira si la holgura es suficiente."],
  est:["Crear la base y dos soportes con un orificio de Ø 4,8 mm.","Crear el brazo con un eje de Ø 4 mm que atraviese los soportes (0,4 mm de holgura por lado).","Añadir la cazoleta: semiesfera vaciada de Ø 18 mm en el extremo del brazo.","Añadir el tope inclinado y dos ganchos para la goma.","Revisar holguras (Layerling: «Comprobar holguras») y exportar como una sola pieza."],
  lam:["Imprimir en una pieza con el brazo en horizontal.","<code>0.20mm Standard</code>; soportes solo bajo la cazoleta si es necesario, nunca dentro de la bisagra.","Al terminar, girar el brazo con suavidad para liberar la bisagra."]},
 {id:"r9",t:"Organizador modular Gridfinity para el aula",a:"Organización de aula · Matemáticas",
  spec:["Cubetas sobre una retícula de <b>42 × 42 mm</b> (estándar Gridfinity).","Base de 3 × 2 celdas (126 × 84 mm) y cubetas de 1 × 1, 2 × 1 y 1 × 2 celdas.","Alturas en múltiplos de 7 mm y separadores interiores para rotuladores, gomas y tarjetas.","Etiqueta frontal con el contenido en relieve."],
  did:["Múltiplos, áreas y volúmenes: cuántas cubetas caben y cuánto material ocupan.","Diseño de sistemas modulares y normalizados.","Producto útil para el aula, mejorable por versiones."],
  est:["Layerling: crear una caja de 84 × 42 × 35 mm, «Vaciar» con el lado de arriba abierto y activar «Fondo Gridfinity».","Añadir «Separadores» según el material que se guarde.","Añadir una etiqueta con texto en relieve de 0,8 mm en el frente.","Tinkercad: importar una base Gridfinity con licencia que permita remezcla y diseñar solo las cubetas.","Exportar cada pieza por separado."],
  lam:["Imprimir las cubetas de pie, sin soportes.","<code>0.20mm Standard</code>, 2 perímetros y relleno del 10 %.","Repartir varias cubetas en la misma placa."]},
 {id:"r10",t:"Mapa táctil de Andalucía con relieve y braille",a:"Geografía · Inclusión PT/AL",
  spec:["Base de <b>160 × 90 × 3 mm</b> con el contorno de Andalucía en relieve de 2 mm.","Las ocho provincias separadas por surcos de 1 mm.","Capitales marcadas con un punto de Ø 3 mm y su inicial en braille (puntos de Ø 1,5 × 0,6 mm a 2,5 mm).","Leyenda en relieve para la persona que acompaña."],
  did:["Geografía accesible para alumnado con discapacidad visual.","Escala, contornos y simplificación cartográfica.","Validación con la ONCE o con el equipo de orientación."],
  est:["Obtener el contorno en SVG de una fuente con licencia libre (por ejemplo, Wikimedia Commons) y simplificarlo.","Importar el SVG, extruirlo 2 mm sobre la base y escalarlo a 150 mm de ancho.","Restar los límites provinciales con trazos huecos de 1 mm.","Añadir los puntos de las capitales y el braille con la rejilla a 0,5 mm (práctica de la ficha en braille).","Agrupar y exportar."],
  lam:["Imprimir plano con <code>0.12mm Fine</code> para que el braille sea legible.","Cambio de color en la capa de 3 mm para destacar el relieve (pausa en Vista previa).","Probar el tacto del braille con una persona usuaria antes de hacer más copias."]}
];

function renderRetos(){
  var host=document.getElementById("listaRetos"); if(!host) return;
  var li=function(a){return a.map(function(x){return "<li>"+x+"</li>";}).join("");};
  host.innerHTML=RT.map(function(r,i){
    var n=String(i+1).padStart(2,"0");
    return '<details class="task reto" id="reto-'+n+'" data-area="'+AREA[r.id]+'">'+
      '<summary><i class="px" data-px="hotend"></i><h3 class="rt" style="margin:0">Reto '+n+' · '+r.t+'</h3><span class="tog" aria-hidden="true">+</span>'+
      '<span class="rs"><span class="code">R-'+n+'</span><span class="tag">'+r.a+'</span><span class="tag">Avanzado</span><span class="tag">Tinkercad / Layerling</span></span></summary>'+
      '<div class="reto-body">'+
        '<div><h4 class="rh">(5) Evolución por fases</h4>'+animSVG(r.id)+'<div class="anim-cap"><span>Clic o Intro para pausar</span><span>3 pasos</span></div></div>'+
        '<div>'+
          '<div class="rsec"><h4 class="rh">(1) Especificación técnica</h4><ul>'+li(r.spec)+'</ul></div>'+
          '<div class="rsec"><h4 class="rh">(2) Aplicación didáctica</h4><ul>'+li(r.did)+'</ul></div>'+
          '<div class="rsec"><h4 class="rh">(3) Estrategia constructiva · Tinkercad y Layerling</h4><ol>'+li(r.est)+'</ol></div>'+
          '<div class="rsec"><h4 class="rh">(4) Laminado en Bambu P1S</h4><ul>'+li(r.lam)+'</ul></div>'+
        '</div>'+
        '<div style="grid-column:1/-1">'+solHTML(r.id)+'</div>'+
        '<div class="reto-foot">'+chk("reto-"+n,"Marcar reto como completado")+'</div>'+
      '</div></details>';
  }).join("");
}

/* ---------- 5b. Guías visuales anotadas (esquemas propios) ---------- */
var WK_STUDIO=[
 {n:"0",t:"La interfaz de un vistazo",own:"img/bambu/interfaz.jpg",w:1400,h:757,wide:1,
  pins:[[7,5.3,"Preparar · Previsualizar · Dispositivo","d"],[6,17,"Impresora, placa y boquilla"],[6,37,"Filamentos del proyecto"],[13,46.5,"Proceso: 0.20mm Standard"],[62,9.5,"Herramientas: añadir, escalar, cortar, texto","d"],[55,58,"Modelo sobre la placa"],[87,5.3,"Laminar placa","l"],[90,92,"Datos del objeto","l"]],
  p:"La ventana se organiza en pestañas superiores, un panel de ajustes a la izquierda, la barra de herramientas sobre la vista 3D y los botones de laminar e imprimir a la derecha."},
 {n:"1",t:"Elegir impresora, filamento y proceso",svg:"g1",
  pins:[[14,16,"Impresora: Bambu Lab P1S 0.4"],[14,26,"Placa: Textured PEI"],[14,36,"Filamento: PLA"],[14,46,"Proceso: 0.20mm Standard"]],
  p:"Revisar estos ajustes antes de cada laminado."},
 {n:"2",t:"Añadir el modelo",svg:"g2",
  pins:[[31,12,"Añadir modelo (.stl, .3mf, .step, .obj)"],[88,65,"Abrir","l"]],
  p:"También se puede arrastrar el archivo a la ventana."},
 {n:"3",t:"Laminar la placa",svg:"g3",
  pins:[[84,4,"Laminar placa","l"]],
  p:"Con varias placas, el desplegable ofrece «Laminar todo»."},
 {n:"4",t:"Revisar la vista previa",svg:"g4",
  pins:[[31,5,"Vista previa"],[34,40,"Tipo de línea y consumo (g)"],[97,62,"Deslizador de capas","l"]],
  p:"Recorrer las capas y comprobar la primera, los soportes y el material."},
 {n:"5",t:"Enviar a la impresora",svg:"g5",
  pins:[[94,4,"Imprimir placa","l"],[78,36,"Elegir la impresora","l"],[46,57,"Nivelación de la cama"],[86,77,"Enviar","l"]],
  p:"La impresora debe estar vinculada a la cuenta (ver Conectividad)."},
 {n:"6",t:"Alternativa: tarjeta microSD",svg:"g6",
  pins:[[80,30,"Exportar archivo laminado de placa","l"]],
  p:"Copiar el archivo a la microSD y elegirlo en la pantalla: Archivos → Tarjeta SD."}
];
var WK_HANDY=[
 {n:"1",t:"Crear la cuenta",svg:"login",
  pins:[[14,18,"Iniciar sesión / Registrarse"],[50,38,"Correo del centro"],[44,70,"Crear cuenta","l"]],
  p:"La misma cuenta se usa en Bambu Handy y en todos los ordenadores del aula."},
 {n:"2",t:"Vincular la impresora en Bambu Handy",svg:"handy",
  pins:[[50,69,"+ Vincular impresora"]],
  p:"Dispositivos → + Vincular impresora. Después aparece en Bambu Studio al iniciar sesión."},
 {n:"3",t:"Vincular desde Bambu Studio",svg:"d1",
  pins:[[46,5,"Pestaña Dispositivo"],[14,22,"Vincular con código PIN"]],
  p:"El código PIN aparece en la pantalla de la impresora: Ajustes → Red."},
 {n:"4",t:"Supervisar y controlar",svg:"d2",
  pins:[[42,30,"Cámara en directo","l"],[88,25,"Temperaturas y luz","l"],[40,72,"Progreso, pausa y parada"]],
  p:"Bambu Studio y Bambu Handy muestran la misma información."}
];
function wkMedia(c){
  if(c.svg) return c.svg.indexOf("tcc-")===0?tcClassUI(c.svg.slice(4)):c.svg==="login"?loginUI():c.svg==="handy"?handyBindSVG():bsUI(c.svg);
  return '<img src="'+c.own+'" width="'+c.w+'" height="'+c.h+'" loading="lazy" alt="Captura propia de Bambu Studio: '+c.t+'">';
}
function wkCard(c){
  var pins=c.pins.map(function(p,j){return '<span class="pin '+(p[3]||"")+'" style="left:'+p[0]+'%;top:'+p[1]+'%"><b>'+(j+1)+'</b><span>'+p[2]+'</span></span>';}).join("");
  var leg='<ol class="legend">'+c.pins.map(function(p){return "<li>"+p[2]+"</li>";}).join("")+'</ol>';
  return '<figure class="wk'+(c.wide?" wide":"")+(c.nolab?" nolab":"")+'"><h4><span class="num">'+c.n+'</span>'+c.t+'</h4>'+
    '<div class="wk-img">'+wkMedia(c)+pins+'</div>'+
    leg+'<p>'+c.p+'</p><figcaption>'+(c.cap||(c.own?'Captura propia de Bambu Studio en Windows':'Esquema propio de la interfaz, simplificado'))+'</figcaption></figure>';
}
function renderWiki(){
  var a=document.getElementById("guiaStudio"),b=document.getElementById("guiaHandy");
  if(a) a.innerHTML=WK_STUDIO.map(wkCard).join("");
  if(b) b.innerHTML=WK_HANDY.map(wkCard).join("");
}

/* ---------- 5c. Esquemas de interfaz para las prácticas del laminador ---------- */
function MK(x,y,n){return '<g class="mk"><circle cx="'+x+'" cy="'+y+'" r="10"/><text x="'+x+'" y="'+(y+4)+'" text-anchor="middle">'+n+'</text></g>';}
function BOX(x,y,w,h,d){var dx=f1(d*.17),dy=-f1(d*.6);
  return P(x+","+(y-h)+" "+(x+w)+","+(y-h)+" "+(x+w+dx)+","+(y-h+dy)+" "+(x+dx)+","+(y-h+dy),"ui-objT")+
    P((x+w)+","+y+" "+(x+w+dx)+","+(y+dy)+" "+(x+w+dx)+","+(y-h+dy)+" "+(x+w)+","+(y-h),"ui-objS")+R(x,y-h,w,h,"ui-obj");}

/* ---------- Motor 3D mínimo: perspectiva real, caras ocultas y sombreado ---------- */
var V3=(function(){
  function hex(c){c=c.replace("#","");return [parseInt(c.substr(0,2),16),parseInt(c.substr(2,2),16),parseInt(c.substr(4,2),16)];}
  function shade(c,k){var r=hex(c);return "rgb("+r.map(function(v){return Math.max(0,Math.min(255,Math.round(v*k)));}).join(",")+")";}
  function camera(o){var e=o.pitch*Math.PI/180,y=o.yaw*Math.PI/180,cy=Math.cos(y),sy=Math.sin(y),ce=Math.cos(e),se=Math.sin(e),D=o.dist,F=o.F;
    return function(p){var x=p[0]*cy-p[1]*sy,yy=p[0]*sy+p[1]*cy,z=p[2]-(o.tz||0);var zc=yy*ce-z*se+D,yc=yy*se+z*ce;return [o.cx+F*x/zc,o.cy-F*yc/zc,zc];};}
  var L=(function(){var v=[-0.45,-0.75,0.95],n=Math.hypot(v[0],v[1],v[2]);return v.map(function(a){return a/n;});})();
  function box(x,y,z,w,d,h,col,ex){var X=x+w,Y=y+d,Z=z+h;return [
    [[x,y,z],[x,Y,z],[X,Y,z],[X,y,z]],[[x,y,Z],[X,y,Z],[X,Y,Z],[x,Y,Z]],[[x,y,z],[X,y,z],[X,y,Z],[x,y,Z]],
    [[X,Y,z],[x,Y,z],[x,Y,Z],[X,Y,Z]],[[x,Y,z],[x,y,z],[x,y,Z],[x,Y,Z]],[[X,y,z],[X,Y,z],[X,Y,Z],[X,y,Z]]].map(function(f){return {p:f,c:col,ex:ex};});}
  function lathe(cx,cy,z0,prof,n,col,ex){var out=[],k,i;
    for(i=0;i<prof.length-1;i++)for(k=0;k<n;k++){var a=k*2*Math.PI/n,b=(k+1)*2*Math.PI/n,r1=prof[i][0],z1=prof[i][1],r2=prof[i+1][0],z2=prof[i+1][1];
      out.push({p:[[cx+r1*Math.cos(a),cy+r1*Math.sin(a),z0+z1],[cx+r2*Math.cos(a),cy+r2*Math.sin(a),z0+z2],[cx+r2*Math.cos(b),cy+r2*Math.sin(b),z0+z2],[cx+r1*Math.cos(b),cy+r1*Math.sin(b),z0+z1]],c:col,ex:ex,seg:[i,k]});}
    var top=prof[prof.length-1];if(top[0]>0){var cap=[];for(k=0;k<n;k++){var t=k*2*Math.PI/n;cap.push([cx+top[0]*Math.cos(t),cy+top[0]*Math.sin(t),z0+top[1]]);}out.push({p:cap,c:col,ex:ex});}
    return out;}
  function rotX(faces,ang,c){var a=ang*Math.PI/180,ca=Math.cos(a),sa=Math.sin(a);faces.forEach(function(f){f.p=f.p.map(function(q){var y=q[1]-c[1],z=q[2]-c[2];return [q[0],c[1]+y*ca-z*sa,c[2]+y*sa+z*ca];});});return faces;}
  function render(cam,faces,opt){opt=opt||{};var pr=[];
    faces.forEach(function(f){var P2=f.p.map(cam),area=0;for(var i=0;i<P2.length;i++){var a=P2[i],b=P2[(i+1)%P2.length];area+=a[0]*b[1]-b[0]*a[1];}
      if(!f.both&&area>=0)return;
      var u=[f.p[1][0]-f.p[0][0],f.p[1][1]-f.p[0][1],f.p[1][2]-f.p[0][2]],v=[f.p[2][0]-f.p[0][0],f.p[2][1]-f.p[0][1],f.p[2][2]-f.p[0][2]];
      var n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],nl=Math.hypot(n[0],n[1],n[2])||1,dot=(n[0]*L[0]+n[1]*L[1]+n[2]*L[2])/nl;
      var depth=P2.reduce(function(s,q){return s+q[2];},0)/P2.length;
      pr.push({d:depth+(f.bias||0),s:'<polygon points="'+P2.map(function(q){return q[0].toFixed(1)+","+q[1].toFixed(1);}).join(" ")+'" fill="'+(f.flat?f.c:shade(f.c,0.62+0.42*Math.max(0,dot)))+'" stroke="'+(f.stroke||shade(f.c,0.45))+'" stroke-width="'+(f.sw||0.6)+'" stroke-linejoin="round"'+(f.ex||"")+'/>'});});
    pr.sort(function(a,b){return b.d-a.d;});return pr.map(function(x){return x.s;}).join("");}
  function plate(cam,o){var s=o.size||128,f=box(-s,-s,-4,2*s,2*s,4,o.edge||"#24262b");f[1].c=o.top;f[1].flat=1;f[1].stroke=o.line;var out=render(cam,f);
    var g="",st=o.step||32;for(var v=-s+st;v<s;v+=st){var a=cam([v,-s,0.1]),b=cam([v,s,0.1]),c=cam([-s,v,0.1]),d=cam([s,v,0.1]);
      g+='<line x1="'+a[0].toFixed(1)+'" y1="'+a[1].toFixed(1)+'" x2="'+b[0].toFixed(1)+'" y2="'+b[1].toFixed(1)+'"/><line x1="'+c[0].toFixed(1)+'" y1="'+c[1].toFixed(1)+'" x2="'+d[0].toFixed(1)+'" y2="'+d[1].toFixed(1)+'"/>';}
    return out+'<g stroke="'+o.line+'" stroke-width="'+(o.lw||0.6)+'">'+g+'</g>';}
  function pt(cam,p){var q=cam(p);return [+q[0].toFixed(1),+q[1].toFixed(1)];}
  return {camera:camera,box:box,lathe:lathe,rotX:rotX,render:render,plate:plate,pt:pt,shade:shade};
})();
/* Escena de laminador: placa y objetos en perspectiva coherente */
var VOL=[[45,0],[38,10],[28,24],[18,40],[11,52],[9,55]];
function bsScene(v,dark){
  var cam=V3.camera({cx:305,cy:166,F:540,dist:660,pitch:34,yaw:-20}),OR="#e2672e",s="",f=[];
  s+=V3.plate(cam,dark?{top:"#2b2f37",line:"#454b55",edge:"#1a1d22"}:{top:"#3b3e45",line:"#5c616b",edge:"#24262b"});
  var g=dark?"#a8b0ba":OR;
  if(v==="bs01"||v==="g4"||v==="ls03"){for(var k=0;k<15;k++)f=f.concat(V3.box(-35,-35,k*3,70,70,3,dark?(k%2?"#cdd3da":"#a8b0ba"):(k%2?"#f3c34b":OR)));}
  else if(v==="bs02"){f=V3.box(-30,-20,0,60,40,30,OR);}
  else if(v==="bs03"||v==="g2"){f=V3.lathe(0,0,0,VOL,28,OR);}
  else if(v==="bs04"){f=V3.box(-10,-10,0,20,20,40,OR).concat(V3.box(-40,-12,40,80,24,10,OR));
    [[-30,-6],[-30,6],[30,-6],[30,6]].forEach(function(q){f=f.concat(V3.box(q[0]-1.5,q[1]-1.5,0,3,3,40,"#2f9a52"));});}
  else if(v==="bs05"){for(var r=0;r<2;r++)for(var c=0;c<3;c++)f=f.concat(V3.box(-90+c*64,-45+r*52,0,44,30,14,OR));}
  else if(v==="ls01"){f=V3.lathe(0,0,0,[[0,0],[22,4],[34,14],[40,30],[34,46],[22,56],[0,60]],22,"#a8b0ba");f.forEach(function(x){if(x.seg&&((x.seg[0]===2&&x.seg[1]%7===1)||(x.seg[0]===3&&x.seg[1]%9===4)))x.c="#e0453a";});}
  else if(v==="ls02"){f=V3.rotX(V3.box(-40,-25,20,80,50,24,"#cdd3da"),-24,[0,0,32]);[[-30,-14],[-10,-14],[10,-14],[30,-14],[-30,6],[30,6]].forEach(function(q){f=f.concat(V3.box(q[0]-1,q[1]-1,0,2,2,q[1]<0?16:30,"#e9e3c9"));});}
  else {f=V3.box(-25,-25,0,50,50,40,OR);}
  s+=V3.render(cam,f);
  if(v==="bs02"){var cs=[[-32,-22,32],[32,-22,32],[32,22,32],[-32,22,32]].map(function(p){return V3.pt(cam,p);});
    s+='<polygon points="'+cs.map(function(q){return q.join(",");}).join(" ")+'" fill="none" stroke="#3b82f6" stroke-dasharray="4 3"/>'+cs.map(function(q){return '<rect x="'+(q[0]-4)+'" y="'+(q[1]-4)+'" width="8" height="8" fill="#fff" stroke="#3b82f6" stroke-width="1.5"/>';}).join("");}
  if(v==="bs03"){var pl=[[0,-62,-2],[0,62,-2],[0,62,72],[0,-62,72]].map(function(p){return V3.pt(cam,p).join(",");}).join(" ");s+='<polygon points="'+pl+'" fill="#3b82f6" fill-opacity=".22" stroke="#3b82f6" stroke-width="1.5"/>';}
  if(v==="bs04"){var tp=V3.pt(cam,[0,-12,45]);s+='<text x="'+tp[0]+'" y="'+(tp[1]+3)+'" font-family="Arial" font-weight="800" font-size="8" fill="#5a1f06" text-anchor="middle">3.º B</text>';}
  if(v==="bs05"){var nm=["A1","A2","A3","A4","A5","A6"];for(var r3=0;r3<2;r3++)for(var c3=0;c3<3;c3++){var q=V3.pt(cam,[-68+c3*64,-30+r3*52,14]);s+='<text x="'+q[0]+'" y="'+(q[1]+3)+'" font-family="Arial" font-weight="800" font-size="8" fill="#5a1f06" text-anchor="middle">'+nm[r3*3+c3]+'</text>';}}
  return s;
}
function PANEL(x,y,w,rows){var s=R(x,y,w,16+rows.length*15,"ui-panel",4);rows.forEach(function(r,i){s+=T(x+8,y+14+i*15,r,i?"ui-t":"ui-h",i?8.5:9,"start");});return s;}
function bsUI(v){
  var prev=v==="bs01"||v==="g4",dev=v==="d1"||v==="d2",s=R(0,0,480,300,"ui-win")+R(0,0,480,24,"ui-bar");
  var tab=dev?2:(prev?1:0);
  s+=T(14,16,"Inicio","ui-tab",10,"start")+T(64,16,"Preparar","ui-tab"+(tab===0?" on":""),10,"start")+T(124,16,"Vista previa","ui-tab"+(tab===1?" on":""),10,"start")+T(196,16,"Dispositivo","ui-tab"+(tab===2?" on":""),10,"start");
  s+=R([62,122,194][tab],21,[46,60,58][tab],2,"ui-btn");
  s+=R(380,4,46,16,"ui-btn",8)+T(403,15,"Laminar","ui-btnt",8.5)+R(430,4,44,16,prev||v==="g5"||v==="g6"?"ui-btn":"ui-ic",8)+T(452,15,"Imprimir",prev||v==="g5"||v==="g6"?"ui-btnt":"ui-ict",8.5);
  if(dev){
    s+=R(0,24,130,276,"ui-side")+T(10,44,v==="d1"?"Sin impresora":"P1S · Aula 3","ui-h",9,"start");
    if(v==="d1"){s+=R(8,56,114,20,"ui-btn",4)+T(65,70,"Vincular con código PIN","ui-btnt",7.5)+R(8,82,114,20,"ui-field",4)+T(65,96,"Vincular con código de acceso","ui-t",7)+R(160,60,300,170,"ui-cam",6)+T(310,150,"Sin conexión con la impresora","ui-h",10);}
    else{s+=R(8,52,114,22,"ui-field",4)+R(14,58,8,8,"ui-swG",4)+T(28,67,"En línea · imprimiendo","ui-t",7.5,"start");
      s+=R(150,40,210,140,"ui-cam",6)+R(170,150,170,8,"ui-cbed")+R(232,118,40,32,"ui-sw")+R(242,62,24,20,"ui-chead",3)+T(160,54,"● EN DIRECTO","ui-live",7.5,"start");
      s+=PANEL(370,40,100,["Control","Boquilla 220 °C","Cama 55 °C","Luz · Ventilador"]);
      s+=R(150,192,320,48,"ui-panel",4)+T(160,210,"Volcán.3mf · capa 64 / 275","ui-t",8.5,"start")+R(160,218,220,6,"ui-field",3)+R(160,218,80,6,"ui-btn",3)+R(392,208,34,20,"ui-field",4)+T(409,222,"Pausa","ui-t",7.5)+R(430,208,34,20,"ui-stop",4)+T(447,222,"Parar","ui-btnt",7.5);}
    return '<svg class="ui" viewBox="0 0 480 300" role="img" aria-label="Esquema de la pestaña Dispositivo de Bambu Studio">'+s+'</svg>';
  }
  s+=R(130,24,350,22,"ui-tool");
  var ic=["+","▤","A","↻","⤢","S","C","T","✎","◇"],act={bs02:5,bs03:6,bs04:7,bs05:2,g2:0}[v];
  ic.forEach(function(c,i){var on=i===act;s+=R(140+i*22,28,16,14,"ui-ic"+(on?" on":""),3)+T(148+i*22,39,c,"ui-ict"+(on?" on":""),9);});
  s+=R(0,24,130,276,"ui-side");
  var fld=function(y,h,val,sw){return T(8,y,h,"ui-h",8,"start")+R(6,y+4,118,16,"ui-field",3)+(sw?R(10,y+8,8,8,"ui-sw",1):"")+T(sw?22:10,y+15,val,"ui-t",8.2,"start");};
  s+=fld(36,"IMPRESORA","Bambu Lab P1S 0.4 nozzle")+fld(66,"PLACA","Textured PEI Plate")+fld(96,"FILAMENTO","Bambu PLA Basic",1)+fld(126,"PROCESO","0.20mm Standard @BBL X1C");
  s+=T(8,164,"Calidad · Resistencia · Soporte · Otros","ui-h",7.5,"start");
  [["Relleno","15 %"],["Soportes",v==="bs04"?"☑ activar":"☐"],["Tipo","árbol (auto)"],["Brim","auto"],["Secuencia",v==="bs05"?"Por objeto":"Por capa"]].forEach(function(r,i){var y=178+i*20;s+=T(10,y+9,r[0],"ui-t",8.5,"start")+R(64,y,60,14,"ui-field",2)+T(68,y+10,r[1],"ui-t",8,"start");});
  s+=R(130,46,350,254,"ui-view")+bsScene(v);
  if(v==="g1")s+=R(4,38,122,116,"ui-hl");
  if(v==="g3")s+=R(376,1,54,22,"ui-hl");
  if(v==="bs01"||v==="g4"){
    s+=PANEL(140,54,132,["Tipo de línea","■ Perímetro exterior","■ Relleno","Filamento: 18,4 g"])+R(146,82,6,6,"ui-sw")+R(146,97,6,6,"ui-swY");
    s+=L(466,64,466,262,"ui-sl")+R(458,100,16,10,"ui-btn",2)+T(454,96,"capa 64","ui-t",8,"end")+R(458,254,16,8,"ui-btn",2);
    if(v==="bs01")s+=MK(126,40,1)+MK(126,130,2)+MK(392,32,3)+MK(458,78,4)+MK(280,112,5);
  }else if(v==="bs02"){
    s+=PANEL(360,60,112,["Escalar","X  50 %   Y  50 %","Z  50 %","☑ escala uniforme","50 × 25 × 18 mm"]);
    s+=MK(258,62,1)+MK(356,92,2)+MK(250,150,3)+MK(468,140,4);
  }else if(v==="bs03"){
    s+=PANEL(360,60,112,["Cortar","Plano: eje central","Conectores: clavija",""])+R(368,108,96,14,"ui-btn",3)+T(416,118,"Ejecutar corte","ui-btnt",8.5);
    s+=MK(280,62,1)+MK(330,104,2)+MK(356,96,3)+MK(468,116,4);
  }else if(v==="bs04"){
    s+=PANEL(360,60,112,["Texto","Fuente: Sans","Altura 6 mm","Profundidad 1 mm","Tipo: relieve"]);
    s+=R(4,196,122,38,"ui-hl")+MK(302,62,1)+MK(356,92,2)+MK(126,215,3)+MK(258,176,4);
  }else if(v==="bs05"){
    s+=PANEL(330,56,142,["Ajustes de placa","Secuencia de impresión:","Por objeto"]);
    s+=R(4,256,122,18,"ui-hl")+MK(170,150,1)+MK(192,62,2)+MK(326,66,3)+MK(392,32,4);
  }else if(v==="g2"){
    s+=R(250,60,210,150,"ui-panel",6)+T(262,78,"Abrir archivo","ui-h",9,"start")+R(262,86,186,16,"ui-field",3)+T(268,97,"Documentos › Aula 3D","ui-t",8,"start");
    ["volcan.stl","regla.stl","dado.3mf"].forEach(function(n,i){s+=R(262,108+i*20,186,18,i?"ui-panel":"ui-sel",3)+T(270,120+i*20,"▣  "+n,"ui-t",8.5,"start");});
    s+=R(400,184,48,18,"ui-btn",4)+T(424,196,"Abrir","ui-btnt",8);
  }else if(v==="g5"){
    s+=R(200,52,260,200,"ui-panel",8)+T(214,72,"Enviar trabajo de impresión","ui-h",9.5,"start")+R(214,82,90,70,"ui-field",4)+T(259,122,"vista previa","ui-t",7.5);
    s+=T(314,94,"Impresora","ui-t",8,"start")+R(314,98,130,18,"ui-field",3)+T(320,110,"P1S · Aula 3  ▾","ui-t",8.5,"start");
    ["Nivelación de la cama","Calibración de flujo","Grabar timelapse"].forEach(function(n,i){s+=R(214,164+i*18,10,10,i<1?"ui-btn":"ui-field",2)+T(230,173+i*18,n,"ui-t",8.5,"start");});
    s+=R(386,218,58,22,"ui-btn",5)+T(415,232,"Enviar","ui-btnt",9);
  }else if(v==="g6"){
    s+=R(316,24,158,98,"ui-panel",4);["Imprimir placa","Imprimir todo","Enviar a la impresora","Exportar archivo laminado de placa","Exportar todos los archivos laminados"].forEach(function(n,i){s+=(i===3?R(318,26+i*19,154,18,"ui-sel",3):"")+T(324,38+i*19,n,"ui-t",7.6,"start");});
  }
  return '<svg class="ui" viewBox="0 0 480 300" role="img" aria-label="Esquema de la interfaz de Bambu Studio">'+s+'</svg>';
}
function loginUI(){
  var s=R(0,0,480,300,"ui-win")+R(0,0,480,24,"ui-bar")+R(0,24,130,276,"ui-side")+R(10,40,110,30,"ui-field",6)+T(65,59,"Iniciar sesión / Registrarse","ui-t",7,"middle");
  s+=R(150,40,310,240,"ui-panel",8)+T(305,74,"Iniciar sesión","ui-h",13,"middle")+T(305,92,"Región: Europa","ui-t",8,"middle");
  s+=R(190,104,230,22,"ui-field",4)+T(198,119,"correo@centro.es","ui-t",8.5,"start")+R(190,134,230,22,"ui-field",4)+T(198,149,"Contraseña","ui-t",8.5,"start");
  s+=R(190,166,230,24,"ui-btn",5)+T(305,182,"Iniciar sesión","ui-btnt",9.5,"middle")+T(190,210,"Crear cuenta","ui-link",9,"start")+T(420,210,"¿Has olvidado la contraseña?","ui-t",7.5,"end");
  return '<svg class="ui" viewBox="0 0 480 300" role="img" aria-label="Esquema del inicio de sesión de Bambu Studio">'+s+'</svg>';
}
function handyBindSVG(){
  var t=function(x,y,s,sz,fill,w,a){return '<text x="'+x+'" y="'+y+'" font-family="sans-serif" font-size="'+(sz||9)+'" fill="'+(fill||"#30343a")+'"'+(w?' font-weight="700"':'')+(a?' text-anchor="'+a+'"':'')+'>'+s+'</text>';};
  return '<svg viewBox="0 0 480 300" role="img" aria-label="Esquema de Bambu Handy: vincular impresora"><rect width="480" height="300" fill="#eef0f3"/><g transform="translate(150 6)"><rect width="180" height="288" rx="26" fill="#1d1e21"/><rect x="9" y="12" width="162" height="264" rx="18" fill="#f5f6f8"/><rect x="66" y="18" width="48" height="8" rx="4" fill="#1d1e21"/>'+
    t(20,48,"Dispositivos",13,0,1)+'<rect x="22" y="62" width="136" height="110" rx="12" fill="#e3f6ea"/><use href="#s-p1s" x="62" y="72" width="56" height="64"/>'+t(90,156,"Vincula tu impresora",9,"#30343a",1,"middle")+
    '<rect x="18" y="186" width="144" height="30" rx="15" fill="#00ae42"/>'+t(90,205,"+ Vincular impresora",9.5,"#fff",1,"middle")+'<rect x="9" y="246" width="162" height="30" fill="#fff"/>'+t(44,264,"MakerWorld",7.5,"#6b7078",0,"middle")+t(90,264,"Dispositivos",7.5,"#00ae42",1,"middle")+t(136,264,"Yo",7.5,"#6b7078",0,"middle")+'</g></svg>';
}
function lsUI(v){
  var s=R(0,0,480,300,"ly-win")+R(0,0,480,24,"ly-bar")+T(12,16,"Lychee Slicer","ly-t",10,"start")+R(390,5,80,14,"ly-pill",7)+T(430,15,"FDM","ly-t",8.5);
  s+=R(0,24,34,276,"ly-panel");var act={ls01:0,ls02:3,ls03:5}[v];
  for(var i=0;i<7;i++)s+=R(8,36+i*28,18,18,"ly-ic"+(i===act?" on":""),4);
  s+=R(350,24,130,276,"ly-panel")+'<g transform="translate(-112 0)">'+bsScene(v,1)+'</g>'+R(350,24,130,276,"ly-panel");
  if(v==="ls01"){
    s+=T(360,46,"Malla con errores","ly-h",9,"start")+T(360,64,"· caras invertidas","ly-t",8.5,"start")+T(360,79,"· huecos abiertos","ly-t",8.5,"start");
    s+=R(360,92,110,18,"ly-btn",4)+T(415,104,"Reparar","ly-t",9)+R(360,268,110,20,"ly-btn",4)+T(415,281,"Exportar STL","ly-t",9);
    s+=MK(30,40,1)+MK(356,100,2)+MK(240,170,3)+MK(356,278,4);
  }else if(v==="ls02"){
    s+=T(360,46,"Orientación","ly-h",9,"start")+R(360,54,110,16,"ly-btn",4)+T(415,65,"Automática","ly-t",8.5)+T(360,92,"Soportes","ly-h",9,"start")+T(360,110,"Modo: manual","ly-t",8.5,"start")+T(360,126,"Soportes: 12","ly-t",8.5,"start");
    s+=MK(356,62,1)+MK(270,164,2)+MK(236,240,3)+MK(468,122,4);
  }else{
    s+=L(336,60,336,252,"ly-sl")+R(329,120,14,9,"ly-btn",2);
    s+=T(360,46,"Perfil FDM","ly-h",9,"start")+T(360,64,"Capa 0,20 mm","ly-t",8.5,"start")+T(360,79,"Perímetros 2","ly-t",8.5,"start")+T(360,94,"Relleno 15 %","ly-t",8.5,"start")+T(360,124,"Capa 34 / 90","ly-t",8.5,"start");
    s+=R(360,268,110,20,"ly-btn",4)+T(415,281,"Laminar","ly-t",9);
    s+=MK(356,54,1)+MK(356,278,2)+MK(336,104,3)+MK(468,120,4);
  }
  return '<svg class="ui" viewBox="0 0 480 300" role="img" aria-label="Esquema de la interfaz de Lychee Slicer">'+s+'</svg>';
}
/* ---------- 5d. Ilustraciones de MakerWorld, Tinkercad y Bambu Handy ---------- */
function WEB(title){
  return R(0,0,480,300,"mw-bg")+R(0,0,480,30,"mw-top")+T(14,20,"MakerWorld","mw-logo",12,"start")+
    R(120,7,210,16,"mw-search",8)+T(130,19,title||"Buscar modelos","mw-ph",8.5,"start")+
    T(352,19,"MakerLab","mw-nav",9,"start")+R(410,7,58,16,"mw-btn",8)+T(439,19,"Subir","mw-btnt",8.5);
}
function CARD(x,y,shape,col,title,stars,dl){
  var s=R(x,y,140,104,"mw-card",6)+R(x+6,y+6,128,60,"mw-thumb",4);
  s+=thumbArt(shape==="cone"?"volcano":shape,x+6,y+6,128,60);
  return s+T(x+8,y+80,title,"mw-t",8.5,"start")+T(x+8,y+96,"★ "+stars,"mw-star",8,"start")+T(x+132,y+96,"↓ "+dl,"mw-sub",8,"end");
}
function mwUI(v){
  var s="";
  if(v==="mwSearch"){
    s=WEB("célula eucariota");
    [["Impresora: P1S",1],["Un color · sin AMS",1],["Educación",1],["Gratis",0]].forEach(function(c,i){var x=14+i*104;s+=R(x,38,96,18,"mw-chip"+(c[1]?" on":""),9)+T(x+48,50,c[0],"mw-chipt"+(c[1]?" on":""),8);});
    s+=CARD(14,66,"cell","","Célula eucariota","4,9","2,1 k")+CARD(170,66,"frac","","Fracciones circulares","4,8","5,4 k")+CARD(326,66,"cube","","Cuerpos geométricos","4,7","3,3 k");
    s+=CARD(14,184,"cone","","Volcán en sección","4,6","980")+CARD(170,184,"plant","","Célula vegetal","4,8","1,2 k")+CARD(326,184,"frac","","Reloj de fracciones","4,5","760");
    s+=MK(340,15,1)+MK(440,47,2)+MK(150,226,3)+MK(150,104,4);
  }else if(v==="mwModel"){
    s=WEB("Célula eucariota en sección");
    s+=R(14,40,220,160,"mw-thumb",6)+thumbArt("cell",14,40,220,160);
    for(var i=0;i<4;i++)s+=R(14+i*57,208,50,34,"mw-thumb",4);
    s+=T(248,52,"Célula eucariota en sección","mw-h",11,"start")+T(248,68,"@autor · CC BY","mw-sub",8.5,"start")+T(248,86,"★★★★★ 4,9 · 312 valoraciones","mw-star",8.5,"start");
    s+=T(248,108,"PERFILES DE IMPRESIÓN","mw-sub",8,"start")+R(248,114,220,22,"mw-prof on",4)+T(256,129,"P1S · 0.20 mm · 1 placa · sin AMS","mw-t",8.5,"start")+R(248,140,220,22,"mw-prof",4)+T(256,155,"X1C · 4 colores · AMS","mw-sub",8.5,"start");
    s+=R(248,172,140,22,"mw-green",4)+T(318,187,"Abrir en Bambu Studio","mw-btnt",8.5)+R(394,172,74,22,"mw-out",4)+T(431,187,"Descargar","mw-t",8.5);
    s+=T(248,216,"IMPRESIONES DE LA COMUNIDAD (128)","mw-sub",8,"start");for(var j=0;j<5;j++)s+=R(248+j*44,224,38,30,"mw-thumb",3)+R(258+j*44,236,18,14,"mw-s1",2);
    s+=MK(466,125,1)+MK(238,183,2)+MK(431,166,3)+MK(466,82,4)+MK(462,264,5);
  }else if(v==="mwLab"){
    s=WEB("MakerLab");s+=T(14,56,"Herramientas de modelado","mw-h",12,"start")+T(14,72,"Generan un modelo listo para imprimir sin saber modelar","mw-sub",8.5,"start");
    var tools=[["hacer mi señal","sign"],["Imagen a llavero","key"],["Rompecabezas de píxeles","pix"],["Relieves y litofanías","rel"]];
    tools.forEach(function(t,i){var x=14+i*116,y=84;s+=R(x,y,108,150,"mw-card",6)+R(x+6,y+6,96,90,"mw-thumb",4);
      if(t[1]==="sign")s+=R(x+14,y+34,80,34,"mw-plate",6)+T(x+54,y+56,"AULA 3","mw-relief",12);
      else if(t[1]==="key")s+=R(x+24,y+24,60,56,"mw-plate",14)+C(x+38,y+36,5,"mw-hole")+star(x+58,y+56,16,7,"mw-s2");
      else if(t[1]==="pix"){var cols=["#e2672e","#1d7386","#e2ad1f","#f1f0ec"];for(var a=0;a<6;a++)for(var b=0;b<6;b++)s+=R(x+24+a*10+(a>2?3:0),y+22+b*10+(b>2?3:0),9,9,"",0).replace('class=""','fill="'+cols[(a*7+b*3+(a===b?1:0))%4]+'"');}
      else s+=PA("M"+(x+14)+" "+(y+70)+" Q"+(x+34)+" "+(y+30)+" "+(x+54)+" "+(y+60)+" T"+(x+94)+" "+(y+44)+" V"+(y+82)+" H"+(x+14)+" Z","mw-plate");
      s+=T(x+8,y+116,t[0],"mw-t",8.5,"start")+R(x+8,y+126,92,16,"mw-green",8)+T(x+54,y+137,"Empecemos","mw-btnt",8);
      s+=MK(x+100,y+8,[2,3,4,4][i]);});
  }else if(v==="mwSign"){
    s=WEB("hacer mi señal")+R(0,30,150,270,"mw-side");
    [["Texto","TALLER 3D"],["Fuente","Sans negrita"],["Forma","Rectángulo redondeado"],["Relieve","2 mm"],["Tamaño","150 × 60 mm"]].forEach(function(r,i){var y=44+i*40;s+=T(10,y,r[0],"mw-sub",8,"start")+R(10,y+5,130,18,"mw-field",4)+T(16,y+18,r[1],"mw-t",8.5,"start");});
    s+=P("190,170 430,170 450,140 210,140","mw-plateT")+R(190,170,240,60,"mw-plate",8)+T(310,208,"TALLER 3D","mw-relief",22);
    s+=R(330,262,140,24,"mw-green",4)+T(400,278,"Abrir en Bambu Studio","mw-btnt",8.5);
    s+=MK(146,58,1)+MK(146,138,2)+MK(146,178,3)+MK(440,190,4)+MK(326,274,5);
  }else if(v==="mwKey"){
    s=WEB("Imagen a llavero")+R(14,44,180,180,"mw-drop",8)+star(104,128,56,24,"mw-ink")+T(104,214,"Arrastra una imagen PNG o JPG","mw-sub",8);
    s+=PA("M204 134 H236","arr");
    s+=R(250,60,200,150,"mw-plateW",34)+C(282,92,9,"mw-hole")+star(360,140,50,22,"mw-inkR");
    [["Grosor","3 mm"],["Relieve","1 mm"],["Anilla","arriba izquierda"]].forEach(function(r,i){var x=14+i*156;s+=T(x,244,r[0],"mw-sub",8,"start")+R(x,250,140,18,"mw-field",4)+T(x+6,263,r[1],"mw-t",8.5,"start");});
    s+=R(330,276,140,20,"mw-green",4)+T(400,290,"Generar modelo","mw-btnt",8.5);
    s+=MK(24,52,1)+MK(440,70,2)+MK(150,258,3)+MK(326,286,4);
  }else if(v==="mwPuzzle"){
    s=WEB("Creador de rompecabezas de píxeles");
    var pal=["#f1f0ec","#e2672e","#1d7386","#e2ad1f","#3c8a46"],map=["00011000","00111100","01111110","11222211","01233210","01233210","01244410","00000000"];
    map.forEach(function(row,y){for(var x=0;x<8;x++)s+=R(20+x*20,46+y*20,20,20,"",0).replace('class=""','fill="'+pal[+row[x]]+'" stroke="#ddd"');});
    s+=PA("M196 126 H236","arr");
    map.forEach(function(row,y){for(var x=0;x<8;x++){var gx=Math.floor(x/4),gy=Math.floor(y/4);s+=R(250+x*22+gx*8,46+y*22+gy*8,20,20,"",3).replace('class=""','fill="'+pal[+row[x]]+'" stroke="#9a9ea5"');}});
    [["Piezas","2 × 2"],["Colores","5"]].forEach(function(r,i){var x=20+i*90;s+=T(x,232,r[0],"mw-sub",8,"start")+R(x,238,80,18,"mw-field",4)+T(x+6,251,r[1],"mw-t",8.5,"start");});
    s+=R(330,270,140,22,"mw-green",4)+T(400,285,"Abrir en Bambu Studio","mw-btnt",8.5);
    s+=MK(30,40,1)+MK(250,40,2)+MK(194,247,3)+MK(326,280,4);
  }
  return '<svg class="ui mw" viewBox="0 0 480 300" role="img" aria-label="Ilustración de la interfaz de MakerWorld">'+s+'</svg>';
}
function tcUI(){
  var s=R(0,0,480,300,"tc-bg")+R(0,0,480,28,"tc-top")+R(10,7,22,14,"tc-logo",2)+T(40,18,"Diseño sin título","tc-t",9,"start");
  ["Copiar","Pegar","Duplicar","Eliminar","Deshacer"].forEach(function(b,i){s+=R(130+i*40,8,34,12,"tc-ib",2)+T(147+i*40,17,b,"tc-tb",6.5);});
  s+=R(352,6,38,16,"tc-btn",2)+T(371,17,"Importar","tc-btnt",7)+R(394,6,38,16,"tc-btn",2)+T(413,17,"Exportar","tc-btnt",7)+R(436,6,38,16,"tc-btn",2)+T(455,17,"Enviar a","tc-btnt",7);
  s+=R(0,28,480,22,"tc-bar");["Agrupar","Desagrupar","Alinear","Simetría"].forEach(function(b,i){s+=R(180+i*44,32,40,14,"tc-ib",2)+T(200+i*44,42,b,"tc-tb",6.5);});
  var cam=V3.camera({cx:212,cy:176,F:520,dist:620,pitch:32,yaw:-18});
  s+=V3.plate(cam,{top:"#d7ebf8",line:"#9cc6e4",edge:"#9fc3df",size:150,step:15,lw:0.5});
  var fz=V3.box(-62,-30,0,60,50,40,"#e0312c").concat(V3.lathe(28,6,0,[[16,0],[16,46]],24,"#aab1ba",' fill-opacity=".55" stroke-dasharray="3 2"'));
  s+=V3.render(cam,fz);
  s+=R(14,60,40,40,"tc-cube",3)+T(34,84,"FRONT","tc-tb",6.5);["⌂","⤢","+","−"].forEach(function(b,i){s+=R(24,108+i*20,20,16,"tc-ib",3)+T(34,120+i*20,b,"tc-tb",9);});
  s+=R(250,58,108,64,"tc-panel",4)+T(258,72,"Forma","tc-t",8.5,"start")+R(258,78,44,14,"tc-solid",2)+T(280,88,"Sólido","tc-btnt",7)+R(306,78,44,14,"tc-ib",2)+T(328,88,"Hueco","tc-tb",7)+T(258,108,"Radio · Pasos · Longitud","tc-tb",6.5,"start");
  s+=R(380,50,100,250,"tc-side")+T(388,64,"Formas básicas ▾","tc-t",8,"start");
  var cols=["#e0312c","#f49b24","#1e88c8","#58b947","#8e4bb5","#e0312c","#7a7f87","#f4c724","#1e88c8","#58b947"];
  cols.forEach(function(c,i){var x=390+(i%2)*44,y=74+Math.floor(i/2)*44;s+=R(x,y,38,38,"tc-tile",4)+(i===5?T(x+19,y+26,"T","tc-txt",16):(i%3===1?C(x+19,y+19,12,"").replace('class=""','fill="'+c+'"'):R(x+8,y+8,22,22,"",3).replace('class=""','fill="'+c+'"')));});
  s+=MK(210,250,1)+MK(60,62,2)+MK(166,40,3)+MK(468,62,4)+MK(246,62,5)+MK(400,32,6);
  return '<svg class="ui tc" viewBox="0 0 480 300" role="img" aria-label="Esquema del editor de Tinkercad">'+s+'</svg>';
}
function phone(inner,label){
  return '<figure><svg viewBox="0 0 180 340" role="img" aria-label="'+label+'"><rect width="180" height="340" rx="26" fill="#1d1e21"/><rect x="9" y="12" width="162" height="316" rx="18" fill="#f5f6f8"/><rect x="66" y="18" width="48" height="8" rx="4" fill="#1d1e21"/>'+
    inner+'<rect x="9" y="296" width="162" height="32" fill="#fff"/><g font-family="sans-serif" font-size="8" fill="#6b7078" text-anchor="middle"><text x="44" y="316">MakerWorld</text><text x="90" y="316" fill="#00ae42" font-weight="700">Dispositivos</text><text x="136" y="316">Yo</text></g></svg><figcaption>'+label+'</figcaption></figure>';
}
function renderPhones(){
  var h=document.getElementById("handyPhones"); if(!h) return;
  var t=function(x,y,s,sz,fill,w,a){return '<text x="'+x+'" y="'+y+'" font-family="sans-serif" font-size="'+(sz||9)+'" fill="'+(fill||"#30343a")+'"'+(w?' font-weight="700"':'')+(a?' text-anchor="'+a+'"':'')+'>'+s+'</text>';};
  var p1=t(20,48,"Dispositivos",13,0,1)+'<rect x="18" y="58" width="144" height="120" rx="10" fill="#fff" stroke="#e1e4e8"/><use href="#s-p1s" x="30" y="66" width="50" height="58"/>'+t(88,82,"P1S · Aula 3",9,0,1)+t(88,96,"Imprimiendo",8,"#00ae42")+t(88,110,"Capa 34 / 90",8,"#6b7078")+'<rect x="30" y="134" width="120" height="6" rx="3" fill="#e3e6ea"/><rect x="30" y="134" width="54" height="6" rx="3" fill="#00ae42"/>'+t(90,160,"45 %",9,0,1,"middle")+'<rect x="18" y="196" width="144" height="30" rx="15" fill="#00ae42"/>'+t(90,215,"+ Vincular impresora",9,"#fff",1,"middle");
  var p2=t(20,48,"P1S · Aula 3",12,0,1)+'<rect x="18" y="58" width="144" height="100" rx="8" fill="#1b1c20"/><rect x="40" y="132" width="100" height="5" fill="#9c7a3e"/><rect x="78" y="112" width="24" height="20" fill="#e2672e"/><circle cx="148" cy="70" r="4" fill="#e0453a"/>'+t(132,73,"EN DIRECTO",6,"#fff",1,"end")+
    t(20,178,"Boquilla",8,"#6b7078")+t(160,178,"220 °C",9,0,1,"end")+t(20,196,"Cama",8,"#6b7078")+t(160,196,"55 °C",9,0,1,"end")+'<rect x="20" y="206" width="140" height="6" rx="3" fill="#e3e6ea"/><rect x="20" y="206" width="63" height="6" rx="3" fill="#00ae42"/>'+
    '<rect x="20" y="228" width="66" height="28" rx="14" fill="#fff" stroke="#c9ccd1"/>'+t(53,246,"Pausar",9,0,1,"middle")+'<rect x="94" y="228" width="66" height="28" rx="14" fill="#fff" stroke="#e0453a"/>'+t(127,246,"Detener",9,"#e0453a",1,"middle");
  var n=function(y,c,a,b){return '<rect x="18" y="'+y+'" width="144" height="52" rx="8" fill="#fff" stroke="#e1e4e8"/><circle cx="34" cy="'+(y+18)+'" r="6" fill="'+c+'"/>'+t(46,y+21,a,8.5,0,1)+t(46,y+37,b,7.5,"#6b7078");};
  var p3=t(20,48,"Avisos",13,0,1)+n(60,"#00ae42","Impresión terminada","Esperar a que la cama enfríe")+n(120,"#e2ad1f","Filamento agotado","Cargar bobina en A2")+n(180,"#e0453a","Revisar primera capa","Posible falta de adherencia");
  h.innerHTML=phone(p1,"1 · Dispositivos: estado y vinculación")+phone(p2,"2 · Cámara en directo y control")+phone(p3,"3 · Avisos de la impresora");
}

/* ---------- 5e. Manuales visuales de Tinkercad y Layerling ---------- */
var TCB="https://images.tinkercad.com/jl5ii4oqrdmc/",TCL="https://www.tinkercad.com/learn/overview/";
var MAN_TC=[
 ["Colocar formas","Arrastrar al plano","6JJo5ZtVNpve931IiXioCS/4c08dbed0ba851f4d1702e0c734cb751/basic-place-ed2.jpg","O20OX7OJJOJZJL2","Arrastrar una forma del panel derecho y soltarla sobre el plano de trabajo azul.",""],
 ["Ver y orbitar","Cubo de vistas","49Y3isov2qFiObEOwy2tPg/503a5413428f01d98335fd005878beec/FQ0RWZGL4R1CHRW.jpg","OVKT9D2JK2UHRK0","Un clic en una cara del cubo de vistas orienta la cámara. Botón derecho para orbitar y rueda para acercar.","<kbd>F</kbd> encuadrar la selección"],
 ["Mover","Arrastrar o usar flechas","1eb5iS6R2sDhpymiaL2kW8/b368940eb21fe211558af8fe53bd0b1b/FKHEDB8L4R1CHS7.jpg","O4J3W65JJOJZSRI","Arrastrar la forma por el plano o desplazarla con las flechas del teclado; el cono negro superior la eleva.","<kbd>Ctrl</kbd> + <kbd>↑</kbd>/<kbd>↓</kbd> subir y bajar"],
 ["Girar","Flechas curvas","4W4CY6Lsps0Cs6IR0nzvKL/739d321e55d61dcd58735273ff4f05bc/F43WGZDL4R1CHUV.jpg","OIOV5J4JK10UYFU","Las flechas curvas giran la forma en cada eje. El ángulo exacto se puede escribir.","<kbd>Mayús</kbd> saltos de 45°"],
 ["Escalar","Tiradores y medidas","7I9CkuY1yIE7V1o4nIn0y4/d55414674b83f7d855ad8fc7e2f8ce89/F5PVS8ML4R1CHV6.jpg","OW5JHUFJJSUCGPF","Los tiradores blancos cambian el tamaño; al hacer clic en una cota se escribe la medida en mm.","<kbd>Mayús</kbd> escala proporcional"],
 ["Formas básicas","Primitivas","5XTZ7aBFlogVhy55UmkH8/7ecacbd1d98107737c8e656a8131ecd7/FVT31OKL4E6E1JA.jpg","OXPM7A5IRXTLYOA","Caja, cilindro, esfera, cono y texto son las piezas con las que se construye cualquier diseño.",""],
 ["Crear huecos","Sólido → Hueco","22vtbPoFHiyiz0IGBQV2hC/995328241860a978c3bbea272e49345d/F58WX9HL59M2PNR.png","OM50MYLL1W5N54A","Una forma en modo Hueco resta volumen a las formas sólidas con las que se agrupa.","<kbd>H</kbd> hueco · <kbd>S</kbd> sólido"],
 ["Agrupar","Unir y restar","2UMSTcAaV7GmEIZx1UdtX3/08d4bb019b72ffdbf179e0abac2c4c60/F25178LL4R1CHVM.jpg","O4IKGUSJK2UJMSU","Agrupar une varias formas en un solo objeto y aplica los huecos.","<kbd>Ctrl</kbd> + <kbd>G</kbd> · desagrupar <kbd>Ctrl</kbd> + <kbd>Mayús</kbd> + <kbd>G</kbd>"],
 ["Alinear","Bordes y centros","0LYjm8wiMl7Dzk0e34ahW/ebef37839287427893f1e85f93d2d165/F6WV574L4R1CHXA.jpg","OF8ZOFPL1W5N9DS","Con varias formas seleccionadas, los puntos negros alinean bordes o centros en cada eje.","<kbd>L</kbd>"],
 ["Copiar y pegar","Forma idéntica","6rB8IzoCUpdnrKbYjvXtnb/64ae0302e3f4ae6fbe52acb439f2d9dd/FJQOGBXL4R1CHW3.jpg","OXOJB5RL1W5N9DG","Copiar y pegar crea una forma igual junto a la original.","<kbd>Ctrl</kbd> + <kbd>C</kbd> · <kbd>Ctrl</kbd> + <kbd>V</kbd>"],
 ["Duplicar y repetir","Patrones","7qDONO55KTKLEf81eunqXB/46292283e8e1b0bf932dd0db8979e931/F2FOEGKL4R1CHWT.jpg","ODD3HGBL1W5N9DK","Duplicar copia en el mismo sitio. Si se mueve o gira la copia, cada nuevo duplicado repite esa transformación.","<kbd>Ctrl</kbd> + <kbd>D</kbd>"],
 ["Ocultar","Trabajar por dentro","faBQnloIMzkeW4aMTxqyT/24773dd321f8dee0318583a6407c6fb5/FEW0V14L1W5N9F9.jpg","OOP3QEML1W5N9DN","Ocultar aparta una forma de la vista para trabajar en el interior sin borrarla.","<kbd>Ctrl</kbd> + <kbd>H</kbd> · mostrar todo <kbd>Ctrl</kbd> + <kbd>Mayús</kbd> + <kbd>H</kbd>"]
];
var LYB="img/layerling/",LYG="https://layerling.com/guia-es/";
var MAN_LY=[
 ["Crear un diseño","Crear nuevo diseño 3D","01-inicio.jpg","getting-started.html","La página de inicio da la bienvenida y ofrece «Crear nuevo diseño 3D». Los diseños se guardan solos en el navegador, sin cuenta.",""],
 ["Las zonas del editor","Cinta · plano · vista","02-editor.jpg","getting-started.html","Arriba, la cinta por grupos de colores y la barra con las pestañas Editor 3D y Boceto; en el centro, el plano de trabajo; a la izquierda, el cubo y la barra de vista y medida.",""],
 ["Biblioteca de formas","Formas básicas","03-formas.jpg","shapes.html","«Añadir forma», en el grupo Formas, abre la biblioteca: 16 formas básicas, recipientes y tubos, agujeros y roscas. La forma queda pegada al puntero y se coloca con un clic, también sobre la cara de otro cuerpo.",""],
 ["Medidas exactas","Longitud · Anchura · Altura","04-medidas.jpg","shapes.html","Caja de 40 × 40 × 20 mm: Longitud, Anchura y Altura se escriben en «Propiedades», en el panel de la derecha.",""],
 ["Preparar un orificio","Cilindro como orificio","05-orificio.jpg","solids-and-holes.html","Cilindro de Ø 14 × 30 mm convertido en «Orificio» (tecla H o botón del panel derecho): sobresale de la caja para atravesarla.","<kbd>H</kbd> orificio · <kbd>S</kbd> sólido"],
 ["Agrupar","Resultado: taladro","06-agrupar.jpg","solids-and-holes.html","Seleccionar las dos formas (Ctrl+A) y pulsar «Agrupar» en el desplegable Combinar: el orificio quita material y la caja queda perforada.","<kbd>Ctrl</kbd> + <kbd>G</kbd>"],
 ["Patrón","Fila · cuadrícula · círculo","07-patron.jpg","select-and-arrange.html","«Patrón», en el grupo Reflejo y patrón, repite la selección en fila, cuadrícula o círculo, con vista previa de las copias.",""],
 ["Redondear aristas","Ventana Redondeo","08-redondeo.jpg","edges-and-hollowing.html","«Redondeo», en el grupo Aristas y paredes: se eligen las aristas (todas, superiores, verticales…) y el radio, con vista previa.","<kbd>B</kbd> redondeo · <kbd>Mayús</kbd> + <kbd>B</kbd> chaflán"],
 ["Vaciar","Pared uniforme","09-vaciar.jpg","edges-and-hollowing.html","«Vaciar», en el grupo Aristas y paredes: grosor de pared y lados abiertos, arriba para un vaso, delante para un cajón.",""],
 ["Comprobar impresión","Antes del laminador","10-comprobar.jpg","printing.html","«Comprobar impresión», en el desplegable Combinar: revisa paredes finas, piezas flotantes, contacto con la placa, voladizos y mallas abiertas.",""],
 ["Elegir la impresora","Ajustes · Plano de trabajo","11-impresora.jpg","printing.html","Rueda dentada junto al nombre del diseño › Ajustes del espacio de trabajo › Plano de trabajo: se elige la impresora, la placa toma su tamaño real y avisa si la pieza no cabe.",""],
 ["Exportar","STL o 3MF","12-exportar.jpg","files-and-saving.html","«Exportar», en el grupo Archivo, ofrece STL, 3MF, STEP y otros formatos, con estimación de material.",""]
];
/* Ilustraciones propias de las operaciones de Tinkercad */
function isoBox(cx,cy,s,h,c1,c2,c3,dash){var a=s*.866,b=s*.5,st=dash?' stroke-dasharray="5 4"':'';
  return '<g stroke="#5a1210" stroke-width="1.5" stroke-linejoin="round"'+st+'><polygon points="'+[cx,cy-h-b,cx+a,cy-h,cx,cy-h+b,cx-a,cy-h].join(",")+'" fill="'+c1+'"/><polygon points="'+[cx-a,cy-h,cx,cy-h+b,cx,cy+b,cx-a,cy].join(",")+'" fill="'+c2+'"/><polygon points="'+[cx,cy-h+b,cx+a,cy-h,cx+a,cy,cx,cy+b].join(",")+'" fill="'+c3+'"/></g>';}
function redBox(cx,cy,s,h){return isoBox(cx,cy,s,h,"#f0645f","#e0312c","#b8231f");}
function ghostBox(cx,cy,s,h){return isoBox(cx,cy,s,h,"rgba(200,206,212,.55)","rgba(170,178,186,.55)","rgba(150,158,166,.55)",1);}
function isoCyl(cx,cy,r,h,top,side,dash){var st=dash?' stroke-dasharray="5 4"':'';return '<g stroke="#5c4a10" stroke-width="1.5"'+st+'><path d="M'+(cx-r)+' '+(cy-h)+'V'+cy+'A'+r+' '+(r*.5)+' 0 0 0 '+(cx+r)+' '+cy+'V'+(cy-h)+'" fill="'+side+'"/><ellipse cx="'+cx+'" cy="'+(cy-h)+'" rx="'+r+'" ry="'+(r*.5)+'" fill="'+top+'"/></g>';}
function tcScene(inner){
  var g='';for(var i=1;i<12;i++){var t=i/12;g+='<line x1="'+(40+50*t)+'" y1="'+(350-190*t)+'" x2="'+(560-50*t)+'" y2="'+(350-190*t)+'"/><line x1="'+(40+520*t)+'" y1="350" x2="'+(90+420*t)+'" y2="160"/>';}
  return '<svg viewBox="0 0 600 380" role="img"><rect width="600" height="380" fill="#f4f8fb"/><polygon points="40,350 560,350 510,160 90,160" fill="#d7ebf8" stroke="#7fb5dc" stroke-width="2"/><g stroke="#a9cfe9" stroke-width="1">'+g+'</g>'+inner+'</svg>';
}
function arrowL(x1,y1,x2,y2,col,w){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(col||"#1e88c8")+'" stroke-width="'+(w||6)+'" stroke-linecap="round" marker-end="url(#m-arrB)"/>';}
var TC_ILL=[
 function(){return tcScene('<rect x="470" y="20" width="118" height="340" rx="8" fill="#fff" stroke="#c9d3dc"/><text x="529" y="44" font-family="sans-serif" font-size="13" font-weight="700" fill="#30343a" text-anchor="middle">Formas</text>'+redBox(505,110,22,22)+isoCyl(560,110,14,26,"#f6b45a","#f49b24")+'<circle cx="505" cy="170" r="16" fill="#1e88c8"/><polygon points="560,150 576,186 544,186" fill="#8e4bb5"/>'+ghostBox(260,280,60,50)+'<path d="M480 120 C380 60 300 120 280 200" fill="none" stroke="#1e88c8" stroke-width="7" stroke-linecap="round" marker-end="url(#m-arrB)"/>');},
 function(){return tcScene('<g transform="translate(300 200)"><polygon points="0,-110 95,-55 0,0 -95,-55" fill="#eef0f2" stroke="#6b7078" stroke-width="2"/><polygon points="-95,-55 0,0 0,110 -95,55" fill="#dfe2e6" stroke="#6b7078" stroke-width="2"/><polygon points="0,0 95,-55 95,55 0,110" fill="#c9ced4" stroke="#6b7078" stroke-width="2"/><g font-family="sans-serif" font-weight="800" font-size="20" fill="#e0312c" text-anchor="middle"><text x="0" y="-50">SUPERIOR</text><text x="-48" y="35" transform="rotate(28 -48 35)">FRONTAL</text><text x="48" y="35" transform="rotate(-28 48 35)" fill="#1e88c8">DERECHA</text></g></g><path d="M150 330 A170 60 0 0 0 450 330" fill="none" stroke="#1e88c8" stroke-width="6" marker-end="url(#m-arrB)"/>');},
 function(){return tcScene(redBox(300,270,60,60)+arrowL(360,280,450,310)+arrowL(240,280,150,310)+arrowL(350,230,430,190)+arrowL(250,230,170,190)+'<polygon points="300,150 290,170 310,170" fill="#111"/><line x1="300" y1="170" x2="300" y2="200" stroke="#111" stroke-width="3"/>');},
 function(){return tcScene(redBox(300,280,60,60)+'<path d="M220 200 A90 40 0 0 1 380 200" fill="none" stroke="#1e88c8" stroke-width="6" marker-end="url(#m-arrB)"/><path d="M390 300 A60 60 0 0 0 400 220" fill="none" stroke="#3c8a46" stroke-width="6" marker-end="url(#m-arrB)"/><path d="M210 300 A60 60 0 0 1 200 220" fill="none" stroke="#e0312c" stroke-width="6" marker-end="url(#m-arrB)"/><text x="300" y="120" font-family="monospace" font-size="18" font-weight="700" fill="#30343a" text-anchor="middle">22,5° · 45° · 90°</text>');},
 function(){var h='';[[248,250],[352,250],[300,280],[300,220],[300,190]].forEach(function(p){h+='<rect x="'+(p[0]-6)+'" y="'+(p[1]-6)+'" width="12" height="12" fill="#fff" stroke="#30343a" stroke-width="2"/>';});return tcScene(redBox(300,280,60,60)+h+'<g font-family="monospace" font-size="16" font-weight="700" fill="#30343a"><rect x="180" y="310" width="66" height="26" rx="4" fill="#fff" stroke="#9aa0a8"/><text x="213" y="329" text-anchor="middle">40,00</text><rect x="360" y="310" width="66" height="26" rx="4" fill="#fff" stroke="#9aa0a8"/><text x="393" y="329" text-anchor="middle">40,00</text><rect x="400" y="215" width="66" height="26" rx="4" fill="#fff" stroke="#9aa0a8"/><text x="433" y="234" text-anchor="middle">20,00</text></g>');},
 function(){return tcScene(redBox(130,280,36,36)+isoCyl(220,280,30,60,"#f6b45a","#f49b24")+'<circle cx="310" cy="250" r="34" fill="#1e88c8" stroke="#0f5a87" stroke-width="1.5"/><polygon points="370,280 400,220 430,280" fill="#58b947" stroke="#2f6e2a" stroke-width="1.5"/><polygon points="480,280 500,200 520,280" fill="#8e4bb5" stroke="#5a2a7a" stroke-width="1.5"/><g font-family="sans-serif" font-size="15" font-weight="700" fill="#30343a" text-anchor="middle"><text x="130" y="335">Caja</text><text x="220" y="335">Cilindro</text><text x="310" y="335">Esfera</text><text x="400" y="335">Tejado</text><text x="500" y="335">Cono</text></g>');},
 function(){return tcScene(redBox(150,280,50,40)+isoCyl(150,262,20,70,"rgba(200,206,212,.6)","rgba(170,178,186,.6)",1)+'<text x="300" y="250" font-size="44" font-weight="800" fill="#1e88c8" text-anchor="middle">→</text>'+redBox(440,280,50,40)+'<ellipse cx="440" cy="215" rx="20" ry="10" fill="#5a1210"/>');},
 function(){return tcScene(redBox(130,280,40,40)+isoCyl(200,280,26,50,"#f6b45a","#f49b24")+'<text x="300" y="250" font-size="44" font-weight="800" fill="#1e88c8" text-anchor="middle">→</text>'+redBox(420,280,40,40)+isoCyl(490,280,26,50,"#f0645f","#e0312c")+'<rect x="350" y="150" width="190" height="160" fill="none" stroke="#1e88c8" stroke-width="2" stroke-dasharray="8 5"/>');},
 function(){return tcScene(redBox(200,250,34,40)+redBox(300,290,34,60)+redBox(400,260,34,30)+'<line x1="140" y1="200" x2="470" y2="200" stroke="#30343a" stroke-width="2" stroke-dasharray="7 5"/><g fill="#111"><circle cx="160" cy="200" r="7"/><circle cx="300" cy="200" r="7"/><circle cx="450" cy="200" r="7"/></g>');},
 function(){return tcScene(redBox(220,280,50,50)+redBox(380,280,50,50)+'<path d="M260 160 C300 110 340 110 370 160" fill="none" stroke="#1e88c8" stroke-width="6" marker-end="url(#m-arrB)"/><text x="300" y="350" font-family="monospace" font-size="18" font-weight="700" fill="#30343a" text-anchor="middle">Ctrl+C · Ctrl+V</text>');},
 function(){var s="";for(var k=0;k<5;k++){s+='<g transform="rotate('+(k*-8)+' '+(130+k*85)+' '+(300-k*18)+')">'+redBox(130+k*85,300-k*18,16+k*5,16+k*5)+'</g>';}return tcScene(s+'<text x="300" y="352" font-family="monospace" font-size="18" font-weight="700" fill="#30343a" text-anchor="middle">Ctrl+D repite el último cambio</text>');},
 function(){return tcScene(redBox(220,280,55,55)+ghostBox(380,280,55,55)+'<g transform="translate(470 120)"><path d="M0 20 Q30 -5 60 20 Q30 45 0 20Z" fill="none" stroke="#30343a" stroke-width="4"/><circle cx="30" cy="20" r="8" fill="#30343a"/><line x1="0" y1="45" x2="60" y2="-5" stroke="#e0312c" stroke-width="5"/></g>');}
];
function manCard(c,i,src,link,credit){
  var media=src.indexOf("<svg")===0?src.replace('role="img"','role="img" aria-label="'+c[0]+': '+c[4]+'"'):'<img src="'+src+'" loading="lazy" alt="'+c[0]+': '+c[4]+'">';
  return '<figure class="wk"><h4><span class="num">'+String(i+1).padStart(2,"0")+'</span>'+c[0]+'</h4>'+
    '<div class="wk-img">'+media+'<span class="wk-tag"><b>'+(i+1)+'</b>'+c[1]+'</span></div>'+
    '<p>'+c[4]+'</p>'+(c[5]?'<p class="kb">Atajo: '+c[5]+'</p>':'')+
    '<figcaption>Imagen: '+credit+' · <a class="lesson" href="'+link+'" target="_blank" rel="noopener noreferrer">Ver la lección ↗</a></figcaption></figure>';
}
function renderManuals(){
  var a=document.getElementById("manualTinkercad"),b=document.getElementById("manualLayerling");
  if(a) a.innerHTML=MAN_TC.map(function(c,i){return manCard(c,i,TC_ILL[i](),TCL+c[3],"ilustración propia basada en la lección oficial");}).join("");
  if(b) b.innerHTML=MAN_LY.map(function(c,i){return manCard(c,i,LYB+c[2],LYG+c[3],"captura propia de layerling.com (AGPL-3.0)");}).join("");
}
/* ---------- 5f. Láminas de anatomía ---------- */
function wrapTxt(s,n){var w=s.split(" "),out=[],cur="";w.forEach(function(x){if((cur+" "+x).trim().length>n){out.push(cur.trim());cur=x;}else cur+=" "+x;});if(cur.trim())out.push(cur.trim());return out;}
function nest(svg,x,y,w,h){return svg.replace(/<g class="mk">.*?<\/g>/g,"").replace("<svg ",'<svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" ');}
function ANAT(center,items){
  // items: [titulo, descripcion, xObjetivo, yObjetivo, lado 'l'|'r']
  var s=center,lab="",idx=0;
  ["l","r"].forEach(function(side){
    var list=items.filter(function(it){return it[4]===side;}).sort(function(a,b){return a[3]-b[3];});
    var n=list.length,top=36,bot=496,step=n>1?(bot-top)/(n-1):0;
    list.forEach(function(it,k){
      var ly=n>1?top+k*step:266,lx=side==="l"?236:664,ex=side==="l"?252:648,num=items.indexOf(it)+1;
      s+='<polyline class="an-l" points="'+(side==="l"?lx+8:lx-8)+","+ly+" "+ex+","+ly+" "+it[2]+","+it[3]+'"/>';
      s+='<circle class="an-ring" cx="'+it[2]+'" cy="'+it[3]+'" r="9"/><circle class="an-dot" cx="'+it[2]+'" cy="'+it[3]+'" r="4.5"/>';
      var anchor=side==="l"?"end":"start",tx=side==="l"?lx-26:lx+26,cx=side==="l"?lx-10:lx+10;
      lab+='<g class="an-lab"><circle class="an-nb" cx="'+cx+'" cy="'+(ly-5)+'" r="9"/><text class="an-n" x="'+cx+'" y="'+(ly-1.5)+'" text-anchor="middle">'+num+'</text>'+
        '<text class="an-t" x="'+tx+'" y="'+ly+'" text-anchor="'+anchor+'">'+it[0]+'</text>';
      wrapTxt(it[1],32).forEach(function(line,j){lab+='<text class="an-d" x="'+tx+'" y="'+(ly+16+j*14)+'" text-anchor="'+anchor+'">'+line+'</text>';});
      lab+='</g>';
    });
  });
  return '<svg viewBox="0 0 900 540" role="img">'+s+lab+'</svg>';
}
var ANATS={
 printer:{k:"Ideas clave · 02",t:"La impresora Bambu Lab P1S",p:"Los elementos que conviene identificar antes de imprimir con el alumnado.",
  c:'<ellipse cx="450" cy="470" rx="160" ry="9" fill="#000" opacity=".1"/><use href="#s-ams" x="300" y="22" width="300" height="96"/><use href="#s-p1s" x="300" y="118" width="300" height="340"/>',
  i:[["Sistema AMS","Cuatro bobinas en ambiente seco; cambio automático de color.",450,52,"r"],
     ["Cámara interior","Supervisión del trabajo desde el ordenador o el móvil.",334,156,"l"],
     ["Pórtico CoreXY","Mueve el cabezal en X e Y con rapidez y precisión.",332,182,"l"],
     ["Cabezal (hotend)","Funde el PLA a unos 220 °C y lo deposita capa a capa.",449,192,"r"],
     ["Boquilla de 0,4 mm","Diámetro del hilo extruido; no tocar en caliente.",449,231,"r"],
     ["Puerta de cristal","Cierra la cámara: temperatura estable y seguridad.",585,262,"r"],
     ["Placa PEI texturizada","Magnética y flexible: se curva para liberar la pieza.",520,351,"r"],
     ["Cama caliente","Sube y baja en el eje Z; retirar piezas por debajo de 40 °C.",362,360,"l"],
     ["Pantalla y botones","Carga de filamento, red, microSD y autotest.",351,433,"l"],
     ["Conducto de purga","En la parte trasera: colocar un recipiente colector.",592,444,"r"]]},
 makerworld:{k:"Ideas clave · 03",t:"Una página de modelo en MakerWorld",p:"Qué mirar antes de descargar un modelo para el aula.",
  c:function(){return '<rect x="256" y="135" width="388" height="246" rx="10" fill="#15171a" opacity=".06"/>'+nest(mwUI("mwModel"),260,139,380,237.5);},
  i:[["Buscador","Términos en inglés amplían los resultados.",438,151,"r"],
     ["MakerLab","Generadores de modelos sin saber modelar.",553,154,"r"],
     ["Galería del modelo","Imágenes del autor: comprobar escala y detalle.",358,234,"l"],
     ["Autoría y licencia","CC BY, CC BY-NC…: condiciona el uso y la remezcla.",470,192,"l"],
     ["Valoraciones","Media de estrellas y número de opiniones.",520,207,"r"],
     ["Perfiles de impresión","Elegir uno para P1S y sin AMS si no hay cargador.",543,241,"r"],
     ["Abrir en Bambu Studio","Descarga el .3MF ya configurado.",512,284,"r"],
     ["Descargar","Obtiene la malla .STL para laminarla a mano.",601,284,"r"],
     ["Impresiones de la comunidad","Fotos reales: la prueba más fiable del modelo.",470,328,"l"],
     ["Más imágenes","Vistas adicionales del modelo y de sus piezas.",358,317,"l"]]},
 slicer:{k:"Ideas clave · 04",t:"La interfaz de Bambu Studio",p:"Las zonas del laminador que se usan en cada práctica.",
  c:function(){return '<rect x="256" y="135" width="388" height="246" rx="10" fill="#15171a" opacity=".06"/>'+nest(bsUI("bs01"),260,139,380,237.5);},
  i:[["Pestañas","Preparar · Vista previa · Dispositivo.",327,149,"l"],
     ["Impresora y placa","Bambu Lab P1S 0.4 · Textured PEI Plate.",311,177,"l"],
     ["Filamento","Tipo y color; con AMS, uno por ranura.",311,224,"l"],
     ["Proceso","Altura de capa: 0.20 mm Standard por defecto.",311,248,"l"],
     ["Parámetros","Relleno, soportes y Brim.",311,316,"l"],
     ["Barra de herramientas","Añadir, ordenar, escalar, cortar, texto…",458,167,"r"],
     ["Laminar e Imprimir","Calcula las capas y envía el trabajo.",579,148,"r"],
     ["Tipo de línea","Leyenda de colores y consumo de filamento.",418,213,"r"],
     ["Vista previa por capas","La pieza laminada sobre la placa.",498,258,"r"],
     ["Deslizador de capas","Recorre la impresión capa a capa.",629,265,"r"]]},
 design:{k:"Ideas clave · 05",t:"La interfaz de un programa de diseño 3D",p:"Tinkercad y Layerling comparten esta organización: lo aprendido en uno sirve en el otro.",
  c:function(){return '<rect x="256" y="135" width="388" height="246" rx="10" fill="#15171a" opacity=".06"/>'+nest(tcUI(),260,139,380,237.5);},
  i:[["Archivo y nombre","Guardado automático en la nube o el navegador.",292,150,"l"],
     ["Cubo de vistas","Orienta la cámara; botón derecho para orbitar.",287,205,"l"],
     ["Zoom y encuadre","Acercar, alejar y volver a la vista inicial.",287,250,"l"],
     ["Plano de trabajo","Rejilla en mm sobre la que se construye.",354,330,"l"],
     ["Objeto sólido","Añade volumen a la pieza.",406,268,"l"],
     ["Edición","Copiar, pegar, duplicar, eliminar, deshacer.",440,150,"r"],
     ["Importar y exportar","Entrada de modelos y salida en .STL al laminador.",587,150,"r"],
     ["Agrupar · Alinear · Simetría","Las operaciones que combinan formas.",470,170,"r"],
     ["Inspector de forma","Sólido u hueco y medidas exactas.",508,210,"r"],
     ["Hueco","Al agrupar, resta volumen (orificios, ranuras).",449,268,"r"],
     ["Biblioteca de formas","Caja, cilindro, esfera, texto y más.",606,264,"r"]]}
};
function renderAnatomy(){
  document.querySelectorAll("figure.anat[data-anat]").forEach(function(f){
    var a=ANATS[f.getAttribute("data-anat")]; if(!a) return;
    var center=typeof a.c==="function"?a.c():a.c;
    f.innerHTML='<div class="anat-k">'+a.k+'</div><h3>'+a.t+'</h3><p>'+a.p+'</p>'+ANAT(center,a.i).replace('role="img"','role="img" aria-label="Anatomía: '+a.t+'"')+
      '<ol class="anat-list">'+a.i.map(function(it){return "<li><b>"+it[0]+".</b> "+it[1]+"</li>";}).join("")+'</ol>';
  });
}
/* ---------- 5g. Atajos de teclado ---------- */
var KB_CATS={sel:"Edición y selección",for:"Sólido u orificio",org:"Organizar y mover",vis:"Vista",her:"Herramientas"};
var KB={
 tc:{keys:{W:["her","Plano"],R:["her","Regla"],D:["org","Apoyar"],F:["vis","Encuadrar"],H:["for","Hueco"],S:["for","Sólido"],L:["org","Alinear"],M:["org","Simetría"],Supr:["sel","Eliminar"],"←↑↓→":["org","Mover"]},
  lists:[["Edición",[["Ctrl+C","Copiar"],["Ctrl+V","Pegar"],["Ctrl+D","Duplicar y repetir"],["Ctrl+Z","Deshacer"],["Ctrl+Y","Rehacer"],["Ctrl+A","Seleccionar todo"]]],
   ["Agrupar y ocultar",[["Ctrl+G","Agrupar"],["Ctrl+Mayús+G","Desagrupar"],["Ctrl+H","Ocultar"],["Ctrl+Mayús+H","Mostrar todo"],["Ctrl+L","Bloquear"]]],
   ["Mover y vista",[["Flechas","Mover un paso"],["Mayús+Flechas","Mover diez pasos"],["Ctrl+↑ / ↓","Subir o bajar"],["Rueda","Acercar o alejar"],["Botón derecho","Orbitar"]]]]},
 ly:{keys:{W:["her","Plano"],E:["sel","Editar grupo"],R:["org","Girar 45°"],T:["for","Transparente"],O:["vis","Ortográfica"],P:["vis","Mirar plano"],Q:["vis","Medidas"],S:["for","Sólido"],D:["org","Bajar"],F:["vis","Zoom"],H:["for","Orificio"],L:["org","Alinear"],C:["org","Apoyar cara"],B:["her","Redondeo"],N:["her","Nota"],M:["org","Reflejo"],Supr:["sel","Eliminar"],Inicio:["vis","Encajar"],"←↑↓→":["org","Mover"]},
  lists:[["Edición",[["Ctrl+C / X / V","Copiar, cortar, pegar"],["Ctrl+D","Duplicar"],["Ctrl+Z","Deshacer"],["Ctrl+Y","Rehacer"],["Ctrl+A","Seleccionar todo"],["Ctrl+K","Buscar comandos"]]],
   ["Agrupar y archivo",[["Ctrl+G","Agrupar"],["Ctrl+B","Crear conjunto"],["Ctrl+Mayús+G","Desagrupar"],["Ctrl+H","Ocultar"],["Ctrl+Mayús+H","Mostrar todo"],["Ctrl+I / Ctrl+E","Importar / Exportar"]]],
   ["Formas y vista",[["Mayús+B","Chaflán"],["Mayús+R","Girar 22,5°"],["Mayús+W","Plano en la cara elegida"],["Alt+W","Plano a la placa"],["1 – 6","Vistas estándar"],["Mayús+F1","Ayuda interactiva"]]]]}
};
function kbHTML(app){
  var k=KB[app].keys,rows=[["Q","W","E","R","T","Y","U","I","O","P"],["A","S","D","F","G","H","J","K","L","Ñ"],["Z","X","C","V","B","N","M"],["Ctrl","Mayús","Alt","Supr","Inicio","←↑↓→"]];
  var cap=function(x){var d=k[x],wide=x.length>1?" wide":"";return d?'<div class="kc on c-'+d[0]+wide+'" title="'+d[1]+'">'+x+'<small>'+d[1]+'</small></div>':'<div class="kc'+wide+'">'+x+'</div>';};
  var map='<div class="kbd-map" role="img" aria-label="Esquema de teclado con los atajos de '+(app==="tc"?"Tinkercad":"Layerling")+'">'+rows.map(function(r){return '<div class="kb-row">'+r.map(cap).join("")+'</div>';}).join("")+'</div>';
  var leg='<div class="kb-legend">'+Object.keys(KB_CATS).map(function(c){return '<span><i class="kc c-'+c+'" style="min-height:0;max-width:none;flex:none;padding:0"></i>'+KB_CATS[c]+'</span>';}).join("")+'</div>';
  var lists='<div class="kb-lists">'+KB[app].lists.map(function(g){return '<div class="card"><h4>'+g[0]+'</h4><dl>'+g[1].map(function(p){return '<dt>'+p[0].split(/(\s\/\s|\+)/).map(function(t){return t==="+"?"+":(/^\s\/\s$/.test(t)?" / ":"<kbd>"+t+"</kbd>");}).join("")+'</dt><dd>'+p[1]+'</dd>';}).join("")+'</dl></div>';}).join("")+'</div>';
  return map+leg+lists+(app==="ly"?'<p class="small muted" style="margin-top:10px">Lista completa en la <a href="https://layerling.com/guia-es/shortcuts.html" target="_blank" rel="noopener noreferrer">guía de atajos de layerling</a>.</p>':'');
}
function renderKeyboards(){var a=document.getElementById("kb-tc"),b=document.getElementById("kb-ly");if(a)a.innerHTML=kbHTML("tc");if(b)b.innerHTML=kbHTML("ly");}
/* Pestañas accesibles (teclado: flechas, Inicio, Fin) */
function initTabs(){
  document.querySelectorAll("[data-tabs]").forEach(function(set){
    var tabs=[].slice.call(set.querySelectorAll(':scope > .tablist > [role=tab]'));
    var sel=function(t,focus){tabs.forEach(function(x){var on=x===t;x.setAttribute("aria-selected",on?"true":"false");x.tabIndex=on?0:-1;var p=document.getElementById(x.getAttribute("aria-controls"));if(p)p.hidden=!on;});if(focus)t.focus();};
    tabs.forEach(function(t,i){t.addEventListener("click",function(){sel(t);});t.addEventListener("keydown",function(e){var j=null;if(e.key==="ArrowRight")j=(i+1)%tabs.length;else if(e.key==="ArrowLeft")j=(i-1+tabs.length)%tabs.length;else if(e.key==="Home")j=0;else if(e.key==="End")j=tabs.length-1;if(j!==null){e.preventDefault();sel(tabs[j],true);}});});
    var byHash=function(){var h=location.hash.slice(1);tabs.forEach(function(t){var p=document.getElementById(t.getAttribute("aria-controls"));if(h&&p&&(p.id===h||p.querySelector("#"+CSS.escape(h)))){sel(t);set.scrollIntoView({block:"start"});}});};
    byHash();window.addEventListener("hashchange",byHash);
  });
}
/* ---------- 5h. Ilustraciones propias basadas en el curso del CEP de Granada ---------- */
var IL=(function(){
  var INK="#1f2226",OR="#e2672e",ORL="#f39a62",ORD="#b04a1c",TE="#1d7386",TEL="#4bb0c3",YE="#e2ad1f",GR="#3c8a46",MU="#5c636b",RD="#d8432f",PEI="#c49a52";
  var r=function(x,y,w,h,f,ex){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'"'+(ex||"")+'/>';};
  var t=function(x,y,s,sz,f,w,a){return '<text x="'+x+'" y="'+y+'" font-family="system-ui,Segoe UI,Arial,sans-serif" font-size="'+(sz||14)+'" font-weight="'+(w||400)+'" fill="'+(f||INK)+'" text-anchor="'+(a||"start")+'">'+s+'</text>';};
  var tm=function(x,y,s,sz,f,a){return '<text x="'+x+'" y="'+y+'" font-family="ui-monospace,Consolas,monospace" font-size="'+(sz||12)+'" font-weight="700" fill="'+(f||MU)+'" text-anchor="'+(a||"start")+'">'+s+'</text>';};
  var ln=function(x1,y1,x2,y2,c,w,ex){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(c||INK)+'" stroke-width="'+(w||2)+'"'+(ex||"")+'/>';};
  var arr=function(x1,y,x2){return ln(x1,y,x2-10,y,OR,4,' stroke-linecap="round"')+'<polygon points="'+x2+','+y+' '+(x2-12)+','+(y-8)+' '+(x2-12)+','+(y+8)+'" fill="'+OR+'"/>';};
  var card=function(x,y,w,h){return r(x,y,w,h,"#fff",' rx="12" stroke="#d5d9df" stroke-width="1.5"');};
  var grid=(function(){var g="";for(var x=12;x<600;x+=24)g+=ln(x,46,x,338,"#e6e9ee",1);for(var y=58;y<338;y+=24)g+=ln(0,y,600,y,"#e6e9ee",1);return g;})();
  var frame=function(title,inner,foot){return '<svg viewBox="0 0 600 338" role="img"><rect width="600" height="338" fill="#f8f9fb"/>'+grid+r(0,0,600,46,INK)+r(0,46,600,3,OR)+
    tm(22,29,title.toUpperCase(),14,ORL)+'<g fill="#5c636b"><rect x="560" y="18" width="6" height="6"/><rect x="570" y="18" width="6" height="6" fill="'+OR+'"/><rect x="550" y="18" width="6" height="6"/></g>'+inner+(foot?r(0,308,600,30,"#eef0f3")+t(300,328,foot,13,MU,600,"middle"):"")+'</svg>';};
  var spool=function(cx,cy,R,c){return '<circle cx="'+cx+'" cy="'+cy+'" r="'+(R+4)+'" fill="'+INK+'"/><circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="'+c+'"/><circle cx="'+cx+'" cy="'+cy+'" r="'+(R*.62)+'" fill="none" stroke="#000" stroke-opacity=".12" stroke-width="'+(R*.22)+'"/><circle cx="'+cx+'" cy="'+cy+'" r="'+(R*.3)+'" fill="'+INK+'"/><circle cx="'+cx+'" cy="'+cy+'" r="'+(R*.12)+'" fill="#f8f9fb"/>';};
  var bed=function(x,y,w){return r(x,y,w,8,PEI,' rx="2"')+r(x+6,y+8,w-12,10,"#3a3d43",' rx="2"');};
  var layered=function(x,y,w,h,c,step){var s=r(x,y,w,h,c,' stroke="'+INK+'" stroke-width="2"');for(var yy=y+(step||8);yy<y+h;yy+=(step||8))s+=ln(x,yy,x+w,yy,"#000",1,' stroke-opacity=".18"');return s;};
  var mark=function(x,y,ok){return ok?'<circle cx="'+x+'" cy="'+y+'" r="16" fill="'+GR+'"/><path d="M'+(x-7)+' '+y+' l5 5 l9 -10" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>':'<circle cx="'+x+'" cy="'+y+'" r="16" fill="'+RD+'"/><path d="M'+(x-6)+' '+(y-6)+' l12 12 M'+(x+6)+' '+(y-6)+' l-12 12" stroke="#fff" stroke-width="4" stroke-linecap="round"/>';};
  var err=function(title,draw,what,fix){return frame("Errores de impresión · "+title,bed(90,262,420)+draw+card(372,70,206,92)+tm(386,92,"QUÉ OCURRE",11,OR)+
    wrap(what,26).map(function(s,i){return t(386,112+i*17,s,13);}).join(""),"Qué revisar: "+fix);};
  function wrap(s,n){var w=s.split(" "),o=[],c="";w.forEach(function(x){if((c+" "+x).trim().length>n){o.push(c.trim());c=x;}else c+=" "+x;});if(c.trim())o.push(c.trim());return o;}
  return {
   g003:function(){var lab=["Diseño digital","Material","Impresora 3D","Objeto"],xs=[30,175,320,465],s="";
     xs.forEach(function(x,i){s+=card(x,78,110,160)+tm(x+55,226,String(i+1).padStart(2,"0"),12,OR,"middle")+t(x+55,262,lab[i],15,INK,700,"middle");if(i<3)s+=arr(x+114,158,x+172);});
     s+=r(52,108,66,46,INK,' rx="4"')+r(57,113,56,36,"#2d6f84")+'<g stroke="#fff" stroke-width="1.6" fill="none"><polygon points="85,118 100,126 85,134 70,126"/><polyline points="70,126 70,140 85,148 100,140 100,126"/><line x1="85" y1="134" x2="85" y2="148"/></g>'+r(78,154,14,10,INK)+r(68,164,34,5,INK,' rx="2"');
     s+=spool(230,140,30,OR)+'<use href="#s-p1s" x="340" y="92" width="70" height="80"/>'+isoBox(520,180,32,40,"#f39a62","#e2672e","#b04a1c");
     return frame("¿Qué es una impresora 3D?",s,"Un aparato que convierte un diseño digital en un objeto físico, capa a capa.");},
   g023:function(){var s=r(225,150,150,110,"#fff",' stroke="'+INK+'" stroke-width="2.5"')+'<polygon points="212,152 300,92 388,152" fill="'+OR+'" stroke="'+INK+'" stroke-width="2.5"/>'+
       r(285,205,30,55,"#b48a5a",' stroke="'+INK+'" stroke-width="2"')+r(240,175,30,24,TEL,' stroke="'+INK+'" stroke-width="2"')+r(330,175,30,24,TEL,' stroke="'+INK+'" stroke-width="2"')+
       r(283,110,34,24,INK,' rx="3"');
     for(var i=0;i<5;i++)for(var j=0;j<3;j++)if((i+j)%2===0)s+=r(288+i*5,115+j*6,3,3,RD);
     s+=r(220,268,160,10,"#fff",' stroke="'+INK+'" stroke-width="1.5"');for(var k=0;k<=16;k++)s+=ln(220+k*10,268,220+k*10,k%4?273:278,INK,1);s+=tm(300,296,"PLANO A ESCALA 1:50",11,MU,"middle");
     var box=function(x,y,h,b,tx,c){return card(x,y,170,h)+r(x,y,6,h,c,' rx="3"')+t(x+16,y+24,b,14,INK,700)+wrap(tx,22).map(function(q,i){return t(x+16,y+44+i*17,q,12.5,MU);}).join("");};
     s+=box(18,70,92,"Matemáticas","Geometría, volumen, medidas y escalas.",OR)+box(18,180,92,"Educación Artística","Diseño 3D del plano y la fachada.",YE)+
        box(412,70,92,"Robótica educativa","Domótica con micro:bit en el tejado.",TE)+box(412,180,92,"Miniempresa","Presupuesto de materiales y cultura maker.",GR);
     s+=ln(188,116,250,160,MU,1.5,' stroke-dasharray="4 4"')+ln(412,116,318,122,MU,1.5,' stroke-dasharray="4 4"')+ln(188,226,230,250,MU,1.5,' stroke-dasharray="4 4"')+ln(412,226,370,240,MU,1.5,' stroke-dasharray="4 4"');
     return frame("Proyecto de Primaria · vivienda domótica",s);},
   g029:function(){var tiles=[["Juegos tradicionales","trompos, chapas, billarda"],["Cuerpos geométricos","diseño y medida"],["Capas de la Tierra","maqueta en sección"],["Célula animal y vegetal","vista en sección"],["Puzles del municipio","mapas en relieve"],["Marcapáginas","Día del Libro"]],s="";
     tiles.forEach(function(q,i){var x=24+(i%3)*188,y=62+Math.floor(i/3)*122;s+=card(x,y,176,112)+t(x+88,y+92,q[0],13.5,INK,700,"middle")+t(x+88,y+106,q[1],11,MU,400,"middle");
       var cx=x+88,cy=y+42;
       if(i===0)s+='<polygon points="'+(cx-22)+','+(cy-10)+' '+(cx+22)+','+(cy-10)+' '+cx+','+(cy+26)+'" fill="'+OR+'" stroke="'+INK+'" stroke-width="2"/>'+r(cx-4,cy-24,8,14,INK)+'<ellipse cx="'+cx+'" cy="'+(cy-10)+'" rx="22" ry="6" fill="'+ORL+'" stroke="'+INK+'" stroke-width="2"/>';
       if(i===1)s+=isoBox(cx-26,cy+20,16,22,"#f0645f","#e0312c","#b8231f")+'<polygon points="'+(cx+2)+','+(cy+22)+' '+(cx+30)+','+(cy+22)+' '+(cx+16)+','+(cy-18)+'" fill="'+YE+'" stroke="'+INK+'" stroke-width="2"/>'+'<circle cx="'+(cx+46)+'" cy="'+(cy+8)+'" r="14" fill="'+TEL+'" stroke="'+INK+'" stroke-width="2"/>';
       if(i===2)s+='<path d="M'+(cx-40)+' '+(cy+26)+' A40 40 0 0 1 '+(cx+40)+' '+(cy+26)+'Z" fill="#8b5a2b" stroke="'+INK+'" stroke-width="2"/><path d="M'+(cx-32)+' '+(cy+26)+' A32 32 0 0 1 '+(cx+32)+' '+(cy+26)+'Z" fill="'+OR+'"/><path d="M'+(cx-18)+' '+(cy+26)+' A18 18 0 0 1 '+(cx+18)+' '+(cy+26)+'Z" fill="'+YE+'"/><path d="M'+(cx-8)+' '+(cy+26)+' A8 8 0 0 1 '+(cx+8)+' '+(cy+26)+'Z" fill="'+RD+'"/>';
       if(i===3)s+='<ellipse cx="'+cx+'" cy="'+(cy+4)+'" rx="40" ry="26" fill="#cdeccf" stroke="'+GR+'" stroke-width="3"/><circle cx="'+(cx+6)+'" cy="'+(cy+4)+'" r="11" fill="#8e4bb5" stroke="'+INK+'" stroke-width="1.5"/><ellipse cx="'+(cx-22)+'" cy="'+(cy+10)+'" rx="7" ry="4" fill="'+OR+'"/><ellipse cx="'+(cx+26)+'" cy="'+(cy-6)+'" rx="6" ry="3.5" fill="'+OR+'"/>';
       if(i===4)s+='<path d="M'+(cx-26)+' '+(cy-20)+' h18 a8 8 0 1 1 16 0 h18 v18 a8 8 0 1 0 0 16 v18 h-52z" fill="'+TEL+'" stroke="'+INK+'" stroke-width="2"/>';
       if(i===5)s+='<path d="M'+(cx-12)+' '+(cy-26)+' h24 v52 l-12 -10 l-12 10z" fill="'+OR+'" stroke="'+INK+'" stroke-width="2"/>'+ln(cx,cy-26,cx+18,cy-34,YE,3);
     });
     return frame("Proyectos para cambiar el aula",s);},
   g027:function(){var F=[["PLA",OR,"Fácil de imprimir","Se reblandece a 60 °C","Recomendado"],["PETG",TE,"Resistente y flexible","Apto para exterior","Avanzado"],["ABS",MU,"Necesita cámara cerrada","Emite vapores","No en el aula"],["TPU",GR,"Flexible como goma","Sin AMS","Avanzado"]],s="";
     F.forEach(function(f,i){var cx=75+i*150;s+=spool(cx,126,44,f[1])+t(cx,206,f[0],22,INK,800,"middle")+t(cx,228,f[2],12.5,MU,400,"middle")+t(cx,246,f[3],12.5,MU,400,"middle")+
       r(cx-52,258,104,24,f[4]==="Recomendado"?GR:(f[4]==="No en el aula"?RD:"#8a9099"),' rx="12"')+t(cx,275,f[4],12,"#fff",700,"middle");});
     s+=r(470,58,112,26,INK,' rx="13"')+tm(526,76,"Ø 1,75 mm",12,"#fff","middle");
     return frame("Filamentos para FDM",s,"El PLA es el filamento de referencia en educación.");},
   g090:function(){var st=[["Repositorio","o diseño 3D",".STL"],["Laminado","capas y rutas",".gcode.3mf"],["Impresión","Bambu Lab P1S","PLA"],["Postprocesado","soportes y acabado","pieza"]],s="";
     st.forEach(function(q,i){var x=20+i*146;s+=card(x,80,124,170)+t(x+62,206,q[0],14.5,INK,700,"middle")+t(x+62,224,q[1],12,MU,400,"middle")+r(x+22,232,80,20,"#eef0f3",' rx="10"')+tm(x+62,246,q[2],11,OR,"middle");if(i<3)s+=arr(x+126,165,x+144);});
     s+='<g transform="translate(46 100)">'+r(0,8,72,62,"#c79a62",' rx="6" stroke="'+INK+'" stroke-width="2"')+r(0,30,72,6,"#8b6235")+r(30,24,12,18,YE,' stroke="'+INK+'" stroke-width="1.5"')+'</g>';
     s+='<g transform="translate(190 100)">'+[OR,TE,YE,GR].map(function(c,k){return r(0,8+k*15,74,11,c,' rx="2" stroke="'+INK+'" stroke-width="1.5"');}).join("")+'</g>';
     s+='<use href="#s-p1s" x="342" y="94" width="66" height="78"/>';
     s+='<g transform="translate(482 102)">'+isoBox(36,60,26,34,"#f39a62","#e2672e","#b04a1c")+'<path d="M58 6 l14 14 l-6 6 l-14 -14z" fill="#9aa0a8" stroke="'+INK+'" stroke-width="1.5"/></g>';
     return frame("El proceso de impresión FDM",s,"Del modelo a la pieza: cuatro pasos que se repiten en cada proyecto.");},
   g108:function(){var P=[["Demasiado cerca","atascos y pie de elefante",0],["Correcta","líneas unidas y planas",1],["Demasiado lejos","hilos separados, se despega",2]],s="";
     P.forEach(function(q,i){var x=24+i*192,cx=x+88;s+=card(x,62,176,232)+t(cx,256,q[0],15,INK,700,"middle")+t(cx,276,q[1],12,MU,400,"middle")+r(x+18,210,140,10,PEI,' rx="2"');
       var noz=[188,176,152][q[2]];s+='<polygon points="'+(cx-14)+','+(noz-30)+' '+(cx+14)+','+(noz-30)+' '+(cx+5)+','+noz+' '+(cx-5)+','+noz+'" fill="#e3b552" stroke="'+INK+'" stroke-width="2"/>';
       for(var k=0;k<4;k++){var px=x+38+k*34;if(q[2]===0)s+='<ellipse cx="'+(px+2)+'" cy="205" rx="22" ry="4" fill="'+OR+'" stroke="'+ORD+'"/>';else if(q[2]===1)s+='<ellipse cx="'+px+'" cy="202" rx="16" ry="7" fill="'+OR+'" stroke="'+ORD+'"/>';else s+='<circle cx="'+px+'" cy="198" r="9" fill="'+OR+'" stroke="'+ORD+'"/>';}
       s+=mark(x+150,84,q[2]===1);});
     return frame("Ajuste de la primera capa",s);},
   g109:function(){var E=[["Laminador","Perfil, altura de capa y soportes adecuados a cada pieza."],["Mecánica","Nivelación y calibración: automáticas en la P1S."],["Filamento","Filamento de calidad y seco: guardarlo con gel de sílice."],["Velocidad","Velocidades excesivas para la pieza o el material."],["Microatascos","Boquilla demasiado cerca o temperatura baja."]],s="";
     E.forEach(function(q,i){var y=64+i*48;s+=card(24,y,552,40)+r(24,y,40,40,[OR,TE,YE,GR,RD][i],' rx="10"')+tm(44,y+26,String(i+1),15,"#fff","middle")+t(80,y+25,q[0],15,INK,700)+t(200,y+25,q[1],13.5,MU);});
     return frame("Errores más comunes",s);},
   g098:function(){return err("warping",'<path d="M150 228 Q150 252 128 246 L150 140 L450 140 L472 246 Q450 252 450 228 Z" fill="'+OR+'" stroke="'+INK+'" stroke-width="2"/>'+layered(150,140,300,88,OR,10)+'<path d="M128 246 L150 228 L150 140 M472 246 L450 228" stroke="'+INK+'" stroke-width="2" fill="none"/>'+arr(120,232,120)+ln(126,256,126,232,RD,3)+ln(474,256,474,232,RD,3),"Las esquinas se levantan de la placa y la pieza se curva.","placa limpia, tipo de placa correcto y Brim.");},
   g099:function(){return err("cracking",layered(210,80,140,180,OR,10)+'<path d="M210 140 l20 4 l15 -5 l20 6 l18 -4 l22 5 l20 -3 l25 4" stroke="'+INK+'" stroke-width="3" fill="none"/><path d="M210 190 l25 -4 l20 5 l18 -4 l22 5 l20 -4 l35 3" stroke="'+INK+'" stroke-width="3" fill="none"/>',"Las capas no se unen y la pieza se abre en horizontal.","evitar corrientes de aire y abrir la puerta solo con PLA en aulas cálidas.");},
   g100:function(){return err("capas desplazadas",layered(170,180,150,80,OR,10)+layered(214,90,150,90,OR,10)+'<path d="M330 120 h30" stroke="'+RD+'" stroke-width="4" marker-end="url(#m-arr)"/>',"La parte superior se desplaza respecto a la inferior.","que nada roce el cabezal, golpes o tirones durante la impresión.");},
   g101:function(){var hairs="";for(var k=0;k<6;k++)hairs+='<path d="M200 '+(120+k*20)+' Q260 '+(140+k*20)+' 320 '+(118+k*20)+'" stroke="'+OR+'" stroke-width="1.4" fill="none"/>';
     return err("hilillos (stringing)",layered(150,110,50,150,OR,10)+layered(320,110,50,150,OR,10)+hairs,"Restos finos de plástico entre partes separadas de la pieza.","temperatura, retracción y secado del filamento.");},
   g102:function(){return err("sobrecalentamiento",layered(200,180,160,80,OR,10)+'<path d="M255 180 C255 140 262 120 268 100 C280 112 290 128 300 140 C310 152 306 170 305 180 Z" fill="'+OR+'" stroke="'+INK+'" stroke-width="2"/>'+'<path d="M226 104 q7 -8 0 -16 q-7 -8 0 -16 M330 104 q7 -8 0 -16 q-7 -8 0 -16 M352 120 q7 -8 0 -16 q-7 -8 0 -16" stroke="'+RD+'" stroke-width="3" fill="none"/>',"Los detalles pequeños se deforman por exceso de calor.","ventilación de capa y temperatura de la boquilla.");},
   g103:function(){return err("pie de elefante",'<polygon points="196,262 364,262 356,244 346,238 346,100 214,100 214,238 204,244" fill="'+OR+'" stroke="'+INK+'" stroke-width="2"/>'+layered(214,100,132,138,OR,10)+'<path d="M190 250 h-24 M370 250 h24" stroke="'+RD+'" stroke-width="3"/>',"Las primeras capas se ensanchan sobre la placa.","temperatura de la cama y compensación de pie de elefante.");},
   g107:function(){return err("falta de relleno",r(170,90,190,170,"#fff",' stroke="'+INK+'" stroke-width="2"')+r(170,90,14,170,OR)+r(346,90,14,170,OR)+r(170,90,190,12,OR)+'<g stroke="'+OR+'" stroke-width="3" stroke-dasharray="10 9">'+ln(184,150,346,190)+ln(184,190,346,150)+ln(184,230,346,120)+'</g>'+r(150,170,230,8,"#f8f9fb")+ln(150,170,380,170,RD,2,' stroke-dasharray="5 4"'),"Paredes finas sin relleno y capas que se separan.","perímetros, altura de capa y temperatura.");},
   g112:function(){var s='<polygon points="90,230 330,230 380,190 140,190" fill="#2e8aa0" stroke="'+INK+'" stroke-width="2"/>'+r(90,230,240,18,TE,' stroke="'+INK+'" stroke-width="2"')+'<polygon points="330,230 380,190 380,208 330,248" fill="#15596a" stroke="'+INK+'" stroke-width="2"/>'+
       '<text x="232" y="222" font-family="Arial Black,Arial" font-size="34" font-weight="900" fill="'+OR+'" stroke="'+INK+'" stroke-width="1.5" text-anchor="middle" transform="skewX(-30) translate(118 0)">AULA</text>';
     s+=card(440,64,136,232)+tm(508,86,"CAPAS",11,MU,"middle")+r(504,96,8,180,"#d5d9df",' rx="4"')+r(504,196,8,80,TE,' rx="4"')+r(504,150,8,46,OR)+
       r(470,190,72,14,INK,' rx="7"')+tm(506,201,"⏸ 2 mm",10,"#fff","middle")+t(508,292,"pausa y cambio",11.5,MU,400,"middle");
     return frame("Creaciones con cambio de filamento",s,"Una pausa en la capa elegida permite imprimir en dos colores sin AMS.");},
   g114:function(){var s=r(70,70,320,220,PEI,' rx="14" stroke="'+INK+'" stroke-width="2"')+r(70,70,320,220,"url(#p-tex)",' rx="14" opacity=".55"'),names=["3.º A","3.º B","3.º C","4.º A","4.º B","4.º C"];
     names.forEach(function(nm,i){var x=92+(i%3)*100,y=96+Math.floor(i/3)*96;s+=r(x,y,84,54,TE,' rx="12" stroke="'+INK+'" stroke-width="2"')+'<circle cx="'+(x+15)+'" cy="'+(y+27)+'" r="6" fill="'+PEI+'" stroke="'+INK+'" stroke-width="1.5"/>'+t(x+50,y+33,nm,14,"#fff",800,"middle");});
     s+=card(412,90,166,170)+t(495,128,"Una placa",16,INK,700,"middle")+t(495,150,"seis piezas",14,MU,400,"middle")+r(436,170,118,26,OR,' rx="13"')+tm(495,188,"Auto-organizar",11,"#fff","middle")+r(436,206,118,26,INK,' rx="13"')+tm(495,224,"Por objeto",11,"#fff","middle");
     return frame("Producción en serie",s,"Llaveros con nombre repetidos y organizados en una misma placa.");}
  };
})();
function renderIllustrations(){document.querySelectorAll("[data-ill]").forEach(function(d){if(d.querySelector("svg"))return;var f=IL[d.getAttribute("data-ill")];if(f)d.innerHTML=f();});}
/* Visor ampliado para las diapositivas */
function initLightbox(){
  var lb=document.createElement("div");lb.className="lightbox";lb.setAttribute("role","dialog");lb.setAttribute("aria-modal","true");lb.setAttribute("aria-label","Imagen ampliada");
  lb.innerHTML='<div><img alt=""><div class="lb-svg"></div><p></p><p><button type="button" class="reset" style="color:#fff;border-color:#888">Cerrar (Esc)</button></p></div>';document.body.appendChild(lb);
  var last=null,btn=lb.querySelector("button");
  var close=function(){if(!lb.classList.contains("on"))return;lb.classList.remove("on");if(last)last.focus();};
  lb.addEventListener("click",close);document.addEventListener("keydown",function(e){if(e.key==="Escape")close();if(e.key==="Tab"&&lb.classList.contains("on")){e.preventDefault();btn.focus();}});
  document.querySelectorAll(".gal img, .gal .ill16").forEach(function(im){
    var isSvg=im.classList.contains("ill16"),label=isSvg?im.getAttribute("aria-label"):im.alt;
    im.setAttribute("tabindex","0");im.setAttribute("role","button");im.setAttribute("aria-label","Ampliar: "+label);
    var open=function(){last=im;var li=lb.querySelector("img"),ls=lb.querySelector(".lb-svg");
      if(isSvg){li.style.display="none";ls.style.display="block";ls.innerHTML=im.innerHTML;}else{ls.style.display="none";li.style.display="";li.src=im.src;li.alt=im.alt;}
      var b=im.parentNode.querySelector("figcaption b");lb.querySelector("p").textContent=(b?b.textContent:"");lb.classList.add("on");btn.focus();};
    im.addEventListener("click",open);im.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();open();}});
  });
}
/* Pasos del laminador en desplegables */
function foldSteps(){
  document.querySelectorAll("#laminador .task ol.steps").forEach(function(ol){
    var d=document.createElement("details");d.className="how";
    d.innerHTML='<summary>📋 Paso a paso · '+ol.children.length+' pasos</summary>';
    ol.parentNode.insertBefore(d,ol);d.appendChild(ol);
  });
}

function renderShots(){
  document.querySelectorAll("figure.shot[data-ui]").forEach(function(f){
    var v=f.getAttribute("data-ui"),bs=v.indexOf("bs")===0,name=bs?"Bambu Studio":"Lychee Slicer";
    if(FIGS[v]){var cp=f.querySelector("figcaption");f.innerHTML='<div class="shot-media">'+FIGS[v]()+'</div>'+(cp?cp.outerHTML:"");return;}
    if(v==="senecaUI"){var cap=f.querySelector("figcaption");f.innerHTML='<div class="shot-media">'+senecaUI()+'</div>'+(cap?cap.outerHTML:"");return;}
    if(v.indexOf("mw")===0||v==="tcUI"){
      var mw=v.indexOf("mw")===0;
      f.innerHTML='<div class="shot-media">'+(mw?mwUI(v):tcUI())+'</div><figcaption>'+(mw?"Ilustración de la interfaz de MakerWorld (makerworld.com/es).":"Esquema del editor de Tinkercad: 1 plano de trabajo · 2 cubo de vistas · 3 agrupar, alinear y simetría · 4 formas básicas · 5 sólido o hueco · 6 importar y exportar.")+(mw?" Los números siguen el orden de los pasos.":"")+'</figcaption>';
      return;
    }
    f.innerHTML='<div class="shot-media">'+(bs?bsUI(v):lsUI(v))+'</div><figcaption>Esquema de la interfaz de '+name+'. Los números siguen el orden de los pasos.</figcaption>';
    var src=f.getAttribute("data-img"); if(!src||location.protocol==="file:") return;
    var img=new Image();
    img.onload=function(){img.alt="Captura de "+name;f.querySelector(".shot-media").innerHTML="";f.querySelector(".shot-media").appendChild(img);f.querySelector("figcaption").textContent="Captura de "+name+".";};
    img.src=src;
  });
}

/* ---------- 6. Progreso persistente ---------- */
var KEY="impresion3d-aula:progreso";
var state={};
function load(){try{state=JSON.parse(localStorage.getItem(KEY))||{};}catch(e){state={};}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}
var ALL_IDS=(function(){var a=[],add=function(p,n){for(var i=1;i<=n;i++)a.push(p+String(i).padStart(2,"0"));};add("mw-",4);add("bs-",5);add("ls-",3);add("dp-",11);add("ly-",9);add("as-",3);add("reto-",10);add("cs-",2);return a;})();
function update(){
  var boxes=[].slice.call(document.querySelectorAll("input.track"));
  boxes.forEach(function(b){var t=b.closest(".task"); if(t) t.classList.toggle("done",b.checked);});
  var done=ALL_IDS.filter(function(id){return state[id];}).length;
  var pct=Math.round(done/ALL_IDS.length*100);
  var bf=document.getElementById("barFill"),pt=document.getElementById("progText");
  if(bf)bf.style.width=pct+"%";
  if(pt){pt.textContent=done+"/"+ALL_IDS.length;pt.title="Progreso global: "+done+" de "+ALL_IDS.length+" prácticas y retos completados (guardado en este navegador)";}
  var bar=document.querySelector(".prog");if(bar){bar.setAttribute("role","progressbar");bar.setAttribute("aria-valuemin","0");bar.setAttribute("aria-valuemax",String(ALL_IDS.length));bar.setAttribute("aria-valuenow",String(done));bar.setAttribute("aria-label","Prácticas y retos completados");}
  document.querySelectorAll(".sec-count[data-count]").forEach(function(c){
    var sec=c.closest("section"),all=sec.querySelectorAll("input.track"),ok=sec.querySelectorAll("input.track:checked");
    c.textContent=ok.length+"/"+all.length+" completadas";
  });
  renderRoute();
}
function bindProgress(){
  document.querySelectorAll("input.track").forEach(function(b){
    b.checked=!!state[b.getAttribute("data-id")];
    b.addEventListener("change",function(){
      var id=b.getAttribute("data-id");
      if(b.checked) state[id]=1; else delete state[id];
      save(); update();
    });
  });
  var reset=function(){
    if(!window.confirm("¿Reiniciar el progreso guardado en este navegador?")) return;
    state={}; save(); try{localStorage.removeItem(KEY);}catch(e){}
    document.querySelectorAll("input.track").forEach(function(b){b.checked=false;});
    update();
  };
  ["resetBtn","resetBtn2"].forEach(function(id){var b=document.getElementById(id);if(b)b.addEventListener("click",reset);});
  update();
}

/* ---------- 7. Tema claro / oscuro ---------- */
var TKEY="impresion3d-aula:tema";
function initTheme(){
  var root=document.documentElement;
  try{var t=localStorage.getItem(TKEY); if(t==="dark"||t==="light") root.setAttribute("data-theme",t);}catch(e){}
  document.getElementById("themeBtn").addEventListener("click",function(){
    var cur=root.getAttribute("data-theme")||(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
    var next=cur==="dark"?"light":"dark";
    root.setAttribute("data-theme",next);
    try{localStorage.setItem(TKEY,next);}catch(e){}
  });
}

/* ---------- 8. Navegación, animaciones y enlaces ---------- */
function initNav(){
  var page=document.body.getAttribute("data-page");
  if(page){document.querySelectorAll("nav.main a").forEach(function(a){if(a.getAttribute("href").split("#")[0]===page){a.classList.add("on");a.setAttribute("aria-current","page");}});
    if(window.matchMedia&&window.matchMedia("(max-width:759px)").matches){var w=document.querySelector(".side-wrap");if(w)w.open=false;}
    if(location.hash){var t=document.getElementById(location.hash.slice(1));if(t)setTimeout(function(){t.scrollIntoView();},60);}
    /* Resaltar en el menú lateral el subapartado que se está leyendo */
    var subLinks={};document.querySelectorAll('.side a[data-sub][href^="#"]').forEach(function(a){subLinks[a.getAttribute("data-sub")]=a;});
    if(Object.keys(subLinks).length&&"IntersectionObserver" in window){
      var mark=function(id){Object.keys(subLinks).forEach(function(k){subLinks[k].classList.toggle("on",k===id);});var a=subLinks[id],sd=document.querySelector(".side");
        if(a&&sd&&sd.scrollHeight>sd.clientHeight){var r=a.getBoundingClientRect(),s=sd.getBoundingClientRect();if(r.top<s.top||r.bottom>s.bottom)sd.scrollTop+=r.top-s.top-sd.clientHeight/2;}};
      var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)mark(e.target.id);});},{rootMargin:"-20% 0px -70% 0px"});
      Object.keys(subLinks).forEach(function(id){var h=document.getElementById(id);if(h)io2.observe(h);});
    }
    return;}
  var links={};
  document.querySelectorAll("nav.main a").forEach(function(a){links[a.getAttribute("href").slice(1)]=a;});
  if(!("IntersectionObserver" in window)) return;
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        Object.keys(links).forEach(function(k){links[k].classList.remove("on");});
        if(links[e.target.id]) links[e.target.id].classList.add("on");
      }
    });
  },{rootMargin:"-45% 0px -50% 0px"});
  document.querySelectorAll("main section[id]").forEach(function(s){io.observe(s);});
}
function initAnims(){
  document.querySelectorAll("svg.anim").forEach(function(s){
    s.setAttribute("tabindex","0");s.setAttribute("role","button");s.setAttribute("aria-pressed","false");
    s.setAttribute("aria-label",(s.getAttribute("aria-label")||"Animación")+". Pulsa Intro para pausar o reanudar.");
    var t=function(){var p=s.classList.toggle("paused");s.setAttribute("aria-pressed",p?"true":"false");};
    s.addEventListener("click",t);
    s.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();t();}});
  });
}
function initLinks(){
  document.querySelectorAll('a[href^="http"]').forEach(function(a){a.target="_blank";if(!/noopener/.test(a.rel))a.rel=(a.rel+" noopener noreferrer").trim();});
}

/* ---------- 9. Filtro por área curricular ---------- */
var FILTERS=[["todas","Todas"],["matematicas","Matemáticas"],["ciencias","Ciencias y Geografía"],["historia","Historia"],["robotica","Robótica"],["inclusion","Inclusión PT/AL"]];
function initFilters(){
  document.querySelectorAll(".filters[data-target]").forEach(function(bar){
    var host=document.getElementById(bar.getAttribute("data-target")); if(!host) return;
    bar.innerHTML=FILTERS.map(function(f,i){return '<button type="button" data-f="'+f[0]+'" aria-pressed="'+(i?"false":"true")+'">'+f[1]+'</button>';}).join("")+'<span class="fcount" aria-live="polite"></span>';
    var count=bar.querySelector(".fcount");
    var apply=function(f){
      var items=host.querySelectorAll("[data-area]"),n=0;
      items.forEach(function(it){
        var show=f==="todas"||(" "+it.getAttribute("data-area")+" ").indexOf(" "+f+" ")>-1;
        it.classList.toggle("is-hidden",!show); if(show) n++;
      });
      count.textContent=n?("Mostrando "+n+" de "+items.length):"Sin tarjetas en esta área";
    };
    bar.addEventListener("click",function(e){
      var b=e.target.closest("button[data-f]"); if(!b) return;
      bar.querySelectorAll("button[data-f]").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false");});
      apply(b.getAttribute("data-f"));
    });
    apply("todas");
  });
}

/* ---------- 10. Itinerario, glosario, secuencia, diagnóstico, clases y Séneca ---------- */
function pageHref(file,id){return document.body.getAttribute("data-page")?file+(id?"#"+id:""):"#"+(id||"");}
var ROUTE=[
 {n:"01",t:"¿Por qué 3D?",d:"Sentido y palabras clave",f:"01-por-que.html",id:"porque",ic:"bulb",lv:"Base"},
 {n:"02",t:"La impresora",d:"Montar, conectar y cuidar",f:"02-impresora.html",id:"impresora",ic:"printer",lv:"Base"},
 {n:"03",t:"Repositorios",d:"Buscar y descargar modelos",f:"03-repositorios.html",id:"repositorios",ic:"chest",lv:"Preparar",p:["mw-"]},
 {n:"04",t:"El laminador",d:"Del archivo a la impresora",f:"04-laminador.html",id:"laminador",ic:"layers",lv:"Preparar",p:["bs-","ls-"]},
 {n:"05",t:"Tinkercad",d:"Primeras piezas propias",f:"05-tinkercad.html",id:"tinkercad",ic:"pencil",lv:"Diseñar",p:["dp-","cs-01"]},
 {n:"06",t:"Layerling",d:"Herramientas avanzadas",f:"06-layerling.html",id:"layerling",ic:"cube",lv:"Diseñar",p:["ly-","as-","cs-02"]},
 {n:"07",t:"Retos",d:"Proyectos completos",f:"07-retos.html",id:"retos",ic:"trophy",lv:"Crear",p:["reto-"]},
 {n:"08",t:"Saber más",d:"Recursos y rúbrica",f:"08-saber-mas.html",id:"saber",ic:"book",lv:"Ampliar"}];
function renderRoute(){
  var h=document.getElementById("ruta"); if(!h) return;
  var next=-1;
  var nodes=ROUTE.map(function(r,i){
    var tot=0,ok=0;
    if(r.p) ALL_IDS.forEach(function(id){r.p.forEach(function(pr){if(id.indexOf(pr)===0){tot++;if(state[id])ok++;}});});
    var done=r.p?ok===tot:false;
    if(next<0&&r.p&&!done) next=i;
    return {r:r,tot:tot,ok:ok,done:done};
  });
  if(next<0) next=ROUTE.length-1;
  h.innerHTML='<ol class="route-list">'+nodes.map(function(x,i){var r=x.r;
    return '<li class="rt-'+r.lv.toLowerCase().replace("ñ","n")+(i===next?" is-next":"")+(x.done?" is-done":"")+'"><a href="'+pageHref(r.f,"")+'">'+
      '<span class="rt-lv">'+r.lv+'</span><i class="px" data-px="'+r.ic+'"></i><span class="rt-n">'+r.n+'</span><b>'+r.t+'</b><span class="rt-d">'+r.d+'</span>'+
      (r.p?'<span class="rt-p"><span style="width:'+(x.tot?Math.round(x.ok/x.tot*100):0)+'%"></span></span><span class="rt-c">'+x.ok+'/'+x.tot+'</span>':'<span class="rt-c">lectura</span>')+
      (i===next?'<span class="rt-here">Siguiente</span>':'')+'</a></li>';}).join("")+'</ol>'+
    '<p class="rt-go"><a class="btn" href="'+pageHref(ROUTE[next].f,"")+'">Continuar: '+ROUTE[next].n+' · '+ROUTE[next].t+' →</a></p>';
  h.querySelectorAll("[data-px]").forEach(function(el){el.innerHTML=px(el.getAttribute("data-px"));});
}

var GL=[
 ["STL","Archivo con la forma de la pieza (malla de triángulos), sin color ni ajustes de impresión.","sd",["STL"]],
 ["3MF","Proyecto que guarda la pieza con sus colores, placas y ajustes de impresión.","sd",["3MF"]],
 ["Laminar","Dividir el modelo en capas y calcular el recorrido de la boquilla en cada una.","layers",["laminar","laminado","laminada"]],
 ["Laminador","Programa que lamina el modelo: Bambu Studio o Lychee Slicer.","layers",["laminador"]],
 ["G-code","Instrucciones de movimiento y temperatura que ejecuta la impresora.","chip",["G-code","gcode"]],
 ["Filamento","Hilo de plástico de 1,75 mm enrollado en una bobina.","spool",["filamento"]],
 ["PLA","Plástico de origen vegetal, fácil de imprimir: el adecuado para el aula.","leaf",["PLA"]],
 ["Boquilla","Punta del cabezal por la que sale el plástico fundido; en la P1S, de 0,4 mm.","nozzle",["boquilla"]],
 ["Placa","Superficie extraíble y magnética sobre la que se imprime.","bed",["placa"]],
 ["Altura de capa","Grosor de cada piso de la pieza; 0,20 mm es el valor habitual.","layers",["altura de capa"]],
 ["Perímetro","Pared exterior de cada capa; dos o tres perímetros dan una pieza resistente.","target",["perímetro","perímetros"]],
 ["Relleno","Estructura interior de la pieza; un 15 % basta en la mayoría de piezas de aula.","calc",["relleno"]],
 ["Voladizo","Parte de la pieza que sobresale sin nada debajo; por encima de 45° necesita soportes.","warn",["voladizo","voladizos"]],
 ["Soportes","Estructuras provisionales que sostienen los voladizos y se retiran al terminar.","column",["soportes"]],
 ["Brim","Borde fino alrededor de la primera capa que mejora la adherencia a la placa.","target",["brim"]],
 ["Purga","Plástico que se expulsa al cambiar de color para limpiar la boquilla.","purge",["purga"]],
 ["AMS","Sistema automático de material: carga hasta cuatro bobinas y cambia de color solo.","ams",["AMS"]],
 ["Sólido y hueco","Formas que suman o restan volumen al agrupar en el editor 3D.","cube",["hueco","orificio"]]];
function renderGlossary(){
  var g=document.getElementById("glosarioGrid");
  if(g) g.innerHTML=GL.map(function(t){return '<div class="gl-card"><i class="px" data-px="'+t[2]+'"></i><b>'+t[0]+'</b><span>'+t[1]+'</span></div>';}).join("");
  var root=document.querySelector(".page-main")||document.querySelector("main"); if(!root||!document.body.getAttribute("data-page")||document.body.getAttribute("data-page")==="index.html") return;
  var used={},esc=function(x){return x.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");};
  var walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
    var p=n.parentElement; if(!p||!n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
    if(p.closest("h1,h2,h3,h4,h5,a,button,code,kbd,svg,script,style,.gl,.gloss,.side,.crumbs,.pn,figcaption,.filters,.tablist,.anat,.legend,.pin,.route,.diag-q,input,label")) return NodeFilter.FILTER_REJECT;
    return NodeFilter.FILTER_ACCEPT;}});
  var nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  GL.forEach(function(t,k){
    var re=new RegExp("(^|[^\\wáéíóúñü])("+t[3].map(esc).join("|")+")(?![\\wáéíóúñü])",t[3][0]===t[3][0].toUpperCase()&&t[3][0].length<=4?"":"i");
    for(var i=0;i<nodes.length&&!used[k];i++){
      var n=nodes[i],m=re.exec(n.nodeValue); if(!m) continue;
      var start=m.index+m[1].length,word=m[2];
      var after=n.splitText(start); after.nodeValue=after.nodeValue.slice(word.length);
      var sp=document.createElement("span");sp.className="gl";sp.tabIndex=0;sp.textContent=word;sp.setAttribute("data-def",t[1]);sp.setAttribute("aria-label",word+": "+t[1]);
      n.parentNode.insertBefore(sp,after); nodes.splice(i+1,0,after); used[k]=1;
    }
  });
}

var SEQ=[
 ["Analizar","Detecta una necesidad del aula y toma medidas reales.","Boceto acotado en papel",
  '<rect x="34" y="14" width="92" height="72" rx="3" fill="#fff" stroke="#9aa0a8"/><path d="M50 66h40v-30h-40z" fill="none" stroke="#1f2226" stroke-width="2"/><path d="M50 74h40M50 71v6M90 71v6M98 36v30M95 36h6M95 66h6" stroke="#e2672e" stroke-width="1.5"/><text x="70" y="84" font-size="8" text-anchor="middle" fill="#e2672e" font-family="monospace">40 mm</text><rect x="104" y="44" width="34" height="8" rx="2" transform="rotate(-35 121 48)" fill="#f2c230" stroke="#1f2226"/>'],
 ["Diseñar","Construye el modelo con formas sólidas y huecas.","Archivo .STL con nombre normalizado",
  '<rect x="22" y="12" width="116" height="70" rx="5" fill="#1f2226"/><rect x="27" y="17" width="106" height="60" fill="#d7ebf8"/><path d="M40 70h80l-12-30H52z" fill="#bcdcf2" stroke="#7fb5dc"/><path d="M62 40h22v18H62z" fill="#e0312c" stroke="#8f1b18"/><path d="M62 40l6-5h22l-6 5z" fill="#f0645f" stroke="#8f1b18"/><path d="M84 40l6-5v18l-6 5z" fill="#b8231f" stroke="#8f1b18"/><ellipse cx="96" cy="52" rx="8" ry="3" fill="#aab1ba" fill-opacity=".6" stroke="#6b7078" stroke-dasharray="2 2"/><rect x="72" y="82" width="16" height="6" fill="#1f2226"/><rect x="60" y="88" width="40" height="4" rx="2" fill="#1f2226"/>'],
 ["Fabricar","Lamina, revisa la vista previa y envía la pieza.","Proyecto .3MF y registro de impresión",
  '<rect x="40" y="10" width="80" height="80" rx="4" fill="#2b2e34"/><rect x="47" y="17" width="66" height="54" fill="#3d4149"/><rect x="72" y="22" width="16" height="9" fill="#d9dce0"/><path d="M78 31h4l-2 4z" fill="#e2672e"/><rect x="66" y="52" width="28" height="4" fill="#e2672e"/><rect x="66" y="48" width="28" height="4" fill="#f39a62"/><rect x="66" y="44" width="28" height="4" fill="#e2672e"/><rect x="52" y="58" width="56" height="4" fill="#9a6f1e"/><rect x="47" y="74" width="20" height="10" fill="#7ddc5a"/>'],
 ["Evaluar","Comprueba medidas y uso; propone una versión mejor.","Ficha de verificación y mejora",
  '<path d="M40 60h36v-26H40z" fill="#e2672e" stroke="#8f1b18"/><path d="M40 34l8-7h36l-8 7z" fill="#f39a62" stroke="#8f1b18"/><path d="M76 34l8-7v26l-8 7z" fill="#b04a1c" stroke="#8f1b18"/><rect x="30" y="68" width="76" height="10" rx="2" fill="#c9ced4" stroke="#6b7078"/><rect x="36" y="58" width="4" height="12" fill="#6b7078"/><rect x="76" y="58" width="4" height="12" fill="#6b7078"/><g stroke="#6b7078" stroke-width=".8"><path d="M40 70v4M48 70v3M56 70v4M64 70v3M72 70v4M80 70v3M88 70v4M96 70v3"/></g><circle cx="118" cy="30" r="14" fill="#4fbf3c" stroke="#1f2226" stroke-width="1.5"/><path d="M111 30l5 5 9-10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>']];
function renderSequence(){
  var h=document.getElementById("secuenciaTipo"); if(!h) return;
  h.innerHTML='<ol class="seq-list">'+SEQ.map(function(s,i){return '<li><svg viewBox="0 0 160 96" role="img" aria-label="Fase '+(i+1)+': '+s[0]+'">'+s[3]+'</svg><span class="seq-n">'+(i+1)+'</span><b>'+s[0]+'</b><p>'+s[1]+'</p><span class="seq-ev">Evidencia: '+s[2]+'</span></li>';}).join("")+'</ol>'+
    '<p class="seq-loop">↺ La fase 4 devuelve a la 1: cada pieza tiene una <b>versión 2</b> mejor que la primera.</p>';
}

var DIAG={q:"¿Cuándo aparece el problema?",o:[
 {t:"Al empezar: primera capa",q:"¿Qué se observa?",o:[
  {t:"La pieza no se pega a la placa",c:"Placa sucia o con grasa de los dedos, placa distinta de la elegida en el laminador o primera capa demasiado alta.",s:["Lavar la placa con agua tibia y jabón; secar sin tocar la superficie.","Comprobar que el tipo de placa coincide en Bambu Studio (Textured PEI Plate).","Activar la nivelación de la cama al enviar el trabajo.","Añadir un brim en piezas con poca base."]},
  {t:"No sale plástico",c:"Filamento no cargado, bobina enredada o boquilla obstruida.",s:["Comprobar en la pantalla qué ranura del AMS está activa y si el filamento llega al cabezal.","Descargar y volver a cargar el filamento.","Revisar que la bobina gira libremente y no tiene vueltas cruzadas.","Si persiste, seguir la guía oficial de limpieza de la boquilla."]},
  {t:"Las esquinas se levantan",c:"Contracción del plástico al enfriarse (warping), favorecida por corrientes de aire.",s:["Mantener la puerta y la tapa cerradas.","Limpiar la placa.","Añadir brim y redondear las esquinas vivas en el diseño."]}]},
 {t:"Durante la impresión",q:"¿Qué se observa?",o:[
  {t:"Una maraña de hilos (espagueti)",c:"La pieza se ha despegado o un voladizo se ha caído y la boquilla imprime en el aire.",s:["Detener la impresión desde la pantalla, Bambu Studio o Bambu Handy.","Retirar los restos con la placa fría.","Revisar la adherencia y añadir soportes en los voladizos."]},
  {t:"Las capas se desplazan",c:"El cabezal ha chocado con la pieza o algo ha frenado su movimiento.",s:["Comprobar que nada roza el cabezal ni la pieza.","Revisar que la pieza no se levanta en los bordes.","Ejecutar el autotest de la impresora."]},
  {t:"Aviso de filamento agotado o enredado",c:"La bobina se ha terminado o el hilo se ha cruzado en el AMS.",s:["Abrir el AMS y revisar la bobina indicada.","Cargar una bobina nueva del mismo material.","Reanudar la impresión desde la pantalla o desde Handy."]}]},
 {t:"Al terminar: pieza acabada",q:"¿Qué se observa?",o:[
  {t:"Zonas en el aire caídas o deformadas",c:"Voladizos de más de 45° sin soportes.",s:["Activar soportes de tipo árbol en Bambu Studio.","Girar la pieza para apoyar la cara más grande.","Rediseñar con chaflanes de 45° en lugar de salientes rectos."]},
  {t:"Hilos finos entre partes",c:"Filamento húmedo o temperatura demasiado alta (stringing).",s:["Secar la bobina o guardarla en bolsa con desecante.","Usar el perfil del fabricante del filamento.","Retirar los hilos con un cúter o una pistola de aire caliente, bajo supervisión docente."]},
  {t:"Las medidas no encajan",c:"Falta de holgura entre piezas que deben acoplarse.",s:["Dejar entre 0,2 y 0,3 mm de holgura por cada lado.","Imprimir una pieza de prueba antes de la pieza final.","Comprobar que no se ha escalado la pieza en el laminador."]},
  {t:"La base sale más ancha",c:"Primera capa muy aplastada (pata de elefante).",s:["Añadir un chaflán de 0,5 mm en la base del diseño.","Revisar la nivelación y la placa elegida."]}]}]};
function renderDiag(){
  var h=document.getElementById("diag"); if(!h) return;
  var path=[];
  var draw=function(){
    var node=DIAG,crumbs=[];path.forEach(function(i){crumbs.push(node.o[i].t);node=node.o[i];});
    var html='<div class="diag-steps">'+['Momento','Síntoma','Solución'].map(function(t,i){return '<span class="'+(i<=path.length?"on":"")+'">'+(i+1)+' · '+t+'</span>';}).join("")+'</div>';
    if(crumbs.length) html+='<p class="diag-path">'+crumbs.join(" › ")+'</p>';
    if(node.o){html+='<p class="diag-q"><b>'+node.q+'</b></p><div class="diag-o">'+node.o.map(function(o,i){return '<button type="button" data-i="'+i+'">'+o.t+'</button>';}).join("")+'</div>';}
    else{html+='<div class="diag-r"><p><b>Causa probable.</b> '+node.c+'</p><ol>'+node.s.map(function(x){return "<li>"+x+"</li>";}).join("")+'</ol></div>';}
    if(path.length) html+='<p><button type="button" class="diag-back">← Volver</button> <button type="button" class="diag-reset">Empezar de nuevo</button></p>';
    h.innerHTML=html;
  };
  h.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;
    if(b.hasAttribute("data-i"))path.push(+b.getAttribute("data-i"));else if(b.classList.contains("diag-back"))path.pop();else path=[];
    draw();var f=h.querySelector("button");if(f)f.focus();});
  draw();
}

/* Esquemas propios: clases de Tinkercad, Google Classroom y Séneca */
function tcClassUI(v){
  var s=R(0,0,480,300,"tc-bg")+R(0,0,480,28,"tc-top")+R(10,7,22,14,"tc-logo",2)+T(40,18,v.charAt(0)==="g"?"Google Classroom":"Clases · 3.º ESO B · Tecnología","tc-t",9,"start");
  var btn=function(x,y,w,t){return R(x,y,w,18,"tc-btn",3)+T(x+w/2,y+12.5,t,"tc-btnt",8);};
  var fld=function(x,y,w,l,val){return T(x,y,l,"tc-tb",7,"start")+R(x,y+4,w,16,"tc-ib",2)+T(x+6,y+15,val,"tc-t",7.5,"start");};
  if(v==="c1"){s+='<rect x="0" y="28" width="480" height="272" fill="#15171a" opacity=".35"/>'+R(110,46,260,230,"tc-panel",8)+T(126,70,"Crear nueva clase","tc-t",11,"start")+
    fld(126,86,228,"Nombre de la clase","3.º ESO B · Tecnología")+fld(126,124,108,"Nivel","12-14 años")+fld(246,124,108,"Materia","Tecnología")+
    R(126,170,26,12,"tc-btn",6)+'<circle cx="146" cy="176" r="4.5" fill="#fff"/>'+T(160,180,"Modo seguro","tc-t",8,"start")+btn(282,238,72,"Crear clase");}
  else if(v==="c2"){s+=T(14,48,"Alumnado","tc-t",10,"start")+btn(380,36,86,"Añadir alumnos");
    ["Alumno · Tipo · Acceso","A. G. M. · Plaza · 3b-01","L. R. P. · Plaza · 3b-02","M. S. T. · Plaza · 3b-03"].forEach(function(r,i){s+=R(14,60+i*24,452,22,i?"tc-tile":"tc-ib",2)+T(22,75+i*24,r,"tc-t",8,"start");});
    s+=R(180,150,286,136,"tc-panel",6)+T(192,170,"Añadir alumnos","tc-t",10,"start")+T(192,188,"Uno a uno","tc-tb",8,"start")+T(252,188,"En bloque","tc-t",8,"start")+R(250,191,46,2,"tc-btn")+
      R(192,198,262,52,"tc-ib",3)+T(198,212,"A. G. M., 3b-01","tc-t",7.5,"start")+T(198,224,"L. R. P., 3b-02","tc-t",7.5,"start")+T(198,236,"M. S. T.","tc-tb",7.5,"start")+btn(394,258,60,"Añadir");}
  else if(v==="c3"){s+=T(240,62,"Código de la clase","tc-tb",10)+R(110,74,260,70,"tc-ib",8)+T(240,122,"K7Q 2MX 9TD","tc-t",30)+
    btn(130,160,100,"Copiar código")+btn(250,160,100,"Copiar enlace")+R(150,196,180,22,"tc-tile",4)+T(240,211,"▤ Hoja de acceso imprimible","tc-t",8)+T(240,250,"Generar un código nuevo","tc-tb",8);}
  else if(v==="c4"){[["Alumnado","24"],["Diseños","57"],["Tutoriales","31"],["Actividades","3"]].forEach(function(t,i){var x=14+i*116;s+=R(x,40,108,54,"tc-tile",6)+T(x+10,58,t[0],"tc-tb",8,"start")+T(x+10,84,t[1],"tc-t",20,"start");});
    s+=R(14,104,220,182,"tc-tile",6)+T(24,122,"Progreso en tutoriales","tc-t",9,"start");[["Colocar formas",.9],["Agrupar",.7],["Alinear",.45],["Texto",.3]].forEach(function(t,i){var y=140+i*34;s+=T(24,y,t[0],"tc-tb",8,"start")+R(24,y+5,200,8,"tc-ib",4)+R(24,y+5,200*t[1],8,"tc-btn",4);});
    s+=R(246,104,220,182,"tc-tile",6)+T(256,122,"Participación en actividades","tc-t",9,"start");[["Con trabajo",18],["Sin trabajo",6]].forEach(function(t,i){var y=146+i*40;s+=T(256,y,t[0],"tc-tb",8,"start")+T(452,y,String(t[1]),"tc-t",14,"end")+R(256,y+8,196,1,"tc-ib");});}
  else if(v==="g1"){s+=T(14,52,"Tarea","tc-t",12,"start")+fld(14,64,300,"Título","Diseña tu llavero con nombre")+fld(14,104,300,"Instrucciones","Medidas: 50 × 20 × 3 mm. Entrega antes del viernes.")+
    T(14,150,"Complementos","tc-tb",8,"start")+R(14,156,160,24,"tc-tile",4)+R(20,161,14,14,"tc-logo",2)+T(40,172,"Autodesk Tinkercad","tc-t",8,"start")+
    T(14,200,"Diseños adjuntos (máx. 8)","tc-tb",8,"start");[0,1].forEach(function(i){var x=14+i*96;s+=R(x,206,86,64,"tc-tile",4)+R(x+28,222,30,22,"tc-obj",2)+T(x+43,262,i?"Plantilla B":"Plantilla A","tc-tb",7);});
    s+=R(330,40,136,246,"tc-side")+fld(340,62,116,"Para","3.º ESO B")+fld(340,102,116,"Puntos","10")+fld(340,142,116,"Fecha de entrega","viernes")+btn(380,250,76,"Asignar");}
  else if(v==="g2"){s+=R(0,28,150,272,"tc-side")+T(12,48,"Entregado (18)","tc-t",8.5,"start");["A. G. M.","L. R. P.","M. S. T.","P. V. C."].forEach(function(n,i){s+=R(8,58+i*26,134,22,i?"tc-tile":"tc-ib",3)+T(16,73+i*26,n,"tc-t",8,"start")+T(134,73+i*26,i===3?"—":"Entregado","tc-tb",7,"end");});
    s+=R(162,40,304,190,"tc-tile",6)+'<rect x="172" y="50" width="284" height="150" fill="#d7ebf8"/>'+R(272,96,84,40,"tc-obj",4)+T(314,121,"LUCÍA","tc-btnt",12)+btn(176,206,76,"Ver en 3D")+btn(260,206,86,"Editar diseño")+
      fld(162,244,120,"Calificación","8 / 10")+btn(380,262,86,"Devolver");}
  return '<svg class="ui tc" viewBox="0 0 480 300" role="img" aria-label="Esquema propio: '+(v.charAt(0)==="g"?"Google Classroom con Tinkercad":"clases de Tinkercad")+'">'+s+'</svg>';
}
var WK_CLASES=[
 {n:"1",t:"Tus clases",own:"img/tinkercad/clases.jpg",w:792,h:845,cap:"Captura de Tinkercad (Autodesk) · datos anonimizados",pins:[[50,29.7,"Crear una clase nueva"],[56,20,"Enseñanza · Archivadas"],[92,37,"Editar, archivar o eliminar","l"]],p:"Antes, en el perfil: Ajustes › Rol › Docente."},
 {n:"2",t:"Crear una clase nueva",own:"img/tinkercad/crear-clase.jpg",w:792,h:845,cap:"Captura de Tinkercad (Autodesk)",pins:[[49,17,"Nombre de la clase"],[49,27.3,"Curso o edad"],[49,37.9,"Materia"],[16,57,"Modo seguro activado"],[76,72,"Crear clase","l"]],p:"Hasta 250 estudiantes por clase."},
 {n:"3",t:"Añadir estudiantes",own:"img/tinkercad/estudiantes.jpg",w:792,h:845,cap:"Captura de Tinkercad (Autodesk) · datos anonimizados",pins:[[13,34.5,"Añadir estudiantes"],[34,34.5,"Lista de clases imprimible"],[40,50.5,"Tipo «Puesto»: sin correo"],[89,26.5,"Modo seguro para todos","l"]],p:"Cada puesto tiene su inicio de sesión. Usar alias o iniciales, nunca nombres completos."},
 {n:"4",t:"Autorización del centro",own:"img/tinkercad/anadir-aviso.jpg",w:792,h:845,cap:"Captura de Tinkercad (Autodesk)",pins:[[50,22,"Declaración del docente"],[77,43.4,"Siguiente","l"]],p:"Al añadir alumnado, el docente declara que el centro le autoriza. Comprobarlo antes con la dirección."},
 {n:"5",t:"Compartir el código",own:"img/tinkercad/compartir.jpg",w:792,h:845,cap:"Captura de Tinkercad (Autodesk) · código ficticio",pins:[[50,26,"Código de 9 caracteres"],[47,65,"Copiar vínculo o código"],[30,86,"Instrucciones para el alumnado"]],p:"Proyectar el código o repartir el enlace; cada estudiante entra con su nombre de usuario."},
 {n:"6",t:"Panel de la clase",own:"img/tinkercad/clase-inicio.jpg",w:792,h:845,cap:"Captura de Tinkercad (Autodesk) · datos anonimizados",pins:[[82,11,"Compartir vínculo","l"],[40,18,"Estudiantes, actividades y diseños"],[50,35,"Resumen de la clase"],[40,61,"Progreso por estudiante"]],p:"Desde «Diseños» se abre cualquier pieza del alumnado."},
 {n:"7",t:"Google Classroom: adjuntar el diseño",svg:"tcc-g1",pins:[[20,56,"Complemento Autodesk Tinkercad"],[22,80,"Hasta 8 diseños"],[87,88,"Asignar","l"]],p:"La primera vez se inicia sesión con Google y se pulsa Permitir. El alumnado pulsa «Start Tinkering» y trabaja en su propia copia."},
 {n:"8",t:"Google Classroom: revisar y calificar",svg:"tcc-g2",pins:[[16,20,"Trabajos entregados"],[45,73,"Ver en 3D"],[34,86,"Calificación"]],p:"Con «Tinker this» el docente abre el diseño en el editor. Si el complemento no aparece, lo habilita la administración de Google Workspace del centro."}];
function renderClases(){var h=document.getElementById("guiaClases");if(h)h.innerHTML=WK_CLASES.map(wkCard).join("");}

function senecaUI(){
  var s='<rect width="480" height="270" fill="#f3f5f2"/><rect width="480" height="30" fill="#2e6b3a"/><text x="14" y="20" font-family="sans-serif" font-size="12" font-weight="700" fill="#fff">Séneca</text><text x="80" y="20" font-family="sans-serif" font-size="9" fill="#d8eadb">Utilidades › Gestión WiFi › Dispositivos IoT</text>';
  s+='<rect x="14" y="42" width="452" height="214" rx="6" fill="#fff" stroke="#c9d3cb"/><text x="28" y="64" font-family="sans-serif" font-size="11" font-weight="700" fill="#1f2226">Nuevo dispositivo IoT</text><rect x="436" y="50" width="20" height="20" rx="3" fill="#2e6b3a"/><text x="446" y="65" font-family="sans-serif" font-size="14" font-weight="700" fill="#fff" text-anchor="middle">+</text>';
  [["MAC del dispositivo","A1:B2:C3:D4:E5:F6"],["Sede","Edificio principal  ▾"],["Nombre del dispositivo","Impresora 3D P1S · Aula de Tecnología"]].forEach(function(f,i){var y=84+i*46;
    s+='<text x="28" y="'+y+'" font-family="sans-serif" font-size="9" fill="#5c636b">'+f[0]+'</text><rect x="28" y="'+(y+5)+'" width="300" height="22" rx="3" fill="#f7f8f6" stroke="#b8c2ba"/><text x="36" y="'+(y+20)+'" font-family="monospace" font-size="10" fill="#1f2226">'+f[1]+'</text>';});
  s+='<rect x="372" y="220" width="80" height="24" rx="4" fill="#2e6b3a"/><text x="412" y="236" font-family="sans-serif" font-size="10" font-weight="700" fill="#fff" text-anchor="middle">Guardar</text>';
  [[328,98,"1"],[328,144,"2"],[328,190,"3"],[340,232,"4"]].forEach(function(m){s+=MK(m[0]+14,m[1],m[2]);});
  return '<svg class="ui" viewBox="0 0 480 270" role="img" aria-label="Esquema propio del alta de un dispositivo IoT en Séneca">'+s+'</svg>';
}

/* ---------- 11. Ilustraciones explicativas (estilo de la web) ---------- */
var IK={ink:"#1f2226",mut:"#5c636b",acc:"#e2672e",accL:"#f39a62",accD:"#a8461b",tea:"#2c9cbc",teaD:"#1d6680",yel:"#f2c230",grn:"#4fbf3c",grnD:"#2e7d25",red:"#d8432f",bg:"#f8f9fb",line:"#d5d9df",grid:"#e6e9ee",card:"#ffffff"};
function ilT(x,y,s,o){o=o||{};return '<text x="'+x+'" y="'+y+'" font-family="'+(o.mono?"ui-monospace,Consolas,monospace":"system-ui,Segoe UI,Arial,sans-serif")+'" font-size="'+(o.s||13)+'" font-weight="'+(o.w||400)+'" fill="'+(o.c||IK.ink)+'" text-anchor="'+(o.a||"middle")+'">'+s+'</text>';}
function ilR(x,y,w,h,f,o){o=o||{};return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(o.r||0)+'" fill="'+f+'"'+(o.st?' stroke="'+o.st+'" stroke-width="'+(o.sw||1.5)+'"':'')+(o.op?' opacity="'+o.op+'"':'')+'/>';}
function ilP(d,f,st,sw,extra){return '<path d="'+d+'" fill="'+(f||"none")+'"'+(st?' stroke="'+st+'" stroke-width="'+(sw||1.5)+'" stroke-linejoin="round" stroke-linecap="round"':'')+(extra||"")+'/>';}
function ilC(cx,cy,r,f,st,sw){return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+f+'"'+(st?' stroke="'+st+'" stroke-width="'+(sw||1.5)+'"':'')+'/>';}
function ilE(cx,cy,rx,ry,f,st,sw,extra){return '<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'"'+(st?' stroke="'+st+'" stroke-width="'+(sw||1.5)+'"':'')+(extra||"")+'/>';}
function ilFrame(w,h,title,body,foot){
  var g="";for(var x=12;x<w;x+=24)g+='<line x1="'+x+'" y1="46" x2="'+x+'" y2="'+h+'" stroke="'+IK.grid+'"/>';for(var y=58;y<h;y+=24)g+='<line x1="0" y1="'+y+'" x2="'+w+'" y2="'+y+'" stroke="'+IK.grid+'"/>';
  return '<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+title.replace(/<[^>]+>/g,"")+'"><rect width="'+w+'" height="'+h+'" fill="'+IK.bg+'"/>'+g+ilR(0,0,w,46,IK.ink)+ilR(0,46,w,3,IK.acc)+ilT(22,29,title.toUpperCase(),{mono:1,s:14,w:700,c:IK.accL,a:"start"})+
    '<g fill="#5c636b">'+ilR(w-50,18,6,6,"#5c636b")+ilR(w-40,18,6,6,IK.acc)+ilR(w-30,18,6,6,"#5c636b")+'</g>'+body+(foot?ilR(0,h-30,w,30,"#eef0f3")+ilT(w/2,h-10,foot,{s:13,w:600,c:IK.mut}):"")+'</svg>';
}
function ilCard(x,y,w,h,n,title,sub){return ilR(x,y,w,h,IK.card,{r:12,st:IK.line})+(n?ilT(x+w/2,y+h-44,n,{mono:1,s:12,w:700,c:IK.acc}):"")+ilT(x+w/2,y+h-24,title,{s:15,w:700})+(sub?ilT(x+w/2,y+h-8,sub,{s:11.5,c:IK.mut}):"");}
function spoolArt(cx,cy,r,col){return ilC(cx,cy,r+4,IK.ink)+ilC(cx,cy,r,col)+'<circle cx="'+cx+'" cy="'+cy+'" r="'+(r*.62)+'" fill="none" stroke="#000" stroke-opacity=".13" stroke-width="'+(r*.22)+'"/>'+ilC(cx,cy,r*.3,IK.ink)+ilC(cx,cy,r*.12,IK.bg);}
/* 02 · FDM en el aula: impresora, bobina, ventilación y soportes */
function fdmAulaSVG(){
  var b="",W=760,cw=166,gap=18,x0=22;
  var xs=[0,1,2,3].map(function(i){return x0+i*(cw+gap);});
  b+=ilCard(xs[0],66,cw,196,"01","Impresora FDM","cerrada · cama en Z")+'<use href="#s-p1s" x="'+(xs[0]+43)+'" y="76" width="80" height="94"/>';
  b+=ilCard(xs[1],66,cw,196,"02","Bobina de PLA","1,75 mm · 1 kg")+spoolArt(xs[1]+83,122,40,IK.acc)+ilP("M"+(xs[1]+118)+" 128 q 18 12 26 40",null,IK.acc,3)+ilR(xs[1]+52,170,62,14,"#fff",{r:3,st:IK.line,sw:1})+ilT(xs[1]+83,181,"PLA",{mono:1,s:10,w:700,c:IK.accD});
  var vx=xs[2];b+=ilCard(vx,66,cw,196,"03","Ventilación","ventana entreabierta");
  b+=ilR(vx+24,80,56,88,"#dff1f8",{st:IK.ink,sw:2})+ilP("M"+(vx+52)+" 80 V168 M"+(vx+24)+" 124 H"+(vx+80),null,IK.ink,2)+ilR(vx+56,86,22,34,"#bfe3f1",{op:.9});
  [96,118,140].forEach(function(y,i){b+=ilP("M"+(vx+86)+" "+y+" c 14 -8 26 8 40 0 l -6 -5 m 6 5 l -6 5",null,IK.tea,2.4);});
  b+='<use href="#s-p1s" x="'+(vx+118)+'" y="128" width="34" height="40"/>';
  var sx=xs[3];b+=ilCard(sx,66,cw,196,"04","Soportes","se retiran al terminar");
  b+=ilR(sx+30,90,106,16,IK.acc,{st:IK.ink,r:2})+ilR(sx+70,106,26,56,IK.acc,{st:IK.ink})+ilR(sx+22,162,122,6,"#9a6f1e");
  [[44,106],[60,106],[110,106],[126,106]].forEach(function(p){b+=ilP("M"+(sx+p[0])+" "+p[1]+" L"+(sx+p[0]+(p[0]<83?6:-6))+" 140 L"+(sx+(p[0]<83?54:112))+" 162",null,IK.grn,2.2);});
  return ilFrame(W,300,"FDM en el aula",b,"Lo esencial antes de imprimir: máquina cerrada, PLA, aula ventilada y soportes solo cuando hacen falta.");
}
/* 02 · Cinemática CoreXY abierta, en perspectiva */
function corexySVG(){
  var cam=V3.camera({cx:300,cy:222,F:560,dist:700,pitch:24,yaw:-28}),f=[],FR="#3d4149",s="";
  var S=110,H=190,T=8,bar=function(x,y,z,w,d,h,c){f=f.concat(V3.box(x,y,z,w,d,h,c||FR));};
  [[-S,-S],[S-T,-S],[-S,S-T],[S-T,S-T]].forEach(function(p){bar(p[0],p[1],0,T,T,H);});
  [0,H-T].forEach(function(z){bar(-S,-S,z,2*S,T,T);bar(-S,S-T,z,2*S,T,T);bar(-S,-S,z,T,2*S,T);bar(S-T,-S,z,T,2*S,T);});
  var zb=70;bar(-S+T,-S+T,zb,2*S-2*T,2*S-2*T,6,"#9a6f1e");
  [[-S+20,0],[S-20,0]].forEach(function(p){f=f.concat(V3.lathe(p[0],p[1],0,[[3,0],[3,H-T]],8,"#aab1ba"));});
  var zt=H-26;bar(-S+T,-S+T,zt,10,2*S-2*T,8,"#6e747c");bar(S-T-10,-S+T,zt,10,2*S-2*T,8,"#6e747c");
  var gy=10;bar(-S+T,gy-5,zt+1,2*S-2*T,10,6,"#8a9099");
  bar(-14,gy-12,zt-26,28,24,32,IK.tea);
  bar(-S-2,S-30,H-T,26,26,22,"#15161a");bar(S-24,S-30,H-T,26,26,22,"#15161a");
  f=f.concat(V3.box(-22,-22,zb+6,44,44,30,IK.acc));
  s+=V3.render(cam,f);
  var p=function(x,y,z){return V3.pt(cam,[x,y,z]);},pl=function(pts,c){return '<polyline points="'+pts.map(function(q){return q.join(",");}).join(" ")+'" fill="none" stroke="'+c+'" stroke-width="2.6" stroke-linejoin="round"/>';};
  var z1=zt+10,z2=zt+12;
  s+=pl([p(-S+14,S-18,z1),p(-S+14,-S+14,z1),p(-12,gy,z1),p(S-14,S-18,z1)],IK.acc);
  s+=pl([p(S-14,S-18,z2),p(S-14,-S+14,z2),p(12,gy,z2),p(-S+14,S-18,z2)],IK.yel);
  var lab=function(pt,tx,ty,t1,t2,anc){return ilP("M"+pt[0]+" "+pt[1]+" L"+tx+" "+ty,null,IK.mut,1.2,' stroke-dasharray="3 3"')+ilC(pt[0],pt[1],3.5,IK.ink)+ilT(tx+(anc==="end"?-4:4),ty-4,t1,{s:12.5,w:700,a:anc||"start"})+(t2?ilT(tx+(anc==="end"?-4:4),ty+11,t2,{s:11,c:IK.mut,a:anc||"start"}):"");};
  var vb=function(x,y){return [x,y+40];};
  s='<g transform="translate(0 40)">'+s+'</g>';
  var A=p(-S+11,S-17,H+10),B=p(S-11,S-17,H+10),hd=p(0,gy,zt-10),bed=p(S-30,-S+30,zb+3),bl=p(-S+14,-S+14,z1),pr=p(0,-S/2,zb+36);
  s+=lab(vb(A[0],A[1]),40,96,"Motor A","fijo en el marco")+lab(vb(B[0],B[1]),560,96,"Motor B","fijo en el marco","end");
  s+=lab(vb(bl[0],bl[1]),40,180,"Correas A y B","se cruzan en el cabezal")+lab(vb(hd[0],hd[1]),560,190,"Cabezal","se mueve en X e Y","end");
  s+=lab(vb(bed[0],bed[1]),560,300,"Cama","solo sube y baja (Z)","end")+lab(vb(pr[0],pr[1]),40,300,"Pieza","no se balancea");
  var body=s+ilR(150,356,300,40,"#fff",{r:8,st:IK.line})+ilT(300,372,"Motores igual sentido → X · sentido contrario → Y",{s:12,w:700})+ilT(300,388,"La P1S cierra este marco con paneles y puerta.",{s:11,c:IK.mut});
  return ilFrame(600,420,"Qué es una CoreXY (vista sin carcasa)",body,"");
}
/* 03 · ¿Qué es un repositorio? */
function repoSVG(){
  var b="";
  b+=ilR(24,70,250,170,"#fff",{r:12,st:IK.line})+ilT(149,94,"Repositorio en línea",{s:14,w:700});
  [[44,108,IK.acc],[124,108,IK.tea],[204,108,IK.yel],[44,170,IK.grn],[124,170,"#8e4bb5"],[204,170,IK.red]].forEach(function(c){b+=ilR(c[0],c[1],54,50,"#eef0f3",{r:6})+ilR(c[0]+16,c[1]+12,22,22,c[2],{r:3,st:IK.ink,sw:1})+ilR(c[0]+6,c[1]+40,30,4,"#c9ced4");});
  b+=ilP("M286 156 H344 m-10 -8 l10 8 l-10 8",null,IK.acc,4);
  b+=ilR(356,96,76,92,"#fff",{r:6,st:IK.ink,sw:2})+ilP("M408 96 v20 h24",null,IK.ink,2)+ilT(394,158,".STL",{mono:1,s:15,w:700,c:IK.acc})+ilT(394,176,".3MF",{mono:1,s:13,w:700,c:IK.tea});
  b+=ilP("M444 156 H502 m-10 -8 l10 8 l-10 8",null,IK.acc,4);
  b+=ilR(514,104,92,70,IK.ink,{r:5})+ilR(519,109,82,56,"#2d6f84")+ilR(552,174,16,8,IK.ink)+ilR(540,182,40,4,IK.ink,{r:2})+ilP("M535 152 h50 l-8 -26 h-34z","#bcdcf2","#fff",1.5)+ilR(552,132,16,16,IK.acc);
  b+=ilP("M618 156 H668 m-10 -8 l10 8 l-10 8",null,IK.acc,4)+'<use href="#s-p1s" x="676" y="104" width="64" height="76"/>';
  b+=ilT(149,262,"Busca · valora · revisa la licencia",{s:12,c:IK.mut})+ilT(394,210,"Descarga",{s:13,w:700})+ilT(560,210,"Laminador",{s:13,w:700})+ilT(708,210,"Impresora",{s:13,w:700});
  return ilFrame(760,300,"¿Qué es un repositorio?",b,"Una biblioteca de modelos 3D compartidos: se descargan, se revisan y se preparan en el laminador.");
}
/* 03 · STL frente a 3MF */
function stl3mfSVG(){
  var b="",mesh="";
  b+=ilR(22,66,340,236,"#fff",{r:12,st:IK.line})+ilT(192,92,".STL · solo la forma",{s:16,w:700,c:IK.accD});
  var cx=92,cy=190,pts=[[0,-52],[46,-26],[46,26],[0,52],[-46,26],[-46,-26]];
  var P2=pts.map(function(q){return [cx+q[0],cy+q[1]];});
  mesh+='<polygon points="'+P2.map(function(q){return q.join(",");}).join(" ")+'" fill="#d9dce0" stroke="#6e747c" stroke-width="1.5"/>';
  P2.forEach(function(q,i){var r=P2[(i+1)%6];mesh+=ilP("M"+cx+" "+cy+" L"+q[0]+" "+q[1]+" M"+q[0]+" "+q[1]+" L"+((q[0]+r[0])/2)+" "+((q[1]+r[1])/2)+" L"+cx+" "+cy,null,"#6e747c",1);});
  b+=mesh+ilT(cx,262,"malla de triángulos",{s:11.5,c:IK.mut});
  ["✓ Lo abre cualquier programa","✗ Sin color ni ajustes","✗ Unidades sin garantizar","→ Se prepara en el laminador"].forEach(function(t,i){b+=ilT(156,150+i*26,t,{s:12.5,a:"start",c:i===0||i===3?IK.ink:IK.mut,w:i===3?700:400});});
  b+=ilR(386,66,352,236,"#fff",{r:12,st:IK.line})+ilT(562,92,".3MF · el proyecto completo",{s:16,w:700,c:IK.teaD});
  b+=ilP("M420 132 l40 -16 l40 16 v76 l-40 16 l-40 -16 z","#eef0f3",IK.ink,2)+ilP("M420 132 l40 16 l40 -16 M460 148 v76",null,IK.ink,1.5);
  b+=ilR(436,156,16,16,IK.acc,{st:IK.ink,sw:1})+ilR(466,166,14,14,IK.tea,{st:IK.ink,sw:1})+ilR(446,184,10,24,IK.yel,{st:IK.ink,sw:1});
  ["Modelos y colores","Placas y posición","Perfil de impresora","Filamentos y ajustes"].forEach(function(t,i){b+=ilC(526,146+i*28,5,[IK.acc,IK.tea,IK.yel,IK.grn][i])+ilT(538,150+i*28,t,{s:12.5,a:"start"});});
  b+=ilT(562,272,"Abrir en Bambu Studio y laminar",{s:12.5,w:700});
  return ilFrame(760,330,"STL y 3MF",b,"");
}
/* 04 · Referencia rápida ilustrada */
function laminRefSVG(k){
  var b="",W=360,H=200;
  if(k==="formatos"){
    var fi=function(x,lab,col,sub){return ilR(x,62,70,84,"#fff",{r:5,st:IK.ink,sw:2})+ilP("M"+(x+50)+" 62 v18 h20",null,IK.ink,1.5)+ilT(x+35,112,lab,{mono:1,s:lab.length>5?12:17,w:700,c:col})+ilT(x+35,166,sub,{s:14,c:IK.mut});};
    b+=fi(14,".STL",IK.accD,"diseño")+ilP("M90 104 h22 m-8 -6 l8 6 l-8 6",null,IK.acc,3)+fi(120,".3MF",IK.teaD,"laminador")+ilP("M196 104 h22 m-8 -6 l8 6 l-8 6",null,IK.acc,3)+fi(226,".gcode.3mf",IK.grnD,"impresora");
    b+=ilT(180,192,"Forma → proyecto → instrucciones",{s:14,w:700});
  }else if(k==="capas"){
    [[0.28,"Extra Draft","rápido",10],[0.20,"Standard","general",14],[0.12,"Fine","detalle",22]].forEach(function(c,i){var x=24+i*112,h=96,n=c[3],y0=158;
      b+=ilP("M"+x+" "+y0+" h76 v-"+h+" q-38 -26 -76 0 z",IK.acc,IK.ink,1.5);for(var j=1;j<n;j++){var y=y0-j*h/n;b+=ilP("M"+x+" "+y+" h76",null,IK.accD,0.9);}
      b+=ilT(x+38,177,c[0].toFixed(2).replace(".",",")+" mm",{mono:1,s:14,w:700})+ilT(x+38,195,c[2],{s:13,c:IK.mut});});
  }else{
    b+=ilR(16,60,100,100,"#fff",{r:8,st:IK.line});var g="";for(var gx=30;gx<106;gx+=13)g+=ilP("M"+gx+" 72 v76",null,"#f39a62",1.2);for(var gy=72;gy<150;gy+=13)g+=ilP("M28 "+gy+" h76",null,"#f39a62",1.2);
    b+=ilR(28,72,76,76,"none",{st:IK.acc,sw:4})+g+ilT(66,182,"Relleno 15 %",{s:14,w:700});
    b+=ilR(130,60,100,100,"#fff",{r:8,st:IK.line})+ilR(146,78,68,14,IK.acc,{st:IK.ink})+ilR(172,92,16,52,IK.acc,{st:IK.ink})+ilP("M154 92 l4 30 l12 22 M206 92 l-4 30 l-12 22",null,IK.grn,2.4)+ilR(140,144,80,5,"#9a6f1e")+ilT(180,182,"Soportes árbol",{s:14,w:700});
    b+=ilR(244,60,100,100,"#fff",{r:8,st:IK.line})+ilE(294,128,40,14,"none",IK.grn,3,' stroke-dasharray="1 0"')+ilE(294,128,34,11,"none",IK.grn,2)+ilR(278,84,32,44,IK.acc,{st:IK.ink})+ilE(294,128,16,6,IK.accD)+ilT(294,182,"Brim",{s:14,w:700});
  }
  return '<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Referencia ilustrada: '+k+'"><rect width="'+W+'" height="'+H+'" rx="10" fill="'+IK.bg+'"/>'+b+'</svg>';
}
/* Miniaturas de MakerWorld con más detalle */
function thumbArt(k,x,y,w,h){
  var cx=x+w/2,cy=y+h/2,sx=w/128,sy=h/60,s=Math.min(sx,sy),q="";
  var t=function(dx,dy){return (cx+dx*s).toFixed(1)+" "+(cy+dy*s).toFixed(1);};
  if(k==="cell"){
    q+=ilP("M"+t(-52,4)+" C"+t(-54,-22)+" "+t(-20,-30)+" "+t(4,-27)+" C"+t(34,-30)+" "+t(56,-16)+" "+t(52,4)+" C"+t(54,24)+" "+t(22,30)+" "+t(-2,27)+" C"+t(-28,30)+" "+t(-50,22)+" "+t(-52,4)+" Z","#cfe9f0","#2c7a8c",2);
    q+=ilE(cx-4*s,cy,14*s,11*s,"#b48ad6","#5a2b7a",1.5)+ilC(cx-1*s,cy-1*s,4*s,"#5a2b7a");
    [[-34,-8,-20],[24,10,25],[28,-14,-10]].forEach(function(m){q+='<g transform="rotate('+m[2]+' '+(cx+m[0]*s)+' '+(cy+m[1]*s)+')">'+ilE(cx+m[0]*s,cy+m[1]*s,8*s,4*s,"#e2672e","#a8461b",1.2)+ilP("M"+t(m[0]-5,m[1])+" q"+(2*s)+" "+(-3*s)+" "+(3*s)+" 0 t"+(3*s)+" 0 t"+(3*s)+" 0",null,"#fff",1)+'</g>';});
    q+=ilP("M"+t(14,-18)+" q"+(6*s)+" "+(-4*s)+" "+(12*s)+" 0 M"+t(14,-14)+" q"+(6*s)+" "+(-4*s)+" "+(12*s)+" 0 M"+t(14,-10)+" q"+(6*s)+" "+(-4*s)+" "+(12*s)+" 0",null,IK.yel,2);
    q+=ilP("M"+t(-22,14)+" q"+(5*s)+" "+(4*s)+" "+(10*s)+" 0 t"+(10*s)+" 0",null,"#4bb0c3",1.6);
    [[-40,16],[-18,22],[40,4],[-8,-20]].forEach(function(r){q+=ilC(cx+r[0]*s,cy+r[1]*s,1.6*s,IK.ink);});
  }else if(k==="plant"){
    q+=ilR(cx-48*s,cy-26*s,96*s,52*s,"#9fd18a",{r:4*s,st:IK.grnD,sw:3})+ilR(cx-44*s,cy-22*s,88*s,44*s,"#dff2d2",{r:3*s});
    q+=ilR(cx-6*s,cy-18*s,46*s,36*s,"#cfe9f0",{r:8*s,st:"#2c7a8c",sw:1.2})+ilE(cx-26*s,cy-4*s,10*s,8*s,"#b48ad6","#5a2b7a",1.2);
    [[-36,14],[-20,16],[-38,-14],[30,-20],[-12,-16]].forEach(function(c){q+=ilE(cx+c[0]*s,cy+c[1]*s,6*s,3.4*s,"#3c8a46","#2e7d25",1);});
  }else if(k==="volcano"){
    q+=ilP("M"+t(-60,26)+" L"+t(-26,-14)+" L"+t(-10,-18)+" L"+t(-6,-12)+" L"+t(6,-12)+" L"+t(10,-18)+" L"+t(26,-14)+" L"+t(60,26)+" Z","#9a7b5a","#5a3e22",1.5);
    q+=ilP("M"+t(-48,26)+" L"+t(-22,-6)+" L"+t(22,-6)+" L"+t(48,26)+" Z","#b48a5f")+ilP("M"+t(-36,26)+" L"+t(-16,4)+" L"+t(16,4)+" L"+t(36,26)+" Z","#c9a271");
    q+=ilE(cx,cy+22*s,20*s,6*s,"#d8432f","#8e2418",1.2)+ilR(cx-3*s,cy-12*s,6*s,34*s,"#e2672e")+ilP("M"+t(-6,-12)+" q"+(6*s)+" "+(-6*s)+" "+(12*s)+" 0","#f2c230");
    q+=ilP("M"+t(10,-14)+" q"+(10*s)+" "+(8*s)+" "+(14*s)+" "+(24*s),null,"#e2672e",2.2);
    q+=ilC(cx-4*s,cy-26*s,5*s,"#c9ced4")+ilC(cx+4*s,cy-29*s,6*s,"#d9dce0")+ilC(cx+12*s,cy-27*s,4*s,"#c9ced4");
  }else if(k==="frac"){
    [[-30,0,2],[0,0,3],[30,0,4]].forEach(function(f,i){var r=13*s,x0=cx+f[0]*s,y0=cy;q+=ilC(x0,y0,r,"#f8f9fb",IK.ink,1.2);for(var j=0;j<f[2];j++){var a1=j*2*Math.PI/f[2]-Math.PI/2,a2=(j+1)*2*Math.PI/f[2]-Math.PI/2;if(j===0)q+=ilP("M"+x0+" "+y0+" L"+(x0+r*Math.cos(a1))+" "+(y0+r*Math.sin(a1))+" A"+r+" "+r+" 0 0 1 "+(x0+r*Math.cos(a2))+" "+(y0+r*Math.sin(a2))+" Z",[IK.acc,IK.tea,IK.yel][i],IK.ink,1.2);q+=ilP("M"+x0+" "+y0+" L"+(x0+r*Math.cos(a1))+" "+(y0+r*Math.sin(a1)),null,IK.ink,1);}
      q+=ilT(x0,y0+r+10*s,"1/"+f[2],{mono:1,s:8*s,w:700});});
  }else{
    q+=ilP("M"+t(-44,18)+" l"+(14*s)+" "+(-8*s)+" l"+(14*s)+" "+(8*s)+" l"+(-14*s)+" "+(8*s)+" z M"+t(-44,18)+" v"+(-20*s)+" l"+(14*s)+" "+(-8*s)+" l"+(14*s)+" "+(8*s)+" v"+(20*s),"#f0645f","#8f1b18",1.2);
    q+=ilE(cx,cy-12*s,10*s,4*s,"#7ec6e0","#1d6680",1.2)+ilR(cx-10*s,cy-12*s,20*s,30*s,"#4bb0c3")+ilE(cx,cy+18*s,10*s,4*s,"#4bb0c3","#1d6680",1.2)+ilE(cx,cy-12*s,10*s,4*s,"#7ec6e0","#1d6680",1.2);
    q+=ilP("M"+t(30,-20)+" L"+t(46,20)+" L"+t(14,20)+" Z","#f2c230","#a88a0c",1.2)+ilP("M"+t(30,-20)+" L"+t(34,20),null,"#a88a0c",1);
  }
  return q;
}
var FIGS={fdmaula:fdmAulaSVG,corexy:corexySVG,repo:repoSVG,stl3mf:stl3mfSVG,"ref-formatos":function(){return laminRefSVG("formatos");},"ref-capas":function(){return laminRefSVG("capas");},"ref-param":function(){return laminRefSVG("param");}};

/* Iconos reales de las aplicaciones (capturas de Tinkercad e iconos de Bambu Studio) */
var TIMG={caja:"img/tinkercad/ico/f-caja.png",cilindro:"img/tinkercad/ico/f-cilindro.png",esfera:"img/tinkercad/ico/f-esfera.png",semiesfera:"img/tinkercad/ico/f-semiesfera.png",piramide:"img/tinkercad/ico/f-piramide.png",
 texto:"img/tinkercad/ico/f-texto.png",cono:"img/tinkercad/ico/f-cono.png",toroide:"img/tinkercad/ico/f-toroide.png",hueco:"img/tinkercad/ico/hueco.png",alinear:"img/tinkercad/ico/alinear.png",simetria:"img/tinkercad/ico/simetria.png",
 plano:"img/tinkercad/ico/plano.png",apoyar:"img/tinkercad/ico/apoyar.png",duplicar:"img/tinkercad/ico/duplicar.png",importar:"img/tinkercad/ico/importar.png",exportar:"img/tinkercad/ico/exportar.png",rejilla:"img/tinkercad/ico/rejilla.png"};
var BSICO=[["toolbar_open","Añadir modelo"],["toolbar_add_plate","Añadir placa"],["toolbar_arrange","Ordenar"],["toolbar_orient","Orientar"],["toolbar_move","Mover"],["toolbar_rotate","Girar"],["toolbar_scale","Escalar"],
 ["toolbar_flatten","Apoyar en cara"],["toolbar_cut","Cortar"],["toolbar_text","Texto"],["toolbar_support","Pintar soportes"],["toolbar_measure","Medir"],["plate_settings","Ajustes de placa"]];
var TCICO=[["f-caja","Caja"],["f-cilindro","Cilindro"],["f-esfera","Esfera"],["f-cono","Cono"],["f-piramide","Pirámide"],["f-cuna","Cuña"],["f-texto","Texto"],["f-semiesfera","Semiesfera"],["f-toroide","Toroide"],["f-tubo","Tubo"],
 ["f-cajahueco","Caja hueca"],["solido","Sólido"],["hueco","Hueco"],["alinear","Alinear (L)"],["simetria","Simetría (M)"],["plano","Plano de trabajo (W)"],["apoyar","Apoyar (D)"],["regla","Regla (R)"],["duplicar","Duplicar (Ctrl+D)"],["importar","Importar"],["exportar","Exportar"]];
function icoGrid(list,base,ext){return '<div class="icogrid">'+list.map(function(i){return '<figure><img src="'+base+i[0]+ext+'" alt="Icono '+i[1]+'" loading="lazy"><figcaption>'+i[1]+'</figcaption></figure>';}).join("")+'</div>';}
function renderIcoGrids(){
  var a=document.getElementById("icoBambu");if(a)a.innerHTML=icoGrid(BSICO,"img/bambu/ico/",".svg");
  var b=document.getElementById("icoTinker");if(b)b.innerHTML=icoGrid(TCICO,"img/tinkercad/ico/",".png");
}
var WK_TCREAL=[
 {n:"1",t:"El editor con una forma seleccionada",own:"img/tinkercad/editor-sel.jpg",w:792,h:845,cap:"Captura de Tinkercad (Autodesk) · diseño de ejemplo",
  pins:[[4,12,"Cubo de vistas"],[4,31,"Inicio, encuadrar y zoom"],[40,24,"Inspector: Sólido o Hueco"],[60,8.5,"Alinear, simetría, plano y apoyar","l"],[86,15,"Plano, regla y notas","l"],[84,40,"Formas básicas","l"],[30,62,"Plano de trabajo"],[53,97,"Ajustar rejilla"]],
  p:"Al seleccionar una forma aparecen el inspector, los tiradores y las flechas de giro."},
 {n:"2",t:"Editar, importar y exportar",own:"img/tinkercad/editor-menu.jpg",w:792,h:845,cap:"Captura de Tinkercad (Autodesk)",
  pins:[[3,14,"Copiar, pegar, duplicar y eliminar"],[71,14,"Importar","l"],[82,14,"Exportar","l"],[96,8.5,"Más opciones","l"]],
  p:"Con la ventana estrecha, estas órdenes se agrupan en el menú «⋮»."},
 {n:"3",t:"Exportar para imprimir",own:"img/tinkercad/exportar.jpg",w:792,h:845,cap:"Captura de Tinkercad (Autodesk)",
  pins:[[33,21,"Diseño completo o forma seleccionada"],[64,59,".STL para el laminador","l"],[37,64,".OBJ y GLTF"]],
  p:"Elegir «.STL» y abrir el archivo en Bambu Studio."}];
function renderTcReal(){var h=document.getElementById("guiaTcReal");if(h)h.innerHTML=WK_TCREAL.map(wkCard).join("");}

/* ---------- 12. La interfaz de Layerling (capturas e iconos reales) ---------- */
var LYI="img/layerling/ui/",LYC="Captura de layerling.com (software libre AGPL-3.0)";
var LY_UI=[
 {n:"★",t:"La ventana de Layerling con una forma seleccionada",own:LYI+"ui-interfaz.jpg",w:1440,h:900,wide:1,nolab:1,cap:LYC,
  pins:[[44,7,"Cinta de herramientas por grupos","d"],[37,11.6,"Pestañas Editor 3D y Boceto"],[54,11.6,"Nombre del diseño","l"],[61.6,11.6,"Buscar comandos (Ctrl+K)","l"],[64,16,"Ajustes del espacio de trabajo","l"],[3.6,15,"Cubo de vistas"],[2.4,58,"Barra de vista y medida"],[86,22,"Sólido u Orificio","l"],[86,45,"Propiedades: medidas en mm","l"],[86,87,"Posición, rotación y más","l"],[50,46,"Tiradores, flechas de giro y cotas"],[84,96.6,"Cuadrícula de ajuste y unidades","l"]],
  p:"La cinta sustituye a la barra de iconos de Tinkercad; las medidas se escriben en el panel de la derecha y la barra de la izquierda reúne la vista y las herramientas de medida."}];
var LY_RIB=[
 {g:"Portapapeles",c:"#26a5c7",i:[["copiar","Copiar","Ctrl+C"],["pegar","Pegar","Ctrl+V"],["duplicar","Duplicar","Ctrl+D"],["eliminar","Eliminar","Supr"]],nota:"Se despliega al pulsar el icono del portapapeles."},
 {g:"Historial",c:"#3aa85a",i:[["deshacer","Deshacer","Ctrl+Z"],["rehacer","Rehacer","Ctrl+Y"],["historial","Historial","volver a cualquier paso anterior"]]},
 {g:"Formas",c:"#e3b21d",i:[["anadir-forma","Añadir forma","biblioteca: formas básicas, recipientes y tubos, agujeros, roscas…"]]},
 {g:"Visibilidad",c:"#555b66",i:[["lista-objetos","Lista de objetos","todos los cuerpos del diseño"],["ocultar","Ocultar selección","Ctrl+H"]],nota:"El desplegable incluye «Mostrar voladizos (desde 45°)»: raya en rojo las caras que necesitarán soportes."},
 {g:"Combinar",c:"#8a63d2",i:[["agrupar","Agrupar","Ctrl+G · el orificio resta volumen"],["conjunto","Crear conjunto","Ctrl+B · juntas sin fundir, para varios colores"],["desagrupar","Desagrupar",""],["interseccion","Intersección booleana","conserva solo la parte común"],["recortar","Recortar","resta un cuerpo de otro, para encajes"],["troquelar","Troquelar","corta un contorno a través de otro cuerpo"],["envolvente","Envolvente","envuelve varias formas en un cuerpo convexo"],["holguras","Comprobar holguras","solapes y juntas demasiado justas"],["comprobar","Comprobar impresión","paredes finas, voladizos y problemas antes de exportar"],["analisis","Análisis de impresión","informe de la pieza"]]},
 {g:"Reflejo y patrón",c:"#e8862a",i:[["reflejar","Reflejar","M · como la simetría de Tinkercad"],["punto-giro","Fijar el punto de giro","eje de giro en una cara"],["patron","Patrón","copias en fila, cuadrícula o círculo"],["patron-orificios","Patrón de orificios","rejillas de ventilación o de altavoz"],["cara","Cara","trabaja sobre una cara plana, también en STL"]]},
 {g:"Dividir y formar",c:"#e8862a",i:[["dividir","Dividir","corta con un plano: piezas que no caben en la cama"],["flexi","Articulaciones flexi","figuras articuladas sin soportes"],["nervio","Nervio de soporte","sujeta una pieza tumbada sobre su arista"],["puentes","Puentes de plantilla","plantillas para pintar con letras sujetas"],["galletas","Cortador de galletas","pared fina y reborde a partir de un contorno"],["molde","Molde y matriz","molde para colar o punzón y matriz"]]},
 {g:"Aristas y paredes",c:"#e8862a",i:[["chaflan","Chaflán","Mayús+B · corta la arista en ángulo"],["redondeo","Redondeo","B · redondea las aristas elegidas"],["vaciar","Vaciar","paredes de grosor uniforme"],["tapa","Tapa","tapa por dentro, por fuera, de rosca, de corredera…"],["canal-cable","Canal para cable","paso para un cable o el hilo de un LED"],["desfase","Desfase","engrosa o adelgaza un cuerpo"],["eliminar-cara","Eliminar cara","abre una cara del cuerpo"]]},
 {g:"Superficie",c:"#e8862a",i:[["simplificar","Simplificar malla","menos triángulos en un STL importado"],["exacto","Hacer exacto","convierte una malla en planos y cilindros reales"],["textura","Textura de superficie","relieves y texturas en las caras"],["pintar","Pintar","colorea zonas para imprimir en varios colores"]]},
 {g:"Organizar",c:"#d8432f",i:[["alinear","Alinear","como la L de Tinkercad"],["ajustar-cuadricula","Ajustar a la cuadrícula","lleva la forma al cruce más cercano"],["bajar-plano","Bajar al plano de trabajo","D"],["apoyar-cara","Apoyar sobre una cara","C · tumba la pieza sobre la cara elegida"],["alinear-caras","Alinear caras","cara contra cara o a ras"],["centrar-plano","Centrar en el plano de trabajo",""],["placas","Placas de impresión","reparte la pieza y sus partes en varias placas"]]},
 {g:"Archivo",c:"#3f6fd1",i:[["importar","Importar","STL, 3MF, STEP, SVG…"],["exportar","Exportar","STL, 3MF o STEP para el laminador"],["adjuntos","Adjuntos","notas e imágenes guardadas con el diseño"]]}];
var LY_VENT=[
 {n:"1",t:"Biblioteca de formas",own:LYI+"ui-formas.jpg",w:900,h:730,cap:LYC,pins:[[50,19.5,"Buscar formas"],[22,31.5,"Formas básicas (16)"],[30,73,"Recipientes, tubos y transiciones"],[25,88,"Agujeros y recortes"]],p:"Al elegir una forma queda pegada al puntero: se coloca con un clic, también sobre la cara de otro cuerpo."},
 {n:"2",t:"Combinar (desplegable)",own:LYI+"ui-combinar.jpg",w:480,h:120,cap:LYC,pins:[[18,76,"Agrupar · conjunto · desagrupar"],[48,76,"Intersección, recortar, troquelar"],[86,76,"Comprobar holguras e impresión","l"]],p:"Con dos formas seleccionadas se activan todas las operaciones."},
 {n:"3",t:"Organizar (desplegable)",own:LYI+"ui-organizar.jpg",w:440,h:120,cap:LYC,pins:[[16,76,"Alinear"],[44,76,"Bajar al plano · apoyar sobre una cara"],[60,30,"Organizar"]],p:"Alinear funciona como en Tinkercad; «Apoyar sobre una cara» (C) tumba la pieza para imprimirla."},
 {n:"4",t:"Menú del clic derecho",own:LYI+"ui-contexto.jpg",w:330,h:900,cap:LYC,pins:[[60,3.3,"Duplicar · copiar"],[70,18.5,"Convertir en orificio (H)"],[50,26.7,"Chaflán · redondeo · vaciar"],[50,56,"Reflejar (M)"],[60,79,"Ocultar · bloquear"],[75,95,"Posar sobre una cara (C) · bajar (D)"]],p:"Reúne las herramientas que se pueden aplicar al cuerpo sobre el que se hace clic."},
 {n:"5",t:"Buscar comandos (Ctrl+K)",own:LYI+"ui-buscar.jpg",w:680,h:420,cap:LYC,pins:[[40,7,"Escribir lo que se busca"],[90,25,"Grupo de la cinta donde está","l"],[70,25,"Su atajo de teclado","l"]],p:"Encuentra cualquier herramienta, forma o comando, en castellano o en inglés, y enseña dónde está y su tecla."},
 {n:"6",t:"Ajustes del espacio de trabajo",own:LYI+"ui-ajustes.jpg",w:400,h:600,cap:LYC,pins:[[10,8,"Secciones"],[60,21,"Modo sencillo para principiantes"],[60,33,"Modo rápido para equipos lentos"],[60,68,"Fondo y posición del cubo"]],p:"El «Modo sencillo» reduce la cinta y agranda los botones: adecuado para Primaria."}];
var LY_BOC=[{n:"★",t:"Pestaña Boceto: dibujar un contorno y convertirlo en cuerpo",own:LYI+"ui-boceto.jpg",w:1440,h:520,wide:1,nolab:1,cap:LYC,
  pins:[[8,7,"Dibujar: línea, arco, curvas, mano alzada"],[19.6,7,"Formas de boceto"],[29,7,"Seleccionar, imagen, puntos, esquinas"],[42,7,"Portapapeles"],[50.4,7,"Historial"],[62.8,7,"Terminar boceto o cancelar","l"],[42,19,"Pestaña Boceto activa"],[50,70,"Hoja de dibujo con cuadrícula"]],
  p:"En la pestaña Boceto se elige qué hará el contorno: «Extruir boceto» (estirarlo), «Revolucionar boceto» (girarlo como en un torno) o «Boceto de barrido» (llevarlo por una trayectoria)."}];
var LY_BOCICO=[["b-linea","Línea"],["b-arco","Arco"],["b-bezier","Curva de Bézier"],["b-curva","Curva suave"],["b-manoalzada","Mano alzada"],["b-construccion","Línea de construcción"],["b-desdecentro","Línea desde el centro"],["b-seleccionar","Seleccionar"],["b-imagen","Añadir imagen"],["b-puntos","Añadir o quitar puntos"],["b-chaflan","Achaflanar esquina"],["b-redondear","Redondear esquina"],["b-borrar","Borrar"]];
var LY_VISTA=[["v-inicio","Vista inicial"],["v-centrar","Centrar en la selección"],["v-acercar","Acercar"],["v-alejar","Alejar"],["v-orto","Vista ortográfica"],["v-segunda","Segunda vista"],["v-barras","Barras de desplazamiento"],["v-ocultar-plano","Ocultar plano de trabajo"],["v-colocar-plano","Colocar plano de trabajo"],["v-mirar-plano","Mirar de frente al plano"],["v-cinta","Cinta métrica"],["v-escuadra","Escuadra"],["v-transportador","Transportador"],["v-seccion","Vista de sección"],["v-nota","Nota"]];
function renderLyInterfaz(){
  var a=document.getElementById("lyInterfaz");if(a)a.innerHTML=LY_UI.map(wkCard).join("");
  var b=document.getElementById("lyCinta");if(b)b.innerHTML='<div class="lyrib">'+LY_RIB.map(function(g){return '<section style="--gc:'+g.c+'"><h4>'+g.g+'</h4><ul>'+g.i.map(function(x){return '<li><img src="'+LYI+'ico/'+x[0]+'.png" alt="" width="34" height="34"><span><b>'+x[1]+'</b>'+(x[2]?'<small>'+x[2]+'</small>':'')+'</span></li>';}).join("")+'</ul>'+(g.nota?'<p>'+g.nota+'</p>':'')+'</section>';}).join("")+'</div>';
  var c=document.getElementById("lyVentanas");if(c)c.innerHTML=LY_VENT.map(wkCard).join("");
  var d=document.getElementById("lyBoceto");if(d)d.innerHTML=LY_BOC.map(wkCard).join("")+icoGrid(LY_BOCICO,LYI+"ico/",".png");
  var e=document.getElementById("lyVista");if(e)e.innerHTML=icoGrid(LY_VISTA,LYI+"ico/",".png");
}
/* Iconos reales de Layerling en las fichas de herramientas */
(function(){var m={ly_caja:"s-caja",ly_cilindro:"s-cilindro",cuna:"s-cuna",paraboloide:"s-paraboloide",redondeo:"redondeo",chaflan:"chaflan",vaciar:"vaciar",tapa:"tapa",patron:"patron",dividir:"dividir",flexi:"flexi",comprobar:"comprobar",holguras:"holguras",ly_agrupar:"agrupar",ly_exportar:"exportar",ajustes:"ajustes",boceto:"b-linea"};
  Object.keys(m).forEach(function(k){TIMG[k]=LYI+"ico/"+m[k]+".png";});})();


/* ---------- 13. Copiar al portapapeles ---------- */
function copyText(txt,btn){
  var ok=function(){if(!btn)return;var t=btn.getAttribute("data-label")||btn.textContent;btn.setAttribute("data-label",t);btn.textContent="¡Copiado!";btn.classList.add("ok");setTimeout(function(){btn.textContent=t;btn.classList.remove("ok");},1800);};
  var fb=function(){var ta=document.createElement("textarea");ta.value=txt;ta.setAttribute("readonly","");ta.style.cssText="position:fixed;left:-9999px;top:0";document.body.appendChild(ta);ta.select();try{document.execCommand("copy");ok();}catch(e){}ta.remove();};
  if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(txt).then(ok,fb);}else fb();
}
function initCopy(){
  var mk=function(label,get){var b=document.createElement("button");b.type="button";b.className="copybtn";b.textContent=label;b.setAttribute("aria-label",label+" al portapapeles");b.addEventListener("click",function(e){e.preventDefault();copyText(get(),b);});return b;};
  document.querySelectorAll(".page-main code, main code").forEach(function(c){
    if(c.closest(".tbl,.spec,.legend,h1,h2,h3,h4,.copywrap,.pipe,.flow")||c.textContent.trim().length<24)return;
    var w=document.createElement("span");w.className="copywrap";c.parentNode.insertBefore(w,c);w.appendChild(c);w.appendChild(mk("Copiar",function(){return c.textContent.trim();}));});
  document.querySelectorAll("details.ayuda ol.steps").forEach(function(ol){
    var t=function(){return [].map.call(ol.querySelectorAll("li"),function(li,i){return (i+1)+". "+li.textContent.replace(/\s+/g," ").trim();}).join("\n");};
    var p=document.createElement("p");p.className="copyrow";p.appendChild(mk("Copiar pasos",t));ol.parentNode.insertBefore(p,ol.nextSibling);});
}

/* ---------- 14. Modo formador (oculto) ---------- */
var AULA_KEY="impresion3d-aula:formador",AULA_HOY="impresion3d-aula:hoy",AULA_FIL="impresion3d-aula:hoy-filtro",AULA_URL="https://pablomoraga.github.io/impresion-3d-codigo-4.0/";
function aulaGet(k){try{return sessionStorage.getItem(k);}catch(e){return null;}}
function aulaSet(k,v){try{if(v===null)sessionStorage.removeItem(k);else sessionStorage.setItem(k,v);}catch(e){}}
function aulaOn(){return aulaGet(AULA_KEY)==="1";}
function aulaToggle(){if(aulaOn()){aulaSet(AULA_KEY,null);location.reload();}else{aulaSet(AULA_KEY,"1");aulaStart();}}
function initAula(){
  document.addEventListener("keydown",function(e){if(e.altKey&&e.shiftKey&&!e.ctrlKey&&(e.code==="KeyP"||e.key==="P"||e.key==="p")){e.preventDefault();aulaToggle();}});
  var ic=document.querySelector("header .brand .px");
  if(ic){var clicks=[],timer=null,a=ic.closest("a");
    ic.addEventListener("click",function(e){
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
      e.preventDefault();var now=Date.now();clicks=clicks.filter(function(t){return now-t<800;});clicks.push(now);clearTimeout(timer);
      if(clicks.length>=3){clicks=[];aulaToggle();return;}
      timer=setTimeout(function(){clicks=[];if(a)location.href=a.href;},300);
    });}
  if(aulaOn())aulaStart();
}

/* Codificador QR propio (modo byte, corrección M), sin servicios externos */
var AQR=(function(){
  var ECW=[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28];
  var NB=[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49];
  function raw(v){var r=(16*v+128)*v+64;if(v>=2){var n=Math.floor(v/7)+2;r-=(25*n-10)*n-55;if(v>=7)r-=36;}return r;}
  function dcw(v){return Math.floor(raw(v)/8)-ECW[v]*NB[v];}
  function mul(x,y){var z=0;for(var i=7;i>=0;i--){z=(z<<1)^((z>>>7)*0x11D);z^=((y>>>i)&1)*x;}return z;}
  function divisor(d){var r=[],i,j,root=1;for(i=0;i<d-1;i++)r.push(0);r.push(1);for(i=0;i<d;i++){for(j=0;j<r.length;j++){r[j]=mul(r[j],root);if(j+1<r.length)r[j]^=r[j+1];}root=mul(root,2);}return r;}
  function rem(data,div){var r=div.map(function(){return 0;});data.forEach(function(b){var f=b^r.shift();r.push(0);div.forEach(function(c,i){r[i]^=mul(c,f);});});return r;}
  function encode(text){
    var bytes=Array.prototype.slice.call(new TextEncoder().encode(text)),v,cap,i,j;
    for(v=1;v<=40;v++){cap=dcw(v)*8;if(4+(v<10?8:16)+bytes.length*8<=cap)break;}
    var bits=[],app=function(val,len){for(var k=len-1;k>=0;k--)bits.push((val>>>k)&1);};
    app(4,4);app(bytes.length,v<10?8:16);bytes.forEach(function(b){app(b,8);});
    app(0,Math.min(4,cap-bits.length));app(0,(8-bits.length%8)%8);
    for(var pad=0xEC;bits.length<cap;pad^=0xEC^0x11)app(pad,8);
    var data=[];for(i=0;i<bits.length;i+=8){var b=0;for(j=0;j<8;j++)b=(b<<1)|bits[i+j];data.push(b);}
    var nb=NB[v],ecl=ECW[v],rw=Math.floor(raw(v)/8),nShort=nb-rw%nb,shortLen=Math.floor(rw/nb),div=divisor(ecl),blocks=[],k=0;
    for(i=0;i<nb;i++){var dat=data.slice(k,k+shortLen-ecl+(i<nShort?0:1));k+=dat.length;var ec=rem(dat,div);if(i<nShort)dat.push(0);blocks.push(dat.concat(ec));}
    var cw=[];for(i=0;i<blocks[0].length;i++)blocks.forEach(function(bl,bi){if(i!==shortLen-ecl||bi>=nShort)cw.push(bl[i]);});
    var size=v*4+17,m=[],fn=[];for(i=0;i<size;i++){m.push([]);fn.push([]);for(j=0;j<size;j++){m[i].push(false);fn[i].push(false);}}
    var set=function(x,y,d){m[y][x]=d;fn[y][x]=true;};
    for(i=0;i<size;i++){set(6,i,i%2===0);set(i,6,i%2===0);}
    var finder=function(x,y){for(var dy=-4;dy<=4;dy++)for(var dx=-4;dx<=4;dx++){var d=Math.max(Math.abs(dx),Math.abs(dy)),xx=x+dx,yy=y+dy;if(xx>=0&&xx<size&&yy>=0&&yy<size)set(xx,yy,d!==2&&d!==4);}};
    finder(3,3);finder(size-4,3);finder(3,size-4);
    var pos=[];if(v>1){var na=Math.floor(v/7)+2,step=v===32?26:Math.ceil((v*4+4)/(na*2-2))*2;pos=[6];for(var p=size-7;pos.length<na;p-=step)pos.splice(1,0,p);}
    pos.forEach(function(a,ia){pos.forEach(function(c,ib){if((ia===0&&ib===0)||(ia===0&&ib===pos.length-1)||(ia===pos.length-1&&ib===0))return;
      for(var dy=-2;dy<=2;dy++)for(var dx=-2;dx<=2;dx++)set(a+dx,c+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1);});});
    var fmt=function(mask){var d=mask,r=d;for(var q=0;q<10;q++)r=(r<<1)^((r>>>9)*0x537);var bt=((d<<10)|r)^0x5412,g=function(n){return ((bt>>>n)&1)!==0;};
      for(var q=0;q<=5;q++)set(8,q,g(q));set(8,7,g(6));set(8,8,g(7));set(7,8,g(8));for(q=9;q<15;q++)set(14-q,8,g(q));
      for(q=0;q<8;q++)set(size-1-q,8,g(q));for(q=8;q<15;q++)set(8,size-15+q,g(q));set(8,size-8,true);};
    fmt(0);
    if(v>=7){var r7=v;for(i=0;i<12;i++)r7=(r7<<1)^((r7>>>11)*0x1F25);var vb=(v<<12)|r7;for(i=0;i<18;i++){var col=((vb>>>i)&1)!==0,a1=size-11+i%3,b1=Math.floor(i/3);set(a1,b1,col);set(b1,a1,col);}}
    var bi=0;for(var right=size-1;right>=1;right-=2){if(right===6)right=5;for(var vert=0;vert<size;vert++)for(j=0;j<2;j++){var x=right-j,up=((right+1)&2)===0,y=up?size-1-vert:vert;
      if(!fn[y][x]&&bi<cw.length*8){m[y][x]=((cw[bi>>>3]>>>(7-(bi&7)))&1)!==0;bi++;}}}
    var mf=[function(x,y){return (x+y)%2===0;},function(x,y){return y%2===0;},function(x){return x%3===0;},function(x,y){return (x+y)%3===0;},
      function(x,y){return (Math.floor(x/3)+Math.floor(y/2))%2===0;},function(x,y){return x*y%2+x*y%3===0;},function(x,y){return (x*y%2+x*y%3)%2===0;},function(x,y){return ((x+y)%2+x*y%3)%2===0;}];
    var apply=function(mk){for(var y=0;y<size;y++)for(var x=0;x<size;x++)if(!fn[y][x]&&mf[mk](x,y))m[y][x]=!m[y][x];};
    var penalty=function(){var p=0,dark=0,x,y;
      for(y=0;y<size;y++){var run=1;for(x=1;x<=size;x++){if(x<size&&m[y][x]===m[y][x-1])run++;else{if(run>=5)p+=run-2;run=1;}}}
      for(x=0;x<size;x++){run=1;for(y=1;y<=size;y++){if(y<size&&m[y][x]===m[y-1][x])run++;else{if(run>=5)p+=run-2;run=1;}}}
      for(y=0;y<size-1;y++)for(x=0;x<size-1;x++){var c=m[y][x];if(c===m[y][x+1]&&c===m[y+1][x]&&c===m[y+1][x+1])p+=3;}
      for(y=0;y<size;y++)for(x=0;x<size;x++)if(m[y][x])dark++;
      return p+Math.max(0,Math.ceil(Math.abs(dark*20-size*size*10)/(size*size))-1)*10;};
    var best=0,bp=1e9;for(var mk=0;mk<8;mk++){apply(mk);fmt(mk);var pe=penalty();if(pe<bp){bp=pe;best=mk;}apply(mk);}
    apply(best);fmt(best);return m;
  }
  function svg(text){var m=encode(text),n=m.length,q=4,d="";for(var y=0;y<n;y++)for(var x=0;x<n;x++)if(m[y][x])d+="M"+(x+q)+" "+(y+q)+"h1v1h-1z";
    return '<svg viewBox="0 0 '+(n+2*q)+' '+(n+2*q)+'" shape-rendering="crispEdges" role="img" aria-label="Código QR"><rect width="100%" height="100%" fill="#fff"/><path d="'+d+'" fill="#000"/></svg>';}
  return {encode:encode,svg:svg};
})();

var AULA_CSS='\
body.modo-aula main{zoom:1.35;padding-left:54px}\
body.modo-aula main .wrap{max-width:1320px}\
body.modo-aula .layout{grid-template-columns:minmax(0,1fr)!important;gap:0}\
body.modo-aula .side{display:none!important}\
body.modo-aula header .wrap{max-width:none;padding-left:84px;padding-right:20px}\
body.modo-aula .page-main svg.anim,body.modo-aula .page-main figure svg{max-width:100%}\
body.modo-aula .task,body.modo-aula figure.anat,body.modo-aula figure.shot{position:relative}\
body.modo-aula .task.aula-oculta,body.modo-aula details.reto.aula-oculta{display:none!important}\
.aula-pill{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 16px;margin-left:10px;border-radius:999px;border:2px solid var(--accent);background:var(--accent);color:#fff;font:700 13px var(--mono);cursor:pointer;white-space:nowrap}\
.aula-pill:hover,.aula-pill:focus-visible{background:var(--ink);border-color:var(--ink)}\
.aula-rail{position:fixed;left:0;top:var(--hh);bottom:0;width:64px;z-index:60;background:var(--card);border-right:1.5px solid var(--ink);display:flex;flex-direction:column;gap:2px;padding:8px 0;overflow-y:auto}\
.aula-rn{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:58px;margin:0 6px;border-radius:10px;color:var(--ink);text-decoration:none;font:700 13px var(--mono)}\
.aula-rn .px{width:28px;height:28px}\
.aula-rn:hover,.aula-rn:focus-visible,.aula-rn.abierto{background:var(--bg2)}\
.aula-rn.actual{background:var(--accent);color:#fff}\
.aula-fly{position:fixed;left:68px;z-index:61;min-width:300px;max-width:min(440px,calc(100vw - 90px));max-height:calc(100vh - var(--hh) - 20px);overflow:auto;background:var(--card);border:1.5px solid var(--ink);border-radius:14px;box-shadow:0 18px 40px rgba(0,0,0,.22);padding:10px}\
.aula-fly a{display:flex;align-items:center;min-height:44px;padding:6px 12px;border-radius:8px;color:var(--ink);text-decoration:none;font-size:16px}\
.aula-fly a:hover,.aula-fly a:focus-visible{background:var(--bg2)}\
.aula-fly .t{font:700 18px var(--sans);border-bottom:1px solid var(--line);margin-bottom:4px}\
.aula-fly .t b{color:var(--accent);font-family:var(--mono);margin-right:8px}\
.aula-bar{position:fixed;right:16px;bottom:16px;z-index:62;display:flex;gap:8px;padding:8px;border-radius:16px;background:var(--card);border:1.5px solid var(--ink);box-shadow:0 12px 30px rgba(0,0,0,.2)}\
.aula-btn{min-width:48px;min-height:48px;padding:0 16px;border-radius:12px;border:1.5px solid var(--line);background:var(--bg2);color:var(--ink);font:700 15px var(--sans);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px}\
.aula-btn:hover,.aula-btn:focus-visible{border-color:var(--accent);color:var(--accent)}\
.aula-btn.prim{background:var(--accent);border-color:var(--accent);color:#fff}\
.aula-ctl{position:absolute;top:10px;right:10px;z-index:5;display:flex;gap:6px}\
details.reto .aula-ctl{top:16px;right:56px}\
body.modo-aula .task:not(details){padding-top:64px}\
body.modo-aula details.reto>summary{padding-right:250px}\
.aula-ctl .aula-btn{min-height:44px;min-width:44px;padding:0 12px;font-size:14px;background:var(--card)}\
.aula-ctl .aula-pin.on{background:#f2c230;border-color:#b88a10;color:#1f2226}\
.aula-hoy{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:12px 0 4px;padding:10px 12px;border:2px dashed var(--accent);border-radius:12px;background:var(--card)}\
.aula-hoy b{font:700 14px var(--mono)}\
.aula-hoy .aula-btn[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}\
.aula-modal{position:fixed;inset:0;z-index:80;display:flex;flex-direction:column;background:#ffffff;color:#000000}\
:root[data-theme=dark] .aula-modal{background:#000000;color:#ffffff}\
@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .aula-modal{background:#000000;color:#ffffff}}\
.aula-mh{display:flex;align-items:center;gap:12px;padding:14px 22px;border-bottom:3px solid currentColor}\
.aula-mh h2{margin:0;flex:1;font-size:clamp(24px,2.6vw,42px);line-height:1.15}\
.aula-mt{display:flex;flex-wrap:wrap;gap:8px;padding:10px 22px 0}\
.aula-mt span{font:700 clamp(13px,1.1vw,18px) var(--mono);border:2px solid currentColor;border-radius:999px;padding:3px 12px}\
.aula-mb{flex:1;overflow:auto;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:24px;padding:16px 22px 22px}\
.aula-mb.solo{grid-template-columns:minmax(0,1fr)}\
.aula-fig svg,.aula-fig img{width:100%;height:auto;max-height:72vh;display:block;background:#fff;border-radius:12px;border:2px solid currentColor}\
.aula-fig.grande svg,.aula-fig.grande img{max-height:76vh;object-fit:contain}\
.aula-txt{font-size:clamp(18px,1.55vw,28px);line-height:1.45}\
.aula-txt .spec{font-size:inherit;background:transparent;border:2px solid currentColor;color:inherit}\
.aula-txt ol{margin:10px 0 0;padding-left:1.4em}\
.aula-txt li{margin:.35em 0}\
.aula-txt kbd,.aula-txt code{font-size:.85em;color:#000;background:#fff}\
.aula-mf{display:flex;justify-content:space-between;gap:12px;padding:12px 22px;border-top:3px solid currentColor}\
.aula-mf .aula-btn,.aula-mh .aula-btn{min-height:56px;font-size:18px;border:2px solid currentColor;background:transparent;color:inherit}\
.aula-mf .n{align-self:center;font:700 18px var(--mono)}\
.aula-qr{position:fixed;inset:0;z-index:85;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.72)}\
.aula-qr>div{background:#fff;color:#000;border-radius:18px;padding:24px;text-align:center;max-width:min(92vw,620px)}\
.aula-qr svg{width:min(70vh,520px);height:auto;display:block;margin:0 auto 12px}\
.aula-qr p{font:600 15px var(--mono);word-break:break-all;margin:0 0 14px}\
@media (max-width:1100px){.aula-mb{grid-template-columns:minmax(0,1fr)}}';

var AULA={items:[],idx:-1,modal:null,fly:null,flyTimer:null};
function aulaStart(){
  if(document.body.classList.contains("modo-aula"))return;
  document.body.classList.add("modo-aula");
  var st=document.createElement("style");st.id="aula-css";st.textContent=AULA_CSS;document.head.appendChild(st);
  aulaPill();aulaRail();aulaBar();aulaTools();
  document.addEventListener("keydown",aulaKeys,true);
}
function aulaPill(){var c=document.querySelector("header .top-in .tools")||document.querySelector("header .top-in");if(!c)return;
  var b=document.createElement("button");b.type="button";b.className="aula-pill";b.textContent="Modo Formador · Salir";b.addEventListener("click",aulaToggle);c.appendChild(b);}
function aulaPage(){return document.body.getAttribute("data-page")||"index.html";}
function aulaRail(){
  var tree=document.querySelector(".side-tree");if(!tree)return;
  var rail=document.createElement("nav");rail.className="aula-rail";rail.setAttribute("aria-label","Módulos del manual");
  var mods=[{n:"00",t:"Inicio",f:"index.html",subs:[["#contenidos","Contenidos"]],ic:"book"}];
  var icons={};ROUTE.forEach(function(r){icons[r.n]=r.ic;});
  tree.querySelectorAll(":scope>li>details").forEach(function(d){var num=(d.querySelector(".num")||{}).textContent||"",title=d.querySelector("summary").textContent.replace(num,"").trim();
    var links=[].slice.call(d.querySelectorAll("ul a")),f=links.length?links[0].getAttribute("href").split("#")[0]:"";
    mods.push({n:num,t:title,f:f,ic:icons[num]||"cube",subs:links.slice(1).map(function(a){return [a.getAttribute("href"),a.textContent];})});});
  mods.forEach(function(md){var a=document.createElement("a");a.className="aula-rn"+(md.f===aulaPage()?" actual":"");a.href=md.f;a.innerHTML='<i class="px" data-px="'+md.ic+'"></i>'+md.n;a.setAttribute("aria-label",md.n+" · "+md.t);
    var open=function(){aulaFly(a,md);};
    a.addEventListener("pointerenter",function(e){if(e.pointerType==="mouse")open();});
    a.addEventListener("click",function(e){if(AULA.fly&&AULA.fly.owner===a)return;e.preventDefault();open();});
    a.addEventListener("focus",open);
    rail.appendChild(a);});
  rail.addEventListener("pointerleave",function(e){if(e.pointerType==="mouse")aulaFlyLater();});
  document.body.appendChild(rail);paintIcons(rail);
  document.addEventListener("pointerdown",function(e){if(AULA.fly&&!e.target.closest(".aula-fly,.aula-rail"))aulaFlyClose();});
}
function aulaFly(a,md){
  aulaFlyClose();var f=document.createElement("div");f.className="aula-fly";f.owner=a;a.classList.add("abierto");
  var h='<a class="t" href="'+md.f+'"><b>'+md.n+'</b>'+md.t+'</a>';md.subs.forEach(function(s){h+='<a href="'+s[0]+'">'+s[1]+'</a>';});f.innerHTML=h;
  var r=a.getBoundingClientRect();document.body.appendChild(f);var top=Math.max(r.top,parseInt(getComputedStyle(document.documentElement).getPropertyValue("--hh"))||60);
  f.style.top=Math.min(top,window.innerHeight-f.offsetHeight-10)+"px";
  f.addEventListener("pointerenter",function(){clearTimeout(AULA.flyTimer);});f.addEventListener("pointerleave",function(e){if(e.pointerType==="mouse")aulaFlyLater();});
  f.addEventListener("click",function(e){if(e.target.closest("a"))aulaFlyClose();});
  AULA.fly=f;
}
function aulaFlyLater(){clearTimeout(AULA.flyTimer);AULA.flyTimer=setTimeout(aulaFlyClose,250);}
function aulaFlyClose(){clearTimeout(AULA.flyTimer);if(AULA.fly){if(AULA.fly.owner)AULA.fly.owner.classList.remove("abierto");AULA.fly.remove();AULA.fly=null;}}
function aulaBar(){
  var bar=document.createElement("div");bar.className="aula-bar";bar.setAttribute("role","toolbar");bar.setAttribute("aria-label","Navegación del formador");
  [["← Anterior",function(){aulaNav(-1);}],["Siguiente →",function(){aulaNav(1);},"prim"],["↑ Arriba",function(){window.scrollTo({top:0,behavior:"smooth"});}],["QR",aulaQR]].forEach(function(b){
    var x=document.createElement("button");x.type="button";x.className="aula-btn"+(b[2]?" "+b[2]:"");x.textContent=b[0];x.addEventListener("click",b[1]);bar.appendChild(x);});
  document.body.appendChild(bar);
}
function aulaAnchors(){return [].slice.call(document.querySelectorAll("main h3.sub[id], main .sec-head"));}
function aulaNav(dir){
  var off=(parseInt(getComputedStyle(document.documentElement).getPropertyValue("--hh"))||64)+24,list=aulaAnchors(),i;
  var tops=list.map(function(el){return el.getBoundingClientRect().top-off;});
  if(dir>0){for(i=0;i<list.length;i++)if(tops[i]>8){aulaGo(list[i],off);return;}
    var nx=document.querySelector(".pn a.next")||(aulaPage()==="index.html"?{href:"01-por-que.html"}:null);if(nx)location.href=nx.href;}
  else{for(i=list.length-1;i>=0;i--)if(tops[i]<-8){aulaGo(list[i],off);return;}
    if(window.scrollY>4){window.scrollTo({top:0,behavior:"smooth"});return;}
    var pv=document.querySelector(".pn a.prev");if(pv)location.href=pv.href;}
}
function aulaGo(el,off){window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY-off,behavior:"smooth"});}
function aulaKeys(e){
  var t=e.target;if(t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)))return;
  if(e.key==="Escape"){var q=document.querySelector(".aula-qr");if(q){q.remove();e.preventDefault();return;}if(AULA.modal){aulaClose();e.preventDefault();return;}if(AULA.fly){aulaFlyClose();e.preventDefault();}return;}
  if(e.altKey||e.ctrlKey||e.metaKey)return;
  var fwd=e.key==="ArrowRight"||e.key==="PageDown",back=e.key==="ArrowLeft"||e.key==="PageUp";
  if(!fwd&&!back)return;e.preventDefault();
  if(AULA.modal)aulaStep(fwd?1:-1);else aulaNav(fwd?1:-1);
}
/* Proyección, chinchetas y hoja de ruta */
function aulaKeyOf(el){var tr=el.querySelector("input.track");return tr?tr.getAttribute("data-id"):el.id||"";}
function aulaHoy(){try{return JSON.parse(aulaGet(AULA_HOY)||"[]");}catch(e){return [];}}
function aulaTools(){
  var pg=aulaPage(),num=parseInt(pg,10);if(!(num>=3&&num<=7))return;
  var main=document.querySelector(".page-main")||document.querySelector("main");
  var tasks=[].slice.call(main.querySelectorAll(".task, details.reto")).filter(function(t){return !t.closest(".aula-modal")&&!(t.classList.contains("task")&&t.closest("details.reto"));});
  var figs=[].slice.call(main.querySelectorAll("figure.anat, figure.shot.ill, figure.shot[data-ui]")).filter(function(f){return !f.closest(".task, details.reto");});
  AULA.items=tasks.concat(figs).sort(function(a,b){return a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1;});
  AULA.items.forEach(function(el,i){
    var c=document.createElement("div");c.className="aula-ctl";
    var p=document.createElement("button");p.type="button";p.className="aula-btn";p.textContent="Proyectar";p.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();aulaShow(AULA.items.indexOf(el));});c.appendChild(p);
    if(tasks.indexOf(el)>-1){var k=aulaKeyOf(el),pin=document.createElement("button");pin.type="button";pin.className="aula-btn aula-pin";pin.setAttribute("aria-label","Marcar para la sesión de hoy");
      var paint=function(){var on=aulaHoy().indexOf(k)>-1;pin.classList.toggle("on",on);pin.textContent=on?"★ Hoy":"☆";pin.setAttribute("aria-pressed",on?"true":"false");};
      pin.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();var h=aulaHoy(),i2=h.indexOf(k);if(i2>-1)h.splice(i2,1);else h.push(k);aulaSet(AULA_HOY,JSON.stringify(h));paint();aulaFilter();});
      paint();c.appendChild(pin);}
    if(el.tagName==="DETAILS")el.querySelector("summary").appendChild(c);else el.appendChild(c);});
  if(tasks.length){
    var box=document.createElement("div");box.className="aula-hoy";box.innerHTML='<b>Hoja de ruta de hoy</b><span class="aula-cnt"></span>';
    [["Mostrar selección de hoy","hoy"],["Ver todas","todas"]].forEach(function(b){var x=document.createElement("button");x.type="button";x.className="aula-btn";x.textContent=b[0];x.setAttribute("data-f",b[1]);
      x.addEventListener("click",function(){aulaSet(AULA_FIL,b[1]==="hoy"?"1":null);aulaFilter();});box.appendChild(x);});
    var cr=main.querySelector(".crumbs");if(cr)cr.parentNode.insertBefore(box,cr.nextSibling);else main.insertBefore(box,main.firstChild);
    AULA.tasks=tasks;aulaFilter();}
}
function aulaFilter(){
  var on=aulaGet(AULA_FIL)==="1",h=aulaHoy(),n=0;
  (AULA.tasks||[]).forEach(function(t){var sel=h.indexOf(aulaKeyOf(t))>-1;if(sel)n++;t.classList.toggle("aula-oculta",on&&!sel);});
  document.querySelectorAll(".aula-hoy .aula-btn").forEach(function(b){b.setAttribute("aria-pressed",(b.getAttribute("data-f")==="hoy")===on?"true":"false");});
  var c=document.querySelector(".aula-cnt");if(c)c.textContent=n+(n===1?" actividad marcada":" actividades marcadas");
}
function aulaVisible(){var on=aulaGet(AULA_FIL)==="1";return AULA.items.filter(function(el){return !(on&&el.classList.contains("aula-oculta"));});}
function aulaStep(d){var list=aulaVisible();if(!list.length)return;var ci=list.indexOf(AULA.items[AULA.idx]);aulaShow(AULA.items.indexOf(list[(ci+d+list.length)%list.length]));}
function aulaShow(i){
  var el=AULA.items[i];if(!el)return;AULA.idx=i;
  var q=function(s){return el.querySelector(s);},txt=function(n){return n?n.textContent.trim():"";};
  var title=txt(q(".task-h h4"))||txt(q("summary h3"))||txt(q("h3"))||txt(q("h4"))||(q("figcaption b")?txt(q("figcaption b")):"")||txt(q("figcaption"))||"Ilustración";
  var tags=[].slice.call(el.querySelectorAll(".meta .code,.meta .tag,.rs .code,.rs .tag")).map(function(t){return "<span>"+t.textContent+"</span>";}).join("");
  var fig=q("svg.anim")||q(".shot-media svg")||q(".shot-media img")||(el.tagName==="FIGURE"?(q("svg")||q("img")):null);
  var spec=q(".spec"),steps=q("ol.steps"),rspec=null,rsteps=null;
  if(el.tagName==="DETAILS"){var rs=el.querySelectorAll(".rsec");rspec=rs[0]?rs[0].querySelector("ul"):null;rsteps=rs[2]?rs[2].querySelector("ol"):null;}
  var body="";
  if(spec)body+='<div class="spec">'+spec.innerHTML+'</div>';
  if(rspec)body+='<h3>Especificación</h3><ul>'+rspec.innerHTML+'</ul>';
  if(steps||rsteps)body+='<ol>'+(steps||rsteps).innerHTML+'</ol>';
  if(!body&&el.tagName==="FIGURE"){var cap=q("figcaption");if(cap)body='<p>'+cap.innerHTML+'</p>';}
  var figHTML="";if(fig){var cl=fig.cloneNode(true);cl.classList.remove("paused");figHTML=cl.outerHTML;}
  var list2=aulaVisible(),pos=list2.indexOf(el);
  var m=AULA.modal;if(!m){m=document.createElement("div");m.className="aula-modal";m.setAttribute("role","dialog");m.setAttribute("aria-modal","true");document.body.appendChild(m);AULA.modal=m;document.documentElement.style.overflow="hidden";}
  m.setAttribute("aria-label",title);
  m.innerHTML='<div class="aula-mh"><h2>'+title+'</h2><button type="button" class="aula-btn" data-a="qr">QR</button><button type="button" class="aula-btn" data-a="x">✕ Cerrar</button></div>'+
    (tags?'<div class="aula-mt">'+tags+'</div>':'')+
    '<div class="aula-mb'+(body?'':' solo')+'">'+(figHTML?'<div class="aula-fig'+(body?'':' grande')+'">'+figHTML+'</div>':'')+(body?'<div class="aula-txt">'+body+'</div>':'')+'</div>'+
    '<div class="aula-mf"><button type="button" class="aula-btn" data-a="p">← Anterior</button><span class="n">'+(pos+1)+' / '+list2.length+'</span><button type="button" class="aula-btn" data-a="n">Siguiente →</button></div>';
  m.querySelectorAll("[data-a]").forEach(function(b){b.addEventListener("click",function(){var a=b.getAttribute("data-a");if(a==="x")aulaClose();else if(a==="qr")aulaQR();else aulaStep(a==="n"?1:-1);});});
  paintIcons(m);m.querySelector('[data-a="n"]').focus();
}
function aulaClose(){if(AULA.modal){var el=AULA.items[AULA.idx];AULA.modal.remove();AULA.modal=null;document.documentElement.style.overflow="";if(el)el.scrollIntoView({block:"start"});}}
function aulaAnchorId(){
  if(AULA.modal){var el=AULA.items[AULA.idx];if(el&&el.id)return el.id;}
  var off=(parseInt(getComputedStyle(document.documentElement).getPropertyValue("--hh"))||64)+40,best="";
  [].slice.call(document.querySelectorAll("main h3.sub[id], main .practice[id], main details.reto[id]")).forEach(function(h){if(h.getBoundingClientRect().top-off<=0)best=h.id;});
  return best;
}
function aulaQR(){
  var old=document.querySelector(".aula-qr");if(old){old.remove();return;}
  var id=aulaAnchorId(),pg=aulaPage(),url=AULA_URL+(pg==="index.html"?"":pg)+(id?"#"+id:"");
  var w=document.createElement("div");w.className="aula-qr";w.setAttribute("role","dialog");w.setAttribute("aria-label","Código QR de esta sección");
  w.innerHTML='<div>'+AQR.svg(url)+'<p>'+url+'</p><button type="button" class="aula-btn prim">Cerrar</button></div>';
  w.addEventListener("click",function(e){if(e.target===w||e.target.closest("button"))w.remove();});
  document.body.appendChild(w);w.querySelector("button").focus();
}

initTheme();
renderPractices();
renderCanSat();
renderAsistente();
renderRetos();
renderWiki();
renderTcReal();
renderLyInterfaz();
renderIcoGrids();
renderManuals();
renderPhones();
renderShots();
foldSteps();
renderIllustrations();
renderKeyboards();
initTabs();
renderAnatomy();
renderClases();
renderSequence();
renderDiag();
renderGlossary();
initLightbox();
document.querySelectorAll(".task .task-h").forEach(function(h){if(!h.querySelector(".px")){var i=document.createElement("i");i.className="px task-ic";i.setAttribute("data-px","hotend");h.insertBefore(i,h.firstChild);}});
paintIcons();
setFavicon();
load();
bindProgress();
initNav();
initAnims();
initFilters();
initLinks();
initCopy();
initAula();
})();

/* Enlace a la portada «Cacharreo en el aula» (pablomoraga.github.io) */
(function(){function f(){if(document.getElementById('pm-portada'))return;var a=document.createElement('a');a.id='pm-portada';a.href='https://pablomoraga.github.io/';a.textContent='\u2190 Cacharreo en el aula';a.title='M\u00e1s recursos de Pablo Moraga';a.style.cssText='position:fixed;left:12px;bottom:12px;z-index:9999;background:#fff;color:#123b52;border:2px solid #123b52;border-radius:999px;padding:6px 12px;font:700 13px/1.2 system-ui,-apple-system,Segoe UI,sans-serif;text-decoration:none;box-shadow:3px 3px 0 #ffb627';var s=document.createElement('style');s.textContent='@media print{#pm-portada{display:none}}';document.head.appendChild(s);document.body.appendChild(a)}if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',f)}else{f()}})();
