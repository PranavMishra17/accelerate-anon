/* Week 6, Milestone 2. Written by tools/merge_m2.py from private/m2/sessions: edit there and merge again. */

MCQ.add("w6a:0", [
 {
  "q": "A test run fails with ImportError on trentorch.core.tensor before any assertion runs. What does that tell you?",
  "o": [
   "Your matmul has a shape bug",
   "The export step has not run or failed, so the package does not exist yet",
   "The test file has a wrong expected value",
   "float32 casting is broken in the constructor",
   "NumPy is the wrong version"
  ],
  "a": 1,
  "why": "The tests import the exported package, not your notebook. An ImportError is an export problem, separate from any logic failure."
 },
 {
  "q": "The copy-semantics test fails with a stub using np.asarray(data, dtype=np.float32). Which change makes it pass?",
  "o": [
   "Switch to np.array(data, dtype=np.float32) so the buffer is copied",
   "Switch the dtype to float64",
   "Call .T on the input first",
   "Store the shape before the data",
   "Wrap the call in np.ascontiguousarray"
  ],
  "a": 0,
  "why": "asarray returns the same buffer when the dtype already matches, so mutating the input changes the tensor. np.array copies by default."
 },
 {
  "q": "Why does the real test build its input with dtype=np.float32 rather than plain integers?",
  "o": [
   "Integers cannot be stored in a Tensor",
   "float32 is faster to compare",
   "With integers, asarray converts and allocates a new array, which would hide the missing copy",
   "pytest only accepts float inputs",
   "It makes the test run on Windows"
  ],
  "a": 2,
  "why": "An int to float32 conversion allocates a new buffer, so a stub without a copy would pass by accident. A float32 input removes that cover."
 }
]);

MCQ.add("w6a:1", [
 {
  "q": "What is the byte size of a float32 tensor of shape (32, 128, 768)?",
  "o": [
   "3,145,728",
   "6,291,456",
   "25,165,824",
   "37,748,736",
   "12,582,912"
  ],
  "a": 4,
  "why": "numel is 32 x 128 x 768 = 3,145,728 and each float32 takes 4 bytes, so 12,582,912 bytes."
 },
 {
  "q": "You wrap a float64 array of shape (32, 128, 768) in a Tensor and keep the original alive. How much memory do the two hold together?",
  "o": [
   "12 MiB, since the Tensor points at the input",
   "36 MiB: 24 MiB for the input plus a new 12 MiB float32 copy",
   "24 MiB, the input only",
   "48 MiB, two float64 copies",
   "18 MiB, the average of the two"
  ],
  "a": 1,
  "why": "The constructor casts into a fresh float32 buffer of 12 MiB while the caller still holds 24 MiB of float64."
 },
 {
  "q": "On a machine where np.array([1, 2, 3]) gives an integer array, what does the constructor's float32 cast guarantee?",
  "o": [
   "Every tensor op later works in one dtype",
   "The tensor shares memory with the input",
   "Integer inputs are rejected",
   "The shape is flattened",
   "Indexing becomes faster"
  ],
  "a": 0,
  "why": "The cast fixes dtype at the one place data enters, so no later op meets a mix of int and float."
 }
]);

MCQ.add("w6a:2", [
 {
  "q": "With t = Tensor([[1, 2], [3, 4]]), what is (3 - t).data when __rsub__ is correct?",
  "o": [
   "[[-2, -1], [0, 1]]",
   "[[3, 2], [1, 0]]",
   "[[2, 1], [0, -1]]",
   "[[4, 5], [6, 7]]",
   "[[-3, -6], [-9, -12]]"
  ],
  "a": 2,
  "why": "3 - t computes 3 minus each element: 2, 1, 0, -1. The option [[-2,-1],[0,1]] is what the wrong version, t - 3, gives."
 },
 {
  "q": "A (1, 3) boolean mask is used to assign into a (3, 3) score matrix with result[mask] = value. What happens?",
  "o": [
   "The mask is stretched automatically and the first row is filled",
   "Only the first row is filled, silently",
   "Every row is filled",
   "IndexError, because boolean indexing needs the mask to match the data's shape exactly",
   "A float64 tensor is returned"
  ],
  "a": 3,
  "why": "Boolean assignment does not broadcast the mask. np.broadcast_to(mask, data.shape) stretches it first."
 },
 {
  "q": "Why does __rsub__ need care while __radd__ can call the forward version?",
  "o": [
   "Subtraction is slower in NumPy",
   "Addition ignores dtype",
   "Subtraction cannot broadcast",
   "Subtraction is not commutative, so a - b and b - a differ",
   "Python skips __radd__ entirely"
  ],
  "a": 3,
  "why": "Swapping operands is harmless for addition and multiplication but flips the sign for subtraction and the result for division."
 }
]);

MCQ.add("w6a:3", [
 {
  "q": "Which exception does Tensor of shape (2,3) @ Tensor of shape (2,3) raise from your validator, and what does it name?",
  "o": [
   "TypeError, because both are Tensors",
   "ValueError, naming inner dimensions 3 and 2",
   "No error, the result is (2,2)",
   "IndexError at the output buffer",
   "AxisError from NumPy"
  ],
  "a": 1,
  "why": "The last dim of the left (3) must equal the second-last of the right (2); they differ, so the validator raises ValueError with those numbers."
 },
 {
  "q": "What is the result shape of a (8, 32, 80) tensor @ a (80, 16) tensor?",
  "o": [
   "(8, 80, 16)",
   "(8, 32, 80)",
   "(32, 16)",
   "(8, 32, 16)",
   "(80, 16)"
  ],
  "a": 3,
  "why": "The inner 80 cancels, the batch axis 8 and the row axis 32 stay, and the 2-D weight is shared across the batch."
 },
 {
  "q": "(2,3) @ (4,) passes your validator as written. Why, and who reports the error?",
  "o": [
   "The check only runs when both operands are at least 2-D, so np.matmul raises a gufunc message",
   "The validator compares sizes, and 3 and 4 are close enough",
   "1-D arrays are always valid operands",
   "The error is swallowed and the result is zeros",
   "pytest converts it to a warning"
  ],
  "a": 0,
  "why": "With a 1-D operand the inner-dimension comparison is skipped, so the failure comes from np.matmul with a message that names no TrenTorch shapes."
 }
]);

MCQ.add("w6a:4", [
 {
  "q": "For x = np.arange(6, dtype=np.float32).reshape(2, 3), what are x.strides and x.T.strides?",
  "o": [
   "(12, 4) and (12, 4)",
   "(4, 12) and (12, 4)",
   "(12, 4) and (4, 12)",
   "(24, 4) and (4, 24)",
   "(6, 3) and (3, 6)"
  ],
  "a": 2,
  "why": "Each row holds 3 x 4 = 12 bytes, so C order steps (12, 4). Transpose swaps the strides without moving data."
 },
 {
  "q": "You run x.T[0, 0] = 9. What happens to x?",
  "o": [
   "x[0, 0] becomes 9, because x.T is a view on the same buffer",
   "x is unchanged, because transpose copies",
   "x becomes all 9",
   "NumPy raises a read-only error",
   "x[0, 0] becomes 9 only after a reshape"
  ],
  "a": 0,
  "why": "Transpose only swaps strides, so both names read the same bytes. A write through one is visible in the other."
 },
 {
  "q": "Why can x.T.reshape(6) not be a view, giving [0, 3, 1, 4, 2, 5]?",
  "o": [
   "Reshape always copies",
   "Six elements are too few for a view",
   "The dtype changes during reshape",
   "No single stride walks the buffer in that order, so NumPy copies",
   "The result is C-contiguous already"
  ],
  "a": 3,
  "why": "A view needs one stride per axis to reproduce the order. The transposed order jumps by 3 and then back, so a copy is needed."
 }
]);

MCQ.add("w6a:5", [
 {
  "q": "For t = Tensor([[1, 2], [3, 4]]), what are t.sum().shape and t.mean(axis=0, keepdims=True).shape?",
  "o": [
   "(1,) and (2,)",
   "() and (2,)",
   "(1, 1) and (1, 2)",
   "() and (1, 2)",
   "(4,) and (1, 2)"
  ],
  "a": 3,
  "why": "axis=None collapses everything to a 0-D result with shape (). Reducing axis 0 with keepdims leaves a length-1 axis, so (1, 2)."
 },
 {
  "q": "What does t.sum(axis=2) do on a 2-D tensor, with no extra code from you?",
  "o": [
   "Returns the sum of all elements",
   "Raises NumPy's AxisError, a subclass of ValueError and IndexError",
   "Returns a tensor of zeros",
   "Wraps around to axis 0",
   "Returns the tensor unchanged"
  ],
  "a": 1,
  "why": "The wrapper passes axis straight through, so an out-of-range axis fails inside NumPy with AxisError."
 }
]);

MCQ.add("w6b:0", [
 {
  "q": "A has shape (2,3) and B has shape (3,5). What happens with AB and BA?",
  "o": [
   "AB is (2,5); BA does not exist",
   "AB is (3,3); BA is (2,2)",
   "Both are (2,5)",
   "AB does not exist; BA is (5,2)",
   "AB is (2,5); BA is (5,2)"
  ],
  "a": 0,
  "why": "Inner sizes 3 and 3 match so AB is (2,5). For BA the inner sizes are 5 and 2, which differ, so it does not exist."
 },
 {
  "q": "A is (4,3) and B is (3,6). Roughly how many FLOPs does AB cost?",
  "o": [
   "72",
   "144",
   "24",
   "18",
   "432"
  ],
  "a": 1,
  "why": "The cost is about 2mnp = 2*4*3*6 = 144; each of the 24 outputs takes 3 multiplies and 2 adds, about 6 operations."
 },
 {
  "q": "A friend swaps two layers' weight matrices and says the network cannot change. Which fact refutes this?",
  "o": [
   "Matrix multiplication is associative",
   "The bias is added after the product",
   "Matrix multiplication is not commutative",
   "Inner sizes must match",
   "Dot products are symmetric"
  ],
  "a": 2,
  "why": "AB != BA in general, and the swapped product may not even exist, so layer order is part of the function."
 }
]);

MCQ.add("w6b:1", [
 {
  "q": "What is the shape of a + b for a of shape (4,1,3) and b of shape (5,1)?",
  "o": [
   "(4,1,3)",
   "It raises an error",
   "(5,1,3)",
   "(4,5,3)",
   "(4,5,1)"
  ],
  "a": 3,
  "why": "Right-align: 3 vs 1 gives 3, 1 vs 5 gives 5, and 4 stays. The result is (4,5,3)."
 },
 {
  "q": "X has shape (5,3) and v has shape (5,). Why does X + v fail?",
  "o": [
   "v has fewer dimensions than X",
   "v must be a float array",
   "Broadcasting only works on square arrays",
   "5 is compared against 3 and neither is 1",
   "v needs a leading axis of size 5"
  ],
  "a": 3,
  "why": "Right-aligned, v's 5 lines up with X's last size 3. They differ and neither is 1, so it is an error."
 },
 {
  "q": "Why is adding an (n,1) array to a (1,n) array a memory risk for large n?",
  "o": [
   "Both inputs are copied n times first",
   "The stride becomes negative",
   "It forces a float64 conversion",
   "Broadcasting runs in a Python loop",
   "The result is a full n by n array"
  ],
  "a": 4,
  "why": "No input is copied, but the output is built in full, and n by n grows fast."
 },
 {
  "q": "a has shape (3,1) and b has shape (3,4). Which call fails?",
  "o": [
   "a + b",
   "b + a",
   "b.add_(a)",
   "a.add_(b)",
   "np.add(a, b)"
  ],
  "a": 3,
  "why": "In-place on a cannot grow a from (3,1) to (3,4). The other calls build a new (3,4) array, and b.add_(a) keeps b's shape."
 }
]);

MCQ.add("w6b:2", [
 {
  "q": "A layer maps 100 features to 50. How many parameters, with a bias per output?",
  "o": [
   "5,000",
   "5,050",
   "150",
   "100,050",
   "5,100"
  ],
  "a": 1,
  "why": "Weights 100*50 = 5,000 plus 50 biases gives 5,050."
 },
 {
  "q": "What shape is nn.Linear(20,5).weight?",
  "o": [
   "(20,5)",
   "(5,)",
   "(1,100)",
   "(20,)",
   "(5,20)"
  ],
  "a": 4,
  "why": "PyTorch stores (d_out,d_in) and computes x @ weight.T + bias, so (5,20)."
 },
 {
  "q": "Changing the batch size from 64 to 128 on one linear layer changes what?",
  "o": [
   "The parameter count doubles",
   "The FLOPs double but the parameters stay",
   "The weight shape gains a row per example",
   "The bias grows to 128 entries",
   "Nothing changes, not even the FLOPs"
  ],
  "a": 1,
  "why": "FLOPs scale as 2*n*d_in*d_out so they double; the parameters never depend on n."
 },
 {
  "q": "Why does a linear layer without a bias fail on a task whose target is 3 at input 0?",
  "o": [
   "Its output is forced to be 0 at zero input",
   "The weights cannot be negative",
   "Broadcasting breaks at zero",
   "The matmul shapes no longer match",
   "The gradient vanishes at every input"
  ],
  "a": 0,
  "why": "Y = XW is 0 when X = 0, whatever W is. The bias is the constant that moves that point."
 }
]);

MCQ.add("w6b:3", [
 {
  "q": "W1 is (10,64), W2 is (64,64) and W3 is (64,3), with no nonlinearity. What single matrix does X(W1W2W3) use, and how many weights?",
  "o": [
   "(10,3) with 30 weights",
   "(64,64) with 4,096 weights",
   "(10,64) with 640 weights",
   "(10,3) with 4,992 weights",
   "It cannot be merged"
  ],
  "a": 0,
  "why": "Inner sizes cancel, leaving (10,3), which has 30 weights. The three layers hold 640 + 4,096 + 192 = 4,928, yet express the same function class."
 },
 {
  "q": "Why does inserting relu between two linear layers stop the collapse?",
  "o": [
   "It makes the weights larger",
   "It adds a bias to every row",
   "It makes the product non-associative",
   "It is not linear, so no single matrix equals the whole map",
   "It changes the batch size"
  ],
  "a": 3,
  "why": "relu(XW1)W2 cannot be written as X times one matrix, because relu depends on the sign of each entry."
 },
 {
  "q": "For (xW1 + b1)W2 + b2, what is the single equivalent bias after merging?",
  "o": [
   "b1 + b2",
   "b1W2 + b2",
   "W1b1 + b2",
   "b2W1 + b1",
   "b1W2W1 + b2"
  ],
  "a": 1,
  "why": "Distributing W2 gives xW1W2 + b1W2 + b2, so the merged bias is b1W2 + b2."
 }
]);

MCQ.add("w6b:4", [
 {
  "q": "X has shape (4,4) and you write X / X.sum(axis=1). What does it do?",
  "o": [
   "Divides each row by its own sum",
   "Raises a shape error",
   "Divides each column by its own sum",
   "Divides column j by the sum of row j",
   "Divides every entry by the grand total"
  ],
  "a": 3,
  "why": "The (4,) sums align with the last axis, so column j is divided by the sum of row j. No error because it is square."
 },
 {
  "q": "X has shape (n,d). What is the shape of X.sum(0) and of X.sum(1, keepdims=True)?",
  "o": [
   "(n,) and (d,1)",
   "(d,) and (n,1)",
   "(d,) and (n,)",
   "(n,1) and (d,)",
   "(1,d) and (n,)"
  ],
  "a": 1,
  "why": "sum(0) removes axis 0, leaving (d,). sum(1, keepdims=True) keeps axis 1 as size 1, giving (n,1)."
 },
 {
  "q": "Why subtract z.max(1, keepdims=True) before exp in a batch softmax?",
  "o": [
   "It changes the probabilities to sum to 1",
   "It makes the output sorted",
   "It avoids overflow without changing the result",
   "It lowers the number of FLOPs",
   "It removes the need for a denominator"
  ],
  "a": 2,
  "why": "Subtracting a per-row constant cancels in the ratio, so the answer is the same while exp never sees a huge value."
 },
 {
  "q": "After row-normalising P, what quick check catches the silent wrong-axis bug?",
  "o": [
   "Check P.shape is unchanged",
   "Check P.sum(axis=1) is all ones",
   "Check the largest entry is below 1",
   "Check no entry is negative",
   "Check P.mean() is 0.5"
  ],
  "a": 1,
  "why": "Rows must sum to 1. The wrong divisor leaves the shape intact, so only the row sums reveal it."
 }
]);

MCQ.add("w6c:0", [
 {
  "q": "A table has V = 5 tokens and d = 2. A batch holds only token 3. After one gradient step, which rows of E changed?",
  "o": [
   "All five rows, by the same amount",
   "Only row 3",
   "Row 3 and its neighbours 2 and 4",
   "None, because a lookup has no gradient",
   "Only the row with the largest values"
  ],
  "a": 1,
  "why": "The lookup is x E with x one-hot at 3, so dL/dE is an outer product that is zero outside row 3."
 },
 {
  "q": "Why do the rows for two words that appear in similar contexts end up close together?",
  "o": [
   "Someone sorts the table by meaning before training",
   "Both words share the same one-hot vector",
   "The loss compares row norms directly",
   "They get similar gradient pulls many times, so the rows drift the same way",
   "Softmax copies one row into the other"
  ],
  "a": 3,
  "why": "Similar contexts give near-identical pulls on each occurrence, so the rows move together. Nobody places them."
 },
 {
  "q": "A colleague says an embedding table cannot learn because a lookup is not differentiable. What is the flaw?",
  "o": [
   "Written as x E with x one-hot, the lookup is linear in E, so its derivative is x^T times the upstream gradient",
   "Lookups are differentiable only when d is larger than V",
   "The table is learned by counting co-occurrences, not by gradients",
   "Gradients exist but are always zero for the chosen row",
   "The flaw is that d must equal V"
  ],
  "a": 0,
  "why": "The one-hot form is a matrix product, and frameworks implement the same result as a row gather."
 }
]);

MCQ.add("w6c:1", [
 {
  "q": "Values are v1 = (1, 0) and v2 = (0, 1) and a query scores them (2, 0). What is the attention output?",
  "o": [
   "(1, 0)",
   "(0.5, 0.5)",
   "(0.881, 0.119)",
   "(0.119, 0.881)",
   "(0.732, 0.268)"
  ],
  "a": 2,
  "why": "Weights are e^2/(e^2+1) = 0.881 and 0.119, so the output is 0.881 v1 + 0.119 v2."
 },
 {
  "q": "Both scores in that example are raised by 5, giving (7, 5). What happens to the output?",
  "o": [
   "It becomes one-hot on v1",
   "It doubles in size",
   "The two weights swap",
   "The weights grow by a factor of 5",
   "It is unchanged, because softmax depends only on score differences"
  ],
  "a": 4,
  "why": "e^(s+5) divides out of numerator and denominator, so a shift of all scores changes nothing."
 },
 {
  "q": "Why does attention keep separate projections W^K and W^V instead of tying keys to values?",
  "o": [
   "Tying them would make the score matrix n x n",
   "What makes a token easy to match can differ from the content it should return",
   "Separate matrices make softmax sum to 1",
   "Keys must be smaller than values for the dot product to work",
   "It halves the parameter count"
  ],
  "a": 1,
  "why": "A token can be easy to find (key) while carrying different content to return (value). Tying forces one vector to do both jobs."
 }
]);

MCQ.add("w6c:2", [
 {
  "q": "Entries of q and k are independent with mean 0 and variance 1 and d_k = 64. What is the standard deviation of q . k?",
  "o": [
   "1",
   "64",
   "0.125",
   "8",
   "4"
  ],
  "a": 3,
  "why": "q . k sums 64 terms of variance 1, so the variance is 64 and the standard deviation is 8."
 },
 {
  "q": "Why divide the scores by the square root of d_k and not by d_k?",
  "o": [
   "Dividing by d_k gives variance 1/d_k, which flattens attention; the square root gives variance 1",
   "The square root is cheaper to compute",
   "Dividing by d_k makes softmax overflow",
   "d_k is not known at initialisation",
   "The square root keeps the scores positive"
  ],
  "a": 0,
  "why": "Dividing by c divides the variance by c^2. c = sqrt(d_k) gives exactly 1, while c = d_k over-shrinks it."
 },
 {
  "q": "Unscaled scores (0, 8) give the second position weight 0.99966. Why does this hurt training?",
  "o": [
   "The output no longer sums to 1",
   "The score matrix becomes singular",
   "The slope a(1 - a) is about 3e-4, so almost no gradient reaches W^Q and W^K",
   "Softmax then ignores the values",
   "The first position receives all the gradient instead"
  ],
  "a": 2,
  "why": "Backprop multiplies by terms like a(1 - a). A saturated softmax passes almost nothing back, so the model stays stuck."
 }
]);

MCQ.add("w6d:0", [
 {
  "q": "A table has id INTEGER PRIMARY KEY and email TEXT UNIQUE. Row 1 holds a@x.com. You insert id 2 with email a@x.com. What happens?",
  "o": [
   "It succeeds and replaces row 1",
   "It fails: UNIQUE constraint failed on users.email",
   "It fails: UNIQUE constraint failed on users.id",
   "It fails on a NOT NULL check",
   "It succeeds and is silently ignored"
  ],
  "a": 1,
  "why": "The new id is free, but the email is already taken, so the email uniqueness rule fires."
 },
 {
  "q": "In SQLite, t(a TEXT, b INT, PRIMARY KEY(a,b)) has no NOT NULL. You insert (NULL, 1) twice. What results?",
  "o": [
   "The second insert fails as a duplicate key",
   "Both inserts fail because a key is never NULL",
   "Both inserts succeed, since NULLs count as distinct",
   "Both succeed and merge into one row",
   "The second overwrites the first"
  ],
  "a": 2,
  "why": "SQLite allows NULL in non-integer keys, and NULLs never compare equal, so no duplicate is found."
 },
 {
  "q": "Why should a foreign key point at a surrogate id instead of an email?",
  "o": [
   "Text columns cannot be unique",
   "An integer join is always faster than any text join",
   "Foreign keys only accept integer types",
   "The email can change, and then every pointer to it needs rewriting",
   "An email is not allowed as a key"
  ],
  "a": 3,
  "why": "A surrogate never changes, so the references stay valid when the real-world value does change."
 }
]);

MCQ.add("w6d:1", [
 {
  "q": "ws is empty. On a fresh SQLite connection you run insert into ch(id, ws_id) values(1, 99), where ws_id references ws(id). What happens?",
  "o": [
   "It fails with FOREIGN KEY constraint failed",
   "It creates workspace 99 first",
   "It fails because ws is empty",
   "It succeeds only if committed",
   "It succeeds and the row dangles"
  ],
  "a": 4,
  "why": "SQLite has foreign keys off until PRAGMA foreign_keys=ON, so the dangling row is accepted."
 },
 {
  "q": "One workspace has many channels. Where does the pointer live?",
  "o": [
   "On channels, as ws_id",
   "On workspaces, as a list of channel ids",
   "In a third join table",
   "On both, kept in sync",
   "Nowhere; the database infers it"
  ],
  "a": 0,
  "why": "The many side holds the pointer, so each channel row names exactly one workspace."
 },
 {
  "q": "channels.ws_id has no index. Which is cheap, finding channel 5's workspace or finding workspace 2's channels?",
  "o": [
   "Both are O(1)",
   "The workspace of channel 5 is a key lookup; the channels of workspace 2 need a scan or an index",
   "The channels of workspace 2 are O(1); the workspace needs a scan",
   "Both need a full scan",
   "Both are O(log n) with no index"
  ],
  "a": 1,
  "why": "A child reaches its parent by primary key. The reverse direction is the reason reverse indexes exist."
 }
]);

MCQ.add("w6d:2", [
 {
  "q": "channel_members has PRIMARY KEY(channel_id, user_id). Which query does the key's own index serve well?",
  "o": [
   "Channels of user 1",
   "Count of all rows only",
   "Members of channel 10",
   "Both directions equally",
   "Neither direction"
  ],
  "a": 2,
  "why": "A composite index serves its leading column, channel_id, so user_id lookups usually need a second index."
 },
 {
  "q": "You want the date each person joined a channel. Which table gets joined_at?",
  "o": [
   "users, one date per person",
   "channels, one date per channel",
   "a new table per user",
   "channel_members, since it describes the pair",
   "both users and channels"
  ],
  "a": 3,
  "why": "The date belongs to the relationship, so it sits on the row that represents the pair."
 },
 {
  "q": "200 channels have 40 members on average. How many rows does channel_members hold?",
  "o": [
   "240",
   "200",
   "40",
   "800",
   "8,000"
  ],
  "a": 4,
  "why": "One row per membership, so 200 times 40 is 8,000, which is why this is usually the biggest table."
 }
]);

MCQ.add("w6d:3", [
 {
  "q": "m(id, user_id, user_name, txt) has three rows for user 7, all named Ann. Row 1 alone is updated to Anna. What does select user_name, count(*) from m where user_id=7 group by user_name return?",
  "o": [
   "Ann with 2 and Anna with 1",
   "Anna with 3",
   "Ann with 3",
   "An error, user 7 has two names",
   "Anna with 1 only"
  ],
  "a": 0,
  "why": "The other two rows keep the old copy, so one user now has two names."
 },
 {
  "q": "In that table the key is id and user_name depends on user_id. Which normal form does this break?",
  "o": [
   "1NF",
   "2NF",
   "3NF",
   "None, it is fine",
   "4NF"
  ],
  "a": 2,
  "why": "A non-key column depends on another non-key column, a transitive dependency, which 3NF forbids."
 },
 {
  "q": "A column members='1,2,3' stores a list of user ids. Which rule does it break first?",
  "o": [
   "3NF",
   "2NF",
   "None; a list is fine for reads",
   "1NF",
   "BCNF"
  ],
  "a": 3,
  "why": "1NF wants one value per cell, and the list is a join table waiting to happen."
 }
]);

MCQ.add("w6e:0", [
 {
  "q": "A customer publishes a new version of a definition while run 17 is mid-flight. What should run 17 do?",
  "o": [
   "Switch to the new version at the next step",
   "Keep executing the version it pinned at start",
   "Restart from the first step on the new version",
   "Pause until an operator picks a version",
   "Run each remaining step on whichever version is newest"
  ],
  "a": 1,
  "why": "A published version is immutable and each run pins the one it started on, so edits never change in-flight runs."
 },
 {
  "q": "Two runs are started for workflow_id order-123 at the same instant, and each computes run_number as max()+1 outside a transaction. What goes wrong?",
  "o": [
   "Both may get the same number, unless a unique constraint rejects one",
   "Both get different numbers, always",
   "The second run is silently dropped",
   "The numbers skip but never repeat",
   "The workflow_id is overwritten"
  ],
  "a": 0,
  "why": "Both read the same max, so both compute the same number. Assigning it inside the insert transaction under a unique (workflow_id, run_number) makes one retry."
 },
 {
  "q": "Step B fails on its first try, and its retry policy allows three tries. What is the run's state after that first failure?",
  "o": [
   "FAILED, because a step failed",
   "FAILED, but marked retryable",
   "Not failed yet: the attempt failed and the job is waiting to retry",
   "SUCCEEDED, because the run already started",
   "Undefined until the third attempt finishes"
  ],
  "a": 2,
  "why": "A state change belongs to one level. An attempt failing does not fail the run until the retries are spent."
 }
]);

MCQ.add("w6e:1", [
 {
  "q": "A diamond A -> B, A -> C, B -> D, C -> D starts with pending_deps A=0, B=1, C=1, D=2. After A and B complete, what are the READY jobs?",
  "o": [
   "Only D",
   "Only C",
   "B and C",
   "C and D",
   "None"
  ],
  "a": 1,
  "why": "A completing took B and C to 0, so both were READY. B then completes and takes D from 2 to 1. D still waits for C, so only C is READY."
 },
 {
  "q": "A full Kahn pass over a definition with 6 steps consumes only 4 nodes. What does that tell you?",
  "o": [
   "Two steps have no dependencies and were skipped",
   "The graph is valid but has two disconnected parts",
   "Two steps are duplicates of each other",
   "The graph has a cycle, so reject the definition",
   "The queue overflowed"
  ],
  "a": 3,
  "why": "Nodes on a cycle never reach in-degree zero, so they are never taken. Consuming fewer than N nodes proves a cycle."
 },
 {
  "q": "The completion callback for job B is delivered twice. The decrement on D is unconditional. What breaks?",
  "o": [
   "D is released early, before C finished",
   "D is released late by one retry",
   "Nothing, since decrements are idempotent",
   "B is marked FAILED",
   "D's state flips to RUNNING twice"
  ],
  "a": 0,
  "why": "The second callback decrements D again, taking it from 1 to 0 while C is still running. Guard the SUCCEEDED update with state = 'RUNNING' and skip when no row changed."
 },
 {
  "q": "Why must the child decrement share a transaction with marking the parent SUCCEEDED?",
  "o": [
   "It makes the query faster",
   "The database requires it for foreign keys",
   "It avoids a cycle in the graph",
   "It lets workers run in parallel",
   "A split commit can leave a child that never releases or one that releases twice"
  ],
  "a": 4,
  "why": "If only one half commits, the counter and the state disagree. Moving them together keeps pending_deps equal to the number of unfinished parents."
 }
]);

MCQ.add("w6e:2", [
 {
  "q": "A service commits the job as READY and then crashes before publishing. With no outbox, what is the result?",
  "o": [
   "A duplicate message",
   "A message for a state that never happened",
   "Work that is READY with no message, so it is never picked up",
   "A rolled-back transaction",
   "A message published twice"
  ],
  "a": 2,
  "why": "The commit survived but the publish did not, so the state says READY and no worker is ever told."
 },
 {
  "q": "The relay publishes an outbox row, then crashes before marking it sent. Which guarantee does the pipeline now have?",
  "o": [
   "At-least-once, so the consumer must tolerate a repeat",
   "At-most-once, since the crash lost the mark",
   "Exactly-once delivery",
   "No guarantee until a human replays it",
   "Ordered delivery of every message"
  ],
  "a": 0,
  "why": "The row is still unsent, so the relay publishes it again on restart. Messages are never lost but may repeat."
 },
 {
  "q": "Which key do you send to a payment API so that retries of the same job do not charge twice?",
  "o": [
   "A fresh random id per attempt",
   "job_id and attempt_no together",
   "The worker's hostname",
   "A key built from job_id alone",
   "The current timestamp"
  ],
  "a": 3,
  "why": "Keying on attempt_no makes every retry look like a new request. A key from job_id alone lets the API recognise the repeat."
 },
 {
  "q": "A duplicate message reaches a worker, and the handler runs UPDATE jobs SET state = 'RUNNING' WHERE id = :j AND state = 'READY'. What should it do when zero rows are affected?",
  "o": [
   "Retry the update in a loop",
   "Ack the message and skip the work, since it was already claimed",
   "Raise an error and page someone",
   "Run the side effect anyway",
   "Move the job back to READY"
  ],
  "a": 1,
  "why": "Zero rows means another delivery already claimed the job. Acking and skipping is what turns at-least-once delivery into an exactly-once effect."
 }
]);

MCQ.add("wc40:0", [
 {
  "q": "A Python teammate says Python is portable too. What does Java ship that makes its portability different?",
  "o": [
   "Source files plus an interpreter on each machine",
   "Compiled bytecode in .class files that any JVM runs",
   "Machine code built for each CPU in advance",
   "A Docker image holding the whole operating system",
   "A type-hint file checked at run time"
  ],
  "a": 1,
  "why": "Java ships compiled bytecode that any JVM runs identically. Python ships source and each machine compiles it again."
 },
 {
  "q": "You write int count = \"three\"; in Java and count: int = 'three' in Python. What happens?",
  "o": [
   "Both run and fail later",
   "Python rejects it at start-up and Java runs it",
   "Both are rejected by the compiler",
   "Java fails at compile time and Python runs it unless a checker is used",
   "Java converts the string to 0 and continues"
  ],
  "a": 3,
  "why": "javac checks declared types before anything runs. Python type hints are not enforced at run time."
 },
 {
  "q": "Why does a company with thousands of services value compile-time type checking?",
  "o": [
   "It makes the program run faster than C",
   "It removes the need for tests",
   "It stops all memory leaks",
   "It lets the code run without a JVM",
   "Mistakes are caught at build time, before they reach production"
  ],
  "a": 4,
  "why": "The compiler refuses a whole class of errors, so they cannot ship, which matters most at large scale."
 }
]);

MCQ.add("wc40:1", [
 {
  "q": "You run javac Hello.java and then java Hello.class. What happens?",
  "o": [
   "It prints the program output",
   "javac fails because the file needs a .class suffix",
   "java cannot find or load main class Hello.class, because java takes a class name",
   "java compiles Hello.class again",
   "The JVM runs the bytecode and prints a warning"
  ],
  "a": 2,
  "why": "The java launcher takes a class name found on the classpath, so the right command is java Hello."
 },
 {
  "q": "Which step checks bytecode for type safety and stack discipline before it runs?",
  "o": [
   "The JVM verifier at class load time",
   "javac at compile time only",
   "The operating system loader",
   "The garbage collector",
   "The Maven test phase"
  ],
  "a": 0,
  "why": "The verifier rejects corrupt or malicious class files at load time. Python has no such pass."
 },
 {
  "q": "A wrong classpath in Java is closest to which Python failure?",
  "o": [
   "IndentationError",
   "ZeroDivisionError",
   "RecursionError",
   "ModuleNotFoundError from a wrong sys.path",
   "KeyError"
  ],
  "a": 3,
  "why": "The classpath is where the class loader searches, as sys.path is for imports. A wrong one gives ClassNotFoundException."
 }
]);

MCQ.add("wc40:2", [
 {
  "q": "A Java method timed over 100 calls looks slower than the Python version. What is the most likely reason?",
  "o": [
   "Java has no optimiser",
   "The method is still mostly interpreted because the JIT has not warmed up",
   "The GC runs on every call",
   "javac recompiles on each call",
   "Java threads wait on a GIL"
  ],
  "a": 1,
  "why": "With few calls the counters are too low to compile the method, so you are timing the interpreter. Discard warm-up runs or use JMH."
 },
 {
  "q": "After a deploy p99 latency is 400 ms for two minutes, then settles at 60 ms. What is the best first suspicion?",
  "o": [
   "A memory leak",
   "A missing import",
   "JIT warm-up and cold caches",
   "A corrupt .class file",
   "The GIL"
  ],
  "a": 2,
  "why": "A bump that fades is warm-up. A leak would keep growing and never settle."
 },
 {
  "q": "A JIT speculation, such as a call that always hits one class, turns out wrong. What happens?",
  "o": [
   "The JVM crashes",
   "javac is rerun",
   "The class is unloaded for good",
   "Nothing, the wrong code keeps running",
   "The code deoptimises back to the interpreter and may be recompiled"
  ],
  "a": 4,
  "why": "Deoptimisation is the safety net that lets the JIT optimise on guesses about real behaviour."
 }
]);

MCQ.add("wc40:3", [
 {
  "q": "A static Map in a Java service only ever grows. Which statement is right?",
  "o": [
   "It leaks, as a module-level dict would in Python, because it stays reachable",
   "The GC frees old entries because they are old",
   "Only native memory can leak",
   "The JVM caps map size automatically",
   "Reference counting frees the entries"
  ],
  "a": 0,
  "why": "The GC frees only unreachable objects. A static field is a root, so everything it holds stays."
 },
 {
  "q": "Why is calling System.gc() before each request batch a poor idea?",
  "o": [
   "It always frees nothing",
   "It disables the JIT",
   "It switches to the Serial collector",
   "It is only a hint and may trigger a full stop-the-world collection that adds latency",
   "It is removed by javac"
  ],
  "a": 3,
  "why": "The collector already runs on allocation pressure. Forcing it can add a long pause."
 },
 {
  "q": "Heap occupancy after each collection keeps climbing while pauses get longer. What does that point to?",
  "o": [
   "A normal young generation",
   "Objects staying reachable, likely a leak",
   "Too few CPU cores",
   "javac producing large bytecode",
   "JIT warm-up"
  ],
  "a": 1,
  "why": "Warm-up settles. Occupancy after GC that rises means live data is growing."
 }
]);

MCQ.add("wc40:4", [
 {
  "q": "Which JVM language adds null safety to the type system, has no checked exceptions and mixes with Java file by file?",
  "o": [
   "Scala",
   "Kotlin",
   "Clojure",
   "Groovy",
   "Lisp"
  ],
  "a": 1,
  "why": "Kotlin is the closest to Java and interoperates directly with its classes."
 },
 {
  "q": "What is a real organisational cost of writing the next internal service in Scala?",
  "o": [
   "Scala cannot run on the JVM",
   "It cannot call Java libraries",
   "Fewer engineers can read it and there are many styles, so on-call and consistency suffer",
   "It has no static types",
   "It needs a separate operating system"
  ],
  "a": 2,
  "why": "The cost is people and consistency, not capability."
 },
 {
  "q": "Why can Kotlin, Scala and Java classes call each other?",
  "o": [
   "They all compile to valid JVM bytecode",
   "They share one source syntax",
   "They run on the same Python runtime",
   "Each is translated to Java source first",
   "They share one build file only"
  ],
  "a": 0,
  "why": "The JVM runs any valid bytecode, whatever language produced it."
 }
]);

MCQ.add("wc40:5", [
 {
  "q": "A file Invoice.java contains public class Billing. Which problem does javac itself reject?",
  "o": [
   "The directory name",
   "The package name differing from the folder",
   "The public class name not matching the file name",
   "The presence of a main method",
   "The missing import of java.lang"
  ],
  "a": 2,
  "why": "A public class must match its file name. A package and folder mismatch is not rejected when you hand javac the file directly."
 },
 {
  "q": "After mvn package, how do you run com.example.billing.Invoice from the JAR?",
  "o": [
   "java Invoice from the project root",
   "python Invoice",
   "javac target/app.jar",
   "java -cp target/app.jar com.example.billing.Invoice",
   "mvn Invoice"
  ],
  "a": 3,
  "why": "java takes a fully qualified class name and finds it through the classpath."
 },
 {
  "q": "How does Java choose what runs at start-up, compared with Python's __main__ guard?",
  "o": [
   "Every class in the JAR runs in alphabetical order",
   "The first file in the folder runs",
   "The launcher calls public static void main in the class you name",
   "The pom.xml names a script to run on import",
   "Any top-level statement runs on load"
  ],
  "a": 2,
  "why": "There is no top-level code. The launcher calls main on the class you name."
 }
]);

MCQ.add("wc41:0", [
 {
  "q": "Integer a = 1000, b = 1000; what does a == b give, by default?",
  "o": [
   "true, the values are equal",
   "false, two separate boxed objects are compared by reference",
   "Compile error, == is not allowed on Integer",
   "true, because Integer overrides ==",
   "It depends on the heap size"
  ],
  "a": 1,
  "why": "1000 is outside the default cache of -128 to 127, so valueOf makes two objects and == compares references."
 },
 {
  "q": "A method unboxes a null Integer into an int. What happens?",
  "o": [
   "It becomes 0",
   "It becomes -1",
   "It throws NullPointerException",
   "It fails to compile",
   "It stays null as an int"
  ],
  "a": 2,
  "why": "Unboxing calls intValue() on null, which throws NullPointerException. A primitive int can never be null."
 },
 {
  "q": "Which Python operator behaves like Java's == on two objects?",
  "o": [
   "==",
   "equals()",
   "in",
   "is",
   "__eq__"
  ],
  "a": 3,
  "why": "Java == on objects compares identity, like Python is. Java equals() is the counterpart of Python ==."
 }
]);

MCQ.add("wc41:1", [
 {
  "q": "Given final List<String> log = new ArrayList<>(), which line fails to compile?",
  "o": [
   "log = new ArrayList<>()",
   "log.add(\"x\")",
   "log.clear()",
   "log.size()",
   "log.isEmpty()"
  ],
  "a": 0,
  "why": "final stops reassigning the reference. The list object itself is still mutable."
 },
 {
  "q": "A field has no access keyword. Who can read it?",
  "o": [
   "Only its own class",
   "Any class in the same package",
   "Subclasses in any package",
   "Every class",
   "Nobody, it is a compile error"
  ],
  "a": 1,
  "why": "No keyword means package-private: same package only. protected also adds subclasses elsewhere."
 },
 {
  "q": "Two Counter objects are built and each constructor runs total++ on static int total. What is total afterwards?",
  "o": [
   "1 in each object",
   "0 in each object",
   "It depends on construction order",
   "Compile error",
   "2, one field shared by both"
  ],
  "a": 4,
  "why": "A static field belongs to the class, so both constructions increment the same variable."
 }
]);

MCQ.add("wc41:2", [
 {
  "q": "A class has a method send(String) but no implements Notifier clause. Can it be passed where a Notifier is expected?",
  "o": [
   "Yes, the method shape matches",
   "No, Java typing is nominal and the class must declare implements",
   "Yes, with a warning",
   "Yes, but it fails when send is called",
   "Only if send is static"
  ],
  "a": 1,
  "why": "Java checks declared types, not shape. Python duck typing or a Protocol would accept it."
 },
 {
  "q": "SqsNotifier already extends AwsClient. Which design lets it share Notifier behaviour?",
  "o": [
   "Make Notifier an abstract class and extend both",
   "Give SqsNotifier two extends clauses",
   "Copy AwsClient code into Notifier",
   "Make Notifier an interface and use default methods or composition",
   "Mark SqsNotifier final"
  ],
  "a": 3,
  "why": "A class has one parent class. Interfaces can be added freely, and composition shares code without inheriting it."
 },
 {
  "q": "Why write List<String> xs = new ArrayList<>() instead of ArrayList<String> xs?",
  "o": [
   "It is faster at runtime",
   "It makes the list immutable",
   "It avoids boxing",
   "ArrayList cannot be used as a variable type",
   "Callers depend on the contract, so the implementation can be swapped"
  ],
  "a": 4,
  "why": "Programming to the interface lets you swap a real client for a fake in tests without touching callers."
 }
]);

MCQ.add("wc41:3", [
 {
  "q": "class A { void f(Object o){print(\"A.obj\");} } class B extends A { void f(String s){print(\"B.str\");} } then A x = new B(); x.f(\"hi\"). What prints?",
  "o": [
   "A.obj",
   "B.str",
   "A.str",
   "B.obj",
   "Compile error"
  ],
  "a": 0,
  "why": "The compiler picks f(Object) from the declared type A. B.f(String) is an overload, not an override."
 },
 {
  "q": "What does @Override on B.f(String) do when A only has f(Object)?",
  "o": [
   "Makes B.f run for A references",
   "Compile error: the method does not override anything",
   "It is silently ignored",
   "It throws ClassCastException at runtime",
   "It turns the method into an overload"
  ],
  "a": 1,
  "why": "@Override asks the compiler to prove an override exists. Here none does, so it fails."
 },
 {
  "q": "A subclass declares a field with the same name as a parent field. Why does it not act polymorphically?",
  "o": [
   "Java forbids same-name fields",
   "Fields are copied on upcast",
   "Fields hide rather than override, and only instance methods dispatch dynamically",
   "Fields are always static",
   "Fields are looked up at runtime from the object's class"
  ],
  "a": 2,
  "why": "Field access is resolved from the declared type at compile time. Only instance methods use dynamic dispatch."
 }
]);

MCQ.add("wc41:4", [
 {
  "q": "For ArrayList<String> a and ArrayList<Integer> b, what is a.getClass() == b.getClass()?",
  "o": [
   "false, the type arguments differ",
   "true, erasure removes type arguments at runtime",
   "Compile error",
   "It depends on the contents",
   "false unless both are empty"
  ],
  "a": 1,
  "why": "Erasure leaves both as ArrayList in the bytecode."
 },
 {
  "q": "Why does List<Object> o = new ArrayList<String>() not compile?",
  "o": [
   "Strings are not Objects",
   "ArrayList cannot hold Objects",
   "Diamond syntax is required here",
   "Generics are invariant; otherwise an Integer could be added through the List<Object> view",
   "Erasure forbids any assignment between generics"
  ],
  "a": 3,
  "why": "If it were allowed you could add an Integer to a list that is really a list of Strings."
 },
 {
  "q": "With record Point(int x, int y) {}, what is new Point(1,2) == new Point(1,2)?",
  "o": [
   "true, records are interned",
   "true, records have value equality",
   "false, == compares references while equals gives true",
   "Compile error",
   "It depends on hashCode"
  ],
  "a": 2,
  "why": "The record generates value-based equals, but == on two new objects still compares identity."
 },
 {
  "q": "A method only reads Animals from a list. Which parameter type accepts a List<Dog>?",
  "o": [
   "List<Animal>",
   "List<? super Animal>",
   "List<Object>",
   "List<Dog> only",
   "List<? extends Animal>"
  ],
  "a": 4,
  "why": "A producer extends wildcard allows reading Animals from any list of a subtype, but not adding."
 }
]);

MCQ.add("wc42:0", [
 {
  "q": "List<Integer> xs = new ArrayList<>(List.of(1, 2, 3)); xs.remove(2); What is xs afterwards?",
  "o": [
   "[1, 2]",
   "[1, 3]",
   "[1, 2, 3], nothing matches",
   "It throws IndexOutOfBoundsException",
   "It throws UnsupportedOperationException"
  ],
  "a": 0,
  "why": "The literal 2 is a primitive int, so remove(int index) is chosen and the element at index 2 (the value 3) goes. remove(Object) would need an Integer."
 },
 {
  "q": "List<String> l = List.of(\"a\", \"b\"); l.add(\"c\"); What happens?",
  "o": [
   "It compiles to a new list with three items",
   "Compile error, add does not exist on List",
   "ConcurrentModificationException",
   "UnsupportedOperationException at runtime",
   "It adds c and returns false"
  ],
  "a": 3,
  "why": "List.of returns an immutable list. It compiles fine because the type is List, and add throws at runtime."
 },
 {
  "q": "You need a map that iterates in the order keys were inserted, like a Python dict. Which one?",
  "o": [
   "HashMap",
   "TreeMap, it keeps insertion order",
   "LinkedHashMap",
   "ConcurrentHashMap",
   "Map.of"
  ],
  "a": 2,
  "why": "HashMap has no order guarantee, TreeMap sorts by key, and Map.of has an unspecified order. LinkedHashMap keeps insertion order."
 }
]);

MCQ.add("wc42:1", [
 {
  "q": "A class overrides equals but not hashCode. After map.put(new Key(1), \"x\"), what does map.get(new Key(1)) usually return?",
  "o": [
   "\"x\", equals is enough",
   "null, the two objects hash to different buckets",
   "It throws NullPointerException",
   "It throws ClassCastException",
   "\"x\", but only after a resize"
  ],
  "a": 1,
  "why": "HashMap picks the bucket from hashCode first. The identity hashes differ, so equals is never asked."
 },
 {
  "q": "A teammate fixes the missing hashCode by returning the constant 42. What is the result?",
  "o": [
   "Lookups are still wrong, equal objects need distinct hashes",
   "The map refuses the keys at put time",
   "Lookups are correct and as fast as before",
   "Only get fails, put still works in constant time",
   "Lookups are correct but every key shares one bucket, so they slow down"
  ],
  "a": 4,
  "why": "Equal objects have equal hashes, so the contract holds. But one bucket means a scan, and a tree only helps if the key is Comparable."
 },
 {
  "q": "You put a mutable key in a HashMap, then change a field used in its hashCode. What happens to map.get(thatKey)?",
  "o": [
   "It still finds the entry, the map rehashes on change",
   "It throws ConcurrentModificationException",
   "It usually misses, the entry sits in the old bucket",
   "It finds the entry but returns a copy",
   "The map removes the entry on its own"
  ],
  "a": 2,
  "why": "The bucket was chosen from the old hash. The map never learns the key changed, so the entry is effectively lost. Prefer immutable keys."
 }
]);

MCQ.add("wc42:2", [
 {
  "q": "names.stream().map(n -> { System.out.println(n); return n; }); with no further call. What prints?",
  "o": [
   "Every name, in order",
   "Only the first name",
   "The names in reverse",
   "Nothing, there is no terminal operation",
   "A StreamNotTerminated error"
  ],
  "a": 3,
  "why": "map is intermediate and lazy. Without a terminal operation such as forEach or collect, the pipeline never runs."
 },
 {
  "q": "Stream<String> s = names.stream(); s.forEach(f); s.forEach(f); What happens on the second call?",
  "o": [
   "IllegalStateException, the stream was already consumed",
   "It runs again over the same data",
   "It silently does nothing",
   "NullPointerException",
   "It runs again but in reverse order"
  ],
  "a": 0,
  "why": "A stream is single-pass, like a Python generator. Call names.stream() again for another pass."
 },
 {
  "q": "Collectors.toMap(User::getCity, User::getId) is run over users where two share a city. What happens?",
  "o": [
   "The later user replaces the earlier one",
   "IllegalStateException for the duplicate key",
   "The ids are joined into a list",
   "The first user wins and the rest are dropped",
   "It returns a Map with a null value"
  ],
  "a": 1,
  "why": "toMap without a merge function throws on duplicates. groupingBy or a merge function is the fix."
 }
]);

MCQ.add("wc42:3", [
 {
  "q": "repo.findById(id).orElse(compute()) where the Optional is present. Is compute() called?",
  "o": [
   "No, orElse short-circuits like Python or",
   "Yes, the argument is evaluated eagerly",
   "Only if compute is declared static",
   "Only on the first call",
   "No, the compiler removes it when the value exists"
  ],
  "a": 1,
  "why": "Java evaluates arguments before the call. Use orElseGet(() -> compute()) to run it only when empty."
 },
 {
  "q": "Map<String, Integer> m = new HashMap<>(); int n = m.get(\"missing\"); What happens?",
  "o": [
   "n is 0",
   "n is -1",
   "NullPointerException from unboxing null",
   "Compile error, int cannot take Integer",
   "NoSuchElementException"
  ],
  "a": 2,
  "why": "get returns null for a missing key, and unboxing null into an int throws. Use getOrDefault."
 },
 {
  "q": "What does Optional.of(null) do?",
  "o": [
   "Returns Optional.empty()",
   "Returns an Optional holding null",
   "Throws NoSuchElementException",
   "Returns null",
   "Throws NullPointerException"
  ],
  "a": 4,
  "why": "of requires a non-null value. ofNullable is the one that turns null into empty."
 }
]);

MCQ.add("wc42:4", [
 {
  "q": "Which of these is a checked exception?",
  "o": [
   "IOException",
   "IllegalArgumentException",
   "NullPointerException",
   "IllegalStateException",
   "OutOfMemoryError"
  ],
  "a": 0,
  "why": "IOException extends Exception but not RuntimeException, so the compiler forces catch or throws. The others are unchecked or Errors."
 },
 {
  "q": "Inside try-with-resources, the body throws A and then close() throws B. What does the caller see?",
  "o": [
   "B, the close failure replaces A",
   "Both, as a combined exception",
   "Neither, close errors are discarded",
   "A, with B attached through getSuppressed()",
   "A, and B is lost"
  ],
  "a": 3,
  "why": "The body's exception wins and the close failure is recorded as suppressed. A finally block would let B replace A."
 },
 {
  "q": "try (var a = open1(); var b = open2()) { ... } In what order are the resources closed?",
  "o": [
   "a, then b",
   "b, then a",
   "Whichever finishes first",
   "Only b, a is closed by the garbage collector",
   "In parallel"
  ],
  "a": 1,
  "why": "Resources close in reverse order of opening, like nested with blocks in Python."
 }
]);

MCQ.add("wc42:5", [
 {
  "q": "assertEquals(policy1, policy2) fails for two Policy objects loaded from the same row. Most likely cause?",
  "o": [
   "assertEquals only works on primitives",
   "The arguments are in the wrong order",
   "Policy does not override equals, so it compares identity",
   "JUnit compares hashCode only",
   "The tests run in parallel"
  ],
  "a": 2,
  "why": "assertEquals calls equals. Without an override the two instances differ by identity, the same trap as the HashMap step."
 },
 {
  "q": "A test class has an instance field set in one test. Does the next test see it?",
  "o": [
   "Yes, the instance is shared by the whole class",
   "Yes, unless the field is private",
   "Only if the field is static",
   "Only inside @BeforeAll",
   "No, JUnit 5 creates a new instance of the class per test"
  ],
  "a": 4,
  "why": "Fresh instance per test means fields do not leak. Static fields are the exception, and @BeforeAll methods are static by default."
 },
 {
  "q": "Which call both checks that code throws and lets you read its message?",
  "o": [
   "assertThrows, which returns the exception",
   "assertTrue with a try and catch around it",
   "assertAll",
   "assertSame",
   "assertNull on the result"
  ],
  "a": 0,
  "why": "assertThrows takes the exception class and a lambda, and returns the caught exception for further assertions."
 }
]);

MCQ.add("wc43:0", [
 {
  "q": "A GSI uses status as its partition key, and 98 percent of items are OPEN. What happens under steady write load?",
  "o": [
   "Nothing: a GSI always spreads writes evenly",
   "Reads slow down but writes are unaffected",
   "Writes concentrate on one key, that partition throttles, and the throttling reaches base table writes",
   "DynamoDB rejects the index at creation time",
   "The base table splits status into more partitions automatically"
  ],
  "a": 2,
  "why": "Nearly all items share one key value, so one partition takes the load; throttling on the index backs up to the table."
 },
 {
  "q": "Keys are PK = CASE#id and SK = EVENT#iso-timestamp for events. Which call returns one case's events in time order?",
  "o": [
   "Query on PK = CASE#id with SK begins_with EVENT#",
   "Scan with a filter on the case id",
   "GetItem on PK = CASE#id only",
   "Query on a GSI keyed by status",
   "BatchGetItem for every possible timestamp"
  ],
  "a": 0,
  "why": "Items under one PK are ordered by SK, so one Query with begins_with reads them in order without a scan."
 },
 {
  "q": "PutItem with attribute_not_exists(pk) runs twice with the same pk. What does the second call do?",
  "o": [
   "Overwrites the item and returns success",
   "Silently drops the write and returns success",
   "Merges the new attributes into the item",
   "Fails with ConditionalCheckFailedException and leaves the item unchanged",
   "Blocks until the first item expires"
  ],
  "a": 3,
  "why": "The condition is evaluated atomically against the stored item, so a second create of the same key fails."
 }
]);

MCQ.add("wc43:1", [
 {
  "q": "Visibility timeout is 30 s and the handler takes 45 s before deleting. What can happen to one message?",
  "o": [
   "It is processed once, because SQS waits for the delete",
   "It reappears at 30 s, a second consumer starts it, and both may write a row",
   "It moves to the DLQ at 30 s",
   "SQS extends the timeout on its own",
   "It is deleted at 30 s and the work is lost"
  ],
  "a": 1,
  "why": "The message is hidden only for the timeout; after that another consumer can receive it while the first still runs."
 },
 {
  "q": "You raise the timeout to 60 s and duplicates still appear now and then. Why?",
  "o": [
   "SQS ignores timeouts above 30 s",
   "Standard queues deliver each message exactly once, so this is a bug in SQS",
   "The DLQ re-delivers every message once",
   "Long polling duplicates messages",
   "A consumer can crash after writing but before DeleteMessage, so the message returns"
  ],
  "a": 4,
  "why": "At-least-once means a lost delete or a crash replays the message; only an idempotent handler removes the harm."
 },
 {
  "q": "In a FIFO queue, one message in group A keeps failing. What is the effect?",
  "o": [
   "Later messages in group A wait behind it; other groups keep flowing",
   "Every group in the queue stops",
   "The message is skipped immediately",
   "Later messages in group A overtake it",
   "The queue converts itself to a standard queue"
  ],
  "a": 0,
  "why": "FIFO keeps order inside a MessageGroupId, so a stuck head blocks only its own group."
 }
]);

MCQ.add("wc43:2", [
 {
  "q": "A Java handler builds a new DynamoDbClient inside handleRequest. What is wrong and what is the fix?",
  "o": [
   "Nothing: clients are cheap to build",
   "The client cannot be used from Lambda",
   "The handler must be written as a static method",
   "It is rebuilt on every call, wasting time and sockets; create it once as a static field",
   "Lambda forbids network calls inside handlers"
  ],
  "a": 3,
  "why": "Objects created outside the handler method survive warm invocations, so the client is built once per sandbox."
 },
 {
  "q": "200 requests arrive at the same moment for one function. How many sandboxes are needed?",
  "o": [
   "1, using 200 threads",
   "20, with 10 requests each",
   "About 200, because one sandbox serves one in-flight request",
   "0, because Lambda queues them",
   "It depends only on memory size"
  ],
  "a": 2,
  "why": "Concurrency in Lambda is more sandboxes, not more threads in one; each holds one request at a time."
 },
 {
  "q": "You port a Python module-level dict cache to a static HashMap in Java Lambda. Why is it only a best-effort cache?",
  "o": [
   "Static fields are cleared after every call",
   "Each sandbox has its own copy, so a fleet holds many independent, differently warm caches",
   "HashMap cannot hold strings",
   "Lambda shares one heap across all functions",
   "Static fields cannot be read from a handler"
  ],
  "a": 1,
  "why": "The map lives per sandbox, not per fleet, so hit rates are low after scale-out and values can differ between sandboxes."
 }
]);

MCQ.add("wc43:3", [
 {
  "q": "A compliance workflow must keep an audit trail of every step and run for days. Which Step Functions type fits?",
  "o": [
   "Standard, which records each transition and can run up to a year",
   "Express, because it is faster",
   "Express, because it runs at-least-once",
   "Neither: Step Functions cannot wait",
   "A Lambda with a 15 minute timeout"
  ],
  "a": 0,
  "why": "Standard keeps the execution history and long runs; Express is capped at 5 minutes and is for high-rate work."
 },
 {
  "q": "A state uses the waitForTaskToken pattern. When does the execution continue?",
  "o": [
   "After the state's default 30 second timer",
   "When the Lambda behind it returns",
   "When the queue depth reaches zero",
   "As soon as the token is generated",
   "When something calls SendTaskSuccess or SendTaskFailure with that token"
  ],
  "a": 4,
  "why": "The token is a callback handle; the execution pauses until an outside system returns it, as in human approval."
 },
 {
  "q": "A Python developer writes the whole sequence, branching and retry loop inside one Lambda. What is lost?",
  "o": [
   "Nothing, since it is simpler",
   "The ability to use DynamoDB",
   "The flow is hidden from execution history, it dies at 15 minutes, and it cannot wait for a human",
   "Idempotency, which no longer matters",
   "Access to the AWS SDK"
  ],
  "a": 2,
  "why": "The state machine is the durable part; logic hidden in one function has no persisted steps or audit trail."
 }
]);

MCQ.add("wc43:4", [
 {
  "q": "Service A calls B, B calls C, C calls D, and each call allows up to 3 attempts. D is down. About how many attempts can D see per original request to A?",
  "o": [
   "9",
   "27",
   "6",
   "3",
   "81"
  ],
  "a": 1,
  "why": "Attempts multiply per layer: 3 x 3 x 3 = 27, which is why retries belong at one layer."
 },
 {
  "q": "Clients use exponential backoff with no jitter and the load still arrives in waves. Why?",
  "o": [
   "Backoff is capped too low",
   "The timeout is too long",
   "Exponential backoff cannot be used in Java",
   "Clients that failed together wait identical times, so they retry together; add jitter",
   "The queue is FIFO"
  ],
  "a": 3,
  "why": "Without randomness the retries stay synchronised; full jitter spreads them over the window."
 },
 {
  "q": "The fault that caused a queue backlog is fixed, yet latency stays high for hours. What is the best explanation?",
  "o": [
   "The queue is corrupted",
   "Consumers cache old results",
   "Old messages still have to drain while new ones wait behind them, so the backlog persists",
   "SQS throttles recovery on purpose",
   "Timeouts reset to their defaults"
  ],
  "a": 2,
  "why": "A backlog does not clear when the cause does; bound the queue, separate lanes and alarm on the age of the oldest message."
 }
]);

MCQ.add("wc44:0", [
 {
  "q": "A press release draft says 'built on DynamoDB streams and Lambda, it flags missing approvals.' What does a working-backwards review say?",
  "o": [
   "It names the mechanism and not the customer outcome, so it is not ready",
   "It is strong because it is specific about the stack",
   "It should add a latency number to be credible",
   "It belongs in the FAQ unchanged",
   "It must be turned into slides before review"
  ],
  "a": 0,
  "why": "The release should say what the customer gets; technology choices belong in the design doc that follows."
 },
 {
  "q": "Why does Amazon prefer a prose narrative to bullet slides in a design review?",
  "o": [
   "Prose is faster to write",
   "Slides cannot be shared by email",
   "Reviewers can skim a narrative in two minutes",
   "Full sentences force causal links, so a gap in reasoning cannot hide",
   "Bullets are banned from every document"
  ],
  "a": 3,
  "why": "Prose makes the reasoning explicit, and the document must stand alone with no presenter."
 },
 {
  "q": "How does an internal FAQ question differ from an external one?",
  "o": [
   "It is written in a different language",
   "It asks what leadership needs to believe, such as unit economics and top reasons it could fail",
   "It is answered by the customer",
   "It describes the Java class layout",
   "It replaces the press release after launch"
  ],
  "a": 1,
  "why": "External questions come from customers; internal ones probe risk and what must be true."
 }
]);

MCQ.add("wc44:1", [
 {
  "q": "A COE says the root cause is that Sam deployed a bad config and the action is that Sam will be more careful. What turns it into a real COE?",
  "o": [
   "Add Sam's manager as a reviewer",
   "Remove the timeline section",
   "Ask why a bad config could reach production and add a mechanism, such as validation or staged rollout, with an owner and date",
   "Replace the name with 'an engineer'",
   "Add a second 'be more careful' action for the whole team"
  ],
  "a": 2,
  "why": "A COE prevents the class of event with a mechanism; naming or admonishing a person does not."
 },
 {
  "q": "How do COE and ORR relate?",
  "o": [
   "ORR replaces COE after one year",
   "COE is written before launch and ORR after",
   "They are the same document for different readers",
   "ORR assigns blame while COE does not",
   "COE fixes the workload that failed and ORR spreads the lesson to other teams as checklist questions"
  ],
  "a": 4,
  "why": "ORR distills lessons from many COEs into questions other teams answer in advance."
 },
 {
  "q": "Why does having the owning team carry the pager tend to improve a service?",
  "o": [
   "The people who feel the noise fix root causes and add alarms and automation",
   "A central team can then ignore the service",
   "Smaller teams are paged less by definition",
   "Alarms are disabled at night",
   "Incidents no longer need review"
  ],
  "a": 0,
  "why": "Ownership ties the pain of an incident to the people able to remove its cause."
 }
]);

MCQ.add("wc44:2", [
 {
  "q": "One-box passes, region A deploys, and 40 minutes later an aggregate alarm fires. What does the pipeline do?",
  "o": [
   "Promotes to region B to compare the two",
   "Rolls region A back to the previous package and blocks promotion",
   "Pauses and waits for a human to rebuild",
   "Rebuilds from source with a patch",
   "Disables the alarm during the rollback"
  ],
  "a": 1,
  "why": "The alarm triggers automatic rollback to the previous immutable package, and promotion stays blocked while it is active."
 },
 {
  "q": "Why does the pipeline promote the same immutable artifact through every stage?",
  "o": [
   "It saves disk space on hosts",
   "Artifacts cannot contain bugs",
   "A rollback is exactly the old version, and no rebuild can pull in a different dependency",
   "It lets each Region choose its own config",
   "Compilation is too slow to repeat"
  ],
  "a": 2,
  "why": "A rebuild or a pip install on the host could differ between stages; one package cannot."
 },
 {
  "q": "New code writes a DynamoDB item in a layout the old code cannot read. Why is this a deployment problem even if every test passes?",
  "o": [
   "DynamoDB rejects unknown fields",
   "The one-box host cannot write",
   "Gamma has no database",
   "A rollback puts old code against new data, so the format must be readable by both versions",
   "Bake time deletes new items"
  ],
  "a": 3,
  "why": "Rollback is routine, so each change must be safe against both old and new versions."
 }
]);

MCQ.add("wc44:3", [
 {
  "q": "Your voice agent uses one service API key from an environment variable for all tool calls. Which AgentCore service addresses the risk, and how?",
  "o": [
   "Observability, by tracing every use of the key",
   "Memory, by caching the key per session",
   "Runtime, by rotating the key hourly",
   "Policy, by encrypting the key",
   "Identity, so each call carries scoped credentials for the end user instead of one shared key"
  ],
  "a": 4,
  "why": "A shared key makes every action look like one caller with full permissions; Identity scopes it per tool and per user."
 },
 {
  "q": "A Java service must become an agent tool without a rewrite. Which AgentCore service fits?",
  "o": [
   "Gateway, which exposes it as an MCP-compatible tool",
   "Memory, which stores its responses",
   "Evaluations, which score its output",
   "Code Interpreter, which runs its code",
   "Browser, which calls it from a page"
  ],
  "a": 0,
  "why": "Gateway turns existing APIs, Lambda functions and services into tools behind one endpoint."
 },
 {
  "q": "You move an agent to AgentCore Runtime. What is still your job?",
  "o": [
   "Session isolation",
   "Trace storage",
   "The agent loop, prompts and tool logic",
   "Hosting the identity provider",
   "Scaling the hosts"
  ],
  "a": 2,
  "why": "The platform takes sessions, hosting, identity and telemetry; the agent logic stays yours."
 }
]);

MCQ.add("wc44:4", [
 {
  "q": "In Cedar, a permit matches a request and a forbid also matches it. What is the result?",
  "o": [
   "Allow, since the permit is listed first",
   "Allow, since permits are more specific",
   "Whichever policy was written later",
   "Deny, because any matching forbid overrides every permit",
   "An error for conflicting policies"
  ],
  "a": 3,
  "why": "Forbid wins over every permit regardless of order."
 },
 {
  "q": "No Cedar policy matches a request at all. What does Cedar return?",
  "o": [
   "Allow, as a deny-list guard would",
   "Deny, since access exists only where a permit matches",
   "An error that stops the engine",
   "Allow with a logged warning",
   "Deny only if some forbid exists"
  ],
  "a": 1,
  "why": "Cedar is default deny, the opposite of a Python check that allows unless blocked."
 },
 {
  "q": "A prompt injection convinces the model to call the export tool on a legal-hold record. Which control still stops it, and why?",
  "o": [
   "A Guardrail content filter, because it is deterministic",
   "Memory, because it forgets the injection",
   "Observability, because it traces the call",
   "Runtime session isolation, because it blocks tools",
   "The Cedar policy at the Gateway, because it sits outside the agent's code and the model cannot edit it"
  ],
  "a": 4,
  "why": "Guardrails are probabilistic and reduce attempts; the policy engine is a deterministic gate on what a call may do."
 }
]);
