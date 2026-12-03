// ============================================================================
//  CHAPTER 1 — HOME SWEET SCOTTSDALE (reused from Tangled Times, in spring)
//  A dollhouse of Isla's house on the cul-de-sac: the living room (settee,
//  credenza, Grandma's crocheted blanket), the kitchen, Isla's bedroom with the
//  sock drawer, and the front yard with the forsythia bush (or a palm tree).
//    A. The Living Room Goes Wobbly: turn each wobbled thing back.
//    B. The Words Come Off the Page: catch the flying words.
//    C. Soup for Breakfast: fish everything out of Shoe-mi's soup.
//  Also the set for many cutscenes (the intro, the night window, Thanksgiving,
//  the Evil Club, and the morning of December 8th).
// ============================================================================
KIT.register("home", function () {
  var C = CORE, T = THREE, K = KIT, V = K.V, std = C.std, mesh = C.mesh, tw = K.tw, wait = K.wait;
  var W = K.World("home"), r = C.rng(55);
  var B0 = W.B0 = K.base({
    fog: "#f0e4d0", fogNear: 70, fogFar: 180,
    sky: { top: "#4a8ae8", mid: "#bcdcff", bot: "#f8e8d0", sunDir: V(0.4, 0.5, -0.6), sun: "#fff3c4", sunSize: 1 },
    env: ["#bcdcff", "#f8e8d0", "#a89070"],
    light: { sky: "#fff4e0", ground: "#a89070", hemi: 0.6, sun: "#fff0d4", sunI: 1.0, sunPos: V(-12, 40, 25), shadowR: 34 },
  });
  var scene = W.scene = B0.scene; K.tickable(W, B0.sky); W.look = { bloom: 0.3, vig: 0.3 };
  // Two stories. Downstairs (y = 0): the living room and the kitchen. Upstairs
  // (y = 3.6, over the left wing): Isla's bedroom and the playroom, reached by
  // the staircase along the living room's left wall.
  var U = 3.6, BX = -18.5, PX = -11.5;
  W.heightAt = function (x, z) {
    if (x < -8 && z < 2.2) return U;                                   // upstairs
    if (x >= -8 && x < -5.6 && z < -5) return U;                       // the landing
    if (x >= -8 && x < -5.6 && z <= 3.4) return C.clamp((3.4 - z) / 8.4, 0, 1) * U;   // the stairs
    return 0;
  };
  W.walkable = function (x, z) {
    if (x < -8 && z < 2.2) return x > -21.4 && z > -7.4 && z < 1.9;
    if (x < -8) return z > 2.6 && z < 15 && x > -21.4;                 // the front yard, in front of the garage
    return x > -8.2 && x < 15.4 && z > -7.4 && z < 15;
  };
  var ground = W.ground = mesh(new T.PlaneGeometry(240, 240), std("#6a9a4a", { r: 1 }), 0, -0.12, 0); ground.rotation.x = -Math.PI / 2; scene.add(ground);
  var upFloor = mesh(new T.PlaneGeometry(14, 10.4), new T.MeshBasicMaterial({ visible: false }), -15, U + 0.01, -2.9); upFloor.rotation.x = -Math.PI / 2; scene.add(upFloor);
  var stairHit = mesh(new T.PlaneGeometry(2.4, 12), new T.MeshBasicMaterial({ visible: false }), -6.8, U / 2, -2); stairHit.rotation.x = -Math.PI / 2 + Math.atan2(U, 8.4); scene.add(stairHit);
  W.floors = [upFloor, stairHit, ground];
  var B = K.Batch({ r: 0.85 });
  // ---- the left wing: two stories. The ground floor is the garage (closed); upstairs is open, like a dollhouse
  B.add(new T.BoxGeometry(14, U, 10.4), V(-15, U / 2 - 0.05, -2.9), null, 1, "#e8d4b0");
  B.add(new T.BoxGeometry(5, 2.6, 0.1), V(-17, 1.3, 2.32), null, 1, "#c8c0b0");   // garage door
  for (var gi = 0; gi < 5; gi++) B.add(new T.BoxGeometry(5, 0.05, 0.12), V(-17, 0.3 + gi * 0.5, 2.36), null, 1, "#b0a898");
  B.add(new T.BoxGeometry(1.2, 2.2, 0.1), V(-11, 1.1, 2.32), null, 1, "#7a4a2a");   // the front door
  B.add(new T.BoxGeometry(14.2, 0.25, 10.6), V(-15, U - 0.125, -2.9), null, 1, "#9a7a5a");
  for (gi = 0; gi < 12; gi++) B.add(new T.BoxGeometry(0.08, 0.7, 0.08), V(-21.6 + gi * 1.2, U + 0.35, 2.05), null, 1, "#f4f0e8");   // railing
  B.add(new T.BoxGeometry(14, 0.08, 0.1), V(-15, U + 0.72, 2.05), null, 1, "#f4f0e8");
  for (var ti = 0; ti < 6; ti++) for (var tj = 0; tj < 9; tj++) { B.add(new T.BoxGeometry(1.15, 0.04, 1.12), V(-21.4 + ti * 1.17, U + 0.01, -7.4 + tj * 1.15), null, 1, (ti + tj) % 2 ? "#c8a8d8" : "#bc9ccc"); B.add(new T.BoxGeometry(1.15, 0.04, 1.12), V(-14.4 + ti * 1.17, U + 0.01, -7.4 + tj * 1.15), null, 1, (ti + tj) % 2 ? "#a8d8c8" : "#9cccbc"); }
  B.add(new T.BoxGeometry(0.3, 3, 6), V(-15, U + 1.5, -5), null, 1, "#e8dcf4");   // wall between bedroom and playroom
  // ---- Isla's bedroom back wall, built around a big window
  B.add(new T.BoxGeometry(7, 1.1, 0.3), V(BX, U + 0.55, -8), null, 1, "#e8dcf4"); B.add(new T.BoxGeometry(7, 0.6, 0.3), V(BX, U + 3.1, -8), null, 1, "#e8dcf4");
  B.add(new T.BoxGeometry(1.6, 1.7, 0.3), V(BX - 2.7, U + 1.95, -8), null, 1, "#e8dcf4"); B.add(new T.BoxGeometry(1.6, 1.7, 0.3), V(BX + 2.7, U + 1.95, -8), null, 1, "#e8dcf4");
  B.add(new T.BoxGeometry(3.8, 0.12, 0.4), V(BX, U + 1.1, -7.9), null, 1, "#ffffff");
  B.add(new T.BoxGeometry(7, 3.4, 0.3), V(PX, U + 1.7, -8), null, 1, "#fff0c8");
  B.add(new T.BoxGeometry(0.3, 3.4, 10.2), V(-22, U + 1.7, -2.9), null, 1, "#e8dcf4");
  K.box(W, -15, -5, 0.6, 6);
  // bedroom: bed, desk, the sock drawer (a dresser), a nightstand
  B.add(new T.BoxGeometry(2, 0.5, 3.2), V(-20.6, U + 0.3, -5.6), null, 1, "#f0e8f8"); B.add(new T.BoxGeometry(2, 0.3, 3.2), V(-20.6, U + 0.65, -5.6), null, 1, "#8ad0a0"); B.add(new T.BoxGeometry(1.4, 0.25, 0.6), V(-20.6, U + 0.9, -6.8), null, 1, "#ffffff");
  K.box(W, -20.6, -5.6, 2, 3.2);
  B.add(new T.BoxGeometry(2, 0.08, 0.9), V(-16.4, U + 0.8, -6.8), null, 1, "#c89a6a"); [[-17.3, -7.2], [-15.5, -7.2], [-17.3, -6.4], [-15.5, -6.4]].forEach(function (p) { B.add(new T.BoxGeometry(0.08, 0.8, 0.08), V(p[0], U + 0.4, p[1]), null, 1, "#c89a6a"); }); K.box(W, -16.4, -6.8, 2, 0.9);
  B.add(new T.BoxGeometry(1.6, 1.2, 0.7), V(BX, U + 0.6, -7.4), null, 1, "#e0b880"); [0.35, 0.75].forEach(function (y) { B.add(new T.BoxGeometry(1.4, 0.32, 0.05), V(BX, U + y, -7.02), null, 1, "#d0a870"); });
  B.add(new T.BoxGeometry(0.6, 0.6, 0.6), V(-21.2, U + 0.3, -7.1), null, 1, "#e0b880");
  // the playroom: a toy tractor, beanbags, a toy castle, stuffed animals, paper butterflies in the window
  [["#ff7a8a", -13.6, -6.4], ["#7ac8ff", -12.2, -6.6], ["#ffd84a", -9.4, -5.8]].forEach(function (b) { B.add(new T.SphereGeometry(0.55, 14, 10), V(b[1], U + 0.35, b[2]), null, [1, 0.6, 1], b[0]); K.round(W, b[1], b[2], 0.55); });
  B.add(new T.BoxGeometry(0.7, 0.35, 0.45), V(-10, U + 0.25, -2.4), null, 1, "#3a9a3a"); [[-10.25, -2.6], [-9.75, -2.6], [-10.25, -2.2], [-9.75, -2.2]].forEach(function (w) { B.add(new T.CylinderGeometry(0.12, 0.12, 0.08, 12), V(w[0], U + 0.12, w[1]), [Math.PI / 2, 0, 0], 1, "#2a2a2a"); });
  B.add(new T.BoxGeometry(1.4, 0.8, 1.0), V(-13.4, U + 0.4, -2), null, 1, "#c8c0e8"); [[-14, -1.6], [-12.8, -1.6], [-14, -2.4], [-12.8, -2.4]].forEach(function (t) { B.add(new T.CylinderGeometry(0.18, 0.18, 1.2, 10), V(t[0], U + 0.6, t[1]), null, 1, "#b8b0e0"); B.add(new T.ConeGeometry(0.24, 0.4, 10), V(t[0], U + 1.4, t[1]), null, 1, "#e85a8a"); }); K.box(W, -13.4, -2, 1.6, 1.2);
  B.add(new T.SphereGeometry(0.3, 12, 10), V(-9.2, U + 0.3, -7.2), null, 1, "#a8784a"); B.add(new T.SphereGeometry(0.2, 12, 10), V(-9.2, U + 0.7, -7.2), null, 1, "#a8784a");
  B.add(new T.BoxGeometry(3, 0.04, 2.4), V(PX, U + 0.03, -3.6), null, 1, "#ffcf6a");   // a sunny rug
  // ---- the staircase up the left wall of the living room, and the landing
  for (gi = 0; gi < 12; gi++) { var sz = 3.4 - gi * 0.7, sy = (gi + 1) * U / 12; B.add(new T.BoxGeometry(2.4, sy, 0.72), V(-6.8, sy / 2, sz - 0.35), null, 1, gi % 2 ? "#b8885a" : "#a87a4e"); }
  B.add(new T.BoxGeometry(2.4, U, 2.4), V(-6.8, U / 2, -6.2), null, 1, "#a87a4e");
  B.add(new T.BoxGeometry(0.08, 0.08, 9), V(-5.55, U * 0.55 + 0.9, -1), [Math.atan2(U, 8.4), 0, 0], 1, "#f4f0e8");   // banister
  // ---- downstairs: the living room and the kitchen
  K.room(B, null, { x: -2, z: -2, w: 12, d: 12, floor: "#a87a4e", floor2: "#9c6e44", wall: "#f2e6d0", left: false, right: false });
  K.room(B, W, { x: 10, z: -2, w: 12, d: 12, floor: "#e8e0d0", floor2: "#d8d0c0", wall: "#f8f0dc", left: false });
  K.box(W, -2, -8, 12, 0.6);
  B.add(new T.BoxGeometry(0.3, 3.4, 7), V(4, 1.7, -4.5), null, 1, "#f2e6d0"); K.box(W, 4, -4.5, 0.6, 7);
  // living room: settee with Grandma's blanket, the credenza, a TV, the rug, holiday lights
  B.add(new T.BoxGeometry(3.4, 0.5, 1.1), V(-1, 0.35, 1.2), null, 1, "#6a8ac8"); B.add(new T.BoxGeometry(3.4, 0.8, 0.3), V(-1, 0.8, 1.7), null, 1, "#5a7ab8");
  B.add(new T.BoxGeometry(0.3, 0.7, 1.1), V(-2.6, 0.5, 1.2), null, 1, "#5a7ab8"); B.add(new T.BoxGeometry(0.3, 0.7, 1.1), V(0.6, 0.5, 1.2), null, 1, "#5a7ab8");
  for (var i = 0; i < 6; i++) B.add(new T.BoxGeometry(0.5, 0.06, 1.2), V(-2.2 + i * 0.5, 0.62, 1.1), null, 1, ["#c83a3a", "#3a9a4a"][i % 2]);   // the crocheted blanket
  K.box(W, -1, 1.3, 3.6, 1.3);
  K.rug(B, -1, -2.5, 5, 3.4, "#c87a4a", "#e0a070");
  B.add(new T.BoxGeometry(3, 0.9, 0.7), V(-3.4, 0.45, -7.4), null, 1, "#7a4a2a"); K.box(W, -3.4, -7.4, 3, 0.8);   // the credenza
  B.add(new T.BoxGeometry(2.4, 0.7, 0.5), V(1.6, 0.35, -7.5), null, 1, "#3a3a40"); B.add(new T.BoxGeometry(2.6, 1.5, 0.12), V(1.6, 1.5, -7.55), null, 1, "#1a1a1e"); K.box(W, 1.6, -7.5, 2.6, 0.7);
  // kitchen: counters, the stove, the fridge, the table
  B.add(new T.BoxGeometry(8, 0.95, 0.9), V(10, 0.47, -7.3), null, 1, "#f4f0e8"); B.add(new T.BoxGeometry(8, 0.08, 1), V(10, 0.98, -7.3), null, 1, "#5a5a60"); K.box(W, 10, -7.3, 8, 1);
  B.add(new T.BoxGeometry(1.2, 2.2, 0.9), V(14.6, 1.1, -7.3), null, 1, "#e8ecf0");
  B.add(new T.BoxGeometry(1.3, 0.04, 0.8), V(8.5, 1.03, -7.3), null, 1, "#1a1a1e");
  K.table(B, W, 10, -1.5, 3, 1.6, 0.8, "#b8885a"); [[8.8, -0.4, Math.PI], [11.2, -0.4, Math.PI], [8.8, -2.6, 0], [11.2, -2.6, 0]].forEach(function (c) { K.chair(B, c[0], c[1], c[2], "#9a6a42"); });
  // the front yard: lawn, path, mailbox, fence, and the street with the neighbors' houses
  B.add(new T.BoxGeometry(46, 0.06, 0.2), V(-3, 0.03, 15.3), null, 1, "#d8d0c0");
  for (i = 0; i < 4; i++) B.add(new T.BoxGeometry(1.2, 0.05, 1.2), V(-4, 0.03, 5.5 + i * 2.4), null, 1, "#d8c8b0");
  B.add(new T.BoxGeometry(60, 0.04, 6), V(-3, 0.02, 19), null, 1, "#4a4a50");
  for (i = 0; i < 18; i++) B.add(new T.BoxGeometry(0.12, 1, 0.12), V(-19 + i * 1.9, 0.5, 4.6), null, 1, "#f4f0e8");
  B.add(new T.BoxGeometry(34, 0.08, 0.06), V(-3, 0.85, 4.6), null, 1, "#f4f0e8");
  B.add(new T.BoxGeometry(0.15, 1.1, 0.15), V(1, 0.55, 14), null, 1, "#5a5a5a"); B.add(new T.BoxGeometry(0.5, 0.35, 0.3), V(1, 1.2, 14), null, 1, "#3a5aa8");
  [[-18, 28, "#e8c8a0", "#8a4a3a"], [-4, 30, "#f0e0c8", "#5a6a8a"], [10, 28, "#d8e0e8", "#7a3a3a"]].forEach(function (h) {
    B.add(new T.BoxGeometry(9, 4, 6), V(h[0], 2, h[1]), null, 1, h[2]);
    B.add(new T.ConeGeometry(7, 3, 4), V(h[0], 5.5, h[1]), [0, Math.PI / 4, 0], [1, 1, 0.7], h[3]);
  });
  K.addPalm(B, -26, 0, 26, 1.2, r); K.addPalm(B, 20, 0, 25, 1.1, r);
  B.add(new T.SphereGeometry(4, 20, 14), V(0, -0.2, -60), null, [14, 4, 4], "#c8a078");   // Camelback mountains, far away
  scene.add(B.build());
  var gr = C.grass({ n: 2600, x0: -20, x1: 14, z0: 5, z1: 15, colors: ["#6aaa4a", "#5a9a3e", "#7ab852"], h: 0.4, seed: 8, inside: function (x, z) { return Math.abs(x + 4) > 0.8; } }); scene.add(gr);
  // the forsythia bush by the mailbox (it becomes a palm tree on the strange Saturday)
  var bush = new T.Group(); bush.position.set(2.6, 0, 13.6); scene.add(bush); K.round(W, 2.6, 13.6, 0.9);
  for (i = 0; i < 9; i++) { var a = i / 9 * 6.28; var st = mesh(new T.CylinderGeometry(0.02, 0.04, 1.6, 4), std("#7a5a3a"), Math.cos(a) * 0.2, 0.7, Math.sin(a) * 0.2); st.rotation.set(Math.sin(a) * 0.4, 0, Math.cos(a) * 0.4); bush.add(st); }
  var palm = new T.Group(); palm.position.copy(bush.position); scene.add(palm); var PB = K.Batch({ r: 0.8 }); K.addPalm(PB, 0, 0, 0, 0.55, r); palm.add(PB.build()); palm.visible = false;
  // the snow patch on the lawn (the very first strange thing)
  var snowPatch = mesh(new T.CircleGeometry(1.4, 28), std("#ffffff", { r: 0.9 }), -9, 0.05, 10); snowPatch.rotation.x = -Math.PI / 2; scene.add(snowPatch); snowPatch.visible = false;
  var flakes = C.field({ n: 60, r: 1.4, y0: 0, y1: 6, size: 0.18, color: "#ffffff", vy: -0.6, wander: 0.15 }); flakes.position.set(-9, 0, 10); scene.add(flakes); K.tickable(W, flakes); flakes.visible = false;
  // the juniper wreath on the front window, brass candlesticks, holiday lights
  var wreath = mesh(new T.TorusGeometry(0.4, 0.12, 8, 20), std("#2a6a3a"), -1, 2.3, -7.8); scene.add(wreath);
  var candle = mesh(new T.CylinderGeometry(0.06, 0.1, 0.4, 10), std("#d8a83a", { m: 0.8, r: 0.25 }), -4.6, 1.1, -7.4); scene.add(candle);
  var angel = mesh(new T.ConeGeometry(0.12, 0.35, 10), std("#f4f0e8", { r: 0.3 }), -3.4, 1.08, -7.4); scene.add(angel);
  var bowl = mesh(new T.SphereGeometry(0.2, 12, 8, 0, 6.28, 0, 1.6), std("#2a6ad8", { r: 0.1, m: 0.3 }), -2.4, 1.0, -7.4); scene.add(bowl);
  var lights = [];
  for (i = 0; i < 14; i++) { var lb = C.glowSprite(["#ff5a5a", "#5aff7a", "#ffd84a", "#5ab8ff"][i % 4], 0.5, 0.9); lb.position.set(-5.5 + i * 0.7, 3.0 + Math.sin(i) * 0.1, -7.7); scene.add(lb); lights.push(lb); }
  // the people of the house (they can't see Kuromi, mostly)
  var mom = TEAM.buildPerson({ hair: "wavy", hairColor: "#5a3a22", top: "#c84a6a", eyes: "#4a6a3a", scale: 1.2 });
  var dad = TEAM.buildPerson({ hair: "messy", hairColor: "#4a3020", top: "#3a6a9a", glasses: "#2a2a2a", eyes: "#4a3a2a", scale: 1.25 });
  mom.position.set(9, 0, -5.8); mom.rotation.y = Math.PI; dad.position.set(-1, 0.25, 1.25); dad.rotation.y = Math.PI;
  scene.add(mom); scene.add(dad);
  W.ticks.push(function (t, dt) { CAST.animate(mom, dt); CAST.animate(dad, dt); lights.forEach(function (l, k) { l.material.opacity = 0.6 + Math.sin(t * 3 + k) * 0.35; }); });
  // night: the web of threads in the sky, and the Tangler at its middle
  var web = new T.Group(); web.position.set(-10, 34, -70); scene.add(web); web.visible = false;
  var WC = ["#ffd36b", "#c8d8ff", "#9ad8ff", "#ff9ad0", "#a8ff9a"];
  for (i = 0; i < 16; i++) { var aa = i / 16 * Math.PI * 2; web.add(C.thread([V(0, 0, 0), V(Math.cos(aa) * 30, Math.sin(aa) * 18, 0), V(Math.cos(aa + 0.2) * 70, Math.sin(aa + 0.2) * 40, 5)], WC[i % 5], { r: 0.12, op: 0.6 })); }
  for (var ring = 1; ring <= 5; ring++) { var pts = []; for (i = 0; i <= 32; i++) { var a2 = i / 32 * Math.PI * 2; pts.push(V(Math.cos(a2) * ring * 9, Math.sin(a2) * ring * 5.5, 0)); } web.add(C.thread(pts, WC[ring % 5], { r: 0.08, op: 0.45, closed: true })); }
  var tangler = CAST.buildTangler(); tangler.scale.setScalar(4.5); tangler.position.set(0, -8, 2); web.add(tangler);
  W.ticks.push(function (t, dt) { if (web.visible) { CAST.animate(tangler, dt); web.rotation.z = Math.sin(t * 0.1) * 0.03; } });

  // ---- the times of day
  var TIMES = {
    day: { top: "#4a8ae8", mid: "#bcdcff", bot: "#f8e8d0", stars: 0, hemi: 0.6, sunI: 1.0, sunC: "#fff0d4", fog: "#f0e4d0", sunSize: 1, lamps: 0 },
    morning: { top: "#6a9ae0", mid: "#ffd8b0", bot: "#ffe8c8", stars: 0, hemi: 0.6, sunI: 0.95, sunC: "#ffd8a8", fog: "#f8e0c8", sunSize: 1.2, lamps: 0.3 },
    evening: { top: "#2a2a6a", mid: "#e88a6a", bot: "#ffc890", stars: 0.3, hemi: 0.45, sunI: 0.6, sunC: "#ffa868", fog: "#c88a7a", sunSize: 1.6, lamps: 1.2 },
    night: { top: "#04061a", mid: "#141a44", bot: "#2a2a4a", stars: 1.3, hemi: 0.3, sunI: 0.35, sunC: "#8aa0e8", fog: "#141a3a", sunSize: 0, lamps: 1.6 },
  };
  var lamp1 = new T.PointLight("#ffc880", 0, 14, 2); lamp1.position.set(-1, 2.8, -2); scene.add(lamp1);
  var lamp2 = new T.PointLight("#ffd8a0", 0, 12, 2); lamp2.position.set(-15, U + 2.6, -3); scene.add(lamp2);
  var lamp3 = new T.PointLight("#ffe0b0", 0, 12, 2); lamp3.position.set(10, 2.8, -3); scene.add(lamp3);
  W.lamps = [lamp1, lamp2, lamp3];
  W.vivOverride = 1;
  W.vivid.add(scene);
  function setTime(n) { K.retime(W, TIMES[n]); web.visible = n === "night"; }

  // ---- spring: flowers along the fence, butterflies, birds, clouds; the Festival chest by the garage
  LIFE.garden(W, { flowers: { n: 900, x0: -20, x1: 14, z0: 5, z1: 15, colors: ["#ff7ab8", "#ffd84a", "#ffffff", "#a87aff", "#ff9a3a"], seed: 21, inside: function (x, z) { return Math.abs(x + 1) > 1.2 && z > 5.4; } },
    butterflies: { x: -3, z: 10, r: 9, n: 12 }, birds: { x: 0, z: -10 }, clouds: { n: 8, y: 60 } });
  var chest = new T.Group(); chest.position.set(-13, 0, 4.2); scene.add(chest); K.box(W, -13, 4.2, 1.8, 1.1);
  chest.add(mesh(new T.BoxGeometry(1.6, 0.8, 0.9), std("#8a5a2a"), 0, 0.4, 0)); chest.add(mesh(new T.BoxGeometry(1.7, 0.12, 1.0), std("#d8a83a", { m: 0.7, r: 0.3 }), 0, 0.84, 0));
  var evilBox = mesh(new T.BoxGeometry(0.35, 0.3, 0.35), std("#3a2a4a"), 0.3, 1.05, 0.1); chest.add(evilBox);
  var evilTag = K.sign("DO NOT OPEN\nVERY EVIL", { w: 0.8, tw: 256, th: 160, size: 36, bg: "#f8f0dc", color: "#a01e3a" }); evilTag.position.set(0.3, 1.45, 0.3); chest.add(evilTag);
  // festival bunting across the street
  for (i = 0; i < 18; i++) { var fl = mesh(new T.ConeGeometry(0.22, 0.4, 3), std(["#ff5a8a", "#ffd84a", "#5ab8ff", "#5ad86a"][i % 4]), -18 + i * 2, 3.8 - Math.sin(i / 17 * Math.PI) * 0.5, 16.2); fl.rotation.x = Math.PI; scene.add(fl); }
  mom.visible = false; dad.visible = false;
  var notebook = new T.Group(); notebook.position.set(-16.4, U + 0.86, -6.8); scene.add(notebook); notebook.add(mesh(new T.BoxGeometry(0.6, 0.04, 0.45), std("#f8f4ea"))); notebook.add(mesh(new T.BoxGeometry(0.62, 0.02, 0.47), std("#5a3ab0"), 0, -0.03, 0));   // in this chapter Mom and Dad walk around (they're NPCs)

  // ======================================================================== A. the box marked evil: jar the Jumblies on the driveway
  var jumA = LIFE.jumblies(scene, V(-15, 0, 9.5), { n: 10, r: 4 });
  W.ticks.push(function (t, dt) { if (jumA.active) jumA.tick(t, dt); });
  var jars = [];
  for (i = 0; i < 10; i++) { var jr = mesh(new T.CylinderGeometry(0.2, 0.2, 0.42, 14), new T.MeshStandardMaterial({ color: "#d8f0ff", transparent: true, opacity: 0.35, roughness: 0.05 }), -19.2 + i * 0.5, 0.21, 6.2); jr.castShadow = false; scene.add(jr); jars.push(jr); }
  var jarFill = jars.map(function (j) { var f = C.glowSprite(CAST.JCOL[jars.indexOf(j) % 7], 0.5, 0); f.position.copy(j.position); scene.add(f); return f; });
  var stA = K.stage(W, {
    at: [-12, 12], face: [-15, 0.6, 9], cam: [-9.5, 5.6, 17.5, -15, 0.4, 8.5],
    begin: function () { jumA.reset(); evilBox.rotation.x = -1.2; C.burst(scene, V(-12.7, 1.3, 4.3), { color: "#ff7ab8", n: 120, speed: 7 }); AUDIO.sfx("giggle"); return wait(0.4); },
    choose: LIFE.whackChoose(jumA),
    target: function () { return jumA.current ? jumA.current.j.position.clone().add(V(0, 0.5, 0)) : V(-15, 1, 9); },
    hit: function (i) { var q = jumA.current; jarFill[i - 1].material.opacity = 0.9; return LIFE.pop(scene, q, jars[i - 1].position.clone().add(V(0, 0.2, 0))); },
    reset: function () { jumA.reset(); jarFill.forEach(function (f) { f.material.opacity = 0; }); evilBox.rotation.x = 0; },
    done: function () { jumA.finish(); jumA.active = false; jarFill.forEach(function (f) { f.material.opacity = 0.9; }); evilBox.rotation.x = -1.2; },
  });

  // ======================================================================== B. mixed-up breakfast: ten kitchen labels knocked crooked
  var LBL = [["KLIM", "MILK"], ["LACERE", "CEREAL"], ["SGGE", "EGGS"], ["TOSATER", "TOASTER"], ["NUFFMIS", "MUFFINS"], ["HONYE", "HONEY"], ["JIEUC", "JUICE"], ["NANABAS", "BANANAS"], ["GURAS", "SUGAR"], ["WAFFELS", "WAFFLES"]];
  var LPOS = [[13.2, 1.6, -6.85], [6.4, 1.35, -6.9], [7.4, 1.35, -6.9], [8.6, 1.35, -6.9], [9.8, 1.35, -6.9], [10.8, 1.35, -6.9], [11.8, 1.35, -6.9], [9.2, 1.1, -1.2], [10.4, 1.1, -1.2], [11.2, 1.1, -1.8]];
  var labels = LBL.map(function (l, k) {
    var g = new T.Group(); g.position.set(LPOS[k][0], LPOS[k][1], LPOS[k][2]); scene.add(g);
    var box2 = mesh(new T.BoxGeometry(0.45, 0.55, 0.3), std(["#f4f4f8", "#e8a040", "#f8f0dc", "#c8c8d0", "#d89a5a", "#e8b030", "#ff9a3a", "#ffe04a", "#ffffff", "#e8c890"][k])); box2.position.y = 0.0; if (k < 7) g.add(box2);
    function tag(txt, bg) { var t = K.sign(txt, { w: 0.7, tw: 256, th: 96, size: 52, bg: bg, color: "#2a1a10" }); t.position.set(0, 0.5, 0.2); return t; }
    var bad = tag(l[1], "#ffb0c8"), good = tag(l[1], "#c8f0d0"); bad.rotation.z = [0.55, -0.6, 0.4][k % 3]; bad.position.x = [0.08, -0.08, 0.05][k % 3]; good.visible = false; g.add(bad); g.add(good);
    return { g: g, bad: bad, good: good };
  });
  var stB = K.stage(W, {
    at: [9.6, -3.6], face: [9.6, 1.2, -7], cam: [10.4, 3.8, 1.6, 9.8, 1.0, -6.4],
    target: function (i) { return labels[i].g.position.clone().add(V(0, 0.5, 0)); },
    hit: function (i) { var L = labels[i - 1]; AUDIO.sfx("pop"); return tw(0.5, function (k) { L.g.rotation.y = k * Math.PI * 2; if (k > 0.5) { L.bad.visible = false; L.good.visible = true; } }).then(function () { C.burst(scene, L.g.position.clone().add(V(0, 0.5, 0)), { color: "#7ae0a0", n: 30, speed: 4 }); }); },
    reset: function () { labels.forEach(function (L) { L.bad.visible = true; L.good.visible = false; }); },
    done: function () { labels.forEach(function (L) { L.bad.visible = false; L.good.visible = true; }); },
  });

  // ======================================================================== C. the topsy-turvy street: ten signs knocked crooked along the cul-de-sac
  var SIG = [["PRETTPIMEN VERDI", "PEPPERMINT DRIVE"], ["POTS", "STOP"], ["WLOS", "SLOW"], ["OLHCOS NOZE", "SCHOOL ZONE"], ["LIMA", "MAIL"], ["TROEGA", "ORTEGA"], ["NOSDREHEN", "HENDERSON"], ["ODG KRAP", "DOG PARK"], ["SUB TOPS", "BUS STOP"], ["WECOLEM!", "WELCOME!"]];
  var signs = SIG.map(function (sg, k) {
    var g = new T.Group(), x = -18 + k * 3.6, z = 15.4; g.position.set(x, 0, z); scene.add(g); K.round(W, x, z, 0.3);
    g.add(mesh(new T.CylinderGeometry(0.05, 0.05, 2.2, 8), std("#8a8a90", { m: 0.6 }), 0, 1.1, 0));
    var bad = K.sign(sg[1], { w: 1.6, tw: 512, th: 128, size: 60, bg: "#ffd0e0", color: "#5a1a3a" }), good = K.sign(sg[1], { w: 1.6, tw: 512, th: 128, size: 60, bg: k === 1 ? "#d83a3a" : "#2a8a4a", color: "#ffffff" });
    bad.rotation.z = [0.6, -0.65, 0.45][k % 3]; bad.position.y = good.position.y = 2.1; bad.position.z = good.position.z = 0.06; good.visible = false; g.add(bad); g.add(good);
    return { g: g, bad: bad, good: good };
  });
  var stC = K.stage(W, {
    at: [-2, 11.5], face: [-2, 1.6, 16], cam: [-2, 5.4, 6.2, -2, 1.4, 16],
    target: function (i) { return signs[i].g.position.clone().add(V(0, 2.1, 0)); },
    hit: function (i) { var S2 = signs[i - 1]; AUDIO.sfx("place"); return tw(0.6, function (k) { S2.g.rotation.y = k * Math.PI * 2; if (k > 0.5) { S2.bad.visible = false; S2.good.visible = true; } }).then(function () { C.burst(scene, S2.g.position.clone().add(V(0, 2.1, 0)), { color: "#ffe68a", n: 30, speed: 4 }); }); },
    reset: function () { signs.forEach(function (S2) { S2.bad.visible = true; S2.good.visible = false; }); },
    done: function () { signs.forEach(function (S2) { S2.bad.visible = false; S2.good.visible = true; }); },
  });
  W.stages = [stA, stB, stC];
  W.spawn = { x: -1, z: 9, face: Math.PI };
  W.letterSpots = [[-19, 0.4], [-3, -4.5], [12, 2], [-12, 10.5], [7, 11], [-11.5, -5]];
  W.hatSpot = [13.5, 12.5];   // the cowboy hat, by the neighbors' palm tree
  W.setStage = function () { setTime("day"); bush.visible = true; palm.visible = false; };
  W.reset = function () { snowPatch.visible = false; flakes.visible = false; };
  W.look = { bloom: 0.3, vig: 0.28, warm: 0.04 };
  W.objs = { mom: mom, dad: dad, setTime: setTime, chest: chest, evilBox: evilBox, notebook: notebook };
  return W;
});
