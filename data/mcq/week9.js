/* Week 9, Milestone 2. Written by tools/merge_m2.py from private/m2/sessions: edit there and merge again. */

MCQ.add("w9a:0", [
 {
  "q": "backward uses = instead of += on x.grad, for z = x*y + x with x = 2, y = 3. Which value can x.grad end with?",
  "o": [
   "4, the same as the correct answer",
   "3 or 1, whichever path arrives last",
   "7",
   "0",
   "2"
  ],
  "a": 1,
  "why": "Each path overwrites the previous one, so only the last contribution (y = 3 or 1) survives instead of the sum 4."
 },
 {
  "q": "In z = b*b + b, how many pending contributions does b wait for before it pushes to its inputs?",
  "o": [
   "1",
   "2",
   "4",
   "3",
   "0"
  ],
  "a": 3,
  "why": "The add consumes b once and the product consumes it twice, one slot per operand, so 3."
 },
 {
  "q": "Why does the first of two backward() calls on the same graph need retain_graph=True?",
  "o": [
   "A plain backward sets _grad_fn to None on expanded nodes, freeing the saved tensors",
   "It zeroes the gradients first",
   "It copies the leaf tensors",
   "It switches no_grad off",
   "It sorts the nodes again"
  ],
  "a": 0,
  "why": "Without it the saved tensors are released, so a second sweep has nothing to walk."
 }
]);

MCQ.add("w9a:1", [
 {
  "q": "For z = a / b with a = 6, b = 2 and upstream g = 1, what gradient reaches b?",
  "o": [
   "-3",
   "-1.5",
   "0.5",
   "1.5",
   "3"
  ],
  "a": 1,
  "why": "-g*a/b^2 = -6/4 = -1.5, and the gradient for a is g/b = 0.5."
 },
 {
  "q": "Why does SigmoidBackward save its output y rather than x?",
  "o": [
   "x is freed after the forward",
   "Sigmoid has no input",
   "The rule is g*y*(1-y), so y avoids recomputing the sigmoid",
   "It lets the op run in place",
   "g is always zero otherwise"
  ],
  "a": 2,
  "why": "The slope is written in terms of y, so saving y costs nothing and avoids a second sigmoid call."
 },
 {
  "q": "A centred-difference check of ReLU at x = 0 gives 0.5 and your rule gives 0. What is the right response?",
  "o": [
   "Change the rule to return 1 at 0",
   "Use a larger eps",
   "Drop ReLU from the tests",
   "Keep sampled inputs away from 0, since no derivative exists there",
   "Use float64 only"
  ],
  "a": 3,
  "why": "ReLU has a kink at 0, so 0 is a convention and the test inputs are what should change."
 }
]);

MCQ.add("w9a:2", [
 {
  "q": "a has shape (2,3,4) and W has shape (4,5). After (a @ W).sum().backward(), what is W.grad?",
  "o": [
   "Shape (2,4,5), all 3",
   "Shape (4,5), all 3",
   "Shape (4,5), all 6",
   "Shape (4,5), all 5",
   "Shape (2,3,5), all 6"
  ],
  "a": 2,
  "why": "Each batch item gives 3 per entry (3 rows) and the 2 items sum to 6, in the shape of W."
 },
 {
  "q": "Why must the broadcast reducer sum with keepdims=True on a singleton axis?",
  "o": [
   "It makes the sum faster",
   "It avoids float overflow",
   "It keeps the dtype float32",
   "It copies the array so it can be edited",
   "It keeps the summed axis, so (10,5) becomes (10,1) and not (10,)"
  ],
  "a": 4,
  "why": "The lost axis turns a wrong-shaped gradient into a silent (10,10) broadcast."
 },
 {
  "q": "Why use np.swapaxes(b, -2, -1) instead of b.T in a batched matmul backward?",
  "o": [
   "It is faster",
   "It transposes only the last two axes, while .T reverses all axes and moves the batch axis",
   "It conjugates complex values",
   "It works in place",
   "np.matmul requires it"
  ],
  "a": 1,
  "why": "For 3D, .T gives (k, m, B), which is the wrong shape; only the last two axes should swap."
 }
]);

MCQ.add("w9a:3", [
 {
  "q": "Logits [[2.0, 1.0, 0.1]] with target 0 and B = 1. What is the cross-entropy gradient?",
  "o": [
   "[0.66, 0.24, 0.10]",
   "[-0.66, 0.24, 0.10]",
   "[0.34, -0.24, -0.10]",
   "[-0.34, 0.24, 0.10]",
   "[-0.34, -0.24, -0.10]"
  ],
  "a": 3,
  "why": "p = [0.659, 0.242, 0.099] minus one-hot [1, 0, 0]; the entries sum to 0."
 },
 {
  "q": "The forward loss is a mean over B and the backward also divides by B, then the caller divides again. What happens?",
  "o": [
   "The gradient is too large by a factor of B",
   "The gradient is too small by a factor of B, so training slows",
   "Every entry becomes nan",
   "A shape error is raised",
   "Nothing changes"
  ],
  "a": 1,
  "why": "The extra division shrinks the gradient with no error, so training slows."
 },
 {
  "q": "A naive softmax is given logits [[1000, 0, 0]]. What does the gradient contain?",
  "o": [
   "[0, 0, 0]",
   "1000 in each slot",
   "nan in the first slot and 0 in the others",
   "inf in the first slot only",
   "[1, 0, 0]"
  ],
  "a": 2,
  "why": "exp(1000) overflows to inf, so the first entry is inf/inf = nan while the others are 1/inf = 0; the nan then reaches the weights."
 }
]);

MCQ.add("w9a:4", [
 {
  "q": "In float32, a centred difference of v**3 at v = 2 uses h = 1e-8. What does it return?",
  "o": [
   "12.0",
   "0.0",
   "1e8",
   "nan",
   "11.9998"
  ],
  "a": 1,
  "why": "2 + 1e-8 rounds to 2 in float32, so the two function values are equal and the difference is 0."
 },
 {
  "q": "Why does a float32 gradient check use eps near 1e-3 and not 1e-5?",
  "o": [
   "Rounding error grows as eps shrinks, and the best eps is near eps_mach^(1/3)",
   "float32 cannot represent 1e-5",
   "Truncation error vanishes for large eps",
   "Tests run faster",
   "It avoids the ReLU kink"
  ],
  "a": 0,
  "why": "Rounding error scales like eps_mach / e, so a tiny e in float32 is dominated by noise."
 },
 {
  "q": "In the hand example (loss 0.5*(out - t)^2), why is dW2[1] equal to 0?",
  "o": [
   "W2[1] is 2, which cancels the gradient",
   "The target is 3",
   "The second hidden activation is 0 because ReLU clipped -1, so activation times dout is 0",
   "dout is 0",
   "The bias absorbs it"
  ],
  "a": 2,
  "why": "dW2 is the hidden activation times dout, and the second hidden unit is clipped to 0."
 }
]);

MCQ.add("w9a:5", [
 {
  "q": "Why does no_grad's __exit__ restore the saved flag instead of setting it back to True?",
  "o": [
   "Restoring keeps an outer no_grad active after an inner block ends",
   "Exceptions need swallowing",
   "The flag is read only",
   "Gradients must reset",
   "It is faster"
  ],
  "a": 0,
  "why": "Nested blocks would otherwise turn tracking back on inside the outer block."
 },
 {
  "q": "y = x*x with x = 2, then x.data[0] = 5 before y.backward(). What is x.grad?",
  "o": [
   "4",
   "5",
   "25",
   "10",
   "2"
  ],
  "a": 3,
  "why": "MulBackward saved the Tensor itself, so both operands read 5 and the gradient is 5 + 5 = 10."
 },
 {
  "q": "Which in-place edit is safe?",
  "o": [
   "Editing x.data after the forward",
   "Editing a saved input between forward and backward",
   "Editing W.data during the forward pass",
   "Resetting _grad_fn by hand",
   "W.data -= lr * W.grad inside no_grad after backward"
  ],
  "a": 4,
  "why": "The update after backward, with tracking off, touches nothing the graph still needs."
 }
]);

MCQ.add("w9b:0", [
 {
  "q": "In e = (ab + a)^2, the value a feeds both the product and the add. What is a's gradient?",
  "o": [
   "Only the path through the product",
   "Only the path through the add",
   "The sum of the gradients from both paths",
   "The product of the two path gradients",
   "The average of the two path gradients"
  ],
  "a": 2,
  "why": "A value used twice receives the sum of its path gradients."
 },
 {
  "q": "Why is reverse mode used for a network with millions of parameters and one scalar loss?",
  "o": [
   "One backward sweep gives the gradient for every parameter",
   "It needs no stored forward values",
   "It needs one sweep per parameter",
   "It avoids using the chain rule",
   "It makes the loss convex"
  ],
  "a": 0,
  "why": "Reverse mode costs one sweep for all inputs when the output is a single scalar."
 },
 {
  "q": "For c = a*b with upstream gradient g, what gradient does a receive?",
  "o": [
   "g * a",
   "g",
   "g / b",
   "g * b",
   "g * (a + b)"
  ],
  "a": 3,
  "why": "Multiply hands each input the other input times upstream, so a gets g*b."
 }
]);

MCQ.add("w9b:1", [
 {
  "q": "X is (32,10) and W is (10,4). Which gives dW and its shape?",
  "o": [
   "dY W^T, shape (32,10)",
   "X^T dY, shape (10,4)",
   "X dY, shape (32,4)",
   "dY X^T, shape (4,32)",
   "dY^T X^T, shape (4,10)"
  ],
  "a": 1,
  "why": "X^T dY is (10,32)@(32,4), which is W's shape (10,4)."
 },
 {
  "q": "A bias of shape (4,) is broadcast over 32 rows. Why is db a sum over the rows?",
  "o": [
   "Because W^T needs it",
   "The sum is a convention to match shapes only",
   "Because b has no gradient of its own",
   "Each row used b once, so b's gradient adds up the 32 row gradients",
   "Because the loss is averaged"
  ],
  "a": 3,
  "why": "Broadcasting is fan-out, and fan-out sums gradients."
 },
 {
  "q": "The loss is a batch mean, so dY already carries 1/n. What do you do in dW = X^T dY?",
  "o": [
   "Divide by n again",
   "Multiply by n",
   "Divide by sqrt(n)",
   "Average the rows of X first",
   "Nothing extra, the 1/n is already inside dY"
  ],
  "a": 4,
  "why": "Dividing again would count the batch size twice."
 }
]);

MCQ.add("w9b:2", [
 {
  "q": "Z = [[2,-1]] and dH = [[3,3]] through a ReLU. What is dZ?",
  "o": [
   "[[3,3]]",
   "[[0,3]]",
   "[[3,0]]",
   "[[6,0]]",
   "[[2,-1]]"
  ],
  "a": 2,
  "why": "The mask is [1,0], and dZ = dH times the mask."
 },
 {
  "q": "Ten sigmoid layers in a chain. About how small can the gradient scale be at best?",
  "o": [
   "About 0.25",
   "About 0.025",
   "About 1e-3",
   "About 1e-6",
   "About 1"
  ],
  "a": 3,
  "why": "Each layer multiplies by at most 0.25, and 0.25^10 is about 1e-6."
 },
 {
  "q": "What makes a ReLU unit dead?",
  "o": [
   "Its weights are zero",
   "z <= 0 for every example, so it never receives gradient",
   "Its output is negative for one example",
   "It saturates near 1",
   "Its gradient is 0.25"
  ],
  "a": 1,
  "why": "The mask is per element, so only a unit that is off everywhere stops learning."
 }
]);

MCQ.add("w9b:3", [
 {
  "q": "In the worked two-layer example, why is column 2 of dW1 zero?",
  "o": [
   "W2's second entry is zero",
   "x has a zero entry",
   "dy is zero",
   "The second hidden unit has z1 = -1, so the ReLU mask blocks its gradient",
   "The bias cancels it"
  ],
  "a": 3,
  "why": "dz1 = [2,0], so the second column of x^T dz1 is zero."
 },
 {
  "q": "Which is the correct backward order for x -> linear -> ReLU -> linear -> loss?",
  "o": [
   "dh first, then dy, then dz1",
   "dW1 first, since it is the input layer",
   "The mask first, then dy",
   "dx first, then everything else",
   "dy = y - t, then dW2 and dh, then the mask, then dW1"
  ],
  "a": 4,
  "why": "Gradients flow in reverse of the forward, so the loss comes first and the input layer last."
 },
 {
  "q": "About how many matmuls does the backward of one linear layer need, against one in the forward?",
  "o": [
   "Two, dX and dW",
   "One",
   "Three",
   "Zero",
   "Four"
  ],
  "a": 0,
  "why": "dX and dW are each one matmul, so backward is about twice the forward."
 }
]);

MCQ.add("w9b:4", [
 {
  "q": "Why prefer the centred difference to the one-sided one?",
  "o": [
   "It needs only one forward pass",
   "It works reliably in float32",
   "Its error shrinks as e^2 rather than e",
   "It needs no step size",
   "It checks all parameters at once"
  ],
  "a": 2,
  "why": "The first-order error terms cancel on the two sides."
 },
 {
  "q": "A gradient check gives relative error 3e-2. What do you conclude?",
  "o": [
   "Fine, it passes",
   "Float32 rounding only",
   "Expected, since the check is approximate",
   "The step e is too large and nothing else",
   "Almost surely a bug in the backward"
  ],
  "a": 4,
  "why": "Above about 1e-2 is almost surely a bug in float64, and 1e-4 to 1e-2 is uncomfortable."
 },
 {
  "q": "A check disagrees for one ReLU unit whose z is 1e-6. What is the likely cause?",
  "o": [
   "The finite difference straddles the kink at 0",
   "The analytic backward is wrong everywhere",
   "e is too small",
   "The loss is non-differentiable everywhere",
   "dY is missing"
  ],
  "a": 0,
  "why": "The perturbation crosses z = 0, where ReLU has no derivative."
 }
]);

MCQ.add("w9c:0", [
 {
  "q": "One attention head with no positional vectors gets rows (x1, x2, x3), then (x3, x2, x1). What happens to the output for the middle token?",
  "o": [
   "It is swapped with the first row's output",
   "It is the mean of the other two outputs",
   "It changes because the keys moved",
   "It is identical in both runs",
   "It becomes zero because the order is lost"
  ],
  "a": 3,
  "why": "The middle query is the same, and the keys and values are the same set with the same scores, so the sum is unchanged."
 },
 {
  "q": "Why does a causal mask not remove the need for positional vectors?",
  "o": [
   "The mask is applied after softmax so it has no effect",
   "Masked scores are exactly zero so nothing is learned",
   "It gives the visible count and a last token, not the order of the earlier tokens",
   "The mask makes attention non-linear in the input",
   "It only works on encoders, not decoders"
  ],
  "a": 2,
  "why": "Row i sums over a set of visible tokens, so the order inside that prefix is still invisible."
 },
 {
  "q": "A model uses a learned position table with L_max = 512. What is the direct problem at position 600?",
  "o": [
   "The softmax overflows at long length",
   "No row of the table was ever trained for that position",
   "The embedding norm grows with position",
   "The query and key dimensions no longer match",
   "Gradients vanish past 512 tokens"
  ],
  "a": 1,
  "why": "A table has exactly L_max rows, and nothing was learned for an index outside it."
 },
 {
  "q": "Why feed a position vector rather than the single number p / L?",
  "o": [
   "A vector can hold a different value per dimension and has a stable scale",
   "A scalar cannot be added to an embedding",
   "A scalar makes softmax saturate at every length",
   "A vector is cheaper to store than a scalar",
   "The scalar would be removed by layer norm entirely"
  ],
  "a": 0,
  "why": "A scalar has a length-dependent scale, so the same gap looks different at each place. A vector gives the model room to read position."
 }
]);

MCQ.add("w9c:1", [
 {
  "q": "For sinusoidal PE with d = 4, what is PE(pos) at pos = 0?",
  "o": [
   "[0, 0, 0, 0]",
   "[1, 0, 1, 0]",
   "[1, 1, 1, 1]",
   "[0, 1, 0, 1]",
   "[0, 1, 1, 0]"
  ],
  "a": 3,
  "why": "sin(0) = 0 and cos(0) = 1 in each pair, giving [0, 1, 0, 1]."
 },
 {
  "q": "In the matrix that maps PE(pos) to PE(pos + k), what does it depend on?",
  "o": [
   "pos only",
   "Both pos and k",
   "k and the frequencies, never pos",
   "The sequence length",
   "The learned weights W_Q and W_K"
  ],
  "a": 2,
  "why": "Each pair rotates by w_i k, so the map is fixed by the offset and the frequencies."
 },
 {
  "q": "Why use both a sine and a cosine at each frequency?",
  "o": [
   "To double the number of parameters",
   "To keep every entry above zero",
   "Cosine is faster to compute than sine",
   "So the dot product with itself is exactly 1",
   "A single sine repeats and is ambiguous, but the pair is a unique point on a circle"
  ],
  "a": 4,
  "why": "sin a = sin(pi - a), so one sine cannot tell two angles apart. The pair can."
 },
 {
  "q": "With d = 4, what is PE(p) . PE(p)?",
  "o": [
   "1",
   "2",
   "4",
   "p",
   "0"
  ],
  "a": 1,
  "why": "Each of the d/2 = 2 pairs gives sin^2 + cos^2 = 1, so the total is 2."
 }
]);

MCQ.add("w9c:2", [
 {
  "q": "RoPE with theta = 60 degrees, q = k = (1, 0). What is the score for m = 4, n = 1?",
  "o": [
   "1",
   "0.5",
   "0",
   "-0.5",
   "-1"
  ],
  "a": 4,
  "why": "The gap is 3, so the score is cos(3 x 60 degrees) = cos 180 degrees = -1."
 },
 {
  "q": "Which step makes the RoPE score depend on m - n and not on m or n?",
  "o": [
   "Adding the position vector to the embedding",
   "Normalising q and k to unit length",
   "R(m theta)^T R(n theta) = R((n - m) theta), since transposing a rotation negates its angle",
   "Applying softmax over the rotated scores",
   "Rotating v by the same angle"
  ],
  "a": 2,
  "why": "The transpose of a rotation is the opposite rotation, and rotations add angles, so only the difference remains."
 },
 {
  "q": "Someone rotates q by m theta but leaves k unrotated. What does the score depend on?",
  "o": [
   "The absolute query position m only, with no relative term",
   "The gap m - n, as intended",
   "Nothing, the score is constant",
   "The key position n only",
   "The norm of q"
  ],
  "a": 0,
  "why": "The score becomes q^T R(-m theta) k, which has no n in it and changes if all positions shift."
 },
 {
  "q": "Why does RoPE leave the value vectors unrotated?",
  "o": [
   "Values are not computed in the same layer",
   "Rotating v would break the norm of the output",
   "The softmax already encodes values' position",
   "Rotating v would make each output depend on absolute value positions, which the sum does not cancel",
   "Values have the wrong dimension for pairs"
  ],
  "a": 3,
  "why": "o_i = sum_j a_ij R(j theta) v_j keeps each j's rotation, so the output would carry absolute position."
 }
]);
