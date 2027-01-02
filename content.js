/*
  CONTENT FOR SAHASRA'S SITE

  This file fills the Research, Projects, Leadership and About pages, plus the
  email address, GitHub link and "Updated" date everywhere. The home page
  words are in index.html, inside <section id="home">.

  To add something, copy an existing entry (from its opening { to its
  closing }, plus the comma), paste it where you want it, and change the words.

  Rules that keep it from breaking:
    - Keep the quotes around text. If your text has a " in it, write \" instead.
    - Entries in a list are separated by commas.
    - You can use <a href="...">link text</a> inside any text.

  An entry in research or projects can have:
    title, where, status, lead      plain text
    stats    [{ n: "31", l: "languages" }]    big numbers
    points   ["...", "..."]                   the bullet list
    chart    { title, max, rows: [{ l, n }], note }
    note     small print at the end
    links    [{ label, href }]
*/

window.SITE = {

  email: "ssarapu09@gmail.com",
  github: "https://github.com/ss8792student",
  updated: "January 2027",

  /* To change the paper's status, edit this one line. It shows on the
     Research page. The home page has it too: search index.html for "AAAI". */
  ajrsStatus: "Accepted to an AAAI-27 workshop",

  /* ---------- Research page ---------- */
  research: [
    {
      title: "Does a judge's belief outlast its verdict under pressure?",
      where: "Algoverse AI Research Program, first author, August 2026 to now",
      status: "ajrsStatus",
      lead: "If you push back on an AI judge's grade, it'll often change it. We're testing whether the judge changed its mind or only its answer.",
      stats: [
        { n: "7,188", l: "follow-up tests run on Kaggle GPUs" },
        { n: "7", l: "probes trained" },
        { n: "364", l: "math problems" }
      ],
      points: [
        "I wrote the code that runs the judge's first verdicts and records what's happening inside the model, which has 14 billion parameters, while it decides.",
        "I trained seven probes on those recordings. A probe is a small model that can tell whether the judge seems to know an answer is right, no matter what it says.",
        "I ran part of the main experiment. Our analysis plan was written before any results came in.",
        "I wrote the abstract and the section on probes. I work with three other students and our mentor, who reviews all of my code on GitHub before it's merged."
      ],
      note: "Our paper, \"Saying Is Believing? Separating an LLM Judge's Belief from Its Verdict Under Pushback,\" was accepted to the EvalAIScientists workshop at AAAI-27.",
      links: []
    },
    {
      title: "Do AI judges miss more mistakes in Tenglish?",
      where: "Independent study, November 2026 to now",
      status: "Pilot done, round 2 in progress",
      lead: "At home, I speak Tenglish, a mix of Telugu and English. I started wondering whether an AI would grade an answer in Tenglish differently from the same answer in English, so I'm testing whether it misses more mistakes.",
      stats: [
        { n: "240", l: "test answers I built for the pilot" },
        { n: "20", l: "school questions" },
        { n: "4", l: "ways of writing each answer, from English to Telugu" }
      ],
      chart: {
        title: "Planted mistakes caught, out of 20",
        max: 20,
        rows: [
          { l: "Gemini, English", n: 20 },
          { l: "Gemini, Tenglish", n: 15 },
          { l: "Qwen, English", n: 20 },
          { l: "Qwen, Tenglish", n: 10 }
        ],
        note: "The Tenglish here is typed in English letters, the way I normally type it, and the mistakes are in the Telugu words. The models are Gemini 3.5 Flash-Lite and Qwen3.5-9B."
      },
      points: [
        "Each correct answer has copies with one wrong word in them, so I can count how many mistakes a judge misses.",
        "When the same Telugu words were in Telugu script, the judges caught 19 and 20 of the 20, so the spelling seems to be what confuses them. There isn't a single correct way to spell Telugu in English letters.",
        "Twenty questions isn't enough to prove anything, so round 2 has new questions and four judges. I wrote the rules for it before running anything."
      ],
      note: "AI drafted the pilot questions. My mom and I checked all 20 in Telugu and Tenglish and reworded seven sentences.",
      links: []
    }
  ],

  /* ---------- Projects page ---------- */
  projects: [
    {
      title: "Fine Print",
      where: "With Samanvi Sarapu, September to October 2026",
      status: "Winner, 2026 Congressional App Challenge, Texas District 26",
      lead: "Our parents speak English, but we've watched them struggle with the language in official letters for years. Fine Print rewrites those letters in plain language and shows you which part of the letter every sentence came from.",
      image: { src: "img/fp-3.jpg", alt: "Fine Print listing plain-language sentences from a sample letter, each with a check mark" },
      stats: [
        { n: "31", l: "languages in the menu" },
        { n: "3", l: "reading levels" },
        { n: "2", l: "checks on every sentence, one by AI and one by code" }
      ],
      points: [
        "I wrote the code for reading photos and PDFs, hiding private details, linking sentences to their sources, checking facts, and calculating deadlines. Samanvi led the interface design and testing.",
        "Names, addresses, and account numbers are hidden on the phone before anything gets sent.",
        "The code calculates deadlines instead of the AI. It skips weekends and federal holidays, and it shows you how it got the date.",
        "We tested it on our phones with letters in English, Spanish, and Arabic, and that's how we found out it wasn't hiding home addresses. Now, I don't call anything done until I've tried it on a phone.",
        "I used JavaScript, React, and the Claude API, and I have 15 automated tests for the privacy, date, and number checks."
      ],
      note: "The idea to check every sentence came from my research on AI judges. I wrote most of the code and used Claude to find bugs, suggest fixes, and clean up the code.",
      links: [
        { label: "Try the app", href: "https://fine-print-sage.vercel.app/" },
        { label: "Watch the demo", href: "https://www.youtube.com/watch?v=u05-YPU1xXw" },
        { label: "Code on GitHub", href: "https://github.com/ss8792student/fine-print" }
      ]
    },
    {
      title: "Books Without Borders",
      where: "Founder, March 2025 to now",
      status: "501(c)(3) nonprofit",
      lead: "My parents often didn't have access to books growing up, so I started Books Without Borders to get books to schools that don't have enough of them.",
      image: { src: "img/bwb-students.jpg", alt: "Sahasra sitting with students at a school in Telangana as they hold up books", w: 930, h: 562, caption: "With students at the school in Telangana." },
      stats: [
        { n: "553", l: "books donated" },
        { n: "$1,211", l: "raised" },
        { n: "240", l: "students served" }
      ],
      points: [
        "I ran Readathon Revolution, a readathon and book drive with partner schools, where 120 students read 5,759 pages and 75 people donated.",
        "The money paid for the first library at my dad's old school, a government school in Telangana, India, along with five-year subscriptions to three newspapers.",
        "I also took the project to DECA and qualified for state."
      ],
      links: [{ label: "bwbglobal.org", href: "https://bwbglobal.org" }]
    },
    {
      title: "Why customers come back to a local bookstore",
      where: "DECA, October 2026 to now",
      status: "Qualified for Texas DECA state",
      lead: "An independent bookstore in McKinney sells $99 yearly memberships, so I spent two months finding out what brings its customers back.",
      stats: [
        { n: "148", l: "survey responses" },
        { n: "204", l: "online reviews" },
        { n: "10", l: "research methods" }
      ],
      points: [
        "I interviewed the owners, booksellers, and former members, ran a focus group, and visited twice as a secret shopper.",
        "I found that the staff matters more than discounts, since 53% of the written reviews mention the staff and only 3.9% mention price.",
        "I wrote a one-year plan for the store with a $3,870 budget."
      ],
      links: []
    },
    {
      title: "Java you can play with",
      where: "Advanced CS 3, September to October 2026",
      lead: "I coded a maze solver and a guitar in Java for class. They're translated to JavaScript here so you can try them in your browser.",
      stats: [
        { n: "200 of 200", l: "random mazes solved in testing" },
        { n: "44,100", l: "sound samples a second from the guitar" },
        { n: "37", l: "strings, each on its own ring buffer" }
      ],
      points: [
        "The maze solver uses a depth-first search and a stack I wrote myself. The starter code makes the maze and draws the window.",
        "The guitar doesn't use any recordings. It calculates every note, which takes more than 1.6 million buffer updates a second."
      ],
      links: [
        { label: "Solve a maze", href: "demos/maze-solver.html" },
        { label: "Play the guitar", href: "demos/guitar-hero.html" }
      ]
    },
    {
      title: "AI reading coach",
      where: "2026",
      status: "In development",
      lead: "I'm building a reading app for classrooms that don't have enough teachers. A student reads a story out loud, and the app listens and coaches them.",
      points: [
        "It scores fluency, pronunciation, and vocabulary, and then students practice the words they missed.",
        "Students and teachers have separate views, and there's a shared-device mode for classrooms that only have one tablet.",
        "I'm using TypeScript, React Native, Supabase, and the Claude API."
      ],
      links: [{ label: "Code on GitHub", href: "https://github.com/ss8792student/AIxLiteracy-App" }]
    },
    {
      title: "Reflect-IT: a study partner that only asks questions",
      where: "August 2025 to February 2026",
      status: "Pilot done",
      lead: "Most AI tutors just give you the answer, so I built one that acts like a confused classmate and makes you explain the topic yourself.",
      points: [
        "I built the tutor in Python with Streamlit and the Gemini API.",
        "I ran a first pilot with high school students in science, math, and history."
      ],
      links: [{ label: "Code on GitHub", href: "https://github.com/ss8792student/Reflect-IT" }]
    }
  ],

  /* ---------- Leadership page ---------- */
  awards: [
    { lead: "Paper accepted", org: "EvalAIScientists workshop, AAAI-27", detail: "First author on a paper about whether AI judges change their minds under pushback" },
    { lead: "2nd in the nation", org: "Business Professionals of America", detail: "Computer Network Technology, National Leadership Conference, 2026" },
    { lead: "Winner", org: "Congressional App Challenge", detail: "Fine Print, Texas District 26, 2026" },
    { lead: "State qualifier, two years", org: "Texas DECA", detail: "Buying and Merchandising Operations Research, 2027, and Community Giving Project, 2026" },
    { lead: "6th place", org: "Frisco Cup", detail: "Frisco ISD programming contest, novice category, 2024" }
  ],

  /* Codes for looking these up at verify.certiport.com */
  certs: [
    { name: "Artificial Intelligence", date: "May 2026", code: "w6cFe-48Ra", img: "ai" },
    { name: "Network Security", date: "May 2026", code: "w6c2p-48eN", img: "network-security" },
    { name: "Java", date: "May 2026", code: "nT2X-DwVP", img: "java" },
    { name: "Networking", date: "May 2026", code: "y7b3-Dwza", img: "networking" }
  ],

  /* Each certificate has two pictures in img/certs: name.jpg and name-small.jpg. w and h are the small one's size. */
  training: [
    { name: "Natural Language Processing with Python", detail: "I did this 8-week summer research internship at UT Dallas from June 8 to July 31, 2026.", img: "utdallas", w: 640, h: 495 },
    { name: "C Programming Basics", detail: "I finished this Programiz course in June 2022. C was the first text-based language I learned.", img: "c-programming", w: 452, h: 640 }
  ],

  roles: [
    { lead: "Vice president", org: "Business Professionals of America", detail: "Our chapter grew from about 82 members to about 150, and 148 are competing this year. I help our advisor register everyone, answer questions about events, design the slides, and plan fundraisers and activities. Last year, as VP of marketing and communications, I ran our Instagram and chapter announcements." },
    { lead: "Co-service coordinator", org: "National Honor Society", detail: "My partner and I coordinate service for all 223 members. I help run events and keep track of volunteer hours. This fall, we had a food bank shift, did outdoor cleanups, decorated ornaments at a nursing home, and made holiday cards for nursing homes and hospitals." },
    { lead: "Co-founder and co-president", org: "Science National Honor Society", detail: "I helped start the chapter, which now has 63 members. We bring in professors from local universities for guest lectures, run experiments like last year's with luminol, and volunteer at places like the Perot Museum." },
    { lead: "Competition coordinator", org: "Mu Alpha Theta", detail: "I organize competitions for a chapter in its first year. Eight teams competed in the online Berkeley Math Tournament, and I'm working on bringing the AMC to our school." },
    { lead: "Member, 2026-27", org: "District Improvement Council", detail: "I'm on the assessment committee, where we look at how district testing and learning policies affect high school students and what could change." },
    { lead: "Member since 2025", org: "Campus Advisory Council", detail: "I'm one of 8 students on the council at Panther Creek. We discuss things like our lunch policy, project-based learning, and campus safety." },
    { lead: "Member, 2025-26", org: "Superintendent's Student Advisory Council", detail: "I was one of 32 students in Frisco ISD. We talked about how the Texas phone ban affects students, AI in the classroom, and student-teacher relationships." },
    { lead: "Treasurer", org: "Bollywood Dance Club", detail: "I help coordinate meetings and plan events for 36 members in the club's first year. We're rehearsing for performances and planning a cultural night with dances and booths about Indian heritage and other cultures." }
  ],

  /* ---------- About page ---------- */
  about: {
    code: "Java and Python most, then JavaScript, TypeScript, React, HTML/CSS, C, and C++",
    tools: "Git, GitHub, Kaggle, Hugging Face, Streamlit, Vercel",
    languages: "English, Telugu (spoken), Spanish (AP level)",
    summer: "I was a research intern at UT Dallas for 8 weeks, where I worked on natural language processing with Python. We covered part-of-speech tagging, word sense disambiguation, and document classification.",
    coursesNow: "AP Calculus BC, AP Statistics, AP Physics C, Advanced CS 3 (data structures and algorithms), AP English Language, AP Spanish, AP US History, AP European History",
    coursesDone: "AP Computer Science A, AP Computer Science Principles, AP Calculus AB, AP Precalculus"
  }
};
