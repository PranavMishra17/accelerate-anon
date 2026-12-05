/* Week 7, Milestone 2. Written by tools/merge_m2.py from private/m2/sessions: edit there and merge again. */

MCQ.add("w7a:0", [
 {
  "q": "You fill in only ReLU on the fresh module 02 notebook, then run tren module test 02. What happens?",
  "o": [
   "It passes, since ReLU's tests are green",
   "It fails in Phase 0 because the other stubs are still unsolved",
   "It fails in Phase 3, the integration phase",
   "It exports ReLU to the trentorch package anyway",
   "It skips Phase 0 and runs only the pytest files"
  ],
  "a": 1,
  "why": "The runner gates on the whole module: Phase 0 reports unsolved stubs before any assertion runs."
 },
 {
  "q": "Why write the expected values of your own test by hand before implementing ReLU?",
  "o": [
   "pytest refuses to collect a test without them",
   "It makes the runner skip Phase 0",
   "It exports the test to the package",
   "They define red, so a failing test tells you something",
   "It speeds up the integration phase"
  ],
  "a": 3,
  "why": "Against a stub the test fails with NotImplementedError; the hand-written expectations are what make a later failure an assertion mismatch with meaning."
 },
 {
  "q": "Which command exports a finished module to the trentorch package?",
  "o": [
   "tren module complete 02",
   "tren module test 02",
   "tren module test 02 -v",
   "tren module test 02 --unit-only",
   "tren module test 02 --no-integration"
  ],
  "a": 0,
  "why": "complete runs the tests, exports and updates progress. test never exports."
 }
]);

MCQ.add("w7a:1", [
 {
  "q": "Two layers with biases and no activation compute (x W1 + b1) W2 + b2. What is that function?",
  "o": [
   "A two-layer net with strictly more capacity than one layer",
   "One linear layer with weight W1 + W2",
   "One affine layer with weight W1 W2 and bias b1 W2 + b2",
   "A piecewise linear function with bends",
   "A function no single layer can express"
  ],
  "a": 2,
  "why": "Matrix multiplication is associative, and the biases fold into one bias term, so the stack is one affine map."
 },
 {
  "q": "A net x (3) -> 4 -> 2 has no biases and no activation. How many free parameters does the function it computes really have?",
  "o": [
   "20, the weights in both layers",
   "14",
   "12",
   "8",
   "6, the entries of one (3,2) matrix"
  ],
  "a": 4,
  "why": "The product W1 W2 is one (3,2) matrix. The 20 weights give no more freedom than those 6."
 },
 {
  "q": "The XOR net uses h = relu([x1+x2, x1+x2-1]) and y = h0 - 2*h1. What is y at input (1,1)?",
  "o": [
   "2",
   "0, since h = (2,1) and y = 2 - 2",
   "1",
   "-2",
   "4"
  ],
  "a": 1,
  "why": "At (1,1): x1+x2 = 2 and x1+x2-1 = 1, both positive, so h = (2,1) and y = 2 - 2 = 0, matching XOR."
 }
]);

MCQ.add("w7a:2", [
 {
  "q": "A gradient passes backward through ten sigmoid layers. What is the most it can be scaled by?",
  "o": [
   "About 9.5e-7, since the sigmoid derivative is at most 0.25",
   "About 0.25, one factor only",
   "About 1e-3",
   "About 0.5",
   "About 1e-10"
  ],
  "a": 0,
  "why": "Each layer multiplies by s(1-s), at most 0.25. Ten layers give 0.25^10, about 9.5e-7."
 },
 {
  "q": "What makes a ReLU unit dead?",
  "o": [
   "Its derivative is undefined at 0",
   "Its output exceeds 1",
   "Its learning rate is too small",
   "Its pre-activation is negative for every input, so its gradient is exactly 0",
   "Its weights are too large and positive"
  ],
  "a": 3,
  "why": "With pre-activation below 0 on all inputs the gradient is 0, so the weights never change and the unit never recovers."
 },
 {
  "q": "sigmoid is 1/(1+np.exp(-x)). What does it return for x = -1000.0 in float64?",
  "o": [
   "nan, with no warning",
   "1.0",
   "0.0, with an overflow RuntimeWarning from exp",
   "It raises an exception",
   "0.5"
  ],
  "a": 2,
  "why": "np.exp(1000) overflows to inf, 1/(1+inf) is 0.0, and numpy warns. The value is right by luck; the warning marks the unstable formula."
 }
]);

MCQ.add("w7a:3", [
 {
  "q": "In softmax you compute m = x.max(axis=1) without keepdims, then x - m. For x of shape (3,3), m is aligned with which axis?",
  "o": [
   "The last axis, so m[j] is subtracted from column j",
   "The first axis, so m[i] is subtracted from row i",
   "Both axes, giving a diagonal subtraction",
   "Neither; it raises an error for any square input",
   "The batch axis, which does not exist here"
  ],
  "a": 0,
  "why": "A (3,) vector broadcasts against the last axis. For a square input that runs silently and gives wrong numbers."
 },
 {
  "q": "The same bug on x of shape (2,3): x - m with m of shape (2,). What happens?",
  "o": [
   "It silently subtracts the row max correctly",
   "It returns nan in every entry",
   "It returns all zeros",
   "A broadcast error, since sizes 3 and 2 do not match",
   "It subtracts m from the first two columns only"
  ],
  "a": 3,
  "why": "Shapes (2,3) and (2,) cannot broadcast. The silent wrong answer happens only when n equals k."
 },
 {
  "q": "Which test catches a wrong axis in softmax where 'rows sum to 1' still passes?",
  "o": [
   "Output entries are all non-negative",
   "Output shape equals input shape",
   "Shift invariance: softmax(x + 5) equals softmax(x)",
   "The dtype is float64",
   "Rows sum to 1 on a uniform row"
  ],
  "a": 2,
  "why": "A wrong shift can still normalise each row, so sums pass. Comparing against a shifted input exposes the changed values."
 }
]);

MCQ.add("w7a:4", [
 {
  "q": "How many parameters does Linear(80, 16) with a bias have?",
  "o": [
   "1,280",
   "1,296",
   "96",
   "1,264",
   "2,592"
  ],
  "a": 1,
  "why": "80*16 weights is 1,280, plus 16 biases gives 1,296."
 },
 {
  "q": "Linear(80,16) receives x of shape (7,32,80). What is the output shape?",
  "o": [
   "(7,32,16)",
   "(7,16)",
   "(32,16)",
   "(224,16)",
   "It raises an error"
  ],
  "a": 0,
  "why": "matmul broadcasts over leading axes, so only the last axis changes from 80 to 16, and the bias (16,) broadcasts across the rest."
 },
 {
  "q": "x ~ N(0,1) of shape (10000,512) goes through Linear(512,512) with weights N(0,1) times sqrt(1/512). What is the output std?",
  "o": [
   "About 22.6",
   "About 0.577",
   "About 1.0",
   "About 0.044",
   "About 0.5"
  ],
  "a": 2,
  "why": "Var(y) = 512 * 1 * (1/512) = 1, so std is 1. Without the scale it would be sqrt(512), about 22.6."
 },
 {
  "q": "PyTorch's default Linear init has weight variance 1/(3 in). After ten stacked layers with no activation, the std of a unit-variance input is about?",
  "o": [
   "1.0",
   "0.58",
   "0.06",
   "0.004",
   "0.00001"
  ],
  "a": 3,
  "why": "Each layer multiplies the std by 0.577. 0.577^10 is about 4.1e-3, that is 3^-5."
 }
]);

MCQ.add("w7a:5", [
 {
  "q": "x = ones(100000), p = 0.5, inverted dropout in training. What are the output values and std?",
  "o": [
   "Values 0 or 1, std 0.5",
   "Values 0 or 2, std 0.5",
   "Values 0 or 1.5, std 1",
   "Values 0 or 2, std 1",
   "Values 0 or 2, std 2"
  ],
  "a": 3,
  "why": "Survivors are scaled by 2, mean 1. E[x^2] = 0.5*4 = 2, variance 2 - 1 = 1, std 1."
 },
 {
  "q": "A colleague drops the 1/(1-p) scaling in training. What goes wrong at eval, with p = 0.5?",
  "o": [
   "Units are 2x larger than the next layer saw in training, so outputs are off",
   "Nothing, eval is unscaled anyway",
   "Every unit becomes 0",
   "The mask is reused across calls",
   "Training stops updating weights"
  ],
  "a": 0,
  "why": "Training activations average (1-p) of the eval size. At eval each unit is 1/(1-p) times larger than during training."
 },
 {
  "q": "Sequential(Linear(4,4), Dropout(0.5)): you call model.forward(x) twice with no flag. Do the outputs match?",
  "o": [
   "Yes, forward defaults to eval",
   "No, training defaults to True and each call draws a fresh mask",
   "Yes, the mask is fixed at construction",
   "No, Linear is random on each call",
   "It raises a TypeError"
  ],
  "a": 1,
  "why": "The default is training=True, so dropout runs with a new mask each call. Validation needs model.forward(x, training=False)."
 }
]);

MCQ.add("w7b:0", [
 {
  "q": "A spam filter flags 90% of spam and 5% of real mail, and 2% of mail is spam. A message is flagged. About how likely is it spam?",
  "o": [
   "95%",
   "18%",
   "90%",
   "27%",
   "2%"
  ],
  "a": 3,
  "why": "Per 10,000 messages: 180 flagged spam against 490 flagged real, so 180/670 is about 27%."
 },
 {
  "q": "A test has 99% sensitivity and a 5% false-positive rate, and the condition affects 1 in 1000. Why is a positive result only about 1.9% likely to be true?",
  "o": [
   "The sensitivity figure is wrong for rare conditions",
   "The 5% false alarms on about 999 healthy people outnumber the 99 true catches per 100,000",
   "The test is biased toward negatives",
   "Probabilities of independent events always multiply down",
   "A positive result is only evidence once it is repeated three times"
  ],
  "a": 1,
  "why": "Of 100,000 people, 99 true positives face 4,995 false positives, so the positive column is mostly healthy people."
 },
 {
  "q": "Same test (s=0.99, f=0.05), but prevalence rises from 0.1% to 0.2%. Roughly what is the posterior after a positive?",
  "o": [
   "1.9%",
   "50%",
   "99%",
   "0.1%",
   "3.8%"
  ],
  "a": 4,
  "why": "Per 100,000 people: 198 true positives against about 4,990 false positives, so 198/5,188 is about 3.8%. While the condition is rare, the posterior roughly doubles with the prior."
 }
]);

MCQ.add("w7b:1", [
 {
  "q": "How does softmax([5,3,1]) compare with softmax([2,0,-2])?",
  "o": [
   "The first is sharper",
   "The second is sharper",
   "They are identical",
   "The first is uniform",
   "They differ by a factor of e^3 in every entry"
  ],
  "a": 2,
  "why": "The second is the first shifted by -3 on every logit, and e^-3 cancels in the ratio."
 },
 {
  "q": "z = [2,1,0] gives [0.665, 0.245, 0.090]. You divide the logits by T = 0.5 before the softmax. What happens to the top probability?",
  "o": [
   "It falls toward 1/3",
   "It stays at 0.665",
   "It rises, to about 0.87",
   "It doubles to 1.33",
   "It becomes negative"
  ],
  "a": 2,
  "why": "z/T = [4,2,0], which gives [0.867, 0.117, 0.016]. Low temperature sharpens toward argmax."
 },
 {
  "q": "What does softmax(z/T) approach as T grows very large?",
  "o": [
   "The argmax one-hot vector",
   "The uniform distribution",
   "The raw logits",
   "A vector of zeros",
   "The largest logit alone, unchanged"
  ],
  "a": 1,
  "why": "All z/T shrink toward 0, so every exponent approaches 1 and the probabilities equalise."
 }
]);

MCQ.add("w7b:2", [
 {
  "q": "Naive softmax is run in float64 on z = [1000, 1001, 1002]. What comes out?",
  "o": [
   "[0.09, 0.245, 0.665]",
   "NaN, from inf divided by inf",
   "Zeros, from underflow",
   "[1, 1, 1]",
   "An exact answer, since float64 is precise enough"
  ],
  "a": 1,
  "why": "e^1000 is above the float64 limit near e^709, so every exp is inf and inf/inf is NaN."
 },
 {
  "q": "What is LSE([0, 0, 0, 0])?",
  "o": [
   "0",
   "0.25",
   "4",
   "log 4, about 1.386",
   "2.772"
  ],
  "a": 3,
  "why": "The sum is 4 terms of e^0 = 1, so the log of 4. It sits at max z + log k, the upper bound."
 },
 {
  "q": "Why subtract the maximum, not the minimum, before exponentiating?",
  "o": [
   "The max makes the largest exponent 0, so nothing overflows and tiny terms underflow harmlessly",
   "The min would change the softmax output",
   "Max is cheaper to compute than min",
   "Subtracting the min makes every term negative",
   "Only the max keeps the result a probability"
  ],
  "a": 0,
  "why": "After subtracting the min, the large entries still have big exponents. The shift itself never changes the result, it only moves where the numbers sit."
 }
]);

MCQ.add("w7b:3", [
 {
  "q": "One linear layer, n_in = 256, w ~ N(0,1), input variance 1. What is the output variance?",
  "o": [
   "1",
   "16",
   "256",
   "65,536",
   "0.0039"
  ],
  "a": 2,
  "why": "Var(y) = n_in Var(w) Var(x) = 256."
 },
 {
  "q": "A ten-layer linear stack has n_in Var(w) = 0.5 in every layer and input variance 1. What is the output std?",
  "o": [
   "1/32",
   "1/2",
   "1/1024",
   "0.5^10 * 10",
   "1"
  ],
  "a": 0,
  "why": "Variance is 0.5^10 = 1/1024, so the std is its square root, 1/32."
 },
 {
  "q": "Every weight in a hidden layer starts at exactly 0. What goes wrong?",
  "o": [
   "The signal explodes",
   "All neurons in the layer compute the same thing and get the same gradient, so symmetry never breaks",
   "The loss becomes NaN",
   "Only the biases learn",
   "Nothing, the optimiser corrects it on the first step"
  ],
  "a": 1,
  "why": "Identical neurons receive identical gradients and stay identical, so the layer acts as one neuron."
 }
]);

MCQ.add("w7b:4", [
 {
  "q": "A 512 -> 128 layer is followed by ReLU. What is the He std?",
  "o": [
   "0.0442",
   "0.0625",
   "0.0312",
   "0.125",
   "0.0039"
  ],
  "a": 1,
  "why": "sqrt(2/512) = sqrt(0.00390625) = 0.0625. The 0.0442 is sqrt(1/512), the version missing the ReLU factor."
 },
 {
  "q": "A 300 -> 100 layer with tanh. What is the Xavier std (Var = 2/(n_in+n_out))?",
  "o": [
   "0.0816",
   "0.0577",
   "0.0707",
   "0.1155",
   "0.0258"
  ],
  "a": 2,
  "why": "2/400 = 0.005, whose square root is 0.0707."
 },
 {
  "q": "Ten identical ReLU layers use Var(w) = 1/n_in. By roughly what factor does the activation variance change?",
  "o": [
   "It stays at 1",
   "It doubles each layer, so about 1000 times larger",
   "It shrinks about 1000-fold",
   "It shrinks by 10",
   "It becomes exactly 0"
  ],
  "a": 2,
  "why": "ReLU halves the second moment, so each layer multiplies by 1/2, and 2^-10 is about 1/1000."
 }
]);

MCQ.add("w7c:0", [
 {
  "q": "A speaker says the same vowel at 100 Hz and then at 200 Hz with the same mouth shape. What happens in the spectrum?",
  "o": [
   "Harmonics move to 200, 400, 600 Hz and the formants stay put",
   "Both the harmonics and the formants double",
   "The formants double and the harmonics stay put",
   "Harmonics and formants both stay where they were",
   "The formants move to 200, 400, 600 Hz and the harmonics stay"
  ],
  "a": 0,
  "why": "F0 is a source property, so harmonics follow it. The tract is unchanged, so the formants do not move.",
  "pair": null
 },
 {
  "q": "Why do the source and filter terms add when you plot the spectrum in dB?",
  "o": [
   "The ear is logarithmic, so the terms add",
   "The vocal folds and tract are physically summed in air",
   "The product of spectra becomes a sum under a logarithm",
   "dB removes the tract term entirely",
   "Lip radiation cancels the source in dB"
  ],
  "a": 2,
  "why": "S = G x H x R, and log of a product is the sum of the logs, which lets each term be studied alone.",
  "pair": null
 },
 {
  "q": "A vocoder takes F0, a spectral envelope and aperiodicity as separate inputs. What does that let you do?",
  "o": [
   "Change the speaker's tract length without touching F0 only",
   "Change pitch while keeping the voice character",
   "Remove the need for a source entirely",
   "Make formants depend on F0",
   "Skip the envelope when F0 is known"
  ],
  "a": 1,
  "why": "Pitch lives on the source input and identity-carrying resonances on the envelope, so one can change without the other.",
  "pair": null
 }
]);

MCQ.add("w7c:1", [
 {
  "q": "A tract of 17.5 cm gives F1 = 500 Hz. What is F1 for 15 cm, under the same tube model?",
  "o": [
   "429 Hz",
   "500 Hz",
   "583 Hz",
   "667 Hz",
   "750 Hz"
  ],
  "a": 2,
  "why": "F1 = c / 4L scales as 1/L, so 500 x 17.5 / 15 = 583 Hz.",
  "pair": null
 },
 {
  "q": "In the quarter-wave model, which change leaves F2 exactly unchanged?",
  "o": [
   "Shortening the tract",
   "Lengthening the tract",
   "Warming the air so c rises",
   "Changing F0 from 150 to 250 Hz",
   "Raising F1 by moving the tongue"
  ],
  "a": 3,
  "why": "F_n depends on c and L only. F0 belongs to the source and does not enter the formula.",
  "pair": null
 },
 {
  "q": "Why does the model give F2 = 3 x F1?",
  "o": [
   "The tube is open at both ends, so resonances are all multiples",
   "The resonances sit at odd multiples (2n - 1) of c / 4L",
   "The lips add a second tube of triple length",
   "F2 is always the third harmonic of F0",
   "The glottis doubles the frequency twice"
  ],
  "a": 1,
  "why": "A closed-open tube supports only odd quarter-wave modes, so n = 2 gives 3 c / 4L, which is 3 F1.",
  "pair": null
 }
]);

MCQ.add("w7c:2", [
 {
  "q": "How many harmonics fall under 4 kHz for F0 = 250 Hz?",
  "o": [
   "4",
   "8",
   "44",
   "16",
   "250"
  ],
  "a": 3,
  "why": "The count is about B / F0 = 4000 / 250 = 16.",
  "pair": null
 },
 {
  "q": "A tilt feature uses only harmonic peak levels, yet it differs for two voices with an identical tract. What is the most likely cause?",
  "o": [
   "The tract changed between recordings",
   "The two F0 values sample different points of the same envelope",
   "Tilt is defined using F0 directly",
   "Lip radiation depends on F0",
   "The harmonics were measured in dB"
  ],
  "a": 1,
  "why": "Harmonics are samples of the envelope every F0 Hz, so a different F0 gives a fit through different dots.",
  "pair": null
 },
 {
  "q": "You hold the envelope slope fixed in synthetic voices, vary only F0, and tilt still rises with F0 (r = +0.918). What do you conclude?",
  "o": [
   "Tilt measures the filter well",
   "The synthesis code is wrong and the test is invalid",
   "The envelope slope changed as a side effect",
   "The feature is partly reading pitch, not the filter",
   "Higher voices always have flatter tracts"
  ],
  "a": 3,
  "why": "Only F0 was varied, so any movement is leakage from the source sampling. The axis is partly measuring pitch.",
  "pair": null
 }
]);

MCQ.add("w7e:0", [
 {
  "q": "A step waits 3 days for a person. Where should the waiting live so a deploy cannot lose it?",
  "o": [
   "In a sleep inside the worker thread",
   "In the worker's memory with a retry on restart",
   "In a row with a state, token and deadline_at",
   "In a message the queue holds unacknowledged",
   "In a cron job that polls the person"
  ],
  "a": 2,
  "why": "Waiting as data in a row survives restarts and holds no worker."
 },
 {
  "q": "The approval callback and the timeout scanner both run at the deadline. Both use UPDATE ... WHERE state='WAITING'. What happens?",
  "o": [
   "Both succeed and the job runs twice",
   "Exactly one changes a row and the other is a no-op",
   "Both fail and the job is stuck",
   "The later one overwrites the earlier one",
   "The database deadlocks every time"
  ],
  "a": 1,
  "why": "The conditional update on state means only the first writer sees WAITING, so one wins."
 },
 {
  "q": "A callback arrives twice with the same token after the job SUCCEEDED. Which design makes the second harmless?",
  "o": [
   "Delete the token after the timer fires",
   "Check the token in application memory",
   "Return an error and retry the first",
   "A conditional update that needs state='WAITING' and matches zero rows",
   "Lock the whole table for each callback"
  ],
  "a": 3,
  "why": "The second update finds state SUCCEEDED, matches zero rows and changes nothing."
 }
]);

MCQ.add("w7e:1", [
 {
  "q": "A worker dies mid-step holding a 30 s lease. What detects it?",
  "o": [
   "The worker sends a goodbye message first",
   "A reaper finding lease_until in the past",
   "The client polling the job state",
   "The database noticing the connection closed",
   "The run's total timeout only"
  ],
  "a": 1,
  "why": "The lease lapses when heartbeats stop, and the reaper returns the job to READY."
 },
 {
  "q": "W1 stalls past its lease, W2 takes over and finishes. Why does W1's late completion not release children twice?",
  "o": [
   "Heartbeats make stalls impossible",
   "The reaper kills W1 at once",
   "Children check for duplicates on their own",
   "Its attempt_no no longer matches, so the conditional update hits zero rows",
   "W1 is blocked by a global lock"
  ],
  "a": 3,
  "why": "Fencing: the completion needs the current attempt_no, so the stale writer is rejected before the decrement."
 },
 {
  "q": "Replay of workflow code diverges from its history. Which line in the code most likely caused it?",
  "o": [
   "Calling an activity with a timeout",
   "Using the current wall clock time to decide a branch",
   "Reading an argument passed in at start",
   "Awaiting a timer",
   "Returning a value at the end"
  ],
  "a": 1,
  "why": "Wall clock time differs on replay, so the branch changes and recorded events no longer match."
 },
 {
  "q": "When is event sourcing plus replay worth its cost over rows plus leases?",
  "o": [
   "Whenever the DAG has more than 5 nodes",
   "When throughput is the only concern",
   "When there is a single worker",
   "When storage is expensive",
   "When control flow is arbitrary code with loops and branches"
  ],
  "a": 4,
  "why": "A fixed DAG fits rows. Code with loops and branches needs its decisions recorded so it can resume."
 }
]);

MCQ.add("w7e:2", [
 {
  "q": "Why is the shard key run_id and not job_id?",
  "o": [
   "It is shorter to hash",
   "Job ids are not unique",
   "A completion and its Kahn decrement stay in one local transaction",
   "Hashing jobs is slower",
   "Workers only know the run id"
  ],
  "a": 2,
  "why": "All jobs of a run on one shard keeps the completion transaction local, with no 2PC."
 },
 {
  "q": "One run has 200,000 parallel jobs and saturates its shard. What is the fix?",
  "o": [
   "Hash its jobs across all shards",
   "Model it as child runs that hash to different shards",
   "Add a global lock to slow it down",
   "Double the shard count",
   "Move the run to the queue"
  ],
  "a": 1,
  "why": "Child runs shrink the unit so each stays whole on its shard and cross-shard coordination is K events."
 },
 {
  "q": "Why does Temporal fix the shard count when the cluster is created?",
  "o": [
   "It cannot hash otherwise",
   "Fewer shards are always faster",
   "Changing N remaps runs, so you move whole shards between nodes instead",
   "Shards cannot hold more than one run",
   "Workers need a constant count"
  ],
  "a": 2,
  "why": "hash mod N changes with N, so a large fixed N lets you rebalance by moving shards, not runs."
 },
 {
  "q": "10M runs a day, 10 jobs each. About how many completions per second?",
  "o": [
   "About 12",
   "About 115",
   "About 1,150",
   "About 11,500",
   "About 115,000"
  ],
  "a": 2,
  "why": "10M / 86,400 is about 115 runs/s, and 10 jobs each gives about 1,150 completions/s."
 }
]);
