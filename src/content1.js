/* ===== Sheet 1: Checkpoint 1 Revision ===== */
const PARA=x=>(x-2)*(x-2)-5;
sec('cp','S1','Checkpoint 1 sheet','Functions and graphs, equations, linear models, inequalities, systems',[

Q(1,'Which codomain makes this function onto? Explain your choice.',[
 ['"onto means:" ~ "codomain" = "range"','Onto means every number in the codomain is reached by the graph. So the codomain must be the same as the range.'],
 ['','Find the range by looking at the heights the graph reaches. Its two highest points are at `y = 4`.'],
 ['"range:" ~ y ≤ 4','Both ends keep going down forever, so every height below 4 is reached too.'],
 ['','B and C have heights above 4 in them, and the graph never reaches those. D does not have the heights between 0 and 4, and the graph does reach those.'],
],{opts:['A: all real `y` with `y ≤ 4`','B: all real `y` with `y ≥ 4`','C: all real numbers','D: all real `y` with `y ≤ 0`'],
 ans:'*A.* The range is `y ≤ 4`, and a function is onto when the codomain equals the range.',
 viz:{g:[-3,3,-6,6],tick:[1,2],alt:'A curve with two peaks at height 4 and both ends going down',items:[
  {f:x=>-2*x**4+4*x*x+2,c:'b'},
  {l:[[-3,4],[3,4]],dash:1,c:'o',at:2},{p:[-1,4],c:'o',at:2},{p:[1,4],c:'o',at:2,t:'highest: y = 4',d:'ne'},
  {yr:[-Infinity,4],c:'g',at:3}]}}),

Q(2,'Give the domain and the range of this graph in interval notation. Why is the lowest y-value included?',[
 ['"Domain:" ~ (−∞, ∞)','Domain means the x-values the graph uses. The graph keeps going left and right forever, so every x is used.'],
 ['','Range means the y-values the graph reaches. The lowest point of the graph is `(2, −5)`. It is called the vertex.'],
 ['"Range:" ~ [−5, ∞)','From `−5` the graph keeps going up forever.'],
 ['f(2) = −5','`−5` gets a square bracket because the graph really reaches that height, at the point `(2, −5)`. Infinity is never reached, so it always gets a round bracket.'],
],{ans:'Domain `(−∞, ∞)`. Range `[−5, ∞)`. `−5` is included because the lowest point `(2, −5)` is on the graph.',
 viz:{g:[-3,6.6,-7,10.6],tick:[1,2],lab:[2,2],alt:'A parabola opening upward with its lowest point at (2, −5)',items:[
  {f:PARA,c:'b'},{p:[2,-5],c:'b',t:'(2, −5)',d:'s'},
  {xr:[-Infinity,Infinity],c:'o',at:1,to:2},
  {l:[[0,-5],[2,-5]],dash:1,c:'g',at:2},
  {yr:[-5,Infinity],c:'g',at:3}]}}),

Q(3,'Use the parabola from Question 2. Complete both statements and say what each means: as `x → −∞`, `f(x) → ?` and as `x → ∞`, `f(x) → ?`',[
 ['"As" x → −∞, ~ f(x) → ∞','Follow the graph far to the left. It goes higher and higher, so `f(x)` gets bigger and bigger.'],
 ['"As" x → ∞, ~ f(x) → ∞','Follow it far to the right. It goes higher and higher there too.'],
 ['','Meaning: when x is a very large negative number or a very large positive number, `f(x)` is a very large positive number. Both ends of the graph point up.'],
],{ans:'Both blanks are `∞`. Both ends of the parabola go up.',
 viz:{g:[-3,6.6,-7,10.6],tick:[1,2],lab:[2,2],alt:'The same parabola with arrows showing both ends going up',items:[
  {f:PARA,c:'b'},{p:[2,-5],c:'b'},
  {ar:[[-1.55,4.6],[-2.2,8.6]],c:'o',at:1},{ar:[[5.55,4.6],[6.2,8.6]],c:'o',at:2}]}}),

Q(4,'A linear function has y-intercept `(0, −40)`, is positive exactly when `x < −20`, and decreases for all real x. Sketch it. Mark both intercepts and show the direction at each end.',[
 ['','Mark the y-intercept `(0, −40)` on the grid.'],
 ['','“Positive exactly when `x < −20`” means the line is above the x-axis on the left of `−20` and below the x-axis on the right of it. So it crosses the x-axis at `(−20, 0)`.'],
 ['m = @f{−40 − 0}{0 − (−20)} = @f{−40}{20} = −2','Two points are enough for a straight line. Join them. The slope is the change in y divided by the change in x.'],
 ['y = −2x − 40','Slope `−2` and y-intercept `−40` give the equation. The slope is negative, so the line goes down from left to right. It decreases for all x.'],
 ['','Ends: on the left the line keeps going up, on the right it keeps going down. Check with the corner of the grid: `x = −30` gives `y = 20`.'],
],{ans:'A straight line through `(−20, 0)` and `(0, −40)`, going up on the left and down on the right. Its equation is `y = −2x − 40`.',
 viz:{g:[-30,10,-60,20],tick:[5,10],alt:'A line through (−20, 0) and (0, −40)',items:[
  {p:[0,-40],c:'b',at:1,t:'(0, −40)',d:'ne'},
  {xb:[-30,-20],c:'g',at:2},{p:[-20,0],c:'o',at:2,t:'(−20, 0)',d:'ne'},
  {f:x=>-2*x-40,c:'b',at:3},
  {ar:[[-27.5,15],[-29.6,19.2]],c:'b',at:5},{ar:[[7.5,-55],[9.6,-59.2]],c:'b',at:5}]}}),

Q(5,'Tank A holds 850 litres less than twice the capacity of Tank B. Tank A holds 12,750 litres. Let `b` be the capacity of Tank B. Write an equation, solve it, and give the answer with units.',[
 ['#b{2b} #o{− 850} = #g{12750}','Twice Tank B is `2b`. “850 less than” that is `2b − 850`. This is Tank A, which is 12,750.'],
 ['#b{2b} = #g{12750} #o{+ 850}','Add 850 to both sides.'],
 ['#b{2b} = #g{13600}','12,750 + 850 = 13,600.'],
 ['#b{b} = #g{6800} "litres"','Divide both sides by 2.'],
 ['!2(6800) − 850 = 13600 − 850 = 12750 ✓','Check with the words: twice 6800 is 13,600, and 850 less than that is 12,750.'],
],{ans:'Tank B holds *6800 litres*.'}),

Q(6,'Solve the equation, then check by substituting into the original.',[
 ['#b{(2x − 45)} + #o{(9 − x)} = #g{−15}','Both brackets have a third in front. Multiply every term by 3 to clear the fractions. The right side becomes `−5 × 3 = −15`.'],
 ['x − 36 = −15','Put like terms together: `2x − x = x` and `−45 + 9 = −36`.'],
 ['x = 21','Add 36 to both sides.'],
 ['!@f{1}{3}(42 − 45) + @f{1}{3}(9 − 21) = −1 + (−4) = −5 ✓','Check: put 21 into the original equation. `2 × 21 = 42`. A third of `−3` is `−1`, and a third of `−12` is `−4`.'],
],{start:'@f{1}{3}#b{(2x − 45)} + @f{1}{3}#o{(9 − x)} = #g{−5}',ans:'`x = 21`'}),

Q(7,'Write this equation in slope-intercept form. Give the slope and the y-intercept.',[
 ['#o{−4y} = #b{−8x} + #g{20}','Slope-intercept form is `y = mx + b`, so get y alone. First subtract `8x` from both sides.'],
 ['#o{y} = #b{2x} #g{− 5}','Divide every term by `−4`. Negative divided by negative is positive, so `−8x ÷ −4 = 2x`. And `20 ÷ −4 = −5`.'],
 ['m = #b{2}, ~ b = #g{−5}','Compare with `y = mx + b`. The number in front of x is the slope. The number on its own is the y-intercept.'],
],{start:'#b{8x} #o{− 4y} = #g{20}',ans:'`y = 2x − 5`, slope `m = 2`, y-intercept `b = −5`.'}),

Q(8,'A UAE coach operator uses a linear model for trip distance `x` (km) and fuel `y` (litres). A 200 km trip uses 60 L and a 600 km trip uses 140 L. (a) Find the slope and write the model in point-slope form. (b) Interpret the slope with its units.',[
 ['(200, 60) ~ "and" ~ (600, 140)','Write each trip as a point (distance, fuel).'],
 ['m = @f{140 − 60}{600 − 200} = @f{80}{400} = 0.2','(a) Slope is the change in fuel divided by the change in distance.'],
 ['y − 60 = 0.2(x − 200)','Point-slope form is `y − y_1 = m(x − x_1)`. Use the slope and the point `(200, 60)`.'],
 ['m = 0.2 "litres per km"','(b) The coach uses 0.2 litres of fuel for each extra kilometre. That is 1 litre for every 5 km.'],
 ['!y − 60 = 0.2(600 − 200) = 80, ~ "so" y = 140 ✓','Check the other point: put `x = 600` into the model. It gives 140, as it should.'],
],{ans:'(a) `m = 0.2` and `y − 60 = 0.2(x − 200)`. (b) Fuel use rises by 0.2 litres for every kilometre travelled.',
 viz:{g:[0,800,0,160],tick:[100,20],lab:[200,40],ax:['km','L'],alt:'The two trips as points, with a line through them',items:[
  {p:[200,60],c:'b',at:1,t:'(200, 60)',d:'nw'},{p:[600,140],c:'b',at:1,t:'(600, 140)',d:'nw'},
  {l:[[200,60],[600,60]],dash:1,c:'o',at:2,t:'400 km',d:'s'},{l:[[600,60],[600,140]],dash:1,c:'g',at:2,t:'80 L',d:'e'},
  {f:x=>0.2*x+20,c:'b',at:3}]}}),

Q(9,'Solve the inequality. State the solution and graph it on the number line.',[
 ['|3x − 6| < 12','Get the absolute value alone. Add 4 to both sides.'],
 ['−12 < 3x − 6 < 12','`|u| < 12` says u is less than 12 steps away from zero. So u is between `−12` and 12.'],
 ['−6 < 3x < 18','Add 6 to all three parts.'],
 ['−2 < x < 6','Divide all three parts by 3.'],
 ['','On the number line, draw open circles at `−2` and 6 because the sign is `<`, and shade between them. Test `x = 0`: `|−6| − 4 = 2`, and `2 < 8` is true.'],
],{start:'|3x − 6| − 4 < 8',ans:'`−2 < x < 6`, shown with open circles at `−2` and 6 and shading between them.',
 viz:{nl:1,g:[-6,10],alt:'Number line shaded between −2 and 6 with open circles',items:[
  {xr:[-2,6],c:'b',at:5},{p:[-2,0],open:1,c:'b',at:5},{p:[6,0],open:1,c:'b',at:5}]}}),

Q(10,'A student makes 40 bracelets and necklaces altogether. Each bracelet takes 7 minutes and each necklace takes 10 minutes. The total making time is 5 hours 10 minutes. (a) Define variables and write a system of two equations. (b) Solve it.',[
 ['b + n = 40','(a) Let `b` be the number of bracelets and `n` the number of necklaces. There are 40 items altogether.'],
 ['5 × 60 + 10 = 310 "minutes"','The making times are in minutes, so change the total time to minutes too.'],
 ['7b + 10n = 310','Each bracelet takes 7 minutes and each necklace takes 10 minutes.'],
 ['7b + 10(40 − b) = 310','(b) The first equation gives `n = 40 − b`. Put that in place of `n` in the second equation.'],
 ['400 − 3b = 310','Expand: `10 × 40 = 400` and `7b − 10b = −3b`.'],
 ['3b = 90, ~ "so" b = 30','Add `3b` to both sides and subtract 310. Then divide by 3.'],
 ['n = 40 − 30 = 10','Use `n = 40 − b`.'],
 ['!7(30) + 10(10) = 210 + 100 = 310 ✓','Check the time equation. Both answers are whole numbers, and `30 + 10 = 40`.'],
],{ans:'*30 bracelets and 10 necklaces.*'}),
]);

/* ===== Sheet 2 ===== */
sec('t1','1','The imaginary unit and complex numbers','Square roots of negative numbers, the form a + bi',[
idea('Square roots of negative numbers',[
 ['3^2 = 9, ~ (−3)^2 = 9','Square any real number and the answer is never negative. So no real number is the square root of `−9`.'],
 ['i^2 = −1, ~ i = @s{−1}','So mathematicians made a new number. It is called `i`, and its square is `−1`.'],
 ['!@s{−25} = #r{i}@s{25} = 5#r{i}','To take the root of a negative number, the minus sign comes out as `i`. Then take the root as usual.'],
 ['!@s{−12} = i@s{#b{4} × 3} = #b{2}@s{3} i','Sometimes the root is not a whole number. Then take out the biggest square number inside it. Here `12 = 4 × 3` and `@s{4} = 2`.'],
 ['!#b{6} #o{− 2}i','A complex number `a + bi` has a real part `a` and an imaginary part `b`. In this one the real part is 6 and the imaginary part is `−2`.'],
]),
Q(1,'Write in the form `a + bi`: (a) `@s{−64}` (b) `5 − @s{−18}`',[
 ['@s{−64} = i@s{64} = 8i','(a) The minus sign comes out as `i`, and `@s{64} = 8`.'],
 ['0 + 8i','There is no real part, so in the form `a + bi` it is 0.'],
 ['!@s{−18} = i@s{#b{9} × 2} = #b{3}@s{2} i','(b) Do the root first. `18 = 9 × 2` and `@s{9} = 3`.'],
 ['5 − @s{−18} = 5 − 3@s{2} i','Put it back into the expression.'],
],{ans:'(a) `0 + 8i` (b) `5 − 3@s{2} i`'}),
Q(2,'(a) Solve `x^2 + 27 = 0`. (b) State the real and imaginary parts of `−3 + 8i`.',[
 ['x^2 = −27','(a) Subtract 27 from both sides.'],
 ['x = ±@s{−27} = ±i@s{27}','Take the square root of both sides. There are two answers, so write ±.'],
 ['x = ±i@s{#b{9} × 3} = ±#b{3}@s{3} i','`27 = 9 × 3` and `@s{9} = 3`.'],
 ['!#b{−3} + #o{8}i','(b) The real part is the number without `i`. The imaginary part is the number in front of `i`.'],
],{ans:'(a) `x = ±3@s{3} i` (b) Real part `−3`, imaginary part 8.'}),
Q(3,'Write (a) `@s{−100}` and (b) `@s{−28}` in the form `a + bi`.',[
 ['@s{−100} = i@s{100} = 10i','(a) The minus sign comes out as `i`, and `@s{100} = 10`.'],
 ['!@s{−28} = i@s{#b{4} × 7} = #b{2}@s{7} i','(b) `28 = 4 × 7` and `@s{4} = 2`.'],
],{ans:'(a) `0 + 10i` (b) `0 + 2@s{7} i`'}),
Q(4,'Solve `x^2 + 49 = 0`.',[
 ['x^2 = −49','Subtract 49 from both sides.'],
 ['x = ±@s{−49} = ±7i','Take the square root of both sides. The minus comes out as `i`, and `@s{49} = 7`.'],
 ['!(7i)^2 = 49i^2 = 49(−1) = −49 ✓','Check: squaring `7i` gives `−49`, and `−49 + 49 = 0`.'],
],{ans:'`x = 7i` or `x = −7i`'}),
Q(5,'Solve `3x^2 + 75 = 0`.',[
 ['3x^2 = −75','Subtract 75 from both sides.'],
 ['x^2 = −25','Divide both sides by 3.'],
 ['x = ±@s{−25} = ±5i','Take the square root of both sides.'],
],{ans:'`x = 5i` or `x = −5i`'}),
Q(6,'Write `8 + @s{−32}` in the form `a + bi`.',[
 ['@s{−32} = i@s{#b{16} × 2} = #b{4}@s{2} i','Do the root first. `32 = 16 × 2` and `@s{16} = 4`.'],
 ['8 + @s{−32} = 8 + 4@s{2} i','Put it back. The real part is 8 and the imaginary part is `4@s{2}`.'],
],{ans:'`8 + 4@s{2} i`'}),
]);

sec('t2','2','Adding and subtracting complex numbers','Real parts together, i parts together',[
idea('Add the real parts together and the `i` parts together',[
 ['(#b{3} + #o{2i}) + (#b{1} − #o{4i})','Work with `i` the same way you work with x. Blue numbers are real parts. Orange terms are the `i` parts.'],
 ['#b{(3 + 1)} + #o{(2i − 4i)}','Put the real parts together and the `i` parts together.'],
 ['#b{4} #o{− 2i}','`3 + 1 = 4` and `2i − 4i = −2i`.'],
 ['!(3 + 2i) − (1 − 4i) = 3 + 2i #r{− 1 + 4i} = 2 + 6i','Subtracting: the minus sign changes both signs in the second bracket. `+1` becomes `−1` and `−4i` becomes `+4i`. Then add as before.'],
]),
Q(1,'Add.',[
 ['#b{(−3 + 8)} + #o{(5i − 2i)}','Real parts together, `i` parts together.'],
 ['#b{5} + #o{3i}','`−3 + 8 = 5` and `5i − 2i = 3i`.'],
],{start:'(#b{−3} + #o{5i}) + (#b{8} − #o{2i})',ans:'`5 + 3i`'}),
Q(2,'Subtract.',[
 ['7 − i #r{+ 2 − 4i}','The minus changes both signs in the second bracket. `−2` becomes `+2` and `+4i` becomes `−4i`.'],
 ['#b{(7 + 2)} + #o{(−i − 4i)}','Real parts together, `i` parts together.'],
 ['#b{9} #o{− 5i}','`7 + 2 = 9` and `−i − 4i = −5i`.'],
],{start:'(7 − i) − #r{(−2 + 4i)}',ans:'`9 − 5i`'}),
Q(3,'Add.',[
 ['#b{(6 − 6)} + #o{(−4i + 9i)}','Real parts together, `i` parts together.'],
 ['#b{0} + #o{5i} = 5i','The real parts add to 0. Only the imaginary part is left.'],
],{start:'(#b{6} − #o{4i}) + (#b{−6} + #o{9i})',ans:'`5i`'}),
Q(4,'Subtract.',[
 ['2 + 5i #r{− 7 + 3i}','The minus changes both signs in the second bracket.'],
 ['#b{(2 − 7)} + #o{(5i + 3i)}','Real parts together, `i` parts together.'],
 ['#b{−5} + #o{8i}','`2 − 7 = −5` and `5i + 3i = 8i`.'],
],{start:'(2 + 5i) − #r{(7 − 3i)}',ans:'`−5 + 8i`'}),
]);

sec('t3','3','Multiplying complex numbers and powers of i','The four values that repeat, multiplying brackets, conjugates',[
idea('Powers of `i` repeat every 4',[
 ['i^1 = i','Start at 1 and multiply by `i`. On the wheel, each multiplication by `i` is one quarter turn.'],
 ['i^2 = −1','Multiply by `i` again. `i × i = −1`. That is what `i` means.'],
 ['i^3 = i^2 · i = −i','And again.'],
 ['i^4 = i^2 · i^2 = (−1)(−1) = 1','Four steps bring you back to 1. After this the same four answers repeat.'],
 ['i^27: ~ 27 = 4 × 6 + 3','So you only need the remainder. Divide the exponent by 4. Here that is 6 full turns with 3 left over.'],
 ['i^27 = i^3 = −i','The 6 full turns change nothing. Take the 3 remaining steps.'],
],{viz:{wheel:{pos:[0,1,2,3,4,4,7]}}}),
idea('Multiply every part by every part, then replace `i^2` by `−1`',[
 ['','Put one bracket along the top of a box and the other down the side.'],
 ['','Fill each cell with the product of its row and its column. For example `3i × (−i) = −3i^2`.'],
 ['8 #o{− 2i + 12i} #r{− 3i^2}','Add the four cells.'],
 ['8 #o{+ 10i} #r{+ 3}','`i^2 = −1`, so `−3i^2` becomes `+3`. And `−2i + 12i = 10i`.'],
 ['11 + 10i','Add the real numbers: `8 + 3 = 11`.'],
 ['!(3 + 2i)(3 − 2i) = 9 #o{− 6i + 6i} − 4i^2 = 9 + 4 = 13','Conjugates are the same numbers with the opposite sign in the middle. The two `i` terms add to 0, so the answer is a real number. The quick way is `(a + bi)(a − bi) = a^2 + b^2`.'],
],{h:'Idea 2',start:'(2 + 3i)(4 − i)',viz:{box:{top:['4','−i'],side:['2','3i'],cells:[['8','−2i'],['12i','−3i^2']],c:[['k','o'],['o','r']],at:[[2,2],[2,2]]}}}),
Q(1,'Multiply.',[
 ['10 #o{+ 15i − 2i} #r{− 3i^2}','Multiply every part by every part: `5 × 2`, `5 × 3i`, `−i × 2`, `−i × 3i`.'],
 ['10 #o{+ 13i} #r{+ 3}','`i^2 = −1`, so `−3i^2 = +3`. And `15i − 2i = 13i`.'],
 ['13 + 13i','`10 + 3 = 13`.'],
],{start:'(5 − i)(2 + 3i)',ans:'`13 + 13i`',viz:{box:{top:['2','3i'],side:['5','−i'],cells:[['10','15i'],['−2i','−3i^2']],c:[['k','o'],['o','r']],at:[[1,1],[1,1]]}}}),
Q(2,'(a) Simplify `i^58`. (b) Multiply `(6 + i)(6 − i)`.',[
 ['58 = 4 × 14 + 2','(a) Divide the exponent by 4. That is 14 full turns with remainder 2.'],
 ['i^58 = i^2 = −1','You only need the remainder.'],
 ['!(6 + i)(6 − i) = 36 #o{− 6i + 6i} − i^2','(b) These are conjugates. The two `i` terms add to 0.'],
 ['36 − (−1) = 37','`i^2 = −1`, so `−i^2 = +1`. The quick way: `6^2 + 1^2 = 37`.'],
],{ans:'(a) `−1` (b) 37',viz:{wheel:{pos:[0,0,2]}}}),
Q(3,'Simplify `i^39`.',[
 ['39 = 4 × 9 + 3','Divide the exponent by 4. That is 9 full turns with remainder 3.'],
 ['i^39 = i^3 = −i','You only need the remainder. Three quarter turns stop at `−i`.'],
],{ans:'`−i`',viz:{wheel:{pos:[0,0,3]}}}),
Q(4,'Multiply.',[
 ['3 #o{+ 12i − 2i} #r{− 8i^2}','Multiply every part by every part: `3 × 1`, `3 × 4i`, `−2i × 1`, `−2i × 4i`.'],
 ['3 #o{+ 10i} #r{+ 8}','`i^2 = −1`, so `−8i^2 = +8`. And `12i − 2i = 10i`.'],
 ['11 + 10i','`3 + 8 = 11`.'],
],{start:'(3 − 2i)(1 + 4i)',ans:'`11 + 10i`',viz:{box:{top:['1','4i'],side:['3','−2i'],cells:[['3','12i'],['−2i','−8i^2']],c:[['k','o'],['o','r']],at:[[1,1],[1,1]]}}}),
Q(5,'Multiply.',[
 ['49 #o{− 7i + 7i} − i^2','These are conjugates. The two `i` terms add to 0.'],
 ['49 + 1 = 50','`−i^2 = +1`. The quick way: `7^2 + 1^2 = 50`.'],
],{start:'(7 + i)(7 − i)',ans:'50'}),
Q(6,'Expand `(1 + i)^2`.',[
 ['(1 + i)(1 + i)','Squaring means multiplying the bracket by itself.'],
 ['1 #o{+ i + i} #r{+ i^2}','Multiply every part by every part.'],
 ['1 #o{+ 2i} #r{− 1}','`i^2 = −1`.'],
 ['2i','`1 − 1 = 0`, so only `2i` is left.'],
],{ans:'`2i`'}),
]);

sec('t4','4','Real and complex zeros of polynomials','Factor, then set each factor to zero',[
idea('A zero is an x-value that makes the polynomial equal 0',[
 ['x^2 − 9 = 0 ~ "gives" ~ x = 3, −3','On a graph, real zeros are where the curve meets the x-axis. The blue curve `y = x^2 − 9` meets it at 3 and `−3`.'],
 ['x^2 + 9 = 0 ~ "gives" ~ x = 3i, −3i','The orange curve `y = x^2 + 9` never reaches the x-axis, because `x^2` is never negative. Its zeros are complex numbers. They are still zeros, but you cannot see them on the graph.'],
 ['!x^3 + 4x = x(x^2 + 4) = 0','Method: factor first. Here x is in both terms, so take it out.'],
 ['x = 0 ~ "or" ~ x^2 = −4','A product is 0 only when one of its factors is 0. So set each factor equal to 0.'],
 ['x = 0, ~ 2i, ~ −2i','`x^2 = −4` gives `x = ±2i`. The polynomial has degree 3, and it has 3 zeros. A polynomial of degree n always has n zeros, when you also count complex zeros and zeros that repeat.'],
],{viz:{g:[-5,5,-12,20],tick:[1,4],alt:'Two parabolas: one crosses the x-axis at −3 and 3, the other stays above the axis',items:[
  {f:x=>x*x-9,c:'b'},{p:[-3,0],c:'b'},{p:[3,0],c:'b'},{tx:[0.4,-11.2],s:'y = x² − 9',c:'b'},
  {f:x=>x*x+9,c:'o',at:2},{tx:[0.4,5.6],s:'y = x² + 9',c:'o',at:2}]}}),
Q(1,'Find all zeros.',[
 ['#b{x^2(x − 2)} + #o{9(x − 2)} = 0','Group in pairs. Take `x^2` out of the first pair and 9 out of the second.'],
 ['(x − 2)(x^2 + 9) = 0','Both parts now have `(x − 2)` in them. Take it out.'],
 ['x = 2 ~ "or" ~ x^2 = −9','Set each factor equal to 0.'],
 ['x = 2, ~ 3i, ~ −3i','`x^2 = −9` gives `x = ±3i`.'],
],{start:'#b{x^3 − 2x^2} #o{+ 9x − 18} = 0',ans:'`2`, `3i` and `−3i`'}),
Q(2,'Find all zeros.',[
 ['#b{x^2(x + 1)} + #o{36(x + 1)} = 0','Group in pairs. Take `x^2` out of the first pair and 36 out of the second.'],
 ['(x + 1)(x^2 + 36) = 0','Both parts have `(x + 1)` in them. Take it out.'],
 ['x = −1 ~ "or" ~ x^2 = −36','Set each factor equal to 0.'],
 ['x = −1, ~ 6i, ~ −6i','`x^2 = −36` gives `x = ±6i`.'],
],{start:'#b{x^3 + x^2} #o{+ 36x + 36} = 0',ans:'`−1`, `6i` and `−6i`'}),
Q(3,'Find all zeros.',[
 ['x(x^2 + 9) = 0','x is in both terms. Take it out.'],
 ['x = 0 ~ "or" ~ x^2 = −9','Set each factor equal to 0.'],
 ['x = 0, ~ 3i, ~ −3i','`x^2 = −9` gives `x = ±3i`.'],
],{start:'x^3 + 9x = 0',ans:'`0`, `3i` and `−3i`'}),
Q(4,'Find all zeros.',[
 ['#b{x^2(x − 5)} + #o{4(x − 5)} = 0','Group in pairs. Take `x^2` out of the first pair and 4 out of the second.'],
 ['(x − 5)(x^2 + 4) = 0','Both parts have `(x − 5)` in them. Take it out.'],
 ['x = 5 ~ "or" ~ x^2 = −4','Set each factor equal to 0.'],
 ['x = 5, ~ 2i, ~ −2i','`x^2 = −4` gives `x = ±2i`.'],
],{start:'#b{x^3 − 5x^2} #o{+ 4x − 20} = 0',ans:'`5`, `2i` and `−2i`'}),
Q(5,'Find all zeros.',[
 ['(x^2)^2 − 9^2 = 0','`x^4` is `x^2` squared and 81 is 9 squared. This is a difference of two squares.'],
 ['(x^2 − 9)(x^2 + 9) = 0','Use `a^2 − b^2 = (a − b)(a + b)`.'],
 ['x^2 = 9 ~ "or" ~ x^2 = −9','Set each factor equal to 0.'],
 ['x = 3, ~ −3, ~ 3i, ~ −3i','`x^2 = 9` gives the two real zeros. `x^2 = −9` gives the two complex zeros. Degree 4, so 4 zeros.'],
],{start:'x^4 − 81 = 0',ans:'`3`, `−3`, `3i` and `−3i`'}),
Q(6,'Find all zeros.',[
 ['u^2 + 10u + 9 = 0, ~ u = x^2','Think of `x^2` as one thing, called u. Then `x^4 = u^2`.'],
 ['(u + 1)(u + 9) = 0','Two numbers that multiply to 9 and add to 10 are 1 and 9.'],
 ['(x^2 + 1)(x^2 + 9) = 0','Put `x^2` back in place of u.'],
 ['x^2 = −1 ~ "or" ~ x^2 = −9','Set each factor equal to 0.'],
 ['x = i, ~ −i, ~ 3i, ~ −3i','Take square roots. All four zeros are complex.'],
],{start:'x^4 + 10x^2 + 9 = 0',ans:'`i`, `−i`, `3i` and `−3i`'}),
]);

sec('t5','5','Standard form and classifying polynomials','Degree, leading coefficient, names',[
idea('What counts as a polynomial, and how to write one',[
 ['"yes:" ~ 2x^3 − 5x + 4 ~~ "no:" ~ @s{x}, ~ @f{3}{x}','In a polynomial every power of x is a whole number: 0, 1, 2, 3 and so on. So x cannot be under a root and cannot be in a denominator.'],
 ['!#b{7x} #o{− x^3} #g{+ 2x^5} #v{− 4}','Here is a polynomial with its terms in a mixed order.'],
 ['#g{2x^5} #o{− x^3} #b{+ 7x} #v{− 4}','Standard form puts the biggest power first and goes down. Each term moves together with its sign.'],
 ['!"degree" 5, ~ "leading coefficient" 2','The degree is the biggest power. The leading coefficient is the number in front of that power.'],
 ['','Names by degree: 1 linear, 2 quadratic, 3 cubic, 4 quartic, 5 quintic. Names by number of terms: 1 monomial, 2 binomial, 3 trinomial.'],
]),
Q(1,'Write in standard form. State the degree, the leading coefficient and the name.',[
 ['#g{4x^4} #o{− x^2} #b{+ 6}','Biggest power first. Each term keeps its sign.'],
 ['"degree" 4, ~ "leading coefficient" 4','The biggest power is 4, and the number in front of it is 4.'],
 ['','Degree 4 is called quartic. Three terms make a trinomial.'],
],{start:'#b{6} #o{− x^2} #g{+ 4x^4}',ans:'`4x^4 − x^2 + 6`, degree 4, leading coefficient 4, a quartic trinomial.'}),
Q(2,'Is `4x^2 + @f{3}{x}` a polynomial? Explain.',[
 ['@f{3}{x} = 3x^{−1}','Dividing by x is the same as a power of `−1`.'],
 ['','A polynomial only has whole-number powers such as 0, 1, 2, 3. The power `−1` is not allowed.'],
],{ans:'No. `@f{3}{x}` has x in the denominator, which is a negative power.'}),
Q(3,'Write in standard form and classify it.',[
 ['#g{2x^3} #o{− x} #b{+ 3}','Biggest power first. Each term keeps its sign.'],
 ['"degree" 3, ~ "leading coefficient" 2','The biggest power is 3, and the number in front of it is 2.'],
 ['','Degree 3 is called cubic. Three terms make a trinomial.'],
],{start:'#b{3} #g{+ 2x^3} #o{− x}',ans:'`2x^3 − x + 3`, a cubic trinomial with leading coefficient 2.'}),
Q(4,'Is `@s{x} + 2` a polynomial? Explain.',[
 ['@s{x} = x^{1/2}','A square root is the same as a power of one half.'],
 ['','One half is not a whole number, so this power is not allowed in a polynomial.'],
],{ans:'No. `@s{x}` is x to the power one half, which is not a whole-number power.'}),
Q(5,'Write in standard form. State the degree and the leading coefficient.',[
 ['#o{−5x^5} #g{+ x^2} #b{+ 2x}','Biggest power first. The term `−5x^5` keeps its minus sign.'],
 ['"degree" 5, ~ "leading coefficient" −5','The biggest power is 5. The number in front of it is `−5`, and the sign is part of it.'],
],{start:'#b{2x} #o{− 5x^5} #g{+ x^2}',ans:'`−5x^5 + x^2 + 2x`, degree 5, leading coefficient `−5`. It is a quintic trinomial.'}),
Q(6,'Is `@f{x + 1}{x}` a polynomial? Explain.',[
 ['@f{x + 1}{x} = @f{x}{x} + @f{1}{x} = 1 + @f{1}{x}','Write the fraction as two fractions.'],
 ['@f{1}{x} = x^{−1}','There is still an x in a denominator. That is a power of `−1`.'],
],{ans:'No. It equals `1 + @f{1}{x}`, which has x in the denominator.'}),
]);

sec('t6','6','Adding, subtracting and multiplying polynomials','Like terms, the box method',[
idea('Combine like terms. Multiply every term by every term.',[
 ['(3x^2 + 2x − 5) − (x^2 − 4x + 1)','Like terms have the same power of x. Only like terms can be added or subtracted.'],
 ['3x^2 + 2x − 5 #r{− x^2 + 4x − 1}','When you subtract, every sign in the second bracket changes.'],
 ['2x^2 + 6x − 6','`3x^2 − x^2 = 2x^2`, then `2x + 4x = 6x`, then `−5 − 1 = −6`.'],
 ['!(x + 2)(x^2 − 3x + 4)','To multiply, every term of one bracket multiplies every term of the other. A box keeps the six products in order.'],
 ['x^3 #o{− 3x^2 + 2x^2} #g{+ 4x − 6x} + 8','Like terms have the same colour in the box.'],
 ['x^3 #o{− x^2} #g{− 2x} + 8','Add each pair of like terms.'],
],{viz:{box:{top:['x^2','−3x','4'],side:['x','2'],cells:[['x^3','−3x^2','4x'],['2x^2','−6x','8']],c:[['k','o','g'],['o','g','k']],at:[[4,4,4],[4,4,4]]}}}),
Q(1,'Subtract.',[
 ['4x^3 + x^2 − 7 #r{− 2x^3 + 3x^2 − x + 2}','Every sign in the second bracket changes.'],
 ['#b{(4x^3 − 2x^3)} + #o{(x^2 + 3x^2)} − x + #g{(−7 + 2)}','Put like terms together.'],
 ['#b{2x^3} + #o{4x^2} − x #g{− 5}','Add each group.'],
],{start:'(4x^3 + x^2 − 7) − #r{(2x^3 − 3x^2 + x − 2)}',ans:'`2x^3 + 4x^2 − x − 5`'}),
Q(2,'Multiply.',[
 ['','Put `(x + 4)` down the side and `3x^2 − 2x + 5` along the top. Fill each box with a product.'],
 ['3x^3 #o{− 2x^2 + 12x^2} #g{+ 5x − 8x} + 20','Write out the six products with like terms next to each other.'],
 ['3x^3 #o{+ 10x^2} #g{− 3x} + 20','Add each pair of like terms.'],
],{start:'(x + 4)(3x^2 − 2x + 5)',ans:'`3x^3 + 10x^2 − 3x + 20`',viz:{box:{top:['3x^2','−2x','5'],side:['x','4'],cells:[['3x^3','−2x^2','5x'],['12x^2','−8x','20']],c:[['k','o','g'],['o','g','k']],at:[[1,1,1],[1,1,1]]}}}),
Q(3,'Add.',[
 ['#b{(3x^3 + x^3)} + 4x^2 − x + #g{(2 − 6)}','Put like terms together. Only the `x^3` terms and the numbers without x can be added together.'],
 ['#b{4x^3} + 4x^2 − x #g{− 4}','Add each group.'],
],{start:'(#b{3x^3} − x + #g{2}) + (#b{x^3} + 4x^2 #g{− 6})',ans:'`4x^3 + 4x^2 − x − 4`'}),
Q(4,'Subtract.',[
 ['x^2 + 7x − 3 #r{− 4x^2 + x − 9}','Every sign in the second bracket changes.'],
 ['#b{(x^2 − 4x^2)} + #o{(7x + x)} + #g{(−3 − 9)}','Put like terms together.'],
 ['#b{−3x^2} + #o{8x} #g{− 12}','Add each group.'],
],{start:'(x^2 + 7x − 3) − #r{(4x^2 − x + 9)}',ans:'`−3x^2 + 8x − 12`'}),
Q(5,'Multiply.',[
 ['','Put `(3x − 2)` down the side and `x^2 + x − 4` along the top. Fill each box with a product.'],
 ['3x^3 #o{+ 3x^2 − 2x^2} #g{− 12x − 2x} + 8','Write out the six products with like terms next to each other.'],
 ['3x^3 #o{+ x^2} #g{− 14x} + 8','Add each pair of like terms.'],
],{start:'(3x − 2)(x^2 + x − 4)',ans:'`3x^3 + x^2 − 14x + 8`',viz:{box:{top:['x^2','x','−4'],side:['3x','−2'],cells:[['3x^3','3x^2','−12x'],['−2x^2','−2x','8']],c:[['k','o','g'],['o','g','k']],at:[[1,1,1],[1,1,1]]}}}),
Q(6,'Multiply.',[
 ['#b{(x^2 − 9)}(x + 1)','Multiply the first two brackets. They are a sum and a difference of the same numbers, so `(x + 3)(x − 3) = x^2 − 9`.'],
 ['x^3 + x^2 − 9x − 9','Now multiply by `(x + 1)`: `x^2 × x`, `x^2 × 1`, `−9 × x`, `−9 × 1`.'],
],{start:'#b{(x + 3)(x − 3)}(x + 1)',ans:'`x^3 + x^2 − 9x − 9`'}),
]);

sec('t7','7','Interpreting and rewriting expressions','Growth and decay factors, difference of squares',[
idea('Reading a model of the form `A = A_0 · b^t`',[
 ['P = #b{1200}(#o{1.05})^t','This model gives a population after t years. The first number is the amount at the start, when `t = 0`.'],
 ['','Each year the amount is multiplied by the factor 1.05.'],
 ['#o{1.05} = 1 + 0.05','A factor above 1 means growth. The extra part, 0.05, is the percent change: the population grows by 5% each year.'],
 ['!V = 20000(#o{0.85})^t, ~ #o{0.85} = 1 − 0.15','A factor between 0 and 1 means decay. This car loses 15% of its value each year.'],
 ['!a^2 − b^2 = (a − b)(a + b)','Rewriting an expression can also show new information. The pattern used in this topic is the difference of two squares.'],
],{viz:{bars:{vals:[1200,1260,1323,1389.15],t:['start','1 year','2 years','3 years'],mult:'× 1.05',at:[1,2,2,2]}}}),
Q(1,'The amount of medicine in the blood is `A = 500(0.9)^t` after t hours. Interpret 500 and 0.9.',[
 ['A = #b{500}(#o{0.9})^t','500 is the amount at the start, when `t = 0`.'],
 ['#o{0.9} = 1 − 0.1','The factor is below 1, so this is decay. The amount is multiplied by 0.9 every hour.'],
 ['','Losing 0.1 of the amount means losing 10%. The amount of medicine falls by 10% each hour.'],
],{ans:'500 is the starting amount. 0.9 is a decay factor: the amount falls by 10% each hour.',
 viz:{bars:{vals:[500,450,405,364.5],t:['start','1 hour','2 hours','3 hours'],mult:'× 0.9',at:[1,2,2,2],c:'v'}}}),
Q(2,'Rewrite `x^4 − 16` as a product of factors.',[
 ['(x^2)^2 − 4^2','`x^4` is `x^2` squared and 16 is 4 squared.'],
 ['(x^2 − 4)(x^2 + 4)','Difference of two squares: `a^2 − b^2 = (a − b)(a + b)`.'],
 ['(x − 2)(x + 2)(x^2 + 4)','`x^2 − 4` is again a difference of two squares. `x^2 + 4` is a sum, so it stays as it is.'],
],{ans:'`(x − 2)(x + 2)(x^2 + 4)`'}),
Q(3,'`B = 300(1.08)^t` gives a balance after t years. Interpret 300 and 1.08.',[
 ['B = #b{300}(#o{1.08})^t','300 is the balance at the start, when `t = 0`.'],
 ['#o{1.08} = 1 + 0.08','The factor is above 1, so this is growth. The balance is multiplied by 1.08 every year.'],
 ['','Adding 0.08 of the amount means adding 8%. The balance grows by 8% each year.'],
],{ans:'300 is the starting balance. 1.08 is a growth factor: the balance grows by 8% each year.',
 viz:{bars:{vals:[300,324,349.92],t:['start','1 year','2 years'],mult:'× 1.08',at:[1,2,2]}}}),
Q(4,'Rewrite `x^4 − 625` as a product of factors.',[
 ['(x^2)^2 − 25^2','`x^4` is `x^2` squared and 625 is 25 squared.'],
 ['(x^2 − 25)(x^2 + 25)','Difference of two squares.'],
 ['(x − 5)(x + 5)(x^2 + 25)','`x^2 − 25` is again a difference of two squares. `x^2 + 25` stays as it is.'],
],{ans:'`(x − 5)(x + 5)(x^2 + 25)`'}),
Q(5,'`A = 1000(0.8)^t` gives the amount of a substance after t days. Interpret 1000 and 0.8.',[
 ['A = #b{1000}(#o{0.8})^t','1000 is the amount at the start, when `t = 0`.'],
 ['#o{0.8} = 1 − 0.2','The factor is below 1, so this is decay. The amount is multiplied by 0.8 every day.'],
 ['','Losing 0.2 of the amount means losing 20%. The amount falls by 20% each day.'],
],{ans:'1000 is the starting amount. 0.8 is a decay factor: the amount falls by 20% each day.',
 viz:{bars:{vals:[1000,800,640,512],t:['start','1 day','2 days','3 days'],mult:'× 0.8',at:[1,2,2,2],c:'v'}}}),
Q(6,'Rewrite `4x^2 − 49` as a product of factors.',[
 ['(2x)^2 − 7^2','`4x^2` is `2x` squared and 49 is 7 squared.'],
 ['(2x − 7)(2x + 7)','Difference of two squares: `a^2 − b^2 = (a − b)(a + b)` with `a = 2x` and `b = 7`.'],
],{ans:'`(2x − 7)(2x + 7)`'}),
]);
