/* Week 10, Milestone 2. Written by tools/merge_m2.py from private/m2/sessions: edit there and merge again. */

MCQ.add("w10a:0", [
 {
  "q": "A parameter a = 3.0 has a.grad = 0.5 and lr = 0.1. You call step(), then zero_grad(), then step() again. What is a at the end?",
  "o": [
   "2.90",
   "2.95",
   "3.00",
   "3.05",
   "2.85"
  ],
  "a": 1,
  "why": "The first step gives 3.0 - 0.1*0.5 = 2.95. zero_grad sets grad to None, so the second step skips the parameter."
 },
 {
  "q": "A step is written p = p.data - self.lr * g inside the loop and the loss stays flat. Why?",
  "o": [
   "The gradient is cleared before the update",
   "The loss is computed in float64",
   "The update is applied twice and cancels",
   "Only a local name is rebound, so the Tensor never changes",
   "The optimiser raises an error that is swallowed"
  ],
  "a": 3,
  "why": "Rebinding the loop variable leaves the Tensor the model holds untouched, so the weights never move."
 },
 {
  "q": "w = 1.0, backward gives g = 1 every time, lr = 0.1, and zero_grad is never called. What is w after two steps?",
  "o": [
   "0.7",
   "0.8",
   "0.9",
   "0.6",
   "0.75"
  ],
  "a": 0,
  "why": "Step 1 uses grad 1, so w = 0.9. Backward accumulates, so step 2 sees grad 2 and w = 0.9 - 0.2 = 0.7."
 }
]);

MCQ.add("w10a:1", [
 {
  "q": "L = w^2, w = 1, lr = 0.1, momentum = 0.9, no decay. What is w after two steps, recomputing g each time?",
  "o": [
   "0.64",
   "0.80",
   "0.52",
   "0.34",
   "0.46"
  ],
  "a": 4,
  "why": "Step 1: v = 2, w = 0.8. Step 2: g = 1.6, v = 0.9*2 + 1.6 = 3.4, w = 0.8 - 0.34 = 0.46."
 },
 {
  "q": "A momentum buffer is created as v = g with no copy, then v *= mu runs in place. What goes wrong?",
  "o": [
   "The parameter is updated twice",
   "The buffer never updates",
   "p.grad is rewritten too, since both names hold one array",
   "The parameter becomes NaN on step one",
   "Nothing, it only wastes memory"
  ],
  "a": 2,
  "why": "Both names point at the same array, so scaling the buffer also scales the gradient the next code reads."
 },
 {
  "q": "Weight decay is added to the gradient before the buffer. Why does step 1's decay still show up in step 2?",
  "o": [
   "It sits inside v, which keeps 0.9 of it",
   "The optimiser applies decay twice per step",
   "Decay is stored in p.grad and never cleared",
   "Decay is reloaded from the checkpoint",
   "The learning rate is raised by 0.9"
  ],
  "a": 0,
  "why": "The decayed gradient enters v, and v carries 0.9 of its old value into the next step."
 }
]);

MCQ.add("w10a:2", [
 {
  "q": "Adam, lr = 0.1, w = 1, first step. How far does w move when g = 2 compared with g = 200?",
  "o": [
   "0.1 for g = 2 and 10 for g = 200",
   "About 0.1 for both",
   "0.01 for both",
   "0.2 for both",
   "0.1 for g = 2 and 0.001 for g = 200"
  ],
  "a": 1,
  "why": "On step 1, m_hat = g and v_hat = g^2, so the step is lr * g / |g| = lr whatever the size of g."
 },
 {
  "q": "Where does eps go in the module's Adam update?",
  "o": [
   "Inside the root, sqrt(v_hat + eps)",
   "Added to the learning rate",
   "Added to the gradient before the moments",
   "After the root, sqrt(v_hat) + eps",
   "Added to m_hat only"
  ],
  "a": 3,
  "why": "PyTorch and the paper add it after the square root. Putting it inside gives different numbers."
 },
 {
  "q": "Why does step() increment step_count before applying the update?",
  "o": [
   "The buffers would be allocated twice",
   "Checkpoints would store a negative count",
   "Bias correction would divide by 1 - b1^0, which is 0",
   "The learning rate would be zero",
   "eps would be applied twice"
  ],
  "a": 2,
  "why": "At t = 0 the correction factor is 1 - 1 = 0, a division by zero."
 },
 {
  "q": "Adam with L2 weight decay puts wd * p into g. Why does that decay large-gradient parameters less than intended?",
  "o": [
   "Decay is skipped when v is large",
   "The decay term is clipped to eps",
   "Decay only reaches m, never p",
   "Decay is multiplied by the bias correction",
   "It is divided by sqrt(v) along with g, and sqrt(v) is large for large gradients"
  ],
  "a": 4,
  "why": "The decay term shares g's path through m and v, so a large sqrt(v) shrinks it. AdamW applies decay straight to p."
 }
]);

MCQ.add("w10a:3", [
 {
  "q": "Minimising (w - 2)^2 from w = 0 with lr = 0.1, you never call zero_grad. After 3 steps, where is w?",
  "o": [
   "Overshoots to about 2.016",
   "Lands at 0.976",
   "Stays at 0.4",
   "Reaches exactly 2.0",
   "Moves away, to about -1"
  ],
  "a": 0,
  "why": "The buffer holds -4, -7.2, -8.96, so w goes 0.4, 1.12, 2.016. The correct loop gives 0.976."
 },
 {
  "q": "You accumulate over N = 4 micro-batches, each with a mean loss. How should each loss be scaled before backward?",
  "o": [
   "Multiplied by 4",
   "Left unscaled",
   "Squared",
   "Divided by 4",
   "Divided by the batch size twice"
  ],
  "a": 3,
  "why": "Backward sums four mean-gradients. Dividing each loss by 4 makes the sum the mean over the larger batch."
 },
 {
  "q": "Two gradient tensors have norms 3 and 4. clip_grad_norm with max_norm = 1 runs. What is the first tensor's norm afterwards?",
  "o": [
   "1.0",
   "0.2",
   "0.6",
   "0.75",
   "3.0"
  ],
  "a": 2,
  "why": "The global norm is sqrt(9 + 16) = 5, so every gradient is scaled by 1/5. 3 * 0.2 = 0.6, and direction is kept."
 }
]);

MCQ.add("w10a:4", [
 {
  "q": "nn.Linear(2,1) has weight [[1, 2]] and bias 0.5; x = [[1, 1]], target 5, loss (pred - 5)^2, SGD lr = 0.1. What is the loss on the same input after one step?",
  "o": [
   "2.25",
   "0.09",
   "0.60",
   "1.44",
   "0.36"
  ],
  "a": 4,
  "why": "pred 3.5, dL/dpred = -3, W = [1.3, 2.3], b = 0.8, new pred 4.4, loss 0.36."
 },
 {
  "q": "A TrenTorch (in, out) weight for a square layer is copied into nn.Linear without a transpose. What happens?",
  "o": [
   "A shape error is raised",
   "It silently computes x @ W instead of x @ W^T",
   "It works identically, same shape",
   "The error appears only at backward",
   "The loss becomes NaN"
  ],
  "a": 1,
  "why": "A square matrix has the same shape either way, so the copy passes and the outputs differ unless W is symmetric."
 },
 {
  "q": "You seed both frameworks identically and build a Linear in each. Are the weights equal?",
  "o": [
   "Yes if both use float32",
   "Yes if the seed is set before the model is built",
   "Yes for Linear, no for losses",
   "No, the schemes differ, so copy the weights",
   "Only on CPU"
  ],
  "a": 3,
  "why": "TrenTorch uses a LeCun-style scale from its own generator and nn.Linear has another default, so a seed does not align them."
 },
 {
  "q": "What does nn.CrossEntropyLoss expect as input?",
  "o": [
   "Probabilities after softmax",
   "One-hot targets",
   "Raw logits and class indices",
   "Log-probabilities and one-hot targets",
   "Logits and probabilities"
  ],
  "a": 2,
  "why": "It fuses log-softmax for stability, so give it raw logits and integer class indices."
 }
]);

MCQ.add("w10b:0", [
 {
  "q": "Batch size goes from 16 to 64 with per-example gradient variance unchanged. What happens to the std of the minibatch gradient?",
  "o": [
   "It stays the same",
   "It halves",
   "It quarters",
   "It doubles",
   "It falls by a factor of 16"
  ],
  "a": 1,
  "why": "Variance is s^2/B, so 4x the batch gives a quarter of the variance and half the std."
 },
 {
  "q": "Why can a noisy minibatch gradient still drive training downhill?",
  "o": [
   "Its expectation equals the full-batch gradient",
   "It always has a smaller norm than the true gradient",
   "Its noise vanishes near a minimum",
   "It is built from the most informative examples",
   "It is the median of the per-example gradients"
  ],
  "a": 0,
  "why": "The estimate is unbiased, so steps are right on average even though each one is noisy."
 },
 {
  "q": "A dataset has 10,000 examples and the batch size is 250. How many optimiser steps make one epoch?",
  "o": [
   "10",
   "25",
   "40",
   "250",
   "2500"
  ],
  "a": 2,
  "why": "Steps per epoch are N/B = 10000/250 = 40."
 }
]);

MCQ.add("w10b:1", [
 {
  "q": "L = 2 w^2, so lambda = 4, and lr = 0.6. What does gradient descent do?",
  "o": [
   "Converges in one step",
   "Converges with oscillation",
   "Converges smoothly but slowly",
   "Diverges with alternating sign",
   "Stays at the start"
  ],
  "a": 3,
  "why": "The factor is 1 - 0.6*4 = -1.4, magnitude above 1, so w flips sign and grows. The cap is 2/4 = 0.5."
 },
 {
  "q": "The loss goes NaN within a few steps. Which curvature is the likely cause?",
  "o": [
   "The sharpest direction, lr above 2/lambda_max",
   "The flattest direction",
   "The average curvature",
   "A direction with zero gradient",
   "The bias term only"
  ],
  "a": 0,
  "why": "The steepest direction sets the largest safe lr; above it that coordinate grows geometrically."
 },
 {
  "q": "You lower lr to stop the steep coordinate oscillating. What happens to the flat coordinate?",
  "o": [
   "Its gradient becomes zero",
   "It starts oscillating",
   "Its curvature rises",
   "It converges faster",
   "It crawls, its per-step factor nears 1"
  ],
  "a": 4,
  "why": "A small lr leaves the flat direction nearly unchanged per step. That tension is the condition number problem."
 }
]);

MCQ.add("w10b:2", [
 {
  "q": "Constant gradient g with beta = 0.9. Compared with plain SGD at the same lr, the steady-state step is?",
  "o": [
   "The same",
   "Twice as large",
   "Five times larger",
   "Ten times larger",
   "Nine times larger"
  ],
  "a": 3,
  "why": "v tends to g/(1-beta) = 10 g, so the effective lr is lr/(1-beta)."
 },
 {
  "q": "The gradient alternates +1, -1, +1, ... with beta = 0.9. Why does v stay small?",
  "o": [
   "Beta sets the gradient to zero",
   "Opposite signs cancel in the running sum",
   "The velocity is clipped to g",
   "lr shrinks automatically",
   "Momentum ignores sign changes"
  ],
  "a": 1,
  "why": "Each new gradient partly undoes the previous velocity, giving v = 1, -0.1, 0.91, -0.181."
 },
 {
  "q": "beta is raised from 0.9 to 0.99. About how many past steps does the velocity now remember?",
  "o": [
   "About 10",
   "About 100",
   "About 20",
   "About 1000",
   "About 2"
  ],
  "a": 1,
  "why": "The window is about 1/(1-beta), which is 100 at 0.99."
 }
]);

MCQ.add("w10b:3", [
 {
  "q": "Adam first step, lr = 0.01, eps near 0. One weight has g = 0.5 and another has g = 5000. What are the step sizes?",
  "o": [
   "Both about 0.01",
   "0.01 and 100",
   "0.005 and 50",
   "Both about 0.5",
   "0.01 and 0.1"
  ],
  "a": 0,
  "why": "m_hat/sqrt(v_hat) = g/|g| = 1, so each step is lr whatever the gradient scale."
 },
 {
  "q": "Why does Adam divide m and v by (1 - b^t)?",
  "o": [
   "It removes the sign of the gradient",
   "It stops eps from mattering",
   "They start at zero, so early averages are biased towards zero",
   "It sets b2 equal to b1",
   "It halves the memory use"
  ],
  "a": 2,
  "why": "With m = v = 0 at the start, the first averages are far too small; the correction rescales them."
 },
 {
  "q": "Weights are 1B fp32 parameters. How much extra memory does Adam's state need?",
  "o": [
   "None",
   "One more copy",
   "Three more copies",
   "Two more copies of the weights",
   "Half a copy"
  ],
  "a": 3,
  "why": "It keeps m and v per parameter, so state is 2x the weights and the total is 3x."
 }
]);

MCQ.add("w10c:0", [
 {
  "q": "A batch feature is 1, 3, 5 with eps = 0. What is x_hat for the value 5?",
  "o": [
   "2.00",
   "1.22",
   "0.82",
   "1.67",
   "0.61"
  ],
  "a": 1,
  "why": "mu = 3 and var = 8/3, so std = 1.633 and x_hat = 2 / 1.633 = 1.22."
 },
 {
  "q": "Why does leaving a model in train mode make one prediction depend on other requests?",
  "o": [
   "The weights are updated on each forward pass",
   "Dropout is switched off for that example",
   "The running averages are reset every call",
   "The gamma and beta are resampled for each batch",
   "Batch statistics from the current batch are used, so the output shifts with its neighbours"
  ],
  "a": 4,
  "why": "In train mode the mean and variance come from whatever examples share the batch."
 },
 {
  "q": "Why does batch norm add a learned gamma and beta after normalising?",
  "o": [
   "To reduce the variance of the batch estimate",
   "So the layer can recover any scale and shift if zero mean and unit variance is not best",
   "To make the running averages converge faster",
   "To replace the learning rate schedule",
   "To make the layer independent of batch size"
  ],
  "a": 1,
  "why": "Without them every feature would be forced to zero mean and unit variance. With them the layer can undo that."
 }
]);

MCQ.add("w10c:1", [
 {
  "q": "BN(aWx) = BN(Wx). When ||W|| doubles, how does the effective step on W change?",
  "o": [
   "It doubles",
   "It is unchanged",
   "It halves",
   "It falls to a quarter",
   "It quadruples"
  ],
  "a": 3,
  "why": "The effective step goes as eta / ||W||^2, so doubling the norm divides it by 4."
 },
 {
  "q": "Noise that re-shifts the distribution after batch norm still leaves training fast. What does this argue against?",
  "o": [
   "That the loss surface becomes smoother",
   "That batch norm allows larger learning rates",
   "That reducing covariate shift is the cause of the benefit",
   "That the layer needs running statistics",
   "That scale invariance holds"
  ],
  "a": 2,
  "why": "If a deliberately shifting distribution keeps the speed-up, shift reduction cannot be what produces it."
 },
 {
  "q": "Under the smoothness account, which observation do you expect after adding batch norm?",
  "o": [
   "A larger learning rate stays stable",
   "The loss no longer depends on the data",
   "Gradients become exactly zero at init",
   "The Hessian becomes the identity",
   "Training needs a smaller learning rate"
  ],
  "a": 0,
  "why": "A smoother loss means a gradient step stays reliable for longer, so bigger steps are safe."
 }
]);

MCQ.add("w10c:2", [
 {
  "q": "BatchNorm in train mode sees a batch of one example. What is x_hat for each feature?",
  "o": [
   "The input unchanged",
   "Infinity, since the variance is zero",
   "The running mean",
   "The input squared",
   "Zero, since the mean equals the value"
  ],
  "a": 4,
  "why": "With one example the mean is the value itself, so x minus mu is zero and the layer carries no information."
 },
 {
  "q": "A transformer serves variable-length padded sequences, often one at a time. Which norm fits, and why?",
  "o": [
   "BatchNorm, since larger statistics are less noisy",
   "BatchNorm, since padding is ignored",
   "LayerNorm, since its statistics come from one example's own features",
   "Neither, since normalisation needs a batch",
   "LayerNorm, since it adds batch noise"
  ],
  "a": 2,
  "why": "LayerNorm normalises per example, so it behaves the same in train and eval and works at batch size one."
 },
 {
  "q": "Which training effect of batch norm does LayerNorm give up?",
  "o": [
   "Larger stable learning rates",
   "Insensitivity to initialisation",
   "Scale invariance of the output",
   "Regularisation from batch-dependent noise",
   "Normalised layer inputs"
  ],
  "a": 3,
  "why": "The noise comes from sharing statistics across examples. LayerNorm has no sharing, so that regulariser is gone."
 }
]);

MCQ.add("w10d:0", [
 {
  "q": "A B-tree has about 200 keys per page and the table holds 10^7 rows. About how many levels deep is it?",
  "o": [
   "2",
   "3",
   "4",
   "5",
   "7"
  ],
  "a": 2,
  "why": "200^3 = 8x10^6 is below 10^7 and 200^4 = 1.6x10^9 is above it, so 4 levels."
 },
 {
  "q": "An index exists on email. Which query can the database not answer as an index search?",
  "o": [
   "WHERE email = 'a@x.com'",
   "WHERE email > 'm'",
   "ORDER BY email LIMIT 10",
   "WHERE lower(email) = 'a@x.com'",
   "WHERE email BETWEEN 'a' AND 'c'"
  ],
  "a": 3,
  "why": "The tree is sorted by the stored value. A function on the column needs an expression index."
 },
 {
  "q": "After one descent, why is a range scan of 1,000 keys cheap on a B-tree?",
  "o": [
   "The leaves are sorted and linked, so it walks to the neighbours",
   "Each key needs its own descent from the root",
   "The root page holds all the matching rows",
   "The table is always stored in index order",
   "The database sorts the rows in memory afterwards"
  ],
  "a": 0,
  "why": "Linked sorted leaves turn a range into one descent plus a walk."
 }
]);

MCQ.add("w10d:1", [
 {
  "q": "With an index on (ch_id, ts), which filter can use it as a search?",
  "o": [
   "WHERE ts > 5",
   "WHERE ch_id = 1 AND ts > 5",
   "WHERE txt = 'x'",
   "WHERE ts = 5 ORDER BY ch_id",
   "WHERE ts > 5 AND txt = 'x'"
  ],
  "a": 1,
  "why": "The leading column ch_id is fixed, so the index narrows to one sorted slice."
 },
 {
  "q": "For 'ch_id = c AND ts in a window', why list ch_id before ts in the index?",
  "o": [
   "The planner only accepts alphabetical order",
   "Range columns cannot be indexed at all",
   "It makes the index smaller on disk",
   "It lets the index cover every column",
   "Equality narrows to one slice already sorted by ts, so the range is one walk"
  ],
  "a": 4,
  "why": "Equality first leaves a contiguous ts-ordered run; reversed, the range spans many channels."
 },
 {
  "q": "EXPLAIN QUERY PLAN prints SCAN msg for WHERE ts > 5 although an index on (ch_id, ts) exists. What does it mean?",
  "o": [
   "The index is corrupt",
   "The result was cached",
   "Every row is visited because ts is not the leading column",
   "The index is used for a range search",
   "The planner skipped the table through a covering index"
  ],
  "a": 2,
  "why": "SCAN is a full pass. Without ch_id the index cannot be searched."
 }
]);

MCQ.add("w10d:2", [
 {
  "q": "bal is 100. Two clients each read it, add 10 in their own code and write it back. What is the final value?",
  "o": [
   "100",
   "110",
   "120",
   "130",
   "Either 110 or 120, at random"
  ],
  "a": 1,
  "why": "Both wrote 110 from the same stale read, so one increment is lost."
 },
 {
  "q": "Which change removes the lost update?",
  "o": [
   "SELECT bal, then UPDATE bal = x + 10 from the client",
   "Add an index on bal",
   "Run both clients through one connection pool",
   "UPDATE acc SET bal = bal + 10",
   "Lower the isolation level to read committed"
  ],
  "a": 3,
  "why": "The database applies the increment to the current value in one atomic statement."
 },
 {
  "q": "Under read committed, a transaction reads a row twice and another transaction commits a change to it between the reads. What happens?",
  "o": [
   "Both reads block the other transaction's commit",
   "Both reads return the same value, from the first snapshot",
   "The second read raises an error",
   "Both reads see the uncommitted value",
   "The second read can differ, a non-repeatable read"
  ],
  "a": 4,
  "why": "Read committed takes a fresh view per statement, so committed changes show up."
 }
]);

MCQ.add("w10d:3", [
 {
  "q": "No constraint exists. Two workers each SELECT count(*) WHERE email = 'z' and get 0, then both INSERT. How many rows result?",
  "o": [
   "2, both checks ran before either insert",
   "1, the database serialises the two",
   "0, both roll back",
   "1, and the second insert errors",
   "Unpredictable but at most 1"
  ],
  "a": 0,
  "why": "The check and the insert are separate steps, so both pass. Only a constraint stops the second."
 },
 {
  "q": "INSERT ... ON CONFLICT (email) DO NOTHING runs twice with the same email. What is cursor.rowcount the second time?",
  "o": [
   "1",
   "0",
   "-1",
   "It raises IntegrityError",
   "2"
  ],
  "a": 1,
  "why": "No row was inserted, so rowcount 0 tells the caller it did not create the row."
 },
 {
  "q": "Which invariant is a single-column unique constraint not enough to protect?",
  "o": [
   "No two users share an email",
   "No request id is processed twice",
   "The total of all balances never goes negative",
   "One row per (user, channel) pair",
   "A retry cannot create a second order"
  ],
  "a": 2,
  "why": "A unique key guards one key. A rule across many rows needs stronger isolation or locks."
 }
]);
