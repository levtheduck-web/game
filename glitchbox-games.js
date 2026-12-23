// ══════════════════ GLITCHBOX GAME CATALOG + THUMBNAILS ══════════════════
// Shared by the hub (index.html) and the framed play page (play.html) so the
// roster and its canvas art only ever live in one place.

const GAMES=[
  {name:'STORM CHASER',       file:'storm-chaser.html',           emoji:'🌪️',color:['#1b2a38','#f2b92b'],category:'multiplayer',tags:['new','hot','mp'],blurb:'Drive a storm-chasing minivan straight into tornadoes with up to 3 friends. Slam steel spikes into the ground, ride it out, pump the pressure and fire up the eye to kill it. Pull people out of wrecked houses, fit out the truck or buy an armored one, and wipe all 27 tornadoes off the planet'},
  {name:'STRANDED',           file:'stranded.html',               emoji:'🏝️',color:['#1d3b3a','#e0a458'],category:'multiplayer',tags:['new','hot','mp'],blurb:'Washed up on an island with up to 3 friends. Loot the wreck, make tools, chop, mine, cook and boil water, fight off boars, wild dogs and snakes, dodge tigers, crocs, komodo dragons, wasps and lightning, build a log cabin, grow a garden, fish, build steam-powered machines and guns, and find out why no ship will ever come for you. The only way off is hidden deep under the island'},
  {name:'LONG HAUL',          file:'long-haul.html',              emoji:'✈️',color:['#140d0b','#ffb000'],category:'multiplayer',tags:['new','hot','mp'],blurb:'Crew a B-2 bomber with up to 4 friends, or alone with the autopilot. Walk the plane in first person: fly it, open the bomb bay, throw chaff at missiles, call the tanker and plug into its boom, put out engine fires, grab a coffee and use the toilet on the long way there'},
  {name:'One for the Road',   file:'one-for-the-road.html',       emoji:'🍸',color:['#2a1412','#c9a04e'],category:'multiplayer',tags:['new','hot','mp'],blurb:'Mix a cocktail at the bar, knock back 5 to 10 shots, then race the long way home through the night on it. Every spirit gives your car a perk, every shot makes the drive wilder. Race up to 7 friends or the CPU'},
  {name:'Last Train',         file:'last-train.html',             emoji:'🚂',color:['#06080e','#2a1a0c'],category:'strategy',   tags:['new','hot'],blurb:'Drive the last train out before the front catches you. Shovel coal, keep the carriages warm and choose who gets a seat.'},
  {name:'OVERSTRIDE',         file:'overstride.html',            emoji:'👟',color:['#c8432b','#c9ff3b'],category:'multiplayer',tags:['new','hot','mp'],blurb:'First-person foot race with Sonic Boots and Chrono Spine. Sprint smart, hurdle clean, race 2-8 friends.'},
  {name:'PING',               file:'ping.html',                  emoji:'🔊',color:['#000000','#7fd6c8'],category:'multiplayer',tags:['new','hot','mp'],blurb:'Co-op horror in total darkness, in first person. You only see what your sounds bounce off, and the thing down there hears every one of them, even your real voice if you turn on your mic. Clap to light the room for your friends, or stay quiet and stay alive. 2-8 online or solo'},
  {name:'Night Market',       file:'night-market.html',          emoji:'🏮',color:['#17122b','#e2453c'],category:'multiplayer',tags:['new','hot','mp'],blurb:'Cook by hand on a busy night street, toss the wok, steal the crowd, sneak into rival yards. 2-8 online.'},
  {name:'Low Tide',           file:'low-tide.html',              emoji:'🏰',color:['#efd9a7','#1f8a8a'],category:'multiplayer',tags:['new','hot','mp'],blurb:'Build a sandcastle with friends before the tide comes in. Dig a moat, wet and pat the walls, and keep the flag dry while every tide comes in higher. 2 to 6 online, or solo with CPU helpers.'},
  {name:'Carry the Couch',    file:'carry-the-couch.html',       emoji:'🛋️',color:['#c99c63','#ee6a22'],category:'multiplayer',tags:['new','hot','mp'],blurb:'Grab an end, lift together, pivot through the door. Get it in the van before it leaves. 2-4 friends or you and a CPU buddy.'},
  {name:'Five Nights at Monkes',file:'five-nights-at-monkes.html',emoji:'🐒',color:['#0b120c','#2a1a08'],category:'multiplayer',tags:['new','hot','mp'],blurb:'Night keeper at a jungle play place. Listen for the monkes, shut the doors, feed Clappy a banana and make it to 6 AM. Split the jobs with up to 4 friends, or let one friend BE the monkes'},
  {name:'Moving Mountains',   file:'moving-mountains.html',       emoji:'⛰️',color:['#3d7fd0','#9fd36a'],category:'simulation', tags:['new','hot','mp'],blurb:'A 2,700,000,000-rock mountain is ruining Mr. Grumbleton\'s sunset. Get rid of it. You start with a spoon, then work up to pickaxes, C4, dump trucks and diggers. Bring friends with a room code, or download it for Windows and Mac'},
  {name:'Soap Rocket',        file:'soap-rocket.html',            emoji:'🧼',color:['#bfe6ff','#ffd6ea'],category:'multiplayer',tags:['new','hot','mp'],blurb:'Make your perfect soap in the Soap Lab: oils, mold, colour and mix-ins. Then strap a rocket on it and race it around a slippery bathroom. Up to 8 friends online'},
  {name:'Inheritance',        file:'inheritance.html',            emoji:'👑',color:['#120d17','#2c2134'],category:'action',     tags:['new','hot'],blurb:'Die, and you come back as the boss. Your next self has to beat your old spells and habits.'},
  {name:'Mog Academy',        file:'mog-academy.html',            emoji:'🗿',color:['#3a0816','#5c1022'],category:'multiplayer',tags:['new','hot','mp'],blurb:'Pick a pose, read your rival, mog them. Train from NPC to Chad, beat Chadwick at prom and ascend. 2 to 8 friends online, or solo'},
  {name:'Rocket Roadster',    file:'rocket-roadster.html',        emoji:'🏎️',color:['#2b1418','#d06a3a'],category:'multiplayer',tags:['new','hot','mp'],blurb:'Drive, hop and fly rocket cars on 5 tracks. Pick the Roadster, the winged Skylark, the Mammoth tank, Mercury, the liquid metal car that rides on friends, or the Splitter, which leaves an echo of itself 2 seconds behind to swap back into, each with its own Q trick, earn upgrades, race up to 7 friends to the landing pad, hold the summit in King of the Pad, or all share one car with a control each. Works on phones and tablets too'},
  {name:'Frontline',          file:'frontline.html',              emoji:'🦾',color:['#070a1c','#2a1622'],category:'multiplayer',tags:['new','hot','mp'],blurb:'Start as a regular soldier. Level up, bolt on robot parts and push the machines back with friends or CPU squadmates. 1 to 4 players'},
  {name:'Tank War 3D',        file:'tank-war-3d.html',            emoji:'🪖',color:['#0b1a10','#1c3a52'],category:'multiplayer',tags:['new','hot','mp'],blurb:'Tanks, ships and jets in 7v7 battles over cliffs and canyons. Fight the CPU or your friends online.'},
  {name:'Haymaker',           file:'haymaker.html',               emoji:'🥊',color:['#160805','#2e1206'],category:'multiplayer',tags:['new','hot','mp'],blurb:'3D boxing with superpowers. Charge up a HAYMAKER, block at the last second and knock your friends out. 12 fighters, a secret boss, make your own fighter, fight on a beach or in space. Play the CPU, a friend on one keyboard, or online 1v1'},
  {name:'Car Mechanic',       file:'car-mechanic.html',           emoji:'🔧',color:['#1b1d20','#2a2014'],category:'multiplayer',tags:['new','hot','mp'],blurb:'Run a garage: find the fault, fix it right, get paid. Race friends on the same broken cars.'},
  {name:'Heist Crew',         file:'heist-crew.html',             emoji:'💰',color:['#05070c','#162036'],category:'multiplayer',tags:['new','hot','mp'],blurb:'Plan the job, sneak past guards and cameras, crack the vault and make the van. Hacker, locksmith, muscle, lookout. 1 to 4 players'},
  {name:'Bomb Squad',         file:'bomb-squad.html',             emoji:'💣',color:['#141617','#2a1410'],category:'multiplayer',tags:['new','hot','mp'],blurb:'One of you has a ticking bomb. Everyone else has the manual. Talk fast. 2-8 players online, or practice alone.'},
  {name:'Midnight Post',      file:'midnight-post.html',          emoji:'🔦',color:['#07090a','#1a140a'],category:'puzzle',     tags:['new','hot'],blurb:'Guard the gate from midnight to six. Check papers, shine your torch, and catch the Hollows wearing soldiers\' faces'},
  {name:'Imposter',           file:'imposter.html',               emoji:'🕵️',color:['#0e0610','#200a14'],category:'multiplayer',tags:['new','hot','mp'],blurb:'Everyone knows the secret word except one. Give clues, find the faker. 3 to 16 players'},
  {name:'Most Likely To',     file:'most-likely-to.html',         emoji:'🫵',color:['#120c06','#22101c'],category:'multiplayer',tags:['new','hot','mp'],blurb:'Who\'s most likely to…? Everyone votes, the winner gets crowned. 3 to 16 players'},
  {name:'Rhyme Bomb',         file:'rhyme-bomb.html',             emoji:'💣',color:['#0c0614','#24100a'],category:'multiplayer',tags:['new','hot','mp'],blurb:'Pass the bomb round the table with a rhyme before the fuse burns out. 2 to 8 players, online or one device'},
  {name:'Be the Dungeon',     file:'be-the-dungeon.html',         emoji:'🕳️',color:['#0a0508','#1e0a12'],category:'strategy',   tags:['new','hot'],price:150,blurb:'You are the dungeon. Dig, trap, and leave no witnesses, because the guild learns.'},
  {name:'Idle Universe',      file:'idle-universe.html',          emoji:'🌌',color:['#04030c','#140b2c'],category:'simulation', tags:['new','hot'],blurb:'Tap a speck of light into stars, planets and minds, then crunch it all and start again.'},
  {name:'Shape Conquest',     file:'shape-conquest.html',         emoji:'🌍',color:['#0d1624','#152238'],category:'strategy',   tags:['new','hot'],blurb:'Pick a real country and conquer the world on a war-room map: fronts, supply, pacts and the bomb'},
  {name:'Scrawl',             file:'scrawl.html',                 emoji:'🖍️',color:['#0a0614','#1c1030'],category:'multiplayer',tags:['new','hot','mp'],blurb:'One player draws, everyone races to guess the word - 2 to 8 players, or put it on a TV and play with phones'},
  {name:'Gridlock',           file:'gridlock.html',               emoji:'\u26a1',color:['#04060e','#0a1a34'],category:'multiplayer',tags:['new','hot','mp'],price:100,blurb:'Three to eight light cycles, one grid, nobody stops'},
  {name:'Patch Notes',        file:'patch-notes.html',            emoji:'🩹',color:['#07090c','#121922'],category:'strategy',   tags:['new','hot'],blurb:'Card battler where you write the balance patches. Nerf FIRE and you nerf your own FIRE too.'},
  {name:'Seven Liars',         file:'seven-liars.html',            emoji:'🕶️',color:['#0b0a0c','#2a1c13'],category:'puzzle',     tags:['new','hot'],blurb:'Seven suspects, one body, three liars. Take statements, search the house, spot the planted clue, then name the killer.'},
  {name:'Fatespine',           file:'fatespine.html',              emoji:'\u23f3',color:['#0c0a08','#d9a441'],category:'action',     tags:['new','hot'],blurb:'Hold R to rewind. The you that you left behind keeps fighting. Change your past to unlock new powers.'},
  {name:'Blast Radius',        file:'blast-radius.html',            emoji:'💥',color:['#03040c','#141d44'],category:'multiplayer',tags:['new','hot','mp'],price:120,blurb:'Lob shells across a hill that falls apart. Wind, craters, nukes. Beat a friend online or take on the CPU.'},
  {name:'Neon Putt',           file:'neon-putt.html',              emoji:'⛳',color:['#04120f','#0a2620'],category:'puzzle',     tags:['new','hot'],price:80,blurb:'Glow-in-the-dark minigolf. 18 holes of windmills, portals, ice and pinball bumpers. Beat par 62.'},
  {name:'Quoridor',            file:'quoridor.html',               emoji:'🧱',color:['#0a1428','#12233f'],category:'strategy',   tags:['new','mp'],blurb:'Race your pawn across the board and wall your friend in. Play online or vs the CPU.'},
  {name:'Pixel War',           file:'pixel-war.html',              emoji:'🪖',color:['#0a1800','#1a3008'],category:'action',     tags:['hot'],blurb:'Drive a tank, fly a B-2 or sail a gunship. Flank the heavy, take the points.'},
  {name:'War Combined',        file:'war-combined.html',           emoji:'🛡️',color:['#180000','#300808'],category:'action',     tags:['hot'],blurb:'64 real machines, one river war. Draw your plays, then take the ground.'},
  {name:'Nuclear DEFCON',      file:'nuclear.html',                emoji:'☢️',color:['#141000','#242000'],category:'strategy',   tags:['hot'],blurb:'Run NORAD. Turn the keys, lift the cover, stop the warheads and disarm the world before your last city goes.'},
  {name:'Spaceship',           file:'spaceship-solo.html',         emoji:'🚀',color:['#07080c','#f2a33a'],category:'action',     tags:['hot'],blurb:'Pick a ship, blast pirates, dock at planets for upgrades and warp across galaxies. Survive a black hole to find the Singularity.'},
  {name:'Spaceship MP',        file:'spaceship-mp.html',           emoji:'🛸',color:['#07080c','#f2a33a'],category:'multiplayer',tags:['mp'],blurb:'Fly together online. Share a code, pick classes, take down capital ships as a crew.'},
  {name:'Red Horizon',         file:'mars-colony.html',            emoji:'🔴',color:['#180400','#301000'],category:'simulation', tags:['new'],blurb:'Build a Mars base that lives through dust storms, meteorites and the cold night'},
  {name:'Untamed',             file:'national-park-tycoon.html',   emoji:'🏞️',color:['#041200','#082400'],category:'simulation', tags:['new']},
  {name:'Virus',               file:'virus.html',                  emoji:'🦠',color:['#efe6d2','#b8321e'],category:'strategy',   tags:['hot'],blurb:'Name a virus, pick where it starts and infect the world before they find a cure. Evolve symptoms and spread, beat the border closures, and race the cure.'},
  {name:'Last Transmission',   file:'last-transmission.html',      emoji:'📡',color:['#040a14','#081424'],category:'adventure',  tags:['new'],blurb:'Wake up early from cryosleep. The ship\'s computer is very calm and very lonely. Pick how you react, find out what happened to the crew, and see all five endings.'},
  {name:'Cheese Heist 3D',     file:'cheese-heist-3d.html',        emoji:'🧀',color:['#1a1500','#2a2200'],category:'action',     tags:[],blurb:'Sneak through a cosy mansion at night, swipe six cheeses and slip out the back door'},
  {name:'Fib Factory',         file:'fib-factory.html',            emoji:'🎭',color:['#1a001a','#2a002a'],category:'multiplayer',tags:['mp']},
  {name:'Speed Stars',         file:'speed-stars.html',            emoji:'🏃',color:['#0d1a3a','#ffd23f'],category:'action',     tags:[],blurb:'100m hurdles in a packed stadium. Tap left and right in rhythm to sprint, jump the hurdles, beat seven CPU runners and chase your best time. Easy mode for little legs.'},
  {name:'DJ',                  file:'dj.html',                     emoji:'🎧',color:['#1c1c1e','#ff7a1a'],category:'other',      tags:[],blurb:'Two decks, a mixer and 16 pads. Beatmatch, scratch, loop and drop real sampled house tracks, or build your own beat.'},
  {name:'Case Board',          file:'case-board.html',             emoji:'🔎',color:['#0a0a0a','#141414'],category:'puzzle',     tags:[],blurb:'Pin the evidence, follow the red string, and work out who had motive, means and opportunity. Solo cases or a friend writes one for you.'},
];

// ── CANVAS DRAWING HELPERS ──
const _F=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
const _C=(c,x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,6.28);c.fill()};
const _L=(c,x1,y1,x2,y2,col,lw=1)=>{c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()};
const _GV=(c,x,y,w,h,...s)=>{const g=c.createLinearGradient(x,y,x,y+h);s.forEach((v,i)=>g.addColorStop(i/(s.length-1),v));c.fillStyle=g;c.fillRect(x,y,w,h)};
const _ST=(c,n=35)=>{for(let i=0;i<n;i++){const x=(i*137.5)%320,y=(i*97.3)%200,s=i%7<1?2:1;c.fillStyle=`rgba(255,255,255,${.3+i%4*.17})`;c.fillRect(x,y,s,s)}};
const _SC=(c)=>{for(let y=0;y<200;y+=4){c.fillStyle='rgba(0,0,0,0.1)';c.fillRect(0,y+2,320,2)}};

// ── THUMBNAIL DRAW FUNCTIONS ──
const DRAW={
'storm-chaser':(c)=>{
  // a cone tornado over a wheat field, the van on the road in front of it
  _GV(c,0,0,320,200,'#22384a','#8d8a7c');
  c.fillStyle='rgba(120,72,48,.75)';c.beginPath();c.ellipse(170,132,74,26,0,0,6.3);c.fill();
  c.fillStyle='#8b8680';c.beginPath();c.moveTo(120,0);c.quadraticCurveTo(150,70,160,134);c.lineTo(178,134);c.quadraticCurveTo(190,70,228,0);c.closePath();c.fill();
  c.fillStyle='#c79a3e';c.fillRect(0,138,320,62);
  c.fillStyle='#3a3b3c';c.beginPath();c.moveTo(150,138);c.lineTo(162,138);c.lineTo(250,200);c.lineTo(60,200);c.closePath();c.fill();
  c.fillStyle='#e9ebe8';c.fillRect(126,150,58,24);c.fillStyle='#1a2126';c.fillRect(132,153,46,9);
  c.fillStyle='#c62b22';c.fillRect(122,156,4,22);c.fillRect(184,156,4,22);
  c.fillStyle='#f2b92b';c.fillRect(140,146,30,4);
},
'stranded':(c)=>{
  // a little island at sunset with a palm, the wreck offshore
  _GV(c,0,0,320,200,'#3a4a78','#f0a070');
  c.fillStyle='#2a8a8a';c.fillRect(0,128,320,72);
  c.fillStyle='#e8cf98';c.beginPath();c.ellipse(170,140,110,20,0,0,6.3);c.fill();
  c.fillStyle='#4a3020';c.fillRect(60,118,70,8);
  c.strokeStyle='#5a3a22';c.lineWidth=5;c.beginPath();c.moveTo(180,138);c.quadraticCurveTo(170,100,190,70);c.stroke();
  c.fillStyle='#2f6b3a';for(let i=0;i<6;i++){c.beginPath();c.ellipse(190+Math.cos(i)*16,70+Math.sin(i)*6,20,5,i,0,6.3);c.fill()}
},
'long-haul':(c)=>{
  // a B-2 crossing a dusk sky, contrails behind, the coast far below
  _GV(c,0,0,320,200,'#2a1c2a','#d2602e');
  c.fillStyle='#160f0e';c.fillRect(0,128,320,72);
  c.fillStyle='#22170f';c.beginPath();c.moveTo(0,130);c.lineTo(60,122);c.lineTo(110,128);c.lineTo(170,118);c.lineTo(240,127);c.lineTo(320,121);c.lineTo(320,134);c.lineTo(0,134);c.closePath();c.fill();
  c.fillStyle='rgba(255,190,90,.8)';[[40,131],[52,129],[150,124],[158,126],[230,129],[262,126]].forEach(([x,y])=>c.fillRect(x,y,1.2,1.2));
  c.fillStyle='#eef0f4';c.beginPath();c.arc(48,28,6,0,6.3);c.fill();
  // contrails
  c.strokeStyle='rgba(245,246,255,.75)';c.lineCap='round';
  [[0,3.5],[1,2.5]].forEach(([i,w])=>{c.lineWidth=w;c.beginPath();c.moveTo(196+i*10,92-i*2);c.quadraticCurveTo(260,70,318,46-i*6);c.stroke();});
  // the flying wing
  c.fillStyle='#0f0d10';c.beginPath();
  c.moveTo(60,104);c.lineTo(160,84);c.lineTo(238,102);c.lineTo(222,106);c.lineTo(206,100);c.lineTo(190,108);c.lineTo(172,102);c.lineTo(160,110);c.lineTo(148,102);c.lineTo(130,108);c.lineTo(114,100);c.lineTo(98,106);c.closePath();c.fill();
  c.fillStyle='#24202a';c.beginPath();c.ellipse(160,90,14,5,0,Math.PI,0);c.fill();
  c.fillStyle='#3a4a5a';c.fillRect(154,86,5,3);c.fillRect(161,86,5,3);
  c.fillStyle='#ff4a3a';c.beginPath();c.arc(62,104,1.4,0,6.3);c.fill();c.fillStyle='#7dff9a';c.beginPath();c.arc(237,102,1.4,0,6.3);c.fill();
  c.font='900 34px "Arial Narrow",Arial,sans-serif';c.textAlign='left';c.fillStyle='#f2ead8';c.fillText('LONG',14,172);c.fillStyle='#ffb000';c.fillText('HAUL',100,172);
},
'night-market':(c)=>{
  // a night street: string lights, three glowing stalls with striped awnings, a little crowd, steam off a wok
  _GV(c,0,0,320,200,'#0b0820','#1d1440','#2a1838');
  for(let i=0;i<9;i++){const x=i*38-6,w=30+(i*17)%22,h=40+(i*29)%50;c.fillStyle='#120d28';c.fillRect(x,96-h,w,h);c.fillStyle='rgba(255,200,120,.5)';for(let k=0;k<6;k++)if((i+k)%3)c.fillRect(x+4+(k%2)*12,100-h+6+(k>>1)*10,5,4)}
  c.strokeStyle='#120d22';c.lineWidth=1.2;c.beginPath();for(let x=0;x<=320;x+=8)c.lineTo(x,22+Math.sin(x/320*Math.PI)*16);c.stroke();
  const bulb=['#ffb547','#e2453c','#ffe9c7','#ff7ab6'];for(let k=1;k<16;k++){const x=k*20,y=26+Math.sin(x/320*Math.PI)*16;c.save();c.shadowColor=bulb[k%4];c.shadowBlur=10;c.fillStyle=bulb[k%4];c.beginPath();c.arc(x,y,3.2,0,6.3);c.fill();c.restore()}
  _GV(c,0,138,320,62,'#2b2140','#141024');
  const stall=(x,col,em)=>{const w=92;const g=c.createRadialGradient(x+w/2,100,4,x+w/2,100,70);g.addColorStop(0,'rgba(255,180,100,.35)');g.addColorStop(1,'rgba(255,180,100,0)');c.fillStyle=g;c.fillRect(x-20,40,w+40,110);
    c.fillStyle='#3a2a2a';c.fillRect(x+4,64,w-8,74);c.fillStyle='#5a3a24';c.fillRect(x,54,5,84);c.fillRect(x+w-5,54,5,84);
    for(let k=0;k<6;k++){c.fillStyle=k%2?'#f6ead2':col;c.fillRect(x+k*w/6,52,w/6+.5,12);c.beginPath();c.arc(x+(k+.5)*w/6,64,w/12,0,Math.PI);c.fill()}
    c.fillStyle='#22302a';c.fillRect(x+18,72,w-36,32);c.font='16px sans-serif';c.textAlign='center';c.fillStyle='#fff';c.fillText(em,x+w/2-12,94);c.font="700 11px Karla,sans-serif";c.fillStyle='#f2efe6';c.fillText('$6',x+w/2+14,92);
    c.fillStyle='#7a4f2c';c.fillRect(x-2,118,w+4,20);c.fillStyle='#93613a';c.fillRect(x-2,118,w+4,4);
    c.fillStyle='#2a2a30';c.beginPath();c.ellipse(x+w/2,124,13,5,0,0,6.3);c.fill();c.fillStyle='rgba(255,140,40,.5)';c.beginPath();c.ellipse(x+w/2,129,12,4,0,0,6.3);c.fill();
    c.fillStyle='rgba(255,240,225,.16)';for(let k=0;k<3;k++){c.beginPath();c.arc(x+w/2+20+Math.sin(k*2)*5,112-k*8,4+k*2,0,6.3);c.fill()}};
  stall(8,'#ffb547','🥟');stall(114,'#e2453c','🍜');stall(220,'#3ee0c5','🧋');
  const P=['#e9b48a','#c98b5e','#8d5a3b','#f2c9a1'],SH=['#5aa9ff','#ff7ab6','#7fd36b','#ffb547','#b28cff','#f6ead2'];
  for(let i=0;i<13;i++){const x=12+i*24+(i%3)*4,y=170+(i%2)*14;c.fillStyle=SH[i%6];c.fillRect(x-5,y-16,10,16);c.fillStyle=P[i%4];c.beginPath();c.arc(x,y-20,4.6,0,6.3);c.fill()}
  // neon title
  c.save();c.font="400 24px 'Bungee',Impact,sans-serif";c.textAlign='left';c.shadowColor='#e2453c';c.shadowBlur=14;c.fillStyle='#ffe9c7';c.fillText('NIGHT MARKET',10,30);c.restore();
  if(!window.__nmFontOK&&document.fonts){(window.__nmRedraw=window.__nmRedraw||[]).push(()=>DRAW['night-market'](c));
    if(!window.__nmFontReq){window.__nmFontReq=1;const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Bungee&display=swap';
      l.onload=()=>document.fonts.load("24px Bungee").then(f=>{if(f&&f.length){window.__nmFontOK=1;const q=window.__nmRedraw||[];window.__nmRedraw=[];q.forEach(fn=>{try{fn()}catch(e){}})}}).catch(()=>{});document.head.appendChild(l)}}
},
'low-tide':(c)=>{
  // top-down beach: sea along the bottom, a wave running up, a packed ring wall and moat round a bucket tower with a red flag
  c.fillStyle='#f1dcab';c.fillRect(0,0,320,200);
  for(let i=0;i<900;i++){const x=(i*73.7)%320,y=(i*41.3)%200;c.fillStyle=i%3?'rgba(160,120,60,.10)':'rgba(255,255,255,.18)';c.fillRect(x,y,2,1)}
  c.strokeStyle='rgba(150,110,60,.13)';c.lineWidth=2;for(let y=8;y<120;y+=9){c.beginPath();for(let x=0;x<=320;x+=8)c.lineTo(x,y+Math.sin(x*.05+y)*3);c.stroke()}
  // wet band and the sea
  _GV(c,0,118,320,22,'rgba(185,149,102,0)','#b99566');
  c.fillStyle='#1f8a8a';c.beginPath();c.moveTo(0,200);c.lineTo(0,150);for(let x=0;x<=320;x+=10)c.lineTo(x,146+Math.sin(x*.06)*5-(x>120&&x<220?Math.sin((x-120)/100*Math.PI)*22:0));c.lineTo(320,200);c.fill();
  _GV(c,0,165,320,35,'rgba(14,86,117,0)','#0e5675');
  c.strokeStyle='#fbf6ea';c.lineWidth=4;c.lineCap='round';c.beginPath();for(let x=0;x<=320;x+=10)c.lineTo(x,146+Math.sin(x*.06)*5-(x>120&&x<220?Math.sin((x-120)/100*Math.PI)*22:0));c.stroke();
  c.fillStyle='rgba(251,246,234,.7)';for(let i=0;i<22;i++){const x=(i*47)%320;c.beginPath();c.arc(x,156+(i*13)%30,1.6+(i%3),0,6.3);c.fill()}
  // moat (dark, damp) then the packed wall ring
  c.save();c.translate(160,84);c.scale(1,.86);
  c.fillStyle='#9a7a4c';c.beginPath();c.arc(0,0,66,0,6.3);c.fill();c.fillStyle='#4fb3b0';c.beginPath();c.arc(0,4,62,.2,Math.PI-.2);c.arc(0,4,50,Math.PI-.2,.2,true);c.fill();
  c.fillStyle='#f1dcab';c.beginPath();c.arc(0,0,50,0,6.3);c.fill();
  c.lineWidth=13;c.strokeStyle='#d8bb83';c.beginPath();c.arc(0,0,38,0,6.3);c.stroke();c.lineWidth=5;c.strokeStyle='rgba(255,246,220,.75)';c.beginPath();c.arc(-2,-3,38,3.3,5.6);c.stroke();
  c.strokeStyle='rgba(80,55,25,.45)';c.beginPath();c.arc(3,4,40,.3,2.6);c.stroke();c.restore();
  // shells
  for(let k=0;k<12;k++){const a=k/12*6.28;c.fillStyle=k%2?'#f6b8a8':'#fff6e8';c.beginPath();c.ellipse(160+Math.cos(a)*24,84+Math.sin(a)*20,3,2,a,0,6.3);c.fill()}
  // tower + flag
  c.fillStyle='rgba(60,40,20,.3)';c.beginPath();c.arc(166,90,17,0,6.3);c.fill();c.fillStyle='#d9b77c';c.strokeStyle='#1c3144';c.lineWidth=2;c.beginPath();c.arc(160,84,16,0,6.3);c.fill();c.stroke();
  c.fillStyle='#e9cf98';for(let k=0;k<8;k++){const a=k/8*6.28;c.fillRect(160+Math.cos(a)*10-3,84+Math.sin(a)*10-3,6,6)}
  _L(c,160,84,160,42,'#5a3b22',3);c.fillStyle='#e4572e';c.beginPath();c.moveTo(160,42);c.quadraticCurveTo(174,40,186,50);c.quadraticCurveTo(174,56,160,58);c.fill();c.stroke();
  // two kids in sun hats, a spade and a bucket
  const kid=(x,y,col,tool)=>{c.fillStyle='rgba(40,30,15,.28)';c.beginPath();c.ellipse(x+3,y+4,11,9,0,0,6.3);c.fill();c.fillStyle=col;c.strokeStyle='#1c3144';c.lineWidth=1.6;c.beginPath();c.ellipse(x,y,10,8,0,0,6.3);c.fill();c.stroke();
    c.fillStyle='#fff3d6';c.beginPath();c.arc(x,y-1,7,0,6.3);c.fill();c.stroke();c.fillStyle=col;c.beginPath();c.arc(x,y-1,3.5,0,6.3);c.fill();
    if(tool)_C(c,x+12,y+6,5,'#2a8fb8');else{_L(c,x-10,y+2,x-18,y+12,'#8a5a32',2.5);_F(c,x-22,y+11,8,6,'#e4572e')}};
  kid(88,118,'#e4572e',0);kid(236,122,'#2e86ab',1);
  // title
  // title in the game's own face; the hub doesn't load it, so fetch it once and redraw when it lands
  const ok=window.__ltFontOK;
  c.save();c.translate(14,34);c.rotate(-.06);c.font=ok?"400 30px 'Shrikhand',cursive":"italic 900 30px Georgia,serif";c.fillStyle='#1c3144';c.fillText('Low Tide',3,3);c.fillStyle='#e4572e';c.fillText('Low Tide',0,0);c.restore();
  if(!ok&&document.fonts){(window.__ltRedraw=window.__ltRedraw||[]).push(()=>DRAW['low-tide'](c));
    if(!window.__ltFontReq){window.__ltFontReq=1;const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Shrikhand&display=swap';
      l.onload=()=>document.fonts.load("30px Shrikhand").then(f=>{if(f&&f.length){window.__ltFontOK=1;const q=window.__ltRedraw||[];window.__ltRedraw=[];q.forEach(fn=>{try{fn()}catch(e){}})}}).catch(()=>{});document.head.appendChild(l)}}
},
'overstride':(c)=>{
  // a red running track in perspective, lane lines running to the horizon, runners ahead
  _GV(c,0,0,320,90,'#1f2a6b','#e46a5a','#ffc988');_F(c,0,88,320,112,'#b8402b');
  for(let i=0;i<=8;i++){const xb=-120+i*70,xt=150+i*2.5;_L(c,xt,90,xb,200,'#f3efe6',i%8?1.5:3)}
  for(const [x,y,s,col] of [[150,104,.5,'#2b6bff'],[168,110,.7,'#2fbf71'],[132,118,.9,'#f6c400']]){_C(c,x,y-14*s,4*s,'#2a1a10');_F(c,x-4*s,y-10*s,8*s,10*s,col);_F(c,x-4*s,y,3*s,9*s,'#111');_F(c,x+1*s,y,3*s,9*s,'#111')}
  c.save();c.translate(160,160);c.transform(1,0,-.18,1,0,0);c.font='900 44px Impact, Anton, sans-serif';c.textAlign='center';c.fillStyle='#c8432b';c.fillText('OVERSTRIDE',4,4);c.fillStyle='#c9ff3b';c.fillText('OVERSTRIDE',0,0);c.restore();
},
'carry-the-couch':(c)=>{
  // top-down floor plan on kraft: two movers carry a mustard couch out through a doorway towards the van
  c.fillStyle='#b98b54';c.fillRect(0,0,320,200);c.strokeStyle='rgba(36,27,20,.22)';c.lineWidth=1.2;for(let d=-200;d<320;d+=10){c.beginPath();c.moveTo(d,0);c.lineTo(d+200,200);c.stroke()}
  // wood floor
  const pal=['#d2a066','#c8955b','#dba96f','#c18c52'];for(let r=0;r<24;r++)for(let x=-((r*37)%60);x<190;x+=58){c.fillStyle=pal[(r*3+x)&3];c.fillRect(Math.max(14,x),14+r*7,Math.min(58,190-Math.max(14,x)),7)}
  c.fillStyle='rgba(70,40,15,.3)';for(let r=0;r<25;r++)c.fillRect(14,14+r*7,176,1);
  // street + van
  c.fillStyle='#45474b';c.fillRect(214,0,106,200);c.fillStyle='#c6c1b5';c.fillRect(196,0,22,200);c.fillStyle='#e0b13a';for(let y=6;y<200;y+=26)c.fillRect(306,y,3,14);
  c.fillStyle='#7c8189';c.fillRect(236,66,60,64);c.fillStyle='rgba(255,255,255,.14)';for(let y=70;y<130;y+=6)c.fillRect(236,y,60,2);
  c.fillStyle='#f0eee8';c.fillRect(236,60,60,6);c.fillRect(236,130,60,6);c.fillRect(296,58,22,80);c.fillStyle='#ee6a22';c.fillRect(236,62,60,2);c.fillRect(236,132,60,2);c.fillStyle='#8fb3c9';c.fillRect(310,64,5,68);
  c.strokeStyle='#e6e3db';c.lineWidth=3;c.beginPath();c.moveTo(236,60);c.lineTo(222,46);c.moveTo(236,136);c.lineTo(222,150);c.stroke();
  // walls with a doorway
  c.fillStyle='#231a13';c.fillRect(0,0,320,14);c.fillRect(0,0,14,200);c.fillRect(0,186,196,14);c.fillRect(190,0,6,74);c.fillRect(190,122,6,78);
  c.strokeStyle='rgba(36,27,20,.5)';c.lineWidth=1;c.setLineDash([3,3]);c.beginPath();c.arc(190,74,48,Math.PI/2,Math.PI);c.stroke();c.setLineDash([]);c.fillStyle='#e8dcc3';c.fillRect(142,72,48,4);
  // the couch, lifted (shadow offset), angled through the door
  c.save();c.translate(160,104);c.rotate(-.12);c.fillStyle='rgba(20,10,4,.3)';c.fillRect(-52,-16,112,40);
  c.fillStyle='#a3741f';c.fillRect(-58,-22,112,42);c.strokeStyle='#231a13';c.lineWidth=2;c.strokeRect(-58,-22,112,42);c.fillStyle='#b88426';c.fillRect(-56,-20,108,11);c.fillRect(-56,-20,10,38);c.fillRect(42,-20,10,38);
  c.fillStyle='#c8922c';for(let i=0;i<3;i++){c.fillRect(-44+i*30,-7,28,24);c.strokeRect(-44+i*30,-7,28,24)}c.restore();
  // movers: caps in tape blue and van orange, arms on the ends
  const mover=(x,y,f,col)=>{c.save();c.translate(x,y);c.rotate(f);c.strokeStyle='#e8b896';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(0,-8);c.lineTo(11,-5);c.moveTo(0,8);c.lineTo(11,5);c.stroke();
    c.fillStyle=col;c.strokeStyle='#231a13';c.lineWidth=2;c.beginPath();c.ellipse(0,0,8,12,0,0,6.3);c.fill();c.stroke();c.fillStyle='#e8b896';c.beginPath();c.arc(0,0,6,0,6.3);c.fill();c.stroke();c.fillStyle=col;c.beginPath();c.arc(1,0,5,-1.6,1.6);c.fill();c.restore()};
  mover(222,92,Math.PI-.12,'#ee6a22');mover(92,114,-.12,'#2f6fdb');
  // the lift dots: both lifting
  c.fillStyle='#2b9455';c.strokeStyle='#231a13';c.lineWidth=1.5;for(const x of [150,164]){c.beginPath();c.arc(x,70,4.5,0,6.3);c.fill();c.stroke()}
  // marker title
  c.save();c.translate(18,178);c.rotate(-.05);c.font="400 25px 'Permanent Marker',cursive";c.fillStyle='rgba(20,12,6,.55)';c.fillText('CARRY THE COUCH',2,2);c.fillStyle='#f7f0e1';c.fillText('CARRY THE COUCH',0,0);c.restore();
},
'moving-mountains':(c)=>{
  // a big grey mountain over a meadow, a tiny orange dump truck and the rock counter
  c.save();
  _GV(c,0,0,320,200,'#2f6fc4','#6aa5e0','#cfe6f5');
  const peak=(pts,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.closePath();c.fill();};
  peak([20,150,95,78,120,92,160,34,196,74,214,64,300,150],'#9b9a95');
  peak([160,34,196,74,180,96,150,120,128,104,120,92],'#b7b6b0');
  peak([160,34,176,52,166,58,154,50],'#f4f6f8');peak([214,64,226,78,214,80,204,74],'#f4f6f8');
  c.fillStyle='rgba(80,80,78,.35)';for(let i=0;i<40;i++){const x=70+(i*53)%170,y=96+(i*29)%50;c.fillRect(x,y,6,3);}
  _GV(c,0,140,320,60,'#a6d86a','#7cbc4a');
  for(let i=0;i<14;i++){const x=6+i*23,h=18+(i*7)%12;c.fillStyle='#2e6b3a';c.beginPath();c.moveTo(x,148-h);c.lineTo(x-7,150);c.lineTo(x+7,150);c.fill();}
  // dump truck
  _F(c,150,150,46,20,'#eef0f2');_F(c,196,148,24,22,'#ff9a1f');_F(c,203,152,11,8,'#1d2430');
  _F(c,150,170,72,7,'#1b1b1b');[160,176,212].forEach(x=>{_C(c,x,178,6,'#151515');_C(c,x,178,2.5,'#cfd3d8');});
  c.fillStyle='#c0392b';c.font='bold 7px sans-serif';c.fillText('HADRIEN',156,162);
  // the counter
  c.fillStyle='rgba(10,30,60,.55)';c.fillRect(92,8,136,24);
  c.fillStyle='#fff';c.font='bold 15px sans-serif';c.textAlign='center';c.fillText('2,700,000,000',160,26);
  c.restore();
},
'soap-rocket':(c)=>{
  // a pink soap bar with two rockets, sliding across wet pastel tiles
  c.save();
  _GV(c,0,0,320,200,'#cfeeff','#e9f4ff','#fde3f0');
  // tiled wall + floor
  c.strokeStyle='rgba(120,140,200,.35)';c.lineWidth=2;
  for(let x=0;x<=320;x+=32){c.beginPath();c.moveTo(x,0);c.lineTo(x,92);c.stroke();}
  for(let y=0;y<=92;y+=32){c.beginPath();c.moveTo(0,y);c.lineTo(320,y);c.stroke();}
  _GV(c,0,92,320,108,'#f2f6ff','#e3ecff');
  c.strokeStyle='rgba(120,140,200,.3)';
  for(let i=-8;i<=8;i++){c.beginPath();c.moveTo(160+i*22,92);c.lineTo(160+i*70,200);c.stroke();}
  for(const y of [104,122,148,182]){c.beginPath();c.moveTo(0,y);c.lineTo(320,y);c.stroke();}
  // wet shine + reflection
  c.fillStyle='rgba(255,255,255,.65)';c.beginPath();c.ellipse(150,168,120,10,0,0,6.28);c.fill();
  c.fillStyle='rgba(255,143,194,.25)';c.beginPath();c.ellipse(168,172,70,12,0,0,6.28);c.fill();
  const ink='#2b1f40';
  const rr=(x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();};
  // flames
  const flame=(x,y)=>{c.fillStyle='#ff7a3a';c.strokeStyle=ink;c.lineWidth=4;c.beginPath();c.moveTo(x,y-9);c.quadraticCurveTo(x-40,y-6,x-72,y);c.quadraticCurveTo(x-40,y+6,x,y+9);c.closePath();c.stroke();c.fill();
    c.fillStyle='#ffd23f';c.beginPath();c.moveTo(x,y-6);c.quadraticCurveTo(x-24,y-3,x-44,y);c.quadraticCurveTo(x-24,y+3,x,y+6);c.fill();c.fillStyle='#fff6d8';c.beginPath();c.ellipse(x-6,y,8,4,0,0,6.28);c.fill();};
  flame(98,118);flame(104,166);
  // rockets
  const rocket=(x,y)=>{c.lineWidth=4;c.strokeStyle=ink;rr(x,y-11,92,22,10);c.fillStyle='#fffaf0';c.fill();c.stroke();
    c.fillStyle='#f2443b';c.beginPath();c.moveTo(x+92,y-11);c.quadraticCurveTo(x+120,y,x+92,y+11);c.closePath();c.fill();c.stroke();
    _F(c,x+40,y-10,8,20,'#ffc93c');_F(c,x+16,y-10,6,20,'#f2443b');
    c.fillStyle='#f2443b';c.beginPath();c.moveTo(x+12,y-11);c.lineTo(x-6,y-22);c.lineTo(x+26,y-11);c.closePath();c.fill();c.stroke();
    c.fillStyle='#4b5262';rr(x-8,y-9,12,18,4);c.fill();c.stroke();};
  rocket(104,118);
  // the bar
  c.lineWidth=5;c.strokeStyle=ink;rr(118,104,150,74,28);c.fillStyle='#ff8fc2';c.fill();c.stroke();
  c.fillStyle='rgba(255,255,255,.35)';rr(128,110,126,20,10);c.fill();
  c.lineWidth=3;c.strokeStyle='#ffd6ea';c.beginPath();c.ellipse(194,140,58,24,0,0,6.28);c.stroke();
  c.font='900 28px "Arial Black",Impact,sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineWidth=5;c.strokeStyle=ink;c.strokeText('SOAP',194,141);c.fillStyle='#ffe6f2';c.fillText('SOAP',194,141);
  rocket(110,166);
  // suds on the corner
  for(const [x,y,r] of [[246,100,12],[262,104,10],[232,98,9],[252,92,8]]){c.fillStyle='#f4fbff';c.strokeStyle=ink;c.lineWidth=3;c.beginPath();c.arc(x,y,r,0,6.28);c.fill();c.stroke();}
  // floating bubbles
  for(const [x,y,r] of [[40,40,14],[70,70,7],[286,40,18],[300,82,8],[24,150,9],[290,150,12]]){
    const g=c.createRadialGradient(x-r*.35,y-r*.35,1,x,y,r);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.5,'rgba(220,240,255,.35)');g.addColorStop(1,'rgba(200,170,255,.5)');
    c.fillStyle=g;c.strokeStyle=ink;c.lineWidth=2.5;c.beginPath();c.arc(x,y,r,0,6.28);c.fill();c.stroke();}
  c.restore();
},

'inheritance':(c)=>{
  // a crypt: you (red robe) face the Heir, your last dead self, crowned and see-through, with an echo of the habit it learned
  c.save();
  c.imageSmoothingEnabled=false;
  // floor: Cellar stone, 20px flags
  for(let y=40;y<200;y+=20) for(let x=0;x<320;x+=20){ const o=((x/20)+(y/20))%2; _F(c,x,y,20,20,o?'#251b2c':'#2a1f31'); _F(c,x,y,20,1,'#1a1220'); _F(c,x,y,1,20,'#1a1220'); }
  // back wall + bricks
  _F(c,0,0,320,40,'#2c2134'); _F(c,0,34,320,6,'#3b2d45'); _F(c,0,40,320,2,'#57406a');
  for(let y=0;y<34;y+=8) for(let x=((y/8)%2)*10;x<320;x+=20) _F(c,x,y,1,8,'#211829');
  for(let y=0;y<34;y+=8) _F(c,0,y,320,1,'#211829');
  // candles + warm pools of light
  const glow=(x,y,r,col)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);};
  [[44,22],[160,22],[276,22]].forEach(([x,y])=>{ glow(x,y,46,'rgba(239,125,60,.30)'); _F(c,x-3,y,6,12,'#e8dcc4'); _F(c,x-1,y-6,2,6,'#ef7d3c'); _F(c,x-1,y-4,2,2,'#ffe08a'); });
  // a pixel sprite: '#' robe, 'd' robe shade, '-' face, 'e' eyes, '|' trim
  const S=["....####....","...######...","..##----##..","..#-e--e-#..","..##----##..","...######...","..###||###..",".####||####.",".d###||###d.","dd###||###dd","d####||####d",".##########.",".d########d.","..##....##.."];
  const sprite=(x,y,p,cols,alpha)=>{ c.globalAlpha=alpha; S.forEach((row,j)=>{ for(let i=0;i<row.length;i++){ const k=row[i]; if(k!=='.') _F(c,x+i*p,y+j*p,p,p,cols[k]); } }); c.globalAlpha=1; };
  // the Heir: cyan ghost, bigger, crowned, with an echo where it learned to dash
  glow(232,100,90,'rgba(143,240,222,.22)');
  const ghost={'#':'#8ff0de','d':'#3d8f86','-':'#0b1a1c','e':'#ffffff','|':'#e3b341'};
  sprite(244,58,6,ghost,.18); sprite(232,52,6,ghost,.30);
  sprite(196,52,6,ghost,.82);
  // its crown
  const cx=196+24, cy=52-14;
  _F(c,cx,cy+8,24,6,'#e3b341'); _F(c,cx,cy,4,8,'#e3b341'); _F(c,cx+10,cy-2,4,10,'#e3b341'); _F(c,cx+20,cy,4,8,'#e3b341'); _F(c,cx+11,cy+9,2,2,'#c2364a');
  // you: red robe, casting
  const you={'#':'#c2364a','d':'#7a1e2c','-':'#120d17','e':'#e8dcc4','|':'#e3b341'};
  glow(70,140,40,'rgba(180,140,242,.18)');
  sprite(52,112,3,you,1);
  // the violet bolt between you, with sparks
  c.strokeStyle='rgba(180,140,242,.35)'; c.lineWidth=8; c.beginPath(); c.moveTo(92,128); c.lineTo(186,98); c.stroke();
  c.strokeStyle='#b48cf2'; c.lineWidth=3; c.beginPath(); c.moveTo(92,128); c.lineTo(186,98); c.stroke();
  _F(c,180,94,8,8,'#f4ecff'); _F(c,88,124,6,6,'#f4ecff');
  [[120,112],[140,124],[158,104],[110,130],[172,112]].forEach(([x,y],i)=>_F(c,x,y,i%2?2:3,i%2?2:3,'#d8c4ff'));
  // the Heir's answer: a cyan missile on its way
  _F(c,150,150,6,6,'#8ff0de'); _F(c,158,151,10,4,'rgba(143,240,222,.45)'); _F(c,170,152,10,2,'rgba(143,240,222,.2)');
  // coins and bones on the floor
  [[34,176],[44,182],[288,182],[120,186]].forEach(([x,y])=>{ _F(c,x,y,6,6,'#e3b341'); _F(c,x+1,y+1,2,2,'#fff0b0'); });
  _F(c,268,170,16,3,'#e8dcc4'); _F(c,266,168,3,7,'#e8dcc4'); _F(c,283,168,3,7,'#e8dcc4');
  // vignette
  const v=c.createRadialGradient(160,110,60,160,110,220); v.addColorStop(0,'rgba(0,0,0,0)'); v.addColorStop(1,'rgba(8,4,10,.7)'); c.fillStyle=v; c.fillRect(0,0,320,200);
  c.restore();
},

'mog-academy':(c)=>{
  // the school hallway: teal lockers, a spotlight, and the academy's moai mascot
  _GV(c,0,0,320,200,'#6a142a','#4a0b1b','#2a0710');
  for(let x=0;x<320;x+=20){c.fillStyle=(x/20)%2?'#2b6a70':'#245a5f';c.fillRect(x,96,19,104);c.fillStyle='rgba(0,0,0,.3)';for(let v=0;v<3;v++)c.fillRect(x+4,104+v*5,11,2)}
  c.fillStyle='rgba(30,4,10,.4)';c.fillRect(0,96,320,104);
  const g=c.createRadialGradient(160,70,6,160,90,120);g.addColorStop(0,'rgba(255,214,120,.45)');g.addColorStop(1,'rgba(255,214,120,0)');c.fillStyle=g;c.fillRect(0,0,320,200);
  c.save();c.translate(160,96);c.fillStyle='#9aa0a8';c.strokeStyle='#1f1a1d';c.lineWidth=3;c.beginPath();c.moveTo(-24,-52);c.quadraticCurveTo(-28,-64,0,-66);c.quadraticCurveTo(28,-64,24,-52);c.lineTo(27,-18);c.lineTo(25,34);c.quadraticCurveTo(0,44,-25,34);c.lineTo(-27,-18);c.closePath();c.fill();c.stroke();
  c.fillStyle='rgba(0,0,0,.35)';c.fillRect(-23,-38,46,8);c.beginPath();c.moveTo(-5,-30);c.lineTo(-10,4);c.lineTo(10,4);c.lineTo(5,-30);c.closePath();c.stroke();c.beginPath();c.moveTo(-12,16);c.lineTo(12,16);c.stroke();c.restore();
  c.fillStyle='#ffd34d';for(const [x,y,s] of [[118,40,4],[204,52,3],[126,104,3],[198,96,4]]){c.beginPath();c.moveTo(x,y-s*2);c.lineTo(x+s*.5,y-s*.5);c.lineTo(x+s*2,y);c.lineTo(x+s*.5,y+s*.5);c.lineTo(x,y+s*2);c.lineTo(x-s*.5,y+s*.5);c.lineTo(x-s*2,y);c.lineTo(x-s*.5,y-s*.5);c.fill()}
  c.textAlign='left';c.font='bold 26px Impact, system-ui, sans-serif';c.lineJoin='round';c.lineWidth=5;c.strokeStyle='#3f0817';c.strokeText('MOG ACADEMY',12,188);c.fillStyle='#f2b632';c.fillText('MOG ACADEMY',12,188);
},
'rocket-roadster':(c)=>{
  // late afternoon in canyon country: a red roadster hovers over a gap on white jets
  c.save();
  _GV(c, 0, 0, 320, 200, '#2f62b8', '#86aee0', '#f4c79a');
  const sun = c.createRadialGradient(262, 70, 4, 262, 70, 120);
  sun.addColorStop(0, 'rgba(255,230,180,.95)'); sun.addColorStop(.25, 'rgba(255,200,140,.35)'); sun.addColorStop(1, 'rgba(255,190,130,0)');
  c.fillStyle = sun; c.fillRect(0, 0, 320, 200);
  // far mesas with snowy caps
  c.fillStyle = '#c98a6a';
  c.beginPath(); c.moveTo(0, 112); c.lineTo(30, 70); c.lineTo(52, 74); c.lineTo(78, 96); c.lineTo(120, 64); c.lineTo(150, 70); c.lineTo(190, 92); c.lineTo(232, 58); c.lineTo(262, 62); c.lineTo(320, 96); c.lineTo(320, 130); c.lineTo(0, 130); c.fill();
  c.fillStyle = '#f3ece6';
  [[30, 70, 8], [120, 64, 10], [232, 58, 10]].forEach(([x, y, w]) => { c.beginPath(); c.moveTo(x - w, y + 6); c.lineTo(x, y); c.lineTo(x + w, y + 6); c.fill(); });
  // the two canyon rims, banded sandstone
  const band = (x0, x1, top, flip) => {
    for (let y = top; y < 200; y += 5) {
      c.fillStyle = ['#b85a3a', '#cf7445', '#a64c33', '#d88a5a', '#9a4b38'][((y / 5) | 0) % 5];
      c.beginPath(); c.moveTo(x0, y); c.lineTo(x1 + (flip ? -(y - top) * .08 : (y - top) * .08), y); c.lineTo(x1 + (flip ? -(y + 5 - top) * .08 : (y + 5 - top) * .08), y + 5); c.lineTo(x0, y + 5); c.fill();
    }
  };
  band(0, 110, 132, false); band(320, 214, 124, true);
  _F(c, 0, 128, 112, 5, '#d9a27a'); _F(c, 212, 120, 108, 5, '#d9a27a');
  // the gap: depth and a sliver of green far below
  _GV(c, 110, 132, 104, 68, '#6a3a2e', '#2a1a1a');
  _F(c, 128, 192, 70, 8, '#3d5a2a');
  // a glowing route ring over the gap
  c.strokeStyle = '#ff8a3d'; c.lineWidth = 3; c.beginPath(); c.ellipse(178, 92, 15, 22, 0, 0, 6.283); c.stroke();
  // cold gas plumes
  for (let i = 0; i < 9; i++) {
    _C(c, 140 + i * 2, 112 + i * 9, 6 + i * 1.6, `rgba(250,252,255,${.75 - i * .07})`);
    _C(c, 166 + i * 1.5, 112 + i * 9, 6 + i * 1.6, `rgba(250,252,255,${.75 - i * .07})`);
  }
  for (let i = 0; i < 6; i++) _C(c, 116 - i * 9, 100 + i, 4 + i * 2, `rgba(250,252,255,${.6 - i * .09})`);
  // the roadster, 3/4 rear view
  c.fillStyle = '#7a0d14'; c.beginPath(); c.ellipse(152, 104, 34, 11, -.06, 0, 6.283); c.fill();
  c.fillStyle = '#c0141c'; c.beginPath(); c.moveTo(118, 104); c.quadraticCurveTo(122, 88, 150, 86); c.quadraticCurveTo(182, 86, 188, 100); c.lineTo(186, 108); c.quadraticCurveTo(150, 116, 120, 110); c.closePath(); c.fill();
  c.fillStyle = '#121a24'; c.beginPath(); c.moveTo(136, 90); c.quadraticCurveTo(152, 80, 170, 89); c.lineTo(166, 96); c.quadraticCurveTo(152, 92, 140, 96); c.closePath(); c.fill();
  _F(c, 124, 100, 60, 3, '#ff2a3a');
  _C(c, 128, 110, 6, '#141414'); _C(c, 178, 108, 6, '#141414');
  _C(c, 141, 108, 3, 'rgba(160,220,255,.9)'); _C(c, 166, 108, 3, 'rgba(160,220,255,.9)');
  c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(158, 90, 14, 2.5, -.05, 0, 6.283); c.fill();
  c.restore();
},
'frontline':(c)=>{
  // dusk on the front line: a half-cyborg soldier aims over the sandbags, a walker comes out of the smoke
  c.save();
  _GV(c, 0, 0, 320, 200, '#060918', '#1f1533', '#5a2622');
  const glow = c.createRadialGradient(226, 150, 8, 226, 150, 190);
  glow.addColorStop(0, 'rgba(255,160,80,.75)'); glow.addColorStop(.45, 'rgba(255,100,50,.28)'); glow.addColorStop(1, 'rgba(255,80,40,0)');
  c.fillStyle = glow; c.fillRect(0, 0, 320, 200);
  _ST(c, 14);
  // searchlights
  c.globalCompositeOperation = 'lighter';
  [[70, 160, -1.35], [140, 160, -1.95]].forEach(([x, y, a]) => {
    const g = c.createLinearGradient(x, y, x + Math.cos(a) * 190, y + Math.sin(a) * 190);
    g.addColorStop(0, 'rgba(160,215,255,.32)'); g.addColorStop(1, 'rgba(160,215,255,0)');
    c.fillStyle = g; c.beginPath(); c.moveTo(x, y);
    c.lineTo(x + Math.cos(a - .09) * 220, y + Math.sin(a - .09) * 220);
    c.lineTo(x + Math.cos(a + .09) * 220, y + Math.sin(a + .09) * 220); c.closePath(); c.fill();
  });
  c.globalCompositeOperation = 'source-over';
  // ruined towers, a few windows still lit
  for (let i = 0; i < 17; i++) {
    const x = i * 20 - 6, h = 22 + (i * 37) % 44, w = 13 + (i * 7) % 8;
    c.fillStyle = '#140f22'; c.fillRect(x, 150 - h, w, h);
    c.beginPath(); c.moveTo(x, 150 - h); c.lineTo(x + w * (.3 + (i % 3) * .2), 150 - h - 7); c.lineTo(x + w, 150 - h); c.fill();
    for (let k = 0; k < 3; k++) if ((i * 3 + k) % 4 === 0) _F(c, x + 3 + k * 4, 150 - h + 8 + k * 9, 2, 2, (i + k) % 5 ? 'rgba(255,190,110,.8)' : 'rgba(120,225,255,.85)');
  }
  // the walker: a hazy silhouette in front of the towers, red eye on
  const mk = 'rgba(58,40,66,.96)';
  _L(c, 50, 104, 34, 150, mk, 6); _L(c, 34, 150, 44, 156, mk, 4); _L(c, 76, 104, 92, 150, mk, 6); _L(c, 92, 150, 84, 156, mk, 4);
  c.fillStyle = mk; c.beginPath(); c.moveTo(38, 84); c.lineTo(84, 80); c.lineTo(94, 92); c.lineTo(86, 106); c.lineTo(44, 108); c.lineTo(34, 96); c.closePath(); c.fill();
  _L(c, 86, 92, 112, 90, mk, 4);
  _C(c, 46, 94, 7, 'rgba(255,60,60,.28)'); _C(c, 46, 94, 2.6, '#ff3030');
  // smoke drifting over the street
  for (let i = 0; i < 14; i++) _C(c, i * 26 - 4, 152 + (i % 3) * 3, 16 + (i * 7) % 10, 'rgba(16,12,24,.55)');
  // a drone, and tracers both ways
  _F(c, 120, 44, 26, 3, '#1c1626'); _C(c, 133, 46, 6, '#1c1626'); _C(c, 133, 47, 2, '#ff4a3a');
  c.save(); c.lineCap = 'round';
  [[30, 70, 160, 104, 'rgba(255,170,80,'], [96, 92, 176, 120, 'rgba(255,170,80,'], [170, 118, 64, 90, 'rgba(120,240,255,'], [168, 120, 22, 118, 'rgba(120,240,255,']]
    .forEach(([x1, y1, x2, y2, col]) => {
      const g = c.createLinearGradient(x1, y1, x2, y2); g.addColorStop(0, col + '0)'); g.addColorStop(1, col + '.95)');
      c.strokeStyle = g; c.lineWidth = 2; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
    });
  c.restore();
  // sandbag parapet
  _GV(c, 0, 164, 320, 36, '#2a2230', '#0e0b14');
  for (let i = 0; i < 12; i++) {
    const x = i * 28 - 8, y = 168 + (i % 2) * 3;
    c.fillStyle = i % 2 ? '#4a3e3a' : '#40352f'; c.beginPath(); c.ellipse(x + 14, y, 16, 7, 0, 0, 6.283); c.fill();
    c.fillStyle = 'rgba(255,160,90,.22)'; c.beginPath(); c.ellipse(x + 12, y - 3, 10, 2.5, 0, 0, 6.283); c.fill();
  }
  // the soldier, in profile facing left
  const ink = '#11131a', cloth = '#232833';
  _F(c, 248, 118, 20, 50, ink); _L(c, 262, 118, 278, 72, '#2a2e38', 2); _C(c, 278, 72, 2, '#34e2ff');   // backpack + antenna (seat-colour tip)
  const tg = c.createLinearGradient(198, 0, 262, 0); tg.addColorStop(0, '#0f1118'); tg.addColorStop(.75, '#1a1d26'); tg.addColorStop(1, '#3a2a26');
  c.fillStyle = tg; c.beginPath(); c.moveTo(206, 120); c.lineTo(248, 114); c.lineTo(262, 150); c.lineTo(258, 200); c.lineTo(204, 200); c.lineTo(198, 152); c.closePath(); c.fill();
  _F(c, 212, 132, 30, 3, '#2b313d'); _F(c, 214, 142, 26, 3, '#2b313d');      // armour plate edges
  _F(c, 236, 126, 10, 3, '#34e2ff');                                         // squad stripe (seat colour: friends glow cool)
  _F(c, 216, 100, 12, 16, ink);                                              // neck
  c.fillStyle = ink; c.beginPath(); c.arc(224, 92, 15, Math.PI * .95, Math.PI * 2.2); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(210, 90); c.lineTo(203, 96); c.lineTo(212, 103); c.closePath(); c.fill();
  c.fillStyle = '#34e2ff'; c.beginPath(); c.moveTo(204, 95); c.lineTo(216, 92); c.lineTo(216, 97); c.lineTo(207, 99); c.closePath(); c.fill();   // visor
  _C(c, 209, 96, 7, 'rgba(52,226,255,.28)');
  c.save(); c.translate(238, 124); c.rotate(.05);                            // rifle, shouldered, pointing left
  c.fillStyle = '#394050'; c.fillRect(-112, -4, 116, 8); c.fillRect(-30, -10, 20, 6); c.fillRect(-56, 4, 8, 12); c.fillRect(-4, -3, 14, 12);
  _F(c, -112, -4, 116, 1.5, '#7c869a'); _F(c, -30, -10, 20, 1.2, '#9aa4b8');
  _F(c, -108, 1, 66, 1.6, '#34e2ff');
  _C(c, -116, 0, 3, 'rgba(160,250,255,1)'); _C(c, -116, 0, 9, 'rgba(52,226,255,.3)');
  c.restore();
  c.lineCap = 'round'; _L(c, 238, 124, 236, 142, cloth, 8); _L(c, 236, 142, 214, 132, cloth, 7); _C(c, 212, 131, 4.5, '#2e333e');   // human arm
  _L(c, 212, 122, 196, 140, '#9aa6b8', 7); _L(c, 196, 140, 166, 124, '#9aa6b8', 6);                                               // cyborg arm
  _L(c, 212, 121, 197, 138, '#e3ebf5', 2); _L(c, 196, 138, 168, 122, '#e3ebf5', 2);
  [[212, 122, 3.4], [196, 140, 3.2], [168, 124, 2.8]].forEach(([x, y, r]) => { _C(c, x, y, r * 2.6, 'rgba(52,226,255,.25)'); _C(c, x, y, r, '#34e2ff'); });
  _C(c, 164, 123, 4, '#b8c3d2');
  c.strokeStyle = 'rgba(255,160,90,.9)'; c.lineWidth = 1.4;                 // rim light from the fires behind
  c.beginPath(); c.arc(224, 92, 15, -1.7, .2); c.stroke();
  c.beginPath(); c.moveTo(268, 118); c.lineTo(268, 168); c.stroke();
  c.beginPath(); c.moveTo(248, 114); c.lineTo(262, 150); c.stroke();
  c.font = '800 12px system-ui,sans-serif'; c.textAlign = 'left'; c.fillStyle = '#34e2ff';   // level-up ping
  c.fillText('LV 12', 268, 24); _F(c, 268, 29, 40, 3, 'rgba(52,226,255,.25)'); _F(c, 268, 29, 27, 3, '#34e2ff');
  const vg = c.createRadialGradient(180, 110, 70, 160, 100, 220);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.55)');
  c.fillStyle = vg; c.fillRect(0, 0, 320, 200);
  c.restore();
  _SC(c);
},

'idle-universe':(c)=>{
  const g=c.createRadialGradient(160,104,0,160,104,190); g.addColorStop(0,'#1c1238'); g.addColorStop(1,'#04030c'); c.fillStyle=g; c.fillRect(0,0,320,200);
  _ST(c,60);
  // nebula wash
  [[70,60,70,'255,90,180'],[250,150,80,'60,200,255'],[230,40,50,'160,110,255']].forEach(([x,y,r,col])=>{ const n=c.createRadialGradient(x,y,0,x,y,r); n.addColorStop(0,`rgba(${col},.32)`); n.addColorStop(1,`rgba(${col},0)`); c.fillStyle=n; c.fillRect(0,0,320,200); });
  // orbits + planets around a young star
  c.strokeStyle='rgba(190,200,255,.18)'; c.lineWidth=1;
  [[60,20],[92,30],[124,41]].forEach(([rx,ry])=>{ c.beginPath(); c.ellipse(160,104,rx,ry,0,0,6.283); c.stroke(); });
  const s=c.createRadialGradient(160,104,0,160,104,46); s.addColorStop(0,'rgba(255,255,240,1)'); s.addColorStop(.25,'rgba(255,220,130,.9)'); s.addColorStop(1,'rgba(255,170,60,0)'); c.fillStyle=s; c.beginPath(); c.arc(160,104,46,0,6.283); c.fill();
  c.strokeStyle='rgba(255,180,80,.9)'; c.lineWidth=2.5; c.beginPath(); c.ellipse(160,104,24,9,0,3.4,6.0); c.stroke();
  _C(c,218,113,6,'#c99b6a'); _C(c,94,93,5,'#3aa0ff'); _C(c,92,91,2.5,'#46d17a'); _C(c,268,88,4,'#9c7fc9');
  // quark triplets drifting in from the edges
  [[34,160],[290,170],[40,30]].forEach(([x,y])=>{ ['#ff4d5a','#4dff88','#4d8aff'].forEach((col,i)=>_C(c,x+Math.cos(i*2.1)*5,y+Math.sin(i*2.1)*5,2.2,col)); });
  // a comet
  for(let i=0;i<22;i++){ c.fillStyle=`rgba(255,220,130,${(1-i/22)*.55})`; c.fillRect(250+i*2.2,22+i*.8,3,2); }
  _C(c,250,22,3.5,'#fff3c4');
  c.font='bold 13px Orbitron, monospace'; c.fillStyle='rgba(255,255,255,.9)'; c.textAlign='left'; c.fillText('1.000 Qa',14,24);
  _SC(c);
},

'be-the-dungeon':(c)=>{
  _F(c,0,0,320,200,'#0e0a10');
  const T=20;
  // a winding tunnel carved through rock
  const floor=[[0,5],[1,5],[2,5],[3,5],[3,4],[3,3],[3,2],[4,2],[5,2],[6,2],[7,2],[8,2],[8,3],[8,4],[8,5],[8,6],[8,7],[9,7],[10,7],[11,7],[12,7],[12,6],[12,5],[12,4],[12,3],[13,3],[14,3],[14,4],[14,5],[14,6],[15,5],[15,6],[13,5],[13,6]];
  for(let y=0;y<10;y++) for(let x=0;x<16;x++){ const h=((x*73+y*151)%17)/17; _F(c,x*T,y*T,T,T,`rgb(${14+h*8|0},${10+h*6|0},${16+h*8|0})`); }
  floor.forEach(([x,y])=>{ _F(c,x*T,y*T,T,T,'#4a3e48'); _F(c,x*T+1,y*T+1,T/2-1,T/2-1,'#564852'); _F(c,x*T+T/2,y*T+T/2,T/2-1,T/2-1,'#50434d'); });
  // wall faces
  floor.forEach(([x,y])=>{ if(!floor.some(([a,b])=>a===x&&b===y-1)) _F(c,x*T,y*T-6,T,6,'#4e3f48'); });
  // torchlight + the heart's glow
  [[60,30],[170,130],[250,50]].forEach(([x,y])=>{ const g=c.createRadialGradient(x,y,0,x,y,60); g.addColorStop(0,'rgba(255,150,60,.28)'); g.addColorStop(1,'rgba(255,150,60,0)'); c.fillStyle=g; c.fillRect(0,0,320,200); _C(c,x,y-4,3,'#ffb050'); });
  const hg=c.createRadialGradient(290,110,0,290,110,70); hg.addColorStop(0,'rgba(255,40,80,.5)'); hg.addColorStop(1,'rgba(255,40,80,0)'); c.fillStyle=hg; c.fillRect(0,0,320,200);
  // the heart
  c.save(); c.translate(290,112); c.fillStyle='#e0334a'; c.beginPath(); c.moveTo(0,14); c.bezierCurveTo(-22,0,-15,-19,-5,-15); c.bezierCurveTo(-2,-14,0,-11,0,-9); c.bezierCurveTo(0,-11,2,-14,5,-15); c.bezierCurveTo(15,-19,22,0,0,14); c.fill(); c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-7,-7,3,5,-.5,0,6.283); c.fill(); c.restore();
  // traps and the raiders' planned route
  c.strokeStyle='rgba(255,90,70,.7)'; c.lineWidth=2; c.setLineDash([5,5]); c.beginPath(); c.moveTo(0,110); c.lineTo(70,110); c.lineTo(70,50); c.lineTo(170,50); c.lineTo(170,150); c.lineTo(250,150); c.lineTo(250,70); c.lineTo(290,70); c.lineTo(290,105); c.stroke(); c.setLineDash([]);
  [[70,70],[210,150]].forEach(([x,y])=>{ for(let a=0;a<3;a++) for(let b=0;b<3;b++){ c.fillStyle='#d8d0d8'; c.beginPath(); c.moveTo(x-7+a*7-2,y-5+b*6+2); c.lineTo(x-7+a*7,y-5+b*6-4); c.lineTo(x-7+a*7+2,y-5+b*6+2); c.fill(); } });
  // a raider with a torch and a goblin waiting for him
  _C(c,120,50,9,'rgba(255,200,120,.25)'); _F(c,116,46,8,9,'#c0392b'); _C(c,120,42,4,'#f0c8a0'); _L(c,125,48,131,38,'#ddd',2);
  _C(c,152,52,6,'#5aa040'); c.fillStyle='#5aa040'; c.beginPath(); c.moveTo(148,50); c.lineTo(140,46); c.lineTo(149,54); c.moveTo(156,50); c.lineTo(164,46); c.lineTo(155,54); c.fill(); _F(c,149,50,2,2,'#ffe14a'); _F(c,154,50,2,2,'#ffe14a');
  // the guild's eye
  _C(c,296,22,12,'rgba(0,0,0,.7)'); c.fillStyle='#f4e8d8'; c.beginPath(); c.ellipse(296,22,9,5.5,0,0,6.283); c.fill(); _C(c,296,22,4,'#c0303a'); _C(c,296,22,1.8,'#000');
  _SC(c);
},

'shape-conquest':(c)=>{
  _GV(c,0,0,320,200,'#0b1320','#0d1624','#111d30');
  c.strokeStyle='rgba(120,150,200,.07)';c.lineWidth=1;
  for(let x=0;x<320;x+=40){c.beginPath();c.moveTo(x,0);c.lineTo(x,200);c.stroke()}
  for(let y=0;y<200;y+=40){c.beginPath();c.moveTo(0,y);c.lineTo(320,y);c.stroke()}
  // three flat countries: yours (gold) pushing into two neighbours
  const land=(pts,col)=>{c.fillStyle=col;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();
    c.strokeStyle='#0b1220';c.lineWidth=2;c.stroke()};
  land([[20,40],[120,28],[150,70],[140,150],[60,172],[14,120]],'#f0bf3a');
  land([[120,28],[230,18],[250,90],[190,110],[150,70]],'#5a8fd6');
  land([[150,70],[190,110],[250,90],[300,130],[270,188],[140,150]],'#57c08f');
  const cap=(x,y,col)=>{_C(c,x,y,7,'#0b1220');_C(c,x,y,5,col);_C(c,x,y,2,'#0b1220')};
  cap(80,100,'#f0bf3a');cap(195,60,'#5a8fd6');cap(225,140,'#57c08f');
  // the shape army on the march
  const sh=(t,x,y,col)=>{c.fillStyle=col;c.strokeStyle='#060a12';c.lineWidth=1.5;c.beginPath();
    if(t===0)c.arc(x,y,5,0,6.283);else if(t===1)c.rect(x-5,y-5,10,10);
    else if(t===2){c.moveTo(x,y-7);c.lineTo(x+6,y+5);c.lineTo(x-6,y+5);c.closePath()}
    else{c.moveTo(x+8,y);c.lineTo(x,y+5);c.lineTo(x-6,y);c.lineTo(x,y-5);c.closePath()}c.fill();c.stroke()};
  [[1,150,108],[1,164,120],[0,158,94],[0,172,104],[0,146,124],[2,128,112],[2,120,96],[3,184,70],[3,200,86]].forEach(([t,x,y])=>sh(t,x,y,'#fff3b0'));
  [[0,212,128],[0,222,120],[1,236,132]].forEach(([t,x,y])=>sh(t,x,y,'#b9f0d4'));
  c.strokeStyle='rgba(255,240,200,.8)';c.lineWidth=1;
  c.beginPath();c.moveTo(172,104);c.lineTo(212,128);c.moveTo(128,112);c.lineTo(218,138);c.stroke();
  c.fillStyle='rgba(255,170,80,.35)';c.beginPath();c.arc(222,138,10,0,6.283);c.fill();
  c.fillStyle='#f0bf3a';c.font='bold 15px system-ui,sans-serif';c.fillText('SHAPE CONQUEST',12,24);
},

'imposter':(c)=>{
  _GV(c,0,0,320,200,'#0e0610','#170812','#200a14');
  // a circle of cards: four show the word, one shows the imposter
  const card=(x,y,r,face,imp)=>{c.save();c.translate(x,y);c.rotate(r);
    c.fillStyle='rgba(0,0,0,.4)';c.fillRect(-25,-33,54,70);
    c.fillStyle=imp?'#2a0a14':'#16112c';c.fillRect(-28,-36,54,70);
    c.strokeStyle=imp?'#ff3355':'rgba(0,245,255,.6)';c.lineWidth=2;c.strokeRect(-28,-36,54,70);
    c.textAlign='center';c.fillStyle=imp?'#ff3355':'#00f5ff';c.font=imp?'26px sans-serif':'bold 11px monospace';
    c.fillText(face,-1,imp?8:4);c.restore();};
  card(56,96,-0.28,'PIZZA',0);card(116,78,-0.1,'PIZZA',0);card(178,74,0.06,'?',1);card(240,82,0.2,'PIZZA',0);
  // the suspicious eyes
  c.fillStyle='#f4e8d8';c.beginPath();c.ellipse(166,150,10,6,0,0,6.283);c.ellipse(192,150,10,6,0,0,6.283);c.fill();
  _C(c,170,151,3.2,'#111');_C(c,196,151,3.2,'#111');
  c.textAlign='left';c.fillStyle='#ff3355';c.font='bold 15px system-ui,sans-serif';c.fillText('IMPOSTER',12,186);
  c.fillStyle='rgba(255,255,255,.55)';c.font='bold 11px system-ui,sans-serif';c.fillText('one of you is faking it',100,186);
},

'most-likely-to':(c)=>{
  _GV(c,0,0,320,200,'#120c06','#1a0e12','#22101c');
  c.textAlign='center';c.fillStyle='#ff4fa3';c.font='bold 11px system-ui,sans-serif';c.fillText('WHO\'S MOST LIKELY TO…',160,26);
  c.fillStyle='#fff5e8';c.font='bold 15px monospace';c.fillText('cry at a sad film?',160,48);
  // vote bars
  [['#ffc93c',150,'MUM'],['#00f5ff',96,'DAD'],['#00ff88',52,'NAN']].forEach(([col,w,n],i)=>{
    c.fillStyle='rgba(255,255,255,.06)';c.fillRect(92,68+i*26,170,18);
    c.fillStyle=col;c.fillRect(92,68+i*26,w,18);
    c.textAlign='right';c.fillStyle='#fff5e8';c.font='bold 12px system-ui,sans-serif';c.fillText(n,84,81+i*26);});
  // a gold crown over the winner, and a big one bottom-right
  const crown=(x,y,k)=>{c.fillStyle='#ffc93c';c.beginPath();c.moveTo(x-12*k,y+8*k);c.lineTo(x-12*k,y-6*k);c.lineTo(x-6*k,y+1*k);c.lineTo(x,y-10*k);
    c.lineTo(x+6*k,y+1*k);c.lineTo(x+12*k,y-6*k);c.lineTo(x+12*k,y+8*k);c.closePath();c.fill();
    _C(c,x,y-10*k,2*k,'#ff4fa3');_C(c,x-12*k,y-6*k,1.6*k,'#00f5ff');_C(c,x+12*k,y-6*k,1.6*k,'#00f5ff');};
  crown(258,76,0.8);crown(276,158,1.7);
  c.textAlign='left';c.fillStyle='#ffc93c';c.font='bold 15px system-ui,sans-serif';c.fillText('MOST LIKELY TO',12,188);
},

'rhyme-bomb':(c)=>{
  _GV(c,0,0,320,200,'#0c0614','#1a0b16','#24100a');
  // the word, with rhymes floating off it
  c.textAlign='center';c.fillStyle='#ffe600';c.font='bold 44px monospace';c.fillText('CAT',196,92);
  c.font='bold 15px system-ui,sans-serif';
  [['hat',122,40,'#00f5ff'],['splat',270,44,'#ff0080'],['acrobat',262,128,'#00ff88'],['bat',150,136,'#ff8a00']].forEach(([w,x,y,col])=>{c.fillStyle=col;c.fillText(w,x,y);});
  // the bomb and its lit fuse
  c.fillStyle='#1b1b24';c.beginPath();c.arc(62,118,34,0,6.283);c.fill();
  c.fillStyle='rgba(255,255,255,0.18)';c.beginPath();c.arc(50,104,10,0,6.283);c.fill();
  c.fillStyle='#3a3a48';c.fillRect(70,76,16,12);
  c.strokeStyle='#c9a36b';c.lineWidth=3;c.beginPath();c.moveTo(80,78);c.quadraticCurveTo(96,58,112,64);c.stroke();
  c.fillStyle='#ffe600';c.beginPath();c.arc(114,63,6,0,6.283);c.fill();
  c.fillStyle='#ff8a00';c.beginPath();c.arc(114,63,3,0,6.283);c.fill();
  c.textAlign='left';c.fillStyle='#ff8a00';c.font='bold 15px system-ui,sans-serif';c.fillText('RHYME BOMB',12,186);
},

'scrawl':(c)=>{
  _GV(c,0,0,320,200,'#0a0614','#140c26','#1c1030');
  // the sketch board, slightly tilted like a page on a desk
  c.save();c.translate(112,104);c.rotate(-0.05);
  c.fillStyle='rgba(0,0,0,0.35)';c.fillRect(-86,-66,180,136);
  c.fillStyle='#fdfdfd';c.fillRect(-92,-72,180,136);
  c.lineCap='round';c.lineJoin='round';
  // a wobbly crayon house with a sun
  c.strokeStyle='#222';c.lineWidth=4;c.beginPath();
  c.moveTo(-52,40);c.lineTo(-50,-4);c.lineTo(24,-2);c.lineTo(22,41);c.closePath();c.stroke();
  c.fillStyle='#ffd400';c.beginPath();c.moveTo(-60,-2);c.lineTo(-14,-42);c.lineTo(32,-1);c.closePath();c.fill();
  c.strokeStyle='#ff2d55';c.stroke();
  c.fillStyle='#2979ff';c.fillRect(-18,14,16,27);
  c.strokeStyle='#ff8a00';c.lineWidth=3;c.beginPath();c.arc(58,-40,12,0,Math.PI*2);c.stroke();
  for(let i=0;i<8;i++){const a=i*Math.PI/4;c.beginPath();c.moveTo(58+Math.cos(a)*17,-40+Math.sin(a)*17);c.lineTo(58+Math.cos(a)*23,-40+Math.sin(a)*23);c.stroke();}
  c.restore();
  // the word, still hidden
  c.fillStyle='#ffe600';c.font='bold 13px monospace';c.fillText('_ _ _ _ _',74,26);
  // guesses flying in
  const bub=(x,y,w,t,col)=>{c.fillStyle='rgba(8,12,28,0.92)';c.fillRect(x,y,w,20);c.fillStyle=col;c.fillRect(x,y,3,20);
    c.fillStyle='#dfe7ff';c.font='bold 11px sans-serif';c.fillText(t,x+8,y+14);};
  bub(214,58,96,'boat?','#00f5ff');
  bub(222,88,88,'castle','#b300ff');
  bub(206,118,104,'is close!','#ffe600');
  c.fillStyle='rgba(0,255,136,0.95)';c.fillRect(210,150,100,20);
  c.fillStyle='#02150b';c.font='bold 11px sans-serif';c.fillText('Mo got it!',218,164);
  // the crayon
  c.save();c.translate(200,176);c.rotate(-0.7);
  c.fillStyle='#ff0080';c.fillRect(0,-5,46,10);c.fillStyle='#ffd6e8';c.beginPath();c.moveTo(0,-5);c.lineTo(-12,0);c.lineTo(0,5);c.fill();
  c.restore();
  _SC(c);
},

'gridlock':(c)=>{
  _GV(c,0,0,320,200,'#04060e','#060c18','#0a1a34');
  // the arena floor
  c.strokeStyle='rgba(0,245,255,0.07)';c.lineWidth=1;c.beginPath();
  for(let x=0;x<=320;x+=16){c.moveTo(x+.5,0);c.lineTo(x+.5,200);}
  for(let y=0;y<=200;y+=16){c.moveTo(0,y+.5);c.lineTo(320,y+.5);}
  c.stroke();
  c.strokeStyle='rgba(0,245,255,0.45)';c.lineWidth=2;c.strokeRect(9,9,302,182);
  // three cycles, each boxing the next one in
  const ride=(pts,col)=>{
    c.strokeStyle=col;c.lineWidth=5;c.lineCap='butt';c.lineJoin='miter';
    c.beginPath();c.moveTo(pts[0],pts[1]);
    for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);
    c.stroke();
    c.save();c.shadowColor=col;c.shadowBlur=12;
    _F(c,pts[pts.length-2]-5,pts[pts.length-1]-5,10,10,col);c.restore();
  };
  ride([26,40,150,40,150,120,84,120,84,74],'#00f5ff');
  ride([292,160,190,160,190,64,246,64,246,112],'#ff0080');
  ride([120,182,120,146,232,146,232,182],'#00ff88');
  // a pickup waiting to be taken
  c.strokeStyle='#ffe600';c.lineWidth=2;c.strokeRect(58,158,12,12);
  c.fillStyle='rgba(255,230,0,0.35)';c.fillRect(58,158,12,12);
  _SC(c);
},

'patch-notes':(c)=>{
  _GV(c,0,0,320,200,'#07090c','#0b0f14','#121922');
  // the changelog itself: buff and nerf lines in diff green and red
  const rows=[[1,74],[0,96],[1,58],[0,84],[1,66]];
  c.textAlign='left';c.textBaseline='middle';
  rows.forEach(([buff,w],i)=>{
    const y=30+i*24;
    _F(c,12,y-10,176,20,buff?'rgba(63,185,80,0.10)':'rgba(248,81,73,0.10)');
    _F(c,12,y-10,2,20,buff?'#3fb950':'#f85149');
    c.fillStyle=buff?'#3fb950':'#f85149';c.font='10px monospace';c.fillText(buff?'+':'−',21,y);
    _F(c,32,y-3,w,2,'rgba(213,221,229,0.5)');
    _F(c,32,y+3,w*0.55,2,'rgba(213,221,229,0.2)');
  });
  _F(c,12,4,58,14,'#0d1a11');c.strokeStyle='#1c3a24';c.lineWidth=1;c.strokeRect(12.5,4.5,57,13);
  c.fillStyle='#3fb950';c.font='9px monospace';c.fillText('v0.1.14',17,11.5);

  // one card taking the hit, with a sibling behind it for depth
  c.save();c.translate(238,104);c.rotate(0.07);
  _F(c,-34,-52,68,104,'#0d1117');c.strokeStyle='#2c3947';c.lineWidth=1;c.strokeRect(-34.5,-52.5,69,105);
  c.restore();
  c.save();c.translate(258,100);c.rotate(-0.05);
  _F(c,-38,-56,76,112,'#121922');
  c.strokeStyle='#f85149';c.lineWidth=1.5;c.strokeRect(-38.5,-56.5,77,113);
  _F(c,-27,-42,46,2,'rgba(213,221,229,0.6)');           // title rule
  c.fillStyle='#f85149';c.font='7px monospace';c.textAlign='left';c.fillText('FIRE',-27,-31);
  // the patched number: base struck through, new value in green
  c.fillStyle='#5a6672';c.font='15px monospace';c.fillText('9',-25,4);
  c.strokeStyle='#f85149';c.lineWidth=1.4;c.beginPath();c.moveTo(-28,3);c.lineTo(-15,3);c.stroke();
  c.fillStyle='#3fb950';c.font='bold 20px monospace';c.fillText('14',-8,4);
  _F(c,-27,26,52,2,'rgba(213,221,229,0.22)');
  _F(c,-27,34,36,2,'rgba(213,221,229,0.22)');
  _C(c,-38,-56,11,'#171208');c.strokeStyle='#d29922';c.lineWidth=1.5;c.beginPath();c.arc(-38,-56,11,0,6.28);c.stroke();
  c.fillStyle='#d29922';c.font='bold 12px monospace';c.textAlign='center';c.fillText('2',-38,-51.5);
  c.restore();
  _SC(c);
},

'car-mechanic':(c)=>{
  // an engine bay under a work light: red fenders, valve cover with coils, battery, belt drive, a ratchet resting on the fender
  _GV(c,0,0,320,200,'#2a2c2f','#151719');
  c.fillStyle='#b8322a';c.fillRect(18,22,18,166);c.fillRect(284,22,18,166);
  const g=c.createLinearGradient(0,22,0,188);g.addColorStop(0,'#232528');g.addColorStop(1,'#141618');c.fillStyle=g;c.fillRect(36,22,248,166);
  c.fillStyle='#2c3036';c.fillRect(70,26,160,16);c.fillStyle='rgba(170,180,190,.35)';for(let x=72;x<228;x+=2)c.fillRect(x,28,1,12);
  c.fillStyle='#1a1c1f';c.fillRect(100,70,130,64);c.fillStyle='rgba(255,255,255,.06)';for(let y=76;y<130;y+=5)c.fillRect(104,y,122,1);
  for(let i=0;i<4;i++){c.fillStyle='#2b2e33';c.fillRect(112+i*30,78,14,40);c.fillStyle='#c9a227';c.fillRect(114+i*30,86,10,2);c.fillStyle='#5a6069';c.fillRect(113+i*30,72,12,8)}
  c.fillStyle='#1b1d20';c.fillRect(44,52,48,58);c.fillStyle='#f2c230';c.fillRect(50,70,36,22);c.fillStyle='#1b1d20';c.font='900 9px sans-serif';c.textAlign='center';c.fillText('12V',68,85);
  c.fillStyle='#c33';c.fillRect(76,48,10,8);c.fillStyle='#3a3e44';c.fillRect(50,48,10,8);
  const pul=[[256,72,9],[270,104,8],[248,124,10],[262,148,14]];c.strokeStyle='#0d0e10';c.lineWidth=5;c.beginPath();c.moveTo(256,63);c.lineTo(278,104);c.lineTo(276,148);c.lineTo(262,162);c.lineTo(238,124);c.closePath();c.stroke();
  for(const[x,y,r]of pul){const pg=c.createRadialGradient(x-r*.3,y-r*.3,1,x,y,r);pg.addColorStop(0,'#eef1f4');pg.addColorStop(1,'#7d858e');c.fillStyle=pg;c.beginPath();c.arc(x,y,r,0,6.283);c.fill();c.fillStyle='#3a3e44';c.beginPath();c.arc(x,y,r*.3,0,6.283);c.fill()}
  c.fillStyle='#f2c230';c.beginPath();c.arc(150,152,8,0,6.283);c.fill();c.fillStyle='#1b1d20';c.beginPath();c.arc(150,152,4,0,6.283);c.fill();
  c.save();c.translate(60,160);c.rotate(-.5);c.fillStyle='#c9ced5';c.fillRect(0,-3,70,6);c.fillStyle='#c33';c.fillRect(8,-3.5,34,7);c.beginPath();c.arc(76,0,8,0,6.283);c.fillStyle='#dfe3e8';c.fill();c.restore();
  const lg2=c.createRadialGradient(160,60,10,160,90,200);lg2.addColorStop(0,'rgba(255,240,210,.18)');lg2.addColorStop(1,'rgba(0,0,0,.35)');c.fillStyle=lg2;c.fillRect(0,0,320,200);
  _SC(c);
},
'haymaker':(c)=>{
  // spotlit ring: Blaze's flaming straight lands on Volt's chin, lightning crackling behind him
  _GV(c,0,0,320,200,'#1c0d08','#050304');
  for(let i=0;i<110;i++){c.fillStyle=`rgba(${110+i*37%110},${70+i*53%70},${80+i*29%90},.32)`;c.beginPath();c.arc((i*53+(i>>4)*17)%330-5,28+((i*31)%70),3+(i%3),0,6.3);c.fill()}
  const sp=c.createRadialGradient(160,20,10,160,130,190);sp.addColorStop(0,'rgba(255,232,190,.42)');sp.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=sp;c.fillRect(0,0,320,200);
  c.fillStyle='#cdd1d8';c.beginPath();c.moveTo(18,200);c.lineTo(302,200);c.lineTo(262,128);c.lineTo(58,128);c.closePath();c.fill();
  c.fillStyle='rgba(15,15,25,.85)';c.beginPath();c.ellipse(160,172,70,18,0,0,6.3);c.fill();c.strokeStyle='#ffc83a';c.lineWidth=2.5;c.beginPath();c.ellipse(160,172,64,15,0,0,6.3);c.stroke();
  c.fillStyle='#b9bec6';c.fillRect(54,86,7,46);c.fillRect(259,86,7,46);c.fillStyle='#d8202a';c.fillRect(52,92,11,34);c.fillStyle='#1f5fd8';c.fillRect(257,92,11,34);
  [['#e0262f',94],['#f2f2f2',106],['#2f6fe0',118]].forEach(([col,y])=>{c.strokeStyle=col;c.lineWidth=2.5;c.beginPath();c.moveTo(60,y);c.quadraticCurveTo(160,y+5,262,y);c.stroke()});
  // lightning behind the right boxer
  c.strokeStyle='#bff4ff';c.shadowColor='#5fdcff';c.shadowBlur=14;c.lineWidth=3;c.beginPath();c.moveTo(250,0);c.lineTo(236,40);c.lineTo(250,52);c.lineTo(232,96);c.lineTo(246,104);c.lineTo(226,150);c.stroke();c.shadowBlur=0;
  const limb=(x1,y1,x2,y2,w,col)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()};
  const glove=(x,y,r,col)=>{const g=c.createRadialGradient(x-r*.35,y-r*.35,1,x,y,r);g.addColorStop(0,'#fff');g.addColorStop(.25,col);g.addColorStop(1,'#000');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,6.3);c.fill()};
  // left boxer - Blaze, throwing
  const sk='#b9794f';limb(103,138,96,186,11,sk);limb(119,138,128,186,11,sk);
  c.fillStyle='#e0461a';c.fillRect(96,120,32,24);c.fillStyle='#ffcc33';c.fillRect(96,118,32,5);
  const torso=(x,y,lean,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(x-19+lean,y-20);c.quadraticCurveTo(x+lean,y-26,x+19+lean,y-20);c.lineTo(x+12,y+20);c.lineTo(x-12,y+20);c.closePath();c.fill();c.beginPath();c.arc(x-16+lean,y-17,7,0,6.3);c.arc(x+16+lean,y-17,7,0,6.3);c.fill()};
  torso(111,102,2,sk);
  limb(98,88,124,82,8,sk);glove(128,80,9,'#d11f1a');
  limb(126,86,170,76,9,sk);
  c.fillStyle=sk;c.fillRect(110,72,8,8);c.beginPath();c.arc(115,67,12,0,6.3);c.fill();
  c.fillStyle='#ff4a12';for(let i=0;i<6;i++){c.beginPath();c.moveTo(104+i*4,61);c.lineTo(102+i*4.6,46-(i%2)*5);c.lineTo(109+i*4,60);c.fill()}
  // fire around the punching glove
  for(let i=0;i<26;i++){const a=i*2.4,r=4+(i*7)%16;c.fillStyle=`rgba(255,${120+(i*23)%120},20,${.7-(r/30)})`;c.beginPath();c.arc(170-Math.cos(a)*r*.9-r*.5,76+Math.sin(a)*r*.6,4+(i%4),0,6.3);c.fill()}
  glove(180,75,11,'#ff3a1a');
  // right boxer - Volt, head snapping back
  const sk2='#f0c8a0';limb(209,140,200,186,11,sk2);limb(227,140,236,186,11,sk2);
  c.fillStyle='#ffd21f';c.fillRect(202,122,32,24);c.fillStyle='#15151a';c.fillRect(202,120,32,5);
  torso(217,104,4,sk2);
  limb(203,88,196,110,8,sk2);glove(194,114,9,'#1f6bff');limb(234,90,248,114,8,sk2);glove(250,118,9,'#1f6bff');
  c.fillStyle=sk2;c.fillRect(214,74,8,8);c.beginPath();c.arc(222,68,12,0,6.3);c.fill();c.fillStyle='#ffe27a';c.beginPath();c.arc(225,63,11.5,Math.PI*.95,6.35);c.fill();
  // impact star
  c.fillStyle='#fff8e0';c.shadowColor='#ffb020';c.shadowBlur=18;c.beginPath();for(let i=0;i<16;i++){const a=i*Math.PI/8,r=i%2?7:19;c.lineTo(194+Math.cos(a)*r,72+Math.sin(a)*r)}c.closePath();c.fill();c.shadowBlur=0;
  for(let i=0;i<10;i++){c.fillStyle='rgba(220,240,255,.85)';c.beginPath();c.arc(198+i*4.5,62+((i*13)%14)-i*1.5,1.6,0,6.3);c.fill()}
  const vg=c.createRadialGradient(160,100,60,160,100,210);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.65)');c.fillStyle=vg;c.fillRect(0,0,320,200);
  _SC(c);
},
'ping':(c)=>{
  // first person down a pitch-black hall: a clap has lit the walls in dots, and the Listener waits at the far end
  c.fillStyle='#000';c.fillRect(0,0,320,200);
  const vx=176,vy=96,P=(u,v,z)=>{const k=1/(1+z*.6);return [vx+u*k*170,vy+v*k*118]};
  for(let z=0;z<6;z+=.16){const a=Math.max(0,.9-z*.15),d=Math.max(.7,1.9-z*.3);
    for(let h=-1;h<=1.001;h+=.16)for(const sd of [-1,1]){const p=P(sd,h,z);c.fillStyle='rgba(127,214,200,'+a+')';c.fillRect(p[0],p[1],d,d)}
    for(let w=-.96;w<=1;w+=.16){const p=P(w,1,z);c.fillStyle='rgba(127,214,200,'+(a*.75)+')';c.fillRect(p[0],p[1],d,d)}}
  c.lineWidth=1.3;for(const [u,v] of [[-1,-1],[1,-1],[-1,1],[1,1]]){const a=P(u,v,0),b=P(u,v,6);const g=c.createLinearGradient(a[0],a[1],b[0],b[1]);g.addColorStop(0,'rgba(127,214,200,.95)');g.addColorStop(1,'rgba(127,214,200,0)');c.strokeStyle=g;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
  c.strokeStyle='rgba(200,255,245,.85)';c.lineWidth=1.6;c.beginPath();for(let i=0;i<=20;i++){const w=-1+i/10,p=P(w,1,1.1+.25*(1-w*w));i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}c.stroke();
  const f=P(.08,1,3.1),hd=P(.08,-1,3.1),s=(f[1]-hd[1])/2.7,X=f[0],Y=f[1],q=(x,y)=>[X+x*s,Y-y*s];
  c.strokeStyle='#ff3b2f';c.lineWidth=1.6;c.lineCap='round';c.shadowColor='#ff3b2f';c.shadowBlur=8;
  const L=pts=>{c.beginPath();pts.forEach((p,i)=>{const r=q(p[0],p[1]);i?c.lineTo(r[0],r[1]):c.moveTo(r[0],r[1])});c.stroke()};
  L([[-.18,0],[-.12,.45],[-.1,1]]);L([[.18,0],[.14,.45],[.1,1]]);L([[-.1,1],[0,1.05],[.1,1]]);
  L([[0,1.05],[-.03,1.5],[0,1.92]]);L([[-.2,1.88],[.2,1.88]]);for(let k=0;k<4;k++)L([[-.17,1.45+k*.1],[.17,1.45+k*.1]]);
  L([[-.2,1.88],[-.32,1.3],[-.36,.72]]);L([[.2,1.88],[.34,1.3],[.4,.72]]);L([[-.36,.72],[-.42,.55]]);L([[-.36,.72],[-.33,.53]]);L([[.4,.72],[.46,.55]]);L([[.4,.72],[.37,.53]]);
  L([[0,1.92],[.02,2.08]]);c.beginPath();const hc=q(.03,2.2);c.ellipse(hc[0],hc[1],.16*s,.13*s,0,0,6.3);c.stroke();
  L([[-.1,2.28],[-.32,2.62],[-.16,2.34]]);L([[.14,2.28],[.36,2.62],[.2,2.34]]);
  c.shadowBlur=0;c.strokeStyle='#ff3b2f';c.lineWidth=1;for(let k=-3;k<=3;k++)L([[.03+k*.035,2.12],[.03+k*.035,2.08]]);
  c.font="bold 32px 'Courier New',monospace";c.fillStyle='#e8e2d0';c.shadowColor='rgba(232,226,208,.6)';c.shadowBlur=10;c.fillText('PING',14,186);c.shadowBlur=0;
},
'five-nights-at-monkes':(c)=>{
  // the keeper's office at 2 AM: a lit west doorway with Bongo grinning in it, a shut east shutter, eyes in the vent
  _GV(c,0,0,320,200,'#10201a','#0a140f');
  c.fillStyle='#16291f';for(let y=0;y<160;y+=12)for(let x=(y/12%2)*9;x<320;x+=18)c.fillRect(x+1,y+1,16,10);
  c.fillStyle='#2a1a08';c.fillRect(96,8,128,20);c.fillStyle='#e3b830';c.font='900 13px sans-serif';c.textAlign='center';c.fillText('MONKE MOUNTAIN',160,23);
  // window with Howla's red eyes
  c.fillStyle='#2b2b24';c.fillRect(116,36,88,60);_GV(c,120,40,80,52,'#05081a','#14223a');_C(c,150,62,3,'#ff3b3b');_C(c,166,62,3,'#ff3b3b');c.fillStyle='#2b2b24';c.fillRect(158,40,3,52);
  // west door, lit, Bongo
  c.fillStyle='#3a3a32';c.fillRect(4,40,74,160);const g=c.createRadialGradient(41,70,4,41,120,90);g.addColorStop(0,'rgba(255,226,140,.85)');g.addColorStop(1,'rgba(70,55,15,.25)');c.fillStyle='#020302';c.fillRect(10,46,62,154);c.fillStyle=g;c.fillRect(10,46,62,154);
  c.save();c.beginPath();c.rect(10,46,62,154);c.clip();
  c.fillStyle='#22222a';c.beginPath();c.ellipse(41,160,40,38,0,0,6.283);c.fill();
  _C(c,24,104,9,'#34343c');_C(c,58,104,9,'#34343c');_C(c,41,108,22,'#34343c');c.fillStyle='#5c5c68';c.beginPath();c.ellipse(41,113,15,13,0,0,6.283);c.fill();c.fillStyle='#1c1c22';c.fillRect(25,99,32,7);
  c.shadowColor='#ffb02e';c.shadowBlur=8;_C(c,34,108,2.6,'#ffb02e');_C(c,48,108,2.6,'#ffb02e');c.shadowBlur=0;
  c.fillStyle='#2a0806';c.beginPath();c.ellipse(41,121,8,5,0,0,6.283);c.fill();c.fillStyle='#f4ecd0';for(let i=0;i<4;i++)c.fillRect(35+i*3.5,117,2.2,3);
  c.fillStyle='#c2452d';c.beginPath();c.moveTo(31,132);c.lineTo(41,137);c.lineTo(31,142);c.fill();c.beginPath();c.moveTo(51,132);c.lineTo(41,137);c.lineTo(51,142);c.fill();c.restore();
  // east shutter
  c.fillStyle='#3a3a32';c.fillRect(242,40,74,160);c.fillStyle='#55584e';c.fillRect(248,46,62,154);c.fillStyle='#45483f';for(let y=58;y<200;y+=10)c.fillRect(248,y,62,2);
  for(let x=248;x<310;x+=12){c.fillStyle='#e3b830';c.beginPath();c.moveTo(x,190);c.lineTo(x+6,190);c.lineTo(x+12,182);c.lineTo(x+6,182);c.fill()}
  // vent with Mimi's pink eyes, desk, bananas
  c.fillStyle='#2d302a';c.fillRect(86,112,46,26);c.fillStyle='#020302';c.fillRect(89,115,40,20);c.shadowColor='#ff6fb5';c.shadowBlur=6;_C(c,104,125,1.8,'#ff6fb5');_C(c,114,125,1.8,'#ff6fb5');c.shadowBlur=0;c.fillStyle='#50544a';for(let x=91;x<129;x+=5)c.fillRect(x,115,1.5,20);
  c.fillStyle='#3a2614';c.beginPath();c.moveTo(92,150);c.lineTo(236,150);c.lineTo(250,200);c.lineTo(78,200);c.fill();c.fillStyle='#5a3a1e';c.fillRect(92,148,144,5);
  c.fillStyle='#22241e';c.fillRect(140,120,46,32);c.fillStyle='#0d2a18';c.fillRect(144,124,38,24);c.fillStyle='rgba(141,255,176,.35)';for(let y=126;y<148;y+=4)c.fillRect(144,y,38,1);
  c.fillStyle='#e8c030';for(let i=0;i<3;i++){c.save();c.translate(206,146);c.rotate(-.5+i*.3);c.beginPath();c.ellipse(9,0,10,3,0,0,6.283);c.fill();c.restore()}
  c.fillStyle='#ffd23f';c.font='900 20px sans-serif';c.textAlign='right';c.shadowColor='#000';c.shadowBlur=4;c.fillText('2 AM',236,116);c.shadowBlur=0;c.textAlign='left';
  const vg=c.createRadialGradient(160,120,40,160,100,220);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');c.fillStyle=vg;c.fillRect(0,0,320,200);
  _SC(c);
},
'heist-crew':(c)=>{
  // top-down night blueprint of a bank: a guard's torch cone, a camera sweep, the crew sneaking to an open vault
  _GV(c,0,0,320,200,'#0b1220','#05070c');
  c.fillStyle='#1d2a40';c.fillRect(20,20,280,160);c.fillStyle='#3d4a63';c.fillRect(28,28,128,72);c.fillRect(164,28,128,72);c.fillRect(28,108,128,64);c.fillStyle='#6c737c';c.fillRect(164,108,128,64);
  c.strokeStyle='rgba(255,255,255,.06)';c.lineWidth=1;for(let x=28;x<292;x+=8){c.beginPath();c.moveTo(x,28);c.lineTo(x,172);c.stroke()}
  c.fillStyle='#7a5636';c.fillRect(150,52,14,10);c.fillRect(84,100,14,8);c.fillStyle='#8a9098';c.fillRect(220,100,22,8);
  // vault door swung open, gold inside
  c.fillStyle='#2a2e36';c.beginPath();c.arc(260,140,22,0,6.283);c.fill();c.fillStyle='#9aa3ad';c.beginPath();c.arc(260,140,18,0,6.283);c.fill();c.fillStyle='#4a5058';c.beginPath();c.arc(260,140,6,0,6.283);c.fill();
  c.fillStyle='#e8c547';for(let i=0;i<5;i++)c.fillRect(178+i*9,150-(i%2)*6,8,5);
  // guard torch cone + camera cone
  const cone=(x,y,a,r,col)=>{const g=c.createRadialGradient(x,y,2,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.moveTo(x,y);c.arc(x,y,r,a-.45,a+.45);c.closePath();c.fill()};
  cone(70,60,.4,90,'rgba(255,235,170,.55)');cone(150,30,1.9,70,'rgba(255,60,60,.45)');
  c.fillStyle='#2a3a5a';c.beginPath();c.arc(70,60,8,0,6.283);c.fill();c.fillStyle='#e8e8e8';c.beginPath();c.arc(70,60,4,0,6.283);c.fill();
  c.fillStyle='#ddd';c.fillRect(146,26,8,5);
  // the crew in four role colours
  [['#39d0ff',196,130],['#ffcf3a',212,122],['#ff5a6a',228,132],['#3ddc84',206,146]].forEach(([col,x,y])=>{c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.arc(x+2,y+3,7,0,6.283);c.fill();c.fillStyle=col;c.beginPath();c.arc(x,y,7,0,6.283);c.fill();c.fillStyle='#1b1b1b';c.beginPath();c.arc(x,y,3.5,0,6.283);c.fill()});
  const vg=c.createRadialGradient(200,120,40,160,100,220);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.6)');c.fillStyle=vg;c.fillRect(0,0,320,200);
  _SC(c);
},
'bomb-squad':(c)=>{
  // a bomb case on a table: red seven-segment timer, cut wires, a big button, the manual's corner peeking in
  _GV(c,0,0,320,200,'#26292c','#121314');
  c.save();c.translate(196,18);c.rotate(.12);c.fillStyle='#efe7d4';c.fillRect(0,0,120,150);c.fillStyle='#2a2620';c.font='700 10px "Courier New",monospace';c.fillText('BOMB DEFUSAL',10,22);c.fillText('MANUAL',10,36);for(let i=0;i<8;i++)c.fillRect(10,50+i*10,90-((i*17)%40),2);c.restore();
  c.fillStyle='#000';c.globalAlpha=.5;c.fillRect(22,40,206,142);c.globalAlpha=1;
  const cg=c.createLinearGradient(0,34,0,176);cg.addColorStop(0,'#4a4f55');cg.addColorStop(1,'#2e3237');c.fillStyle=cg;c.fillRect(16,34,206,142);
  for(let x=20;x<218;x+=10){c.fillStyle=((x/10)|0)%2?'#e8b923':'#151515';c.fillRect(x,37,8,4);c.fillRect(x,169,8,4)}
  c.fillStyle='#24282c';c.fillRect(24,48,90,56);c.fillRect(122,48,90,56);c.fillRect(24,110,90,56);c.fillRect(122,110,90,56);
  c.fillStyle='#090909';c.fillRect(34,58,70,30);c.fillStyle='#ff3b2a';c.font='700 24px "Courier New",monospace';c.textAlign='center';c.shadowColor='#ff3b2a';c.shadowBlur=10;c.fillText('0:42',69,82);c.shadowBlur=0;
  const cols=['#d8322c','#2d5fd8','#f0c428','#ececec'];cols.forEach((col,i)=>{const y=60+i*11;c.strokeStyle=col;c.lineWidth=4;c.lineCap='round';if(i===1){c.beginPath();c.moveTo(132,y);c.lineTo(160,y+3);c.stroke();c.beginPath();c.moveTo(170,y+3);c.lineTo(202,y);c.stroke()}else{c.beginPath();c.moveTo(132,y);c.quadraticCurveTo(167,y+6,202,y);c.stroke()}});
  const bg=c.createRadialGradient(62,130,3,69,138,26);bg.addColorStop(0,'#ff8a80');bg.addColorStop(1,'#a51c16');c.fillStyle=bg;c.beginPath();c.arc(69,138,22,0,6.283);c.fill();c.fillStyle='#fff';c.font='900 9px sans-serif';c.fillText('HOLD',69,141);
  ['#d8322c','#2d5fd8','#2e9e4c','#f0c428'].forEach((col,i)=>{const a=i*Math.PI/2;c.save();c.translate(167+Math.cos(a)*16,138+Math.sin(a)*16);c.rotate(Math.PI/4);c.fillStyle=col;c.fillRect(-8,-8,16,16);c.restore()});
  c.fillStyle='#3ddc84';c.beginPath();c.arc(206,54,3,0,6.283);c.fill();
  _SC(c);
},
'midnight-post':(c)=>{
  // the gate window at night: a face under the sodium lamp, torch-lit eyes shining back, the red barrier arm
  _GV(c,0,0,320,200,'#05070b','#0c0f10','#1a140a');
  const lamp=c.createRadialGradient(120,10,4,120,90,170);lamp.addColorStop(0,'rgba(255,170,70,.35)');lamp.addColorStop(1,'rgba(255,170,70,0)');c.fillStyle=lamp;c.fillRect(0,0,320,200);
  _F(c,14,80,212,120,'#15181a');
  // torch shadow on the wall, then the visitor
  c.save();c.filter='blur(4px)';_C(c,150,112,40,'rgba(0,0,0,.55)');c.restore();c.filter='none';
  c.fillStyle='#3d4a2c';c.beginPath();c.moveTo(62,200);c.quadraticCurveTo(64,152,104,146);c.lineTo(136,146);c.quadraticCurveTo(176,152,178,200);c.fill();
  _F(c,112,128,16,22,'#c99169');
  c.fillStyle='#c99169';c.beginPath();c.ellipse(120,104,30,36,0,0,6.283);c.fill();
  c.fillStyle='#1b1410';c.beginPath();c.ellipse(120,86,31,22,0,3.1416,6.283);c.fill();
  c.save();c.shadowColor='#e8ff7a';c.shadowBlur=12;_C(c,109,100,4.2,'#f2ff9c');_C(c,131,100,4.2,'#f2ff9c');c.restore();
  c.fillStyle='#2a0d0b';c.beginPath();c.ellipse(120,122,11,6,0,0,6.283);c.fill();
  c.fillStyle='#f1ede2';for(let i=0;i<8;i++){const x=109+i*2.75;c.beginPath();c.moveTo(x,116);c.lineTo(x+1.4,120);c.lineTo(x+2.75,116);c.fill();c.beginPath();c.moveTo(x,128);c.lineTo(x+1.4,124);c.lineTo(x+2.75,128);c.fill();}
  // torch beam
  c.save();c.globalCompositeOperation='lighter';const b=c.createRadialGradient(120,104,0,120,104,80);b.addColorStop(0,'rgba(255,250,225,.22)');b.addColorStop(1,'rgba(255,250,225,0)');c.fillStyle=b;c.fillRect(0,0,320,200);c.restore();
  // rain
  c.strokeStyle='rgba(170,190,210,.25)';c.lineWidth=1;c.beginPath();for(let i=0;i<40;i++){const x=(i*71.3)%230,y=(i*43.7)%200;c.moveTo(x,y);c.lineTo(x-2,y+9);}c.stroke();
  // window frame + booth side
  _F(c,0,0,320,8,'#0d110e');_F(c,0,0,8,200,'#0d110e');_F(c,226,0,94,200,'#0d110e');
  // barrier arm + the stamps on the desk
  _F(c,252,60,8,60,'#3a3a3a');c.save();c.translate(256,64);c.rotate(-0.5);for(let i=0;i<5;i++)_F(c,-2+i*14,-4,14,8,i%2?'#f1ede2':'#d32f2f');c.restore();
  c.font='900 13px sans-serif';c.textAlign='center';
  c.save();c.translate(272,150);c.rotate(-.18);c.strokeStyle='#5fd47e';c.lineWidth=2;c.strokeRect(-36,-12,72,22);c.fillStyle='#5fd47e';c.fillText('ADMIT',0,4);c.restore();
  c.save();c.translate(272,182);c.rotate(.12);c.fillStyle='#c4221a';c.fillRect(-38,-12,76,22);c.fillStyle='#fff';c.fillText('DETAIN',0,4);c.restore();
  c.fillStyle='#ff6b3d';c.font='700 14px monospace';c.fillText('03:12',272,28);
  _SC(c);
},

'one-for-the-road':(c)=>{
  // last orders: a margarita on the bar, the neon over the mirror, and the road home at night through the window
  _GV(c,0,0,320,200,'#2a1412','#120a09');
  // window onto the street at night: moon, hills, a sodium lamp, headlights coming
  _GV(c,176,18,128,92,'#070b1a','#141c38','#24263a');
  c.fillStyle='#e8ecf6';c.beginPath();c.arc(214,40,7,0,6.3);c.fill();
  c.fillStyle='rgba(255,255,255,.8)';[[186,28],[262,30],[290,46],[228,26],[276,24]].forEach(([x,y])=>c.fillRect(x,y,1.5,1.5));
  c.fillStyle='#10142a';c.beginPath();c.moveTo(176,92);c.lineTo(206,76);c.lineTo(236,86);c.lineTo(270,70);c.lineTo(304,82);c.lineTo(304,110);c.lineTo(176,110);c.closePath();c.fill();
  c.fillStyle='#1c1d24';c.beginPath();c.moveTo(222,110);c.lineTo(244,92);c.lineTo(250,92);c.lineTo(284,110);c.closePath();c.fill();
  c.strokeStyle='#e8e4d8';c.lineWidth=1.2;c.setLineDash([4,4]);c.beginPath();c.moveTo(247,93);c.lineTo(253,110);c.stroke();c.setLineDash([]);
  c.strokeStyle='#2a2a30';c.lineWidth=2;c.beginPath();c.moveTo(286,110);c.lineTo(286,62);c.lineTo(276,62);c.stroke();
  c.shadowColor='#ffa04a';c.shadowBlur=14;c.fillStyle='#ffc078';c.beginPath();c.arc(276,64,3,0,6.3);c.fill();c.shadowBlur=0;
  c.fillStyle='rgba(255,238,190,.95)';c.beginPath();c.arc(244,103,2,0,6.3);c.arc(251,103,2,0,6.3);c.fill();
  c.strokeStyle='#c9a04e';c.lineWidth=4;c.strokeRect(176,18,128,92);c.beginPath();c.moveTo(240,18);c.lineTo(240,110);c.stroke();
  // neon over the back bar
  c.font='italic 22px Georgia,serif';c.textAlign='left';c.shadowColor='#ff3d6a';c.shadowBlur=12;c.fillStyle='#ffd0d8';c.fillText('One for the Road',12,44);c.shadowBlur=0;
  // bottles on the shelf
  _F(c,0,96,176,6,'#5a2c14');
  [['#d8d0c0',14],['#2a6a3a',36],['#8a2a12',58],['#f0e6c0',80],['#b5651d',102],['#7fbf3a',124],['#e08a2a',146]].forEach(([col,x],i)=>{const h=34+(i%3)*6;c.fillStyle=col;c.fillRect(x,96-h,14,h);c.fillRect(x+4,96-h-10,6,10);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(x+2,96-h+4,3,h-8)});
  // the counter
  _GV(c,0,128,320,72,'#7a3a1c','#3a1a0c');
  _F(c,0,126,320,5,'#c9a04e');
  // shot glasses, three upside down already
  for(let i=0;i<6;i++){const x=20+i*26,dn=i<3;c.fillStyle='rgba(240,245,250,.55)';c.beginPath();if(dn){c.moveTo(x,158);c.lineTo(x+14,158);c.lineTo(x+12,142);c.lineTo(x+2,142);}else{c.moveTo(x,142);c.lineTo(x+14,142);c.lineTo(x+12,158);c.lineTo(x+2,158);}c.closePath();c.fill();if(!dn){c.fillStyle='rgba(212,220,120,.8)';c.fillRect(x+2,147,10,10)}}
  // the margarita
  const gx=244,gy=176;
  c.fillStyle='rgba(235,240,245,.5)';c.fillRect(gx-2,gy-36,4,34);c.beginPath();c.ellipse(gx,gy,18,4,0,0,6.3);c.fill();
  c.fillStyle='rgba(230,240,150,.85)';c.beginPath();c.moveTo(gx-34,gy-70);c.lineTo(gx+34,gy-70);c.lineTo(gx+8,gy-40);c.lineTo(gx-8,gy-40);c.closePath();c.fill();
  c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=2;c.beginPath();c.moveTo(gx-36,gy-72);c.lineTo(gx-8,gy-38);c.moveTo(gx+36,gy-72);c.lineTo(gx+8,gy-38);c.stroke();
  c.fillStyle='#f4f4ee';for(let i=0;i<16;i++)c.fillRect(gx-34+i*4.3,gy-73,2,2);
  c.fillStyle='#8ec43a';c.beginPath();c.arc(gx+30,gy-72,9,Math.PI*0.9,Math.PI*1.95);c.fill();
},
'last-train':(c)=>{
  // the night line: lit carriages, the engine's lamp on the snow, the front burning on the horizon behind
  _GV(c,0,0,320,200,'#05070f','#121a2c','#1c2436');
  const fg=c.createRadialGradient(-10,140,4,-10,140,190);fg.addColorStop(0,'rgba(255,90,40,.55)');fg.addColorStop(1,'rgba(200,40,10,0)');c.fillStyle=fg;c.fillRect(0,0,320,200);
  c.fillStyle='rgba(255,250,235,.7)';for(let i=0;i<30;i++)c.fillRect((i*97)%320,(i*53)%90,1,1);
  _C(c,250,34,10,'#e9edf6');
  c.fillStyle='#2a3448';c.beginPath();c.moveTo(150,140);c.lineTo(220,70);c.lineTo(300,140);c.fill();
  c.fillStyle='#e8edf2';c.beginPath();c.moveTo(205,85);c.lineTo(220,70);c.lineTo(236,86);c.lineTo(222,82);c.fill();
  _GV(c,0,140,320,60,'#1d2638','#0b111d');
  // headlamp beam
  c.save();c.globalCompositeOperation='lighter';const hb=c.createLinearGradient(262,0,330,0);hb.addColorStop(0,'rgba(255,220,150,.45)');hb.addColorStop(1,'rgba(255,220,150,0)');c.fillStyle=hb;c.beginPath();c.moveTo(262,118);c.lineTo(330,96);c.lineTo(330,160);c.lineTo(262,128);c.fill();c.restore();
  _F(c,0,150,320,2,'#2a2f3a');
  // engine
  _F(c,218,106,42,26,'#1d2027');_F(c,230,106,2,26,'#c9a45c');_F(c,244,106,2,26,'#c9a45c');_F(c,250,92,7,16,'#111317');
  _F(c,196,96,24,40,'#2b1a14');_F(c,200,102,10,9,'#f2a541');_C(c,260,122,2.5,'#ffe2a8');
  [226,240,254].forEach(x=>{_C(c,x,143,7,'#0b0b0d');c.strokeStyle='#8b2a1e';c.lineWidth=1.5;c.beginPath();c.arc(x,143,5.5,0,6.28);c.stroke();});
  // smoke
  c.fillStyle='rgba(180,188,200,.35)';[[250,84,7],[238,74,10],[220,66,13],[196,60,16]].forEach(([x,y,r])=>{c.beginPath();c.arc(x,y,r,0,6.28);c.fill();});
  // tender + carriages with warm windows, the last one frosting
  _F(c,166,112,28,26,'#1a1d22');
  for(let k=0;k<3;k++){const x=96-k*72;_F(c,x,104,66,34,'#21352b');_F(c,x,124,66,1,'#c9a45c');
    for(let w=0;w<4;w++){_F(c,x+6+w*15,110,10,11,k===2?'#a9c4dc':'#f2a541');if(k<2){c.fillStyle='rgba(20,12,6,.8)';c.beginPath();c.arc(x+11+w*15,115,2.2,0,6.28);c.fill();}}
    _C(c,x+12,143,5,'#0b0b0d');_C(c,x+54,143,5,'#0b0b0d');}
  c.fillStyle='rgba(242,165,65,.10)';c.fillRect(0,150,200,18);
  // snow
  c.fillStyle='rgba(240,245,252,.8)';for(let i=0;i<60;i++)c.fillRect((i*71.3)%320,(i*43.7)%200,1.5,1.5);
  c.font='700 22px Georgia, serif';c.textAlign='left';c.fillStyle='#ffd08a';c.fillText('LAST TRAIN',14,186);
  _SC(c);
},

'seven-liars':(c)=>{
  _GV(c,0,0,320,200,'#06080b','#0b131b','#101a24');
  // the bulb over the table, and the cone of light everything else sits in
  _L(c,160,0,160,17,'#1e2a36',2);
  c.save();c.shadowColor='rgba(255,220,160,.55)';c.shadowBlur=16;_C(c,160,23,7,'#ffe6a8');c.restore();
  const cone=c.createLinearGradient(160,26,160,200);
  cone.addColorStop(0,'rgba(255,224,166,.16)');cone.addColorStop(1,'rgba(255,224,166,0)');
  c.fillStyle=cone;c.beginPath();c.moveTo(160,26);c.lineTo(292,200);c.lineTo(28,200);c.closePath();c.fill();
  // seven statements, four hours each - green agrees, red is denied, one is proof
  const st=[[1,1,1,1],[1,0,1,1],[1,1,3,0],[0,1,1,1],[1,1,2,1],[1,0,1,0],[1,1,3,1]];
  const col=['#111a23','#0d2117','#08222b','#26101a'];
  const bd =['#26333f','#1f5236','#2a6d80','#5a2530'];
  for(let r=0;r<7;r++)for(let h=0;h<4;h++){
    const x=76+h*44,y=52+r*19,v=st[r][h];
    _F(c,x,y,38,14,col[v]);
    c.strokeStyle=bd[v];c.lineWidth=1;c.strokeRect(x+.5,y+.5,37,13);
    if(v===3){c.save();c.shadowColor='rgba(255,77,94,.8)';c.shadowBlur=6;c.strokeRect(x+.5,y+.5,37,13);c.restore();}
    if(v===2){c.save();c.shadowColor='rgba(111,211,236,.7)';c.shadowBlur=6;c.strokeRect(x+.5,y+.5,37,13);c.restore();}
  }
  // the seven of them down the left, one already crossed off
  for(let r=0;r<7;r++){
    const y=52+r*19;
    _C(c,44,y+7,5,r===2?'#5a2530':'#2b3a49');
    _F(c,54,y+5,16,4,r===2?'#ff4d5e':'#3d4b58');
  }
  // the hour it happened
  _F(c,164,42,38,3,'#ff4d5e');
  _SC(c);
},

'fatespine':(c)=>{
  _GV(c,0,0,320,200,'#050308','#12061f','#24103a');
  // the Spine: a branching graph of nights, drawn behind everything
  const nodes=[[42,150],[78,132],[114,150],[152,128],[190,146],[228,124],[264,142],[290,112]];
  c.strokeStyle='rgba(122,80,180,.55)'; c.lineWidth=1.5;
  for(let i=0;i<nodes.length-1;i++){
    c.beginPath(); c.moveTo(nodes[i][0],nodes[i][1]);
    c.bezierCurveTo((nodes[i][0]+nodes[i+1][0])/2,nodes[i][1],
                    (nodes[i][0]+nodes[i+1][0])/2,nodes[i+1][1],
                    nodes[i+1][0],nodes[i+1][1]);
    c.stroke();
  }
  // the one edge that only exists because you changed something
  c.strokeStyle='#ffd24a'; c.lineWidth=2; c.setLineDash([4,3]);
  c.beginPath(); c.moveTo(152,128); c.lineTo(150,74); c.stroke(); c.setLineDash([]);
  const hex=(x,y,r,fill,stroke)=>{
    c.beginPath();
    for(let k=0;k<6;k++){const a=k/6*6.283; const px=x+Math.cos(a)*r, py=y+Math.sin(a)*r; k?c.lineTo(px,py):c.moveTo(px,py);}
    c.closePath(); c.fillStyle=fill; c.fill(); c.strokeStyle=stroke; c.lineWidth=1.5; c.stroke();
  };
  for(const n of nodes) hex(n[0],n[1],7,'#1c1430','#5a76a8');
  hex(152,128,8,'#2a1a08','#ffd24a');
  // the amber Fracture hanging off it
  c.save(); c.translate(150,70); c.rotate(0.785);
  _F(c,-7,-7,14,14,'#3a2a08');
  c.strokeStyle='#ffb01f'; c.lineWidth=2; c.strokeRect(-7,-7,14,14); c.restore();
  // neon ledges
  _F(c,24,176,120,2,'#ff3ad0'); _F(c,196,176,104,2,'#ff3ad0');
  _F(c,96,44,86,2,'rgba(255,58,208,.45)');
  // you, and the two of you that came before
  const vek=(x,y,col,al)=>{
    c.globalAlpha=al; c.fillStyle=col;
    c.beginPath(); c.moveTo(x-8,y); c.lineTo(x-7,y-26); c.lineTo(x-2,y-33);
    c.lineTo(x+3,y-33); c.lineTo(x+8,y-25); c.lineTo(x+9,y); c.closePath(); c.fill();
    c.fillStyle='#ffffff'; c.globalAlpha=al*0.9; _F(c,x+1,y-28,3,2,'#ffffff');
    c.globalAlpha=1;
  };
  vek(52,176,'#2ec6ff',.28); vek(80,176,'#3ad8ff',.42); vek(112,176,'#48e8ff',1);
  // the rewind tear
  c.globalAlpha=.5; _F(c,0,88,320,3,'#ff0044'); _F(c,4,91,320,2,'#00ffee'); c.globalAlpha=1;
  // chrono filmstrip
  for(let i=0;i<5;i++){
    _F(c,120+i*17,12,14,8,i<3?'#ff3ad0':'#1a1030');
    _F(c,120+i*17,10,14,1,'#0a0614');
  }
  _SC(c);
},

'blast-radius':(c)=>{
  _GV(c,0,0,320,200,'#03040c','#080e22','#141d44');
  _ST(c,24);
  // moon with a soft halo
  const mg=c.createRadialGradient(258,34,0,258,34,46);
  mg.addColorStop(0,'rgba(255,240,200,.26)'); mg.addColorStop(1,'rgba(255,240,200,0)');
  c.fillStyle=mg; c.beginPath(); c.arc(258,34,46,0,6.28); c.fill();
  _C(c,258,34,13,'#f6efd6'); _C(c,262,30,4,'rgba(120,130,160,.3)');
  // rolling ground, deep band under a neon crest
  const hy=x=>146+Math.sin(x*0.0195+0.6)*16+Math.sin(x*0.052+2.1)*6;
  const fillTo=(off,col)=>{ c.beginPath(); c.moveTo(0,200);
    for(let x=0;x<=320;x+=4) c.lineTo(x,hy(x)+off);
    c.lineTo(320,200); c.closePath(); c.fillStyle=col; c.fill(); };
  fillTo(0,'#12313f'); fillTo(9,'#0a1e2c');
  c.save(); c.shadowColor='rgba(60,255,190,.85)'; c.shadowBlur=8;
  c.strokeStyle='#3dffc0'; c.lineWidth=2; c.beginPath();
  for(let x=0;x<=320;x+=4){ if(x) c.lineTo(x,hy(x)); else c.moveTo(x,hy(x)); }
  c.stroke(); c.restore();
  // the shell's arc, mid-flight
  for(let i=0;i<=22;i++){ const t=i/22, x=48+t*180, y=hy(48)-10-88*Math.sin(Math.PI*t)+t*14;
    c.fillStyle='rgba(255,208,90,'+(0.22+0.62*(1-t)).toFixed(2)+')'; c.fillRect(x-1.5,y-1.5,3,3); }
  // impact
  const ex=234, ey=hy(234)-3;
  const eg=c.createRadialGradient(ex,ey,0,ex,ey,36);
  eg.addColorStop(0,'#fff6d8'); eg.addColorStop(.32,'#ffb03a');
  eg.addColorStop(.68,'rgba(255,80,20,.42)'); eg.addColorStop(1,'rgba(255,60,0,0)');
  c.fillStyle=eg; c.beginPath(); c.arc(ex,ey,36,0,6.28); c.fill();
  for(let i=0;i<11;i++){ const a=i*0.62, r=17+(i*7)%15;
    _F(c,ex+Math.cos(a)*r,ey+Math.sin(a)*r*0.8,2,2,'#ffe600'); }
  // the duellists
  const tank=(x,col,fill,ang)=>{
    const y=hy(x)+2;
    c.save(); c.strokeStyle=col; c.lineWidth=4; c.lineCap='round';
    c.shadowColor=col; c.shadowBlur=9;
    c.beginPath(); c.moveTo(x,y-11); c.lineTo(x+Math.cos(ang)*21,y-11-Math.sin(ang)*21); c.stroke(); c.restore();
    c.fillStyle=fill; c.strokeStyle=col; c.lineWidth=2;
    c.beginPath(); c.moveTo(x-15,y-3); c.lineTo(x-11,y-12); c.lineTo(x+11,y-12); c.lineTo(x+15,y-3);
    c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.arc(x,y-12,6,Math.PI,0); c.fill(); c.stroke();
    _F(c,x-15,y-3,30,4,'#0b1220');
    for(let i=0;i<5;i++) _F(c,x-12+i*6,y-2,2,2,col);
  };
  tank(48,'#00f5ff','#063a49',0.85);
  tank(268,'#ff0080','#4a0327',Math.PI-0.85);
  _SC(c);
},




'neon-putt':(c)=>{
  _GV(c,0,0,320,200,'#05080f','#080d16');
  // neon green with a dogleg wall
  c.fillStyle='#0d2b2a';c.fillRect(24,34,272,132);
  c.save();c.beginPath();c.rect(24,34,272,132);c.clip();
  c.strokeStyle='rgba(80,255,200,0.05)';c.lineWidth=1;
  for(let y=-140;y<200;y+=12){_L(c,20,y,300,y+280,'rgba(80,255,200,0.05)',1);}
  c.restore();
  c.save();c.shadowColor='rgba(60,255,190,0.8)';c.shadowBlur=9;
  c.strokeStyle='#3dffc0';c.lineWidth=2.5;c.strokeRect(24,34,272,132);c.restore();
  // sand bunker + block
  c.fillStyle='rgba(226,190,110,0.20)';c.fillRect(96,116,54,38);
  c.strokeStyle='rgba(255,214,130,0.45)';c.lineWidth=1;c.strokeRect(96,116,54,38);
  c.fillStyle='#0a1626';c.fillRect(150,44,22,54);
  c.strokeStyle='#4fa8ff';c.lineWidth=2;c.strokeRect(150,44,22,54);
  // pink bumper
  c.save();c.shadowColor='#ff4fd8';c.shadowBlur=12;
  _C(c,206,132,13,'#2a0a20');c.strokeStyle='#ff4fd8';c.lineWidth=2.5;
  c.beginPath();c.arc(206,132,13,0,6.28);c.stroke();c.restore();
  // cup + flag
  c.save();c.shadowColor='#ffe98f';c.shadowBlur=10;
  _C(c,254,74,9,'#02060a');c.strokeStyle='#ffe27a';c.lineWidth=2;
  c.beginPath();c.arc(254,74,9,0,6.28);c.stroke();c.restore();
  _L(c,254,72,254,44,'#dfe9f2',2);
  c.fillStyle='#ff4f6b';c.beginPath();c.moveTo(255,44);c.lineTo(271,49);c.lineTo(255,55);c.fill();
  // aim line from ball
  c.fillStyle='rgba(180,245,255,0.55)';
  for(let i=0;i<7;i++)_C(c,78+i*13,110-i*4.5,2.4-i*0.18,'rgba(180,245,255,'+(0.6-i*0.06)+')');
  c.save();c.shadowColor='#bfefff';c.shadowBlur=10;_C(c,70,116,6,'#ffffff');c.restore();
  _SC(c);
},

'tank-war-3d':(c)=>{
  _GV(c,0,0,320,92,'#3f78bc','#9cbfdc');
  _GV(c,0,92,320,108,'#5c8a3a','#2f5420');
  _F(c,0,96,320,5,'#2d6aa8');                                  // river
  c.fillStyle='#55585e';c.beginPath();c.moveTo(130,200);c.lineTo(150,101);c.lineTo(168,101);c.lineTo(205,200);c.fill();
  for(let y=110;y<200;y+=18)_F(c,155+(y-100)*.12,y,3,9,'#d8d8c8');
  // sandbag pit
  c.fillStyle='#c4a46c';c.beginPath();c.ellipse(52,150,34,13,0,0,6.28);c.fill();_C(c,52,148,9,'#6b5432');_L(c,52,146,78,136,'#3a2c1a',3);
  // jet
  c.fillStyle='#26407a';c.beginPath();c.moveTo(250,40);c.lineTo(196,48);c.lineTo(214,44);c.lineTo(180,30);c.lineTo(196,30);c.lineTo(224,40);c.closePath();c.fill();
  _C(c,181,38,4,'#ffd060');_C(c,181,38,7,'rgba(255,200,80,.35)');
  // tank
  const tk=(x,y,b,t,k)=>{c.save();c.translate(x,y);c.scale(k,k);
    _F(c,-34,6,68,12,'#2a2a22');for(let i=0;i<6;i++)_C(c,-27+i*11,12,4.5,'#4a4a3e');
    c.fillStyle=b;c.beginPath();c.moveTo(-36,6);c.lineTo(-30,-6);c.lineTo(32,-6);c.lineTo(38,6);c.fill();
    c.fillStyle=t;c.beginPath();c.moveTo(-16,-6);c.lineTo(-12,-18);c.lineTo(14,-18);c.lineTo(18,-6);c.fill();
    _F(c,14,-15,40,4,t);_F(c,52,-16,6,6,'#2a2a22');c.restore();};
  tk(232,128,'#a89060','#c4ac78',.9);tk(120,168,'#d2bb86','#e6d29e',1.25);
  _C(c,288,118,10,'rgba(255,140,40,.7)');_C(c,288,118,5,'#ffe070');
  _SC(c);
},

'pixel-war':(c)=>{
  _GV(c,0,0,320,115,'#0c1a00','#1e3200');
  _GV(c,0,115,320,85,'#142800','#0e1e00');
  c.fillStyle='#0d2200';c.beginPath();c.moveTo(0,140);c.quadraticCurveTo(70,85,160,145);c.lineTo(160,200);c.lineTo(0,200);c.fill();
  c.beginPath();c.moveTo(320,135);c.quadraticCurveTo(250,88,160,145);c.lineTo(160,200);c.lineTo(320,200);c.fill();
  const tank=(tx,ty,dir,b,t)=>{
    _F(c,tx,ty,72,34,b);_F(c,tx+14,ty-18,38,20,t);
    _F(c,dir>0?tx+44:tx-30,ty-11,34,9,t);_F(c,tx-1,ty+30,74,13,'#111a08');
    for(let i=0;i<4;i++)_C(c,tx+10+i*18,ty+37,6,'#0a1006');
  };
  tank(28,93,1,'#4a5a2e','#363f22');tank(204,93,-1,'#5c3020','#402018');
  _C(c,162,92,30,'rgba(255,80,0,0.5)');_C(c,162,92,18,'rgba(255,160,0,0.7)');_C(c,162,92,8,'#ffe040');
  for(let i=0;i<8;i++){const a=i*Math.PI/4,r=42;_F(c,162+Math.cos(a)*r-2,92+Math.sin(a)*r-2,4,4,'#ff6600');}
  _SC(c);
},



'war-combined':(c)=>{
  _GV(c,0,0,320,90,'#040810','#080f20');_ST(c,15);
  _GV(c,0,90,320,110,'#041830','#020e1e');
  for(let w=0;w<3;w++){c.strokeStyle=`rgba(0,80,160,${0.2+w*0.1})`;c.lineWidth=1;c.beginPath();for(let x=0;x<=320;x+=20)c.lineTo(x,96+w*10+Math.sin(x*0.18)*3);c.stroke();}
  // Plane
  c.fillStyle='#607090';c.beginPath();c.moveTo(230,32);c.lineTo(170,38);c.lineTo(190,32);c.lineTo(170,26);c.fill();
  _F(c,170,31,6,2,'#8090a8');
  // Carrier
  _F(c,50,86,130,18,'#4a5060');_F(c,70,74,65,12,'#3a3f50');_F(c,90,68,8,8,'#2a3040');
  // Submarine
  _F(c,40,130,95,20,'#2a3820');_C(c,90,130,10,'#2a3820');_F(c,46,122,6,8,'#222c18');_F(c,48,110,2,12,'#222c18');
  // Tank on deck
  _F(c,210,84,52,18,'#4a5a2e');_F(c,218,75,28,12,'#363f22');_F(c,240,80,26,6,'#363f22');
  _SC(c);
},

'nuclear':(c)=>{
  _F(c,0,0,320,200,'#020408');_ST(c,50);
  const gx=160,gy=110,gr=72;
  c.save();c.beginPath();c.arc(gx,gy,gr,0,6.28);c.clip();
  _C(c,gx,gy,gr,'#051030');
  c.strokeStyle='rgba(30,60,140,0.3)';c.lineWidth=0.5;
  for(let i=1;i<4;i++){c.beginPath();c.ellipse(gx,gy,gr,gr*i/4,0,0,6.28);c.stroke();}
  for(let i=1;i<6;i++){c.beginPath();c.ellipse(gx,gy,gr*i/6,gr,0,0,6.28);c.stroke();}
  c.fillStyle='rgba(20,70,15,0.8)';
  c.beginPath();c.ellipse(gx-28,gy-5,18,30,-0.3,0,6.28);c.fill();
  c.beginPath();c.ellipse(gx+14,gy-8,13,22,0.2,0,6.28);c.fill();
  c.beginPath();c.ellipse(gx+48,gy-8,16,18,-0.1,0,6.28);c.fill();
  c.restore();
  c.strokeStyle='rgba(50,100,200,0.5)';c.lineWidth=1;c.beginPath();c.arc(gx,gy,gr,0,6.28);c.stroke();
  [[45,25,gx+25,gy+35,'#ff3333'],[280,15,gx-15,gy+35,'#ff6600'],[gx-10,8,gx-35,gy+25,'#ff2200']].forEach(([x1,y1,x2,y2,col])=>{
    c.strokeStyle=col;c.lineWidth=1.5;c.shadowColor=col;c.shadowBlur=6;
    c.beginPath();c.moveTo(x1,y1);c.quadraticCurveTo((x1+x2)/2+18,6,x2,y2);c.stroke();
    _C(c,x2,y2,5,col);c.shadowBlur=0;
  });
  c.fillStyle='#ff2200';c.font='bold 9px monospace';c.textAlign='left';c.fillText('DEFCON 1',10,20);
  _SC(c);
},

'spaceship-solo':(c)=>{
  _F(c,0,0,320,200,'#05060d');_ST(c,50);
  const ng=c.createRadialGradient(260,80,0,260,80,100);ng.addColorStop(0,'rgba(0,80,120,0.2)');ng.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=ng;c.fillRect(0,0,320,200);
  const sx=108,sy=100;
  c.fillStyle='#00d4a0';c.beginPath();c.moveTo(sx+44,sy);c.lineTo(sx,sy-22);c.lineTo(sx+8,sy);c.lineTo(sx,sy+22);c.fill();
  c.fillStyle='rgba(0,200,160,0.35)';c.beginPath();c.moveTo(sx+8,sy-8);c.lineTo(sx-16,sy);c.lineTo(sx+8,sy+8);c.fill();
  c.strokeStyle='#00ffaa';c.lineWidth=2;c.shadowColor='#00ffaa';c.shadowBlur=8;
  _L(c,sx+44,sy,292,sy,'#00ffaa',2);c.shadowBlur=0;
  [[238,68,'#ff4422'],[262,104,'#cc2200'],[248,138,'#ff4422']].forEach(([ex,ey,col])=>{
    c.fillStyle=col;c.beginPath();c.moveTo(ex-26,ey);c.lineTo(ex,ey-14);c.lineTo(ex+5,ey);c.lineTo(ex,ey+14);c.fill();
  });
  _C(c,262,104,11,'rgba(255,100,0,0.5)');_C(c,262,104,5,'rgba(255,200,0,0.7)');
  c.strokeStyle='rgba(0,212,160,0.3)';c.lineWidth=1;c.beginPath();
  for(let i=0;i<6;i++){const a=i*Math.PI/3-Math.PI/6;c.lineTo(26+20*Math.cos(a),26+20*Math.sin(a));}
  c.closePath();c.stroke();_SC(c);
},

'spaceship-mp':(c)=>{
  _F(c,0,0,320,200,'#05060d');_ST(c,60);
  const ng=c.createRadialGradient(160,100,0,160,100,140);ng.addColorStop(0,'rgba(40,0,80,0.3)');ng.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=ng;c.fillRect(0,0,320,200);
  [[88,68,'#00d4a0','#00ffaa'],[148,103,'#2288ff','#44aaff'],[88,138,'#00d4a0','#00ffaa']].forEach(([sx,sy,col,laser])=>{
    c.fillStyle=col;c.beginPath();c.moveTo(sx+34,sy);c.lineTo(sx,sy-17);c.lineTo(sx+6,sy);c.lineTo(sx,sy+17);c.fill();
    c.strokeStyle=laser;c.lineWidth=1.5;c.shadowColor=laser;c.shadowBlur=5;
    _L(c,sx+34,sy,sx+80,sy,laser,1.5);c.shadowBlur=0;
  });
  [[238,83,'#ff3322'],[258,100,'#cc2200'],[238,117,'#ff4433']].forEach(([ex,ey,col])=>{
    c.fillStyle=col;c.beginPath();c.moveTo(ex-20,ey);c.lineTo(ex,ey-12);c.lineTo(ex+4,ey);c.lineTo(ex,ey+12);c.fill();
  });
  _SC(c);
},


'mars-colony':(c)=>{
  _GV(c,0,0,320,90,'#120808','#2a1006');_GV(c,0,90,320,110,'#3a1505','#260e04');
  for(let i=0;i<20;i++){const x=(i*137)%320,y=(i*97)%78;c.fillStyle='rgba(255,200,150,0.4)';c.fillRect(x,y,1,1);}
  c.fillStyle='#200a04';c.beginPath();c.moveTo(0,100);c.lineTo(40,78);c.lineTo(80,95);c.lineTo(120,72);c.lineTo(160,90);c.lineTo(200,70);c.lineTo(240,88);c.lineTo(280,75);c.lineTo(320,92);c.lineTo(320,100);c.fill();
  const dome=(cx,cy,r,col)=>{
    c.fillStyle=col+'22';c.beginPath();c.arc(cx,cy,r,Math.PI,0);c.fill();
    c.strokeStyle=col;c.lineWidth=1.5;c.beginPath();c.arc(cx,cy,r,Math.PI,0);c.stroke();
    _L(c,cx-r,cy,cx+r,cy,col,1.5);
    for(let s=1;s<4;s++){c.strokeStyle=col+'55';c.lineWidth=0.5;c.beginPath();c.arc(cx,cy,r*s/4,Math.PI,0);c.stroke();}
  };
  dome(130,142,48,'#f0a43c');dome(220,147,32,'#f0a43c');dome(55,150,22,'#cc8830');
  [[168,154,38,8,'#1a3050'],[172,164,38,8,'#1a3050'],[68,156,26,6,'#1a3050']].forEach(([x,y,w,h,col])=>{_F(c,x,y,w,h,col);for(let i=1;i<4;i++)_L(c,x+w*i/4,y,x+w*i/4,y+h,'rgba(0,150,255,0.3)',0.5);});
  _SC(c);
},

'national-park-tycoon':(c)=>{
  _GV(c,0,0,320,80,'#0a1a3a','#0c2040');_GV(c,0,80,320,120,'#061408','#091a0a');
  c.fillStyle='#0e2010';c.beginPath();c.moveTo(0,95);c.lineTo(50,55);c.lineTo(100,85);c.lineTo(160,45);c.lineTo(220,80);c.lineTo(270,50);c.lineTo(320,75);c.lineTo(320,100);c.lineTo(0,100);c.fill();
  c.fillStyle='rgba(200,220,255,0.25)';c.beginPath();c.moveTo(148,45);c.lineTo(160,40);c.lineTo(172,45);c.lineTo(163,50);c.lineTo(157,50);c.fill();
  const tree=(tx,ty,h,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(tx,ty-h);c.lineTo(tx+h*.35,ty);c.lineTo(tx-h*.35,ty);c.fill();c.beginPath();c.moveTo(tx,ty-h*.65);c.lineTo(tx+h*.45,ty+h*.1);c.lineTo(tx-h*.45,ty+h*.1);c.fill();_F(c,tx-3,ty,6,10,'#2a1a08');};
  [[40,155,28,'#0d3010'],[70,160,24,'#122a0e'],[100,157,27,'#0d3010'],[190,155,30,'#0f2e0c'],[222,162,22,'#122a0e'],[256,157,26,'#0d3010'],[292,160,23,'#112808']].forEach(a=>tree(...a));
  c.fillStyle='rgba(180,140,80,0.3)';c.beginPath();c.moveTo(128,200);c.quadraticCurveTo(148,164,158,150);c.quadraticCurveTo(168,136,198,130);c.lineTo(202,134);c.quadraticCurveTo(172,140,162,153);c.quadraticCurveTo(152,168,132,200);c.fill();
  c.fillStyle='rgba(120,80,40,0.55)';c.beginPath();c.ellipse(164,166,12,7,0.2,0,6.28);c.fill();c.beginPath();c.ellipse(172,158,5,6,-0.2,0,6.28);c.fill();
  c.strokeStyle='rgba(100,60,20,0.5)';c.lineWidth=1.5;_L(c,174,153,171,147,'rgba(100,60,20,0.5)',1.5);_L(c,171,147,168,143,'rgba(100,60,20,0.5)',1.5);_L(c,171,147,173,143,'rgba(100,60,20,0.5)',1.5);
  _SC(c);
},


'virus':(c)=>{
  _F(c,0,0,320,200,'#030a04');_ST(c,20);
  c.fillStyle='rgba(10,60,15,0.8)';
  c.beginPath();c.roundRect(30,60,45,100,5);c.fill();c.beginPath();c.roundRect(40,85,30,80,5);c.fill();
  c.beginPath();c.roundRect(118,50,36,60,5);c.fill();c.beginPath();c.roundRect(124,110,30,70,5);c.fill();
  c.beginPath();c.roundRect(158,46,100,74,5);c.fill();c.beginPath();c.roundRect(220,140,40,34,5);c.fill();
  [[80,90,'#80ff80',25],[140,70,'#80ff80',18],[182,66,'#00ff80',30],[242,80,'#66ff66',20],[262,152,'#80ff80',15],[132,142,'#40ff60',22]].forEach(([x,y,col,r])=>{
    _C(c,x,y,r,'rgba(0,255,80,0.1)');
    c.strokeStyle=col;c.lineWidth=1.5;c.shadowColor=col;c.shadowBlur=7;c.beginPath();c.arc(x,y,r,0,6.28);c.stroke();c.shadowBlur=0;
    _C(c,x,y,3,col);
  });
  c.strokeStyle='rgba(0,255,80,0.12)';c.lineWidth=1;[[80,90,140,70],[140,70,182,66],[182,66,242,80]].forEach(([x1,y1,x2,y2])=>{c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();});
  c.fillStyle='#80ff80';c.font='bold 8px monospace';c.textAlign='left';c.fillText('INFECTED: 2.4B',10,18);_SC(c);
},


'last-transmission':(c)=>{
  _F(c,0,0,320,200,'#050810');
  [[180,70,88,'rgba(0,80,100,0.22)'],[118,130,68,'rgba(40,0,80,0.18)'],[250,110,58,'rgba(0,60,80,0.2)']].forEach(([x,y,r,col])=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,6.28);c.fill();});
  _ST(c,55);
  const ox=90,oy=100;
  [20,40,60,80,100].forEach((r,i)=>{c.strokeStyle=`rgba(111,214,200,${.5-i*.08})`;c.lineWidth=1;c.shadowColor='rgba(111,214,200,0.4)';c.shadowBlur=4;c.beginPath();c.arc(ox,oy,r,0,6.28);c.stroke();c.shadowBlur=0;});
  c.fillStyle='#4a5a6a';c.beginPath();c.moveTo(ox+12,oy);c.lineTo(ox-10,oy-8);c.lineTo(ox-5,oy);c.lineTo(ox-10,oy+8);c.fill();
  c.strokeStyle='#6fd6c8';c.lineWidth=1.5;c.beginPath();c.arc(ox+8,oy,10,Math.PI*1.2,Math.PI*1.8);c.stroke();_L(c,ox+8,oy,ox+8,oy-12,'#6fd6c8',1);
  c.fillStyle='rgba(111,214,200,0.65)';c.font='8px monospace';c.textAlign='left';
  ['> SIGNAL LOST','> SCANNING...','> FREQ: 2.4GHz','> ..........'].forEach((t,i)=>c.fillText(t,165,58+i*18));
  _F(c,165,130,40,2,'rgba(111,214,200,0.5)');_SC(c);
},


'cheese-heist-3d':(c)=>{
  _F(c,0,0,320,200,'#080808');
  for(let x=0;x<8;x++)for(let y=0;y<5;y++){if((x+y)%2===0)_F(c,x*40,y*40,40,40,'#0d0d0d');}
  const sg=c.createRadialGradient(160,0,0,160,0,130);sg.addColorStop(0,'rgba(255,220,100,0.22)');sg.addColorStop(.7,'rgba(255,200,80,0.05)');sg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=sg;c.fillRect(0,0,320,200);
  _GV(c,128,138,64,44,'#1a1a1a','#0d0d0d');_F(c,118,178,84,9,'#0f0f0f');
  c.fillStyle='#d4a010';c.beginPath();c.moveTo(128,138);c.lineTo(192,138);c.lineTo(176,98);c.lineTo(144,98);c.fill();
  [[154,116,6],[168,128,4],[147,130,5]].forEach(([x,y,r])=>_C(c,x,y,r,'#a07800'));
  c.strokeStyle='#ffe040';c.lineWidth=1;c.beginPath();c.moveTo(128,138);c.lineTo(192,138);c.lineTo(176,98);c.lineTo(144,98);c.closePath();c.stroke();
  c.fillStyle='rgba(0,255,208,0.12)';c.beginPath();c.ellipse(248,158,15,22,0,0,6.28);c.fill();c.beginPath();c.arc(248,128,12,0,6.28);c.fill();
  c.strokeStyle='rgba(0,255,208,0.38)';c.lineWidth=1;c.beginPath();c.arc(248,128,12,0,6.28);c.stroke();_L(c,248,140,248,180,'rgba(0,255,208,0.18)',1);
  _SC(c);
},

'fib-factory':(c)=>{
  _GV(c,0,0,320,200,'#0d0015','#180025','#0d001a');_GV(c,0,152,320,48,'#100018','#08000f');
  _F(c,48,28,224,92,'rgba(255,93,143,0.08)');c.strokeStyle='rgba(255,93,143,0.45)';c.lineWidth=1.5;c.strokeRect(48,28,224,92);
  c.fillStyle='rgba(255,255,255,0.75)';c.font='bold 9px monospace';c.textAlign='center';
  c.fillText('What year was the',160,52);c.fillText('Eiffel Tower built?',160,68);
  [[54,132,'#ff5d8f','1887'],[162,132,'#ffd24c','1889'],[54,163,'#5d8fff','1900'],[162,163,'#5dff8f','1901']].forEach(([x,y,col,txt])=>{
    c.fillStyle=col+'18';c.fillRect(x,y,96,23);c.strokeStyle=col;c.lineWidth=1;c.strokeRect(x,y,96,23);
    c.fillStyle=col;c.font='bold 8px monospace';c.textAlign='center';c.fillText(txt,x+48,y+14);
  });
  [[48,153,'#ff5d8f'],[128,156,'#ffd24c'],[208,152,'#5d8fff'],[274,154,'#5dff8f']].forEach(([px,py,col])=>{_F(c,px,py,30,40,col+'12');c.strokeStyle=col;c.lineWidth=1;c.strokeRect(px,py,30,40);_C(c,px+15,py+11,8,col+'38');});
  _SC(c);
},


'speed-stars':(c)=>{
  // night stadium, a red running track in perspective, a sprinter clearing a hurdle
  _GV(c,0,0,320,200,'#02040a','#060c1c');
  // stadium lights + crowd glow
  [[40,18],[280,18]].forEach(([x,y])=>{ const g=c.createRadialGradient(x,y,0,x,y,70); g.addColorStop(0,'rgba(200,255,250,.55)'); g.addColorStop(1,'rgba(200,255,250,0)'); c.fillStyle=g; c.fillRect(0,0,320,110); _F(c,x-10,y-3,20,6,'#e8fffb'); });
  for(let i=0;i<70;i++){ c.fillStyle=`rgba(${120+i*7%120},${80+i*13%120},255,.35)`; c.fillRect((i*37)%320,62+(i*11)%14,3,3); }
  _F(c,0,78,320,4,'#0d1a2e');
  // track: trapezoid lanes converging to the horizon
  c.fillStyle='#7a1f22'; c.beginPath(); c.moveTo(118,82); c.lineTo(202,82); c.lineTo(320,200); c.lineTo(0,200); c.closePath(); c.fill();
  c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=1.4;
  for(let k=0;k<=6;k++){ const t=k/6; c.beginPath(); c.moveTo(118+84*t,82); c.lineTo(0+320*t,200); c.stroke(); }
  // finish line + distance marks
  for(let i=0;i<14;i++){ c.fillStyle=i%2?'#fff':'#111'; c.fillRect(120+i*6,84,6,4); }
  // hurdles (getting smaller toward the horizon)
  [[166,1.0],[112,0.5]].forEach(([y,sc])=>{ const w=150*sc, x=160-w/2+20*sc;
    c.fillStyle='#f4f4f4'; c.fillRect(x,y,w,5*sc+2); c.fillStyle='#ff3a3a'; for(let i=0;i<4;i++) c.fillRect(x+i*w/4,y,w/8,5*sc+2);
    _L(c,x+3,y,x+3,y+26*sc,'#cfd6e0',2); _L(c,x+w-3,y,x+w-3,y+26*sc,'#cfd6e0',2); });
  // the sprinter mid-leap (cyan neon stick figure)
  c.save(); c.shadowColor='#00f5ff'; c.shadowBlur=12; c.strokeStyle='#00f5ff'; c.lineWidth=5; c.lineCap='round';
  // hurdling form: body leaning in, lead leg straight out front, trail leg folded to the side
  const hx=168, hy=104;
  c.beginPath(); c.moveTo(hx+10,hy+10); c.lineTo(hx-6,hy+34); c.stroke();                       // torso, leaning forward
  c.beginPath(); c.moveTo(hx-6,hy+34); c.lineTo(hx+22,hy+44); c.lineTo(hx+44,hy+46); c.stroke();   // lead leg, nearly straight
  c.beginPath(); c.moveTo(hx-6,hy+34); c.lineTo(hx-28,hy+38); c.lineTo(hx-18,hy+52); c.stroke();   // trail leg, knee out
  c.beginPath(); c.moveTo(hx+6,hy+16); c.lineTo(hx+28,hy+26); c.stroke();                       // reaching arm
  c.beginPath(); c.moveTo(hx+4,hy+18); c.lineTo(hx-14,hy+12); c.lineTo(hx-24,hy+20); c.stroke(); // swinging arm
  _C(c,hx+16,hy+2,7,'#00f5ff'); c.restore();
  // speed streaks
  for(let i=0;i<5;i++) _L(c,104-i*6,120+i*7,144-i*4,120+i*7,`rgba(0,245,255,${.5-i*.08})`,2);
  // HUD
  c.font='bold 12px monospace'; c.textAlign='left'; c.fillStyle='#ffe600'; c.fillText('9.84s',12,190);
  c.textAlign='right'; c.fillStyle='rgba(0,245,255,.9)'; c.fillText('100M',308,190);
  _SC(c);
},


'dj':(c)=>{
  _GV(c,0,0,320,200,'#060609','#0a060f');
  _F(c,98,68,124,104,'#0d0d18');c.strokeStyle='rgba(139,92,246,0.28)';c.lineWidth=1;c.strokeRect(98,68,124,104);
  const turntable=(cx,cy,r)=>{
    _C(c,cx,cy,r,'#0a0a14');c.strokeStyle='rgba(139,92,246,0.38)';c.lineWidth=1.5;c.beginPath();c.arc(cx,cy,r,0,6.28);c.stroke();
    for(let gr=r*.3;gr<r*.95;gr+=r*.12){c.strokeStyle=`rgba(139,92,246,${.08+gr/r*.14})`;c.lineWidth=0.5;c.beginPath();c.arc(cx,cy,gr,0,6.28);c.stroke();}
    _C(c,cx,cy,r*.25,'#8b5cf6');_C(c,cx,cy,r*.08,'#060609');
    c.strokeStyle='rgba(6,214,245,0.55)';c.lineWidth=2;c.beginPath();c.moveTo(cx+r,cy-r*.7);c.lineTo(cx+r*.4,cy-r*.15);c.stroke();_C(c,cx+r*.4,cy-r*.15,3,'#06d6f5');
  };
  turntable(64,100,54);turntable(256,100,54);
  c.strokeStyle='rgba(6,214,245,0.65)';c.lineWidth=1.5;c.shadowColor='rgba(6,214,245,0.45)';c.shadowBlur=4;c.beginPath();c.moveTo(110,120);
  for(let i=0;i<=20;i++){const wx=110+i*5,amp=(8+Math.abs(Math.sin(i*.7))*18)*.5;c.lineTo(wx,120+(i%2===0?amp:-amp));}
  c.stroke();c.shadowBlur=0;
  [[107,140,'#8b5cf6'],[119,131,'#8b5cf6'],[131,143,'#8b5cf6'],[143,127,'#06d6f5'],[155,138,'#8b5cf6'],[167,124,'#8b5cf6'],[179,140,'#06d6f5'],[191,130,'#8b5cf6'],[203,141,'#8b5cf6']].forEach(([fx,fh,col])=>{_F(c,fx,fh,7,60,'rgba(255,255,255,0.04)');_F(c,fx,fh,7,4,col);});
  [[64,38,'#ff00ff'],[113,38,'#8b5cf6'],[163,38,'#06d6f5'],[213,38,'#ff00ff'],[262,38,'#8b5cf6']].forEach(([lx,ly,col],i)=>{if(i%2===0){c.shadowColor=col;c.shadowBlur=8;}_C(c,lx,ly,6,i%2===0?col:col+'88');c.shadowBlur=0;});
  _SC(c);
},


'case-board':(c)=>{
  _GV(c,0,0,320,200,'#2a1a08','#1e1206');
  for(let i=0;i<40;i++){c.fillStyle=`rgba(160,100,40,${.04+i%4*.02})`;c.fillRect((i*73)%310+5,(i*51)%190+5,i%3*7+4,2);}
  const note=(x,y,w,h,rot,col,lines)=>{c.save();c.translate(x+w/2,y+h/2);c.rotate(rot);_F(c,-w/2,-h/2,w,h,col);c.strokeStyle='rgba(0,0,0,0.1)';c.lineWidth=1;c.strokeRect(-w/2,-h/2,w,h);c.fillStyle='rgba(50,30,10,0.6)';c.font='7px monospace';c.textAlign='left';c.textBaseline='alphabetic';lines.forEach((l,i)=>c.fillText(l,-w/2+6,-h/2+14+i*12));c.restore();};
  note(18,14,100,80,-.05,'#f5e8c8',['SUSPECT #1','John Doe','Last seen 8pm','ALIBI: ???']);
  note(133,10,90,65,.04,'#e8d4a8',['CRIME SCENE','Warehouse 7','Evidence: key','fingerprints']);
  note(238,18,72,56,.03,'#f0ddb0',['TIMELINE','8:00 PM','10:30 PM','12:00 AM']);
  note(24,114,86,66,.02,'#dcc89a',['MOTIVE:','$2.4M missing','Swiss account']);
  note(184,100,90,70,-.03,'#e5d0a0',['WITNESS','M. Smith','Dark car','near alley']);
  [[68,54,'#ff3333'],[178,42,'#3366ff'],[274,46,'#33ff66'],[67,147,'#ff3333'],[229,135,'#ffcc00']].forEach(([px,py,col])=>{_C(c,px,py,5,col);_C(c,px,py,2,'rgba(255,255,255,0.5)');});
  c.strokeStyle='rgba(180,0,0,0.45)';c.lineWidth=1;[[68,54,178,42],[178,42,274,46],[68,54,67,147],[178,42,229,135],[67,147,229,135]].forEach(([x1,y1,x2,y2])=>{c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();});
  _SC(c);
},


'quoridor':(c)=>{
  // 9×9 board seen at an angle-free top view: two pawns racing, walls cutting off the path
  _GV(c,0,0,320,200,'#0a1428','#12233f');
  const N=9, cell=19, gap=2, bx=160-(N*cell+(N-1)*gap)/2, by=100-(N*cell+(N-1)*gap)/2;
  for(let y=0;y<N;y++) for(let x=0;x<N;x++){
    c.fillStyle=(y===0)?'rgba(255,90,120,.22)':(y===N-1)?'rgba(80,170,255,.22)':'#1a2c4e';
    c.fillRect(bx+x*(cell+gap),by+y*(cell+gap),cell,cell); }
  const P=(gx,gy)=>[bx+gx*(cell+gap),by+gy*(cell+gap)];
  // walls (span two cells, sit in the grooves)
  const wall=(gx,gy,horiz)=>{ const [x,y]=P(gx,gy); c.save(); c.shadowColor='#ffd166'; c.shadowBlur=8; c.fillStyle='#ffd166';
    if(horiz) c.fillRect(x,y+cell,cell*2+gap,gap+1); else c.fillRect(x+cell,y,gap+1,cell*2+gap); c.restore(); };
  wall(2,2,true); wall(4,3,false); wall(5,5,true); wall(3,6,true); wall(1,4,false); wall(6,1,false);
  // pawns
  const pawn=(gx,gy,col)=>{ const [x,y]=P(gx,gy); c.save(); c.shadowColor=col; c.shadowBlur=14;
    _C(c,x+cell/2,y+cell/2,7.5,col); c.restore(); _C(c,x+cell/2-2,y+cell/2-2,2.4,'rgba(255,255,255,.7)'); };
  pawn(4,6,'#4fa8ff'); pawn(5,2,'#ff5a78');
  // the blue pawn's planned route
  c.strokeStyle='rgba(79,168,255,.6)'; c.setLineDash([3,3]); c.lineWidth=2; c.beginPath();
  [[4,6],[4,5],[3,5],[3,4],[3,3],[3,2],[3,1],[3,0]].forEach(([gx,gy],i)=>{ const [x,y]=P(gx,gy); i?c.lineTo(x+cell/2,y+cell/2):c.moveTo(x+cell/2,y+cell/2); }); c.stroke(); c.setLineDash([]);
  // wall counters at the sides
  c.font='800 10px sans-serif'; c.textAlign='center';
  [[26,'#4fa8ff','7'],[294,'#ff5a78','5']].forEach(([x,col,n])=>{ for(let i=0;i<+n;i++){ c.fillStyle=col; c.globalAlpha=.75; c.fillRect(x-8,40+i*16,16,4); } c.globalAlpha=1; c.fillStyle=col; c.fillText('WALLS',x,180); });
},
fallback:(c,g)=>{
  _GV(c,0,0,320,200,g.color[0],g.color[1]);
  c.fillStyle='rgba(255,255,255,0.14)';c.font='900 88px Archivo Black, sans-serif';c.textAlign='center';c.textBaseline='middle';
  c.fillText(String(g.name||'?').charAt(0),160,104);_SC(c);
},
};

// ── Image thumbnails ──
// thumbs/<gid>.png (an in-game shot) overlays the canvas art the moment it
// loads; missing files cost one 404 and the hand-drawn art simply stays.
const THUMB_IMGS = {};
// Which games actually have a painted thumbs/<gid>.png. Asking for every game's file
// meant ~43 failed downloads (404s) on every hub and play-page visit. Add a gid here
// when a new shot goes into thumbs/.
const THUMB_FILES = new Set(['storm-chaser','stranded','long-haul','one-for-the-road','last-train','overstride','five-nights-at-monkes','moving-mountains','gridlock','haymaker','tank-war-3d','frontline','rocket-roadster','mog-academy','soap-rocket','nuclear','virus','mars-colony','last-transmission','cheese-heist-3d','pixel-war','war-combined','quoridor','neon-putt','blast-radius','be-the-dungeon','idle-universe','rhyme-bomb','heist-crew','shape-conquest','spaceship-solo','spaceship-mp','speed-stars','dj','fatespine','patch-notes','car-mechanic','bomb-squad','case-board','imposter','most-likely-to','midnight-post','low-tide','seven-liars','carry-the-couch','inheritance','night-market']);
function drawThumb(ctx, g){
  const gid = g.file.replace('.html','');
  (DRAW[gid] || DRAW.fallback)(ctx, g);
  if (!THUMB_FILES.has(gid)) return;
  let img = THUMB_IMGS[gid];
  if (img === null) return;                    // known missing - canvas art it is
  if (!img){
    img = THUMB_IMGS[gid] = new Image();
    img.onerror = () => { THUMB_IMGS[gid] = null; };
    img.src = 'thumbs/' + gid + '.png';
  }
  const paint = () => { ctx.drawImage(img, 0, 0, 320, 200); };
  if (img.complete && img.naturalWidth) paint();
  else img.addEventListener('load', paint, { once:true });
}
