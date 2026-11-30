'use strict';

window.studioExamples = (() => {
 const colors = ['#7b58a7', '#257979', '#b63370', '#5b3b7c', '#efab63'];
 const arc = (x, y, r) => `M${x-r} ${y}a${r} ${r} 0 1 0 ${r*2} 0a${r} ${r} 0 1 0 ${-r*2} 0`;
 const oval = (x,y,rx,ry) => `M${x-rx} ${y}a${rx} ${ry} 0 1 0 ${rx*2} 0a${rx} ${ry} 0 1 0 ${-rx*2} 0`;
 const repeat = (n, fn) => Array.from({length:n}, (_, index) => fn(index)).join(' ');
 const leaf = 'M45 124Q32 49 145 23Q147 110 45 124Z';
 const stem = 'M28 141Q76 93 137 35';
 const veins = 'M62 108L57 83M75 97L112 100M88 83L85 54M102 68L133 65M115 55L117 36';
 const cup = 'M48 56Q52 116 69 119H111Q128 114 132 56M132 63Q165 50 158 82Q151 95 126 92';
 const face = 'M53 73Q49 25 96 24Q145 25 142 74Q139 114 101 134Q65 119 53 73Z';
 const hills = 'M15 126Q50 68 92 106Q124 48 186 92M15 108Q57 39 110 85Q144 52 186 66';
 const blooming = (x,y,r) => repeat(8,i=>{
  const a=i*Math.PI/4, cx=Math.round(x+Math.cos(a)*r),cy=Math.round(y+Math.sin(a)*r);
  return `M${x} ${y}Q${cx-13} ${cy-13} ${cx} ${cy}Q${cx+13} ${cy+13} ${x} ${y}`;
 });
 const hatch = (x,y,n,spacing,length) => repeat(n,i=>`M${x+i*spacing} ${y}l${length} ${-length}`);
 const dots = (x,y,n) => repeat(n,i=>arc(x+(i*17)%91,y+(i*19)%55,1.25));
 const tile=(x,y)=>`M${x} ${y}h43v35h-43Z`;
 const tiles = repeat(6,i=>tile(23+(i%3)*56,37+Math.floor(i/3)*52));
 const box = 'M40 57L84 36L121 60L77 83Z M40 57V108L77 132L121 107V60M77 83V132';
 const eyes = 'M61 72Q73 61 87 72Q73 82 61 72M105 72Q117 61 131 72Q117 82 105 72';
 const petals = blooming(99,67,46);
 const skyline = 'M15 122H185M22 122V82H52V122M54 122V65H75V122M77 122V40H111V122M113 122V76H145V122M147 122V58H177V122';
 const branch = 'M24 132Q72 98 160 32M55 111L44 72M76 94L110 95M104 72L94 43M133 53L152 49';
 const keys = 'M36 57a12 12 0 1 0 24 0a12 12 0 1 0-24 0M56 64L116 124L126 118L120 111L125 105L64 55M76 40a12 12 0 1 0 24 0a12 12 0 1 0-24 0M93 49L146 103L156 94L150 88L155 83L102 37';
 const panels = 'M22 23H90V71H22Z M106 23H174V71H106Z M22 82H90V130H22Z M106 82H174V130H106Z';
 const lamp = 'M67 58L83 28H115L132 58Z M99 58V117M68 118Q98 97 130 118Z';
 const windowPane = 'M104 38H175V107H104Z M139 38V107M104 70H175';
 const road = 'M16 139L94 58L182 139M96 64L96 72M94 81L92 91M91 107L89 129';
 const swirl = 'M98 77c8-9 19 0 13 11c-9 17-35 11-40-5c-8-26 24-43 46-32c38 18 25 64-9 76c-48 17-79-26-70-61c9-39 53-56 89-39';
 const sail = 'M90 32V111M94 35L142 99H94Z M87 46L55 99H87Z M45 108H151L130 125H68Z';
 const strip = 'M18 34H182V116H18Z M72 34V116M127 34V116';
 const repeatMarks=repeat(10,i=>`M24 ${20+i*12}Q${66+(i%3)*10} ${11+i*12} 175 ${23+i*12}`);
 const r = (a,b,c,first,second,third) => ({ steps:[a,b,c], captions:[first,second,third] });
 const lessons = [
  r('M24 21H176M24 131H176',repeatMarks,repeat(3,i=>`M24 ${56+i*24}Q70 ${47+i*24} 175 ${59+i*24}`),'Set your start and finish edges.','Pull ten long marks in a single pass.','Pick the three that flowed most easily.'),
  r(oval(90,57,43,12),cup,'M48 56Q52 44 90 44Q127 44 132 56','Find the widest part of the rim.','Trace around the outside of the cup.','Connect the end back to the starting point.'),
  r('M18 35H181M18 77H181M18 119H181',repeat(7,i=>`M${22+i*18} 49l9-15M${22+i*18} 90l12-19M${22+i*18} 136l15-22`),'M25 105H167','Make three rows.','Repeat the same mark slowly, then faster.','Compare the spacing between strokes.'),
  r(stem,leaf,'M45 124Q104 117 145 23','Find the center vein.','Draw the leaf edge with a light line.','Press harder only along the edge you want to emphasize.'),
  r('M15 75H183','M20 75C20 38 55 55 46 75S56 114 65 76 '+arc(87,75,12),'M104 85l9-23 9 23 9-23 10 23M151 86V62H177V87','Lay out a line to work across.','Start with a curve and a circle.','Alternate sharp turns with smooth marks.'),
  r('M15 122H185M21 86H176',skyline,'M23 122H55V70M78 121V40H112M149 121V58','Place the ground and distant roofline.','Outline building silhouettes from front to back.','Use a stronger line on the closest edges.'),
  r(oval(88,49,45,12)+' '+oval(88,112,25,9)+' M42 47H133V114H42Z',cup,'M49 56Q90 75 132 56','Align two ellipses inside a rectangle.','Use those forms to shape the sides and handle.','Strengthen the front curve of the rim.'),
  r('M13 37H185',box+' M132 46l20-12 25 13-23 12ZM132 46v19l22 12 23-12V47M154 59v18','M123 101l27-13 25 13-26 15ZM123 101v20l26 15 26-15v-20','Set an eye-level line.','Build three-dimensional boxes at different positions.','Check which top or side planes you can see.'),
  r('M99 19V136 '+oval(99,43,28,8)+' '+oval(99,110,42,11),'M71 43Q73 63 56 106Q59 126 99 128Q139 126 142 106Q125 63 127 43',oval(99,44,22,5),'Sketch a centerline and stacked ellipses.','Connect the outside edges with matching curves.','Check both sides against the centerline.'),
  r(arc(48,103,24)+' '+arc(151,103,24),'M48 103L80 69L112 104Z M80 69L130 68L151 103L112 104M71 63H89','M130 68L126 55H142 '+arc(112,104,8),'Start with circles for the wheels.','Build the frame from triangles.','Add the handlebars and pedal.'),
  r('M57 81L110 85L111 117L63 124Z M121 84L146 76L145 119L120 114Z','M55 37V78L116 87L151 72L91 63L55 73M56 78L56 130M115 87V132M151 72V120M91 64V109','M55 37L91 26L91 62M56 58L91 47','Block in the empty shapes between the legs.','Trace the seat and legs around those spaces.','Add the backrest and check the empty gaps.'),
  r(arc(99,28,13)+' M99 27L63 62H134Z '+oval(98,122,30,10),lamp,'M75 64L58 84M120 64l17 20M99 65v22','Try a sphere, cone, and cylinder.','Join those shapes into a lamp silhouette.','Add light marks and a grounded base.'),
  r('M32 27L76 52M66 33L77 52L56 54',arc(110,84,36)+' '+oval(130,123,42,8),'M103 56Q82 66 84 87','Draw an arrow showing the light direction.','Place the object and put its shadow on the far side.','Keep the surface that faces the light brightest.'),
  r(repeat(7,i=>`M${15+i*24} 65h21v26h-21Z`),repeat(5,i=>hatch(43+i*23,87,2+i,Math.max(2,7-i),12)),hatch(163,87,6,2,16),'Draw seven equal spaces.','Increase the density of your marks from left to right.','Keep the first space white and make the last darkest.'),
  r('M19 120H181M37 33L61 55',arc(92,78,37)+' '+oval(124,120,46,9),'M66 95Q98 116 124 93 '+hatch(108,123,8,4,7),'Place a light arrow over the table line.','Draw the sphere and an elongated shadow.','Darken where the sphere touches the table.'),
  r(oval(102,42,47,13)+' '+oval(102,115,47,13),'M55 42V113M149 42V113 '+hatch(92,109,9,4,19),'M116 54V114M121 53V115M126 52V117','Use two ellipses to establish the cylinder.','Keep the light band open and add a midtone band.','Place the darkest band before the far edge.'),
  r(oval(85,51,38,9),cup+' '+hatch(60,112,11,4,21),'M118 65Q120 92 112 105','Outline the rim and mug.','Shade the mug with a broad dark value.','Leave a thin light strip at the far edge.'),
  r('M22 119H179M24 32l42 18',arc(69,88,30)+' M104 77H148V119H104Z','M72 117l30 10 18-7M145 116l26 11 10-3 '+hatch(111,115,6,4,12),'Use one arrow for your light source.','Draw a round object and a box.','Point both cast shadows in the same direction.'),
  r('M20 46H180V111H20Z',hatch(25,105,8,10,25)+' '+hatch(90,105,14,4,27),hatch(112,105,17,3,27),'Outline a rectangle.','Use parallel marks and shrink the gaps as you move right.','Add more of the same marks to the dark end.'),
  r('M98 55Q58 27 45 77Q40 124 76 129Q91 128 98 125Q126 139 146 104Q161 62 131 52Q117 44 98 55Z','M98 55Q97 38 112 27 '+hatch(83,121,12,4,21),'M91 107l26 16M99 99l27 17M108 93l25 16M116 87l24 13','Draw the apple as a rounded silhouette.','Hatch around the lower right curve.','Cross the hatch marks only in the darkest part.'),
  r('M26 61H175V116H26Z',dots(38,62,26),dots(79,61,43),'Mark the area you want to shade.','Scatter dots with lots of room between them.','Place extra dots where the value should deepen.'),
  r(box,'M47 68l23 15M47 80l23 14M47 94l23 15M81 92l34-20M81 104l34-20','M81 116l34-20M52 53l22 13M63 47l23 14','Outline a wooden box.','Draw the grain in the direction of each face.','Add darker grain to the face in shade.'),
  r('M24 47Q93 19 173 48L164 122H36Z','M49 48Q63 67 44 118M96 37Q80 66 95 121M142 45Q121 79 149 121','M50 76Q54 94 47 112M91 62Q88 92 97 111M133 67Q131 92 146 109','Drape the fabric across a wide shape.','Draw three ridges from the top to the hem.','Shade the valleys and soften the edge of each shadow.'),
  r(tiles,'M28 59l10-9 8 11 13-12M84 63h26M90 52h21M143 60l4-13M151 65l7-17M160 66l6-13','M29 112l22-15M37 117l22-16M85 105q10-12 23 0m-24 9q10-9 25 0M146 104q8-12 21 0m-23 13q10-12 23 0','Divide the page into six tiles.','Try stone, metal, and fur in the first row.','Use reflections, grain and folds for glass, wood and fabric.'),
  r('M42 27H138V122H42Z M39 79H139M89 25V130',cup,oval(90,56,42,9),'Mark the height and width in a box.','Draw the mug inside the proportions you measured.','Compare the level of the rim and the base.'),
  r('M43 51L124 122M83 35L153 101M51 106L132 59',keys,'M39 110a12 12 0 1 0 24 0a12 12 0 1 0-24 0M61 103l32-20m6-4 28-17 7 10-26 16','Use centerlines for three crossing keys.','Outline the two clearest silhouettes.','Break the line of the key that runs behind another.'),
  r('M25 110Q67 96 93 57L155 68Q157 95 178 108','M24 108Q52 106 78 71L98 47L154 56L158 89Q164 103 176 107L175 123H26Z','M31 114H172M87 79l23 2M96 69l21 3','Find the long gesture from the toe to the ankle.','Wrap the silhouette around that line.','Mark the sole and place only a few laces.'),
  r('M99 16V139M64 62H134M53 120H145','M87 30H111V56Q137 63 139 85V120Q101 134 61 120V85Q63 64 87 56Z',oval(99,31,13,4)+' M71 81V114','Mark the vertical axis, shoulder and base.','Mirror the left and right curves around the axis.','Add an open rim and a narrow highlight.'),
  r('M18 124H182M23 46H82V117H23Z M80 65H119V116H80Z M114 87H176V117H114Z','M24 46L74 36L81 103L28 117Z '+cup,'M115 103L163 88L177 103L130 120Z','Block in three objects as large shapes.','Draw the book and cup as neighboring silhouettes.','Add a pencil case in the foreground.'),
  r('M16 125H183M49 43H86V112H49Z M78 64H126V113H78Z M123 91H159V120H123Z','M51 37H76V51Q88 62 85 115H44Q40 63 51 51Z '+arc(141,107,19),'M86 77H122L118 115H88Z '+hatch(95,109,5,4,11),'Place a bottle, cup, and fruit as overlapping masses.','Outline the tallest and closest shapes.','Darken the cup to draw attention to it.'),
  r(stem,leaf,veins,'Start at the stem and follow the center vein.','Draw the edge around the structure.','Branch smaller veins outward.'),
  r(arc(99,67,16),petals,'M99 82V132l24-20M100 108L77 95','Mark the center of the flower.','Build petals around it and overlap their bases.','Draw the stem and a leaf beneath the bloom.'),
  r('M23 133Q83 94 166 23',branch,'M45 83l-13-13M95 53l-11-11M143 50l13 8M109 95l13-6','Draw the thickest line from the base to the tip.','Branch out from different points on the stem.','Use lighter strokes and fork the smallest ends.'),
  r('M19 77H182M98 22V133',swirl,'M39 60Q23 97 56 127M66 38Q38 42 32 59','Mark the center and widest point.','Grow the coil outward as the curve widens.','Add a few larger ribs on the shell.'),
  r(stem,leaf+' '+veins,'M54 112L60 94M62 114L71 95M72 110L82 92M83 108L93 87M94 103L104 83','Find the central fold.','Draw the leaf and its supporting veins.','Shade one side of the fold to give it volume.'),
  r('M23 17H178V136H23Z', 'M74 127V34 '+blooming(74,49,24)+' M74 83q-36-16-30 10q16 16 30-10M74 102q31-21 29-6q-10 16-29 6','M103 48H155M99 83H147M98 106H142','Set aside space for a specimen and notes.','Draw one plant large enough to show its structure.','Use short leader lines to label a petal, leaf and stem.'),
  r(face,'M98 25V133M49 72H145M63 92H133M73 109H125',eyes+' M92 74l-4 16h13M87 108Q99 112 111 107','Sketch the head shape.','Mark a centerline and levels for the features.','Place the eyes, then add the nose and mouth.'),
  r('M25 48H170M25 81H170M25 115H170',repeat(3,i=>`M53 ${48+i*32}q14-11 30 0q-16 9-30 0M111 ${48+i*32}q14-11 30 0q-16 9-30 0`),'M53 38q14-9 30 0M111 38q14-9 30 0M53 69l30 6M111 75l30-6M53 105q15 7 30-4M111 101q15 11 30 4','Set up three paired studies.','Keep the eye widths close across each pair.','Change the brow angle to alter the expression.'),
  r('M99 29V119M67 100H132','M90 44L73 94L99 114L126 94L108 44Z M99 71L86 96L111 97Z','M81 98q7-9 15 4M106 102q6-11 15-4','Mark the bridge and the width of the tip.','Build the front and side planes.','Darken the nostrils under the tip.'),
  r('M24 44H174M24 93H174','M24 44Q43 26 63 44Q43 59 24 44M75 44Q95 57 116 44M128 44Q149 31 169 44M28 94Q48 78 68 94Q47 111 28 94M106 94Q126 84 153 95','M32 44h24M34 95q15 5 28 0M115 96l24 0','Place five studies along two guide lines.','Change the corners and opening for each mouth.','Use darker inner edges where the lips part.'),
  r(repeat(5,i=>arc(26+i*36,45+(i%2)*13,7)), 'M25 55L29 94L16 130M29 94L43 121M24 68L10 90M24 68L41 65M62 67L65 101L50 128M65 101L72 125M62 80L44 77M62 80L78 91M99 55L91 86L100 127M91 86L80 114M99 69L111 58M99 69L90 57','M133 67L139 90L156 97L143 129M139 90L126 123M133 77L152 84M169 55L166 87L181 114M166 87L155 124M169 68L183 72','Mark where each head sits.','Use a quick spine, then add the limbs.','Check that each pose has a different weight shift.'),
  r(face+' M98 25V132M51 72H144',eyes+' M91 78l-5 17h14M83 108q18 10 32-2','M45 77Q25 23 97 14Q164 23 149 76M56 83Q56 115 93 130 '+hatch(65,111,5,4,12),'Build the head and mark the features.','Adjust one feature to convey the mood.','Use darker edges around your point of focus.'),
  r(strip,'M21 96H68M76 76H123M131 53H179','M30 96L23 112M47 96L57 112M87 76L75 110M105 76L122 111M144 53L135 103M155 53L176 104','Make three small panels.','Put the horizon low, in the middle, and high.','Draw short roads to compare how the viewpoint changes.'),
  r('M101 74m-2 0h4m-2-2v4 M20 19L101 74L181 18M18 133L101 74L183 133','M62 46H144V105H62Z M20 19L62 46M181 18L144 46M18 133L62 105M183 133L144 105','M67 126L102 107L137 126M77 121L132 122','Choose one vanishing point.','Build the room by following the lines toward the point.','Add a rug on the floor using the same direction.'),
  r('M18 58H181',road,'M28 124v-41l-12 28h25l-13-28M57 94V67L47 86h21L57 67M77 76V61l-5 10h11Z M153 112V76l-13 23h26Z','Mark the horizon.','Draw the road and shorten the lane marks into the distance.','Scale the trees down as they get farther away.'),
  r('M15 51H184M28 51L103 77L175 51M28 51L103 126L175 51','M103 77V126M62 62V88L103 126L148 83V62Z','M111 85l28-10m-28 20 28-11m-28 21 25-14','Put one vanishing point on each side of the horizon.','Build both walls from the same central corner.','Align windows to the same points.'),
  r(hills,'M24 117V87L12 111H36Z M143 81V64L136 77H150Z','M16 135Q62 108 102 134Q144 104 186 130','Sketch hills as overlapping layers.','Place a large tree in front and a smaller tree behind.','Use a darker line for the closest hill.'),
  r('M16 126L99 82L180 124 '+windowPane,'M43 72Q39 52 55 51H75Q91 53 89 83L101 87V114H42V88Z','M44 114v13M97 114v13M64 112V78 '+hatch(45,109,8,4,15),'Establish the floor and window.','Set the reading chair where the window light lands.','Use shadow beneath the seat to ground the chair.'),
  r('M23 45H175M23 98H175','M25 39l14-12m9 14q15-26 28 0m8 0 15-17 12 17m10 0q12 10 23-7m8 9h23 M26 91q17-11 25 2m6 2h22m8-2 12-15 8 15m10 2q13-25 23 0m10 3 24-16','M35 114h31M81 114h30M128 114h30','Set up two rows for marks.','Try ten shapes, taps, curves, or textures.','Circle or underline three you want to develop.'),
  r(repeat(5,i=>arc(37+i*31,38,12)),'M34 109Q63 63 99 96T168 85M35 112Q94 143 168 81','M54 111Q94 79 139 111','Choose five colors that fit the feeling.','Block in broad abstract shapes with two or three colors.','Use the strongest color as a small accent.'),
  r('M19 35H182M19 123H182','M49 69V112 '+blooming(49,71,22)+' M99 58l22 16-22 16-22-16Z M99 91V112','M150 109Q175 74 150 52M145 73Q125 48 144 52Q170 42 165 68Q170 83 145 73','Start with three equally sized spaces.','Draw a careful flower and a geometric version.','Use looser marks for the expressive version.'),
  r('M20 23H179V131H20Z',leaf,'M24 31H175M23 43H99M145 44H176M22 57H77M150 58H178M22 75H58M133 91H175M23 96H43M102 111H177M22 122H31M82 124H176','Start with a broad background.','Find the silhouette you want to leave blank.','Shade around the silhouette to make it appear.'),
  r('M17 110H181','M24 104Q40 76 63 104 M86 100Q100 117 114 100L111 83H89Z M139 104L152 72L171 104Z','M28 92L40 75L52 91M94 78q8-11 14 0M146 91l9-7 8 9','Choose one memory to translate into shapes.','Use three simple symbols for its strongest details.','Add just enough marks to make each symbol readable.'),
  r(strip,'M24 101Q43 52 65 89M81 101Q105 48 120 89M135 101Q154 64 176 89','M34 46l11 10 11-10M90 46l11 10 11-10M144 46l11 10 11-10','Divide the page into three matching formats.','Give each piece a unique silhouette.','Repeat one motif or mark across all three.'),
  r(strip,'M27 100L47 49L64 101M82 101L100 68L119 101M136 101L171 54L171 101','M24 108h44M79 108h44M134 108h44','Write one sentence for your theme.','Try three tiny layouts with different focal positions.','Pick the layout that communicates your theme most clearly.'),
  r(strip,'M32 95l12-33 16 33Z M82 95h36M82 81h36M82 66h36M137 95q20-38 39 0','M31 105h34M85 105h30M140 105h29','Make three small boxes for your references.','Extract a shape, a value range, and a mood cue.','Note how each cue serves your own idea.'),
  r('M21 22H179V136H21Z M23 74H176','M29 127L81 51L131 127Z M111 127L147 76L172 127Z','M22 132L95 74L180 131','Mark the canvas and horizon.','Block in the main masses using large simple shapes.','Check spacing and perspective before adding details.'),
  r('M26 29l36 22M52 38l10 13-15 1', 'M26 124L78 58L130 124Z M113 123L148 76L180 123Z','M36 110l20-11m-12 17 20-12 '+hatch(110,120,9,4,11)+' '+dots(68,85,15),'Pick one direction for the light.','Decide which planes should turn away into shadow.','Use distinct marks for three materials.'),
  r('M24 23H89V125H24Z M107 23H175V125H107Z','M34 103L52 50L77 103Z M116 103L142 49L166 103Z','M124 102H163M128 96h30M132 90h19','Make a small before-and-after comparison.','Adjust one proportion or edge in the second drawing.','Strengthen one focal contrast and compare the results.'),
  r('M35 17H165V126H35Z','M43 114l39-53 25 40 25-32 25 45 '+arc(111,52,13),'M73 137H127M44 114H156','Check the crop and leave a margin around the work.','Finish the focal area and simplify competing details.','Add a title and export a copy for your portfolio.')
 ];
 const activities = [
  r(arc(100,76,53)+' '+arc(100,76,19),blooming(100,76,51),arc(100,76,9)+' '+blooming(100,76,31),'Draw two circles as guides.','Repeat one petal as you move around the center.','Fill the gaps with a smaller repeating mark.'),
  r('M18 25H182V128H18Z M130 28V126',hills,'M24 36h46M144 96h29m-29 9h29m-29 9h24','Divide the postcard into picture and message space.','Sketch one landmark or detail you remember.','Leave a place for a few words or a stamp.'),
  r('M27 102H175M35 47H166', 'M39 109L78 58L100 84L124 47L165 109Z '+arc(136,43,13),'M29 121h139','Pick one photo and identify its largest shapes.','Trace a simplified outline and close each color area.','Leave the inside as blank as a coloring-book page.'),
  r(arc(48,89,13)+' M25 108h143','M62 89L85 63L112 89Z '+arc(131,75,14),'M84 62L127 39L172 61V111H89Z','One person draws a circle or line.','The other adds a shape that touches it.','Trade turns until you recognize a scene.'),
  r('M49 22H150V133H49Z','M72 127Q51 98 67 72Q43 32 88 29Q141 28 144 69Q139 90 127 94Q132 123 104 129Q83 123 93 106Q105 103 110 96Q94 98 97 87Q106 76 106 70Q91 76 81 68','M81 68Q80 62 91 58','Start at the neck or outer edge.','Keep the pen down as you loop through the face.','Finish wherever the line naturally stops.'),
  r('M42 86Q90 64 158 84Q151 132 100 132Q55 135 42 86Z',windowPane+' M100 101H132V130H100Z','M60 112h36v10H60Z M75 112V92l-8 11h16Z','Choose a recognizable object as your outer shell.','Sketch an opening so the tiny room can be seen.','Add small furniture to show how tiny it is.'),
  r(tiles,'M29 52l17 13 13-14M84 63h28M142 63l16-16 8 16','M31 112q13-15 26 0M85 102l24 14M141 108h27','Make boxes for the textures you find.','Use different marks for rough, smooth, and sharp.','Write the source beside each swatch.'),
  lessons[49],
  r('M25 75Q45 39 65 79T106 79T150 72','M32 62L18 44M69 70Q60 26 89 35Q115 44 108 76M122 87q-8 29 28 34','M41 90l-8 17m22-15 5 17m97-31 18-13','Set a three-minute timer.','Follow the continuous line with curves and loops.','Fill a few empty spots with small marks.'),
  r('M35 22H162V132H35Z M43 47H151',blooming(78,85,26)+' M110 78h40m-38 10h34m-34 10h38','M43 119h109M56 120l7-8 8 8 8-8 8 8 8-8 8 8','Leave space for a title and a small drawing.','Add one sketch and a few lines about the day.','Repeat a pattern along the bottom edge.'),
  r('M45 80Q45 48 81 45Q120 42 131 78Q132 114 94 122Q51 128 45 80Z','M33 82Q39 32 82 33Q128 20 148 78Q143 126 97 136','M155 53l12-12m-5 33 22-3m-31 21 20 16','Start with one loose painted shape.','Look for an image along its edge.','Use ink around the color to bring that image forward.'),
  r('M27 120H175M52 121Q64 76 57 48M101 122V62M145 122Q135 96 147 44',blooming(58,41,24)+' '+blooming(101,58,31)+' '+blooming(148,40,22),'M48 104l-15-14m67 17 28-20m12 19 24-10','Sketch three stems of different heights.','Give each plant an imaginary bloom.','Add impossible leaves or a glow to make them feel unusual.'),
  r('M25 118H177','M43 115Q42 81 68 78Q82 79 85 55Q92 25 112 38Q130 45 126 72Q134 89 151 107Z','M92 79q12 8 22 0','Pick a real object and start at one edge.','Follow the outline slowly while looking mostly at the object.','Add one interior line you actually observed.'),
  r('M20 78H180','M23 78l15-19 10 27 12-48 15 62 16-24 15 11 17-41 9 52 20-22 15 16','M23 114v-12m18 12v-20m18 20v-10m18 10v-27m18 27v-15m18 15v-23m18 23v-11m18 11v-32','Listen for the recurring beat.','Translate loud and quiet sounds into tall and short marks.','Add a second line of marks for another instrument.'),
  lessons[52],
  r(arc(99,55,26)+' M64 83H134V114H64Z M77 114l-13 19h24Z M120 114l-12 19h24Z','M84 53h5m20 0h5m-27 12q12 10 23 0M64 90l-22 12m92-12 22 12','M90 29l9-12 9 12','Build a character with a circle, rectangle and triangles.','Add eyes, a mouth and a pose.','Choose one detail that hints at their personality.'),
  r(tiles,'M23 60l19-19 18 19m20 0 19-19 18 19m19 0 19-19 18 19','M26 102q16-20 35 0m21 0q16-20 35 0m21 0q16-20 35 0','Start with a repeating grid.','Draw one pattern across the top row.','Repeat a second pattern between the shapes and keep one motif from each.'),
  r(panels,'M35 61V34L71 49L35 61M118 63l20-20 22 20M36 119q20-39 42 0M118 119h39','M24 34h14m70 0h14m-98 59h14m70 0h14','Draw four panels.','Show a setup, a change, a reaction and a result.','Read left to right and check that each panel advances the story.'),
  r(strip,'M26 49h38v44H26Z M84 49h30v44H84Z M138 49h29v44H138Z','M33 72h16m-8-8v16M93 61l13 10-13 10ZM143 83l9-18 8 18Z','Start a screen recording with your device’s recorder.','Draw a study in one pass, then stop recording.','Replay it and notice where your marks changed pace.'),
  r('M40 22H160V130H40Z M54 42H146',arc(98,78,24)+' M82 82l17-24 17 24Z','M57 115h86','Sketch a cover rectangle with title space.','Give the main idea one clear symbol.','Leave the edges quiet so the title and artwork can stand out.')
 ];
 const random = [
  r('M23 118H175 '+windowPane,'M42 70Q44 53 60 55H81Q94 55 90 83L101 86V112H38V85Z','M49 112v13m43-14v13M110 81q14-22 27-1M145 54l6 9','Mark a corner where you feel at ease.','Add a chair or other shape you associate with comfort.','Use small details to show what makes the spot yours.'),
  r('M102 126V65 '+arc(144,32,13),blooming(102,66,47),'M142 21q-11 10 1 22M100 98q-27-19-33-5m35 16q22-24 35-17','Place the moon and flower stem.','Draw petals spreading around a center.','Add light accents to the edges facing the moon.'),
  r('M26 110L65 36L104 110M48 82h33M107 38H169M138 38V112','M20 119l51-52 35 33 69-51','M33 45l16 13m97 58 28-15','Start with large block initials.','Stretch or overlap parts of the letters.','Repeat a line until the letters become a pattern.'),
  r(arc(99,77,45),'M42 82Q106 48 160 79Q122 111 40 94','M47 40h11m-6-6v12m98 60h11m-6-6v12M84 50q14 10 28 0','Sketch an everyday object inside a planet outline.','Wrap a ring around it or give it a small moon.','Add surface details that hint at the original object.'),
  activities[13],
  r(arc(99,59,27)+' M69 85H129V115H69Z M80 114l-20 22h37Z','M89 54h6m11 0h6m-25 14q14 8 24-2M67 84L45 70M132 83l25-19','M142 41l12 14 11-18','Make a head, body and base from three simple shapes.','Add a face and an unusual pose.','Give the creature one detail that suggests a personality.'),
  r('M65 28H134M69 28V51Q47 62 47 86V115Q99 135 152 115V86Q152 64 130 51V28',sail,'M52 116q43 20 95 0m-6-66 9-10m-25 2 5-11','Draw the outline of a bottle or jar.','Place one small scene inside it.','Add light marks on the glass and a label for the moment.'),
  r('M15 126h167 '+windowPane,'M40 61q49-33 51 22v35H35V84Q36 71 40 61Z','M38 114H93m32-28 14-12 23 9M144 39q19 21 7 36','Sketch a place to sit and a window.','Add one cozy object within reach.','Put something impossible in the view outside.')
 ];
 const challenges = [
  r(strip,'M25 96Q39 58 66 83M80 96Q94 58 121 83M135 96Q149 58 177 83','M84 86Q97 69 119 82M139 88Q152 72 175 82','Draw the same shape three times.','Change the speed and spacing of the marks in each.','Pick the heaviest lines without changing the outline.'),
  r('M19 127H179 M99 28V121',box,'M126 70l18-13 29 18-20 12ZM126 70v22l27 16 20-15V75','Choose a design with a clear outline.','Draw its first viewpoint using construction lines.','Rotate it and repeat a recognizable detail.'),
  r(strip,arc(43,67,16)+' '+arc(99,67,16)+' '+arc(154,67,16),'M26 102h34M82 102h34M137 102h34','Repeat the same thumbnail in three frames.','Group the light areas and midtones.','Make the darkest marks guide the eye to the same focal point.'),
  r('M24 40H177V120H24Z M101 40V120',hatch(33,109,14,4,18),dots(93,54,44),'Draw two adjacent areas without a heavy dividing line.','Try directional hatches for one surface.','Use a different mark and density for its neighbor.'),
  r('M25 125H178M34 86H88V121H34Z M78 57H127V120H78Z M133 79H167V120H133Z', 'M44 81q20-35 40 0M79 60q22-30 47 0M138 80q12-25 24 0','M70 87v26m30 4h25m14 0h25','Arrange three objects on one base line.','Overlap two silhouettes to show depth.','Leave a narrow gap beside the third object.'),
  r(strip,'M43 103V73L32 65M99 103V64l-14-8m14 22 14-9M154 103V61l-17-13m17 28 19-11','M145 52l9-13 11 12M37 75l6-10 7 9','Divide a botanical study into three growth stages.','Repeat one branching rule as the plant develops.','Use the final panel to show the mature specimen.'),
  r(strip,repeat(3,i=>oval(46+i*54,74,16,24)),'M33 68Q40 60 47 69m1 16q6 5 12-1m27-15 15-5m-12 19 13 5m39-16 14-4m-12 19q6-8 13-2','Draw three heads with the same proportions.','Keep the feature placement comparable.','Change brows or mouths to tell a different story in each.'),
  r('M17 68H179M51 35L139 68L176 97M24 128L139 68L172 51','M35 123V48L69 58V108ZM54 112L127 80L161 98Z','M60 112l37-14m-15 12 32-14','Place the focal point off center.','Build two distinct planes with guide lines.','Extend key lines back to check the perspective.'),
  r('M24 24H88V124H24Z M105 24H176V124H105Z','M32 101Q50 44 77 91M116 101Q141 49 165 93','M35 58l15-17 18 15M116 72l22-16 23 18','Make two works in the same format.','Keep a shared rule, like the same recurring shape.','Break a second rule using a different angle or rhythm.'),
  r('M18 24H98V120H18Z M113 25H179V71H113Z M113 79H179V120H113Z','M28 105l27-44 29 44M120 61l22-21 26 21','M122 89h48m-48 8h42m-42 8h48','Place the final work beside a small study.','Choose a thumbnail that shows what changed.','Add a concise wall label explaining one decision.')
 ];
 const subjectDetails = [
  ['Wind caught in a wire','M22 103Q79 40 174 78M41 86l38-12m25 0 32 9','Stretch a long bent wire across the page.','Add lighter airflow marks around its bend.'],
  ['Rain against glass',windowPane+' M110 47l4 19m7-9 4 31m26-11 6 19m4-46 4 18','Place a straight window frame.','Vary the length and weight of the rain streaks.'],
  ['Still air after a storm','M21 109h157M31 119h112m-87-19h78 M30 81q31-23 58-5','Draw a low line for the ground.','Space short reflections apart to leave calm areas.'],
  ['A gust under a door','M62 28H139V101H62Z M53 99q40 15 69 3t48 11','Use hard edges for a door and threshold.','Pull curved marks across the gap beneath it.'],
  ['The wake of a passing train','M28 55H132V103H28Z M38 70H113M127 62l47-13m-28 25 37-9m-48 24 44-2','Place a simple train silhouette.','Use slanted marks that trail away behind it.'],
  ['A city that breathes',skyline+' M27 63q40-24 73-12m-2 11q29 10 77-13','Outline buildings along two depths.','Let loose, uneven arcs rise between straight edges.'],
  ['A folded moon compass',arc(100,77,48)+' M64 95L98 32L135 99L99 78Z','Start with a circular case.','Use straight folds and a crescent to suggest its purpose.'],
  ['A cube that floats',box+' M45 141h77m-61-9h53','Construct the cube with three readable planes.','Separate its shadow from it to suggest floating.'],
  ['A seed clock',oval(100,78,36,47)+' M100 48v31l16 13M91 30l10-13 12 13','Sketch a pod with a centerline.','Put small clock hands inside the pod.'],
  ['A telescoping vase','M63 108H136V127H63Z M72 80H127V109H72Z M83 42H116V80H83Z','Stack the broad base and narrower cylinders.','Align the rims so they look as if they can slide together.'],
  ['A kettle for clouds',cup+' M47 67L18 39L34 76L51 86 M68 33q-9-13 6-19q17-4 24 8q24-6 29 8','Block a kettle body and a thin spout.','Add a soft cloud where steam would rise.'],
  ['An object with no obvious purpose',box+' '+arc(99,34,15)+' M44 108l-17 16m98-15 24 17','Join two shapes that do not usually go together.','Give it one ambiguous handle or opening.'],
  ['A single lantern',lamp+' M65 65L21 121H175L132 65','Sketch the lantern and one pool of light.','Group the outside shapes into a darker value.'],
  ['An obsidian cup',cup+' '+hatch(58,111,15,4,23),'Block the outline as a single dark mass.','Reserve one thin bright rim or reflection.'],
  ['A satin ribbon','M29 64Q54 23 88 68T169 63M29 79Q58 48 87 81T169 77','Draw a wide S-shaped ribbon.','Place light on the fold that turns toward you.'],
  ['A prism on dark paper','M48 109L96 39L137 110Z M96 39l43 9 30 61h-32M13 78l38 7m97-1 36-15','Use straight edges for the prism.','Keep the narrow light streak brightest against dark paper.'],
  ['A silhouette in a doorway','M54 25H142V128H54Z '+arc(99,55,15)+' M78 115V82Q99 63 120 83V115','Mark a rectangle of light.','Keep the figure mostly in shadow inside the doorway.'],
  ['A room lit by a match','M28 130L97 79L174 126M92 126V69Q75 49 97 41Q113 61 92 69','Place one small flame in a large room.','Let important edges emerge only near the light.'],
  ['Patinated copper',tile(72,55)+' '+dots(59,48,25),'Outline a small metal sample.','Scatter irregular patches over the smooth surface.'],
  ['Fogged glass',windowPane+' '+hatch(109,101,10,6,20),'Use a thin outline for the glass pane.','Use light marks over it and leave a wiped-clear spot.'],
  ['Worn velvet','M32 37Q112 16 168 48L149 128H48Z M63 45q21 32-10 84m42-89q-21 53 2 85m35-84q-18 36 12 87','Draw the direction of the folds first.','Use dense small marks where the velvet turns away.'],
  ['Bark with silver flecks','M64 25l-6 106m59-106 18 107M76 31l-4 61 15 29m16-80 8 68','Use uneven vertical cracks for the bark.','Reserve a few short bright flecks on rough ridges.'],
  ['A chipped ceramic glaze',cup+' M108 55l9 9 7-9m-62 47 39 4','Use a smooth contour for the glazed surface.','Break the edge at a single small chip.'],
  ['Two textures meeting at a seam','M21 38H176V118H21Z M97 38l9 80 '+dots(38,53,23)+' '+hatch(113,106,10,4,13),'Draw a subtle boundary between surfaces.','Give each side a different family of marks.'],
  ['A repaired cup',cup+' M81 58l12 25-12 12 12 22','Measure the mug before adding a detail.','Follow the shape with one visible repair line.'],
  ['An envelope from tomorrow','M36 49H162V110H36Z M36 49l63 37 63-37M113 69h32m-24 7h31','Use simple proportions for the envelope.','Add a postmark or date that tells the story.'],
  ['A key collection',keys+' M30 116L79 94L83 107L37 129','Arrange three narrow forms at different angles.','Break lines where a key overlaps the next one.'],
  ['Two objects that barely touch',arc(63,89,29)+' M93 50H151V120H93Z','Block in a circle and rectangle.','Keep the single near-contact point clear.'],
  ['A bottle and its reflection','M91 31H108V58Q131 68 130 107H69Q69 68 91 58Z M57 111H147M83 116h31m-25 8h22m-22 6h19','Use a centerline for the bottle.','Stretch and lighten the reflected shapes below.'],
  ['A desk after its owner leaves', 'M25 114H171M32 103l12-54 47 12-13 42Z M113 111V77h35v34M151 89q21-9 16 6l-15 7','Place just a few objects on the desk.','Leave an open space to suggest who’s missing.'],
  ['A leaf with a second shadow',leaf+' '+stem+' M61 135q25-27 64-30m-50 36q30-37 65-30','Sketch the leaf around a spine.','Draw two nearby lighter shadow edges.'],
  ['A nocturnal blossom',petals+' '+arc(153,34,14),'Draw a flower with a bold center.','Leave a pale edge facing a small moon.'],
  ['A spiral fern',swirl+' M42 103l-19 4m15-31-17-4m27-29-10-14m30 5-3-13','Start with a narrowing spiral.','Branch small leaflets from the curve.'],
  ['A wing that grows like a petal','M49 113Q57 29 159 34Q139 108 49 113Z M49 113L155 36M62 93q19-1 21-20m7 10q16-3 20-23','Sketch a petal-shaped wing.','Fan a few veins out from its starting point.'],
  ['A mineral seed pod','M61 78l27-43 37-1 24 50-27 39H82Z M101 36v87m-38-46 85 5','Build a pod with angled faces.','Change mark density on each mineral plane.'],
  ['A botanical field plate',branch+' M24 19H176V136H24Z M92 91h53m-31-36h41m-52 55h51','Give the specimen one clear silhouette.','Add short notes pointing to the branching details.'],
  ['A profile in reflected light','M79 132Q55 86 58 65Q55 31 91 23Q128 18 133 56L148 76L131 81L131 107Q114 122 99 114','Draw the profile against an open background.','Keep one bright line around the side that catches reflected light.'],
  ['A person listening closely',face+' '+eyes+' M140 69Q167 58 153 95Q145 101 140 93','Tilt the head slightly toward a sound.','Use an ear and quiet eyebrows to show attention.'],
  ['A fleeting expression',face+' M65 60l23 7m20-2 23-9M76 102Q97 121 119 99','Arrange the features on a simple head shape.','Change brows and mouth to suggest a sudden feeling.'],
  ['A sitter with a secret',face+' '+eyes+' M82 108Q100 115 117 104','Keep the shoulders and features relaxed.','Hint at the secret with an asymmetric smile.'],
  ['Three gestures in one pose','M84 41L101 89L91 129M101 89L125 129M88 58L49 52M88 58L134 41M88 58L136 68M88 58L97 41','Find a single line for the pose.','Try three arm directions around the same body.'],
  ['A portrait through objects',strip+' M29 84h30l-5-27H35Z M87 57h21v44H87Z M138 72l23-18 12 30Z','Choose three objects that belong to one person.','Arrange the objects so their details suggest the portrait.'],
  ['An alley of mirrors','M18 25L101 70L181 24M18 130L101 70L181 130M31 45l33 18v38l-33 20m114-57 30-18v78l-30-19','Place mirrored planes around one point.','Repeat one reflected shape on each side of the alley.'],
  ['A station platform','M17 122L104 63L180 122M16 93L104 63L181 92M39 94V41M150 93V41','Draw the long platform edges first.','Shrink benches or pillars toward the far end.'],
  ['A staircase above a canal','M25 117H57V101H80V86H103V70H126V53H156M12 129q35-8 61 3t100 0','Stack steps with an even rise.','Use curved reflections to distinguish the canal beneath them.'],
  ['A doorway in a sloped street','M16 114L182 77M67 101V48L106 42V92M63 112L111 100','Draw the street at its slope.','Keep the doorframe upright while the base follows the street.'],
  ['A market seen from the rooftops','M25 75l31-30 32 29-30 22ZM74 102l34-28 32 26-35 20ZM119 54l27-20 33 22-32 22Z','Look down at stalls as small roof shapes.','Overlap the closest roof and shrink the far ones.'],
  ['An interior with two light sources',windowPane+' '+lamp,'Place a pale window and a warmer lamp.','Make the brightest regions nearest their own source.'],
  ['An object redrawn as a symbol',cup+' M18 114h22l-3-24H21Z','Sketch the object with one careful outline.','Reduce it to the smallest set of readable marks.'],
  ['A palette built around one accent',repeat(5,i=>arc(39+i*30,49,9))+' M36 113Q88 68 164 101M98 100l10-15 10 15','Lay out mostly quiet colors.','Use the brightest color once near the focal point.'],
  ['A flower in three visual languages',strip+' '+blooming(45,71,12)+' M85 74l14-15 17 15-17 19Z M140 96q29-67 33-31','Give each flower the same amount of space.','Try observed, geometric, and loose marks in turn.'],
  ['A figure made from empty space','M31 30H166V124H31Z '+arc(99,54,13)+' M76 114V87Q99 66 122 87V114','Place the outline as a blank shape.','Fill around it so the background creates the figure.'],
  ['A memory told through objects',strip+' M29 83l17-28 17 28ZM86 85q12-22 25 0M143 61h21v25h-21Z','Choose three objects you actually remember.','Use one mark on each to make it particular to you.'],
  ['Three works with one visual rule',strip+' M32 97L46 62L63 97M83 96Q100 54 118 96M137 97l20-37 17 37','Pick a rule that can travel between pieces.','Keep it while changing the subject in each frame.'],
  ['A theme with three possible readings',strip+' M25 105L63 63M80 104Q103 49 121 101M134 100L174 63','Write one theme in a short sentence.','Sketch three compositions that suggest different meanings.'],
  ['A reference board with conflicting moods',panels+' M30 62l27-27 24 27M116 61q20-22 45 0M32 118h47m43-8 41 10','Pair references with opposite moods.','Note a shape or value from each you can use together.'],
  ['A composition built on one big shape','M22 24H177V130H22Z M38 117L121 40L166 119Z','Choose one shape to anchor the whole page.','Keep the smaller marks subordinate to that shape.'],
  ['A color study without its brightest hue',repeat(4,i=>arc(52+i*31,50,13))+' M42 104Q92 66 157 100','Set the loudest swatch aside.','Use neighboring colors to retain the overall mood.'],
  ['A revision aimed at one weak passage','M22 26H90V123H22Z M109 26H176V123H109Z M28 115l41-65 14 65m30-1 30-49 23 49','Compare the weak area in two small views.','Change only the edge, scale, or spacing that needs it.'],
  ['A final work and wall label','M40 20H160V104H40Z M47 94l35-42 29 39 26-24 14 27M58 114h83m-77 9h70m-65 9h57','Frame the finished work with clean margins.','Write a short label explaining one choice you made.']
 ];
 const subjects=subjectDetails.map(([,path,first,second])=>{
  const lines=path.match(/[Mm][^Mm]*/g);
  const split=Math.max(1,Math.ceil(lines.length*.58));
  const foundation=lines.slice(0,split).join(' ');
  const detail=lines.slice(split).join(' ');
  return r('M24 18H174V132H24Z',foundation,detail||path,'Pick a small working area.',first,second);
 });
 const writing = {
  podcast: [
   ['Opening hook','The City Before Dawn','“What does the market sound like before anybody opens a stall?”'],
   ['Three beats','Listen → Ask → Reflect','Market sounds · A first customer · One thing the baker wants us to notice'],
   ['Closing','Give listeners something to try','“On your next walk, listen for one sound you usually miss.”']
  ],
  book: [
   ['Premise','The Library That Moves','A mapmaker has one hour to find a library that changes streets every night.'],
   ['Story arc','Arrival → Obstacle → Choice','The library appears · The door refuses her · She must give up her only map'],
   ['Opening scene','Start with a visible action','“At midnight, Nia watched the library turn slowly into Alder Street.”']
  ]
 };
 function sketch(canvas, recipe, stage) {
  const ctx=canvas.getContext('2d');
  if(!ctx||typeof Path2D!=='function')return false;
  ctx.scale(2,2);
  const paper=ctx.createLinearGradient(0,0,198,146);
  paper.addColorStop(0,'#fffcf7');
  paper.addColorStop(1,'#f4e8fb');
  ctx.fillStyle=paper;
  ctx.fillRect(0,0,198,146);
  for(let y=17;y<146;y+=17){
   ctx.strokeStyle='#7b58a713';
   ctx.lineWidth=.55;
   ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(198,y);ctx.stroke();
  }
  ctx.lineCap='round';ctx.lineJoin='round';
  for(let index=0;index<=stage;index++){
   ctx.strokeStyle=colors[index];
   ctx.lineWidth=index===stage?2.25:1.25;
   ctx.globalAlpha=index===stage?1:.59;
   ctx.stroke(new Path2D(recipe.steps[index]));
  }
  return true;
 }
 function draw(container, recipe, title) {
  if(!container||!recipe)return;
  const rail=document.createElement('div');
  rail.className='example-steps';
  const labels=['Start','Build','Finish'];
  for(const [index,text] of recipe.captions.entries()){
   const figure=document.createElement('figure');
   const canvas=document.createElement('canvas');
   canvas.width=396;
   canvas.height=292;
   canvas.setAttribute('role','img');
   canvas.setAttribute('aria-label',title+' · '+labels[index]+' · '+text);
   const label=document.createElement('strong');
   label.textContent=labels[index];
   const caption=document.createElement('figcaption');
   caption.append(label,document.createTextNode(text));
   if(sketch(canvas,recipe,index))figure.append(canvas);
   figure.append(caption);
   rail.append(figure);
  }
  container.replaceChildren(rail);
 }
 function write(container, mode) {
  if(!container||!writing[mode])return;
  const rail=document.createElement('ol');
  rail.className='example-steps example-writing';
  for(const [phase,title,excerpt] of writing[mode]){
   const card=document.createElement('li');
   for(const [tag,copy] of [['strong',phase],['h4',title],['p',excerpt]]){
    const line=document.createElement(tag);
    line.textContent=copy;
    card.append(line);
   }
   rail.append(card);
  }
  container.replaceChildren(rail);
 }
 return { lessons, activities, random, challenges, subjects, subjectTitles:subjectDetails.map(([title])=>title), draw, write };
})();
