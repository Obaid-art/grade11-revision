/* ===== Sheet 3: Grade 11 Algebra II Revision Sheet ===== */
const FOUNT=t=>-t*t+4*t;
sec('a1','1','Interpret functions in context','Intercepts, highest point, going up or down',[
Q(1,'A park fountain’s water height is `h(t) = −t^2 + 4t` metres for `0 ≤ t ≤ 4` seconds. Find and interpret the intercepts.',[
 ['h(0) = −(0)^2 + 4(0) = 0','The intercept on the height axis is where `t = 0`. Put 0 in place of t.'],
 ['−t^2 + 4t = 0','The intercepts on the time axis are where the height is 0.'],
 ['−t(t − 4) = 0, ~ "so" t = 0 ~ "or" ~ t = 4','Take out `−t`. Then set each factor equal to 0.'],
 ['','Meaning: at `t = 0` the water is at ground level, where it starts. At `t = 4` it is back at ground level. The water is in the air for 4 seconds.'],
],{ans:'The intercepts are `(0, 0)` and `(4, 0)`. The water starts at ground level and comes back to it after 4 seconds.',
 viz:{g:[-0.6,4.7,-1,5],tick:[1,1],ax:['t','h'],alt:'The height of the water against time: a curve from (0, 0) up to 4 and back to (4, 0)',items:[
  {f:FOUNT,dom:[0,4],c:'b'},{p:[0,0],c:'o',at:1,t:'(0, 0)',d:'nw'},{p:[4,0],c:'o',at:3,t:'(4, 0)',d:'ne'}]}}),
Q(2,'Find the fountain’s maximum height and when it occurs. When is the height increasing? When is it decreasing?',[
 ['t = @f{0 + 4}{2} = 2','A parabola is the same on both sides of its middle. So the highest point is in the middle of the two zeros, 0 and 4.'],
 ['h(2) = −(2)^2 + 4(2) = −4 + 8 = 4','Put `t = 2` into the formula.'],
 ['','The maximum height is 4 metres. It happens 2 seconds after the start.'],
 ['','Before the top the graph goes up, so the height is increasing from `t = 0` to `t = 2`. After the top the graph goes down, so the height is decreasing from `t = 2` to `t = 4`.'],
],{ans:'Maximum height 4 m at `t = 2` s. Increasing for `0 < t < 2`, decreasing for `2 < t < 4`.',
 viz:{g:[-0.6,4.7,-1,5],tick:[1,1],ax:['t','h'],alt:'The same curve with its highest point (2, 4) marked',items:[
  {f:FOUNT,dom:[0,4],c:'b'},{p:[0,0],c:'o'},{p:[4,0],c:'o'},
  {l:[[2,0],[2,4]],dash:1,c:'g',at:1},{p:[2,4],c:'g',at:2,t:'(2, 4)',d:'n'},
  {tx:[0,4.35],s:'increasing',c:'v',at:4},{tx:[4.6,4.35],s:'decreasing',an:'end',c:'v',at:4}]}}),
Q(3,'A tank contains `V(t) = 20(t − 3)^2 + 100` litres for `0 ≤ t ≤ 6` hours. A student says the tank is always filling because `V(t)` is positive. Evaluate the claim and explain why `V(1) = V(5)`.',[
 ['','`V(t)` positive only says there is water in the tank. Filling means the amount is going up. These are two different things.'],
 ['V(0) = 20(−3)^2 + 100 = 280, ~ V(3) = 20(0)^2 + 100 = 100','Check two times. In the first 3 hours the amount goes down from 280 litres to 100 litres. The tank is emptying then.'],
 ['V(6) = 20(3)^2 + 100 = 280','After `t = 3` the amount goes up again, back to 280 litres. So the tank fills only from `t = 3` to `t = 6`. The claim is wrong.'],
 ['V(1) = 20(−2)^2 + 100 = 180, ~ V(5) = 20(2)^2 + 100 = 180','Times 1 and 5 are both 2 hours away from 3. `(−2)^2` and `2^2` are both 4, so the two amounts are equal.'],
],{ans:'The claim is false. The tank empties from `t = 0` to 3, down to 100 L, and fills from `t = 3` to 6. `V(1) = V(5) = 180` L because 1 and 5 are the same distance from 3.',
 viz:{g:[-0.7,6.8,0,330],tick:[1,50],lab:[1,100],ax:['t','V'],alt:'The amount of water against time: down to 100 at t = 3, then up again',items:[
  {f:t=>20*(t-3)*(t-3)+100,dom:[0,6],c:'b'},
  {p:[0,280],c:'o',at:2,t:'(0, 280)',d:'e'},{p:[3,100],c:'o',at:2,t:'(3, 100)',d:'s'},{p:[6,280],c:'o',at:3,t:'(6, 280)',d:'w'},
  {l:[[1,180],[5,180]],dash:1,c:'g',at:4},{p:[1,180],c:'g',at:4,t:'(1, 180)',d:'sw'},{p:[5,180],c:'g',at:4,t:'(5, 180)',d:'se'}]}}),
Q(4,'Let `P(x) = −(x^2 + 2)`. Find the maximum point of the graph.',[
 ['P(x) = −x^2 − 2','Remove the bracket. The minus sign changes both signs.'],
 ['','`x^2` is never negative, so `−x^2` is never positive. The biggest value `−x^2` can have is 0, and that happens when `x = 0`.'],
 ['P(0) = −0 − 2 = −2','So the biggest value of P is `−2`, at `x = 0`.'],
],{ans:'The maximum point is `(0, −2)`. The parabola opens down and `(0, −2)` is its top.',
 viz:{g:[-3.6,3.6,-10,3],tick:[1,2],alt:'A parabola opening down with its top at (0, −2)',items:[
  {f:x=>-x*x-2,c:'b'},{p:[0,-2],c:'o',at:3,t:'(0, −2)',d:'ne'}]}}),
Q(5,'Water drains from an elevated tank. For `0 ≤ t ≤ 8`, `h(t) = −2t^2 + t` gives the height of the water surface in centimetres relative to a reference mark, t seconds after draining begins. Find `h(6)` and explain what the result means.',[
 ['h(#b{6}) = −2(#b{6})^2 + #b{6}','Put 6 in place of every t.'],
 ['−2(36) + 6 = −72 + 6 = −66','Square first: `6^2 = 36`. Then multiply by `−2`. Then add 6.'],
 ['','The height is measured from a reference mark. A negative height means below the mark. So after 6 seconds the water surface is 66 cm below the mark.'],
],{ans:'`h(6) = −66` cm. After 6 seconds the water surface is 66 cm below the reference mark.'}),
Q(6,'The graph shows `y = q(x)`, a quadratic function. How many times does it cross the x-axis? Give the x-intercepts.',[
 ['','Look for the points where the curve meets the x-axis. There are two of them.'],
 ['(−1, 0) ~ "and" ~ (3, 0)','Read their x-values from the axis. A point on the x-axis always has y-value 0.'],
],{ans:'Twice, at `(−1, 0)` and `(3, 0)`.',
 viz:{g:[-5,5,-5,7],tick:[1,1],lab:[1,2],alt:'A parabola opening up that crosses the x-axis at −1 and 3',items:[
  {f:x=>(x+1)*(x-3),c:'b'},{p:[-1,0],c:'o',at:2,t:'(−1, 0)',d:'nw'},{p:[3,0],c:'o',at:2,t:'(3, 0)',d:'ne'}]}}),
]);

sec('a2','2','Average rate of change','Change in output divided by change in input',[
idea('How fast does the output change, on average?',[
 ['@f{"change in output"}{"change in input"} = @f{f(b) − f(a)}{b − a}','The average rate of change on `[a, b]` uses only the two ends of the interval, `x = a` and `x = b`.'],
 ['!@f{150 − 0}{2 − 0} = 75 "km per hour"','Example: a car has gone 0 km at time 0 and 150 km after 2 hours. Its average speed is an average rate of change.'],
 ['','On a graph it is the slope of the straight line through the two end points. The graph can bend between them. Only the two end points count.'],
]),
Q(1,'Find the average rate of change of `f(x) = x^2 − 2x` on `[1, 4]`.',[
 ['f(1) = 1^2 − 2(1) = −1','Find the output at the left end, `x = 1`.'],
 ['f(4) = 4^2 − 2(4) = 8','Find the output at the right end, `x = 4`.'],
 ['@f{8 − (−1)}{4 − 1} = @f{9}{3} = 3','Change in output divided by change in input. Subtracting `−1` is the same as adding 1.'],
],{ans:'3',
 viz:{g:[-1.2,5.2,-3,10],tick:[1,2],alt:'The curve y = x squared − 2x with a straight line joining (1, −1) and (4, 8)',items:[
  {f:x=>x*x-2*x,c:'b'},{p:[1,-1],c:'o',at:1,t:'(1, −1)',d:'se'},{p:[4,8],c:'o',at:2,t:'(4, 8)',d:'nw'},
  {l:[[1,-1],[4,8]],c:'o',at:3,t:'slope 3',d:'se'}]}}),
Q(2,'During a cycling trip, a student records total distances of 0, 600 and 1,200 m at 0, 2 and 5 min. Find and interpret the average rate of change on `[0, 2]` and `[2, 5]`.',[
 ['@f{600 − 0}{2 − 0} = 300 "m per min"','On `[0, 2]` the distance changes from 0 to 600 m in 2 minutes.'],
 ['@f{1200 − 600}{5 − 2} = @f{600}{3} = 200 "m per min"','On `[2, 5]` the distance changes from 600 m to 1200 m in 3 minutes.'],
 ['','Meaning: in the first 2 minutes the student rode 300 metres each minute on average. In the next 3 minutes the student was slower, 200 metres each minute on average.'],
],{ans:'300 m per min on `[0, 2]` and 200 m per min on `[2, 5]`. These are the average speeds in the two parts of the trip.',
 viz:{g:[0,6,0,1400],tick:[1,200],lab:[1,400],ax:['min','m'],alt:'Distance against time: three points joined by two straight lines',items:[
  {p:[0,0],c:'k'},{p:[2,600],c:'k',t:'(2, 600)',d:'se'},{p:[5,1200],c:'k',t:'(5, 1200)',d:'se'},
  {l:[[0,0],[2,600]],c:'b',at:1,t:'300 m per min',d:'nw'},{l:[[2,600],[5,1200]],c:'o',at:2,t:'200 m per min',d:'nw'}]}}),
Q(3,'For `g(x) = x^2 − 4x`, find the average rate of change on `[a, a + 2]`. Then find a when the rate is 6.',[
 ['g(a + 2) = (a + 2)^2 − 4(a + 2)','The right end is `x = a + 2`. Put `a + 2` in place of x.'],
 ['a^2 + 4a + 4 − 4a − 8 = a^2 − 4','Expand. `(a + 2)^2 = a^2 + 4a + 4`. Then `4a − 4a = 0` and `4 − 8 = −4`.'],
 ['g(a + 2) − g(a) = (a^2 − 4) − (a^2 − 4a) = 4a − 4','Subtract the output at the left end, `g(a) = a^2 − 4a`. The two `a^2` terms add to 0.'],
 ['@f{4a − 4}{(a + 2) − a} = @f{4a − 4}{2} = 2a − 2','Divide by the change in input, which is 2.'],
 ['2a − 2 = 6, ~ "so" a = 4','Set the rate equal to 6. Add 2 to both sides, then divide by 2.'],
 ['@f{g(6) − g(4)}{6 − 4} = @f{12 − 0}{2} = 6 ✓','Check with `a = 4`, the interval `[4, 6]`.'],
],{ans:'The average rate of change is `2a − 2`. It equals 6 when `a = 4`.'}),
Q(4,'Use the table to find the average rate of change of F on `[−2, 3]`.',[
 ['F(#b{−2}) = 2, ~ F(#o{3}) = 17','Use only the two ends of the interval, `−2` and 3. Read their outputs from the table. The other columns are not needed.'],
 ['@f{17 − 2}{3 − (−2)} = @f{15}{5} = 3','Change in output divided by change in input. `3 − (−2) = 5`.'],
],{ans:'3',viz:{box:{corner:'x',top:['−2','0','3','5'],side:['F(x)'],cells:[['2','−1','17','24']],c:[['b','k','o','k']],at:[[0,0,0,0]]}}}),
Q(5,'Find the average rate of change of `P(x) = x^3 − 2x + 1` on `[−1, 2]`.',[
 ['P(−1) = (−1)^3 − 2(−1) + 1 = −1 + 2 + 1 = 2','Find the output at the left end, `x = −1`.'],
 ['P(2) = 2^3 − 2(2) + 1 = 8 − 4 + 1 = 5','Find the output at the right end, `x = 2`.'],
 ['@f{5 − 2}{2 − (−1)} = @f{3}{3} = 1','Change in output divided by change in input.'],
],{ans:'1'}),
]);

sec('a3','3','Graph functions by hand','An absolute value graph and a parabola',[
Q(1,'Graph `y = |x − 2| − 3`. Label the vertex and all intercepts.',[
 ['x − 2 = 0, ~ "so" x = 2 ~ "and" ~ y = −3','An absolute value graph is a V shape. Its corner is called the vertex. It is where the inside of the bars equals 0.'],
 ['y = |0 − 2| − 3 = 2 − 3 = −1','y-intercept: put `x = 0`.'],
 ['|x − 2| = 3','x-intercepts: put `y = 0`, then add 3 to both sides.'],
 ['x − 2 = 3 ~ "or" ~ x − 2 = −3, ~ "so" x = 5 ~ "or" ~ x = −1','Two numbers are 3 steps away from zero: 3 and `−3`.'],
 ['','Join the points with two straight lines that meet at the vertex. The V opens up.'],
],{ans:'Vertex `(2, −3)`. x-intercepts `(−1, 0)` and `(5, 0)`. y-intercept `(0, −1)`.',
 viz:{g:[-4,8,-5,6],tick:[1,1],lab:[2,1],alt:'A V-shaped graph with its corner at (2, −3)',items:[
  {p:[2,-3],c:'o',at:1,t:'(2, −3)',d:'s'},{p:[0,-1],c:'g',at:2,t:'(0, −1)',d:'sw'},
  {p:[5,0],c:'v',at:4,t:'(5, 0)',d:'se'},{p:[-1,0],c:'v',at:4,t:'(−1, 0)',d:'nw'},
  {f:x=>Math.abs(x-2)-3,c:'b',at:5}]}}),
Q(2,'Graph `y = (x + 1)^2 − 4`. Label the vertex, the axis of symmetry and all intercepts.',[
 ['"vertex" ~ (−1, −4)','This is vertex form, `y = (x − h)^2 + k`, and the vertex is `(h, k)`. Here `x + 1` is `x − (−1)`, so `h = −1` and `k = −4`.'],
 ['x = −1','The axis of symmetry is the vertical line through the vertex.'],
 ['y = (0 + 1)^2 − 4 = −3','y-intercept: put `x = 0`.'],
 ['(x + 1)^2 = 4, ~ "so" x + 1 = 2 ~ "or" ~ x + 1 = −2','x-intercepts: put `y = 0` and add 4. Then take the square root of both sides.'],
 ['x = 1 ~ "or" ~ x = −3','Subtract 1.'],
 ['','Draw a parabola that opens up through these points. It is the same on both sides of the line `x = −1`.'],
],{ans:'Vertex `(−1, −4)`. Axis of symmetry `x = −1`. x-intercepts `(−3, 0)` and `(1, 0)`. y-intercept `(0, −3)`.',
 viz:{g:[-6,4,-5,6],tick:[1,1],lab:[1,1],alt:'A parabola opening up with vertex (−1, −4)',items:[
  {p:[-1,-4],c:'o',at:1,t:'(−1, −4)',d:'s'},{l:[[-1,-5],[-1,6]],dash:1,c:'g',at:2},
  {p:[0,-3],c:'g',at:3,t:'(0, −3)',d:'se'},{p:[1,0],c:'v',at:5,t:'(1, 0)',d:'se'},{p:[-3,0],c:'v',at:5,t:'(−3, 0)',d:'sw'},
  {f:x=>(x+1)*(x+1)-4,c:'b',at:6}]}}),
]);

sec('a4','4','Inverse functions','Going backwards: swap x and y',[
idea('The inverse function goes backwards',[
 ['','A function takes an input and gives an output. The inverse function does the opposite: it takes that output and gives back the input.'],
 ['f(x) = 2x: ~ 3 → 6 ~~ f^{−1}(x) = @f{x}{2}: ~ 6 → 3','Example: f doubles a number. Its inverse halves it. The inverse of f is written `f^{−1}`.'],
 ['(a, b) ~ "on" f ~ → ~ (b, a) ~ "on" f^{−1}','So every point swaps its two numbers. On a graph, the inverse is the mirror picture of f in the line `y = x`.'],
 ['','How to find an inverse: write `y = f(x)`, swap x and y, then solve for y.'],
 ['','Only a one-to-one function has an inverse function. One-to-one means two different inputs never give the same output.'],
],{viz:{g:[-2,8,-2,8],tick:[1,1],lab:[2,2],alt:'The line y = 2x, the line y = x over 2, and the mirror line y = x between them',items:[
  {f:x=>2*x,c:'b'},{p:[3,6],c:'b',t:'(3, 6)',d:'nw'},
  {l:[[-2,-2],[8,8]],dash:1,c:'k',at:3,t:'y = x',d:'se'},
  {f:x=>x/2,c:'o',at:2},{p:[6,3],c:'o',at:2,t:'(6, 3)',d:'se'}]}}),
Q(1,'Find the inverse of `f(x) = 3x − 6` using algebra.',[
 ['#o{x} = 3#b{y} − 6','Write f as `y = 3x − 6`. Then swap x and y.'],
 ['x + 6 = 3y','Now solve for y. Add 6 to both sides.'],
 ['y = @f{x + 6}{3}','Divide both sides by 3.'],
 ['!f(4) = 6 ~ "and" ~ f^{−1}(6) = @f{6 + 6}{3} = 4 ✓','Check: f sends 4 to 6, and the inverse sends 6 back to 4.'],
],{start:'#b{y} = 3#o{x} − 6',ans:'`f^{−1}(x) = @f{x + 6}{3}`'}),
Q(2,'Graph `f(x) = 2x − 4` and `y = x` on the same axes. Reflect f across `y = x` to draw the inverse. Label two pairs of matching points and write the equation of the inverse.',[
 ['','Draw `f(x) = 2x − 4`. Two easy points: `x = 0` gives `y = −4`, and `x = 2` gives `y = 0`.'],
 ['','Draw the line `y = x`. It is the mirror.'],
 ['(0, −4) → (−4, 0) ~~ (2, 0) → (0, 2)','To reflect a point in the line `y = x`, swap its two numbers.'],
 ['','Join the two new points with a straight line. This line is the inverse.'],
 ['m = @f{2 − 0}{0 − (−4)} = @f{1}{2}, ~ "so" f^{−1}(x) = @f{x}{2} + 2','The slope of the new line is the change in y divided by the change in x. The line crosses the y-axis at 2.'],
],{ans:'`(0, −4)` matches `(−4, 0)`, and `(2, 0)` matches `(0, 2)`. The inverse is `f^{−1}(x) = @f{x}{2} + 2`.',
 viz:{g:[-6.5,6.5,-6.5,6.5],tick:[1,1],lab:[2,2],alt:'The line y = 2x − 4, the mirror line y = x, and the reflected line',items:[
  {f:x=>2*x-4,c:'b',at:1},{p:[0,-4],c:'b',at:1,t:'(0, −4)',d:'se'},{p:[2,0],c:'b',at:1,t:'(2, 0)',d:'se'},
  {l:[[-6.5,-6.5],[6.5,6.5]],dash:1,c:'k',at:2,t:'y = x',d:'se'},
  {p:[-4,0],c:'o',at:3,t:'(−4, 0)',d:'nw'},{p:[0,2],c:'o',at:3,t:'(0, 2)',d:'nw'},
  {f:x=>x/2+2,c:'o',at:4}]}}),
Q(3,'Let `f(x) = (x − 2)^2 + 1` for `x ≥ 2`. Find the inverse, state its domain and range, and justify your choice of square-root branch.',[
 ['x = (y − 2)^2 + 1','Write `y = (x − 2)^2 + 1` and swap x and y.'],
 ['x − 1 = (y − 2)^2','Subtract 1 from both sides.'],
 ['y − 2 = ±@s{x − 1}','Take the square root of both sides. There are two possible signs. Choosing one of them is called choosing the branch.'],
 ['y − 2 = +@s{x − 1}','The inputs of f are `x ≥ 2`. They become the outputs of the inverse, so `y ≥ 2`. Then `y − 2` is never negative, so take the plus sign.'],
 ['f^{−1}(x) = 2 + @s{x − 1}','Add 2 to both sides.'],
 ['"domain" ~ [1, ∞), ~~ "range" ~ [2, ∞)','The domain and the range swap. f has domain `x ≥ 2`. Its smallest output is `f(2) = 1`, so its range is `y ≥ 1`.'],
],{ans:'`f^{−1}(x) = 2 + @s{x − 1}`, with domain `[1, ∞)` and range `[2, ∞)`. The plus sign is chosen because the outputs of the inverse must be 2 or more.'}),
Q(4,'Find the inverse of `g(x) = @f{x + 5}{4}`.',[
 ['#o{x} = @f{#b{y} + 5}{4}','Write g as `y = @f{x + 5}{4}`. Then swap x and y.'],
 ['4x = y + 5','Multiply both sides by 4.'],
 ['y = 4x − 5','Subtract 5 from both sides.'],
 ['!g(3) = @f{3 + 5}{4} = 2 ~ "and" ~ g^{−1}(2) = 4(2) − 5 = 3 ✓','Check: g sends 3 to 2, and the inverse sends 2 back to 3.'],
],{start:'#b{y} = @f{#o{x} + 5}{4}',ans:'`g^{−1}(x) = 4x − 5`'}),
Q(5,'The point `(1, 6)` lies on the graph of a one-to-one function f. What point lies on the graph of `f^{−1}`? Explain.',[
 ['f(#b{1}) = #o{6}','The point `(1, 6)` on the graph means that the input 1 gives the output 6.'],
 ['f^{−1}(#o{6}) = #b{1}','The inverse goes backwards. It takes 6 and gives back 1.'],
 ['(#o{6}, #b{1})','So the input and the output swap places.'],
],{ans:'`(6, 1)`. In the inverse the input and the output swap.'}),
Q(6,'Let `f(x) = x^4 − 9`. Explain why f has no inverse function on all real numbers. Restrict the domain to `x ≥ 0`, then find `f^{−1}` and state its domain and range.',[
 ['f(2) = 16 − 9 = 7, ~ f(−2) = 16 − 9 = 7','Two different inputs give the same output, because a fourth power loses the minus sign. So f is not one-to-one. Going backwards from 7, there would be two answers.'],
 ['x = y^4 − 9','Now keep only `x ≥ 0`. On that half every output comes from one input. Write `y = x^4 − 9` and swap x and y.'],
 ['y^4 = x + 9','Add 9 to both sides.'],
 ['f^{−1}(x) = @r{4}{x + 9}','Take the fourth root. Take the root that is not negative, because the outputs of the inverse are the inputs of f, and those are 0 or more.'],
 ['"domain" ~ [−9, ∞), ~~ "range" ~ [0, ∞)','The smallest output of f is `f(0) = −9`, so the range of f is `y ≥ −9`. That becomes the domain of the inverse. The range of the inverse is the domain we kept, `x ≥ 0`.'],
],{ans:'On all real numbers `f(−a) = f(a)`, so f is not one-to-one. For `x ≥ 0`: `f^{−1}(x) = @r{4}{x + 9}`, with domain `[−9, ∞)` and range `[0, ∞)`.',
 viz:{g:[-3,3,-11,11],tick:[1,2],lab:[1,4],alt:'The graph of y = x to the fourth − 9 with a flat line at height 7 that meets it twice',items:[
  {f:x=>x**4-9,c:'b'},{l:[[-3,7],[3,7]],dash:1,c:'o',at:1},
  {p:[-2,7],c:'o',at:1,t:'(−2, 7)',d:'nw'},{p:[2,7],c:'o',at:1,t:'(2, 7)',d:'ne'}]}}),
]);

sec('a5','5','Polynomial zeros and sketches','Factor, find the zeros, sketch',[
Q(1,'Find the zeros, the y-intercept and the end behaviour of `p(x) = (x + 3)(x − 4)(x − 5)`. Sketch the graph.',[
 ['x = −3, ~ x = 4, ~ x = 5','Zeros: set each factor equal to 0. Every factor has power 1, so the graph crosses the axis at all three.'],
 ['p(0) = (3)(−4)(−5) = 60','y-intercept: put `x = 0`. Two negatives multiply to a positive.'],
 ['x · x · x = x^3','End behaviour: multiply the leading terms. Degree 3 with a positive sign means the graph falls on the left and rises on the right.'],
 ['','Join it up. Come up from the bottom left and cross at `−3`. Pass through `(0, 60)`. Come down and cross at 4. Go a little below the axis, then cross at 5 and keep going up.'],
],{ans:'Zeros `−3`, 4 and 5. y-intercept `(0, 60)`. The graph falls on the left and rises on the right.',
 viz:{g:[-4.6,6.6,-40,80],tick:[1,20],alt:'Graph of p(x) = (x + 3)(x − 4)(x − 5)',items:[
  {p:[-3,0],c:'o',at:1},{p:[4,0],c:'o',at:1},{p:[5,0],c:'o',at:1},
  {p:[0,60],c:'g',at:2,t:'(0, 60)',d:'ne'},
  {f:x=>(x+3)*(x-4)*(x-5),c:'b',at:4}]}}),
Q(2,'Factor `p(x) = x^3 − 4x`. Find all real zeros and sketch the graph using the intercepts and the end behaviour.',[
 ['x(x^2 − 4)','x is in both terms. Take it out.'],
 ['x(x − 2)(x + 2)','`x^2 − 4` is a difference of two squares.'],
 ['x = 0, ~ x = 2, ~ x = −2','Set each factor equal to 0. Every factor has power 1, so the graph crosses at all three zeros.'],
 ['','The leading term is `x^3` with a positive sign. So the graph falls on the left and rises on the right. Draw it through `−2`, 0 and 2.'],
],{ans:'`p(x) = x(x − 2)(x + 2)`. Zeros `−2`, 0 and 2. The graph falls on the left and rises on the right.',
 viz:{g:[-3.2,3.2,-7,7],tick:[1,2],alt:'Graph of p(x) = x cubed − 4x',items:[
  {p:[-2,0],c:'o',at:3},{p:[0,0],c:'o',at:3},{p:[2,0],c:'o',at:3},
  {f:x=>x*x*x-4*x,c:'b',at:4}]}}),
Q(3,'Construct and sketch a least-degree polynomial whose graph touches the x-axis at `x = −2`, crosses at `x = 1`, and passes through `(0, 8)`. Label the intercepts and show the end behaviour.',[
 ['(x + 2)^2','The graph touches the axis at `−2`, so the factor `(x + 2)` is squared. Power 2 is the smallest power that touches.'],
 ['(x − 1)','The graph crosses at 1, so the factor `(x − 1)` has power 1.'],
 ['p(x) = a(x + 2)^2(x − 1)','Multiply the factors. A number a in front can stretch or flip the graph. It does not move the zeros.'],
 ['p(0) = a(2)^2(−1) = −4a = 8, ~ "so" a = −2','Use the point `(0, 8)` to find a. Put `x = 0` and set the result equal to 8.'],
 ['p(x) = −2(x + 2)^2(x − 1)','Degree 3 with a negative sign. So the graph rises on the left and falls on the right.'],
 ['','Sketch it. Come down from the top left, touch the axis at `−2`, go up to `(0, 8)`, then come down, cross at 1 and keep falling.'],
],{ans:'`p(x) = −2(x + 2)^2(x − 1)`. It touches at `(−2, 0)`, crosses at `(1, 0)` and passes through `(0, 8)`. It rises on the left and falls on the right.',
 viz:{g:[-4.2,2.6,-12,14],tick:[1,2],lab:[1,4],alt:'Graph of p(x) = −2(x + 2) squared (x − 1)',items:[
  {p:[-2,0],c:'o',at:1,t:'touches',d:'s'},{p:[1,0],c:'o',at:2,t:'crosses',d:'ne'},
  {p:[0,8],c:'g',at:4,t:'(0, 8)',d:'ne'},
  {f:x=>-2*(x+2)*(x+2)*(x-1),c:'b',at:6}]}}),
Q(4,'Factor `P(x) = x^4 − 13x^2 + 36` completely and find all real zeros.',[
 ['u^2 − 13u + 36, ~ u = x^2','It has `x^4`, `x^2` and a number, so let `u = x^2`.'],
 ['(u − 4)(u − 9)','Two numbers that multiply to 36 and add to `−13` are `−4` and `−9`.'],
 ['(x^2 − 4)(x^2 − 9)','Put `x^2` back in place of u.'],
 ['(x − 2)(x + 2)(x − 3)(x + 3)','Both brackets are differences of two squares.'],
 ['x = 2, ~ −2, ~ 3, ~ −3','Set each factor equal to 0.'],
],{ans:'`P(x) = (x − 2)(x + 2)(x − 3)(x + 3)`. Zeros: `−3`, `−2`, 2 and 3.'}),
Q(5,'Find all real zeros of `Q(x) = x^4 − 2x^3 − 15x^2`. State each multiplicity.',[
 ['x^2(x^2 − 2x − 15)','Every term has `x^2` in it. Take it out.'],
 ['x^2(x − 5)(x + 3)','Two numbers that multiply to `−15` and add to `−2` are `−5` and 3.'],
 ['x = 0, ~ x = 5, ~ x = −3','Set each factor equal to 0.'],
 ['','The multiplicity of a zero is the power on its factor. `x^2` has power 2, so the zero 0 has multiplicity 2. The other two factors have power 1.'],
],{ans:'Zeros: 0 with multiplicity 2, and `−3` and 5 with multiplicity 1 each.'}),
Q(6,'Factor `R(x) = x^3 − 3x^2 − 4x + 12` by grouping and find all real zeros.',[
 ['#b{x^2(x − 3)} #o{− 4(x − 3)}','Group in pairs. Take `x^2` out of the first pair and `−4` out of the second.'],
 ['(x − 3)(x^2 − 4)','Both parts have `(x − 3)` in them. Take it out.'],
 ['(x − 3)(x − 2)(x + 2)','`x^2 − 4` is a difference of two squares.'],
 ['x = 3, ~ x = 2, ~ x = −2','Set each factor equal to 0.'],
],{start:'#b{x^3 − 3x^2} #o{− 4x + 12}',ans:'`R(x) = (x − 3)(x − 2)(x + 2)`. Zeros: `−2`, 2 and 3.'}),
Q(7,'Find all real zeros of `S(x) = 2x^3 + 5x^2 − 3x`.',[
 ['x(2x^2 + 5x − 3)','x is in every term. Take it out.'],
 ['x(2x − 1)(x + 3)','Factor the quadratic. Check by expanding: `2x^2 + 6x − x − 3`.'],
 ['x = 0, ~ x = @f{1}{2}, ~ x = −3','Set each factor equal to 0. `2x − 1 = 0` gives `x = @f{1}{2}`.'],
],{ans:'Zeros: `−3`, 0 and `@f{1}{2}`.'}),
Q(8,'Find all real zeros of `T(x) = x^3 − 8`.',[
 ['x^3 − 2^3','8 is 2 cubed. This is a difference of two cubes.'],
 ['(x − 2)(x^2 + 2x + 4)','Use `a^3 − b^3 = (a − b)(a^2 + ab + b^2)` with `a = x` and `b = 2`.'],
 ['x = 2','The first factor gives the zero 2.'],
 ['D = 2^2 − 4(1)(4) = 4 − 16 = −12','For the second factor, check the discriminant `b^2 − 4ac`. It is negative, so `x^2 + 2x + 4` has no real zeros.'],
],{ans:'The only real zero is 2.'}),
Q(9,'For `f(x) = (x + 3)(x − 2)(x − 4)`, find the zeros and the y-intercept, describe the end behaviour, and sketch the graph.',[
 ['x = −3, ~ x = 2, ~ x = 4','Zeros: set each factor equal to 0. Every factor has power 1, so the graph crosses at all three.'],
 ['f(0) = (3)(−2)(−4) = 24','y-intercept: put `x = 0`. Two negatives multiply to a positive.'],
 ['x · x · x = x^3','Degree 3 with a positive sign. The graph falls on the left and rises on the right.'],
 ['','Join it up. Come up from the bottom left and cross at `−3`. Pass through `(0, 24)`. Come down and cross at 2. Go below the axis, then cross at 4 and keep going up.'],
],{ans:'Zeros `−3`, 2 and 4. y-intercept `(0, 24)`. The graph falls on the left and rises on the right.',
 viz:{g:[-4.6,5.6,-20,40],tick:[1,10],alt:'Graph of f(x) = (x + 3)(x − 2)(x − 4)',items:[
  {p:[-3,0],c:'o',at:1},{p:[2,0],c:'o',at:1},{p:[4,0],c:'o',at:1},
  {p:[0,24],c:'g',at:2,t:'(0, 24)',d:'ne'},
  {f:x=>(x+3)*(x-2)*(x-4),c:'b',at:4}]}}),
]);

sec('a6','6','Solve quadratic equations','Factoring, the quadratic formula, the discriminant',[
idea('The quadratic formula and the discriminant',[
 ['ax^2 + bx + c = 0','Every quadratic equation can be written like this. a, b and c are the three numbers in it.'],
 ['x = @f{−b ± @s{b^2 − 4ac}}{2a}','The quadratic formula gives the solutions of every quadratic equation. Use it when factoring is hard.'],
 ['D = b^2 − 4ac','The part under the root is called the discriminant. It tells you what kind of solutions you will get.'],
 ['','D positive, the blue curve: the graph crosses the x-axis twice, so there are two different real solutions. D zero, the green curve: it touches once, so there is one real solution that repeats.'],
 ['','D negative, the violet curve: the graph never reaches the x-axis. There are no real solutions. The two solutions are complex numbers, because the root of a negative number has an `i` in it.'],
],{viz:{g:[-4,4,-5,9],tick:[1,2],alt:'Three parabolas: one crosses the x-axis twice, one touches it once, one stays above it',items:[
  {f:x=>x*x-4,c:'b',at:4},{p:[0,-4],c:'b',at:4,t:'D > 0',d:'se'},
  {f:x=>x*x,c:'g',at:4},{p:[0,0],c:'g',at:4,t:'D = 0',d:'se'},
  {f:x=>x*x+3,c:'v',at:5},{p:[0,3],c:'v',at:5,t:'D < 0',d:'se'}]}}),
Q(1,'Solve `x^2 − 7x + 12 = 0` by factoring.',[
 ['(x − 3)(x − 4) = 0','Two numbers that multiply to 12 and add to `−7` are `−3` and `−4`.'],
 ['x = 3 ~ "or" ~ x = 4','Set each factor equal to 0.'],
 ['3^2 − 7(3) + 12 = 9 − 21 + 12 = 0 ✓','Check one answer in the original equation.'],
],{ans:'`x = 3` or `x = 4`'}),
Q(2,'Solve `2x^2 + 4x − 3 = 0` using the quadratic formula. Give exact answers.',[
 ['a = 2, ~ b = 4, ~ c = −3','Read a, b and c from the equation. The sign belongs to the number.'],
 ['D = 4^2 − 4(2)(−3) = 16 + 24 = 40','Work out the discriminant first. Minus times minus gives plus.'],
 ['x = @f{−4 ± @s{40}}{2(2)} = @f{−4 ± @s{40}}{4}','Put the numbers into the formula.'],
 ['@s{40} = @s{4 × 10} = 2@s{10}','Take the biggest square number out of the root.'],
 ['x = @f{−4 ± 2@s{10}}{4} = @f{−2 ± @s{10}}{2}','Divide the top and the bottom by 2. Exact means you leave the root as it is.'],
],{ans:'`x = @f{−2 + @s{10}}{2}` or `x = @f{−2 − @s{10}}{2}`'}),
Q(3,'Solve `2x^2 − 8x + 11 = 0`. Then find all real k for which `2x^2 − 8x + k = 0` has no real solutions.',[
 ['a = 2, ~ b = −8, ~ c = 11','Read a, b and c from the equation.'],
 ['D = (−8)^2 − 4(2)(11) = 64 − 88 = −24','The discriminant is negative, so the solutions are complex.'],
 ['x = @f{8 ± @s{−24}}{4}','Put the numbers into the formula. `−b` is `+8` and `2a` is 4.'],
 ['@s{−24} = i@s{4 × 6} = 2@s{6} i','The minus sign comes out as `i`. Then take the 4 out of the root.'],
 ['x = @f{8 ± 2@s{6} i}{4} = 2 ± @f{@s{6}}{2} i','Divide each part of the top by 4.'],
 ['D = (−8)^2 − 4(2)(k) = 64 − 8k','Second part. With k in place of 11, the discriminant is `64 − 8k`.'],
 ['64 − 8k < 0, ~ "so" k > 8','No real solutions means the discriminant is negative. Add `8k` to both sides to get `64 < 8k`, then divide by 8.'],
],{ans:'`x = 2 ± @f{@s{6}}{2} i`. The equation with k has no real solutions when `k > 8`.'}),
Q(4,'Solve `x^2 + 6x + 13 = 0`. Write the roots in the form `a + bi`.',[
 ['a = 1, ~ b = 6, ~ c = 13','Read a, b and c from the equation.'],
 ['D = 6^2 − 4(1)(13) = 36 − 52 = −16','The discriminant is negative, so the roots are complex.'],
 ['x = @f{−6 ± @s{−16}}{2} = @f{−6 ± 4i}{2}','Put the numbers into the formula. `@s{−16} = 4i`.'],
 ['x = −3 ± 2i','Divide each part of the top by 2.'],
],{ans:'`x = −3 + 2i` or `x = −3 − 2i`'}),
Q(5,'Solve `2x^2 − 4x + 10 = 0`. Write the roots in the form `a + bi`.',[
 ['x^2 − 2x + 5 = 0','Every term can be divided by 2. This makes the numbers smaller.'],
 ['D = (−2)^2 − 4(1)(5) = 4 − 20 = −16','Now `a = 1`, `b = −2` and `c = 5`. The discriminant is negative, so the roots are complex.'],
 ['x = @f{2 ± @s{−16}}{2} = @f{2 ± 4i}{2}','Put the numbers into the formula. `−b` is `+2`, and `@s{−16} = 4i`.'],
 ['x = 1 ± 2i','Divide each part of the top by 2.'],
],{ans:'`x = 1 + 2i` or `x = 1 − 2i`'}),
Q(6,'Solve `x^2 − 4x + 8 = 0`. Use the discriminant to justify whether the roots are nonreal complex numbers.',[
 ['D = (−4)^2 − 4(1)(8) = 16 − 32 = −16','Here `a = 1`, `b = −4` and `c = 8`. The discriminant is negative, so the roots are not real. They are nonreal complex numbers.'],
 ['x = @f{4 ± @s{−16}}{2} = @f{4 ± 4i}{2}','Put the numbers into the formula. `−b` is `+4`, and `@s{−16} = 4i`.'],
 ['x = 2 ± 2i','Divide each part of the top by 2.'],
],{ans:'`D = −16`, which is negative, so the roots are nonreal complex numbers: `x = 2 + 2i` and `x = 2 − 2i`.'}),
Q(7,'Solve `3x^2 + 12x + 12 = 0`. Use the discriminant to justify whether the roots are nonreal complex numbers.',[
 ['D = 12^2 − 4(3)(12) = 144 − 144 = 0','Here `a = 3`, `b = 12` and `c = 12`. The discriminant is 0. So there is one real root that repeats. The roots are real.'],
 ['x = @f{−12 ± @s{0}}{2(3)} = @f{−12}{6} = −2','Put the numbers into the formula. The root of 0 is 0, so the ± changes nothing.'],
 ['3(x + 2)^2 = 0','Another way to see it: divide by 3 to get `x^2 + 4x + 4`, which is `(x + 2)^2`.'],
],{ans:'`D = 0`, so the roots are not nonreal. There is one repeated real root, `x = −2`.'}),
Q(8,'Solve `2x^2 + x − 6 = 0`. Use the discriminant to justify whether the roots are nonreal complex numbers.',[
 ['D = 1^2 − 4(2)(−6) = 1 + 48 = 49','Here `a = 2`, `b = 1` and `c = −6`. The discriminant is positive. So there are two different real roots.'],
 ['x = @f{−1 ± @s{49}}{2(2)} = @f{−1 ± 7}{4}','Put the numbers into the formula. `@s{49} = 7`.'],
 ['x = @f{6}{4} = @f{3}{2} ~ "or" ~ x = @f{−8}{4} = −2','Use the plus sign, then the minus sign.'],
],{ans:'`D = 49`, which is positive, so the roots are real: `x = @f{3}{2}` and `x = −2`.'}),
]);
