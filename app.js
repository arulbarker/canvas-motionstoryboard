
document.addEventListener('DOMContentLoaded', () => {
  const apiKey = "";
  const TEXT_MODEL = 'gemini-2.0-flash';
  const IMAGE_MODEL = 'gemini-2.5-flash-image-preview';
  const TTS_MODEL = 'gemini-2.5-flash-preview-tts';
  const WORDS_PER_SEC = 2.2;
  const LANG_NAME = { id: 'Bahasa Indonesia', en: 'English', ms: 'Bahasa Melayu (Malay)' };

  // Katalog gaya: 32 gaya diadaptasi dari Opus Motion Library (MIT, (c) 2026 Govindu Sasanka) + Stickman & Blocky. Tanpa nama merek di prompt.
  const STYLES = [{"key":"stickman","label":"Stickman 2D","sub":"figur garis","family":"drawing","desc":"Minimalist stick-figure motion graphic: characters are clean stick figures with round hollow heads, thick uniform black limbs and simple dot eyes, flat props built from basic shapes, generous white space, crisp vector lines.","palette":{"bg":"#FFFFFF","ink":"#111111","accent":"#E63946","accent2":"#457B9D","swatches":["#FFFFFF","#111111","#E63946","#457B9D","#A8DADC","#F1FAEE"]},"fonts":{"display":"Patrick Hand","body":"Nunito"},"avoid":["filled bodies or realistic anatomy","shading and gradients","detailed clothing (one accent item at most)","more than 2 accent colours"],"confusable":["One-line drawing","Pictogram motion"],"motion":"Limbs swing from shoulder and hip pivots on ones with spring easing; small squash on landing; props pop in with a slight overshoot."},{"key":"stickhead-2d","label":"Stickhead Berwarna","sub":"kepala bulat + baju warna","family":"drawing","desc":"Colourful flat stickhead cartoon: characters with a large round flat-coloured head, tiny simple facial features, thin dark stick limbs and bright flat clothing shapes with simple patterns and props; flat illustrated backgrounds with soft shapes and a few layered depth planes, clean vector look.","palette":{"bg":"#FFF7E8","ink":"#1F1F24","accent":"#F2994A","accent2":"#2D9CDB","swatches":["#FFF7E8","#F4E7C8","#F2994A","#2D9CDB","#27AE60","#EB5757","#9B51E0","#1F1F24"]},"fonts":{"display":"Baloo 2","body":"Nunito"},"avoid":["black-and-white only","realistic anatomy","heavy gradients","cluttered backgrounds"],"confusable":["Stickman 2D","Flat vector pop"],"motion":"Limbs on twos with springy overshoot; heads bob slightly while talking; parallax layers drift; props pop in."},{"key":"blocky","label":"Blocky 3D","sub":"ala Roblox","family":"3d","desc":"Blocky 3D game-avatar world: characters with a cylindrical head and a simple painted smiley face, rectangular block torso and block limbs, bright glossy plastic colours, terrain and props built from studded cubes and low-poly blocks, soft daylight with gentle shadows.","palette":{"bg":"#87CEEB","ink":"#1E1E1E","accent":"#00A2FF","accent2":"#FFB000","swatches":["#87CEEB","#4CAF50","#00A2FF","#FFB000","#E53935","#F5F5F5","#1E1E1E"]},"fonts":{"display":"Fredoka","body":"Nunito"},"avoid":["brand logos or real game interface","realistic human proportions","squash and stretch (blocks are rigid)","detailed facial features"],"confusable":["Voxel studio","Brick toy macro"],"motion":"Rigid limb rotation at shoulder and hip pivots, stiff toy-like walk cycle on twos, objects snap into place with a small bounce, slow orbiting camera.","tech":"Bangun dunia dengan @remotion/three (React Three Fiber), sinkron ke useCurrentFrame(): tanah & objek dari bentuk dasar, objek berulang (rumput/padi/pohon) via InstancedMesh, cahaya matahari + bayangan lembut, kamera bergerak pelan (dolly/orbit) untuk memberi kedalaman."},{"key":"pixel-8bit","label":"Pixel 8-bit","sub":"game retro","family":"retro","desc":"Chunky 8 px pixels snapped to a 16-colour palette with ordered Bayer dither, steps on twos — any motion becomes a retro game cutscene.","palette":{"bg":"#1A1C2C","ink":"#F4F4F4","accent":"#FFCD75","accent2":"#38B764","swatches":["#1A1C2C","#5D275D","#B13E53","#EF7D57","#FFCD75","#38B764","#41A6F6","#F4F4F4"]},"fonts":{"display":"Press Start 2P","body":"VT323"},"avoid":["smooth gradients (dither carries them)","sub-pixel motion"],"confusable":["Lit pixel diorama","CRT terminal"],"motion":"Steps on twos; move things in whole pixels where possible."},{"key":"pixel-rpg","label":"Pixel RPG 16-bit","sub":"petualangan retro","family":"retro","desc":"A 320×180 indexed-palette world scaled ×6: every colour from a limited RPG palette, gradients only as ordered Bayer dither, no scanlines, no grain, no bloom; sprites on twos.","palette":{"bg":"#181425","ink":"#262B44","accent":"#E43B44","accent2":"#FEAE34","swatches":["#181425","#3A4466","#5A6988","#C0CBDC","#EAD4AA","#BE4A2F","#3E8948","#0099DB"]},"fonts":{"display":"Silkscreen","body":"Pixelify Sans","mono":"Press Start 2P"},"avoid":["scanlines, grain, bloom, depth of field","alpha fades (use palette steps)","existing games’ UI or fonts"],"confusable":["8-bit pixel","16-bit pixel platformer","Lit pixel diorama"],"motion":"Sprites 8–12 fps (on twos), camera on ones at integer pixels; palette step fades, mosaic and swirl transitions."},{"key":"rubber-hose","label":"Kartun 1930-an","sub":"tangan karet klasik","family":"retro","desc":"Early-sound black-and-white cartoon: warm grey ramp with pure ink and character white at the extremes, boiling ink lines on twos, shown as a worn 35 mm print in a rounded 4:3 gate with flicker, scratches, dust and a hair.","palette":{"bg":"#8C8981","ink":"#0E0D0C","accent":"#FCFBF7","accent2":"#000000","swatches":["#0E0D0C","#3B3A37","#6B6963","#9A978F","#C8C5BC","#FCFBF7"]},"fonts":{"display":"Shrikhand","body":"IM Fell English SC","mono":"Limelight"},"avoid":["colour of any kind","boiling backgrounds","existing cartoon characters","dissolves"],"confusable":["1920s silent film","Film noir","1920s newsreel"],"motion":"Characters on twos, camera on ones; everything breathes to the beat; freeze on a band stop; iris and hard cuts only."},{"key":"cel-anime-80s","label":"Anime 80-an","sub":"cel retro","family":"retro","desc":"Late-80s OVA cels played from videotape on a CRT: flat two-tone luminance bands, coloured (never black) line, violet-lifted shadows, neon halation, chroma bleed, light scanlines, on twos.","palette":{"bg":"#130D1F","ink":"#2E1850","accent":"#FF3FA4","accent2":"#35E7FF","swatches":["#130D1F","#2B1D30","#3A2F4D","#2F6FE2","#FF3FA4","#35E7FF","#E2B24E","#FF6B6B"]},"fonts":{"display":"Kanit","body":"Barlow Semi Condensed","mono":"Dela Gothic One"},"avoid":["gradients inside cels","uniform black outlines","film gate weave / scratches (this is tape)"],"confusable":["Neon noir","Liminal camcorder (VHS)"],"motion":"Characters on twos, blinks/lip flaps on threes; camera, light sweeps and rain on ones."},{"key":"synthwave-vhs","label":"Synthwave VHS","sub":"neon 80-an","family":"retro","desc":"80s arcade night-drive look on tape: the frame mapped into a purple-to-sunset ramp, double neon bloom, VHS time-base jitter and chroma bleed, scanlines, snow, a PLAY counter and a heavy vignette.","palette":{"bg":"#0A0014","ink":"#FF29D1","accent":"#FF9E38","accent2":"#4FE3FF","swatches":["#0A0014","#2A0A4A","#FF29D1","#FF3D8F","#FF6647","#FF9E38","#FFDB5C","#4FE3FF"]},"fonts":{"display":"Archivo","body":"Michroma","mono":"VT323"},"avoid":["smooth gradients without scanlines","flat white text","one uniform frame rate the whole way"],"confusable":["Neon noir","Liminal camcorder (VHS)","VHS home video"],"motion":"Smooth camera, tape sections stepped to 15 fps; 2-frame reverse stutter before the drop; slam peak on the downbeat."},{"key":"whiteboard","label":"Papan Tulis","sub":"spidol explainer","family":"drawing","desc":"Dry-erase marker on one glossy board: the frame reduced to black marker, grey ghosts and board white, streaky marker texture, one orange accent marker, and a slow window sheen drifting across the gloss.","palette":{"bg":"#FBFBF9","ink":"#23262C","accent":"#D97757","accent2":"#2A5CB3","swatches":["#FBFBF9","#EEEDE9","#23262C","#2A5CB3","#D97757","#9AA0A8"]},"fonts":{"display":"Architects Daughter","body":"Architects Daughter"},"avoid":["hands, arms, cursors","block-animated text","more than 3 marker colours"],"confusable":["Engineering briefing board","Monoline line art (线稿)","Chalkboard"],"motion":"Camera on ones travels the board instead of cutting; strokes use a hand-speed curve and finish on the spoken word."},{"key":"chalkboard","label":"Papan Kapur","sub":"kelas sekolah","family":"drawing","desc":"Coloured chalk on a slate-green board: tones lifted to chalk white with soft colour, chalk contours broken by board grain, smudged erasures and a wooden frame.","palette":{"bg":"#1F2A26","ink":"#F2F1EA","accent":"#F2C46D","accent2":"#8FC9E8","swatches":["#1F2A26","#2E3B36","#9DA8A0","#F2F1EA","#F2C46D","#8FC9E8","#F28C8C"]},"fonts":{"display":"Cabin Sketch","body":"Patrick Hand"},"avoid":["crisp vector lines","full saturation"],"confusable":["Whiteboard explainer","Math on slate","Blueprint"],"motion":"Strokes written on; erasures leave smudges; camera mostly locked."},{"key":"one-line","label":"Satu Garis","sub":"puitis minimalis","family":"drawing","desc":"A single warm-black ink line on mottled cream paper: fills flattened to paper, contours inked with a soft bleed and a slow hand wobble — no tones, no second weight.","palette":{"bg":"#F4EFE4","ink":"#1D1A17","accent":"#B3332B","accent2":null,"swatches":["#F4EFE4","#1D1A17","#B3332B","#ECE6DA"]},"fonts":{"display":"Sacramento","body":"Caveat"},"avoid":["fills and tones","a second line weight","hands / markers / erasing (that is whiteboard)","stepped timing"],"confusable":["Monoline line art (线稿)","Pencil sketch","Gold line luxe"],"motion":"On ones (stepping breaks the illusion); scenes morph, never cut; the camera follows the nib."},{"key":"line-art-mono","label":"Line Art","sub":"garis hitam polos","family":"drawing","desc":"Single-weight black contour lines on clean white: fills dissolved to near-white, every shape reduced to its outline, with sparse spot colour where the picture was most saturated.","palette":{"bg":"#FAFAF7","ink":"#1A1A1A","accent":"#E4572E","accent2":"#2E86AB","swatches":["#FAFAF7","#1A1A1A","#E4572E","#2E86AB"]},"fonts":{"display":"ZCOOL KuaiLe","body":"Noto Sans SC","mono":"Inter"},"avoid":["filled shapes everywhere","more than one stroke weight","heavy textures"],"confusable":["One-line drawing","Whiteboard explainer","Pencil sketch"],"motion":"Draw-on first, then subtle motion; light humour with emotes."},{"key":"crayon-book","label":"Buku Krayon","sub":"gambar anak","family":"drawing","desc":"Wax crayon on toothy warm paper: a box of eight crayons, colour broken by the paper grain, indigo (never black) outlines that boil on twos.","palette":{"bg":"#F4EFE3","ink":"#2D3263","accent":"#F5C63C","accent2":"#D4483C","swatches":["#F4EFE3","#2D3263","#F5C63C","#EC8A3C","#D4483C","#62A24C","#79ACD9","#6A5AA6"]},"fonts":{"display":"Gaegu","body":"Patrick Hand"},"avoid":["black outlines","vector clip-art","dark subtitle boxes"],"confusable":["Pencil sketch","Watercolour"],"motion":"Everything drawn steps at 12 fps (boil re-seeded every 2 frames); camera on ones."},{"key":"pencil-sketch","label":"Sketsa Pensil","sub":"grafit","family":"drawing","desc":"Graphite on sketch paper: soft grey edges, light diagonal hatching in the shade, boiling line wobble on twos, paper fibre.","palette":{"bg":"#F4F1EA","ink":"#3A3A3C","accent":"#D24B3E","accent2":null,"swatches":["#3A3A3C","#8E8C86","#F4F1EA","#D24B3E"]},"fonts":{"display":"Caveat","body":"Caveat"},"avoid":["solid blacks","saturated colour"],"confusable":["Data storytelling (pencil on chart paper)","Ink-hatched clay"],"motion":null},{"key":"soft-pastel","label":"Pastel Lembut","sub":"kapur pastel","family":"drawing","desc":"Chalk pastel on grey-violet toned paper: chalky lifted colour, toned-paper grain pressed into every stroke, upright chalk streaks, soft violet edges.","palette":{"bg":"#7D7079","ink":"#3A3040","accent":"#F2B8A0","accent2":"#B8A0E0","swatches":["#7D7079","#3A3040","#F2D08A","#F2B8A0","#B8A0E0","#A0C8B0"]},"fonts":{"display":"Amatic SC","body":"Patrick Hand"},"avoid":["hard black outlines","white paper (that is crayon-book)"],"confusable":["Crayon picture book","Charcoal & eraser"],"motion":"Sky colours drift slowly gold → rose → violet; grass sways."},{"key":"flat-vector","label":"Flat Sains Malam","sub":"explainer sains","family":"graphic","desc":"YouTube science-explainer flat vector on a deep backdrop: shapes simplified into flat tonal bands with no outlines, saturated complementary colour, navy-lifted blacks and a soft radial vignette.","palette":{"bg":"#1D1E3A","ink":"#FFFFFF","accent":"#F7B32B","accent2":"#F25F5C","swatches":["#1D1E3A","#2A2C52","#F7B32B","#F25F5C","#3BCEAC","#FFFFFF"]},"fonts":{"display":"Baloo 2","body":"Nunito Sans","mono":"Nunito"},"avoid":["outlines","gradients on everything","realistic textures"],"confusable":["Flat vector pop","Low-poly island"],"motion":"Snappy back-out moves; character limbs on twos; camera pans across wide illustrations."},{"key":"flat-vector-pop","label":"Flat Pop","sub":"cerah modern","family":"graphic","desc":"Showreel-grade flat vector: shapes simplified and snapped to ultramarine, coral, sunflower, mint, cream and deep ink — strictly flat, no outlines, no texture.","palette":{"bg":"#2B2BFF","ink":"#151433","accent":"#FF5A4E","accent2":"#FFC62B","swatches":["#2B2BFF","#4B4BFF","#FF5A4E","#FFC62B","#2EE6A8","#FFF6E9","#151433"]},"fonts":{"display":"Fredoka","body":"Fredoka","mono":"M PLUS Rounded 1c"},"avoid":["gradients","outlines thicker than accents","several things moving at once","crossfades"],"confusable":["Flat vector (night explainer)","Shape morph","Game show flat"],"motion":"30 fps on ones; damped springs (2 Hz, ζ 0.4) with velocity squash; one hero moves at a time; element-driven transitions."},{"key":"sticker-explainer","label":"Stiker Explainer","sub":"potongan stiker","family":"graphic","desc":"Knowledge-video canvas: cut-out stickers with fat white die-cut outlines and soft lift shadows on a cool off-white dot-grid canvas, colours calmed to slate with one signal orange (transparent motions get the border).","palette":{"bg":"#E9EEF2","ink":"#25313D","accent":"#FF5A36","accent2":"#8C9AA8","swatches":["#E9EEF2","#C5CFD8","#F7F9FB","#25313D","#8C9AA8","#FF5A36"]},"fonts":{"display":"Inter","body":"Inter","mono":"Inter"},"avoid":["drop shadows without the outline","decorative gradients","more than one accent","hard cuts"],"confusable":["Paper pop-up book","Variety-show 花字"],"motion":"30 fps; long camera flights over one canvas; stickers slap in 0.2 s (1.3 → 1, 6° → 0) with a damped wobble."},{"key":"pictogram-motion","label":"Piktogram","sub":"ikon gerak","family":"graphic","desc":"Beat-locked flash-card identity: the whole frame snapped to five flat tones of one chapter hue (vermilion by default) plus cream, no outlines, no gradients, a whisper of grain.","palette":{"bg":"#C73E29","ink":"#15111C","accent":"#D8B21A","accent2":"#3D3A9A","swatches":["#AA3522","#C73E29","#E2462E","#E66250","#EC8676","#FBF6EC","#3D3A9A","#0F9A52","#D8B21A"]},"fonts":{"display":"Inter Tight","body":"DM Mono","mono":"DM Mono"},"avoid":["faces or emotions on figures","gradients","copying real event pictograms or colours"],"confusable":["Swiss motion reel","Game show flat"],"motion":"Every shot starts on a beat; 4-beat cards, 2-beat rapid runs; exponential ease-out; no dissolves, no 3D camera."},{"key":"iso-infographic","label":"Infografis Isometrik","sub":"data 3D datar","family":"graphic","desc":"Flat three-tone diorama colours snapped to a cream / sea / leaf / coffee-red / soil / mustard set, no outlines on solids, faint isometric lattice.","palette":{"bg":"#F2E6D0","ink":"#2E2522","accent":"#B3352B","accent2":"#3C7FB1","swatches":["#F2E6D0","#FBF4E6","#3C7FB1","#5E8C4A","#B3352B","#8A5B3A","#D9A53A","#2E2522"]},"fonts":{"display":"Jost","body":"Jost"},"avoid":["outlines on solids","perspective mixed with iso","grain"],"confusable":["Isometric drafting workbench","Low-poly island"],"motion":"One tracked subject; labels pop on eighth notes; map-label captions slide 8 px."},{"key":"midcentury-toon","label":"Kartun 1950-an","sub":"retro klasik","family":"graphic","desc":"1950s classroom-film cartoon: flat atomic-age colour cels printed a few px off a thin, breaking, breathing warm-black ink line, dry-brush tooth in the fills, mottled cream paper, on twos.","palette":{"bg":"#F4EAD5","ink":"#2B2420","accent":"#E4613F","accent2":"#E8B43A","swatches":["#F4EAD5","#2B2420","#E4613F","#E8B43A","#3FA7A0","#7F9CC0","#A7AE5B","#F0B4A8"]},"fonts":{"display":"Alfa Slab One","body":"Jost","mono":"Oleo Script"},"avoid":["gradients inside shapes","neon or pure colours","dissolves","zooming the world for close-ups"],"confusable":["Hand-inked cel boil","1930s rubber-hose cartoon","Storybook gouache"],"motion":"Poses and cel jitter on twos, camera on ones; held bodies, moving hands; back-ease pop-ins; no dissolves."},{"key":"anime-cel","label":"Anime Modern","sub":"cel TV","family":"graphic","desc":"Modern TV-anime cel look: clean thin ink lines, colour flattened into two-to-three cel tones, bright saturated skies, soft bloom on highlights — crisp digital, no tape, no grain.","palette":{"bg":"#8EC5FF","ink":"#2B2B2B","accent":"#FF6B6B","accent2":"#FFE0C7","swatches":["#8EC5FF","#FFFFFF","#2B2B2B","#FFE0C7","#E8B4A0","#FF6B6B"]},"fonts":{"display":"Zen Maru Gothic","body":"M PLUS Rounded 1c","mono":"Bangers"},"avoid":["soft gradients on characters","thick boiling outlines (that is scifi-toon)"],"confusable":["80s cel anime (OVA on tape)","Sci-fi sitcom toon"],"motion":"Character acting on threes / twos, smear and impact frames, quick cuts; camera pans on ones."},{"key":"voxel-studio","label":"Voxel","sub":"kubus 3D","family":"3d","desc":"Matte toy-product calm: warm off-white seamless studio, soft shadows, one saturated orange accent against warm greys, no texture, no outlines.","palette":{"bg":"#F3F1ED","ink":"#040300","accent":"#F47A2D","accent2":"#904739","swatches":["#F3F1ED","#E2DCD7","#87837D","#040300","#F47A2D","#FF6623"]},"fonts":{"display":"Inter Tight","body":"JetBrains Mono","mono":"JetBrains Mono"},"avoid":["outlines or textures","more than one saturated hue","camera cuts"],"confusable":["Brick toy macro","Data physicalization"],"motion":"60 fps smooth; physical easing; phases of ~1 s each; loop back to the empty stage.","tech":"Bangun dunia dengan @remotion/three (React Three Fiber), sinkron ke useCurrentFrame(): tanah & objek dari bentuk dasar, objek berulang (rumput/padi/pohon) via InstancedMesh, cahaya matahari + bayangan lembut, kamera bergerak pelan (dolly/orbit) untuk memberi kedalaman."},{"key":"scifi-toon","label":"Kartun Sci-fi","sub":"komedi dewasa","family":"graphic","desc":"2010s adult TV cartoon: flat cel bands, uniform thick purple-black outlines that boil on twos, punchy flat colour — clean digital, no grain, no paper.","palette":{"bg":"#A1C9A7","ink":"#1B1422","accent":"#B04CFF","accent2":"#FF6AD5","swatches":["#A1C9A7","#798E73","#4C5349","#D1E4BF","#1B1422","#B04CFF","#FF6AD5","#FFE1FF"]},"fonts":{"display":"Bungee","body":"Baloo 2","mono":"VT323"},"avoid":["acid-green swirl portal + slime drips + wobbly bubble letters together","scaling line width with zoom"],"confusable":["Anime cel","Microgame frenzy","Hand-inked cel boil"],"motion":"Characters on twos, device swirl / camera / wipes on ones; reaction close-up after every absurd image; hard cuts or swirl wipes."},{"key":"watercolor-storybook","label":"Cat Air Dongeng","sub":"buku cerita","family":"paint","desc":"A hand-painted picture-book stage show: flat colour washes over paper stains and fibres, wobbly boiling outlines, warm edge vignette, chunky lettering.","palette":{"bg":"#F3EBDC","ink":"#2B2233","accent":"#E8AA38","accent2":"#D97757","swatches":["#F3EBDC","#2B2233","#D97757","#1F2550","#2F3C7A","#E27A92","#E8AA38","#6E9F58","#8EC3E6"]},"fonts":{"display":"Permanent Marker","body":"Shantell Sans"},"avoid":["labels repeating the lyric","pure black outlines"],"confusable":["Ink-and-wash cartoon","Watercolour","Crayon picture book"],"motion":"Linework boils at 12 fps; characters bounce on every beat with squash; one focal gag per shot."},{"key":"storybook-gouache","label":"Gouache Dongeng","sub":"buku cerita hangat","family":"paint","desc":"Cosy hand-painted gouache: terracotta and cream grade with lifted warm blacks, thin warm-brown ink lines, fine paper grain, sunbeam bloom.","palette":{"bg":"#F0DBB0","ink":"#3E2A20","accent":"#D2714E","accent2":"#F2C66E","swatches":["#F0DBB0","#FDEBCB","#DE9D61","#3E2A20","#B88B5D","#D2714E","#F2C66E","#7AA8C9"]},"fonts":{"display":"Fraunces","body":"Literata"},"avoid":["cool / neon colours","UI screenshots inside the world","busy text"],"confusable":["Watercolour","Impasto palette knife","Ink-and-wash cartoon"],"motion":"24 fps; hero props on twos; slow easeInOutSine arcs; snappy 3-frame reveals with overshoot."},{"key":"ink-wash-cartoon","label":"Kartun Tinta","sub":"sapuan tinta","family":"paint","desc":"Flat 2D cartoon painted in watercolour washes with a boiling tapered ink outline on warm paper: never pure black or white, wet edges, pigment grain, on twos.","palette":{"bg":"#F3EBDC","ink":"#2B2233","accent":"#D97757","accent2":"#E8AA38","swatches":["#F3EBDC","#2B2233","#FFF5E2","#D97757","#1F2550","#E27A92","#E8AA38","#3A9C98"]},"fonts":{"display":"Permanent Marker","body":"Shantell Sans"},"avoid":["3D rotation","pure black or white","captions repeating the voice"],"confusable":["Watercolour","Crayon picture book","Storybook gouache"],"motion":"Drawings boil at 12 fps; anticipation before takes; nothing ever perfectly still."},{"key":"clay-3d","label":"Clay 3D","sub":"plastisin","family":"3d","desc":"Matte plasticine: colours simplified into soft clay forms, warm muted grade, fingerprint-bumpy surface relief under a soft key light, stop-motion stepping on twos.","palette":{"bg":"#E6DED3","ink":"#5A4A3C","accent":"#E48E6D","accent2":"#F9F4EE","swatches":["#E6DED3","#EDE6DC","#E48E6D","#F9F4EE","#CEC5B7","#8FB3A0","#F2C46D"]},"fonts":{"display":"Fredoka","body":"Baloo 2"},"avoid":["glossy materials","smooth 60 fps motion"],"confusable":["Voxel clay studio","Soft 3D candy","Brick toy macro"],"motion":"On twos; squash and stretch; a slight wobble between drawings.","tech":"Bangun dunia dengan @remotion/three (React Three Fiber), sinkron ke useCurrentFrame(): tanah & objek dari bentuk dasar, objek berulang (rumput/padi/pohon) via InstancedMesh, cahaya matahari + bayangan lembut, kamera bergerak pelan (dolly/orbit) untuk memberi kedalaman."},{"key":"paper-diorama","label":"Diorama Kertas","sub":"kertas berlapis","family":"craft","desc":"Layered cut paper: flattened colour planes with pale torn rims, paper fibre in every layer, deep shadows between planes, one warm guide light.","palette":{"bg":"#182C4B","ink":"#2A1F15","accent":"#C95523","accent2":"#D6B65D","swatches":["#182C4B","#3C4E8C","#5E65A8","#2D4C36","#AEA54C","#C95523","#D6B65D","#F2E9E4"]},"fonts":{"display":"Fraunces","body":"Nunito"},"avoid":["hard black outlines","flat untextured fills","hard cuts between scenes"],"confusable":["Low-poly island","Storybook gouache"],"motion":"60 fps smooth; layer entrances far-first; in-world occluder transitions; the hero idles, never freezes."},{"key":"collage-cutout","label":"Kolase","sub":"guntingan majalah","family":"craft","desc":"Dada / editorial collage: pictures re-printed as aged mono halftone cut-outs on kraft, scissor-rough edges that boil at 10 fps, dust and grain, warm multiply vignette.","palette":{"bg":"#B89A72","ink":"#16130F","accent":"#D2261C","accent2":"#D6A945","swatches":["#B89A72","#D2261C","#16130F","#F4EFE4","#F2ECDF","#D6A945"]},"fonts":{"display":"Anton","body":"Noto Sans SC","mono":"Special Elite"},"avoid":["smooth 30 fps tweens","soft drop shadows","clean vector icons","perfectly straight placement"],"confusable":["Halftone dossier","Paper-cut diorama","Comic halftone"],"motion":"Picture stepped at 10–12 fps; resting pieces boil at 6 fps; slaps arrive in 3 steps from 1.38× with a dust puff."},{"key":"shadow-puppet","label":"Wayang Bayangan","sub":"siluet","family":"craft","desc":"Dyed-hide puppets on a backlit cotton screen: warm lamp light through the picture, highlights rolling off softly, a lamp hotspot with warm-brown falloff, cloth weave, bloom on the brightest holes.","palette":{"bg":"#F2E6D1","ink":"#1A100A","accent":"#B8211A","accent2":"#236E3A","swatches":["#F9F5E6","#EBD5A8","#FFC475","#B8211A","#D9541C","#DC9D1E","#236E3A","#22647E","#1A100A"]},"fonts":{"display":"Cormorant Garamond","body":"Cormorant Garamond","mono":"Ma Shan Zheng"},"avoid":["cold / blue night grades (night = fewer lamps)","grey vignette","morphing pieces"],"confusable":["Paper-cut lightbox","Rococo silhouette"],"motion":"Puppets and camera on ones with hand tremor; freeze poses on percussion hits; lamps dim / flare as transitions."},{"key":"comic-halftone","label":"Komik Halftone","sub":"pop art","family":"print","desc":"Pop-art print: punchy posterised colour, ink outlines, a real 45° dot screen grown into the midtones and a cyan misregistered plate ghost.","palette":{"bg":"#FFF4D6","ink":"#14110F","accent":"#E8322E","accent2":"#1F6FEB","swatches":["#14110F","#E8322E","#FFD400","#1F6FEB","#FFF4D6"]},"fonts":{"display":"Bangers","body":"Archivo Black"},"avoid":["soft gradients","thin line weights"],"confusable":["Comic-film arcade","Halftone dossier"],"motion":"On twos; every entrance pops with overshoot."},{"key":"manga-bw","label":"Manga Hitam Putih","sub":"komik Jepang","family":"print","desc":"Pure black-and-white manga page: tones turned into screentone dots, bold ink contours, white paper — no grey wash, no colour.","palette":{"bg":"#FFFDF5","ink":"#111111","accent":"#111111","accent2":null,"swatches":["#FFFDF5","#111111","#7A7A7A"]},"fonts":{"display":"Bangers","body":"Comic Neue"},"avoid":["realistic lighting","grey washes"],"confusable":["Comic halftone","Newsprint"],"motion":"Impact frames, holds, panel-to-panel camera."},{"key":"blueprint","label":"Blueprint","sub":"gambar teknik","family":"technical","desc":"Cyanotype engineering sheet: white line work on uneven Prussian-blue paper with coating streaks, faint fibre, a thin drawing border and one stamp-red accent kept.","palette":{"bg":"#1D3C77","ink":"#E7F0F9","accent":"#C23B2E","accent2":"#8CA8D1","swatches":["#142A57","#1D3C77","#214485","#8CA8D1","#E7F0F9","#C23B2E"]},"fonts":{"display":"Architects Daughter","body":"B612","mono":"B612 Mono"},"avoid":["a second non-blue colour beside the one stamp red","3D glow orbits (that is hologram-hud)"],"confusable":["Sci-fi hologram HUD","Cyanotype","Isometric drafting workbench"],"motion":"Draw-on in drafting order (centre lines → outlines → detail → dims); hard cuts on downbeats."},{"key":"math-slate","label":"Matematika Slate","sub":"rumus & grafik","family":"technical","desc":"Maths-video language: dark slate ground, every colour snapped to white and a few meaning-colours (blue, yellow, green, red), a faint glow on the strokes — no decoration.","palette":{"bg":"#1C1C1C","ink":"#FFFFFF","accent":"#58C4DD","accent2":"#FFFF00","swatches":["#1C1C1C","#FFFFFF","#58C4DD","#FFFF00","#83C167","#FC6255","#555555"]},"fonts":{"display":"STIX Two Text","body":"Inter","mono":"JetBrains Mono"},"avoid":["decorative effects","colour without meaning"],"confusable":["Chalkboard","Dark tech keynote"],"motion":"Smooth 1–1.5 s transforms; term-matching morphs; no cuts."},{"key":"stickhead-3d","label":"Stickhead Diorama 3D","sub":"dunia 3D + tokoh 2D","family":"3d","desc":"Hybrid 3D diorama: a stylized 3D world (toon-shaded low-poly terrain, plants, houses and props with soft daylight, gentle ambient occlusion and real depth) populated by flat 2D stickhead characters — a large round head in one flat colour, tiny or no facial features, thin dark stick limbs, and colourful flat clothing shapes with simple patterns (checks, stripes, batik) plus props like hats and tools. Characters are flat cut-outs standing upright inside the 3D scene and cast soft shadows.","palette":{"bg":"#87C6E8","ink":"#1F1F24","accent":"#E8A21A","accent2":"#3E8E41","swatches":["#87C6E8","#F4E7C8","#3E8E41","#8DC26F","#E8A21A","#B5562C","#6E7B8C","#1F1F24"]},"fonts":{"display":"Baloo 2","body":"Nunito"},"avoid":["flat 2D backgrounds (the world must be 3D with depth)","realistic human faces or anatomy","dark, gloomy grading","static, lifeless backgrounds"],"confusable":["Paper diorama","Stickman 2D","Low-poly island"],"motion":"World in real 3D (slow dolly or orbit, parallax depth); characters are flat billboards that always face the camera, limbs on twos with bouncy springs; the environment is never still — plants sway, clouds drift, birds and smoke move.","tech":"Bangun dunia dengan @remotion/three (React Three Fiber), sinkron ke useCurrentFrame(): tanah & objek dari bentuk dasar, objek berulang (rumput/padi/pohon) via InstancedMesh, cahaya matahari + bayangan lembut, kamera bergerak pelan (dolly/orbit) untuk memberi kedalaman. Karakter stickhead = komponen 2D (SVG digambar ke tekstur Canvas) di atas bidang billboard yang selalu menghadap kamera, kaki menapak tanah, bayangan lembut di bawahnya."},{"key":"lowpoly-island","label":"Low-poly Pulau","sub":"miniatur faset pastel","family":"3d","desc":"Flat-shaded pastel miniature: colours simplified into crisp faceted bands, gentle saturation, soft focus at the frame edges, light bloom.","palette":{"bg":"#EAF5F2","ink":"#23264A","accent":"#D9644A","accent2":"#FFC676","swatches":["#F3DFAB","#93C96C","#C99C6E","#38A5BC","#86E2D4","#D9644A","#4F7FB8","#FFC676"]},"fonts":{"display":"Josefin Sans","body":"Quicksand"},"avoid":["texture","grain","a visible horizon line"],"confusable":["Isometric infographic","Brick toy macro"],"motion":"Everything arrives with a bounce and a note; light (not texture) tells the time.","tech":"Bangun dunia dengan @remotion/three (React Three Fiber), sinkron ke useCurrentFrame(): tanah & objek dari bentuk dasar, objek berulang (rumput/padi/pohon) via InstancedMesh, cahaya matahari + bayangan lembut, kamera bergerak pelan (dolly/orbit) untuk memberi kedalaman."},{"key":"iso-diorama","label":"Diorama Isometrik","sub":"miniatur pastel","family":"3d","desc":"Soft pastel miniature world: lifted lavender shadows, gentle saturation, a lilac studio cast, light bloom on glowing windows and a faint isometric lattice — no hard blacks.","palette":{"bg":"#EEEAFC","ink":"#2C2960","accent":"#FF9E86","accent2":"#62F0F2","swatches":["#EEEAFC","#DAD3F7","#C4BAEF","#2C2960","#94DFBD","#8781D0","#8CC6FF","#FFC4AC","#FFE6A1"]},"fonts":{"display":"Unbounded","body":"Space Grotesk","mono":"JetBrains Mono"},"avoid":["perspective cameras or camera rotation","saturated primaries","hard black shadows"],"confusable":["Isometric infographic","Low-poly island","Isometric drafting workbench"],"motion":"Everything lands on a 120 bpm grid; spring pops (ζ ≈ 0.5); growth fronts sweep across x; camera only translates / zooms.","tech":"Bangun dunia dengan @remotion/three (React Three Fiber), sinkron ke useCurrentFrame(): tanah & objek dari bentuk dasar, objek berulang (rumput/padi/pohon) via InstancedMesh, cahaya matahari + bayangan lembut, kamera bergerak pelan (dolly/orbit) untuk memberi kedalaman."},{"key":"soft-3d-candy","label":"Soft 3D Candy","sub":"3D lembut manis","family":"3d","desc":"Pastel 3D-render ident: lifted rosy shadows, a lilac grade, candy highlights blooming pink, soft vignette and 9 % overlay grain.","palette":{"bg":"#F6E8F1","ink":"#2A1830","accent":"#FF5AA6","accent2":"#C6B9F3","swatches":["#F1E4EC","#F6E8F1","#EADCF2","#FF5AA6","#EBDCCD","#C6B9F3","#F4F3F6","#2A1830"]},"fonts":{"display":"Baloo 2","body":"DM Sans","mono":"Noto Sans SC"},"avoid":["hard shadows","saturated colour everywhere","30 fps “2D” timing"],"confusable":["Voxel clay studio","Claymation","Pastel isometric miniature"],"motion":"24 fps; long-tail expo-out moves; impacts on 120 bpm beats; physics-feel sink / jiggle; end on a clean held hero.","tech":"Bangun dunia dengan @remotion/three (React Three Fiber), sinkron ke useCurrentFrame(): tanah & objek dari bentuk dasar, objek berulang (rumput/padi/pohon) via InstancedMesh, cahaya matahari + bayangan lembut, kamera bergerak pelan (dolly/orbit) untuk memberi kedalaman."},{"key":"cinematic-3d","label":"Sinematik Senja","sub":"3D film keemasan","family":"3d","desc":"Film-grade golden hour: warm low-sun highlights against teal-lifted shadows, an S-curve, warm haze and bloom around the light, 2.39:1 bars and fine grain — reads as a film, not a viewport.","palette":{"bg":"#1B2233","ink":"#22252E","accent":"#E4572E","accent2":"#2F5D7C","swatches":["#1B2233","#F2A65A","#FFD8A8","#22252E","#2F5D7C","#FFF1D6","#E4572E"]},"fonts":{"display":"Playfair Display","body":"Inter"},"avoid":["flat ambient light","orbit-controls look","UI chrome on screen"],"confusable":["Time-lapse symphony","Live countdown split-screen"],"motion":"The camera always moves slowly; 3–6 s shots; crossfades or match cuts.","tech":"Bangun dunia dengan @remotion/three (React Three Fiber), sinkron ke useCurrentFrame(): tanah & objek dari bentuk dasar, objek berulang (rumput/padi/pohon) via InstancedMesh, cahaya matahari + bayangan lembut, kamera bergerak pelan (dolly/orbit) untuk memberi kedalaman."},{"key":"pixel-diorama","label":"Diorama Piksel","sub":"piksel di dunia 3D","family":"3d","desc":"Pixel art in a lit miniature world: 4 px pixels with ordered dither, a tilt-shift focus band, heavy warm bloom on practical lights, deep vignette.","palette":{"bg":"#050818","ink":"#1A1016","accent":"#FFAE55","accent2":"#8FA8E0","swatches":["#050818","#101D3E","#2C4262","#1A1016","#FF8C3A","#FFAE55","#FFF0C8","#C9503F"]},"fonts":{"display":"Cinzel","body":"Cormorant Garamond"},"avoid":["eye-level camera","pure black","film grain","naming any brand or game"],"confusable":["8-bit pixel","Tilt-shift miniature"],"motion":"Sprites step (6–10 fps walk cycles); camera, lights, particles and focus glide every frame.","tech":"Bangun dunia dengan @remotion/three (React Three Fiber), sinkron ke useCurrentFrame(): tanah & objek dari bentuk dasar, objek berulang (rumput/padi/pohon) via InstancedMesh, cahaya matahari + bayangan lembut, kamera bergerak pelan (dolly/orbit) untuk memberi kedalaman."},{"key":"watercolor","label":"Cat Air Lapangan","sub":"sketsa jurnal","family":"paint","desc":"Field-journal watercolour: translucent pigment washes that pool darker just inside every edge (tide line), dry-brush flying-white streaks, granulation in the cold-press tooth, gentle wobble; paper is the only white.","palette":{"bg":"#F1E9DA","ink":"#2B2520","accent":"#CF4F2C","accent2":"#3D85C6","swatches":["#CF4F2C","#F2CC8F","#81B29A","#3D85C6","#F1E9DA","#2B2520"]},"fonts":{"display":"Cormorant Garamond","body":"Cormorant Garamond","mono":"Caveat"},"avoid":["painting pure white (reserve the paper)","hard vector edges"],"confusable":["Ink-and-wash cartoon","Watercolour storybook theatre","Crayon picture book"],"motion":"Paint-in reveals structure first (trunk → branches → leaves)."},{"key":"risograph","label":"Risograph","sub":"cetak 3 tinta","family":"print","desc":"True three-plate riso: blue / yellow / fluorescent-pink spot inks separated from the frame, angled halftone screens, per-plate misregistration, ink grain, roller feed streaks and pinholes in the solids on warm paper. Overprints mix green, violet and orange.","palette":{"bg":"#F6F1E6","ink":"#0078BF","accent":"#FF48B0","accent2":"#FFE800","swatches":["#0078BF","#FFE800","#FF48B0","#F6F1E6","#373F86","#789972","#DC7D72"]},"fonts":{"display":"Bricolage Grotesque","body":"Jost"},"avoid":["per-frame registration jitter","pure white paper","outlines"],"confusable":["Halftone dossier","Comic halftone"],"motion":"Characters on twos, camera on ones; registration static within a shot; prints never fade."},{"key":"cel-boil","label":"Kartun Tinta Klasik","sub":"garis bergetar","family":"drawing","desc":"Frame-by-frame hand-inked cartoon: colour snapped to a four-colour box (ink, tomato, sunny yellow, cream), fills printed off the ink, every line re-drawn each exposure (boil), paper tooth re-offset per drawing.","palette":{"bg":"#F4E9D0","ink":"#1C1613","accent":"#E5402B","accent2":"#FFC425","swatches":["#1C1613","#E5402B","#FFC425","#F4E9D0","#FFF6E2","#D9573F"]},"fonts":{"display":"Long Cang","body":"Patrick Hand","mono":"Caveat"},"avoid":["smooth 24-fps interpolation","gradients","more than 4 colours","boiling holds so hard they jitter"],"confusable":["Mid-century cartoon","Sci-fi sitcom toon","Crayon picture book"],"motion":"Exposure schedule: 2s for acting, 1s for strikes and bursts, 3s for holds; smear frames on fast action; hits on a 120 bpm grid."},{"key":"urban-sketch","label":"Sketsa Kota","sub":"pena & cat air","family":"drawing","desc":"A sketchbook page drawn on location: pale transparent washes slipped a few px off a breaking sepia fineliner, pigment pooling at dried edges, granulation in cream cold-press, and the painting fraying before the page edge.","palette":{"bg":"#F5EEDE","ink":"#2B2520","accent":"#D9B26A","accent2":"#9FBCD6","swatches":["#F5EEDE","#2B2520","#C3C96F","#7FA04A","#9FBCD6","#D8C6A0","#5A5F82","#D9B26A"]},"fonts":{"display":"Caveat","body":"Caveat","mono":"Reenie Beanie"},"avoid":["painting edge to edge","line-free wet-in-wet (that is watercolor)","colour that pops on"],"confusable":["Watercolour","Pencil sketch","dufy-offset-wash"],"motion":"Page and ink never boil; figures boil at 12 fps; camera travels the page smoothly; colour blooms from a point."},{"key":"golden-age-comic","label":"Komik Klasik","sub":"titik CMYK","family":"print","desc":"Silver-age comic printing: colour separated into a CMYK dot rosette on aged yellow newsprint, heavy black brush contours, muddy-warm paper and slight misregistration.","palette":{"bg":"#EDE0BE","ink":"#1A1410","accent":"#E8322E","accent2":"#1F6FEB","swatches":["#1A1410","#E8322E","#FFD400","#1F6FEB","#EDE0BE"]},"fonts":{"display":"Bangers","body":"Comic Neue"},"avoid":["clean digital colour","copyrighted heroes"],"confusable":["Comic halftone","Comic-film arcade"],"motion":"Panel-to-panel camera; dots grow on push-ins; impact holds."},{"key":"stencil-graffiti","label":"Stensil Grafiti","sub":"cat semprot","family":"graphic","desc":"Street stencil: three to five flat spray layers (black, red, blue, yellow, off-white) with overspray specks, slightly rough cut edges, on a mottled concrete wall with mortar lines.","palette":{"bg":"#C9C2B6","ink":"#1C1C1C","accent":"#D93A2B","accent2":"#2E8BC0","swatches":["#1C1C1C","#D93A2B","#2E8BC0","#F2C230","#E9E4D8","#C9C2B6"]},"fonts":{"display":"Permanent Marker","body":"Anton"},"avoid":["smooth gradients","more than 5 layers"],"confusable":["Pop silkscreen","Game show flat"],"motion":"Layers spray on one by one with a hiss; paste-ups tear."},{"key":"papercut-red","label":"Kertas Gunting Merah","sub":"guntingan kertas","family":"craft","desc":"Window-flower paper cuts: the frame re-laid in indigo night paper layers, every saturated red re-cut as flat China-red paper on top, relief edges and soft paper shadows, hand-cut wobble, on twos.","palette":{"bg":"#1C2446","ink":"#D2201F","accent":"#B00F26","accent2":"#D9A93F","swatches":["#0F142A","#1F2A55","#29356E","#35457F","#7A88BA","#D2201F","#B00F26","#D9A93F","#F2E8D0"]},"fonts":{"display":"Fraunces","body":"Fraunces","mono":"Ma Shan Zheng"},"avoid":["red on red","outlines / strokes","gradients except backlight","dissolves","film grain"],"confusable":["Paper-cut lightbox","Paper-cut diorama"],"motion":"Figures on twos, camera / light on ones; hard poses with a one-step overshoot; transitions are paper actions (fold, peel, cut)."},{"key":"stained-glass","label":"Kaca Patri","sub":"jendela warna","family":"craft","desc":"A leaded window in a dark stone hall: simplified jewel-saturated colour pieces, thick lead cames around every shape over a bevelled quarry grid, streaky glass, bloom where light burns through, and a travelling band of sun.","palette":{"bg":"#0E0E0E","ink":"#1D1F23","accent":"#A8101C","accent2":"#1D3A9C","swatches":["#1D3A9C","#142A70","#A8101C","#DC9A22","#2F7F36","#632A63","#D2A288","#CFDAC6","#1D1F23"]},"fonts":{"display":"Cinzel","body":"IM Fell English","mono":"Uncial Antiqua"},"avoid":["Voronoi / kaleidoscope filters","religious imagery","red dusk over blue glass (mud)"],"confusable":["Floor mosaic","Illuminated manuscript"],"motion":"Figures step at 8 fps; light, camera and shafts on ones; glass never bends — it is lit. Transitions are light, cracks or darkness."},{"key":"ukiyoe","label":"Cetak Kayu Jepang","sub":"balok kayu klasik","family":"print","desc":"Edo woodblock print: flat colour blocks in Prussian blues, green and paper by value, a sumi key-line block, blocks slightly out of register, woodgrain and goma-zuri specks, beni red kept for seals, mist bands, double border on washi.","palette":{"bg":"#EEE2C6","ink":"#231F1C","accent":"#1D3A66","accent2":"#B8412F","swatches":["#231F1C","#13284A","#1D3A66","#4D6F98","#8AA152","#8DB0C6","#CF9F4A","#B8412F","#EEE2C6"]},"fonts":{"display":"Shippori Mincho","body":"Shippori Mincho","mono":"Yuji Syuku"},"avoid":["copying famous prints (no Great Wave)","ink-wash bleeding","anime cel shading","perspective grids"],"confusable":["Woodcut print","Ink wash (sumi-e)","Block-print textile"],"motion":"Prints are still: 1–2 small actions per view; figures on 8 fps, camera on ones; blocks print in with a baren sweep."},{"key":"toy-theatre","label":"Teater Kertas","sub":"panggung karton","family":"craft","desc":"A paper toy theatre: printed card flats with white scissor margins and hard card shadows, flickering candle footlights from below, a red-and-gilt proscenium frame.","palette":{"bg":"#2A1410","ink":"#2A1410","accent":"#7A1E1E","accent2":"#D9B25A","swatches":["#2A1410","#7A1E1E","#D9B25A","#FBF7EC","#FFC870"]},"fonts":{"display":"Abril Fatface","body":"IM Fell English"},"avoid":["smooth 3D shading","cold light"],"confusable":["Paper pop-up book","Shadow puppetry"],"motion":"Flats slide on rails, wobble slightly; curtain and trapdoor transitions."},{"key":"neon-noir","label":"Neon Noir","sub":"kota malam","family":"graphic","desc":"Night-city grade: crushed blacks, magenta/cyan split, threshold-gated bloom with magenta halation, chromatic fringe, rain-wet sheen and grain.","palette":{"bg":"#07060D","ink":"#F3E9FF","accent":"#FF2E97","accent2":"#21E6FF","swatches":["#07060D","#3A0D5C","#FF2E97","#21E6FF","#F3E9FF"]},"fonts":{"display":"Space Grotesk","body":"Inter"},"avoid":["daylight scenes","flat pastel subjects"],"confusable":["80s cel anime (OVA on tape)","Comic-film arcade"],"motion":null},{"key":"woodcut","label":"Cetak Kayu","sub":"ukiran hitam","family":"print","desc":"Black relief print on laid paper: carved line screen, ragged knife edge, wood-grain streaks and specks where ink did not take, a ragged block edge, and at most one mottled copper plate for the thing that burns.","palette":{"bg":"#EFE8D8","ink":"#111111","accent":"#C8502A","accent2":null,"swatches":["#111111","#EFE8D8","#C8502A","#D8C29C"]},"fonts":{"display":"IM Fell English SC","body":"IM Fell English"},"avoid":["grey fills (black is uncut wood)","photo-through-a-filter flatness","more than one colour plate"],"confusable":["Copperplate engraving","Newsprint"],"motion":"Characters on twos, camera on ones; pictures appear by being carved, coarse cuts first."},{"key":"tilt-shift","label":"Miniatur Tilt-shift","sub":"kota mainan","family":"3d","desc":"A real place seen as a tabletop model: only a thin horizontal strip sharp, everything above and below melting into blur, saturated freshly-painted colour, sunny warm highlights, light vignette.","palette":{"bg":"#4B4E53","ink":"#1E2A33","accent":"#C8673A","accent2":"#2F78C8","swatches":["#4B4E53","#6FA24A","#8FD14A","#C8673A","#2F78C8","#FFB000","#0F5E3C"]},"fonts":{"display":"Overpass","body":"Overpass","mono":"Overpass Mono"},"avoid":["street-level views","toy / clay shading","long dissolves"],"confusable":["Lit pixel diorama","Brick toy macro"],"motion":"World updates at 8–12 Hz (time-lapse stutter) while the camera glides on ones; drop to real time on one detail.","tech":"Bangun dunia dengan @remotion/three (React Three Fiber), sinkron ke useCurrentFrame(): tanah & objek dari bentuk dasar, objek berulang (rumput/padi/pohon) via InstancedMesh, cahaya matahari + bayangan lembut, kamera bergerak pelan (dolly/orbit) untuk memberi kedalaman."},{"key":"white-model","label":"Maket Putih","sub":"proyeksi cahaya","family":"3d","desc":"A plaster-white massing model in a dark room with data projected as light: everything turned to matte white / grey forms, only saturated colour survives as projected light, with bloom and a deep vignette.","palette":{"bg":"#080A0E","ink":"#F5F5F2","accent":"#FFA13D","accent2":"#2F98FF","swatches":["#080A0E","#17181A","#3B393F","#9F918B","#F3F3F1","#FFA13D","#2A46FF","#6FDCFF","#E2509A"]},"fonts":{"display":"Inter Tight","body":"Inter","mono":"IBM Plex Mono"},"avoid":["painting colour into the material","hairline scan lines (that is lidar)","fake shadows"],"confusable":["Ink-hatched clay","LiDAR survey","Glass product render"],"motion":"One continuous slow take; layers arrive as soft light gestures on the beat; house lights out = data starts.","tech":"Bangun dunia dengan @remotion/three (React Three Fiber), sinkron ke useCurrentFrame(): tanah & objek dari bentuk dasar, objek berulang (rumput/padi/pohon) via InstancedMesh, cahaya matahari + bayangan lembut, kamera bergerak pelan (dolly/orbit) untuk memberi kedalaman."},{"key":"paper-popup","label":"Buku Pop-up","sub":"kartu berdiri","family":"3d","desc":"Saturated cut-paper cards with thick off-white die-cut borders and a grey card edge, standing on a book page under a warm desk lamp (transparent motions get the sticker border).","palette":{"bg":"#EFE8DA","ink":"#3A2A24","accent":"#E8413A","accent2":"#FFCF3F","swatches":["#86C763","#7CC6EF","#58ADE3","#ECD49A","#FFFDF7","#B9AD9C","#3A2A24","#E8413A","#FFCF3F"]},"fonts":{"display":"Lilita One","body":"Fredoka","mono":"IM Fell English"},"avoid":["neon","black ink (use dark brown)","squishing paper like clay"],"confusable":["Sticker explainer","Paper-cut diorama","Toy theatre"],"motion":"On ones; paper moves stiffly; pop-ups rise back to front with back-ease; turns are flips between drawings, never rotateY.","tech":"Bangun dunia dengan @remotion/three (React Three Fiber), sinkron ke useCurrentFrame(): tanah & objek dari bentuk dasar, objek berulang (rumput/padi/pohon) via InstancedMesh, cahaya matahari + bayangan lembut, kamera bergerak pelan (dolly/orbit) untuk memberi kedalaman."},{"key":"brick-toy","label":"Mainan Balok","sub":"balok plastik makro","family":"3d","desc":"Stop-motion toy bricks shot with a macro lens: glossy saturated plastic, crisp highlights, shallow depth of field band, cool neutral grade, on twos.","palette":{"bg":"#CECDCB","ink":"#1B2A34","accent":"#C91A09","accent2":"#F2CD37","swatches":["#C91A09","#0055BF","#F2CD37","#237841","#F2F2EE","#1B2A34","#868078"]},"fonts":{"display":"Fredoka","body":"Fredoka"},"avoid":["brand names or minifig silhouettes","squash and stretch (bricks are rigid)","tungsten orange whites"],"confusable":["Tilt-shift miniature","Voxel clay studio"],"motion":"Characters/bricks on twos (12 fps); bricks snap in ~4 frames with a small overshoot.","tech":"Bangun dunia dengan @remotion/three (React Three Fiber), sinkron ke useCurrentFrame(): tanah & objek dari bentuk dasar, objek berulang (rumput/padi/pohon) via InstancedMesh, cahaya matahari + bayangan lembut, kamera bergerak pelan (dolly/orbit) untuk memberi kedalaman."},{"key":"ink-hatch-3d","label":"Clay Arsir","sub":"clay + garis pena","family":"3d","desc":"White clay world drawn with pen: ink contours and 45° hatching in the shade, warm paper greys, and only the saturated \"energy\" colours kept glowing.","palette":{"bg":"#EFEDE9","ink":"#1E1E1E","accent":"#7E2AE4","accent2":"#2A79EB","swatches":["#EFEDE9","#F4F2EE","#BEB3A2","#1E1E1E","#7E2AE4","#2A79EB","#F2741E","#2DFF71"]},"fonts":{"display":"Source Serif 4","body":"Source Serif 4","mono":"Caveat"},"avoid":["colouring the objects themselves","sans-serif UI"],"confusable":["Copperplate engraving","Pencil sketch"],"motion":"Pop-ups with small easeOutBack, staggered back-to-front; colour enters only as light.","tech":"Bangun dunia dengan @remotion/three (React Three Fiber), sinkron ke useCurrentFrame(): tanah & objek dari bentuk dasar, objek berulang (rumput/padi/pohon) via InstancedMesh, cahaya matahari + bayangan lembut, kamera bergerak pelan (dolly/orbit) untuk memberi kedalaman."},{"key":"liminal-vhs","label":"Liminal VHS","sub":"lorong kosong 90-an","family":"horror","desc":"1990s camcorder tape: sickly yellow-green grade, per-line time-base jitter, rolling tracking band, chroma bleed, tape snow and dropouts in a 4:3 pillarbox.","palette":{"bg":"#000000","ink":"#463711","accent":"#FF2A1A","accent2":"#D5BD66","swatches":["#000000","#463711","#69591D","#948130","#D5BD66","#C0B988","#FF2A1A"]},"fonts":{"display":"VT323","body":"IBM Plex Mono","mono":"Silkscreen"},"avoid":["scanlines / RGB mask (that is CRT, not tape)","monster jump scares","ruins — clean is the style","gore, blood or graphic violence (keep it monetization-safe: dread, not shock)"],"confusable":["80s cel anime (OVA on tape)","CRT terminal"],"motion":"One continuous handheld take; cuts only as tape events (tracking tear, REC off)."},{"key":"found-footage","label":"Rekaman VHS","sub":"found footage","family":"horror","desc":"A neutral home-video tape: soft analogue picture with lifted blacks, per-line time-base jitter, a rolling tracking band, chroma bleeding right, tape snow and dropouts, fine scanlines and a PLAY counter.","palette":{"bg":"#101010","ink":"#E6E6E6","accent":"#FF3355","accent2":"#33CCFF","swatches":["#101010","#3A3A3A","#E6E6E6","#FF3355","#33CCFF"]},"fonts":{"display":"VT323","body":"IBM Plex Mono"},"avoid":["unreadable noise","stacking with another grain","gore, blood or graphic violence (keep it monetization-safe: dread, not shock)"],"confusable":["Liminal camcorder (VHS)","90s DV camcorder","80s synthwave VHS"],"motion":"Jittery holds, abrupt cuts, typed text; tracking glitches on cuts."},{"key":"film-noir","label":"Film Noir","sub":"hitam putih kelam","family":"horror","desc":"High-contrast black-and-white cinema print: deep shadows, silver highlights, gate weave, scratches and dust, grain and 2.39:1 bars.","palette":{"bg":"#050505","ink":"#F2F2F2","accent":"#BFBFBF","accent2":null,"swatches":["#050505","#3A3A3A","#9A9A9A","#F2F2F2"]},"fonts":{"display":"Playfair Display","body":"Inter"},"avoid":["colour","clean digital stillness","gore, blood or graphic violence (keep it monetization-safe: dread, not shock)"],"confusable":["Time-lapse symphony","Constructivist montage"],"motion":null},{"key":"silhouette-stage","label":"Siluet Merah","sub":"bayangan & kabut","family":"horror","desc":"Black stage, red light: the frame mapped from black through deep red to hot pink-white, figures as backlit silhouettes in haze, a white follow spot and red bloom.","palette":{"bg":"#000000","ink":"#FFE3DA","accent":"#B3121C","accent2":"#FF5A4A","swatches":["#000000","#3A0408","#B3121C","#FF5A4A","#FFE3DA"]},"fonts":{"display":"Bodoni Moda","body":"Josefin Sans"},"avoid":["front-lit faces","many colours","gore, blood or graphic violence (keep it monetization-safe: dread, not shock)"],"confusable":["Neon noir","Shadow puppetry"],"motion":"Moves land on the beat; the follow spot drifts with the dancer; hard blackouts."},{"key":"charcoal-erasure","label":"Arang Kelam","sub":"gambar arang","family":"horror","desc":"Charcoal animation on toothy paper: rich smudged blacks, tone breaking on the paper grain, eraser-lift streaks and the ghost of earlier drawings, redrawn on twos.","palette":{"bg":"#EDE9E0","ink":"#151412","accent":"#4A6FA5","accent2":null,"swatches":["#151412","#55524D","#BDB8AE","#EDE9E0"]},"fonts":{"display":"Special Elite","body":"Cormorant Garamond"},"avoid":["clean vector lines","colour beyond one blue accent","gore, blood or graphic violence (keep it monetization-safe: dread, not shock)"],"confusable":["Pencil sketch","Crayon picture book"],"motion":"Redrawn on twos; erase-and-redraw transitions leave ghosts; fog bands drift at different speeds."},{"key":"moonlight-oil","label":"Lukisan Malam","sub":"cat minyak bulan","family":"horror","desc":"Nocturne in oil: the frame mapped into blue-violet, teal and a magenta rim light, short low-contrast brush strokes raised in the paint, canvas weave and a deep vignette.","palette":{"bg":"#0B0C1E","ink":"#0B0C1E","accent":"#C46AB0","accent2":"#3E7F86","swatches":["#0B0C1E","#32377A","#3E7F86","#C46AB0","#F2E6F0"]},"fonts":{"display":"Cormorant Garamond","body":"Lora"},"avoid":["daylight palettes","hard vector edges","gore, blood or graphic violence (keep it monetization-safe: dread, not shock)"],"confusable":["Impasto palette knife","Old-master oil glaze"],"motion":"Slow drift; light rims shimmer; no fast cuts."},{"key":"horror-stickhead-2d","label":"Stickhead Horor 2D","sub":"kartun kelam","family":"horror","desc":"Dark flat stickhead cartoon for horror stories: characters with large round flat heads, tiny simple features and thin stick limbs, clothes in muted desaturated colours; night scenes in deep blue-black with a single cold moonlight source, long stretched shadows, drifting fog layers, faint glowing eyes or lights in the darkness, eerie but simple flat vector shapes.","palette":{"bg":"#0E1220","ink":"#E8E6DF","accent":"#9FD3C7","accent2":"#B23A48","swatches":["#0E1220","#1C2335","#2E3A52","#5B6B8A","#9FD3C7","#E8E6DF","#B23A48"]},"fonts":{"display":"Creepster","body":"Nunito"},"avoid":["gore, blood or graphic violence (keep it monetization-safe: dread, not shock)","bright cheerful daylight","detailed realistic faces","more than one strong accent colour per scene"],"confusable":["Stickhead Berwarna","Film noir"],"motion":"Slow creeping camera pushes; fog layers drift in parallax; lights flicker irregularly; characters move on twos with hesitant, nervous timing; scares come from silence and slow reveals, never from gore."},{"key":"horror-diorama-3d","label":"Diorama Horor 3D","sub":"desa malam berkabut","family":"horror","desc":"Stylized 3D horror diorama: a toon-shaded low-poly village or house at night, cold moonlight from above, volumetric fog hugging the ground, a few warm flickering lanterns or windows as the only warm light, deep shadows, silhouetted trees, flat 2D stickhead or simple characters inside the 3D set.","palette":{"bg":"#0B1018","ink":"#D9D4C7","accent":"#F2A541","accent2":"#4F7CAC","swatches":["#0B1018","#18212E","#2A3A4F","#4F7CAC","#8FA3B8","#F2A541","#D9D4C7"]},"fonts":{"display":"Creepster","body":"Nunito"},"avoid":["gore, blood or graphic violence (keep it monetization-safe: dread, not shock)","flat 2D backgrounds (the world must be 3D with depth)","bright saturated daylight","realistic human anatomy"],"confusable":["Stickhead Diorama 3D","Cinematic golden hour"],"motion":"Slow dolly through fog; lantern and window light flickers; trees sway; mist rolls along the ground; occasional subtle camera shake on tense beats.","tech":"Bangun dunia dengan @remotion/three (React Three Fiber), sinkron ke useCurrentFrame(): tanah & objek dari bentuk dasar, objek berulang (rumput/padi/pohon) via InstancedMesh, cahaya matahari + bayangan lembut, kamera bergerak pelan (dolly/orbit) untuk memberi kedalaman. Kabut = lapisan bidang transparan yang bergeser pelan atau Fog Three.js; lentera = PointLight hangat yang intensitasnya berkedip deterministik dari frame."},{"key":"horror-folk-paper","label":"Horor Wayang Kertas","sub":"siluet cerita rakyat","family":"horror","desc":"Folk-horror shadow-puppet look: flat black cut-paper silhouettes with intricate perforated details layered in front of a glowing gradient sky (deep red, ember orange or sickly green), thin paper texture, soft lamp light behind the screen, traditional village shapes, trees and spirits as elegant silhouettes.","palette":{"bg":"#2A0A0A","ink":"#0A0605","accent":"#E0662B","accent2":"#8C1C13","swatches":["#0A0605","#2A0A0A","#5C1A10","#8C1C13","#E0662B","#F2C14E"]},"fonts":{"display":"Cinzel","body":"Cormorant Garamond"},"avoid":["gore, blood or graphic violence (keep it monetization-safe: dread, not shock)","naming or copying specific real folklore characters or religious figures","colour inside the silhouettes","modern objects"],"confusable":["Shadow puppetry","Silhouette stage"],"motion":"Puppets move on twos with hinged joints; lamp light behind breathes and flickers; layers slide in parallax; transitions by the light dimming to black."},{"key":"horror-creepy-cute","label":"Horor Lucu","sub":"seram tapi ramah anak","family":"horror","desc":"Creepy-cute spooky cartoon: soft rounded characters and friendly little ghosts, pastel purple-and-teal night palette, oversized moon, cosy haunted house, jack-o-lantern style glows, playful shadows; spooky mood that stays charming and kid-safe.","palette":{"bg":"#2B2147","ink":"#1A1428","accent":"#7FE0C2","accent2":"#F5A3C7","swatches":["#1A1428","#2B2147","#4B3C7A","#7FE0C2","#F5A3C7","#FFD166","#F2EDF7"]},"fonts":{"display":"Creepster","body":"Fredoka"},"avoid":["gore, blood or graphic violence (keep it monetization-safe: dread, not shock)","genuinely disturbing imagery","sharp aggressive shapes","realistic textures"],"confusable":["Horor Stickhead 2D","Soft 3D candy"],"motion":"Bouncy squash-and-stretch on twos; ghosts float in sine waves; candles flicker; gentle surprise pops instead of jump scares."}];
  const FAMILIES = [['all','Semua'],['3d','3D'],['horror','Horor'],['retro','Retro & Game'],['drawing','Gambar Tangan'],['graphic','Grafis & Kartun'],['paint','Lukisan & Dongeng'],['craft','Kerajinan'],['print','Komik & Cetak'],['technical','Teknik & Sains']];

  const VOICES = [
    {id:'Charon',g:'M',d:'informatif'},{id:'Kore',g:'F',d:'tegas'},{id:'Puck',g:'M',d:'ceria'},{id:'Zephyr',g:'F',d:'cerah'},
    {id:'Fenrir',g:'M',d:'bersemangat'},{id:'Leda',g:'F',d:'muda'},{id:'Orus',g:'M',d:'tegas'},{id:'Aoede',g:'F',d:'santai'},
    {id:'Callirrhoe',g:'F',d:'kalem'},{id:'Autonoe',g:'F',d:'cerah'},{id:'Enceladus',g:'M',d:'berbisik'},{id:'Iapetus',g:'M',d:'jernih'},
    {id:'Umbriel',g:'M',d:'kalem'},{id:'Algieba',g:'M',d:'halus'},{id:'Despina',g:'F',d:'halus'},{id:'Erinome',g:'F',d:'jernih'},
    {id:'Algenib',g:'M',d:'serak'},{id:'Rasalgethi',g:'M',d:'informatif'},{id:'Laomedeia',g:'F',d:'ceria'},{id:'Achernar',g:'F',d:'lembut'},
    {id:'Alnilam',g:'M',d:'tegas'},{id:'Schedar',g:'M',d:'datar'},{id:'Gacrux',g:'F',d:'dewasa'},{id:'Pulcherrima',g:'F',d:'lugas'},
    {id:'Achird',g:'M',d:'ramah'},{id:'Zubenelgenubi',g:'M',d:'santai'},{id:'Vindemiatrix',g:'F',d:'lembut'},{id:'Sadachbia',g:'M',d:'hidup'},
    {id:'Sadaltager',g:'M',d:'berwawasan'},{id:'Sulafat',g:'F',d:'hangat'}
  ];
  const TONES = [
    { label: 'Pencerita hangat', val: 'Narrate this warmly like a storyteller, at a steady relaxed pace' },
    { label: 'Penjelas edukasi', val: 'Explain this clearly like a friendly educational explainer, at a steady pace' },
    { label: 'Ceria & energik', val: 'Say this cheerfully and energetically, at a lively but clear pace' },
    { label: 'Dokumenter serius', val: 'Narrate this like a calm, serious documentary narrator, at a measured pace' },
    { label: 'Tenang & pelan', val: 'Read this calmly and slowly' },
    { label: 'Lucu & santai', val: 'Say this in a playful, casual tone with a light comedic touch' },
    { label: 'Horor mencekam', val: 'Narrate this like a chilling horror storyteller: low, slow and hushed, with tense pauses before key words, never shouting' },
  ];

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
  const pad2 = (n) => String(n).padStart(2, '0');
  const wordCount = (s) => String(s || '').trim().split(/\s+/).filter(Boolean).length;
  const fmtSec = (s) => { s = Math.round(s); return `${Math.floor(s / 60)}:${pad2(s % 60)}`; };

  function notify(msg) {
    const m = document.createElement('div');
    m.className = 'modal';
    m.innerHTML = '<div class="card p-6 max-w-sm w-full"><p class="text-sm text-gray-700 mb-4"></p><button class="btn-primary w-full py-2">OK</button></div>';
    m.querySelector('p').textContent = msg;
    const close = () => m.remove();
    m.querySelector('button').addEventListener('click', close);
    m.addEventListener('click', e => { if (e.target === m) close(); });
    document.body.appendChild(m);
  }

  // ---- State input ----
  const state = { lang: 'id', style: 'stickman', durSec: 60, ratio: '16:9', charMode: 'character' };
  let story = null; // { title, characterSheet, scenes:[{narration, visual, action, camera, text, img, audio:{blob,url,sec}}] }

  // ---- Gaya Saya: gaya custom dari gambar, disimpan di perangkat (localStorage) ----
  const CUSTOM_KEY = 'msb_custom_styles';
  FAMILIES.splice(1, 0, ['nusantara', 'Nusantara']);
  FAMILIES.push(['movement', 'Aliran Seni'], ['custom', 'Gaya Saya']);
  function loadCustomStyles() {
    try { return JSON.parse(localStorage.getItem(CUSTOM_KEY) || '[]'); } catch (e) { return []; }
  }
  function saveCustomStyles() {
    try { localStorage.setItem(CUSTOM_KEY, JSON.stringify(STYLES.filter(s => s.family === 'custom'))); return true; } catch (e) { return false; }
  }
  loadCustomStyles().forEach(s => STYLES.push(s));

  // ---- Katalog gaya tambahan: styles.json di CDN, cache di perangkat, 68 gaya bawaan tetap jadi cadangan ----
  const KATALOG_KEY = 'msb_katalog';
  const KATALOG_REPO = 'arulbarker/canvas-motionstoryboard';
  const KATALOG_FAMS = ['3d', 'horror', 'retro', 'drawing', 'graphic', 'paint', 'craft', 'print', 'technical', 'movement', 'nusantara'];
  const KHEX = /^#[0-9A-Fa-f]{6}$/;
  function cleanCatalogStyle(js) {
    if (!js || typeof js !== 'object') return null;
    const key = String(js.key || '');
    const p = js.palette || {};
    const sw = (Array.isArray(p.swatches) ? p.swatches : []).filter(c => KHEX.test(c)).slice(0, 8);
    if (!/^[a-z0-9-]{3,40}$/.test(key) || !KATALOG_FAMS.includes(js.family) || !js.label || !js.desc) return null;
    if (![p.bg, p.ink, p.accent].every(c => KHEX.test(c || '')) || sw.length < 3) return null;
    const font = (f) => /^[A-Za-z0-9 ]{2,60}$/.test(f || '') ? f : 'Inter';
    const list = (a, n) => (Array.isArray(a) ? a : []).map(String).filter(Boolean).slice(0, n);
    return { key, family: js.family, label: String(js.label).slice(0, 28), sub: String(js.sub || '').slice(0, 28), desc: String(js.desc).slice(0, 600),
      palette: { bg: p.bg, ink: p.ink, accent: p.accent, accent2: KHEX.test(p.accent2 || '') ? p.accent2 : null, swatches: sw },
      fonts: { display: font(js.fonts && js.fonts.display), body: font(js.fonts && (js.fonts.body || js.fonts.display)) },
      avoid: list(js.avoid, 5), confusable: list(js.confusable, 3), motion: js.motion ? String(js.motion).slice(0, 300) : null, katalog: true };
  }
  function sisipGaya(arr) {
    const at = STYLES.findIndex(s => s.family === 'custom');
    STYLES.splice(at < 0 ? STYLES.length : at, 0, ...arr);
  }
  function pasangKatalog(arr) {
    if (!Array.isArray(arr)) return 0;
    const taken = new Set(STYLES.filter(s => !s.katalog).map(s => s.key));
    const baru = [];
    arr.forEach(js => { const st = cleanCatalogStyle(js); if (st && !taken.has(st.key)) { taken.add(st.key); baru.push(st); } });
    if (!baru.length) return 0;
    const keys = new Set(baru.map(s => s.key));
    for (let i = STYLES.length - 1; i >= 0; i--) if (STYLES[i].katalog && keys.has(STYLES[i].key)) STYLES.splice(i, 1);
    sisipGaya(baru);
    return baru.length;
  }
  const isiKatalog = (js) => Array.isArray(js) ? js : (js && Array.isArray(js.styles) ? js.styles : null);
  try { pasangKatalog(isiKatalog(JSON.parse(localStorage.getItem(KATALOG_KEY) || 'null'))); } catch (e) {}
  async function muatKatalog() {
    const urls = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? ['styles.json'] : [];
    urls.push(`https://cdn.jsdelivr.net/gh/${KATALOG_REPO}@main/styles.json`, `https://fastly.jsdelivr.net/gh/${KATALOG_REPO}@main/styles.json`,
      `https://raw.githubusercontent.com/${KATALOG_REPO}/main/styles.json`);
    for (const u of urls) {
      try {
        const r = await fetch(u, { cache: 'no-cache' });
        if (!r.ok) continue;
        const arr = isiKatalog(await r.json());
        if (!arr || !pasangKatalog(arr)) continue;
        try { localStorage.setItem(KATALOG_KEY, JSON.stringify(arr)); } catch (e) {}
        renderStyles();
        return;
      } catch (e) {}
    }
  }
  // Salinan gaya katalog ikut disimpan di preset/seri, supaya tetap bisa dipakai walau katalog berubah atau gagal dimuat.
  const snapGaya = (key) => { const st = STYLES.find(s => s.key === key); return st && st.katalog ? JSON.parse(JSON.stringify(st)) : null; };
  function pastikanGaya(key, snap) {
    if (STYLES.some(s => s.key === key)) return true;
    const st = snap && snap.key === key ? cleanCatalogStyle(snap) : null;
    if (!st) return false;
    sisipGaya([st]);
    return true;
  }

  const styleOf = (key) => STYLES.find(s => s.key === key) || STYLES[0];
  let activeFamily = 'all', styleQuery = '', styleLimit = 60;
  function cocokCari(s, words) {
    const fam = (FAMILIES.find(f => f[0] === s.family) || [])[1] || '';
    const hay = (s.label + ' ' + s.sub + ' ' + s.key + ' ' + fam + ' ' + s.desc).toLowerCase();
    return words.every(w => hay.includes(w));
  }
  function renderStyles() {
    $('family-tabs').innerHTML = FAMILIES.map(([k, l]) => `<button type="button" class="tab${k === activeFamily ? ' selected' : ''}" data-fam="${k}">${l}</button>`).join('');
    const words = styleQuery.toLowerCase().split(/\s+/).filter(Boolean);
    const all = STYLES.filter(s => (activeFamily === 'all' || s.family === activeFamily) && (!words.length || cocokCari(s, words)));
    const list = all.slice(0, styleLimit);
    const pilihan = all.find(s => s.key === state.style);
    if (pilihan && !list.includes(pilihan)) list.unshift(pilihan);
    const sisa = all.length - list.length;
    const kosong = words.length ? `Tidak ada gaya yang cocok dengan "${esc(styleQuery)}". Coba kata lain.`
      : activeFamily === 'custom' ? 'Belum ada gaya sendiri. Klik "Gaya dari Gambar" lalu upload 1–3 contoh gambar yang gayanya kamu suka.'
      : 'Katalog gaya tambahan belum termuat. Periksa koneksi internet lalu muat ulang halaman.';
    $('style-grid').innerHTML = list.length ? list.map(s => `
      <button type="button" class="style-card relative${s.key === state.style ? ' selected' : ''}" data-style="${s.key}">
        <div class="swatches">${s.palette.swatches.slice(0, 6).map(c => `<span style="background:${c}"></span>`).join('')}</div>
        <b>${esc(s.label)}</b><small>${esc(s.sub)}</small>
        ${s.family === 'custom' ? `<span data-del-style="${s.key}" title="Hapus gaya ini" class="absolute top-1 right-1 w-6 h-6 rounded-full bg-white border text-red-500 text-xs flex items-center justify-center"><i class="fas fa-trash pointer-events-none"></i></span>` : ''}
      </button>`).join('') + (sisa > 0 ? `<button type="button" data-more class="col-span-2 btn-secondary text-xs py-2">Tampilkan ${Math.min(sisa, 60)} gaya lagi (${sisa} tersisa)</button>` : '')
      : `<p class="col-span-2 text-xs text-gray-400 p-2">${kosong}</p>`;
    $('style-count').textContent = `${STYLES.length} gaya`;
    const st = styleOf(state.style);
    $('style-detail').innerHTML = `<b class="text-gray-800">${esc(st.label)}</b> — ${esc(st.desc)}<br><span class="text-red-600">Dihindari:</span> ${esc(st.avoid.join(', '))}<br><span class="text-gray-500">Font: ${esc(st.fonts.display || '-')} / ${esc(st.fonts.body || '-')}</span>`;
  }
  $('family-tabs').addEventListener('click', (e) => { const b = e.target.closest('[data-fam]'); if (!b) return; activeFamily = b.dataset.fam; styleLimit = 60; renderStyles(); });
  $('style-search').addEventListener('input', (e) => { styleQuery = e.target.value.trim(); if (styleQuery) activeFamily = 'all'; styleLimit = 60; renderStyles(); });
  $('style-grid').addEventListener('click', (e) => {
    if (e.target.closest('[data-more]')) { styleLimit += 60; renderStyles(); return; }
    const del = e.target.closest('[data-del-style]');
    if (del) {
      e.stopPropagation();
      const key = del.dataset.delStyle;
      if (story && story.style === key) { notify('Gaya ini sedang dipakai naskah yang terbuka. Pilih gaya lain dulu sebelum menghapusnya.'); return; }
      const i = STYLES.findIndex(s => s.key === key);
      if (i >= 0) STYLES.splice(i, 1);
      saveCustomStyles();
      if (state.style === key) state.style = STYLES[0].key;
      renderStyles();
      return;
    }
    const b = e.target.closest('[data-style]'); if (!b || restyling) return;
    state.style = b.dataset.style; renderStyles();
    if (story && story.style !== state.style && !suppressApply) restyleStory(state.style);
  });
  renderStyles();
  muatKatalog();
  $('voice').innerHTML = VOICES.map(v => `<option value="${v.id}">${v.id} — ${v.g === 'F' ? 'Wanita' : 'Pria'}, ${v.d}</option>`).join('');
  $('tone').innerHTML = TONES.map((t, i) => `<option value="${i}">${esc(t.label)}</option>`).join('');

  function bindChips(gridId, onPick) {
    $(gridId).addEventListener('click', (e) => {
      const b = e.target.closest('[data-val]'); if (!b) return;
      $(gridId).querySelectorAll('.chip').forEach(x => x.classList.remove('selected'));
      b.classList.add('selected');
      onPick(b.dataset.val);
      renderPlan();
    });
  }
  bindChips('lang-grid', v => state.lang = v);
  bindChips('ratio-grid', v => state.ratio = v);
  bindChips('charmode-grid', v => {
    state.charMode = v;
    $('charmode-hint').textContent = v === 'none'
      ? 'Tanpa tokoh: objek, ikon, diagram & teks dengan narator tak berwujud. Cocok untuk infografis & fakta.'
      : 'Tokoh tetap muncul di semua scene.';
    if (story && story.charMode !== v) $('charmode-hint').textContent += ' Berlaku saat klik Buat Naskah berikutnya.';
  });
  const isNoChar = () => story && story.charMode === 'none';

  // ---- Mode Lanjutan: pilihan spesifik user → aturan WAJIB di naskah, gambar & BRIEF. Kosong = AI pilih. ----
  const ADV_OPTS = {
    location: [['', 'AI pilih'], ['rice fields', 'Sawah'], ['a rural village', 'Desa'], ['a busy city street', 'Kota'], ['a traditional market', 'Pasar'], ['a school', 'Sekolah'], ['inside a home', 'Rumah'], ['a beach', 'Pantai'], ['a forest', 'Hutan'], ['an office', 'Kantor'], ['__custom__', 'Custom']],
    culture: [['', 'AI pilih'], ['Indonesian (local clothing, houses, signage-free details)', 'Indonesia'], ['Malaysian', 'Malaysia'], ['neutral / global', 'Global']],
    time: [['', 'AI pilih'], ['morning', 'Pagi'], ['midday', 'Siang'], ['golden-hour dusk', 'Senja'], ['night', 'Malam']],
    weather: [['', 'AI pilih'], ['clear sunny', 'Cerah'], ['overcast', 'Mendung'], ['light rain', 'Hujan']],
    camStyle: [['', 'AI pilih'], ['calm and mostly static, slow gentle moves', 'Statis tenang'], ['dynamic: pans, push-ins and energetic moves', 'Dinamis'], ['cinematic: slow dolly and parallax reveals', 'Sinematik']],
    camAngle: [['', 'AI pilih'], ['eye level', 'Sejajar mata'], ['three-quarter high angle looking down', '¾ dari atas'], ['side view', 'Samping']],
  };
  const OUTFITS = [['', 'AI pilih'], ['sarong with a conical bamboo hat', 'Sarung & caping'], ['batik shirt', 'Batik'], ['kebaya', 'Kebaya'], ['koko shirt and peci cap', 'Koko & peci'], ['hijab and long dress', 'Hijab & gamis'], ['school uniform', 'Seragam sekolah'], ['t-shirt and shorts', 'Kaos & celana pendek'], ['office shirt and trousers', 'Kemeja kerja'], ['formal suit', 'Jas formal'], ['__custom__', 'Custom']];
  const AMBIENT_TEXT = {
    calm: '1–2 subtle background motions (e.g. leaves sway, clouds drift)',
    medium: '2–3 gentle background motions (e.g. plants sway in wind, clouds drift, a bird flies past)',
    lively: '4 or more lively background motions (e.g. crowds or animals moving, smoke, flags, water sparkle, birds, swaying plants)'
  };
  const adv = { mode: 'quick', ambient: 'medium', count: '', chars: [], assets: [], location: '', locationCustom: '', culture: '', time: '', weather: '', camStyle: '', camAngle: '', palMode: 'style', textMode: 'title' };
  ['location', 'culture', 'time', 'weather', 'camStyle', 'camAngle'].forEach(k => {
    const el = document.querySelector(`[data-adv="${k}"]`);
    el.innerHTML = ADV_OPTS[k].map(([v, l], i) => `<button type="button" class="chip${i === 0 ? ' selected' : ''}" data-val="${esc(v)}">${esc(l)}</button>`).join('');
  });
  document.querySelectorAll('[data-adv]').forEach(grid => grid.addEventListener('click', (e) => {
    const b = e.target.closest('[data-val]'); if (!b) return;
    grid.querySelectorAll('.chip').forEach(x => x.classList.remove('selected'));
    b.classList.add('selected');
    const k = grid.dataset.adv;
    adv[k] = b.dataset.val;
    if (k === 'location') $('adv-location-custom').classList.toggle('hidden', adv.location !== '__custom__');
    if (k === 'palMode') $('adv-palette').classList.toggle('hidden', adv.palMode !== 'custom');
    if (k === 'count') renderAdvChars();
    scheduleApply();
  }));
  $('adv-location-custom').addEventListener('input', (e) => { adv.locationCustom = e.target.value.trim(); });
  bindChips('mode-grid', v => {
    adv.mode = v;
    $('adv-panel').classList.toggle('hidden', v !== 'adv');
    $('mode-hint').textContent = v === 'adv' ? 'Isian yang dipilih jadi aturan wajib. Yang "AI pilih" dibiarkan bebas.' : 'AI memilih detail sendiri dari ide & gaya.';
    scheduleApply();
  });
  // Input teks/warna/pilihan di panel: terapkan setelah selesai diubah (event change), bukan tiap ketikan.
  $('adv-panel').addEventListener('change', (e) => { if (e.target.id !== 'adv-asset-input') scheduleApply(); });

  // Aset wajib: daftar bebas yang diketik user (tombol + / Enter), maks 8.
  function renderAssets() {
    $('adv-assets').innerHTML = adv.assets.map((a, i) => `<span class="inline-flex items-center gap-1 bg-violet-50 border border-violet-200 text-violet-800 rounded-full px-3 py-1 text-xs">${esc(a)}<button type="button" data-del-asset="${i}" title="Hapus aset" aria-label="Hapus aset" class="ml-1 text-violet-400 hover:text-red-500"><i class="fas fa-xmark pointer-events-none"></i></button></span>`).join('');
  }
  function addAsset() {
    const v = $('adv-asset-input').value.trim();
    if (!v) return;
    if (adv.assets.length >= 8) { notify('Maksimal 8 aset wajib.'); return; }
    if (!adv.assets.some(a => a.toLowerCase() === v.toLowerCase())) adv.assets.push(v);
    $('adv-asset-input').value = '';
    renderAssets(); scheduleApply();
  }
  $('adv-asset-add').addEventListener('click', addAsset);
  $('adv-asset-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); addAsset(); } });
  $('adv-assets').addEventListener('click', (e) => {
    const b = e.target.closest('[data-del-asset]'); if (!b) return;
    adv.assets.splice(+b.dataset.delAsset, 1); renderAssets(); scheduleApply();
  });

  // Pengaturan berubah setelah naskah ada → sesuaikan visual (narasi & suara tetap), dikumpulkan 1,5 dtk supaya klik beruntun = 1 panggilan AI.
  let applyTimer = null;
  function scheduleApply() {
    if (!story || suppressApply) return;
    clearTimeout(applyTimer);
    applyTimer = setTimeout(() => {
      const snap = advSnapshot();
      if (JSON.stringify(snap) === JSON.stringify(story.adv)) return;
      if (restyling) { scheduleApply(); return; }
      restyleStory(story.style, snap);
    }, 1500);
  }
  function renderAdvChars() {
    const n = parseInt(adv.count || '0', 10);
    while (adv.chars.length < n) adv.chars.push({ role: '', outfit: '', outfitCustom: '', setColor: false, head: '#F4E7C8', cloth: '#E8A21A', acc: '' });
    $('adv-chars').innerHTML = Array.from({ length: n }, (_, i) => {
      const c = adv.chars[i];
      return `<div class="border border-gray-100 rounded-lg p-3 space-y-2" data-ci="${i}">
        <p class="text-xs font-bold text-violet-700">Tokoh ${i + 1}</p>
        <input class="field text-sm" data-cf="role" value="${esc(c.role)}" placeholder="Peran, mis. petani tua yang ramah">
        <select class="field text-sm" data-cf="outfit">${OUTFITS.map(([v, l]) => `<option value="${esc(v)}"${c.outfit === v ? ' selected' : ''}>Pakaian: ${esc(l)}</option>`).join('')}</select>
        <input class="field text-sm${c.outfit === '__custom__' ? '' : ' hidden'}" data-cf="outfitCustom" value="${esc(c.outfitCustom)}" placeholder="Tulis pakaian sendiri">
        <label class="flex items-center gap-2 text-xs text-gray-600"><input type="checkbox" data-cf="setColor"${c.setColor ? ' checked' : ''}>Atur warna sendiri</label>
        <div class="grid grid-cols-2 gap-2 text-xs text-gray-500${c.setColor ? '' : ' hidden'}" data-colors>
          <label>Kepala/kulit<input type="color" data-cf="head" value="${c.head}" class="w-full h-8 rounded"></label>
          <label>Baju<input type="color" data-cf="cloth" value="${c.cloth}" class="w-full h-8 rounded"></label>
        </div>
        <input class="field text-sm" data-cf="acc" value="${esc(c.acc)}" placeholder="Aksesori/properti, mis. semprotan hama di punggung">
      </div>`;
    }).join('');
  }
  $('adv-chars').addEventListener('input', (e) => {
    const f = e.target.dataset.cf; if (!f) return;
    const box = e.target.closest('[data-ci]'); const c = adv.chars[+box.dataset.ci];
    c[f] = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    if (f === 'outfit') box.querySelector('[data-cf="outfitCustom"]').classList.toggle('hidden', c.outfit !== '__custom__');
    if (f === 'setColor') box.querySelector('[data-colors]').classList.toggle('hidden', !c.setColor);
  });

  // Salinan pilihan saat ini (dibekukan ke story saat Buat Naskah). Mode Cepat = hanya ambient.
  function advSnapshot() {
    const on = adv.mode === 'adv';
    const n = on ? parseInt(adv.count || '0', 10) : 0;
    return {
      mode: adv.mode, ambient: adv.ambient,
      chars: adv.chars.slice(0, n).map(c => Object.assign({}, c)),
      assets: on ? adv.assets.slice() : [],
      location: on ? (adv.location === '__custom__' ? adv.locationCustom : adv.location) : '',
      culture: on ? adv.culture : '', time: on ? adv.time : '', weather: on ? adv.weather : '',
      camStyle: on ? adv.camStyle : '', camAngle: on ? adv.camAngle : '',
      palette: on && adv.palMode === 'custom' ? [$('adv-c1').value, $('adv-c2').value, $('adv-c3').value] : null,
      textMode: on ? adv.textMode : 'title'
    };
  }
  // Gaya efektif: palet diganti warna sendiri bila diatur.
  function effStyle(key, a) {
    const st = styleOf(key);
    if (!a || !a.palette) return st;
    const [bg, main, acc] = a.palette;
    return Object.assign({}, st, { palette: { bg, ink: st.palette.ink, accent: main, accent2: acc, swatches: [bg, main, acc, st.palette.ink] }, customPalette: true });
  }
  function advSettingLine(a) {
    if (!a) return '';
    const parts = [];
    if (a.location) parts.push('LOCATION: ' + a.location);
    if (a.culture) parts.push('CULTURAL FLAVOUR: ' + a.culture);
    if (a.time) parts.push('TIME OF DAY: ' + a.time);
    if (a.weather) parts.push('WEATHER: ' + a.weather);
    if (a.camAngle) parts.push('CAMERA ANGLE: ' + a.camAngle);
    return parts.length ? 'SETTING (MANDATORY, every scene): ' + parts.join('; ') + '.' : '';
  }
  function advCharLine(a) {
    if (!a || !a.chars || !a.chars.length) return '';
    return `CHARACTERS (MANDATORY — exactly ${a.chars.length}, no more, no fewer): ` + a.chars.map((c, i) => {
      const outfit = c.outfit === '__custom__' ? c.outfitCustom : c.outfit;
      const bits = [c.role ? 'role: ' + c.role : 'role: your choice'];
      if (outfit) bits.push('outfit: ' + outfit);
      if (c.setColor) bits.push(`head/skin colour ${c.head}`, `main clothing colour ${c.cloth}`);
      if (c.acc) bits.push('accessories/props: ' + c.acc);
      return `Character ${i + 1} — ${bits.join(', ')}`;
    }).join('; ') + '. Write the character sheet from exactly these.';
  }
  function advAssetLine(a, noChar) {
    if (!a || !a.assets || !a.assets.length) return '';
    return `MANDATORY ASSETS (user-defined; must be drawn in the ${noChar ? 'asset sheet' : 'character sheet as key props'} and appear in every scene where the narration relates to them): ${a.assets.join('; ')}.`;
  }
  bindChips('dur-grid', v => {
    const custom = v === 'custom';
    $('dur-custom').classList.toggle('hidden', !custom);
    if (!custom) state.durSec = parseInt(v, 10);
    else readCustomDur();
  });
  function readCustomDur() {
    const m = parseFloat($('dur-custom').value);
    state.durSec = (m > 0) ? Math.round(Math.min(10, m) * 60) : 60;
  }
  $('dur-custom').addEventListener('input', () => { readCustomDur(); renderPlan(); });

  // Jumlah scene ditentukan AI per momen cerita, dibatasi min–maks (maks 30 gambar). Patokan durasi = total kata, bukan per scene.
  const MAX_SCENES = 30;
  const DUR_OK = { lo: 0.8, hi: 1.25 };
  function plan() {
    const sec = state.durSec;
    const maxScenes = Math.min(MAX_SCENES, Math.max(4, Math.round(sec / 6.5)));
    const minScenes = Math.min(maxScenes - 1, Math.max(3, Math.round(sec / 12)));
    return { minScenes, maxScenes, totalWords: Math.round(sec * WORDS_PER_SEC) };
  }
  function renderPlan() {
    const p = plan();
    $('plan-info').innerHTML = `<i class="fas fa-info-circle mr-1"></i>Target ±${fmtSec(state.durSec)} (boleh lebih/kurang sedikit) · narasi ±<b>${p.totalWords} kata</b> · AI membagi jadi <b>${p.minScenes}–${p.maxScenes} scene</b> mengikuti momen cerita.`;
  }
  renderPlan();

  // ---- Gemini helpers ----
  const apiUrl = (model) => `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
  async function callGemini(model, payload, retries = 3) {
    let delay = 1500;
    for (let i = 0; i <= retries; i++) {
      const res = await fetch(apiUrl(model), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (res.ok) return res.json();
      if ((res.status === 429 || res.status >= 500) && i < retries) { await new Promise(r => setTimeout(r, delay)); delay *= 2; continue; }
      const e = await res.json().catch(() => ({}));
      throw new Error(`API ${res.status}: ${(e.error && e.error.message) || 'error'}`);
    }
  }

  function styleBlock(st) {
    const p = st.palette;
    return `ART STYLE — ${st.label}: ${st.desc}
COLOUR PALETTE (use ONLY these colours): background ${p.bg}, linework/ink ${p.ink}, accent ${p.accent}${p.accent2 ? ', second accent ' + p.accent2 : ''}; full palette ${p.swatches.join(', ')}.
AVOID: ${st.avoid.join('; ')}.
Must NOT drift into these similar styles: ${st.confusable.join(', ')}.`;
  }

  function scriptPrompt() {
    const p = plan();
    const a = advSnapshot();
    const st = effStyle(state.style, a);
    const charRule = state.charMode === 'none' ? '' : advCharLine(a);
    const sr = state.series;
    const seriesBlock = sr ? `
SERIES CONTEXT (MOST IMPORTANT): this is EPISODE ${sr.episodes.length + 1} of the series "${sr.name}". Story so far:
${sr.episodes.map(e => `- Episode ${e.n} "${e.title}": ${e.summary}`).join('\n')}
Continue DIRECTLY from where the last episode ended. At most one short recap line in scene 1, then move the story forward. Never repeat earlier events; keep continuity of characters, places, objects and open mysteries. The user's topic below is the direction for THIS episode.
Copy this ${state.charMode === 'none' ? 'asset' : 'character'} sheet VERBATIM into "characterSheet" (same characters, same colours — do not invent new main characters): ${sr.characterSheet || '(none saved — keep the same characters as the summaries describe)'}
` : '';
    return `You are a scriptwriter and storyboard artist for short motion-graphic videos.${seriesBlock}
Write ONE continuous narrated video in ${LANG_NAME[state.lang]} about the user's topic, split into ${p.minScenes}–${p.maxScenes} scenes. Choose the number yourself: ONE scene per natural story beat or visual moment (a new idea, place, action or reveal) — not equal slices of time.
VISUAL STYLE (all scenes):
${styleBlock(st)}
Design every scene so it is natural for this style (e.g. a whiteboard style means things being drawn on a board; a pixel style means a side-view game world).
${advSettingLine(a)}${a.camStyle ? '\nCAMERA STYLE for the whole video: ' + a.camStyle + '.' : ''}${charRule ? '\n' + charRule : ''}${advAssetLine(a, state.charMode === 'none') ? '\n' + advAssetLine(a, state.charMode === 'none') : ''}

${state.charMode === 'none'
  ? `NO RECURRING CHARACTER: this video has NO main character and NO on-screen presenter; the narrator is unseen. In the "characterSheet" field write an ASSET SHEET instead: 3–6 key recurring objects, icons or diagram elements of this topic, each with its shape and exact hex colours from the palette. Scenes are built from these assets, environments, diagrams and the topic's own subjects (e.g. the animal or machine being explained) — never add a presenter, mascot or narrator figure.`
  : `CHARACTER SHEET FIRST: invent ONE fixed description of the main character(s) in this visual style: body shape and proportions, distinctive features, outfit, and an exact hex colour for EVERY part — skin, hair, each clothing item, shoes and props (prefer palette colours). This sheet is reused word-for-word in every image and by the animator, so be concrete. Never name or imitate a real brand, game or franchise character.`}

PER SCENE fields:
- "narration": spoken narrator text in ${LANG_NAME[state.lang]}. LENGTH: the WHOLE video's narration totals about ${p.totalWords} words (acceptable ${Math.round(p.totalWords * 0.85)}–${Math.round(p.totalWords * 1.1)}; spoken at ~${WORDS_PER_SEC} words/sec ≈ ${fmtSec(state.durSec)}). Distribute words by what each beat needs: a quick beat can be 8–15 words, an explaining beat up to 35 words — never more than 35 words in one scene. Complete sentences only. Scenes flow as ONE continuous narration: scene 1 opens with a strong hook (no greeting), later scenes continue without restarting, the last scene closes with a memorable takeaway.
- "visual": English description of the frame composition for an image generator (what is in the frame, background, props). It MUST show every concrete thing the narration of this scene mentions. Do NOT repeat the character/asset sheet here.
- "action": English, what moves during the scene, written for an animator as ordered beats: "First …, then …, finally …". Beats must not contradict the camera move.
- "camera": English, simple camera move (static, slow zoom in, pan left, etc.).
- "ambient": English, what moves in the BACKGROUND/environment so the world never looks frozen: ${AMBIENT_TEXT[a.ambient] || AMBIENT_TEXT.medium}. Must fit the location, time and weather, and never steal focus from the main action.
- "text": ${a.textMode === 'none' ? 'ALWAYS an empty string (this video has no on-screen text).' : `short on-screen text/label in ${LANG_NAME[state.lang]} (max 6 words) or empty string.`}

Respond ONLY with JSON: {"title": "...", "characterSheet": "...", "scenes": [{"narration":"","visual":"","action":"","camera":"","ambient":"","text":""}]}`;
  }

  async function generateScript() {
    const series = state.series || null;
    const topic = $('topic').value.trim() || (series ? 'Continue the story naturally from where the last episode ended.' : '');
    if (!topic) { notify('Tulis dulu ide / topik videonya.'); return; }
    const btn = $('script-btn'); const orig = btn.innerHTML;
    btn.disabled = true; btn.innerHTML = '<span class="loader mr-2"></span>Menulis naskah...';
    try {
      const sceneSchema = { type: 'OBJECT', properties: { narration: { type: 'STRING' }, visual: { type: 'STRING' }, action: { type: 'STRING' }, camera: { type: 'STRING' }, ambient: { type: 'STRING' }, text: { type: 'STRING' } }, required: ['narration', 'visual', 'action', 'camera', 'ambient', 'text'] };
      const advNow = advSnapshot();
      const result = await callGemini(TEXT_MODEL, {
        contents: [{ parts: [{ text: `Topic: ${topic}` }] }],
        systemInstruction: { parts: [{ text: scriptPrompt() }] },
        generationConfig: { responseMimeType: 'application/json', responseSchema: { type: 'OBJECT', properties: { title: { type: 'STRING' }, characterSheet: { type: 'STRING' }, scenes: { type: 'ARRAY', items: sceneSchema } }, required: ['title', 'characterSheet', 'scenes'] } }
      });
      let raw = result?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      raw = raw.replace(/```json|```/g, '').trim();
      const js = JSON.parse(raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1));
      if (!Array.isArray(js.scenes) || !js.scenes.length) throw new Error('AI mengirim naskah kosong.');
      freeStory();
      story = { title: js.title || topic, characterSheet: js.characterSheet || '', style: state.style, ratio: state.ratio, lang: state.lang,
        targetSec: state.durSec, charMode: state.charMode, voice: $('voice').value, tone: TONES[$('tone').value].val, toneIdx: $('tone').value, fullUrl: null, charImg: null, adv: advNow,
        scenes: js.scenes.slice(0, MAX_SCENES).map(s => Object.assign({ img: null, audio: null, ambient: '' }, s, advNow.textMode === 'none' ? { text: '' } : {})) };
      if (series) {
        story.seriesId = series.id; story.episode = series.episodes.length + 1;
        story.characterSheet = series.characterSheet || story.characterSheet;
        story.charImg = series.charImg || null;
        state.series = null;
        $('series-banner').innerHTML = '<b>Episode ' + story.episode + ' dari seri "' + esc(series.name) + '"</b> — tokoh & lembar karakter diambil dari seri. Klik <b>Simpan ke Seri</b> setelah selesai.';
      }
      renderStory();
    } catch (err) {
      console.error(err);
      notify('Gagal membuat naskah. Cek koneksi lalu coba lagi.\n(' + err.message + ')');
    } finally { btn.disabled = false; btn.innerHTML = orig; }
  }
  $('script-btn').addEventListener('click', generateScript);

  // ---- Gaya dari Gambar: Gemini membaca contoh gambar → lembar gaya (format sama dgn gaya bawaan). Gambar tidak dikirim ke generator scene.
  function shrinkImage(file, maxDim = 1024) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const im = new Image();
      im.onload = () => {
        const r = Math.min(1, maxDim / Math.max(im.naturalWidth, im.naturalHeight));
        const cv = document.createElement('canvas');
        cv.width = Math.round(im.naturalWidth * r); cv.height = Math.round(im.naturalHeight * r);
        cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
        URL.revokeObjectURL(url);
        resolve(cv.toDataURL('image/jpeg', 0.88).split(',')[1]);
      };
      im.onerror = () => { URL.revokeObjectURL(url); reject(new Error('File tidak bisa dibaca sebagai gambar.')); };
      im.src = url;
    });
  }
  const HEX = /^#[0-9A-Fa-f]{6}$/;
  const STYLE_FAMILIES = ['retro', 'drawing', 'graphic', 'paint', 'craft', 'print', 'technical'];
  function sanitizeStyle(js) {
    const p = js.palette || {};
    const swatches = (Array.isArray(p.swatches) ? p.swatches : []).filter(c => HEX.test(c)).slice(0, 8);
    const pick = (c, i) => HEX.test(c || '') ? c : (swatches[i] || ['#FFFFFF', '#111111', '#E63946'][i]);
    const palette = { bg: pick(p.bg, 0), ink: pick(p.ink, 1), accent: pick(p.accent, 2), accent2: HEX.test(p.accent2 || '') ? p.accent2 : null };
    palette.swatches = swatches.length >= 3 ? swatches : [palette.bg, palette.ink, palette.accent].concat(palette.accent2 ? [palette.accent2] : []);
    const list = (a, n) => (Array.isArray(a) ? a : []).map(String).filter(Boolean).slice(0, n);
    return {
      key: 'custom-' + Date.now(), family: 'custom',
      label: String(js.label || 'Gaya Saya').slice(0, 28), sub: String(js.sub || 'dari gambar').slice(0, 28),
      baseFamily: STYLE_FAMILIES.includes(js.family) ? js.family : 'graphic',
      desc: String(js.desc || '').slice(0, 600), palette,
      fonts: { display: String(js.fonts?.display || 'Inter'), body: String(js.fonts?.body || js.fonts?.display || 'Inter') },
      avoid: list(js.avoid, 5), confusable: list(js.confusable, 3), motion: js.motion ? String(js.motion).slice(0, 300) : null,
      credit: null
    };
  }
  async function styleFromImages(files) {
    const imgs = Array.from(files).filter(f => /^image\//.test(f.type)).slice(0, 3);
    if (!imgs.length) { notify('Pilih 1–3 file gambar (PNG, JPG, WEBP).'); return; }
    const btn = $('style-img-btn'); const orig = btn.innerHTML;
    btn.disabled = true; btn.innerHTML = '<span class="loader mr-1" style="width:14px;height:14px;border-width:2px"></span>Membaca gaya gambar...';
    try {
      const datas = await Promise.all(imgs.map(f => shrinkImage(f)));
      const sys = `You are an art director. Study the attached example image(s) and write a reusable VISUAL STYLE SHEET for animated explainer videos.
Describe ONLY the style: medium, line quality and weight, shading/texture, shape language, colour behaviour, composition habits, and how it would move when animated.
IGNORE the specific content: do not describe or copy any specific character, mascot, logo, text, person or brand in the images.
NEVER name an artist, studio, channel, brand, franchise, game or character anywhere — describe the look generically.
Colours: sample real hex colours from the image(s).
Fields:
- "label": short style name in Indonesian, max 3 words; "sub": max 3 words Indonesian hint.
- "family": one of ${STYLE_FAMILIES.join(', ')}.
- "desc": 1–2 English sentences, concrete enough for an image generator.
- "palette": {"bg","ink","accent","accent2","swatches":[5–8 hex]}.
- "fonts": {"display","body"} — real Google Fonts names that match the look.
- "avoid": 3–4 short English things that would break this style; "confusable": 2 similar but different styles (generic names).
- "motion": one English sentence of animation rules (frame rate feel, easing, transitions) that fit the style.`;
      const parts = [{ text: 'Write the style sheet for these example image(s).' }].concat(datas.map(d => ({ inlineData: { mimeType: 'image/jpeg', data: d } })));
      const result = await callGemini(TEXT_MODEL, {
        contents: [{ parts }],
        systemInstruction: { parts: [{ text: sys }] },
        generationConfig: { responseMimeType: 'application/json', responseSchema: { type: 'OBJECT', properties: {
          label: { type: 'STRING' }, sub: { type: 'STRING' }, family: { type: 'STRING' }, desc: { type: 'STRING' },
          palette: { type: 'OBJECT', properties: { bg: { type: 'STRING' }, ink: { type: 'STRING' }, accent: { type: 'STRING' }, accent2: { type: 'STRING' }, swatches: { type: 'ARRAY', items: { type: 'STRING' } } }, required: ['bg', 'ink', 'accent', 'swatches'] },
          fonts: { type: 'OBJECT', properties: { display: { type: 'STRING' }, body: { type: 'STRING' } }, required: ['display', 'body'] },
          avoid: { type: 'ARRAY', items: { type: 'STRING' } }, confusable: { type: 'ARRAY', items: { type: 'STRING' } }, motion: { type: 'STRING' }
        }, required: ['label', 'desc', 'palette', 'fonts', 'avoid'] } }
      });
      let raw = result?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      raw = raw.replace(/```json|```/g, '').trim();
      const st = sanitizeStyle(JSON.parse(raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1)));
      if (!st.desc) throw new Error('AI tidak mengirim deskripsi gaya.');
      STYLES.push(st);
      const saved = saveCustomStyles();
      activeFamily = 'custom'; state.style = st.key; renderStyles();
      if (!saved) notify('Gaya dibuat, tapi penyimpanan browser tidak tersedia — gaya ini hilang kalau halaman dimuat ulang.');
      if (story && story.style !== st.key) restyleStory(st.key);
    } catch (err) {
      console.error(err);
      notify('Gagal membaca gaya dari gambar. Coba gambar lain.\n(' + err.message + ')');
    } finally { btn.disabled = false; btn.innerHTML = orig; }
  }
  $('style-img-btn').addEventListener('click', () => $('style-img-input').click());
  $('style-img-input').addEventListener('change', (e) => { const f = e.target.files; if (f && f.length) styleFromImages(f); e.target.value = ''; });

  // ---- Ganti gaya tanpa membuang naskah: narasi, teks layar & suara TETAP; hanya bagian visual yang ditulis ulang ----
  let restyling = false;
  // Sesuaikan visual ke gaya dan/atau pengaturan baru. Narasi & suara TIDAK disentuh; gambar lama dikosongkan.
  async function restyleStory(newKey, newAdv) {
    newAdv = newAdv || story.adv;
    const st = effStyle(newKey, newAdv);
    const styleChanged = newKey !== story.style;
    const noChar = isNoChar();
    const charRule = noChar ? '' : advCharLine(newAdv);
    const assetRule = advAssetLine(newAdv, noChar);
    const wantText = newAdv.textMode !== 'none' && story.scenes.every(s => !s.text);
    restyling = true;
    $('restyle-done')?.remove();
    $('story-title').insertAdjacentHTML('afterend', '<p id="restyle-msg" class="text-sm text-violet-700 mt-1"><span class="loader mr-1" style="width:14px;height:14px;border-width:2px"></span>Menyesuaikan visual ke ' + (styleChanged ? 'gaya ' + esc(st.label) : 'pengaturan baru') + ' (naskah & suara tetap)...</p>');
    document.querySelectorAll('#script-btn, #all-img-btn, #char-btn, #export-btn').forEach(b => b.disabled = true);
    try {
      const sys = `You adapt an existing storyboard to the visual style and production settings below WITHOUT changing the story or the narration.
STYLE:
${styleBlock(st)}
${advSettingLine(newAdv)}${newAdv.camStyle ? '\nCAMERA STYLE for the whole video: ' + newAdv.camStyle + '.' : ''}${charRule ? '\n' + charRule : ''}${assetRule ? '\n' + assetRule : ''}
BACKGROUND MOTION LEVEL: ${AMBIENT_TEXT[newAdv.ambient] || AMBIENT_TEXT.medium}.

Rewrite ONLY the visual fields:
- "characterSheet": ${charRule ? 'describe exactly the characters required above' : 'the SAME character(s) (same role, outfit items, props, personality)'} in this style${noChar ? ' — it is an ASSET sheet (key objects/icons, no presenter), keep it an asset sheet' : ''}. Include every mandatory asset. Give exact hex colours. Remove every reference to an old style (old medium, old colour codes, old rendering words).
- For each scene, "visual", "action", "camera" and "ambient": keep the same subject and story beat, but apply the style, palette and settings above (location, time, weather, camera). "ambient" must match the background motion level. Put mandatory assets into the scenes where the narration relates to them.
${wantText ? `- "text": a short on-screen title in ${LANG_NAME[story.lang] || LANG_NAME.id} (max 6 words) per scene, or empty string.\n` : ''}Keep EXACTLY ${story.scenes.length} scenes in the same order. Do not add or drop story content. Never name a real brand, game or franchise.
Respond ONLY with JSON: {"characterSheet":"...","scenes":[{"visual":"","action":"","camera":"","ambient":""${wantText ? ',"text":""' : ''}}]}`;
      const input = { characterSheet: story.characterSheet, scenes: story.scenes.map(s => ({ narration: s.narration, visual: s.visual, action: s.action, camera: s.camera, ambient: s.ambient || '' })) };
      const props = { visual: { type: 'STRING' }, action: { type: 'STRING' }, camera: { type: 'STRING' }, ambient: { type: 'STRING' } };
      if (wantText) props.text = { type: 'STRING' };
      const sceneSchema = { type: 'OBJECT', properties: props, required: Object.keys(props) };
      const result = await callGemini(TEXT_MODEL, {
        contents: [{ parts: [{ text: 'Storyboard to adapt (narration is for context only, do not return it):\n' + JSON.stringify(input) }] }],
        systemInstruction: { parts: [{ text: sys }] },
        generationConfig: { responseMimeType: 'application/json', responseSchema: { type: 'OBJECT', properties: { characterSheet: { type: 'STRING' }, scenes: { type: 'ARRAY', items: sceneSchema } }, required: ['characterSheet', 'scenes'] } }
      });
      let raw = result?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      raw = raw.replace(/```json|```/g, '').trim();
      const js = JSON.parse(raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1));
      if (!Array.isArray(js.scenes) || js.scenes.length !== story.scenes.length) throw new Error('Jumlah scene dari AI tidak cocok.');
      story.style = newKey;
      story.adv = newAdv;
      story.characterSheet = js.characterSheet || story.characterSheet;
      story.charImg = null;
      story.scenes.forEach((s, i) => {
        const r = js.scenes[i];
        Object.assign(s, { visual: r.visual, action: r.action, camera: r.camera, ambient: r.ambient || s.ambient || '', img: null });
        if (newAdv.textMode === 'none') s.text = '';
        else if (wantText) s.text = r.text || '';
      });
      renderStory();
      $('dur-status').insertAdjacentHTML('afterend', `<p id="restyle-done" class="text-sm text-violet-700 mt-1"><i class="fas fa-check mr-1"></i>${styleChanged ? 'Gaya diganti ke ' + esc(st.label) : 'Pengaturan baru diterapkan'}. Naskah & suara tetap — klik <b>Buat Semua Gambar</b> untuk gambar baru.</p>`);
    } catch (err) {
      console.error(err);
      if (styleChanged) { state.style = story.style; renderStyles(); }
      notify('Gagal menyesuaikan visual, naskah tidak berubah. Coba ubah pilihannya lagi.\n(' + err.message + ')');
    } finally {
      restyling = false;
      $('restyle-msg')?.remove();
      document.querySelectorAll('#script-btn, #all-img-btn, #char-btn, #export-btn').forEach(b => b.disabled = false);
    }
  }

  function freeStory() {
    if (!story) return;
    story.scenes.forEach(s => { if (s.audio) URL.revokeObjectURL(s.audio.url); });
    if (story.fullUrl) URL.revokeObjectURL(story.fullUrl);
  }

  // ---- Render ----
  const aspectClass = () => story.ratio === '9:16' ? 'aspect-[9/16] max-w-[220px]' : 'aspect-video';
  function renderStory() {
    $('empty-box').classList.add('hidden');
    $('result').classList.remove('hidden');
    $('restyle-done')?.remove();
    $('story-title').textContent = story.title;
    $('char-sheet').value = story.characterSheet;
    $('char-label').textContent = isNoChar() ? 'Lembar aset visual (objek/ikon utama, dikunci di semua scene, bisa diedit)' : 'Lembar karakter (dikunci di semua scene, bisa diedit)';
    $('char-btn-label').textContent = isNoChar() ? 'Buat Gambar Lembar Aset' : 'Buat Gambar Lembar Karakter';
    paintCharSheet();
    $('full-audio-wrap').classList.add('hidden');
    $('scene-list').innerHTML = story.scenes.map((s, i) => `
      <div class="card p-4" id="scene-${i}">
        <div class="flex items-center justify-between mb-3">
          <h3 class="font-bold">Scene ${i + 1}</h3>
          <span class="text-xs text-gray-400" data-wc></span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <div class="${aspectClass()} bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden mx-auto" data-img-box><span class="text-xs text-gray-400">Belum ada gambar</span></div>
            <div class="flex gap-2 mt-2">
              <button type="button" class="btn-secondary text-xs py-2 px-3 flex-1" data-act="img"><i class="fas fa-image mr-1"></i>Gambar</button>
              <button type="button" class="btn-secondary text-xs py-2 px-3 flex-1" data-act="tts"><i class="fas fa-microphone mr-1"></i>Suara</button>
            </div>
            <div data-audio-box class="mt-2"></div>
          </div>
          <div class="space-y-2">
            <label class="text-xs font-semibold text-gray-500">Narasi</label>
            <textarea rows="4" class="field text-sm resize-none" data-f="narration">${esc(s.narration)}</textarea>
            <label class="text-xs font-semibold text-gray-500">Visual</label>
            <textarea rows="2" class="field text-xs resize-none" data-f="visual">${esc(s.visual)}</textarea>
            <div class="grid grid-cols-2 gap-2">
              <div><label class="text-xs font-semibold text-gray-500">Aksi</label><textarea rows="2" class="field text-xs resize-none" data-f="action">${esc(s.action)}</textarea></div>
              <div><label class="text-xs font-semibold text-gray-500">Kamera</label><textarea rows="2" class="field text-xs resize-none" data-f="camera">${esc(s.camera)}</textarea></div>
            </div>
            <label class="text-xs font-semibold text-gray-500">Lingkungan bergerak</label>
            <textarea rows="2" class="field text-xs resize-none" data-f="ambient">${esc(s.ambient || '')}</textarea>
            <label class="text-xs font-semibold text-gray-500">Teks di layar</label>
            <input class="field text-sm" data-f="text" value="${esc(s.text)}">
          </div>
        </div>
      </div>`).join('');
    story.scenes.forEach((s, i) => { paintWordCount(i); if (s.img) paintImage(i); if (s.audio) paintAudio(i); });
    updateDurStatus();
  }

  function paintWordCount(i) {
    const s = story.scenes[i];
    const n = wordCount(s.narration);
    const el = document.querySelector(`#scene-${i} [data-wc]`);
    el.className = 'text-xs font-semibold ' + (n > 40 || n < 5 ? 'wc-bad' : n > 35 ? 'wc-warn' : 'wc-ok');
    el.textContent = `${n} kata · ±${Math.round(n / WORDS_PER_SEC)} dtk` + (n > 40 ? ' — terlalu panjang untuk 1 scene' : '');
  }

  $('scene-list').addEventListener('input', (e) => {
    const f = e.target.dataset.f; if (!f) return;
    const i = parseInt(e.target.closest('[id^="scene-"]').id.slice(6), 10);
    story.scenes[i][f] = e.target.value;
    if (f === 'narration') {
      paintWordCount(i);
      if (story.scenes[i].audio) { URL.revokeObjectURL(story.scenes[i].audio.url); story.scenes[i].audio = null; paintAudio(i); updateDurStatus(); }
    }
  });
  $('char-sheet').addEventListener('input', () => { story.characterSheet = $('char-sheet').value; });

  $('scene-list').addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const i = parseInt(b.closest('[id^="scene-"]').id.slice(6), 10);
    if (b.dataset.act === 'img') generateImage(i, b);
    if (b.dataset.act === 'tts') generateTTS(i, b);
    if (b.dataset.act === 'dl-img' && story.scenes[i].img) downloadDataUrl(`data:image/png;base64,${story.scenes[i].img}`, `scene-${pad2(i + 1)}.png`);
    if (b.dataset.act === 'dl-wav' && story.scenes[i].audio) downloadDataUrl(story.scenes[i].audio.url, `scene-${pad2(i + 1)}.wav`);
  });

  // ---- Gambar: lembar karakter dulu, lalu jadi acuan semua scene ----
  const NO_TEXT = 'Absolutely no text, no letters, no captions, no labels, no watermark in the image.';
  // Cegah gambar ganda (adegan diulang atas-bawah / panel), yang mudah "menular" lewat gambar acuan.
  const ONE_SCENE = 'COMPOSITION (CRITICAL): exactly ONE single continuous scene that fills the entire frame edge to edge, seen from ONE camera. Never repeat, duplicate or mirror the scene, never show the same characters twice, no second smaller copy, no inset view, no comic panels, no split screen, no floor-plan or alternate view below or beside it.';
  async function callImage(parts, ratio) {
    const result = await callGemini(IMAGE_MODEL, {
      contents: [{ parts }],
      generationConfig: { responseModalities: ['TEXT', 'IMAGE'], imageConfig: { aspectRatio: ratio } }
    });
    const b64 = result?.candidates?.[0]?.content?.parts?.find(p => p.inlineData)?.inlineData?.data;
    if (!b64) throw new Error('Tidak ada data gambar.');
    return b64;
  }

  function charSheetPrompt() {
    const st = effStyle(story.style, story.adv);
    if (isNoChar()) return `${styleBlock(st)}

TASK: an ASSET REFERENCE SHEET for an animation (no characters, no presenter).
ASSETS: ${story.characterSheet}
${advSettingLine(story.adv)}
Layout: each asset drawn ONCE, isolated, evenly spaced in a neat grid at a consistent scale, same lighting and rendering, plain flat background in ${st.palette.bg}, nothing cropped. ${NO_TEXT}`;
    return `${styleBlock(st)}

TASK: a CHARACTER REFERENCE SHEET for an animation.
CHARACTER(S): ${story.characterSheet}
${story.adv && story.adv.culture ? 'CULTURAL FLAVOUR: ' + story.adv.culture + '.' : ''}
Layout: the main character drawn 4 times side by side at the same scale — front view, three-quarter view, side view, and one expressive action pose. If there are other characters, add them in a second row the same way. Plain flat background in ${st.palette.bg}, even spacing, full body visible, nothing cropped. ${NO_TEXT}`;
  }
  async function generateCharSheet(btn) {
    const box = $('char-img-box');
    if (btn) btn.disabled = true;
    box.innerHTML = '<span class="loader"></span>';
    try {
      story.charImg = await callImage([{ text: charSheetPrompt() }], '16:9');
      paintCharSheet();
    } catch (err) {
      console.error(err);
      box.innerHTML = '<span class="text-xs text-red-500 p-2 text-center">Gagal membuat lembar karakter — coba lagi.</span>';
    } finally { if (btn) btn.disabled = false; }
  }
  function paintCharSheet() {
    $('char-img-box').innerHTML = story.charImg
      ? `<img src="data:image/png;base64,${story.charImg}" class="w-full h-full object-contain" alt="Lembar karakter">`
      : '<span class="text-xs text-gray-400 p-2 text-center">Belum ada lembar karakter. Buat dulu supaya karakter konsisten di semua scene.</span>';
  }
  $('char-btn').addEventListener('click', (e) => generateCharSheet(e.currentTarget));

  function imagePrompt(i) {
    const s = story.scenes[i];
    const st = effStyle(story.style, story.adv);
    return `${styleBlock(st)}

${isNoChar() ? 'ASSETS (follow exactly; NO presenter or mascot character)' : 'CHARACTER(S) (follow exactly)'}: ${story.characterSheet}
SCENE ${i + 1}: ${s.visual}
MOMENT: ${s.action}
CAMERA: ${s.camera}
${advSettingLine(story.adv)}
Clean, readable composition for a motion-graphic storyboard frame, aspect ratio ${story.ratio}. ${ONE_SCENE} ${NO_TEXT}`;
  }
  async function generateImage(i, btn) {
    const s = story.scenes[i];
    const box = document.querySelector(`#scene-${i} [data-img-box]`);
    if (btn) btn.disabled = true;
    box.innerHTML = '<span class="loader"></span>';
    try {
      const refs = [];
      let refText = '';
      if (story.charImg) {
        refs.push(story.charImg);
        refText = isNoChar()
          ? 'REFERENCE IMAGE 1 is the official asset sheet of this video: draw every asset that appears in this scene with EXACTLY that design, colours and rendering. Do NOT copy its grid layout — draw one scene as described below. Do not add any presenter or mascot character.'
          : 'REFERENCE IMAGE 1 is the official character sheet of this video: copy each character\'s design, proportions, colours and line style EXACTLY. Do NOT copy its layout — draw one scene as described below.';
      }
      const first = story.scenes.find((x, k) => k !== i && x.img);
      if (first) {
        refs.push(first.img);
        refText += ` REFERENCE IMAGE ${refs.length} is another frame of this same video: match ONLY its art style, palette, line weight and rendering. Do NOT copy its composition, framing or layout, and if it contains a repeated or duplicated scene, ignore that mistake — draw a single scene.`;
      }
      const parts = [{ text: refText ? `${refText}\n\n${imagePrompt(i)}` : imagePrompt(i) }];
      refs.forEach(d => parts.push({ inlineData: { mimeType: 'image/png', data: d } }));
      s.img = await callImage(parts, story.ratio);
      paintImage(i);
    } catch (err) {
      console.error(err);
      box.innerHTML = '<span class="text-xs text-red-500 p-2 text-center">Gagal membuat gambar — klik Gambar untuk coba lagi.</span>';
    } finally { if (btn) btn.disabled = false; }
  }
  function paintImage(i) {
    const box = document.querySelector(`#scene-${i} [data-img-box]`);
    box.innerHTML = `<div class="relative w-full h-full"><img src="data:image/png;base64,${story.scenes[i].img}" class="w-full h-full object-cover" alt="Scene ${i + 1}"><button type="button" data-act="dl-img" title="Unduh gambar" aria-label="Unduh gambar" class="absolute bottom-2 right-2 bg-cyan-600 text-white w-8 h-8 rounded-lg"><i class="fas fa-download pointer-events-none"></i></button></div>`;
  }

  // ---- Suara (Gemini TTS, pola VO Studio) ----
  function base64ToArrayBuffer(b64) {
    const bin = atob(b64); const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes.buffer;
  }
  function pcmToWav(pcm, rate) {
    const size = pcm.byteLength, buf = new ArrayBuffer(44 + size), v = new DataView(buf);
    const ws = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    ws(0, 'RIFF'); v.setUint32(4, 36 + size, true); ws(8, 'WAVE'); ws(12, 'fmt ');
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
    ws(36, 'data'); v.setUint32(40, size, true);
    new Uint8Array(buf).set(new Uint8Array(pcm), 44);
    return new Blob([buf], { type: 'audio/wav' });
  }
  async function generateTTS(i, btn) {
    const s = story.scenes[i];
    const text = String(s.narration || '').trim();
    if (!text) { notify(`Narasi scene ${i + 1} masih kosong.`); return; }
    const box = document.querySelector(`#scene-${i} [data-audio-box]`);
    if (btn) btn.disabled = true;
    box.innerHTML = '<span class="loader"></span>';
    try {
      const result = await callGemini(TTS_MODEL, {
        contents: [{ parts: [{ text: `${story.tone}: ${text}` }] }],
        generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: story.voice } } } }
      });
      const part = result?.candidates?.[0]?.content?.parts?.[0];
      if (!part?.inlineData?.data) throw new Error('Tidak ada data suara.');
      const rate = parseInt((part.inlineData.mimeType.match(/rate=(\d+)/) || [])[1], 10) || 24000;
      const pcm = base64ToArrayBuffer(part.inlineData.data);
      if (s.audio) URL.revokeObjectURL(s.audio.url);
      const blob = pcmToWav(pcm, rate);
      s.audio = { pcm, rate, blob, url: URL.createObjectURL(blob), sec: pcm.byteLength / (rate * 2) };
      paintAudio(i);
      updateDurStatus();
    } catch (err) {
      console.error(err);
      box.innerHTML = '<span class="text-xs text-red-500">Gagal membuat suara — klik Suara untuk coba lagi.</span>';
    } finally { if (btn) btn.disabled = false; }
  }
  function paintAudio(i) {
    const box = document.querySelector(`#scene-${i} [data-audio-box]`);
    const a = story.scenes[i].audio;
    box.innerHTML = a ? `<div class="flex items-center gap-2"><audio controls src="${a.url}" class="w-full h-10"></audio><button type="button" data-act="dl-wav" title="Unduh suara" aria-label="Unduh suara" class="btn-secondary w-10 h-10 shrink-0"><i class="fas fa-download pointer-events-none"></i></button></div><p class="text-xs text-gray-500 mt-1">Durasi suara: ${a.sec.toFixed(1)} dtk</p>` : '';
  }

  function updateDurStatus() {
    const done = story.scenes.filter(s => s.audio);
    const el = $('dur-status');
    if (!done.length) { el.className = 'text-sm mt-1 text-gray-500'; el.textContent = `Target ±${fmtSec(story.targetSec)} · ${story.scenes.length} scene · perkiraan ±${fmtSec(story.scenes.reduce((a, s) => a + wordCount(s.narration), 0) / WORDS_PER_SEC)} · suara belum dibuat`; return; }
    const total = done.reduce((a, s) => a + s.audio.sec, 0);
    const all = done.length === story.scenes.length;
    if (!all) { el.className = 'text-sm mt-1 text-gray-500'; el.textContent = `Suara ${done.length}/${story.scenes.length} scene · ${fmtSec(total)} sejauh ini (target ${fmtSec(story.targetSec)})`; return; }
    const diff = (total - story.targetSec) / story.targetSec;
    const ok = diff >= DUR_OK.lo - 1 && diff <= DUR_OK.hi - 1;
    el.className = 'text-sm mt-1 font-semibold ' + (ok ? 'wc-ok' : 'wc-warn');
    el.textContent = `Total narasi ${fmtSec(total)} (target ${fmtSec(story.targetSec)}) — ` + (ok ? 'pas ✓' : diff > 0 ? 'kepanjangan, pangkas narasi yang merah lalu buat ulang suaranya' : 'kependekan, tambah sedikit narasi lalu buat ulang suaranya');
    buildFullAudio();
  }

  function buildFullAudio() {
    const scenes = story.scenes;
    if (!scenes.every(s => s.audio) || new Set(scenes.map(s => s.audio.rate)).size !== 1) return;
    const rate = scenes[0].audio.rate;
    const total = scenes.reduce((a, s) => a + s.audio.pcm.byteLength, 0);
    const merged = new Uint8Array(total);
    let off = 0;
    scenes.forEach(s => { merged.set(new Uint8Array(s.audio.pcm), off); off += s.audio.pcm.byteLength; });
    if (story.fullUrl) URL.revokeObjectURL(story.fullUrl);
    story.fullBlob = pcmToWav(merged.buffer, rate);
    story.fullUrl = URL.createObjectURL(story.fullBlob);
    $('full-audio').src = story.fullUrl;
    $('full-audio-wrap').classList.remove('hidden');
  }

  // ---- Batch (maks 2 bersamaan supaya tidak kena limit) ----
  async function runBatch(btn, fn, needFirst) {
    const orig = btn.innerHTML; btn.disabled = true;
    try {
      const idx = story.scenes.map((_, i) => i);
      let queue = idx;
      if (needFirst && !story.charImg) { btn.innerHTML = '<span class="loader mr-1"></span>Karakter...'; await generateCharSheet(null); }
      if (needFirst && !story.scenes[0].img) { btn.innerHTML = '<span class="loader mr-1"></span>Scene 1...'; await fn(0); queue = idx.slice(1); }
      let done = 0;
      const worker = async () => {
        while (queue.length) {
          const i = queue.shift();
          await fn(i);
          done++; btn.innerHTML = `<span class="loader mr-1"></span>${done}/${idx.length}`;
        }
      };
      await Promise.all([worker(), worker()]);
    } finally { btn.disabled = false; btn.innerHTML = orig; }
  }
  $('all-img-btn').addEventListener('click', (e) => runBatch(e.currentTarget, i => generateImage(i), true));
  $('all-tts-btn').addEventListener('click', (e) => runBatch(e.currentTarget, i => generateTTS(i), false));

  // ---- Ekspor paket untuk Claude / Antigravity + Remotion ----
  function downloadDataUrl(url, name) {
    const a = document.createElement('a'); a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
  }
  function downloadText(text, name, type) {
    const url = URL.createObjectURL(new Blob([text], { type }));
    downloadDataUrl(url, name);
    setTimeout(() => URL.revokeObjectURL(url), 3000);
  }

  const isPixelStyle = (st) => /pixel|8-bit|16-bit/i.test(st.key + ' ' + st.desc);

  function buildStoryboardJson() {
    const st = effStyle(story.style, story.adv);
    const [w, h] = story.ratio === '9:16' ? [1080, 1920] : [1920, 1080];
    const fps = 30;
    let t = 0;
    const scenes = story.scenes.map((s, i) => {
      const dur = s.audio ? s.audio.sec : wordCount(s.narration) / WORDS_PER_SEC;
      const startFrame = Math.round(t * fps), endFrame = Math.round((t + dur) * fps);
      const timeLabel = `${fmtSec(t)}–${fmtSec(t + dur)}`;
      const item = {
        id: i + 1, start: +t.toFixed(3), duration: +dur.toFixed(3),
        startFrame, endFrame, durationInFrames: endFrame - startFrame,
        timeLabel, sheetLabel: `SCENE ${pad2(i + 1)} · ${timeLabel}`,
        narration: s.narration, visual: s.visual, action: s.action, camera: s.camera, ambient: s.ambient || '', onScreenText: s.text,
        durationSource: s.audio ? 'audio' : 'estimate'
      };
      t += dur;
      return item;
    });
    const totalFrames = scenes.length ? scenes[scenes.length - 1].endFrame : 0;
    return {
      title: story.title, language: story.lang,
      video: { width: w, height: h, fps, aspectRatio: story.ratio, durationInFrames: totalFrames, totalSeconds: +t.toFixed(3),
        targetSeconds: story.targetSec, targetNote: 'targetSeconds hanya patokan awal naskah. Panjang video yang benar = totalSeconds / durationInFrames (dari audio).' },
      style: { key: st.key, label: st.label, family: st.family, description: st.desc, palette: st.palette, fonts: st.fonts,
        avoid: st.avoid, notLike: st.confusable, motionRules: st.motion, pixelStyle: isPixelStyle(st), is3D: st.family === '3d', remotionTech: st.tech || null,
        credit: st.credit !== undefined ? st.credit : (st.key === 'stickman' || st.key === 'blocky' ? null : 'Adapted from Opus Motion Library (MIT, (c) 2026 Govindu Sasanka)') },
      direction: { mode: (story.adv && story.adv.mode) || 'quick', ambientLevel: (story.adv && story.adv.ambient) || 'medium', textMode: (story.adv && story.adv.textMode) || 'title',
        location: (story.adv && story.adv.location) || null, culture: (story.adv && story.adv.culture) || null, timeOfDay: (story.adv && story.adv.time) || null,
        weather: (story.adv && story.adv.weather) || null, cameraStyle: (story.adv && story.adv.camStyle) || null, cameraAngle: (story.adv && story.adv.camAngle) || null,
        customPalette: !!st.customPalette, assets: (story.adv && story.adv.assets) || [] },
      characterMode: story.charMode === 'none' ? 'none' : 'character',
      characterSheet: story.characterSheet,
      storyboardSheet: 'storyboard.jpg',
      narration: { voice: story.voice, model: TTS_MODEL, file: story.fullBlob ? 'narasi-full.wav' : null,
        note: 'Satu file suara utuh. Pakai startFrame/durationInFrames tiap scene — sudah dihitung tanpa celah dan tanpa tumpang tindih.' },
      scenes
    };
  }

  function buildBrief(js) {
    const st = js.style, v = js.video, f = st.fonts;
    const portrait = v.aspectRatio === '9:16';
    const noChar = js.characterMode === 'none';
    const dir = js.direction || {};
    const AMB_ID = { calm: '1–2 gerakan latar halus', medium: '2–3 gerakan latar lembut', lively: '4 atau lebih gerakan latar yang ramai' };
    const arahan = [
      dir.location && 'Lokasi: ' + dir.location, dir.culture && 'Nuansa budaya: ' + dir.culture,
      dir.timeOfDay && 'Waktu: ' + dir.timeOfDay, dir.weather && 'Cuaca: ' + dir.weather,
      dir.cameraStyle && 'Gaya kamera keseluruhan: ' + dir.cameraStyle, dir.cameraAngle && 'Sudut kamera: ' + dir.cameraAngle,
      dir.customPalette && 'Palet di atas adalah WARNA PILIHAN USER (bukan palet bawaan gaya) — wajib dipakai',
      dir.assets && dir.assets.length && 'Aset wajib (buat sekali sebagai komponen, munculkan di scene yang relevan): ' + dir.assets.join('; ')
    ].filter(Boolean);
    const textSection = dir.textMode === 'none'
      ? '## Teks di layar\n- TIDAK ADA teks di layar sama sekali (pilihan user). Abaikan `onScreenText` dan jangan menambah judul, label, atau subtitle.\n'
      : '## Teks di layar\n'
        + (dir.textMode === 'subtitle' ? '- SUBTITLE WAJIB: tampilkan narasi sebagai subtitle di sepertiga bawah (font teks), maks 2 baris, berganti per kalimat mengikuti waktu audio (bagi narasi scene secara proporsional terhadap panjang kalimat).\n' : '')
        + '- `onScreenText` muncul ±0,3 dtk setelah scene mulai, bertahan maks 3 detik, lalu menghilang (dengan transisi sesuai gaya). Kalau kosong, jangan tampilkan apa pun.\n'
        + '- Area aman: jarak minimal 8% dari tepi. ' + (portrait ? 'Untuk 9:16 letakkan di pita atas (antara 10% dan 22% tinggi layar), rata tengah.' : 'Untuk 16:9 letakkan di kiri atas.') + ' Tinggi blok teks maks 12% layar, maks 2 baris.\n'
        + '- Teks TIDAK boleh menutupi subjek utama scene. Kalau bertabrakan, geser komposisi visualnya.\n';
    const envSection = '## Lingkungan hidup (latar tidak boleh diam)\n'
      + '- Tingkat: **' + (AMB_ID[dir.ambientLevel] || AMB_ID.medium) + '** di setiap scene, sesuai field `ambient`.\n'
      + '- Gerakan latar terus berjalan pelan & berulang (loop mulus) sepanjang scene, dihitung dari frame. Tidak boleh mengalahkan aksi utama atau teks.\n'
      + (st.remotionTech ? '\n## Teknik 3D\n- ' + st.remotionTech + '\n- Render tetap deterministik: semua gerak dihitung dari `useCurrentFrame()`, tanpa angka acak tanpa seed.\n' : '')
      + (arahan.length ? '\n## Arahan wajib dari user\n' + arahan.map(x => '- ' + x).join('\n') + '\n' : '');
    const res = String(st.description).match(/(\d{2,4})\s*[×x]\s*(\d{2,4})/);
    let canvasNote = '';
    if (res) {
      const a = +res[1], b = +res[2];
      const want = portrait ? [Math.min(a, b), Math.max(a, b)] : [Math.max(a, b), Math.min(a, b)];
      canvasNote = `\n- Resolusi internal gaya: **${want[0]}×${want[1]}** lalu diperbesar ke ${v.width}×${v.height} (deskripsi gaya menyebut ${res[0]}; sudah disesuaikan ke orientasi ${v.aspectRatio}).`;
    }
    const transition = st.pixelStyle
      ? 'fade bertahap lewat dither/langkah palet ke warna latar (bukan alpha), 8–12 frame'
      : 'crossfade cepat atau potong langsung sesuai aturan gerak gaya, 8–12 frame';
    const charSection = noChar
      ? `## Aset visual utama (TANPA karakter)
Video ini TIDAK punya tokoh tetap. Narator tidak berwujud. Yang dianimasikan adalah objek, ikon, diagram, dan teks berikut:

${js.characterSheet}

Baris paling atas \`storyboard.jpg\` menampilkan aset-aset ini. Buat tiap aset SEKALI sebagai komponen yang bisa dipakai ulang. Jangan menambah tokoh manusia/hewan sebagai pemeran utama.`
      : `## Karakter (WAJIB konsisten di semua scene)
${js.characterSheet}

Baris paling atas \`storyboard.jpg\` menampilkan tampilan depan/samping/pose karakter. Warna kulit, rambut, pakaian, dan properti sudah disebut di atas — pakai persis.

Buat karakter ini SEKALI sebagai komponen yang bisa dipakai ulang (props untuk pose/ekspresi/arah hadap), lalu pakai di semua scene. Jangan menggambar ulang karakter berbeda per scene.`;

    return `# BRIEF PRODUKSI — ${js.title}

Paket ini dibuat oleh Motion Storyboard Studio. Tugasmu (Claude / Antigravity): buat video motion graphic dari paket ini memakai **Remotion**.

## Isi paket
- \`storyboard.json\` — sumber kebenaran: urutan scene, frame mulai/selesai, narasi, aksi, kamera, teks layar, palet, font.
- \`storyboard.jpg\` — SATU lembar acuan visual: baris atas = ${noChar ? 'aset visual utama' : 'lembar karakter'}, di bawahnya kotak tiap scene berlabel persis seperti \`sheetLabel\` (contoh: "${js.scenes[0] ? js.scenes[0].sheetLabel : 'SCENE 01 · 0:00–0:10'}"). Ini MOODBOARD, bukan aset untuk ditempel.
- \`narasi-full.wav\` — SATU file suara utuh semua scene (Gemini TTS, suara ${js.narration.voice}).

## Spesifikasi video
- Ukuran ${v.width}×${v.height}, ${v.fps} fps, rasio ${v.aspectRatio}.${canvasNote}
- Panjang komposisi: **${v.durationInFrames} frame** (${v.totalSeconds} detik, ${js.scenes.length} scene). Ini dari audio asli — abaikan \`targetSeconds\`, itu hanya patokan awal naskah.

## Timing & audio (pakai angka frame yang sudah jadi)
- Pasang SATU \`<Audio src={staticFile('narasi-full.wav')}/>\` di root komposisi. Jangan dipotong-potong.
- Tiap scene = \`<Sequence from={scene.startFrame} durationInFrames={scene.durationInFrames}>\`. Angka ini sudah dihitung dengan rumus \`startFrame = round(start×fps)\`, \`endFrame = round((start+duration)×fps)\`, \`durationInFrames = endFrame − startFrame\` — scene bersambung tanpa celah dan tanpa tumpang tindih. JANGAN hitung ulang dari \`duration\`.
- Salin \`narasi-full.wav\` dan \`storyboard.jpg\` ke folder \`public/\` project Remotion.

## Gaya visual: ${st.label}
${st.description}

- **Palet (pakai HANYA warna ini):** latar \`${st.palette.bg}\`, garis/tinta \`${st.palette.ink}\`, aksen \`${st.palette.accent}\`${st.palette.accent2 ? `, aksen 2 \`${st.palette.accent2}\`` : ''}. Lengkap: ${st.palette.swatches.map(c => '`' + c + '`').join(', ')}. Warna lain yang disebut di field \`visual\`/lembar karakter juga boleh.
- **Aturan gerak:** ${st.motionRules || 'Gerak halus dengan spring/interpolate, konsisten di semua scene.'}
- **Hindari:** ${st.avoid.join('; ')}.
- **Jangan sampai mirip:** ${st.notLike.join(', ')}.
${st.credit ? `\n_Data gaya: ${st.credit}._\n` : ''}
## Font (muat lewat \`@remotion/google-fonts\`)
- "${f.display || f.body || 'Inter'}" → judul scene (\`onScreenText\`).
- "${f.body || f.display || 'Inter'}" → subtitle/teks panjang (kalau kamu menambah subtitle narasi; opsional).
- "${f.mono || f.body || f.display || 'Inter'}" → label kecil & angka (mis. nomor scene, satuan). ${f.mono ? '' : 'Gaya ini tidak punya font mono, jadi pakai font teks.'}

${textSection}
## Kamera & transisi
- Kamera mengikuti field \`camera\`. ${st.pixelStyle
      ? 'Gaya piksel: semua posisi kamera dalam piksel bulat; zoom HANYA bertahap per skala bulat (mis. ×6 → ×7 → ×8), bukan zoom halus.'
      : 'Zoom & pan halus dengan easing diperbolehkan.'}
- Transisi antar scene: SATU jenis untuk semua batas scene — ${transition}. Transisi lain yang disebut di aturan gerak boleh dipakai paling banyak sekali, di momen paling dramatis.

${envSection}
${charSection}

## Aturan
- Field \`action\` ditulis berurutan ("First…, then…, finally…") — mainkan dalam urutan itu di dalam durasi scene.
- Gambar SEMUA hal konkret yang disebut di \`visual\`. Kalau \`narration\` menyebut benda yang tidak ada di \`visual\`, boleh ditambahkan kecil asal tidak mengganggu.
- \`storyboard.jpg\` hanya acuan: KAMU yang menggambar semuanya dengan SVG/kode yang bisa dianimasikan, meniru gaya, palet, ${noChar ? 'aset' : 'karakter'}, dan komposisi tiap kotak scene. Jangan memotong lalu menempel gambar dari lembar itu.
- Jangan menambah suara/narasi baru. Musik latar tidak perlu kecuali diminta.
- Render draft kecil dulu (mis. \`--scale=0.25\`) untuk mengecek timing di batas scene, baru render final.

## Daftar scene
${js.scenes.map(s => `### ${s.sheetLabel} — frame ${s.startFrame}–${s.endFrame} (${s.durationInFrames} frame)
- Narasi: ${s.narration}
- Visual: ${s.visual}
- Aksi: ${s.action}
- Kamera: ${s.camera}
- Lingkungan bergerak: ${s.ambient || '-'}
- Teks layar: ${s.onScreenText || '-'}`).join('\n\n')}
`;
  }

  // ---- Lembar storyboard: lembar karakter + semua scene dalam SATU gambar ----
  const loadImg = (b64) => new Promise((res) => {
    if (!b64) return res(null);
    const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = `data:image/png;base64,${b64}`;
  });
  function drawCover(ctx, im, x, y, w, h) {
    const r = Math.max(w / im.naturalWidth, h / im.naturalHeight);
    const sw = w / r, sh = h / r;
    ctx.drawImage(im, (im.naturalWidth - sw) / 2, (im.naturalHeight - sh) / 2, sw, sh, x, y, w, h);
  }
  function fitText(ctx, text, maxW) {
    let t = String(text || '');
    if (ctx.measureText(t).width <= maxW) return t;
    while (t.length && ctx.measureText(t + '…').width > maxW) t = t.slice(0, -1);
    return t + '…';
  }
  async function buildSheet(js) {
    const st = effStyle(story.style, story.adv);
    const portrait = story.ratio === '9:16';
    const cols = portrait ? 6 : 4, cellW = portrait ? 270 : 480, imgH = portrait ? 480 : 270;
    const pad = 32, gap = 20, labelH = 64, headH = 120;
    const W = pad * 2 + cols * cellW + (cols - 1) * gap;
    const charW = Math.min(W - pad * 2, 1280), charH = Math.round(charW * 9 / 16);
    const rows = Math.ceil(story.scenes.length / cols);
    const charBlock = story.charImg ? charH + 48 : 0;
    const H = headH + charBlock + rows * (imgH + labelH + gap) + pad;
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const ctx = cv.getContext('2d');
    const font = (s, w) => `${w || 400} ${s}px system-ui, -apple-system, "Segoe UI", sans-serif`;
    ctx.fillStyle = '#16142a'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#6d28d9'; ctx.fillRect(0, 0, W, headH);
    ctx.textBaseline = 'top'; ctx.fillStyle = '#fff'; ctx.font = font(38, 800);
    ctx.fillText(fitText(ctx, js.title, W - pad * 2 - 260), pad, 24);
    ctx.font = font(20, 500); ctx.fillStyle = 'rgba(255,255,255,.88)';
    ctx.fillText(`Gaya: ${st.label} · ${js.scenes.length} scene · ${fmtSec(js.video.totalSeconds)} · ${js.video.aspectRatio}`, pad, 76);
    st.palette.swatches.slice(0, 8).forEach((c, k) => { ctx.fillStyle = c; ctx.fillRect(W - pad - (8 - k) * 30, 40, 26, 40); });
    let y = headH + 24;
    if (story.charImg) {
      ctx.fillStyle = '#fff'; ctx.font = font(22, 700); ctx.fillText(isNoChar() ? 'ASET VISUAL UTAMA' : 'LEMBAR KARAKTER', pad, y - 2); y += 30;
      const ci = await loadImg(story.charImg);
      const cx = (W - charW) / 2;
      ctx.fillStyle = '#2a2640'; ctx.fillRect(cx, y, charW, charH);
      if (ci) { const r = Math.min(charW / ci.naturalWidth, charH / ci.naturalHeight); const dw = ci.naturalWidth * r, dh = ci.naturalHeight * r; ctx.drawImage(ci, cx + (charW - dw) / 2, y + (charH - dh) / 2, dw, dh); }
      y += charH + 18;
    }
    const imgs = await Promise.all(story.scenes.map(s => loadImg(s.img)));
    js.scenes.forEach((s, i) => {
      const c = i % cols, r = Math.floor(i / cols);
      const x = pad + c * (cellW + gap), top = y + r * (imgH + labelH + gap);
      ctx.fillStyle = '#2a2640'; ctx.fillRect(x, top, cellW, imgH + labelH);
      if (imgs[i]) drawCover(ctx, imgs[i], x, top, cellW, imgH);
      else { ctx.fillStyle = '#9ca3af'; ctx.font = font(16, 500); ctx.fillText('(belum ada gambar)', x + 14, top + imgH / 2 - 8); }
      ctx.fillStyle = 'rgba(109,40,217,.95)'; ctx.fillRect(x, top, 64, 34);
      ctx.fillStyle = '#fff'; ctx.font = font(20, 800); ctx.fillText(pad2(s.id), x + 16, top + 6);
      ctx.fillStyle = '#fff'; ctx.font = font(18, 700);
      ctx.fillText(s.sheetLabel, x + 12, top + imgH + 10);
      ctx.fillStyle = '#c4b5fd'; ctx.font = font(15, 500);
      ctx.fillText(fitText(ctx, s.onScreenText || s.action, cellW - 24), x + 12, top + imgH + 36);
    });
    return cv.toDataURL('image/jpeg', 0.9);
  }

  $('export-btn').addEventListener('click', async () => {
    if (!story) return;
    const btn = $('export-btn'); const orig = btn.innerHTML;
    const missingAudio = story.scenes.filter(s => !s.audio).length;
    const missingImg = story.scenes.filter(s => !s.img).length;
    btn.disabled = true; btn.innerHTML = '<span class="loader mr-1"></span>Menyusun...';
    try {
      const js = buildStoryboardJson();
      const sheet = await buildSheet(js);
      const files = [
        () => downloadDataUrl(sheet, 'storyboard.jpg'),
        () => downloadText(JSON.stringify(js, null, 2), 'storyboard.json', 'application/json'),
        () => downloadText(buildBrief(js), 'BRIEF.md', 'text/markdown'),
      ];
      if (story.fullUrl) files.push(() => downloadDataUrl(story.fullUrl, 'narasi-full.wav'));
      for (let k = 0; k < files.length; k++) {
        files[k]();
        if (k < files.length - 1) await new Promise(r => setTimeout(r, 400));
      }
      if (missingAudio || missingImg || !story.charImg) {
        notify(`Paket terunduh, tapi belum lengkap: ${missingImg} gambar scene${story.charImg ? '' : ', lembar karakter'} dan ${missingAudio} suara belum dibuat.${missingAudio ? ' narasi-full.wav hanya ikut kalau SEMUA suara scene sudah ada.' : ''}`);
      }
    } catch (err) {
      console.error(err);
      notify('Gagal menyusun paket: ' + err.message);
    } finally { btn.disabled = false; btn.innerHTML = orig; }
  });
  // ---- PRESET & SERI (di perangkat: preset = localStorage, seri = IndexedDB + file ekspor/impor) ----
  const PRESET_KEY = 'msb_presets';
  const lsGet = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  function modalBox(title, withInput, placeholder, value) {
    return new Promise((res) => {
      const m = document.createElement('div');
      m.className = 'modal';
      m.innerHTML = `<div class="card p-6 max-w-sm w-full"><p class="font-semibold text-gray-800 mb-3"></p>${withInput ? '<input class="field" maxlength="60">' : ''}<div class="flex gap-2 justify-end mt-4"><button type="button" class="btn-secondary py-2 px-4" data-no>Batal</button><button type="button" class="btn-primary py-2 px-4" data-ok>OK</button></div></div>`;
      m.querySelector('p').textContent = title;
      const inp = m.querySelector('input');
      if (inp) { inp.placeholder = placeholder || ''; inp.value = value || ''; }
      const done = (v) => { m.remove(); res(v); };
      m.querySelector('[data-ok]').addEventListener('click', () => done(inp ? inp.value.trim() || null : true));
      m.querySelector('[data-no]').addEventListener('click', () => done(inp ? null : false));
      if (inp) inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') m.querySelector('[data-ok]').click(); });
      m.addEventListener('click', (e) => { if (e.target === m) done(inp ? null : false); });
      document.body.appendChild(m);
      if (inp) inp.focus();
    });
  }
  const askText = (t, ph, v) => modalBox(t, true, ph, v);
  const confirmBox = (t) => modalBox(t, false);

  function currentSettings() {
    return { style: state.style, styleSnap: snapGaya(state.style), lang: state.lang, durSec: state.durSec, ratio: state.ratio, charMode: state.charMode,
      voice: $('voice').value, tone: $('tone').value,
      adv: JSON.parse(JSON.stringify(adv)), colors: [$('adv-c1').value, $('adv-c2').value, $('adv-c3').value] };
  }
  // Snapshot pengaturan di naskah (story.adv) → bentuk state panel.
  function advStateFromSnapshot(s) {
    s = s || {};
    const known = ADV_OPTS.location.some(([v]) => v === (s.location || ''));
    return { mode: s.mode || 'quick', ambient: s.ambient || 'medium', count: s.chars && s.chars.length ? String(s.chars.length) : '',
      chars: (s.chars || []).map(c => Object.assign({}, c)), assets: (s.assets || []).slice(),
      location: known ? (s.location || '') : '__custom__', locationCustom: known ? '' : (s.location || ''),
      culture: s.culture || '', time: s.time || '', weather: s.weather || '', camStyle: s.camStyle || '', camAngle: s.camAngle || '',
      palMode: s.palette ? 'custom' : 'style', textMode: s.textMode || 'title' };
  }
  const clickVal = (grid, val) => { const b = [...$(grid).querySelectorAll('[data-val]')].find(x => x.dataset.val === String(val == null ? '' : val)); if (b) b.click(); return !!b; };
  let suppressApply = false;
  function applySettings(p) {
    if (!p) return;
    suppressApply = true;
    try {
      clickVal('lang-grid', p.lang); clickVal('ratio-grid', p.ratio); clickVal('charmode-grid', p.charMode);
      if (!clickVal('dur-grid', p.durSec)) { clickVal('dur-grid', 'custom'); $('dur-custom').value = String(Math.round(p.durSec / 30) / 2); $('dur-custom').dispatchEvent(new Event('input')); }
      if (p.voice) $('voice').value = p.voice;
      if (p.tone != null && p.tone !== '') $('tone').value = p.tone;
      const a = p.adv || {};
      if (p.colors) ['adv-c1', 'adv-c2', 'adv-c3'].forEach((id, i) => { if (p.colors[i]) $(id).value = p.colors[i]; });
      adv.chars = (a.chars || []).map(c => Object.assign({}, c));
      adv.assets = (a.assets || []).slice(); renderAssets();
      adv.locationCustom = a.locationCustom || ''; $('adv-location-custom').value = adv.locationCustom;
      clickVal('mode-grid', a.mode || 'quick');
      [['adv-ambient', 'ambient'], ['adv-count', 'count'], ['adv-location', 'location'], ['adv-culture', 'culture'], ['adv-time', 'time'], ['adv-weather', 'weather'],
       ['adv-camstyle', 'camStyle'], ['adv-camangle', 'camAngle'], ['adv-palmode', 'palMode'], ['adv-text', 'textMode']].forEach(([g, k]) => clickVal(g, a[k] == null ? '' : a[k]));
      if (pastikanGaya(p.style, p.styleSnap)) { state.style = p.style; activeFamily = 'all'; renderStyles(); }
      else notify('Gaya di pengaturan ini tidak ada di perangkat ini (gaya custom, atau katalog gaya belum termuat). Pengaturan lain tetap dimuat.');
      renderPlan();
    } finally { suppressApply = false; }
  }

  function renderPresets() {
    const list = lsGet(PRESET_KEY, []);
    $('preset-select').innerHTML = '<option value="">— pilih preset —</option>' + list.map((p, i) => `<option value="${i}">${esc(p.name)}</option>`).join('');
  }
  $('preset-save').addEventListener('click', async () => {
    const name = await askText('Nama preset', 'mis. Horor Desa 3D');
    if (!name) return;
    const list = lsGet(PRESET_KEY, []).filter(p => p.name !== name);
    list.unshift({ name, settings: currentSettings(), savedAt: Date.now() });
    if (list.length > 20) list.length = 20;
    if (!lsSet(PRESET_KEY, list)) { notify('Penyimpanan browser tidak tersedia, preset tidak tersimpan.'); return; }
    renderPresets(); $('preset-select').value = '0';
    notify(`Preset "${name}" tersimpan di perangkat ini.`);
  });
  $('preset-load').addEventListener('click', () => {
    const p = lsGet(PRESET_KEY, [])[+$('preset-select').value];
    if ($('preset-select').value === '' || !p) { notify('Pilih preset dulu.'); return; }
    applySettings(p.settings);
  });
  $('preset-del').addEventListener('click', async () => {
    const i = $('preset-select').value; const list = lsGet(PRESET_KEY, []);
    if (i === '' || !list[+i]) { notify('Pilih preset yang mau dihapus.'); return; }
    if (!(await confirmBox(`Hapus preset "${list[+i].name}"?`))) return;
    list.splice(+i, 1); lsSet(PRESET_KEY, list); renderPresets();
  });
  renderPresets();

  const seriesDB = {
    _open() { return new Promise((res, rej) => { const rq = indexedDB.open('msb_series', 1); rq.onupgradeneeded = () => rq.result.createObjectStore('series', { keyPath: 'id' }); rq.onsuccess = () => res(rq.result); rq.onerror = () => rej(rq.error); }); },
    async _tx(mode, fn) { const db = await this._open(); return new Promise((res, rej) => { const tx = db.transaction('series', mode); const out = fn(tx.objectStore('series')); tx.oncomplete = () => res(out && out.result); tx.onerror = () => rej(tx.error); }); },
    all() { return this._tx('readonly', s => s.getAll()); },
    get(id) { return this._tx('readonly', s => s.get(id)); },
    put(r) { return this._tx('readwrite', s => s.put(r)); },
    del(id) { return this._tx('readwrite', s => s.delete(id)); }
  };
  async function refreshSeries(selectId) {
    let list = [];
    try { list = (await seriesDB.all()) || []; } catch (e) { $('series-info').textContent = 'Penyimpanan seri tidak tersedia di browser ini.'; return; }
    list.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    $('series-select').innerHTML = '<option value="">— pilih seri —</option>' + list.map(r => `<option value="${esc(r.id)}">${esc(r.name)} (${(r.episodes || []).length} ep)</option>`).join('');
    if (selectId) $('series-select').value = selectId;
    showSeriesInfo(list.find(r => r.id === $('series-select').value));
  }
  function showSeriesInfo(r) {
    $('series-info').textContent = r ? `${r.episodes.length} episode · gaya ${(STYLES.find(s => s.key === r.style) || r.styleSnap || styleOf(r.style)).label} · terakhir: "${(r.episodes[r.episodes.length - 1] || {}).title || '-'}"${r.charImg ? '' : ' · belum ada gambar lembar karakter'}` : '';
  }
  $('series-select').addEventListener('change', async () => { try { showSeriesInfo(await seriesDB.get($('series-select').value)); } catch (e) {} });

  async function summarizeStory() {
    const fallback = story.scenes.map(s => s.narration).join(' ').slice(0, 700);
    try {
      const result = await callGemini(TEXT_MODEL, {
        contents: [{ parts: [{ text: 'Episode title: ' + story.title + '\nNarration in order:\n' + story.scenes.map((s, i) => (i + 1) + '. ' + s.narration).join('\n') }] }],
        systemInstruction: { parts: [{ text: 'Summarize this episode so the NEXT episode of the series can continue it. English, max 120 words, plain prose: the main events in order, where each character ended up, open mysteries or the cliffhanger, and exactly where the story stopped. No preamble.' }] }
      });
      const t = (result?.candidates?.[0]?.content?.parts?.[0]?.text || '').trim();
      return t || fallback;
    } catch (e) { return fallback; }
  }
  $('series-save').addEventListener('click', async () => {
    if (!story) return;
    const btn = $('series-save'); const orig = btn.innerHTML;
    try {
      let rec = story.seriesId ? await seriesDB.get(story.seriesId) : null;
      if (!rec) {
        const name = await askText('Nama seri baru (naskah ini jadi Episode 1)', 'mis. Misteri Rumah Tua', story.title);
        if (!name) return;
        rec = { id: 'sr-' + Date.now(), name, episodes: [] };
      }
      btn.disabled = true; btn.innerHTML = '<span class="loader mr-1" style="width:14px;height:14px;border-width:2px"></span>Meringkas...';
      const n = story.episode || (rec.episodes.length + 1);
      const summary = await summarizeStory();
      rec.episodes = rec.episodes.filter(e => e.n !== n).concat([{ n, title: story.title, summary, savedAt: Date.now() }]).sort((a, b) => a.n - b.n);
      Object.assign(rec, { style: story.style, styleSnap: snapGaya(story.style), adv: story.adv, lang: story.lang, ratio: story.ratio, charMode: story.charMode, voice: story.voice, tone: story.toneIdx,
        targetSec: story.targetSec, characterSheet: story.characterSheet, charImg: story.charImg || rec.charImg || null, updatedAt: Date.now() });
      await seriesDB.put(rec);
      story.seriesId = rec.id; story.episode = n;
      await refreshSeries(rec.id);
      notify(`Tersimpan sebagai Episode ${n} dari seri "${rec.name}" di perangkat ini.` + (rec.charImg ? '' : ' Tips: buat gambar lembar karakter dulu lalu simpan lagi, supaya episode berikutnya memakai tokoh yang sama persis.'));
    } catch (err) {
      console.error(err);
      notify('Gagal menyimpan seri: ' + err.message);
    } finally { btn.disabled = false; btn.innerHTML = orig; }
  });
  $('series-continue').addEventListener('click', async () => {
    let rec = null;
    try { rec = await seriesDB.get($('series-select').value); } catch (e) {}
    if (!rec) { notify('Pilih seri dulu.'); return; }
    applySettings({ style: rec.style, styleSnap: rec.styleSnap, lang: rec.lang, durSec: rec.targetSec, ratio: rec.ratio, charMode: rec.charMode, voice: rec.voice, tone: rec.tone,
      adv: advStateFromSnapshot(rec.adv), colors: rec.adv && rec.adv.palette });
    state.series = rec;
    $('series-banner').innerHTML = `<b>Melanjutkan seri "${esc(rec.name)}" — Episode ${rec.episodes.length + 1}.</b><br>Tulis arah episode ini di kolom Ide (boleh dikosongkan supaya AI melanjutkan sendiri), lalu klik Buat Naskah. Tokoh, gaya, suara & pengaturan memakai seri ini.`;
    $('series-banner').classList.remove('hidden');
    $('topic').value = ''; $('topic').placeholder = 'Arah episode berikutnya, mis. rahasia di sumur tua akhirnya terungkap';
    $('topic').focus();
  });
  $('series-del').addEventListener('click', async () => {
    let rec = null;
    try { rec = await seriesDB.get($('series-select').value); } catch (e) {}
    if (!rec) { notify('Pilih seri yang mau dihapus.'); return; }
    if (!(await confirmBox(`Hapus seri "${rec.name}" (${rec.episodes.length} episode) dari perangkat ini? Ekspor file seri dulu kalau masih mau disimpan.`))) return;
    await seriesDB.del(rec.id);
    if (state.series && state.series.id === rec.id) { state.series = null; $('series-banner').classList.add('hidden'); }
    refreshSeries();
  });
  $('series-export').addEventListener('click', async () => {
    let rec = null;
    try { rec = await seriesDB.get($('series-select').value); } catch (e) {}
    if (!rec) { notify('Pilih seri yang mau diekspor.'); return; }
    const slug = String(rec.name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'seri';
    downloadText(JSON.stringify({ app: 'motion-storyboard-series', version: 1, series: rec }), `seri-${slug}.json`, 'application/json');
  });
  $('series-import-btn').addEventListener('click', () => $('series-import').click());
  $('series-import').addEventListener('change', async (e) => {
    const f = e.target.files && e.target.files[0]; e.target.value = '';
    if (!f) return;
    try {
      const js = JSON.parse(await f.text());
      const rec = js && js.app === 'motion-storyboard-series' ? js.series : null;
      if (!rec || !rec.id || !rec.name || !Array.isArray(rec.episodes)) throw new Error('Ini bukan file seri Motion Storyboard.');
      if (rec.charImg && !/^[A-Za-z0-9+/=]+$/.test(rec.charImg)) rec.charImg = null;
      rec.updatedAt = Date.now();
      await seriesDB.put(rec);
      await refreshSeries(rec.id);
      notify(`Seri "${rec.name}" (${rec.episodes.length} episode) berhasil diimpor.`);
    } catch (err) { notify('Gagal impor: ' + err.message); }
  });
  refreshSeries();

  // ---- LOGIN (lisensi via GAS + Sheet "Licenses"; backend di folder gas/) ----
  // APP_SECRET publik-by-design (sama dengan Script Property APP_SECRET). Yang melindungi akses = email AKTIF di Sheet.
  const LOGIN_CFG = {
    SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbyMuXA4eSmvQg_CDss9JIsJnhmxt8DG3vuNRDp5Lmn4srj3AGw03jKZSbau_mMvOpRq/exec',
    APP_SECRET: 'mYstbQ528iBELKLTnQ2vlMMPlmFi',
    BUY_URL: 'https://lynk.id/arullagi/xl15819jgrz1',
    TUTORIAL_URL: 'https://youtu.be/R9FhYdeQsyw'
  };
  (function initLogin() {
    const store = {
      get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
      set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
      del(k) { try { localStorage.removeItem(k); } catch (e) {} }
    };
    let device = store.get('msb_device');
    if (!device) {
      device = (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12) + Math.random().toString(36).slice(2, 12));
      store.set('msb_device', device);
    }
    const ERR = {
      NOT_FOUND: 'Email ini belum terdaftar sebagai pembeli. Pakai email yang sama dengan saat membeli di Lynk.id.',
      INACTIVE: 'Akses untuk email ini sedang nonaktif. Hubungi admin.',
      RATE_LIMITED: 'Terlalu sering mencoba. Tunggu 1 menit lalu coba lagi.',
      BAD_REQUEST: 'Format email tidak valid.',
      FORBIDDEN: 'Aplikasi belum tersambung ke server lisensi. Hubungi admin.',
      NETWORK: 'Tidak bisa menghubungi server. Cek koneksi internet lalu coba lagi.'
    };
    const api = async (action, email) => {
      if (!LOGIN_CFG.SCRIPT_URL) return { ok: false, code: 'FORBIDDEN' };
      const q = `action=${action}&email=${encodeURIComponent(email)}&device=${encodeURIComponent(device)}&app_secret=${encodeURIComponent(LOGIN_CFG.APP_SECRET)}`;
      const res = await fetch(`${LOGIN_CFG.SCRIPT_URL}?${q}`);
      return res.json();
    };
    const overlay = $('login-overlay'), emailIn = $('login-email'), errEl = $('login-error'), loadEl = $('login-loading'), btn = $('login-btn');
    let timer = null;
    const showErr = (m) => { errEl.textContent = m; errEl.classList.remove('hidden'); };
    const busy = (on) => { loadEl.classList.toggle('hidden', !on); btn.disabled = on; };
    function openApp(email) {
      overlay.classList.add('hidden');
      $('user-email').textContent = email;
      $('user-bar').classList.remove('hidden');
      $('user-bar').classList.add('flex');
      if (!timer) timer = setInterval(guard, 60000);
    }
    function backToLogin(msg) {
      clearInterval(timer); timer = null;
      store.del('msb_email');
      $('user-bar').classList.add('hidden');
      overlay.classList.remove('hidden');
      if (msg) showErr(msg);
    }
    async function guard() {
      const email = store.get('msb_email');
      if (!email || document.visibilityState !== 'visible') return;
      try {
        const d = await api('checkSession', email);
        if (!d.ok && d.code === 'KICKED') backToLogin('Sesi berakhir: akun ini dipakai login di perangkat lain.');
        else if (!d.ok && (d.code === 'NOT_FOUND' || d.code === 'INACTIVE')) backToLogin(ERR[d.code]);
      } catch (e) { /* jaringan putus sesaat: biarkan tetap masuk */ }
    }
    document.addEventListener('visibilitychange', guard);
    btn.addEventListener('click', async () => {
      errEl.classList.add('hidden');
      const email = emailIn.value.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showErr(ERR.BAD_REQUEST); return; }
      busy(true);
      try {
        const d = await api('login', email);
        if (d.ok) { store.set('msb_email', email); openApp(email); }
        else showErr(ERR[d.code] || 'Login gagal. Coba lagi.');
      } catch (e) { showErr(ERR.NETWORK); }
      busy(false);
    });
    emailIn.addEventListener('keydown', (e) => { if (e.key === 'Enter') btn.click(); });
    $('logout-btn').addEventListener('click', async () => {
      const email = store.get('msb_email');
      if (email) { try { await api('logout', email); } catch (e) {} }
      backToLogin('');
    });
    document.querySelectorAll('[data-tutorial]').forEach(b => b.addEventListener('click', () => { try { window.open(LOGIN_CFG.TUTORIAL_URL, '_blank', 'noopener'); } catch (e) {} }));
    if (LOGIN_CFG.BUY_URL) {
      $('login-buy').classList.remove('hidden');
      $('buy-btn').addEventListener('click', () => { try { window.open(LOGIN_CFG.BUY_URL, '_blank', 'noopener'); } catch (e) {} });
    }
    const saved = store.get('msb_email');
    if (saved) {
      emailIn.value = saved;
      busy(true);
      api('checkSession', saved)
        .then(d => { if (d.ok) openApp(saved); else if (d.code === 'KICKED') backToLogin('Sesi berakhir: akun ini dipakai login di perangkat lain.'); else store.del('msb_email'); })
        .catch(() => openApp(saved))
        .finally(() => busy(false));
    }
  })();
});
