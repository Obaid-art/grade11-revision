sec('t8','8','Factoring using structure','Common factor, cubes, quadratic form',[
idea('Three things to look for, in this order',[
 ['3x^4 − 12x^2 = #b{3x^2}(x^2 − 4)','First, always take out the greatest common factor. Here every term can be divided by `3x^2`.'],
 ['#b{3x^2}(x − 2)(x + 2)','Then look for a pattern in what is left. `x^2 − 4` is a difference of two squares.'],
 ['!a^3 + b^3 = (a + b)(a^2 − ab + b^2)','Sum of two cubes. The first bracket keeps the plus sign. In the second bracket the middle term gets the opposite sign.'],
 ['!a^3 − b^3 = (a − b)(a^2 + ab + b^2)','Difference of two cubes. The first bracket keeps the minus sign, and the middle term of the second bracket gets a plus. The last term is plus in both formulas.'],
 ['!x^3 + 27 = x^3 + 3^3 = (x + 3)(x^2 − 3x + 9)','Example with `a = x` and `b = 3`. The second bracket is `a^2`, then `ab = 3x`, then `b^2 = 9`.'],
 ['!x^4 − 5x^2 + 4 ~ → ~ u^2 − 5u + 4 = (u − 1)(u − 4)','Quadratic form: when you see `x^4`, `x^2` and a number, let `u = x^2`. Factor in u first.'],
 ['(x^2 − 1)(x^2 − 4) = (x − 1)(x + 1)(x − 2)(x + 2)','Put `x^2` back in place of u. Then keep factoring until nothing more can be factored.'],
]),
Q(1,'Factor `3x^3 + 81`.',[
 ['#b{3}(x^3 + 27)','Take out the common factor 3.'],
 ['#b{3}(x^3 + 3^3)','27 is 3 cubed. The bracket is a sum of two cubes with `a = x` and `b = 3`.'],
 ['#b{3}(x + 3)(x^2 − 3x + 9)','Use `a^3 + b^3 = (a + b)(a^2 − ab + b^2)`.'],
],{ans:'`3(x + 3)(x^2 − 3x + 9)`'}),
Q(2,'Factor `x^4 − 10x^2 + 9`.',[
 ['u^2 − 10u + 9, ~ u = x^2','It has `x^4`, `x^2` and a number, so let `u = x^2`.'],
 ['(u − 1)(u − 9)','Two numbers that multiply to 9 and add to `−10` are `−1` and `−9`.'],
 ['(x^2 − 1)(x^2 − 9)','Put `x^2` back in place of u.'],
 ['(x − 1)(x + 1)(x − 3)(x + 3)','Both brackets are differences of two squares.'],
],{ans:'`(x − 1)(x + 1)(x − 3)(x + 3)`'}),
Q(3,'Factor `x^3 − 125`.',[
 ['x^3 − 5^3','125 is 5 cubed. This is a difference of two cubes with `a = x` and `b = 5`.'],
 ['(x − 5)(x^2 + 5x + 25)','Use `a^3 − b^3 = (a − b)(a^2 + ab + b^2)`. Here `ab = 5x` and `b^2 = 25`.'],
],{ans:'`(x − 5)(x^2 + 5x + 25)`'}),
Q(4,'Factor `2x^3 + 54`.',[
 ['#b{2}(x^3 + 27)','Take out the common factor 2.'],
 ['#b{2}(x + 3)(x^2 − 3x + 9)','`x^3 + 27` is a sum of two cubes with `a = x` and `b = 3`.'],
],{ans:'`2(x + 3)(x^2 − 3x + 9)`'}),
Q(5,'Factor `x^4 − 5x^2 − 36`.',[
 ['u^2 − 5u − 36, ~ u = x^2','It has `x^4`, `x^2` and a number, so let `u = x^2`.'],
 ['(u − 9)(u + 4)','Two numbers that multiply to `−36` and add to `−5` are `−9` and 4.'],
 ['(x^2 − 9)(x^2 + 4)','Put `x^2` back in place of u.'],
 ['(x − 3)(x + 3)(x^2 + 4)','`x^2 − 9` is a difference of two squares. `x^2 + 4` is a sum, so it stays.'],
],{ans:'`(x − 3)(x + 3)(x^2 + 4)`'}),
Q(6,'Factor `4x^4 − 36x^2`.',[
 ['#b{4x^2}(x^2 − 9)','Take out the greatest common factor. Both terms can be divided by `4x^2`.'],
 ['#b{4x^2}(x − 3)(x + 3)','`x^2 − 9` is a difference of two squares.'],
],{ans:'`4x^2(x − 3)(x + 3)`'}),
]);

sec('t9','9','The Remainder Theorem and Factor Theorem','Substitute a number to get the remainder',[
idea('The remainder after dividing by `(x − c)` is `P(c)`',[
 ['P(x) = x^3 − 2x^2 + 5x − 1 ~ "divided by" ~ (x − #b{2})','Remainder Theorem: when `P(x)` is divided by `(x − c)`, the remainder is `P(c)`. There is no need for long division. Substitute instead.'],
 ['P(#b{2}) = (#b{2})^3 − 2(#b{2})^2 + 5(#b{2}) − 1','Here `c = 2`. Put 2 in place of every x.'],
 ['8 − 8 + 10 − 1 = 9','The remainder is 9.'],
 ['!P(x) = (x − c) · "quotient" + "remainder"','Why it works: every division can be written like this. The quotient is the result of the division. Put `x = c` and the first part becomes 0, so only the remainder is left.'],
 ['!P(c) = 0 ~ "means" ~ (x − c) ~ "is a factor"','Factor Theorem: if the remainder is 0, then `(x − c)` divides with nothing left over. That makes it a factor.'],
 ['!x + 2 = x − (−2), ~ "so" c = −2','Take care with the sign. For `(x + 2)` use `c = −2`.'],
]),
Q(1,'Find the remainder when `P(x) = 2x^3 − x^2 − 4x + 3` is divided by `(x + 2)`.',[
 ['c = #b{−2}','`x + 2` is `x − (−2)`, so `c = −2`. The remainder is `P(−2)`.'],
 ['P(#b{−2}) = 2(#b{−2})^3 − (#b{−2})^2 − 4(#b{−2}) + 3','Put `−2` in place of every x.'],
 ['−16 − 4 + 8 + 3 = −9','`(−2)^3 = −8`, so `2(−8) = −16`. `(−2)^2 = 4`. And `−4(−2) = +8`.'],
],{ans:'The remainder is `−9`.'}),
Q(2,'Find k so that `(x − 3)` is a factor of `P(x) = x^3 − 4x^2 + kx + 6`.',[
 ['P(#b{3}) = 0','`(x − 3)` is a factor only when `P(3) = 0`.'],
 ['(#b{3})^3 − 4(#b{3})^2 + k(#b{3}) + 6 = 0','Put 3 in place of every x.'],
 ['27 − 36 + 3k + 6 = 0','`3^3 = 27` and `4 × 9 = 36`.'],
 ['3k − 3 = 0, ~ "so" k = 1','`27 − 36 + 6 = −3`. Add 3 to both sides, then divide by 3.'],
],{ans:'`k = 1`'}),
Q(3,'Find the remainder when `x^3 − 6x + 2` is divided by `(x − 3)`.',[
 ['c = #b{3}','We divide by `(x − 3)`, so `c = 3`. The remainder is `P(3)`.'],
 ['P(#b{3}) = (#b{3})^3 − 6(#b{3}) + 2','Put 3 in place of every x.'],
 ['27 − 18 + 2 = 11','`3^3 = 27` and `6 × 3 = 18`.'],
],{ans:'The remainder is 11.'}),
Q(4,'Show that `(x − 1)` is a factor of `x^3 − x^2 − 4x + 4`, and factor it fully.',[
 ['P(1) = 1 − 1 − 4 + 4 = 0','Factor Theorem: `(x − 1)` is a factor if `P(1) = 0`. It is.'],
 ['!x^2(x − 1) − 4(x − 1)','Now factor by grouping. Take `x^2` out of the first two terms and `−4` out of the last two.'],
 ['(x − 1)(x^2 − 4)','Both parts have `(x − 1)` in them. Take it out.'],
 ['(x − 1)(x − 2)(x + 2)','`x^2 − 4` is a difference of two squares.'],
],{ans:'`P(1) = 0`, so `(x − 1)` is a factor. Fully factored: `(x − 1)(x − 2)(x + 2)`.'}),
Q(5,'Find k so that `(x − 2)` is a factor of `x^3 + kx − 10`.',[
 ['P(#b{2}) = 0','`(x − 2)` is a factor only when `P(2) = 0`.'],
 ['(#b{2})^3 + k(#b{2}) − 10 = 0','Put 2 in place of every x.'],
 ['8 + 2k − 10 = 0','`2^3 = 8`.'],
 ['2k − 2 = 0, ~ "so" k = 1','`8 − 10 = −2`. Add 2 to both sides, then divide by 2.'],
],{ans:'`k = 1`'}),
Q(6,'Find the remainder when `3x^3 − 2x^2 + x − 5` is divided by `(x + 1)`.',[
 ['c = #b{−1}','`x + 1` is `x − (−1)`, so `c = −1`. The remainder is `P(−1)`.'],
 ['P(#b{−1}) = 3(#b{−1})^3 − 2(#b{−1})^2 + (#b{−1}) − 5','Put `−1` in place of every x.'],
 ['−3 − 2 − 1 − 5 = −11','`(−1)^3 = −1` and `(−1)^2 = 1`.'],
],{ans:'The remainder is `−11`.'}),
]);

sec('t10','10','Polynomial zeros and sketching graphs','Cross or touch, y-intercept, end behaviour, signs',[
idea('Four facts are enough to sketch a factored polynomial',[
 ['x = −2 ~ "and" ~ x = 1','Zeros: set each factor equal to 0. `x + 2 = 0` gives `−2` and `x − 1 = 0` gives 1.'],
 ['','The power on a factor tells you what happens at its zero. Power 1: the graph crosses the axis. Power 2: the graph touches the axis and turns back.'],
 ['f(0) = (0 + 2)(0 − 1)^2 = (2)(1) = 2','y-intercept: put `x = 0`.'],
 ['x · x^2 = x^3','End behaviour: multiply the leading terms of the factors. Degree 3 with a positive sign means the graph falls on the left and rises on the right.'],
 ['','Join it up. Come up through `−2`, pass `(0, 2)`, come down to touch the axis at 1, then rise.'],
 ['','The four possible end behaviours: odd degree and positive, down then up. Odd and negative, up then down. Even and positive, both ends up. Even and negative, both ends down.'],
],{start:'f(x) = (x + 2)(x − 1)^2',viz:{g:[-3.4,2.9,-5,9],tick:[1,2],alt:'Graph of f(x) = (x + 2)(x − 1) squared',items:[
  {p:[-2,0],c:'o'},{p:[1,0],c:'o'},
  {tx:[-2.2,1],s:'crosses',an:'end',c:'o',at:2},{tx:[1,-1.9],s:'touches',an:'middle',c:'o',at:2},
  {p:[0,2],c:'g',at:3,t:'(0, 2)',d:'ne'},
  {ar:[[-2.62,-1.2],[-2.88,-4.4]],c:'v',at:4},{ar:[[2.42,4.6],[2.7,8.2]],c:'v',at:4},
  {f:x=>(x+2)*(x-1)*(x-1),c:'b',at:5}]}}),
Q(1,'Sketch `f(x) = (x − 1)(x + 3)^2`. Give the zeros, the y-intercept and the end behaviour, and say which zeros cross or touch.',[
 ['x = 1 ~ "and" ~ x = −3','Zeros: set each factor equal to 0.'],
 ['','`(x − 1)` has power 1, so the graph crosses the axis at 1. `(x + 3)` is squared, so the graph touches the axis at `−3` and turns back.'],
 ['f(0) = (0 − 1)(0 + 3)^2 = (−1)(9) = −9','y-intercept: put `x = 0`.'],
 ['x · x^2 = x^3','Leading terms multiplied give degree 3 with a positive sign. The graph falls on the left and rises on the right.'],
 ['','Join it up. Come up from the bottom left, touch the axis at `−3`, go down again, pass through `(0, −9)`, then go up and cross at 1.'],
],{ans:'Zeros: `−3` (touches) and 1 (crosses). y-intercept `(0, −9)`. Falls on the left, rises on the right.',
 viz:{g:[-5,2.4,-13,8],tick:[1,2],lab:[1,4],alt:'Graph of f(x) = (x − 1)(x + 3) squared',items:[
  {p:[1,0],c:'o',at:1},{p:[-3,0],c:'o',at:1},
  {tx:[1.25,-2.6],s:'crosses',c:'o',at:2},{tx:[-3,1.2],s:'touches',an:'middle',c:'o',at:2},
  {p:[0,-9],c:'g',at:3,t:'(0, −9)',d:'se'},
  {ar:[[-4.45,-5],[-4.8,-10.5]],c:'v',at:4},{ar:[[1.62,3],[1.78,7]],c:'v',at:4},
  {f:x=>(x-1)*(x+3)*(x+3),c:'b',at:5}]}}),
Q(2,'For `f(x) = x(x − 4)(x + 1)` give the zeros, the y-intercept, the end behaviour and the intervals where `f(x) > 0`.',[
 ['x = 0, ~ x = 4, ~ x = −1','Zeros: set each factor equal to 0. Every factor has power 1, so the graph crosses the axis at all three.'],
 ['f(0) = 0','y-intercept: put `x = 0`. The graph passes through the point `(0, 0)`.'],
 ['x · x · x = x^3','Degree 3 with a positive sign. The graph falls on the left and rises on the right.'],
 ['f(−2) = −12, ~ f(−0.5) = 1.125, ~ f(1) = −6, ~ f(5) = 30','The zeros cut the x-axis into four parts. Test one x-value in each part to find the sign there.'],
 ['f(x) > 0 ~ "on" ~ (−1, 0) ~ "and" ~ (4, ∞)','The graph is above the x-axis in the two parts where the test value was positive.'],
],{ans:'Zeros `−1`, 0 and 4, all crossing. y-intercept `(0, 0)`. Falls left, rises right. `f(x) > 0` on `(−1, 0)` and `(4, ∞)`.',
 viz:{g:[-2.3,5.5,-15,10],tick:[1,5],alt:'Graph of f(x) = x(x − 4)(x + 1)',items:[
  {p:[-1,0],c:'o',at:1},{p:[0,0],c:'o',at:1},{p:[4,0],c:'o',at:1},
  {f:x=>x*(x-4)*(x+1),c:'b',at:3},
  {tx:[-1.9,-3.4],s:'−',an:'middle',big:1,c:'r',at:4},{tx:[-0.5,3.4],s:'+',an:'middle',big:1,c:'g',at:4},{tx:[2,-4.6],s:'−',an:'middle',big:1,c:'r',at:4},{tx:[5,2.6],s:'+',an:'middle',big:1,c:'g',at:4},
  {xb:[-1,0],c:'g',at:5},{xb:[4,5.5],c:'g',at:5}]}}),
Q(3,'Sketch `f(x) = x(x + 2)^2`. Give the zeros, the y-intercept and the end behaviour.',[
 ['x = 0 ~ "and" ~ x = −2','Zeros: set each factor equal to 0.'],
 ['','`x` has power 1, so the graph crosses the axis at 0. `(x + 2)` is squared, so the graph touches the axis at `−2` and turns back.'],
 ['f(0) = 0','y-intercept: put `x = 0`. The graph passes through the point `(0, 0)`.'],
 ['x · x^2 = x^3','Degree 3 with a positive sign. The graph falls on the left and rises on the right.'],
 ['','Join it up. Come up from the bottom left, touch the axis at `−2`, go down a little, then cross at 0 and keep going up.'],
],{ans:'Zeros: `−2` (touches) and 0 (crosses). y-intercept `(0, 0)`. Falls on the left, rises on the right.',
 viz:{g:[-3.7,1.5,-4,5],tick:[1,1],alt:'Graph of f(x) = x(x + 2) squared',items:[
  {p:[0,0],c:'o',at:1},{p:[-2,0],c:'o',at:1},
  {tx:[0.18,-1.05],s:'crosses',c:'o',at:2},{tx:[-2,0.55],s:'touches',an:'middle',c:'o',at:2},
  {ar:[[-3.22,-1.2],[-3.46,-3.6]],c:'v',at:4},{ar:[[0.78,2.2],[0.98,4.6]],c:'v',at:4},
  {f:x=>x*(x+2)*(x+2),c:'b',at:5}]}}),
Q(4,'For `f(x) = −(x − 1)(x + 2)(x − 3)` give the zeros, the y-intercept, the end behaviour and the intervals where `f(x) > 0`.',[
 ['x = 1, ~ x = −2, ~ x = 3','Zeros: set each factor equal to 0. Every factor has power 1, so the graph crosses at all three.'],
 ['f(0) = −(−1)(2)(−3) = −6','y-intercept: put `x = 0`. `(−1)(2)(−3) = 6`, and the minus in front makes it `−6`.'],
 ['−(x)(x)(x) = −x^3','Degree 3 with a negative sign. The graph rises on the left and falls on the right.'],
 ['f(−3) = 24, ~ f(0) = −6, ~ f(2) = 4, ~ f(4) = −18','Test one x-value in each of the four parts of the x-axis.'],
 ['f(x) > 0 ~ "on" ~ (−∞, −2) ~ "and" ~ (1, 3)','The graph is above the x-axis in the two parts where the test value was positive.'],
],{ans:'Zeros `−2`, 1 and 3, all crossing. y-intercept `(0, −6)`. Rises left, falls right. `f(x) > 0` on `(−∞, −2)` and `(1, 3)`.',
 viz:{g:[-3.3,4.5,-10,10],tick:[1,2],lab:[1,4],alt:'Graph of f(x) = −(x − 1)(x + 2)(x − 3)',items:[
  {p:[-2,0],c:'o',at:1},{p:[1,0],c:'o',at:1},{p:[3,0],c:'o',at:1},
  {p:[0,-6],c:'g',at:2,t:'(0, −6)',d:'se'},
  {f:x=>-(x-1)*(x+2)*(x-3),c:'b',at:3},
  {xb:[-3.3,-2],c:'g',at:5},{xb:[1,3],c:'g',at:5}]}}),
Q(5,'Solve `(x + 1)(x − 3) < 0` using a graph.',[
 ['x = −1 ~ "and" ~ x = 3','Think of the graph of `y = (x + 1)(x − 3)`. Its zeros are `−1` and 3.'],
 ['(x + 1)(x − 3) = x^2 − 2x − 3','After expanding, the `x^2` term is positive. So this is a parabola that opens up.'],
 ['','“Less than 0” means below the x-axis. A parabola that opens up is below the axis between its two zeros.'],
 ['−1 < x < 3','The endpoints are not included. At `−1` and 3 the product equals 0, and 0 is not less than 0. Test `x = 0`: `(1)(−3) = −3`, which is below 0.'],
],{ans:'`−1 < x < 3`',
 viz:{g:[-3,5,-5,6],tick:[1,1],lab:[1,2],alt:'Parabola through −1 and 3, below the x-axis between them',items:[
  {p:[-1,0],open:1,c:'o',at:1},{p:[3,0],open:1,c:'o',at:1},
  {f:x=>(x+1)*(x-3),c:'b',at:2},
  {xb:[-1,3],c:'g',at:3},{tx:[0.3,-2.3],s:'below 0',c:'g',at:3}]}}),
Q(6,'Sketch `f(x) = x^2(x − 2)^2`. Say which zeros cross or touch, and describe the end behaviour.',[
 ['x = 0 ~ "and" ~ x = 2','Zeros: `x^2 = 0` gives 0 and `(x − 2)^2 = 0` gives 2.'],
 ['','Both factors are squared. So the graph touches the axis at 0 and at 2, and does not cross at either.'],
 ['x^2 · x^2 = x^4','Degree 4 with a positive sign. Both ends of the graph rise.'],
 ['f(1) = (1)^2(1 − 2)^2 = 1','Between the zeros the graph goes up and comes back down. In the middle, at `x = 1`, the height is 1.'],
 ['f(x) ≥ 0 ~ "for every" x','Squares are never negative, so the graph never goes below the x-axis.'],
],{ans:'Zeros 0 and 2, and the graph touches at both. Both ends rise. `f(x) ≥ 0` everywhere.',
 viz:{g:[-1.3,3.3,-1,5],tick:[1,1],alt:'Graph of f(x) = x squared times (x − 2) squared',items:[
  {p:[0,0],c:'o',at:1},{p:[2,0],c:'o',at:1},
  {tx:[0.14,-0.78],s:'touches',c:'o',at:2},{tx:[2,-0.78],s:'touches',an:'middle',c:'o',at:2},
  {ar:[[-0.76,1.6],[-1.02,4.4]],c:'v',at:3},{ar:[[2.76,1.6],[3.02,4.4]],c:'v',at:3},
  {f:x=>x*x*(x-2)*(x-2),c:'b',at:4},{p:[1,1],c:'g',at:4,t:'(1, 1)',d:'n'}]}}),
]);

sec('t11','11','Rational equations and restrictions','Never divide by zero, clear the fractions, check',[
idea('Write the restrictions first, then clear the fractions',[
 ['!x ≠ 2, ~ x ≠ −4','You can never divide by 0. So first write down the x-values that would make a denominator 0. These are the restrictions.'],
 ['#b{3}#v{(x + 4)} = #g{5}#o{(x − 2)}','One fraction equals one fraction, so cross-multiply. Each top multiplies the other bottom.'],
 ['3x + 12 = 5x − 10','Expand both sides.'],
 ['22 = 2x, ~ "so" x = 11','Add 10 to both sides and subtract `3x`. Then divide by 2.'],
 ['!@f{3}{11 − 2} = @f{3}{9} = @f{1}{3}, ~ @f{5}{11 + 4} = @f{5}{15} = @f{1}{3} ✓','11 is not one of the restrictions, so it is allowed. Check: both sides give one third.'],
 ['','If an answer is one of the restrictions, reject it. It would mean dividing by 0.'],
],{start:'@f{#b{3}}{#o{x − 2}} = @f{#g{5}}{#v{x + 4}}',viz:{nl:1,g:[-6,12],alt:'Number line with 2 and −4 crossed out and 11 marked',items:[
  {p:[2,0],x:1,c:'r',at:1,t:'not allowed',d:'n'},{p:[-4,0],x:1,c:'r',at:1,t:'not allowed',d:'n'},
  {p:[11,0],c:'g',at:5,t:'x = 11',d:'n'}]}}),
Q(1,'Solve. State the restrictions first.',[
 ['!x ≠ 3, ~ x ≠ −1','Restrictions: `x − 3` and `x + 1` must not be 0.'],
 ['#b{4}#v{(x + 1)} = #g{6}#o{(x − 3)}','Cross-multiply. Each top multiplies the other bottom.'],
 ['4x + 4 = 6x − 18','Expand both sides.'],
 ['22 = 2x, ~ "so" x = 11','Add 18 to both sides and subtract `4x`. Then divide by 2.'],
 ['!@f{4}{11 − 3} = @f{4}{8} = @f{1}{2}, ~ @f{6}{11 + 1} = @f{6}{12} = @f{1}{2} ✓','11 is allowed. Check: both sides give one half.'],
],{start:'@f{#b{4}}{#o{x − 3}} = @f{#g{6}}{#v{x + 1}}',ans:'Restrictions `x ≠ 3` and `x ≠ −1`. Solution `x = 11`.'}),
Q(2,'Solve. State the restrictions and check both answers.',[
 ['x ≠ 0, ~ x ≠ −2','Restrictions: `x` and `x + 2` must not be 0.'],
 ['4(x + 2) + 4x = 3x(x + 2)','There are three fractions, so multiply every term by the common denominator `4x(x + 2)`. In each term the denominator goes away.'],
 ['8x + 8 = 3x^2 + 6x','Expand both sides. On the left, `4x + 8 + 4x = 8x + 8`.'],
 ['3x^2 − 2x − 8 = 0','Move everything to one side.'],
 ['(3x + 4)(x − 2) = 0','Factor. Check by expanding: `3x^2 − 6x + 4x − 8`.'],
 ['x = 2 ~ "or" ~ x = −@f{4}{3}','Set each factor equal to 0.'],
 ['@f{1}{2} + @f{1}{4} = @f{3}{4} ✓ ~~ −@f{3}{4} + @f{3}{2} = @f{3}{4} ✓','Both values are allowed. Check both. For `x = −@f{4}{3}`: `@f{1}{x} = −@f{3}{4}`, and `x + 2 = @f{2}{3}`, so `@f{1}{x + 2} = @f{3}{2}`.'],
],{start:'@f{1}{x} + @f{1}{x + 2} = @f{3}{4}',ans:'Restrictions `x ≠ 0` and `x ≠ −2`. Solutions `x = 2` and `x = −@f{4}{3}`.'}),
Q(3,'Solve.',[
 ['!x ≠ −2, ~ x ≠ 4','Restrictions: `x + 2` and `x − 4` must not be 0.'],
 ['#b{5}#v{(x − 4)} = #g{3}#o{(x + 2)}','Cross-multiply.'],
 ['5x − 20 = 3x + 6','Expand both sides.'],
 ['2x = 26, ~ "so" x = 13','Subtract `3x` and add 20. Then divide by 2.'],
 ['!@f{5}{13 + 2} = @f{5}{15} = @f{1}{3}, ~ @f{3}{13 − 4} = @f{3}{9} = @f{1}{3} ✓','13 is allowed. Check: both sides give one third.'],
],{start:'@f{#b{5}}{#o{x + 2}} = @f{#g{3}}{#v{x − 4}}',ans:'`x = 13`'}),
Q(4,'Solve.',[
 ['x ≠ 5','Restriction: `x − 5` must not be 0.'],
 ['x = 5 + 2(x − 5)','Multiply every term by `(x − 5)`. The two fractions lose their denominators, and the 2 becomes `2(x − 5)`.'],
 ['x = 2x − 5','Expand: `5 + 2x − 10 = 2x − 5`.'],
 ['#x{x = 5}','Subtract x and add 5. But 5 is not allowed. It would make the denominators 0, so reject it.'],
],{start:'@f{x}{x − 5} = @f{5}{x − 5} + 2',ans:'*No solution.* The only possible answer, `x = 5`, is not allowed.'}),
Q(5,'Solve.',[
 ['x ≠ 0','Restriction: x must not be 0.'],
 ['8 + 6 = 7x','Multiply every term by the common denominator `4x`. `@f{2}{x} × 4x = 8`, `@f{3}{2x} × 4x = 6`, and `@f{7}{4} × 4x = 7x`.'],
 ['x = 2','`14 = 7x`. Divide by 7.'],
 ['@f{2}{2} + @f{3}{4} = 1 + @f{3}{4} = @f{7}{4} ✓','2 is allowed. Check in the original equation.'],
],{start:'@f{2}{x} + @f{3}{2x} = @f{7}{4}',ans:'`x = 2`'}),
Q(6,'Solve.',[
 ['x ≠ 3','Restriction: `x − 3` must not be 0.'],
 ['x^2 = 9','Multiply both sides by `(x − 3)`. The denominators go away.'],
 ['#x{x = 3} ~ "or" ~ x = −3','Take the square root of both sides. 3 is not allowed, so reject it.'],
 ['@f{(−3)^2}{−3 − 3} = @f{9}{−6} = −@f{3}{2} ✓','Check `x = −3`. Both sides have the same top, 9, and the same bottom, `−6`.'],
],{start:'@f{x^2}{x − 3} = @f{9}{x − 3}',ans:'`x = −3`'}),
]);

sec('t12','12','Radical equations and extraneous solutions','Square both sides, then always check',[
idea('Squaring can add an answer that does not work',[
 ['x + 7 = (x + 1)^2','Square both sides to remove the root. The root must be alone on its side first. Here it already is.'],
 ['x + 7 = x^2 + 2x + 1','Expand `(x + 1)^2 = (x + 1)(x + 1)`.'],
 ['x^2 + x − 6 = 0','Move everything to one side.'],
 ['(x + 3)(x − 2) = 0, ~ "so" x = −3 ~ "or" ~ x = 2','Factor and set each factor equal to 0.'],
 ['x = −3: ~ @s{4} = 2 ~ "but" ~ x + 1 = −2 ✗','Squaring loses the minus sign, because `2^2` and `(−2)^2` are both 4. So always check each answer in the original equation. For `−3` the two sides are 2 and `−2`.'],
 ['x = 2: ~ @s{9} = 3 ~ "and" ~ x + 1 = 3 ✓','This one works. An answer that fails the check, like `−3`, is called extraneous. The graph shows it too: the curve and the line meet only at `x = 2`.'],
],{start:'@s{x + 7} = x + 1',viz:{g:[-8,5,-4,5],tick:[1,1],lab:[2,1],alt:'The curve y = root of (x + 7) and the line y = x + 1 meet once, at (2, 3)',items:[
  {f:x=>x>=-7?Math.sqrt(x+7):NaN,dom:[-7,5],c:'b'},{f:x=>x+1,c:'o'},
  {tx:[-7.8,4.2],s:'y = √(x + 7)',c:'b'},{tx:[-7.8,-3.5],s:'y = x + 1',c:'o'},
  {l:[[-3,2],[-3,-2]],dash:1,c:'r',at:5},{p:[-3,2],c:'b',at:5},{p:[-3,-2],c:'o',at:5},
  {p:[2,3],c:'g',at:6,t:'(2, 3)',d:'nw'}]}}),
Q(1,'Solve and check for extraneous solutions.',[
 ['x + 2 = (x − 4)^2 = x^2 − 8x + 16','Square both sides. `(x − 4)^2 = x^2 − 8x + 16`.'],
 ['x^2 − 9x + 14 = 0','Move everything to one side.'],
 ['(x − 2)(x − 7) = 0, ~ "so" x = 2 ~ "or" ~ x = 7','Two numbers that multiply to 14 and add to `−9` are `−2` and `−7`.'],
 ['x = 2: ~ @s{4} = 2 ~ "but" ~ 2 − 4 = −2 ✗','Check in the original equation. The sides are 2 and `−2`, so 2 is extraneous.'],
 ['x = 7: ~ @s{9} = 3 ~ "and" ~ 7 − 4 = 3 ✓','This one works.'],
],{start:'@s{x + 2} = x − 4',ans:'`x = 7`. The value `x = 2` is extraneous.'}),
Q(2,'Solve and check for extraneous solutions.',[
 ['2x + 8 = x^2','Square both sides.'],
 ['x^2 − 2x − 8 = 0','Move everything to one side.'],
 ['(x − 4)(x + 2) = 0, ~ "so" x = 4 ~ "or" ~ x = −2','Two numbers that multiply to `−8` and add to `−2` are `−4` and 2.'],
 ['x = 4: ~ @s{16} = 4 ✓','Check in the original equation. Both sides are 4.'],
 ['x = −2: ~ @s{4} = 2 ~ "but" ~ x = −2 ✗','The sides are 2 and `−2`, so `−2` is extraneous.'],
],{start:'@s{2x + 8} = x',ans:'`x = 4`. The value `x = −2` is extraneous.'}),
Q(3,'Solve.',[
 ['x + 3 = (x − 3)^2 = x^2 − 6x + 9','Square both sides.'],
 ['x^2 − 7x + 6 = 0','Move everything to one side.'],
 ['(x − 1)(x − 6) = 0, ~ "so" x = 1 ~ "or" ~ x = 6','Two numbers that multiply to 6 and add to `−7` are `−1` and `−6`.'],
 ['x = 1: ~ @s{4} = 2 ~ "but" ~ 1 − 3 = −2 ✗','Check in the original equation. 1 is extraneous.'],
 ['x = 6: ~ @s{9} = 3 ~ "and" ~ 6 − 3 = 3 ✓','This one works.'],
],{start:'@s{x + 3} = x − 3',ans:'`x = 6`'}),
Q(4,'Solve.',[
 ['3x + 4 = x^2','Square both sides.'],
 ['x^2 − 3x − 4 = 0','Move everything to one side.'],
 ['(x − 4)(x + 1) = 0, ~ "so" x = 4 ~ "or" ~ x = −1','Two numbers that multiply to `−4` and add to `−3` are `−4` and 1.'],
 ['x = 4: ~ @s{16} = 4 ✓','Check in the original equation. Both sides are 4.'],
 ['x = −1: ~ @s{1} = 1 ~ "but" ~ x = −1 ✗','The sides are 1 and `−1`, so `−1` is extraneous.'],
],{start:'@s{3x + 4} = x',ans:'`x = 4`'}),
Q(5,'Solve.',[
 ['2x − 1 = 25','Square both sides. `5^2 = 25`.'],
 ['2x = 26, ~ "so" x = 13','Add 1, then divide by 2.'],
 ['@s{2(13) − 1} = @s{25} = 5 ✓','Check in the original equation.'],
],{start:'@s{2x − 1} = 5',ans:'`x = 13`'}),
Q(6,'Solve.',[
 ['','A square root is never negative. So it can never equal `−2`, and there is no solution.'],
 ['x − 4 = 4, ~ "so" x = 8','If you square both sides anyway, you get 8.'],
 ['@s{8 − 4} = @s{4} = 2 ≠ −2 ✗','The check fails, so 8 is extraneous.'],
],{start:'@s{x − 4} = −2',ans:'*No solution.*'}),
]);

sec('t13','13','Explaining and justifying steps','Name the property used in each step',[
idea('Each step in solving an equation uses a named property',[
 ['2(x − 3) = 2x − 6','*Distributive property.* A number outside a bracket multiplies every term inside it.'],
 ['!2x − 6 = 10 ~ → ~ 2x = 16','*Addition or subtraction property of equality.* The same number is added to, or subtracted from, both sides. Here 6 is added.'],
 ['!2x = 16 ~ → ~ x = 8','*Multiplication or division property of equality.* Both sides are multiplied or divided by the same number that is not 0. Here both are divided by 2.'],
 ['!x^2 − 5x + 6 = (x − 2)(x − 3)','*Factoring.* The expression is rewritten as a product.'],
 ['!(x − 2)(x − 3) = 0 ~ → ~ x = 2 ~ "or" ~ x = 3','*Zero-product property.* If a product is 0, then one of its factors is 0.'],
 ['','To justify a step, compare it with the line above. Ask what was done, then name the property.'],
]),
Q(1,'Give a reason for each step.',[
 ['4x + 4 = 3x + 10','*Distributive property.* The 4 multiplies both x and 1.'],
 ['x + 4 = 10','*Subtraction property of equality.* `3x` is subtracted from both sides.'],
 ['x = 6','*Subtraction property of equality.* 4 is subtracted from both sides.'],
],{start:'4(x + 1) = 3x + 10',ans:'Distributive property, then the subtraction property of equality twice.'}),
Q(2,'(a) Justify each step of `x^2 − x − 12 = 0 → (x − 4)(x + 3) = 0 → x = 4` or `x = −3`. (b) Explain why squaring both sides of `@s{x} = −3` gives a false solution.',[
 ['(x − 4)(x + 3) = 0','(a) *Factoring.* Two numbers that multiply to `−12` and add to `−1` are `−4` and 3.'],
 ['x = 4 ~ "or" ~ x = −3','*Zero-product property.* If a product is 0, one of the factors is 0.'],
 ['!@s{x} = −3 ~ → ~ x = 9','(b) Squaring both sides gives 9.'],
 ['@s{9} = 3 ≠ −3 ✗','Check it: the root of 9 is 3. A square root is never negative, so the original equation has no solution. Squaring removed the minus sign and made the false answer 9.'],
],{ans:'(a) Factoring, then the zero-product property. (b) Squaring loses the minus sign, so you get 9. But `@s{9} = 3`, so 9 is extraneous.'}),
Q(3,'Give a reason for each step.',[
 ['5x − 5 = 2x + 7','*Distributive property.* The 5 multiplies both x and `−1`.'],
 ['3x − 5 = 7','*Subtraction property of equality.* `2x` is subtracted from both sides.'],
 ['3x = 12','*Addition property of equality.* 5 is added to both sides.'],
 ['x = 4','*Division property of equality.* Both sides are divided by 3.'],
],{start:'5(x − 1) = 2x + 7',ans:'Distributive, subtraction, addition, then division property of equality.'}),
Q(4,'Give a reason for each step.',[
 ['(x − 2)(x − 5) = 0','*Factoring.* Two numbers that multiply to 10 and add to `−7` are `−2` and `−5`.'],
 ['x = 2 ~ "or" ~ x = 5','*Zero-product property.* If a product is 0, one of the factors is 0.'],
],{start:'x^2 − 7x + 10 = 0',ans:'Factoring, then the zero-product property.'}),
]);

sec('t14','14','Solving equations with graph intersections','Where two graphs meet, and where one is below the other',[
idea('The solutions of `f(x) = g(x)` are where the two graphs meet',[
 ['','Draw both sides as graphs: the parabola `y = x^2 − 4` and the line `y = x + 2`. Where they meet, the two sides are equal.'],
 ['x^2 − x − 6 = 0','By algebra: set the two expressions equal and move everything to one side.'],
 ['(x − 3)(x + 2) = 0, ~ "so" x = 3 ~ "or" ~ x = −2','Factor and set each factor equal to 0. These are the x-values of the meeting points.'],
 ['y = 3 + 2 = 5, ~ y = −2 + 2 = 0','Put each x into the line `y = x + 2` to get its y-value. The meeting points are `(3, 5)` and `(−2, 0)`.'],
 ['x^2 − 4 < x + 2 ~ "when" ~ −2 < x < 3','For an inequality, look at which graph is higher. Between the meeting points the parabola is below the line. Outside them it is above the line.'],
],{start:'x^2 − 4 = x + 2',viz:{g:[-5,5,-6,9],tick:[1,1],lab:[1,2],alt:'A parabola and a line meeting at (−2, 0) and (3, 5)',items:[
  {f:x=>x*x-4,c:'b'},{f:x=>x+2,c:'o'},
  {tx:[0.4,-5.5],s:'y = x² − 4',c:'b'},{tx:[-4.8,-4.4],s:'y = x + 2',c:'o'},
  {p:[3,5],c:'g',at:4,t:'(3, 5)',d:'se'},{p:[-2,0],c:'g',at:4,t:'(−2, 0)',d:'nw'},
  {xb:[-2,3],c:'g',at:5}]}}),
Q(1,'Find the intersection points of `y = x^2 + 2` and `y = 3x`.',[
 ['x^2 − 3x + 2 = 0','Set the two expressions equal, then move everything to one side.'],
 ['(x − 1)(x − 2) = 0, ~ "so" x = 1 ~ "or" ~ x = 2','Two numbers that multiply to 2 and add to `−3` are `−1` and `−2`.'],
 ['y = 3(1) = 3, ~ y = 3(2) = 6','Put each x into `y = 3x` to get its y-value.'],
],{start:'x^2 + 2 = 3x',ans:'`(1, 3)` and `(2, 6)`',
 viz:{g:[-2,4.2,-2,12],tick:[1,2],alt:'The parabola y = x squared + 2 and the line y = 3x',items:[
  {f:x=>x*x+2,c:'b'},{f:x=>3*x,c:'o'},
  {p:[1,3],c:'g',at:3,t:'(1, 3)',d:'se'},{p:[2,6],c:'g',at:3,t:'(2, 6)',d:'se'}]}}),
Q(2,'For the same functions, find the x-values where `x^2 + 2 > 3x`. Explain using the intersection points.',[
 ['x = 1 ~ "and" ~ x = 2','From Question 1, the graphs meet at these x-values. They cut the x-axis into three parts.'],
 ['','The parabola opens up. So it is above the line outside the meeting points and below the line between them.'],
 ['x = 0: ~ 2 > 0 ✓ ~~ x = 1.5: ~ 4.25 > 4.5 ✗ ~~ x = 3: ~ 11 > 9 ✓','Test one value in each part to make sure.'],
 ['x < 1 ~ "or" ~ x > 2','The endpoints are not included, because there the two sides are equal.'],
],{ans:'`x < 1` or `x > 2`',
 viz:{g:[-2,4.2,-2,12],tick:[1,2],alt:'The same parabola and line, shaded where the parabola is higher',items:[
  {f:x=>x*x+2,c:'b'},{f:x=>3*x,c:'o'},{p:[1,3],open:1,c:'g'},{p:[2,6],open:1,c:'g'},
  {xb:[-2,1],c:'g',at:2},{xb:[2,4.2],c:'g',at:2}]}}),
Q(3,'Find the intersection points of `y = x^2 − 3` and `y = x − 1`.',[
 ['x^2 − x − 2 = 0','Set the two expressions equal, then move everything to one side.'],
 ['(x − 2)(x + 1) = 0, ~ "so" x = 2 ~ "or" ~ x = −1','Two numbers that multiply to `−2` and add to `−1` are `−2` and 1.'],
 ['y = 2 − 1 = 1, ~ y = −1 − 1 = −2','Put each x into `y = x − 1` to get its y-value.'],
],{start:'x^2 − 3 = x − 1',ans:'`(2, 1)` and `(−1, −2)`',
 viz:{g:[-3.5,4,-5,7],tick:[1,1],lab:[1,2],alt:'The parabola y = x squared − 3 and the line y = x − 1',items:[
  {f:x=>x*x-3,c:'b'},{f:x=>x-1,c:'o'},
  {p:[2,1],c:'g',at:3,t:'(2, 1)',d:'se'},{p:[-1,-2],c:'g',at:3,t:'(−1, −2)',d:'nw'}]}}),
Q(4,'For the same functions, find where `x^2 − 3 < x − 1`.',[
 ['x = −1 ~ "and" ~ x = 2','From Question 3, the graphs meet at these x-values.'],
 ['','The parabola opens up, so it is below the line between the meeting points.'],
 ['x = 0: ~ −3 < −1 ✓','Test a value between them.'],
 ['−1 < x < 2','The endpoints are not included, because there the two sides are equal.'],
],{ans:'`−1 < x < 2`',
 viz:{g:[-3.5,4,-5,7],tick:[1,1],lab:[1,2],alt:'The same parabola and line, shaded where the parabola is lower',items:[
  {f:x=>x*x-3,c:'b'},{f:x=>x-1,c:'o'},{p:[2,1],open:1,c:'g'},{p:[-1,-2],open:1,c:'g'},
  {xb:[-1,2],c:'g',at:2}]}}),
Q(5,'Find the intersection points of `y = x^2 − 6x` and `y = −5`.',[
 ['x^2 − 6x + 5 = 0','Set the two expressions equal, then add 5 to both sides.'],
 ['(x − 1)(x − 5) = 0, ~ "so" x = 1 ~ "or" ~ x = 5','Two numbers that multiply to 5 and add to `−6` are `−1` and `−5`.'],
 ['y = −5 ~ "at both points"','The second graph is the flat line `y = −5`, so every point on it has y-value `−5`.'],
],{start:'x^2 − 6x = −5',ans:'`(1, −5)` and `(5, −5)`',
 viz:{g:[-1.5,7.5,-11,5],tick:[1,2],lab:[1,4],alt:'The parabola y = x squared − 6x and the flat line y = −5',items:[
  {f:x=>x*x-6*x,c:'b'},{f:x=>-5,c:'o'},
  {p:[1,-5],c:'g',at:3,t:'(1, −5)',d:'sw'},{p:[5,-5],c:'g',at:3,t:'(5, −5)',d:'se'}]}}),
Q(6,'Find the intersection points of `y = 2x^2` and `y = x + 1`.',[
 ['2x^2 − x − 1 = 0','Set the two expressions equal, then move everything to one side.'],
 ['(2x + 1)(x − 1) = 0','Factor. Check by expanding: `2x^2 − 2x + x − 1`.'],
 ['x = −@f{1}{2} ~ "or" ~ x = 1','Set each factor equal to 0. `2x + 1 = 0` gives `x = −@f{1}{2}`.'],
 ['y = −@f{1}{2} + 1 = @f{1}{2}, ~ y = 1 + 1 = 2','Put each x into `y = x + 1` to get its y-value.'],
],{start:'2x^2 = x + 1',ans:'`(−@f{1}{2}, @f{1}{2})` and `(1, 2)`',
 viz:{g:[-2,2.2,-1,5],tick:[0.5,1],lab:[1,1],alt:'The parabola y = 2 x squared and the line y = x + 1',items:[
  {f:x=>2*x*x,c:'b'},{f:x=>x+1,c:'o'},
  {p:[-0.5,0.5],c:'g',at:4,t:'(−0.5, 0.5)',d:'nw'},{p:[1,2],c:'g',at:4,t:'(1, 2)',d:'se'}]}}),
]);
