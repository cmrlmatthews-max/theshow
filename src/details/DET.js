// Detail module: Comerica Park, Detroit Tigers (opened 2000). Units: feet. Fitted to the satellite sheet (rework pass).
// MEASURED FROM THE SHEET (home plate at origin, CF up; the sheet axis is ~150 deg bearing):
//  outfield wall corners: LF pole (-242,-242) r342; straight LF wall to (-76,-402) r409; chamfer to (-52,-413); CF wall flat at
//  z=-413 to (75,-413) r420 (CF 412); chamfer (99,-402); RCF corner (142,-359); step (148,-333) r364; straight RF wall to
//  (219,-260); RF pole (233,-233). Foul edge fits the generic curve; backstop 50 ft; lower deck rear (white curb) 85-90 ft out,
//  upper deck rear 140-145 ft, roof/facade edge ~170 ft out (behind home z=222); facade polygon traced all round (left edge
//  x=-386, right edge x=+380, LF corner (-378,-394), north edge z=-472, RF diagonal (204,-412)-(266,-315), RF corner (377,-286));
//  batter's eye x -79..72 depth 26 flush behind the wall; rectangular CF fountain basin x -79..72, z -472..-439;
//  two LF bullpens behind the LF wall (t 0.30-0.88 along it, ~28 ft deep) with a block between them; LF mast near (-203,-476);
//  Ferris wheel (286,-330) behind the RF stands; carousel (321,148) behind first base; RF seat depth ~85 ft.
// FROM TEXT (Wikipedia, MLB.com): posted distances LF 342, LCF 370, CF 412, RCF 365, RF 330; walls 7 ft (taller RF corner);
//  open-air, three levels; brick exterior; fountain behind CF; Ferris wheel and carousel.
// LEVEL 4 (photos 1-8 in refs/DET, sheet strips unwrapped along the foul-edge normals):
//  SEATING (sheet): lower deck rear (cross-aisle arc) 98 ft out behind home, ~108-114 on the 1B side, ~104 toward LF; upper rows
//  run to ~148-158 ft where the dark roof band starts; 1B upper deck sits ~13 ft lower (text, andrewclem.com); upper deck ~50 ft deep.
//  FACADE (photos 2,3): low tan stone/brick arcade (~52 ft, 3 tiers of round-headed windows) with the steel canopy on open columns
//  above it; green hip-roofed brick gate towers; canopy is a flat blue-grey steel roof; outfield mass ~38 ft.
//  LIGHTS (photos 5,6): groups of three lamp banks on ~36 ft poles with a cross tube on the roof edge; RF lattice tower outside.
//  BOARDS (photos 4,7,8 + sheet): main board centre/orientation from the sheet (steel band (-306,-384)..(-202,-477), face to home);
//  size from the 2024 text (185x67 ft main, 96x35 ft lower; the sheet's 140 ft band is the older board); two flanking lattice towers
//  (~150 ft) with stacked lamp panels, truss behind, catwalks; ribbon boards ~75x3.5 ft on the upper fascia; yellow in-play pole.
//  HEIGHTS: wall 7/12 ft (text) is the scale for photo 7 (board face ~ 9 wall heights tall); facade top and canopy from deck table
//  (lower top ~40, upper front ~57, upper top ~93 behind home); shadow ratio ~0.45 assumed (sun az ~195 deg, high), only used as a
//  sanity check (facade shadows 15-35 ft wide on lower roofs fit 50-90 ft).
// LEVEL 5 (surroundings and materials; wide sheet wide.png rotated to model axes with sheet_wide.py, home plate and 2B located on the infield):
//  SURROUNDINGS traced from the sheet (centre lines, footprints and lots read off 1:1 crops and checked by drawing the traced data over the
//  sheet): the four streets round the park block (W street beside Ford Field, N street, E street along the gates, S street), Woodward Avenue
//  (7 lanes, rows of trees on both sidewalks, lamps), the Grand Circus boulevards with oval medians and the two round parks with fountains,
//  the east cross streets, the people-mover guideway (elevated, one track), ground-level rail south-east, Ford Field and its annexes (brick
//  base, white membrane roof, bus lot, ring road, ramps), the Fox Theatre block across Woodward (theatre, offices, mid-rise, 6 volumes),
//  the dark glass tower behind centre field and the downtown towers to the north (~120 buildings, 20 beyond the 1,500 ft ring as skyline),
//  the parking decks south of the park, the Little Caesars-type oval arena, townhouse rows south of the freeway, surface lots with stall
//  stripes, plazas (brick pavers along the gates) and ~350 trees. The I-75 (Fisher) freeway south of the park is a real 16 ft deep trench:
//  the ground disc and the map ground have a hole, retaining walls with copings, fenced edges, a dashed 12-lane floor, one-way service drives
//  at street level on both sides, and three beam bridges (west street, the street south of the park, Woodward). The generic concrete apron is
//  hidden and replaced by the traced concourse inside the facade and by sidewalk/plaza areas. Views: district re-aimed from the south-west,
//  gate moved to the street between the two decks, street = Woodward Avenue at eye height.
//  HEIGHTS of surroundings: shadow ratio calibrated on the park (south facade ~100 ft high casts ~43 ft, ratio ~0.43, sun elevation ~66 deg, shadows
//  fall toward +z in the sheet); the two tall towers north of the park (shadows ~140 ft) come out at ~320 ft, the Fox office tower (~120 ft shadow)
//  ~280 ft; mid-rise from storeys counted on the shaded south faces (12 ft per floor); decks 4-5 levels; row houses 2.5 storeys.
//  MATERIALS: facade arcade = ashlar stone, trim = precast, gate towers = brick with green standing-seam hip roofs, canopy = standing-seam
//  metal roof (made 3 ft thick against light leaks), light towers, boards, trusses, arches = painted steel, boards' windows = dark glass,
//  fountain basin = stone, water = library water, bullpen turf = grass; seats keep the seat-row texture.
// LEVEL 6: Ford Field roof stepped in four tiers (lighter roof colour); extra generic infill (row houses south-west, downtown south-east of
//  Woodward) on bare ground; styles from level 5 kept; lamp faces already use the lamp kind. Still estimated: infill lots, Ford Field roof profile.
// STILL ESTIMATED: heights of all surrounding buildings (storeys from shaded faces, no true scale), building colours and materials by type, roof
//  shapes (all flat except the row houses), the exact edge lines of the trench and the lane count, tram tracks in Woodward (left out), tree
//  positions (random inside the traced parks), lamp rows, the far skyline beyond 1,500 ft, the rim of the Ford Field roof (one bowl volume).
//  STILL ESTIMATED (level 4): all heights above (no true scale in photos), deck seat layout detail, RF light tower and RCF board (text only),
//  gate/tower positions and bay rhythm, Ferris wheel and carousel sizes, bullpen details, flagpole heights. Not built (rules):
//  tiger sculptures, logos, sponsor names, board script.
const D2R = Math.PI / 180;
// ---- surroundings data (model feet; traced from the wide satellite sheet; heights estimated, see the top comment)
const SUR = {
 roads: [
  [[[-285,-1500],[-330,-1000],[-370,-750],[-395,-500],[-420,-375],[-455,0],[-490,215]],46,{}],
  [[[-380,-545],[0,-530],[400,-512],[497,-505]],40,{}],
  [[[497,-482],[760,-470]],40,{}],
  [[[497,-505],[498,-200],[480,0],[468,150],[455,290]],40,{}],
  [[[-720,205],[-520,215],[-300,240],[0,268],[300,292],[455,290],[760,300]],44,{}],
  [[[497,-205],[780,-205]],40,{}],
  [[[8,290],[2,520],[-10,588]],34,{}],
  [[[-490,215],[-515,380],[-542,566]],46,{}],
  [[[-19,790],[-30,822]],34,{}],
  [[[-30,820],[-38,1000],[-45,1400],[-50,1500]],34,{}],
  [[[-551,772],[-575,830],[-590,1000],[-630,1200],[-650,1300]],34,{}],
  [[[1010,-1100],[985,-900],[940,-700],[912,-500],[880,-250],[855,0],[830,300],[805,520]],104,{"lanes":7}],
  [[[805,520],[795,640]],104,{"lanes":7}],
  [[[772,848],[745,1000],[700,1300],[650,1500]],104,{"lanes":7}],
  [[[910,-180],[1400,-170]],36,{}],
  [[[1400,-500],[1385,500]],36,{}],
  [[[910,70],[1385,80]],34,{}],
  [[[790,345],[1385,350]],34,{}],
  [[[500,95],[800,100]],34,{}],
  [[[-95,-1095],[120,-1005],[300,-900],[500,-760]],80,{"lanes":6}],
  [[[-500,-1095],[-95,-1095]],40,{}],
  [[[500,-760],[640,-700],[790,-700]],60,{}],
  [[[-300,-1210],[500,-1200]],40,{}],
  [[[-540,-540],[-380,-545]],36,{}],
  [[[-500,-890],[-330,-1000]],30,{}],
  [[[40,-1500],[30,-1100]],40,{}],
  [[[300,-1500],[560,-1260],[650,-1100]],36,{}],
  [[[890,-760],[1300,-780]],36,{}],
  [[[1320,-780],[1260,-520]],40,{}],
  [[[-1400,440],[-1000,493],[-500,555],[0,572],[500,592],[800,617],[1000,652],[1600,692]],36,{"lanes":2,"oneWay":true}],
  [[[-1400,664],[-1000,717],[-500,779],[0,796],[500,816],[800,841],[1000,876],[1600,916]],34,{"lanes":2,"oneWay":true}],
  [[[-500,965],[-50,960]],30,{}],
  [[[0,1015],[500,1018],[760,1030]],30,{}],
  [[[-500,1395],[500,1405]],30,{}],
  [[[-1100,770],[-800,775],[-600,790]],30,{}],
  [[[-1500,735],[-1200,712],[-800,708],[-600,740]],30,{}],
  [[[-1265,-520],[-1300,-350],[-1350,-100],[-1330,50],[-1270,150],[-1100,280],[-900,320],[-700,290],[-540,215]],34,{}],
  [[[-1500,0],[-1380,80],[-1250,175],[-1100,290],[-960,400],[-800,520]],66,{"lanes":5}],
  [[[-1500,170],[-1400,190],[-1320,260],[-1275,380],[-1268,440],[-1290,520]],30,{}],
  [[[-700,-1210],[-690,-900],[-705,-715]],30,{}],
  [[[-1210,-1000],[-1230,-700],[-1260,-520]],30,{}],
  [[[-1000,-1390],[-600,-1570],[-250,-1790],[-80,-1900]],70,{"lanes":5}],
 ],
 blds: [
  [[[-1290,-700],[-440,-700],[-440,-30],[-500,0],[-1180,0],[-1290,-60]],62,{"mat":"precast","color":"#cfc7b4","roofMat":"membrane","roofColor":"#e8e6de","base":{"mat":"brick","height":22,"color":"#9a6a52"}}],
  [[[-1190,-690],[-630,-690],[-630,-10],[-1190,-10]],124,{"mat":"precast","color":"#d4cdbb","roofMat":"membrane","roofColor":"#eceae2","base":{"mat":"brick","height":26,"color":"#936c57"}}],
  [[[-1170,-40],[-1050,-40],[-1050,60],[-1170,60]],40,{"mat":"precast","color":"#c8bfa8"}],
  [[[-760,-40],[-640,-40],[-640,50],[-760,50]],40,{"mat":"precast","color":"#c8bfa8"}],
  [[[-640,-30],[-520,-30],[-520,40],[-640,40]],36,{"mat":"precast","color":"#c8bfa8"}],
  [[[-1220,-820],[-980,-820],[-980,-700],[-1220,-700]],66,{"mat":"precast","color":"#cbc3ae"}],
  [[[-980,-800],[-760,-800],[-760,-700],[-980,-700]],56,{"mat":"precast","color":"#c0b6a0"}],
  [[[-760,-780],[-500,-780],[-500,-660],[-760,-660]],92,{"mat":"windows","color":"#8a9aa4"}],
  [[[-680,-880],[-505,-880],[-505,-740],[-680,-740]],74,{"mat":"precast","color":"#cfc8b5"}],
  [[[-850,-900],[-720,-900],[-720,-800],[-850,-800]],60,{"mat":"precast","color":"#cfc8b5"}],
  [[[-1105,-920],[-985,-920],[-985,-810],[-1105,-810]],68,{"mat":"precast","color":"#d2cbb8"}],
  [[[-900,-1160],[-700,-1160],[-700,-930],[-900,-930]],82,{"mat":"brick","color":"#7a5a48","roofColor":"#6e675c"}],
  [[[-1060,-1060],[-960,-1060],[-960,-950],[-1060,-950]],30,{"mat":"stucco","color":"#b9ad94"}],
  [[[-1500,-980],[-1310,-980],[-1310,-800],[-1500,-800]],150,{"mat":"windows","color":"#7b8b95"}],
  [[[-1500,-730],[-1285,-730],[-1285,-500],[-1500,-500]],52,{"mat":"concrete","color":"#a8a396"}],
  [[[-1500,-560],[-1330,-560],[-1330,-380],[-1500,-380]],40,{"mat":"concrete","color":"#b0aa9b"}],
  [[[-350,-890],[-215,-890],[-215,-580],[-350,-580]],70,{"mat":"precast","color":"#b0a58e","roofColor":"#9d988b"}],
  [[[-240,-860],[-95,-860],[-95,-545],[-240,-545]],84,{"mat":"precast","color":"#a9a08b","roofColor":"#9d988b"}],
  [[[-95,-700],[45,-700],[45,-545],[-95,-545]],22,{"mat":"stucco","color":"#bdb29a"}],
  [[[-60,-945],[130,-945],[130,-740],[-60,-740]],205,{"mat":"windows","color":"#58666e"}],
  [[[150,-810],[280,-810],[280,-680],[150,-680]],135,{"mat":"windows","color":"#9fa8a4","roofColor":"#cfc8b0"}],
  [[[-20,-740],[120,-740],[120,-680],[-20,-680]],26,{"mat":"stucco","color":"#a99d85"}],
  [[[-455,138],[-250,138],[-205,140],[-196,148],[-124,206],[-100,224],[-455,224]],40,{"mat":"precast","color":"#b7ad96","roofColor":"#a8a498"}],
  [[[-495,225],[-158,225],[-158,500],[-495,500]],54,{"mat":"precast","color":"#b4ab97","roofColor":"#a8a698"}],
  [[[50,337],[400,337],[400,548],[50,548]],54,{"mat":"precast","color":"#b4ab97","roofColor":"#a8a698"}],
  [[[505,495],[715,495],[715,592],[505,592]],46,{"mat":"brick","color":"#6c5444","roofColor":"#4e4a44"}],
  [[[640,-420],[750,-420],[750,-352],[640,-352]],34,{"mat":"stucco","color":"#cfc9b8","roofColor":"#d9d6cc"}],
  [[[752,-445],[845,-445],[845,-335],[752,-335]],60,{"mat":"brick","color":"#4f4a44","roofColor":"#4a4640"}],
  [[[950,-440],[1015,-440],[1015,-330],[950,-330]],190,{"mat":"windows","color":"#b7ab92","roofColor":"#bdb7a6"}],
  [[[955,-335],[1175,-335],[1175,-200],[955,-200]],168,{"mat":"windows","color":"#a99f88","roofColor":"#d2cdbe"}],
  [[[925,-175],[1035,-175],[1035,-60],[925,-60]],70,{"mat":"brick","color":"#6c7f78","roofColor":"#4a4640"}],
  [[[1030,-150],[1205,-150],[1205,-50],[1030,-50]],62,{"mat":"brick","color":"#b88b62","roofColor":"#d0a47a"}],
  [[[920,-60],[1255,-60],[1255,45],[920,45]],136,{"mat":"windows","color":"#b9b3a2","roofColor":"#d8d6cc"}],
  [[[1260,-420],[1350,-420],[1350,-300],[1260,-300]],92,{"mat":"windows","color":"#9aa3a0","roofColor":"#bbb9b0"}],
  [[[1300,-310],[1365,-310],[1365,-200],[1300,-200]],120,{"mat":"windows","color":"#7f93a0","roofColor":"#b0aea4"}],
  [[[1045,-420],[1230,-420],[1230,-260],[1045,-260]],70,{"mat":"brick","color":"#4a433c"}],
  [[[1205,-440],[1290,-440],[1290,-260],[1205,-260]],40,{"mat":"brick","color":"#8a7c68"}],
  [[[1200,-140],[1310,-140],[1310,-70],[1200,-70]],58,{"mat":"brick","color":"#4f4a44","roofColor":"#4a4640"}],
  [[[1245,-60],[1290,-60],[1290,0],[1245,0]],82,{"mat":"windows","color":"#5f8f90"}],
  [[[1255,-60],[1310,-60],[1310,45],[1255,45]],90,{"mat":"windows","color":"#46474a"}],
  [[[880,90],[1025,90],[1025,305],[880,305]],96,{"mat":"windows","color":"#4b4a46","roofColor":"#4a4640"}],
  [[[1000,100],[1225,100],[1225,300],[1000,300]],84,{"mat":"brick","color":"#6b645a","roofColor":"#8b8d88"}],
  [[[1105,58],[1225,58],[1225,100],[1105,100]],70,{"mat":"brick","color":"#6a5e50"}],
  [[[885,310],[1130,310],[1130,420],[885,420]],66,{"mat":"precast","color":"#c9c2ae","roofColor":"#ccc7b8"}],
  [[[1085,330],[1170,330],[1170,400],[1085,400]],46,{"mat":"windows","color":"#b0aa98"}],
  [[[1250,330],[1360,330],[1360,410],[1250,410]],74,{"mat":"windows","color":"#aaa395"}],
  [[[1270,205],[1330,205],[1330,285],[1270,285]],36,{"mat":"stucco","color":"#b6ae9c"}],
  [[[1295,105],[1330,105],[1330,175],[1295,175]],58,{"mat":"brick","color":"#8d8479"}],
  [[[1310,300],[1360,300],[1360,380],[1310,380]],90,{"mat":"windows","color":"#6e7578"}],
  [[[905,395],[1000,395],[1000,470],[905,470]],36,{"mat":"brick","color":"#a08f78"}],
  [[[1090,430],[1180,430],[1180,500],[1090,500]],28,{"mat":"stucco","color":"#b9b2a2"}],
  [[[-310,-1030],[-215,-1030],[-215,-920],[-310,-920]],28,{"mat":"stucco","color":"#b3a68c"}],
  [[[-310,-1010],[-260,-1010],[-260,-950],[-310,-950]],36,{"mat":"stucco","color":"#c4b79c"}],
  [[[-500,-1480],[-420,-1480],[-420,-1360],[-500,-1360]],86,{"mat":"windows","color":"#b0a893"}],
  [[[-475,-1380],[-330,-1380],[-330,-1300],[-475,-1300]],60,{"mat":"brick","color":"#a2917a"}],
  [[[-440,-1270],[-295,-1270],[-295,-1210],[-440,-1210]],74,{"mat":"precast","color":"#b4aa95"}],
  [[[-290,-1300],[-250,-1300],[-250,-1250],[-290,-1250]],50,{"mat":"stucco","color":"#a99d85"}],
  [[[-110,-1355],[5,-1355],[5,-1240],[-110,-1240]],46,{"mat":"stucco","color":"#c6bda8","roofColor":"#d9d6cc"}],
  [[[-100,-1330],[-40,-1330],[-40,-1280],[-100,-1280]],70,{"mat":"brick","color":"#a08672"}],
  [[[-65,-1235],[-10,-1235],[-10,-1170],[-65,-1170]],66,{"mat":"brick","color":"#9d7f6a"}],
  [[[-100,-1470],[0,-1470],[0,-1380],[-100,-1380]],40,{"mat":"stucco","color":"#b6ac96"}],
  [[[150,-1230],[250,-1230],[250,-1130],[150,-1130]],34,{"mat":"stucco","color":"#b9ae98"}],
  [[[240,-1140],[330,-1140],[330,-1100],[240,-1100]],30,{"mat":"stucco","color":"#b0a690"}],
  [[[640,-1240],[750,-1240],[750,-1160],[640,-1160]],142,{"mat":"windows","color":"#b4aea0","roofColor":"#d3cfc2"}],
  [[[740,-1310],[830,-1310],[830,-1170],[740,-1170]],164,{"mat":"windows","color":"#c0b9a6","roofColor":"#d8d4c8"}],
  [[[835,-1250],[940,-1250],[940,-1080],[835,-1080]],310,{"mat":"windows","color":"#3f4d57"}],
  [[[655,-1160],[800,-1160],[800,-1050],[655,-1050]],132,{"mat":"windows","color":"#4a5560"}],
  [[[840,-1030],[930,-1030],[930,-880],[840,-880]],330,{"mat":"windows","color":"#3a4a56"}],
  [[[730,-1020],[835,-1020],[835,-880],[730,-880]],100,{"mat":"windows","color":"#4f5961"}],
  [[[1040,-1090],[1200,-1090],[1200,-900],[1040,-900]],300,{"mat":"windows","color":"#c3bfb1","roofColor":"#d9d6c9"}],
  [[[520,-980],[690,-980],[690,-800],[520,-800]],112,{"mat":"windows","color":"#52575a"}],
  [[[560,-910],[700,-910],[700,-800],[560,-800]],70,{"mat":"brick","color":"#6e695f"}],
  [[[1320,-930],[1420,-930],[1420,-720],[1320,-720]],140,{"mat":"windows","color":"#cdc7b5","roofColor":"#d8d6cc"}],
  [[[1415,-800],[1500,-800],[1500,-710],[1415,-710]],110,{"mat":"windows","color":"#b8b3a2"}],
  [[[1000,-1210],[1090,-1210],[1090,-1100],[1000,-1100]],66,{"mat":"brick","color":"#7d6f60"}],
  [[[-670,-1125],[-450,-1125],[-450,-900],[-670,-900]],66,{"mat":"precast","color":"#cdc7b6","roofColor":"#d8d4c8"}],
  [[[-280,-1250],[-180,-1250],[-180,-1125],[-280,-1125]],110,{"mat":"brick","color":"#a08f78"}],
  [[[241,-1496],[528,-1247],[429,-1134],[142,-1383]],96,{"mat":"precast","color":"#a9a090","roofColor":"#8f8d85"}],
  [[[99,-1366],[217,-1273],[171,-1214],[53,-1307]],86,{"mat":"windows","color":"#4a5560"}],
  [[[205,-1276],[359,-1147],[319,-1100],[165,-1229]],100,{"mat":"windows","color":"#b9b3a4","roofColor":"#d6d3c8"}],
  [[[355,-1253],[485,-1143],[449,-1101],[319,-1211]],70,{"mat":"windows","color":"#4a5058"}],
  [[[510,-1500],[650,-1500],[650,-1310],[510,-1310]],170,{"mat":"windows","color":"#4f5d66"}],
  [[[0,1040],[65,1040],[65,1170],[0,1170]],30,{"mat":"brick","roof":"gable","roofColor":"#5b4a42","roofMat":"tile"}],
  [[[110,1040],[190,1040],[190,1100],[110,1100]],30,{"mat":"brick","roof":"gable","roofColor":"#5b4a42","roofMat":"tile"}],
  [[[105,1135],[180,1135],[180,1185],[105,1185]],30,{"mat":"brick","roof":"gable","roofColor":"#5b4a42","roofMat":"tile"}],
  [[[335,1060],[490,1060],[490,1140],[335,1140]],30,{"mat":"brick","roof":"gable","roofColor":"#5b4a42","roofMat":"tile"}],
  [[[315,1150],[475,1150],[475,1200],[315,1200]],30,{"mat":"brick","roof":"gable","roofColor":"#5b4a42","roofMat":"tile"}],
  [[[0,1220],[55,1220],[55,1360],[0,1360]],30,{"mat":"brick","roof":"gable","roofColor":"#5b4a42","roofMat":"tile"}],
  [[[100,1230],[250,1230],[250,1290],[100,1290]],30,{"mat":"brick","roof":"gable","roofColor":"#5b4a42","roofMat":"tile"}],
  [[[105,1310],[235,1310],[235,1370],[105,1370]],30,{"mat":"brick","roof":"gable","roofColor":"#5b4a42","roofMat":"tile"}],
  [[[310,1220],[360,1220],[360,1370],[310,1370]],30,{"mat":"brick","roof":"gable","roofColor":"#5b4a42","roofMat":"tile"}],
  [[[365,1245],[485,1245],[485,1305],[365,1305]],30,{"mat":"brick","roof":"gable","roofColor":"#5b4a42","roofMat":"tile"}],
  [[[360,1320],[480,1320],[480,1390],[360,1390]],30,{"mat":"brick","roof":"gable","roofColor":"#5b4a42","roofMat":"tile"}],
  [[[-260,840],[-205,840],[-205,940],[-260,940]],30,{"mat":"brick","roof":"gable","roofColor":"#5b4a42","roofMat":"tile"}],
  [[[-330,1035],[-285,1035],[-285,1140],[-330,1140]],30,{"mat":"brick","roof":"gable","roofColor":"#5b4a42","roofMat":"tile"}],
  [[[-250,1270],[-210,1270],[-210,1340],[-250,1340]],30,{"mat":"brick","roof":"gable","roofColor":"#5b4a42","roofMat":"tile"}],
  [[[-200,1200],[-80,1200],[-80,1370],[-200,1370]],30,{"mat":"brick","roof":"gable","roofColor":"#5b4a42","roofMat":"tile"}],
  [[[570,1080],[640,1080],[640,1250],[570,1250]],30,{"mat":"brick","roof":"gable","roofColor":"#5b4a42","roofMat":"tile"}],
  [[[560,1270],[630,1270],[630,1400],[560,1400]],30,{"mat":"brick","roof":"gable","roofColor":"#5b4a42","roofMat":"tile"}],
  [[[520,830],[545,830],[545,980],[520,980]],30,{"mat":"brick","roof":"gable","roofColor":"#5b4a42","roofMat":"tile"}],
  [[[260,815],[490,815],[490,995],[260,995]],46,{"mat":"brick","color":"#5e5a52","roofColor":"#6b6962"}],
  [[[15,820],[90,820],[90,920],[15,920]],16,{"mat":"stucco","color":"#b5a98f"}],
  [[[-595,975],[-500,975],[-500,1140],[-595,1140]],64,{"mat":"precast","color":"#d6d1c4","roofColor":"#e0ddd2"}],
  [[[1350,880],[1500,880],[1500,1070],[1350,1070]],58,{"mat":"precast","color":"#c9c2b0","roofColor":"#d6d3c8"}],
  [[[500,1100],[540,1100],[540,1160],[500,1160]],40,{"mat":"brick","color":"#8b6e5d"}],
  [[[1252,1420],[1246,1489],[1229,1555],[1201,1613],[1165,1662],[1121,1699],[1072,1722],[1020,1730],[968,1722],[919,1699],[875,1662],[839,1613],[811,1555],[794,1489],[788,1420],[794,1351],[811,1285],[839,1227],[875,1178],[919,1141],[968,1118],[1020,1110],[1072,1118],[1121,1141],[1165,1178],[1201,1227],[1229,1285],[1246,1351]],56,{"mat":"precast","color":"#b9b2a2","roofColor":"#a3a094"}],
  [[[1225,1420],[1220,1483],[1205,1544],[1180,1598],[1148,1643],[1109,1677],[1066,1698],[1020,1705],[974,1698],[931,1677],[892,1643],[860,1598],[835,1544],[820,1483],[815,1420],[820,1357],[835,1296],[860,1242],[892,1197],[931,1163],[974,1142],[1020,1135],[1066,1142],[1109,1163],[1148,1197],[1180,1242],[1205,1296],[1220,1357]],104,{"mat":"metalRoof","color":"#9aa3a6","roofColor":"#a9afae","roofMat":"metalRoof"}],
  [[[850,1098],[1260,1098],[1260,1160],[850,1160]],46,{"mat":"windows","color":"#9ca5a6"}],
  [[[-188,-2004],[-104,-2004],[-104,-1878],[-188,-1878]],300,{"mat":"windows","color":"#46535c"}],
  [[[-496,-1927],[-314,-1927],[-314,-1794],[-496,-1794]],100,{"mat":"windows","color":"#5a5d5c"}],
  [[[-846,-2060],[-608,-2060],[-608,-1850],[-846,-1850]],92,{"mat":"brick","color":"#6e675c"}],
  [[[-846,-1800],[-622,-1800],[-622,-1612],[-846,-1612]],90,{"mat":"brick","color":"#7a6d5e"}],
  [[[-216,-1752],[-48,-1752],[-48,-1528],[-216,-1528]],150,{"mat":"windows","color":"#4d5a63"}],
  [[[50,-1808],[160,-1808],[160,-1584],[50,-1584]],160,{"mat":"windows","color":"#b4b0a2","roofColor":"#d3d0c4"}],
  [[[134,-1766],[288,-1766],[288,-1626],[134,-1626]],112,{"mat":"windows","color":"#8a8f8c"}],
  [[[204,-1612],[344,-1612],[344,-1472],[204,-1472]],108,{"mat":"windows","color":"#b7b2a4"}],
  [[[106,-1556],[232,-1556],[232,-1416],[106,-1416]],90,{"mat":"windows","color":"#5a625f"}],
  [[[-1000,-2200],[-552,-2200],[-552,-2074],[-1000,-2074]],60,{"mat":"precast","color":"#bcb4a0"}],
  [[[-1000,-2130],[-900,-2130],[-900,-1990],[-1000,-1990]],120,{"mat":"windows","color":"#7e8a92"}],
 ],
 areas: [
  [[[-143,285],[-37,285],[-37,510],[-143,510]],"parking",{}],
  [[[-750,262],[-545,262],[-545,465],[-750,465]],"parking",{}],
  [[[388,-438],[476,-438],[476,284],[388,284]],"plaza",{"color":"#c9a98f"}],
  [[[-440,-548],[-380,-548],[-385,-470],[-440,-470]],"plaza",{"color":"#c9a98f"}],
  [[[100,300],[300,300],[300,337],[100,337]],"plaza",{"color":"#c9a98f"}],
  [[[510,-450],[790,-450],[790,-212],[510,-212]],"parking",{}],
  [[[512,-172],[775,-172],[775,60],[512,60]],"parking",{}],
  [[[512,106],[770,106],[770,268],[512,268]],"parking",{}],
  [[[505,310],[750,310],[750,480],[505,480]],"parking",{}],
  [[[105,-750],[480,-750],[480,-528],[105,-528]],"parking",{}],
  [[[-500,-1500],[-480,-1500],[-480,-1380],[-500,-1380]],"parking",{}],
  [[[-500,-1510],[-320,-1510],[-330,-1230],[-500,-1230]],"parking",{}],
  [[[-1060,-1400],[-640,-1400],[-640,-1215],[-1060,-1215]],"parking",{}],
  [[[-340,-1130],[-200,-1130],[-200,-960],[-340,-960]],"plaza",{}],
  [[[330,-1220],[480,-1220],[480,-1120],[330,-1120]],"parking",{}],
  [[[180,-1460],[420,-1460],[420,-1330],[180,-1330]],"parking",{}],
  [[[520,-1260],[620,-1260],[620,-1180],[520,-1180]],"parking",{}],
  [[[-515,-1090],[-420,-1090],[-420,-930],[-515,-930]],"lawn",{}],
  [[[-325,-1030],[-200,-1020],[-190,-925],[-325,-930]],"plaza",{"color":"#b95a44"}],
  [[[110,-1045],[240,-995],[140,-925],[60,-960]],"lawn",{}],
  [[[260,-870],[420,-760],[400,-740],[240,-850]],"lawn",{}],
  [[[-268,-1500],[-135,-1500],[-135,-1310],[-268,-1310]],"parking",{}],
  [[[-500,806],[-255,806],[-255,942],[-500,942]],"lawn",{}],
  [[[-205,806],[-55,806],[-55,950],[-205,950]],"lawn",{}],
  [[[-520,1160],[-480,1150],[-200,1180],[-250,1370],[-500,1380]],"lawn",{"color":"#6f8a50"}],
  [[[-500,1010],[-340,1010],[-340,1150],[-500,1150]],"parking",{}],
  [[[-210,1020],[-60,1020],[-60,1140],[-210,1140]],"parking",{}],
  [[[570,840],[650,840],[650,1010],[570,1010]],"parking",{}],
  [[[910,860],[1330,850],[1330,1050],[950,1050],[900,1020]],"gravel",{}],
  [[[-820,795],[-640,790],[-640,1020],[-820,1020]],"parking",{}],
  [[[-835,800],[-835,1100],[-640,1160],[-640,1040]],"lawn",{}],
  [[[-1175,70],[-1100,35],[-800,30],[-720,60],[-700,120],[-740,200],[-860,250],[-1000,245],[-1110,215]],"parking",{}],
  [[[-850,262],[-545,262],[-545,440],[-850,440]],"parking",{}],
  [[[-1500,160],[-1400,200],[-1330,290],[-1290,440],[-1500,440]],"lawn",{}],
  [[[-1230,300],[-1000,420],[-800,540],[-760,560],[-1000,500],[-1250,360]],"lawn",{}],
  [[[-1100,-1000],[-1100,-950],[-1000,-950],[-1000,-1000]],"gravel",{}],
  [[[-1140,-1160],[-1030,-1160],[-1030,-970],[-1140,-970]],"gravel",{}],
 ],
 trench: {c:[[-1400,553],[-1000,606],[-500,668],[0,685],[500,705],[800,730],[1000,765],[1600,805]], hw:82, depth:16, bridges:[[[-542,-550],66],[[-12,-18],58],[[792,772],124]]},
 rails: [[[[870,1062],[1500,1072]],{"tracks":2}]],
 mover: [[640,-1470],[640,-1300],[625,-1170],[640,-1040],[690,-940],[760,-890],[850,-880],[1000,-880],[1140,-850],[1270,-780],[1380,-715],[1500,-680]],
 treeRand: [[[[590,-770],[900,-770],[900,-515],[590,-515]],70],[[[1010,-790],[1340,-790],[1340,-520],[1010,-520]],60],[[[-1300,-40],[-1220,-40],[-1220,60],[-1300,60]],14],[[[-1200,0],[-1060,0],[-1060,100],[-1200,100]],18],[[[-730,40],[-620,40],[-620,150],[-730,150]],14],[[[-1500,170],[-1300,300],[-1290,440],[-1500,440]],22],[[[-460,1165],[-220,1165],[-220,1370],[-460,1370]],50],[[[-520,-1090],[-420,-1090],[-420,-930],[-520,-930]],8]],
 treeRows: [[[[-436,-505],[-480,-100],[-505,150]],30,22],[[[-1270,40],[-1000,260],[-560,230]],34,0],[[[420,300],[700,302]],32,24],[[[100,296],[300,298]],30,0],[[[508,-470],[508,60]],36,0],[[[912,-500],[880,-250],[855,0],[830,300]],38,58],[[[912,-500],[880,-250],[855,0],[830,300]],38,-58],[[[-45,830],[-45,1390]],40,0],[[[-1400,540],[-1000,600]],40,-40]],
 lampRows: [[[[-420,-480],[-452,-100],[-488,200]],80],[[[-370,-536],[0,-522],[420,-507]],90],[[[500,-440],[490,-100],[470,250]],90],[[[-300,-1100],[-100,-1095]],100],[[[880,-480],[860,0],[830,300]],110]],
};


export default {
  config() {
    return {
      wall: [
        { deg: -45, r: 342, h: 7 }, { deg: -10.7, r: 409, h: 7 }, { deg: -7.2, r: 416, h: 7 }, { deg: 0, r: 412, h: 7 },
        { deg: 10.3, r: 420, h: 7 }, { deg: 13.8, r: 414, h: 7 }, { deg: 21.6, r: 386, h: 7 }, { deg: 24, r: 364, h: 7 },
        { deg: 40.1, r: 340, h: 7 }, { deg: 40.15, r: 340, h: 12 }, { deg: 45, r: 330, h: 12 },
      ],
      foulScale: 1,
      backstop: 50,
      // bowl measured in foul-normal strips of the sheet (see the top comment); t 0 = RF pole, 0.5 = behind home, 1 = LF pole
      lower: { depth: [[0, 100], [0.12, 108], [0.3, 114], [0.44, 108], [0.5, 106], [0.62, 106], [0.76, 108], [0.9, 104], [1, 96]], slope: 0.32, extent: [0, 1] },
      hasUpper: true,
      // upper deck: ~50 ft deep behind the lower rear; the 1B side sits ~14 ft lower (one suite level), text: andrewclem.com
      upper: { overhang: 8, rise: [[0, 9], [0.3, 9], [0.46, 22], [1, 22]], depth: [[0, 52], [0.15, 48], [0.3, 46], [0.5, 50], [0.7, 48], [0.85, 50], [1, 50]], slope: 0.72, extent: [0.02, 0.98] },
      outfield: { depth: 60, slope: 0.42, spans: [[-45, -31.9, 55, 0.4], [13.8, 45, 85, 0.42]], eye: [-10.7, 10.3], eyeHeight: 40, eyeDepth: 26 },
      skip: { canopy: true, lights: true, scoreboard: true },
      colors: { seat: '#2d4268', facade: '#b49a78', wall: '#27382f', cream: '#e4d8b8' },
    };
  },

  build(ctx) {
    const { THREE, G, M, MAT, tools, paths, dims, parts, C, views } = ctx;
    const { sweepSolid, textTexture, wallH, clamp, normalsFor } = tools;
    const { bPts, bN } = paths;
    const spec = ctx.spec;
    const low = ctx.lod === 'low';
    const N1 = bPts.length - 1;
    const lam = ctx.lam;
    const lampM = ctx.mat('lamp', '#f1ead0'), boardM = new THREE.MeshBasicMaterial({ color: '#1d2a26' });
    // level 5 materials: library kinds tinted with the module's muted colours (photos 1-8)
    const mt = ctx.mat;
    const creamL = mt('precast', '#e0d6b6'), penM = mt('concrete', '#cdbf9c'), dirtM = lam(C.dirt), basinM = mt('stone', '#c8c0a4'), waterM = mt('water', '#79a2ac'), jetM = lam('#e8f0ec'), carM = lam('#d8cfae');
    const dark = mt('steel', '#3d3a36'), steel = mt('steel', '#7d8083'), brick = mt('brick', '#8e5640'), brickDk = mt('brick', '#6f4332'), cream = mt('precast', '#e4d8b8');
    const glass = mt('glass', '#33424a'), green = mt('metalRoof', '#5f7a68');
    // facade materials for the arcade: tan stone with cream precast trim (photos 2, 3)
    const Mf = M.slice(); Mf[MAT.FACADE] = mt('stone', '#b49a78'); Mf[MAT.CREAM] = mt('precast', '#e4d8b8'); Mf[MAT.SHADE] = mt('concrete', '#6e6558');
    const tmp = new THREE.Object3D();
    const mat4 = (x, y, z, sx, sy, sz, ry = 0, rx = 0) => { tmp.position.set(x, y, z); tmp.rotation.set(rx, ry, 0, 'YXZ'); tmp.scale.set(sx, sy, sz); tmp.updateMatrix(); return tmp.matrix.clone(); };
    const inst = (geo, mat, mats) => {
      const m = new THREE.InstancedMesh(geo, mat, mats.length);
      mats.forEach((mx, i) => m.setMatrixAt(i, mx));
      m.instanceMatrix.needsUpdate = true; G.add(m); return m;
    };
    const box = new THREE.BoxGeometry(1, 1, 1);
    // batching: every repeated part goes into one InstancedMesh per (geometry, material)
    const buckets = new Map();
    const put = (geo, mat, matrix) => { let b = buckets.get(geo); if (!b) buckets.set(geo, (b = new Map())); let l = b.get(mat); if (!l) b.set(mat, (l = [])); l.push(matrix); };
    // placed in a local frame of group g (position + lookAt), local position/scale/rotation
    const putL = (g, geo, mat, lx, ly, lz, sx, sy, sz, rz = 0, ry = 0) => {
      const o = new THREE.Object3D(); o.position.set(lx, ly, lz); o.rotation.set(0, ry, rz); o.scale.set(sx, sy, sz); g.add(o); g.updateMatrixWorld(true); o.updateMatrix();
      put(geo, mat, new THREE.Matrix4().multiplyMatrices(g.matrixWorld, o.matrix)); g.remove(o);
    };
    const mkG = (x, y, z, lx, ly, lz) => { const g = new THREE.Object3D(); g.position.set(x, y, z); if (lx !== undefined) g.lookAt(lx, ly, lz); return g; };
    const flush = () => { for (const [geo, mm] of buckets) for (const [mat, list] of mm) inst(geo, mat, list); };

    ctx.remove(parts.canopy); ctx.remove(parts.lights); ctx.remove(parts.scoreboard);

    // ---------- 1. Exterior facade: one closed path, foul side then the outfield arc
    // measured facade polygon [x, z, tall]; tall = stands with a deck behind (92 ft), otherwise concourse/outfield mass (38 ft)
    const FAC = [
      [380, -229, 1], [374, -111, 1], [360, -38, 1], [338, 10, 1], [296, 86, 1], [235, 160, 1], [150, 203, 1], [76, 216, 1], [0, 222, 1],
      [-80, 212, 1], [-124, 202, 1], [-196, 144, 1], [-247, 78, 1], [-298, 9, 1], [-330, -50, 1], [-360, -111, 1], [-374, -160, 1],
      [-383, -215, 1], [-382, -290, 1],
      [-378, -394, 0], [-330, -432, 0], [-258, -470, 0], [-79, -478, 0], [72, -478, 0], [140, -458, 0], [204, -412, 0], [266, -315, 0],
      [310, -287, 0], [377, -286, 0], [380, -229, 0],
    ];
    const P = [], Dg = [];
    for (let k = 0; k < FAC.length - 1; k++) {
      const [x0, z0, t0] = FAC[k], [x1, z1] = FAC[k + 1], n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, z1 - z0) / (low ? 16 : 10)));
      for (let j = 0; j < n; j++) { P.push([x0 + (x1 - x0) * j / n, z0 + (z1 - z0) * j / n]); Dg.push(t0 ? 0 : 1); }
    }
    P.push(P[0].slice()); Dg.push(Dg[0]);
    const nrm = normalsFor(P, [0, -dims.cf * 0.42]);
    const cum = [0]; for (let i = 1; i < P.length; i++) cum.push(cum[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
    const total = cum[cum.length - 1];
    let foulIdx = 0; while (foulIdx < P.length && Dg[foulIdx] === 0) foulIdx++;
    const foulLen = cum[Math.max(foulIdx - 1, 1)];
    const dk = dims.deckAt, N1b = dims.N1;
    const gOf = (i) => Math.round(clamp(cum[Math.min(i, P.length - 1)] / foulLen, 0, 1) * N1b);
    const H = (i) => (Dg[i] === 0 ? 52 : 38);   // photos 2,3: a low tan-stone/brick arcade (~3 storeys) with the open canopy on columns above
    ctx.add(sweepSolid(P, nrm, (i) => [[-2, 0], [-2, H(i)], [0, H(i)], [0, 0]], [MAT.FACADE, MAT.FACADE, MAT.FACADE, -1], MAT.FACADE), Mf);
    ctx.add(sweepSolid(P, nrm, (i) => [[-2.6, H(i) - 6], [-2.6, H(i) + 3], [1.6, H(i) + 3], [1.6, H(i) - 6]], [MAT.CREAM, MAT.CREAM, MAT.CREAM, MAT.CREAM], MAT.CREAM), Mf);
    ctx.add(sweepSolid(P, nrm, () => [[-2.6, 0], [-2.6, 8], [1.2, 8], [1.2, 0]], [MAT.SHADE, MAT.SHADE, MAT.SHADE, -1], MAT.SHADE), Mf);
    // cream string courses between the window tiers (tall mass only; the outfield mass is one storey)
    for (const fr of [0.52]) ctx.add(sweepSolid(P, nrm, (i) => { const y = H(i) * fr, o = Dg[i] === 0 ? 1 : 0; return [[-2.2, y - 1.4 * o], [-2.2, y + 1.4 * o], [1.1 * o, y + 1.4 * o], [1.1 * o, y - 1.4 * o]]; }, [MAT.CREAM, MAT.CREAM, MAT.CREAM, MAT.CREAM], MAT.CREAM), Mf);
    const at = (s) => {
      s = clamp(s, 0, total - 0.01); let i = 1; while (cum[i] < s) i++;
      const t = (s - cum[i - 1]) / (cum[i] - cum[i - 1]);
      return { x: P[i - 1][0] + (P[i][0] - P[i - 1][0]) * t, z: P[i - 1][1] + (P[i][1] - P[i - 1][1]) * t,
        nx: nrm[i - 1][0], nz: nrm[i - 1][1], tall: Dg[i] === 0 };
    };
    const planeG = new THREE.PlaneGeometry(1, 1);
    const archTopG = new THREE.CircleGeometry(1, 10, 0, Math.PI);
    const sIdx = (s) => { let i = 1; while (i < cum.length - 1 && cum[i] < s) i++; return i; };
    const coneG = new THREE.ConeGeometry(1, 1, 4);
    const spacing = low ? 40 : 26;
    for (let s = 6; s < total; s += spacing) {
      const q = at(s), ry = Math.atan2(q.nx, q.nz), h = q.tall ? 52 : 38, hRoof = dk.hTop(gOf(sIdx(s))) + 15;
      put(box, brickDk, mat4(q.x + q.nx * 0.6, h / 2, q.z + q.nz * 0.6, 4.6, h, 2.4, ry));
      if (q.tall) put(box, steel, mat4(q.x - q.nx * 0.5, (h + hRoof) / 2, q.z - q.nz * 0.5, 1.4, hRoof - h, 1.4, ry));   // open canopy column
      if (!low) {
        const m = at(s + spacing / 2), ry2 = Math.atan2(m.nx, m.nz), hm = m.tall ? 52 : 38;
        // tall mass: three window tiers (concourse, club/suite, upper) with round-headed tops; outfield mass: one tier
        const tiers = m.tall ? [14, 37] : [19];
        for (const y of tiers) {
          put(planeG, glass, mat4(m.x + m.nx * 0.4, y, m.z + m.nz * 0.4, 8, 10, 1, ry2));
          put(archTopG, glass, mat4(m.x + m.nx * 0.4, y + 5, m.z + m.nz * 0.4, 4, 4, 1, ry2));
          put(planeG, cream, mat4(m.x + m.nx * 0.3, y - 6.2, m.z + m.nz * 0.3, 9.6, 1.2, 1, ry2));   // sill
        }
      }
    }
    // gate pavilions on the foul side: brick towers with cream caps and a steel arch between them
    const archG = new THREE.TorusGeometry(15, 1.1, 5, 14, Math.PI);
    const gates = [0.04, 0.2, 0.36, 0.5, 0.64, 0.8, 0.96];
    const archMats = [];
    gates.forEach((g, k) => {
      const q = at(g * foulLen), ry = Math.atan2(q.nx, q.nz), main = k === 3;
      const tw = main ? 24 : 16, th = main ? 74 : 62, off = main ? 26 : 20;
      for (const sx of [-1, 1]) {
        const ox = q.x + q.nz * sx * off + q.nx * 6, oz = q.z - q.nx * sx * off + q.nz * 6;
        put(box, brick, mat4(ox, th / 2, oz, tw, th, tw, ry));
        put(box, cream, mat4(ox, th + 2.5, oz, tw + 3, 5, tw + 3, ry));
        put(coneG, green, mat4(ox, th + 8, oz, tw * 0.9, 10, tw * 0.9, ry + Math.PI / 4));   // green hip roof (photo 3)
      }
      const sc = main ? 1.5 : 1;
      put(archG, steel, mat4(q.x + q.nx * 8, 36, q.z + q.nz * 8, sc, sc, 1.3, ry));
      put(box, dark, mat4(q.x + q.nx * 1.0, 8, q.z + q.nz * 1.0, 14, 16, 2, ry));
    });

    // ---------- 2. Upper-deck canopy, trusses, columns, light banks
    {
      const [up, un, ua] = tools.cut(0.02, 0.98);
      const roofMs = M.slice(); roofMs[MAT.SHADE] = mt('metalRoof', '#46505c', { scale: 1.2 });   // blue-grey standing-seam steel roof (photo 3)
      const dEi = (i) => dk.dEnd(ua + i), hTi = (i) => dk.hTop(ua + i);
      // roof reaches the measured facade: ray-cast each canopy sample outward to the facade polygon
      const hit = (px, pz, nx, nz) => {
        let best = Infinity;
        for (let k = 0; k < P.length - 1; k++) {
          const ex = P[k + 1][0] - P[k][0], ez = P[k + 1][1] - P[k][1], den = nx * ez - nz * ex; if (Math.abs(den) < 1e-9) continue;
          const t = ((P[k][0] - px) * ez - (P[k][1] - pz) * ex) / den, u = ((P[k][0] - px) * nz - (P[k][1] - pz) * nx) / den;
          if (t > 0 && u >= 0 && u <= 1 && t < best) best = t;
        }
        return best;
      };
      const dF = up.map((p, i) => { const h = hit(p[0], p[1], un[i][0], un[i][1]); return Math.max(dEi(i) - 10, Math.min(h === Infinity ? dEi(i) + 5 : h - 1, dEi(i) + 60)); });
      // roof sheet: a shallow slope from the back of the seats (hTop + 20) down to the facade edge (hTop + 15 = facade top)
      ctx.add(sweepSolid(up, un, (i) => [[dEi(i) - 22, hTi(i) + 19], [dF[i], hTi(i) + 13], [dF[i], hTi(i) + 15.8], [dEi(i) - 22, hTi(i) + 22]], [MAT.SHADE, MAT.SHADE, MAT.SHADE, MAT.SHADE], MAT.SHADE), roofMs);
      ctx.add(sweepSolid(up, un, (i) => [[dEi(i) - 22.5, hTi(i) + 17], [dEi(i) - 22.5, hTi(i) + 24], [dEi(i) - 21.5, hTi(i) + 24], [dEi(i) - 21.5, hTi(i) + 17]], [MAT.CREAM, MAT.CREAM, MAT.CREAM, MAT.CREAM], MAT.CREAM), Mf);
      const stepT = low ? 14 : 7, stepC = low ? 20 : 10;
      for (let i = 2; i < up.length - 1; i += stepT) {
        const mx = up[i][0] + un[i][0] * (dEi(i) - 8.5), mz = up[i][1] + un[i][1] * (dEi(i) - 8.5);
        put(box, steel, mat4(mx, hTi(i) + 17.5, mz, 1.2, 1.4, 25, Math.atan2(un[i][0], un[i][1])));
      }
      for (let i = 4; i < up.length - 1; i += stepC)
        put(box, steel, mat4(up[i][0] + un[i][0] * (dEi(i) + 1.5), hTi(i) / 2 + 8, up[i][1] + un[i][1] * (dEi(i) + 1.5), 1.6, hTi(i) + 16, 1.6, Math.atan2(un[i][0], un[i][1])));
      // roof-edge light groups (photos 5, 6): three lamp banks on ~38 ft poles joined by a horizontal tube, with cable stays
      const nG = low ? 5 : 9;
      for (let k = 0; k < nG; k++) {
        const i = Math.round((k + 0.5) / nG * (up.length - 1));
        const g = mkG(up[i][0] + un[i][0] * (dEi(i) - 14), hTi(i) + 22, up[i][1] + un[i][1] * (dEi(i) - 14), 0, hTi(i) + 22, -dims.cf * 0.3);
        putL(g, box, steel, 0, 40, 0, 70, 0.8, 0.8);
        for (const lx of [-24, 0, 24]) {
          const hh = lx === 0 ? 30 : 36;
          putL(g, box, steel, lx, hh / 2, 0, 1.4, hh, 1.4);
          putL(g, box, dark, lx, hh + 4, 0.6, 11, 9, 1.4);
          if (!low) for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) putL(g, box, lampM, lx + (c - 1) * 3.2, hh + 1.5 + r * 2.8, 1.5, 2.4, 2, 0.4);
        }
      }
    }
    // lattice light towers outside the park (photos 2, 3, 6): RF tower (estimated near (196,-446)); the LF pair flanks the board below
    {
      const g = mkG(196, 0, -446, 0, 0, 0);
      for (const [lx, lz] of [[-3, -3], [3, -3], [-3, 3], [3, 3]]) putL(g, box, steel, lx, 70, lz, 0.9, 140, 0.9);
      for (const y of [25, 55, 85, 115]) putL(g, box, steel, 0, y, 0, 7, 0.7, 7);
      putL(g, box, dark, 0, 148, 0, 30, 12, 2);
      if (!low) for (let c = 0; c < 6; c++) for (let r2 = 0; r2 < 3; r2++) putL(g, box, lampM, (c - 2.5) * 4.6, 143 + r2 * 4, 1.3, 3.6, 2.6, 0.6);
    }

    // ---------- 3. Signature features
    // main videoboard behind the LF stands: centre/orientation measured on the sheet (steel structure along (-306,-384)..(-202,-477),
    // face toward home, tilted ~42 deg from the z axis); size from the 2024 board (about 185 x 67 ft, with a 96 x 35 ft board below)
    {
      const cx = -262, cz = -416, ang = Math.atan2(0.667, 0.745);
      const g = mkG(cx, 0, cz, cx + 0.667, 0, cz + 0.745);   // local +z = face normal (toward home), local +x along the board
      const gridM = new THREE.MeshBasicMaterial({ map: textTexture((c, w, h) => {
        c.fillStyle = '#17211e'; c.fillRect(0, 0, w, h); c.strokeStyle = '#2a3a35'; c.lineWidth = 2;
        for (let x = 0; x <= w; x += w / 24) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
        for (let y = 0; y <= h; y += h / 8) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
      }, 256, 96) });
      const MW = 185, MH = 67, MB = 66;            // main board width, height, bottom
      const LW = 96, LH = 35, LB = 30;             // lower board
      const frame = mt('steel', '#6b6f6e');
      const faceG = new THREE.PlaneGeometry(1, 1);
      // frames and faces
      putL(g, box, frame, 0, MB + MH / 2, 0, MW + 4, MH + 4, 5);
      putL(g, faceG, gridM, 0, MB + MH / 2, 2.6, MW, MH, 1);
      putL(g, box, frame, 0, LB + LH / 2, 0, LW + 4, LH + 4, 5);
      putL(g, faceG, gridM, 0, LB + LH / 2, 2.6, LW, LH, 1);
      // back structure: a deep truss frame behind the boards (two chords, verticals, X braces), then columns to the ground
      const tz = -9;
      for (const y of [MB - 4, MB + MH + 4]) putL(g, box, dark, 0, y, tz, MW + 8, 2.2, 9);
      for (const y of [LB - 3, LB + LH + 3]) putL(g, box, dark, 0, y, tz, LW + 6, 2, 9);
      const nBay = low ? 6 : 12, bw = (MW + 8) / nBay;
      for (let k = 0; k <= nBay; k++) putL(g, box, steel, -MW / 2 - 4 + k * bw, MB + MH / 2, tz, 1.6, MH + 8, 1.6);
      if (!low) for (let k = 0; k < nBay; k += 2) {
        const dx = -MW / 2 - 4 + (k + 1) * bw, ang2 = Math.atan2(MH + 8, bw * 2);
        putL(g, box, steel, dx, MB + MH / 2, tz, Math.hypot(bw * 2, MH + 8), 0.9, 0.9, ang2);
        putL(g, box, steel, dx, MB + MH / 2, tz, Math.hypot(bw * 2, MH + 8), 0.9, 0.9, -ang2);
      }
      // two flanking lattice towers (photos 4, 7, 8): square legs, rings and X braces to ~150 ft, stacked lamp panels on top;
      // between them heavy columns carry the boards; a brace line runs under the lower board
      const TH = 150;
      for (const sx of [-1, 1]) {
        const tx = sx * (MW / 2 + 9);
        for (const [lx, lz] of [[-4, -4], [4, -4], [-4, 4], [4, 4]]) putL(g, box, steel, tx + lx, TH / 2, tz + lz, 1.1, TH, 1.1);
        const nR = low ? 6 : 12;
        for (let k = 0; k <= nR; k++) putL(g, box, steel, tx, k * TH / nR, tz, 9, 0.7, 9);
        if (!low) for (let k = 0; k < nR; k += 2) { const a2 = Math.atan2(TH / nR * 2, 8); putL(g, box, steel, tx, (k + 1) * TH / nR, tz - 4, 0.8, Math.hypot(8, TH / nR * 2), 0.8, 0, 0); }
        for (let r = 0; r < 4; r++) { putL(g, box, dark, tx, TH + 5 + r * 8, tz, 11, 7, 3); if (!low) for (let c = 0; c < 4; c++) putL(g, box, lampM, tx + (c - 1.5) * 2.4, TH + 5 + r * 8, tz + 1.8, 1.8, 5, 0.4); }
      }
      for (const cxl of [-0.3, 0, 0.3]) putL(g, box, dark, cxl * MW, MB / 2, tz, 5, MB, 5);
      if (!low) for (const sx of [-1, 1]) putL(g, box, steel, sx * MW * 0.25, MB * 0.55, tz, 1.1, MB * 0.95, 1.1, sx * 0.5);
      // catwalks: under the main board, above it, and behind the lower board (plank + rail)
      putL(g, box, steel, 0, MB - 5.5, 4.5, MW + 10, 0.7, 5);
      putL(g, box, steel, 0, MB - 2.2, 7.0, MW + 10, 0.5, 0.5);
      putL(g, box, steel, 0, MB + MH + 6, -1, MW + 10, 0.7, 6);
      putL(g, box, steel, 0, MB + MH + 9.2, 2.2, MW + 10, 0.5, 0.5);
      putL(g, box, steel, 0, LB - 5, 4, LW + 8, 0.7, 4.5);
    }
    // yellow in-play flagpole at the LF/CF corner (photo 7, height ~70 ft estimated by comparing with the 7 ft wall), a tall flagpole
    // beside the board and three bare street flagpoles at the main gate (photo 2)
    {
      const poleG = new THREE.CylinderGeometry(0.5, 0.7, 1, 8), thin = new THREE.CylinderGeometry(0.35, 0.5, 1, 6), yel = lam('#d3b24c');
      const q = tools.wallAt(-10.7, 6, 0);
      put(poleG, yel, mat4(q.x, 35, q.z, 1, 70, 1));
      put(thin, steel, mat4(-150, 45, -400, 1, 90, 1));
      for (const x of [-34, -2, 30]) put(thin, steel, mat4(x, 42, 262, 1, 84, 1));
    }
    // ribbon boards on the upper-deck fascia along each baseline (about 75 x 3.5 ft each)
    for (const tc of [0.27, 0.73]) {
      const g0 = Math.round(tc * dims.N1), a = tools.foulAt(tc - 0.01, dk.d0(g0) + 0.4, dk.h0(g0) - 2.2), b = tools.foulAt(tc + 0.01, dk.d0(g0) + 0.4, dk.h0(g0) - 2.2);
      const mx = (a.x + b.x) / 2, mz = (a.z + b.z) / 2, ry = Math.atan2(b.x - a.x, b.z - a.z);
      put(box, boardM, mat4(mx, a.y, mz, 0.8, 3.5, 75, ry));
    }
    // right-center LED board (added 2007, text only; position and size estimated): on a frame above the RCF wall
    {
      const q = tools.wallAt(18, 40, 0), g = mkG(q.x, 0, q.z, 0, 0, 0);
      putL(g, box, creamL, 0, 33, 0, 52, 15, 3); putL(g, box, boardM, 0, 33, 1.8, 49, 12, 0.6);
      for (const sx of [-0.38, 0.38]) putL(g, box, dark, 52 * sx, 13, -1, 3, 26, 3);
    }
    // left-field bullpens (measured): two green pens and a block between them along the straight LF wall, seats behind
    {
      const A = [-241.8, -241.8], Lw = Math.hypot(165.8, 160.2), d = [165.8 / Lw, -160.2 / Lw], nn = [-d[1], d[0]];
      const nOut = nn[0] * (-1) + nn[1] * (-1) > 0 ? nn : [-nn[0], -nn[1]];   // outward = away from home
      const ry = Math.atan2(-d[1], d[0]);
      const Pw = (t, off) => [A[0] + d[0] * t * Lw + nOut[0] * off, A[1] + d[1] * t * Lw + nOut[1] * off];
      const strip = (t0, t1, off0, off1, y, h, mat) => { const [x, z] = Pw((t0 + t1) / 2, (off0 + off1) / 2); put(box, mat, mat4(x, y, z, (t1 - t0) * Lw, h, off1 - off0, ry)); };
      const pen = mt('grass', '#4e6a45'), blue = lam('#4a6f93'), blk = mt('concrete', '#c9a7a0');
      strip(0.30, 0.52, 3, 28, 0.6, 1.2, pen); strip(0.68, 0.88, 3, 28, 0.6, 1.2, pen);
      strip(0.52, 0.68, 3, 28, 1.5, 3, blk);
      for (const t of [0.41, 0.78]) { const [x, z] = Pw(t, 14); put(box, blue, mat4(x, 1.4, z, 13, 0.5, 12, ry)); const [mx, mz] = Pw(t, 22); put(new THREE.CylinderGeometry(1, 1, 1, 10), dirtM, mat4(mx, 1.3, mz, 3, 0.4, 3)); }
      for (const t of [0.30, 0.52, 0.68, 0.88]) { const [x, z] = Pw(t, 28); put(box, dark, mat4(x, 6, z, 1.2, 12, 26, ry)); }
      // seats behind the pens
      const [sp, sn, sd] = tools.span(-31.9, -14.0);
      ctx.add(sweepSolid(sp, sn, (i) => { const hw = wallH(spec, sd[i]) + 3; return [[30, 0], [30, hw + 1], [32, hw + 1], [32 + 52, hw + 1 + 0.45 * 52], [32 + 52, 0]]; },
        [MAT.WALL, MAT.CREAM, MAT.SEAT, MAT.FACADE, -1], MAT.FACADE), M);
    }
    // center-field fountain basin behind the batter's eye (measured x -79..72, z -472..-439)
    {
      const cx = -3.5, cz = -455.5;
      put(box, basinM, mat4(cx, 1.5, cz, 150, 3, 33));
      put(box, waterM, mat4(cx, 3.1, cz, 144, 0.4, 27));
      const jetG = new THREE.ConeGeometry(1, 1, 6), nJ = low ? 7 : 15;
      for (let k = 0; k < nJ; k++) { const hh2 = 16 + (k % 3) * 7; put(jetG, jetM, mat4(cx - 66 + k * (132 / (nJ - 1)), hh2 / 2 + 3, cz, 1.6, hh2, 1.6)); }
    }
    // Ferris wheel (measured at 286,-330, plane parallel to the RF stands edge) and carousel (321,148 behind first base)
    {
      const g = mkG(286, 0, -330); g.rotation.y = -0.995;
      const torG = new THREE.TorusGeometry(1, 0.03, 5, 28), cylG = new THREE.CylinderGeometry(1, 1, 1, 8), sphG = new THREE.SphereGeometry(1, 8, 6);
      putL(g, torG, steel, 0, 29, 0, 25, 25, 1);
      putL(g, torG, steel, 0, 29, 0, 13, 13, 1);
      for (let k = 0; k < 6; k++) putL(g, box, steel, 0, 29, 0, 0.4, 50, 0.4, k / 6 * Math.PI);
      for (let k = 0; k < 12; k++) { const ang = k / 12 * Math.PI * 2; putL(g, sphG, carM, Math.sin(ang) * 25, 29 + Math.cos(ang) * 25 - 3, 0, 3.4, 3.4, 3.4); }
      for (const sx of [-1, 1]) putL(g, box, dark, sx * 8, 14, 0, 1.2, 30, 1.2, sx * 0.28);
      const c = { x: 321, z: 148 };
      put(cylG, penM, mat4(c.x, 0.8, c.z, 30, 1.5, 30));
      put(new THREE.ConeGeometry(1, 1, 24), brick, mat4(c.x, 24, c.z, 27, 12, 27));
      put(cylG, steel, mat4(c.x, 9, c.z, 1.4, 16, 1.4));
      for (let k = 0; k < 12 && !low; k++) { const ang = k / 12 * Math.PI * 2; put(cylG, steel, mat4(c.x + Math.sin(ang) * 20, 8.5, c.z + Math.cos(ang) * 20, 0.3, 15, 0.3)); }
    }
    flush();

    // ---------- 4. Level 5: surroundings (streets, the I-75 trench, Ford Field, the Fox block, Woodward, towers, trees)
    {
      const E = tools.env, TR = SUR.trench, insidePoly = tools.insidePoly;
      const polyArea = (p) => { let a = 0; for (let i = 0, j = p.length - 1; i < p.length; j = i++) a += (p[j][0] + p[i][0]) * (p[j][1] - p[i][1]); return Math.abs(a / 2); };
      const rnd = (seed) => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
      const sampleLine = (pts, step) => {       // points every `step` ft along a polyline
        const out = []; let carry = 0;
        for (let i = 1; i < pts.length; i++) {
          const a = pts[i - 1], b = pts[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
          for (let s = carry; s <= L; s += step) out.push([a[0] + (b[0] - a[0]) * s / L, a[1] + (b[1] - a[1]) * s / L]);
          carry = ((Math.floor((L - carry) / step) + 1) * step + carry) - L; if (carry >= step) carry = 0;
        }
        return out;
      };
      // 1. the generic concrete apron is replaced by the traced concourse (inside the facade) and plazas
      let mapGround = null;
      for (const o of [...G.children]) if (o.isMesh && o.geometry && o.geometry.type === 'CircleGeometry') { if (o.geometry.parameters.radius < 3000) ctx.remove(o); else mapGround = o; }
      E.area(P.slice(0, -1), 'sidewalk', { y: -1.5, color: '#b9ab90' });                       // concourse level inside the facade
      const S = parts.surroundings;
      // plaza and sidewalks of the park block (between the four streets)
      E.area([[-398, -540], [0, -530], [497, -510], [498, -200], [480, 0], [455, 285], [0, 265], [-490, 218], [-455, 0], [-420, -375]], 'sidewalk', { y: -2.4, color: '#b3a88f' });

      // 2. the I-75 trench: edges from the centre line, ground with a hole, floor, retaining walls, fences, bridges
      const off = (pts, d) => pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1; return [p[0] - dz / l * d, p[1] + dx / l * d]; });
      const eN = off(TR.c, -TR.hw), eS = off(TR.c, TR.hw);
      const hole = [...eN, ...eS.slice().reverse()];
      const zAt = (pts, x) => { for (let i = 1; i < pts.length; i++) if (x <= pts[i][0] || i === pts.length - 1) { const a = pts[i - 1], b = pts[i], t = (x - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * t; } return 0; };
      const ringXY = (R, n) => Array.from({ length: n }, (_, k) => new THREE.Vector2(R * Math.cos(k / n * Math.PI * 2), -R * Math.sin(k / n * Math.PI * 2)));
      const holedDisc = (R, n) => {            // disc in the xz plane with the trench cut out (shape y = -z, then rotated flat)
        const sh = new THREE.Shape(ringXY(R, n)); sh.holes.push(new THREE.Path(hole.map(([x, z]) => new THREE.Vector2(x, -z))));
        const g = new THREE.ShapeGeometry(sh); g.rotateX(-Math.PI / 2); return g;
      };
      // map ground (a 12,000 ft disc): same disc with the hole, same texture coordinates as the original circle
      if (mapGround) {
        const g = holedDisc(12000, 64), uv = g.attributes.uv, pos = g.attributes.position;
        for (let i = 0; i < uv.count; i++) uv.setXY(i, (pos.getX(i) / 12000 + 1) / 2, (-pos.getZ(i) / 12000 + 1) / 2);
        mapGround.geometry.dispose(); mapGround.geometry = g;
      }
      const groundCol = new THREE.Color('#a29f97');
      const disc = new THREE.Mesh(holedDisc(2050, 96), mt('asphalt', '#a29f97')); disc.position.y = -2.6; disc.userData.noCast = true; disc.renderOrder = -1; S.add(disc);
      {   // faded rim from 2,050 to 2,550 ft
        const n = 96, pos = [], col = [], uv = [], idx = [];
        for (const [R, a] of [[2050, 1], [2550, 0]]) for (let k = 0; k < n; k++) { const t = k / n * Math.PI * 2, x = R * Math.cos(t), z = R * Math.sin(t); pos.push(x, -2.6, z); uv.push(x, z); col.push(groundCol.r, groundCol.g, groundCol.b, a); }
        for (let k = 0; k < n; k++) { const a = k, b = (k + 1) % n; idx.push(a, b, a + n, b, b + n, a + n); }
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 4)); g.setIndex(idx); g.computeVertexNormals();
        for (let i = 0; i < g.attributes.normal.count; i++) g.attributes.normal.setXYZ(i, 0, 1, 0);
        const rim = new THREE.Mesh(g, mt('asphalt', '#ffffff', { vertexColors: true, uv: true, transparent: true })); rim.userData.noCast = true; rim.renderOrder = -1; S.add(rim);
      }
      const yFloor = -3 - TR.depth;
      E.road(TR.c, TR.hw * 2 - 3, { y: yFloor, sidewalk: 0, lanes: 12, color: '#6c6a65' });         // freeway floor, dashed lanes
      {   // retaining walls (vertical concrete from the floor to street level) and the two end walls
        const pos = [], idx = [], wall = (a, b) => { const k = pos.length / 3; pos.push(a[0], yFloor, a[1], b[0], yFloor, b[1], b[0], -2.4, b[1], a[0], -2.4, a[1]); idx.push(k, k + 1, k + 2, k, k + 2, k + 3); };
        for (let i = 1; i < eN.length; i++) { wall(eN[i - 1], eN[i]); wall(eS[i - 1], eS[i]); }
        wall(eN[0], eS[0]); wall(eN[eN.length - 1], eS[eS.length - 1]);
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
        S.add(new THREE.Mesh(g, mt('concrete', '#9a968a')));
        // coping: a 3 ft concrete cap along both edges
        for (const [e, sg] of [[eN, -1], [eS, 1]]) {
          const o2 = off(e, sg * 3), p2 = [], i2 = [];
          for (let i = 0; i < e.length; i++) p2.push(e[i][0], -2.35, e[i][1], o2[i][0], -2.35, o2[i][1]);
          for (let i = 0; i < e.length - 1; i++) { const a = i * 2; i2.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
          const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.Float32BufferAttribute(p2, 3)); gg.setIndex(i2); gg.computeVertexNormals();
          S.add(new THREE.Mesh(gg, mt('concrete', '#b3ab99')));
        }
      }
      const bridgeX = TR.bridges.map(([xs, w]) => ({ x: (xs[0] + xs[1]) / 2, hw: w / 2 + 6 }));
      if (!low) for (const e of [eN, eS]) {          // fence along the trench edge, left open at the bridges
        const pts = sampleLine(e.map(([x, z]) => [x, z]), 30).filter(([x]) => !bridgeX.some((b) => Math.abs(x - b.x) < b.hw));
        let run = []; const flush2 = () => { if (run.length > 1) S.add(tools.rail(run, () => -2.4, { height: 3.6, spacing: 15, color: '#6f716c' })); run = []; };
        let prev = null; for (const p of pts) { if (prev && Math.hypot(p[0] - prev[0], p[1] - prev[1]) > 45) flush2(); run.push(p); prev = p; } flush2();
      }
      TR.bridges.forEach(([xs, w]) => {
        const p = [[xs[0], zAt(eN, xs[0]) - 7], [xs[1], zAt(eS, xs[1]) + 7]];
        E.bridge(p, { type: 'beam', width: w, height: 1, color: '#a19c8f', deckColor: '#a8a291' });
      });

      // 3. areas, roads, rails
      E.config({ cars: 0.35, traffic: 0.1 });
      for (const [poly, kind, o] of SUR.areas) {
        const near = poly.every((q) => Math.hypot(q[0], q[1]) < 1000) && kind === 'parking';      // game-day lots of the park
        E.area(poly, kind, near ? { ...o, cars: 0.8 } : o);
      }
      for (const [pts, w, o] of SUR.roads) { if (low && w < 40) continue; E.road(pts, w, w >= 100 ? { traffic: 0.3, ...o } : o); }
      if (!low) for (const [pts, o] of SUR.rails) E.rail(pts, o);
      if (!low) E.rail(SUR.mover, { tracks: 1, elevated: 30, color: '#77786f' });          // People Mover guideway
      // fountains and basins of the two Grand Circus parks
      for (const [cx, cz] of [[745, -640], [1155, -595]]) {
        const ring = (r) => Array.from({ length: 20 }, (_, k) => [cx + r * Math.cos(k / 20 * 6.2832), cz + r * Math.sin(k / 20 * 6.2832)]);
        E.area(ring(34), 'plaza', { y: -2.2, color: '#c7bba2' }); E.area(ring(14), 'water', { y: -2.0 });
      }

      // 4. buildings
      const DECKS = ['-455,138', '-495,225', '50,337', '505,495'];
      const restyle = ([poly, h, o], i) => {
        if (i < 5 || poly.length > 8) return [poly, h, o];                     // Ford Field and its annexes, the arena: explicit shapes
        const xs = poly.map((q) => q[0]), zs = poly.map((q) => q[1]);
        const w = Math.max(...xs) - Math.min(...xs), d = Math.max(...zs) - Math.min(...zs), ar = w * d, n = { color: o.color };
        if (o.roofColor && !o.roof) n.roofColor = o.roofColor;
        if (DECKS.includes(poly[0].join(','))) return [poly, h, { style: 'garage' }];
        if (o.roof === 'gable') return [poly, h, { style: Math.max(w, d) >= 90 ? 'rowhouse' : 'house' }];
        if (o.mat === 'windows') return [poly, h, { ...n, style: 'office' }];
        if (o.mat === 'concrete') return [poly, h, { style: 'garage' }];
        if (o.mat === 'brick') return [poly, h, { ...n, style: h <= 36 ? 'retail' : (ar > 12000 && h < 60 ? 'warehouse' : 'apartment') }];
        if (o.mat === 'precast') return [poly, h, { ...n, style: h >= 80 ? 'hotel' : (h >= 50 ? 'civic' : 'retail') }];
        return [poly, h, { ...n, style: 'retail' }];                         // stucco, low
      };
      const list = SUR.blds.map(restyle).filter(([poly, h]) => !low || h >= 90 || polyArea(poly) >= 14000);
      // Ford Field: the inner volume gets a stepped roof (outer eaves, a raised centre) instead of one box
      for (const b of list) if (b[1] === 124) b[2] = { ...b[2], roofColor: '#d9d6cb', tiers: [[0.42, 0], [0.62, 14], [0.84, 42], [1, 96]] };
      E.buildings(list);

      // 4b. generic city fabric on the bare ground beyond the traced area (desktop only; the park, Ford Field and the trench stay clear)
      if (!low) {
        const keep = [P.slice(0, -1), [[-1290, -700], [-440, -700], [-440, 0], [-1290, 0]], hole];
        E.infill([[-1450, -2350], [1500, -2350], [1500, -1560], [-1450, -1560]], { type: 'downtown', seed: 3, avoid: keep, trees: true });
        E.infill([[1450, -1550], [2300, -1550], [2300, 520], [1450, 520]], { type: 'downtown', seed: 5, avoid: keep });
        E.infill([[-300, 1430], [1400, 1430], [1400, 2100], [-300, 2100]], { type: 'rowhouse', seed: 7, avoid: keep });
        E.infill([[-1000, 1400], [-300, 1400], [-300, 2100], [-1000, 2100]], { type: 'rowhouse', seed: 9, avoid: keep });
        E.infill([[1100, 520], [1450, 520], [1450, 1450], [1100, 1450]], { type: 'downtown', seed: 11, avoid: keep });
      }

      // 5. trees and lamps (not on phones: the tools add nothing there)
      if (!low) {
        const R = rnd(20260);
        for (const [poly, n] of SUR.treeRand) {
          let xs = poly.map((q) => q[0]), zs = poly.map((q) => q[1]); const x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs), pts = [];
          for (let k = 0; k < n * 20 && pts.length < n; k++) { const x = x0 + (x1 - x0) * R(), z = z0 + (z1 - z0) * R(); if (insidePoly(poly, x, z)) pts.push([x, z]); }
          E.trees(pts, { size: 38, seed: 7 + n });
        }
        SUR.treeRows.forEach(([pts, sp, offs], i) => E.treeRow(pts, sp, { offset: offs, size: 30, seed: 31 + i }));
        for (const [pts, sp] of SUR.lampRows) E.lamps(sampleLine(pts, sp), { height: 26 });
      }
    }

    // ---------- views
    const hh = dims.hTop;
    views.gate = { pos: [6, 24, 470], look: [0, 36, 215], label: 'Main Gate' };          // down the street from the south, between the two decks
    views.street = { pos: [842, 9, 130], look: [925, 95, -470], label: 'Woodward Ave' };   // Woodward Avenue looking north-west, the Fox block on the right
    views.district = { pos: [-1250, 1350, 1350], look: [-60, 0, -120], orbit: true, label: 'Neighborhood' };
    views.roof = { pos: tools.foulAt(0.36, dims.dEnd - 6, hh + 40).toArray(), look: tools.foulAt(0.78, dims.dEnd - 24, hh + 20).toArray(), label: 'Roof Edge' };
    views.stands = { pos: tools.foulAt(0.58, dims.d0 + 4, dims.h0 + 7).toArray(), look: [-120, 0, -200], label: 'Third-Base Stands' };
  },
};
