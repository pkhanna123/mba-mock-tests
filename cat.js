window.EXAM = {
  code: "CAT", title: "CAT practice test", minutes: 30, lockSections: true,
  right: 3, wrong: -1,
  rules: [
    "17 questions in 30 minutes, a short version of the real CAT.",
    "Three sections of 10 minutes each, in the real order: VARC, DILR, QA. When 10 minutes end, the next section opens by itself and you cannot go back.",
    "Each correct answer gets +3. Each wrong option gets −1.",
    "Questions with a type-in box have no negative marks."
  ],
  sections: [
    { name: "VARC", full: "Verbal Ability and Reading Comprehension", minutes: 10, qs: [
      { t: "Reading: main idea", p: "rc1", q: "Which of the following best states the main argument of the passage?",
        o: ["Real-time displays give passengers less accurate information than printed timetables did.",
            "Printed timetables forced operators to run their buses on time.",
            "Live predictions should be shown alongside a fixed public commitment, because only such a commitment lets service be judged.",
            "Passengers who lose time because of late buses should be able to recover it from the operator."],
        a: 2, e: "The last paragraph says prediction should be published beside the promise and not in place of it. Paragraph 2 gives the reason: institutions are disciplined by a fixed standard. The passage never says the live data is inaccurate, and it admits that timetables were often missed." },
      { t: "Reading: meaning in context", p: "rc1", q: "By “Nothing has been broken, because nothing was undertaken”, the author means that",
        o: ["users of the app have no fixed commitment against which a late bus counts as a failure.",
            "buses are more reliable now that they can be tracked.",
            "operators have stopped maintaining their vehicles properly.",
            "better informed passengers no longer feel the need to complain."],
        a: 0, e: "The sentence explains why the passenger’s “complaint has no object”. With no promised time, there is nothing the operator has failed to do." },
      { t: "Reading: weaken", p: "rc1", q: "Which of the following, if true, would most weaken the author’s argument?",
        o: ["Many passengers say they find live displays more convenient than timetables.",
            "In several cities the printed timetables were out of date when they were removed.",
            "Operators that removed their timetables ran fewer buses in the following year.",
            "In cities with only live displays, operators are still held to a published minimum number of buses per hour, and complaints quoting it have risen."],
        a: 3, e: "The argument depends on the fixed standard disappearing with the timetable. If another public standard remains and passengers use it, removing the timetable has not removed accountability. The third option would strengthen the argument." },
      { t: "Reading: parallel case", p: "rc1", q: "Which situation is most similar to the one the author criticises?",
        o: ["A school publishes its target pass rate next to its actual pass rate.",
            "A courier firm drops its “delivered in 3 days” pledge and lets customers follow the parcel on a live map.",
            "A hospital prints its visiting hours but does not enforce them.",
            "An airline prints departure times and announces delays over a loudspeaker."],
        a: 1, e: "A promise is replaced by live information. In the other three cases the fixed standard still exists." },
      { t: "Paragraph summary", q: "Choose the option that best captures the essence of the paragraph.<blockquote>Languages borrow words constantly, and purists who resist borrowing usually claim to be protecting precision. But borrowed words seldom arrive to replace; they arrive to divide the work. English kept ‘cow’ when it took ‘beef’, ‘begin’ when it took ‘commence’, and ‘ask’ when it took ‘interrogate’. In each case the newcomer narrowed, the native word settled into its own register, and speakers gained a distinction they had not had. What purists call dilution is more often the way a language becomes more exact.</blockquote>",
        o: ["Purists are wrong to resist borrowing, since English has taken in many words such as ‘beef’ and ‘commence’ without losing its native words.",
            "Borrowed words are more precise than native words, which is why languages borrow them.",
            "Languages borrow words mainly to separate formal speech from informal speech.",
            "Borrowed words usually take a specialised role beside native words, so borrowing tends to make a language more precise, not less."],
        a: 3, e: "The key point is the division of work leading to more precision, against the purists’ fear. The first option leaves out precision, the second distorts it, and the third is too narrow." },
      { t: "Para jumble", type: "num", q: "The four sentences below, when put in the right order, form a coherent paragraph. Type the correct order as a four-digit number.<ol class='pj'><li>Every collection must therefore be taken out, sown, harvested and stored again at regular intervals.</li><li>When seed banks were first proposed, they were imagined as libraries, places where a variety could be deposited and forgotten until it was needed.</li><li>This cycle of regeneration, and not the cold vault that visitors are shown, is where much of a seed bank’s daily work lies.</li><li>The comparison misled, because a book left on a shelf for fifty years is still a book, while a seed left that long may be only dust.</li></ol>",
        a: "2413", e: "2 introduces the library image. “The comparison” in 4 refers to it. “Therefore” in 1 follows from seeds decaying. “This cycle” in 3 refers to the steps in 1. Order: 2, 4, 1, 3." }
    ]},
    { name: "DILR", full: "Data Interpretation and Logical Reasoning", minutes: 10, qs: [
      { t: "Games and tournaments", p: "dl1", type: "num", q: "How many points did G get?", a: "7", e: "SOL" },
      { t: "Games and tournaments", p: "dl1", q: "Which two matches were drawn?",
        o: ["F–H and G–J", "G–H and H–J", "G–J and J–K", "H–J and J–K"], a: 1, e: "H finished with 1 win, 2 draws and 1 loss. Its draws were against G and J, the only two teams with one draw each." },
      { t: "Games and tournaments", p: "dl1", type: "num", q: "What is the total of the points of H and J?", a: "9", e: "H has 5 points (1 win, 2 draws) and J has 4 points (1 win, 1 draw). 5 + 4 = 9." },
      { t: "Games and tournaments", p: "dl1", q: "Which of the following is definitely true?",
        o: ["G beat F.", "J lost exactly one match.", "H beat K.", "K drew with J."], a: 2, e: "H’s only win came against K. F beat G, J lost to both F and G, and J beat K." },
      { t: "Games and tournaments", p: "dl1", q: "If a win had earned 2 points instead of 3, with everything else unchanged, what would be the difference between the points of G and K?",
        o: ["2", "3", "4", "5"], a: 1, e: "G has 2 wins and 1 draw: 2 × 2 + 1 = 5. K has 1 win: 2. The difference is 3." }
    ]},
    { name: "QA", full: "Quantitative Ability", minutes: 10, qs: [
      { t: "Mixtures", q: "A vessel holds 50 litres of pure milk. First x litres are drawn out and replaced with water. Then 2x litres of the mixture are drawn out and replaced with water. The vessel now has 36 litres of milk. What is x?",
        o: ["4", "5", "6", "8"], a: 1, e: "50 × (1 − x/50) × (1 − 2x/50) = 36, so (50 − x)(50 − 2x) = 1800, which gives x² − 75x + 350 = 0. So x = 5 (70 is not possible)." },
      { t: "Time, speed and distance", type: "num", q: "Two cars start together from town A and drive towards town B at constant speeds in the ratio 5 : 4. The faster car reaches B, turns back at once and meets the slower car 20 km before B. What is the distance between A and B, in km?",
        a: "180", e: "When they meet, the faster car has covered D + 20 and the slower car D − 20. (D + 20)/(D − 20) = 5/4, so 4D + 80 = 5D − 100 and D = 180." },
      { t: "Inequalities", type: "num", q: "How many integer values of x satisfy |x − 3| + |x + 5| ≤ 14?",
        a: "15", e: "The distance between −5 and 3 is 8. The extra 6 is shared equally on both sides, so x runs from −8 to 6. That is 15 integers." },
      { t: "Quadratic equations", q: "The equation x² − px + 24 = 0 has two positive integer roots. What is the sum of all possible values of p?",
        o: ["35", "50", "60", "72"], a: 2, e: "The roots multiply to 24: (1, 24), (2, 12), (3, 8), (4, 6). The sums are 25, 14, 11 and 10, which add up to 60." },
      { t: "Geometry", q: "In triangle ABC, angle B = 90°, AB = 6 cm and BC = 8 cm. What is the distance, in cm, between the centre of its inscribed circle and the centre of its circumscribed circle?",
        o: ["2", "√5", "√6", "2.5"], a: 1, e: "Put B at (0, 0), A at (0, 6) and C at (8, 0). The inradius is (6 + 8 − 10)/2 = 2, so the incentre is (2, 2). The circumcentre is the midpoint of AC, (4, 3). Distance = √(2² + 1²) = √5." },
      { t: "Permutations", q: "How many four-digit numbers greater than 5000 have all digits different and are divisible by 5?",
        o: ["448", "504", "560", "576"], a: 1, e: "Ending in 0: first digit 5 to 9 (5 ways), then 8 × 7 = 280. Ending in 5: first digit 6 to 9 (4 ways), then 8 × 7 = 224. Total 504." }
    ]}
  ],
  passages: {
    rc1: "<h3>Read the passage and answer the questions</h3><p>When a city replaces its paper bus timetable with an app, the change is usually described as a gain in information. The timetable told passengers when a bus was supposed to arrive; the app tells them when it will. Yet something is lost in the exchange, and it is not nostalgia. A printed timetable was a promise. It bound the operator in public, in the same words, to everyone who could read it, and it could be held up against the empty road as evidence. The app makes no such commitment. It reports a delay in the same neutral voice in which it reports punctuality, and by the next refresh the report itself has vanished.</p><p>This difference matters because institutions are disciplined less by the quantity of information available about them than by the existence of a fixed standard against which that information can be read. A passenger who learns that the bus is eleven minutes away knows more than her grandmother did, but she has been moved, quietly, from the position of someone who is owed a bus to that of someone who is being kept informed about one. Her complaint has no object. Nothing has been broken, because nothing was undertaken.</p><p>Defenders of the live display reply that the old promise was frequently hollow: buses ran late, timetables were ignored, and no passenger ever recovered the lost minutes by waving a leaflet. This is true, but it mistakes what promises are for. A standard that is often missed is still a standard; it is what allows us to say ‘often’ and ‘missed’. Remove it, and poor service does not improve; it merely becomes harder to describe. The operator, for its part, discovers that it can run fewer buses without ever being late.</p><p>None of this is an argument for tearing down the screens. Real-time information is useful, above all to those whose journeys have many links. The argument is rather that prediction should be published beside the promise and not in place of it. A display that showed both when the bus was due and when it will come would tell passengers something neither figure can tell them alone: how far the service has drifted from what it undertook to be.</p>",
    dl1: "<h3>Read the information and answer the questions</h3><p>Five teams, F, G, H, J and K, played a tournament in which every team played every other team exactly once. A win earned 3 points, a draw earned 1 point for each team, and a loss earned 0. At the end:</p><ol><li>No two teams had the same number of points. From first to last, the order was F, G, H, J, K.</li><li>Exactly two matches were drawn.</li><li>K, who finished last, beat F, who finished first.</li></ol>"
  }
};
EXAM.sections[1].qs[0].e = "There are 10 matches and 2 draws, so the total is 8 × 3 + 2 × 2 = 28 points. K beat F, so K has at least 3 points and F has at most 9. With different totals adding up to 28, only 9, 7, 5, 4, 3 and 8, 7, 6, 4, 3 are possible. F has lost one match, so it cannot make 8 points from three matches. The points are F 9, G 7, H 5, J 4, K 3. G has 7.";
