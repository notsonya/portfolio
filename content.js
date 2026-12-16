const SITE = { name: "Sofya Rakitina", email: "sofya.rakitina.w@gmail.com" };

const PROJECTS = {
  '00': 'Intro',
  '01': '01 · Punch & Weave',
  '02': '02 · Subvisible Sounds',
  '03': '03 · pureMeow',
  '04': '04 · CAD platform for spatial synthetic biology',
  '05': '05 · BCursor',
  '06': '06 · Ceramic Compass',
};

const COLS = ['Control box', 'Human Box', 'Path Box', 'Log Box'];
const ROWS = ['After 2 days', 'After 5 days', 'After 8 days'];

const PW = 'img/punch-weave/', SS = 'img/subvisible/', PM = 'img/puremeow/',
      CAD = 'img/cad/', BC = 'img/bcursor/', CC = 'img/ceramic-compass/';
const LEDS = [{ src: CAD + 'led-1.jpg' }, { src: CAD + 'led-2.gif' }, { src: CAD + 'led-3.jpg' }];

/* "url" = the thing to embed. While it is empty, "img" is shown instead. */
const SLIDES = [
  /* 1 */
  { slug: 'title', project: '00', type: 'title', title: 'Portfolio', text: 'Sofya Rakitina Portfolio' },

  /* ---------- 01 PUNCH & WEAVE: 2–16 ---------- */
  { slug: 'pw-title', project: '01', type: 'title', title: 'Punch and Weave', text: 'Punch and Weave' },
  { slug: 'pw-hero', project: '01', type: 'hero', title: '“punch and weave”', caption: '“punch and weave”', img: PW + 'hero.jpg' },
  { slug: 'pw-statement', project: '01', type: 'text-image', title: 'A generative punch card reader',
    caption: 'Card → camera → computer vision → L-system → output', textW: 560, img: PW + 'ascii.png',
    body: [
      '<i>A generative punch card reader</i>',
      'Mark a paper card by hand and watch it grow into an ASCII drawing that looks like a digital doily.',
      'Punch & Weave reimagines the punch card, a forgotten ancestor of both weaving and computing, as a tangible design tool. Riso-printed cards are scanned by a steel and acrylic reader and interpreted by interacting L-systems. It is a counter-proposal to the polished, default-driven software that shapes how designers make images.',
    ] },
  { slug: 'pw-web', project: '01', type: 'embed', title: 'Software: website', caption: 'software',
    url: 'https://notsonya.github.io/punch-and-weave/', img: PW + 'hero.jpg', activeOnly: true },
  { slug: 'pw-why', project: '01', type: 'image', title: 'Why punch cards?', caption: 'why punch cards?', img: PW + 'why-timeline.png' },
  { slug: 'pw-options', project: '01', type: 'stack', title: 'Initial software tool options', caption: 'initial software tool output options',
    imgs: [PW + 'options.gif', PW + 'options.png'] },
  { slug: 'pw-workshop', project: '01', type: 'image', title: 'Softer computing workshop',
    caption: 'development: possible softer computing application workshop I led', img: PW + 'workshop.jpg' },
  { slug: 'pw-hardware-sketch', project: '01', type: 'image', title: 'Hardware: sketches', caption: 'hardware', img: PW + 'hardware-sketches.png' },
  { slug: 'pw-hardware-build', project: '01', type: 'image', title: 'Hardware: making', caption: 'hardware', img: PW + 'hardware-making.jpg' },
  { slug: 'pw-print', project: '01', type: 'image', title: 'Print', caption: 'riso print versions and details', img: PW + 'print.jpg' },
  { slug: 'pw-software', project: '01', type: 'image', title: 'Software', caption: 'software', img: PW + 'software.png' },
  { slug: 'pw-hw-use', project: '01', type: 'image', title: 'Hardware in use', caption: 'hardware in use', img: PW + 'hardware-in-use.jpg' },
  { slug: 'pw-hw-use-2', project: '01', type: 'image', title: 'Hardware in use: exhibited', caption: 'hardware in use',
    img: PW + 'hardware-in-use-2.jpg', box: [1040, 130, 390, 670],
    leftImg: PW + 'hardware-in-use-3.jpg', leftBox: [200, 130, 700, 670] },
  { slug: 'pw-in-use', project: '01', type: 'image', title: 'Tool in use', caption: 'tool in use', img: PW + 'tool-in-use.png' },
  { slug: 'pw-enquiry', project: '01', type: 'embed', title: 'Full enquiry PDF', caption: 'full enquiry pdf',
    url: 'https://attachments.are.na/39969204/66ded7a0e97e2b348ff1cdbc45172015.pdf?1759245888',
    img: PW + 'tool-in-use.png', activeOnly: true },

  /* ---------- 02 SUBVISIBLE SOUNDS: 17–29 ---------- */
  { slug: 'ss-title', project: '02', type: 'title', title: 'Subvisible Sounds', text: 'SUBVISIBLE SOUNDS:<br>NOISE AS NUTRIENT' },
  { slug: 'ss-intro', project: '02', type: 'text-image', title: 'Noise as nutrient', textW: 500, img: SS + 'overview.jpg',
    body: [
      'The project aims to explore soil restoration in a completely new way: Can soil noise shape microbial growth? Recordings of soil sounds, from forest and city, were played back to bacteria and mycelium strains inoculated in both petri dishes and liquid cultures, to assess whether different soundscapes impact their growth. What if we could use sound alone to restore soils?',
      { light: true, t: 'Completed as a part of the biodesign challenge 2026 with Lorenza Di Battista, Adele Dutilloy, David Quartey and Pheobe riley Law. Completed as a part of the Biodesign Challenge Sprint 2026 with Lorenza Di Battista, Adele Dutilloy, David Quartey and Pheobe riley Law. Received the “Outstanding Community Lab Design” award. My role: hardware research; fieldwork: recording soil at Epping Forest or Dalston; building the playback boxes (plywood, insulation, transducers, amp); culturing and setup of the bacteria and mycelium' },
    ] },
  { slug: 'ss-question', project: '02', type: 'center', title: 'The question',
    body: [
      'Can the sound from different soil locations influence mycelium and bacteria growth?',
      'or',
      'Can we find n1 soil hit single to play at microbial disco nights?',
      'soil → contact mic → recording → transducer → box → culture',
    ] },
  { slug: 'ss-listening', project: '02', type: 'image', title: 'Listening to soil', caption: 'listening to soil', img: SS + 'listening-to-soil.jpg' },
  { slug: 'ss-box', project: '02', type: 'image', title: 'Building the box', caption: 'building the box', img: SS + 'building-the-box.jpg' },
  { slug: 'ss-playback', project: '02', type: 'text-image', title: 'Sound playback', caption: 'sound playback', textW: 560, img: SS + 'sound-playback.jpg',
    body: [
      'Each box played a different soil recording to the cultures inside it. The control box stayed silent. Two transducer speakers turned the audio into vibration through a plywood shelf, so the cultures felt it through the shelf as well as the air.',
      '<b>Recorded:</b> 40 Hz-24 kHz<br><b>Played:</b> 40 Hz-19 kHz (transducer limit)<br><b>Schedule:</b> 6 h on / 6 h off, checks on day 2 and 5, end on day 8',
      { light: true, t: '<i>30 W RMS transducer, resonant frequency 44.4 Hz, ZK-502M amp</i>' },
    ] },
  { slug: 'ss-bact-agar', project: '02', type: 'grid', title: 'Bacteria on agar', cols: COLS, rows: ROWS,
    img: SS + 'bacteria-agar.png',
    marks: [{ col: 2, color: '#7a10e0' }, { col: 3, color: '#f020d0' }],
    note: '<b>Bacteria (J. lividum) on agar:</b><br><br>[1] the Path Box grew fastest<br>[2] the Log Box came second in pigment colour' },
  { slug: 'ss-bact-liquid', project: '02', type: 'grid', title: 'Bacteria in liquid', cols: COLS, rows: ROWS,
    img: SS + 'bacteria-liquid.png',
    note: 'In liquid media, sound seemed to change how the bacteria were structured. The Log Box culture looked the most mixed, while the Path Box culture looked the least disturbed.' },
  { slug: 'ss-myc-agar', project: '02', type: 'grid', title: 'Mycelium on agar', cols: COLS, rows: ROWS,
    img: SS + 'mycelium-agar.png',
    note: '<b>Mycelium (<i>H. coralloides</i>).</b><br>On agar, the Log Box showed a longer lag phase.' },
  { slug: 'ss-myc-liquid', project: '02', type: 'grid', title: 'Mycelium in liquid', cols: COLS, rows: ROWS,
    img: SS + 'mycelium-liquid.png',
    note: 'Mycelium in liquid, the Log Box looked best between days 2 and 5. Overall, the results were inconclusive, and we suspect the growth media may be a factor.' },
  { slug: 'ss-results', project: '02', type: 'text', title: 'Results', caption: 'results', size: 'm',
    body: [
      'We played three soil recordings (Human, Path and Log) to <i>Janthinobacterium lividum</i> and <i>Hericium coralloides</i> in sealed, vibration-isolated boxes, alongside a silent control box. Plates and liquid cultures were photographed at 2, 5 and 8 days.',
      'All cultures grew and none were contaminated. Growth was slower than in a standard incubator, so the boxes are not an optimal environment. We compare the boxes with each other, not with the incubator.',
      '<b>What we take from it.</b> The effect was easier to see on agar plates, but liquid cultures showed the physical vibration more clearly. This fits the idea that sound travels better through liquid than through solids. These are single-run observations judged by eye, with no replicates and no measurements. Sound potentially affects growth, and the next step is repeating the experiment with replicates and quantified readouts (OD, microscopy).',
    ] },
  { slug: 'ss-next', project: '02', type: 'columns', title: 'Further research and beyond',
    cols: [
      { h: 'Further research explorations', items: [
        'Analyse result differently: microscope, measure OD, Tomocube, liquid media through Chi.bio',
        'Both cultures on same plate',
        'Soil sample cultures instead of lab cultures: full biodiversity',
        'Compare speaker types: different frequency bandwidths',
        'Record bacterial and mycelium sounds only, from lab culture growth',
        'Record and play sound back as they grow' ] },
      { h: 'Beyond the research', items: [
        'Open science: sample libraries, audible microscopy',
        'Software / playlist format: sound library',
        'Installation in February',
        'Soil restoration: speakers play directly to soils instead of chemical fertilisers',
        'Species recovery',
        'Interactive soundscape player / mixers',
        'Speculative applications: art and music, soil sound raves, festival installations, performance art, composting systems, citizen science, technology development, city planning' ] },
    ] },
  { slug: 'ss-video', project: '02', type: 'embed', title: 'Video', caption: 'video (youtube video embedded)',
    url: 'https://www.youtube.com/embed/DNV4kB_rglM', activeOnly: true },

  /* ---------- 03 pureMeow: 30–36 ---------- */
  { slug: 'pm-title', project: '03', type: 'title', title: 'pureMeow', text: 'pureMeow' },
  { slug: 'pm-intro', project: '03', type: 'text-image', title: 'About pureMeow', textW: 500, size: 's', img: PM + 'performance-red.jpg',
    note: '[me performing at New Media x Algorave Live scoring at the Foundry Collective.]',
    body: [
      `pureMeow is a live-coding and cymatic sketching environment combining a Kirchhoff–Love thin-plate simulation, real-time audio/video reactivity, a custom feline syntax (live-lang.js), and an external quantum API. Rather than treating complex math or "quantum" APIs as black-box magic, the project pairs playful audiovisual experimentation with quantitative nodal-line measurements and an explicit breakdown of what is physically modeled, metaphorical, or artistic license.`,
      'Places I performed with it: Tate Late, Tate Modern; Iklektik; Algorave; Aaja Music; New Media x Algorave Live Scoring',
    ] },
  { slug: 'pm-venn', project: '03', type: 'image', title: 'What pureMeow is', nonum: true,
    img: PM + 'diagram.png', box: [100, 80, 1400, 740],
    caption: 'interactive audiovisual instrument and simulation environment or.. 20 things to build with the help of the cats' },
  { slug: 'pm-dev', project: '03', type: 'tiles', title: 'Development', caption: 'development',
    imgs: [1, 2, 3, 4, 5, 6].map(n => ({ src: `${PM}dev-${n}.jpg` })) },
  { slug: 'pm-software', project: '03', type: 'embed', title: 'Software', caption: 'software (embedded page)',
    url: 'https://notsonya.github.io/pureMeow/REBUILD_IN_PROCESS_PHASE4_fix/index.html', img: PM + 'iklektik.jpg',
    activeOnly: true, allowMicrophone: true },
  { slug: 'pm-samples', project: '03', type: 'code-windows', title: 'Protocol samples', caption: 'some protocol samples you could try',
    windows: [
      { title: 'SAMPLE 1', code: `// SAMPLE 1: no audio needed

making_biscuits := 0

metal := glass

toe_beans := 20000

// going through 6 modes, 4 seconds each

room := floor(meow / 4 s) mod 6

mog    := choose(room = 0, 2, choose(room = 1, 3, choose(room = 2, 5, choose(room = 3, 4, choose(room = 4, 7, 6)))))

litter := choose(room = 0, 5, choose(room = 1, 8, choose(room = 2, 6, choose(room = 3, 9, choose(room = 4, 3, 10)))))

// slow cross-fade between a mode and its mirror

kitten := 1

tail   := sin(meow / 3)

plate := 30 + 8 * sin(meow / 6)       // the plate slowly breathes

shiver := 0.04 + 0.03 * sin(meow)

colour_coat := frac(meow / 30 s)       // one full colour cycle every 30 s

calico := 1

fluffy := 0.7`.trim() },
      { title: 'SAMPLE 2', code: `// SAMPLE 2 (also runs by itself, reacts to sound if there is any)

making_biscuits := 0

metal := glass

toe_beans := 30000

zoomies := 1.5

fill := 1

breath := 0.5 + 0.5 * sin(meow / 2)

mog    := 2 + round(6 * (0.5 + 0.5 * sin(meow / 9)))

litter := 3 + round(7 * (0.5 + 0.5 * sin(meow / 13)))

kitten := 1

tail   := 2 * sin(meow / 4)

// sand is glowy and soft (jumps with bass if you play something)

shiver := 0.03 + 0.05 * breath + purrr * 0.15

fluffy := 0.35 + 0.3 * breath

catnip := 0.1 + hiss * 0.3

colour_coat := frac(meow / 20 s)

// nodal lines flash in on a slow pulse

calico := choose(sin(meow * 0.7) > 0.6, 1, 0)`.trim() },
      { title: 'SAMPLE 3', code: `//SAMPLE CODE 3 audio reactive

making_biscuits := 1

colour_coat := white

zoomies := 2

claws := 15 + purrr * 60

shiver := 0.04 + roar * 0.2

catnip := 0.1

calico := 0`.trim() },
    ] },
  { slug: 'pm-iklektik', project: '03', type: 'image', title: 'Iklektik', img: PM + 'iklektik.jpg',
    note: '[my friend Julia Halasy djing and me performing at Iklektik.]' },

  /* ---------- 04 CAD PLATFORM: 37–49 ---------- */
  { slug: 'cad-title', project: '04', type: 'title', title: 'CAD Platform', text: 'CAD Platform for<br>Programmable Spatial<br>Synthetic Biology' },
  { slug: 'cad-intro', project: '04', type: 'text', size: 's', title: 'Why and who',
    body: [
      '<b>[Why]</b> - Biology is becoming programmable, but it lacks much of the design infrastructure for exploring spatial systems. So, I aim to construct a spatial design tool for engineering microbial consortia that exhibit cellular automata-inspired behaviours by developing a simulation engine that maps high-level cellular automata rules onto quorum-sensing genetic circuit designs, which will be experimentally validated using automated wet-lab workflows on Opentrons platforms. The central hypothesis is that bacterial LuxI/LuxR quorum-sensing circuits can implement the neighbour-counting and state-switching logic of classical cellular automata [1], and that this mapping is regular enough to be captured by a simulation engine [2] and ultimately predicted by machine learning models.',
      '<b>[Who]</b> - Synthetic biologists, bioengineers and researchers designing living materials.',
    ],
    figs: [
      { src: CAD + 'fig-1.jpg', note: '[1] (Moreno-Gámez, Hochberg and van Doorn, 2023)' },
      { src: CAD + 'fig-2.jpg', note: '[2] Sankalpa Venkatraghavan, Sathvik Anantakrishnan and Raman, 2022' },
    ] },
  { slug: 'cad-workshop', project: '04', type: 'image', title: 'Starting point: workshop', caption: 'starting point: workshop on CA I led in 2024', img: CAD + 'workshop-2024.jpg', box: [80, 100, 1440, 700] },
  { slug: 'cad-led', project: '04', type: 'images', title: 'Tests with LED lights', caption: '→ tests with LED lights', imgs: LEDS },
  { slug: 'cad-3d', project: '04', type: 'embed', title: 'Tests with 3D', caption: '→ tests with 3d and THREE.js scenes (interactive)',
    url: 'https://notsonya.github.io/ca-redone', img: CAD + '3d.jpg', activeOnly: true },
  { slug: 'cad-apps', project: '04', type: 'text-image', title: 'Possible synbio applications', size: 's', textW: 660,
    caption: '→ possible synbio applications?', url: '', img: CAD + 'protein-print.jpg',
    stl: CAD + 'newproteintoprintSofya.stl', activeOnly: true,
    body: ['I\'ve worked with cellular automata before in design and 3D generative making, building tools for patterns and environments, so I was fascinated when CA came up in class. When I learned that bacteria can do something similar, quorum sensing was the first place I looked, and 1L3L was the first protein I opened and printed. Seeing a real molecule behind neighbour-sensing made the link feel concrete. That\'s why I wanted to try merging my digital CA experience with synbio tooling in a design tool for spatial synthetic biology.'] },
  { slug: 'cad-protein', project: '04', type: 'image', title: 'Protein print', caption: '1l3l protein printed on Formlabs with resin', img: CAD + 'protein-print.jpg' },
  { slug: 'cad-aim1', project: '04', type: 'image', title: 'Aim 1', img: CAD + 'aim1-plasmids.jpg',
    caption: 'aim [1] - to validate biological cellular automata pattern formation and develop an initial CAD platform prototype by using LuxI/LuxR quorum sensing circuits, Opentrons OT-2 automated liquid handling, and fluorescence time-lapse imaging.' },
  { slug: 'cad-aim1-setup', project: '04', type: 'image', title: 'Aim 1: wet lab setup', img: CAD + 'aim1-checkerboard.png',
    note: '[Aim 1 draft wet lab validation setup. LuxI/LuxR checkerboard co-culture imaged over 24h to confirm quorum sensing-driven pattern formation.]' },
  { slug: 'cad-opentrons', project: '04', type: 'images', title: 'Opentrons test', caption: 'running test on working with Opentrons with gel art and sfGFP',
    imgs: [{ src: CAD + 'opentrons-plot.png' }, { src: CAD + 'opentrons-plate.jpg' }] },
  { slug: 'cad-validation', project: '04', type: 'text', size: 's', title: 'Validation protocol', caption: 'validation protocol',
    body: [
      '<b>I was planning on going further with this and testing of the expression of the constructs, but we haven’t received our DNAs, so all my validation data stayed at the digital stage. So, instead, I stopped at completing the computational design of both expression cassettes, from part selection through submission-ready sequences. This constitutes a design validation confirming that the sequences are correctly assembled</b>',
      '1. started a new project on the Benchling website: ‘CAD platform for programmable living CA’ - <u>https://benchling.com/sofyarakitina/f_/ZIGNrtxyUi-cad-platform-for-programmable-living-ca/</u><br>' +
      '2. Imported BBa_J23101, BBa_B0034, BBa_C0061, BBa_B0015 from iGEM registry into Benchling using the Parts Registry import tool.<br>' +
      '3. Assembled Sender Cassette in order: J23101 + B0034 + LuxI + B0015. Confirmed reading frame: ATG at position 49 (after promoter + RBS), stop codon TAA at position 775.<br>' +
      '4. Confirmed with TA, added the missing spacers<br>' +
      '5. Repeated steps 3-4 for Receiver Cassette (LuxR + pLux + GFP).<br>' +
      '6. Exported both sequences as FASTA. Verified final lengths: Sender = 781 Receiver = 1,886 bp<br>' +
      '7. Submitted sequences to the SecureDNA screening tool (securedna.org) to verify no biosecurity-flagged sequences are present (both passed)<br>' +
      '8. Uploaded FASTA files to Twist TwistGene ordering portal added all the details',
    ] },
  { slug: 'cad-protocol', project: '04', type: 'text', size: 'xs', title: 'Experimental details',
    caption: 'experimental details (still waiting for the Twist order :) will run it in Jan)',
    body: [
      '<b>DAY 0 (Prep stocks + plates)</b><br>use: LB broth: 100 mL · agar plates: 4 · chloramphenicol: 100 µL stock used · DMSO: 100 µL · AHL: one aliquot · PBS: none yet<br>to do: pour 4 LB chloramphenicol agar plates · make 100 mL LB + chloramphenicol · prepare 1 mL chloramphenicol stock · dissolve AHL to 10 mM in 100 µL DMSO · label OT-2 plates',
      '<b>DAY 1 — Transform sender + receiver</b><br>use competent cells: 2 × 50 µL · LB recovery: 2 mL · plates: 2 chloramphenicol plates from Day 0<br>to do: Transform: sender → 1 tube, receiver → 1 tube. Plate both.',
      '<b>DAY 2 — Pick colonies + overnight cultures</b><br>use: LB broth: 15 mL · chloramphenicol: 15 µL from stock<br>do: Pick → grow 1 sender colony → 5 mL sender; 1 receiver colony → 10 mL receiver',
      '<b>DAY 3 — Freezer stocks + AHL curve</b><br>use glycerol: 2 mL · black plate: 1 · receiver culture: 10 mL · PBS: 10 mL · AHL stock: 10 µL · DMSO: already made stock<br>do freezer stocks 500 µL culture + 500 µL 50% glycerol (sender + receiver) · OT-2 AHL curve: use 1 full 96-well plate, receiver in all wells.',
      '<b>DAY 4 — Sender overnight culture</b><br>use LB broth: 10 mL · chloramphenicol: 10 µL<br>do Grow sender: 10 mL LB + chlor for supernatant assay.',
      '<b>DAY 5 — Sender → receiver assay</b><br>use black plate: 1 · sender supernatant: 5 mL · receiver culture: 10 mL · PBS: 10 mL<br>do Spin sender. Collect supernatant. OT-2: sender supernatant dilution, receiver in all wells, GFP time-lapse',
      '<b>DAY 6 — Checkerboard CA pattern</b><br>use sender culture: 5 mL · receiver culture: 5 mL · PBS: 10 mL · optional fresh plate<br>do Build first: sender / receiver checkerboard. Use same plate if signal stable, or a fresh one.',
    ] },
  { slug: 'cad-aims23', project: '04', type: 'text-image', title: 'Future steps: aims 2 and 3', caption: 'future steps', textW: 700, size: 's',
    img: CAD + 'ui-prototype.jpg', note: '[UI Prototype]',
    body: [
      'aim [2] - to expand the CAD platform into a production-ready design tool with ML-enhanced prediction by collecting sufficient experimental datasets to train ML model to predict biological implementation success and automate genetic circuit selection from high-level rules with purpose of integration into design-build-test-learn cycles',
      'aim [3] (visionary) - to establish this platform as the foundational design infrastructure for spatial synthetic biology, democratising access to programmable living systems (similar to how Arduino democratised embedded electronics), to allow the researchers across disciplines (biocomputing, materials science and others) to rapidly design, simulate, and deploy spatial genetic programs without expert knowledge of quorum sensing, reaction-diffusion mathematics, or genetic circuit engineering.',
    ] },

  /* ---------- 05 BCursor: 50–56 ---------- */
  { slug: 'bc-title', project: '05', type: 'title', title: 'BCursor', text: 'BCursor' },
  { slug: 'bc-hero', project: '05', type: 'image', title: '“BCursor”', caption: 'BCursor mockup', img: BC + 'Htbaa.gif', box: [800, 100, 730, 720], scaleToBox: true,
    leftImg: BC + 'hero-hand.png', leftBox: [120, 140, 620, 660] },
  { slug: 'bc-concept', project: '05', type: 'text', size: 'xs', title: 'BCursor concept proposal',
    heading: 'BCursor - a self-coloured bacterial cellulose (BC) interface for wearable computing',
    body: [
      'BCursor is looking into bacterial cellulose (BC) as a potential functional material for wearable HCI human–computer interaction. The project proposes a jewellery-like computer hardware interface that translates familiar mouse interactions from a fixed table based surface to the hand, using a replaceable, biologically coloured BC insert housed within a reusable metal ring.',
      'I started this project from noticing how extended computer use can make the wrist feel quite uncomfortable, even when using an ergonomic mouse. Rather than proposing another ergonomic mouse or introducing an entirely new gestural language, BCursor considers how such familiar interactions such as clicking, scrolling and selecting could be reinterpreted through a small wearable object. The intention is to preserve the intuitiveness of existing computer interactions but also looks beyond it into a different relationship between the hand, the body and the digital environment.',
      'At the centre of the proposal is the BC insert for the hardware. Produced through microbial growth and coloured through biological pigmentation, the material would become a replaceable component of the interface rather than a conventional electronic surface or decorative coating. The design envisions a reusable metal(silver) housing that would protect and contain the insert, allowing the biological component to be interchanged as it wears down, degrades or just by the will of wearer to have a different design. This separation between the long-lasting object and the replaceable grown material raises questions about durability, maintenance and the role of living materials in everyday products.',
      'The proposed material system would investigate cellulose-producing Komagataeibacter alongside a pigment-producing microbial partner, with melanised BC as an initial step. Apart from colour and texture, the project will look into whether the processed material can potentially contribute to a pressure-sensitive interface, either through its own measurable electrical response (alternatively through integration with a separate sensing element). A reusable electronic module could then interpret finger movements and send inputs to a computer. (These functions remain research objectives rather than established properties of the material)',
      'BCursor will develop through material experimentation, object design and iterative prototyping. Initial investigations will examine: 1)colour consistency, 2)durability, 3)potential sensing behaviour+the scale and placement of the electronic components. The longer-term ambition is to develop a functioning wearable interface while investigating how biologically grown materials might move beyond passive surfaces to participate in the experience of interacting with technology.',
      'Combining biofabrication, jewellery and human–computer interaction into something bigger BCursor attempts at imagining a future in which a living material can become a unique component of the tools we use every day.',
    ] },
  { slug: 'bc-visual', project: '05', type: 'images', title: 'Visual materials', caption: 'visual materials',
    imgs: [
      { src: BC + 'nailo-reference.jpg', note: '[One of the main references for this project is NailO: Fingernails as an Input Surface by Hybrid Body lab]' },
      { src: BC + 'hand-3d.png' },
    ] },
  { slug: 'bc-dev-sim', project: '05', type: 'image', title: 'Development: simulation and biosafety', caption: 'Design for the melanin-producing half of the system: an inducible (pTet) cassette expressing TyrMut_Pm, an acid-tolerant tyrosinase, <br>in E. coli. Designed in Kernel. Not yet built.', img: BC + 'kernel-checks.png' },
  { slug: 'bc-dev-proto', project: '05', type: 'image', title: 'Development: physical prototype', caption: 'Codon-optimised for E. coli and simulated against the original under identical conditions. Predicted RNA and protein profiles were essentially unchanged. Both sequences passed biosecurity screening (SecureDNA).', img: BC + '3d.jpg' },
  { slug: 'bc-dev-proto-demo', project: '05', type: 'embed', title: 'Development: physical prototype', caption: '',
    url: 'https://notsonya.github.io/test-bc/', img: BC + '3d.jpg', activeOnly: true },

  /* ---------- 06 CERAMIC COMPASS: 57–63 ---------- */
  { slug: 'cc-title', project: '06', type: 'title', title: 'Ceramic Compass', text: 'CERAMIC<br>COMPASS', img: CC + 'title.png' },
  { slug: 'cc-intro', project: '06', type: 'text-image', title: 'About Ceramic Compass', size: 's', textW: 500,
    url: '', img: CC + 'viewer.jpg', glb: CC + 'skin.glb', activeOnly: true, note: 'THREE.js gltf viewer',
    body: [
      '<b>Catch two textures. Splice them.<br>Follow the ticks.</b>',
      'A Lens for Snap Specs, built in two days for a Specs hackathon on the theme <i>Bend Reality</i> (10–11 Dec 2026). You scan a real object. While its 3D shape brews in the cloud, you draw loops in the air to catch two textures from the room and splice them into one hybrid skin. Then a Geiger counter goes off. Turn till it screams, walk till it roars, and a rift opens in the wall. Your object comes out wearing the hybrid, and reality bends around it.',
      'My role: concept development → tool for bending the existent objects; the portal: its look and its screen-inversion shader; presentation',
    ] },
  { slug: 'cc-demo', project: '06', type: 'embed', title: 'Demo', caption: 'demo - youtube video embedded',
    url: 'https://www.youtube.com/embed/qk01GhwsHj8', img: CC + 'viewer.jpg', activeOnly: true },
  { slug: 'cc-arch', project: '06', type: 'image', title: 'App architecture', caption: 'app architecture (mermaids)', dark: true, img: CC + 'architecture.png' },
  { slug: 'cc-portal-dev', project: '06', type: 'images', title: 'Portal development', caption: 'portal development',
    imgs: [{ src: CC + 'portal-dev-1.mp4', video: true }, { src: CC + 'portal-dev-2.mp4', video: true }] },
  { slug: 'cc-portal-final', project: '06', type: 'image', title: 'Portal final', caption: 'portal final', img: CC + 'portal-final.mp4', video: true },
  { slug: 'thanks', project: '06', type: 'title', title: 'Thank you', text: 'Thank you!' },
];
