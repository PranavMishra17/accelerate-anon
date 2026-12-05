/* Week 8, Milestone 2. Written by tools/merge_m2.py from private/m2/sessions: edit there and merge again. */

MCQ.add("w8a:0", [
 {
  "q": "Module 04's tests fail with an ImportError on trentorch.core.losses, yet your notebook runs a working CrossEntropyLoss. What is the most likely cause?",
  "o": [
   "pytest cannot read notebooks, so it needs a plain script copy first",
   "The module has not been exported, and the tests import the package, not your notebook",
   "Cross-entropy has to be implemented before the import path exists",
   "conftest.py replaces the loss module with a mock while tests run",
   "The tests only run after module 05 is exported"
  ],
  "a": 1,
  "why": "The tests import trentorch.core.losses, a file that exists only after tren module complete exports your solution, so a working notebook alone does not satisfy them."
 },
 {
  "q": "trentorch/__init__.py wraps its imports in try/except. Why does conftest.py check that Tensor is exported and not None before any test runs?",
  "o": [
   "Because Tensor is the slowest import and should load first",
   "Because pytest cannot collect tests that import a missing name",
   "Because a failed import would be swallowed and tests could pass without testing anything",
   "Because the tests need Tensor to be a subclass of numpy.ndarray",
   "Because the CLI deletes the package if the check is skipped"
  ],
  "a": 2,
  "why": "The try/except hides a missing export, so without the check a broken setup could look green; the fail-fast check turns that into a loud failure."
 },
 {
  "q": "Your test says CrossEntropyLoss()(zeros((4, 10)), targets) equals ln 10 to 1e-6, and it passes with the naive log(softmax(z)). What does that prove?",
  "o": [
   "The loss is stable for every logit size",
   "That float32 and float64 behave the same",
   "That the gradient is correct",
   "That the reduction divides by the right N",
   "Only that the naive form works at small logits, so it cannot see overflow"
  ],
  "a": 4,
  "why": "All-zero logits give p = 0.1 each, a tiny-logit case where exp never overflows, so a test on [[0, 1000]] is needed to expose the naive form."
 }
]);

MCQ.add("w8a:1", [
 {
  "q": "What does the stable log_softmax return for [[0, 1000]], and the naive np.log(softmax) for the same input?",
  "o": [
   "Stable [[-1000, 0]], naive [[-inf, nan]]",
   "Stable [[0, 0]], naive [[0, 0]]",
   "Stable [[-1000, 0]], naive [[-1000, 0]]",
   "Stable [[-inf, 0]], naive [[-1000, 0]]",
   "Stable [[-500, 500]], naive [[-inf, nan]]"
  ],
  "a": 0,
  "why": "Shifting by the max 1000 gives [-1000, 0] with LSE 0. Naive exp(1000) is inf, so the softmax is [0, nan] and its log is [-inf, nan]."
 },
 {
  "q": "Why must the row max be kept with keepdims=True in log_softmax on an (N, C) logits matrix?",
  "o": [
   "So np.max returns the index instead of the value",
   "So the result is cast to float64",
   "So the max is taken over the whole matrix, not per row",
   "So the max has shape (N, 1) and broadcasts back across the C columns",
   "So the sum of exponentials stays below 1"
  ],
  "a": 3,
  "why": "Without keepdims the max has shape (N,), which would broadcast against the last axis and subtract the wrong value or raise."
 },
 {
  "q": "All n = 8 logits equal 2.0. What is LSE(z)?",
  "o": [
   "2.0, because the max is 2.0",
   "10.0, the max plus n",
   "2 + ln 8, about 4.08",
   "ln 8, about 2.08",
   "16.0, the sum of the logits"
  ],
  "a": 2,
  "why": "Every shifted exponent is e^0 = 1, so the sum is 8 and LSE = 2 + ln 8. This is the upper bound max + ln n."
 },
 {
  "q": "In float32, which of these logit pairs breaks the naive softmax by overflow?",
  "o": [
   "[0, 20]",
   "[0, 50]",
   "[0, 80]",
   "[0, 30]",
   "[0, 100]"
  ],
  "a": 4,
  "why": "float32 exp overflows past 88.72, so a gap of 100 gives inf while 20, 30, 50 and 80 all still fit."
 }
]);

MCQ.add("w8a:2", [
 {
  "q": "MSE with p = [[1, 2], [3, 5]] and t = [[1, 3], [3, 3]]. What is the loss?",
  "o": [
   "5",
   "2.5",
   "1.25",
   "0.625",
   "0.5"
  ],
  "a": 2,
  "why": "The differences are 0, -1, 0, 2, so the squares sum to 5, and dividing by 4 elements gives 1.25."
 },
 {
  "q": "On a batch of 2 your analytic ce_grad[0, 0] is exactly twice the finite-difference value. Which line is the bug?",
  "o": [
   "The softmax lacks the max shift",
   "The finite difference uses h = 1e-5",
   "The one-hot subtraction hits the wrong column",
   "The analytic gradient omits the 1/N from the mean",
   "The targets were cast to float"
  ],
  "a": 3,
  "why": "Since L is a mean over N = 2 rows, dL/dz = (softmax - onehot) / N; leaving out the 1/N gives a gradient N = 2 times too big."
 },
 {
  "q": "Why does each row of the cross-entropy gradient (P - Y) / N sum to 0?",
  "o": [
   "Because the loss is symmetric in the classes",
   "Because the softmax row and the one-hot row each sum to 1, so their difference sums to 0",
   "Because the mean over rows cancels it",
   "Because the logits are centred",
   "Because log_softmax subtracts its max"
  ],
  "a": 1,
  "why": "Softmax probabilities sum to 1 and a one-hot row sums to 1, so P - Y sums to 0 in every row."
 },
 {
  "q": "A fresh 10-class network reports a first loss of 17. What does that point to?",
  "o": [
   "A bug in the clip constant",
   "Too small a learning rate",
   "That the targets are one-hot instead of indices",
   "That N is the row count, not the element count",
   "Large random logits from a bad init scale, since near-uniform logits would give ln 10 = 2.30"
  ],
  "a": 4,
  "why": "Near-uniform logits give ln C = 2.30 for 10 classes. A first loss of 17 means the logits are large and confidently wrong."
 }
]);

MCQ.add("w8a:3", [
 {
  "q": "A BCE with eps = 1e-7 sees p = 0 and y = 1. What does that example cost?",
  "o": [
   "infinity",
   "about 16.12",
   "about 1e-7",
   "about 0.69",
   "exactly 0"
  ],
  "a": 1,
  "why": "p clips to 1e-7, so the cost is -ln(1e-7) = 16.118, a bounded penalty."
 },
 {
  "q": "A model trained on 5% positives reports BCE 0.198. What should you conclude?",
  "o": [
   "It is nearly perfect, since 0.198 is close to 0",
   "It needs a lower eps",
   "It overfits",
   "It scores about the constant-prior floor of 0.1985, so it shows no learning",
   "It is balanced, because the loss is under 0.5"
  ],
  "a": 3,
  "why": "A constant p = 0.05 scores -[0.05 ln 0.05 + 0.95 ln 0.95] = 0.1985, so 0.198 is what a model that ignores its inputs gets."
 },
 {
  "q": "With 5% positives and pos_weight = 19, what share of the total loss weight sits on the positives?",
  "o": [
   "5%",
   "19%",
   "50%",
   "95%",
   "100%"
  ],
  "a": 2,
  "why": "Positives carry 0.05 x 19 = 0.95 and negatives carry 0.95, so each class has half the weight."
 },
 {
  "q": "You feed a raw logit of 3.2 straight into this BCE, which expects probabilities. What happens?",
  "o": [
   "It raises an error",
   "It is treated as a probability of 0.32",
   "It is passed through the sigmoid automatically",
   "It becomes -inf",
   "It clips to 1 - 1e-7 and silently treats the example as a certain positive"
  ],
  "a": 4,
  "why": "Values above 1 clip to 1 - 1e-7, so a y = 0 example costs about 16 and training runs on garbage with no error."
 }
]);

MCQ.add("w8a:4", [
 {
  "q": "N = 10 samples, batch_size = 4, shuffle off. How many batches does the loader yield and what are their sizes?",
  "o": [
   "2 batches of 5",
   "3 batches of 4, 4 and 2",
   "2 batches of 4 (the last 2 are dropped)",
   "3 batches of 3, 3 and 4",
   "4 batches of 3, 3, 2, 2"
  ],
  "a": 1,
  "why": "len = ceil(10 / 4) = 3 and the short last batch of 2 is kept."
 },
 {
  "q": "Someone shuffles with np.random.shuffle(X) and then np.random.shuffle(y). The loss plateaus near ln 2. Why?",
  "o": [
   "The learning rate is too high",
   "Shuffling X changes its dtype",
   "The batch size no longer divides N",
   "The one-hot encoding is lost",
   "Two permutations pair each row with an unrelated label, so the data is noise and a 50/50 model scores ln 2"
  ],
  "a": 4,
  "why": "Two independent permutations destroy the X to y pairing. With noise labels the best p is 0.5, a loss of ln 2 = 0.693."
 },
 {
  "q": "A loader shuffles once in __init__ instead of inside __iter__. What is the effect?",
  "o": [
   "Every epoch sees the same order",
   "Every batch has a different size",
   "Each epoch sees a fresh random order",
   "The last batch is lost",
   "Memory use doubles"
  ],
  "a": 0,
  "why": "__iter__ runs once per epoch, so shuffling there draws a new permutation each time; a single shuffle in __init__ fixes one order for all epochs."
 },
 {
  "q": "How many bytes is one (64, 3, 32, 32) float32 batch?",
  "o": [
   "196,608",
   "393,216",
   "786,432",
   "1,572,864",
   "3,145,728"
  ],
  "a": 2,
  "why": "The batch has 64 x 3072 = 196,608 numbers, and 4 bytes each gives 786,432 bytes."
 }
]);

MCQ.add("w8a:5", [
 {
  "q": "Pad a 32x32 image by 4 on each side, then take every 32x32 window. How many distinct crop positions exist?",
  "o": [
   "64",
   "72",
   "81",
   "9",
   "100"
  ],
  "a": 2,
  "why": "The padded frame is 40 wide, so a 32 window has 40 - 32 + 1 = 9 offsets per axis, 9 x 9 = 81."
 },
 {
  "q": "A colleague draws top = rng.integers(0, padded_h - target_h). The output-shape test still passes. What broke, and what catches it?",
  "o": [
   "Nothing broke, the shape is fixed",
   "The high end is exclusive, so only 0 to 7 occur; a bound test on the max catches it",
   "The crop becomes 31x31; a dtype test catches it",
   "The flip probability is wrong; a seed test catches it",
   "The padding is applied to channels; a memory test catches it"
  ],
  "a": 1,
  "why": "integers excludes its high value, so top reaches 7, giving 64 positions. The shape is still 32 x 32. Asserting max(top) == 8 over many draws fails."
 },
 {
  "q": "Which np.pad pad_width pads only the spatial axes of a (C, H, W) image by p?",
  "o": [
   "((p, p), (p, p), (p, p))",
   "((p, p), (0, 0), (0, 0))",
   "((0, 0), (0, 0), (p, p))",
   "(p, p)",
   "((0, 0), (p, p), (p, p))"
  ],
  "a": 4,
  "why": "Channels need width 0 on both sides, and H and W get p each. Padding channels would corrupt the image."
 },
 {
  "q": "Why does the eval pipeline use no random transform?",
  "o": [
   "Random transforms are slower",
   "Random transforms break the label",
   "Otherwise the metric changes from run to run for the same model",
   "NumPy cannot seed an eval rng",
   "The eval set is always larger"
  ],
  "a": 2,
  "why": "Random draws would make the same model score differently each run, so evaluation stays deterministic."
 }
]);

MCQ.add("w8b:0", [
 {
  "q": "A two-class softmax has p = [0.5, 0.5]. What is the Jacobian entry dp_1/dz_1?",
  "o": [
   "0.5",
   "0.25",
   "-0.25",
   "0.125",
   "1"
  ],
  "a": 1,
  "why": "The diagonal is p_1 (1 - p_1) = 0.5 * 0.5 = 0.25, its largest possible value."
 },
 {
  "q": "Why must every row of the softmax Jacobian sum to zero?",
  "o": [
   "The outputs always sum to 1, so no logit change can alter that total",
   "Softmax is symmetric in its inputs",
   "Each p_i is at most 1",
   "The diagonal is defined to cancel the loss gradient",
   "Logits are centred before the softmax is applied"
  ],
  "a": 0,
  "why": "The sum of the outputs is fixed at 1, so its derivative with respect to any logit is 0."
 },
 {
  "q": "One logit is raised while the others stay fixed. What happens to the other classes' probabilities?",
  "o": [
   "They stay the same",
   "They rise equally",
   "Only the nearest class falls",
   "All of them fall, because they share the denominator",
   "They fall only if they were below 0.5"
  ],
  "a": 3,
  "why": "The shared denominator grows, so every other probability drops; the off-diagonal entries -p_i p_j are all negative."
 }
]);

MCQ.add("w8b:1", [
 {
  "q": "z = [0, 0, 0] and the true class is index 2. What is dL/dz for softmax cross-entropy?",
  "o": [
   "[0, 0, 0]",
   "[-1/3, -1/3, 2/3]",
   "[1, 1, -1]",
   "[1/3, 1/3, 1/3]",
   "[1/3, 1/3, -2/3]"
  ],
  "a": 4,
  "why": "p is uniform at 1/3 and y = [0, 0, 1], so p - y = [1/3, 1/3, -2/3]."
 },
 {
  "q": "Why can a very wrong prediction not blow up the logit gradient of softmax cross-entropy?",
  "o": [
   "The loss itself is bounded by log k",
   "Gradient clipping is built into softmax",
   "The learning rate scales it down",
   "Each entry p_j - y_j lies in [-1, 1]",
   "The entries are divided by the number of classes"
  ],
  "a": 3,
  "why": "Both p_j and y_j are in [0, 1], so their difference cannot exceed 1 in size, even though the loss is unbounded."
 },
 {
  "q": "For a batch of n examples with mean loss, which expression is dL/dZ, with rows as examples?",
  "o": [
   "(P - Y)/n",
   "(P - Y) * n",
   "(Y - P)/n",
   "(P - Y)^T P",
   "P - Y summed over classes"
  ],
  "a": 0,
  "why": "Each example contributes p - y and the mean divides by n; the sign is prediction minus target."
 }
]);

MCQ.add("w8b:2", [
 {
  "q": "A sigmoid unit has y = 1 and z = -5. Which gradient with respect to z is larger in size, and by roughly how much?",
  "o": [
   "MSE, by about 150 times",
   "They are equal",
   "MSE, by about 2 times",
   "CE, by about 5 times",
   "CE, by about 150 times"
  ],
  "a": 4,
  "why": "CE gives -0.993 and MSE gives -0.0066, a ratio of about 150 in favour of cross-entropy."
 },
 {
  "q": "What cancels in cross-entropy on a sigmoid that remains in the MSE gradient?",
  "o": [
   "The error term a - y",
   "The target y",
   "The slope a(1 - a), against the 1/(a(1 - a)) from the log",
   "The bias gradient",
   "The learning rate"
  ],
  "a": 2,
  "why": "The derivative of the log gives 1/(a(1 - a)), which multiplies out the sigmoid slope and leaves a - y."
 },
 {
  "q": "Why does a confidently wrong sigmoid unit learn slowly under squared error even though its loss is high?",
  "o": [
   "The loss surface is non-convex in z",
   "The error a - y is multiplied by a slope near 0",
   "The error a - y is itself near 0",
   "The target lies outside the sigmoid's range",
   "Squared error is bounded by 0.5 so it gives no gradient"
  ],
  "a": 1,
  "why": "The gradient is (a - y) a (1 - a). The error is large but the slope factor is near 0 at saturation, so the product is tiny."
 }
]);

MCQ.add("w8b:3", [
 {
  "q": "A 10-class model outputs near-uniform probabilities at step 0. About what loss should it print?",
  "o": [
   "0.1",
   "1.0",
   "10",
   "2.30",
   "0.0"
  ],
  "a": 3,
  "why": "Uniform output gives p_c = 0.1, so the loss is -ln 0.1 = ln 10 = 2.303."
 },
 {
  "q": "A 10-class model prints an initial loss of 17. What is the most likely cause?",
  "o": [
   "Learning rate too small",
   "Large initial logits that are confidently wrong",
   "Too few training examples",
   "Batch size too large",
   "The loss is missing a factor of ln 10"
  ],
  "a": 1,
  "why": "A loss far above ln 10 means the initial logits are big and push probability onto wrong classes, which points to a bad initial weight scale."
 },
 {
  "q": "Cross-entropy is unbounded as p_c goes to 0, yet training stays stable. Why?",
  "o": [
   "The loss is clipped at 10",
   "Softmax outputs are never below 0.01",
   "The logit gradient p_j - y_j stays within [-1, 1]",
   "The log is concave so gradients shrink",
   "Adam normalises it away"
  ],
  "a": 2,
  "why": "The loss reports how wrong the model is, but the gradient on the logits is capped at size 1 whatever p_c is."
 }
]);

MCQ.add("w8c:0", [
 {
  "q": "Ten sigmoid layers each have scalar weight w = 1. What is the best simple upper bound on |dh_10/dh_0|?",
  "o": [
   "About 1e-6, from s'(z) being at most 1/4",
   "Exactly 1, since w = 1",
   "About 0.25, one factor only",
   "About 0.1, from the layer count",
   "About 4, from the inverse of 1/4"
  ],
  "a": 0,
  "why": "Each factor is w times s'(z), at most 1/4. Ten of them multiply to at most 4^-10, about 9.5e-7."
 },
 {
  "q": "Each of 20 layers scales the backward gradient by exactly 0.5. What does layer 0 receive, relative to the output gradient?",
  "o": [
   "About 0.5",
   "About 0.1",
   "About 0.01",
   "About 1e-6",
   "About 10"
  ],
  "a": 3,
  "why": "0.5^20 is 2^-20, about 9.5e-7. A modest factor per layer becomes a vanishing one over depth."
 },
 {
  "q": "A team switches sigmoid to ReLU and still sees early layers learning slowly. Which explanation fits?",
  "o": [
   "ReLU derivatives are always below 1",
   "The weight matrices can still make the Jacobian product shrink",
   "ReLU cannot be differentiated",
   "Backprop skips ReLU layers",
   "The loss gradient is too large at the output"
  ],
  "a": 1,
  "why": "ReLU removes the 1/4 cap, but the product also contains the weight matrices, whose singular values can sit below 1."
 }
]);

MCQ.add("w8c:1", [
 {
  "q": "A plain stack and a residual stack both have per-block derivative 0.01 across 50 blocks. Which pair is closest?",
  "o": [
   "1e-100 and 0.01",
   "1e-100 and 1e-50",
   "0.5 and 1.65",
   "1.65 and 1e-100",
   "1e-100 and 1.65"
  ],
  "a": 4,
  "why": "Plain gives 0.01^50 = 1e-100. Residual gives 1.01^50, about 1.65."
 },
 {
  "q": "Why does y = x + F(x) stop depth alone from forcing the gradient to zero?",
  "o": [
   "F is forced to have derivative 1",
   "The Jacobian is I + dF/dx, so a weight-free identity term is always present",
   "The skip connection normalises the activations",
   "It removes the need for a loss function",
   "It makes every layer's weights larger"
  ],
  "a": 1,
  "why": "The derivative of x with respect to x is I whatever F does, so the backward product always has a direct path."
 },
 {
  "q": "With F' = 0.1 in each of 50 residual blocks, the scalar gradient factor is 1.1^50. What does that show?",
  "o": [
   "Residuals guarantee a bounded gradient",
   "The gradient vanishes to about 1e-50",
   "The gradient grows to about 117, so growth is still possible",
   "The gradient is exactly 1",
   "The gradient is exactly 5"
  ],
  "a": 2,
  "why": "1.1^50 is about 117. Residuals remove guaranteed collapse but do not cap growth, so scale and norm layers still matter."
 }
]);

MCQ.add("w8c:2", [
 {
  "q": "Which update is pre-norm?",
  "o": [
   "x_{l+1} = LN(x_l + F(x_l))",
   "x_{l+1} = LN(x_l) + LN(F(x_l))",
   "x_{l+1} = F(x_l) + LN(x_l)",
   "x_{l+1} = LN(F(x_l))",
   "x_{l+1} = x_l + F(LN(x_l))"
  ],
  "a": 4,
  "why": "Pre-norm puts the norm on the branch input, so the skip term x_l is untouched."
 },
 {
  "q": "A pre-norm stream starts with variance 1 and each of 8 independent unit-variance branches adds to it. What share of the final variance does the last branch hold?",
  "o": [
   "1/9",
   "1/8",
   "1/2",
   "1/16",
   "1"
  ],
  "a": 0,
  "why": "Variances add: 1 + 8 = 9. The last branch contributes 1 of 9."
 },
 {
  "q": "Why does a pre-norm model still need a LayerNorm right before the output head?",
  "o": [
   "Pre-norm blocks cannot be trained without it",
   "The softmax requires normalised inputs only in pre-norm",
   "The stream is a plain sum whose scale grows with depth, so the head sees an unnormalised vector",
   "It replaces the last residual connection",
   "It reduces the number of parameters"
  ],
  "a": 2,
  "why": "Pre-norm normalises only branch inputs. The stream itself grows in variance, so a final norm sets its scale for the unembedding."
 },
 {
  "q": "Why does post-norm weaken the clean identity gradient from step 2?",
  "o": [
   "It deletes the skip connection",
   "It makes F' always zero",
   "It makes the loss non-differentiable",
   "The norm sits on the skip path, so the backward path passes through L norm Jacobians",
   "It doubles the learning rate"
  ],
  "a": 3,
  "why": "In LN(x + F(x)) the gradient to x must pass through the norm, so the 1 is no longer exactly I."
 }
]);

MCQ.add("w8d:0", [
 {
  "q": "Child rows: a->parent 1, b->parent 1, c->parent 3 (no such parent), d->NULL. Parents are 1 and 2. How many rows does child LEFT JOIN parent return?",
  "o": [
   "1",
   "3",
   "4",
   "5",
   "2"
  ],
  "a": 2,
  "why": "A left join keeps all 4 child rows; c and d get NULL parent columns. Only a and b match, so an inner join would give 2."
 },
 {
  "q": "Which query lists children whose parent row is missing?",
  "o": [
   "child LEFT JOIN parent ... WHERE parent.id IS NULL",
   "child INNER JOIN parent ... WHERE parent.id IS NULL",
   "parent LEFT JOIN child ... WHERE child.id IS NULL",
   "child INNER JOIN parent ON child.fk <> parent.id",
   "child CROSS JOIN parent ... WHERE parent.id IS NULL"
  ],
  "a": 0,
  "why": "The left join keeps every child and leaves the parent columns NULL where nothing matches. The reverse direction finds parents with no children, a different question."
 },
 {
  "q": "A user has 3 memberships, each to a different team. Joining user to memberships to teams for that user returns how many rows?",
  "o": [
   "1",
   "2",
   "6",
   "3",
   "9"
  ],
  "a": 3,
  "why": "A join through a join table returns one row per pair, so one row per membership."
 }
]);

MCQ.add("w8d:1", [
 {
  "q": "ch.ws_id is CASCADE, msg.ch_id is SET NULL, att.msg_id is CASCADE. ws 1 has ch 10, which has msg 100, which has att 1000. Foreign keys are on and you delete ws 1. What is left?",
  "o": [
   "Nothing at all",
   "msg 100 with ch_id NULL, and att 1000",
   "msg 100 with ch_id 10, and att 1000",
   "The delete fails with a constraint error",
   "msg 100 only; att 1000 is deleted"
  ],
  "a": 1,
  "why": "The cascade removes ch 10, SET NULL keeps msg 100 with a NULL pointer, and att 1000 only goes if msg 100 does, which it does not."
 },
 {
  "q": "Foreign keys are on and a parent still has children. The child FK has no ON DELETE clause. You delete the parent. What happens?",
  "o": [
   "The children are silently deleted",
   "The children get a NULL pointer",
   "The parent goes and the children become orphans",
   "The parent goes and the engine logs a warning",
   "The delete is rejected with a foreign key error"
  ],
  "a": 4,
  "why": "The default is NO ACTION, which behaves like RESTRICT here: the delete fails rather than leave a dangling reference."
 },
 {
  "q": "A child table has 1M rows, ON DELETE CASCADE, and no index on its FK column. You delete 1,000 parents. What dominates the cost?",
  "o": [
   "One scan of the child table in total",
   "The size of the parent table",
   "1,000 full scans of the child table",
   "Nothing, the primary key covers it",
   "Rewriting the parent index"
  ],
  "a": 2,
  "why": "The engine must find each parent's children by the FK column. With no index that is a scan per deleted parent."
 }
]);

MCQ.add("w8d:2", [
 {
  "q": "refs has 10,000 child -> parent pairs and 500 rows are dropped. Without a reverse index you scan refs once per dropped row to find its children. About how many pair checks is that?",
  "o": [
   "500",
   "10,000",
   "500,000",
   "5,000,000",
   "50,000,000"
  ],
  "a": 3,
  "why": "500 scans of 10,000 pairs is 5,000,000. A reverse index costs one 10,000 pass plus 500 lookups."
 },
 {
  "q": "Why key a reverse index by (table, id) and not by id alone?",
  "o": [
   "Plain id 10 would merge channel 10 and message 10 into one entry",
   "Tuples hash faster than integers",
   "Dicts only accept tuple keys for lists",
   "It uses less memory",
   "It keeps insertion order"
  ],
  "a": 0,
  "why": "Ids repeat across tables, so a bare id mixes up different rows and the children lists get combined."
 },
 {
  "q": "rev is a defaultdict(list) with 6 keys. You evaluate rev[('att',1000)] and nothing points at that row. What are len(rev) and the value read?",
  "o": [
   "6 and KeyError",
   "6 and None",
   "6 and []",
   "7 and None",
   "7 and []"
  ],
  "a": 4,
  "why": "A defaultdict creates an empty list on first access, so the read returns [] and also inserts the key, making 7."
 }
]);

MCQ.add("w8d:3", [
 {
  "q": "rev: ws1:[ch10,ch11]; ch10:[msg100,msg101]; ch11:[msg102]; msg100:[att1000]; msg102:[att1001]. Seeds are {ch 11, msg 100}. How many rows end up in dropped, seeds included?",
  "o": [
   "3",
   "4",
   "5",
   "6",
   "7"
  ],
  "a": 2,
  "why": "ch 11 takes msg 102 and att 1001; msg 100 takes att 1000. That is 2 seeds plus 3 reached rows, so 5."
 },
 {
  "q": "A membership row is a child of two parents and both get dropped. What stops BFS from queueing it twice?",
  "o": [
   "The 'c not in dropped' check before adding",
   "BFS sorts the queue and removes duplicates",
   "The reverse index lists each child only once",
   "A deque rejects repeated values",
   "The second parent is never popped"
  ],
  "a": 0,
  "why": "The dropped set is also the visited set. The first parent adds the row; the second finds it already there and skips it."
 },
 {
  "q": "Instead of BFS you repeat a full pass over all rows, dropping any row whose parent is dropped, until nothing changes. On a parent chain of depth d, how does the worst case compare?",
  "o": [
   "O(R + E), the same as BFS",
   "O(R x d), because each pass may advance one level",
   "O(d)",
   "O(log R)",
   "O(E)"
  ],
  "a": 1,
  "why": "A pass may only drop one more level, so d passes of R rows each cost O(R x d). BFS touches each row and edge once."
 }
]);
