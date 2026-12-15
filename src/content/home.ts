// Homepage copy. Public text: follow the voice rules in
// ~/Projects/morganswan-harvest/WRITER-BRIEF.md (no dashes, no Oxford comma,
// no comma before and/or, no negative parallelism).

export const hero = {
  label: "designer and builder · psychology, language and ai",
  // Rendered with "Writing" struck through, as if edited in place.
  quote: [
    { text: "The mind is not to be trusted.", block: true },
    { text: "Writing", struck: true },
    { text: " Editing is thinking." },
    { text: "It is the shell terminal to the inner voice.", block: true },
  ] as { text: string; struck?: boolean; block?: boolean }[],
  quoteSource: "from my notes, March 2026",
  intro: [
    "I'm a designer and builder working where psychology, language and AI meet. Since 2023 I've been studying my own journals and voice notes, first by hand and then with a digital twin I built for it. I'm testing whether a person can find the predictions they live by in their own words and rewrite the ones that are wrong, with software that shows the evidence and leaves the meaning to them.",
    "Before that I taught communication for close to a decade and built early products in healthcare, security and education. I grew up in Lviv, moved to the UK as a teenager and at some point fell in love with Barcelona.",
  ],
};

export const ticker = [
  "the work I do works on me",
  "useful is better than true",
  "make before you manage",
  "shorten the distance between knowing and doing",
  "focus on different memories to change the self concept",
  "a focused fool beats a distracted genius",
];

export const research = {
  question:
    "Can an AI that resurfaces different memories from your own record change how you see yourself?",
  body: [
    "People hold on to beliefs about themselves partly through the memories they keep returning to. I would have said my own life had been mostly hard. When I counted my record, the moments that filled me outnumbered the ones that drained me nearly two to one. My digital twin keeps every passage of my journals linked to its source, which makes it possible to choose which past moments a system brings back. Then you can watch whether the way a person describes themselves shifts over time.",
    "Two rules from my own builds shape how I'd study it. The person names the pattern and the machine only shows evidence. And editing is thinking: people should work with their own words, correcting and rearranging them, instead of reading a summary of themselves. The study would run for months inside daily life, because that is where self-concept actually moves.",
    "It builds on work like Future You at the MIT Media Lab, where people talk with a simulated older self. I want to ask what happens over months with a person's real record. I'd also like to run it beyond the usual university sample, in Spanish, Ukrainian and Russian as well as English.",
  ],
};

export type EarlierItem = { title: string; dates: string; role: string; blurb: string; href?: string };

export const earlier: EarlierItem[] = [
  { title: "Hogo", dates: "2022", role: "Project lead, pro bono", blurb: "I led a small volunteer team researching homelessness in London, with interviews that included people sleeping rough. I came in with an idea of my own and dropped it when the evidence pointed to a shared data platform." },
  { title: "Deniable", dates: "2024 to 2025", role: "Chief product officer", blurb: "A privacy tool piloted with at-risk users in Cambodia and Myanmar. I led product through the pilots, with 20 pilot users and four releases shipped on time." },
  { title: "Elliot", dates: "2025", role: "Product, research and build", blurb: "A voice agent that takes the first recruiter call. Four rounds of testing settled one rule: the agent must never claim to be human, because the candidate is the more sensitive user." },
  { title: "Mentain AI", dates: "2023 to 2024", role: "Founding product designer", blurb: "An AI copilot for therapists. I took it from first concept through research and prototypes. I also steered the shift from a consumer product to one built for clinicians." },
  { title: "Pairfect", dates: "2025 to now", role: "Founder and builder", blurb: "A tool that helps people work out what they want in a relationship and find the words to raise it. A first set of scenarios exists and the next version is specified." },
  { title: "reMade", dates: "2023 to 2024", role: "Co-founder and president", blurb: "A non-profit makerspace in Barcelona that I co-founded and ran for a year with a volunteer team, working on membership, the lease and grants." },
  { title: "Cher and Moxy", dates: "2022", role: "Designer", blurb: "Two early design projects. Cher was a car-sharing prototype for women built in a 24-hour hackathon. Moxy was an interview practice app tested with over 30 people in Canada, the UK and Qatar." },
];

export const teaching: { title: string; detail: string }[] = [
  { title: "Teaching", detail: "Close to a decade teaching English and communication to adults, from language schools in Spain to company classes." },
  { title: "University lecturer", detail: "Lecturer and curriculum designer on a UK university's Qatar campus, 2018 to 2021, teaching professional communication to defence and emergency services staff." },
  { title: "Weekending", detail: "Immersive communication retreats for professionals in Barcelona, which I designed and ran as a coach." },
  { title: "Good by Design", detail: "A London meetup on design for social good that I founded in 2021 and grew to between 300 and 400 members." },
  { title: "Guest lecturer", detail: "Universitat Politècnica de Catalunya, Barcelona, 2021." },
];
