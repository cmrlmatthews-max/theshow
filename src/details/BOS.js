// Detail module: Fenway Park, Boston (opened 1912). Units: feet. Home plate = origin, center field = -z.
// The park is turned: the first-base line runs east, the left-field line north, so CF points north-east.
//
// MEASURED FROM THE SATELLITE SHEET (survey.png, 1.1 px/ft; home plate and 2B located on mosaic.png):
//  - Outfield wall base: LF pole (-219,-219) -> Green Monster end (-49,-377, r 380) -> straight CF line (0,-391) -> the Triangle
//    apex (81,-412, r 420) -> back in to (90,-377) -> bullpen/right-center wall (110,-362)..(232,-298) -> RF corner (237,-282)
//    -> RF pole (213,-213, r 302).
//  - Grandstand roof (teal): 3B outer edge (-249,-96)..(-137,100), inner edge (-207,-96)..(-112,100); 1B outer (270,-75)..(107,137),
//    inner (233,-90)..(85,103). Roof ends at z=-96 (3B) and z=-90 (1B). Home block (-111,143) (-73,93) (71,93) (108,141) (56,218).
//  - SEATING DEPTH (config tables): ray from the front edge of the foul-side seats along its normal to the outer facade / roof edge,
//    sampled every 0.045 of the bowl: total seat depth (facade minus 12 ft of back wall) 65 (RF pole) -> 119..122 (1B side) ->
//    47 (behind home, to the block face z=93) -> 103..127 (3B side) -> 37 (LF pole). Roof inner edge begins 76-92 ft deep. The satellite
//    shows a cross-aisle / deck fascia about 50 ft deep on both sides: that is where the upper deck (grandstand level) starts.
//  - Bleacher blocks (custom decks, built from satellite corner points): CF block (-49,-377) (136,-434) (142,-517) (55,-503); right-center
//    block (100,-398) (136,-434) (142,-517) (268,-460) (223,-345): its front edge stands about 30 ft behind the bullpen wall (bullpens and
//    white tents lie between), depth about 125 ft. RF-corner seats stay the generic red fan.
//    Right-field roof terrace: a 22 ft band behind the corner seats (252,-374)..(296,-282).
//  - Video board back structure: lattice on the CF bleacher back edge (55,-503)..(142,-517).
// FROM TEXT SOURCES (Wikipedia, Clem's, MLB.com, AV trade press): wall distances 310/379/390/420/380/302, Monster 37 ft (37 ft 2 in)
//  with seats on top (2003), CF wall 17 ft, bullpen wall about 5 ft, hand-operated scoreboard (plates 13 x 16 in), ladder starts 13 ft
//  above ground; video boards (2012): center field 38 x 100 ft, left-center 17 x 100 ft, right field 16 x 30 ft (between two sponsor
//  panels); 2017 right-field board 46.2 x 14.3 ft.
// FROM PHOTOGRAPHS (/home/claude/refs/BOS): facade brick with cream belt courses, green arched ground-floor doors, rectangular paired
//  windows, cream plaque with the park name at the raised corner bay (photo1); the Green Monster back is teal metal panels with a
//  lattice sign structure and catwalks over Lansdowne St, plain park name only (photo2); the upper deck overhangs the lower seats with a
//  teal fascia, roof boxes on the home block, glass press level with a teal roof and a name plaque (photos 3, 4, 5); Monster wall is teal
//  green, the scoreboard has a white border (photo6); CF board stands on the bleachers with a catwalk and a three-part sign (photo7).
// HEIGHTS (method):
//  - Wall 37 / 17 / 5 (config text). Manual scoreboard 14.5 ft tall, 1.5 ft above ground, 141 ft wide with two side panels (photo6:
//    wall 37 ft = 150-180 px, board 62-69 px; its ladder starts at 13 ft). Monster seat platform 9 ft over the wall top (photo6).
//  - Facade 42-44 ft: three floors; the arched door is taken as 12 ft against a 5 ft car in the same plane (photo1); 3.5 doors high.
//  - Lower deck rise 0.38 per ft (rows 1.25 ft per 3.3 ft); upper 0.45 (rows about 1.5 ft; photos 3, 4). Overhang of the upper deck about
//    22 ft over the lower rows (photo3: dark underside covers the back third). Upper deck front about 44 ft above the field (22.5 ft
//    lower-deck surface at 50 ft plus a 22 ft concourse story, photo3). Roof front edge = deck surface + 14 ft, 58-80 ft.
//  - Home block 96 ft (roof boxes 58-72, glass press band 76-90, teal cap); light towers 112-118 ft (photos 3, 4, 5: mast about 40 ft
//    above the roof). CF video board 38 ft tall with its foot 6 ft over the back of the bleachers (photo7 ratio).
//  - Shadows on the sheet fall on stands or on slopes, so they were not used.
// LEVEL 5 (surroundings and materials), added Nov 2026:
//  SURROUNDINGS (all in parts.surroundings, built by surroundings() below). Measured from the wide sheet (wide_plain.png, 1.64 ft/px, home
//  plate and 2B located on the infield crop; the sheet was resampled to model coordinates by sheet_wide.py, 0.5 px/ft):
//  - Mass Pike (I-90): an open concrete cut (floor 15 ft below the street) behind the left-field wall. Its direction (40 deg north of east)
//    and lane band were measured on crops rotated into the Pike frame (u along it, v across): lanes v -85..+62, commuter rail strip +64..+98,
//    retaining walls at -88 and +100 from the 'C0' line; the cut bends north near x=400 and is covered between Ipswich St and the park-side
//    blocks (west) and under the Jersey St overpass. Six lanes each way, median barrier, two commuter tracks on the park side, fenced coping.
//    The ground disc and the generic map tile are rebuilt with the cut as a hole, so the floor really sits below street level.
//  - Streets (centre lines read on 100 ft gridded crops, +-10 to 15 ft; widths 30 to 64 ft): Ipswich St, Lansdowne St along the Monster,
//    Jersey St with its bend, Van Ness St, Brookline Ave, Park Dr, the Fens parkway, Boylston St with a low beam bridge over the river inlet.
//  - Buildings (about 100 footprints, traced as rectangles/polygons in model or Pike-frame coordinates and checked by overlaying them on the
//    sheet): the Lansdowne St block between the Pike and the street (brick, 30-36 ft), the white mid-rises along the Pike and east of the
//    bleachers, the Kenmore and Longwood blocks, SE row-house masses. The Fens: pond outline segmented from the sheet colour (cv2 contour,
//    5 px tolerance), lawns, the Victory Gardens plots as gravel, tree groups.
//  - Height method: the shadow of the Green Monster (about 49 ft to the net base, shadow 22-26 ft on Lansdowne St) and of the gray warehouse
//    roofs (shadow 22 ft, about 3 floors) gave about 0.45-0.5 ft of shadow per ft of height; heights = shadow x 2 where a shadow is clear,
//    otherwise floors by type (white mid-rises 7-9 floors at 12 ft, row houses 4-5, garages 2-3). Only the high estimates are rounded to 5 ft.
//  - The generic concourse disc and the square field plane (a tan margin at y = 0) are removed/cropped, because they buried the streets.
//  - Jersey St Gate view moved: its old camera point (330,30,120) lies inside a real building.
//  MATERIALS: brick (facade, gate pavilions), stone (base, belt courses, cornice), steel (roof trusses, columns, lattice, light towers, doors),
//  metalRoof (teal roof, home block, Monster rear panels), glass (press level, windows), concrete (aisles, terrace slab), membrane (bullpen
//  tents). Roof decks got a 1.6 ft thick underside and an outer fascia (no light leaks).
// STILL ESTIMATED: roof and tower heights, upper-deck slope, the concourse gap, column rows, truss spacing, exact tower positions,
//  the Monster sign tower, positions of the left-center and right-field boards, bay rhythm, bleacher heights.
// LEVEL 6: building styles replace the plain materials (rowhouse, warehouse, apartment, office, hotel, garage, retail by height and footprint
//  shape); covered Mass Pike sections get a street-level deck with low walls between the open cuts; parking lots get cars, main streets light
//  traffic; a generic row-house infill fills the south-east blocks (computer only); light-tower lamp faces use the 'lamp' kind; the hand
//  scoreboard and name plaques are lit materials (no night glow); the Bleachers view moved onto the field (it sat inside the bleacher wall);
//  the mound and pressbox views are dropped (12 views). Still estimated: deck extents over the Pike, infill extents and type, building styles.
const D2R = Math.PI / 180;
const polar = (x, z) => ({ deg: Math.atan2(x, -z) / D2R, r: Math.hypot(x, z) });

// Outfield wall corners [x, z, h]; a repeated corner makes a height step.
const WALL_PTS = [
  [-219.2, -219.2, 37], [-49, -377, 37], [-49, -377, 17], [0, -391, 17], [80.6, -412.2, 17],
  [90, -377, 17], [90, -377, 5], [110, -362, 5], [154, -340, 5], [198, -316, 5], [232, -298, 5], [237, -282, 5],
  [230, -255, 5], [218, -228, 5], [213.2, -213.2, 5],
];
// Roof edges (3B side and 1B side), from the north end toward home plate.
const ROOF3_O = [[-249, -96], [-248, -48], [-241, -8], [-229, 24], [-205, 52], [-170, 74], [-137, 100]];
const ROOF3_I = [[-207, -96], [-201, -45], [-178, -6], [-153, 34], [-133, 65], [-112, 100]];
const ROOF1_O = [[270, -75], [238, 1], [218, 14], [185, 53], [151, 90], [124, 120], [107, 137]];
const ROOF1_I = [[233, -90], [218, -45], [195, -8], [161, 40], [137, 77], [114, 107], [85, 103]];
// Home block footprint (closed).
const HOME = [[-111, 143], [-73, 93], [71, 93], [108, 141], [56, 218]];
// Facade runs (outer building lines), [x, z].
const FAC_3B = [[-260, -212], [-260, -150], [-253, -100], [-250, -48], [-243, -8], [-231, 24], [-207, 52], [-172, 74], [-139, 100], [-111, 143]];
const FAC_HOME = [[-111, 143], [56, 218], [108, 141]];
const FAC_1B = [[108, 141], [126, 122], [153, 92], [187, 55], [220, 16], [241, 3], [272, -72]];
const FAC_RF = [[272, -72], [272, -139], [285, -190], [301, -230], [303, -285], [290, -320], [265, -352], [252, -396]];
const FAC_BL = [[252, -396], [270, -456], [200, -505], [140, -515], [53, -497], [-47, -389]];
const BULLPEN_TENTS = [[98.8, -385], [148, -362], [161.6, -355], [211, -333]];
// Bleacher blocks (satellite corners). front = indices of the two polygon points that form the front edge.
const CF_BLOCK = { poly: [[-49, -377], [136, -434], [142, -517], [55, -503]], front: [0, 1], yf: 20, slope: 0.42, fy: 17, aisles: [0.14, 0.34, 0.52, 0.7, 0.88] };
const RC_BLOCK = { poly: [[223, -345], [100, -398], [136, -434], [142, -517], [268, -460]], front: [0, 1], yf: 8, slope: 0.38, fy: 8, aisles: [0.14, 0.32, 0.5, 0.68, 0.86] };
// Right-field roof terrace (band behind the corner seats).
const RF_TERRACE = [[252, -374], [284, -362], [303, -338], [307, -310], [296, -282]];

const lerp = (a, b, t) => a + (b - a) * t;

// ==== LEVEL 5 BEGIN
// =====================================================================================
// LEVEL 5: SURROUNDINGS (streets, Mass Pike trench with its rail line, blocks, Fens, trees)
// =====================================================================================
const PK0 = [-174, -648], PKD = [0.766, -0.643], PKP = [0.643, 0.766];          // frame of the Mass Pike: u along it, v toward the park
const pk = (u, v) => [PK0[0] + u * PKD[0] + v * PKP[0], PK0[1] + u * PKD[1] + v * PKP[1]];
// centre line of the Pike lanes: v at sample u (the Pike bends north near the Jersey St overpass)
const PU = [-318, 0, 300, 600, 700, 800, 900, 1085], PV = [-11, -11, -12, -14, -35, -58, -62, -62];
const pkv = (u) => { let i = 0; while (i < PU.length - 2 && u > PU[i + 1]) i++; const t = Math.max(0, Math.min(1, (u - PU[i]) / (PU[i + 1] - PU[i]))); return PV[i] + (PV[i + 1] - PV[i]) * t; };
const TRENCH = [[-1650, -1230], [-318, 735], [955, 1085]];            // open cuts (west of Kenmore, behind left field, and east of the Jersey St overpass); between them the Pike runs under buildings and Jersey St
const FLOOR = -17.5, GR = -2.6;                        // trench floor and street level
const ROADS = [["ipswich",[[-505,-900],[-478,-780],[-458,-700],[-440,-560],[-427,-450],[-413,-330],[-398,-200],[-385,-50],[-375,100],[-362,200],[-345,330],[-327,450],[-310,600],[-290,800],[-268,1000],[-240,1250],[-212,1500]],40,{}],["lansdowne",[[-390,-70],[-330,-150],[-256,-259],[-170,-330],[-86,-417],[0,-490],[100,-565],[200,-640],[285,-735]],30,{"lanes":2,"sidewalk":7}],["jersey",[[457,-1300],[437,-1000],[433,-700],[430,-450],[420,-380],[340,-190],[287,-50],[217,50],[185,140],[160,223],[125,303],[100,420],[60,560]],34,{"sidewalk":9}],["vanness",[[-350,95],[-230,128],[-117,172],[0,262],[125,305],[250,350],[430,412]],40,{}],["brookline",[[800,-500],[745,-330],[690,-200],[620,-30],[560,100],[500,240],[433,367],[340,470],[250,587],[200,750],[150,912],[87,1025],[-87,1500]],46,{"lanes":4}],["parkdr",[[785,-1250],[775,-1000],[790,-800],[800,-600],[800,-500]],44,{"lanes":4}],["fens_pkwy",[[800,-500],[862,-480],[925,-350],[1025,-175],[1087,-87],[1200,25],[1300,100],[1450,175],[1500,225]],46,{"lanes":4}],["fens_sw",[[1087,-87],[1012,-25],[962,75],[912,175],[862,300],[800,475]],40,{}],["boylston",[[700,-1330],[790,-1295],[900,-1285],[1050,-1270],[1150,-1285],[1300,-1350],[1420,-1420]],64,{"lanes":4}]];
const AREAS = [["parking",[[-308,-360],[-236,-421],[-180,-353],[-252,-293]],{}],["parking",[[-60,330],[110,325],[230,420],[235,530],[30,530]],{}],["parking",[[372,-305],[470,-295],[520,-180],[470,-100],[385,-100]],{}],["parking",[[-338,117],[-217,158],[-208,266],[-321,292]],{}],["parking",[[-650,100],[-402,100],[-402,270],[-650,270]],{}],["lawn",[[-345,-30],[-285,-60],[-250,40],[-255,100],[-340,95]],{"y":-2.4,"color":"#6f8a52"}],["lawn",[[830,-1480],[1450,-1480],[1850,-1180],[1950,-600],[1950,300],[1500,300],[1100,100],[950,-150],[860,-450],[830,-900]],{"y":-2.45,"color":"#7b8455"}],["gravel",[[900,-990],[1060,-1000],[1260,-860],[1380,-640],[1400,-500],[1250,-330],[1000,-300],[900,-450]],{"y":-2.35,"color":"#82785f"}]];
const WATERS = [[[1012,-1182],[982,-1160],[982,-1140],[1090,-1014],[1244,-864],[1280,-850],[1332,-860],[1398,-760],[1464,-722],[1440,-692],[1454,-678],[1468,-692],[1498,-678],[1540,-578],[1556,-486],[1584,-448],[1584,-412],[1508,-348],[1472,-338],[1356,-192],[1296,-158],[1260,-88],[1212,-84],[1216,-54],[1258,-72],[1266,-36],[1254,-8],[1292,26],[1344,28],[1362,52],[1404,50],[1414,110],[1438,112],[1468,54],[1472,-26],[1438,-20],[1416,-54],[1400,-38],[1340,-32],[1332,-98],[1384,-150],[1402,-196],[1454,-176],[1526,-224],[1554,-226],[1570,-322],[1594,-324],[1612,-278],[1666,-254],[1678,-288],[1708,-306],[1740,-300],[1768,-332],[1790,-332],[1766,-416],[1708,-516],[1704,-552],[1722,-572],[1690,-576],[1642,-646],[1592,-830],[1498,-958],[1326,-976],[1212,-1096],[1124,-1074],[1114,-1110]],[[1948,-150],[1912,-138],[1896,-108],[1804,-68],[1740,-6],[1708,-6],[1678,42],[1650,42],[1640,84],[1546,102],[1524,170],[1562,160],[1584,194],[1560,250],[1560,298],[1608,298],[1632,232],[1656,230],[1670,246],[1680,206],[1714,184],[1714,172],[1682,174],[1680,156],[1724,86],[1824,50],[1816,88],[1838,90],[1840,126],[1868,136],[1880,104],[1860,102],[1862,80],[1896,60],[1922,76],[1948,64]]];
const BLDS = [[[[-241,-435],[-92,-560],[-30,-486],[-179,-362]],32,"brick","#75604f",{}],[[[-96,-564],[-51,-602],[10,-530],[-36,-492]],30,"concrete","#a8a698",{}],[[[-51,-602],[12,-655],[67,-589],[4,-537]],36,"brick","#8a6048",{}],[[[11,-657],[105,-736],[160,-670],[66,-591]],36,"brick","#6f5c52",{}],[[[105,-736],[166,-787],[223,-720],[161,-668]],32,"concrete","#8c8a80",{}],[[[174,-777],[366,-938],[405,-892],[213,-731]],34,"brick","#6a584e",{}],[[[-248,-838],[8,-1053],[50,-1004],[-207,-789]],92,"win","#d9d6cb",{}],[[[-322,-916],[-172,-1042],[-105,-962],[-255,-836]],90,"win","#cfcfc6",{}],[[[-164,-1048],[-65,-1131],[-8,-1063],[-107,-980]],60,"concrete","#8e8c84",{}],[[[-58,-1170],[77,-1283],[144,-1202],[9,-1089]],80,"win","#d6d2c6",{}],[[[29,-1092],[110,-1161],[155,-1107],[74,-1039]],45,"win","#d0ccc0",{}],[[[-424,-790],[-335,-866],[-270,-789],[-360,-714]],70,"precast","#c9c4b4",{}],[[[-344,-714],[-264,-782],[-220,-729],[-301,-662]],40,"brick","#5a4f48",{}],[[[112,-545],[350,-795],[405,-785],[420,-410]],85,"win","#dcd8cc",{}],[[[483,-667],[592,-675],[617,-408],[567,-317],[492,-392]],110,"win","#d9d5c8",{}],[[[575,-1088],[675,-1088],[725,-433],[610,-433]],90,"brick","#6e5548",{}],[[[440,-1000],[500,-1105],[550,-1058],[542,-1000]],55,"win","#dcd8cc",{}],[[[460,-930],[560,-930],[583,-690],[470,-690]],30,"concrete","#8f8d84",{}],[[[270,-430],[340,-440],[380,-330],[350,-285]],55,"win","#9aa09a",{}],[[[333,-50],[417,-50],[345,142],[283,142]],85,"win","#dad6ca",{}],[[[419,4],[549,79],[521,126],[391,51]],70,"win","#d6d2c6",{}],[[[378,93],[452,135],[422,187],[348,145]],65,"win","#d2cec2",{}],[[[157,284],[200,194],[425,298],[393,394]],55,"concrete","#b5b3a6",{}],[[[261,198],[300,169],[429,251],[425,294]],40,"concrete","#6d6c66",{}],[[[540,160],[640,200],[615,330],[560,410],[500,370]],110,"win","#cdc9bc",{}],[[[451,488],[564,554],[519,632],[406,566]],55,"win","#d6d2c6",{}],[[[-205,214],[-110,232],[-173,318],[-205,260]],50,"concrete","#aaa89c",{}],[[[-110,232],[0,282],[-132,445],[-173,318]],60,"concrete","#b2b0a4",{}],[[[-132,445],[-18,395],[10,500],[-120,520]],40,"concrete","#6a6a64",{}],[[[-322,284],[-208,284],[-208,346],[-322,346]],40,"win","#d8d6cc",{}],[[[-322,341],[-208,341],[-208,437],[-322,437]],50,"concrete","#9a988c",{}],[[[-295,423],[-137,450],[-151,529],[-309,502]],60,"concrete","#bcb9ad",{}],[[[-660,275],[-380,275],[-380,435],[-660,435]],55,"win","#7d7a74",{}],[[[-600,-50],[-410,-50],[-410,70],[-600,70]],45,"win","#8a877f",{}],[[[-660,-125],[-460,-125],[-460,-65],[-660,-65]],38,"brick","#7d5a4a",{}],[[[-265,620],[-115,620],[-115,730],[-265,730]],50,"win","#cbc7bb",{}],[[[35,576],[243,732],[165,836],[-43,680]],100,"win","#dad6ca",{}],[[[-66,795],[134,876],[102,955],[-98,874]],85,"win","#d6d2c6",{}],[[[-232,972],[-118,972],[-118,1038],[-232,1038]],45,"win","#cfcbbf",{}],[[[-29,1042],[81,1278],[17,1308],[-93,1072]],55,"brick","#6d5a50",{}],[[[122,1062],[240,1316],[140,1362],[22,1108]],70,"brick","#75604f",{}],[[[-462,-425],[-640,-300],[-840,-130],[-745,-30],[-600,10],[-462,-60]],95,"precast","#b9ab90",{"roofColor":"#7f9a92"}],[[[-600,-730],[-495,-770],[-480,-640],[-540,-500],[-600,-520]],55,"brick","#6a5448",{}],[[[-834,485],[-600,485],[-600,695],[-834,695]],80,"win","#d6d2c6",{}],[[[-570,470],[-340,470],[-340,650],[-570,650]],80,"win","#d2cec2",{}],[[[-789,710],[-330,710],[-330,860],[-789,860]],70,"win","#cfcbbf",{}],[[[-782,850],[-786,868],[-796,884],[-812,894],[-830,898],[-848,894],[-864,884],[-874,868],[-878,850],[-874,832],[-864,816],[-848,806],[-830,802],[-812,806],[-796,816],[-786,832]],45,"concrete","#a9a79a",{}],[[[-900,1040],[-740,1040],[-740,1300],[-900,1300]],90,"win","#d8d4c8",{}],[[[-750,1215],[-500,1215],[-500,1480],[-750,1480]],90,"win","#d3cfc3",{}],[[[-664,-978],[-564,-1061],[-506,-992],[-606,-909]],95,"win","#dcd8cc",{}],[[[-545,-1138],[-410,-1311],[-335,-1252],[-470,-1079]],100,"win","#d9d5c9",{}],[[[-1399,-480],[-1133,-640],[-1081,-554],[-1347,-394]],100,"win","#d8d4c8",{}],[[[-1029,-868],[-876,-996],[-831,-942],[-984,-814]],90,"win","#d6d2c6",{}],[[[830,-120],[950,-100],[960,20],[900,40],[850,0]],55,"brick","#6e5a50",{}],[[[960,90],[1110,80],[1170,150],[1000,205]],60,"win","#d6d2c6",{}],[[[860,-12],[760,150],[840,200],[940,37]],52,"brick","#6e5a50",{}],[[[715,272],[628,510],[710,540],[797,303]],52,"brick","#75604f",{}],[[[1051,249],[932,549],[1031,588],[1149,288]],55,"brick","#6a574d",{}],[[[1199,390],[1055,715],[1158,760],[1301,435]],52,"brick","#6e5a50",{}],[[[635,718],[541,968],[646,1007],[740,757]],50,"brick","#75604f",{}],[[[965,772],[878,997],[960,1028],[1047,803]],50,"brick","#6a574d",{}],[[[832,716],[788,778],[849,822],[893,759]],45,"brick","#7a6256",{}],[[[778,184],[697,359],[765,391],[847,216]],50,"brick","#6e5a50",{}],[[[888,862],[750,1100],[650,1188],[550,1112],[625,1012]],75,"win","#d8d4c8",{}],[[[981,125],[1025,81],[1138,138],[1125,212],[1062,231]],55,"win","#d6d2c6",{}],[[[938,200],[1038,231],[1050,269],[956,250]],40,"win","#d6d2c6",{}]];
const TREEAREAS = [[[[830,-1180],[1250,-1130],[1400,-1000],[1550,-950],[1800,-1100],[1850,-1300],[1500,-1400],[1200,-1260],[900,-1270]],70],[[[1700,-700],[1950,-500],[1950,100],[1750,250],[1760,-300]],40],[[[900,-150],[1300,-250],[1450,-100],[1500,150],[1100,200],[950,60]],50]];
function surroundings(ctx) {
  const { THREE, G, tools, parts } = ctx, E = tools.env, low = ctx.lod === 'low';
  if (!parts.surroundings) { parts.surroundings = new THREE.Group(); parts.surroundings.name = 'surroundings'; G.add(parts.surroundings); }
  const S = parts.surroundings;
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const ribbon = (u0, u1, off, step = 30) => { const o = []; for (let u = u0; u < u1; u += step) o.push(pk(u, pkv(u) + off)); o.push(pk(u1, pkv(u1) + off)); return o; };
  const flipTris = (ix) => { const a = ix.array.slice(); for (let i = 0; i < a.length; i += 3) { const t = a[i + 1]; a[i + 1] = a[i + 2]; a[i + 2] = t; } return new THREE.BufferAttribute(a, 1); };   // shapes lie in x,y: flip so faces point up
  const NW = -78, SE = 112;                            // trench walls: offsets from the lane centre line
  const holes = TRENCH.map(([a, b]) => [...ribbon(a, b, NW, 40), ...ribbon(a, b, SE, 40).reverse()]);

  // ---- ground with the trench cut out (city ground + the map tile under it)
  {
    const R = 2500, R1 = 2050, seg = 96, c = new THREE.Color('#8d8b84');
    const shape = new THREE.Shape(); for (let k = 0; k < seg; k++) { const a = (k / seg) * Math.PI * 2; shape[k ? 'lineTo' : 'moveTo'](R1 * Math.cos(a), R1 * Math.sin(a)); }
    for (const h of holes) shape.holes.push(new THREE.Path(h.map(([x, z]) => new THREE.Vector2(x, z))));
    const sg = new THREE.ShapeGeometry(shape), pa = sg.attributes.position, n = pa.count, pos = [], uv = [], col = [], nor = [];
    for (let i = 0; i < n; i++) { const x = pa.getX(i), z = pa.getY(i); pos.push(x, -2.6, z); uv.push(x, z); col.push(c.r, c.g, c.b, 1); nor.push(0, 1, 0); }
    const g1 = new THREE.BufferGeometry(); g1.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g1.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g1.setAttribute('color', new THREE.Float32BufferAttribute(col, 4)); g1.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g1.setIndex(flipTris(sg.index));
    const rp = [], ru = [], rc = [], rn = [], ri = [];
    for (let r = 0; r < 2; r++) for (let k = 0; k < seg; k++) { const a = (k / seg) * Math.PI * 2, RR = r ? R : R1; rp.push(RR * Math.cos(a), -2.6, RR * Math.sin(a)); ru.push(RR * Math.cos(a), RR * Math.sin(a)); rc.push(c.r, c.g, c.b, r ? 0 : 1); rn.push(0, 1, 0); }
    for (let k = 0; k < seg; k++) { const a = k, b = (k + 1) % seg; ri.push(a, b, a + seg, b, b + seg, a + seg); }
    const g2 = new THREE.BufferGeometry(); g2.setAttribute('position', new THREE.Float32BufferAttribute(rp, 3)); g2.setAttribute('uv', new THREE.Float32BufferAttribute(ru, 2));
    g2.setAttribute('color', new THREE.Float32BufferAttribute(rc, 4)); g2.setAttribute('normal', new THREE.Float32BufferAttribute(rn, 3)); g2.setIndex(ri);
    const gm = ctx.mat('asphalt', '#ffffff', { vertexColors: true, uv: true, transparent: true });
    for (const g of [g1, g2]) { const m = new THREE.Mesh(g, gm); m.renderOrder = -1; m.userData.noCast = true; S.add(m); }
    // the map tile gets the same holes, otherwise it would hide the trench floor
    const mg = G.children.find((o) => o.isMesh && o.geometry && o.geometry.type === 'CircleGeometry' && o.geometry.parameters.radius === 12000);
    if (mg) {
      const sh = new THREE.Shape(); for (let k = 0; k < 64; k++) { const a = (k / 64) * Math.PI * 2; sh[k ? 'lineTo' : 'moveTo'](12000 * Math.cos(a), 12000 * Math.sin(a)); }
      for (const h of holes) sh.holes.push(new THREE.Path(h.map(([x, z]) => new THREE.Vector2(x, z))));
      const g3 = new THREE.ShapeGeometry(sh), p3 = g3.attributes.position, np = [], nu = [], nn = [];
      for (let i = 0; i < p3.count; i++) { const x = p3.getX(i), z = p3.getY(i); np.push(x, 0, z); nu.push((x / 12000 + 1) / 2, (-z / 12000 + 1) / 2); nn.push(0, 1, 0); }
      g3.setAttribute('position', new THREE.Float32BufferAttribute(np, 3)); g3.setAttribute('uv', new THREE.Float32BufferAttribute(nu, 2)); g3.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3));
      g3.setIndex(flipTris(g3.index)); mg.geometry.dispose(); mg.geometry = g3;
    }
  }

  // the generic build lays a concourse disc at y = -1.5 around the park; it would bury every street near the park, so it goes
  for (const o of [...G.children]) if (o.isMesh && o.geometry && o.geometry.type === 'CircleGeometry' && Math.abs(o.position.y + 1.5) < 1e-6) ctx.remove(o);

  // the generic field plane is a big square (field texture plus a tan margin) at y = 0; it would cover the streets near the park, so cut it to the field outline
  if (parts.field) {
    const pp = parts.field.geometry.parameters, size = pp.width, cx = parts.field.position.x, cz = parts.field.position.z;
    const fp = ctx.paths.fieldPoly; let mx = 0, mz = 0; for (const [x, z] of fp) { mx += x / fp.length; mz += z / fp.length; }
    const P = fp.map(([x, z]) => { const d = Math.hypot(x - mx, z - mz) || 1; return [x + ((x - mx) / d) * 12, z + ((z - mz) / d) * 12]; });
    const tri = THREE.ShapeUtils.triangulateShape(P.map(([x, z]) => new THREE.Vector2(x, z)), []);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P.flatMap(([x, z]) => [x - cx, 0, z - cz]), 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(P.flatMap(([x, z]) => [(x - (cx - size / 2)) / size, 1 - (z - (cz - size / 2)) / size]), 2));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(P.flatMap(() => [0, 1, 0]), 3)); g.setIndex(tri.map(([i, j, k]) => { const A = P[i], B = P[j], C = P[k]; return (B[1] - A[1]) * (C[0] - A[0]) - (B[0] - A[0]) * (C[1] - A[1]) > 0 ? [i, j, k] : [i, k, j]; }).flat());
    parts.field.geometry.dispose(); parts.field.geometry = g; g.parameters = pp;
  }

  // ---- the Pike: open cut with concrete walls, six lanes each way, a median barrier, two commuter tracks along the park side
  {
    const wallPos = [], copePos = [], pm = ctx.mat('precast', '#938f83'), cm = ctx.mat('concrete', '#a8a597');
    const quadP = (arr, a, b, c, d) => arr.push(...a, ...b, ...c, ...a, ...c, ...d);
    TRENCH.forEach(([a, b], ti) => {
      const hp = holes[ti];
      E.area(hp, 'asphalt', { y: FLOOR - 0.2, color: '#55544e', stripes: false });
      E.road(ribbon(a, b, -37), 66, { y: FLOOR, sidewalk: 0, lanes: 6, oneWay: true, color: '#5f5e58' });
      E.road(ribbon(a, b, 37), 66, { y: FLOOR, sidewalk: 0, lanes: 6, oneWay: true, color: '#5f5e58' });
      E.rail(ribbon(a + 6, b - 6, 92, 40), { tracks: 2, y: FLOOR });
      for (const off of [NW, SE]) {                       // walls, coping and a fence on top
        const pts = ribbon(a, b, off, 40);
        for (let i = 0; i < pts.length - 1; i++) {
          const p = pts[i], q = pts[i + 1];
          quadP(wallPos, [p[0], FLOOR, p[1]], [q[0], FLOOR, q[1]], [q[0], GR, q[1]], [p[0], GR, p[1]]);
          const dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz), nx = -dz / l * 1.4 * Math.sign(off), nz = dx / l * 1.4 * Math.sign(off);
          quadP(copePos, [p[0], GR + 0.9, p[1]], [q[0], GR + 0.9, q[1]], [q[0] + nx, GR + 0.9, q[1] + nz], [p[0] + nx, GR + 0.9, p[1] + nz]);
          quadP(copePos, [p[0] + nx, GR + 0.9, p[1] + nz], [q[0] + nx, GR + 0.9, q[1] + nz], [q[0] + nx, GR - 0.1, q[1] + nz], [p[0] + nx, GR - 0.1, p[1] + nz]);
        }
        S.add(tools.rail(pts.filter((_, i) => i % 1 === 0), () => GR + 0.9, { height: 3.8, spacing: 9, color: '#4a504a', lod: ctx.lod }));
      }
      for (const [u, sg] of [[a, -1], [b, 1]]) {         // portal walls at the ends of each cut
        const p = pk(u, pkv(u) + NW), q = pk(u, pkv(u) + SE);
        quadP(wallPos, [p[0], FLOOR, p[1]], [q[0], FLOOR, q[1]], [q[0], GR, q[1]], [p[0], GR, p[1]]);
      }
      // median barrier
      const m0 = pk(a, pkv(a)), m1 = pk(b, pkv(b)), L = Math.hypot(m1[0] - m0[0], m1[1] - m0[1]);
      const bar = new THREE.Mesh(new THREE.BoxGeometry(L, 2.8, 2.2), cm); bar.position.set((m0[0] + m1[0]) / 2, FLOOR + 1.4, (m0[1] + m1[1]) / 2);
      bar.rotation.y = Math.atan2(m0[1] - m1[1], m1[0] - m0[0]); S.add(bar);
    });
    const mk = (pos, m) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); const me = new THREE.Mesh(g, m); S.add(me); return me; };
    mk(wallPos, pm); mk(copePos, cm);
  }

  // ---- concourse sidewalk around the park, outside the facade
  for (const run of [FAC_3B, FAC_HOME, FAC_1B, FAC_RF]) {
    const off = (q, i) => { const a = run[Math.max(0, i - 1)], b = run[Math.min(run.length - 1, i + 1)]; let nx = b[1] - a[1], nz = -(b[0] - a[0]); const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l; if (nx * q[0] + nz * (q[1] + 120) < 0) { nx = -nx; nz = -nz; } return [q[0] + nx * 16, q[1] + nz * 16]; };
    E.area([...run, ...run.map(off).reverse()], 'sidewalk', { y: -2.25 });
  }
  // ---- areas, water, streets
  E.config({ cars: 0.3, traffic: 0.12 });
  for (const a of AREAS) E.area(a[1], a[0], a[0] === 'parking' ? { cars: 0.8, ...(a[2] || {}) } : (a[2] || {}));
  for (const w of WATERS) E.area(w, 'water', { y: -2.2, color: '#4a5f58' });
  for (const r of ROADS) E.road(r[1], r[2], { traffic: r[0] === 'lansdowne' ? 0.1 : 0.2, ...(r[3] || {}) });
  E.bridge([[858, -1292], [960, -1286]], { type: 'beam', width: 66, height: 4, y: -3, color: '#8f8b7d' });   // low stone bridge over the river inlet (beam type used)

  // ---- buildings: footprints from the wide sheet; heights from shadows (about 2 ft of height per ft of shadow), floors and photos
  const bbox = (p) => { const xs = p.map((q) => q[0]), zs = p.map((q) => q[1]); return [Math.max(...xs) - Math.min(...xs), Math.max(...zs) - Math.min(...zs)]; };
  E.buildings(BLDS.map(([p, h, kind, color, extra], i) => {
    const o = { poly: p, height: h, ...(extra || {}) };
    const [bw, bd] = bbox(p), asp = Math.max(bw, bd) / Math.max(1, Math.min(bw, bd));
    if (kind === 'brick') {
      o.color = color;
      o.style = asp > 2.6 && h <= 60 ? 'rowhouse' : h <= 36 ? 'warehouse' : 'apartment';
      if (o.style === 'rowhouse') delete o.color;
    } else if (kind === 'win') {
      o.style = h >= 100 ? 'office' : h >= 60 ? (i % 2 ? 'hotel' : 'office') : 'apartment';
    } else if (kind === 'concrete') {
      o.style = h <= 50 ? (i % 2 ? 'garage' : 'retail') : 'office'; o.color = color;
    } else if (kind === 'precast') { o.style = 'hotel'; }
    return o;
  }));
  // the Pike is covered between the open cuts: a street-level deck with low walls, so the cut reads as one continuous line
  for (let k = 0; k < TRENCH.length - 1; k++) {
    const a = TRENCH[k][1] + 20, b = TRENCH[k + 1][0] - 20;
    if (b <= a) continue;
    E.area([...ribbon(a, b, NW, 40), ...ribbon(a, b, SE, 40).reverse()], 'plaza', { y: -2.3, color: '#8c897e' });
    for (const off of [NW, SE]) E.fence(ribbon(a, b, off, 40), 3, 'wall', { mat: 'concrete', color: '#9a978a' });
  }
  // generic row-house fabric south-east of the park (dense brick blocks on the sheet); traced buildings stay clear
  if (!low) E.infill([[640, 330], [1060, 300], [1230, 520], [1000, 1040], [650, 1000]], { type: 'rowhouse', seed: 3, avoid: [], blocks: true });

  // ---- trees and lamps (high only)
  if (!low) {
    const rows = (pts, sp, off, seedv) => { for (const o of off) E.treeRow(pts, sp, { offset: o, seed: seedv + o, size: 34 }); };
    rows([[785, -1250], [775, -1000], [790, -800], [800, -600], [800, -500]], 42, [-30, 30], 11);
    rows([[457, -1300], [437, -1000], [433, -700], [430, -450]], 46, [-26, 26], 41);
    rows([[800, -500], [745, -330], [690, -200], [620, -30], [560, 100], [500, 240], [433, 367]], 48, [-32, 32], 21);
    rows([[800, -500], [862, -480], [925, -350], [1025, -175], [1087, -87], [1200, 25], [1300, 100], [1450, 175]], 44, [-34, 34], 31);
    const scatter = (poly, n, seedv) => { const pts = []; let minX = 1e9, maxX = -1e9, minZ = 1e9, maxZ = -1e9; for (const [x, z] of poly) { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minZ = Math.min(minZ, z); maxZ = Math.max(maxZ, z); }
      for (let t = 0; pts.length < n && t < n * 30; t++) { const x = minX + (maxX - minX) * rnd(), z = minZ + (maxZ - minZ) * rnd(); if (tools.insidePoly(poly, x, z) && !WATERS.some((w) => tools.insidePoly(w, x, z))) pts.push([x, z]); }
      E.trees(pts, { seed: seedv, size: 36 }); };
    for (const [poly, n] of TREEAREAS) scatter(poly, n, 5 + n);
    E.lamps(ribbon(-300, 1000, NW - 6, 90).concat(ribbon(-300, 1000, SE + 6, 90)), { height: 30 });
    E.lamps([[-330, -150], [-256, -259], [-170, -330], [-86, -417], [0, -490], [100, -565]].map(([x, z]) => [x + 14, z - 14]), { height: 24 });
  }
}

// ==== LEVEL 5 END

export default {
  config() {
    const wall = WALL_PTS.map(([x, z, h], i) => {
      const p = polar(x, z);
      let deg = p.deg;
      if (i === 0) deg = -45; if (i === WALL_PTS.length - 1) deg = 45;
      if (i > 0 && Math.abs(deg - polar(WALL_PTS[i - 1][0], WALL_PTS[i - 1][1]).deg) < 1e-6) deg += 0.05;   // height step
      return { deg, r: p.r, h };
    });
    // t: 0 = right-field pole, 0.5 = behind home, 1 = left-field pole. Values from the satellite rays (see top comment).
    // dL = lower deck depth; ov = overhang of the upper deck over the lower rows (so the upper deck starts at dL - ov);
    // Ts = total seat depth (upper deck back); rise = height of the upper deck front above the lower surface.
    const T = [
      // t,   dL, ov, Ts, rise
      [0.00, 50, 4, 65, 14], [0.05, 56, 8, 78, 16], [0.09, 66, 16, 104, 20], [0.14, 72, 22, 119, 22], [0.18, 72, 22, 121, 22],
      [0.23, 72, 22, 122, 22], [0.27, 72, 22, 114, 22], [0.32, 72, 22, 111, 22], [0.36, 72, 22, 108, 22], [0.41, 72, 22, 108, 22],
      [0.44, 52, 12, 60, 36], [0.50, 47, 7, 60, 39], [0.56, 56, 12, 62, 36],
      [0.59, 72, 22, 103, 22], [0.64, 72, 22, 112, 22], [0.68, 72, 22, 125, 22], [0.73, 72, 22, 127, 22], [0.77, 72, 22, 115, 22],
      [0.82, 72, 22, 104, 22], [0.86, 70, 20, 94, 22], [0.91, 60, 12, 76, 20], [0.95, 46, 4, 58, 16], [1.00, 34, 2, 37, 12],
    ];
    const col = (f) => T.map((r) => [r[0], f(r)]);
    return {
      wall,
      foulScale: 1,
      backstop: 46,
      lower: { depth: col((r) => r[1]), slope: 0.38, extent: [0, 1] },
      hasUpper: true,
      upper: {
        overhang: col((r) => r[2]), rise: col((r) => r[4]), depth: col((r) => r[3] - (r[1] - r[2])), slope: 0.45, extent: [0.02, 0.98],
      },
      // Bleacher blocks are built by hand (their fronts stand behind the bullpens); the generic span only covers the RF-corner fan.
      outfield: { depth: 62, slope: 0.42, spans: [[33.5, 45, 62, 0.42]], eye: null, eyeHeight: 30, eyeDepth: 20 },
      skip: { canopy: true, scoreboard: true, lights: true },
      colors: { seat: '#8a3f35', facade: '#5f8d80', wall: '#3d6b58', cream: '#6c9b8d' },
    };
  },

  build(ctx) {
    const { THREE, G, add, lam, parts, paths, dims, tools } = ctx;
    const low = ctx.lod === 'low';
    const { bPts, bN } = paths;
    const D = dims.deckAt;
    // palette
    const COL = {
      brick: '#99593f', brickD: '#7f4634', cream: '#e0d5b3', stone: '#a79c84', steel: '#4a5a52', glass: '#4d6b6c', win: '#26332f',
      teal: '#78a69a', tealD: '#5d8a80', truss: '#56655d', lamp: '#f0e4b0', conc: '#8b8a7a', green: '#3d6b58', door: '#3f6b55',
      lat: '#8a918a',
    };
    const lc = {};
    const lamc = (hex) => lc[hex] || (lc[hex] = lam(hex));
    const mat = {}; for (const k of Object.keys(COL)) mat[k] = lamc(COL[k]);
    // level 5: library materials (world-mapped, real feet) in the module's muted tints
    const cm = ctx.mat;
    Object.assign(mat, {
      brick: cm('brick', COL.brick), brickD: cm('brick', COL.brickD), cream: cm('stone', COL.cream), stone: cm('stone', COL.stone),
      steel: cm('steel', COL.steel), glass: cm('glass', '#2b4244'), win: cm('glass', '#1d2825'), door: cm('steel', COL.door),
      teal: cm('metalRoof', COL.teal), tealD: cm('metalRoof', COL.tealD), green: cm('metalRoof', '#3f6e5b', { scale: 0.7 }),
      truss: cm('steel', COL.truss), conc: cm('concrete', COL.conc), lat: cm('steel', COL.lat),
    });
    const sm = {                                               // other tinted surfaces
      underside: cm('steel', '#8d9185'), aisle: cm('concrete', '#9c9680'), slab: cm('concrete', '#a79c84'), tent: cm('membrane', '#e6e3d6'),
      plant: cm('steel', '#9a9684'), seam: cm('steel', '#2f5440'), ladder: cm('steel', '#dcd6bc'), bank: cm('steel', '#2d3532'), bodyS: cm('steel', '#6f8f80'),
      railGlass: cm('glass', '#7f9a99', { opacity: 0.45 }),
    };

    // ---------- helpers
    const dummy = new THREE.Object3D();
    const BOXG = new THREE.BoxGeometry(1, 1, 1); BOXG.clearGroups();
    const box = () => BOXG;
    const buckets = new Map();       // material -> instance list (all unit boxes of one material become one draw call)
    const setMat = (m, list) => list.forEach((t, i) => { dummy.position.set(...t.p); dummy.rotation.set(0, t.ry || 0, 0); dummy.scale.set(...t.s); if (t.look) dummy.lookAt(...t.look); dummy.updateMatrix(); m.setMatrixAt(i, dummy.matrix); });
    const inst = (geo, material, list) => {
      if (geo === BOXG) { if (!buckets.has(material)) buckets.set(material, []); buckets.get(material).push(...list); return null; }
      const m = new THREE.InstancedMesh(geo, material, list.length);
      setMat(m, list); m.instanceMatrix.needsUpdate = true; G.add(m); return m;
    };
    const flush = () => {
      for (const [material, list] of buckets) {
        if (!list.length) continue;
        const m = new THREE.InstancedMesh(BOXG, material, list.length);
        setMat(m, list); m.instanceMatrix.needsUpdate = true; m.frustumCulled = false; G.add(m);
      }
    };
    const mergeGeos = (geos) => {
      const pos = []; for (const g of geos) pos.push(...g.attributes.position.array);
      const out = new THREE.BufferGeometry(); out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); out.computeVertexNormals(); return out;
    };
    const quad = (a, b, c, d) => [...a, ...b, ...c, ...a, ...c, ...d];
    const geoFrom = (pos) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return g; };
    const angOf = (tx, tz) => Math.atan2(-tz, tx);   // ry that turns a box x-axis onto the horizontal direction (tx, tz)
    const rodAt = (A, B, th) => ({ p: [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2, (A[2] + B[2]) / 2], look: B, s: [th, th, Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2])] });
    // resample a polyline to n points by arc length
    const resample = (poly, n) => {
      const L = [0]; for (let i = 1; i < poly.length; i++) L.push(L[i - 1] + Math.hypot(poly[i][0] - poly[i - 1][0], poly[i][1] - poly[i - 1][1]));
      const tot = L[L.length - 1], out = [];
      for (let k = 0; k < n; k++) {
        const s = (tot * k) / (n - 1); let i = 0; while (i < poly.length - 2 && L[i + 1] < s) i++;
        const u = (s - L[i]) / Math.max(1e-6, L[i + 1] - L[i]);
        out.push([lerp(poly[i][0], poly[i + 1][0], u), lerp(poly[i][1], poly[i + 1][1], u)]);
      }
      return out;
    };
    const arcLen = (poly) => { let s = 0; for (let i = 1; i < poly.length; i++) s += Math.hypot(poly[i][0] - poly[i - 1][0], poly[i][1] - poly[i - 1][1]); return s; };
    // outward normal for a point on a facade segment (away from the field center)
    const outN = (dx, dz, px, pz) => { let nx = dz, nz = -dx; const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l; if (nx * px + nz * (pz + 120) < 0) { nx = -nx; nz = -nz; } return [nx, nz]; };
    // vertical band along a polyline: heights y0..y1, pushed outward by o0..o1
    const bandPos = (poly, y0, y1, o0, o1) => {
      const pos = [];
      for (let i = 0; i < poly.length - 1; i++) {
        const [ax, az] = poly[i], [bx, bz] = poly[i + 1];
        const [nx, nz] = outN(bx - ax, bz - az, (ax + bx) / 2, (az + bz) / 2);
        pos.push(...quad([ax + nx * o0, y0, az + nz * o0], [bx + nx * o0, y0, bz + nz * o0], [bx + nx * o1, y1, bz + nz * o1], [ax + nx * o1, y1, az + nz * o1]));
      }
      return pos;
    };
    // deck surface height at a plan point, from the bowl tables
    const NB = bPts.length;
    const deckAt = (x, z) => {
      let bi = 0, bd = 1e12;
      for (let i = 0; i < NB; i++) { const dx = x - bPts[i][0], dz = z - bPts[i][1], d2 = dx * dx + dz * dz; if (d2 < bd) { bd = d2; bi = i; } }
      const d = (x - bPts[bi][0]) * bN[bi][0] + (z - bPts[bi][1]) * bN[bi][1];
      if (bi >= dims.i0 && bi <= dims.i1 && d >= D.d0(bi)) return D.h0(bi) + dims.sU * (Math.min(d, D.dEnd(bi)) - D.d0(bi));
      return d <= 0 ? 3.5 : 3.5 + dims.sL * Math.min(d, D.dL(bi));
    };
    // point on the Monster: sLF = feet from the left-field pole along the wall base, out = feet away from the field
    const MU = [0.7333150, -0.6798890], MO = [-0.6798890, -0.7333150];
    const monsterPt = (sLF, out = 0) => [-219.2 + MU[0] * sLF + MO[0] * out, -219.2 + MU[1] * sLF + MO[1] * out];

    // ---------- plain park-name plaque texture (cream plate, brick-red letters)
    const plaqueTex = tools.textTexture((g, w, h) => {
      g.fillStyle = '#e0d5b3'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8f5642'; g.lineWidth = 6; g.strokeRect(8, 8, w - 16, h - 16);
      g.fillStyle = '#8f4a3a'; g.font = 'bold 54px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('FENWAY PARK', w / 2, h / 2 + 3);
    }, 512, 96);
    const plaques = [];
    const plaque = (cx, cy, cz, nx, nz, w, h) => {
      const g = new THREE.PlaneGeometry(w, h).toNonIndexed();
      const m = new THREE.Matrix4().lookAt(new THREE.Vector3(0, 0, 0), new THREE.Vector3(-nx, 0, -nz), new THREE.Vector3(0, 1, 0)); m.setPosition(cx, cy, cz);
      g.applyMatrix4(m); plaques.push(g);
    };

    // ---------- bleacher seat material (dark green rows)
    const seatTex = tools.textTexture((g, w, h) => {
      g.fillStyle = '#2c4a38'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(0, h - 14, w, 14);
      g.fillStyle = 'rgba(255,255,255,0.08)'; g.fillRect(0, 0, w, 10); g.fillStyle = '#9c9680'; g.fillRect(0, 0, 6, h);
    }, 64, 64);
    seatTex.wrapS = seatTex.wrapT = THREE.RepeatWrapping;
    const bleachMat = new THREE.MeshLambertMaterial({ map: seatTex, side: THREE.DoubleSide });

    // =====================================================================================
    // FACADE: brick body, stone base, cream belt courses and cornice, piers, arched doors, paired windows, gate pavilions
    // =====================================================================================
    const runs = [
      { poly: FAC_3B, h: 44, win: 2, gates: [0.42] }, { poly: FAC_HOME, h: 52, win: 2, gates: [0.5] }, { poly: FAC_1B, h: 44, win: 2, gates: [0.3, 0.72], plaq: 0 },
      { poly: FAC_RF, h: 38, win: 1, gates: [0.45] }, { poly: FAC_BL, h: 46, win: 0, steel: true },
    ];
    const bodyB = [], bodyS = [], baseG = [], corG = [], beltG = [], pierL = [], winL = [], doorL = [], doorArch = [], ringL = [], trimL = [], gateL = [];
    runs.forEach((run, ri) => {
      const { poly, h } = run;
      (run.steel ? bodyS : bodyB).push(geoFrom(bandPos(poly, 6, h - 6, 0, 0)));
      baseG.push(geoFrom(bandPos(poly, 0, 6.5, 0.6, 0.6)));
      corG.push(geoFrom(bandPos(poly, h - 6, h + 1.5, 1.4, 1.4)));
      corG.push(geoFrom([...bandPos(poly, h + 1.5, h + 1.5, 1.4, -1.2)]));
      if (!run.steel) {   // cream belt courses between the floors
        beltG.push(geoFrom(bandPos(poly, 14.2, 16, 0.7, 0.7)));
        if (run.win !== 1) beltG.push(geoFrom(bandPos(poly, 29, 30.7, 0.7, 0.7)));
      }
      const total = arcLen(poly), bay = ri === 1 ? 17 : 14, n = Math.max(2, Math.round(total / bay));
      const gateAt = new Set((run.gates || []).map((f) => Math.round(n * f)));
      let firstGate = true;
      for (let k = 0; k <= n; k++) {
        const s = (total * k) / n; let i = 0, acc = 0;
        while (i < poly.length - 2 && acc + Math.hypot(poly[i + 1][0] - poly[i][0], poly[i + 1][1] - poly[i][1]) < s) { acc += Math.hypot(poly[i + 1][0] - poly[i][0], poly[i + 1][1] - poly[i][1]); i++; }
        const sl = Math.hypot(poly[i + 1][0] - poly[i][0], poly[i + 1][1] - poly[i][1]) || 1, u = Math.min(1, (s - acc) / sl);
        const dx = (poly[i + 1][0] - poly[i][0]) / sl, dz = (poly[i + 1][1] - poly[i][1]) / sl;
        const px = lerp(poly[i][0], poly[i + 1][0], u), pz = lerp(poly[i][1], poly[i + 1][1], u);
        const [nx, nz] = outN(dx, dz, px, pz), ry = angOf(dx, dz);
        if (run.steel) { if (k < n) pierL.push({ p: [px + nx * 0.7, (h + 6) / 2 - 0.5, pz + nz * 0.7], ry, s: [1.4, h - 8, 1.4] }); continue; }
        pierL.push({ p: [px + nx * 0.9, (h + 6) / 2 - 0.5, pz + nz * 0.9], ry, s: [2.2, h - 8, 1.8] });
        if (k === n) continue;
        const mx = px + dx * bay / 2, mz = pz + dz * bay / 2;
        if (gateAt.has(k)) { gateL.push({ x: mx, z: mz, nx, nz, ry, h, plaq: run.plaq === 0 && firstGate }); firstGate = false; continue; }
        // ground floor: green door with a round top (12 ft)
        doorL.push({ p: [mx + nx * 0.5, 4, mz + nz * 0.5], ry, s: [7.4, 8, 0.9] });
        if (!low) {
          doorArch.push({ p: [mx + nx * 0.5, 8, mz + nz * 0.5], ry, s: [7.4, 7.4, 0.9] });
          ringL.push({ p: [mx + nx * 0.3, 4.4, mz + nz * 0.3], ry, s: [8.6, 8.8, 0.8] });
        }
        // upper floors: dark paired windows with cream lintel, sill and mullion
        const rows = run.win === 1 ? [22] : [22.5, 36.5];
        rows.forEach((cy, rIdx) => {
          if (low && rIdx > 0 && k % 2) return;
          winL.push({ p: [mx + nx * 0.4, cy, mz + nz * 0.4], ry, s: [6.2, 7.6, 0.9] });
          if (!low) {
            trimL.push({ p: [mx + nx * 0.7, cy + 4.3, mz + nz * 0.7], ry, s: [7.6, 0.9, 1.0] });
            trimL.push({ p: [mx + nx * 0.7, cy - 4.2, mz + nz * 0.7], ry, s: [7.2, 0.7, 1.1] });
            trimL.push({ p: [mx + nx * 0.85, cy, mz + nz * 0.85], ry, s: [0.5, 7.6, 0.6] });
          }
        });
      }
    });
    add(mergeGeos(bodyB), mat.brick);
    if (bodyS.length) add(mergeGeos(bodyS), sm.bodyS);
    add(mergeGeos(baseG), mat.stone);
    add(mergeGeos([...corG, ...beltG]), mat.cream);
    inst(box(), mat.cream, pierL);
    inst(box(), mat.win, winL);
    inst(box(), mat.door, doorL);
    if (!low) {
      inst(new THREE.CylinderGeometry(0.5, 0.5, 1, 10).rotateX(Math.PI / 2), mat.door, doorArch);
      inst(box(), mat.cream, ringL);
      inst(box(), mat.cream, trimL);
    }
    // gate pavilions: taller brick masses with a cream surround, a dark arched opening, and the corner bay plaque
    {
      const pav = [], surr = [], opening = [], cap = [];
      for (const g of gateL) {
        const H = g.h + 8, w = 20;
        pav.push({ p: [g.x + g.nx * 2.5, H / 2, g.z + g.nz * 2.5], ry: g.ry, s: [w, H, 4.5] });
        surr.push({ p: [g.x + g.nx * 5, 9, g.z + g.nz * 5], ry: g.ry, s: [w + 2, 18, 1.2] });
        opening.push({ p: [g.x + g.nx * 5.8, 8, g.z + g.nz * 5.8], ry: g.ry, s: [11, 16, 0.6] });
        cap.push({ p: [g.x + g.nx * 3.5, H + 1.5, g.z + g.nz * 3.5], ry: g.ry, s: [w + 3, 3, 6.5] });
        if (g.plaq) { cap.push({ p: [g.x + g.nx * 3.2, H + 7.5, g.z + g.nz * 3.2], ry: g.ry, s: [w - 1, 9, 5.2] }); plaque(g.x + g.nx * 6.1, H + 7.5, g.z + g.nz * 6.1, g.nx, g.nz, w - 3, 6.6); }
      }
      inst(box(), mat.brickD, pav); inst(box(), mat.cream, surr); inst(box(), mat.win, opening); inst(box(), mat.cream, cap);
    }

    // =====================================================================================
    // HOME-PLATE BLOCK: club level, roof boxes (generic upper deck), glass press level, teal cap, plaque, mast
    // =====================================================================================
    {
      const H = 96, shp = new THREE.Shape(HOME.map(([x, z]) => new THREE.Vector2(x, z)));
      const top = new THREE.ShapeGeometry(shp).rotateX(Math.PI / 2); // lies in xz, y = 0 (after rotate, z is mirrored)
      const flat = top.clone(); flat.translate(0, H, 0);
      add(flat, mat.tealD);
      // setback cap (teal) over the press level
      const pav = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), mat.teal); pav.scale.set(120, 8, 26); pav.position.set(0, H + 4, 122); pav.geometry.clearGroups(); G.add(pav);
      // north face toward the field: dark glass club band, teal fascia under the roof boxes, glass press band, teal parapet
      add(geoFrom(quad([-73, 36, 93.4], [71, 36, 93.4], [71, 54, 93.4], [-73, 54, 93.4])), mat.glass);
      add(geoFrom(quad([-73, 54, 93.4], [71, 54, 93.4], [71, 58, 93.4], [-73, 58, 93.4])), mat.teal);
      add(geoFrom(quad([-73, 58, 93.2], [71, 58, 93.2], [71, 76, 93.2], [-73, 76, 93.2])), mat.tealD);
      add(geoFrom(quad([-73, 76, 93.4], [71, 76, 93.4], [71, 90, 93.4], [-73, 90, 93.4])), mat.glass);
      add(geoFrom(quad([-73, 90, 93.4], [71, 90, 93.4], [71, H, 93.4], [-73, H, 93.4])), mat.teal);
      add(geoFrom([...bandPos(HOME.concat([HOME[0]]), H, H + 3, 0.4, 0.4)]), mat.teal);
      plaque(0, 93, 93.9, 0, -1, 34, 6.2);
      // side walls of the block toward the field
      add(geoFrom(bandPos([HOME[1], HOME[0]], 30, H, 0.1, 0.1)), mat.teal);
      add(geoFrom(bandPos([HOME[2], HOME[3]], 30, H, 0.1, 0.1)), mat.teal);
      // window mullions on the glass bands
      const mull = [];
      if (!low) for (let x = -70; x <= 70; x += 10) { mull.push({ p: [x, 45, 93.9], ry: 0, s: [0.5, 18, 0.5] }); mull.push({ p: [x, 83, 93.9], ry: 0, s: [0.5, 14, 0.5] }); }
      inst(box(), mat.cream, mull);
      // rooftop plant, mast and a flag
      const plant = [];
      [[-52, 128, 16, 8, 14], [-8, 120, 22, 10, 12], [38, 118, 18, 9, 10], [-30, 160, 26, 11, 9], [20, 170, 20, 10, 8], [70, 130, 12, 8, 7]].forEach(([x, z, w, h, d]) => plant.push({ p: [x, H + 8 + h / 2, z], ry: 0, s: [w, h, d] }));
      inst(box(), sm.plant, plant);
      inst(box(), mat.lat, [{ p: [-40, H + 8 + 20, 118], ry: 0, s: [0.7, 40, 0.7] }, { p: [-34, H + 8 + 36, 118], ry: 0, s: [10, 5, 0.25] }]);
    }

    // =====================================================================================
    // GRANDSTAND ROOF: teal deck, teal fascia with a cream stripe, trusses, columns, light-tower spots
    // =====================================================================================
    const rY = (x, z) => Math.min(80, Math.max(58, deckAt(x, z) + 14));
    const trussL = [], colL = [], towerSpots = [], roofStripes = [];
    const roofSide = (O, I) => {
      const n = 24, o = resample(O, n), ii = resample(I, n);
      const topPos = [], faPos = [], stripe = [], under = [], edge = [];
      for (let k = 0; k < n - 1; k++) {
        const yi0 = rY(ii[k][0], ii[k][1]), yi1 = rY(ii[k + 1][0], ii[k + 1][1]), yo0 = yi0 + 5, yo1 = yi1 + 5;
        topPos.push(...quad([ii[k][0], yi0, ii[k][1]], [ii[k + 1][0], yi1, ii[k + 1][1]], [o[k + 1][0], yo1, o[k + 1][1]], [o[k][0], yo0, o[k][1]]));
        faPos.push(...quad([ii[k][0], yi0 - 2.5, ii[k][1]], [ii[k + 1][0], yi1 - 2.5, ii[k + 1][1]], [ii[k + 1][0], yi1 + 0.8, ii[k + 1][1]], [ii[k][0], yi0 + 0.8, ii[k][1]]));
        stripe.push(...quad([ii[k][0], yi0 - 0.6, ii[k][1]], [ii[k + 1][0], yi1 - 0.6, ii[k + 1][1]], [ii[k + 1][0], yi1 + 0.2, ii[k + 1][1]], [ii[k][0], yi0 + 0.2, ii[k][1]]));
        under.push(...quad([ii[k][0], yi0 - 1.6, ii[k][1]], [ii[k + 1][0], yi1 - 1.6, ii[k + 1][1]], [o[k + 1][0], yi1 + 3.4, o[k + 1][1]], [o[k][0], yi0 + 3.4, o[k][1]]));
        edge.push(...quad([o[k][0], yo0 - 1.6, o[k][1]], [o[k + 1][0], yo1 - 1.6, o[k + 1][1]], [o[k + 1][0], yo1, o[k + 1][1]], [o[k][0], yo0, o[k][1]]));
      }
      add(geoFrom(topPos), mat.teal);
      add(geoFrom(faPos), mat.tealD);
      add(geoFrom(edge), mat.tealD);
      roofStripes.push(geoFrom(stripe));
      add(geoFrom(under), sm.underside);
      for (let k = 0; k < n; k += (low ? 3 : 2)) {
        const yi = rY(ii[k][0], ii[k][1]), yo = yi + 5;
        const A = [ii[k][0], yi - 1.4, ii[k][1]], B = [o[k][0], yo - 1.4, o[k][1]];
        trussL.push(rodAt(A, B, 1.1));
        for (const f of [0, 0.5]) {
          const x = lerp(ii[k][0], o[k][0], f), z = lerp(ii[k][1], o[k][1], f), yTop = lerp(yi, yo, f) - 2;
          const yb = deckAt(x, z);
          if (yTop - yb > 4 && (f === 0 || k % 4 === 0)) colL.push({ p: [x, (yTop + yb) / 2, z], ry: 0, s: [1.5, yTop - yb, 1.5] });
        }
      }
      // two light towers per roof, standing on the roof behind the front edge
      for (const k of [6, 17]) { const x = lerp(ii[k][0], o[k][0], 0.65), z = lerp(ii[k][1], o[k][1], 0.65); towerSpots.push([x, z, rY(x, z) + 4, 116]); }
    };
    roofSide(ROOF3_O, ROOF3_I);
    roofSide(ROOF1_O, ROOF1_I);
    add(mergeGeos(roofStripes), mat.cream);
    inst(box(), mat.truss, trussL);
    inst(box(), mat.steel, colL);

    // =====================================================================================
    // BLEACHER BLOCKS (custom decks): seat plane, skirts and walls, aisles, rails
    // =====================================================================================
    {
      const seatPos = [], seatUv = [], wallPos = [], aislePos = [], blocks = [];
      const cross = (px, pz, qx, qz) => px * qz - pz * qx;
      const blockOf = (B) => {
        const P = B.poly, [fa, fb] = B.front, A = P[fa], Bq = P[fb];
        const dx = Bq[0] - A[0], dz = Bq[1] - A[1], L = Math.hypot(dx, dz), tx = dx / L, tz = dz / L;
        let nx = tz, nz = -tx; if (nz > 0) { nx = -nx; nz = -nz; }          // outward = toward -z (away from the field)
        const depth = (p) => (p[0] - A[0]) * nx + (p[1] - A[1]) * nz;
        const along = (p) => (p[0] - A[0]) * tx + (p[1] - A[1]) * tz;
        const yAt = (p) => B.yf + B.slope * depth(p);
        for (let i = 1; i < P.length - 1; i++) {      // fan triangulation of the convex polygon
          for (const p of [P[0], P[i], P[i + 1]]) { seatPos.push(p[0], yAt(p), p[1]); seatUv.push(along(p) / 24, depth(p) / 3); }
        }
        for (let i = 0; i < P.length; i++) {          // walls to the ground; the front edge gets a low skirt
          const a = P[i], b = P[(i + 1) % P.length];
          const isFront = (i === fa && (i + 1) % P.length === fb) || (i === fb && (i + 1) % P.length === fa);
          const ya = isFront ? B.fy : yAt(a), yb = isFront ? B.fy : yAt(b);
          wallPos.push(...quad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], yb, b[1]], [a[0], ya, a[1]]));
        }
        for (const f of B.aisles) {                   // aisle strips from the front edge to the far boundary
          const fp = [lerp(A[0], Bq[0], f), lerp(A[1], Bq[1], f)];
          let best = 0;
          for (let i = 0; i < P.length; i++) {
            const a = P[i], b = P[(i + 1) % P.length], ex = b[0] - a[0], ez = b[1] - a[1], den = cross(nx, nz, ex, ez);
            if (Math.abs(den) < 1e-9) continue;
            const t = cross(a[0] - fp[0], a[1] - fp[1], ex, ez) / den, u = cross(a[0] - fp[0], a[1] - fp[1], nx, nz) / den;
            if (u >= -1e-6 && u <= 1 + 1e-6 && t > best) best = t;
          }
          const q = [fp[0] + nx * best, fp[1] + nz * best], rx = -nz * 1.6, rz = nx * 1.6;
          aislePos.push(...quad([fp[0] - rx, yAt(fp) + 0.25, fp[1] - rz], [fp[0] + rx, yAt(fp) + 0.25, fp[1] + rz], [q[0] + rx, yAt(q) + 0.25, q[1] + rz], [q[0] - rx, yAt(q) + 0.25, q[1] - rz]));
        }
        blocks.push({ A, Bq, yAt, P });
      };
      blockOf(CF_BLOCK); blockOf(RC_BLOCK);
      const sg = new THREE.BufferGeometry();
      sg.setAttribute('position', new THREE.Float32BufferAttribute(seatPos, 3)); sg.setAttribute('uv', new THREE.Float32BufferAttribute(seatUv, 2)); sg.computeVertexNormals();
      add(sg, bleachMat);
      add(geoFrom(wallPos), mat.green);
      add(geoFrom(aislePos), sm.aisle);
      // rails along the front edge of each block and (high) along the back edge
      blocks.forEach((b) => { const fr = [b.A, b.Bq]; G.add(tools.rail(fr, () => b.yAt(fr[0]), { height: 3.2, spacing: 7, color: '#566259', lod: ctx.lod })); });
      if (!low) {
        const b = blocks[0], bk = [CF_BLOCK.poly[3], CF_BLOCK.poly[2]];
        G.add(tools.rail(bk, (i) => b.yAt(bk[i]), { height: 3.4, spacing: 8, color: '#566259', lod: ctx.lod }));
        const b2 = blocks[1], bk2 = [RC_BLOCK.poly[3], RC_BLOCK.poly[4]];
        G.add(tools.rail(bk2, (i) => b2.yAt(bk2[i]), { height: 3.4, spacing: 8, color: '#566259', lod: ctx.lod }));
      }
    }

    // =====================================================================================
    // RIGHT-FIELD ROOF TERRACE (steel frame, slab, glass rail) behind the corner seats
    // =====================================================================================
    {
      const pts = resample(RF_TERRACE, 9), W = 22;
      const slab = [], cols = [];
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), nx = -dz / l, nz = dx / l;
        const ox = nx * W, oz = nz * W;
        slab.push(...quad([a[0], 47, a[1]], [b[0], 47, b[1]], [b[0] + ox, 47, b[1] + oz], [a[0] + ox, 47, a[1] + oz]));
        if (i % 2 === 0) cols.push({ p: [a[0], 23.5, a[1]], ry: 0, s: [1.6, 47, 1.6] }, { p: [a[0] + ox, 23.5, a[1] + oz], ry: 0, s: [1.6, 47, 1.6] });
      }
      add(geoFrom(slab), sm.slab);
      inst(box(), mat.steel, cols);
      add(geoFrom(bandPos(pts, 47, 51, 0, 0)), sm.railGlass);
    }

    // =====================================================================================
    // GREEN MONSTER: wall back, seat platform with brackets, rear panels, netting, scoreboard, ladder, sign tower
    // =====================================================================================
    {
      const [wp, wn, wd] = tools.span(-45, -7.4);
      const wh = (i) => tools.wallH(ctx.spec, wd[i]);
      add(tools.sweepSolid(wp, wn, (i) => [[0, 0], [0, wh(i)], [3, wh(i)], [3, 0]], [0, 0, 0, -1], 0), ctx.M);
      add(tools.sweepSolid(wp, wn, (i) => [[0, wh(i)], [0, wh(i) + 2.2], [4, wh(i) + 2.2], [26, wh(i) + 9], [26, wh(i) + 4], [9, wh(i) - 3], [3, wh(i) - 3], [3, wh(i)]], [0, 1, 1, 0, 0, 0, 0, 0], 0), ctx.M);
      // teal rear panels behind the platform (photo2: solid metal back)
      add(geoFrom(bandPos(wp, 30, 49, 26.6, 26.6)), mat.green);
      const br = [], posts = [];
      const nSt = Math.max(8, Math.round(arcLen(wp) / 16));
      const rs = resample(wp, nSt);
      rs.forEach(([x, z], k) => {
        const j = Math.min(wp.length - 2, Math.round((k / (nSt - 1)) * (wp.length - 1))), [nx, nz] = wn[j];
        const y0 = wh(j) - 3;
        br.push(rodAt([x + nx * 3, y0 - 0.5, z + nz * 3], [x + nx * 26, y0 + 6, z + nz * 26], 1.1));
        posts.push({ p: [x + nx * 26, y0 + 5, z + nz * 26], ry: 0, s: [1.2, 10, 1.2] });   // short struts under the platform lip
      });
      inst(box(), mat.steel, br); inst(box(), mat.steel, posts);
      // netting over the seats (translucent) and vertical panel seams on the wall face
      const net = []; const ptsN = resample(wp, 18);
      for (let k = 0; k < 17; k++) {
        const j0 = Math.min(wp.length - 1, Math.round((k / 17) * (wp.length - 1))), [nx, nz] = wn[j0];
        const a = ptsN[k], b = ptsN[k + 1], y = 49;
        net.push(...quad([a[0] + nx * 26, y, a[1] + nz * 26], [b[0] + nx * 26, y, b[1] + nz * 26], [b[0] + nx * 26, y + 17, b[1] + nz * 26], [a[0] + nx * 26, y + 17, a[1] + nz * 26]));
      }
      if (!low) add(geoFrom(net), new THREE.MeshLambertMaterial({ color: '#24302a', transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }));
      if (!low) {
        const seams = [], rs2 = resample(wp, Math.round(arcLen(wp) / 7));
        rs2.forEach(([x, z], k) => {
          const j = Math.min(wp.length - 2, Math.round((k / (rs2.length - 1)) * (wp.length - 1))), [nx, nz] = wn[j];
          const dxs = wp[j + 1][0] - wp[j][0], dzs = wp[j + 1][1] - wp[j][1], hh = wh(j);
          seams.push({ p: [x - nx * 0.25, hh / 2, z - nz * 0.25], ry: angOf(dxs, dzs), s: [0.6, hh - 1, 0.5] });
        });
        inst(box(), sm.seam, seams);
      }
      // hand-operated scoreboard, from the CF end: side panel (23 ft), main board (89 ft), side panel (29 ft). Faces are blank.
      {
        const sCF0 = 14, sCF1 = 155, wTot = sCF1 - sCF0, hB = 14.5, yB = 1.5;
        const c = monsterPt(232.1 - (sCF0 + sCF1) / 2, -0.4);
        const tex = tools.textTexture((g, w, h) => {
          const f = w / wTot; g.fillStyle = '#162a20'; g.fillRect(0, 0, w, h);
          g.strokeStyle = '#d9d5c2'; g.lineWidth = 4;
          [0, 23, 112, 141].forEach((e) => { g.beginPath(); g.moveTo(e * f, 0); g.lineTo(e * f, h); g.stroke(); });
          g.strokeRect(2, 2, w - 4, h - 4);
          g.lineWidth = 2;
          for (let r = 1; r < 4; r++) { g.beginPath(); g.moveTo(23 * f, (h * r) / 4); g.lineTo(112 * f, (h * r) / 4); g.stroke(); }
          for (let col = 1; col < 20; col++) { const xx = (23 + col * 89 / 20) * f; g.beginPath(); g.moveTo(xx, 0); g.lineTo(xx, h); g.stroke(); }
        }, 1280, 132);
        const sb = new THREE.Mesh(new THREE.PlaneGeometry(wTot, hB), new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.9 }));
        sb.position.set(c[0], yB + hB / 2, c[1]); sb.lookAt(c[0] - MO[0] * 10, yB + hB / 2, c[1] - MO[1] * 10);
        G.add(sb);
        // ladder: from 13 ft (upper-left corner of the board) to the top of the wall
        const l0 = monsterPt(232.1 - (sCF1 - 1), -0.6), l1 = monsterPt(232.1 - (sCF1 - 3.2), -0.6), lm = [(l0[0] + l1[0]) / 2, (l0[1] + l1[1]) / 2];
        const lad = [l0, l1].map((q) => ({ p: [q[0], 25, q[1]], ry: 0, s: [0.35, 24, 0.35] }));
        for (let y = 14; y < 37; y += (low ? 4 : 2)) lad.push({ p: [lm[0], y, lm[1]], ry: angOf(MU[0], MU[1]), s: [2.3, 0.3, 0.3] });
        inst(box(), sm.ladder, lad);
      }
      // Lansdowne-side sign tower: steel frame, teal side panels, catwalks, plain park-name plaque (photo2)
      {
        const c = monsterPt(88, 30), nx = MO[0], nz = MO[1], tx = MU[0], tz = MU[1], ry = angOf(tx, tz);
        const L = [], Pn = [];
        const at = (s, o, y) => [c[0] + tx * s + nx * o, y, c[1] + tz * s + nz * o];
        Pn.push({ p: at(0, 0, 62), ry, s: [34, 30, 3] });
        for (const sx of [-23, 23]) Pn.push({ p: at(sx, 0, 60), ry, s: [12, 36, 7] });
        for (const sx of [-21, -7, 7, 21]) for (const so of [-4, 4]) L.push({ p: at(sx, so, 20), ry: 0, s: [1.6, 40, 1.6] });
        for (const sx of [-21, 21]) L.push(rodAt(at(sx, 4, 4), at(sx * 0.4, -3, 38), 1.1));
        L.push({ p: at(0, 7, 44), ry, s: [58, 0.6, 5] }, { p: at(0, 9.4, 47), ry, s: [58, 0.4, 0.4] });
        L.push({ p: at(0, 0, 80.5), ry, s: [58, 0.5, 4] }, { p: at(0, 2, 83), ry, s: [58, 0.4, 0.4] });
        if (!low) for (let k = -28; k <= 28; k += 7) L.push({ p: at(k, 9.4, 45.5), ry: 0, s: [0.4, 3, 0.4] });
        inst(box(), mat.steel, L); inst(box(), mat.green, Pn);
        const pp = at(0, 2.2, 66); plaque(pp[0], pp[1], pp[2], nx, nz, 26, 7);
      }
    }

    // =====================================================================================
    // SCOREBOARDS AND VIDEO BOARDS: blank dark faces, frame, back lattice, catwalks, support legs
    // =====================================================================================
    const steelL = [], faceMeshes = [];
    const gridTex = (aspect) => tools.textTexture((g, w, h) => {
      g.fillStyle = '#1b2420'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2a3731'; g.lineWidth = 1;
      const step = w / 64; for (let x = step; x < w; x += step) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
      for (let y = step; y < h; y += step) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    }, 512, Math.max(64, Math.round(512 / aspect)));
    // one board: c = [x, z] of the face center, n = unit direction it faces (toward the field), w x h feet, foot height y0
    const board = (c, n, w, h, y0) => {
      const t = [-n[1], n[0]], ry = angOf(t[0], t[1]), cy = y0 + h / 2, L = steelL;
      const P = (s, off, y) => [c[0] + t[0] * s + n[0] * off, y, c[1] + t[1] * s + n[1] * off];
      const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: gridTex(w / h), side: THREE.DoubleSide }));
      face.position.set(...P(0, 0.3, cy)); face.lookAt(c[0] + n[0] * 20, cy, c[1] + n[1] * 20); faceMeshes.push(face);
      L.push({ p: P(0, 0.4, y0 - 0.8), ry, s: [w + 3, 1.6, 2.6] }, { p: P(0, 0.4, y0 + h + 0.8), ry, s: [w + 3, 1.6, 2.6] });   // frame
      for (const sx of [-w / 2 - 0.8, w / 2 + 0.8]) L.push({ p: P(sx, 0.4, cy), ry, s: [1.6, h + 3, 2.6] });
      const D2 = 5;                                                                                                           // back structure
      L.push({ p: P(0, -D2, y0 + h), ry, s: [w, 1, 1] }, { p: P(0, -D2, y0), ry, s: [w, 1, 1] });
      const nT = Math.max(2, Math.round(w / 22));
      for (let k = 0; k <= nT; k++) {
        const s = -w / 2 + (w * k) / nT;
        L.push({ p: P(s, -D2, cy), ry, s: [0.9, h, 0.9] }, { p: P(s, -0.8, cy), ry, s: [0.9, h, 0.9] });
        if (!low) {
          L.push(rodAt(P(s, -0.8, y0), P(s, -D2, y0 + h), 0.7));
          if (k < nT) L.push(rodAt(P(s, -D2, y0), P(s + w / nT, -D2, y0 + h), 0.6));
        }
      }
      L.push({ p: P(0, 3.4, y0 - 1.8), ry, s: [w + 3, 0.5, 4] });                                                             // front catwalk and rail
      L.push({ p: P(0, 5.3, y0 + 1.4), ry, s: [w + 3, 0.4, 0.4] });
      const nR = low ? Math.round(w / 20) : Math.round(w / 8);
      for (let k = 0; k <= nR; k++) L.push({ p: P(-w / 2 - 1.5 + ((w + 3) * k) / nR, 5.3, y0 - 0.1), ry: 0, s: [0.35, 3, 0.35] });
      L.push({ p: P(0, -D2 - 2, y0 + h + 0.4), ry, s: [w, 0.4, 3.4] });                                                       // service walk
      const nL = Math.max(2, Math.round(w / 24));                                                                             // legs
      for (let k = 0; k <= nL; k++) {
        const s = -w / 2 + (w * k) / nL, hh = y0 - 1;
        L.push({ p: P(s, -D2 - 1, hh / 2), ry: 0, s: [1.8, hh, 1.8] });
        if (!low && hh > 14) L.push(rodAt(P(s, -D2 - 1, hh * 0.2), P(s + (k % 2 ? -8 : 8), -D2 - 1, y0 - 3), 0.8));
      }
    };
    {
      // center-field main board 100 x 38 ft on the back of the CF bleachers (lattice seen on the sheet at (55,-503)..(142,-517))
      const dl = Math.hypot(87, -14); let fN = [14 / dl, 87 / dl]; if (fN[1] < 0) fN = [-fN[0], -fN[1]];
      board([98.5, -512], fN, 100, 38, 62);
      // left-center board 17 x 100 ft on the Monster rear, over the CF end of the seats
      board(monsterPt(232.1 - 55, 29), [-MO[0], -MO[1]], 100, 17, 52);
      // right-field group on the back edge of the right block: sponsor panel, 30 x 16 ft message board, sponsor panel (blank)
      const e0 = RC_BLOCK.poly[3], e1 = RC_BLOCK.poly[4], el = Math.hypot(e1[0] - e0[0], e1[1] - e0[1]), et = [(e1[0] - e0[0]) / el, (e1[1] - e0[1]) / el];
      let en = [et[1], -et[0]]; if (en[1] < 0) en = [-en[0], -en[1]];
      const at = (f, off) => [e0[0] + et[0] * el * f + en[0] * off, e0[1] + et[1] * el * f + en[1] * off];
      board(at(0.35, 1), en, 30, 16, 60);
      board(at(0.35 - 0.19, 1), en, 18, 16, 60);
      board(at(0.35 + 0.19, 1), en, 18, 16, 60);
      // 2017 right-field board 46.2 x 14.3 ft at the back-right corner of the block
      board([268, -466], [-0.45, 0.89], 46.2, 14.3, 58);
    }
    inst(box(), mat.lat, steelL);
    faceMeshes.forEach((m) => G.add(m));

    // =====================================================================================
    // LIGHT TOWERS: lattice mast, cross-braces, lamp bank (instanced)
    // =====================================================================================
    {
      const legs = [], braces = [], banks = [], dots = [];
      const tower = (x, z, y0, H, w = 7) => {
        const hw = w / 2, fy = Math.atan2(-x, -(z + 120)), yaw = fy;
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
          const lx = x + Math.cos(yaw) * sx * hw + Math.sin(yaw) * sz * hw, lz = z - Math.sin(yaw) * sx * hw + Math.cos(yaw) * sz * hw;
          legs.push({ p: [lx, (y0 + H) / 2, lz], ry: 0, s: [1.2, H - y0, 1.2] });
        }
        const seg = low ? 5 : 9;
        for (let k = 0; k < seg; k++) {
          const ya = y0 + ((H - y0) * k) / seg, yb = y0 + ((H - y0) * (k + 1)) / seg, sgn = k % 2 ? 1 : -1;
          for (const face of [0, 1]) {
            const nx = face ? Math.cos(yaw) : Math.sin(yaw), nz = face ? -Math.sin(yaw) : Math.cos(yaw);
            const px = face ? Math.sin(yaw) : Math.cos(yaw), pz = face ? Math.cos(yaw) : -Math.sin(yaw);
            braces.push(rodAt([x + nx * hw - px * hw * sgn, ya, z + nz * hw - pz * hw * sgn], [x + nx * hw + px * hw * sgn, yb, z + nz * hw + pz * hw * sgn], 0.6));
          }
        }
        banks.push({ p: [x, H + 5, z], ry: fy, s: [22, 12, 2.2] });
        if (!low) for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) dots.push({ p: [x + Math.cos(fy) * (c - 3) * 3.1 + Math.sin(fy) * 1.5, H + 1.2 + r * 3.9, z - Math.sin(fy) * (c - 3) * 3.1 + Math.cos(fy) * 1.5], ry: fy, s: [2.3, 2.3, 0.5] });
      };
      for (const [x, z, y0, H] of towerSpots) tower(x, z, y0, H);
      for (const sLF of [105, 200]) { const q = monsterPt(sLF, 40); tower(q[0], q[1], 0, 118, 8); }   // behind the Monster
      tower(26, -508, 0, 112, 8); tower(274, -474, 0, 108, 8);                                          // bleacher backs
      inst(box(), mat.lat, legs); inst(box(), mat.lat, braces); inst(box(), sm.bank, banks);
      if (dots.length) inst(box(), ctx.mat('lamp', COL.lamp), dots);
    }

    // =====================================================================================
    // OTHER FEATURES: bullpen tents, center-field flagpole, bleacher back truss, plaques
    // =====================================================================================
    {
      inst(box(), sm.tent, BULLPEN_TENTS.map(([x, z]) => ({ p: [x, 4, z], ry: -0.4, s: [14, 8, 9] })));
      inst(box(), mat.cream, [{ p: [-42, 48, -383], ry: 0, s: [1.1, 96, 1.1] }, { p: [-36, 90, -383], ry: 0, s: [12, 7, 0.25] }]);   // flagpole and flag
      add(geoFrom(bandPos(FAC_BL, 46, 52, 0.5, 0.5)), mat.steel);
    }
    if (plaques.length) {    // all plaques (park name only) as one mesh
      const pos = [], uv = [];
      for (const g of plaques) { pos.push(...g.attributes.position.array); uv.push(...g.attributes.uv.array); }
      const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); pg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      G.add(new THREE.Mesh(pg, new THREE.MeshStandardMaterial({ map: plaqueTex, side: THREE.DoubleSide, roughness: 0.9 })));
    }
    // posted-distance signs move to where the real distances are (379 near the Monster end, 380 in right-center)
    {
      const moveSign = (sign, deg) => {
        if (!sign) return;
        const hw = tools.wallH(ctx.spec, deg), [ax, az] = tools.wallXZ(ctx.spec, deg - 0.6), [bx, bz] = tools.wallXZ(ctx.spec, deg + 0.6), [px, pz] = tools.wallXZ(ctx.spec, deg);
        let nx = bz - az, nz = -(bx - ax); const nl = Math.hypot(nx, nz); nx /= nl; nz /= nl; if (nx * px + nz * pz > 0) { nx = -nx; nz = -nz; }
        const sh = Math.min(6, Math.max(2.2, hw * 0.7)), old = sign.geometry.parameters.height, sy = Math.min(hw - sh / 2 - 0.2, Math.max(sh / 2 + 0.3, hw * 0.55));
        sign.scale.setScalar(sh / old); sign.position.set(px + nx * 0.45, sy, pz + nz * 0.45); sign.lookAt(px + nx * 10, sy, pz + nz * 10);
      };
      moveSign(parts.signs[1], -10.5); moveSign(parts.signs[3], 16.9);
    }
    flush();

    surroundings(ctx);

    // =====================================================================================
    // VIEWS
    // =====================================================================================
    ctx.views.gate = { pos: [262, 24, 16], look: [196, 26, 48], label: 'Jersey St Gate' };   // moved from (330,30,120): that point is inside a building of the surroundings
    ctx.views.monster = { pos: [70, 6.5, -40], look: [-130, 24, -250], walk: true, label: 'Green Monster' };
    ctx.views.roof = { pos: [-400, 150, 150], look: [-150, 40, -20], orbit: true, label: 'Grandstand Roof' };
    ctx.views.boards = { pos: [20, 30, 60], look: [120, 62, -500], label: 'Video Boards' };
    ctx.views.lansdowne = { pos: [-283, 11, -244], look: [-145, 40, -315], label: 'Lansdowne St' };
    ctx.views.pike = { pos: [-378, 11, -425], look: [49, -9, -849], label: 'Mass Pike' };
    ctx.views.bleachers = { pos: [20, 12, -230], look: [100, 28, -440], walk: true, label: 'Bleachers' };
    delete ctx.views.mound; delete ctx.views.pressbox;
    ctx.views.district = { pos: [700, 1600, 1750], look: [0, 0, -ctx.dims.cf * 0.45], orbit: true, label: 'Neighborhood' };
  },
};
