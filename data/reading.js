/* Reading added on top of each step, keyed like progress: w2a:0 is session w2a, step 0;
   wc3:s2 is that session's third study item. Every URL here was opened and checked.
     read   outside reading, { label, url, m } or { book, m }; m is minutes for the part that matters
     aieng  lessons in AI Engineering from Scratch, linked on its website:
            aiengineeringfromscratch.com/lesson?path=phases%2F<phase>%2F<lesson>
     sd     the system design guide: { p: pattern, t: technique, why } or { v: design, a: anchor, why }
     figs   figure keys from figures/figures.js, drawn inside the step
     figIdea  a figure worth drawing in the figure pass
   Read by index.html and by interviews/extract.js for the loop pages. */
var READING = {
  "w1a:0": {"read": [{"label": "Dean & Barroso, The Tail at Scale (Communications of the ACM, 2013) — the variability-at-scale argument", "url": "https://research.google/pubs/the-tail-at-scale/", "m": 15}, {"book": "DDIA, 2e: ch. 2 Defining Nonfunctional Requirements → Describing Performance → Latency and Response Time; Average, Median, and Percentiles", "m": 15}, {"label": "Baseline: Tail latency at scale, the short explainer", "url": "BASELINE.html#/distributed/tail-latency", "m": 3}, {"label": "Baseline: Latency numbers worth knowing, the short explainer", "url": "BASELINE.html#/systems/latency-numbers", "m": 3}], "aieng": [], "sd": [{"p": "reliability", "t": "monitoring", "why": "A p99/p999 dashboard is the practical instrument this chapter's argument turns into."}], "res": [{"kind": "keep", "src": "book", "req": true, "label": "DDIA, 2e: ch. 2 Defining Nonfunctional Requirements → Describing Performance → Latency and Response Time; Average, Median, and Percentiles", "m": 15, "why": "The section the step is about.", "book": "DDIA, 2e: ch. 2 Defining Nonfunctional Requirements → Describing Performance → Latency and Response Time; Average, Median, and Percentiles"}, {"kind": "video", "req": true, "label": "Percentile tail latency explained (95%, 99%)", "url": "https://www.youtube.com/watch?v=3JdQOExKtUY", "m": 7, "why": "Why the mean hides the slow requests, with a worked example.", "yt": {"id": "3JdQOExKtUY", "ch": "Hussein Nasser"}}, {"kind": "read", "req": false, "label": "Dean and Barroso, The Tail at Scale (CACM, 2013)", "url": "https://research.google/pubs/the-tail-at-scale/", "m": 15, "why": "Why fan-out makes the tail everyone's problem."}, {"kind": "video", "req": false, "label": "How NOT to measure latency", "url": "https://www.youtube.com/watch?v=lJ8ydIuPFeU", "m": 43, "why": "The classic talk on coordinated omission; watch the first 15 minutes.", "yt": {"id": "lJ8ydIuPFeU", "ch": "Strange Loop Conference"}}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline: tail latency at scale", "m": 3, "why": "The one-screen version.", "url": "BASELINE.html#/distributed/tail-latency"}]},
  "w1a:1": {"read": [{"label": "Brooker, Latency Sneaks Up On You — the utilization and queue-length definitions", "url": "https://brooker.co.za/blog/2021/08/05/utilization.html", "m": 10}, {"label": "Baseline: Tail latency at scale, the short explainer", "url": "BASELINE.html#/distributed/tail-latency", "m": 3}, {"label": "Baseline: Latency numbers worth knowing, the short explainer", "url": "BASELINE.html#/systems/latency-numbers", "m": 3}], "aieng": [], "sd": [], "res": [{"kind": "video", "req": true, "label": "Mastering Latency Metrics: P90, P95, P99", "url": "https://www.youtube.com/watch?v=lJ4NEMNBeS4", "m": 7, "yt": {"id": "lJ4NEMNBeS4", "ch": "ByteMonk"}, "why": "Latency, p50, p95 and p99 defined, and why the tail matters more than the average."}, {"kind": "video", "req": false, "label": "Avoiding a queue backlog disaster with backpressure and flow control", "url": "https://www.youtube.com/watch?v=BIGiLJJlE08", "m": 9, "yt": {"id": "BIGiLJJlE08", "ch": "CodeOpinion"}, "why": "Bounded and unbounded queues, backpressure and flow control, with a failure it prevents."}, {"kind": "read", "req": true, "label": "Brooker, Latency sneaks up on you", "url": "https://brooker.co.za/blog/2021/08/05/utilization.html", "m": 10, "why": "Utilization and queue length, defined plainly."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline: latency numbers worth knowing", "m": 3, "why": "The orders of magnitude to carry.", "url": "BASELINE.html#/systems/latency-numbers"}]},
  "w1a:2": {"read": [{"label": "Brooker, Latency Sneaks Up On You — E[N] = ρ/(1-ρ) and why queue length explodes near saturation", "url": "https://brooker.co.za/blog/2021/08/05/utilization.html", "m": 15}, {"label": "Baseline: Back-pressure and load shedding, the short explainer", "url": "BASELINE.html#/distributed/load-shedding", "m": 3}, {"label": "Baseline: Queues and background jobs, the short explainer", "url": "BASELINE.html#/backend/queues-workers", "m": 3}], "aieng": [], "sd": [], "figIdea": "A queue-length-vs-utilization curve (E[N]=ρ/(1-ρ)) beside a queue-length-vs-time trace under sustained overload: the unbounded queue climbs without limit while a bounded one plateaus and starts shedding.", "figs": ["queueOverload"], "res": [{"kind": "clip", "req": true, "label": "Explainer: Postgres as the queue and scheduler", "url": "media/videos/alfred-postgres-backbone.mp4", "m": 4, "why": "Queues, claims and leases inside one database, and the timeout that let a queue fail silently."}, {"kind": "read", "req": true, "label": "Brooker, Latency sneaks up on you", "url": "https://brooker.co.za/blog/2021/08/05/utilization.html", "m": 15, "why": "E[N] = rho/(1-rho): why the queue explodes near saturation."}, {"kind": "video", "req": true, "label": "Backpressure in software development", "url": "https://www.youtube.com/watch?v=3DTSIlj72Qs", "m": 9, "why": "A fast producer, a slow consumer, and the three ways out.", "yt": {"id": "3DTSIlj72Qs", "ch": "Software Developer Diaries"}}, {"kind": "video", "req": false, "label": "Backpressure explained", "url": "https://www.youtube.com/watch?v=0KYoIvrM9VY", "m": 20, "why": "Push versus pull, and what bounded buffers buy you.", "yt": {"id": "0KYoIvrM9VY", "ch": "Petabridge"}}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline: back-pressure and load shedding", "m": 3, "why": "The one-screen version.", "url": "BASELINE.html#/distributed/load-shedding"}]},
  "w1a:3": {"read": [{"book": "DDIA, 2e: ch. 2 Defining Nonfunctional Requirements → Case Study: Social Network Home Timelines, then Describing Performance: load and performance in primitives, not products", "m": 15}, {"label": "Baseline: Why use many machines, the short explainer", "url": "BASELINE.html#/distributed/why-distribute", "m": 3}, {"label": "Baseline: Sharding, the short explainer", "url": "BASELINE.html#/distributed/sharding", "m": 3}], "aieng": [], "sd": [], "res": [{"kind": "keep", "src": "book", "req": true, "label": "DDIA, 2e: ch. 2 Defining Nonfunctional Requirements → Case Study: Social Network Home Timelines, then Describing Performance: load and performance in primitives, not products", "m": 15, "why": "The timeline case study, in primitives.", "book": "DDIA, 2e: ch. 2 Defining Nonfunctional Requirements → Case Study: Social Network Home Timelines, then Describing Performance: load and performance in primitives, not products"}, {"kind": "video", "req": true, "label": "0 to 1,000,000: how to scale systems efficiently", "url": "https://www.youtube.com/watch?v=FdU9CgjNWXU", "m": 14, "why": "Each scaling step named by the bottleneck it removes.", "yt": {"id": "FdU9CgjNWXU", "ch": "System Design School"}}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline: why use many machines", "m": 3, "why": "", "url": "BASELINE.html#/distributed/why-distribute"}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline: sharding", "m": 3, "why": "", "url": "BASELINE.html#/distributed/sharding"}]},
  "w1a:4": {"read": [{"book": "DDIA, 2e: ch. 2 Defining Nonfunctional Requirements → Describing Performance → Average, Median, and Percentiles, as a two-minute refresher before speaking", "m": 5}], "aieng": [], "sd": [], "res": [{"kind": "keep", "src": "book", "req": true, "label": "DDIA, 2e: ch. 2 Defining Nonfunctional Requirements → Describing Performance → Average, Median, and Percentiles, as a two-minute refresher before speaking", "m": 5, "why": "Reread before you say it.", "book": "DDIA, 2e: ch. 2 Defining Nonfunctional Requirements → Describing Performance → Average, Median, and Percentiles, as a two-minute refresher before speaking"}]},
  "w1b:0": {"read": [{"label": "Mathematics for Machine Learning (Deisenroth, Faisal, Ong) — ch. 5, Vector Calculus, §5.1, the print counterpart to what the video just reframed", "url": "https://mml-book.github.io/book/mml-book.pdf", "m": 15}, {"label": "Baseline: Gradient descent, the short explainer", "url": "BASELINE.html#/ml/gradient-descent", "m": 3}], "aieng": [{"label": "AI Engineering from Scratch, phase 1, lesson 04: Calculus for ML", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F04-calculus-for-ml", "m": 20}], "sd": [], "res": [{"kind": "video", "req": true, "label": "The essence of calculus", "url": "https://www.youtube.com/watch?v=WUvTyaaNkzM", "m": 18, "why": "What a derivative is, before you compute one. Watch it with nothing else open.", "yt": {"id": "WUvTyaaNkzM", "ch": "3Blue1Brown"}}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 1, lesson 04: Calculus for ML", "m": 20, "why": "Calculus in the form ML code uses it.", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F04-calculus-for-ml"}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline: gradient descent", "m": 3, "why": "The one-screen version.", "url": "BASELINE.html#/ml/gradient-descent"}]},
  "w1b:1": {"read": [{"label": "Mathematics for Machine Learning — ch. 6, Probability and Distributions, the maximum-likelihood and log-probability sections", "url": "https://mml-book.github.io/book/mml-book.pdf", "m": 20}], "aieng": [{"label": "AI Engineering from Scratch, phase 1, lesson 09: Information Theory", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F09-information-theory", "m": 20}], "sd": [], "figIdea": "y = log(x) plotted next to y = e^x on the same axes, with a worked numeric example showing log(ab) = log(a) + log(b) beside the curve.", "res": [{"kind": "video", "req": true, "label": "Logarithms: the opposite of an exponent", "url": "https://www.youtube.com/watch?v=Uf2OeJbZcmg", "m": 5, "why": "Log as the inverse of an exponent, in five minutes.", "yt": {"id": "Uf2OeJbZcmg", "ch": "Houston Math Prep"}}, {"kind": "read", "req": true, "label": "Khan Academy, Intro to logarithms", "url": "https://www.khanacademy.org/math/algebra2/x2ec2f6f830c9fb89:logs/x2ec2f6f830c9fb89:log-intro/v/logarithms", "m": 7, "why": "The same idea with worked numbers; then do Lesson 3, properties of logarithms."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 1, lesson 09: Information Theory", "m": 20, "why": "Where logs show up next: bits, entropy, cross-entropy.", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F09-information-theory"}]},
  "w1b:2": {"read": [{"label": "Mathematics for Machine Learning — ch. 6, Probability and Distributions, worked log-probability examples to check your ten manipulations against", "url": "https://mml-book.github.io/book/mml-book.pdf", "m": 10}], "aieng": [], "sd": [], "res": [{"kind": "video", "req": true, "label": "Properties of logarithms", "url": "https://www.youtube.com/watch?v=Jtv9Lnf7Zw8", "m": 6, "yt": {"id": "Jtv9Lnf7Zw8", "ch": "The Organic Chemistry Tutor"}, "why": "The log and exponent rules you will use on paper, with worked examples."}, {"kind": "video", "req": false, "label": "Logarithms: practice problems", "url": "https://www.youtube.com/watch?v=7DVbQKI600k", "m": 20, "yt": {"id": "7DVbQKI600k", "ch": "The Organic Chemistry Tutor"}, "why": "A set of practice problems to follow along with; pause and do each before the answer."}, {"kind": "read", "req": true, "label": "Khan Academy, practice: use the properties of logarithms", "url": "https://www.khanacademy.org/math/algebra2/x2ec2f6f830c9fb89:logs/x2ec2f6f830c9fb89:log-prop/e/logarithms_2", "m": 15, "why": "Ten problems with instant checking."}, {"kind": "read", "req": false, "label": "Mathematics for Machine Learning, ch. 6: worked log-probability examples", "url": "https://mml-book.github.io/book/mml-book.pdf", "m": 10, "why": "Check your manipulations against worked examples."}]},
  "w1b:3": {"read": [{"label": "Mathematics for Machine Learning — ch. 6, Probability and Distributions, maximum likelihood estimation and why the log form is used", "url": "https://mml-book.github.io/book/mml-book.pdf", "m": 15}, {"label": "Baseline: Loss functions, the short explainer", "url": "BASELINE.html#/ml/loss-functions", "m": 3}], "aieng": [{"label": "AI Engineering from Scratch, phase 1, lesson 09: Information Theory", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F09-information-theory", "m": 20}], "sd": [], "res": [{"kind": "clip", "req": true, "label": "Explainer: why minimise negative log-likelihood", "url": "media/videos/why-minimise-nll.mp4", "m": 3, "why": "The log keeps the peak, the minus makes it a valley: the whole argument on ten coin flips."}, {"kind": "video", "req": true, "label": "What is log likelihood and why do we use it?", "url": "https://www.youtube.com/watch?v=8nogLkirA3I", "m": 3, "why": "The exact question, in three minutes: why the log, and why it does not change the answer.", "yt": {"id": "8nogLkirA3I", "ch": "IntuitiveML"}}, {"kind": "read", "req": true, "label": "Dive into Deep Learning, 22.7: numerical optimisation and the negative log-likelihood", "url": "https://d2l.ai/chapter_appendix-mathematics-for-deep-learning/maximum-likelihood.html#numerical-optimization-and-the-negative-log-likelihood", "m": 15, "why": "Underflow, why log keeps the maximum, and why the minus sign, worked on a coin. Read 22.7.1 to 22.7.2."}, {"kind": "video", "req": false, "label": "Maximum likelihood for the binomial distribution, clearly explained", "url": "https://www.youtube.com/watch?v=4KKV9yZCoM4", "m": 12, "why": "The coin example step by step, including taking the log before the derivative.", "yt": {"id": "4KKV9yZCoM4", "ch": "StatQuest with Josh Starmer"}}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline: loss functions", "m": 3, "why": "The one-screen version.", "url": "BASELINE.html#/ml/loss-functions"}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 1, lesson 09: Information Theory", "m": 20, "why": "Cross-entropy is negative log-likelihood.", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F09-information-theory"}], "figs": ["nll"]},
  "w1c:0": {"read": [{"label": "The Scientist and Engineer's Guide to DSP, ch. 22, Audio Processing — the Human Hearing section, before you listen critically", "url": "http://www.dspguide.com/pdfbook.htm", "m": 15}, {"label": "Baseline: Text to speech, the short explainer", "url": "BASELINE.html#/audio/tts", "m": 3}], "aieng": [{"label": "AI Engineering from Scratch, phase 6, lesson 01: Audio Fundamentals", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F06-speech-and-audio%2F01-audio-fundamentals", "m": 20}], "sd": [], "res": [{"kind": "read", "req": true, "label": "The Scientist and Engineer's Guide to DSP, ch. 22: the human hearing section", "url": "http://www.dspguide.com/pdfbook.htm", "m": 15, "why": "What the ear can and cannot hear, before you listen critically."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 6, lesson 01: Audio Fundamentals", "m": 20, "why": "Waveforms, sample rate and what a clip is.", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F06-speech-and-audio%2F01-audio-fundamentals"}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline: text to speech", "m": 3, "why": "The one-screen version.", "url": "BASELINE.html#/audio/tts"}]},
  "w1c:1": {"read": [{"label": "The Scientist and Engineer's Guide to DSP, ch. 22, Audio Processing — the Speech Synthesis and Recognition section", "url": "http://www.dspguide.com/pdfbook.htm", "m": 15}], "aieng": [{"label": "AI Engineering from Scratch, phase 6, lesson 07: Text-to-Speech", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F06-speech-and-audio%2F07-text-to-speech", "m": 25}], "sd": [], "res": [{"kind": "video", "req": false, "label": "Text-to-speech and voice cloning course: the neural TTS revolution", "url": "https://www.youtube.com/watch?v=4Lbox-d0UcE", "m": 41, "yt": {"id": "4Lbox-d0UcE", "ch": "Valerio Velardo - The Sound of AI"}, "why": "A neural TTS course; watch the opening part for how text becomes audio in stages. Skim the rest."}, {"kind": "keep", "src": "aieng", "req": true, "label": "AI Engineering from Scratch, phase 6, lesson 07: Text-to-Speech", "m": 25, "why": "The pipeline the architecture diagrams draw.", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F06-speech-and-audio%2F07-text-to-speech"}, {"kind": "read", "req": false, "label": "The Scientist and Engineer's Guide to DSP, ch. 22: speech synthesis and recognition", "url": "http://www.dspguide.com/pdfbook.htm", "m": 15, "why": "The classical view of the same pipeline."}]},
  "w1c:2": {"read": [{"label": "The Scientist and Engineer's Guide to DSP, ch. 22, Audio Processing — what a synthesis pipeline needs learned versus fixed", "url": "http://www.dspguide.com/pdfbook.htm", "m": 10}, {"label": "Baseline: Text to speech, the short explainer", "url": "BASELINE.html#/audio/tts", "m": 3}, {"label": "Baseline: Voice cloning, the short explainer", "url": "BASELINE.html#/audio/voice-cloning", "m": 3}], "aieng": [{"label": "AI Engineering from Scratch, phase 6, lesson 07: Text-to-Speech", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F06-speech-and-audio%2F07-text-to-speech", "m": 15}], "sd": [], "res": [{"kind": "video", "req": false, "label": "How voice cloning works, explained easily", "url": "https://www.youtube.com/watch?v=qiKsbhxNCtQ", "m": 40, "yt": {"id": "qiKsbhxNCtQ", "ch": "Valerio Velardo - The Sound of AI"}, "why": "How a voice is cloned from a reference clip without retraining the synthesis model; watch the first half."}, {"kind": "keep", "src": "aieng", "req": true, "label": "AI Engineering from Scratch, phase 6, lesson 07: Text-to-Speech", "m": 15, "why": "Which stages are learned and which are fixed.", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F06-speech-and-audio%2F07-text-to-speech"}, {"kind": "read", "req": false, "label": "The Scientist and Engineer's Guide to DSP, ch. 22: what a synthesis pipeline needs learned versus fixed", "url": "http://www.dspguide.com/pdfbook.htm", "m": 10, "why": "The signal-processing side of the same split."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline: text to speech", "m": 3, "why": "The one-screen version.", "url": "BASELINE.html#/audio/tts"}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline: voice cloning", "m": 3, "why": "The one-screen version.", "url": "BASELINE.html#/audio/voice-cloning"}]},
  "w2a:0": {"read": [{"label": "Discord: How Discord Stores Trillions of Messages — the channel+time-bucket partition key, chapter 6 in production", "url": "https://discord.com/blog/how-discord-stores-trillions-of-messages", "m": 20}], "aieng": [], "sd": [], "res": [{"kind": "video", "req": true, "label": "Database sharding and partitioning", "url": "https://www.youtube.com/watch?v=wXvljefXyEo", "m": 24, "yt": {"id": "wXvljefXyEo", "ch": "Arpit Bhayani"}, "why": "Partitioning, partition keys and rebalancing in one pass, before or after the chapter."}, {"kind": "video", "req": false, "label": "Sharding in system design interviews with a Meta staff engineer", "url": "https://www.youtube.com/watch?v=L521gizea4s", "m": 31, "yt": {"id": "L521gizea4s", "ch": "Hello Interview"}, "why": "Choosing a shard key and handling skew in an interview setting. Watch the shard key section."}, {"kind": "keep", "src": "book", "req": true, "label": "DDIA, 2e: ch. 7 Sharding → Sharding of Key-Value Data → Skewed Workloads and Relieving Hot Spots", "book": "DDIA, 2e: ch. 7 Sharding → Sharding of Key-Value Data → Skewed Workloads and Relieving Hot Spots", "m": 25, "why": "Partition keys, hot spots and routing: the chapter itself."}, {"kind": "read", "req": false, "label": "Discord: How Discord stores trillions of messages", "url": "https://discord.com/blog/how-discord-stores-trillions-of-messages", "m": 20, "why": "A channel plus time-bucket partition key in production."}]},
  "w2a:1": {"read": [{"label": "Discord: How Discord Stores Trillions of Messages — the hot-channel-partition problem and its operational cost", "url": "https://discord.com/blog/how-discord-stores-trillions-of-messages", "m": 15}], "aieng": [], "sd": [], "figIdea": "A histogram of traffic per partition key (power-law skew) next to a histogram of traffic per hash bucket: hashing spreads key values evenly but the traffic riding on the hottest one is still concentrated.", "res": [{"kind": "clip", "req": true, "label": "Explainer: Postgres as the queue and scheduler", "url": "media/videos/alfred-postgres-backbone.mp4", "m": 4, "why": "Range and hash partitions in practice, and why every claim must filter on the partition key."}, {"kind": "video", "req": true, "label": "Avoiding rolling hot keys with Amazon DynamoDB", "url": "https://www.youtube.com/watch?v=jHx4psu1C0k", "m": 16, "yt": {"id": "jHx4psu1C0k", "ch": "Amazon Web Services"}, "why": "How a key that looks uniform concentrates traffic on one partition, and how to spread it."}, {"kind": "video", "req": false, "label": "How Discord stores trillions of messages", "url": "https://www.youtube.com/watch?v=O3PwuzCvAjI", "m": 8, "yt": {"id": "O3PwuzCvAjI", "ch": "ByteByteGo"}, "why": "Discord's hot partitions in a real system and what they changed."}, {"kind": "read", "req": true, "label": "Discord: How Discord stores trillions of messages", "url": "https://discord.com/blog/how-discord-stores-trillions-of-messages", "m": 15, "why": "The hot-channel partition problem and its operational cost."}]},
  "w2a:2": {"read": [{"label": "Dean & Barroso, The Tail at Scale — the fan-out and amplification argument", "url": "https://research.google/pubs/the-tail-at-scale/", "m": 20}], "aieng": [], "sd": [], "res": [{"kind": "read", "req": true, "label": "Dean and Barroso, The Tail at Scale (CACM, 2013)", "url": "https://research.google/pubs/the-tail-at-scale/", "m": 20, "why": "Why fan-out makes the slowest backend everyone's latency."}, {"kind": "read", "req": false, "label": "Latency numbers every programmer should know (interactive)", "url": "https://colin-scott.github.io/personal_website/research/interactive_latency.html", "m": 5, "why": "Put real numbers on the fan-out arithmetic."}]},
  "w2a:3": {"read": [{"book": "DDIA, 2e: ch. 7 Sharding → Sharding of Key-Value Data → Skewed Workloads and Relieving Hot Spots. Reread it while you defend a key", "m": 15}], "aieng": [], "sd": [], "res": [{"kind": "video", "req": true, "label": "Consistent hashing: algorithms you should know", "url": "https://www.youtube.com/watch?v=UF9Iqmg94tk", "m": 9, "yt": {"id": "UF9Iqmg94tk", "ch": "ByteByteGo"}, "why": "How keys map to nodes and what rebalancing costs."}, {"kind": "video", "req": false, "label": "Sharding in system design interviews with a Meta staff engineer", "url": "https://www.youtube.com/watch?v=L521gizea4s", "m": 31, "yt": {"id": "L521gizea4s", "ch": "Hello Interview"}, "why": "Shard key choice and skew, to argue against your own design. Watch the shard key section."}, {"kind": "keep", "src": "book", "req": true, "label": "DDIA, 2e: ch. 7 Sharding → Sharding of Key-Value Data → Skewed Workloads and Relieving Hot Spots. Reread it while you defend a key", "book": "DDIA, 2e: ch. 7 Sharding → Sharding of Key-Value Data → Skewed Workloads and Relieving Hot Spots. Reread it while you defend a key", "m": 15, "why": "Reread it while you defend a key."}]},
  "w2a:4": {"read": [{"label": "Discord: How Discord Stores Trillions of Messages — what they actually changed about their hottest channels", "url": "https://discord.com/blog/how-discord-stores-trillions-of-messages", "m": 15}], "aieng": [], "sd": [{"p": "scaling-writes", "t": "hot-partition", "why": "A single key at four percent of traffic is the textbook hot-partition case this technique names directly."}], "res": [{"kind": "video", "req": true, "label": "How Discord stores trillions of messages", "url": "https://www.youtube.com/watch?v=O3PwuzCvAjI", "m": 8, "yt": {"id": "O3PwuzCvAjI", "ch": "ByteByteGo"}, "why": "A real hot-partition story to borrow from when you pick a fix."}, {"kind": "video", "req": false, "label": "Avoiding rolling hot keys with Amazon DynamoDB", "url": "https://www.youtube.com/watch?v=jHx4psu1C0k", "m": 16, "yt": {"id": "jHx4psu1C0k", "ch": "Amazon Web Services"}, "why": "Splitting a hot key across partitions, and what it costs on reads."}, {"kind": "read", "req": true, "label": "Discord: How Discord stores trillions of messages", "url": "https://discord.com/blog/how-discord-stores-trillions-of-messages", "m": 15, "why": "What they changed about their hottest channels."}]},
  "w2b:0": {"read": [{"label": "Mathematics for Machine Learning — ch. 5, Vector Calculus, §5.2–5.3, the rules and the chain rule in print form", "url": "https://mml-book.github.io/book/mml-book.pdf", "m": 20}], "aieng": [{"label": "AI Engineering from Scratch, phase 1, lesson 05: Chain Rule and Autodiff", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F05-chain-rule-and-autodiff", "m": 25}], "sd": [], "res": [{"kind": "video", "req": true, "label": "The paradox of the derivative (chapter 2)", "url": "https://www.youtube.com/watch?v=9vKqVkMQHKk", "m": 17, "why": "The tiny-nudge picture of the derivative: instantaneous rate of change as a limit, not an average.", "yt": {"id": "9vKqVkMQHKk", "ch": "3Blue1Brown"}}, {"kind": "video", "req": true, "label": "Visualizing the chain rule and product rule (chapter 4)", "url": "https://www.youtube.com/watch?v=YG15m2VwSjA", "m": 16, "why": "The chapter to rewatch: product as growing strips, chain as scalings that multiply. Chapter 3 sits between these two in the playlist.", "yt": {"id": "YG15m2VwSjA", "ch": "3Blue1Brown"}}, {"kind": "read", "req": true, "label": "Dive into Deep Learning, 22.3.2: common derivatives and derivative rules", "url": "https://d2l.ai/chapter_appendix-mathematics-for-deep-learning/single-variable-calculus.html#derivative-rules", "m": 8, "why": "Chapter 3's content in print: the table of standard derivatives and the sum, product, quotient and chain rules on one page."}, {"kind": "read", "req": false, "label": "Dive into Deep Learning, 2.4.1: derivatives and differentiation", "url": "https://d2l.ai/chapter_preliminaries/calculus.html#derivatives-and-differentiation", "m": 8, "why": "The limit definition from chapter 2, with a worked numeric example of the shrinking nudge."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 1, lesson 05: Chain Rule and Autodiff", "m": 25, "why": "The chain rule as backpropagation.", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F05-chain-rule-and-autodiff"}], "figs": ["derivSquare"]},
  "w2b:1": {"read": [{"label": "Mathematics for Machine Learning — ch. 5, Vector Calculus, §5.2, Partial Differentiation and Gradients, worked rule examples", "url": "https://mml-book.github.io/book/mml-book.pdf", "m": 15}], "aieng": [], "sd": [], "res": [{"kind": "video", "req": true, "label": "Derivatives of polynomial functions: power rule, product rule, and quotient rule", "url": "https://www.youtube.com/watch?v=aL15O6rS9z0", "m": 12, "yt": {"id": "aL15O6rS9z0", "ch": "Professor Dave Explains"}, "why": "All three rules with worked examples you can pause and redo before the drill."}, {"kind": "read", "req": true, "label": "Khan Academy, unit 3 practice: power rule, then the product and quotient sets", "url": "https://www.khanacademy.org/math/ap-calculus-ab/ab-differentiation-1-new/ab-2-5/e/power-rule-intro", "m": 20, "why": "The drill itself, with instant checking; do fifteen or twenty on paper."}, {"kind": "read", "req": false, "label": "Dive into Deep Learning, 22.3.2.2: derivative rules", "url": "https://d2l.ai/chapter_appendix-mathematics-for-deep-learning/single-variable-calculus.html#derivative-rules", "m": 5, "why": "The same rules on one page to check your answers against."}, {"kind": "video", "req": false, "label": "Differentiation rules: power, product, quotient, chain", "url": "https://www.youtube.com/watch?v=esxNDR1epeo", "m": 10, "yt": {"id": "esxNDR1epeo", "ch": "MathReview101"}, "why": "The same rules side by side, including the chain rule, for when a problem nests one inside another."}], "figs": ["derivRules"]},
  "w2b:2": {"read": [{"label": "Mathematics for Machine Learning — ch. 5, Vector Calculus, the chain-rule section, to check your derivation only after you have an answer", "url": "https://mml-book.github.io/book/mml-book.pdf", "m": 10}], "aieng": [{"label": "AI Engineering from Scratch, phase 1, lesson 05: Chain Rule and Autodiff", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F05-chain-rule-and-autodiff", "m": 20}], "sd": [], "figIdea": "sigma(x) plotted with sigma(x)(1-sigma(x)) underneath: the derivative peaks where the forward value sits near 0.5 and flattens at the saturated ends.", "figs": ["sigmoidDerivative"], "res": [{"kind": "video", "req": true, "label": "Chain rule, with the power rule on a nested function", "url": "https://www.youtube.com/watch?v=0T0QrHO56qg", "m": 6, "why": "The tool the derivation needs, in six minutes: outer derivative times inner derivative, on a power of an expression.", "yt": {"id": "0T0QrHO56qg", "ch": "Khan Academy"}}, {"kind": "read", "req": false, "label": "Dive into Deep Learning, 5.1: sigmoid function and its derivative", "url": "https://d2l.ai/chapter_multilayer-perceptrons/mlp.html#sigmoid-function", "m": 5, "why": "Open it after you have your own answer: the result, the plot of the slope and the maximum of 0.25 at zero."}, {"kind": "video", "req": false, "label": "Derivative of the sigmoid function", "url": "https://www.youtube.com/watch?v=awjXaFR1jOM", "m": 6, "why": "A full derivation to compare with yours after you have tried. Look at how it reaches 1 − σ.", "yt": {"id": "awjXaFR1jOM", "ch": "CampusX"}}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 1, lesson 05: Chain Rule and Autodiff", "m": 20, "why": "Where sigma times one minus sigma shows up in backprop.", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F05-chain-rule-and-autodiff"}]},
  "w2b:3": {"read": [{"label": "Mathematics for Machine Learning — ch. 5, Vector Calculus, §5.3, Chain Rule", "url": "https://mml-book.github.io/book/mml-book.pdf", "m": 10}], "aieng": [{"label": "AI Engineering from Scratch, phase 1, lesson 05: Chain Rule and Autodiff", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F05-chain-rule-and-autodiff", "m": 15}], "sd": [], "res": [{"kind": "video", "req": true, "label": "Visualizing the chain rule and product rule (Essence of Calculus, chapter 4)", "url": "https://www.youtube.com/watch?v=YG15m2VwSjA", "m": 16, "why": "The chain rule as nudges passing through two functions, one variable.", "yt": {"id": "YG15m2VwSjA", "ch": "3Blue1Brown"}}, {"kind": "read", "req": true, "label": "Dive into Deep Learning, 2.4.4: the chain rule", "url": "https://d2l.ai/chapter_preliminaries/calculus.html#chain-rule", "m": 5, "why": "The rule written out, short."}, {"kind": "video", "req": false, "label": "Chain rule (Khan Academy)", "url": "https://www.youtube.com/watch?v=0T0QrHO56qg", "m": 6, "why": "More worked one-variable examples if it has not clicked.", "yt": {"id": "0T0QrHO56qg", "ch": "Khan Academy"}}, {"kind": "keep", "src": "site", "req": false, "label": "Next: partial derivatives and backprop, week 4", "url": "index.html#/s/w4b", "m": 0, "why": "Where the chain rule meets many inputs. Not needed for this step."}], "figs": ["chain"]},
  "w2c:0": {"read": [{"label": "Srivastava et al., Dropout: A Simple Way to Prevent Neural Networks from Overfitting — §2, the co-adaptation argument", "url": "https://jmlr.org/papers/v15/srivastava14a.html", "m": 15}], "aieng": [{"label": "AI Engineering from Scratch, phase 2, lesson 10: Bias-Variance", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F02-ml-fundamentals%2F10-bias-variance", "m": 20}], "sd": [], "figIdea": "A bias-variance curve (train vs. validation error against model complexity) with each of the four interventions marked at the point on the curve where it acts.", "figs": ["biasVarianceKnobs"], "res": [{"kind": "video", "req": true, "label": "Ridge vs lasso regression, visualized", "url": "https://www.youtube.com/watch?v=Xm2C_gTAl8c", "m": 10, "yt": {"id": "Xm2C_gTAl8c", "ch": "StatQuest with Josh Starmer"}, "why": "Why L2 shrinks weights toward zero and L1 sets some exactly to zero."}, {"kind": "video", "req": false, "label": "Understanding dropout", "url": "https://www.youtube.com/watch?v=ARq74QuavAo", "m": 8, "yt": {"id": "ARq74QuavAo", "ch": "DeepLearningAI"}, "why": "Dropout's mechanism: why removing units forces redundancy."}, {"kind": "read", "req": true, "label": "Srivastava et al., Dropout: A Simple Way to Prevent Neural Networks from Overfitting, section 2", "url": "https://jmlr.org/papers/v15/srivastava14a.html", "m": 15, "why": "The co-adaptation argument for why dropout works."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 2, lesson 10: Bias-Variance", "m": 20, "why": "Why each intervention trades variance for bias.", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F02-ml-fundamentals%2F10-bias-variance"}]},
  "w2c:1": {"read": [{"label": "Srivastava et al., Dropout — §3, practical guidance on where and how much to apply it", "url": "https://jmlr.org/papers/v15/srivastava14a.html", "m": 10}], "aieng": [{"label": "AI Engineering from Scratch, phase 2, lesson 10: Bias-Variance", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F02-ml-fundamentals%2F10-bias-variance", "m": 15}], "sd": [], "res": [{"kind": "video", "req": true, "label": "Machine learning fundamentals: bias and variance", "url": "https://www.youtube.com/watch?v=EuBBz3bI-aA", "m": 7, "yt": {"id": "EuBBz3bI-aA", "ch": "StatQuest with Josh Starmer"}, "why": "Overfitting as variance, to decide which fix matches the problem."}, {"kind": "video", "req": false, "label": "Regularization in a neural network: dealing with overfitting", "url": "https://www.youtube.com/watch?v=EehRcPo1M-Q", "m": 12, "yt": {"id": "EehRcPo1M-Q", "ch": "AssemblyAI"}, "why": "L2, dropout and early stopping compared for a neural network."}, {"kind": "read", "req": true, "label": "Srivastava et al., Dropout, section 3", "url": "https://jmlr.org/papers/v15/srivastava14a.html", "m": 10, "why": "Where and how much dropout to apply."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 2, lesson 10: Bias-Variance", "m": 15, "why": "Pick the intervention by which side of the tradeoff you are on.", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F02-ml-fundamentals%2F10-bias-variance"}]},
  "w3a:0": {"read": [{"label": "ScyllaDB glossary: log-structured merge tree, the write-amplification vs read-amplification tradeoff", "url": "https://www.scylladb.com/glossary/log-structured-merge-tree/", "m": 8}, {"book": "DDIA, 2e: ch. 4 Storage and Retrieval → Storage and Indexing for OLTP → Comparing B-Trees and LSM-Trees: why writes are cheap in one and reads in the other", "m": 25}], "aieng": [], "sd": [{"p": "scaling-writes", "t": "write-optimized", "why": "LSM-trees turn random writes into sequential ones, the technique behind write-optimized storage engines."}, {"p": "search", "t": "inverted", "why": "The same storage-and-retrieval chapter covers inverted indexes, the base structure behind the search pattern."}], "figIdea": "LSM-tree write path (memtable to SSTable, background compaction) side by side with a B-tree write path, showing where each spends its cost.", "res": [{"kind": "video", "req": true, "label": "The secret sauce behind NoSQL: LSM tree", "url": "https://www.youtube.com/watch?v=I6jB0nM9SKU", "m": 8, "yt": {"id": "I6jB0nM9SKU", "ch": "ByteByteGo"}, "why": "How an LSM tree writes and reads, the other half of the chapter besides B-trees."}, {"kind": "video", "req": false, "label": "How databases actually store your data: B-trees vs LSM trees", "url": "https://www.youtube.com/watch?v=Q9xD4J3tezw", "m": 12, "yt": {"id": "Q9xD4J3tezw", "ch": "ByteMonk"}, "why": "B-trees and LSM trees side by side, with the trade-off each one makes."}, {"kind": "keep", "src": "book", "req": true, "label": "DDIA, 2e: ch. 4 Storage and Retrieval → Storage and Indexing for OLTP → Comparing B-Trees and LSM-Trees: why writes are cheap in one and reads in the other", "book": "DDIA, 2e: ch. 4 Storage and Retrieval → Storage and Indexing for OLTP → Comparing B-Trees and LSM-Trees: why writes are cheap in one and reads in the other", "m": 25, "why": "The comparison the step is about."}, {"kind": "read", "req": false, "label": "ScyllaDB glossary: log-structured merge tree", "url": "https://www.scylladb.com/glossary/log-structured-merge-tree/", "m": 8, "why": "The write versus read amplification tradeoff in one page."}]},
  "w3a:1": {"read": [{"label": "System design primer: back-of-the-envelope calculations, the powers-of-two and latency tables", "url": "https://github.com/donnemartin/system-design-primer#back-of-the-envelope-estimations", "m": 10}], "aieng": [], "sd": [], "res": [{"kind": "video", "req": true, "label": "Latency numbers every programmer should know: 1000x slow-down", "url": "https://www.youtube.com/watch?v=4JSN0VpEv2I", "m": 7, "yt": {"id": "4JSN0VpEv2I", "ch": "Gaurav Sen"}, "why": "Cache, memory, SSD and network latency on one scale."}, {"kind": "video", "req": false, "label": "Back-of-the-envelope estimation and capacity planning", "url": "https://www.youtube.com/watch?v=UC5xf8FbdJc", "m": 9, "yt": {"id": "UC5xf8FbdJc", "ch": "ByteByteGo"}, "why": "How to turn those numbers into capacity estimates."}, {"kind": "read", "req": true, "label": "Latency numbers every programmer should know (interactive)", "url": "https://colin-scott.github.io/personal_website/research/interactive_latency.html", "m": 5, "why": "The full table, with a slider through the years."}, {"kind": "read", "req": false, "label": "System design primer: back-of-the-envelope estimations", "url": "https://github.com/donnemartin/system-design-primer#back-of-the-envelope-estimations", "m": 10, "why": "The powers-of-two and latency tables."}]},
  "w3a:2": {"read": [{"label": "AWS: what object storage is, and why it suits infrequently-accessed bulk data over a database", "url": "https://aws.amazon.com/what-is/object-storage/", "m": 8}], "aieng": [], "sd": [{"p": "large-blobs", "t": "metadata-split", "why": "Keeping queryable metadata in a database while the trace itself sits in object storage is the metadata-split technique this step is really choosing."}, {"p": "large-blobs", "t": "presigned", "why": "Object storage is built around presigned URLs and multipart uploads rather than query access patterns."}], "figIdea": "Two-axis diagram: write frequency vs read pattern (bulk vs point query), with object storage and a database each occupying their corner.", "res": [{"kind": "video", "req": true, "label": "Object storage in system design interviews with an ex-Meta staff engineer", "url": "https://www.youtube.com/watch?v=RvaMHMxHjp4", "m": 13, "yt": {"id": "RvaMHMxHjp4", "ch": "Hello Interview"}, "why": "When blobs belong in object storage and when a database is the right place."}, {"kind": "video", "req": false, "label": "What is object storage?", "url": "https://www.youtube.com/watch?v=ZfTOQJlLsAs", "m": 11, "yt": {"id": "ZfTOQJlLsAs", "ch": "IBM Technology"}, "why": "What object storage is and how it differs from block and file storage."}, {"kind": "read", "req": true, "label": "AWS: what is object storage", "url": "https://aws.amazon.com/what-is/object-storage/", "m": 8, "why": "Why bulk, rarely read data suits object storage over a database."}]},
  "w3a:3": {"read": [{"label": "System design primer: back-of-the-envelope calculations, applying the powers-of-two table to a real number", "url": "https://github.com/donnemartin/system-design-primer#back-of-the-envelope-estimations", "m": 10}], "aieng": [], "sd": [], "res": [{"kind": "clip", "req": false, "label": "Explainer: NotebookLM, a design in five minutes", "url": "media/videos/notebooklm-system-design.mp4", "m": 5, "why": "The capacity maths picking the design (whole notebook against retrieval, about 30x), then the rest of a worked design, step by step."}, {"kind": "video", "req": true, "label": "Back-of-the-envelope estimation and capacity planning", "url": "https://www.youtube.com/watch?v=UC5xf8FbdJc", "m": 9, "yt": {"id": "UC5xf8FbdJc", "ch": "ByteByteGo"}, "why": "The method for sizing from per-item bytes to a total."}, {"kind": "video", "req": false, "label": "Back of the envelope storage estimates", "url": "https://www.youtube.com/watch?v=eR5pIYfxKgY", "m": 8, "yt": {"id": "eR5pIYfxKgY", "ch": "TechPrep"}, "why": "A storage estimate worked from per-item size to total."}, {"kind": "read", "req": true, "label": "System design primer: back-of-the-envelope estimations", "url": "https://github.com/donnemartin/system-design-primer#back-of-the-envelope-estimations", "m": 10, "why": "Apply the powers-of-two table to a real number."}]},
  "w3a:4": {"read": [{"label": "Interactive latency numbers every programmer should know, to sanity-check the arithmetic", "url": "https://colin-scott.github.io/personal_website/research/interactive_latency.html", "m": 3}], "aieng": [], "sd": [], "res": [{"kind": "video", "req": true, "label": "Back of the envelope storage estimates", "url": "https://www.youtube.com/watch?v=eR5pIYfxKgY", "m": 8, "yt": {"id": "eR5pIYfxKgY", "ch": "TechPrep"}, "why": "Per item, per day, per year: the same shape as the check."}, {"kind": "video", "req": false, "label": "Capacity planning and estimation: how much data does YouTube store daily?", "url": "https://www.youtube.com/watch?v=0myM0k1mjZw", "m": 14, "yt": {"id": "0myM0k1mjZw", "ch": "Gaurav Sen"}, "why": "A full worked storage estimate to compare your arithmetic against."}, {"kind": "read", "req": true, "label": "Latency numbers every programmer should know (interactive)", "url": "https://colin-scott.github.io/personal_website/research/interactive_latency.html", "m": 3, "why": "To sanity-check the arithmetic."}]},
  "w3b:0": {"read": [{"label": "Mathematics for Machine Learning, ch. 2, Linear Algebra: vectors, spans and linear maps, the textbook companion to the video series", "url": "https://mml-book.github.io/book/mml-book.pdf", "m": 20}], "aieng": [{"label": "AI Engineering from Scratch, phase 1, lesson 01: linear algebra intuition", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F01-linear-algebra-intuition", "m": 15}, {"label": "AI Engineering from Scratch, phase 1, lesson 03: matrix transformations", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F03-matrix-transformations", "m": 15}], "sd": [], "res": [{"kind": "video", "req": true, "label": "Linear transformations and matrices", "url": "https://www.youtube.com/watch?v=kYB8IZa5AuE", "m": 11, "why": "Chapter 3: a matrix as the landing places of the basis vectors. Chapters 1, 2 and 4 in the playlist cover vectors, span and composition.", "yt": {"id": "kYB8IZa5AuE", "ch": "3Blue1Brown"}}, {"kind": "read", "req": true, "label": "Dive into Deep Learning, 22.1.4: geometry of linear transformations", "url": "https://d2l.ai/chapter_appendix-mathematics-for-deep-learning/geometry-linear-algebraic-ops.html#geometry-of-linear-transformations", "m": 8, "why": "The same argument in print: Av as x times Aî plus y times Aĵ, worked on the matrix [[1, 2], [−1, 3]]."}, {"kind": "video", "req": true, "label": "Eigenvectors and eigenvalues", "url": "https://www.youtube.com/watch?v=PFDu9oVAE-g", "m": 18, "why": "Chapter 14: the direction a transformation only stretches. Worth the extra chapter. Stop where the video starts solving det(A − λI) = 0; take the geometric picture only (the determinant is how much area scales, not needed this week).", "yt": {"id": "PFDu9oVAE-g", "ch": "3Blue1Brown"}}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 1, lesson 01: linear algebra intuition", "m": 15, "why": "The same ideas in code.", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F01-linear-algebra-intuition"}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 1, lesson 03: matrix transformations", "m": 15, "why": "Matrices as transformations, in code.", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F03-matrix-transformations"}], "figs": ["gridTransform", "eigen"]},
  "w3b:1": {"read": [{"label": "Mathematics for Machine Learning, ch. 3, Analytic Geometry: inner products and norms, the section that derives cosine similarity", "url": "https://mml-book.github.io/book/mml-book.pdf", "m": 15}], "aieng": [{"label": "AI Engineering from Scratch, phase 1, lesson 14: norms and distances", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F14-norms-and-distances", "m": 15}], "sd": [{"p": "search", "t": "vector", "why": "Cosine similarity is the scoring function behind vector search, one entry in this pattern."}], "figIdea": "Two vectors with the angle between them marked, showing the dot product split into magnitude times cosine, then the magnitudes normalised away.", "res": [{"kind": "video", "req": true, "label": "Dot product and angle between two vectors proof", "url": "https://www.youtube.com/watch?v=bbBGgHDhmVg", "m": 8, "why": "Where a · b = |a||b| cos θ comes from, which is the step the derivation starts at.", "yt": {"id": "bbBGgHDhmVg", "ch": "Virtually Passed"}}, {"kind": "read", "req": true, "label": "Dive into Deep Learning, 22.1.2: dot products and angles", "url": "https://d2l.ai/chapter_appendix-mathematics-for-deep-learning/geometry-linear-algebraic-ops.html#dot-products-and-angles", "m": 8, "why": "The angle formula, then the cosine similarity subsection: the same division, its range from −1 to 1, and why the angle is the useful part."}, {"kind": "video", "req": false, "label": "Cosine Similarity, Clearly Explained", "url": "https://www.youtube.com/watch?v=e9U0QAFbfLI", "m": 11, "why": "The score used on real vectors, and how to read its values.", "yt": {"id": "e9U0QAFbfLI", "ch": "StatQuest with Josh Starmer"}}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 1, lesson 14: norms and distances", "m": 15, "why": "Cosine, dot and Euclidean side by side.", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F14-norms-and-distances"}], "figs": ["vectors"]},
  "w3b:2": {"read": [{"label": "Mathematics for Machine Learning, ch. 2, Linear Algebra: matrix multiplication shapes and the transpose-reverses-order identity", "url": "https://mml-book.github.io/book/mml-book.pdf", "m": 15}], "aieng": [{"label": "AI Engineering from Scratch, phase 1, lesson 02: vectors and matrices operations", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F02-vectors-matrices-operations", "m": 15}], "sd": [], "res": [{"kind": "video", "req": true, "label": "(AB)^T = B^T A^T", "url": "https://www.youtube.com/watch?v=Uri_d6o5KNs", "m": 6, "why": "The reversal worked entry by entry, the same proof as the equations above.", "yt": {"id": "Uri_d6o5KNs", "ch": "MH1200"}}, {"kind": "read", "req": true, "label": "Dive into Deep Learning, 2.3: matrix-matrix multiplication", "url": "https://d2l.ai/chapter_preliminaries/linear-algebra.html#matrixmatrix-multiplication", "m": 5, "why": "The shape rule for A (n by k) times B (k by m), and each entry as a row of A against a column of B."}, {"kind": "video", "req": false, "label": "Matrix multiplication as composition", "url": "https://www.youtube.com/watch?v=XkY2DOUCWMU", "m": 10, "why": "Why a product is defined only when the inner sizes match: the first matrix must accept what the second produces.", "yt": {"id": "XkY2DOUCWMU", "ch": "3Blue1Brown"}}, {"kind": "read", "req": false, "label": "Wikipedia, Transpose: the Products section", "url": "https://en.wikipedia.org/wiki/Transpose#Products", "m": 3, "why": "The identity stated, and its extension to any number of matrices."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 1, lesson 02: vectors and matrices operations", "m": 15, "why": "The same shape rules in code.", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F02-vectors-matrices-operations"}], "figs": ["shapesTranspose"]},
  "w3b:3": {"read": [{"label": "Mathematics for Machine Learning, ch. 4, Matrix Decompositions: eigenvalues and eigenvectors, the geometric definition", "url": "https://mml-book.github.io/book/mml-book.pdf", "m": 15}], "aieng": [{"label": "AI Engineering from Scratch, phase 1, lesson 01: linear algebra intuition", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F01-linear-algebra-intuition", "m": 10}], "sd": [], "res": [{"kind": "video", "req": true, "label": "Eigenvectors and eigenvalues", "url": "https://www.youtube.com/watch?v=PFDu9oVAE-g", "m": 18, "why": "The geometric picture: a direction the transformation only stretches, with the line it stays on drawn out.", "yt": {"id": "PFDu9oVAE-g", "ch": "3Blue1Brown"}}, {"kind": "read", "req": true, "label": "Dive into Deep Learning, 22.2: eigendecompositions, the opening example", "url": "https://d2l.ai/chapter_appendix-mathematics-for-deep-learning/eigendecomposition.html#eigendecompositions", "m": 4, "why": "The diag(2, −1) example in print: which vectors stay on their line, and the factors 2 and −1 they are stretched by. Stop at Finding Eigenvalues."}, {"kind": "video", "req": false, "label": "What eigenvalues and eigenvectors mean geometrically", "url": "https://www.youtube.com/watch?v=4wTHFmZPhT0", "m": 10, "why": "A shorter second telling of the same picture, with examples of the sign of the eigenvalue.", "yt": {"id": "4wTHFmZPhT0", "ch": "Dr. Trefor Bazett"}}, {"kind": "read", "req": false, "label": "Dive into Deep Learning, 22.2: the growth of iterated maps", "url": "https://d2l.ai/chapter_appendix-mathematics-for-deep-learning/eigendecomposition.html#a-useful-application-the-growth-of-iterated-maps", "m": 10, "why": "Why repeated application of a matrix is governed by its eigenvalues, the stability half of the lead."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 1, lesson 01: linear algebra intuition", "m": 10, "why": "Eigenvectors in code.", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F01-linear-algebra-intuition"}], "figs": ["eigen"]},
  "w3b:4": {"read": [], "aieng": [{"label": "AI Engineering from Scratch, phase 1, lesson 02: vectors and matrices operations", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F02-vectors-matrices-operations", "m": 15}], "sd": [], "res": [{"kind": "video", "req": true, "label": "How to multiply matrices with different dimensions", "url": "https://www.youtube.com/watch?v=RYQh-AMzrso", "m": 8, "why": "Many worked shape checks, including products that are undefined. Pause before each answer and say the shape first.", "yt": {"id": "RYQh-AMzrso", "ch": "PreMath"}}, {"kind": "read", "req": true, "label": "Dive into Deep Learning, 2.3: matrix-matrix multiplication", "url": "https://d2l.ai/chapter_preliminaries/linear-algebra.html#matrixmatrix-multiplication", "m": 5, "why": "A (n by k) times B (k by m) gives n by m, and each entry as a dot product. Then the same rule in PyTorch."}, {"kind": "read", "req": false, "label": "PyTorch docs: torch.matmul", "url": "https://docs.pytorch.org/docs/stable/generated/torch.matmul.html", "m": 8, "why": "The shape rules for 1D, 2D and batched inputs, the cases behind a real shape error."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 1, lesson 02: vectors and matrices operations", "m": 15, "why": "Shapes in code.", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F02-vectors-matrices-operations"}], "figs": ["numpyShapes"]},
  "w3c:0": {"read": [{"label": "Julius O. Smith, Mathematics of the DFT: the sampling theorem, why a rate of N represents frequencies up to N/2", "url": "https://ccrma.stanford.edu/~jos/mdft/Sampling_Theorem.html", "m": 12}], "aieng": [{"label": "AI Engineering from Scratch, phase 6, lesson 01: audio fundamentals", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F06-speech-and-audio%2F01-audio-fundamentals", "m": 20}], "sd": [], "figIdea": "A waveform sampled at rate N, with the frequencies it can represent shaded up to N/2 and the aliased region above it shaded differently.", "figs": ["nyquistBand"], "res": [{"kind": "video", "req": true, "label": "What is aliasing and the Nyquist theorem?", "url": "https://www.youtube.com/watch?v=IZJQXlbm2dU", "m": 4, "why": "The exact question in four minutes: what Nyquist limits and what aliasing does above it.", "yt": {"id": "IZJQXlbm2dU", "ch": "AwesomeAcoustics in English"}}, {"kind": "read", "req": true, "label": "Wikipedia, Aliasing: Folding", "url": "https://en.wikipedia.org/wiki/Aliasing#Folding", "m": 6, "why": "A tone at 0.6 of the rate is recorded at 0.4, a mirror around half the rate. Read only the Folding section."}, {"kind": "video", "req": false, "label": "Audio bit depth and sample rate explained", "url": "https://www.youtube.com/watch?v=xJKypZXc3B4", "m": 7, "why": "What the rate changes and what bit depth changes, for the last part of the step.", "yt": {"id": "xJKypZXc3B4", "ch": "iZotope, Inc."}}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 6, lesson 01: audio fundamentals", "m": 20, "why": "Sample rate and bit depth in code.", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F06-speech-and-audio%2F01-audio-fundamentals"}]},
  "w3c:1": {"read": [{"label": "Julius O. Smith, Digital Audio Resampling: what changing rate actually costs, bandlimited interpolation and quantization tradeoffs", "url": "https://ccrma.stanford.edu/~jos/resample/", "m": 15}], "aieng": [{"label": "AI Engineering from Scratch, phase 6, lesson 01: audio fundamentals", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F06-speech-and-audio%2F01-audio-fundamentals", "m": 10}], "sd": [], "figIdea": "The pipeline's four sample rates on one timeline (corpus 24k, WavLM 16k, MioCodec 44.1k, Sarvam 22.05k) with the resample points marked.", "res": [{"kind": "video", "req": true, "label": "Audio transposed, chipmunk sound from wrong sample rate", "url": "https://www.youtube.com/watch?v=zJMWDgf4TEs", "m": 6, "why": "The wrong-rate shift heard: the same readings played at a different rate scale every pitch by one ratio.", "yt": {"id": "zJMWDgf4TEs", "ch": "BenoniStudio"}}, {"kind": "read", "req": true, "label": "Wikipedia, Sample-rate conversion: Techniques", "url": "https://en.wikipedia.org/wiki/Sample-rate_conversion#Techniques", "m": 3, "why": "The L over M recipe for changing rate (insert zeros, low-pass at half the lower rate, keep every M-th reading), and so what it costs."}, {"kind": "video", "req": false, "label": "Understanding aliasing in digital downsampling", "url": "https://www.youtube.com/watch?v=catAIpeJzB4", "m": 10, "why": "Why going to a lower rate needs a filter first, which is where the cost lives.", "yt": {"id": "catAIpeJzB4", "ch": "Iain Explains Signals, Systems, and Digital Comms"}}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 6, lesson 01: audio fundamentals", "m": 10, "why": "Why the rate must match the model.", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F06-speech-and-audio%2F01-audio-fundamentals"}], "figs": ["aliasRead"]},
  "w3c:2": {"read": [{"label": "scipy.signal.resample documentation: resampling a signal to a different rate via the Fourier method", "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.resample.html", "m": 8}], "aieng": [{"label": "AI Engineering from Scratch, phase 6, lesson 02: spectrograms and mel features", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F06-speech-and-audio%2F02-spectrograms-mel-features", "m": 20}], "sd": [], "res": [{"kind": "video", "req": true, "label": "Understanding aliasing in digital downsampling", "url": "https://www.youtube.com/watch?v=catAIpeJzB4", "m": 10, "why": "What the downsampling filter does to the spectrum, which is the cliff you are looking for.", "yt": {"id": "catAIpeJzB4", "ch": "Iain Explains Signals, Systems, and Digital Comms"}}, {"kind": "read", "req": true, "label": "scipy.signal.resample documentation", "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.resample.html", "m": 8, "why": "Resampling by the Fourier method, the call you will use."}, {"kind": "read", "req": false, "label": "Wikipedia, Sample-rate conversion: Techniques", "url": "https://en.wikipedia.org/wiki/Sample-rate_conversion#Techniques", "m": 3, "why": "Low-pass at half the lower rate before dropping readings, which is why the edge sits at 8 kHz."}, {"kind": "video", "req": false, "label": "Seeing voices, part 1: intro to spectrograms", "url": "https://www.youtube.com/watch?v=37zCgCdV468", "m": 9, "why": "Reading a spectrogram, for plotting and interpreting the spectra.", "yt": {"id": "37zCgCdV468", "ch": "Jay Alammar"}}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 6, lesson 02: spectrograms and mel features", "m": 20, "why": "Plotting spectra to find the cliff.", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F06-speech-and-audio%2F02-spectrograms-mel-features"}], "figs": ["resampleSpectra"]},
  "w4a:0": {"read": [{"label": "Google Research, \"The Tail at Scale\" (Dean & Barroso): the tail-tolerant techniques section", "url": "https://research.google/pubs/the-tail-at-scale/", "m": 20}], "aieng": [], "sd": [{"p": "reliability", "t": "timeouts-retries", "why": "Every remote call in an unreliable network needs a bounded timeout and retry, or one hung node stalls all its callers."}, {"p": "reliability", "t": "circuit-breaker", "why": "Trips fast on a degraded dependency instead of letting every caller discover the same partial failure the slow way."}], "figIdea": "A request fanning out to many backends with one slow straggler shown dragging the whole response's p99 latency up.", "res": [{"kind": "clip", "req": true, "label": "Explainer: shipping safely", "url": "media/videos/alfred-shipping.mp4", "m": 4, "why": "Gates, deploying the tested commit, dials at zero and a kill switch with no deploy: fault tolerance in how changes land."}, {"kind": "video", "req": true, "label": "Distributed Systems 2.4: Fault tolerance", "url": "https://www.youtube.com/watch?v=43TDfUNsM3E", "m": 9, "yt": {"id": "43TDfUNsM3E", "ch": "Martin Kleppmann"}, "why": "Kleppmann on partial failure and what fault tolerance means in distributed systems."}, {"kind": "video", "req": false, "label": "Distributed Systems 3.2: Clock synchronisation", "url": "https://www.youtube.com/watch?v=mAyW-4LeXZo", "m": 16, "yt": {"id": "mAyW-4LeXZo", "ch": "Martin Kleppmann"}, "why": "Kleppmann on unreliable clocks and synchronisation, the chapter 9 clock material."}, {"kind": "keep", "src": "book", "req": true, "label": "DDIA, 2e: ch. 9 The Trouble with Distributed Systems; ch. 12 Stream Processing → Fault Tolerance → Idempotence", "book": "DDIA, 2e: ch. 9 The Trouble with Distributed Systems; ch. 12 Stream Processing → Fault Tolerance → Idempotence", "m": 30, "why": "Partial failure and idempotence, the two ideas the week rests on."}, {"kind": "read", "req": false, "label": "Dean and Barroso, The Tail at Scale (CACM, 2013)", "url": "https://research.google/pubs/the-tail-at-scale/", "m": 20, "why": "The tail-tolerant techniques section."}]},
  "w4a:1": {"read": [{"label": "Marc Brooker, \"Jitter: Making Things Better With Randomness\"", "url": "https://brooker.co.za/blog/2015/03/21/backoff.html", "m": 10}], "aieng": [], "sd": [{"p": "reliability", "t": "timeouts-retries", "why": "Backoff and jitter are the concrete shape a retry policy takes once retries are accepted as necessary but dangerous."}, {"p": "scaling-writes", "t": "load-shedding", "why": "When backoff alone isn't enough to stop a synchronized retry wave, shedding load at the edge is the next lever."}], "figIdea": "Load-over-time chart comparing synchronized retries (spiky, growing) against jittered retries (smoothed, decaying).", "res": [{"kind": "clip", "req": true, "label": "Explainer: serverless edge functions in production", "url": "media/videos/alfred-edge-functions.mp4", "m": 4, "why": "Wall clocks, cold starts and a duplicate reply caused by a caller timing out first: retries and timeouts in a real system."}, {"kind": "video", "req": true, "label": "Retry storms explained: exponential backoff with jitter", "url": "https://www.youtube.com/watch?v=WjEmM1Jy79M", "m": 2, "why": "Why synchronised retries recreate the spike, and what jitter changes.", "yt": {"id": "WjEmM1Jy79M", "ch": "SystemDR - Scalable System Design "}}, {"kind": "read", "req": true, "label": "AWS Architecture Blog: exponential backoff and jitter", "url": "https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/", "m": 10, "why": "The simulations that show full jitter beating plain backoff."}, {"kind": "read", "req": false, "label": "Brooker, Jitter: making things better with randomness", "url": "https://brooker.co.za/blog/2015/03/21/backoff.html", "m": 8, "why": "Why randomness spreads load better than a fixed delay."}]},
  "w4a:2": {"read": [{"label": "Stripe, \"Designing robust and predictable APIs with idempotency\"", "url": "https://stripe.com/blog/idempotency", "m": 12}], "aieng": [], "sd": [{"v": "voice-agent", "a": "deepdives", "why": "Applied: a voice platform retries tenant tool calls on timeout, so each call carries an idempotency key; see the tool-call dive."}, {"p": "multi-step", "t": "idempotency", "why": "The general property this step asks you to generalise: any operation, not just payments, needs a safe-to-repeat contract under at-least-once delivery."}, {"p": "multi-step", "t": "outbox", "why": "Pairs with idempotency: the outbox guarantees the side effect is enqueued once, so idempotency only has to handle duplicate delivery, not duplicate creation."}], "res": [{"kind": "clip", "req": true, "label": "Explainer: long-running workers", "url": "media/videos/alfred-containers.mp4", "m": 4, "why": "Poll, claim, heartbeat, drain: how fencing and graceful shutdown stop a deploy from running a job twice."}, {"kind": "video", "req": true, "label": "Idempotency: what it is and how to implement it", "url": "https://www.youtube.com/watch?v=XAccGbtl3Z8", "m": 9, "why": "An idempotency key, the stored result, and the replay path.", "yt": {"id": "XAccGbtl3Z8", "ch": "Alex Hyett"}}, {"kind": "read", "req": true, "label": "AWS Builders' Library: making retries safe with idempotent APIs", "url": "https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/", "m": 20, "why": "The general form, beyond payments."}, {"kind": "video", "req": false, "label": "Why external APIs break idempotency", "url": "https://www.youtube.com/watch?v=5_DyX3PnKxg", "m": 12, "why": "When your own handler is idempotent but the call it makes is not.", "yt": {"id": "5_DyX3PnKxg", "ch": "CodeOpinion"}}, {"kind": "read", "req": false, "label": "Stripe: designing robust and predictable APIs with idempotency", "url": "https://stripe.com/blog/idempotency", "m": 10, "why": "The idempotency key as a practical API contract."}]},
  "w4a:3": {"read": [{"label": "Conduktor, \"Dead Letter Queues for Error Handling\": transient vs. persistent failure classification", "url": "https://www.conduktor.io/glossary/dead-letter-queues-for-error-handling", "m": 8}], "aieng": [], "sd": [{"p": "long-running", "t": "retries-dlq", "why": "The three percent that fail deterministically belong in a dead-letter queue immediately; only the coin-flip failures should spend a retry budget."}, {"p": "multi-step", "t": "idempotency", "why": "Replaying a job after a retry is only safe if the job itself is idempotent, or the replay creates a second real effect."}], "res": [{"kind": "video", "req": true, "label": "Idempotency - What it is and How to Implement it", "url": "https://www.youtube.com/watch?v=XAccGbtl3Z8", "m": 9, "yt": {"id": "XAccGbtl3Z8", "ch": "Alex Hyett"}, "why": "What idempotency is and how to implement it so a retried replay does not run twice."}, {"kind": "video", "req": false, "label": "Deep dive into Dead-Letter Queues", "url": "https://www.youtube.com/watch?v=xAYthoT7Sk0", "m": 16, "yt": {"id": "xAYthoT7Sk0", "ch": "Software Developer Diaries"}, "why": "Dead-letter queues in depth: where a deterministically failing message should go."}, {"kind": "read", "req": true, "label": "Conduktor: dead letter queues for error handling", "url": "https://www.conduktor.io/glossary/dead-letter-queues-for-error-handling", "m": 10, "why": "Transient against permanent failure, and where each goes."}]},
  "w4a:4": {"read": [{"label": "Google SRE Book, ch. 22, \"Addressing Cascading Failures\": the retry-amplification section", "url": "https://sre.google/sre-book/addressing-cascading-failures/", "m": 15}], "aieng": [], "sd": [{"v": "voice-agent", "a": "deepdives", "why": "Applied: a slow model provider hits every live call at once; see the breaker and failover dive in the voice platform design."}, {"p": "reliability", "t": "circuit-breaker", "why": "Cutting off calls to a struggling dependency is exactly the mechanism that stops a retry storm from finishing it off."}, {"p": "reliability", "t": "degradation", "why": "Serving a reduced response instead of retrying preserves the capacity the service needs to recover."}], "res": [{"kind": "read", "req": true, "label": "Google SRE book: addressing cascading failures", "url": "https://sre.google/sre-book/addressing-cascading-failures/", "m": 25, "why": "Retry amplification and how overload feeds itself."}, {"kind": "video", "req": false, "label": "Retry storms explained: exponential backoff with jitter", "url": "https://www.youtube.com/watch?v=WjEmM1Jy79M", "m": 2, "why": "The retry wave in two minutes.", "yt": {"id": "WjEmM1Jy79M", "ch": "SystemDR - Scalable System Design "}}]},
  "w4b:2": {"read": [{"label": "3Blue1Brown, written companion to \"Gradient descent, how neural networks learn\"", "url": "https://www.3blue1brown.com/lessons/gradient-descent", "m": 10}], "aieng": [{"label": "AI Engineering from Scratch, phase 01, lesson 05: chain-rule-and-autodiff", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F05-chain-rule-and-autodiff", "m": 25}], "sd": [], "res": [{"kind": "video", "req": true, "label": "Backpropagation, intuitively | Deep Learning Chapter 3", "url": "https://www.youtube.com/watch?v=Ilg3gGewQ5U", "m": 13, "why": "The plain-English form of backprop: each weight's nudge, and the error handed back layer by layer. Watch this before the calculus.", "yt": {"id": "Ilg3gGewQ5U", "ch": "3Blue1Brown"}}, {"kind": "video", "req": true, "label": "Backpropagation calculus | Deep Learning Chapter 4", "url": "https://www.youtube.com/watch?v=tIeHLnjs5U8", "m": 11, "why": "The same story written as the chain rule on a chain of single neurons. The payoff of weeks two to four.", "yt": {"id": "tIeHLnjs5U8", "ch": "3Blue1Brown"}}, {"kind": "read", "req": false, "label": "3Blue1Brown: written companion to gradient descent, how neural networks learn", "url": "https://www.3blue1brown.com/lessons/gradient-descent", "m": 10, "why": "Chapter 2 as text: the cost and the gradient that backprop is computing. Read it if chapter 2 is not fresh."}, {"kind": "keep", "src": "course", "req": false, "label": "3Blue1Brown, Neural networks series, chapters 1 to 4", "url": "https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi", "m": 65, "why": "The full series, with chapters 1 and 2 as well."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 01, lesson 05: chain-rule-and-autodiff", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F05-chain-rule-and-autodiff", "m": 25, "why": "The matching lesson, worked through in code."}], "figs": ["chain"]},
  "w4b:0": {"read": [{"label": "Mathematics for Machine Learning, ch. 5, Vector Calculus (partial derivatives and the gradient)", "url": "https://mml-book.github.io/book/mml-book.pdf", "m": 20}], "aieng": [{"label": "AI Engineering from Scratch, phase 01, lesson 04: calculus-for-ml", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F04-calculus-for-ml", "m": 25}], "sd": [], "figIdea": "A 3D surface with a gradient-vector arrow at one point, showing steepest ascent, and its negation as the descent direction.", "figs": ["gradientVector"], "res": [{"kind": "video", "req": true, "label": "Khan Academy: Partial derivatives, introduction", "url": "https://www.youtube.com/watch?v=AXqhWeUEtQU", "m": 11, "why": "What a partial derivative is: nudge one input, hold the others still, read the slope.", "yt": {"id": "AXqhWeUEtQU", "ch": "Khan Academy"}}, {"kind": "video", "req": true, "label": "Khan Academy: Gradient", "url": "https://www.youtube.com/watch?v=tIpKfDc295M", "m": 6, "why": "Stacking the partial derivatives into a vector, and what that vector means on the surface.", "yt": {"id": "tIpKfDc295M", "ch": "Khan Academy"}}, {"kind": "read", "req": true, "label": "Dive into Deep Learning, 2.4: partial derivatives and gradients", "url": "https://d2l.ai/chapter_preliminaries/calculus.html#partial-derivatives-and-gradients", "m": 8, "why": "The definition, the gradient as a vector of partials, and the notation papers use. Short section."}, {"kind": "read", "req": false, "label": "Khan Academy: The gradient", "url": "https://www.khanacademy.org/math/multivariable-calculus/multivariable-derivatives/partial-derivative-and-gradient-articles/a/the-gradient", "m": 8, "why": "Why the gradient points in the direction of steepest ascent, with the dot-product argument."}, {"kind": "keep", "src": "course", "req": false, "label": "Khan Academy, Multivariable calculus", "url": "https://www.khanacademy.org/math/multivariable-calculus", "m": 30, "why": "More partial-derivative practice if it does not click."}, {"kind": "keep", "src": "book", "req": false, "label": "Mathematics for Machine Learning, ch. 5 Vector Calculus (partial differentiation and gradients)", "book": "Mathematics for Machine Learning, ch. 5 Vector Calculus (partial differentiation and gradients)", "m": 25, "why": "The same idea in the notation papers use."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 01, lesson 04: calculus-for-ml", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F04-calculus-for-ml", "m": 25, "why": "The matching lesson, worked through in code."}]},
  "w4b:1": {"read": [{"label": "Sebastian Ruder, \"An overview of gradient descent optimization algorithms\": the update-rule section", "url": "https://ruder.io/optimizing-gradient-descent/", "m": 10}], "aieng": [{"label": "AI Engineering from Scratch, phase 01, lesson 08: optimization", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F08-optimization", "m": 25}], "sd": [], "res": [{"kind": "video", "req": true, "label": "Gradient Descent in 3 minutes", "url": "https://www.youtube.com/watch?v=qg4PchTECck", "m": 4, "why": "The update rule drawn on a curve: the slope, the step, and what the learning rate does to it.", "yt": {"id": "qg4PchTECck", "ch": "Visually Explained"}}, {"kind": "read", "req": true, "label": "Dive into Deep Learning, 12.3: one-dimensional gradient descent and the learning rate", "url": "https://d2l.ai/chapter_optimization/gd.html#one-dimensional-gradient-descent", "m": 15, "why": "The rule on f(x) = x², with the minus sign justified and a learning rate that is too small and too large. Read the first two subsections."}, {"kind": "video", "req": false, "label": "Gradient Descent, Step-by-Step", "url": "https://www.youtube.com/watch?v=sDv4f4s2SB8", "m": 24, "why": "The update worked on real numbers, step size equals slope times learning rate, until the steps get tiny. Watch the first half.", "yt": {"id": "sDv4f4s2SB8", "ch": "StatQuest with Josh Starmer"}}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 01, lesson 08: optimization", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F08-optimization", "m": 25, "why": "The matching lesson, worked through in code."}], "figs": ["descent"]},
  "w4b:3": {"read": [{"label": "Chris Olah, \"Calculus on Computational Graphs: Backpropagation\": the worked small-graph example", "url": "https://colah.github.io/posts/2015-08-Backprop/", "m": 15}], "aieng": [{"label": "AI Engineering from Scratch, phase 01, lesson 05: chain-rule-and-autodiff", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F05-chain-rule-and-autodiff", "m": 25}], "sd": [], "figIdea": "A small 2-3 node computational graph with forward values and backward local-derivative arrows labeled, matching the hand exercise.", "res": [{"kind": "clip", "req": true, "label": "Explainer: backprop on a tiny chain", "url": "media/videos/backprop-tiny-chain.mp4", "m": 3, "why": "This step's chain: values forward, local derivatives multiplied backward to each weight."}, {"kind": "video", "req": true, "label": "The Absolutely Simplest Neural Network Backpropagation Example", "url": "https://www.youtube.com/watch?v=8d6jf7s6_Qs", "m": 13, "why": "A chain of scalar neurons differentiated by hand with real numbers: the same shape as this step. Do your own numbers alongside.", "yt": {"id": "8d6jf7s6_Qs", "ch": "Mikael Laine"}}, {"kind": "read", "req": true, "label": "Olah, Calculus on computational graphs: derivatives on computational graphs", "url": "https://colah.github.io/posts/2015-08-Backprop/#derivatives-on-computational-graphs", "m": 15, "why": "A computation drawn as a graph, a derivative on each edge, and a path product. Read to 'Factoring Paths'."}, {"kind": "video", "req": false, "label": "Backpropagation calculus | Deep Learning Chapter 4", "url": "https://www.youtube.com/watch?v=tIeHLnjs5U8", "m": 11, "why": "The same chain rule on one neuron per layer, with the sigmoid slope and the cost. Compare it with your paper.", "yt": {"id": "tIeHLnjs5U8", "ch": "3Blue1Brown"}}, {"kind": "read", "req": false, "label": "Dive into Deep Learning, 5.3: forward propagation, backward propagation, and computational graphs", "url": "https://d2l.ai/chapter_multilayer-perceptrons/backprop.html#backpropagation", "m": 15, "why": "Why the forward intermediates are kept for the backward pass. Read 'Backpropagation' after your own pass."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 01, lesson 05: chain-rule-and-autodiff", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F05-chain-rule-and-autodiff", "m": 25, "why": "The matching lesson, worked through in code."}], "figs": ["backpropNumbers"]},
  "w4b:4": {"read": [{"label": "3Blue1Brown, written companion to \"Backpropagation calculus\"", "url": "https://www.3blue1brown.com/lessons/backpropagation-calculus", "m": 10}], "aieng": [], "sd": [], "res": [{"kind": "read", "req": true, "label": "3Blue1Brown: written companion to backpropagation calculus", "url": "https://www.3blue1brown.com/lessons/backpropagation-calculus", "m": 10, "why": "The chain rule on a chain of neurons, as the step that makes backprop possible. Re-read it with the two-sentence goal in mind."}, {"kind": "read", "req": false, "label": "Olah, Calculus on computational graphs: factoring paths and computational victories", "url": "https://colah.github.io/posts/2015-08-Backprop/#factoring-paths", "m": 12, "why": "Why summing path products is expensive and why going backward reuses them. Covers the 'one pass, not one per parameter' point."}, {"kind": "video", "req": true, "label": "Backpropagation as the chain rule", "url": "https://www.youtube.com/watch?v=VCGlYxGJZ04", "m": 4, "why": "The whole answer in four minutes: backprop is the chain rule on the composition. The model for your two sentences.", "yt": {"id": "VCGlYxGJZ04", "ch": "DataMListic"}}, {"kind": "video", "req": false, "label": "Backpropagation calculus | Deep Learning Chapter 4", "url": "https://www.youtube.com/watch?v=tIeHLnjs5U8", "m": 11, "why": "The spoken version of the same argument, with the chain rule drawn.", "yt": {"id": "tIeHLnjs5U8", "ch": "3Blue1Brown"}}], "figs": ["chain"]},
  "w4c:0": {"read": [{"label": "Jay Alammar, \"The Illustrated Word2vec\": how the embedding matrix is learned", "url": "https://jalammar.github.io/illustrated-word2vec/", "m": 15}], "aieng": [{"label": "AI Engineering from Scratch, phase 05, lesson 03: word-embeddings-word2vec", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F05-nlp-foundations-to-advanced%2F03-word-embeddings-word2vec", "m": 25}], "sd": [{"p": "search", "t": "vector", "why": "Embeddings are the object a nearest-neighbour vector index operates on; this is where that object comes from."}], "figIdea": "A 2D scatter of word vectors before and after training, showing similar words drifting together as the objective pulls on the embedding table.", "res": [{"kind": "read", "req": true, "label": "Alammar, The illustrated word2vec: language model training and negative sampling", "url": "https://jalammar.github.io/illustrated-word2vec/", "m": 15, "why": "Says it plainly: the matrices are initialised with random values, then each training step nudges them. Drawn step by step."}, {"kind": "video", "req": false, "label": "Word Embedding and Word2Vec, Clearly Explained!!!", "url": "https://www.youtube.com/watch?v=viZrOnJclY0", "m": 17, "why": "The embedding as weights on a network, starting random and trained by backpropagation until similar words land close.", "yt": {"id": "viZrOnJclY0", "ch": "StatQuest with Josh Starmer"}}, {"kind": "video", "req": false, "label": "torch.nn.Embedding - How embedding weights are updated in Backpropagation", "url": "https://www.youtube.com/watch?v=nqwr08Eu2E4", "m": 18, "why": "Shows that the lookup is a weight matrix and that only the rows picked in a batch receive a gradient.", "yt": {"id": "nqwr08Eu2E4", "ch": "Machine Learning with PyTorch"}}, {"kind": "read", "req": false, "label": "Dive into Deep Learning, 15.1: word embedding (word2vec), the skip-gram model", "url": "https://d2l.ai/chapter_natural-language-processing-pretraining/word2vec.html", "m": 15, "why": "The skip-gram probability, the loss and its gradient with respect to the centre vector, the equations used here."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 05, lesson 03: word-embeddings-word2vec", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F05-nlp-foundations-to-advanced%2F03-word-embeddings-word2vec", "m": 25, "why": "The matching lesson, worked through in code."}], "figs": ["embed"]},
  "w4c:1": {"read": [{"label": "Jay Alammar, \"The Illustrated Transformer\": the query, key and value section", "url": "https://jalammar.github.io/illustrated-transformer/", "m": 15}], "aieng": [{"label": "AI Engineering from Scratch, phase 07, lesson 02: self-attention-from-scratch", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F07-transformers-deep-dive%2F02-self-attention-from-scratch", "m": 30}], "sd": [{"p": "search", "t": "hybrid-rerank", "why": "Query/key matching is the same score-then-select shape as a reranker scoring a query against candidate keys."}], "figIdea": "One token's query vector scored by dot product against every position's key vector, then used to weight the value vectors into the output.", "figs": ["qkvAttention"], "res": [{"kind": "video", "req": true, "label": "Why the name Query, Key and Value? Self-Attention in Transformers", "url": "https://www.youtube.com/watch?v=viCl2T7vx64", "m": 5, "why": "The exact question in five minutes: why these three names and what each one is for, by the database lookup picture.", "yt": {"id": "viCl2T7vx64", "ch": "Learn With Jay"}}, {"kind": "read", "req": true, "label": "Dive into Deep Learning, 11.1: queries, keys and values", "url": "https://d2l.ai/chapter_attention-mechanisms-and-transformers/queries-keys-values.html#queries-keys-and-values", "m": 10, "why": "Starts from a database of records and a query, then relaxes the exact match into a weighted sum of values. The same four equations."}, {"kind": "video", "req": false, "label": "Attention in transformers, step-by-step | Deep Learning Chapter 6", "url": "https://www.youtube.com/watch?v=eMlx5fFNoYc", "m": 27, "why": "Watch the query and key part, then the value part, drawn as matrices. Skip multi-head at the end.", "yt": {"id": "eMlx5fFNoYc", "ch": "3Blue1Brown"}}, {"kind": "read", "req": false, "label": "Alammar, The illustrated transformer: self-attention in detail", "url": "https://jalammar.github.io/illustrated-transformer/", "m": 15, "why": "The same steps with a two-word sentence: create q, k, v, score, softmax, sum the values."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 07, lesson 02: self-attention-from-scratch", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F07-transformers-deep-dive%2F02-self-attention-from-scratch", "m": 30, "why": "The matching lesson, worked through in code."}]},
  "w4c:2": {"read": [{"label": "Vaswani et al., \"Attention Is All You Need\", section 3.2.1, Scaled Dot-Product Attention", "url": "https://arxiv.org/abs/1706.03762", "m": 10}], "aieng": [{"label": "AI Engineering from Scratch, phase 07, lesson 02: self-attention-from-scratch", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F07-transformers-deep-dive%2F02-self-attention-from-scratch", "m": 30}], "sd": [{"p": "llm-cost", "t": "context-budget", "why": "Attention cost grows with sequence length, the direct reason context budgeting matters for latency and cost."}], "res": [{"kind": "video", "req": true, "label": "Why Scaling by the Square Root of Dimensions Matters in Attention", "url": "https://www.youtube.com/watch?v=5S_o0bDJdZA", "m": 21, "why": "The exact question: the variance of the dot product, the saturated softmax, and why the square root and not another constant.", "yt": {"id": "5S_o0bDJdZA", "ch": "Learn With Jay"}}, {"kind": "read", "req": true, "label": "Dive into Deep Learning, 11.3: dot product attention", "url": "https://d2l.ai/chapter_attention-mechanisms-and-transformers/attention-scoring-functions.html#dot-product-attention", "m": 5, "why": "States the argument in one paragraph: zero mean and unit variance entries give a dot product with variance d, so rescale by 1/√d to keep it at 1."}, {"kind": "read", "req": false, "label": "Vaswani et al., Attention is all you need, section 3.2.1 and its footnote", "url": "https://arxiv.org/abs/1706.03762", "m": 5, "why": "The paper's own statement, with the footnote giving the variance of the dot product."}, {"kind": "video", "req": false, "label": "Attention in transformers, step-by-step | Deep Learning Chapter 6", "url": "https://www.youtube.com/watch?v=eMlx5fFNoYc", "m": 27, "why": "Watch the scores and softmax part of the attention pattern, where the scores are divided before softmax. Skip the rest.", "yt": {"id": "eMlx5fFNoYc", "ch": "3Blue1Brown"}}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 07, lesson 02: self-attention-from-scratch", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F07-transformers-deep-dive%2F02-self-attention-from-scratch", "m": 30, "why": "The matching lesson, worked through in code."}], "figs": ["attention"]},
  "w5a:0": {"read": [{"book": "DDIA, 2e: ch. 6 Replication → Leaders and Followers (first two pages only), then Problems with Replication Lag → Reading Your Own Writes, Monotonic Reads, Consistent Prefix Reads: the three a cache mostly costs you", "m": 20}], "aieng": [], "sd": [{"p": "consistency", "t": "read-your-writes", "why": "Replication lag is exactly the problem read-your-writes consistency exists to patch over."}], "res": [{"kind": "video", "req": true, "label": "Replication lag, eventual consistency, and monotonic reads", "url": "https://www.youtube.com/watch?v=UoDCrVjTD94", "m": 6, "yt": {"id": "UoDCrVjTD94", "ch": "Eng Authority"}, "why": "Replication lag, stale reads and monotonic reads in a short explainer."}, {"kind": "keep", "src": "book", "req": true, "label": "DDIA, 2e: ch. 6 Replication → Leaders and Followers (first two pages only), then Problems with Replication Lag → Reading Your Own Writes, Monotonic Reads, Consistent Prefix Reads: the three a cache mostly costs you", "book": "DDIA, 2e: ch. 6 Replication → Leaders and Followers (first two pages only), then Problems with Replication Lag → Reading Your Own Writes, Monotonic Reads, Consistent Prefix Reads: the three a cache mostly costs you", "m": 20, "why": "Replication lag and read-your-writes: most of what a cache costs you."}]},
  "w5a:1": {"read": [{"label": "AWS Builders' Library: caching challenges and strategies, the TTL vs explicit invalidation tradeoff", "url": "https://aws.amazon.com/builders-library/caching-challenges-and-strategies/", "m": 15}], "aieng": [], "sd": [{"p": "scaling-reads", "t": "cache-aside", "why": "Cache-aside is the placement decision this step is choosing a TTL or an invalidation rule for."}, {"p": "scaling-reads", "t": "invalidation", "why": "Explicit invalidation is the promise every write path must keep, the failure mode this step warns about."}], "figIdea": "TTL decay curve next to an invalidate-on-write path, showing where each risks serving a stale answer.", "res": [{"kind": "clip", "req": true, "label": "Explainer: realtime change streams", "url": "media/videos/alfred-realtime.mp4", "m": 4, "why": "Push instead of poll: small change signals and a debounce as cache invalidation, and what streaming every table cost."}, {"kind": "video", "req": true, "label": "Caching Pitfalls Every Developer Should Know", "url": "https://www.youtube.com/watch?v=wh98s0XhMmQ", "m": 7, "yt": {"id": "wh98s0XhMmQ", "ch": "ByteByteGo"}, "why": "Common caching pitfalls, including stale data and invalidation mistakes."}, {"kind": "video", "req": false, "label": "Cache invalidation isn't a hard problem", "url": "https://www.youtube.com/watch?v=OYZCcVbKCKE", "m": 8, "yt": {"id": "OYZCcVbKCKE", "ch": "CodeOpinion"}, "why": "Why invalidation is tractable when the write path owns it, set against TTL."}, {"kind": "read", "req": true, "label": "AWS Builders' Library: caching challenges and strategies", "url": "https://aws.amazon.com/builders-library/caching-challenges-and-strategies/", "m": 25, "why": "TTL, invalidation and the failure modes of each."}]},
  "w5a:2": {"read": [{"label": "AWS Builders' Library: caching challenges and strategies, the section on keeping a cache correct through writes", "url": "https://aws.amazon.com/builders-library/caching-challenges-and-strategies/", "m": 10}], "aieng": [], "sd": [{"p": "consistency", "t": "read-your-writes", "why": "A write to memory that skips invalidating the cached search breaks read-your-writes for the product's own memory feature."}], "figIdea": "The memory-system write path with the cache-invalidation call marked on it.", "res": [{"kind": "video", "req": true, "label": "Caching Pitfalls Every Developer Should Know", "url": "https://www.youtube.com/watch?v=wh98s0XhMmQ", "m": 7, "yt": {"id": "wh98s0XhMmQ", "ch": "ByteByteGo"}, "why": "Pitfalls to name when answering where a cache sits and what it risks."}, {"kind": "video", "req": false, "label": "Caching in System Design Interviews", "url": "https://www.youtube.com/watch?v=1NngTUYPdpI", "m": 31, "yt": {"id": "1NngTUYPdpI", "ch": "Hello Interview"}, "why": "Interview-framed caching: placement, keys and invalidation; watch the invalidation section."}, {"kind": "read", "req": true, "label": "AWS Builders' Library: caching challenges and strategies", "url": "https://aws.amazon.com/builders-library/caching-challenges-and-strategies/", "m": 25, "why": "The placement, key and invalidation vocabulary to answer with."}]},
  "w5a:3": {"read": [{"label": "System design primer: how to approach a system design interview question, the running order this recording should follow", "url": "https://github.com/donnemartin/system-design-primer#how-to-approach-a-system-design-interview-question", "m": 10}], "aieng": [], "sd": [], "res": [{"kind": "video", "req": true, "label": "How to Answer System Design Interview Questions", "url": "https://www.youtube.com/watch?v=L9TfZdODuFQ", "m": 8, "yt": {"id": "L9TfZdODuFQ", "ch": "Aced (formerly Exponent)"}, "why": "How a strong system design answer is paced and communicated aloud."}, {"kind": "video", "req": false, "label": "System Design Interview: A Step-By-Step Guide", "url": "https://www.youtube.com/watch?v=i7twT3x5yv8", "m": 10, "yt": {"id": "i7twT3x5yv8", "ch": "ByteByteGo"}, "why": "Step by step structure to follow while you talk through your own answer."}, {"kind": "read", "req": true, "label": "System design primer: how to approach a system design interview", "url": "https://github.com/donnemartin/system-design-primer#how-to-approach-a-system-design-interview-question", "m": 10, "why": "The four-step shape of a spoken answer."}]},
  "w5a:4": {"read": [{"label": "System design primer: how to approach a system design interview question, to check your recording against the expected structure", "url": "https://github.com/donnemartin/system-design-primer#how-to-approach-a-system-design-interview-question", "m": 5}], "aieng": [], "sd": [], "res": [{"kind": "read", "req": true, "label": "System design primer: how to approach a system design interview", "url": "https://github.com/donnemartin/system-design-primer#how-to-approach-a-system-design-interview-question", "m": 10, "why": "A checklist to listen back against."}]},
  "w5b:0": {"read": [{"label": "Mathematics for Machine Learning, ch. 6, Probability and Distribution: random variables and conditional probability notation", "url": "https://mml-book.github.io/book/mml-book.pdf", "m": 20}], "aieng": [{"label": "AI Engineering from Scratch, phase 1, lesson 06: probability and distributions", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F06-probability-and-distributions", "m": 20}], "sd": [], "res": [{"kind": "video", "req": true, "label": "Conditional Probabilities, Clearly Explained!!!", "url": "https://www.youtube.com/watch?v=_IgyaD7vOOA", "m": 11, "why": "What the bar in P(A | B) means, built from counts, which is the reading skill this step is about.", "yt": {"id": "_IgyaD7vOOA", "ch": "StatQuest with Josh Starmer"}}, {"kind": "video", "req": true, "label": "The Main Ideas behind Probability Distributions", "url": "https://www.youtube.com/watch?v=oI3hZJqXJuc", "m": 6, "why": "Random variables and distributions with the main ideas first: values, and how likely each one is.", "yt": {"id": "oI3hZJqXJuc", "ch": "StatQuest with Josh Starmer"}}, {"kind": "read", "req": true, "label": "Seeing Theory, Compound Probability: conditional probability", "url": "https://seeing-theory.brown.edu/compound-probability/index.html#section3", "m": 10, "why": "Conditioning as shrinking the sample space to B, drawn so you can click through it."}, {"kind": "read", "req": true, "label": "Khan Academy: conditional probability with Bayes' theorem", "url": "https://www.khanacademy.org/math/ap-statistics/probability-ap/stats-conditional-probability/v/bayes-theorem-visualized", "m": 5, "why": "Bayes' theorem visualised on one worked example, to say once in your own words."}, {"kind": "keep", "src": "book", "req": false, "label": "Mathematics for Machine Learning, ch. 6 Probability and Distributions", "book": "Mathematics for Machine Learning, ch. 6 Probability and Distributions", "m": 30, "why": "The notation papers use."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 1, lesson 06: probability and distributions", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F06-probability-and-distributions", "m": 20, "why": "The matching lesson, worked through in code."}], "figs": ["dieConditional"]},
  "w5b:1": {"read": [{"label": "3Blue1Brown: Bayes theorem, the geometry of changing beliefs, a visual disease-testing example", "url": "https://www.youtube.com/watch?v=HZGCoVF3YvM", "m": 15}], "aieng": [{"label": "AI Engineering from Scratch, phase 1, lesson 07: Bayes theorem", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F07-bayes-theorem", "m": 20}], "sd": [], "res": [{"kind": "video", "req": true, "label": "The medical test paradox, and redesigning Bayes' rule", "url": "https://www.youtube.com/watch?v=lG4VkPoG3ko", "m": 22, "why": "This exact problem: a good test, a rare disease, and the picture of 1,000 people that shows why a positive is usually wrong.", "yt": {"id": "lG4VkPoG3ko", "ch": "3Blue1Brown"}}, {"kind": "read", "req": true, "label": "Better Explained: an intuitive and short explanation of Bayes' theorem", "url": "https://betterexplained.com/articles/an-intuitive-and-short-explanation-of-bayes-theorem/", "m": 10, "why": "A test with a sensitivity, a false positive rate and a rare condition, set out as a table and answered from the positive column."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 1, lesson 07: Bayes theorem", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F07-bayes-theorem", "m": 20, "why": "The matching lesson, worked through in code."}], "figs": ["bayes"]},
  "w5b:2": {"read": [{"label": "Wikipedia: base rate fallacy, why a very accurate test for a rare thing is mostly wrong", "url": "https://en.wikipedia.org/wiki/Base_rate_fallacy", "m": 10}], "aieng": [{"label": "AI Engineering from Scratch, phase 1, lesson 07: Bayes theorem", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F07-bayes-theorem", "m": 10}], "sd": [], "res": [{"kind": "read", "req": true, "label": "Khan Academy: calculate conditional probability (practice)", "url": "https://www.khanacademy.org/math/ap-statistics/probability-ap/stats-conditional-probability/e/calculating-conditional-probability", "m": 15, "why": "Problems to run, each with a table you can check against the formula, until the shape stops being surprising."}, {"kind": "video", "req": true, "label": "Bayes' Theorem Example: Surprising False Positives", "url": "https://www.youtube.com/watch?v=HaYbxQC61pw", "m": 13, "why": "A second worked case of a good test and a rare condition, to compare with your own tables.", "yt": {"id": "HaYbxQC61pw", "ch": "Dr. Trefor Bazett"}}, {"kind": "read", "req": false, "label": "Wikipedia: base rate fallacy, the false positive paradox", "url": "https://en.wikipedia.org/wiki/Base_rate_fallacy#False_positive_paradox", "m": 5, "why": "The name for this and the same shape in other settings, with a fraction of the larger group outnumbering the smaller."}, {"kind": "video", "req": false, "label": "Bayes theorem, the geometry of changing beliefs", "url": "https://www.youtube.com/watch?v=HZGCoVF3YvM", "m": 16, "why": "Updating as areas: prior size times how strongly the evidence points, which is the odds form above.", "yt": {"id": "HZGCoVF3YvM", "ch": "3Blue1Brown"}}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 1, lesson 07: Bayes theorem", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F07-bayes-theorem", "m": 10, "why": "The matching lesson, worked through in code."}], "figs": ["bayes"]},
  "w5b:3": {"read": [{"label": "CS231n (Karpathy): the softmax classifier section, unnormalized log probabilities and the cross-entropy loss formula", "url": "http://cs231n.github.io/linear-classify/#softmax", "m": 15}], "aieng": [{"label": "AI Engineering from Scratch, phase 3, lesson 05: loss functions", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F03-deep-learning-core%2F05-loss-functions", "m": 20}, {"label": "AI Engineering from Scratch, phase 1, lesson 09: information theory", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F09-information-theory", "m": 20}], "sd": [], "figIdea": "Softmax output curve next to the cross-entropy loss curve, showing the gradient stays large while the prediction is still wrong.", "figs": ["softmaxCrossEntropy"], "res": [{"kind": "video", "req": true, "label": "Neural Networks Part 6: Cross Entropy", "url": "https://www.youtube.com/watch?v=6ArSys5qHAU", "m": 10, "why": "Cross-entropy on softmax outputs, and why its gradient keeps moving where squared error stalls.", "yt": {"id": "6ArSys5qHAU", "ch": "StatQuest with Josh Starmer"}}, {"kind": "read", "req": true, "label": "Dive into Deep Learning, 4.1: softmax and cross-entropy loss", "url": "https://d2l.ai/chapter_linear-classification/softmax-regression.html#softmax-and-cross-entropy-loss", "m": 15, "why": "Softmax as a distribution, the loss as a negative log-likelihood, and the derivative worked out as prediction minus label."}, {"kind": "read", "req": true, "label": "Nielsen, Neural networks and deep learning, ch. 3: introducing the cross-entropy cost function", "url": "http://neuralnetworksanddeeplearning.com/chap3.html#introducing_the_cross-entropy_cost_function", "m": 15, "why": "The saturation argument: squared error multiplies the error by a slope that is near zero when the output is confidently wrong, and cross-entropy removes it."}, {"kind": "video", "req": false, "label": "Softmax function, explained", "url": "https://www.youtube.com/watch?v=oJU6-qW6xZU", "m": 4, "why": "Softmax in four minutes: exponentiate and normalise so the outputs are positive and add to one.", "yt": {"id": "oJU6-qW6xZU", "ch": "DataMListic"}}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 3, lesson 05: loss functions", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F03-deep-learning-core%2F05-loss-functions", "m": 20, "why": "The matching lesson, worked through in code."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 1, lesson 09: information theory", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F01-math-foundations%2F09-information-theory", "m": 20, "why": "The matching lesson, worked through in code."}]},
  "w5c:0": {"read": [{"label": "Wikipedia: source-filter model, vocal fold vibration as the source, vocal tract resonance as the filter", "url": "https://en.wikipedia.org/wiki/Source%E2%80%93filter_model", "m": 10}], "aieng": [{"label": "AI Engineering from Scratch, phase 6, lesson 01: audio fundamentals", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F06-speech-and-audio%2F01-audio-fundamentals", "m": 15}], "sd": [], "res": [{"kind": "video", "req": true, "label": "Speech Acoustics 4: Source-filter model", "url": "https://www.youtube.com/watch?v=wUE6Q8l17qI", "m": 9, "why": "The split itself, in nine minutes: the buzz at F0 as the source, the tract's resonances as the filter.", "yt": {"id": "wUE6Q8l17qI", "ch": "Listen Lab"}}, {"kind": "read", "req": true, "label": "Oxford Phonetics: the source-filter model, sections 3 and 4", "url": "https://www.phon.ox.ac.uk/source_filter_model", "m": 5, "why": "The voice source, then the transfer function whose peaks are the formants. Short and exact."}, {"kind": "read", "req": false, "label": "HyperPhysics: voice resonances", "url": "http://hyperphysics.phy-astr.gsu.edu/hbase/music/vocres.html", "m": 3, "why": "A 17 to 18 cm tube closed at one end gives formants near 500, 1500 and 2500 Hz: the worked number above."}, {"kind": "video", "req": false, "label": "Speech Acoustics 5: vowel formants", "url": "https://www.youtube.com/watch?v=glnUFa2fLyE", "m": 11, "why": "How the shape of the tract moves the formants, which is the filter side of the split.", "yt": {"id": "glnUFa2fLyE", "ch": "Listen Lab"}}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 6, lesson 01: audio fundamentals", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F06-speech-and-audio%2F01-audio-fundamentals", "m": 15, "why": "The matching lesson, worked through in code."}], "figs": ["source"]},
  "w5c:1": {"read": [{"label": "Oxford Phonetics: the source-filter model, the formants and resonant-frequency section, to map onto f0, vocal-tract length and formant measurements", "url": "https://www.phon.ox.ac.uk/source_filter_model", "m": 10}], "aieng": [{"label": "AI Engineering from Scratch, phase 6, lesson 06: speaker recognition and verification", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F06-speech-and-audio%2F06-speaker-recognition-verification", "m": 20}], "sd": [], "figIdea": "A spectrogram with f0 marked on the harmonic spacing and the formants marked on the envelope peaks, spectral tilt drawn as the envelope's overall slope.", "figs": ["sourceFilterMap"], "res": [{"kind": "read", "req": true, "label": "Voice Acoustics (UNSW), Producing a sound", "url": "https://newt.phys.unsw.edu.au/jw/voice.html#sound", "m": 5, "why": "The source as harmonics at F0, 2F0, 3F0, and spectral tilt as the slope of harmonic level against frequency: a property of the source."}, {"kind": "video", "req": true, "label": "Speech Acoustics 5: vowel formants", "url": "https://www.youtube.com/watch?v=glnUFa2fLyE", "m": 11, "why": "Formants come from the shape of the tract, so formants and tract length sit on the filter side.", "yt": {"id": "glnUFa2fLyE", "ch": "Listen Lab"}}, {"kind": "read", "req": false, "label": "HyperPhysics: voice resonances", "url": "http://hyperphysics.phy-astr.gsu.edu/hbase/music/vocres.html", "m": 3, "why": "Tube length to formants, the relation vocal-tract length is built on."}, {"kind": "video", "req": false, "label": "Speech Acoustics 4: Source-filter model", "url": "https://www.youtube.com/watch?v=wUE6Q8l17qI", "m": 9, "why": "A recap of which quantities belong to the source and which to the filter.", "yt": {"id": "wUE6Q8l17qI", "ch": "Listen Lab"}}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 6, lesson 06: speaker recognition and verification", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F06-speech-and-audio%2F06-speaker-recognition-verification", "m": 20, "why": "The matching lesson, worked through in code."}]},
  "w5c:2": {"read": [{"label": "Wikipedia: source-filter model, the source spectrum section, for why fundamental frequency changes the visible envelope slope", "url": "https://en.wikipedia.org/wiki/Source%E2%80%93filter_model", "m": 8}], "aieng": [], "sd": [], "res": [{"kind": "read", "req": true, "label": "Voice Acoustics (UNSW), Resonances, frequency, pitch and hearing", "url": "https://newt.phys.unsw.edu.au/jw/voice.html#frequency", "m": 3, "why": "For voiced speech the harmonic spacing equals F0, and high voices have wide spacing. This is the sampling idea."}, {"kind": "video", "req": true, "label": "Formant, Fundamental, or Harmonic?", "url": "https://www.youtube.com/watch?v=PLzhqqNaEP0", "m": 11, "why": "Keeps the three apart: the harmonics are the buzz's samples, the formants are the envelope they sample.", "yt": {"id": "PLzhqqNaEP0", "ch": "Aze Linguistics"}}, {"kind": "read", "req": false, "label": "Voice Acoustics (UNSW), Producing a sound", "url": "https://newt.phys.unsw.edu.au/jw/voice.html#sound", "m": 4, "why": "Spectral tilt defined as the slope of harmonic level against frequency, and what makes it steeper or flatter in a real voice."}], "figs": ["tiltSampling"]},
  "wc10:0": {"aieng": [], "read": [{"label": "Alex Strick van Linschoten's blog", "url": "https://alexstrick.com/", "m": 2}]},
  "wc10:1": {"aieng": [], "read": [{"label": "Alex Strick: how to think about evals for LLM applications", "url": "https://alexstrick.com/posts/2025-05-20-how-to-think-about-evals.html", "m": 11}]},
  "wc10:2": {"aieng": [], "read": [{"label": "Kitaru docs: setup, the MCP server and agent skills", "url": "https://docs.zenml.io/kitaru/getting-started/setup", "m": 10}]},
  "wc10:3": {"aieng": [], "read": [{"label": "Kitaru docs: welcome", "url": "https://docs.zenml.io/kitaru", "m": 6}]},
  "wc11:0": {"aieng": [], "read": [{"label": "ZenML docs: core concepts", "url": "https://docs.zenml.io/getting-started/core-concepts", "m": 10}, {"label": "ZenML docs: steps and pipelines", "url": "https://docs.zenml.io/concepts/steps_and_pipelines", "m": 10}, {"label": "ZenML docs: artifacts and lineage", "url": "https://docs.zenml.io/concepts/artifacts", "m": 15}], "figs": ["zenmlStack"]},
  "wc11:1": {"aieng": [], "read": [{"label": "ZenML blog: the Kitaru launch", "url": "https://www.zenml.io/blog/kitaru-launch", "m": 10}, {"label": "ZenML docs: stacks and stack components", "url": "https://docs.zenml.io/concepts/stack_components", "m": 5}], "figs": ["kitaruPosition"], "sd": []},
  "wc13:0": {"aieng": [{"label": "AI Engineering from Scratch, phase 14, lesson 30: eval-driven agent development", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F14-agent-engineering%2F30-eval-driven-agent-development", "m": 5}], "read": [{"label": "Hamel Husain: your AI product needs evals", "url": "https://hamel.dev/blog/posts/evals/index.html", "m": 22}], "figs": ["kitaruFreeze"], "sd": [{"p": "agent-durability", "t": "env-snapshots", "why": "The bench's frozen world is this technique: the agent runs against a copy, never the real inbox."}, {"p": "grounding", "t": "eval-gate", "why": "What the bench became: the thing that signed off the orchestration rewrite."}]},
  "wc13:1": {"aieng": [], "read": [{"label": "Anthropic: demystifying evals for AI agents", "url": "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents", "m": 40}], "sd": []},
  "wc13:3": {"figs": ["benchLoop"], "read": []},
  "wc13:4": {"aieng": [{"label": "AI Engineering from Scratch, phase 14, lesson 52: designing success metrics", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F14-agent-engineering%2F52-design-success-metrics", "m": 3}], "read": [{"label": "Eugene Yan: evaluating LLM evaluators, agreement with human labels", "url": "https://eugeneyan.com/writing/llm-evaluators/", "m": 38}], "sd": [{"p": "grounding", "t": "shadow-online", "why": "Where the scanner's production signals come from, and why they over-fire."}], "figs": ["harnessSeam"]},
  "wc13:5": {"aieng": [{"label": "AI Engineering from Scratch, phase 14, lesson 31: the agent workbench, why models fail", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F14-agent-engineering%2F31-agent-workbench-why-models-fail", "m": 15}, {"label": "AI Engineering from Scratch, phase 11, lesson 10: evaluating LLM applications", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F11-llm-engineering%2F10-evaluation", "m": 20}], "read": [], "sd": []},
  "wc14:0": {"aieng": [], "read": [{"label": "Replay baselines that silently drift when a tool's identity changes", "url": "https://dev.to/gabrielanhaia/stop-keying-agent-replay-on-tool-names-use-fingerprints-1m63", "m": 10}], "sd": [{"p": "grounding", "t": "citations", "why": "Provenance is the same idea: every result says where it came from."}]},
  "wc14:1": {"aieng": [], "read": [{"label": "VCR.py: record modes, what happens on a miss", "url": "https://vcrpy.readthedocs.io/en/latest/usage.html", "m": 1}, {"label": "VCR.py: how a request is matched to a recording", "url": "https://vcrpy.readthedocs.io/en/latest/configuration.html", "m": 1}], "sd": [{"p": "scaling-reads", "t": "cache-aside", "why": "What a miss means in an ordinary cache, and why a replay miss is different: it is information."}], "figs": ["missFlow"]},
  "wc14:2": {"aieng": [], "read": [{"label": "Snapshot tests against behaviour-checking tests, the trade-offs", "url": "https://www.sitepen.com/blog/snapshot-testing-benefits-and-drawbacks", "m": 9}], "sd": [{"p": "reliability", "t": "monitoring", "why": "Asserting every refund appears is a completeness check against ground truth you hold."}], "figs": ["completeness"]},
  "wc15:0": {"aieng": [], "read": [{"label": "Control plane and data plane, explained", "url": "https://konghq.com/blog/learning-center/control-plane-vs-data-plane", "m": 9}], "figs": ["kitaruPlanes"], "sd": []},
  "wc15:1": {"aieng": [], "read": [{"label": "What running a subprocess without a sandbox gives away", "url": "https://www.pandastack.ai/blog/how-to-sandbox-untrusted-code/", "m": 19}], "figs": ["kitaruReplay"], "sd": [{"p": "agent-safety", "t": "least-privilege", "why": "What Kitaru deliberately does not do: your agent runs with your process's rights."}]},
  "wc15:2": {"aieng": [], "read": [{"label": "Postgres docs: WITH RECURSIVE, for a tree in one table", "url": "https://www.postgresql.org/docs/current/queries-with.html", "m": 15}, {"book": "DDIA, 2e: ch. 3 Data Models and Query Languages → Graph-Like Data Models (property graphs, Cypher, graph queries in SQL)", "m": 12}]},
  "wc15:3": {"aieng": [], "read": [{"label": "Kitaru docs: replay and overrides, the tool policies", "url": "https://docs.zenml.io/kitaru/guides/replay-and-overrides", "m": 4}], "sd": [{"p": "agent-safety", "t": "effect-classes", "why": "Tool policies are a replay-time version of sorting tools by what they do to the world."}]},
  "wc15:4": {"aieng": [], "read": [{"label": "Kitaru docs: replay and overrides, the cache key and on_miss", "url": "https://docs.zenml.io/kitaru/guides/replay-and-overrides", "m": 4}]},
  "wc15:5": {"figs": ["kitaruOrder"], "sd": [], "read": []},
  "wc15:6": {"aieng": [], "read": [{"label": "Regression-testing multi-turn conversations as whole trajectories", "url": "https://dev.to/jackm-singularity/conversation-regression-testing-for-ai-agents-catch-multi-turn-failures-before-production-emg", "m": 10}], "sd": [{"p": "agent-durability", "t": "transcript-checkpoint", "why": "Why last-turn replay is possible at all: every turn is recorded as it happens."}]},
  "wc16:0": {"aieng": [{"label": "AI Engineering from Scratch, phase 15, lesson 12: durable execution", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F15-autonomous-systems%2F12-durable-execution", "m": 6}], "read": [{"label": "Temporal: what durable execution is", "url": "https://docs.temporal.io/evaluate/understanding-temporal", "m": 9}]},
  "wc16:1": {"aieng": [{"label": "AI Engineering from Scratch, phase 15, lesson 16: checkpoints and rollback", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F15-autonomous-systems%2F16-checkpoints-rollback", "m": 6}], "read": [{"label": "Temporal: workflow execution, event history and replay", "url": "https://docs.temporal.io/workflow-execution", "m": 3}], "figs": ["kitaruPlanes"], "sd": []},
  "wc16:2": {"aieng": [], "read": [{"label": "TigerBeetle: deterministic simulation testing, and why determinism is the whole game", "url": "https://tigerbeetle.com/blog/2026-08-20-protocol-aware-dst/", "m": 11}], "figs": ["kitaruFreeze"], "sd": []},
  "wc16:3": {"aieng": [{"label": "AI Engineering from Scratch, phase 14, lesson 24: agent observability platforms", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F14-agent-engineering%2F24-agent-observability-platforms", "m": 4}], "read": [], "sd": [{"p": "grounding", "t": "citations", "why": "Trust in a replay is provenance on every node, the same move as citing every claim."}]},
  "wc16:4": {"aieng": [], "read": [{"label": "Temporal: worker slots and concurrency on a task queue", "url": "https://docs.temporal.io/develop/worker-performance", "m": 2}, {"label": "Crunchy Data: a queue in plain Postgres with SKIP LOCKED", "url": "https://www.crunchydata.com/blog/message-queuing-using-native-postgresql", "m": 10}], "sd": [{"p": "contention", "t": "claim-skip-locked", "why": "Two workers, one table, no double claims."}, {"p": "long-running", "t": "leases", "why": "What happens when a worker dies holding a replay."}, {"p": "long-running", "t": "worker-pool", "why": "The shape of the replay runner."}]},
  "wc17:0": {"aieng": [], "read": [{"label": "Postgres docs: template databases", "url": "https://www.postgresql.org/docs/current/manage-ag-templatedbs.html", "m": 4}, {"label": "SQLite docs: datatypes and type affinity", "url": "https://www.sqlite.org/datatype3.html", "m": 18}], "sd": [{"p": "agent-durability", "t": "env-snapshots", "why": "SQLite file or Postgres template: two ways to build the same snapshot."}], "figs": ["sqliteTemplate"]},
  "wc17:1": {"aieng": [], "read": [{"label": "Stripe: designing APIs with idempotency", "url": "https://stripe.com/blog/idempotency", "m": 6}, {"label": "Brandur Leach: Stripe-like idempotency keys in Postgres", "url": "https://brandur.org/idempotency-keys", "m": 22}, {"book": "DDIA, 2e: ch. 9 The Trouble with Distributed Systems → Unreliable Networks → Timeouts and Unbounded Delays", "m": 18}, {"book": "DDIA, 2e: ch. 12 Stream Processing → Processing Streams → Fault Tolerance → Idempotence; then ch. 13 → Aiming for Correctness → The End-to-End Argument for Databases", "m": 15}], "sd": [{"p": "multi-step", "t": "idempotency", "why": "Where the key lives decides whether a retry is safe."}, {"p": "multi-step", "t": "outbox", "why": "Write the intent before the call, the ledger's shape."}, {"p": "agent-durability", "t": "unknown-results", "why": "The send succeeded but the response timed out."}]},
  "wc17:2": {"aieng": [], "read": [{"label": "Postgres docs: the locking clause, FOR UPDATE SKIP LOCKED", "url": "https://www.postgresql.org/docs/current/sql-select.html", "m": 9}, {"label": "Crunchy Data: a queue in plain Postgres with SKIP LOCKED", "url": "https://www.crunchydata.com/blog/message-queuing-using-native-postgresql", "m": 10}, {"label": "Postgres docs: LISTEN, triggering on the event", "url": "https://www.postgresql.org/docs/current/sql-listen.html", "m": 2}, {"book": "DDIA, 2e: ch. 8 Transactions → Weak Isolation Levels (Read Committed, Snapshot Isolation, Preventing Lost Updates, Write Skew and Phantoms), then Serializability", "m": 25}], "sd": [{"p": "contention", "t": "claim-skip-locked", "why": "The idiom to name when they ask how the queue is claimed."}, {"p": "real-time", "t": "polling", "why": "Why a cron drain's worst case is its interval, and what triggering on the event buys."}, {"p": "long-running", "t": "retries-dlq", "why": "The backstop you keep after moving to events."}], "figs": ["skipLocked"]},
  "wc17:3": {"aieng": [], "read": [{"label": "Postgres docs: CREATE FUNCTION, writing SECURITY DEFINER functions safely", "url": "https://www.postgresql.org/docs/current/sql-createfunction.html", "m": 3}, {"label": "Postgres docs: ALTER DEFAULT PRIVILEGES, and EXECUTE granted to PUBLIC", "url": "https://www.postgresql.org/docs/current/sql-alterdefaultprivileges.html", "m": 6}, {"label": "Supabase docs: row-level security and security definer functions", "url": "https://supabase.com/docs/guides/database/postgres/row-level-security", "m": 24}], "sd": [{"p": "agent-safety", "t": "least-privilege", "why": "SECURITY DEFINER plus a PUBLIC grant is least privilege failing by default."}], "figs": ["definerGrant"]},
  "wc17:4": {"aieng": [], "read": [{"label": "Gmail API: synchronising a client with history.list", "url": "https://developers.google.com/workspace/gmail/api/guides/sync", "m": 3}, {"label": "Microsoft Graph: delta query for messages", "url": "https://learn.microsoft.com/en-us/graph/delta-query-messages", "m": 8}], "sd": [{"v": "email-agent", "a": "hld", "why": "An agent over Gmail and a calendar, with the providers behind one model."}]},
  "wc2:0": {"read": [{"label": "Anthropic, \"Building effective agents\": the workflows-vs-agents, code-owns-control-flow distinction", "url": "https://www.anthropic.com/engineering/building-effective-agents", "m": 15}], "aieng": [{"label": "AI Engineering from Scratch, phase 14, lesson 12: anthropic-workflow-patterns", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F14-agent-engineering%2F12-anthropic-workflow-patterns", "m": 25}], "sd": [{"p": "multi-step", "t": "orchestration", "why": "Naming each stage as code or model is exactly the call an orchestrator makes explicit rather than leaving implicit."}, {"p": "multi-step", "t": "workflow-engine", "why": "A fixed multi-stage pipeline like this one is what a workflow engine exists to run reliably, stage by stage."}], "figIdea": "The pipeline with each stage labeled code or model, color-coded, showing only attribute testing and narrative drafting as model stages.", "res": [{"kind": "video", "req": true, "label": "Agentic AI: Workflows vs. agents", "url": "https://www.youtube.com/watch?v=Qd6anWv0mv0", "m": 6, "yt": {"id": "Qd6anWv0mv0", "ch": "Google Cloud Tech"}, "why": "Workflows with fixed code paths against model-driven agents, the split this design rests on."}, {"kind": "video", "req": false, "label": "How We Build Effective Agents", "url": "https://www.youtube.com/watch?v=D7_ipDqhtwk", "m": 16, "yt": {"id": "D7_ipDqhtwk", "ch": "AI Engineer"}, "why": "Anthropic's advice on when to use workflows and keep the agent loop small."}, {"kind": "read", "req": true, "label": "Anthropic: Building effective agents", "url": "https://www.anthropic.com/engineering/building-effective-agents", "m": 15, "why": "Workflows against agents: which stages here are code."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 14, lesson 12: anthropic-workflow-patterns", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F14-agent-engineering%2F12-anthropic-workflow-patterns", "m": 25, "why": "The matching lesson, worked through in code."}]},
  "wc2:1": {"read": [{"label": "PCAOB AS 2315, Audit Sampling, paragraph .05 on sample design and efficiency", "url": "https://pcaobus.org/oversight/standards/auditing-standards/details/AS2315", "m": 10}], "aieng": [], "sd": [{"p": "multi-step", "t": "idempotency", "why": "A seeded, deterministic sample selection can be re-run and reproduce the same sample, the same guarantee idempotency gives any other step."}], "res": [{"kind": "read", "req": true, "label": "PCAOB AS 2315, audit sampling", "url": "https://pcaobus.org/oversight/standards/auditing-standards/details/AS2315", "m": 10, "why": "Paragraph .05 on sample design and efficiency."}, {"kind": "keep", "src": "book", "req": false, "label": "DDIA 2e, ch. 11 Batch Processing → the MapReduce and dataflow-engine sections, and how they tolerate faults by rerunning a failed task", "book": "DDIA 2e, ch. 11 Batch Processing → the MapReduce and dataflow-engine sections, and how they tolerate faults by rerunning a failed task", "m": 15, "why": "How batch jobs recover by rerunning a failed task."}]},
  "wc2:2": {"read": [{"label": "Claude docs, Structured outputs: constraining a response to a fixed JSON schema", "url": "https://platform.claude.com/docs/en/build-with-claude/structured-outputs", "m": 10}], "aieng": [{"label": "AI Engineering from Scratch, phase 13, lesson 04: structured-output", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F13-tools-and-protocols%2F04-structured-output", "m": 25}, {"label": "AI Engineering from Scratch, phase 05, lesson 20: structured-outputs-constrained-decoding", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F05-nlp-foundations-to-advanced%2F20-structured-outputs-constrained-decoding", "m": 25}], "sd": [{"p": "grounding", "t": "citations", "why": "Citing a handle instead of writing a page number is the constrained-selection trick this whole step is built on."}, {"p": "grounding", "t": "structured", "why": "Chunks labelled E1..En and a schema-constrained citation are structured output applied to grounding."}], "figIdea": "Evidence chunks labeled E1..En with coordinates, a model output citing handles, and a verifier checking each cited span against the extracted value.", "res": [{"kind": "read", "req": true, "label": "Claude docs: structured outputs", "url": "https://platform.claude.com/docs/en/build-with-claude/structured-outputs", "m": 10, "why": "Constraining a response to a schema, so a citation must be one of the handles."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 13, lesson 04: structured-output", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F13-tools-and-protocols%2F04-structured-output", "m": 25, "why": "The matching lesson, worked through in code."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 05, lesson 20: structured-outputs-constrained-decoding", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F05-nlp-foundations-to-advanced%2F20-structured-outputs-constrained-decoding", "m": 25, "why": "The matching lesson, worked through in code."}]},
  "wc2:3": {"read": [{"label": "Anthropic, \"Building effective agents\": the guardrails section, on routing uncertain cases out of the model", "url": "https://www.anthropic.com/engineering/building-effective-agents", "m": 10}], "aieng": [{"label": "AI Engineering from Scratch, phase 14, lesson 26: failure-modes-agentic", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F14-agent-engineering%2F26-failure-modes-agentic", "m": 25}], "sd": [{"p": "grounding", "t": "refusal", "why": "Insufficient is a structured refusal, an explicit non-answer instead of a guessed one."}, {"p": "agent-safety", "t": "hitl-undo", "why": "Insufficient is the signal that routes a case to a human reviewer rather than letting the model decide alone."}], "res": [{"kind": "read", "req": true, "label": "Anthropic: Building effective agents", "url": "https://www.anthropic.com/engineering/building-effective-agents", "m": 15, "why": "The guardrails section."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 14, lesson 26: failure-modes-agentic", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F14-agent-engineering%2F26-failure-modes-agentic", "m": 25, "why": "The matching lesson, worked through in code."}]},
  "wc2:4": {"read": [{"label": "Claude docs, Structured outputs: schema validation that a caller cannot bypass", "url": "https://platform.claude.com/docs/en/build-with-claude/structured-outputs", "m": 8}], "aieng": [{"label": "AI Engineering from Scratch, phase 14, lesson 33: instructions-as-executable-constraints", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F14-agent-engineering%2F33-instructions-as-executable-constraints", "m": 25}], "sd": [{"p": "agent-safety", "t": "policy-gate", "why": "A rule over code-derived exceptions decides the verdict; the model drafts inside that gate rather than around it."}], "res": [{"kind": "read", "req": true, "label": "Claude docs: structured outputs", "url": "https://platform.claude.com/docs/en/build-with-claude/structured-outputs", "m": 10, "why": "Schema validation a caller can rely on."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 14, lesson 33: instructions-as-executable-constraints", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F14-agent-engineering%2F33-instructions-as-executable-constraints", "m": 25, "why": "The matching lesson, worked through in code."}]},
  "wc2:5": {"read": [{"label": "Martin Fowler, \"Event Sourcing\": state as a sequence of immutable events", "url": "https://martinfowler.com/eaaDev/EventSourcing.html", "m": 15}], "aieng": [{"label": "AI Engineering from Scratch, phase 14, lesson 24: agent-observability-platforms", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F14-agent-engineering%2F24-agent-observability-platforms", "m": 25}], "sd": [{"p": "consistency", "t": "event-sourcing", "why": "The audit log named in this step is a textbook event-sourcing log: an append-only record the workpaper is a view over."}, {"p": "agent-safety", "t": "hitl-undo", "why": "Logging every reviewer override is what makes human-in-the-loop decisions a reusable signal instead of a one-off correction."}], "figIdea": "An append-only audit-log timeline: model calls and reviewer decisions as immutable events, with the workpaper as a derived view.", "res": [{"kind": "video", "req": true, "label": "Event Sourcing Explained", "url": "https://www.youtube.com/watch?v=yFjzGRb8NOk", "m": 6, "yt": {"id": "yFjzGRb8NOk", "ch": "Drawing Boxes"}, "why": "An append-only log of events as the record, which is the shape of the audit log."}, {"kind": "video", "req": false, "label": "Event Sourcing", "url": "https://www.youtube.com/watch?v=ck7t592bvBg", "m": 29, "yt": {"id": "ck7t592bvBg", "ch": "GOTO Conferences"}, "why": "Fowler on event sourcing, where logged decisions can be replayed."}, {"kind": "read", "req": true, "label": "Fowler, Event sourcing", "url": "https://martinfowler.com/eaaDev/EventSourcing.html", "m": 15, "why": "State as a sequence of immutable events."}, {"kind": "keep", "src": "book", "req": false, "label": "DDIA 2e, ch. 12 Stream Processing → Databases and Streams → Change Data Capture, Event Sourcing, then State, Streams, and Immutability", "book": "DDIA 2e, ch. 12 Stream Processing → Databases and Streams → Change Data Capture, Event Sourcing, then State, Streams, and Immutability", "m": 20, "why": "Change data capture and event sourcing: the audit log pattern."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 14, lesson 24: agent-observability-platforms", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F14-agent-engineering%2F24-agent-observability-platforms", "m": 25, "why": "The matching lesson, worked through in code."}]},
  "wc2:6": {"read": [{"label": "Hamel Husain, \"Your AI Product Needs Evals\": gold sets and tracking results over changes", "url": "https://hamel.dev/blog/posts/evals/", "m": 15}], "aieng": [{"label": "AI Engineering from Scratch, phase 14, lesson 30: eval-driven-agent-development", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F14-agent-engineering%2F30-eval-driven-agent-development", "m": 25}], "sd": [{"p": "grounding", "t": "eval-gate", "why": "Citation precision is deterministic, exactly the kind of check that can block a release rather than just get logged."}, {"p": "grounding", "t": "shadow-online", "why": "Replaying the gold set on every model or prompt change before it serves real cases is a shadow run in front of the live gate."}], "res": [{"kind": "video", "req": true, "label": "Error Analysis: The Highest ROI Technique In AI Engineering", "url": "https://www.youtube.com/watch?v=e2i6JbU2R-s", "m": 13, "yt": {"id": "e2i6JbU2R-s", "ch": "Hamel Husain"}, "why": "Reading real outputs and labelling failures first, the base for a gold set."}, {"kind": "video", "req": false, "label": "LLM Evals: Common Mistakes", "url": "https://www.youtube.com/watch?v=GL0XhAj5LPE", "m": 29, "yt": {"id": "GL0XhAj5LPE", "ch": "Hamel Husain"}, "why": "Common eval mistakes; watch the parts on judging agreement with human labels."}, {"kind": "read", "req": true, "label": "Hamel Husain, Your AI product needs evals", "url": "https://hamel.dev/blog/posts/evals/", "m": 30, "why": "Gold sets and how to track agreement with reviewers."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 14, lesson 30: eval-driven-agent-development", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F14-agent-engineering%2F30-eval-driven-agent-development", "m": 25, "why": "The matching lesson, worked through in code."}]},
  "wc2:7": {"read": [{"label": "Hamel Husain, \"Your AI Product Needs Evals\": where blind spots hide when only the happy path gets tested", "url": "https://hamel.dev/blog/posts/evals/", "m": 8}], "aieng": [], "sd": [], "res": [{"kind": "read", "req": true, "label": "Hamel Husain, Your AI product needs evals", "url": "https://hamel.dev/blog/posts/evals/", "m": 30, "why": "Where blind spots hide when evals are missing."}]},
  "wc2:s0": {"read": [{"label": "Umbrex, SOX compliance playbook: key control, control objective, owner and frequency, worked example", "url": "https://umbrex.com/resources/governance-risk-and-compliance-system-playbook/internal-controls-and-sox-compliance/", "m": 10}], "aieng": [], "sd": [], "res": [{"kind": "video", "req": true, "label": "What is a SOX control?", "url": "https://www.youtube.com/watch?v=FtsXl3AaMJ4", "m": 4, "yt": {"id": "FtsXl3AaMJ4", "ch": "Optro"}, "why": "A short definition of a SOX control and what makes one key."}, {"kind": "video", "req": false, "label": "Overview of testing internal controls", "url": "https://www.youtube.com/watch?v=O1Mrpt6H_jg", "m": 13, "yt": {"id": "O1Mrpt6H_jg", "ch": "AmandaLovesToAudit"}, "why": "How auditors test controls, including how frequency and sampling relate."}, {"kind": "read", "req": true, "label": "AuditBoard: best practices for effective SOX testing", "url": "https://go.auditboard.com/rs/961-ZQV-184/images/AB-AR-Best-Practices-Effective-SOX-Testing.pdf", "m": 15, "why": "Page 2 on why frequency has to be settled before testing."}, {"kind": "read", "req": false, "label": "Anthropic audit-support skill: control identification", "url": "https://skillselion.com/skills/anthropics/knowledge-work-plugins/audit-support", "m": 10, "why": "Workpaper requirements for identifying a control."}]},
  "wc2:s1": {"read": [{"label": "Linford & Co, \"Design vs Operating Effectiveness\": what each test actually checks", "url": "https://linfordco.com/blog/design-vs-operating-effectiveness/", "m": 8}], "aieng": [], "sd": [], "res": [{"kind": "video", "req": true, "label": "Test of Design & Test of Effectiveness Examples of Failed Internal Controls Explained in details", "url": "https://www.youtube.com/watch?v=ROCY7kCD_rk", "m": 8, "yt": {"id": "ROCY7kCD_rk", "ch": "Security For You"}, "why": "Test of design against test of effectiveness, with examples of failed controls."}, {"kind": "video", "req": false, "label": "Overview of testing internal controls", "url": "https://www.youtube.com/watch?v=O1Mrpt6H_jg", "m": 13, "yt": {"id": "O1Mrpt6H_jg", "ch": "AmandaLovesToAudit"}, "why": "An overview of testing internal controls from walkthrough to sample."}, {"kind": "read", "req": true, "label": "Linford, design vs operating effectiveness", "url": "https://linfordco.com/blog/design-vs-operating-effectiveness/", "m": 8, "why": "What each test asks and how it is evidenced."}, {"kind": "read", "req": false, "label": "Anthropic audit-support skill: design and operating effectiveness", "url": "https://skillselion.com/skills/anthropics/knowledge-work-plugins/audit-support", "m": 10, "why": "The two tests as an agent would be told them."}]},
  "wc2:s2": {"read": [{"label": "IS Partners, \"5 Types of Testing Methods Used in Audits\": inquiry, observation, inspection, reperformance", "url": "https://www.ispartnersllc.com/blog/five-types-testing-methods-used-audits/", "m": 8}], "aieng": [], "sd": [], "res": [{"kind": "video", "req": true, "label": "9 Types of Audit Procedures and Evidence", "url": "https://www.youtube.com/watch?v=1KAo8Y-k-jY", "m": 7, "yt": {"id": "1KAo8Y-k-jY", "ch": "Edspira"}, "why": "Names the audit procedures, including inquiry, inspection and reperformance, in plain terms."}, {"kind": "video", "req": false, "label": "Audit Evidence: Inquiries, Recalculation, Reperformance and Observation", "url": "https://www.youtube.com/watch?v=Xs5sO2o980w", "m": 10, "yt": {"id": "Xs5sO2o980w", "ch": "Farhat Lectures. The # 1 CPA & Accounting Courses"}, "why": "Ranks inquiry, observation, inspection and recalculation by how strong the evidence is."}, {"kind": "read", "req": true, "label": "IS Partners, 5 types of testing methods used in audits", "url": "https://www.ispartnersllc.com/blog/five-types-testing-methods-used-audits/", "m": 8, "why": "Inquiry, observation, inspection, re-performance, with examples."}, {"kind": "read", "req": false, "label": "Anthropic audit-support skill: the four methods", "url": "https://skillselion.com/skills/anthropics/knowledge-work-plugins/audit-support", "m": 10, "why": "The operating-effectiveness line that lists them."}]},
  "wc2:s3": {"read": [{"label": "Schneider Downs, \"IPE 101\": information produced by the entity, key reports vs. populations", "url": "https://schneiderdowns.com/our-thoughts-on/ipe-understanding-information-produced-by-entity/", "m": 10}], "aieng": [], "sd": [], "res": [{"kind": "video", "req": true, "label": "IUC and IPE Audit Procedures", "url": "https://www.youtube.com/watch?v=S9TWP1P9YIg", "m": 3, "yt": {"id": "S9TWP1P9YIg", "ch": "Linford & Company LLP"}, "why": "Short pass over why a report the company produced must be tested before it is relied on."}, {"kind": "read", "req": true, "label": "Schneider Downs, IPE 101", "url": "https://schneiderdowns.com/our-thoughts-on/ipe-understanding-information-produced-by-entity/", "m": 8, "why": "Why a population report must be checked before sampling."}, {"kind": "read", "req": false, "label": "Anthropic audit-support skill: IT-dependent manual controls", "url": "https://skillselion.com/skills/anthropics/knowledge-work-plugins/audit-support", "m": 10, "why": "The testing approach for IPE."}]},
  "wc2:s4": {"read": [{"label": "PCAOB AS 2315, Audit Sampling: sample-size guidance by population and frequency", "url": "https://pcaobus.org/oversight/standards/auditing-standards/details/AS2315", "m": 10}], "aieng": [], "sd": [], "res": [{"kind": "video", "req": true, "label": "Audit Sampling", "url": "https://www.youtube.com/watch?v=sRczLv3zvWM", "m": 9, "yt": {"id": "sRczLv3zvWM", "ch": "Edspira"}, "why": "How sample size is chosen and why it depends on risk and the population."}, {"kind": "video", "req": false, "label": "Attribute Sampling Audit", "url": "https://www.youtube.com/watch?v=fMxFCTZClLU", "m": 23, "yt": {"id": "fMxFCTZClLU", "ch": "Farhat Lectures. The # 1 CPA & Accounting Courses"}, "why": "Attribute sampling is the control-testing case; watch for tolerable deviation rate and how size follows it."}, {"kind": "read", "req": true, "label": "Anthropic audit-support skill: sample size guidance", "url": "https://skillselion.com/skills/anthropics/knowledge-work-plugins/audit-support", "m": 5, "why": "The table that maps frequency to sample size."}, {"kind": "read", "req": false, "label": "PCAOB AS 2315, audit sampling", "url": "https://pcaobus.org/oversight/standards/auditing-standards/details/AS2315", "m": 15, "why": "The standard behind the table."}]},
  "wc2:s5": {"read": [{"label": "Trullion, \"Audit Workpapers: A Practitioner's Guide\": tickmarks and documenting exceptions", "url": "https://trullion.com/blog/audit-workpapers/", "m": 10}, {"label": "AuditDashboard, \"What Is a PBC Request List?\"", "url": "https://www.auditdashboard.com/post/what-is-a-pbc-request-list-or-pbc-list", "m": 6}], "aieng": [], "sd": [], "res": [{"kind": "video", "req": true, "label": "The basics of a working paper", "url": "https://www.youtube.com/watch?v=0B8dxqwuC2c", "m": 3, "yt": {"id": "0B8dxqwuC2c", "ch": "AmandaLovesToAudit"}, "why": "What a working paper holds and why evidence and tickmarks are kept in it."}, {"kind": "video", "req": false, "label": "Audit Workpaper Basic Practices", "url": "https://www.youtube.com/watch?v=ZVl57fUYcbE", "m": 10, "yt": {"id": "ZVl57fUYcbE", "ch": "Professor CPA"}, "why": "Workpaper practice with an example showing tickmarks and cross-referencing to evidence."}, {"kind": "read", "req": true, "label": "Trullion, audit workpapers: a practitioner's guide", "url": "https://trullion.com/blog/audit-workpapers/", "m": 10, "why": "Tickmarks, redboxing and the workpaper layout."}, {"kind": "read", "req": false, "label": "AuditDashboard, what is a PBC request list", "url": "https://www.auditdashboard.com/post/what-is-a-pbc-request-list-or-pbc-list", "m": 6, "why": "What a PBC request must name."}]},
  "wc2:s6": {"read": [{"label": "Pathlock, \"What Is a Material Weakness?\": deficiency, significant deficiency, material weakness defined", "url": "https://pathlock.com/learn/what-is-a-material-weakness/", "m": 8}], "aieng": [], "sd": [], "res": [{"kind": "video", "req": true, "label": "Material Weakness vs. Significant Deficiency", "url": "https://www.youtube.com/watch?v=79yCmgMA3mw", "m": 7, "yt": {"id": "79yCmgMA3mw", "ch": "Edspira"}, "why": "Separates a deficiency, a significant deficiency and a material weakness with examples."}, {"kind": "video", "req": false, "label": "Internal Control Deficiencies: Material Weakness vs Significant Deficiency", "url": "https://www.youtube.com/watch?v=lAFc-Db9VT0", "m": 19, "yt": {"id": "lAFc-Db9VT0", "ch": "Farhat Lectures. The # 1 CPA & Accounting Courses"}, "why": "Longer treatment of the same three levels and how severity is judged."}, {"kind": "read", "req": true, "label": "Pathlock, what is a material weakness", "url": "https://pathlock.com/learn/what-is-a-material-weakness/", "m": 8, "why": "Deficiency, significant deficiency, material weakness in order."}, {"kind": "read", "req": false, "label": "PCAOB AS 2201, Appendix A definitions", "url": "https://pcaobus.org/oversight/standards/auditing-standards/details/AS2201", "m": 15, "why": "Paragraphs .A3, .A7 and .A11, the definitions themselves."}]},
  "wc2:s7": {"read": [{"label": "SailPoint, \"What Are IT General Controls (ITGC)?\": why auditors rely on them to trust automated controls", "url": "https://www.sailpoint.com/identity-library/it-general-controls", "m": 10}], "aieng": [], "sd": [], "res": [{"kind": "video", "req": true, "label": "IT controls - General vs Application Controls", "url": "https://www.youtube.com/watch?v=bafb1IyUKUU", "m": 14, "yt": {"id": "bafb1IyUKUU", "ch": "AmandaLovesToAudit"}, "why": "Explains general controls against application controls and why the first underpin the second."}, {"kind": "read", "req": true, "label": "SailPoint, what are IT general controls", "url": "https://www.sailpoint.com/identity-library/it-general-controls", "m": 8, "why": "Why auditors rely on automated controls only when ITGCs hold."}, {"kind": "read", "req": false, "label": "Anthropic audit-support skill: automated controls", "url": "https://skillselion.com/skills/anthropics/knowledge-work-plugins/audit-support", "m": 10, "why": "The testing approach for automated controls."}]},
  "wc2:s8": {"read": [{"label": "Claude docs, Structured outputs: schema-guaranteed JSON alongside citations", "url": "https://platform.claude.com/docs/en/build-with-claude/structured-outputs", "m": 8}], "aieng": [{"label": "AI Engineering from Scratch, phase 13, lesson 04: structured-output", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F13-tools-and-protocols%2F04-structured-output", "m": 25}], "sd": [{"p": "grounding", "t": "citations", "why": "This is the off-the-shelf version of the citation design built earlier in this session."}, {"p": "grounding", "t": "structured", "why": "Combine with structured outputs for a fixed schema, noting the platform's own constraint that citations and strict JSON schemas don't currently compose."}], "res": [{"kind": "video", "req": true, "label": "Anthropic Claude's Citations: A Hands-on Demo", "url": "https://www.youtube.com/watch?v=piCAuOk5Jvk", "m": 10, "yt": {"id": "piCAuOk5Jvk", "ch": "Fahd Mirza"}, "why": "Hands-on demo of citations on documents, to see what a valid pointer looks like."}, {"kind": "read", "req": true, "label": "Claude API: how citations work", "url": "https://docs.claude.com/en/docs/build-with-claude/citations#how-citations-work", "m": 8, "why": "Steps 1 to 3: the model cites, the API validates the pointer."}, {"kind": "read", "req": false, "label": "Claude docs: structured outputs", "url": "https://platform.claude.com/docs/en/build-with-claude/structured-outputs", "m": 10, "why": "Schema-guaranteed JSON, the other half of constrained output."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 13, lesson 04: structured-output", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F13-tools-and-protocols%2F04-structured-output", "m": 25, "why": "The matching lesson, worked through in code."}]},
  "wc3:0": {"read": [{"label": "Docling Technical Report — the document-conversion pipeline across native PDF, scans, and layout parsing", "url": "https://arxiv.org/html/2501.17887v1", "m": 20}], "aieng": [{"label": "AI Engineering from Scratch, phase 4, lesson 19: OCR Document Understanding", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F04-computer-vision%2F19-ocr-document-understanding", "m": 25}], "sd": [], "figIdea": "A pipeline diagram: upload -> type detection -> parser per type (native-PDF text layer, OCR+layout for scans, cell reader for spreadsheets, transcript for recordings) -> one normalised document model.", "res": [{"kind": "video", "req": true, "label": "What Is Docling? Transforming Unstructured Data for RAG and AI", "url": "https://www.youtube.com/watch?v=zSA7ylHP6AY", "m": 9, "yt": {"id": "zSA7ylHP6AY", "ch": "IBM Technology"}, "why": "The upload, parse and normalised-document flow that Docling implements."}, {"kind": "video", "req": false, "label": "How Docling turns documents into usable AI data", "url": "https://www.youtube.com/watch?v=BWxdLm1KqTU", "m": 13, "yt": {"id": "BWxdLm1KqTU", "ch": "Red Hat"}, "why": "Shows a parser pipeline turning mixed document types into one usable data model."}, {"kind": "read", "req": true, "label": "Docling technical report", "url": "https://arxiv.org/html/2501.17887v1", "m": 15, "why": "The conversion pipeline from file to structured document."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 4, lesson 19: OCR Document Understanding", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F04-computer-vision%2F19-ocr-document-understanding", "m": 25, "why": "The matching lesson, worked through in code."}]},
  "wc3:1": {"read": [{"label": "Docling Technical Report — the DoclingDocument data model, provenance and bounding-box fields", "url": "https://arxiv.org/html/2501.17887v1", "m": 20}], "aieng": [], "sd": [{"p": "grounding", "t": "citations", "why": "Coordinates are what make a citation possible: drop the span pointer at parse time and there is nothing left to cite later."}], "figIdea": "A span object diagram: document -> page -> bounding box (plus timestamp for recordings), with a derived artifact holding a pointer back to its source span.", "res": [{"kind": "video", "req": true, "label": "How Docling turns documents into usable AI data", "url": "https://www.youtube.com/watch?v=BWxdLm1KqTU", "m": 13, "yt": {"id": "BWxdLm1KqTU", "ch": "Red Hat"}, "why": "Shows what Docling keeps from each page so downstream steps can point back to it."}, {"kind": "read", "req": true, "label": "Docling technical report: the data model", "url": "https://arxiv.org/html/2501.17887v1", "m": 15, "why": "Why coordinates sit at the centre of DoclingDocument."}]},
  "wc3:2": {"read": [{"label": "Docling Document concept docs — the TableItem structure, with per-cell coordinates", "url": "https://docling-project.github.io/docling/concepts/docling_document/", "m": 15}], "aieng": [{"label": "AI Engineering from Scratch, phase 4, lesson 19: OCR Document Understanding", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F04-computer-vision%2F19-ocr-document-understanding", "m": 20}], "sd": [{"p": "grounding", "t": "structured", "why": "Table cells kept as structured objects rather than flattened text, so an amount can still be cited to its exact cell."}], "res": [{"kind": "video", "req": true, "label": "Introduction to PDF Parsing, challenges and methods (RAG Series)", "url": "https://www.youtube.com/watch?v=Hhlij7PtrUY", "m": 10, "yt": {"id": "Hhlij7PtrUY", "ch": "AI Bites"}, "why": "Why tables break naive text extraction and what structure-aware parsing does instead."}, {"kind": "video", "req": false, "label": "What Is Docling? Transforming Unstructured Data for RAG and AI", "url": "https://www.youtube.com/watch?v=zSA7ylHP6AY", "m": 9, "yt": {"id": "zSA7ylHP6AY", "ch": "IBM Technology"}, "why": "Docling keeping tables as structure for RAG rather than flattened text."}, {"kind": "read", "req": true, "label": "Docling, the document data model", "url": "https://docling-project.github.io/docling/concepts/docling_document/", "m": 10, "why": "The TableItem structure, with cell coordinates."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 4, lesson 19: OCR Document Understanding", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F04-computer-vision%2F19-ocr-document-understanding", "m": 20, "why": "The matching lesson, worked through in code."}]},
  "wc3:3": {"read": [{"label": "Docling Technical Report — the per-region OCR confidence scoring discussion", "url": "https://arxiv.org/html/2501.17887v1", "m": 15}], "aieng": [], "sd": [{"p": "grounding", "t": "eval-gate", "why": "Low OCR confidence on a value the answer depends on should gate the result to insufficient rather than silently pass a bad extraction downstream."}], "res": [{"kind": "read", "req": true, "label": "Docling technical report: the OCR paragraph", "url": "https://arxiv.org/html/2501.17887v1#S4.SS1.SSSx3", "m": 3, "why": "Per-region OCR output you can carry forward."}]},
  "wc3:4": {"read": [{"label": "SBERT docs — Sparse Encoder models and the Retrieve & Re-Rank pattern, the lexical-plus-dense half of hybrid", "url": "https://www.sbert.net/", "m": 20}], "aieng": [], "sd": [], "figIdea": "A hybrid retrieval pipeline: query -> lexical (BM25/pg_fts) candidates + dense (embedding) candidates -> merge -> rerank -> top-k, with a note that metadata is prefixed into the text rather than blended in vector space.", "figs": ["hybridRetrieval"], "res": [{"kind": "video", "req": true, "label": "Hybrid RAG explained: dense, BM25 and RRF", "url": "https://www.youtube.com/watch?v=UgYrGLKyYmI", "m": 8, "why": "Exact identifiers and meaning in one ranked list.", "yt": {"id": "UgYrGLKyYmI", "ch": "Kevin Obura"}}, {"kind": "read", "req": false, "label": "Sentence-Transformers: retrieve and re-rank", "url": "https://www.sbert.net/examples/sparse_encoder/applications/retrieve_rerank/README.html#comprehensive-evaluation-hybrid-search-pipeline", "m": 5, "why": "The reciprocal rank fusion paragraph."}]},
  "wc3:5": {"read": [{"label": "Anthropic privacy docs — default non-training use of API/commercial-product inputs, the baseline a zero-retention agreement extends", "url": "https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training", "m": 15}], "aieng": [], "sd": [{"p": "reliability", "t": "bulkhead", "why": "Per-tenant storage, keys and index with no cross-tenant path is a bulkhead: one tenant's failure or breach cannot cross into another's."}], "res": [{"kind": "video", "req": true, "label": "Multitenancy Explained", "url": "https://www.youtube.com/watch?v=60ccSmOxpMw", "m": 4, "yt": {"id": "60ccSmOxpMw", "ch": "IBM Technology"}, "why": "Four-minute grounding in multitenancy and why isolation is the central concern."}, {"kind": "video", "req": false, "label": "Everything you need to know about Postgres Row Level Security", "url": "https://www.youtube.com/watch?v=vZT1Qx2xUCo", "m": 19, "yt": {"id": "vZT1Qx2xUCo", "ch": "Microsoft Developer"}, "why": "Postgres row-level security in depth, the mechanism behind your alfred_ evidence."}, {"kind": "read", "req": true, "label": "AWS: SaaS tenant isolation strategies", "url": "https://docs.aws.amazon.com/whitepapers/latest/saas-tenant-isolation-strategies/introduction.html", "m": 20, "why": "Silo isolation per engagement, in the vendor's words."}, {"kind": "read", "req": false, "label": "Anthropic privacy: is my data used for model training", "url": "https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training", "m": 5, "why": "What a provider-side boundary can promise."}]},
  "wc3:6": {"read": [{"book": "DDIA, 2e: ch. 11 Batch Processing → the opening sections: batch jobs judged by throughput, where per-request latency is not the constraint", "m": 15}], "aieng": [], "sd": [{"p": "scaling-writes", "t": "batching", "why": "Tens of thousands of pages is a batch workload: throughput per page is the number that matters, not per-request latency."}], "res": [{"kind": "video", "req": true, "label": "Back-Of-The-Envelope Estimation / Capacity Planning", "url": "https://www.youtube.com/watch?v=UC5xf8FbdJc", "m": 9, "yt": {"id": "UC5xf8FbdJc", "ch": "ByteByteGo"}, "why": "The standard method for estimating storage, throughput and cost out loud."}, {"kind": "video", "req": false, "label": "WTF is MapReduce?? [Batch Processing]", "url": "https://www.youtube.com/watch?v=lHp7M078nHo", "m": 10, "yt": {"id": "lHp7M078nHo", "ch": "Jordan has no life"}, "why": "Batch processing explained as throughput-driven work where per-request latency is not the constraint."}, {"kind": "keep", "src": "book", "req": true, "label": "DDIA, 2e: ch. 11 Batch Processing → the opening sections: batch jobs judged by throughput, where per-request latency is not the constraint", "book": "DDIA, 2e: ch. 11 Batch Processing → the opening sections: batch jobs judged by throughput, where per-request latency is not the constraint", "m": 15, "why": "Batch jobs judged by throughput: the frame for page-count estimates."}]},
  "wc3:s0": {"read": [{"label": "DocLayNet paper — the 11-class layout segmentation dataset (reading order itself is covered by the Docling report you already have, not this paper)", "url": "https://arxiv.org/abs/2206.01062", "m": 15}], "aieng": [{"label": "AI Engineering from Scratch, phase 4, lesson 19: OCR Document Understanding", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F04-computer-vision%2F19-ocr-document-understanding", "m": 20}], "sd": [], "res": [{"kind": "video", "req": true, "label": "What Is Docling? Transforming Unstructured Data for RAG and AI", "url": "https://www.youtube.com/watch?v=zSA7ylHP6AY", "m": 9, "yt": {"id": "zSA7ylHP6AY", "ch": "IBM Technology"}, "why": "A short tour of Docling: layout model, reading order and the document it assembles."}, {"kind": "video", "req": false, "label": "Introduction to PDF Parsing, challenges and methods (RAG Series)", "url": "https://www.youtube.com/watch?v=Hhlij7PtrUY", "m": 10, "yt": {"id": "Hhlij7PtrUY", "ch": "AI Bites"}, "why": "Why PDFs are hard to parse and how layout-aware methods recover structure and order."}, {"kind": "read", "req": true, "label": "Docling technical report: the layout analysis model", "url": "https://arxiv.org/html/2501.17887v1#S4.SS1.SSSx1", "m": 3, "why": "What the layout model predicts: boxes and classes per page."}, {"kind": "read", "req": true, "label": "Docling technical report: assembly and reading order", "url": "https://arxiv.org/html/2501.17887v1#S4.SS1.SSSx4", "m": 2, "why": "How the detected pieces become one reading order."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 4, lesson 19: OCR Document Understanding", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F04-computer-vision%2F19-ocr-document-understanding", "m": 20, "why": "The matching lesson, worked through in code."}]},
  "wc3:s1": {"read": [{"label": "DocLayNet paper — the table class among its 11 layout categories, and why table regions need separate handling", "url": "https://arxiv.org/abs/2206.01062", "m": 10}], "aieng": [{"label": "AI Engineering from Scratch, phase 4, lesson 19: OCR Document Understanding", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F04-computer-vision%2F19-ocr-document-understanding", "m": 20}], "sd": [], "res": [{"kind": "video", "req": true, "label": "What Is Docling? Transforming Unstructured Data for RAG and AI", "url": "https://www.youtube.com/watch?v=zSA7ylHP6AY", "m": 9, "yt": {"id": "zSA7ylHP6AY", "ch": "IBM Technology"}, "why": "Shows how Docling recovers tables as structured cells instead of flat text."}, {"kind": "video", "req": false, "label": "Introduction to PDF Parsing, challenges and methods (RAG Series)", "url": "https://www.youtube.com/watch?v=Hhlij7PtrUY", "m": 10, "yt": {"id": "Hhlij7PtrUY", "ch": "AI Bites"}, "why": "Covers table and layout parsing challenges across PDF parsing methods."}, {"kind": "read", "req": true, "label": "Docling technical report: table structure recognition", "url": "https://arxiv.org/html/2501.17887v1#S4.SS1.SSSx2", "m": 3, "why": "How TableFormer recovers rows, columns and cells."}, {"kind": "read", "req": false, "label": "Docling, the document data model", "url": "https://docling-project.github.io/docling/concepts/docling_document/", "m": 10, "why": "Where a recovered table lives, cell by cell."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 4, lesson 19: OCR Document Understanding", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F04-computer-vision%2F19-ocr-document-understanding", "m": 20, "why": "The matching lesson, worked through in code."}]},
  "wc3:s2": {"read": [{"label": "Docling Technical Report — the reasoning behind the provenance model that backs DoclingDocument", "url": "https://arxiv.org/html/2501.17887v1", "m": 15}], "aieng": [], "sd": [{"p": "grounding", "t": "citations", "why": "A provenance model is the mechanism a citation feature is built on."}], "res": [{"kind": "video", "req": true, "label": "How Docling turns documents into usable AI data", "url": "https://www.youtube.com/watch?v=BWxdLm1KqTU", "m": 13, "yt": {"id": "BWxdLm1KqTU", "ch": "Red Hat"}, "why": "What Docling's document model keeps per item and how it feeds AI pipelines."}, {"kind": "read", "req": true, "label": "Docling, the document data model", "url": "https://docling-project.github.io/docling/concepts/docling_document/", "m": 10, "why": "The model that carries page, box and span for every item."}, {"kind": "read", "req": false, "label": "Docling reference: ProvenanceItem", "url": "https://docling-project.github.io/docling/reference/docling_document/#docling_core.types.doc.ProvenanceItem", "m": 3, "why": "The exact fields behind a red box."}]},
  "wc3:s3": {"read": [{"label": "Docling Document concept docs — confidence fields on OCR-derived items", "url": "https://docling-project.github.io/docling/concepts/docling_document/", "m": 15}], "aieng": [], "sd": [{"p": "grounding", "t": "eval-gate", "why": "A confidence field only matters once something downstream reads it and gates on it."}], "res": [{"kind": "read", "req": true, "label": "Docling technical report: the OCR paragraph", "url": "https://arxiv.org/html/2501.17887v1#S4.SS1.SSSx3", "m": 3, "why": "What OCR returns per region and how it is used."}, {"kind": "read", "req": false, "label": "Docling, the document data model", "url": "https://docling-project.github.io/docling/concepts/docling_document/", "m": 10, "why": "Where per-item confidence travels with the data."}]},
  "wc3:s4": {"read": [{"label": "Pinecone: hybrid search — the alpha-weighted fusion of sparse and dense scores", "url": "https://www.pinecone.io/learn/hybrid-search-intro/", "m": 15}], "aieng": [], "sd": [{"p": "search", "t": "hybrid-rerank", "why": "Rank fusion is the mechanical step this technique names: merging lexical and dense candidate lists into one ranking."}], "res": [{"kind": "video", "req": true, "label": "Hybrid RAG explained: dense, BM25 and RRF", "url": "https://www.youtube.com/watch?v=UgYrGLKyYmI", "m": 8, "why": "Why exact terms and meaning need different retrievers, and how RRF merges them.", "yt": {"id": "UgYrGLKyYmI", "ch": "Kevin Obura"}}, {"kind": "read", "req": true, "label": "Sentence-Transformers: retrieve and re-rank", "url": "https://www.sbert.net/examples/sparse_encoder/applications/retrieve_rerank/README.html#comprehensive-evaluation-hybrid-search-pipeline", "m": 5, "why": "The reciprocal rank fusion paragraph, with a worked evaluation."}, {"kind": "video", "req": false, "label": "Build your own hybrid search", "url": "https://www.youtube.com/watch?v=BXvCxG_H31M", "m": 23, "why": "A coded walk through a sparse plus dense index; skim to see the fusion step.", "yt": {"id": "BXvCxG_H31M", "ch": "Abhishek Thakur"}}, {"kind": "read", "req": false, "label": "Pinecone: hybrid search", "url": "https://www.pinecone.io/learn/hybrid-search-intro/", "m": 10, "why": "The alpha-weighted alternative to rank fusion."}]},
  "wc3:s5": {"read": [{"label": "AWS: SaaS Tenant Isolation Strategies — the silo model, which matches per-engagement isolation here", "url": "https://docs.aws.amazon.com/whitepapers/latest/saas-tenant-isolation-strategies/introduction.html", "m": 20}], "aieng": [], "sd": [{"p": "reliability", "t": "bulkhead", "why": "The silo model in this whitepaper is a bulkhead: one tenant's load or failure cannot reach another's."}], "res": [{"kind": "video", "req": true, "label": "Multi-tenant Architecture for SaaS", "url": "https://www.youtube.com/watch?v=e8k6TynqGFs", "m": 12, "yt": {"id": "e8k6TynqGFs", "ch": "CodeOpinion"}, "why": "A clear walk through multi-tenant designs and the isolation trade-offs of each."}, {"kind": "video", "req": false, "label": "Everything you need to know about Postgres Row Level Security", "url": "https://www.youtube.com/watch?v=vZT1Qx2xUCo", "m": 19, "yt": {"id": "vZT1Qx2xUCo", "ch": "Microsoft Developer"}, "why": "Postgres row-level security in depth, the pool-model mechanism behind your alfred_ story."}, {"kind": "read", "req": true, "label": "AWS: SaaS tenant isolation strategies", "url": "https://docs.aws.amazon.com/whitepapers/latest/saas-tenant-isolation-strategies/introduction.html", "m": 20, "why": "Silo against pool, which is the choice here."}, {"kind": "keep", "src": "book", "req": false, "label": "DDIA 2e, ch. 7 Sharding → Sharding of Key-Value Data", "book": "DDIA 2e, ch. 7 Sharding → Sharding of Key-Value Data", "m": 15, "why": "Sharding by tenant is key-value sharding with a hard boundary."}]},
  "wc3:s6": {"read": [{"label": "Anthropic privacy docs — default non-training use of API and commercial-product inputs", "url": "https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training", "m": 15}], "aieng": [], "sd": [], "res": [{"kind": "read", "req": true, "label": "Anthropic: what zero data retention covers", "url": "https://platform.claude.com/docs/en/manage-claude/api-and-data-retention#zero-data-retention-zdr-scope", "m": 5, "why": "What ZDR covers and what it leaves out."}, {"kind": "read", "req": false, "label": "Anthropic privacy: is my data used for model training", "url": "https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training", "m": 5, "why": "The default non-training stance for API use."}]},
  "wc4:0": {"read": [{"label": "Anthropic: Building effective agents, the workflow-pattern section this pipeline follows (code assembles structure, the model only proposes it)", "url": "https://www.anthropic.com/research/building-effective-agents", "m": 15}], "aieng": [{"label": "AI Engineering from Scratch, phase 13, lesson 04: structured output", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F13-tools-and-protocols%2F04-structured-output", "m": 20}], "sd": [{"p": "grounding", "t": "citations", "why": "Every node the model proposes must cite a timestamp in the recording, the citations technique for grounding output in evidence."}, {"p": "multi-step", "t": "orchestration", "why": "Code assembles the graph and only accepts cited proposals: an orchestration pattern, not a model that draws the flowchart itself."}], "figIdea": "Pipeline diagram: transcript to timestamped node/edge proposals to a code-assembled graph to a rendered flowchart.", "res": [{"kind": "video", "req": false, "label": "What is Process Mining?", "url": "https://www.youtube.com/watch?v=5thuFbUQ7Qg", "m": 7, "yt": {"id": "5thuFbUQ7Qg", "ch": "IBM Technology"}, "why": "Shows how steps, actors and timestamps become an event log and a process graph."}, {"kind": "video", "req": false, "label": "Structured Output from LLMs: Grammars, Regex, and State Machines", "url": "https://www.youtube.com/watch?v=xpvFinvqRCA", "m": 18, "yt": {"id": "xpvFinvqRCA", "ch": "Efficient NLP"}, "why": "How structured output is constrained so a model proposes nodes in a fixed schema."}, {"kind": "read", "req": true, "label": "Anthropic: Building effective agents", "url": "https://www.anthropic.com/research/building-effective-agents", "m": 15, "why": "The workflow patterns to build the transcript-to-graph path from."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 13, lesson 04: structured output", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F13-tools-and-protocols%2F04-structured-output", "m": 20, "why": "The matching lesson, worked through in code."}]},
  "wc4:1": {"read": [{"label": "Anthropic: Building effective agents, the human-in-the-loop checkpoint pattern", "url": "https://www.anthropic.com/research/building-effective-agents", "m": 10}], "aieng": [{"label": "AI Engineering from Scratch, phase 14, lesson 12: Anthropic workflow patterns", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F14-agent-engineering%2F12-anthropic-workflow-patterns", "m": 20}], "sd": [{"p": "agent-safety", "t": "hitl-undo", "why": "Human confirmation before a mapping is trusted is the core agent-safety technique this step practices."}], "figIdea": "The propose-confirm-log loop, with the logged confirmation feeding into next year's starting graph.", "res": [{"kind": "read", "req": true, "label": "Anthropic: Building effective agents", "url": "https://www.anthropic.com/research/building-effective-agents", "m": 15, "why": "Where a human checkpoint belongs in an agent workflow."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 14, lesson 12: Anthropic workflow patterns", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F14-agent-engineering%2F12-anthropic-workflow-patterns", "m": 20, "why": "The matching lesson, worked through in code."}]},
  "wc4:2": {"read": [{"book": "DDIA, 2e: ch. 12 Stream Processing → Databases and Streams → Change Data Capture, Event Sourcing, State, Streams, and Immutability: history you can diff instead of rows you overwrite", "m": 20}], "aieng": [], "sd": [{"p": "consistency", "t": "event-sourcing", "why": "Versioning the graph and diffing it year over year is event sourcing applied to an audit workpaper."}, {"p": "consistency", "t": "cdc", "why": "Change data capture is the same idea applied to a live database rather than a yearly snapshot."}], "figIdea": "Two graph versions stacked with the changed nodes (new approver, swapped system, automated step gone manual) highlighted between them.", "figs": ["graphDiffYearOverYear"], "res": [{"kind": "video", "req": true, "label": "Event Sourcing 101: Storing Data as Events", "url": "https://www.youtube.com/watch?v=tIDqyrYscgk", "m": 5, "yt": {"id": "tIDqyrYscgk", "ch": "Confluent, an IBM Company"}, "why": "Storing state as an append-only history of events you can replay and compare."}, {"kind": "video", "req": false, "label": "Event Sourcing Explained", "url": "https://www.youtube.com/watch?v=yFjzGRb8NOk", "m": 6, "yt": {"id": "yFjzGRb8NOk", "ch": "Drawing Boxes"}, "why": "A second explanation of event sourcing and why history beats overwritten rows."}, {"kind": "keep", "src": "book", "req": true, "label": "DDIA, 2e: ch. 12 Stream Processing → Databases and Streams → Change Data Capture, Event Sourcing, State, Streams, and Immutability: history you can diff instead of rows you overwrite", "book": "DDIA, 2e: ch. 12 Stream Processing → Databases and Streams → Change Data Capture, Event Sourcing, State, Streams, and Immutability: history you can diff instead of rows you overwrite", "m": 20, "why": "Change data capture and event sourcing: how to keep and diff versions."}]},
  "wc4:3": {"read": [{"label": "Anthropic: Building effective agents, the memory and context section underlying provenance-preserving retrieval", "url": "https://www.anthropic.com/research/building-effective-agents", "m": 10}], "aieng": [{"label": "AI Engineering from Scratch, phase 14, lesson 07: memory, virtual context, MemGPT", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F14-agent-engineering%2F07-memory-virtual-context-memgpt", "m": 20}], "sd": [{"p": "agent-durability", "t": "transcript-checkpoint", "why": "Storing facts with provenance so memory accumulates rather than drifts is the same discipline as checkpointing a transcript."}], "res": [{"kind": "video", "req": true, "label": "Memory for agents (conceptual video)", "url": "https://www.youtube.com/watch?v=JTL0yp85FsE", "m": 7, "yt": {"id": "JTL0yp85FsE", "ch": "LangChain"}, "why": "A conceptual look at how agents store and retrieve memory across runs."}, {"kind": "video", "req": false, "label": "Agent Memory Explained in 5 Minutes", "url": "https://www.youtube.com/watch?v=0P-ACuHyu-0", "m": 5, "yt": {"id": "0P-ACuHyu-0", "ch": "KodeKloud"}, "why": "A short explainer of agent memory types and how stored facts are recalled."}, {"kind": "read", "req": true, "label": "Anthropic: Building effective agents", "url": "https://www.anthropic.com/research/building-effective-agents", "m": 15, "why": "Memory and context as part of the agent loop."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch, phase 14, lesson 07: memory, virtual context, MemGPT", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F14-agent-engineering%2F07-memory-virtual-context-memgpt", "m": 20, "why": "The matching lesson, worked through in code."}]},
  "wc4:s0": {"read": [{"label": "PCAOB AS 2201: walkthroughs as the primary way to understand a process and identify controls", "url": "https://pcaobus.org/oversight/standards/auditing-standards/details/AS2201", "m": 15}], "aieng": [], "sd": [], "res": [{"kind": "video", "req": true, "label": "Basic FLOWCHARTING for auditors - documenting SYSTEMS OF INTERNAL CONTROL", "url": "https://www.youtube.com/watch?v=2De4hO3lu14", "m": 16, "yt": {"id": "2De4hO3lu14", "ch": "AmandaLovesToAudit"}, "why": "How auditors document a process as a flowchart of the system of internal control."}, {"kind": "video", "req": false, "label": "Mastering the Risk & Control Matrix (RCM)", "url": "https://www.youtube.com/watch?v=48TU4o1a0eQ", "m": 29, "yt": {"id": "48TU4o1a0eQ", "ch": "Audit Hacks by Heena"}, "why": "A step-by-step build of a risk and control matrix; watch the first half."}, {"kind": "read", "req": true, "label": "AuditBoard: SOX process narrative vs flowcharts", "url": "https://auditboard.com/blog/sox-process-narrative-vs-flowcharts", "m": 10, "why": "What each document records and when auditors use which."}, {"kind": "read", "req": true, "label": "Fieldguide: SOX risk assessment guide", "url": "https://www.fieldguide.io/resource-articles/sox-risk-assessment-guide", "m": 8, "why": "The risk and control matrix section."}]},
  "wc4:s1": {"read": [], "aieng": [], "sd": [], "res": [{"kind": "video", "req": true, "label": "Audit 101 - ASSERTIONS in plain English", "url": "https://www.youtube.com/watch?v=X37KHU7YDiw", "m": 12, "yt": {"id": "X37KHU7YDiw", "ch": "AmandaLovesToAudit"}, "why": "The audit assertions in plain English with examples, in auditors' own vocabulary."}, {"kind": "video", "req": false, "label": "Auditing - 1.5 - Financial Statement Assertions", "url": "https://www.youtube.com/watch?v=ZAggTMIt3LQ", "m": 14, "yt": {"id": "ZAggTMIt3LQ", "ch": "Patrick Lee"}, "why": "A second pass at the financial statement assertions and how they map to risks."}, {"kind": "read", "req": true, "label": "PCAOB AS 1105: audit evidence", "url": "https://pcaobus.org/oversight/standards/auditing-standards/details/AS1105#assertations", "m": 5, "why": "The assertions paragraph, from the standard itself."}, {"kind": "read", "req": false, "label": "Anthropic audit-support skill: SOX 404 primer", "url": "https://skillselion.com/skills/anthropics/knowledge-work-plugins/audit-support", "m": 10, "why": "How each control maps to an assertion."}]},
  "wc4:s2": {"read": [], "aieng": [], "sd": [{"p": "consistency", "t": "event-sourcing", "why": "Rolling forward prior-year work is the same event-sourced idea as diffing the graph year over year in wc4:2."}], "res": [{"kind": "read", "req": true, "label": "AuditBoard: best practices for effective SOX testing", "url": "https://go.auditboard.com/rs/961-ZQV-184/images/AB-AR-Best-Practices-Effective-SOX-Testing.pdf", "m": 15, "why": "How prior-year documentation is reused and updated."}]},
  "wc7:3": {"aieng": [], "read": [{"label": "Kitaru docs: what a replay is", "url": "https://docs.zenml.io/kitaru/core-concepts/replay", "m": 6}]},
  "wc7:s1": {"figs": ["forkReplay"], "read": []},
  "wc8:5": {"aieng": [{"label": "AI Engineering from Scratch, phase 15, lesson 12: durable execution", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F15-autonomous-systems%2F12-durable-execution", "m": 6}], "read": [{"label": "Temporal docs: activities, where side effects live", "url": "https://docs.temporal.io/activities", "m": 3}]},
  "wc9:1": {"aieng": [], "read": [{"label": "tau-bench paper: tool, agent and a simulated user, and pass^k", "url": "https://arxiv.org/abs/2406.12045", "m": 10}]},
  "wc9:3": {"aieng": [{"label": "AI Engineering from Scratch, phase 14, lesson 19: agent benchmarks", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F14-agent-engineering%2F19-benchmarks-swebench-gaia", "m": 5}], "read": []},
  "wc19:0": {"read": [{"label": "Twilio Elastic SIP Trunking: origination and termination, SIP URIs, security", "url": "https://www.twilio.com/docs/sip-trunking", "m": 10}, {"label": "TelcoBridges VoIP codec guide: the G.711 and Opus parts", "url": "https://telcobridges.com/learning/sip-trunking/voip-codec-guide/", "m": 6}, {"label": "Twilio Media Streams messages: what 8 kHz mu-law audio looks like on the wire", "url": "https://www.twilio.com/docs/voice/media-streams/websocket-messages", "m": 10}], "aieng": [], "sd": [], "figs": ["callPath"], "res": [{"kind": "video", "req": true, "label": "SIP, SDP, and RTP Work | Introduction to VoIP (Part 3)", "url": "https://www.youtube.com/watch?v=1is1PwQKo8w", "m": 12, "yt": {"id": "1is1PwQKo8w", "ch": "Network Direction"}, "why": "SIP setup messages and RTP media side by side, the split this step is about."}, {"kind": "video", "req": false, "label": "Real-Time Transport Protocol (RTP) in VoIP", "url": "https://www.youtube.com/watch?v=9dRY2_NmAuc", "m": 10, "yt": {"id": "9dRY2_NmAuc", "ch": "StormWind Studios"}, "why": "How RTP carries the audio in small timed packets over UDP."}, {"kind": "read", "req": true, "label": "Twilio Elastic SIP Trunking", "url": "https://www.twilio.com/docs/sip-trunking", "m": 10, "why": "The trunk alfred_ really uses: how a call arrives as SIP."}, {"kind": "read", "req": false, "label": "TelcoBridges VoIP codec guide", "url": "https://telcobridges.com/learning/sip-trunking/voip-codec-guide/", "m": 6, "why": "G.711 against Opus, and why phone audio is 8 kHz."}]},
  "wc19:1": {"read": [{"label": "WebRTC for the Curious, ch. 2 Signaling: SDP, offer and answer", "url": "https://webrtcforthecurious.com/docs/02-signaling/", "m": 12}, {"label": "WebRTC for the Curious, ch. 3 Connecting: NAT, STUN, TURN and ICE candidates", "url": "https://webrtcforthecurious.com/docs/03-connecting/", "m": 20}, {"label": "WebRTC for the Curious, ch. 4 Securing: DTLS and SRTP", "url": "https://webrtcforthecurious.com/docs/04-securing/", "m": 10}, {"label": "BlogGeek.me: the jitter buffer, delay against smoothness", "url": "https://bloggeek.me/webrtcglossary/jitter-buffer/", "m": 4}], "aieng": [], "sd": [], "figs": ["callPath"], "res": [{"kind": "video", "req": true, "label": "WebRTC in 100 seconds, and a video chat built from scratch", "url": "https://www.youtube.com/watch?v=WmR9IMUD_CY", "m": 12, "why": "The shortest tour of WebRTC: peers, signalling, and a working video chat.", "yt": {"id": "WmR9IMUD_CY", "ch": "Fireship"}}, {"kind": "read", "req": true, "label": "WebRTC for the Curious, ch. 3 Connecting", "url": "https://webrtcforthecurious.com/docs/03-connecting/", "m": 20, "why": "NAT, STUN, TURN and ICE, the part that makes calls connect."}, {"kind": "read", "req": false, "label": "WebRTC for the Curious, ch. 2 Signaling", "url": "https://webrtcforthecurious.com/docs/02-signaling/", "m": 12, "why": "What SDP offer and answer actually contain."}]},
  "wc19:2": {"read": [{"label": "WebRTC for the Curious, ch. 8 Applied WebRTC: the topologies section, SFU against MCU", "url": "https://webrtcforthecurious.com/docs/08-applied-webrtc/", "m": 8}, {"label": "LiveKit: rooms, participants and tracks", "url": "https://docs.livekit.io/intro/basics/rooms-participants-tracks/", "m": 5}, {"label": "BlogGeek.me: SFU, the comparison table", "url": "https://bloggeek.me/webrtcglossary/sfu/", "m": 5}], "aieng": [], "sd": [{"p": "real-time", "t": "stateful-routing", "why": "A call is a stateful session pinned to one server; this is the pattern in general."}], "figs": ["callPath"], "res": [{"kind": "video", "req": true, "label": "SFUs and MCUs (WebRTC tips)", "url": "https://www.youtube.com/watch?v=tHHpLraJKpQ", "m": 18, "why": "SFU against MCU in a few minutes, and when each is used.", "yt": {"id": "tHHpLraJKpQ", "ch": "WebRTC.ventures"}}, {"kind": "read", "req": true, "label": "LiveKit: rooms, participants and tracks", "url": "https://docs.livekit.io/intro/basics/rooms-participants-tracks/", "m": 5, "why": "The vocabulary your agent joins a call with."}, {"kind": "read", "req": false, "label": "WebRTC for the Curious, ch. 8 Applied WebRTC", "url": "https://webrtcforthecurious.com/docs/08-applied-webrtc/", "m": 8, "why": "The topologies section, SFU against MCU."}]},
  "wc19:3": {"read": [{"label": "LiveKit: agent dispatch, including dispatch from inbound SIP calls", "url": "https://docs.livekit.io/agents/server/agent-dispatch", "m": 10}, {"label": "LiveKit: server options, prewarm, load and drain (each job runs in its own process)", "url": "https://docs.livekit.io/agents/server/options", "m": 10}, {"label": "LiveKit: job lifecycle", "url": "https://docs.livekit.io/agents/server/job", "m": 10}, {"label": "Prisma: Postgres already has SKIP LOCKED, the pull side for contrast", "url": "https://www.prisma.io/blog/you-dont-need-a-job-queue-postgres-already-has-skip-locked", "m": 8}], "aieng": [{"label": "AI Engineering from Scratch: phase 14, lesson 29: production runtimes, queue, event and cron", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F14-agent-engineering%2F29-production-runtimes", "m": 30}], "sd": [{"p": "contention", "t": "claim-skip-locked", "why": "The pull side: how SMS jobs are claimed."}, {"p": "long-running", "t": "worker-pool", "why": "Queue plus worker pool, the shape a call does not use."}], "figs": ["skipLocked"], "res": [{"kind": "read", "req": true, "label": "LiveKit: agent dispatch", "url": "https://docs.livekit.io/agents/server/agent-dispatch", "m": 10, "why": "How an inbound SIP call gets an agent process."}, {"kind": "video", "req": false, "label": "The SKIP LOCKED feature in Postgres 9.5", "url": "https://www.youtube.com/watch?v=m6-63kpttQk", "m": 4, "why": "The pull side for contrast: SKIP LOCKED in one short demo.", "yt": {"id": "m6-63kpttQk", "ch": "PG Casts by Hashrocket"}}, {"kind": "read", "req": false, "label": "LiveKit: server options, prewarm and load", "url": "https://docs.livekit.io/agents/server/options", "m": 10, "why": "Each job runs in its own process; how load is advertised."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch: phase 14, lesson 29: production runtimes, queue, event and cron", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F14-agent-engineering%2F29-production-runtimes", "m": 30, "why": "The matching lesson in the course; go deeper here."}]},
  "wc19:4": {"read": [{"label": "LiveKit: the inbound call workflow, identifying SIP callers, agents answering calls", "url": "https://docs.livekit.io/telephony/accepting-calls/workflow-setup", "m": 8}, {"label": "LiveKit: SIP trunk setup and dispatch rules", "url": "https://docs.livekit.io/telephony/start/sip-trunk-setup", "m": 8}], "aieng": [], "sd": [], "figs": ["callPath"], "res": [{"kind": "video", "req": false, "label": "How to Set Up Voice AI Agents Using LiveKit + Twilio (Step by Step Guide)", "url": "https://www.youtube.com/watch?v=2snWgQ6Pyac", "m": 19, "yt": {"id": "2snWgQ6Pyac", "ch": "Henryk Brzozowski"}, "why": "Shows the same hops you trace: Twilio trunk, LiveKit inbound trunk, dispatch rule, agent worker."}, {"kind": "read", "req": true, "label": "LiveKit: the inbound call workflow", "url": "https://docs.livekit.io/telephony/accepting-calls/workflow-setup", "m": 8, "why": "Your own call path, written down by the vendor."}, {"kind": "read", "req": false, "label": "LiveKit: SIP trunk setup and dispatch rules", "url": "https://docs.livekit.io/telephony/start/sip-trunk-setup", "m": 8, "why": "The trunk and the rule that makes a room per call."}]},
  "wc20:0": {"read": [{"label": "Voice AI and Voice Agents, an illustrated primer: start at the latency section", "url": "https://voiceaiandvoiceagents.com/#latency", "m": 10}], "aieng": [{"label": "AI Engineering from Scratch: phase 6, lesson 01: audio fundamentals, sample rate and frames", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F06-speech-and-audio%2F01-audio-fundamentals", "m": 45}], "sd": [], "figs": ["nyquist", "spectrogramReading"], "res": [{"kind": "read", "req": true, "label": "Voice AI and voice agents, an illustrated primer", "url": "https://voiceaiandvoiceagents.com/#latency", "m": 10, "why": "Start at the latency section; sample rate and frames in context."}, {"kind": "video", "req": false, "label": "A digital media primer for geeks", "url": "https://www.youtube.com/watch?v=FG9jemV1T7I", "m": 31, "why": "Sampling, Nyquist and bit depth shown on real instruments.", "yt": {"id": "FG9jemV1T7I", "ch": "iopqu"}}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch: phase 6, lesson 01: audio fundamentals, sample rate and frames", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F06-speech-and-audio%2F01-audio-fundamentals", "m": 45, "why": "The matching lesson in the course; go deeper here."}]},
  "wc20:1": {"read": [{"label": "LiveKit: turn detection, the five strategies", "url": "https://docs.livekit.io/agents/logic/turns", "m": 8}, {"label": "LiveKit: the turn detector and endpointing defaults", "url": "https://docs.livekit.io/agents/logic/turns/turn-detector", "m": 8}, {"label": "Voice AI primer: turn detection", "url": "https://voiceaiandvoiceagents.com/#turn-detection", "m": 10}, {"label": "Silero VAD: the README (1 ms per 30 ms chunk on one CPU thread)", "url": "https://github.com/snakers4/silero-vad", "m": 4}], "aieng": [{"label": "AI Engineering from Scratch: phase 6, lesson 14: voice activity detection and turn-taking", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F06-speech-and-audio%2F14-voice-activity-detection-turn-taking", "m": 45}], "sd": [], "figs": ["turnTaking"], "res": [{"kind": "video", "req": true, "label": "The End of Annoying AI Interruptions? LiveKit Turn Detector v1 Tested", "url": "https://www.youtube.com/watch?v=3qyWxq4b91c", "m": 6, "yt": {"id": "3qyWxq4b91c", "ch": "LiveKit and codeSTACKr"}, "why": "What a turn detector adds over silence alone, and why it cuts fewer people off."}, {"kind": "video", "req": false, "label": "Voice Activity Detection | The key to realtime voice chat - Silero VAD", "url": "https://www.youtube.com/watch?v=HUbYXGeR8_c", "m": 9, "yt": {"id": "HUbYXGeR8_c", "ch": "HelloWrld"}, "why": "What a VAD like Silero does on each frame, the first of the two questions."}, {"kind": "read", "req": true, "label": "LiveKit: the turn detector and endpointing defaults", "url": "https://docs.livekit.io/agents/logic/turns/turn-detector", "m": 8, "why": "The numbers behind end-of-turn detection."}, {"kind": "read", "req": false, "label": "LiveKit: turn detection, the five strategies", "url": "https://docs.livekit.io/agents/logic/turns", "m": 8, "why": "Silence, VAD, model and realtime compared."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch: phase 6, lesson 14: voice activity detection and turn-taking", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F06-speech-and-audio%2F14-voice-activity-detection-turn-taking", "m": 45, "why": "The matching lesson in the course; go deeper here."}]},
  "wc20:2": {"read": [{"label": "LiveKit: turn-taking tuning, endpointing delay and preemptive generation", "url": "https://docs.livekit.io/agents/logic/turns/tuning", "m": 10}, {"label": "Deepgram: endpointing and interim results", "url": "https://developers.deepgram.com/docs/understand-endpointing-interim-results", "m": 8}, {"label": "Picovoice: streaming TTS and time to first audio", "url": "https://picovoice.ai/blog/streaming-text-to-speech-for-ai-agents/", "m": 6}], "aieng": [{"label": "AI Engineering from Scratch: phase 6, lesson 11: real-time audio processing, the latency budget", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F06-speech-and-audio%2F11-real-time-audio-processing", "m": 75}], "sd": [{"p": "llm-cost", "t": "streaming", "why": "Token streaming, the same idea one stage over."}], "figs": ["voicePipeline"], "res": [{"kind": "video", "req": true, "label": "Voice Agent Pipeline Explained: VAD, STT, LLM & TTS", "url": "https://www.youtube.com/watch?v=SPB2T-eLrOg", "m": 11, "yt": {"id": "SPB2T-eLrOg", "ch": "LiveKit"}, "why": "Walks the streaming chain from VAD to STT, LLM and TTS and where time goes."}, {"kind": "video", "req": false, "label": "Find and Fix Latency Leaks in Real-time Voice Agents (Pipecat)", "url": "https://www.youtube.com/watch?v=GUxNi4qmsYE", "m": 9, "yt": {"id": "GUxNi4qmsYE", "ch": "OffNote Labs"}, "why": "Finding which stage leaks latency in a real voice pipeline."}, {"kind": "read", "req": true, "label": "LiveKit: turn-taking tuning", "url": "https://docs.livekit.io/agents/logic/turns/tuning", "m": 10, "why": "Endpointing delay and preemptive generation, the two big latency levers."}, {"kind": "read", "req": false, "label": "Deepgram: endpointing and interim results", "url": "https://developers.deepgram.com/docs/understand-endpointing-interim-results", "m": 8, "why": "What partial and final transcripts mean on the wire."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch: phase 6, lesson 11: real-time audio processing, the latency budget", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F06-speech-and-audio%2F11-real-time-audio-processing", "m": 75, "why": "The matching lesson in the course; go deeper here."}]},
  "wc20:3": {"read": [{"label": "LiveKit: adaptive interruption handling, real interruptions against backchannels", "url": "https://docs.livekit.io/agents/logic/turns/adaptive-interruption-handling", "m": 6}, {"label": "Voice AI primer: interruption handling", "url": "https://voiceaiandvoiceagents.com/#interruption-handling", "m": 8}, {"label": "OpenAI Realtime conversations: interruption and truncation", "url": "https://developers.openai.com/api/docs/guides/realtime-conversations", "m": 10}], "aieng": [], "sd": [{"p": "long-running", "t": "priority-cancel", "why": "Cancellation, which is what barge-in is."}], "figs": ["turnTaking"], "res": [{"kind": "video", "req": true, "label": "Adaptive Interruption Handling with LiveKit Agents", "url": "https://www.youtube.com/watch?v=DSXCE7D4Kvs", "m": 3, "yt": {"id": "DSXCE7D4Kvs", "ch": "LiveKit"}, "why": "How an agent tells a real interruption from a backchannel or noise."}, {"kind": "read", "req": true, "label": "LiveKit: adaptive interruption handling", "url": "https://docs.livekit.io/agents/logic/turns/adaptive-interruption-handling", "m": 6, "why": "Real interruptions against backchannels."}, {"kind": "read", "req": false, "label": "OpenAI Realtime: conversations, interruption and truncation", "url": "https://developers.openai.com/api/docs/guides/realtime-conversations", "m": 10, "why": "What the server cuts when the caller talks over it."}]},
  "wc20:4": {"read": [{"label": "OpenAI Realtime: getting started, speech to speech over WebRTC or WebSocket", "url": "https://developers.openai.com/api/docs/guides/realtime", "m": 5}, {"label": "Pipecat: speech input and turn detection in a cascade", "url": "https://docs.pipecat.ai/pipecat/learn/speech-input", "m": 10}], "aieng": [{"label": "AI Engineering from Scratch: phase 6, lesson 15: streaming speech-to-speech, Moshi and Hibiki", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F06-speech-and-audio%2F15-streaming-speech-to-speech-moshi-hibiki", "m": 45}, {"label": "AI Engineering from Scratch: phase 14, lesson 22: voice agents with Pipecat and LiveKit", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F14-agent-engineering%2F22-voice-agents-pipecat-livekit", "m": 60}], "sd": [{"p": "grounding", "t": "eval-gate", "why": "Eval suites as release gates: how the arm that ships is chosen."}], "figs": ["voiceParallel"], "res": [{"kind": "video", "req": false, "label": "The Future of Voice AI: Speech-to-Speech vs Cascading Models (Ultravox CEO Interview)", "url": "https://www.youtube.com/watch?v=0Lq-4Do3eFA", "m": 24, "yt": {"id": "0Lq-4Do3eFA", "ch": "Tech Tomlet"}, "why": "Speech-to-speech against a cascade, with the trade-offs argued by a builder; watch the first half."}, {"kind": "video", "req": false, "label": "Architecting Real-Time Voice AI: Beyond STT-LLM-TTS", "url": "https://www.youtube.com/watch?v=yOM1_uo9fvI", "m": 9, "yt": {"id": "yOM1_uo9fvI", "ch": "Kazem Ebrahimi"}, "why": "Where a plain STT, LLM, TTS cascade falls short and what replaces it."}, {"kind": "read", "req": true, "label": "OpenAI Realtime: getting started", "url": "https://developers.openai.com/api/docs/guides/realtime", "m": 5, "why": "Speech to speech in one page, to set against a cascade."}, {"kind": "read", "req": false, "label": "Pipecat: speech input and turn detection", "url": "https://docs.pipecat.ai/pipecat/learn/speech-input", "m": 10, "why": "A cascade built from parts you control."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch: phase 6, lesson 15: streaming speech-to-speech, Moshi and Hibiki", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F06-speech-and-audio%2F15-streaming-speech-to-speech-moshi-hibiki", "m": 45, "why": "The matching lesson in the course; go deeper here."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch: phase 14, lesson 22: voice agents with Pipecat and LiveKit", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F14-agent-engineering%2F22-voice-agents-pipecat-livekit", "m": 60, "why": "The matching lesson in the course; go deeper here."}]},
  "wc20:5": {"read": [{"label": "Whisper paper: the abstract and the Approach section", "url": "https://arxiv.org/abs/2212.04356", "m": 20}, {"label": "Soniox: how neural TTS works, front end, acoustic model, vocoder", "url": "https://soniox.com/wiki/how-neural-tts-works", "m": 6}], "aieng": [{"label": "AI Engineering from Scratch: phase 6, lesson 05: Whisper architecture", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F06-speech-and-audio%2F05-whisper-architecture-finetuning", "m": 30}, {"label": "AI Engineering from Scratch: phase 6, lesson 07: text to speech", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F06-speech-and-audio%2F07-text-to-speech", "m": 30}], "sd": [], "figs": ["spectrogramReading"], "res": [{"kind": "video", "req": true, "label": "OpenAI's Whisper Model Explained", "url": "https://www.youtube.com/watch?v=uFOkMme19Zs", "m": 6, "yt": {"id": "uFOkMme19Zs", "ch": "What's AI by Louis-François Bouchard"}, "why": "The Whisper encoder-decoder idea in six minutes."}, {"kind": "video", "req": false, "label": "Whisper Paper Explained: Robust Speech Recognition via Large-Scale Weak Supervision", "url": "https://www.youtube.com/watch?v=Kh058oMt-08", "m": 34, "yt": {"id": "Kh058oMt-08", "ch": "Aladdin Persson"}, "why": "The paper walked through: spectrogram input, tokens out, weak supervision."}, {"kind": "read", "req": true, "label": "Soniox: how neural TTS works", "url": "https://soniox.com/wiki/how-neural-tts-works", "m": 6, "why": "Front end, acoustic model and vocoder in six minutes."}, {"kind": "read", "req": false, "label": "Whisper paper", "url": "https://arxiv.org/abs/2212.04356", "m": 20, "why": "The abstract and the Approach section."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch: phase 6, lesson 05: Whisper architecture", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F06-speech-and-audio%2F05-whisper-architecture-finetuning", "m": 30, "why": "The matching lesson in the course; go deeper here."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch: phase 6, lesson 07: text to speech", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F06-speech-and-audio%2F07-text-to-speech", "m": 30, "why": "The matching lesson in the course; go deeper here."}]},
  "wc21:0": {"read": [{"label": "Supabase Edge Functions limits: 2 s CPU time, 150 to 400 s wall clock, 256 MB", "url": "https://supabase.com/docs/guides/functions/limits", "m": 3}, {"label": "Railway: services, a long-running container or a scheduled job", "url": "https://docs.railway.com/reference/services", "m": 5}, {"label": "LiveKit: server lifecycle, capacity advertised for load balancing, drain on deploy", "url": "https://docs.livekit.io/agents/server/lifecycle", "m": 3}], "aieng": [], "sd": [{"p": "long-running", "t": "worker-pool", "why": "When work outlives a request."}], "figs": [], "res": [{"kind": "read", "req": true, "label": "Supabase Edge Functions limits", "url": "https://supabase.com/docs/guides/functions/limits", "m": 3, "why": "The CPU and wall-clock caps that rule out a live call."}, {"kind": "video", "req": false, "label": "Docker in 100 seconds", "url": "https://www.youtube.com/watch?v=Gjnup-PuquQ", "m": 3, "why": "What a container is, in the time it takes to drink a coffee.", "yt": {"id": "Gjnup-PuquQ", "ch": "Fireship"}}, {"kind": "read", "req": false, "label": "Railway: services", "url": "https://docs.railway.com/reference/services", "m": 5, "why": "A long-running container against a scheduled job."}]},
  "wc21:1": {"read": [{"label": "Postgres: the locking clause, SKIP LOCKED", "url": "https://www.postgresql.org/docs/current/sql-select.html#SQL-FOR-UPDATE-SHARE", "m": 3}, {"label": "Crunchy Data: message queuing in native Postgres", "url": "https://www.crunchydata.com/blog/message-queuing-using-native-postgresql", "m": 10}, {"label": "Kleppmann: how to do distributed locking, leases and fencing tokens", "url": "https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html", "m": 15}, {"label": "AWS SQS: at-least-once delivery, so consumers must be idempotent", "url": "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html", "m": 2}], "aieng": [{"label": "AI Engineering from Scratch: phase 15, lesson 12: durable execution, checkpoint, retry and replay", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F15-autonomous-systems%2F12-durable-execution", "m": 60}], "sd": [{"p": "contention", "t": "claim-skip-locked", "why": "Claiming with SKIP LOCKED."}, {"p": "long-running", "t": "leases", "why": "Leases and visibility timeouts."}, {"p": "agent-durability", "t": "worker-leases", "why": "Leases for ownership of an agent run."}], "figs": ["skipLocked", "queue"], "res": [{"kind": "video", "req": true, "label": "The SKIP LOCKED feature in Postgres 9.5", "url": "https://www.youtube.com/watch?v=m6-63kpttQk", "m": 4, "why": "SKIP LOCKED shown on a real queue table.", "yt": {"id": "m6-63kpttQk", "ch": "PG Casts by Hashrocket"}}, {"kind": "read", "req": true, "label": "Crunchy Data: message queuing in native Postgres", "url": "https://www.crunchydata.com/blog/message-queuing-using-native-postgresql", "m": 10, "why": "A working queue with SKIP LOCKED, leases and retries."}, {"kind": "read", "req": false, "label": "Kleppmann, How to do distributed locking", "url": "https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html", "m": 15, "why": "Why a lease needs a fencing token."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch: phase 15, lesson 12: durable execution, checkpoint, retry and replay", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F15-autonomous-systems%2F12-durable-execution", "m": 60, "why": "The matching lesson in the course; go deeper here."}]},
  "wc21:2": {"read": [{"label": "Brandur Leach: implementing Stripe-like idempotency keys in Postgres", "url": "https://brandur.org/idempotency-keys", "m": 20}, {"label": "Stripe API: idempotent requests, the rules in four minutes", "url": "https://docs.stripe.com/api/idempotent_requests", "m": 4}], "aieng": [{"label": "AI Engineering from Scratch: phase 13, lesson 03: parallel and streaming tool calls", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F13-tools-and-protocols%2F03-parallel-and-streaming-tool-calls", "m": 45}], "sd": [{"p": "multi-step", "t": "idempotency", "why": "Idempotency keys."}, {"p": "agent-durability", "t": "unknown-results", "why": "Idempotent tools and unknown results: the lost-response case."}], "figs": ["idempotencyKey"], "res": [{"kind": "video", "req": false, "label": "Build a robust Payments service using Idempotency Keys", "url": "https://www.youtube.com/watch?v=m6DtqSb1BDM", "m": 17, "yt": {"id": "m6DtqSb1BDM", "ch": "Arpit Bhayani"}, "why": "An idempotency key in a payments service, including the retry and in-flight cases."}, {"kind": "video", "req": false, "label": "Idempotency - What it is and How to Implement it", "url": "https://www.youtube.com/watch?v=XAccGbtl3Z8", "m": 9, "yt": {"id": "XAccGbtl3Z8", "ch": "Alex Hyett"}, "why": "The short version: why retries duplicate work and how a key stops it."}, {"kind": "read", "req": true, "label": "Stripe API: idempotent requests", "url": "https://docs.stripe.com/api/idempotent_requests", "m": 4, "why": "The rules for a safe retry, in four minutes."}, {"kind": "read", "req": false, "label": "Brandur Leach, Implementing Stripe-like idempotency keys in Postgres", "url": "https://brandur.org/idempotency-keys", "m": 20, "why": "The key, the lock and the recovery points, in code."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch: phase 13, lesson 03: parallel and streaming tool calls", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F13-tools-and-protocols%2F03-parallel-and-streaming-tool-calls", "m": 45, "why": "The matching lesson in the course; go deeper here."}]},
  "wc21:3": {"read": [{"label": "AWS Builders' Library: timeouts, retries and backoff with jitter", "url": "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/", "m": 10}], "aieng": [], "sd": [{"p": "reliability", "t": "timeouts-retries", "why": "Timeouts, backoff and jitter."}, {"p": "reliability", "t": "circuit-breaker", "why": "What to do when a dependency keeps failing."}], "figs": ["retry"], "res": [{"kind": "video", "req": true, "label": "Every engineer should know this (retries with jitter)", "url": "https://www.youtube.com/watch?v=yGO4Igb45V0", "m": 10, "yt": {"id": "yGO4Igb45V0", "ch": "Software Developer Diaries"}, "why": "Why retries need backoff and jitter, and how they cause outages without them."}, {"kind": "video", "req": false, "label": "Frontend and Backends Timeouts", "url": "https://www.youtube.com/watch?v=2GAQVXGT_Zw", "m": 25, "yt": {"id": "2GAQVXGT_Zw", "ch": "Hussein Nasser"}, "why": "How timeouts at each layer interact; watch for the mismatch between layers."}, {"kind": "read", "req": true, "label": "AWS Builders' Library, Timeouts, retries and backoff with jitter", "url": "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/", "m": 10, "why": "How timeouts nest inside a caller's budget and why retries need jitter."}]},
  "wc21:4": {"read": [{"label": "Railway: scaling, replicas and load balancing (no sticky sessions)", "url": "https://docs.railway.com/reference/scaling", "m": 6}, {"label": "LiveKit: server options, load_fnc and load_threshold stop new jobs when a server is busy", "url": "https://docs.livekit.io/agents/server/options", "m": 10}], "aieng": [{"label": "AI Engineering from Scratch: phase 17, lesson 10: cold-start mitigation", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F17-infrastructure-and-production%2F10-cold-start-mitigation", "m": 30}, {"label": "AI Engineering from Scratch: phase 17, lesson 22: load testing LLM APIs", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F17-infrastructure-and-production%2F22-load-testing-llm-apis", "m": 30}], "sd": [{"p": "scaling-writes", "t": "load-shedding", "why": "Load shedding and backpressure when capacity runs out."}], "figs": ["queueOverload"], "res": [{"kind": "video", "req": true, "label": "Little's Law - The ONE thing you can do to improve process performance", "url": "https://www.youtube.com/watch?v=lHQZcMRr2n0", "m": 7, "yt": {"id": "lHQZcMRr2n0", "ch": "Projects in Less Time"}, "why": "Little's law with a worked feel: work in progress equals rate times time."}, {"kind": "video", "req": false, "label": "How to scale WebSockets to millions of connections", "url": "https://www.youtube.com/watch?v=vXJsJ52vwAA", "m": 15, "yt": {"id": "vXJsJ52vwAA", "ch": "Ably Realtime"}, "why": "Scaling servers that hold long-lived connections, the same shape as live calls."}, {"kind": "read", "req": true, "label": "LiveKit: server options, load_fnc and load_threshold", "url": "https://docs.livekit.io/agents/server/options", "m": 10, "why": "How a worker stops taking new calls when it is busy."}, {"kind": "read", "req": false, "label": "Railway: scaling and replicas", "url": "https://docs.railway.com/reference/scaling", "m": 6, "why": "Replicas and load balancing with no sticky sessions."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch: phase 17, lesson 10: cold-start mitigation", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F17-infrastructure-and-production%2F10-cold-start-mitigation", "m": 30, "why": "The matching lesson in the course; go deeper here."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch: phase 17, lesson 22: load testing LLM APIs", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F17-infrastructure-and-production%2F22-load-testing-llm-apis", "m": 30, "why": "The matching lesson in the course; go deeper here."}]},
  "wc22:0": {"read": [{"label": "Python docs: coroutines and tasks, creating tasks", "url": "https://docs.python.org/3/library/asyncio-task.html#creating-tasks", "m": 10}, {"label": "FastAPI: async def against def, and why def runs in a threadpool", "url": "https://fastapi.tiangolo.com/async/", "m": 10}], "aieng": [], "sd": [], "figs": ["eventLoop"], "res": [{"kind": "video", "req": true, "label": "Asyncio Finally Explained: What the Event Loop Really Does", "url": "https://www.youtube.com/watch?v=RIVcqT2OGPA", "m": 14, "yt": {"id": "RIVcqT2OGPA", "ch": "ArjanCodes"}, "why": "What the event loop does when a coroutine awaits, and what it cannot do."}, {"kind": "video", "req": false, "label": "AsyncIO, await, and async - Concurrency in Python", "url": "https://www.youtube.com/watch?v=K56nNuBEd0c", "m": 10, "yt": {"id": "K56nNuBEd0c", "ch": "Socratica"}, "why": "A second pass on async, await and tasks with simple examples."}, {"kind": "read", "req": true, "label": "FastAPI: concurrency and async / await", "url": "https://fastapi.tiangolo.com/async/", "m": 10, "why": "The burgers story: the clearest picture of what await does."}, {"kind": "read", "req": false, "label": "Python docs: coroutines and tasks", "url": "https://docs.python.org/3/library/asyncio-task.html#creating-tasks", "m": 10, "why": "Creating tasks, the first thing you do with a loop."}]},
  "wc22:1": {"read": [{"label": "Python docs: task groups", "url": "https://docs.python.org/3/library/asyncio-task.html#task-groups", "m": 8}, {"label": "Python docs: asyncio queues, the worker pool example", "url": "https://docs.python.org/3/library/asyncio-queue.html", "m": 6}], "aieng": [], "sd": [{"p": "scaling-writes", "t": "queue-buffer", "why": "Queue buffering, the same idea across services."}], "figs": ["queue"], "res": [{"kind": "video", "req": true, "label": "How To Use TASK GROUPS In Python 3.11", "url": "https://www.youtube.com/watch?v=8KyIK7srLds", "m": 9, "yt": {"id": "8KyIK7srLds", "ch": "Indently"}, "why": "TaskGroup: run tasks together and cancel the rest if one fails."}, {"kind": "video", "req": false, "label": "AsyncIO Queues", "url": "https://www.youtube.com/watch?v=ZSmfMr_mXpE", "m": 6, "yt": {"id": "ZSmfMr_mXpE", "ch": "Base2"}, "why": "asyncio.Queue for passing data between stages."}, {"kind": "read", "req": true, "label": "Python docs: task groups", "url": "https://docs.python.org/3/library/asyncio-task.html#task-groups", "m": 8, "why": "TaskGroup cancels the rest when one fails."}, {"kind": "read", "req": false, "label": "Python docs: asyncio queues", "url": "https://docs.python.org/3/library/asyncio-queue.html", "m": 6, "why": "The worker pool example, one stage feeding the next."}]},
  "wc22:2": {"read": [{"label": "Python docs: task cancellation", "url": "https://docs.python.org/3/library/asyncio-task.html#task-cancellation", "m": 8}, {"label": "Python docs: timeouts", "url": "https://docs.python.org/3/library/asyncio-task.html#timeouts", "m": 6}], "aieng": [], "sd": [{"p": "long-running", "t": "priority-cancel", "why": "Cancellation in general."}], "figs": ["turnTaking"], "res": [{"kind": "read", "req": true, "label": "Python docs: task cancellation", "url": "https://docs.python.org/3/library/asyncio-task.html#task-cancellation", "m": 8, "why": "How CancelledError works, which is how barge-in works."}, {"kind": "read", "req": false, "label": "Python docs: timeouts", "url": "https://docs.python.org/3/library/asyncio-task.html#timeouts", "m": 6, "why": "asyncio.timeout around a tool call."}]},
  "wc22:3": {"read": [{"label": "Python docs: developing with asyncio, debug mode and running blocking code", "url": "https://docs.python.org/3/library/asyncio-dev.html#running-blocking-code", "m": 10}, {"label": "Python docs: running code in thread or process pools", "url": "https://docs.python.org/3/library/asyncio-eventloop.html#executing-code-in-thread-or-process-pools", "m": 5}], "aieng": [], "sd": [], "figs": ["eventLoop"], "res": [{"kind": "video", "req": false, "label": "Asyncio Finally Explained: What the Event Loop Really Does", "url": "https://www.youtube.com/watch?v=RIVcqT2OGPA", "m": 14, "yt": {"id": "RIVcqT2OGPA", "ch": "ArjanCodes"}, "why": "Covers why a blocking call stalls every task on the loop."}, {"kind": "read", "req": true, "label": "Python docs: running blocking code", "url": "https://docs.python.org/3/library/asyncio-dev.html#running-blocking-code", "m": 10, "why": "Why one slow call freezes every call on the loop."}, {"kind": "read", "req": false, "label": "Python docs: thread and process pools", "url": "https://docs.python.org/3/library/asyncio-eventloop.html#executing-code-in-thread-or-process-pools", "m": 5, "why": "run_in_executor and to_thread for CPU work."}]},
  "wc22:4": {"read": [{"label": "FastAPI: WebSockets", "url": "https://fastapi.tiangolo.com/advanced/websockets/", "m": 5}, {"label": "websockets: keepalive", "url": "https://websockets.readthedocs.io/en/stable/topics/keepalive.html", "m": 5}], "aieng": [{"label": "AI Engineering from Scratch: phase 6, lesson 12: the voice assistant pipeline, if time allows", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F06-speech-and-audio%2F12-voice-assistant-pipeline", "m": 120}], "sd": [{"p": "real-time", "t": "websockets", "why": "WebSockets, for the small backend they may ask you to build."}], "figs": ["voicePipeline"], "res": [{"kind": "video", "req": false, "label": "AsyncIO Queues", "url": "https://www.youtube.com/watch?v=ZSmfMr_mXpE", "m": 6, "yt": {"id": "ZSmfMr_mXpE", "ch": "Base2"}, "why": "The queue part of the orchestrator: producers and consumers in asyncio."}, {"kind": "read", "req": true, "label": "FastAPI: WebSockets", "url": "https://fastapi.tiangolo.com/advanced/websockets/", "m": 5, "why": "The socket your orchestrator would sit behind."}, {"kind": "read", "req": false, "label": "websockets: keepalive", "url": "https://websockets.readthedocs.io/en/stable/topics/keepalive.html", "m": 5, "why": "Pings, and what a dead peer looks like."}, {"kind": "keep", "src": "aieng", "req": false, "label": "AI Engineering from Scratch: phase 6, lesson 12: the voice assistant pipeline, if time allows", "url": "https://aiengineeringfromscratch.com/lesson?path=phases%2F06-speech-and-audio%2F12-voice-assistant-pipeline", "m": 120, "why": "The matching lesson in the course; go deeper here."}]},
  "wc23:0": {"read": [], "aieng": [], "sd": [{"v": "voice-agent", "a": "hld", "why": "The voice platform design's high-level figure, to compare with yours."}], "figs": ["callPath"], "res": []},
  "wc23:1": {"read": [], "aieng": [], "sd": [], "figs": ["turnTaking"], "res": []},
  "wc23:2": {"read": [{"label": "LiveKit: tool loop design, keeping tools fast under voice latency", "url": "https://docs.livekit.io/agents/logic/tools/design", "m": 8}], "aieng": [], "sd": [{"v": "voice-agent", "a": "deepdives", "why": "The parallel agents deep dive, written generically."}], "figs": ["voiceParallel"], "res": [{"kind": "read", "req": true, "label": "LiveKit: tool loop design", "url": "https://docs.livekit.io/agents/logic/tools/design", "m": 8, "why": "Keeping tools fast under voice latency."}]},
  "wc23:3": {"read": [], "aieng": [], "sd": [], "figs": ["queueOverload"], "res": [{"kind": "video", "req": true, "label": "Little's Law - The ONE thing you can do to improve process performance", "url": "https://www.youtube.com/watch?v=lHQZcMRr2n0", "m": 7, "yt": {"id": "lHQZcMRr2n0", "ch": "Projects in Less Time"}, "why": "Little's law again, for redoing the calls-at-once arithmetic."}]},
  "wc23:4": {"read": [], "aieng": [], "sd": [{"p": "grounding", "t": "eval-gate", "why": "Eval suites as release gates."}], "figs": [], "res": []},
  "wc24:0": {"read": [{"label": "Commure: voice AI for patient call automation, what gets automated and what doesn't", "url": "https://www.commure.com/blog-agents/voice-ai-systems-patient-call-automation", "m": 10}], "aieng": [], "sd": [], "figs": ["voiceParallel", "idempotencyKey"], "res": [{"kind": "video", "req": false, "label": "How Voice AI Systems Really Work (2025): The Complete Architecture Guide", "url": "https://www.youtube.com/watch?v=rpqvo74ursk", "m": 16, "yt": {"id": "rpqvo74ursk", "ch": "Quincy McCants "}, "why": "A full voice AI system laid out, to compare against the guide design."}, {"kind": "read", "req": true, "label": "Commure: voice AI for patient call automation", "url": "https://www.commure.com/blog-agents/voice-ai-systems-patient-call-automation", "m": 10, "why": "What gets automated and what stays with a person."}]},
  "wc24:1": {"read": [], "aieng": [], "sd": [{"v": "voice-agent", "a": "deepdives", "why": "Mark what you missed."}], "figs": [], "res": [{"kind": "video", "req": true, "label": "How Voice AI Systems Really Work (2025): The Complete Architecture Guide", "url": "https://www.youtube.com/watch?v=rpqvo74ursk", "m": 16, "yt": {"id": "rpqvo74ursk", "ch": "Quincy McCants "}, "why": "Components and trade-offs of a voice system to check your own sketch against."}]},
  "wc24:2": {"read": [{"label": "Commure Agents: the product page", "url": "https://www.commure.com/agents", "m": 5}], "aieng": [], "sd": [], "figs": [], "res": [{"kind": "read", "req": true, "label": "Commure Agents: the product page", "url": "https://www.commure.com/agents", "m": 5, "why": "What they sell, in their own words."}]},
  "wc25:0": {"read": [{"label": "Hugging Face LLM course, ch. 1: NLP and large language models, the whole page", "url": "https://huggingface.co/learn/llm-course/chapter1/2", "m": 10}, {"label": "Baseline, NLP: bag of words and TF-IDF, the short explainer", "url": "BASELINE.html#/nlp/bow-tfidf", "m": 3}, {"label": "Baseline, NLP: word embeddings, the short explainer", "url": "BASELINE.html#/nlp/word-embeddings", "m": 3}], "aieng": [], "sd": [], "figs": ["nlpMap", "reprLadder"], "res": [{"kind": "video", "req": true, "label": "What are word embeddings?", "url": "https://www.youtube.com/watch?v=wgfSDrqYMJ4", "m": 9, "why": "Words to vectors in eight minutes: the last rung of the ladder.", "yt": {"id": "wgfSDrqYMJ4", "ch": "IBM Technology"}}, {"kind": "keep", "src": "course", "req": true, "label": "Hugging Face LLM course, ch. 1: NLP and large language models", "url": "https://huggingface.co/learn/llm-course/chapter1/2", "m": 10, "why": "The whole page, as a map of what NLP is."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline, NLP: tokenization", "url": "BASELINE.html#/nlp/tokenization", "m": 3, "why": "Baseline's tokenization topic."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline, NLP: word embeddings", "url": "BASELINE.html#/nlp/word-embeddings", "m": 3, "why": "The one-screen version."}]},
  "wc25:1": {"read": [{"label": "Lilian Weng, Generalized Language Models: ELMo to BERT, GPT and T5; read to the end of BERT", "url": "https://lilianweng.github.io/posts/2019-01-31-lm/", "m": 20}, {"label": "Hugging Face LLM course: How do Transformers work? The history and the three shapes", "url": "https://huggingface.co/learn/llm-course/chapter1/4", "m": 15}, {"label": "Baseline, NLP: encoders and decoders, the short explainer", "url": "BASELINE.html#/nlp/encoders-decoders", "m": 3}], "aieng": [], "sd": [], "figs": ["nlpMap", "llmLifecycle"], "res": [{"kind": "video", "req": true, "label": "Transformers, explained: the model behind GPT, BERT and T5", "url": "https://www.youtube.com/watch?v=SZorAJ4I-sA", "m": 10, "why": "The three model shapes (BERT, GPT, T5) explained plainly.", "yt": {"id": "SZorAJ4I-sA", "ch": "Google Cloud Tech"}}, {"kind": "keep", "src": "course", "req": true, "label": "Hugging Face LLM course: How do Transformers work?", "url": "https://huggingface.co/learn/llm-course/chapter1/4", "m": 15, "why": "The history and the three shapes."}, {"kind": "read", "req": false, "label": "Lilian Weng, Generalized Language Models", "url": "https://lilianweng.github.io/posts/2019-01-31-lm/", "m": 20, "why": "ELMo to BERT, GPT and T5; read to the end of BERT."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline, NLP: encoders and decoders", "url": "BASELINE.html#/nlp/encoders-decoders", "m": 3, "why": "The one-screen version."}, {"kind": "keep", "src": "site", "req": false, "label": "Vanguard prep: the map of NLP in two minutes", "url": "interviews/vanguard.html#/prep/q-give-me-the-map-of-nlp-in-two-minutes", "m": 3, "why": "The interview question for this, to answer once it clicks."}]},
  "wc25:2": {"read": [{"label": "Baseline, NLP: intents and entities, the short explainer", "url": "BASELINE.html#/nlp/intents-entities", "m": 3}, {"label": "Baseline, NLP: classic NLU and LLMs together, the short explainer", "url": "BASELINE.html#/nlp/nlu-llm-hybrid", "m": 3}], "aieng": [], "sd": [{"v": "virtual-assistant", "a": "hld", "why": "Where each NLP task sits inside one assistant turn."}], "figs": ["vaTurn", "voicePipeline"], "res": [{"kind": "video", "req": false, "label": "Dialogue 6 Dialogue State Architecture", "url": "https://www.youtube.com/watch?v=nQKMKzMXZks", "m": 9, "yt": {"id": "nQKMKzMXZks", "ch": "From Languages to Information"}, "why": "The classic dialogue system stack of understanding, state and response, over the NLP tasks."}, {"kind": "keep", "src": "site", "req": true, "label": "Baseline, NLP: intents and entities", "url": "BASELINE.html#/nlp/intents-entities", "m": 3, "why": "The one-screen version."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline, NLP: classic NLU and LLMs together", "url": "BASELINE.html#/nlp/nlu-llm-hybrid", "m": 3, "why": "The one-screen version."}]},
  "wc25:3": {"read": [{"label": "SLP3, ch. 4 Logistic Regression and Text Classification: skim to the evaluation section, precision, recall, F1", "url": "https://web.stanford.edu/~jurafsky/slp3/4.pdf", "m": 30}, {"label": "Microsoft CLU: evaluation metrics, per-intent P/R/F1 and the confusion matrix", "url": "https://learn.microsoft.com/en-us/azure/ai-services/language-service/conversational-language-understanding/concepts/evaluation-metrics", "m": 12}, {"label": "Judging LLM-as-a-Judge (MT-bench): the abstract and the bias section", "url": "https://arxiv.org/abs/2306.05685", "m": 10}, {"label": "Baseline, NLP: classification metrics, the short explainer", "url": "BASELINE.html#/nlp/classification-metrics", "m": 3}, {"label": "Baseline: evaluation splits, precision and recall, the short explainer", "url": "BASELINE.html#/ml/evaluation-splits", "m": 3}], "aieng": [], "sd": [], "figs": ["confusionMatrix", "evalHarness"], "res": [{"kind": "video", "req": true, "label": "Machine learning fundamentals: the confusion matrix", "url": "https://www.youtube.com/watch?v=Kdsp6soqA7o", "m": 8, "why": "The confusion matrix from scratch: what every metric is built from.", "yt": {"id": "Kdsp6soqA7o", "ch": "StatQuest with Josh Starmer"}}, {"kind": "read", "req": true, "label": "Microsoft CLU: evaluation metrics", "url": "https://learn.microsoft.com/en-us/azure/ai-services/language-service/conversational-language-understanding/concepts/evaluation-metrics", "m": 12, "why": "Per-intent precision, recall and F1, and the confusion matrix."}, {"kind": "video", "req": false, "label": "Machine learning fundamentals: sensitivity and specificity", "url": "https://www.youtube.com/watch?v=vP06aMoz4v8", "m": 12, "why": "Sensitivity is recall; this is why it can look fine while the rest fails.", "yt": {"id": "vP06aMoz4v8", "ch": "StatQuest with Josh Starmer"}}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline, NLP: classification metrics", "url": "BASELINE.html#/nlp/classification-metrics", "m": 3, "why": "The one-screen version."}, {"kind": "keep", "src": "site", "req": false, "label": "Vanguard prep: macro or micro F1, and when accuracy lies", "url": "interviews/vanguard.html#/prep/q-macro-or-micro-f1-and-when-does-accuracy-lie", "m": 3, "why": "The interview question for this, to answer once it clicks."}]},
  "wc25:4": {"read": [{"label": "Baseline: the NLP field, all topics, to check your drawing against", "url": "BASELINE.html#/nlp", "m": 5}, {"label": "SLP3, the table of contents: the chapter list is itself a map of the field", "url": "https://web.stanford.edu/~jurafsky/slp3/", "m": 3}], "aieng": [], "sd": [], "figs": ["nlpMap"], "res": [{"kind": "video", "req": true, "label": "What is NLP (Natural Language Processing)?", "url": "https://www.youtube.com/watch?v=fLvJ8VdHLA0", "m": 10, "yt": {"id": "fLvJ8VdHLA0", "ch": "IBM Technology"}, "why": "A quick tour of the main NLP tasks to anchor the map."}, {"kind": "video", "req": false, "label": "Exploring the 24 Areas of Natural Language Processing Research", "url": "https://www.youtube.com/watch?v=zF69EqhiUQY", "m": 30, "yt": {"id": "zF69EqhiUQY", "ch": "Efficient NLP"}, "why": "A survey of the whole field in 24 areas; use it to check what your map missed."}, {"kind": "keep", "src": "site", "req": true, "label": "Baseline: the NLP field, all topics, to check your drawing against", "url": "BASELINE.html#/nlp", "m": 5, "why": "The whole NLP field, to check your drawing against."}, {"kind": "read", "req": false, "label": "SLP3, the table of contents", "url": "https://web.stanford.edu/~jurafsky/slp3/", "m": 3, "why": "The chapter list is itself a map of the field."}, {"kind": "keep", "src": "site", "req": false, "label": "Vanguard prep: the map of NLP in two minutes", "url": "interviews/vanguard.html#/prep/q-give-me-the-map-of-nlp-in-two-minutes", "m": 3, "why": "The interview question for this, to answer once it clicks."}]},
  "wc26:0": {"read": [{"label": "Hugging Face: text classification with the Trainer, DistilBERT on IMDb", "url": "https://huggingface.co/docs/transformers/tasks/sequence_classification", "m": 15}, {"label": "Hugging Face blog: SetFit, few-shot classification without prompts", "url": "https://huggingface.co/blog/setfit", "m": 10}, {"label": "A Decision Framework for Intent Detection (2026 preprint): fine-tuned encoder against LLM, with numbers", "url": "https://arxiv.org/html/2608.20371", "m": 20}, {"label": "Baseline, NLP: text classification, the short explainer", "url": "BASELINE.html#/nlp/text-classification", "m": 3}], "aieng": [], "sd": [], "figs": ["clfLadder"], "res": [{"kind": "read", "req": true, "label": "Hugging Face blog: SetFit", "url": "https://huggingface.co/blog/setfit", "m": 10, "why": "Few-shot classification without prompts: the rung after TF-IDF."}, {"kind": "video", "req": false, "label": "Logistic regression", "url": "https://www.youtube.com/watch?v=yIYKR4sgzI8", "m": 9, "why": "The cheap baseline in the ladder, explained from the ground up.", "yt": {"id": "yIYKR4sgzI8", "ch": "StatQuest with Josh Starmer"}}, {"kind": "read", "req": false, "label": "A decision framework for intent detection", "url": "https://arxiv.org/html/2608.20371", "m": 20, "why": "Fine-tuned encoder against LLM, with numbers."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline, NLP: text classification", "url": "BASELINE.html#/nlp/text-classification", "m": 3, "why": "The one-screen version."}, {"kind": "keep", "src": "site", "req": false, "label": "Vanguard prep: 200 intents, 50 examples each", "url": "interviews/vanguard.html#/prep/q-classify-200-intents-with-50-examples-each-what-do-you-do", "m": 3, "why": "The interview question for this, to answer once it clicks."}]},
  "wc26:1": {"read": [{"label": "On Calibration of Modern Neural Networks (Guo et al.): the abstract and temperature scaling", "url": "https://arxiv.org/abs/1706.04599", "m": 25}, {"label": "CLINC150: intent classification and out-of-scope prediction", "url": "https://arxiv.org/abs/1909.02027", "m": 15}, {"label": "Baseline, NLP: out-of-scope detection, the short explainer", "url": "BASELINE.html#/nlp/out-of-scope", "m": 3}], "aieng": [], "sd": [], "figs": ["thresholdBands", "softmaxCrossEntropy"], "res": [{"kind": "read", "req": true, "label": "CLINC150: intent classification and out-of-scope prediction", "url": "https://arxiv.org/abs/1909.02027", "m": 15, "why": "The standard out-of-scope benchmark."}, {"kind": "video", "req": true, "label": "ROC and AUC, clearly explained", "url": "https://www.youtube.com/watch?v=4jRBRDbJemM", "m": 17, "why": "How moving a threshold trades false positives for misses.", "yt": {"id": "4jRBRDbJemM", "ch": "StatQuest with Josh Starmer"}}, {"kind": "read", "req": false, "label": "On calibration of modern neural networks", "url": "https://arxiv.org/abs/1706.04599", "m": 25, "why": "The abstract and temperature scaling."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline, NLP: out-of-scope detection", "url": "BASELINE.html#/nlp/out-of-scope", "m": 3, "why": "The one-screen version."}, {"kind": "keep", "src": "site", "req": false, "label": "Vanguard prep: why calibration matters", "url": "interviews/vanguard.html#/prep/q-why-does-calibration-matter-and-how-do-you-fix-it", "m": 3, "why": "The interview question for this, to answer once it clicks."}]},
  "wc26:2": {"read": [{"label": "Jay Alammar, The Illustrated Word2vec: skip-gram, negative sampling, window size", "url": "https://jalammar.github.io/illustrated-word2vec/", "m": 35}, {"label": "SLP3, ch. 5 Embeddings: the distributional hypothesis and word2vec", "url": "https://web.stanford.edu/~jurafsky/slp3/5.pdf", "m": 45}, {"label": "Baseline, NLP: word embeddings, the short explainer", "url": "BASELINE.html#/nlp/word-embeddings", "m": 3}, {"label": "Light review: w4c, embeddings and attention at mechanism level (plan week 4)", "url": "index.html#/s/w4c", "m": 10}], "aieng": [], "sd": [], "figs": ["reprLadder", "embed"], "res": [{"kind": "video", "req": true, "label": "Word embedding and word2vec, clearly explained", "url": "https://www.youtube.com/watch?v=viZrOnJclY0", "m": 17, "why": "Word2vec from the ground up, with the skip-gram network drawn out.", "yt": {"id": "viZrOnJclY0", "ch": "StatQuest with Josh Starmer"}}, {"kind": "read", "req": true, "label": "Jay Alammar, The Illustrated Word2vec", "url": "https://jalammar.github.io/illustrated-word2vec/", "m": 35, "why": "Skip-gram, negative sampling and window size."}, {"kind": "video", "req": false, "label": "Vectoring words (word embeddings)", "url": "https://www.youtube.com/watch?v=gQddtTdmG_8", "m": 17, "why": "The king minus man idea, shown with real vectors.", "yt": {"id": "gQddtTdmG_8", "ch": "Computerphile"}}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline, NLP: word embeddings", "url": "BASELINE.html#/nlp/word-embeddings", "m": 3, "why": "The one-screen version."}, {"kind": "keep", "src": "site", "req": false, "label": "Light review: w4c, embeddings and attention at mechanism level (plan week 4)", "url": "index.html#/s/w4c", "m": 10, "why": "Light review of embeddings and attention at mechanism level."}]},
  "wc26:3": {"read": [{"label": "Lilian Weng, Contrastive Representation Learning: read InfoNCE and the sentence-embedding part", "url": "https://lilianweng.github.io/posts/2021-05-31-contrastive/", "m": 20}, {"label": "Sentence-BERT paper: the abstract and the model section", "url": "https://arxiv.org/abs/1908.10084", "m": 25}, {"label": "Sentence Transformers: training overview, losses including MatryoshkaLoss", "url": "https://www.sbert.net/docs/sentence_transformer/training_overview.html", "m": 20}, {"label": "Baseline, NLP: sentence embeddings, the short explainer", "url": "BASELINE.html#/nlp/sentence-embeddings", "m": 3}, {"label": "Baseline: embeddings, the short explainer", "url": "BASELINE.html#/ml/embeddings", "m": 3}], "aieng": [], "sd": [], "figs": ["contrastive"], "res": [{"kind": "video", "req": true, "label": "Cosine similarity, clearly explained", "url": "https://www.youtube.com/watch?v=e9U0QAFbfLI", "m": 11, "why": "What cosine similarity measures, and why it is the default comparison.", "yt": {"id": "e9U0QAFbfLI", "ch": "StatQuest with Josh Starmer"}}, {"kind": "read", "req": true, "label": "Sentence Transformers: training overview", "url": "https://www.sbert.net/docs/sentence_transformer/training_overview.html", "m": 20, "why": "Losses including MatryoshkaLoss."}, {"kind": "read", "req": false, "label": "Sentence-BERT paper", "url": "https://arxiv.org/abs/1908.10084", "m": 25, "why": "The abstract and the model section."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline, NLP: sentence embeddings", "url": "BASELINE.html#/nlp/sentence-embeddings", "m": 3, "why": "The one-screen version."}, {"kind": "keep", "src": "site", "req": false, "label": "Coding page: embeddings and vector search", "url": "CODING.html#embed", "m": 3, "why": "The coding page's embeddings and similarity search."}]},
  "wc26:4": {"read": [{"label": "FAISS wiki: index types, Flat, IVF, HNSW, PQ", "url": "https://github.com/facebookresearch/faiss/wiki/Faiss-indexes", "m": 15}, {"label": "Baseline: vector databases, the short explainer", "url": "BASELINE.html#/data/vector-db", "m": 3}, {"label": "Baseline: hybrid search and reranking, the short explainer", "url": "BASELINE.html#/ai/hybrid-search-reranking", "m": 3}, {"label": "Coding page: embeddings and vector search, with code", "url": "CODING.html#embed", "m": 10}, {"label": "Light review, mphasis Prep: what embeddings are and how similarity search works", "url": "interviews/mphasis.html#/prep/q-what-are-embeddings-and-how-does-similarity-search-work", "m": 3}], "aieng": [], "sd": [{"p": "search", "t": "vector", "why": "The vector index as a building block."}, {"p": "search", "t": "hybrid-rerank", "why": "BM25 plus dense with fusion and a reranker."}], "figs": ["annIndex", "hybridRetrieval"], "res": [{"kind": "video", "req": true, "label": "Vector databases simply explained (embeddings and indexes)", "url": "https://www.youtube.com/watch?v=dN0lsF2cvm4", "m": 5, "why": "What an index does for vector search, in four minutes.", "yt": {"id": "dN0lsF2cvm4", "ch": "AssemblyAI"}}, {"kind": "read", "req": true, "label": "FAISS wiki: index types", "url": "https://github.com/facebookresearch/faiss/wiki/Faiss-indexes", "m": 15, "why": "Flat, IVF, HNSW and PQ side by side."}, {"kind": "video", "req": false, "label": "HNSW for vector search explained and implemented with Faiss", "url": "https://www.youtube.com/watch?v=QvKMwLjdK-s", "m": 35, "why": "HNSW explained, then built and tuned in Faiss.", "yt": {"id": "QvKMwLjdK-s", "ch": "James Briggs"}}, {"kind": "keep", "src": "site", "req": false, "label": "Vanguard prep: HNSW, IVF and PQ", "url": "interviews/vanguard.html#/prep/q-hnsw-ivf-and-pq-what-are-they-and-when-do-you-use-each", "m": 3, "why": "The interview question for this, to answer once it clicks."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline: vector databases", "url": "BASELINE.html#/data/vector-db", "m": 3, "why": "The one-screen version."}]},
  "wc26:5": {"read": [{"label": "MTEB leaderboard: filter to your task and language; check it live", "url": "https://huggingface.co/spaces/mteb/leaderboard", "m": 5}, {"label": "MTEB paper: the task types and why leaderboard gaps do not transfer", "url": "https://arxiv.org/abs/2210.07316", "m": 25}, {"label": "Baseline: chunking and embeddings, the short explainer", "url": "BASELINE.html#/ai/chunking-embeddings", "m": 3}], "aieng": [], "sd": [], "figs": ["ragPipeline"], "res": [{"kind": "video", "req": true, "label": "How to choose an embedding model", "url": "https://www.youtube.com/watch?v=djp4205tHGU", "m": 5, "yt": {"id": "djp4205tHGU", "ch": "Weaviate vector database"}, "why": "A short pass on picking a model from the benchmark and what to check next."}, {"kind": "video", "req": false, "label": "Embedding model evaluation and selection guide", "url": "https://www.youtube.com/watch?v=9gkT_dfa5yA", "m": 7, "yt": {"id": "9gkT_dfa5yA", "ch": "Weaviate vector database"}, "why": "How to evaluate candidate models on your own data before you commit."}, {"kind": "read", "req": true, "label": "MTEB leaderboard", "url": "https://huggingface.co/spaces/mteb/leaderboard", "m": 5, "why": "Filter to your task and language; check it live."}, {"kind": "read", "req": false, "label": "MTEB paper", "url": "https://arxiv.org/abs/2210.07316", "m": 25, "why": "The task types and why leaderboard gaps do not transfer."}, {"kind": "keep", "src": "site", "req": false, "label": "Vanguard prep: choosing an embedding model", "url": "interviews/vanguard.html#/prep/q-how-do-you-choose-an-embedding-model", "m": 3, "why": "The interview question for this, to answer once it clicks."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline: chunking and embeddings", "url": "BASELINE.html#/ai/chunking-embeddings", "m": 3, "why": "The one-screen version."}]},
  "wc27:0": {"read": [{"label": "Hugging Face LLM course, ch. 6: byte-pair encoding, worked step by step", "url": "https://huggingface.co/learn/llm-course/chapter6/5", "m": 20}, {"label": "SLP3, ch. 2 Words and Tokens: the BPE section only", "url": "https://web.stanford.edu/~jurafsky/slp3/2.pdf", "m": 20}, {"label": "Baseline, NLP: tokenization, the short explainer", "url": "BASELINE.html#/nlp/tokenization", "m": 3}, {"label": "Coding page: a tokenizer, byte-pair encoding, with code", "url": "CODING.html#bpe", "m": 10}], "aieng": [], "sd": [], "figs": ["bpeMerge"], "res": [{"kind": "video", "req": true, "label": "Byte pair encoding tokenization", "url": "https://www.youtube.com/watch?v=HEikzVL-lZU", "m": 6, "why": "BPE merges worked through on a small corpus.", "yt": {"id": "HEikzVL-lZU", "ch": "Hugging Face"}}, {"kind": "keep", "src": "course", "req": true, "label": "Hugging Face LLM course, ch. 6: byte-pair encoding", "url": "https://huggingface.co/learn/llm-course/chapter6/5", "m": 20, "why": "Worked step by step, with code."}, {"kind": "read", "req": false, "label": "SLP3, ch. 2 Words and Tokens", "url": "https://web.stanford.edu/~jurafsky/slp3/2.pdf", "m": 20, "why": "The BPE section only."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline, NLP: tokenization", "url": "BASELINE.html#/nlp/tokenization", "m": 3, "why": "The one-screen version."}, {"kind": "keep", "src": "site", "req": false, "label": "Coding page: a tokenizer, byte-pair encoding, with code", "url": "CODING.html#bpe", "m": 10, "why": "BPE in code on the coding page."}]},
  "wc27:1": {"read": [{"label": "SLP3, ch. 8 Post-training: instruction tuning and preference tuning", "url": "https://web.stanford.edu/~jurafsky/slp3/8.pdf", "m": 25}, {"label": "DPO paper: the abstract and the loss", "url": "https://arxiv.org/abs/2305.18290", "m": 25}, {"label": "Baseline, NLP: how an LLM is trained, the short explainer", "url": "BASELINE.html#/nlp/llm-training", "m": 3}, {"label": "Baseline: pretraining, the short explainer", "url": "BASELINE.html#/ml/pretraining", "m": 3}, {"label": "Baseline: preference tuning, the short explainer", "url": "BASELINE.html#/ml/preference-tuning", "m": 3}], "aieng": [], "sd": [], "figs": ["llmLifecycle"], "res": [{"kind": "video", "req": true, "label": "How ChatGPT is trained", "url": "https://www.youtube.com/watch?v=VPRSBzXzavo", "m": 14, "why": "Pretraining, supervised tuning and the reward model in one walkthrough.", "yt": {"id": "VPRSBzXzavo", "ch": "Ari Seff"}}, {"kind": "read", "req": true, "label": "SLP3, ch. 8 Post-training", "url": "https://web.stanford.edu/~jurafsky/slp3/8.pdf", "m": 25, "why": "Instruction tuning and preference tuning."}, {"kind": "read", "req": false, "label": "Direct Preference Optimization paper", "url": "https://arxiv.org/abs/2305.18290", "m": 25, "why": "The abstract and the loss."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline, NLP: how an LLM is trained", "url": "BASELINE.html#/nlp/llm-training", "m": 3, "why": "The one-screen version."}, {"kind": "keep", "src": "site", "req": false, "label": "Vanguard prep: pretrained to assistant", "url": "interviews/vanguard.html#/prep/q-how-does-a-pretrained-model-become-an-assistant", "m": 3, "why": "The interview question for this, to answer once it clicks."}]},
  "wc27:2": {"read": [{"label": "The Curious Case of Neural Text Degeneration (nucleus sampling): the abstract and the method", "url": "https://arxiv.org/abs/1904.09751", "m": 25}, {"label": "LoRA paper: the abstract and the method section", "url": "https://arxiv.org/abs/2106.09685", "m": 20}, {"label": "Baseline, NLP: decoding, the short explainer", "url": "BASELINE.html#/nlp/decoding", "m": 3}, {"label": "Baseline: fine-tuning against prompting, the short explainer", "url": "BASELINE.html#/ai/fine-tuning-vs-prompting", "m": 3}, {"label": "Light review, mphasis Prep: prompting, RAG or fine-tuning", "url": "interviews/mphasis.html#/prep/q-prompting-rag-or-fine-tuning-when-do-you-use-which", "m": 3}], "aieng": [], "sd": [{"p": "grounding", "t": "structured", "why": "Constrained output for classification and extraction."}], "figs": ["llmLifecycle", "lora"], "res": [{"kind": "video", "req": true, "label": "RAG vs fine-tuning vs prompt engineering", "url": "https://www.youtube.com/watch?v=zYGDpG-pTho", "m": 14, "why": "When to prompt, retrieve or tune, as one decision.", "yt": {"id": "zYGDpG-pTho", "ch": "IBM Technology"}}, {"kind": "read", "req": false, "label": "The Curious Case of Neural Text Degeneration", "url": "https://arxiv.org/abs/1904.09751", "m": 25, "why": "Nucleus sampling: the abstract and the method."}, {"kind": "read", "req": false, "label": "LoRA paper", "url": "https://arxiv.org/abs/2106.09685", "m": 20, "why": "The abstract and the method section."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline, NLP: decoding", "url": "BASELINE.html#/nlp/decoding", "m": 3, "why": "The one-screen version."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline: fine-tuning against prompting", "url": "BASELINE.html#/ai/fine-tuning-vs-prompting", "m": 3, "why": "The one-screen version."}]},
  "wc27:3": {"read": [{"label": "Lilian Weng, Extrinsic Hallucinations in LLMs: causes and mitigation sections", "url": "https://lilianweng.github.io/posts/2024-07-07-hallucination/", "m": 29}, {"label": "Baseline: hallucination, the short explainer", "url": "BASELINE.html#/ai/hallucination", "m": 3}, {"label": "Light review, mphasis Prep: how you reduce hallucination", "url": "interviews/mphasis.html#/prep/q-how-do-you-reduce-hallucination", "m": 3}], "aieng": [], "sd": [{"p": "grounding", "t": "citations", "why": "Enforced citations and verification."}, {"p": "grounding", "t": "refusal", "why": "Abstaining when the evidence is weak."}], "figs": ["ragPipeline"], "res": [{"kind": "video", "req": true, "label": "Why large language models hallucinate", "url": "https://www.youtube.com/watch?v=cfqtFvWOfg0", "m": 10, "why": "Why a model states false things fluently, and what grounding fixes.", "yt": {"id": "cfqtFvWOfg0", "ch": "IBM Technology"}}, {"kind": "read", "req": true, "label": "Lilian Weng, Extrinsic hallucinations in LLMs", "url": "https://lilianweng.github.io/posts/2024-07-07-hallucination/", "m": 29, "why": "Read the causes and mitigation sections."}, {"kind": "video", "req": false, "label": "What is retrieval-augmented generation (RAG)?", "url": "https://www.youtube.com/watch?v=T-D1OfcDW1M", "m": 7, "why": "RAG as the grounding fix, in seven minutes.", "yt": {"id": "T-D1OfcDW1M", "ch": "IBM Technology"}}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline: hallucination", "url": "BASELINE.html#/ai/hallucination", "m": 3, "why": "The one-screen version."}, {"kind": "keep", "src": "site", "req": false, "label": "Vanguard prep: MetaRAG", "url": "interviews/vanguard.html#/prep/q-tell-me-about-metarag", "m": 3, "why": "Your own grounding work, to say aloud."}]},
  "wc27:4": {"read": [{"label": "Jay Alammar, The Illustrated Transformer: Q, K, V, multi-head, positions, residuals", "url": "https://jalammar.github.io/illustrated-transformer/", "m": 25}, {"label": "3Blue1Brown: Attention in Transformers, step by step", "url": "https://www.3blue1brown.com/lessons/attention", "m": 25}, {"label": "Sebastian Raschka: understanding and coding self-attention, multi-head, causal and cross-attention", "url": "https://magazine.sebastianraschka.com/p/understanding-and-coding-self-attention", "m": 25}, {"label": "Baseline, NLP: attention, the short explainer", "url": "BASELINE.html#/nlp/attention", "m": 3}, {"label": "Baseline: Transformers and attention, the short explainer", "url": "BASELINE.html#/ml/transformers", "m": 3}, {"label": "Coding page: attention and a transformer block, with code", "url": "CODING.html#transformer", "m": 10}, {"label": "Light review: w4c, embeddings and attention at mechanism level (plan week 4)", "url": "index.html#/s/w4c", "m": 10}], "aieng": [], "sd": [], "figs": ["qkvAttention", "attention", "transformerBlock"], "res": [{"kind": "video", "req": false, "label": "Attention in transformers, step-by-step", "url": "https://www.youtube.com/watch?v=eMlx5fFNoYc", "m": 27, "why": "Queries, keys and values animated, step by step.", "yt": {"id": "eMlx5fFNoYc", "ch": "3Blue1Brown"}}, {"kind": "read", "req": true, "label": "Jay Alammar, The Illustrated Transformer", "url": "https://jalammar.github.io/illustrated-transformer/", "m": 25, "why": "Q, K, V, multi-head, positions and residuals."}, {"kind": "read", "req": false, "label": "Sebastian Raschka, Understanding and coding self-attention", "url": "https://magazine.sebastianraschka.com/p/understanding-and-coding-self-attention", "m": 25, "why": "The same idea in code, including causal and cross attention."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline, NLP: attention", "url": "BASELINE.html#/nlp/attention", "m": 3, "why": "The one-screen version."}, {"kind": "keep", "src": "site", "req": false, "label": "Coding page: attention and a transformer block, with code", "url": "CODING.html#transformer", "m": 10, "why": "A transformer block in code."}]},
  "wc27:5": {"read": [{"label": "Lilian Weng, Large Transformer Model Inference Optimization: the KV cache cost", "url": "https://lilianweng.github.io/posts/2023-01-10-inference-optimization/", "m": 9}, {"label": "GQA paper: sharing keys and values across heads", "url": "https://arxiv.org/abs/2305.13245", "m": 15}, {"label": "Baseline, NLP: encoders and decoders, the short explainer", "url": "BASELINE.html#/nlp/encoders-decoders", "m": 3}, {"label": "Baseline: the KV cache, the short explainer", "url": "BASELINE.html#/inference/kv-cache", "m": 3}, {"label": "Baseline: prefill and decode, the short explainer", "url": "BASELINE.html#/inference/prefill-decode", "m": 3}], "aieng": [], "sd": [], "figs": ["transformerBlock"], "res": [{"kind": "video", "req": true, "label": "The KV cache: memory usage in transformers", "url": "https://www.youtube.com/watch?v=80bIUggRJf4", "m": 9, "why": "What the KV cache stores and why memory grows with context.", "yt": {"id": "80bIUggRJf4", "ch": "Efficient NLP"}}, {"kind": "video", "req": false, "label": "The Transformer architecture", "url": "https://www.youtube.com/watch?v=H39Z_720T5s", "m": 3, "why": "The three shapes and what each is for, in three minutes.", "yt": {"id": "H39Z_720T5s", "ch": "Hugging Face"}}, {"kind": "read", "req": true, "label": "Lilian Weng, Large Transformer Model Inference Optimization", "url": "https://lilianweng.github.io/posts/2023-01-10-inference-optimization/", "m": 9, "why": "The KV cache cost."}, {"kind": "read", "req": false, "label": "GQA paper", "url": "https://arxiv.org/abs/2305.13245", "m": 15, "why": "Sharing keys and values across heads."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline: the KV cache", "url": "BASELINE.html#/inference/kv-cache", "m": 3, "why": "The one-screen version."}]},
  "wc28:0": {"read": [{"label": "Google conversation design: create a persona", "url": "https://developers.google.com/assistant/conversation-design/create-a-persona", "m": 6}, {"label": "Alexa design guide: the principles and sections", "url": "https://developer.amazon.com/en-US/docs/alexa/alexa-design/get-started.html", "m": 5}, {"label": "Baseline, NLP: conversation design, the short explainer", "url": "BASELINE.html#/nlp/conversation-design", "m": 3}, {"label": "Baseline: turn-taking, the short explainer", "url": "BASELINE.html#/audio/turn-taking", "m": 3}, {"label": "Light review: wc20, the conversation loop: hearing, thinking, speaking", "url": "index.html#/w/wc20", "m": 10}], "aieng": [], "sd": [], "figs": ["turnTaking"], "res": [{"kind": "video", "req": false, "label": "Everything you ever wanted to know about conversation design", "url": "https://www.youtube.com/watch?v=vafh50qmWMM", "m": 26, "yt": {"id": "vafh50qmWMM", "ch": "SAIConference"}, "why": "A Google conversation designer on persona and designing for voice versus text."}, {"kind": "video", "req": false, "label": "5 rules that make a great voice AI agent", "url": "https://www.youtube.com/watch?v=_ZZ8HGKZVAU", "m": 17, "yt": {"id": "_ZZ8HGKZVAU", "ch": "Jannis Moore"}, "why": "What changes when you write a prompt for a voice agent."}, {"kind": "read", "req": true, "label": "Google conversation design: create a persona", "url": "https://developers.google.com/assistant/conversation-design/create-a-persona", "m": 6, "why": "The persona as a style guide."}, {"kind": "read", "req": false, "label": "Alexa design guide", "url": "https://developer.amazon.com/en-US/docs/alexa/alexa-design/get-started.html", "m": 5, "why": "The principles and sections."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline, NLP: conversation design", "url": "BASELINE.html#/nlp/conversation-design", "m": 3, "why": "The one-screen version."}, {"kind": "keep", "src": "site", "req": false, "label": "Vanguard prep: voice and chat", "url": "interviews/vanguard.html#/prep/q-what-do-you-design-differently-for-voice-and-for-chat", "m": 3, "why": "The interview question for this, to answer once it clicks."}]},
  "wc28:1": {"read": [{"label": "Google conversation design: errors, no-input, no-match and escalation", "url": "https://developers.google.com/assistant/conversation-design/errors", "m": 10}, {"label": "Alexa: handling errors gracefully, reprompt escalation", "url": "https://developer.amazon.com/en-US/alexa/alexa-haus/patterns-and-components/patterns-errors", "m": 8}, {"label": "Dialogflow CX: event handlers, the numbered no-match and no-input events", "url": "https://docs.cloud.google.com/dialogflow/cx/docs/concept/handler", "m": 6}], "aieng": [], "sd": [], "figs": ["repairLadder"], "res": [{"kind": "video", "req": true, "label": "Rasa algorithm whiteboard: fallback detection", "url": "https://www.youtube.com/watch?v=VldHznqAYlE", "m": 13, "yt": {"id": "VldHznqAYlE", "ch": "Rasa"}, "why": "How an assistant detects that it did not understand, the start of no-match design."}, {"kind": "video", "req": false, "label": "Everything you ever wanted to know about conversation design", "url": "https://www.youtube.com/watch?v=vafh50qmWMM", "m": 26, "yt": {"id": "vafh50qmWMM", "ch": "SAIConference"}, "why": "Voice design practice, including how errors and recovery are handled."}, {"kind": "read", "req": true, "label": "Google conversation design: errors", "url": "https://developers.google.com/assistant/conversation-design/errors", "m": 10, "why": "No-input, no-match and escalation."}, {"kind": "read", "req": false, "label": "Alexa: handling errors gracefully", "url": "https://developer.amazon.com/en-US/alexa/alexa-haus/patterns-and-components/patterns-errors", "m": 8, "why": "Reprompt escalation."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline, NLP: conversation design", "url": "BASELINE.html#/nlp/conversation-design", "m": 3, "why": "The one-screen version."}, {"kind": "keep", "src": "site", "req": false, "label": "Vanguard prep: no-match and no-input", "url": "interviews/vanguard.html#/prep/q-how-do-you-handle-no-match-and-no-input", "m": 3, "why": "The interview question for this, to answer once it clicks."}]},
  "wc28:2": {"read": [{"label": "Google conversation design: confirmations, explicit and implicit", "url": "https://developers.google.com/assistant/conversation-design/confirmations", "m": 6}, {"label": "Lex V2: transcription confidence and N-best transcripts", "url": "https://docs.aws.amazon.com/lexv2/latest/dg/using-transcript-confidence-scores.html", "m": 8}, {"label": "Cognigy: the three NLU thresholds and their defaults", "url": "https://docs.cognigy.com/ai/platform-features/nlu/intents/thresholds", "m": 3}], "aieng": [], "sd": [{"p": "agent-safety", "t": "hitl-undo", "why": "Confirmation before an irreversible action."}], "figs": ["repairLadder", "thresholdBands"], "res": [{"kind": "video", "req": true, "label": "Rasa algorithm whiteboard: model confidence", "url": "https://www.youtube.com/watch?v=ev1tNXPo3tE", "m": 15, "yt": {"id": "ev1tNXPo3tE", "ch": "Rasa"}, "why": "How model confidence feeds the decision to act, confirm or fall back."}, {"kind": "video", "req": false, "label": "Everything you ever wanted to know about conversation design", "url": "https://www.youtube.com/watch?v=vafh50qmWMM", "m": 26, "yt": {"id": "vafh50qmWMM", "ch": "SAIConference"}, "why": "Voice design practice, including confirming what the user said."}, {"kind": "read", "req": true, "label": "Google conversation design: confirmations", "url": "https://developers.google.com/assistant/conversation-design/confirmations", "m": 6, "why": "Explicit against implicit confirmation."}, {"kind": "read", "req": false, "label": "Lex V2: transcription confidence", "url": "https://docs.aws.amazon.com/lexv2/latest/dg/using-transcript-confidence-scores.html", "m": 8, "why": "N-best transcripts and confidence scores."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline, NLP: conversation design", "url": "BASELINE.html#/nlp/conversation-design", "m": 3, "why": "The one-screen version."}, {"kind": "keep", "src": "site", "req": false, "label": "Vanguard prep: explicit or implicit confirmation", "url": "interviews/vanguard.html#/prep/q-explicit-or-implicit-confirmation-when-do-you-use-which", "m": 3, "why": "The interview question for this, to answer once it clicks."}]},
  "wc28:3": {"read": [{"label": "Rasa: the default conversation patterns, a checklist for repair", "url": "https://rasa.com/docs/reference/primitives/patterns/", "m": 5}, {"label": "Rasa: deviations from the happy path, digressions, corrections, cancellations", "url": "https://learning.rasa.com/rasa-pro/deviations-from-happypath/", "m": 6}, {"label": "Dialogflow CX: flows and route groups", "url": "https://docs.cloud.google.com/dialogflow/cx/docs/concept/flow", "m": 4}], "aieng": [], "sd": [], "figs": ["thresholdBands"], "res": [{"kind": "video", "req": true, "label": "Conversational AI assistants with CALM: handling deviations from the happy path", "url": "https://www.youtube.com/watch?v=TREEZ-vT90I", "m": 11, "yt": {"id": "TREEZ-vT90I", "ch": "Rasa"}, "why": "What happens when the user digresses, corrects themselves or changes the subject mid-flow."}, {"kind": "read", "req": true, "label": "Rasa: deviations from the happy path", "url": "https://learning.rasa.com/rasa-pro/deviations-from-happypath/", "m": 6, "why": "Digressions, corrections and cancellations."}, {"kind": "read", "req": false, "label": "Rasa: default conversation patterns", "url": "https://rasa.com/docs/reference/primitives/patterns/", "m": 5, "why": "A checklist for repair."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline, NLP: dialogue state", "url": "BASELINE.html#/nlp/dialogue-state", "m": 3, "why": "The one-screen version."}, {"kind": "keep", "src": "site", "req": false, "label": "Vanguard prep: ambiguity, corrections and digressions", "url": "interviews/vanguard.html#/prep/q-how-do-you-handle-ambiguity-corrections-and-digressions", "m": 3, "why": "The interview question for this, to answer once it clicks."}]},
  "wc28:4": {"read": [{"label": "Twilio: AI-to-human handoff, warm against cold, the payload, summaries", "url": "https://www.twilio.com/en-us/blog/insights/ai-to-human-handoff-context", "m": 7}], "aieng": [], "sd": [{"v": "virtual-assistant", "a": "deepdives", "why": "The handoff deep dive."}], "figs": ["vaTurn"], "res": [{"kind": "read", "req": true, "label": "Twilio: AI-to-human handoff", "url": "https://www.twilio.com/en-us/blog/insights/ai-to-human-handoff-context", "m": 7, "why": "Warm against cold, and what travels with the customer."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline, NLP: assistant metrics", "url": "BASELINE.html#/nlp/assistant-metrics", "m": 3, "why": "The one-screen version."}, {"kind": "keep", "src": "site", "req": false, "label": "Vanguard prep: handoff to a human", "url": "interviews/vanguard.html#/prep/q-when-should-the-assistant-hand-off-to-a-human-and-how", "m": 3, "why": "The interview question for this, to answer once it clicks."}]},
  "wc28:5": {"read": [{"label": "Dialogflow CX: pages as states, forms and routes", "url": "https://docs.cloud.google.com/dialogflow/cx/docs/concept/page", "m": 5}, {"label": "Rasa: flows, steps, collect, link, call", "url": "https://rasa.com/docs/rasa-pro/concepts/flows/", "m": 5}, {"label": "Baseline, NLP: conversation design, the short explainer", "url": "BASELINE.html#/nlp/conversation-design", "m": 3}], "aieng": [], "sd": [{"v": "virtual-assistant", "a": "requirements", "why": "The design you check your task against."}, {"v": "virtual-assistant", "a": "dataflow", "why": "One turn through the assistant."}], "figs": ["vaTurn", "intentTaxonomy"], "res": [{"kind": "video", "req": true, "label": "Conversational AI assistants with CALM: flows", "url": "https://www.youtube.com/watch?v=v1l75qxo4b0", "m": 11, "yt": {"id": "v1l75qxo4b0", "ch": "Rasa"}, "why": "Deterministic flows as the states of a task, with the model handling understanding."}, {"kind": "video", "req": false, "label": "Understanding pages, intents and routes in Dialogflow CX", "url": "https://www.youtube.com/watch?v=PrxtVjvbYak", "m": 6, "yt": {"id": "PrxtVjvbYak", "ch": "Peter Fessel"}, "why": "The same idea in Dialogflow CX: pages as states, routes as transitions."}, {"kind": "read", "req": true, "label": "Dialogflow CX: pages as states", "url": "https://docs.cloud.google.com/dialogflow/cx/docs/concept/page", "m": 5, "why": "Forms and routes as a state machine."}, {"kind": "read", "req": false, "label": "Rasa: flows", "url": "https://rasa.com/docs/rasa-pro/concepts/flows/", "m": 5, "why": "Steps, collect, link and call."}, {"kind": "keep", "src": "site", "req": false, "label": "Guide: enterprise virtual assistant, high-level design", "url": "SYSTEM%20DESIGN.html#/designs/virtual-assistant/hld", "m": 3, "why": "The design this step belongs to."}, {"kind": "keep", "src": "site", "req": false, "label": "Vanguard prep: designing the conversation for a new use case", "url": "interviews/vanguard.html#/prep/q-how-do-you-design-the-conversation-for-a-new-use-case", "m": 3, "why": "The interview question for this, to answer once it clicks."}]},
  "wc29:0": {"read": [{"label": "Microsoft CLU: best practices, schema design and balance", "url": "https://learn.microsoft.com/en-us/azure/ai-services/language-service/conversational-language-understanding/concepts/best-practices", "m": 12}, {"label": "Baseline, NLP: intents and entities, the short explainer", "url": "BASELINE.html#/nlp/intents-entities", "m": 3}], "aieng": [], "sd": [], "figs": ["intentTaxonomy"], "res": [{"kind": "video", "req": true, "label": "NLP for developers: intents", "url": "https://www.youtube.com/watch?v=JOf6CNJUzEo", "m": 7, "yt": {"id": "JOf6CNJUzEo", "ch": "Rasa"}, "why": "What an intent is and how to carve intents so each maps to one next action."}, {"kind": "video", "req": false, "label": "Rasa algorithm whiteboard: splitting intent classes", "url": "https://www.youtube.com/watch?v=Z1FCjUrWRuA", "m": 13, "yt": {"id": "Z1FCjUrWRuA", "ch": "Rasa"}, "why": "When one intent should be split into several, and why."}, {"kind": "read", "req": true, "label": "Microsoft CLU: best practices", "url": "https://learn.microsoft.com/en-us/azure/ai-services/language-service/conversational-language-understanding/concepts/best-practices", "m": 12, "why": "Schema design and balance."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline, NLP: intents and entities", "url": "BASELINE.html#/nlp/intents-entities", "m": 3, "why": "The one-screen version."}, {"kind": "keep", "src": "site", "req": false, "label": "Vanguard prep: the intent taxonomy for a bank", "url": "interviews/vanguard.html#/prep/q-how-would-you-design-the-intent-taxonomy-for-say-a-bank-assi", "m": 3, "why": "The interview question for this, to answer once it clicks."}]},
  "wc29:1": {"read": [{"label": "Dialogflow CX: intents, training phrases and the default negative intent", "url": "https://docs.cloud.google.com/dialogflow/cx/docs/concept/intent", "m": 5}, {"label": "Microsoft CLU: evaluation metrics and the None intent threshold", "url": "https://learn.microsoft.com/en-us/azure/ai-services/language-service/conversational-language-understanding/concepts/evaluation-metrics", "m": 12}, {"label": "Baseline, NLP: out-of-scope detection, the short explainer", "url": "BASELINE.html#/nlp/out-of-scope", "m": 3}], "aieng": [], "sd": [], "figs": ["intentTaxonomy", "clfLadder"], "res": [{"kind": "video", "req": true, "label": "Creating the NLU training data", "url": "https://www.youtube.com/watch?v=k5UeywXA28k", "m": 9, "yt": {"id": "k5UeywXA28k", "ch": "Rasa"}, "why": "How training utterances are written and why the quality of examples drives the model."}, {"kind": "video", "req": false, "label": "Rasa algorithm whiteboard: fallback detection", "url": "https://www.youtube.com/watch?v=VldHznqAYlE", "m": 13, "yt": {"id": "VldHznqAYlE", "ch": "Rasa"}, "why": "Detecting out-of-scope input, the bucket that needs its own training."}, {"kind": "read", "req": true, "label": "Dialogflow CX: intents and training phrases", "url": "https://docs.cloud.google.com/dialogflow/cx/docs/concept/intent", "m": 5, "why": "The default negative intent."}, {"kind": "read", "req": false, "label": "Microsoft CLU: evaluation metrics", "url": "https://learn.microsoft.com/en-us/azure/ai-services/language-service/conversational-language-understanding/concepts/evaluation-metrics", "m": 12, "why": "The None intent threshold."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline, NLP: out-of-scope detection", "url": "BASELINE.html#/nlp/out-of-scope", "m": 3, "why": "The one-screen version."}, {"kind": "keep", "src": "site", "req": false, "label": "Vanguard prep: training phrases", "url": "interviews/vanguard.html#/prep/q-how-many-training-phrases-does-an-intent-need-and-where-do-t", "m": 3, "why": "The interview question for this, to answer once it clicks."}]},
  "wc29:2": {"read": [{"label": "Dialogflow CX: entity types and synonyms", "url": "https://docs.cloud.google.com/dialogflow/cx/docs/concept/entity", "m": 5}, {"label": "Lex V2: custom slot types, expansion and resolution", "url": "https://docs.aws.amazon.com/lexv2/latest/dg/custom-slot-types.html", "m": 5}, {"label": "Baseline, NLP: dialogue state, the short explainer", "url": "BASELINE.html#/nlp/dialogue-state", "m": 3}, {"label": "Baseline, NLP: sequence labelling and NER, the short explainer", "url": "BASELINE.html#/nlp/sequence-labelling", "m": 3}], "aieng": [], "sd": [{"v": "virtual-assistant", "a": "entities", "why": "The assistant's state: session, slots, turns."}], "figs": ["vaTurn"], "res": [{"kind": "video", "req": true, "label": "Dialogflow entities: capture info your users say", "url": "https://www.youtube.com/watch?v=s2eW4u-U1jY", "m": 8, "yt": {"id": "s2eW4u-U1jY", "ch": "Joren Wouters"}, "why": "What entities are and how they capture the information an intent needs."}, {"kind": "video", "req": false, "label": "Slot-filling in conversations with deep learning", "url": "https://www.youtube.com/watch?v=Z1C1owUV0sI", "m": 21, "yt": {"id": "Z1C1owUV0sI", "ch": "Hasgeek TV"}, "why": "Slot filling in a conversation, which is the dialogue state collected so far."}, {"kind": "read", "req": true, "label": "Dialogflow CX: entity types and synonyms", "url": "https://docs.cloud.google.com/dialogflow/cx/docs/concept/entity", "m": 5, "why": "How an entity is defined and resolved."}, {"kind": "read", "req": false, "label": "Lex V2: custom slot types", "url": "https://docs.aws.amazon.com/lexv2/latest/dg/custom-slot-types.html", "m": 5, "why": "Expansion and resolution."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline, NLP: dialogue state", "url": "BASELINE.html#/nlp/dialogue-state", "m": 3, "why": "The one-screen version."}, {"kind": "keep", "src": "site", "req": false, "label": "Vanguard prep: entities and slots", "url": "interviews/vanguard.html#/prep/q-how-do-you-model-entities-and-slots", "m": 3, "why": "The interview question for this, to answer once it clicks."}]},
  "wc29:3": {"read": [{"label": "Lex V2: intent confidence scores, the threshold and alternates", "url": "https://docs.aws.amazon.com/lexv2/latest/dg/using-intent-confidence-scores.html", "m": 5}, {"label": "Cognigy: the three NLU thresholds and their defaults", "url": "https://docs.cognigy.com/ai/platform-features/nlu/intents/thresholds", "m": 3}, {"label": "Copilot Studio: generative orchestration, the planner and its control layers", "url": "https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/generative-orchestration", "m": 12}], "aieng": [], "sd": [], "figs": ["thresholdBands"], "res": [{"kind": "video", "req": true, "label": "Rasa algorithm whiteboard: model confidence", "url": "https://www.youtube.com/watch?v=ev1tNXPo3tE", "m": 15, "yt": {"id": "ev1tNXPo3tE", "ch": "Rasa"}, "why": "Where confidence scores come from and how thresholds turn them into decisions."}, {"kind": "video", "req": false, "label": "Rasa algorithm whiteboard: fallback detection", "url": "https://www.youtube.com/watch?v=VldHznqAYlE", "m": 13, "yt": {"id": "VldHznqAYlE", "ch": "Rasa"}, "why": "Setting a fallback threshold from the data instead of a default."}, {"kind": "read", "req": true, "label": "Lex V2: intent confidence scores", "url": "https://docs.aws.amazon.com/lexv2/latest/dg/using-intent-confidence-scores.html", "m": 5, "why": "The threshold and alternates."}, {"kind": "read", "req": false, "label": "Cognigy: the three NLU thresholds", "url": "https://docs.cognigy.com/ai/platform-features/nlu/intents/thresholds", "m": 3, "why": "Their defaults, and what each decides."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline, NLP: out-of-scope detection", "url": "BASELINE.html#/nlp/out-of-scope", "m": 3, "why": "The one-screen version."}, {"kind": "keep", "src": "site", "req": false, "label": "Vanguard prep: confidence thresholds", "url": "interviews/vanguard.html#/prep/q-how-do-you-set-confidence-thresholds", "m": 3, "why": "The interview question for this, to answer once it clicks."}]},
  "wc29:4": {"read": [{"label": "Dialogflow CX: playbooks, generative against flows", "url": "https://docs.cloud.google.com/dialogflow/cx/docs/concept/playbook", "m": 6}, {"label": "Rasa CALM: the LLM understands, flows hold the logic", "url": "https://rasa.com/docs/rasa-pro/calm/", "m": 3}, {"label": "Kore.ai: the NLP engines and the Ranking and Resolver", "url": "https://docs.kore.ai/xo/automation/natural-language/nlp-introduction/", "m": 6}], "aieng": [], "sd": [], "figs": ["vaTurn"], "res": [{"kind": "video", "req": true, "label": "Conversational AI assistants with CALM: architecture of an assistant", "url": "https://www.youtube.com/watch?v=zzUY5T9I730", "m": 5, "yt": {"id": "zzUY5T9I730", "ch": "Rasa"}, "why": "How Rasa CALM splits flows, understanding and a generative layer."}, {"kind": "video", "req": false, "label": "What is Dialogflow CX?", "url": "https://www.youtube.com/watch?v=6_Gilug2QYw", "m": 6, "yt": {"id": "6_Gilug2QYw", "ch": "Google Cloud Tech"}, "why": "The same pieces under Dialogflow CX names."}, {"kind": "read", "req": true, "label": "Rasa CALM", "url": "https://rasa.com/docs/rasa-pro/calm/", "m": 3, "why": "The LLM understands, flows hold the logic."}, {"kind": "read", "req": false, "label": "Dialogflow CX: playbooks", "url": "https://docs.cloud.google.com/dialogflow/cx/docs/concept/playbook", "m": 6, "why": "Generative against flows."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline, NLP: classic NLU and LLMs together", "url": "BASELINE.html#/nlp/nlu-llm-hybrid", "m": 3, "why": "The one-screen version."}, {"kind": "keep", "src": "site", "req": false, "label": "Vanguard prep: the platforms", "url": "interviews/vanguard.html#/prep/q-which-conversational-ai-platforms-do-you-know-and-how-do-the", "m": 3, "why": "The interview question for this, to answer once it clicks."}]},
  "wc29:5": {"read": [{"label": "Intent Detection in the Age of LLMs (Amazon): hybrid SetFit and LLM routing; the abstract", "url": "https://arxiv.org/abs/2410.01627", "m": 5}, {"label": "FnCTOD: LLMs as zero-shot dialogue state trackers through function calling", "url": "https://arxiv.org/abs/2402.10466", "m": 25}, {"label": "OWASP Top 10 for LLM applications", "url": "https://genai.owasp.org/llm-top-10/", "m": 10}, {"label": "Baseline, NLP: classic NLU and LLMs together, the short explainer", "url": "BASELINE.html#/nlp/nlu-llm-hybrid", "m": 3}, {"label": "Baseline: tool calling, the short explainer", "url": "BASELINE.html#/ai/tool-calling", "m": 3}, {"label": "Baseline: guardrails, the short explainer", "url": "BASELINE.html#/ai/guardrails", "m": 3}, {"label": "Coding page: structured output and function calling, with code", "url": "CODING.html#structured", "m": 10}, {"label": "Light review, mphasis Prep: how tool calling works", "url": "interviews/mphasis.html#/prep/q-how-does-tool-calling-actually-work", "m": 3}], "aieng": [], "sd": [{"p": "llm-cost", "t": "routing", "why": "A cheap model first, the LLM only when needed."}, {"p": "agent-safety", "t": "policy-gate", "why": "The LLM proposes, deterministic code authorizes."}, {"p": "grounding", "t": "rag", "why": "FAQ intents become retrieval."}], "figs": ["schemaRepair", "clfLadder"], "res": [{"kind": "video", "req": true, "label": "What is tool calling? Connecting LLMs to your data", "url": "https://www.youtube.com/watch?v=h8gMhXYAv1k", "m": 5, "yt": {"id": "h8gMhXYAv1k", "ch": "IBM Technology"}, "why": "Tools as the modern intents: the LLM proposes a call, your code runs it."}, {"kind": "video", "req": false, "label": "Explained: the OWASP Top 10 for large language model applications", "url": "https://www.youtube.com/watch?v=cYuesqIKf9A", "m": 15, "yt": {"id": "cYuesqIKf9A", "ch": "IBM Technology"}, "why": "The failure modes that make deterministic authorization necessary."}, {"kind": "read", "req": true, "label": "Intent detection in the age of LLMs (Amazon)", "url": "https://arxiv.org/abs/2410.01627", "m": 5, "why": "Hybrid SetFit and LLM routing; the abstract."}, {"kind": "read", "req": false, "label": "OWASP Top 10 for LLM applications", "url": "https://genai.owasp.org/llm-top-10/", "m": 10, "why": "The guardrail side of the same hybrid."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline, NLP: classic NLU and LLMs together", "url": "BASELINE.html#/nlp/nlu-llm-hybrid", "m": 3, "why": "The one-screen version."}, {"kind": "keep", "src": "site", "req": false, "label": "Vanguard prep: classic NLU or an LLM", "url": "interviews/vanguard.html#/prep/q-classic-nlu-or-an-llm-for-intent-classification", "m": 3, "why": "The interview question for this, to answer once it clicks."}]},
  "wc30:0": {"read": [{"label": "Microsoft CLU: evaluation metrics, the confusion matrix and its sums", "url": "https://learn.microsoft.com/en-us/azure/ai-services/language-service/conversational-language-understanding/concepts/evaluation-metrics", "m": 12}, {"label": "Kore.ai: training validations, confusion matrix, k-fold, conflict warnings", "url": "https://docs.kore.ai/xo/automation/natural-language/training/training-validations/", "m": 5}, {"label": "Cognigy: the Intent Analyzer, weak and overlapping intents", "url": "https://docs.cognigy.com/ai/empower/nlu/intents/intent-analyzer/", "m": 4}, {"label": "Baseline, NLP: error analysis, the short explainer", "url": "BASELINE.html#/nlp/error-analysis", "m": 3}, {"label": "Baseline, NLP: classification metrics, the short explainer", "url": "BASELINE.html#/nlp/classification-metrics", "m": 3}], "aieng": [], "sd": [], "figs": ["confusionMatrix"], "res": [{"kind": "video", "req": true, "label": "Machine learning fundamentals: the confusion matrix", "url": "https://www.youtube.com/watch?v=Kdsp6soqA7o", "m": 8, "why": "Read a confusion matrix cell by cell.", "yt": {"id": "Kdsp6soqA7o", "ch": "StatQuest with Josh Starmer"}}, {"kind": "read", "req": true, "label": "Microsoft CLU: evaluation metrics", "url": "https://learn.microsoft.com/en-us/azure/ai-services/language-service/conversational-language-understanding/concepts/evaluation-metrics", "m": 12, "why": "The confusion matrix and how its sums relate."}, {"kind": "read", "req": false, "label": "Kore.ai: training validations", "url": "https://docs.kore.ai/xo/automation/natural-language/training/training-validations/", "m": 5, "why": "Confusion matrix, k-fold and conflict warnings."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline, NLP: error analysis", "url": "BASELINE.html#/nlp/error-analysis", "m": 3, "why": "The one-screen version."}, {"kind": "keep", "src": "site", "req": false, "label": "Vanguard prep: two intents keep getting confused", "url": "interviews/vanguard.html#/prep/q-two-intents", "m": 3, "why": "The interview question for this, to answer once it clicks."}]},
  "wc30:1": {"read": [{"label": "Rasa: conversation-driven development, review, tag, fix", "url": "https://rasa.com/docs/rasa/conversation-driven-development/", "m": 4}, {"label": "Baseline, NLP: error analysis, the short explainer", "url": "BASELINE.html#/nlp/error-analysis", "m": 3}], "aieng": [], "sd": [], "figs": ["errorLoop"], "res": [{"kind": "video", "req": true, "label": "Error analysis: the highest ROI technique in AI engineering", "url": "https://www.youtube.com/watch?v=e2i6JbU2R-s", "m": 13, "yt": {"id": "e2i6JbU2R-s", "ch": "Hamel Husain"}, "why": "How to read real traces, group the failures and find the causes a metric hides."}, {"kind": "video", "req": false, "label": "Conversation driven development", "url": "https://www.youtube.com/watch?v=Hm_wzMh53ik", "m": 18, "yt": {"id": "Hm_wzMh53ik", "ch": "Rasa"}, "why": "Using real conversations to decide what to build and fix next."}, {"kind": "read", "req": true, "label": "Rasa: conversation-driven development", "url": "https://rasa.com/docs/rasa/conversation-driven-development/", "m": 4, "why": "Review, tag and fix, as a loop."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline, NLP: error analysis", "url": "BASELINE.html#/nlp/error-analysis", "m": 3, "why": "The one-screen version."}, {"kind": "keep", "src": "site", "req": false, "label": "Vanguard prep: finding the intents you are missing", "url": "interviews/vanguard.html#/prep/q-how-do-you-find-the-intents-you-re-missing", "m": 3, "why": "The interview question for this, to answer once it clicks."}]},
  "wc30:2": {"read": [{"label": "Dialogflow CX: test cases, golden conversations and coverage", "url": "https://docs.cloud.google.com/dialogflow/cx/docs/concept/test-case", "m": 5}, {"label": "tau-bench: simulated users, tools, policies and pass^k", "url": "https://arxiv.org/abs/2406.12045", "m": 30}, {"label": "Baseline: evaluation, the short explainer", "url": "BASELINE.html#/ai/evaluation", "m": 3}, {"label": "Baseline: LLM-as-judge, the short explainer", "url": "BASELINE.html#/ai/llm-as-judge", "m": 3}, {"label": "Coding page: evals, with code", "url": "CODING.html#evals", "m": 10}, {"label": "Light review, zenml-round3 Prep: pass@k or pass^k", "url": "interviews/zenml-round3.html#/prep/q-pass-k-or-pass-k", "m": 3}, {"label": "Light review: wc13, your story: the alfred_ eval bench", "url": "index.html#/w/wc13", "m": 10}], "aieng": [], "sd": [{"p": "grounding", "t": "eval-gate", "why": "An eval suite as the release gate."}], "figs": ["passk", "evalHarness"], "res": [{"kind": "video", "req": true, "label": "Simulating and evaluating multi-turn conversations", "url": "https://www.youtube.com/watch?v=2mRmiuyFRGc", "m": 7, "yt": {"id": "2mRmiuyFRGc", "ch": "LangChain"}, "why": "Simulating users to test multi-turn conversations before release."}, {"kind": "read", "req": true, "label": "Dialogflow CX: test cases", "url": "https://docs.cloud.google.com/dialogflow/cx/docs/concept/test-case", "m": 5, "why": "Golden conversations and coverage."}, {"kind": "read", "req": false, "label": "tau-bench", "url": "https://arxiv.org/abs/2406.12045", "m": 30, "why": "Simulated users, tools, policies and pass^k."}, {"kind": "keep", "src": "site", "req": false, "label": "Vanguard prep: testing before release", "url": "interviews/vanguard.html#/prep/q-how-do-you-test-a-conversational-system-before-release", "m": 3, "why": "The interview question for this, to answer once it clicks."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline: evaluation", "url": "BASELINE.html#/ai/evaluation", "m": 3, "why": "The one-screen version."}]},
  "wc30:3": {"read": [{"label": "Rasa blog: measuring agent performance, deflection, containment, solution rate", "url": "https://rasa.com/blog/measure-ai-agent-performance-in-the-contact-center", "m": 6}, {"label": "Dialogflow CX: analytics, outcomes, escalation, no-match, webhook errors", "url": "https://docs.cloud.google.com/dialogflow/cx/docs/concept/analytics", "m": 5}, {"label": "Baseline, NLP: assistant metrics, the short explainer", "url": "BASELINE.html#/nlp/assistant-metrics", "m": 3}], "aieng": [], "sd": [], "figs": ["errorLoop"], "res": [{"kind": "video", "req": false, "label": "Five best practices for chatbot success", "url": "https://www.youtube.com/watch?v=QmkXoREr4EQ", "m": 22, "yt": {"id": "QmkXoREr4EQ", "ch": "Rasa"}, "why": "Practical guidance on measuring an assistant and what to look at beyond one number. Watch for the measurement part."}, {"kind": "read", "req": true, "label": "Rasa blog: measuring agent performance", "url": "https://rasa.com/blog/measure-ai-agent-performance-in-the-contact-center", "m": 6, "why": "Deflection, containment and solution rate."}, {"kind": "read", "req": false, "label": "Dialogflow CX: analytics", "url": "https://docs.cloud.google.com/dialogflow/cx/docs/concept/analytics", "m": 5, "why": "Outcomes, escalation, no-match and webhook errors."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline, NLP: assistant metrics", "url": "BASELINE.html#/nlp/assistant-metrics", "m": 3, "why": "The one-screen version."}, {"kind": "keep", "src": "site", "req": false, "label": "Vanguard prep: KPIs and which mislead", "url": "interviews/vanguard.html#/prep/q-which-kpis-do-you-report-and-which-ones-mislead", "m": 3, "why": "The interview question for this, to answer once it clicks."}]},
  "wc30:4": {"read": [{"label": "Dialogflow CX: experiments, traffic split, metrics and auto rollout", "url": "https://docs.cloud.google.com/dialogflow/cx/docs/concept/experiments", "m": 4}, {"label": "Lex V2: Test Workbench, test sets from transcripts", "url": "https://docs.aws.amazon.com/lexv2/latest/dg/test-workbench.html", "m": 2}], "aieng": [], "sd": [{"p": "grounding", "t": "shadow-online", "why": "Shadow mode and online signals before a full rollout."}, {"p": "grounding", "t": "eval-gate", "why": "Golden tests gate the deploy."}], "figs": ["evalHarness", "errorLoop"], "res": [{"kind": "video", "req": true, "label": "Top 5 most-used deployment strategies", "url": "https://www.youtube.com/watch?v=AWVTKBUnoIg", "m": 10, "yt": {"id": "AWVTKBUnoIg", "ch": "ByteByteGo"}, "why": "Canary, blue-green and shadow releases, the ways to ship a change safely and roll it back."}, {"kind": "video", "req": false, "label": "ML drift: identifying issues before you have a problem", "url": "https://www.youtube.com/watch?v=uOG685WFO00", "m": 16, "yt": {"id": "uOG685WFO00", "ch": "Fiddler AI"}, "why": "How to see that the world has moved after release."}, {"kind": "read", "req": true, "label": "Dialogflow CX: experiments", "url": "https://docs.cloud.google.com/dialogflow/cx/docs/concept/experiments", "m": 4, "why": "Traffic split, metrics and auto rollout."}, {"kind": "read", "req": false, "label": "Lex V2: Test Workbench", "url": "https://docs.aws.amazon.com/lexv2/latest/dg/test-workbench.html", "m": 2, "why": "Test sets from transcripts."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline, NLP: assistant metrics", "url": "BASELINE.html#/nlp/assistant-metrics", "m": 3, "why": "The one-screen version."}, {"kind": "keep", "src": "site", "req": false, "label": "Vanguard prep: A/B testing a flow", "url": "interviews/vanguard.html#/prep/q-how-would-you-a-b-test-a-change-to-a-flow", "m": 3, "why": "The interview question for this, to answer once it clicks."}]},
  "wc30:5": {"read": [{"label": "Light review, coframe Prep: what evaluation harness you have worked on", "url": "interviews/coframe.html#/prep/q-what-evaluation-harness-have-you-worked-on", "m": 3}, {"label": "Light review: wc23, your voice agent at depth, drawn cold", "url": "index.html#/w/wc23", "m": 10}, {"label": "Light review: wc13, your story: the alfred_ eval bench", "url": "index.html#/w/wc13", "m": 10}], "aieng": [], "sd": [{"v": "virtual-assistant", "a": "deepdives", "why": "Where your own system maps onto the enterprise design."}], "figs": ["voicePipeline", "turnTaking"], "res": [{"kind": "keep", "src": "site", "req": true, "label": "Baseline, NLP: error analysis", "url": "BASELINE.html#/nlp/error-analysis", "m": 3, "why": "The one-screen version."}, {"kind": "keep", "src": "site", "req": false, "label": "Vanguard prep: improving an assistant from production data", "url": "interviews/vanguard.html#/prep/q-tell-me-about-a-time-you-improved-an-assistant-from-producti", "m": 3, "why": "Your own story for this, to say aloud."}]},
  "wc31:0": {"read": [{"label": "Fortune: Vanguard's CIO on the employee chatbot pilot, hallucinations and the advice guardrail", "url": "https://fortune.com/2025/12/24/vanguards-cio-niti-tandon-ai-digital-advisor/", "m": 6}, {"label": "MIT Sloan Management Review: Crew Assist on Azure OpenAI, and how Vanguard governs its AI", "url": "https://sloanreview.mit.edu/article/investing-in-ai-payoffs-at-vanguard/", "m": 10}], "aieng": [], "sd": [{"v": "virtual-assistant", "why": "The enterprise assistant this session puts in a financial setting."}], "figs": ["intentTaxonomy", "vaTurn"], "res": [{"kind": "read", "req": true, "label": "Fortune: Vanguard's CIO on the employee chatbot pilot", "url": "https://fortune.com/2025/12/24/vanguards-cio-niti-tandon-ai-digital-advisor/", "m": 6, "why": "Hallucinations and the advice guardrail."}, {"kind": "read", "req": false, "label": "MIT Sloan Management Review: investing in AI payoffs at Vanguard", "url": "https://sloanreview.mit.edu/article/investing-in-ai-payoffs-at-vanguard/", "m": 10, "why": "Crew Assist, and how Vanguard governs its AI."}, {"kind": "keep", "src": "site", "req": false, "label": "Vanguard prep: Vanguard and financial services", "url": "interviews/vanguard.html#/prep", "m": 3, "why": "Your Vanguard prep questions."}, {"kind": "keep", "src": "site", "req": false, "label": "Guide: enterprise virtual assistant, the whole design", "url": "SYSTEM%20DESIGN.html#/designs/virtual-assistant", "m": 3, "why": "The design this step belongs to."}]},
  "wc31:1": {"read": [{"label": "FINRA Notice 24-09: Rule 2210 applies to AI-generated communications; model risk in supervision", "url": "https://www.finra.org/rules-guidance/notices/24-09", "m": 10}, {"label": "FINRA 2026 oversight report, GenAI: logging, version tracking, human review, agent risks", "url": "https://www.finra.org/rules-guidance/guidance/reports/2026-finra-annual-regulatory-oversight-report/gen-ai", "m": 10}], "aieng": [], "sd": [], "figs": ["vaTurn"], "res": [{"kind": "read", "req": true, "label": "FINRA Notice 24-09", "url": "https://www.finra.org/rules-guidance/notices/24-09", "m": 10, "why": "Rule 2210 applies to AI-generated communications."}, {"kind": "read", "req": false, "label": "FINRA 2026 oversight report, GenAI", "url": "https://www.finra.org/rules-guidance/guidance/reports/2026-finra-annual-regulatory-oversight-report/gen-ai", "m": 10, "why": "Logging, version tracking and human review."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline: guardrails", "url": "BASELINE.html#/ai/guardrails", "m": 3, "why": "The one-screen version."}, {"kind": "keep", "src": "site", "req": false, "label": "Vanguard prep: Vanguard and financial services", "url": "interviews/vanguard.html#/prep", "m": 3, "why": "Your Vanguard prep questions."}]},
  "wc31:2": {"read": [{"label": "SEC staff bulletin on the care obligation: what a recommendation requires, and why a bot cannot give one", "url": "https://www.sec.gov/about/divisions-offices/division-trading-markets/broker-dealers/staff-bulletin-standards-conduct-broker-dealers-investment-advisers-care-obligations", "m": 12}, {"label": "Vanguard trust and security: Voice ID, passkeys, security codes, and what Vanguard never asks for", "url": "https://investor.vanguard.com/trust-security", "m": 4}], "aieng": [], "sd": [{"v": "virtual-assistant", "why": "The enterprise assistant this session puts in a financial setting."}], "figs": ["thresholdBands", "repairLadder"], "res": [{"kind": "read", "req": true, "label": "SEC staff bulletin on the care obligation", "url": "https://www.sec.gov/about/divisions-offices/division-trading-markets/broker-dealers/staff-bulletin-standards-conduct-broker-dealers-investment-advisers-care-obligations", "m": 12, "why": "What a recommendation requires, and why a bot cannot make one."}, {"kind": "read", "req": true, "label": "Vanguard trust and security", "url": "https://investor.vanguard.com/trust-security", "m": 4, "why": "Voice ID, passkeys and security codes."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline, NLP: out of scope", "url": "BASELINE.html#/nlp/out-of-scope", "m": 3, "why": "The one-screen version."}, {"kind": "keep", "src": "site", "req": false, "label": "Guide: enterprise virtual assistant, the whole design", "url": "SYSTEM%20DESIGN.html#/designs/virtual-assistant", "m": 3, "why": "The design this step belongs to."}]},
  "wc31:3": {"read": [{"label": "Vanguard posting, Head of AI/ML for Advice: evaluation baselines, permissions-aware retrieval, compliance partners", "url": "https://www.vanguardjobs.com/job/23896184/head-of-ai-ml-for-advice-wealth-and-strategic-enablement-dallas-tx/", "m": 6}, {"label": "Vanguard: Client-Ready Article Summaries, generated with the necessary disclosures", "url": "https://corporate.vanguard.com/content/corporatesite/us/en/corp/articles/vanguards-new-genai-capability-for-advisors.html", "m": 4}], "aieng": [], "sd": [{"p": "grounding", "t": "eval-gate", "why": "An evaluation suite as the release gate."}], "figs": ["ragPipeline", "evalHarness"], "res": [{"kind": "video", "req": true, "label": "How to implement LLM guardrails for RAG applications", "url": "https://www.youtube.com/watch?v=l5K4r_TJz_8", "m": 8, "yt": {"id": "l5K4r_TJz_8", "ch": "IBM Developer"}, "why": "Guardrail layers around a grounded RAG answer."}, {"kind": "video", "req": false, "label": "Agent guardrails explained: prompt injection, PII leaks and more, part 1", "url": "https://www.youtube.com/watch?v=9Ek2cvIHq1c", "m": 12, "yt": {"id": "9Ek2cvIHq1c", "ch": "Applied with AI - Sanjay Kumar"}, "why": "Input checks before a request reaches the model."}, {"kind": "read", "req": true, "label": "Vanguard posting: Head of AI/ML for Advice", "url": "https://www.vanguardjobs.com/job/23896184/head-of-ai-ml-for-advice-wealth-and-strategic-enablement-dallas-tx/", "m": 6, "why": "Evaluation baselines and permissions-aware retrieval."}, {"kind": "read", "req": false, "label": "Vanguard: client-ready article summaries", "url": "https://corporate.vanguard.com/content/corporatesite/us/en/corp/articles/vanguards-new-genai-capability-for-advisors.html", "m": 4, "why": "Generated with the necessary disclosures."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline: guardrails", "url": "BASELINE.html#/ai/guardrails", "m": 3, "why": "The one-screen version."}, {"kind": "keep", "src": "site", "req": false, "label": "Vanguard prep: Vanguard and financial services", "url": "interviews/vanguard.html#/prep", "m": 3, "why": "Your Vanguard prep questions."}]},
  "wc31:4": {"read": [{"label": "PYMNTS: how Vanguard's AI, Crew Assist included, cut call-handling time", "url": "https://www.pymnts.com/artificial-intelligence-2/2025/how-vanguard-turned-ai-ambition-into-500-million-in-value/", "m": 5}, {"label": "Vanguard careers blog: Call Center Agent Assist in full production", "url": "https://www.vanguardjobs.com/career-blog/2025/05/14/ai-engineer/", "m": 4}], "aieng": [], "sd": [{"v": "virtual-assistant", "a": "deepdives", "why": "Evaluation, metrics and handoff in the enterprise design."}], "figs": ["errorLoop", "evalHarness"], "res": [{"kind": "read", "req": true, "label": "Vanguard careers blog: call center agent assist", "url": "https://www.vanguardjobs.com/career-blog/2025/05/14/ai-engineer/", "m": 4, "why": "Agent assist in full production."}, {"kind": "read", "req": false, "label": "PYMNTS: how Vanguard's AI cut call-handling time", "url": "https://www.pymnts.com/artificial-intelligence-2/2025/how-vanguard-turned-ai-ambition-into-500-million-in-value/", "m": 5, "why": "Crew Assist and the numbers."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline, NLP: assistant metrics", "url": "BASELINE.html#/nlp/assistant-metrics", "m": 3, "why": "The one-screen version."}, {"kind": "keep", "src": "site", "req": false, "label": "Vanguard prep: Vanguard and financial services", "url": "interviews/vanguard.html#/prep", "m": 3, "why": "Your Vanguard prep questions."}]},
  "wc31:5": {"read": [{"label": "Vanguard posting via aggregator, AI Engineer on AI Powered Experiences: the team closest to this role", "url": "https://freehire.me/jobs/ai-engineer-vanguard-dpyotss6", "m": 4}, {"label": "Vanguard research: The AI advice frontier, what investors trust and fear", "url": "https://corporate.vanguard.com/content/dam/corp/research/pdf/the_ai_advice_frontier.pdf", "m": 15}], "aieng": [], "sd": [{"v": "virtual-assistant", "a": "deepdives", "why": "Evaluation, metrics and handoff in the enterprise design."}], "figs": ["errorLoop"], "res": [{"kind": "read", "req": true, "label": "Vanguard research: the AI advice frontier", "url": "https://corporate.vanguard.com/content/dam/corp/research/pdf/the_ai_advice_frontier.pdf", "m": 15, "why": "What investors trust and fear."}, {"kind": "read", "req": false, "label": "Vanguard posting: AI Engineer, AI Powered Experiences", "url": "https://freehire.me/jobs/ai-engineer-vanguard-dpyotss6", "m": 4, "why": "The team closest to this work."}, {"kind": "keep", "src": "site", "req": false, "label": "Vanguard prep: Vanguard and financial services", "url": "interviews/vanguard.html#/prep", "m": 3, "why": "Your Vanguard prep questions."}, {"kind": "keep", "src": "site", "req": false, "label": "Baseline, NLP: classic NLU and LLMs together", "url": "BASELINE.html#/nlp/nlu-llm-hybrid", "m": 3, "why": "The one-screen version."}]},
  "wc32:0": {"read": [], "aieng": [], "sd": [{"p": "scaling-reads", "t": "cache-aside", "why": "The snippet is cache-aside in miniature: check, compute on a miss, fill."}]},
  "wc32:1": {"read": [], "aieng": [], "sd": [{"p": "contention", "t": "distributed-lock", "why": "Once the cache is shared across processes, the lock around a miss becomes a lease with a TTL."}]},
  "wc32:2": {"read": [], "aieng": [], "sd": [{"p": "scaling-reads", "t": "invalidation", "why": "A bound and a TTL are the two ways an entry leaves; invalidation is the third."}]},
  "wc33:0": {"read": [], "aieng": [], "sd": [{"p": "scaling-reads", "t": "invalidation", "why": "The stale write is the race that delete-on-write invalidation has to survive."}]},
  "wc33:1": {"read": [], "aieng": [], "sd": [{"p": "scaling-reads", "t": "hot-keys", "why": "A stampede is a hot key expiring; the guide's fixes are coalescing and early refresh."}]},
  "wc33:2": {"read": [], "aieng": [], "sd": [{"p": "scaling-reads", "t": "cache-aside", "why": "Where the cache lives decides who can invalidate it."}, {"p": "contention", "t": "distributed-lock", "why": "SET NX with an expiry, and a fencing token for the stale holder."}]},
  "wc33:3": {"read": [], "aieng": [], "sd": [{"p": "reliability", "t": "degradation", "why": "Cache down: fall back to the source through a limit, serve stale if allowed."}, {"p": "reliability", "t": "timeouts-retries", "why": "Retries with backoff and jitter, so the recovery is not a second stampede."}]},
  "wc34:0": {"read": [], "aieng": [], "sd": [{"p": "llm-cost", "t": "response-cache", "why": "Your own response cache: the key has to cover everything that changes the answer."}, {"p": "llm-cost", "t": "prompt-cache", "why": "The provider's prefix cache, a different thing with a different key."}]},
  "wc34:1": {"read": [], "aieng": [], "sd": [{"p": "llm-cost", "t": "response-cache", "why": "The model-call caches at alfred_ sit here."}]},
  "wc35:0": {"read": [{"label": "Canva Engineering, AI interview success: prepare the skeleton, clarify scope, plan before coding", "url": "https://www.canva.dev/blog/engineering/ai-interview-success/", "m": 5}, {"label": "GenAI Systems Lab, FDE build round: the pacing model (clarify, sketch, thin flow, demo)", "url": "https://genai-systems-lab-ivory.vercel.app/gt/fde-build-round-survival", "m": 5}], "aieng": [], "sd": []},
  "wc35:1": {"read": [{"label": "Canva Engineering, AI interview success: the three failure modes", "url": "https://www.canva.dev/blog/engineering/ai-interview-success/", "m": 5}, {"label": "Formation, what AI-assisted coding interviews score: direct, explain, verify", "url": "https://formation.dev/blog/ai-assisted-coding-interviews", "m": 5}, {"label": "Blind: a Mercor candidate's report on code they could not explain", "url": "https://www.teamblind.com/post/mercor-swe-interview-experience-vv02w0gy", "m": 4}], "aieng": [], "sd": []},
  "wc35:2": {"read": [{"label": "Formation: verify complexity claims and edge cases, work in reviewable steps", "url": "https://formation.dev/blog/ai-assisted-coding-interviews", "m": 5}], "aieng": [], "sd": []},
  "wc35:3": {"read": [{"label": "GenAI Systems Lab, FDE build round: stub, mock, name your shortcuts", "url": "https://genai-systems-lab-ivory.vercel.app/gt/fde-build-round-survival", "m": 5}], "aieng": [], "sd": []},
  "wc35:4": {"read": [{"label": "Canva Engineering, AI interview success: justify decisions and discuss tradeoffs", "url": "https://www.canva.dev/blog/engineering/ai-interview-success/", "m": 5}, {"label": "Formation: expect follow-ups on rationale and adaptation", "url": "https://formation.dev/blog/ai-assisted-coding-interviews", "m": 5}, {"label": "Anthropic, Contextual retrieval: a measured retrieve-then-rerank result to cite when asked about match quality", "url": "https://www.anthropic.com/news/contextual-retrieval", "m": 8}], "aieng": [], "sd": []},
  "wc35:5": {"read": [{"label": "GenAI Systems Lab, FDE build round: the 90 minute timeline to copy for the rehearsal", "url": "https://genai-systems-lab-ivory.vercel.app/gt/fde-build-round-survival", "m": 5}], "aieng": [], "sd": []},
  "wc36:0": {"read": [{"label": "Chip Huyen: Building a generative AI platform, the stages as a skeleton", "url": "https://huyenchip.com/2024/07/25/genai-platform.html", "m": 25}, {"label": "Hello Interview: the delivery framework, a usable clock", "url": "https://www.hellointerview.com/learn/system-design/in-a-hurry/delivery", "m": 10}], "aieng": [], "sd": [{"p": "grounding", "t": "eval-gate", "why": "Offline evaluation gates every change to a prompt, model or index."}, {"p": "grounding", "t": "shadow-online", "why": "Shadow runs and online scoring are the second half of the evaluation answer."}, {"p": "reliability", "t": "monitoring", "why": "Traces, dashboards and alerts on drift."}]},
  "wc36:1": {"read": [{"label": "Anthropic: Introducing contextual retrieval, BM25 plus embeddings plus reranking", "url": "https://www.anthropic.com/news/contextual-retrieval", "m": 10}, {"label": "Eugene Yan: system design for discovery, retrieve then rank", "url": "https://eugeneyan.com/writing/system-design-for-discovery/", "m": 20}, {"label": "Coding page: RAG, with code", "url": "CODING.html#rag", "m": 10}], "aieng": [], "sd": [{"p": "search", "t": "hybrid-rerank", "why": "BM25 plus vectors, merged, then reranked: the core of the search design."}, {"p": "search", "t": "vector", "why": "The embedding index and its approximate nearest-neighbour search."}, {"p": "search", "t": "inverted", "why": "The keyword side of the hybrid."}, {"p": "grounding", "t": "rag", "why": "Retrieval before generation, with the source shown."}]},
  "wc36:2": {"read": [{"label": "Eugene Yan: system design for discovery, candidate generation and ranking", "url": "https://eugeneyan.com/writing/system-design-for-discovery/", "m": 20}], "aieng": [], "sd": [{"p": "search", "t": "hybrid-rerank", "why": "The first stage narrows the pool, the second ranks it: the same shape as matching."}, {"p": "scaling-reads", "t": "indexing", "why": "At 30,000 contractors an in-memory index is enough; at millions it is not."}]},
  "wc36:3": {"read": [{"label": "Anthropic: Demystifying evals for AI agents, graders, one judge per dimension, Unknown", "url": "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents", "m": 20}, {"label": "Hamel Husain: creating and validating an LLM judge against a domain expert", "url": "https://hamel.dev/blog/posts/llm-judge/", "m": 25}, {"label": "Mercor APEX paper: rubrics and a judge for expert work", "url": "https://arxiv.org/abs/2509.25721", "m": 30}, {"label": "Baseline: LLM-as-judge, the short explainer", "url": "BASELINE.html#/ai/llm-as-judge", "m": 3}], "aieng": [], "sd": [{"p": "grounding", "t": "eval-gate", "why": "A calibrated judge is the gate for scoring changes."}, {"p": "real-time", "t": "websockets", "why": "The live interview is a streaming connection."}]},
  "wc36:4": {"read": [{"label": "Mercor APEX-Agents paper: how agent work is graded against rubrics", "url": "https://arxiv.org/abs/2601.14242", "m": 30}, {"label": "Anthropic: Demystifying evals for AI agents, graders you can trust", "url": "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents", "m": 20}], "aieng": [], "sd": [{"p": "reliability", "t": "rate-limiting", "why": "Limits per account are one cheap signal and a defence against bulk gaming."}, {"p": "reliability", "t": "monitoring", "why": "Flag rate and reviewer agreement are the drift signals."}]},
  "wc36:5": {"read": [{"label": "Anthropic: How we built our multi-agent research system, resuming from failure and tracing", "url": "https://www.anthropic.com/engineering/multi-agent-research-system", "m": 15}, {"label": "Anthropic: Building effective agents", "url": "https://www.anthropic.com/engineering/building-effective-agents", "m": 15}, {"label": "Anthropic: prompt caching docs", "url": "https://platform.claude.com/docs/en/docs/build-with-claude/prompt-caching", "m": 10}, {"label": "Light review: wc33, stale data, stampedes and failure", "url": "index.html#/w/wc33", "m": 10}, {"label": "Light review: wc34, LLM caches and your alfred_ caches", "url": "index.html#/w/wc34", "m": 10}, {"label": "TechCrunch: after the data breach, Mercor's month (background only)", "url": "https://techcrunch.com/2026/04/09/after-data-breach-10b-valued-startup-mercor-is-having-a-month", "m": 6}], "aieng": [], "sd": [{"p": "reliability", "t": "timeouts-retries", "why": "Backoff with jitter and a bounded retry."}, {"p": "reliability", "t": "circuit-breaker", "why": "Stop calling a provider that is down."}, {"p": "reliability", "t": "degradation", "why": "A fallback model or a simpler path when a stage fails."}, {"p": "multi-step", "t": "idempotency", "why": "A request id makes a retry safe."}, {"p": "llm-cost", "t": "routing", "why": "Small model for easy requests, large for hard ones."}, {"p": "llm-cost", "t": "prompt-cache", "why": "The provider's prefix cache."}, {"p": "agent-safety", "t": "least-privilege", "why": "Third-party code and per-customer data get only the access they need."}]},
  "wc37:0": {"read": [{"label": "Python docs: time complexity of built-in types, the set and dict rows", "url": "https://docs.python.org/3/library/time-complexity.html", "m": 4}, {"label": "Python docs: heapq, heapify in linear time", "url": "https://docs.python.org/3/library/heapq.html", "m": 3}, {"label": "Coding page: the complexity cheat sheet", "url": "CODING.html#bigo", "m": 5}, {"label": "Coding page: heaps and top k", "url": "CODING.html#heap", "m": 8}], "aieng": [], "sd": []},
  "wc37:1": {"read": [{"label": "Redis docs: Bloom filter, the guarantee and bits an item at each error rate", "url": "https://redis.io/docs/latest/develop/data-types/probabilistic/bloom-filter/", "m": 8}, {"label": "Coding page: arrays and hashing", "url": "CODING.html#hashing", "m": 10}], "aieng": [], "sd": []},
  "wc37:2": {"read": [{"label": "PracHub: a candidate's report of the Mercor ML onsite, the friend network and cars and spots", "url": "https://prachub.com/interview-experiences/mercor-machine-learning-engineer-interview-experience-three-onsite-rounds-kicked-out-of-the-meeting-room-mid-interview", "m": 5}, {"label": "Coding page: graphs, BFS and DFS", "url": "CODING.html#graphs", "m": 10}, {"label": "Coding page: backtracking", "url": "CODING.html#backtrack", "m": 10}], "aieng": [], "sd": []},
  "wc37:3": {"read": [{"label": "Light review: wc32, the cache code review out loud", "url": "index.html#/w/wc32", "m": 10}, {"label": "Light review: wc33, stale data, stampedes and failure", "url": "index.html#/w/wc33", "m": 10}, {"label": "Stripe API docs: idempotent requests", "url": "https://docs.stripe.com/api/idempotent_requests", "m": 5}, {"label": "Python docs: asyncio tasks, awaiting one Task from many callers", "url": "https://docs.python.org/3/library/asyncio-task.html", "m": 6}], "aieng": [], "sd": [{"p": "multi-step", "t": "idempotency", "why": "The refund key is this technique: a client-chosen key, a stored first result, retries get it back."}]},
  "wc38:0": {"read": [{"label": "AceOffer, Mercor interview process: the reported rounds, from 20 candidate reports", "url": "https://aceoffer.app/interviews/mercor/interview-process", "m": 8}, {"label": "Blind: a Mercor candidate's report of an AI-assisted part and a line-by-line review", "url": "https://www.teamblind.com/post/mercor-swe-interview-experience-vv02w0gy", "m": 4}], "aieng": [], "sd": []},
  "wc38:1": {"read": [{"label": "Eugene Yan, System design for discovery: retrieval, then ranking, as separate stages", "url": "https://eugeneyan.com/writing/system-design-for-discovery/", "m": 12}], "aieng": [], "sd": []},
  "wc38:2": {"read": [{"label": "Anthropic, Contextual retrieval: keywords, embeddings and a reranker together, with measured results", "url": "https://www.anthropic.com/news/contextual-retrieval", "m": 8}], "aieng": [], "sd": []},
  "wc38:3": {"read": [{"label": "Anthropic, Demystifying evals for AI agents: graders, and what a score does and does not tell you", "url": "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents", "m": 15}, {"label": "Hamel Husain, Using an LLM as a judge: validate it against human labels", "url": "https://hamel.dev/blog/posts/llm-judge/", "m": 12}], "aieng": [], "sd": []},
  "wc38:4": {"read": [{"label": "Blind: a Mercor candidate who was asked about code they did not fully understand", "url": "https://www.teamblind.com/post/mercor-swe-interview-experience-vv02w0gy", "m": 4}, {"label": "Canva Engineering, AI interview success: justify decisions and discuss tradeoffs", "url": "https://www.canva.dev/blog/engineering/ai-interview-success/", "m": 5}], "aieng": [], "sd": []},
  "wc39:0": {"read": [{"label": "Perspective AI, FDE interview questions: what customer-facing rounds grade (process over conclusion)", "url": "https://getperspective.ai/blog/forward-deployed-engineer-interview-questions-2026-prep-guide", "m": 8}, {"label": "FDE Academy: acknowledge, diagnose, own", "url": "https://fde.academy/blog/forward-deployed-engineer-interview-questions", "m": 8}], "aieng": [], "sd": [], "res": [{"kind": "video", "req": true, "label": "The Role of a Forward Deployed Software Engineer", "url": "https://www.youtube.com/watch?v=5OYy_UtINo4", "m": 4, "why": "What the job is, from the company that started it: engineering at the customer's side.", "yt": {"id": "5OYy_UtINo4", "ch": "Palantir"}}, {"kind": "video", "req": false, "label": "Forward Deployed Engineering 101", "url": "https://www.youtube.com/watch?v=KwhgfwOSToQ", "m": 18, "why": "A working FDE on how the first weeks with a customer go, and what makes them trust you.", "yt": {"id": "KwhgfwOSToQ", "ch": "AI Engineer and FDE Pod"}}, {"kind": "read", "req": true, "label": "First Round Review: Do you really need a forward deployed engineer?", "url": "https://review.firstround.com/do-you-really-need-a-forward-deployed-engineer/", "m": 8, "why": "Why companies send engineers to customers and what the role has to be designed to do."}, {"kind": "read", "req": false, "label": "Perspective AI: FDE interview questions", "url": "https://getperspective.ai/blog/forward-deployed-engineer-interview-questions-2026-prep-guide", "m": 8, "why": "What customer-facing rounds grade: process over conclusion."}]},
  "wc39:1": {"read": [{"label": "Mercor Enterprise: the four offerings and the case studies", "url": "https://mercor.com/enterprise", "m": 6}, {"label": "Mercor, introducing APEX-Agents: why agents fail on ambiguity", "url": "https://mercor.com/blog/introducing-apex-agents", "m": 8}], "aieng": [], "sd": [], "res": [{"kind": "video", "req": true, "label": "AI Product Sense Mock Interview", "url": "https://www.youtube.com/watch?v=SWlcKSuoFJA", "m": 18, "why": "A full product sense answer for an AI product: user, problem, goal, metric, risk.", "yt": {"id": "SWlcKSuoFJA", "ch": "IGotAnOffer: Product management"}}, {"kind": "video", "req": false, "label": "Colin Jarvis, Head of Forward Deployed Engineering at OpenAI: Trust. Product. Impact.", "url": "https://www.youtube.com/watch?v=cBD7_R-Cizg", "m": 41, "why": "How a lab's customer team turns a deployment into product and trust. Watch the first 20 minutes.", "yt": {"id": "cBD7_R-Cizg", "ch": "Altimeter Capital"}}, {"kind": "read", "req": true, "label": "Lenny's Newsletter: How to develop product sense (Jules Walter)", "url": "https://www.lennysnewsletter.com/p/product-sense", "m": 10, "why": "What product sense is, and how to build empathy and framing. Free monthly edition."}, {"kind": "read", "req": false, "label": "a16z: Where enterprises are actually adopting AI", "url": "https://a16z.com/where-enterprises-are-actually-adopting-ai/", "m": 8, "why": "What enterprises buy first, and why measurable workflows win."}]},
  "wc39:2": {"read": [{"label": "FDE Academy: scoping questions and a phased rollout", "url": "https://fde.academy/blog/forward-deployed-engineer-interview-questions", "m": 8}], "aieng": [], "sd": [], "res": [{"kind": "video", "req": true, "label": "Customer Discovery: What Do You Ask?", "url": "https://www.youtube.com/watch?v=OTkP2JDeGWM", "m": 7, "why": "The questions that find the real problem before anyone proposes a solution.", "yt": {"id": "OTkP2JDeGWM", "ch": "Techstars"}}, {"kind": "video", "req": false, "label": "The FDE Playbook for AI Startups with Bob McGrew", "url": "https://www.youtube.com/watch?v=Zyw-YA0k3xo", "m": 51, "why": "Scoping a first deployment and proving value fast. Watch the first 25 minutes.", "yt": {"id": "Zyw-YA0k3xo", "ch": "Y Combinator"}}, {"kind": "read", "req": true, "label": "a16z: Need for speed in AI sales", "url": "https://a16z.com/need-for-speed-in-ai-sales-ai-doesnt-just-change-what-you-sell-it-also-changes-how-you-sell-it/", "m": 8, "why": "Why pilots start on a narrow, measurable wedge and show value in weeks."}, {"kind": "read", "req": false, "label": "First Round Review: The early user research playbook (Jeanette Mellinger)", "url": "https://review.firstround.com/the-early-user-research-playbook-for-founders-jeanette-mellingers-expert-advice-for-validating-your-idea-with-high-quality-interviews/", "m": 20, "why": "Name the decision first, ask about recent behaviour, debrief after every call."}]},
  "wc39:3": {"read": [{"label": "FDE Academy: the unhappy customer, saying no, and explaining variance to a CFO", "url": "https://fde.academy/blog/forward-deployed-engineer-interview-questions", "m": 8}, {"label": "Perspective AI: a customer demands a feature that will not solve the problem", "url": "https://getperspective.ai/blog/forward-deployed-engineer-interview-questions-2026-prep-guide", "m": 6}], "aieng": [], "sd": [], "res": [{"kind": "video", "req": true, "label": "Explaining Technical Information to Non-Technical People", "url": "https://www.youtube.com/watch?v=pGK2EuLXL7A", "m": 7, "why": "Lead with the outcome, use their words, cut the detail they cannot act on.", "yt": {"id": "pGK2EuLXL7A", "ch": "Engineer Man"}}, {"kind": "video", "req": false, "label": "How to Explain Technical Things to A Non-Technical Person", "url": "https://www.youtube.com/watch?v=Q5zaQ6CC134", "m": 12, "why": "Analogies that hold up, and checking they followed.", "yt": {"id": "Q5zaQ6CC134", "ch": "Patrick McLean"}}, {"kind": "read", "req": true, "label": "HBR: How to get your customers to trust AI", "url": "https://hbr.org/2026/01/how-to-get-your-customers-to-trust-ai", "m": 8, "why": "How much to explain about an AI system: too little breeds suspicion, too much hides the point. The opening is free; the rest needs a subscription."}, {"kind": "read", "req": false, "label": "First Round Review: Do you really need a forward deployed engineer?", "url": "https://review.firstround.com/do-you-really-need-a-forward-deployed-engineer/", "m": 8, "why": "Scoping the work and choosing which customers to go deep with, which is how you say no with a reason."}]},
  "wc39:4": {"read": [{"label": "Mercor Enterprise: what the team does, to place your own work against it", "url": "https://mercor.com/enterprise", "m": 5}], "aieng": [], "sd": [], "res": [{"kind": "video", "req": true, "label": "The Mom Test: top 3 tips", "url": "https://www.youtube.com/watch?v=pk3VOO9WT8o", "m": 18, "why": "Ask about their past, not your idea. The way to get a true answer from a user.", "yt": {"id": "pk3VOO9WT8o", "ch": "Rick Kettner"}}, {"kind": "video", "req": false, "label": "The Dirty Secret of Forward Deployed Engineering", "url": "https://www.youtube.com/watch?v=Byv311hdoHE", "m": 17, "why": "What customer deployments are really like at Sierra, from the side of the people doing them.", "yt": {"id": "Byv311hdoHE", "ch": "AI Engineer"}}, {"kind": "read", "req": true, "label": "First Round Review: The early user research playbook (Jeanette Mellinger)", "url": "https://review.firstround.com/the-early-user-research-playbook-for-founders-jeanette-mellingers-expert-advice-for-validating-your-idea-with-high-quality-interviews/", "m": 20, "why": "Use it to shape your own user story: a recent, specific moment, not a claim."}, {"kind": "read", "req": false, "label": "Perspective AI: FDE interview questions", "url": "https://getperspective.ai/blog/forward-deployed-engineer-interview-questions-2026-prep-guide", "m": 6, "why": "A customer demands a feature that will not solve the problem."}]},
  "wc39:5": {"read": [{"label": "Babel Group: meeting tips for non-native English speakers", "url": "https://www.babelgroup.co.uk/about/babel-blog/5-tips-to-help-non-native-english-speakers-in-work-meetings/", "m": 4}, {"label": "Gong: before your next discovery call (agenda, questions, listening)", "url": "https://www.gong.io/blog/discovery-call/", "m": 6}], "aieng": [], "sd": [], "res": [{"kind": "video", "req": true, "label": "How I Learned To Speak Clearly (English is my 3rd Language!)", "url": "https://www.youtube.com/watch?v=BAJMNQXzrgg", "m": 10, "why": "Pace, pauses and stressing the key word: clear without changing your accent.", "yt": {"id": "BAJMNQXzrgg", "ch": "Vinh Giang"}}, {"kind": "video", "req": false, "label": "40 English Phrases You Need for Online Meetings", "url": "https://www.youtube.com/watch?v=PLhAzAymMsY", "m": 6, "why": "Ready lines for signposting, checking understanding, asking someone to repeat and buying time.", "yt": {"id": "PLhAzAymMsY", "ch": "Maria Sheeran"}}, {"kind": "read", "req": true, "label": "Babel Group: effective meeting tips for non-native English speakers", "url": "https://www.babelgroup.co.uk/about/babel-blog/5-tips-to-help-non-native-english-speakers-in-work-meetings/", "m": 4, "why": "Prepare your phrases, speak early, interrupt politely, give the background before bad news."}, {"kind": "read", "req": false, "label": "Gong: things to consider before your next discovery call", "url": "https://www.gong.io/blog/discovery-call/", "m": 6, "why": "An agenda, a dozen questions spread through the call, and the customer talking more than you. A vendor blog."}]}
};
/*SD_TECH*/
var SD_TECH = {"indexing": "Indexing and query tuning", "denormalize": "Denormalization and materialized views", "replicas": "Read replicas", "cache-aside": "Cache-aside (Redis)", "cdn": "CDN and edge caching", "invalidation": "Cache invalidation", "hot-keys": "Hot-key handling", "sharding": "Horizontal sharding", "vertical-partitioning": "Vertical partitioning", "consistent-hashing": "Consistent hashing", "hot-partition": "Hot-partition fixes (salting)", "write-optimized": "Write-optimized stores", "batching": "Batching and write-behind", "queue-buffer": "Queue buffering", "load-shedding": "Load shedding and backpressure", "polling": "Polling and long polling", "sse": "Server-sent events (SSE)", "websockets": "WebSockets", "pubsub": "Pub/sub fan-out", "stateful-routing": "Stateful servers with consistent hashing", "resumable": "Resumable streams", "fanout-mode": "Fan-out on write, on read, or hybrid", "atomic": "Atomic conditional update", "pessimistic": "Pessimistic locking", "optimistic": "Optimistic concurrency", "distributed-lock": "Distributed locks and leases with TTL", "reservation": "Reservation (hold, then confirm)", "single-writer": "Single writer per key", "claim-skip-locked": "Queue claiming with SKIP LOCKED", "cross-service": "Two-phase commit versus sagas", "orchestration": "Orchestration versus choreography", "saga": "Sagas with compensation", "workflow-engine": "Durable workflow engine", "state-machine": "Explicit state machine", "outbox": "Transactional outbox", "idempotency": "Idempotency keys", "async-job": "Async job (202 and a job id)", "worker-pool": "Queue plus worker pool", "retries-dlq": "Retries with backoff and a dead-letter queue", "leases": "Leases, heartbeats, visibility timeouts", "checkpointing": "Checkpointing", "priority-cancel": "Priority queues and cancellation", "presigned": "Presigned URLs", "multipart": "Multipart and resumable uploads", "metadata-split": "Metadata in the database, bytes in object storage", "storage-events": "Storage event notifications", "cdn-signed": "CDN with signed, expiring URLs", "hashing": "Content hashing", "scan": "Scan everything", "geohash": "Geohash", "quadtree": "Quadtree", "cells": "S2 or H3 cells", "builtin": "Built-in geo indexes", "replication-failover": "Replication and failover", "timeouts-retries": "Timeouts, retries, backoff, jitter", "circuit-breaker": "Circuit breaker", "bulkhead": "Bulkheads", "degradation": "Graceful degradation", "rate-limiting": "Rate limiting", "flags": "Feature flags and kill switches", "monitoring": "Monitoring and completeness checks", "multi-region": "Multi-region and backups", "per-feature": "Strong versus eventual, per feature", "read-your-writes": "Read-your-writes", "quorum": "Quorum reads and writes", "cdc": "Change data capture (CDC)", "event-sourcing": "Event sourcing and append-only ledgers", "exactly-once": "Exactly-once effects", "inverted": "Inverted index (Elasticsearch)", "pg-fts": "Postgres full-text search", "vector": "Vector index", "hybrid-rerank": "Hybrid retrieval and reranking", "topk": "Top-K and approximate counting", "streaming": "Token streaming", "prompt-cache": "Prompt caching", "routing": "Model routing and tiering", "early-exit": "Deterministic early exits", "context-budget": "Context budgeting", "batch-parallel": "Batch APIs and parallel calls", "response-cache": "Response and semantic caching", "rag": "Retrieval-augmented generation", "citations": "Enforced citations and verification", "structured": "Structured outputs", "refusal": "Explicit refusal paths", "eval-gate": "Eval suites as release gates", "shadow-online": "Shadow mode and online signals", "policy-gate": "Deterministic policy gate", "effect-classes": "Tool effect classes", "hitl-undo": "Human confirmation and undo windows", "least-privilege": "Least privilege and sandboxing", "injection": "Prompt-injection defenses", "budgets": "Budget caps and loop detection", "transcript-checkpoint": "Transcript checkpoint every turn", "stateless-loop": "Stateless loop, stateful environment", "env-snapshots": "Environment snapshots", "worker-leases": "Leases for ownership", "unknown-results": "Idempotent tools and unknown results", "resumable-events": "Resumable event streams"};

/* w5d: low-level design foundations. The material lives on the Amazon page's LLD tab and the coding page; links only. */
Object.assign(READING, {
  "w5d:0": {"res": [{"kind": "read", "req": true, "label": "Amazon page, LLD: The 45-minute shape", "url": "interviews/amazon.html#/lld/lld-round-shape", "m": 10, "why": "This session's material, on your own page."}, {"kind": "video", "req": true, "label": "High Level Design vs Low Level Design", "url": "https://www.youtube.com/watch?v=H703ErIrby8", "m": 13, "yt": {"id": "H703ErIrby8", "ch": "sudoCODE"}, "why": "The two zoom levels side by side: what each one designs and what it outputs."}, {"kind": "video", "req": false, "label": "How I Mastered Low Level Design Interviews", "url": "https://www.youtube.com/watch?v=OhCp6ppX6bg", "m": 9, "yt": {"id": "OhCp6ppX6bg", "ch": "Ashish Pratap Singh"}, "why": "How someone prepared for the round, and what to learn in what order."}, {"kind": "read", "req": true, "label": "Hello Interview: Low Level Design in a Hurry", "url": "https://www.hellointerview.com/learn/low-level-design/in-a-hurry/introduction", "m": 10, "why": "What the round is, what interviewers score, and how it differs from system design."}], "read": [{"label": "Amazon page, LLD: The 45-minute shape", "url": "interviews/amazon.html#/lld/lld-round-shape", "m": 10}], "figs": ["lldRound"]},
  "w5d:1": {"res": [{"kind": "read", "req": true, "label": "Amazon page, LLD: Eliciting requirements when none are given", "url": "interviews/amazon.html#/lld/lld-round-elicit", "m": 10, "why": "This session's material, on your own page."}, {"kind": "video", "req": true, "label": "10 LLD Interview Tips you should follow", "url": "https://www.youtube.com/watch?v=paNwoBzpYto", "m": 14, "yt": {"id": "paNwoBzpYto", "ch": "Keerti Purswani"}, "why": "Asking requirements first, narrating, and the habits that score in the round."}, {"kind": "video", "req": false, "label": "Low-Level Design Interview: Design Amazon Locker", "url": "https://www.youtube.com/watch?v=s6nGkoGJhXk", "m": 51, "yt": {"id": "s6nGkoGJhXk", "ch": "Hello Interview"}, "why": "A full mock round on an Amazon prompt, starting from the requirements a staff engineer asks for."}, {"kind": "read", "req": true, "label": "Hello Interview: the delivery framework", "url": "https://www.hellointerview.com/learn/low-level-design/in-a-hurry/delivery", "m": 12, "why": "Requirements in about five minutes, then the object model, the class APIs and the core logic."}], "read": [{"label": "Amazon page, LLD: Eliciting requirements when none are given", "url": "interviews/amazon.html#/lld/lld-round-elicit", "m": 10}]},
  "w5d:2": {"res": [{"kind": "read", "req": true, "label": "Amazon page, LLD: Python OOP you need on the board", "url": "interviews/amazon.html#/lld/lld-round-python", "m": 15, "why": "This session's material, on your own page."}, {"kind": "read", "req": true, "label": "Coding page: Techniques, object-oriented design", "url": "CODING.html#ood", "m": 10, "why": "This session's material, on your own page."}, {"kind": "video", "req": true, "label": "The Flaws of Inheritance", "url": "https://www.youtube.com/watch?v=hxGOiiR9ZKg", "m": 11, "yt": {"id": "hxGOiiR9ZKg", "ch": "CodeAesthetic"}, "why": "Why composition is the default and where inheritance ties a child to its parent."}, {"kind": "video", "req": false, "label": "Protocols vs ABCs in Python: when to use which", "url": "https://www.youtube.com/watch?v=dryNwWvSd4M", "m": 16, "yt": {"id": "dryNwWvSd4M", "ch": "ArjanCodes"}, "why": "Abstract base classes against Protocols, with the trade-off for each."}, {"kind": "read", "req": true, "label": "Hello Interview: OOP concepts", "url": "https://www.hellointerview.com/learn/low-level-design/in-a-hurry/oop-concepts", "m": 15, "why": "Encapsulation, abstraction, polymorphism and composition as the round uses them."}, {"kind": "read", "req": false, "label": "Python docs: abc, abstract base classes", "url": "https://docs.python.org/3/library/abc.html", "m": 5, "why": "The exact API: ABC, @abstractmethod, and what happens when a child skips one."}], "read": [{"label": "Amazon page, LLD: Python OOP you need on the board", "url": "interviews/amazon.html#/lld/lld-round-python", "m": 15}, {"label": "Coding page: Techniques, object-oriented design", "url": "CODING.html#ood", "m": 10}]},
  "w5d:3": {"res": [{"kind": "read", "req": true, "label": "Amazon page, LLD: SOLID, one line each", "url": "interviews/amazon.html#/lld/lld-round-solid", "m": 8, "why": "This session's material, on your own page."}, {"kind": "read", "req": true, "label": "Amazon page, LLD: The patterns that actually come up", "url": "interviews/amazon.html#/lld/lld-round-patterns", "m": 10, "why": "This session's material, on your own page."}, {"kind": "read", "req": true, "label": "Amazon page, LLD: How to talk", "url": "interviews/amazon.html#/lld/lld-round-talk", "m": 5, "why": "This session's material, on your own page."}, {"kind": "video", "req": true, "label": "Uncle Bob's SOLID Principles Made Easy, in Python", "url": "https://www.youtube.com/watch?v=pTB30aXS77U", "m": 20, "yt": {"id": "pTB30aXS77U", "ch": "ArjanCodes"}, "why": "All five principles refactored one by one on a small Python example."}, {"kind": "video", "req": false, "label": "The State Pattern in Python (Real Examples)", "url": "https://www.youtube.com/watch?v=5OzLrbk82zY", "m": 20, "yt": {"id": "5OzLrbk82zY", "ch": "ArjanCodes"}, "why": "The State pattern built in Python: the one this step uses for the order's status."}, {"kind": "read", "req": true, "label": "Hello Interview: design principles", "url": "https://www.hellointerview.com/learn/low-level-design/in-a-hurry/design-principles", "m": 15, "why": "SOLID and the other principles interviewers listen for, each with its cost."}, {"kind": "read", "req": false, "label": "Refactoring Guru: State", "url": "https://refactoring.guru/design-patterns/state", "m": 10, "why": "The State pattern with a diagram, when to use it and when it is too much."}], "read": [{"label": "Amazon page, LLD: SOLID, one line each", "url": "interviews/amazon.html#/lld/lld-round-solid", "m": 8}, {"label": "Amazon page, LLD: The patterns that actually come up", "url": "interviews/amazon.html#/lld/lld-round-patterns", "m": 10}, {"label": "Amazon page, LLD: How to talk", "url": "interviews/amazon.html#/lld/lld-round-talk", "m": 5}], "figs": ["lldParking"]},
  "w4d:0": {"figs": ["replication"], "read": [{"book": "DDIA, 2e: ch. 6 Replication, in one pass: Leaders and Followers, then Problems with Replication Lag, then the multi-leader and leaderless parts", "m": 20}, {"label": "Baseline: Leader-follower replication, the short explainer", "url": "BASELINE.html#/distributed/replication-leader", "m": 5}], "aieng": [], "sd": [{"p": "reliability", "t": "replication-failover", "why": "The technique this chapter explains: followers, promotion, and the writes a failover can lose."}, {"p": "consistency", "t": "read-your-writes", "why": "The lag section ends here: the guarantee a lagging follower quietly breaks."}], "res": [{"kind": "keep", "src": "book", "req": true, "label": "DDIA, 2e: ch. 6 Replication, in one pass", "book": "DDIA, 2e: ch. 6 Replication, in one pass: Leaders and Followers, then Problems with Replication Lag, then the multi-leader and leaderless parts", "m": 20, "why": "Single-leader, multi-leader and leaderless, with the lag problems each one has."}, {"kind": "video", "req": true, "label": "Database Replication Explained (in 5 Minutes)", "url": "https://www.youtube.com/watch?v=bI8Ry6GhMSE", "m": 6, "yt": {"id": "bI8Ry6GhMSE", "ch": "Aced (formerly Exponent)"}, "why": "The three models and sync against async in six minutes, before the chapter."}, {"kind": "video", "req": false, "label": "Distributed Systems 5.1: Replication", "url": "https://www.youtube.com/watch?v=mBUCF1WGI_I", "m": 26, "yt": {"id": "mBUCF1WGI_I", "ch": "Martin Kleppmann"}, "why": "The chapter's author on replication, state machines and why copies disagree."}, {"kind": "read", "req": false, "label": "PostgreSQL docs: log-shipping standby servers", "url": "https://www.postgresql.org/docs/current/warm-standby.html", "m": 10, "why": "A real leader and follower: streaming replication, asynchronous by default, synchronous per setting."}]},
  "w4d:1": {"read": [{"book": "DDIA, 2e: ch. 6 Replication, the leaderless part: quorums for reading and writing, read repair and anti-entropy", "m": 10}, {"label": "Werner Vogels, Eventually Consistent - Revisited: the N, W, R configuration", "url": "https://www.allthingsdistributed.com/2008/12/eventually_consistent.html", "m": 12}, {"label": "Baseline: Leaderless replication and quorums, the short explainer", "url": "BASELINE.html#/distributed/leaderless-quorums", "m": 5}], "aieng": [], "sd": [{"p": "consistency", "t": "quorum", "why": "The technique itself: W + R > N, and the settings that favour reads or writes."}, {"p": "consistency", "t": "read-your-writes", "why": "What a quorum can give a reader without a leader."}], "res": [{"kind": "keep", "src": "book", "req": true, "label": "DDIA, 2e: ch. 6 Replication, the leaderless part", "book": "DDIA, 2e: ch. 6 Replication, the leaderless part: quorums for reading and writing, read repair and anti-entropy", "m": 10, "why": "Quorums, read repair and the cases where a quorum read is still stale."}, {"kind": "video", "req": true, "label": "Distributed Systems 5.2: Quorums", "url": "https://www.youtube.com/watch?v=uNxl3BFcKSA", "m": 10, "yt": {"id": "uNxl3BFcKSA", "ch": "Martin Kleppmann"}, "why": "Why W + R > N makes read and write sets overlap, with the failure cases."}, {"kind": "video", "req": false, "label": "Quorums - Leaderless Replication Continued", "url": "https://www.youtube.com/watch?v=DAONthD50g0", "m": 11, "yt": {"id": "DAONthD50g0", "ch": "Jordan has no life"}, "why": "A second walk through quorums and the settings that trade read cost for write cost."}, {"kind": "read", "req": true, "label": "Vogels: Eventually Consistent - Revisited", "url": "https://www.allthingsdistributed.com/2008/12/eventually_consistent.html", "m": 12, "why": "The N, W, R settings, read-your-writes and session consistency, from the engineer behind Dynamo."}, {"kind": "read", "req": false, "label": "Vogels: Amazon's Dynamo", "url": "https://www.allthingsdistributed.com/2007/10/amazons_dynamo.html", "m": 10, "why": "The post that introduces the Dynamo paper, a quorum store tuned per service."}]},
  "w4d:2": {"read": [{"book": "DDIA, 2e: ch. 10 Consistency and Consensus: linearizability, the CAP framing, and consensus in outline", "m": 15}, {"label": "Kleppmann, Please stop calling databases CP or AP", "url": "https://martin.kleppmann.com/2015/05/11/please-stop-calling-databases-cp-or-ap.html", "m": 10}, {"label": "Jepsen: linearizability", "url": "https://jepsen.io/consistency/models/linearizable", "m": 5}, {"label": "Baseline: Consistency models, CAP and PACELC, Consensus and Raft", "url": "BASELINE.html#/distributed/consistency-models", "m": 10}], "aieng": [], "sd": [{"p": "consistency", "t": "per-feature", "why": "The CAP choice made one feature at a time: strong for booking, eventual for search."}, {"p": "consistency", "t": "quorum", "why": "A quorum is not linearizable by itself; this step shows why."}], "res": [{"kind": "keep", "src": "book", "req": true, "label": "DDIA, 2e: ch. 10 Consistency and Consensus", "book": "DDIA, 2e: ch. 10 Consistency and Consensus: linearizability, the CAP framing, and consensus in outline", "m": 15, "why": "Linearizability, what it costs under a partition, and what consensus does."}, {"kind": "video", "req": true, "label": "CAP Theorem in System Design Interviews", "url": "https://www.youtube.com/watch?v=VdrEq0cODu4", "m": 14, "yt": {"id": "VdrEq0cODu4", "ch": "Hello Interview"}, "why": "The CAP choice as interviewers use it: consistency or availability when a partition hits, per feature."}, {"kind": "video", "req": false, "label": "Distributed Systems 7.2: Linearizability", "url": "https://www.youtube.com/watch?v=noUNH3jDLC0", "m": 19, "yt": {"id": "noUNH3jDLC0", "ch": "Martin Kleppmann"}, "why": "Linearizability with timelines you can check by eye, and why a stale read breaks it."}, {"kind": "read", "req": true, "label": "Kleppmann: Please stop calling databases CP or AP", "url": "https://martin.kleppmann.com/2015/05/11/please-stop-calling-databases-cp-or-ap.html", "m": 10, "why": "What CAP's terms really mean, and why single-leader and Dynamo-style stores fit neither label."}, {"kind": "read", "req": false, "label": "Raft consensus algorithm: the official site", "url": "https://raft.github.io/", "m": 10, "why": "What Raft is, a majority needed to progress, and RaftScope to watch a leader election."}]},
  "w4d:3": {"read": [{"label": "Hello Interview: CAP theorem for system design interviews, choosing per feature", "url": "https://www.hellointerview.com/learn/system-design/deep-dives/cap-theorem", "m": 8}, {"label": "PostgreSQL docs: synchronous replication, set per transaction", "url": "https://www.postgresql.org/docs/current/warm-standby.html", "m": 8}], "aieng": [], "sd": [{"p": "reliability", "t": "replication-failover", "why": "Follower count, the promotion rule and what a failover loses: the design's failure story."}, {"p": "consistency", "t": "per-feature", "why": "Each read in the design gets its own freshness answer."}, {"p": "multi-step", "t": "idempotency", "why": "Why a re-run of a missing replay after a failover is harmless."}], "res": [{"kind": "read", "req": true, "label": "Hello Interview: CAP theorem for system design interviews", "url": "https://www.hellointerview.com/learn/system-design/deep-dives/cap-theorem", "m": 8, "why": "Choosing consistency or availability per feature, and how to raise it early in an interview."}, {"kind": "read", "req": false, "label": "PostgreSQL docs: log-shipping standby servers", "url": "https://www.postgresql.org/docs/current/warm-standby.html", "m": 10, "why": "synchronous_commit can be set per transaction: rare important records synchronous, bulk rows asynchronous."}]},
  "w4d:4": {"figs": ["replication"], "read": [{"book": "DDIA, 2e: ch. 6 Replication → Problems with Replication Lag", "m": 10}, {"label": "Vogels: Eventually Consistent - Revisited, the session guarantees", "url": "https://www.allthingsdistributed.com/2008/12/eventually_consistent.html", "m": 8}], "aieng": [], "sd": [{"p": "consistency", "t": "read-your-writes", "why": "The standard fix for a user who writes and then reads an old value."}, {"p": "consistency", "t": "per-feature", "why": "The closing answer: consistency chosen per read, with its cost named."}], "res": [{"kind": "video", "req": true, "label": "Replication Lag Explained: Causes, Stale Reads and Fixes", "url": "https://www.youtube.com/watch?v=LdH-AJ6Rm1A", "m": 13, "yt": {"id": "LdH-AJ6Rm1A", "ch": "Techdose Engineering"}, "why": "The stale reload, the backward read, and the fixes for each."}, {"kind": "video", "req": false, "label": "Database Replication Explained (in 5 Minutes)", "url": "https://www.youtube.com/watch?v=bI8Ry6GhMSE", "m": 6, "yt": {"id": "bI8Ry6GhMSE", "ch": "Aced (formerly Exponent)"}, "why": "A quick pass over the models, to say the session aloud from."}, {"kind": "read", "req": false, "label": "Vogels: Eventually Consistent - Revisited", "url": "https://www.allthingsdistributed.com/2008/12/eventually_consistent.html", "m": 8, "why": "Read-your-writes, monotonic reads and session consistency, named as the guarantees to promise."}]},
  "w4e:0": {"read": [{"book": "DDIA, 2e: ch. 8 Transactions → Weak Isolation Levels; Serializability", "m": 20}], "aieng": [], "sd": [{"p": "contention", "t": "optimistic", "why": "Detect a conflict at commit and retry: the idea behind snapshot isolation and serializable snapshot isolation."}, {"p": "contention", "t": "pessimistic", "why": "Lock the rows first: the idea behind two-phase locking, and the fix for a rule that spans rows."}], "res": [{"kind": "video", "req": true, "label": "ACID Properties in Databases With Examples", "url": "https://www.youtube.com/watch?v=GAe5oB742dw", "m": 5, "yt": {"id": "GAe5oB742dw", "ch": "ByteByteGo"}, "why": "The four ACID letters on one example, before the chapter's detail on isolation."}, {"kind": "keep", "src": "book", "req": true, "label": "DDIA, 2e: ch. 8 Transactions → Weak Isolation Levels; Serializability", "book": "DDIA, 2e: ch. 8 Transactions → Weak Isolation Levels; Serializability", "m": 20, "why": "The anomalies and the three ways to get serializability, from the source."}, {"kind": "video", "req": false, "label": "Transactions: myths, surprises and opportunities", "url": "https://www.youtube.com/watch?v=5ZjhNTM8XU8", "m": 42, "yt": {"id": "5ZjhNTM8XU8", "ch": "Strange Loop Conference"}, "why": "Kleppmann on what the isolation levels really guarantee. Long: watch it after the milestone, not inside it."}]},
  "w4e:1": {"read": [{"label": "PostgreSQL docs, 13.2 Transaction Isolation: read committed, repeatable read, serializable", "url": "https://www.postgresql.org/docs/current/transaction-iso.html", "m": 12}], "aieng": [], "sd": [{"p": "contention", "t": "optimistic", "why": "The fix for a lost update when a retry is cheap: check a version, and redo on a conflict."}, {"p": "contention", "t": "atomic", "why": "An atomic conditional update is the first fix for a lost update, before any lock."}], "res": [{"kind": "video", "req": true, "label": "Snapshot Isolation", "url": "https://www.youtube.com/watch?v=Tgpa9TrxsfU", "m": 8, "yt": {"id": "Tgpa9TrxsfU", "ch": "Jordan has no life"}, "why": "Versions of each row, one snapshot per transaction, and what that stops."}, {"kind": "video", "req": false, "label": "Write Skew and Phantom Writes", "url": "https://www.youtube.com/watch?v=eym48yrObhY", "m": 7, "yt": {"id": "eym48yrObhY", "ch": "Jordan has no life"}, "why": "The anomaly snapshot isolation still allows, with the on-call example."}, {"kind": "read", "req": true, "label": "PostgreSQL docs: Transaction Isolation", "url": "https://www.postgresql.org/docs/current/transaction-iso.html", "m": 12, "why": "Which anomalies read committed and repeatable read allow in a real database, and the retry rule on a serialization failure."}]},
  "w4e:2": {"read": [{"book": "DDIA, 2e: ch. 4 Storage and Retrieval → Storage and Indexing for OLTP; ch. 3 Data Models → Relational Model Versus Document Model", "m": 15}, {"label": "PostgreSQL docs, 11.3 Multicolumn Indexes", "url": "https://www.postgresql.org/docs/current/indexes-multicolumn.html", "m": 5}], "aieng": [], "sd": [{"p": "scaling-reads", "t": "indexing", "why": "Choosing an index from the query, with the write cost named."}, {"p": "scaling-writes", "t": "write-optimized", "why": "The LSM-tree answer when writes dominate."}], "figs": ["storage"], "res": [{"kind": "video", "req": true, "label": "How Databases Actually Store Your Data (B-Trees vs LSM Trees Explained)", "url": "https://www.youtube.com/watch?v=Q9xD4J3tezw", "m": 12, "yt": {"id": "Q9xD4J3tezw", "ch": "ByteMonk"}, "why": "The two structures side by side, and how to choose between them for a workload."}, {"kind": "video", "req": false, "label": "Are Multi-Column Indexes a good idea?", "url": "https://www.youtube.com/watch?v=fW-y-r7CgNI", "m": 12, "yt": {"id": "fW-y-r7CgNI", "ch": "Supabase"}, "why": "Column order in a composite index, on a real query."}, {"kind": "keep", "src": "book", "req": true, "label": "DDIA, 2e: ch. 4 Storage and Retrieval → Storage and Indexing for OLTP", "book": "DDIA, 2e: ch. 4 Storage and Retrieval → Storage and Indexing for OLTP", "m": 10, "why": "The secondary and multi-column index passages, after the comparison you read in week 3."}, {"kind": "read", "req": true, "label": "PostgreSQL docs: Multicolumn Indexes", "url": "https://www.postgresql.org/docs/current/indexes-multicolumn.html", "m": 5, "why": "Why the leading column decides which queries can use a composite index."}, {"kind": "read", "req": false, "label": "Use The Index, Luke: Concatenated Indexes", "url": "https://use-the-index-luke.com/sql/where-clause/the-equals-operator/concatenated-keys", "m": 5, "why": "Column order as the main decision when defining a multi-column index."}]},
  "w4e:3": {"read": [{"label": "PostgreSQL docs, INSERT: the ON CONFLICT clause (atomic upsert)", "url": "https://www.postgresql.org/docs/current/sql-insert.html", "m": 8}], "aieng": [], "sd": [{"p": "contention", "t": "claim-skip-locked", "why": "The claim query this step uses so two workers never take the same replay."}, {"p": "multi-step", "t": "idempotency", "why": "The retry write: a replay keyed on its scenario overwrites itself instead of duplicating."}], "figs": ["skipLocked", "idempotencyKey"], "res": [{"kind": "read", "req": true, "label": "PostgreSQL docs: INSERT, the ON CONFLICT clause", "url": "https://www.postgresql.org/docs/current/sql-insert.html", "m": 8, "why": "The atomic upsert under concurrency, with the caveats the page lists."}, {"kind": "read", "req": false, "label": "PostgreSQL docs: Explicit Locking, row-level locks", "url": "https://www.postgresql.org/docs/current/explicit-locking.html", "m": 8, "why": "FOR UPDATE and the other row-lock modes, and how deadlocks arise."}, {"kind": "read", "req": false, "label": "PostgreSQL docs: Index-Only Scans and Covering Indexes", "url": "https://www.postgresql.org/docs/current/indexes-index-only-scans.html", "m": 5, "why": "Answering a query from the index alone, and when the table must still be visited."}]},
  "w4e:4": {"read": [{"label": "PostgreSQL docs, 11.9 Index-Only Scans and Covering Indexes", "url": "https://www.postgresql.org/docs/current/indexes-index-only-scans.html", "m": 5}], "aieng": [], "sd": [{"p": "scaling-reads", "t": "indexing", "why": "The order for a slow query: read the plan, choose the index from the access pattern, price the write."}, {"p": "contention", "t": "pessimistic", "why": "The row lock that fixes the cap's write skew."}], "res": [{"kind": "read", "req": true, "label": "PostgreSQL docs: Index-Only Scans and Covering Indexes", "url": "https://www.postgresql.org/docs/current/indexes-index-only-scans.html", "m": 5, "why": "What a covering index buys the dashboard query, and the visibility-map caveat."}, {"kind": "video", "req": false, "label": "Serializable Snapshot Isolation", "url": "https://www.youtube.com/watch?v=4TAKYRzm_dA", "m": 9, "yt": {"id": "4TAKYRzm_dA", "ch": "Jordan has no life"}, "why": "How serializable can be reached without locking everything."}]},
  "w5e:0": {"read": [{"book": "DDIA, 2e: ch. 5 Encoding → Dataflow Through Services: REST and RPC", "m": 20}], "aieng": [], "sd": [{"p": "multi-step", "t": "idempotency", "why": "A retried POST is only safe with an idempotency key, whichever protocol carries the call."}], "figs": ["idempotencyKey"], "res": [{"kind": "video", "req": true, "label": "What is RPC? gRPC Introduction", "url": "https://www.youtube.com/watch?v=gnchfOojMk4", "m": 7, "yt": {"id": "gnchfOojMk4", "ch": "ByteByteGo"}, "why": "What a remote procedure call is, how gRPC generates the stubs, and where it differs from REST."}, {"kind": "video", "req": false, "label": "gRPC vs REST: Why Isn't Everyone Using gRPC?", "url": "https://www.youtube.com/watch?v=WpXs7e7kEoI", "m": 20, "yt": {"id": "WpXs7e7kEoI", "ch": "ArjanCodes"}, "why": "The costs of gRPC set against REST: tooling, browsers, debugging, and when each wins."}, {"kind": "keep", "src": "book", "req": true, "label": "DDIA, 2e: ch. 5 Encoding → Dataflow Through Services: REST and RPC", "book": "DDIA, 2e: ch. 5 Encoding → Dataflow Through Services: REST and RPC", "m": 20, "why": "Why a service call is not a function call, and how REST and RPC write the contract down."}, {"kind": "read", "req": true, "label": "gRPC: introduction", "url": "https://grpc.io/docs/what-is-grpc/introduction/", "m": 8, "why": "The official picture: a .proto service definition, Protocol Buffers, and generated client and server code."}]},
  "w5e:1": {"read": [{"label": "Google SRE book, ch. 20 Load Balancing in the Datacenter: round robin, least-loaded, weighted round robin, lame duck", "url": "https://sre.google/sre-book/load-balancing-datacenter/", "m": 20}], "aieng": [], "sd": [{"p": "reliability", "t": "circuit-breaker", "why": "A balancer drops a failing backend by health check; a breaker does the same from the caller's side."}], "res": [{"kind": "video", "req": true, "label": "Top 6 Load Balancing Algorithms Every Developer Should Know", "url": "https://www.youtube.com/watch?v=dBmxNsS3BGE", "m": 6, "yt": {"id": "dBmxNsS3BGE", "ch": "ByteByteGo"}, "why": "Round robin, weighted, least connections, hashing and the rest, each with the case it suits."}, {"kind": "video", "req": false, "label": "Load balancing in Layer 4 vs Layer 7 with HAProxy examples", "url": "https://www.youtube.com/watch?v=aKMLgFVxZYk", "m": 38, "yt": {"id": "aKMLgFVxZYk", "ch": "Hussein Nasser"}, "why": "A long one: layer 4 and layer 7 balancing worked on a real proxy. Watch it if the layers still blur."}, {"kind": "read", "req": true, "label": "Google SRE book: load balancing in the datacenter", "url": "https://sre.google/sre-book/load-balancing-datacenter/", "m": 20, "why": "Why plain round robin spreads load unevenly, what weighted round robin fixes, and how a lame duck backend drains."}, {"kind": "read", "req": false, "label": "gRPC load balancing", "url": "https://grpc.io/blog/grpc-load-balancing/", "m": 8, "why": "Proxy against client-side balancing, and why layer 7 suits gRPC when load varies across connections."}]},
  "w5e:2": {"read": [{"label": "AWS: What is DNS?", "url": "https://aws.amazon.com/route53/what-is-dns/", "m": 6}, {"label": "AWS: What is a CDN?", "url": "https://aws.amazon.com/what-is/cdn/", "m": 6}], "aieng": [], "sd": [{"p": "scaling-reads", "t": "cdn", "why": "The edge cache this step introduces, as a named technique with its trade-off."}, {"p": "scaling-reads", "t": "invalidation", "why": "What changes when the cache sits at the edge: a versioned URL avoids the invalidation problem."}], "figs": ["cache"], "res": [{"kind": "video", "req": true, "label": "Everything You Need to Know About DNS: Crash Course System Design #4", "url": "https://www.youtube.com/watch?v=27r4Bzuj5NQ", "m": 6, "yt": {"id": "27r4Bzuj5NQ", "ch": "ByteByteGo"}, "why": "The resolver chain and the record types, in the order an interview answer uses them."}, {"kind": "video", "req": false, "label": "What Is A CDN? How Does It Work?", "url": "https://www.youtube.com/watch?v=RI9np1LWzqw", "m": 5, "yt": {"id": "RI9np1LWzqw", "ch": "ByteByteGo"}, "why": "Edge servers, a hit against a miss, and what a CDN is good for."}, {"kind": "read", "req": true, "label": "AWS: What is DNS?", "url": "https://aws.amazon.com/route53/what-is-dns/", "m": 6, "why": "Recursive resolver, root, TLD and authoritative name server, and where the caching happens."}, {"kind": "read", "req": true, "label": "AWS: What is a CDN?", "url": "https://aws.amazon.com/what-is/cdn/", "m": 6, "why": "Points of presence, the origin, and how the first request fills the edge for the next."}]},
  "w5e:3": {"read": [{"label": "Stripe, \"Scaling your API with rate limiters\"", "url": "https://stripe.com/blog/rate-limiters", "m": 15}, {"label": "Amazon page, LLD: the cache in layers, an injected clock", "url": "interviews/amazon.html#/lld/lld-kvstore", "m": 10}], "aieng": [], "sd": [{"p": "reliability", "t": "rate-limiting", "why": "The technique this step teaches: token bucket or sliding window per user, key or IP, at the edge."}, {"p": "scaling-writes", "t": "load-shedding", "why": "When a per-caller limit is not enough, shed low-priority work to protect the whole service."}], "res": [{"kind": "video", "req": true, "label": "Rate Limiter System Design: Token Bucket, Leaky Bucket, Scaling", "url": "https://www.youtube.com/watch?v=YXkOdWBwqaA", "m": 8, "yt": {"id": "YXkOdWBwqaA", "ch": "ByteByteGo"}, "why": "The algorithms side by side, then what changes when the limiter runs on many servers."}, {"kind": "video", "req": false, "label": "Design a Distributed Rate Limiter w/ a Ex-Meta Staff Engineer", "url": "https://www.youtube.com/watch?v=MIJFyUPG4Z4", "m": 56, "yt": {"id": "MIJFyUPG4Z4", "ch": "Hello Interview"}, "why": "A full interview answer: requirements, the algorithm, the shared counter and the failure cases."}, {"kind": "read", "req": true, "label": "Stripe: scaling your API with rate limiters", "url": "https://stripe.com/blog/rate-limiters", "m": 15, "why": "A production token bucket, plus the concurrent-request limit and the load shedders behind it."}, {"kind": "read", "req": false, "label": "Cloudflare: how we built rate limiting capable of scaling to millions of domains", "url": "https://blog.cloudflare.com/counting-things-a-lot-of-different-things/", "m": 12, "why": "The sliding window estimate from two counters, and why it beats a log of timestamps."}, {"kind": "read", "req": false, "label": "Amazon page, LLD: the cache in layers, an injected clock", "url": "interviews/amazon.html#/lld/lld-kvstore", "m": 10, "why": "The LLD version of a limiter is a class with a clock you inject: practise that habit here."}]},
  "w5e:4": {"read": [{"label": "System design primer: how to approach a system design interview question, the order to say this design in", "url": "https://github.com/donnemartin/system-design-primer#how-to-approach-a-system-design-interview-question", "m": 10}], "aieng": [], "sd": [{"p": "reliability", "t": "rate-limiting", "why": "The per-tenant admission limit and the outbound bucket in this design are both this technique."}], "figs": ["servingPath"], "res": [{"kind": "video", "req": true, "label": "How to Answer System Design Interview Questions (Complete Guide)", "url": "https://www.youtube.com/watch?v=L9TfZdODuFQ", "m": 8, "yt": {"id": "L9TfZdODuFQ", "ch": "Aced (formerly Exponent)"}, "why": "How a design is paced and spoken aloud, for the 90-second answer this step ends with."}, {"kind": "read", "req": true, "label": "System design primer: how to approach a system design interview", "url": "https://github.com/donnemartin/system-design-primer#how-to-approach-a-system-design-interview-question", "m": 10, "why": "The four-step shape of a spoken answer, and the load balancer, CDN and DNS sections to check yours against."}]},
  "w5f:0": {"read": [{"book": "DDIA, 2e: ch. 12 Stream Processing → Transmitting Event Streams", "m": 20}], "aieng": [], "sd": [{"p": "consistency", "t": "cdc", "why": "The log-as-source idea this chapter opens with, applied to keeping derived stores in sync."}, {"p": "scaling-writes", "t": "queue-buffer", "why": "A broker between bursty producers and a steady consumer: the simpler of the two models the chapter compares."}], "figs": ["queue"], "res": [{"kind": "keep", "src": "book", "req": true, "label": "DDIA, 2e: ch. 12 Stream Processing → Transmitting Event Streams", "book": "DDIA, 2e: ch. 12 Stream Processing → Transmitting Event Streams", "m": 20, "why": "Message brokers against log-based brokers, the choice this whole session rests on."}, {"kind": "video", "req": true, "label": "Kafka vs RabbitMQ", "url": "https://www.youtube.com/watch?v=1HOVtQ-_fcE", "m": 11, "yt": {"id": "1HOVtQ-_fcE", "ch": "Hello Interview"}, "why": "A broker that forgets against a log that keeps, from the interview side: when each one is the answer."}, {"kind": "video", "req": false, "label": "Turning the database inside out with Apache Samza", "url": "https://www.youtube.com/watch?v=fU9hR3kiOK0", "m": 48, "yt": {"id": "fU9hR3kiOK0", "ch": "Strange Loop Conference"}, "why": "The author of the book on why the log, not the table, can be the centre of a system. Long: optional."}, {"kind": "read", "req": true, "label": "Apache Kafka: introduction", "url": "https://kafka.apache.org/intro", "m": 10, "why": "Events, topics, partitions, retention and ordering per key, from the project itself."}, {"kind": "read", "req": false, "label": "Kleppmann: using logs to build a solid data infrastructure", "url": "https://martin.kleppmann.com/2015/05/27/logs-for-data-infrastructure.html", "m": 15, "why": "Why dual writes drift and why one shared log fixes it."}]},
  "w5f:1": {"read": [{"label": "Hello Interview, Kafka deep dive for system design interviews: terminology, how it works, retention", "url": "https://www.hellointerview.com/learn/system-design/deep-dives/kafka", "m": 20}], "aieng": [], "sd": [{"p": "scaling-writes", "t": "queue-buffer", "why": "Lag is the backpressure signal for a log: the buffer between producers and consumers, and what happens when it fills."}, {"p": "real-time", "t": "resumable", "why": "A consumer that remembers the last id it saw and resumes from there is the same idea as a committed offset."}], "figs": ["queue"], "res": [{"kind": "video", "req": true, "label": "Kafka Topics, Partitions and Offsets Explained", "url": "https://www.youtube.com/watch?v=_q1IjK5jjyU", "m": 8, "yt": {"id": "_q1IjK5jjyU", "ch": "Stephane Maarek"}, "why": "The three words the step turns on, drawn: topic, partition, offset."}, {"kind": "video", "req": false, "label": "How do Kafka Consumer Groups and Consumer Offsets work in Apache Kafka?", "url": "https://www.youtube.com/watch?v=9o5LAbPNc28", "m": 9, "yt": {"id": "9o5LAbPNc28", "ch": "Conduktor"}, "why": "How a group splits partitions and what a committed offset does after a crash."}, {"kind": "read", "req": true, "label": "Hello Interview: Kafka deep dive for system design interviews", "url": "https://www.hellointerview.com/learn/system-design/deep-dives/kafka", "m": 20, "why": "Partitions, consumer groups, retention, retries and delivery guarantees, as an interviewer expects them."}, {"kind": "read", "req": false, "label": "Apache Kafka: introduction", "url": "https://kafka.apache.org/intro", "m": 5, "why": "The main concepts and terminology section, from the project itself."}]},
  "w5f:2": {"read": [{"book": "DDIA, 2e: ch. 12 Stream Processing → Databases and Streams", "m": 15}], "aieng": [], "sd": [{"p": "consistency", "t": "cdc", "why": "The technique this step teaches, as a named pattern with a diagram."}, {"p": "consistency", "t": "event-sourcing", "why": "The other direction: the event log as the source of truth and state as a replay."}, {"p": "multi-step", "t": "outbox", "why": "The way to write the event in the same transaction as the data, so there is no dual write."}], "res": [{"kind": "keep", "src": "book", "req": true, "label": "DDIA, 2e: ch. 12 Stream Processing → Databases and Streams", "book": "DDIA, 2e: ch. 12 Stream Processing → Databases and Streams", "m": 15, "why": "Keeping systems in sync, change data capture and event sourcing in one place."}, {"kind": "video", "req": true, "label": "Change Data Capture (CDC) Explained (with examples)", "url": "https://www.youtube.com/watch?v=5KN_feUhtTM", "m": 9, "yt": {"id": "5KN_feUhtTM", "ch": "Irtiza Hafiz"}, "why": "What CDC reads, what it publishes, and the approaches it replaces."}, {"kind": "video", "req": false, "label": "What is the Event Sourcing Pattern? Designing Event-Driven Microservices", "url": "https://www.youtube.com/watch?v=wPwD9CQAGsk", "m": 6, "yt": {"id": "wPwD9CQAGsk", "ch": "Confluent, an IBM Company"}, "why": "Events as the record, state as a replay, in six minutes."}, {"kind": "read", "req": true, "label": "Martin Fowler: Event Sourcing", "url": "https://martinfowler.com/eaaDev/EventSourcing.html", "m": 15, "why": "How it works, what it costs, and when to use it."}, {"kind": "read", "req": false, "label": "Debezium architecture", "url": "https://debezium.io/documentation/reference/stable/architecture.html", "m": 5, "why": "CDC as a product: connectors that read the MySQL binlog and the PostgreSQL logical stream and publish to topics."}]},
  "w5f:3": {"read": [{"label": "microservices.io, Transactional outbox: write the event with the data, relay it after", "url": "https://microservices.io/patterns/data/transactional-outbox.html", "m": 8}], "aieng": [], "sd": [{"p": "multi-step", "t": "outbox", "why": "Each replay result and its event written together, so a crash cannot leave one without the other."}, {"p": "consistency", "t": "exactly-once", "why": "At-least-once delivery plus a keyed overwrite is the exactly-once effect the harness needs."}, {"p": "scaling-writes", "t": "queue-buffer", "why": "The log between the replay workers and the scorers, sized by consumers and watched by lag."}], "figs": ["evalHarness", "idempotencyKey"], "res": [{"kind": "video", "req": true, "label": "Idempotency - What it is and How to Implement it", "url": "https://www.youtube.com/watch?v=XAccGbtl3Z8", "m": 9, "yt": {"id": "XAccGbtl3Z8", "ch": "Alex Hyett"}, "why": "The keyed overwrite that makes the scorer safe when a batch is read twice."}, {"kind": "video", "req": false, "label": "Message Queues in System Design Interviews w/ Meta Staff Engineer", "url": "https://www.youtube.com/watch?v=1ISRd0bS714", "m": 27, "yt": {"id": "1ISRd0bS714", "ch": "Hello Interview"}, "why": "A full walk through scaling, retries and dead-letter handling around a queue in a design round. Long: optional."}, {"kind": "read", "req": true, "label": "microservices.io: transactional outbox", "url": "https://microservices.io/patterns/data/transactional-outbox.html", "m": 8, "why": "The write side: the event goes in the same transaction as the data, and a relay publishes it."}]},
  "w5f:4": {"read": [{"label": "Hello Interview, Kafka deep dive: when to use Kafka in your interview", "url": "https://www.hellointerview.com/learn/system-design/deep-dives/kafka", "m": 8}], "aieng": [], "sd": [{"p": "consistency", "t": "event-sourcing", "why": "The refuse-or-choose call at the end of the check."}, {"p": "consistency", "t": "exactly-once", "why": "Why a broker's exactly-once claim still leaves the consumer's effect to you."}], "res": [{"kind": "video", "req": true, "label": "When to Use Kafka or RabbitMQ | System Design", "url": "https://www.youtube.com/watch?v=w8xWTIFU4C8", "m": 9, "yt": {"id": "w8xWTIFU4C8", "ch": "Interview Pen"}, "why": "The queue-or-log choice as a decision, the answer this step asks you to say aloud."}, {"kind": "video", "req": false, "label": "Kafka vs. RabbitMQ - who wins and why? Systems Design Interview 0 to 1 with Ex-Google SWE", "url": "https://www.youtube.com/watch?v=_5mu7lZz5X4", "m": 12, "yt": {"id": "_5mu7lZz5X4", "ch": "Jordan has no life"}, "why": "Throughput, ordering and replay weighed against each other, with the trade-offs named."}, {"kind": "read", "req": true, "label": "Hello Interview: Kafka deep dive, when to use Kafka", "url": "https://www.hellointerview.com/learn/system-design/deep-dives/kafka", "m": 8, "why": "The cases where an interviewer expects a log, and the ones where it is too much."}]}
});
/*M2:BEGIN*/
(function (o) { for (var k in o) { READING[k] = o[k]; } })({
 "wc40:0": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "The Java Story | The Official Documentary",
    "url": "https://www.youtube.com/watch?v=ZqGSg4b_cZA",
    "m": 25,
    "why": "Watch the opening 25 minutes for the early history; skip the rest if short on time.",
    "yt": {
     "id": "ZqGSg4b_cZA",
     "ch": "CultRepo and Java"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "About the Java Technology, Oracle Java Tutorials",
    "url": "https://docs.oracle.com/javase/tutorial/getStarted/intro/definition.html",
    "m": 8,
    "why": "The whole page: javac to .class to JVM, platform = JVM + API"
   },
   {
    "kind": "read",
    "req": false,
    "label": "Java (programming language), Wikipedia",
    "url": "https://en.wikipedia.org/wiki/Java_(programming_language)",
    "m": 6,
    "why": "History section only: Oak, 1995 release, open sourcing, Oracle"
   }
  ]
 },
 "wc40:1": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "How the JVM Actually Works",
    "url": "https://www.youtube.com/watch?v=bF28LFPjFsI",
    "m": 7,
    "why": "The core idea of this step, explained visually.",
    "yt": {
     "id": "bF28LFPjFsI",
     "ch": "ByteByteGo"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "#4 How Java Works",
    "url": "https://www.youtube.com/watch?v=NHrsLjhjmi4",
    "m": 13,
    "why": "Optional depth on the same step.",
    "yt": {
     "id": "NHrsLjhjmi4",
     "ch": "Telusko"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "About the Java Technology, Oracle Java Tutorials",
    "url": "https://docs.oracle.com/javase/tutorial/getStarted/intro/definition.html",
    "m": 5,
    "why": "The javac, .class files and JVM description"
   }
  ],
  "figIdea": "Left-to-right pipeline: Foo.java -> javac -> Foo.class (bytecode) -> class loader + verifier -> interpreter and JIT -> machine code, with a Python strip underneath: foo.py -> .pyc -> interpreter loop."
 },
 "wc40:2": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Just In Time (JIT) Compilers - Computerphile",
    "url": "https://www.youtube.com/watch?v=d7KHAVaX_Rs",
    "m": 11,
    "why": "The core idea of this step, explained visually.",
    "yt": {
     "id": "d7KHAVaX_Rs",
     "ch": "Computerphile"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Just-In-Time Compilation for Java Performance: Recent and Ongoing Improvements",
    "url": "https://www.youtube.com/watch?v=h45cGYc6xP8",
    "m": 15,
    "why": "Watch the opening 15 minutes; the rest is deeper detail.",
    "yt": {
     "id": "h45cGYc6xP8",
     "ch": "Java"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Java Virtual Machine Technology Overview, Oracle JDK 21 documentation",
    "url": "https://docs.oracle.com/en/java/javase/21/vm/java-virtual-machine-technology-overview.html",
    "m": 6,
    "why": "HotSpot adaptive compiler: interpreter, hot spots, inlining (it does not name C1/C2; that detail comes from the video)"
   }
  ],
  "figIdea": "A latency-over-time curve after process start: high while interpreting, drops at C1, drops again at C2, then flat; label the three phases."
 },
 "wc40:3": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "How the Garbage Collector Works in Java, Python, and Go!",
    "url": "https://www.youtube.com/watch?v=3Kqal7QaCCM",
    "m": 6,
    "why": "The core idea of this step, explained visually.",
    "yt": {
     "id": "3Kqal7QaCCM",
     "ch": "ByteByteGo"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Garbage Collection (Mark & Sweep) - Computerphile",
    "url": "https://www.youtube.com/watch?v=c32zXYAK7CI",
    "m": 15,
    "why": "Optional depth on the same step.",
    "yt": {
     "id": "c32zXYAK7CI",
     "ch": "Computerphile"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Introduction to Garbage Collection Tuning, Oracle JDK 21 documentation",
    "url": "https://docs.oracle.com/en/java/javase/21/gctuning/introduction-garbage-collection-tuning.html",
    "m": 10,
    "why": "What is GC, generational collection, the throughput cost, default collector"
   }
  ],
  "figIdea": "Heap split into young (eden, two survivor spaces) and old; arrows for allocation, minor GC copy, promotion; a timeline strip showing a stop-the-world gap in request handling."
 },
 "wc40:4": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Who's More Functional: Kotlin, Groovy, Scala, or Java?",
    "url": "https://www.youtube.com/watch?v=s4zasprvfVE",
    "m": 20,
    "why": "Skim the first 20 minutes.",
    "yt": {
     "id": "s4zasprvfVE",
     "ch": "Oracle Learning"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "5 JVM languages in 50 minutes",
    "url": "https://www.youtube.com/watch?v=7WYWiII2hNo",
    "m": 15,
    "why": "Optional depth on the same step.",
    "yt": {
     "id": "7WYWiII2hNo",
     "ch": "Devoxx"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Comparison to Java, Kotlin official documentation",
    "url": "https://kotlinlang.org/docs/comparison-to-java.html",
    "m": 8,
    "why": "What Kotlin fixes and what it lacks versus Java"
   },
   {
    "kind": "read",
    "req": false,
    "label": "Amazon Corretto, AWS",
    "url": "https://aws.amazon.com/corretto/",
    "m": 3,
    "why": "Production use statement"
   }
  ],
  "figIdea": "One bytecode box in the middle with source languages on the left (Java, Kotlin, Scala, Groovy, Clojure) and the JVM on the right; Python shown separately with its own interpreter."
 },
 "wc40:5": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "#23 JDK JRE JVM in Java",
    "url": "https://www.youtube.com/watch?v=s7UgQ7_1KQY",
    "m": 6,
    "why": "The core idea of this step, explained visually.",
    "yt": {
     "id": "s7UgQ7_1KQY",
     "ch": "Telusko"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "#4 How Java Works",
    "url": "https://www.youtube.com/watch?v=NHrsLjhjmi4",
    "m": 13,
    "why": "Optional depth on the same step.",
    "yt": {
     "id": "NHrsLjhjmi4",
     "ch": "Telusko"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Maven in 5 Minutes, Apache Maven",
    "url": "https://maven.apache.org/guides/getting-started/maven-in-five-minutes.html",
    "m": 10,
    "why": "Directory layout, the POM, and the mvn package command"
   },
   {
    "kind": "read",
    "req": false,
    "label": "Creating and Using Packages, Oracle Java Tutorials",
    "url": "https://docs.oracle.com/javase/tutorial/java/package/packages.html",
    "m": 6,
    "why": "Primary documentation for this step."
   }
  ],
  "figIdea": "A directory tree: pom.xml, src/main/java/com/example/billing/App.java, src/test/java/..., target/app.jar, with arrows mapping package name to folders and a callout on main."
 },
 "wc41:0": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "NeetCode, Python in 8 minutes (compared to Java)",
    "url": "https://www.youtube.com/watch?v=emNkJGwcusQ",
    "m": 8,
    "why": "Whole video, a side-by-side of the syntax and typing differences",
    "yt": {
     "id": "emNkJGwcusQ",
     "ch": "NeetCode"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Coding with John, .equals() vs. == in Java - The Real Difference",
    "url": "https://www.youtube.com/watch?v=AoUVdLWLFQw",
    "m": 9,
    "why": "Reference versus value equality",
    "yt": {
     "id": "AoUVdLWLFQw",
     "ch": "Coding with John"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Oracle Java Tutorials, Primitive Data Types",
    "url": "https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html",
    "m": 10,
    "why": "The eight primitives, default values, literals"
   },
   {
    "kind": "read",
    "req": false,
    "label": "Oracle Java Tutorials, Autoboxing and Unboxing",
    "url": "https://docs.oracle.com/javase/tutorial/java/data/autoboxing.html",
    "m": 8,
    "why": "Whole page, the unboxing rules"
   }
  ],
  "figIdea": "Two-lane picture: left lane 'int x = 5' stores 5 in the stack slot; right lane 'Integer y = 5' stores an arrow from the stack slot to a heap box holding 5, with a cache band for -128..127. Show == comparing slot contents, so two arrows to different boxes differ."
 },
 "wc41:1": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "ForrestKnight, Learn Java in 15 Minutes (seriously)",
    "url": "https://www.youtube.com/watch?v=b5l5UodFzMo",
    "m": 20,
    "why": "Classes, constructors and access in one pass",
    "yt": {
     "id": "b5l5UodFzMo",
     "ch": "ForrestKnight"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Oracle Java Tutorials, Controlling Access to Members of a Class",
    "url": "https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html",
    "m": 6,
    "why": "The visibility table"
   },
   {
    "kind": "read",
    "req": false,
    "label": "Oracle Java Tutorials, Understanding Class Members",
    "url": "https://docs.oracle.com/javase/tutorial/java/javaOO/classvars.html",
    "m": 8,
    "why": "static fields, methods and constants"
   }
  ],
  "figIdea": "A class box split into 'per instance' (fields, reached by this) and 'per class' (static fields and methods), with a four-row visibility grid: private, package, protected, public against 'same class, same package, subclass elsewhere, anywhere'."
 },
 "wc41:2": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "The Code Hard Truth, Abstract Classes vs Interfaces (Java)",
    "url": "https://www.youtube.com/watch?v=2aQ9Y7bumts",
    "m": 10,
    "why": "When to choose which",
    "yt": {
     "id": "2aQ9Y7bumts",
     "ch": "The Code Hard Truth"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Oracle Java Tutorials, Interfaces",
    "url": "https://docs.oracle.com/javase/tutorial/java/IandI/createinterface.html",
    "m": 8,
    "why": "Defining and implementing, default and static methods"
   },
   {
    "kind": "read",
    "req": false,
    "label": "Oracle Java Tutorials, Abstract Methods and Classes",
    "url": "https://docs.oracle.com/javase/tutorial/java/IandI/abstract.html",
    "m": 7,
    "why": "Abstract classes compared with interfaces"
   }
  ],
  "figIdea": "Three columns for the same 'Notifier' idea: Python duck typing (any object with send), Python ABC/Protocol, and Java interface with implements arrows from EmailNotifier and SqsNotifier, with a caller depending only on the interface box."
 },
 "wc41:3": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Coding with John, Java Polymorphism Fully Explained In 7 Minutes",
    "url": "https://www.youtube.com/watch?v=jhDUxynEQRI",
    "m": 8,
    "why": "Overriding and upcasting",
    "yt": {
     "id": "jhDUxynEQRI",
     "ch": "Coding with John"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Oracle Java Tutorials, Polymorphism",
    "url": "https://docs.oracle.com/javase/tutorial/java/IandI/polymorphism.html",
    "m": 8,
    "why": "Virtual method invocation and hiding fields"
   }
  ],
  "figIdea": "Class diagram Animal -> Dog, Cat with a call box 'Animal a = new Dog(); a.speak()', one arrow showing the runtime lookup on the object's class (dynamic), and a second pane 'print(Object) vs print(String)' showing the overload chosen by declared type (static)."
 },
 "wc41:4": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Coding with John, Generics In Java - Full Simple Tutorial",
    "url": "https://www.youtube.com/watch?v=K1iu1kXkVoA",
    "m": 18,
    "why": "Generic classes, methods and bounds",
    "yt": {
     "id": "K1iu1kXkVoA",
     "ch": "Coding with John"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Coding with John, Records In Java - Full Tutorial - The Best New Java Feature You're Not Using",
    "url": "https://www.youtube.com/watch?v=gJ9DYC-jswo",
    "m": 14,
    "why": "Records versus plain classes",
    "yt": {
     "id": "gJ9DYC-jswo",
     "ch": "Coding with John"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Oracle Java Tutorials, Type Erasure",
    "url": "https://docs.oracle.com/javase/tutorial/java/generics/erasure.html",
    "m": 6,
    "why": "Erasure of generic types and methods"
   },
   {
    "kind": "read",
    "req": false,
    "label": "dev.java, Using Record to Model Immutable Data",
    "url": "https://dev.java/learn/records/",
    "m": 15,
    "why": "Compact constructors and record rules"
   }
  ],
  "figIdea": "Two timelines: source code 'List<String> names' passing through the compiler (checks and inserts cast) then bytecode 'List names' (type argument gone) at runtime, with a red cross on 'names instanceof List<String>'. Beside it, a one-line record expanding into the five members it generates."
 },
 "wc42:0": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Visual Computer Science, Java Collections Explained (with examples)",
    "url": "https://www.youtube.com/watch?v=viTHc_4XfCA",
    "m": 11,
    "why": "Watch first.",
    "yt": {
     "id": "viTHc_4XfCA",
     "ch": "Visual Computer Science"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Core Dumped, ARRAYLIST VS LINKEDLIST",
    "url": "https://www.youtube.com/watch?v=xFMXIgvlgcY",
    "m": 22,
    "why": "Optional, a second angle.",
    "yt": {
     "id": "xFMXIgvlgcY",
     "ch": "Core Dumped"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "dev.java, The Collections Framework",
    "url": "https://dev.java/learn/api/collections-and-streams/collections-framework/",
    "m": 15,
    "why": "Read the part on the interface hierarchy."
   }
  ],
  "figIdea": "Tree of the interfaces: Iterable > Collection > List, Set, Queue, with Map beside it (not a Collection), each leaf labelled with its implementation and its get/insert cost."
 },
 "wc42:1": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Code Decode, Equals and Hashcode Contract in Java",
    "url": "https://www.youtube.com/watch?v=4X5Kgi2VltI",
    "m": 14,
    "why": "Watch first.",
    "yt": {
     "id": "4X5Kgi2VltI",
     "ch": "Code Decode"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Java Techie, How HashMap Internally Works in Java With Animation",
    "url": "https://www.youtube.com/watch?v=1CJbB6SzjVw",
    "m": 10,
    "why": "Optional, a second angle.",
    "yt": {
     "id": "1CJbB6SzjVw",
     "ch": "Java Techie"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Oracle Javadoc, Object (Java SE 21): equals and hashCode contracts",
    "url": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html",
    "m": 5,
    "why": "Read the part on hashCode()."
   },
   {
    "kind": "read",
    "req": false,
    "label": "Oracle Javadoc, HashMap (Java SE 21)",
    "url": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html",
    "m": 5,
    "why": "Read the part on class description: performance, load factor."
   }
  ],
  "figIdea": "Two-step lookup: key goes through hashCode to a bucket array, then equals scans the chain; show the broken case where equal keys hash to different buckets."
 },
 "wc42:2": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Visual Computer Science, Java Streams API Explained (with examples)",
    "url": "https://www.youtube.com/watch?v=2StXP1XaU04",
    "m": 19,
    "why": "Watch first.",
    "yt": {
     "id": "2StXP1XaU04",
     "ch": "Visual Computer Science"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "dev.java, The Stream API",
    "url": "https://dev.java/learn/api/collections-and-streams/streams/",
    "m": 20,
    "why": "Read the part on series from basic concepts to collectors."
   },
   {
    "kind": "read",
    "req": false,
    "label": "Oracle Javadoc, java.util.stream package description",
    "url": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/package-summary.html",
    "m": 10,
    "why": "Read the part on Laziness, Non-interference, Side-effects."
   }
  ],
  "figIdea": "Pipeline strip: source, filter, map, terminal collect, with a note that nothing flows until the terminal box fires, next to the equivalent Python comprehension."
 },
 "wc42:3": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Coding with John, Optionals In Java - Simple Tutorial",
    "url": "https://www.youtube.com/watch?v=vKVzRbsMnTQ",
    "m": 16,
    "why": "Watch first.",
    "yt": {
     "id": "vKVzRbsMnTQ",
     "ch": "Coding with John"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Devoxx, Optional - The Mother of All Bikesheds by Stuart Marks",
    "url": "https://www.youtube.com/watch?v=Ej0sss6cq14",
    "m": 59,
    "why": "Optional, a second angle.",
    "yt": {
     "id": "Ej0sss6cq14",
     "ch": "Devoxx"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Oracle Javadoc, Optional (Java SE 21)",
    "url": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Optional.html",
    "m": 8,
    "why": "Read the part on API Note on intended use, orElseThrow."
   },
   {
    "kind": "read",
    "req": false,
    "label": "Oracle, Tired of Null Pointer Exceptions? Consider Using Java SE 8's Optional!",
    "url": "https://www.oracle.com/technical-resources/articles/java/java8-optional.html",
    "m": 10,
    "why": "Reference for this step."
   }
  ],
  "figIdea": "Two lanes: a nullable lookup chain with NullPointerException risk at each dot versus the Optional chain map, filter, orElseThrow that always arrives at either a value or a named exception."
 },
 "wc42:4": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Coding with John, Checked vs. Unchecked Exceptions in Java Tutorial",
    "url": "https://www.youtube.com/watch?v=bCPClyGsVhc",
    "m": 11,
    "why": "Watch first.",
    "yt": {
     "id": "bCPClyGsVhc",
     "ch": "Coding with John"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Telusko, #84 try with resources in Java",
    "url": "https://www.youtube.com/watch?v=hVQR0ZHFk-o",
    "m": 9,
    "why": "Optional, a second angle.",
    "yt": {
     "id": "hVQR0ZHFk-o",
     "ch": "Telusko"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Oracle Java Tutorials, The Catch or Specify Requirement",
    "url": "https://docs.oracle.com/javase/tutorial/essential/exceptions/catchOrDeclare.html",
    "m": 5,
    "why": "Reference for this step."
   },
   {
    "kind": "read",
    "req": false,
    "label": "Oracle Java Tutorials, The try-with-resources Statement",
    "url": "https://docs.oracle.com/javase/tutorial/essential/exceptions/tryResourceClose.html",
    "m": 8,
    "why": "Read the part on Suppressed exceptions."
   }
  ],
  "figIdea": "Throwable tree with the checked branch shaded, and a side-by-side of a Python with block and the try-with-resources block, both showing close order."
 },
 "wc42:5": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Coding with John, Java Unit Testing with JUnit - Tutorial",
    "url": "https://www.youtube.com/watch?v=vZm0lHciFsQ",
    "m": 22,
    "why": "Watch first.",
    "yt": {
     "id": "vZm0lHciFsQ",
     "ch": "Coding with John"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Java Brains, JUnit 5 Basics 10 - Using Assertions",
    "url": "https://www.youtube.com/watch?v=L5RA3KMLG5Y",
    "m": 8,
    "why": "Optional, a second angle.",
    "yt": {
     "id": "L5RA3KMLG5Y",
     "ch": "Java Brains"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "JUnit 5 User Guide, Test Classes and Methods",
    "url": "https://docs.junit.org/current/writing-tests/test-classes-and-methods.html",
    "m": 8,
    "why": "Reference for this step."
   },
   {
    "kind": "read",
    "req": false,
    "label": "JUnit 5 User Guide, Assertions",
    "url": "https://docs.junit.org/current/writing-tests/assertions.html",
    "m": 8,
    "why": "Read the part on assertAll, assertThrows."
   }
  ],
  "figIdea": "A short annotated test class beside its pytest equivalent, with arrows from @BeforeEach to a fixture and from assertThrows to pytest.raises."
 },
 "wc43:0": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Fundamentals of Amazon DynamoDB Single Table Design with Rick Houlihan",
    "url": "https://www.youtube.com/watch?v=KYy8X8t4MB8",
    "m": 59,
    "why": "Watch for how one access pattern list becomes the key layout.",
    "yt": {
     "id": "KYy8X8t4MB8",
     "ch": "Serverless Land"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "AWS re:Invent 2021 - DynamoDB deep dive: Advanced design patterns",
    "url": "https://www.youtube.com/watch?v=xfxBhvGpoa0",
    "m": 51,
    "why": "Worked patterns for GSIs and hierarchical data.",
    "yt": {
     "id": "xfxBhvGpoa0",
     "ch": "AWS Events"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "NoSQL design for DynamoDB, AWS DynamoDB Developer Guide",
    "url": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-general-nosql-design.html",
    "m": 10,
    "why": "Start from the access patterns."
   },
   {
    "kind": "read",
    "req": false,
    "label": "Condition expressions, AWS DynamoDB Developer Guide",
    "url": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html",
    "m": 10,
    "why": "attribute_not_exists and conditional puts."
   }
  ],
  "figIdea": "One table drawn as a grid: PK and SK columns, three entity types interleaved, a Query arrow capturing one PK range, and a GSI drawn beside it as a second re-keyed copy."
 },
 "wc43:1": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "AWS re:Invent 2020: Scalable serverless event-driven architectures with SNS, SQS & Lambda",
    "url": "https://www.youtube.com/watch?v=8zysQqxgj0I",
    "m": 33,
    "why": "Queue as buffer between producer and Lambda, retries, DLQs.",
    "yt": {
     "id": "8zysQqxgj0I",
     "ch": "AWS Events"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Amazon SQS visibility timeout, AWS SQS Developer Guide",
    "url": "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html",
    "m": 8,
    "why": "Amazon SQS visibility timeout."
   },
   {
    "kind": "read",
    "req": false,
    "label": "Amazon SQS FIFO queues, AWS SQS Developer Guide",
    "url": "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues.html",
    "m": 8,
    "why": "Amazon SQS FIFO queues."
   }
  ],
  "figIdea": "Timeline of one message: sent, received (visibility clock starts), handler crashes, clock expires, message reappears, third failure moves it to the DLQ. Parallel lane for a FIFO group showing a blocked head."
 },
 "wc43:2": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "AWS re:Invent 2022 - AWS Lambda SnapStart: Fast cold starts for your Java functions (SVS320)",
    "url": "https://www.youtube.com/watch?v=ZbnAithBNYY",
    "m": 30,
    "why": "Why Java cold starts are slow and how SnapStart restores state.",
    "yt": {
     "id": "ZbnAithBNYY",
     "ch": "AWS Events"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Understanding the Lambda execution environment lifecycle, AWS Lambda Developer Guide",
    "url": "https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html",
    "m": 10,
    "why": "Understanding the Lambda execution environment lifecycle."
   },
   {
    "kind": "read",
    "req": false,
    "label": "Understanding Lambda function scaling, AWS Lambda Developer Guide",
    "url": "https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html",
    "m": 10,
    "why": "Understanding Lambda function scaling."
   }
  ],
  "figIdea": "Lambda lifecycle strip: init (cold only), invoke, freeze, reuse, with a second lane showing SnapStart restoring from a snapshot instead of running init."
 },
 "wc43:3": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "AWS re:Invent 2024 - Building advanced workflows with AWS Step Functions (API402)",
    "url": "https://www.youtube.com/watch?v=gdGgBKJiM2E",
    "m": 51,
    "why": "Error handling, Map state and long-running workflows.",
    "yt": {
     "id": "gdGgBKJiM2E",
     "ch": "AWS Events"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "What is Step Functions?, AWS Step Functions Developer Guide",
    "url": "https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html",
    "m": 8,
    "why": "What is Step Functions?."
   },
   {
    "kind": "read",
    "req": false,
    "label": "Choosing workflow type in Step Functions, AWS Step Functions Developer Guide",
    "url": "https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html",
    "m": 8,
    "why": "Standard vs Express."
   }
  ],
  "figIdea": "A small review workflow as a state diagram: Validate, Choice (risk), WaitForApproval with task token, Parallel notify and persist, Catch to a Failed state, with Retry arrows annotated on Validate."
 },
 "wc43:4": {
  "res": [
   {
    "kind": "read",
    "req": false,
    "label": "Timeouts, retries and backoff with jitter, Amazon Builders' Library",
    "url": "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/",
    "m": 20,
    "why": "Timeouts, retries and backoff with jitter."
   },
   {
    "kind": "read",
    "req": false,
    "label": "Avoiding insurmountable queue backlogs, Amazon Builders' Library",
    "url": "https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/",
    "m": 20,
    "why": "Avoiding insurmountable queue backlogs."
   }
  ],
  "figIdea": "Two plots over time: a retry storm with synchronised exponential backoff showing spikes, and the same clients with full jitter showing a flat load; below, a queue depth line that does not recover after the fault clears."
 },
 "wc44:0": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "AWS re:Invent 2020: Working backwards, Amazon's approach to innovation",
    "url": "https://www.youtube.com/watch?v=aFdpBqmDpzM",
    "m": 18,
    "why": "The press release first, from people who run the process.",
    "yt": {
     "id": "aFdpBqmDpzM",
     "ch": "AWS Events"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Bill Carr on Amazon's ways of working (skim for the six-pager and PR/FAQ)",
    "url": "https://www.youtube.com/watch?v=S9WHQa_AJQo",
    "m": 94,
    "why": "Skim for the six-pager and the PR/FAQ; skip the rest unless time allows.",
    "yt": {
     "id": "S9WHQa_AJQo",
     "ch": "Lenny's Podcast"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Working Backwards: the PR/FAQ process",
    "url": "https://www.workingbackwards.com/concepts/working-backwards-pr-faq-process/",
    "m": 10,
    "why": "The external and internal FAQ split, from the book's authors."
   }
  ],
  "figIdea": "A reversed timeline: press release and FAQ on the left, then design doc, code and launch on the right, with arrows labelled 'what must be true' flowing back from launch to the first doc."
 },
 "wc44:1": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Amazon Builders' Library: Operational Excellence at Amazon",
    "url": "https://www.youtube.com/watch?v=7MrD4VSLC_w",
    "m": 53,
    "why": "How ownership, on-call and COEs run day to day.",
    "yt": {
     "id": "7MrD4VSLC_w",
     "ch": "AWS Events"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "What is a 2 Pizza Team?",
    "url": "https://www.youtube.com/watch?v=f27QQuzLoWY",
    "m": 3,
    "why": "Three minutes on team size and ownership.",
    "yt": {
     "id": "f27QQuzLoWY",
     "ch": "Amazon Web Services"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Why you should develop a correction of error (COE)",
    "url": "https://aws.amazon.com/blogs/mt/why-you-should-develop-a-correction-of-error-coe/",
    "m": 8,
    "why": "The blameless COE shape: timeline, five whys, action items."
   },
   {
    "kind": "read",
    "req": false,
    "label": "Operational Readiness Reviews (ORR)",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-readiness-reviews/wa-operational-readiness-reviews.html",
    "m": 10,
    "why": "How COE lessons become checklist questions for other teams."
   }
  ],
  "figIdea": "A loop: incident, COE (timeline, five whys, action items), fix, ORR checklist question, other teams' readiness, fewer incidents."
 },
 "wc44:2": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Large-scale software deployments: inside Amazon S3's release pipeline (STG352)",
    "url": "https://www.youtube.com/watch?v=ve7vWTrfe40",
    "m": 56,
    "why": "A real pipeline with waves, bake time and rollback.",
    "yt": {
     "id": "ve7vWTrfe40",
     "ch": "AWS Events"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "The Amazon Builders' Library: 25 years of operational excellence (DOP301)",
    "url": "https://www.youtube.com/watch?v=DSRhgBd_gtw",
    "m": 55,
    "why": "The wider set of practices around deployment.",
    "yt": {
     "id": "DSRhgBd_gtw",
     "ch": "AWS Events"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Automating safe, hands-off deployments",
    "url": "https://aws.amazon.com/builders-library/automating-safe-hands-off-deployments/",
    "m": 25,
    "why": "The primary source for stages, one-box, bake time and rollback."
   }
  ],
  "figIdea": "A horizontal pipeline: alpha, beta, gamma, then production waves (low-traffic Region, high-traffic Region, many Regions), each with a one-box slot and a bake clock, and a red alarm line looping back to 'rollback to previous package'."
 },
 "wc44:3": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Architecting scalable and secure agentic AI with Bedrock AgentCore (AIM431)",
    "url": "https://www.youtube.com/watch?v=wqmeZOT6mmc",
    "m": 49,
    "why": "The services in one design, from AWS.",
    "yt": {
     "id": "wqmeZOT6mmc",
     "ch": "AWS Events"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Amazon Bedrock AgentCore deep dive series: Runtime",
    "url": "https://www.youtube.com/watch?v=wizEw5a4gvM",
    "m": 60,
    "why": "Session isolation and hosting in depth.",
    "yt": {
     "id": "wizEw5a4gvM",
     "ch": "AWS Events"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "What is Amazon Bedrock AgentCore?",
    "url": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html",
    "m": 10,
    "why": "The current service list; it changes fast, so read it that week."
   }
  ],
  "figIdea": "A layered diagram: your agent code in the middle (Python, Strands or LangGraph), Runtime wrapping it, Memory and Identity on one side, Gateway on the other leading to Java services and Lambda tools, Observability underneath, Policy on the Gateway arrow."
 },
 "wc44:4": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Cedar: a new language for expressive, fast, safe and analyzable authorization (OOPSLA24)",
    "url": "https://www.youtube.com/watch?v=edQLkE5U04c",
    "m": 20,
    "why": "Why default deny and forbid-wins, from the authors.",
    "yt": {
     "id": "edQLkE5U04c",
     "ch": "ACM SIGPLAN"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Amazon Bedrock Guardrails",
    "url": "https://www.youtube.com/watch?v=gp6bGpid62E",
    "m": 61,
    "why": "What the filters cover and how they are tuned.",
    "yt": {
     "id": "gp6bGpid62E",
     "ch": "AWS Events"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Policy in Amazon Bedrock AgentCore",
    "url": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy.html",
    "m": 10,
    "why": "How a policy engine gates each tool call at the Gateway."
   },
   {
    "kind": "read",
    "req": false,
    "label": "Basic Cedar syntax",
    "url": "https://docs.cedarpolicy.com/policies/syntax-policy.html",
    "m": 10,
    "why": "Permit, forbid, when and unless, with examples."
   }
  ],
  "figIdea": "A tool call path: user, agent (Guardrails on input and output as a soft dashed filter), Gateway with the Cedar policy engine as a solid wall (permit or deny, default deny), then the tool."
 },
 "w6a:0": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Please Learn How To Write Tests in Python... Pytest Tutorial (Tech With Tim)",
    "url": "https://www.youtube.com/watch?v=EgpLj86ZHFQ",
    "m": 34,
    "why": "Watch 'Writing Your First Test & Assertion' (1:45 to 5:50) and 'More Assertions' (9:35 to 12:47). Skip fixtures, mocks and API sections today.",
    "yt": {
     "id": "EgpLj86ZHFQ",
     "ch": "Tech With Tim"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "pytest: Get Started",
    "url": "https://docs.pytest.org/en/stable/getting-started.html",
    "m": 8,
    "why": "Create your first test, run several, and assert that an exception is raised."
   },
   {
    "kind": "read",
    "req": false,
    "label": "TrenTorch CLI command reference",
    "url": "https://github.com/TrenTorch/TrenTorch/blob/TrenTorch-Dev/TrenTorch_CLI/docs/command-reference.md",
    "m": 8,
    "why": "The module and dev test commands; confirm the exact flags with tren --help."
   }
  ],
  "figIdea": ""
 },
 "w6a:1": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Complete Pytorch Tensor Tutorial (Aladdin Persson)",
    "url": "https://www.youtube.com/watch?v=x9JiIFvlUwk",
    "m": 4,
    "why": "12:30 to 16:26: converting between tensor types and array to tensor conversion.",
    "yt": {
     "id": "x9JiIFvlUwk",
     "ch": "Aladdin Persson"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Learn NumPy data types in 8 minutes! (Bro Code)",
    "url": "https://www.youtube.com/watch?v=fPopFeqw5sk",
    "m": 9,
    "why": "Whole video; look for the integer vs float types and astype.",
    "yt": {
     "id": "fPopFeqw5sk",
     "ch": "Bro Code"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Dive into Deep Learning, 2.1 Data Manipulation",
    "url": "https://d2l.ai/chapter_preliminaries/ndarray.html",
    "m": 12,
    "why": "Getting Started and Conversion to Other Python Objects."
   },
   {
    "kind": "read",
    "req": false,
    "label": "numpy.array",
    "url": "https://numpy.org/doc/stable/reference/generated/numpy.array.html",
    "m": 5,
    "why": "The dtype and copy parameters, which decide ownership in the constructor."
   }
  ],
  "figIdea": "A flat row of 24 bytes with three shape labels (6,), (2,3), (3,2) laid over the same buffer, and a second row showing the same six values as float64 at 48 bytes."
 },
 "w6a:2": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Boolean Mask Indexing in Python NumPy, NumPy Tutorial Part 09 (Koolac)",
    "url": "https://www.youtube.com/watch?v=j8IRF605mLw",
    "m": 6,
    "why": "Whole video; it is the mechanism inside masked_fill.",
    "yt": {
     "id": "j8IRF605mLw",
     "ch": "Koolac"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "numpy.broadcast_to",
    "url": "https://numpy.org/doc/stable/reference/generated/numpy.broadcast_to.html",
    "m": 4,
    "why": "A read-only view and the shape argument: the fix for the (1, T) mask."
   },
   {
    "kind": "read",
    "req": false,
    "label": "NumPy: Indexing on ndarrays",
    "url": "https://numpy.org/doc/stable/user/basics.indexing.html",
    "m": 8,
    "why": "The Boolean array indexing section."
   }
  ],
  "figIdea": "A (3,3) score matrix with the upper triangle shaded and labelled -inf, next to a (1,3) mask that must be stretched to (3,3) before it can index."
 },
 "w6a:3": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Matrix multiplication from scratch in Python, no NumPy (Vizuara)",
    "url": "https://www.youtube.com/watch?v=fgd3riFFBVQ",
    "m": 32,
    "why": "Whole video, or only the part where the triple loop is written; the loop version is the point. No chapter list was confirmed, so no start time.",
    "yt": {
     "id": "fgd3riFFBVQ",
     "ch": "Vizuara"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "numpy.matmul",
    "url": "https://numpy.org/doc/stable/reference/generated/numpy.matmul.html",
    "m": 8,
    "why": "Notes on the 1-D and N-D cases, and the Raises list."
   }
  ],
  "figIdea": "Three boxes (M,K), (K,N), (M,N) with the shared K highlighted and crossed out, and one output cell connected to its row and column."
 },
 "w6a:4": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Flatten, Reshape, and Squeeze Explained (deeplizard)",
    "url": "https://www.youtube.com/watch?v=fCVuiW9AFzY",
    "m": 11,
    "why": "Whole video.",
    "yt": {
     "id": "fCVuiW9AFzY",
     "ch": "deeplizard"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Complete Pytorch Tensor Tutorial, reshaping chapter (Aladdin Persson)",
    "url": "https://www.youtube.com/watch?v=x9JiIFvlUwk",
    "m": 11,
    "why": "From 45:05, the Tensor Reshaping Dimensions chapter, to 54:45.",
    "yt": {
     "id": "x9JiIFvlUwk",
     "ch": "Aladdin Persson"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "NumPy: The N-dimensional array (ndarray)",
    "url": "https://numpy.org/doc/stable/reference/arrays.ndarray.html",
    "m": 8,
    "why": "The internal memory layout section: strides and contiguity."
   },
   {
    "kind": "read",
    "req": false,
    "label": "PyTorch: Tensor Views",
    "url": "https://docs.pytorch.org/docs/stable/tensor_view.html",
    "m": 8,
    "why": "Which ops return views, and the contiguity note."
   }
  ],
  "figIdea": "A 2x3 grid and its flat buffer 0..5 with arrows for row-major reading, beside the transposed reading order 0,3,1,4,2,5."
 },
 "w6a:5": {
  "res": [
   {
    "kind": "read",
    "req": false,
    "label": "numpy.sum",
    "url": "https://numpy.org/doc/stable/reference/generated/numpy.sum.html",
    "m": 5,
    "why": "The axis and keepdims parameters, and the Examples."
   }
  ],
  "figIdea": ""
 },
 "w6b:0": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "3Blue1Brown, Matrix multiplication as composition | Chapter 4, Essence of linear algebra",
    "url": "https://www.youtube.com/watch?v=XkY2DOUCWMU",
    "m": 11,
    "why": "Matrix product as composition, the picture behind the shape rule.",
    "yt": {
     "id": "XkY2DOUCWMU",
     "ch": "3Blue1Brown"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "3Blue1Brown, Linear transformations and matrices | Chapter 3, Essence of linear algebra",
    "url": "https://www.youtube.com/watch?v=kYB8IZa5AuE",
    "m": 11,
    "why": "Linear transformations first, if composition feels arbitrary.",
    "yt": {
     "id": "kYB8IZa5AuE",
     "ch": "3Blue1Brown"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Dive into Deep Learning, 2.3 Linear Algebra",
    "url": "https://d2l.ai/chapter_preliminaries/linear-algebra.html",
    "m": 10,
    "why": "Matrix-matrix products worked in code."
   },
   {
    "kind": "read",
    "req": false,
    "label": "torch.matmul",
    "url": "https://docs.pytorch.org/docs/stable/generated/torch.matmul.html",
    "m": 5,
    "why": "The case list for 1D, 2D and batched matmul."
   }
  ],
  "figIdea": "A grid with row i of A and column j of B highlighted and the single cell (i,j) of the output lit, shapes written on the edges."
 },
 "w6b:1": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Bro Code, Learn NumPy broadcasting in 6 minutes!",
    "url": "https://www.youtube.com/watch?v=P67wiuTx7l0",
    "m": 7,
    "why": "A short, direct tour of the right-align rule with runnable cases.",
    "yt": {
     "id": "P67wiuTx7l0",
     "ch": "Bro Code"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "mCoding, Numpy Array Broadcasting In Python Explained",
    "url": "https://www.youtube.com/watch?v=oG1t3qlzq14",
    "m": 14,
    "why": "A second pass with the stride view and the pitfalls.",
    "yt": {
     "id": "oG1t3qlzq14",
     "ch": "mCoding"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "NumPy: Broadcasting",
    "url": "https://numpy.org/doc/stable/user/basics.broadcasting.html",
    "m": 10,
    "why": "The general rules and the worked examples."
   },
   {
    "kind": "read",
    "req": false,
    "label": "PyTorch: Broadcasting semantics",
    "url": "https://docs.pytorch.org/docs/stable/notes/broadcasting.html",
    "m": 5,
    "why": "In-place semantics and why they fail."
   }
  ],
  "figIdea": "Two small grids with the size-1 axis drawn as a faded repeated column/row stretching to match; right-aligned shape labels above."
 },
 "w6b:2": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "3Blue1Brown, But what is a neural network? | Deep learning chapter 1",
    "url": "https://www.youtube.com/watch?v=aircAruvnKk",
    "m": 19,
    "why": "What a layer of neurons computes, drawn as a matrix and a bias.",
    "yt": {
     "id": "aircAruvnKk",
     "ch": "3Blue1Brown"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Sebastian Raschka, L4.3 Vectors, Matrices, and Broadcasting",
    "url": "https://www.youtube.com/watch?v=4Ehb_is-MFU",
    "m": 17,
    "why": "The same shapes written as code with broadcasting.",
    "yt": {
     "id": "4Ehb_is-MFU",
     "ch": "Sebastian Raschka"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "torch.nn.Linear",
    "url": "https://docs.pytorch.org/docs/stable/generated/torch.nn.Linear.html",
    "m": 5,
    "why": "Weight and bias shapes as PyTorch stores them."
   },
   {
    "kind": "read",
    "req": false,
    "label": "CS231n: Linear classification",
    "url": "https://cs231n.github.io/linear-classify/",
    "m": 10,
    "why": "The bias trick and what a linear score means."
   }
  ],
  "figIdea": "A matrix diagram: X, W, b stacked with shapes, an arrow showing b copied down the rows, and the (n,d_out) result."
 },
 "w6b:3": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "StatQuest with Josh Starmer, The Essential Main Ideas of Neural Networks",
    "url": "https://www.youtube.com/watch?v=CqOfi41LfDw",
    "m": 19,
    "why": "What the activation does to the layer output, which is why depth needs it.",
    "yt": {
     "id": "CqOfi41LfDw",
     "ch": "StatQuest with Josh Starmer"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Dive into Deep Learning, 5.1 Multilayer Perceptrons",
    "url": "https://d2l.ai/chapter_multilayer-perceptrons/mlp.html",
    "m": 12,
    "why": "From linear to nonlinear hidden layers, with the collapse argument."
   }
  ],
  "figIdea": "Two matrices W1 and W2 merging into one W with a faded hidden-layer width, next to the same pair with a relu box between them that blocks the merge."
 },
 "w6b:4": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Andrej Karpathy, The spelled-out intro to language modeling: building makemore",
    "url": "https://www.youtube.com/watch?v=PaCmpygFfXo",
    "m": 15,
    "why": "The count matrix normalised row-wise, and the keepdim bug shown live.",
    "yt": {
     "id": "PaCmpygFfXo",
     "ch": "Andrej Karpathy"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "torch.sum",
    "url": "https://docs.pytorch.org/docs/stable/generated/torch.sum.html",
    "m": 5,
    "why": "The dim and keepdim arguments."
   },
   {
    "kind": "read",
    "req": false,
    "label": "Dive into Deep Learning, 2.3 Linear Algebra",
    "url": "https://d2l.ai/chapter_preliminaries/linear-algebra.html",
    "m": 8,
    "why": "Reduction versus non-reduction sum."
   }
  ],
  "figIdea": "A 3x3 count matrix with row sums on the right; one arrow showing the correct column of sums dividing rows, one showing the (3,) vector wrongly dividing columns."
 },
 "w6c:0": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Machine Learning with PyTorch, torch.nn.Embedding - How embedding weights are updated in Backpropagation",
    "url": "https://www.youtube.com/watch?v=nqwr08Eu2E4",
    "m": 18,
    "why": "Whole video; shows only picked rows get a gradient",
    "yt": {
     "id": "nqwr08Eu2E4",
     "ch": "Machine Learning with PyTorch"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "StatQuest with Josh Starmer, Word Embedding and Word2Vec, Clearly Explained!!!",
    "url": "https://www.youtube.com/watch?v=viZrOnJclY0",
    "m": 17,
    "why": "Whole video",
    "yt": {
     "id": "viZrOnJclY0",
     "ch": "StatQuest with Josh Starmer"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Jay Alammar, The Illustrated Word2vec",
    "url": "https://jalammar.github.io/illustrated-word2vec/",
    "m": 15,
    "why": "Language model training and negative sampling: the randomly initialised matrices"
   },
   {
    "kind": "read",
    "req": false,
    "label": "Dive into Deep Learning, 15.1 Word Embedding (word2vec), the skip-gram model",
    "url": "https://d2l.ai/chapter_natural-language-processing-pretraining/word2vec.html",
    "m": 15,
    "why": "Training: the loss and its gradient with respect to the centre vector"
   }
  ],
  "figs": [
   "embed"
  ],
  "figIdea": "Existing 'embed' figure: scattered random points on the left, clusters on the right, one row and its gradient arrow between them."
 },
 "w6c:1": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Learn With Jay, Why the name Query, Key and Value? Self-Attention in Transformers | Part 4",
    "url": "https://www.youtube.com/watch?v=viCl2T7vx64",
    "m": 5,
    "why": "Whole video",
    "yt": {
     "id": "viCl2T7vx64",
     "ch": "Learn With Jay"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "3Blue1Brown, Attention in transformers, step-by-step | Deep Learning Chapter 6",
    "url": "https://www.youtube.com/watch?v=eMlx5fFNoYc",
    "m": 27,
    "why": "Start to the end of the value-matrix part; skip multi-head at the end",
    "yt": {
     "id": "eMlx5fFNoYc",
     "ch": "3Blue1Brown"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Dive into Deep Learning, 11.1 Queries, Keys, and Values",
    "url": "https://d2l.ai/chapter_attention-mechanisms-and-transformers/queries-keys-values.html",
    "m": 10,
    "why": "Queries, Keys and Values: database lookup relaxed into a weighted sum"
   },
   {
    "kind": "read",
    "req": false,
    "label": "Jay Alammar, The Illustrated Transformer",
    "url": "https://jalammar.github.io/illustrated-transformer/",
    "m": 15,
    "why": "Self-Attention in Detail: create q, k, v, score, softmax, sum the values"
   }
  ],
  "figs": [
   "qkvAttention"
  ],
  "figIdea": "Existing 'qkvAttention' figure: one query scored against every key, softmax bars, then the values summed by those weights."
 },
 "w6c:2": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Learn With Jay, Why Scaling by the Square Root of Dimensions Matters in Attention | Transformers in Deep Learning",
    "url": "https://www.youtube.com/watch?v=5S_o0bDJdZA",
    "m": 21,
    "why": "Whole video; the variance argument",
    "yt": {
     "id": "5S_o0bDJdZA",
     "ch": "Learn With Jay"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "3Blue1Brown, Attention in transformers, step-by-step | Deep Learning Chapter 6",
    "url": "https://www.youtube.com/watch?v=eMlx5fFNoYc",
    "m": 27,
    "why": "The scores-and-softmax part where scores are divided before softmax",
    "yt": {
     "id": "eMlx5fFNoYc",
     "ch": "3Blue1Brown"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Dive into Deep Learning, 11.3 Attention Scoring Functions",
    "url": "https://d2l.ai/chapter_attention-mechanisms-and-transformers/attention-scoring-functions.html",
    "m": 5,
    "why": "Dot Product Attention: variance d, rescale by 1/sqrt(d)"
   },
   {
    "kind": "read",
    "req": false,
    "label": "Vaswani et al., 2017, Attention Is All You Need",
    "url": "https://arxiv.org/abs/1706.03762",
    "m": 5,
    "why": "3.2.1 Scaled Dot-Product Attention and its footnote on the variance"
   }
  ],
  "figs": [
   "attention"
  ],
  "figIdea": "Existing 'attention' figure plus two softmax bar charts for the same query at d_k = 64: raw (one bar at 1.0) and scaled (spread)."
 },
 "w6d:0": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Decomplexify, Database Keys Made Easy - Primary, Foreign, Candidate, Surrogate, & Many More",
    "url": "https://www.youtube.com/watch?v=8wUUMOKAK-c",
    "m": 24,
    "why": "Whole video; stop before alternate keys if short on time",
    "yt": {
     "id": "8wUUMOKAK-c",
     "ch": "Decomplexify"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "PostgreSQL docs: 5.5 Constraints",
    "url": "https://www.postgresql.org/docs/current/ddl-constraints.html",
    "m": 12,
    "why": "Unique Constraints and Primary Keys"
   },
   {
    "kind": "read",
    "req": false,
    "label": "DDIA, 2e: ch. 3 Data Models and Query Languages -> Relational Model",
    "url": "https://dataintensive.net/",
    "m": 15,
    "why": "Relational Model"
   }
  ],
  "figIdea": "A users table drawn as a grid with the id column shaded as the key and a dict arrow from id to row."
 },
 "w6d:1": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "CockroachDB, What is a Foreign Key Constraint? Understanding Primary & Foreign Keys",
    "url": "https://www.youtube.com/watch?v=5kiMg7GXAsY",
    "m": 4,
    "why": "A foreign key is how a row names another row, and it is the edge your slice cascade walks.",
    "yt": {
     "id": "5kiMg7GXAsY",
     "ch": "CockroachDB"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Eddie Woo, Primary & Foreign Keys",
    "url": "https://www.youtube.com/watch?v=B5r8CcTUs5Y",
    "m": 9,
    "why": "A foreign key is how a row names another row, and it is the edge your slice cascade walks.",
    "yt": {
     "id": "B5r8CcTUs5Y",
     "ch": "Eddie Woo"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "PostgreSQL docs: 3.3 Foreign Keys",
    "url": "https://www.postgresql.org/docs/current/tutorial-fk.html",
    "m": 3,
    "why": "Whole page"
   },
   {
    "kind": "read",
    "req": false,
    "label": "SQLite Foreign Key Support",
    "url": "https://www.sqlite.org/foreignkeys.html",
    "m": 12,
    "why": "1. Introduction to Foreign Key Constraints; 2. Enabling Foreign Key Support"
   }
  ],
  "figIdea": "Two tables with an arrow from channels.ws_id to workspaces.id, a second dashed arrow pointing at a missing row."
 },
 "w6d:2": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Database Star, How to Correctly Define Many-To-Many Relationships in Database Design",
    "url": "https://www.youtube.com/watch?v=1eUn6lsZ7c4",
    "m": 8,
    "why": "channel_members is exactly this: the table that turns two one-to-many links into a many-to-many.",
    "yt": {
     "id": "1eUn6lsZ7c4",
     "ch": "Database Star"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "LinkedIn Learning, SQL Server Tutorial - One-to-many and many-to-many table relationships",
    "url": "https://www.youtube.com/watch?v=4q-keGvUnag",
    "m": 10,
    "why": "channel_members is exactly this: the table that turns two one-to-many links into a many-to-many.",
    "yt": {
     "id": "4q-keGvUnag",
     "ch": "LinkedIn Learning"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "DDIA, 2e: ch. 3 Data Models and Query Languages -> Many-to-One and Many-to-Many Relationships",
    "url": "https://dataintensive.net/",
    "m": 15,
    "why": "Many-to-One and Many-to-Many Relationships"
   },
   {
    "kind": "read",
    "req": false,
    "label": "PostgreSQL docs: 5.5 Constraints",
    "url": "https://www.postgresql.org/docs/current/ddl-constraints.html",
    "m": 8,
    "why": "Primary Keys (composite) and Foreign Keys (many-to-many example with products, orders, order_items)"
   }
  ],
  "figIdea": "Users and channels as two boxes with the join table between them, two arrows pointing from the join table to each parent."
 },
 "w6d:3": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Decomplexify, Learn Database Normalization - 1NF, 2NF, 3NF, 4NF, 5NF",
    "url": "https://www.youtube.com/watch?v=GFQaEYEc8_8",
    "m": 29,
    "why": "Through 3NF; 4NF and 5NF are optional",
    "yt": {
     "id": "GFQaEYEc8_8",
     "ch": "Decomplexify"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Learn Learn Scratch Tutorials, 1st, 2nd and 3rd Normal Form (Database Normalisation)",
    "url": "https://www.youtube.com/watch?v=J-drts33N8g",
    "m": 12,
    "why": "Tells you why the export has six tables instead of one giant messages table, and what breaks when a fact is stored twice.",
    "yt": {
     "id": "J-drts33N8g",
     "ch": "Learn Learn Scratch Tutorials"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "DDIA, 2e: ch. 3 Data Models and Query Languages -> Normalization, Denormalization, and Joins",
    "url": "https://dataintensive.net/",
    "m": 12,
    "why": "Normalization, Denormalization, and Joins"
   },
   {
    "kind": "read",
    "req": false,
    "label": "Database normalization",
    "url": "https://en.wikipedia.org/wiki/Database_normalization",
    "m": 10,
    "why": "Objectives; Normal forms (1NF to 3NF)"
   }
  ],
  "figIdea": "Before and after: one wide messages table with repeated names vs messages with user_id arrow to users."
 },
 "w6e:0": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Temporal in 7 Minutes: the TL;DR Intro",
    "url": "https://www.youtube.com/watch?v=2HjnQlnA5eY",
    "m": 8,
    "why": "Workflow, activity, worker and event history in one pass: the same levels you name here.",
    "yt": {
     "id": "2HjnQlnA5eY",
     "ch": "Temporal"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Cadence Meetup: Introduction to Cadence",
    "url": "https://www.youtube.com/watch?v=-BuIkhlc-RM",
    "m": 24,
    "why": "The workflow and activity model the Uber team built first.",
    "yt": {
     "id": "-BuIkhlc-RM",
     "ch": "Uber Engineering"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Temporal: Workflow Id and Run Id",
    "url": "https://docs.temporal.io/workflow-execution/workflowid-runid",
    "m": 8,
    "why": "The business key versus the per-execution id, and what reuse does."
   },
   {
    "kind": "read",
    "req": false,
    "label": "Temporal: Activity Execution",
    "url": "https://docs.temporal.io/activity-execution",
    "m": 10,
    "why": "Where the retry attempt count lives, which is the attempt level."
   }
  ],
  "figIdea": "Four nested boxes (definition, run, job, attempt) with the id on each and a one-to-many arrow between neighbours."
 },
 "w6e:1": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "WilliamFiset: Topological Sort and Kahn's Algorithm",
    "url": "https://www.youtube.com/watch?v=cIBFEhD77b4",
    "m": 14,
    "why": "In-degree array, queue and cycle detection, which the engine runs one completion at a time.",
    "yt": {
     "id": "cIBFEhD77b4",
     "ch": "WilliamFiset"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Jordan has no life: Distributed Job Scheduler design",
    "url": "https://www.youtube.com/watch?v=pzDwYHRzEnk",
    "m": 31,
    "why": "The task state and dependency discussion; skip the intro.",
    "yt": {
     "id": "pzDwYHRzEnk",
     "ch": "Jordan has no life"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Wikipedia: Topological sorting",
    "url": "https://en.wikipedia.org/wiki/Topological_sorting",
    "m": 8,
    "why": "The Kahn's algorithm section, for the cycle check and the O(V+E) cost."
   }
  ],
  "figIdea": "A 5-node diamond DAG with pending_deps written on each node, shown before and after the left branch completes."
 },
 "w6e:2": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Confluent: What is the Transactional Outbox Pattern?",
    "url": "https://www.youtube.com/watch?v=5YLpjPmsPCA",
    "m": 6,
    "why": "The dual-write problem and the outbox fix in six minutes.",
    "yt": {
     "id": "5YLpjPmsPCA",
     "ch": "Confluent"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Alex Hyett: Idempotency, what it is and how to implement it",
    "url": "https://www.youtube.com/watch?v=XAccGbtl3Z8",
    "m": 9,
    "why": "The consumer side: idempotency keys that make repeats harmless.",
    "yt": {
     "id": "XAccGbtl3Z8",
     "ch": "Alex Hyett"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "microservices.io: Pattern: Transactional outbox",
    "url": "https://microservices.io/patterns/data/transactional-outbox.html",
    "m": 8,
    "why": "Problem, solution and the at-least-once consequence."
   },
   {
    "kind": "read",
    "req": false,
    "label": "Brandur: Transactionally Staged Job Drains in Postgres",
    "url": "https://brandur.org/job-drain",
    "m": 15,
    "why": "A staging table drained by an enqueuer, with SKIP LOCKED."
   }
  ],
  "figIdea": "One database box holding jobs and outbox with a single transaction bracket, an arrow to a relay, then to the queue and worker with the dedupe table."
 },
 "w7a:0": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Tech With Tim, pytest tutorial",
    "url": "https://www.youtube.com/watch?v=EgpLj86ZHFQ",
    "m": 7,
    "why": "Parametrized tests and asserts, the shape your own tests take here.",
    "yt": {
     "id": "EgpLj86ZHFQ",
     "ch": "Tech With Tim"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "TrenTorch CLI command reference",
    "url": "https://github.com/TrenTorch/TrenTorch/blob/TrenTorch-Dev/TrenTorch_CLI/docs/command-reference.md",
    "m": 8,
    "why": "The tren module rows: start, test, complete, and the four test phases."
   },
   {
    "kind": "read",
    "req": false,
    "label": "pytest: Get Started",
    "url": "https://docs.pytest.org/en/stable/getting-started.html",
    "m": 8,
    "why": "Your first test and asserting that an exception is raised."
   }
  ]
 },
 "w7a:1": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "3Blue1Brown, But what is a neural network",
    "url": "https://www.youtube.com/watch?v=aircAruvnKk",
    "m": 19,
    "why": "The layer picture. Only about 2 minutes are on why a squish function matters; the article carries the collapse argument.",
    "yt": {
     "id": "aircAruvnKk",
     "ch": "3Blue1Brown"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Dive into Deep Learning, 5.1 Multilayer Perceptrons",
    "url": "https://d2l.ai/chapter_multilayer-perceptrons/mlp.html",
    "m": 15,
    "why": "Hidden Layers, From Linear to Nonlinear: the collapse argument."
   }
  ],
  "figIdea": "Four XOR points in the plane with a failing straight line, then the same points after a ReLU hidden layer where one line works."
 },
 "w7a:2": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Karpathy, makemore part 3: activations and gradients",
    "url": "https://www.youtube.com/watch?v=P6sfmUTpUmc",
    "m": 15,
    "why": "Watch the segments at 12:59 to 27:53: saturation of tanh and what it does to gradients.",
    "yt": {
     "id": "P6sfmUTpUmc",
     "ch": "Andrej Karpathy"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Stanford CS231n: Neural Networks Part 1",
    "url": "https://cs231n.github.io/neural-networks-1/",
    "m": 15,
    "why": "Commonly used activation functions: sigmoid, tanh, ReLU, Leaky ReLU."
   }
  ],
  "figIdea": "Four curves on one axis with their derivatives below, saturation zones shaded."
 },
 "w7a:3": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "mCoding, NumPy array broadcasting explained",
    "url": "https://www.youtube.com/watch?v=oG1t3qlzq14",
    "m": 5,
    "why": "Why (n,k) minus (n,) aligns on the last axis, the whole keepdims point.",
    "yt": {
     "id": "oG1t3qlzq14",
     "ch": "mCoding"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "numpy.sum",
    "url": "https://numpy.org/doc/stable/reference/generated/numpy.sum.html",
    "m": 4,
    "why": "The keepdims parameter."
   },
   {
    "kind": "read",
    "req": false,
    "label": "torch.nn.functional.softmax",
    "url": "https://docs.pytorch.org/docs/2.5/generated/torch.nn.functional.softmax.html",
    "m": 3,
    "why": "The dim argument, which the reference implementation makes you choose."
   }
  ]
 },
 "w7a:4": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Bro Code, NumPy broadcasting in 6 minutes",
    "url": "https://www.youtube.com/watch?v=P67wiuTx7l0",
    "m": 7,
    "why": "Watch for how a (n,) vector is added to a (B,n) array: that is the bias add.",
    "yt": {
     "id": "P67wiuTx7l0",
     "ch": "Bro Code"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "torch.nn.Linear",
    "url": "https://docs.pytorch.org/docs/2.5/generated/torch.nn.Linear.html",
    "m": 5,
    "why": "Shape, the weight layout (out_features, in_features) and the initialisation note."
   }
  ]
 },
 "w7a:5": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "DeepLearningAI, Dropout Regularization (C2W1L06)",
    "url": "https://www.youtube.com/watch?v=D8PJAL-MZv8",
    "m": 10,
    "why": "Look for the inverted dropout step.",
    "yt": {
     "id": "D8PJAL-MZv8",
     "ch": "DeepLearningAI"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "DeepLearningAI, Understanding Dropout (C2W1L07)",
    "url": "https://www.youtube.com/watch?v=ARq74QuavAo",
    "m": 8,
    "why": "Why spreading weight across inputs works as regularisation.",
    "yt": {
     "id": "ARq74QuavAo",
     "ch": "DeepLearningAI"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Dive into Deep Learning, 5.6 Dropout",
    "url": "https://d2l.ai/chapter_multilayer-perceptrons/dropout.html",
    "m": 12,
    "why": "Dropout in Practice and Implementation from Scratch."
   },
   {
    "kind": "read",
    "req": false,
    "label": "torch.nn.Dropout",
    "url": "https://docs.pytorch.org/docs/2.5/generated/torch.nn.Dropout.html",
    "m": 3,
    "why": "The note on scaling by 1/(1-p) in training and identity in evaluation."
   }
  ],
  "figIdea": "A row of 8 units with a train-time mask (some crossed out, survivors labelled 2x) beside the same row at eval, untouched."
 },
 "w7b:0": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "The medical test paradox, and redesigning Bayes' rule (3Blue1Brown)",
    "url": "https://www.youtube.com/watch?v=lG4VkPoG3ko",
    "m": 22,
    "why": "Watch it whole.",
    "yt": {
     "id": "lG4VkPoG3ko",
     "ch": "3Blue1Brown"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Bayes' Theorem Example: Surprising False Positives (Dr. Trefor Bazett)",
    "url": "https://www.youtube.com/watch?v=HaYbxQC61pw",
    "m": 13,
    "why": "Watch it whole.",
    "yt": {
     "id": "HaYbxQC61pw",
     "ch": "Dr. Trefor Bazett"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "An Intuitive (and Short) Explanation of Bayes' Theorem (BetterExplained)",
    "url": "https://betterexplained.com/articles/an-intuitive-and-short-explanation-of-bayes-theorem/",
    "m": 10,
    "why": "Read: Anatomy of a Test, How Accurate Is The Test?."
   }
  ],
  "read": [],
  "sd": [],
  "figs": [],
  "figIdea": "Existing figure DIA.bayes (a population table with the positive column highlighted); reuse, do not redraw."
 },
 "w7b:1": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Neural Networks Part 5: ArgMax and SoftMax (StatQuest with Josh Starmer)",
    "url": "https://www.youtube.com/watch?v=KpKog-L9veg",
    "m": 15,
    "why": "Watch it whole.",
    "yt": {
     "id": "KpKog-L9veg",
     "ch": "StatQuest with Josh Starmer"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Softmax - What is the Temperature of an AI?? (MarbleScience)",
    "url": "https://www.youtube.com/watch?v=YjVuJjmgclU",
    "m": 9,
    "why": "Watch it whole.",
    "yt": {
     "id": "YjVuJjmgclU",
     "ch": "MarbleScience"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "CS231n: Linear classification (Stanford CS231n)",
    "url": "https://cs231n.github.io/linear-classify/",
    "m": 10,
    "why": "Read: Softmax classifier, including the practical issues note on numeric stability."
   },
   {
    "kind": "read",
    "req": false,
    "label": "Dive into Deep Learning, 4.1 Softmax Regression (d2l.ai)",
    "url": "https://d2l.ai/chapter_linear-classification/softmax-regression.html",
    "m": 10,
    "why": "Read: The Softmax."
   }
  ],
  "read": [],
  "sd": [],
  "figs": [],
  "figIdea": "Reuse DIA.softmaxCrossEntropy; bar chart of logits next to bars of probabilities, with a slider-like second pair showing temperature 2."
 },
 "w7b:2": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "The log-sum-exp trick (NLP817 5.12) (Herman Kamper)",
    "url": "https://www.youtube.com/watch?v=MZ2VM32h37g",
    "m": 9,
    "why": "Watch it whole.",
    "yt": {
     "id": "MZ2VM32h37g",
     "ch": "Herman Kamper"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "The Log-Sum-Exp Trick (Gregory Gundersen)",
    "url": "https://gregorygundersen.com/blog/2020/02/09/log-sum-exp/",
    "m": 8,
    "why": "Read: The log-sum-exp trick (the derivation; it does not name softmax, so connect it yourself)."
   },
   {
    "kind": "read",
    "req": false,
    "label": "torch.logsumexp (PyTorch docs)",
    "url": "https://pytorch.org/docs/stable/generated/torch.logsumexp.html",
    "m": 3,
    "why": "Read: the formula at the top."
   }
  ],
  "read": [],
  "sd": [],
  "figs": [],
  "figIdea": "Number line of exponents: naive e^{1002} off the chart, shifted exponents -2, -1, 0 comfortably inside, same ratios."
 },
 "w7b:3": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Weight Initialization in a Deep Network (C2W1L11) (DeepLearningAI)",
    "url": "https://www.youtube.com/watch?v=s2coXdufOzE",
    "m": 7,
    "why": "Watch it whole.",
    "yt": {
     "id": "s2coXdufOzE",
     "ch": "DeepLearningAI"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Building makemore Part 3: Activations & Gradients, BatchNorm (Andrej Karpathy)",
    "url": "https://www.youtube.com/watch?v=P6sfmUTpUmc",
    "m": 30,
    "why": "Watch the first third: the saturated-tanh and initial-scale sections (about 0:12 to 0:42; confirm in the chapter list).",
    "yt": {
     "id": "P6sfmUTpUmc",
     "ch": "Andrej Karpathy"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Dive into Deep Learning, 5.4 Numerical Stability and Initialization (d2l.ai)",
    "url": "https://d2l.ai/chapter_multilayer-perceptrons/numerical-stability-and-init.html",
    "m": 12,
    "why": "Read: Vanishing and Exploding Gradients, Breaking the Symmetry."
   }
  ],
  "read": [],
  "sd": [],
  "figs": [],
  "figIdea": "Bar chart of activation std per layer for ten layers: one series exploding, one vanishing, one flat with Var(w)=1/n."
 },
 "w7b:4": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "L11.6 Xavier Glorot and Kaiming He Initialization (Sebastian Raschka)",
    "url": "https://www.youtube.com/watch?v=ScWTYHQra5E",
    "m": 13,
    "why": "Watch it whole.",
    "yt": {
     "id": "ScWTYHQra5E",
     "ch": "Sebastian Raschka"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Dive into Deep Learning, 5.4 Numerical Stability and Initialization (d2l.ai)",
    "url": "https://d2l.ai/chapter_multilayer-perceptrons/numerical-stability-and-init.html",
    "m": 8,
    "why": "Read: Xavier Initialization."
   },
   {
    "kind": "read",
    "req": false,
    "label": "He et al., Delving Deep into Rectifiers (arXiv)",
    "url": "https://arxiv.org/abs/1502.01852",
    "m": 12,
    "why": "Read: 2.2 Initialization of Filter Weights for Rectifiers (read the derivation, skip the PReLU part)."
   }
  ],
  "read": [],
  "sd": [],
  "figs": [],
  "figIdea": "Two lines of activation std versus depth for a ReLU stack: Xavier decaying slowly, He flat."
 },
 "w7c:0": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Speech Acoustics 4: Source-filter model",
    "url": "https://www.youtube.com/watch?v=wUE6Q8l17qI",
    "m": 9,
    "why": "The whole split in one short lecture, the base for the rest of the session.",
    "yt": {
     "id": "wUE6Q8l17qI",
     "ch": "Listen Lab"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "The source-filter model (Oxford Phonetics), sections 3 and 4",
    "url": "https://www.phon.ox.ac.uk/source_filter_model",
    "m": 5,
    "why": "The voice source, then the transfer function, stated plainly."
   },
   {
    "kind": "read",
    "req": false,
    "label": "Source-filter model (Wikipedia), overview",
    "url": "https://en.wikipedia.org/wiki/Source%E2%80%93filter_model",
    "m": 10,
    "why": "Overview of the source and the filter, with the vocoder context."
   }
  ],
  "figs": [],
  "figIdea": "Existing 'source' figure: a harmonic comb at F0 times a smooth tract curve with formant peaks equals the output spectrum."
 },
 "w7c:1": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Speech Acoustics 5: vowel formants",
    "url": "https://www.youtube.com/watch?v=glnUFa2fLyE",
    "m": 11,
    "why": "Shows how tract shape moves the formants, which separates vowels.",
    "yt": {
     "id": "glnUFa2fLyE",
     "ch": "Listen Lab"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Voice Resonances (HyperPhysics)",
    "url": "http://hyperphysics.phy-astr.gsu.edu/hbase/Music/vocres.html",
    "m": 3,
    "why": "The 17 to 18 cm closed-open tube and the 500, 1500, 2500 Hz formants."
   },
   {
    "kind": "read",
    "req": false,
    "label": "The source-filter model (Oxford Phonetics), transfer function",
    "url": "https://www.phon.ox.ac.uk/source_filter_model",
    "m": 5,
    "why": "The transfer function and its resonant frequencies."
   }
  ],
  "figs": [],
  "figIdea": "A tube drawn at two lengths with the first three standing-wave patterns and the formant frequencies listed under each."
 },
 "w7c:2": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Formant, Fundamental, or Harmonic?",
    "url": "https://www.youtube.com/watch?v=PLzhqqNaEP0",
    "m": 11,
    "why": "Keeps the three terms apart, which the tilt result depends on.",
    "yt": {
     "id": "PLzhqqNaEP0",
     "ch": "Aze Linguistics"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Voice Acoustics: an introduction (UNSW)",
    "url": "https://newt.phys.unsw.edu.au/jw/voice.html",
    "m": 5,
    "why": "Producing a sound, then resonances, frequency, pitch and hearing."
   },
   {
    "kind": "read",
    "req": false,
    "label": "Source-filter model (Wikipedia), the source spectrum",
    "url": "https://en.wikipedia.org/wiki/Source%E2%80%93filter_model",
    "m": 8,
    "why": "How the source spectrum is sampled by harmonics."
   }
  ],
  "figs": [],
  "figIdea": "Existing 'tiltSampling' figure: one envelope with harmonic dots at F0 = 90 and 250 Hz and the fitted slope lines."
 },
 "w7e:0": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Behind the Tap, Durable timers and signals in Temporal",
    "url": "https://www.youtube.com/watch?v=cZ-Fq8QhmwA",
    "m": 3,
    "why": "Sleep, signal and timeout in one human approval workflow. The .NET flavour does not change the shape.",
    "yt": {
     "id": "cZ-Fq8QhmwA",
     "ch": "Behind the Tap"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Temporal, human in the loop AI agents",
    "url": "https://www.youtube.com/watch?v=VbyhBbrr8n8",
    "m": 15,
    "why": "The approval signal and timeout section.",
    "yt": {
     "id": "VbyhBbrr8n8",
     "ch": "Temporal"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Temporal docs, Timers and Sleeps",
    "url": "https://docs.temporal.io/workflow-execution/timers-delays",
    "m": 6,
    "why": "What a durable timer is and why it survives restarts."
   },
   {
    "kind": "read",
    "req": false,
    "label": "Temporal docs, Sending messages (Signals, Queries, Updates)",
    "url": "https://docs.temporal.io/sending-messages",
    "m": 10,
    "why": "The three ways to talk to a waiting run."
   }
  ],
  "figIdea": "A state strip RUNNING, WAITING, then SUCCEEDED or TIMED_OUT, with the callback arrow and the timer arrow both pointing at the same conditional update."
 },
 "w7e:1": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Temporal, The 4 types of timeouts",
    "url": "https://www.youtube.com/watch?v=JK7WLK3ZSu8",
    "m": 19,
    "why": "Heartbeat and Start-To-Close are how a dead worker is detected. Skim the rest.",
    "yt": {
     "id": "JK7WLK3ZSu8",
     "ch": "Temporal"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Stripe Developers, Simplifying distributed systems with Temporal durable execution",
    "url": "https://www.youtube.com/watch?v=0yZAqIsyskA",
    "m": 13,
    "why": "The replay and event history explanation.",
    "yt": {
     "id": "0yZAqIsyskA",
     "ch": "Stripe Developers"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Temporal docs, Events and Event History",
    "url": "https://docs.temporal.io/workflow-execution/event",
    "m": 10,
    "why": "Event history as the source of truth, and what a replay does."
   },
   {
    "kind": "read",
    "req": false,
    "label": "Temporal docs, Detecting Activity failures",
    "url": "https://docs.temporal.io/encyclopedia/detecting-activity-failures",
    "m": 12,
    "why": "Heartbeat timeout and activity retries in detail."
   }
  ],
  "figIdea": "A timeline of one worker claiming, heartbeating, dying, the lease expiring, and a second worker resuming from the last recorded event."
 },
 "w7e:2": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Uber, Cadence: the only workflow platform you'll ever need",
    "url": "https://www.youtube.com/watch?v=llmsBGKOuWI",
    "m": 36,
    "why": "The architecture half: history service, matching and sharding. Watch the second half.",
    "yt": {
     "id": "llmsBGKOuWI",
     "ch": "Uber Engineering"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "InterviewWithBunny, Design a distributed job scheduler",
    "url": "https://www.youtube.com/watch?v=hLvB2haod5w",
    "m": 70,
    "why": "The scaling and partitioning part. Long, so skim.",
    "yt": {
     "id": "hLvB2haod5w",
     "ch": "InterviewWithBunny"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Temporal blog, Workflow Engine Design Principles",
    "url": "https://temporal.io/blog/workflow-engine-principles",
    "m": 25,
    "why": "Sharding, task queues and the transactional outbox from the people who built it."
   },
   {
    "kind": "read",
    "req": false,
    "label": "Temporal docs, Temporal Server",
    "url": "https://docs.temporal.io/temporal-service/temporal-server",
    "m": 10,
    "why": "History service and history shards."
   }
  ],
  "figIdea": "Runs hashed to shards, each shard with its own jobs, outbox and timer tables, and workers polling per-type task queues."
 },
 "w8a:0": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "getting started with pytest (beginner - intermediate) anthony explains #518",
    "url": "https://www.youtube.com/watch?v=mzlH8lp4ISA",
    "m": 14,
    "why": "Shows how pytest finds tests and how to read an assertion diff, which is the red step of the loop.",
    "yt": {
     "id": "mzlH8lp4ISA",
     "ch": "anthonywritescode"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "How to invoke pytest (pytest docs)",
    "url": "https://docs.pytest.org/en/stable/how-to/usage.html",
    "m": 8,
    "why": "Lists the flags you use: -x, -k and -v."
   },
   {
    "kind": "read",
    "req": false,
    "label": "TrenTorch README (GitHub)",
    "url": "https://github.com/TrenTorch/TrenTorch",
    "m": 5,
    "why": "Shows the CLI flow from stub to exported module."
   }
  ],
  "figs": [],
  "figIdea": "A loop: stub, pytest red, implement, pytest green, export to data/trentorch/core/losses.py, then the next module imports it."
 },
 "w8a:1": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "The log-sum-exp trick (NLP817 5.12)",
    "url": "https://www.youtube.com/watch?v=MZ2VM32h37g",
    "m": 9,
    "why": "Derives the shift by the max and shows why it leaves the result unchanged.",
    "yt": {
     "id": "MZ2VM32h37g",
     "ch": "Herman Kamper"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Dive into Deep Learning, 3.3 Softmax Regression Implementation (d2l.ai)",
    "url": "https://d2l.ai/chapter_linear-classification/softmax-regression-scratch.html",
    "m": 8,
    "why": "Shows the shifted loss computed from raw logits."
   }
  ],
  "figs": [],
  "figIdea": "A number line of logits with the max subtracted, showing every exponent <= 0 and the one surviving term equal to 1."
 },
 "w8a:2": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Neural Networks from Scratch - P.7 Calculating Loss with Categorical Cross-Entropy",
    "url": "https://www.youtube.com/watch?v=dEXPMQXoiLc",
    "m": 17,
    "why": "Picks each row's target-class probability, the step you rebuild from log-probabilities.",
    "yt": {
     "id": "dEXPMQXoiLc",
     "ch": "sentdex"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "torch.nn.CrossEntropyLoss (PyTorch docs)",
    "url": "https://docs.pytorch.org/docs/stable/generated/torch.nn.CrossEntropyLoss.html",
    "m": 6,
    "why": "Fixes the target shapes and the mean reduction you must match."
   },
   {
    "kind": "read",
    "req": false,
    "label": "torch.nn.MSELoss (PyTorch docs)",
    "url": "https://docs.pytorch.org/docs/stable/generated/torch.nn.MSELoss.html",
    "m": 2,
    "why": "Confirms the mean runs over every element."
   }
  ],
  "figs": [],
  "figIdea": ""
 },
 "w8a:3": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "How to deal with Imbalanced Datasets in PyTorch - Weighted Random Sampler Tutorial",
    "url": "https://www.youtube.com/watch?v=4JFVhJyTZ44",
    "m": 16,
    "why": "Shows the class-weights method for a rare positive class, the idea behind pos_weight.",
    "yt": {
     "id": "4JFVhJyTZ44",
     "ch": "Aladdin Persson"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "torch.nn.BCEWithLogitsLoss (PyTorch docs)",
    "url": "https://docs.pytorch.org/docs/stable/generated/torch.nn.BCEWithLogitsLoss.html",
    "m": 6,
    "why": "Has the pos_weight example and the log-sum-exp remark."
   }
  ],
  "figs": [],
  "figIdea": "Two bars of total loss contribution (positives vs negatives) at 5% prevalence, before and after pos_weight = 19."
 },
 "w8a:4": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "PyTorch Tutorial 09 - Dataset and DataLoader - Batch Training",
    "url": "https://www.youtube.com/watch?v=PXOzkkB5eH0",
    "m": 16,
    "why": "Walks the Dataset and DataLoader pair you rebuild with NumPy.",
    "yt": {
     "id": "PXOzkkB5eH0",
     "ch": "Patrick Loeber"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "PyTorch Tutorial: Datasets and DataLoaders (pytorch.org)",
    "url": "https://docs.pytorch.org/tutorials/beginner/basics/data_tutorial.html",
    "m": 12,
    "why": "Shows a custom Dataset and the DataLoader loop."
   },
   {
    "kind": "read",
    "req": false,
    "label": "numpy.stack (NumPy docs)",
    "url": "https://numpy.org/doc/stable/reference/generated/numpy.stack.html",
    "m": 3,
    "why": "Shows the axis argument that makes the batch dimension."
   }
  ],
  "figs": [],
  "figIdea": "A row of 10 sample slots, a permuted index list, then the three batches of 4, 4, 2 stacked."
 },
 "w8a:5": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Pytorch Data Augmentation using Torchvision",
    "url": "https://www.youtube.com/watch?v=Zvd276j9sZ8",
    "m": 10,
    "why": "Shows flips and crops applied per sample at read time.",
    "yt": {
     "id": "Zvd276j9sZ8",
     "ch": "Aladdin Persson"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "torchvision: Transforming and augmenting images (pytorch.org)",
    "url": "https://docs.pytorch.org/vision/stable/transforms.html",
    "m": 8,
    "why": "Shows the transform families and where RandomCrop sits."
   },
   {
    "kind": "read",
    "req": false,
    "label": "numpy.pad (NumPy docs)",
    "url": "https://numpy.org/doc/stable/reference/generated/numpy.pad.html",
    "m": 4,
    "why": "Shows pad_width per axis, so only H and W are padded."
   }
  ],
  "figs": [],
  "figIdea": "A 32x32 image inside its 40x40 padded frame with three example crop windows."
 },
 "w8b:0": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "StatQuest, The SoftMax Derivative, Step-by-Step",
    "url": "https://www.youtube.com/watch?v=M59JElEPgIg",
    "m": 8,
    "why": "Walks the derivative of softmax slowly, including the off-diagonal terms.",
    "yt": {
     "id": "M59JElEPgIg",
     "ch": "StatQuest with Josh Starmer"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Eli Bendersky, The Softmax function and its derivative",
    "url": "https://eli.thegreenplace.net/2016/the-softmax-function-and-its-derivative/",
    "m": 12,
    "why": "The Jacobian derivation in full; skip the intro."
   }
  ],
  "figIdea": "A 3x3 heat map of J = diag(p) - p p^T for p = [0.7, 0.2, 0.1], diagonal positive, off-diagonal negative, row sums annotated as 0."
 },
 "w8b:1": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Patrick Loeber, PyTorch Tutorial 11, Softmax and Cross Entropy",
    "url": "https://www.youtube.com/watch?v=7q7E91pHoW4",
    "m": 19,
    "why": "The loss section, and the note that F.cross_entropy takes raw logits.",
    "yt": {
     "id": "7q7E91pHoW4",
     "ch": "Patrick Loeber"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "StatQuest, Neural Networks Part 6, Cross Entropy",
    "url": "https://www.youtube.com/watch?v=6ArSys5qHAU",
    "m": 10,
    "why": "Why the gradient keeps moving where squared error stalls.",
    "yt": {
     "id": "6ArSys5qHAU",
     "ch": "StatQuest with Josh Starmer"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Dive into Deep Learning, 4.1 Softmax Regression",
    "url": "https://d2l.ai/chapter_linear-classification/softmax-regression.html",
    "m": 12,
    "why": "The log-likelihood section shows the derivative as softmax minus label."
   },
   {
    "kind": "read",
    "req": false,
    "label": "PyTorch docs, torch.nn.functional.cross_entropy",
    "url": "https://docs.pytorch.org/docs/stable/generated/torch.nn.functional.cross_entropy.html",
    "m": 4,
    "why": "Confirms the input is unnormalised logits, the fused form you build in module 04."
   }
  ],
  "figs": [
   "softmaxCrossEntropy"
  ],
  "figIdea": "Reuse softmaxCrossEntropy and add an arrow on each logit bar showing p_j - y_j, pushing the true class up and the others down."
 },
 "w8b:2": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "StatQuest, Neural Networks Part 6, Cross Entropy",
    "url": "https://www.youtube.com/watch?v=6ArSys5qHAU",
    "m": 10,
    "why": "Shows the cross-entropy gradient staying large where squared error flattens.",
    "yt": {
     "id": "6ArSys5qHAU",
     "ch": "StatQuest with Josh Starmer"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Karpathy, makemore Part 3, activations and gradients",
    "url": "https://www.youtube.com/watch?v=P6sfmUTpUmc",
    "m": 15,
    "why": "Saturated tanh and the initial loss, the same flat-gradient failure in practice.",
    "yt": {
     "id": "P6sfmUTpUmc",
     "ch": "Andrej Karpathy"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Nielsen, Neural Networks and Deep Learning, ch. 3",
    "url": "http://neuralnetworksanddeeplearning.com/chap3.html",
    "m": 15,
    "why": "The cross-entropy section: learning slowdown and the derivation of delta = a - y."
   }
  ],
  "figIdea": "Two curves versus z for target y = 1: gradient size of MSE (a hump that dies on the left) and of CE (flat at about 1 on the left)."
 },
 "w8b:3": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "StatQuest, Maximum Likelihood, clearly explained",
    "url": "https://www.youtube.com/watch?v=XepXtl9YKwc",
    "m": 7,
    "why": "Likelihood as a product, the idea behind summing log probabilities.",
    "yt": {
     "id": "XepXtl9YKwc",
     "ch": "StatQuest with Josh Starmer"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Dive into Deep Learning, 4.1 Softmax Regression",
    "url": "https://d2l.ai/chapter_linear-classification/softmax-regression.html",
    "m": 10,
    "why": "Log-likelihood and the information-theory section."
   },
   {
    "kind": "read",
    "req": false,
    "label": "CS231n, Linear classification",
    "url": "https://cs231n.github.io/linear-classify/",
    "m": 8,
    "why": "The information theory and probabilistic views of the softmax classifier."
   }
  ],
  "figIdea": "Plot of -log p versus p on (0, 1] with the gradient 1 - p drawn under it and a marked point at p = 0.01."
 },
 "w8c:0": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "DeepLearningAI, Vanishing/Exploding Gradients (C2W1L10)",
    "url": "https://www.youtube.com/watch?v=qhXZsFVxGKo",
    "m": 7,
    "why": "Shows the product of per-layer factors in a deep net and why it shrinks or grows exponentially.",
    "yt": {
     "id": "qhXZsFVxGKo",
     "ch": "DeepLearningAI"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "deeplizard, Vanishing and exploding gradient explained",
    "url": "https://www.youtube.com/watch?v=qO_NLVjD6zE",
    "m": 8,
    "why": "A second telling of the same product, with the backprop picture.",
    "yt": {
     "id": "qO_NLVjD6zE",
     "ch": "deeplizard"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Dive into Deep Learning, Numerical Stability and Initialization (4.4.1, A Product over Layers)",
    "url": "https://d2l.ai/chapter_multilayer-perceptrons/numerical-stability-and-init.html",
    "m": 10,
    "why": "The same matrix product written out, with the sigmoid derivative plot."
   }
  ],
  "figIdea": "A chain of L boxes, each labelled with a Jacobian J_l, with a bar under each stage showing the surviving gradient size 1, 1/4, 1/16, ... on a log scale, ending near zero at layer 0."
 },
 "w8c:1": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "DataMListic, Why Residual Connections (ResNet) Work",
    "url": "https://www.youtube.com/watch?v=Gey9CG6R6w8",
    "m": 5,
    "why": "Short derivation of the 1 + F' gradient and the unrolled sum.",
    "yt": {
     "id": "Gey9CG6R6w8",
     "ch": "DataMListic"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Steve Brunton, Residual Networks (ResNet), skim for the skip-block derivative",
    "url": "https://www.youtube.com/watch?v=w1UsKanMatM",
    "m": 18,
    "why": "Differentiates the skip block on the board.",
    "yt": {
     "id": "w1UsKanMatM",
     "ch": "Steve Brunton"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "He et al., Identity Mappings in Deep Residual Networks, Section 2",
    "url": "https://arxiv.org/abs/1603.05027",
    "m": 10,
    "why": "The forward unrolling and the backward equation with the 1 + term, from the source."
   },
   {
    "kind": "read",
    "req": false,
    "label": "Dive into Deep Learning, Residual Networks (7.4.1 and 7.4.2)",
    "url": "https://d2l.ai/chapter_convolutional-modern/resnet.html",
    "m": 8,
    "why": "Function classes and depth, then the residual block in code."
   }
  ],
  "figIdea": "A column of three blocks. Each block draws the x line passing straight down on the left (labelled 1) and F on the right (labelled F'), summed at a plus node. Colour the left path to show the gradient flowing back unchanged, and show the unrolled sum x_L = x_0 + F_0 + F_1 + F_2 beside it."
 },
 "w8c:2": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Machine Learning Studio, PostLN, PreLN and ResiDual Transformers",
    "url": "https://www.youtube.com/watch?v=RsuSOylfN2I",
    "m": 8,
    "why": "Draws both block layouts side by side and says where each puts the norm.",
    "yt": {
     "id": "RsuSOylfN2I",
     "ch": "Machine Learning Studio"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Karpathy, Let's build GPT, find the Block class with x = x + self.sa(self.ln1(x))",
    "url": "https://www.youtube.com/watch?v=kCc8FmEb1nY",
    "m": 10,
    "why": "Pre-norm in working code. Not a whole video: jump to where he writes the transformer Block.",
    "yt": {
     "id": "kCc8FmEb1nY",
     "ch": "Andrej Karpathy"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Xiong et al., On Layer Normalization in the Transformer Architecture",
    "url": "https://arxiv.org/abs/2002.04745",
    "m": 10,
    "why": "The gradient-at-initialisation result for post-norm and the per-layer gradient figure for pre-norm."
   }
  ],
  "figIdea": "Two side-by-side transformer blocks. Left (post-norm): the skip line enters a plus node, then LN sits after it on the main path. Right (pre-norm): LN sits on the branch before attention or MLP, and the main path runs plus-to-plus with no LN. Mark the identity gradient path in red on both so the LN on the left visibly interrupts it."
 },
 "w8d:0": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Socratica, SQL joins explained",
    "url": "https://www.youtube.com/watch?v=9yeOJ0ZMUYw",
    "m": 11,
    "why": "Inner, left and the matched pairs, drawn.",
    "yt": {
     "id": "9yeOJ0ZMUYw",
     "ch": "Socratica"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Anton Putra, 6 SQL joins you must know",
    "url": "https://www.youtube.com/watch?v=Yh4CrPHVBdE",
    "m": 10,
    "why": "Animated variants plus practice.",
    "yt": {
     "id": "Yh4CrPHVBdE",
     "ch": "Anton Putra"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "SQLBolt lesson 6, multi-table queries with JOINs",
    "url": "https://sqlbolt.com/lesson/select_queries_with_joins",
    "m": 10,
    "why": "Interactive inner join exercises."
   },
   {
    "kind": "read",
    "req": false,
    "label": "SQLBolt lesson 7, OUTER JOINs",
    "url": "https://sqlbolt.com/lesson/select_queries_with_outer_joins",
    "m": 10,
    "why": "The NULL rows a left join keeps."
   }
  ],
  "figIdea": "Two small tables with lines for matched pairs, one child with a dashed line to nothing, marked as the LEFT JOIN null row."
 },
 "w8d:1": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Caleb Curry, ON DELETE SET NULL and CASCADE",
    "url": "https://www.youtube.com/watch?v=xDti3Y66Naw",
    "m": 6,
    "why": "Oracle syntax, same standard SQL clause.",
    "yt": {
     "id": "xDti3Y66Naw",
     "ch": "Caleb Curry"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Bro Code, MySQL ON DELETE",
    "url": "https://www.youtube.com/watch?v=vANfY96ccOY",
    "m": 8,
    "why": "The same idea in MySQL.",
    "yt": {
     "id": "vANfY96ccOY",
     "ch": "Bro Code"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "SQLite, Foreign Key Support, 4.3 ON DELETE and ON UPDATE actions",
    "url": "https://www.sqlite.org/foreignkeys.html",
    "m": 10,
    "why": "The engine used in the build; note it is off by default."
   },
   {
    "kind": "read",
    "req": false,
    "label": "PostgreSQL docs, 5.5 Constraints, foreign keys",
    "url": "https://www.postgresql.org/docs/current/ddl-constraints.html",
    "m": 8,
    "why": "RESTRICT, CASCADE and SET NULL in PostgreSQL."
   }
  ],
  "figIdea": "A four-level tree (workspace, channels, messages, attachments) with the deleted node red and the cascade spreading downward."
 },
 "w8d:2": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "The Magic of SQL, nested loop, hash and merge joins",
    "url": "https://www.youtube.com/watch?v=pJWCwfv983Q",
    "m": 16,
    "why": "The hash join section is the reverse index idea.",
    "yt": {
     "id": "pJWCwfv983Q",
     "ch": "The Magic of SQL"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Use The Index, Luke, improving join performance",
    "url": "https://use-the-index-luke.com/sql/join",
    "m": 8,
    "why": "Nested loops, then hash join and sort merge."
   },
   {
    "kind": "read",
    "req": false,
    "label": "Python docs, sqlite3 tutorial",
    "url": "https://docs.python.org/3/library/sqlite3.html",
    "m": 10,
    "why": "The module the build uses."
   }
  ],
  "figIdea": "A table of FK pairs on the left flipped into a parent -> [children] dict on the right, with the build pass as one arrow."
 },
 "w8d:3": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "NeetCode, Walls and Gates, multi-source BFS",
    "url": "https://www.youtube.com/watch?v=e69C6xhiSQE",
    "m": 12,
    "why": "Focus on pushing every source into the queue first.",
    "yt": {
     "id": "e69C6xhiSQE",
     "ch": "NeetCode"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "codestorywithMIK, multi-source BFS",
    "url": "https://www.youtube.com/watch?v=M7Lp0Uz-2xE",
    "m": 10,
    "why": "The first part, the what and why.",
    "yt": {
     "id": "M7Lp0Uz-2xE",
     "ch": "codestorywithMIK"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "PostgreSQL docs, 7.8 WITH queries, recursive queries",
    "url": "https://www.postgresql.org/docs/current/queries-with.html",
    "m": 15,
    "why": "The same traversal written in SQL."
   },
   {
    "kind": "read",
    "req": false,
    "label": "SQLite, the WITH clause, recursive common table expressions",
    "url": "https://www.sqlite.org/lang_with.html",
    "m": 10,
    "why": "Recursive CTEs in the engine used in the build."
   }
  ],
  "figIdea": "The row graph with seeds highlighted and a BFS frontier spreading downward through children, visited rows greyed."
 },
 "w9a:0": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Karpathy, The spelled-out intro to neural networks and backpropagation: building micrograd",
    "url": "https://www.youtube.com/watch?v=VMj-3S1tku0",
    "m": 30,
    "why": "Watch only the stretch where backward() is automated with a topological sort and the _backward closures; compare it with TrenTorch's pending-count version.",
    "yt": {
     "id": "VMj-3S1tku0",
     "ch": "Andrej Karpathy"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "micrograd engine.py (Karpathy, GitHub)",
    "url": "https://github.com/karpathy/micrograd/blob/master/micrograd/engine.py",
    "m": 10,
    "why": "The whole file: the += in every _backward, and build_topo as DFS post-order where TrenTorch counts consumers."
   }
  ],
  "figIdea": "The graph for z = x*y + x with a table beside it: pending count per node before backward (x: 2, a: 1), and the order nodes are popped."
 },
 "w9a:1": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Karpathy, The spelled-out intro to neural networks and backpropagation: building micrograd",
    "url": "https://www.youtube.com/watch?v=VMj-3S1tku0",
    "m": 10,
    "why": "Watch the stretch where add, mul and tanh each get a one-line backward; compare with your apply methods.",
    "yt": {
     "id": "VMj-3S1tku0",
     "ch": "Andrej Karpathy"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "micrograd engine.py (Karpathy, GitHub)",
    "url": "https://github.com/karpathy/micrograd/blob/master/micrograd/engine.py",
    "m": 5,
    "why": "__add__, __mul__ and relu: each _backward is one line to compare with your apply."
   }
  ],
  "figIdea": ""
 },
 "w9a:2": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Bro Code, Learn NumPy broadcasting in 6 minutes",
    "url": "https://www.youtube.com/watch?v=P67wiuTx7l0",
    "m": 7,
    "why": "The forward broadcast rule that your reducer must invert by summing.",
    "yt": {
     "id": "P67wiuTx7l0",
     "ch": "Bro Code"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "numpy.matmul (NumPy docs)",
    "url": "https://numpy.org/doc/stable/reference/generated/numpy.matmul.html",
    "m": 8,
    "why": "Notes on stacks of matrices and 1D operands: the same rules your backward must invert."
   },
   {
    "kind": "read",
    "req": false,
    "label": "Broadcasting (NumPy docs)",
    "url": "https://numpy.org/doc/stable/user/basics.broadcasting.html",
    "m": 8,
    "why": "The forward rule whose inverse is the sum in _reduce_broadcast_grad."
   }
  ],
  "figIdea": "X (B, m, k), W (k, n), g (B, m, n) as blocks, with the per-batch dW (B, k, n) collapsing to (k, n) through a sum over the batch axis."
 },
 "w9a:3": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Karpathy, Building makemore Part 4: Becoming a Backprop Ninja",
    "url": "https://www.youtube.com/watch?v=q8SA3rM6ckI",
    "m": 20,
    "why": "Watch the cross-entropy backward where dlogits = softmax minus one-hot, divided by the batch size.",
    "yt": {
     "id": "q8SA3rM6ckI",
     "ch": "Andrej Karpathy"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "CS231n, Linear classification: numeric stability (Stanford)",
    "url": "https://cs231n.github.io/linear-classify/",
    "m": 5,
    "why": "Subtract the max before exp."
   }
  ],
  "figIdea": ""
 },
 "w9a:4": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Welch Labs, Neural Networks Demystified, Part 5: Numerical Gradient Checking",
    "url": "https://www.youtube.com/watch?v=pHMzNW8Agq4",
    "m": 5,
    "why": "A gradient check written in code and run against the analytic gradient.",
    "yt": {
     "id": "pHMzNW8Agq4",
     "ch": "Welch Labs"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Gradcheck mechanics (PyTorch docs)",
    "url": "https://docs.pytorch.org/docs/stable/notes/gradcheck.html",
    "m": 10,
    "why": "How PyTorch compares numerical and analytical Jacobians and why it wants double precision."
   }
  ],
  "figIdea": ""
 },
 "w9a:5": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "PyTorch Foundation, The Fundamentals of Autograd",
    "url": "https://www.youtube.com/watch?v=M0fX15_-xrY",
    "m": 15,
    "why": "requires_grad, grad_fn, and turning autograd off.",
    "yt": {
     "id": "M0fX15_-xrY",
     "ch": "PyTorch Foundation"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Elliot Waite, PyTorch Autograd Explained",
    "url": "https://www.youtube.com/watch?v=MswxJw-8PvE",
    "m": 14,
    "why": "What grad_fn and leaf tensors look like in real PyTorch, to compare with your _grad_fn.",
    "yt": {
     "id": "MswxJw-8PvE",
     "ch": "Elliot Waite"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Autograd mechanics (PyTorch docs)",
    "url": "https://docs.pytorch.org/docs/stable/notes/autograd.html",
    "m": 15,
    "why": "Locally disabling gradient computation, and saved tensors."
   }
  ],
  "figIdea": "The same three-node graph drawn normally and with the region inside no_grad greyed out and no _grad_fn on its outputs."
 },
 "w9b:0": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "3Blue1Brown, Backpropagation, intuitively",
    "url": "https://www.youtube.com/watch?v=Ilg3gGewQ5U",
    "m": 13,
    "why": "The chain rule as gradient flowing back through a network.",
    "yt": {
     "id": "Ilg3gGewQ5U",
     "ch": "3Blue1Brown"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Karpathy, building micrograd (first 50 minutes)",
    "url": "https://www.youtube.com/watch?v=VMj-3S1tku0",
    "m": 50,
    "why": "Manual backprop on a graph, with fan-out accumulation.",
    "yt": {
     "id": "VMj-3S1tku0",
     "ch": "Andrej Karpathy"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "CS231n, Backpropagation, Intuitions",
    "url": "https://cs231n.github.io/optimization-2/",
    "m": 12,
    "why": "Compound expressions and patterns in backward flow."
   }
  ],
  "figIdea": "A small computation graph with forward values in black and backward gradients in colour on each edge, a fan-out node showing two arrows summing."
 },
 "w9b:1": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "3Blue1Brown, Backpropagation calculus",
    "url": "https://www.youtube.com/watch?v=tIeHLnjs5U8",
    "m": 11,
    "why": "The chain rule applied layer by layer.",
    "yt": {
     "id": "tIeHLnjs5U8",
     "ch": "3Blue1Brown"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Karpathy, makemore part 4, backprop ninja",
    "url": "https://www.youtube.com/watch?v=q8SA3rM6ckI",
    "m": 20,
    "why": "The linear-layer backward derived from shapes.",
    "yt": {
     "id": "q8SA3rM6ckI",
     "ch": "Andrej Karpathy"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "CS231n, Backpropagation, Intuitions",
    "url": "https://cs231n.github.io/optimization-2/",
    "m": 10,
    "why": "Matrix-matrix multiply gradient and the work-with-dimensions tip."
   },
   {
    "kind": "read",
    "req": false,
    "label": "The Matrix Calculus You Need For Deep Learning",
    "url": "https://explained.ai/matrix-calculus/",
    "m": 15,
    "why": "Why X^T and W^T appear, from the Jacobian."
   }
  ],
  "figIdea": "The forward matmul drawn as X, W, Y blocks with shapes; underneath the same blocks with dY entering and dX, dW leaving, each labelled with its transpose product."
 },
 "w9b:2": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Karpathy, building micrograd (tanh and relu backward)",
    "url": "https://www.youtube.com/watch?v=VMj-3S1tku0",
    "m": 25,
    "why": "The backward closures for tanh and relu.",
    "yt": {
     "id": "VMj-3S1tku0",
     "ch": "Andrej Karpathy"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "CS231n, Neural Networks Part 1",
    "url": "https://cs231n.github.io/neural-networks-1/",
    "m": 10,
    "why": "Sigmoid and ReLU drawbacks."
   },
   {
    "kind": "read",
    "req": false,
    "label": "Nielsen, Neural Networks and Deep Learning, ch. 2",
    "url": "http://neuralnetworksanddeeplearning.com/chap2.html",
    "m": 12,
    "why": "The four backprop equations, BP1 and BP2."
   }
  ],
  "figIdea": "Z, mask and dH matrices side by side with the elementwise product dZ, zeroed entries shaded."
 },
 "w9b:3": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "StatQuest, Neural Networks Pt. 2, Backpropagation Main Ideas",
    "url": "https://www.youtube.com/watch?v=IN2XmBhILt4",
    "m": 18,
    "why": "A full backward pass with numbers.",
    "yt": {
     "id": "IN2XmBhILt4",
     "ch": "StatQuest with Josh Starmer"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Karpathy, makemore part 4 (a two-layer backward in code)",
    "url": "https://www.youtube.com/watch?v=q8SA3rM6ckI",
    "m": 30,
    "why": "The same calculation as code, first third.",
    "yt": {
     "id": "q8SA3rM6ckI",
     "ch": "Andrej Karpathy"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Dive into Deep Learning, 5.3 Backward Propagation",
    "url": "https://d2l.ai/chapter_multilayer-perceptrons/backprop.html",
    "m": 12,
    "why": "The one-hidden-layer worked derivation."
   }
  ],
  "figIdea": "The two-layer network drawn left to right with forward values above and backward gradients below each node, the dead unit greyed out."
 },
 "w9b:4": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Karpathy, makemore part 4 (manual gradients against PyTorch)",
    "url": "https://www.youtube.com/watch?v=q8SA3rM6ckI",
    "m": 20,
    "why": "The cmp helper that checks each gradient.",
    "yt": {
     "id": "q8SA3rM6ckI",
     "ch": "Andrej Karpathy"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "CS231n, Neural Networks Part 3, gradient checks",
    "url": "https://cs231n.github.io/neural-networks-3/",
    "m": 8,
    "why": "Centred formula and relative error."
   }
  ],
  "figIdea": "A parabola with the tangent and the secant through w-e and w+e, showing the centred secant is nearly parallel to the tangent."
 },
 "w9c:0": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "AI Coffee Break, Positional embeddings in transformers explained",
    "url": "https://www.youtube.com/watch?v=1biZfFLPRSY",
    "m": 10,
    "why": "Shows why attention loses order and what adding a position vector changes.",
    "yt": {
     "id": "1biZfFLPRSY",
     "ch": "AI Coffee Break with Letitia"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Jay Alammar, The Illustrated Transformer (positional encoding section)",
    "url": "https://jalammar.github.io/illustrated-transformer/",
    "m": 5,
    "why": "The picture of position vectors added to embeddings."
   },
   {
    "kind": "read",
    "req": false,
    "label": "Vaswani et al., Attention Is All You Need, section 3.5",
    "url": "https://arxiv.org/abs/1706.03762",
    "m": 4,
    "why": "The original statement of why position is needed."
   }
  ],
  "figIdea": "Two rows of three token boxes (dog bites man, man bites dog) feeding the same attention box, with the output for 'bites' drawn identical. Then the same picture with p_1, p_2, p_3 added to the embeddings and the two outputs now different."
 },
 "w9c:1": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "CodeEmporium, Positional encoding in transformer neural networks explained",
    "url": "https://www.youtube.com/watch?v=ZMxVe-HK174",
    "m": 12,
    "why": "Walks the sine and cosine formula and the frequency ladder.",
    "yt": {
     "id": "ZMxVe-HK174",
     "ch": "CodeEmporium"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "ExplainingAI, Sinusoidal positional encoding explained",
    "url": "https://www.youtube.com/watch?v=dWkm4nFikgM",
    "m": 21,
    "why": "Slower treatment, including why a shift is linear.",
    "yt": {
     "id": "dWkm4nFikgM",
     "ch": "ExplainingAI"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Kazemnejad, Transformer Architecture: The Positional Encoding",
    "url": "https://kazemnejad.com/blog/transformer_architecture_positional_encoding/",
    "m": 10,
    "why": "The intuition and the relative-position argument in one page."
   }
  ],
  "figIdea": "A grid with positions 0 to 63 on the x-axis and dimension index on the y-axis, coloured by value: left columns flicker fast, right columns drift slowly. Beside it, one (sin, cos) pair as a point on a circle, with a shift of k drawn as a rotation arc of w k."
 },
 "w9c:2": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Efficient NLP, Rotary positional embeddings: combining absolute and relative",
    "url": "https://www.youtube.com/watch?v=o29P0Kpobz0",
    "m": 12,
    "why": "Derives the rotation and the m - n result step by step.",
    "yt": {
     "id": "o29P0Kpobz0",
     "ch": "Efficient NLP"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Jia-Bin Huang, How Rotary Position Embedding supercharges modern LLMs",
    "url": "https://www.youtube.com/watch?v=SMBkImDWOyQ",
    "m": 14,
    "why": "A second angle with pictures of the rotating pairs.",
    "yt": {
     "id": "SMBkImDWOyQ",
     "ch": "Jia-Bin Huang"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "EleutherAI, Rotary Embeddings: A Relative Revolution",
    "url": "https://blog.eleuther.ai/rotary-embeddings/",
    "m": 12,
    "why": "The derivation and an implementation."
   },
   {
    "kind": "read",
    "req": false,
    "label": "Su et al., RoFormer (abstract and section 3)",
    "url": "https://arxiv.org/abs/2104.09864",
    "m": 8,
    "why": "The primary source for the formulation."
   }
  ],
  "figIdea": "A 2D plane with q and k as arrows. Left panel: positions (3, 1), arrows rotated by 3 theta and 1 theta with the gap 2 theta marked. Right panel: positions (8, 6), both arrows turned further, same 2 theta gap, same dot product."
 },
 "w10a:0": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Patrick Loeber, PyTorch Tutorial 06 - Training Pipeline: Model, Loss, and Optimizer",
    "url": "https://www.youtube.com/watch?v=VVDHU_TWwUg",
    "m": 15,
    "why": "whole video; watch for the point where the hand-written update is replaced by torch.optim.SGD and zero_grad, which is the object you are building",
    "yt": {
     "id": "VVDHU_TWwUg",
     "ch": "Patrick Loeber"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "PyTorch docs, torch.optim",
    "url": "https://docs.pytorch.org/docs/2.15/optim.html",
    "m": 10,
    "why": "How to use an optimizer, and Base class (zero_grad, state_dict, param_groups): the interface your Optimizer is a small copy of"
   },
   {
    "kind": "read",
    "req": false,
    "label": "TrenTorch, TrenTorch_CLI/data/src/07_optimizers, 07_optimizers.py (TrenTorch module source)",
    "url": "https://github.com/TrenTorch/TrenTorch/blob/TrenTorch-Dev/TrenTorch_CLI/data/src/07_optimizers/07_optimizers.py",
    "m": 10,
    "why": "class Optimizer, _ExtractGradientMixin and class SGD, plus the unit tests under them"
   }
  ],
  "figIdea": "Class diagram: Optimizer (params, zero_grad, step, _extract_gradient) with SGD, Adam, AdamW under it, and an arrow from p.grad through _extract_gradient to the update of p.data."
 },
 "w10a:1": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Eureka Learnings, MOMENTUM OPTIMIZER implementation FROM SCRATCH",
    "url": "https://www.youtube.com/watch?v=TbdNCBR1Q2g",
    "m": 7,
    "why": "whole video, code-level; compare its buffer update line with the module's v <- mu*v + g and check whether it uses the (1 - mu) form (small channel, unreviewed: a second reading of the code, not an authority)",
    "yt": {
     "id": "TbdNCBR1Q2g",
     "ch": "Eureka Learnings"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "PyTorch docs, torch.optim.SGD",
    "url": "https://docs.pytorch.org/docs/2.15/generated/torch.optim.SGD.html",
    "m": 8,
    "why": "the pseudocode box: weight_decay, momentum, dampening, nesterov, and what b_1 is on the first step; the contract your SGD should match"
   }
  ],
  "figIdea": "Table of two columns across 3 steps for a single parameter: g_t, v_t, p_t, filled in by the exercise, so the buffer is visible as a number rather than an idea."
 },
 "w10a:2": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Deep Learning with Yacine, AdamW Optimizer from Scratch in Python",
    "url": "https://www.youtube.com/watch?v=PTRk4vNcM-g",
    "m": 21,
    "why": "whole video; it writes the moment buffers, bias correction and the decoupled decay line in code, so read it against your own step()",
    "yt": {
     "id": "PTRk4vNcM-g",
     "ch": "Deep Learning with Yacine"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "PyTorch docs, torch.optim.Adam",
    "url": "https://docs.pytorch.org/docs/2.15/generated/torch.optim.Adam.html",
    "m": 8,
    "why": "the pseudocode box: compare line by line with your _update_moments and step (note where eps sits, and the amsgrad branch you are not building)"
   },
   {
    "kind": "read",
    "req": false,
    "label": "PyTorch docs, torch.optim.AdamW",
    "url": "https://docs.pytorch.org/docs/2.15/generated/torch.optim.AdamW.html",
    "m": 6,
    "why": "the pseudocode box: the decay line sits before the moment updates and is separate from g"
   }
  ],
  "figIdea": "Dataflow for one parameter: g -> (m, v buffers) -> bias correction -> divide -> p, with AdamW's decay drawn as a second arrow straight into p that bypasses m and v."
 },
 "w10a:3": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "PyTorch Foundation, Training with PyTorch",
    "url": "https://www.youtube.com/watch?v=jF43_wj_DCQ",
    "m": 15,
    "why": "whole video: the training loop, loss, optimizer, and the epoch structure",
    "yt": {
     "id": "jF43_wj_DCQ",
     "ch": "PyTorch Foundation"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Andrej Karpathy, Building makemore Part 2: MLP",
    "url": "https://www.youtube.com/watch?v=TCH_1BHY58I",
    "m": 76,
    "why": "whole video is 76 minutes; look for the minibatch training loop, the learning-rate search and the train/dev split, and skip the rest if short on time",
    "yt": {
     "id": "TCH_1BHY58I",
     "ch": "Andrej Karpathy"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Andrej Karpathy, A Recipe for Training Neural Networks",
    "url": "https://karpathy.github.io/2019/04/25/recipe/",
    "m": 20,
    "why": "Set up the end-to-end training/evaluation skeleton, Overfit one batch, verify loss at init"
   },
   {
    "kind": "read",
    "req": false,
    "label": "PyTorch tutorials, Learn the Basics, Optimizing Model Parameters",
    "url": "https://docs.pytorch.org/tutorials/beginner/basics/optimization_tutorial.html",
    "m": 10,
    "why": "Optimization loop, Loss function, Optimizer, and the full implementation"
   }
  ],
  "figIdea": "A loop diagram: data, forward, loss, backward, step with .grad buffers shown filling and being cleared, and the scheduler and clip as two small boxes between backward and step."
 },
 "w10a:4": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "PyTorch Foundation, The Fundamentals of Autograd",
    "url": "https://www.youtube.com/watch?v=M0fX15_-xrY",
    "m": 15,
    "why": "whole video; the map from your tape and backward to requires_grad, .grad and the optimizer step",
    "yt": {
     "id": "M0fX15_-xrY",
     "ch": "PyTorch Foundation"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "PyTorch Foundation, Training with PyTorch",
    "url": "https://www.youtube.com/watch?v=jF43_wj_DCQ",
    "m": 15,
    "why": "whole video (reused from the loop subtopic); watch the model, optimizer and loss definitions as the map to torch.nn and torch.optim",
    "yt": {
     "id": "jF43_wj_DCQ",
     "ch": "PyTorch Foundation"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "PyTorch tutorials, Jeremy Howard, What is torch.nn really?",
    "url": "https://docs.pytorch.org/tutorials/beginner/nn_tutorial.html",
    "m": 30,
    "why": "Start from a plain-NumPy-style network, then replace each hand-written piece with nn.Module, optim, Dataset, DataLoader in turn"
   },
   {
    "kind": "read",
    "req": false,
    "label": "PyTorch docs, torch.optim",
    "url": "https://docs.pytorch.org/docs/2.15/optim.html",
    "m": 8,
    "why": "optimizer.state_dict and param_groups, to compare with your get_state/set_state"
   }
  ],
  "figIdea": "Two columns: TrenTorch names on the left, torch names on the right, with arrows (Tensor.backward to autograd, SGD to torch.optim.SGD, DataLoader to utils.data) and the transpose marked on the Linear arrow."
 },
 "w10b:0": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "StatQuest with Josh Starmer, Stochastic Gradient Descent, Clearly Explained!!!",
    "url": "https://www.youtube.com/watch?v=vMh0zPT0tLI",
    "m": 11,
    "why": "whole video",
    "yt": {
     "id": "vMh0zPT0tLI",
     "ch": "StatQuest with Josh Starmer"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "StatQuest with Josh Starmer, Gradient Descent, Step-by-Step",
    "url": "https://www.youtube.com/watch?v=sDv4f4s2SB8",
    "m": 24,
    "why": "whole video; the step-size = slope x learning rate segment",
    "yt": {
     "id": "sDv4f4s2SB8",
     "ch": "StatQuest with Josh Starmer"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Dive into Deep Learning, 12.4 Stochastic Gradient Descent",
    "url": "https://d2l.ai/chapter_optimization/sgd.html",
    "m": 12,
    "why": "Stochastic Gradient Updates and Dynamic Learning Rate"
   },
   {
    "kind": "read",
    "req": false,
    "label": "torch.optim.SGD",
    "url": "https://docs.pytorch.org/docs/stable/generated/torch.optim.SGD.html",
    "m": 4,
    "why": "the algorithm box at the top"
   }
  ],
  "figIdea": "A contour plot with a smooth full-batch path versus a jittery minibatch path reaching the same region."
 },
 "w10b:1": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "StatQuest with Josh Starmer, Gradient Descent, Step-by-Step",
    "url": "https://www.youtube.com/watch?v=sDv4f4s2SB8",
    "m": 24,
    "why": "the parts showing step size changing with the slope and learning rate (reuse of the session's earlier video; start at the learning-rate segment)",
    "yt": {
     "id": "sDv4f4s2SB8",
     "ch": "StatQuest with Josh Starmer"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Dive into Deep Learning, 12.3 Gradient Descent",
    "url": "https://d2l.ai/chapter_optimization/gd.html",
    "m": 12,
    "why": "Learning Rate, and Multivariate Gradient Descent, then Preconditioning"
   },
   {
    "kind": "read",
    "req": false,
    "label": "Why Momentum Really Works",
    "url": "https://distill.pub/2017/momentum/",
    "m": 10,
    "why": "Gradient Descent and its pathological curvature, and the discussion of the step-size bound"
   }
  ],
  "figIdea": "Three trajectories on an elongated bowl: lr small (slow crawl), lr moderate (zig-zag converging), lr above the cap (spiral outward)."
 },
 "w10b:2": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "DeepLearningAI, Gradient Descent With Momentum (C2W2L06)",
    "url": "https://www.youtube.com/watch?v=k8fTYJPd3_I",
    "m": 10,
    "why": "whole video",
    "yt": {
     "id": "k8fTYJPd3_I",
     "ch": "DeepLearningAI"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "MIT OpenCourseWare, 23. Accelerating Gradient Descent (Use Momentum)",
    "url": "https://www.youtube.com/watch?v=wrEcHhoJxjM",
    "m": 50,
    "why": "the heavy-ball derivation; a full lecture, watch only if you want the rigorous version",
    "yt": {
     "id": "wrEcHhoJxjM",
     "ch": "MIT OpenCourseWare"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Why Momentum Really Works",
    "url": "https://distill.pub/2017/momentum/",
    "m": 15,
    "why": "Momentum and the first sections with the interactive demo"
   },
   {
    "kind": "read",
    "req": false,
    "label": "Dive into Deep Learning, 12.6 Momentum",
    "url": "https://d2l.ai/chapter_optimization/momentum.html",
    "m": 12,
    "why": "Momentum Method, effective sample weight"
   }
  ],
  "figIdea": "The elongated-bowl contour with plain SGD zig-zagging and the momentum path cutting straight down the valley."
 },
 "w10b:3": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "DeepLearningAI, Adam Optimization Algorithm (C2W2L08)",
    "url": "https://www.youtube.com/watch?v=JXQT_vxqwIs",
    "m": 8,
    "why": "whole video",
    "yt": {
     "id": "JXQT_vxqwIs",
     "ch": "DeepLearningAI"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "DeepBean, Optimization for Deep Learning (Momentum, RMSprop, AdaGrad, Adam)",
    "url": "https://www.youtube.com/watch?v=NE88eqLngkg",
    "m": 16,
    "why": "whole video; compares the four rules on one slide",
    "yt": {
     "id": "NE88eqLngkg",
     "ch": "DeepBean"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Kingma and Ba, Adam: A Method for Stochastic Optimization",
    "url": "https://arxiv.org/abs/1412.6980",
    "m": 10,
    "why": "Section 2, the algorithm (and 2.1 update rule); skip the convergence proof"
   },
   {
    "kind": "read",
    "req": false,
    "label": "Dive into Deep Learning, 12.10 Adam",
    "url": "https://d2l.ai/chapter_optimization/adam.html",
    "m": 10,
    "why": "The Algorithm"
   }
  ],
  "figIdea": "Three bars per step for a parameter: raw gradient, m_hat, and the final step m_hat/sqrt(v_hat) staying about size 1 whatever the gradient size."
 },
 "w10c:0": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Karpathy, makemore part 3: the BatchNorm section",
    "url": "https://www.youtube.com/watch?v=P6sfmUTpUmc",
    "m": 23,
    "why": "Builds the layer, the running statistics and the train-eval switch in code.",
    "yt": {
     "id": "P6sfmUTpUmc",
     "ch": "Andrej Karpathy"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "deeplizard, Batch Normalization explained",
    "url": "https://www.youtube.com/watch?v=dXB-KQYkzNU",
    "m": 8,
    "why": "A short picture of normalise, scale and shift.",
    "yt": {
     "id": "dXB-KQYkzNU",
     "ch": "deeplizard"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Dive into Deep Learning, 8.5 Batch Normalization",
    "url": "https://d2l.ai/chapter_convolutional-modern/batch-norm.html",
    "m": 15,
    "why": "Read the layer definition, then the prediction-time moving averages."
   }
  ],
  "figIdea": "A histogram of one feature before and after normalisation, with gamma and beta shifting and scaling it again."
 },
 "w10c:1": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Microsoft Research, How does batch normalization help optimization?",
    "url": "https://www.youtube.com/watch?v=EvAVCxZJN2U",
    "m": 16,
    "why": "The authors present the smoothness result and the noise experiment.",
    "yt": {
     "id": "EvAVCxZJN2U",
     "ch": "Microsoft Research"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Santurkar et al., How Does Batch Normalization Help Optimization?",
    "url": "https://arxiv.org/abs/1805.11604",
    "m": 10,
    "why": "Abstract and introduction give the claim against covariate shift."
   },
   {
    "kind": "read",
    "req": false,
    "label": "Ioffe and Szegedy, Batch Normalization",
    "url": "https://arxiv.org/abs/1502.03167",
    "m": 10,
    "why": "The original transform and the explanation the later paper tests."
   }
  ],
  "figIdea": "Two loss-surface sketches along one direction: jagged without batch norm, smooth with it, with a step marked on each."
 },
 "w10c:2": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "DataMListic, Batch Norm vs Layer Norm",
    "url": "https://www.youtube.com/watch?v=o4chPk_S5C0",
    "m": 5,
    "why": "Shows which axis each norm averages over.",
    "yt": {
     "id": "o4chPk_S5C0",
     "ch": "DataMListic"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Dive into Deep Learning, 8.5 Batch Normalization (Discussion and Layer Normalization)",
    "url": "https://d2l.ai/chapter_convolutional-modern/batch-norm.html",
    "m": 10,
    "why": "Regularisation, batch size and where layer norm differs."
   },
   {
    "kind": "read",
    "req": false,
    "label": "Ba, Kiros, Hinton, Layer Normalization",
    "url": "https://arxiv.org/abs/1607.06450",
    "m": 5,
    "why": "Abstract and section 3 define the per-example statistics."
   }
  ],
  "figIdea": "A matrix of batch by features with a box over a column (batch norm) and a box over a row (layer norm)."
 },
 "w10d:0": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Spanning Tree, Understanding B-Trees: The Data Structure Behind Modern Databases",
    "url": "https://www.youtube.com/watch?v=K1a2Bk8NrYQ",
    "m": 13,
    "why": "Shows the fan-out and the page-per-level lookup you compute in the exercise.",
    "yt": {
     "id": "K1a2Bk8NrYQ",
     "ch": "Spanning Tree"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Hello Interview, DB Indexing in System Design Interviews (the B-tree part)",
    "url": "https://www.youtube.com/watch?v=BHCSL_ZifI0",
    "m": 15,
    "why": "How to say it in an interview. Skip the geospatial and inverted index parts.",
    "yt": {
     "id": "BHCSL_ZifI0",
     "ch": "Hello Interview"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Use The Index, Luke, Anatomy of an SQL Index (the leaf nodes and the search tree)",
    "url": "https://use-the-index-luke.com/sql/anatomy",
    "m": 12,
    "why": "The linked leaves and the tree, drawn."
   },
   {
    "kind": "read",
    "req": false,
    "label": "Kleppmann, DDIA 2e, ch. 4 Storage and Retrieval, B-Trees",
    "url": "https://dataintensive.net/",
    "m": 15,
    "why": "Why B-trees use pages and how writes update them."
   }
  ],
  "figIdea": "A three-level tree with the root, one internal node and linked leaves, a lookup path and a range walk highlighted."
 },
 "w10d:1": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "Hussein Nasser, Postgres Explain Explained",
    "url": "https://www.youtube.com/watch?v=P7EUFtjeAmI",
    "m": 11,
    "why": "Reading a plan so you check the index instead of guessing.",
    "yt": {
     "id": "P7EUFtjeAmI",
     "ch": "Hussein Nasser"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "Tiger Data, A beginners guide to EXPLAIN ANALYZE",
    "url": "https://www.youtube.com/watch?v=31EmOKBP1PY",
    "m": 31,
    "why": "Estimated versus actual rows, step by step.",
    "yt": {
     "id": "31EmOKBP1PY",
     "ch": "Tiger Data (Michael Christofides)"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "Use The Index, Luke, The right column order in multi-column indexes",
    "url": "https://use-the-index-luke.com/sql/where-clause/the-equals-operator/concatenated-keys",
    "m": 6,
    "why": "The leftmost-prefix rule with a worked example."
   },
   {
    "kind": "read",
    "req": false,
    "label": "SQLite docs, EXPLAIN QUERY PLAN (sections 1 and 2)",
    "url": "https://www.sqlite.org/eqp.html",
    "m": 10,
    "why": "What SCAN and SEARCH lines mean in the engine you run."
   }
  ],
  "figIdea": "Phone-book analogy: sorted by (surname, first name), with a lookup by first name alone shown as a full read."
 },
 "w10d:2": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "ByteByteGo, ACID Properties in Databases With Examples",
    "url": "https://www.youtube.com/watch?v=GAe5oB742dw",
    "m": 5,
    "why": "The four guarantees in five minutes.",
    "yt": {
     "id": "GAe5oB742dw",
     "ch": "ByteByteGo"
    }
   },
   {
    "kind": "video",
    "req": false,
    "label": "mkdev, Transaction Isolation Levels With PostgreSQL as an example",
    "url": "https://www.youtube.com/watch?v=G8wDjV0N9tk",
    "m": 9,
    "why": "Each level run against real anomalies.",
    "yt": {
     "id": "G8wDjV0N9tk",
     "ch": "mkdev"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "PostgreSQL docs, 13.2 Transaction Isolation (Read Committed, Repeatable Read)",
    "url": "https://www.postgresql.org/docs/current/transaction-iso.html",
    "m": 12,
    "why": "The exact behaviour of the two levels you will meet."
   },
   {
    "kind": "read",
    "req": false,
    "label": "Kleppmann, DDIA 2e, ch. 8 Transactions, Weak Isolation Levels",
    "url": "https://dataintensive.net/",
    "m": 20,
    "why": "Read committed, snapshot isolation and lost updates in one place."
   }
  ],
  "figIdea": "A timeline with two lanes (T1, T2) showing read, read, write, write, and the lost update marked at the end."
 },
 "w10d:3": {
  "res": [
   {
    "kind": "video",
    "req": true,
    "label": "LearnThatStack, Why Database Transactions Don't Stop Race Conditions",
    "url": "https://www.youtube.com/watch?v=XNTw13wJoXM",
    "m": 23,
    "why": "Why check-then-insert fails inside a transaction and what closes the gap.",
    "yt": {
     "id": "XNTw13wJoXM",
     "ch": "LearnThatStack"
    }
   },
   {
    "kind": "read",
    "req": false,
    "label": "PostgreSQL docs, INSERT (the ON CONFLICT clause)",
    "url": "https://www.postgresql.org/docs/current/sql-insert.html",
    "m": 8,
    "why": "The DO NOTHING and DO UPDATE forms."
   },
   {
    "kind": "read",
    "req": false,
    "label": "SQLite docs, UPSERT",
    "url": "https://www.sqlite.org/lang_upsert.html",
    "m": 8,
    "why": "The same clause in the engine you use in the build."
   }
  ],
  "figIdea": "Two lanes doing check and insert in parallel, once without a constraint (two rows) and once with (one row plus an error)."
 }
});
/*M2:END*/
