/**
 * Case studies opened from the project cards.
 * Timelines, personas, and walkthrough notes are written for the portfolio.
 * Edit any line that should match your own notes.
 * `liveUrl` is the button inside the study, not the card on the home page.
 */

export const caseStudies = {
  "karin-bronkhorst": {
    id: "karin-bronkhorst",
    title: "A calmer way to start therapy",
    subtitle:
      "A practice website for educational psychologist Karin Bronkhorst, so a first visit explains who she helps and how to get in touch.",
    kind: "Practice website",
    role: "UI, UX, and front-end",
    duration: "4 weeks",
    tools: "Sketches, HTML, CSS",
    team: "Solo",
    overview:
      "Karin Bronkhorst is an educational psychologist in Bryanston. The site has to introduce her, hold a long list of therapies, and still feel safe to someone who is deciding whether to call. I designed and built the page around that first decision, not around a brochure of every method.",
    facts: [
      ["Product", "Practice website"],
      ["Role", "UI, UX, and front-end"],
      ["Duration", "4 weeks"],
      ["Tools", "Sketches, HTML, CSS"],
      ["Team", "Solo"],
    ],
    problemTitle: "Too many therapies, one anxious question",
    problemLead:
      "People do not arrive looking for an acronym. They arrive wondering if this practice can help them, their child, or a teenager, and whether it is all right to make contact.",
    problemText:
      "The practice offers individual therapy, play therapy, EMDR, sandplay, hypnotherapy, trauma counselling, assessment, and support around ketamine treatment. Put that list first and the page starts to feel like a clinic menu. The job of the first screen is narrower: who Karin is, who she sees, and how to reach the Bryanston office.",
    problems: [
      "Therapy names compete with the reason someone came",
      "Parents and adult clients read the same page for different answers",
      "A long page hides the phone number if contact sits only at the end",
      "Clinical language is accurate and still hard to enter",
      "Trust has to show up before a visitor is ready to read every service",
    ],
    solutions: [
      "Open with Karin, her qualification, and a plain description of the work",
      "Keep the eight services, but as a set you can scan after the introduction",
      "Show the path as four steps: reach out, assessment, a plan, ongoing work",
      "Repeat phone, email, and the office so the next step is never one screen away",
      "Use a personal palette and a script name, so the page does not feel like a hospital",
    ],
    discoveryIntro:
      "I wrote one primary persona and walked the existing content against her task. The point was to see which words she needed before she would call, and which words could wait.",
    persona: {
      name: "Lerato N.",
      meta: "Parent · looking for support for her child",
      quote:
        "I need to know she sees children, and I need a number I can call today. I can learn the therapy names after that.",
      pains: [
        "Too many therapy names on the first read",
        "Unclear whether the practice sees children",
        "Contact details easy to miss",
      ],
      goals: [
        "See that this practice works with children and parents",
        "Understand the approach in plain language",
        "Call or write without hunting for the footer",
      ],
    },
    methods: [
      {
        title: "Content audit",
        why: "The practice already had a lot of true, careful copy. I did not need more claims. I needed to see what a first-time visitor is asked to understand before they are offered a next step.",
        found:
          "The services, the client groups, and the contact details were all present. They were weighted like a document: explanation first, action last. The line about children, teens, adults, parents, and LGBTQIA+ clients was easy to skip.",
        next: "I moved “who this is for” and the contact path up, and treated the service list as the second read.",
      },
      {
        title: "Persona walkthrough",
        why: "A parent looking for help after a hard term at school is a real visitor for this practice. Walking the page as Lerato showed me where the copy answered a clinician and where it answered her.",
        found:
          "She could not tell, near the top, that play therapy and parent work were part of the practice. She could tell that Karin had many years of experience. Experience mattered, but it did not answer “is this for my child?”",
        next: "The introduction now says who the practice sees before it explains each modality.",
      },
    ],
    steps: [
      "Problem and content",
      "Persona walkthrough",
      "Wireframes",
      "Interface and build",
    ],
    processNote:
      "The first wireframe put all eight services above the fold. It looked complete and it failed the walkthrough. Lerato’s question was still unanswered, and the page felt like a menu of treatments. The version that held up leads with the person, then the services, then a four-step account of how the work begins.",
    before: [
      { label: "Eight services at once", size: "lg" },
      { label: "Long clinical explanation", size: "md" },
      { label: "Who it’s for, easy to miss", size: "sm" },
      { label: "Contact only at the end", size: "sm" },
    ],
    after: [
      { label: "Who Karin is", size: "md" },
      { label: "Who the practice sees", size: "sm" },
      { label: "Services you can scan", size: "md" },
      { label: "Reach out, from the first screen", size: "sm" },
    ],
    beforeCaption: "First pass. Accurate, and too much at once.",
    afterCaption: "The order that answered the visit.",
    finalIntro:
      "I kept a soft blue ground, Montserrat for the readable parts, and a script treatment of the name. The other direction was a stark white clinical layout. It would have been clearer in a technical sense and colder in the moment someone is deciding to ask for help. The final page is still structured. It just does not look like a form.",
    type: {
      display: "The Nautigal for the name",
      body: "Montserrat for everything you have to read",
      note: "The name can be personal. The services, the steps, and the phone numbers stay in a simple sans so they are easy to scan.",
    },
    weights: ["Regular", "Medium", "Semibold"],
    colors: [
      { name: "Navy", hex: "#002E62", ink: "light" },
      { name: "Blue mid", hex: "#2A63A7", ink: "light" },
      { name: "Sky", hex: "#83BEFF", ink: "dark" },
      { name: "Light blue", hex: "#D1E3FD", ink: "dark" },
    ],
    screens: [
      {
        variant: "home",
        caption: "The first screen names Karin, her qualification, and offers a way in.",
      },
      {
        variant: "services",
        caption: "Services stay on the page as a set you can scan, not as the headline.",
      },
      {
        variant: "contact",
        caption: "Phone, email, and the Bryanston office are a block of their own.",
      },
    ],
    impact: [
      {
        title: "The first screen answers the visit",
        text: "A visitor can tell this is an educational psychologist, and that the practice works with children and adults, before they are asked to learn eight therapy names.",
      },
      {
        title: "The list still does its job",
        text: "Someone who already knows they want EMDR, sandplay, or an assessment can find it. It is no longer the only way to understand the practice.",
      },
      {
        title: "Contact is part of the page, not the ending",
        text: "The phone numbers and email are available with the introduction and again at the close, which matches how people actually decide.",
      },
    ],
    learnings: [
      {
        title: "Plain language is the door",
        text: "The clinical terms belong on the page. They should not be the first sentence a worried parent has to translate.",
      },
      {
        title: "A full list is a finding aid",
        text: "I would not cut the services to make the page feel lighter. I would keep refusing to let the list be the hero.",
      },
      {
        title: "Next time, two ways in",
        text: "A parent and an adult client still share one scroll. A small “I’m looking for help for a child / for myself” choice would let each of them start in the right place.",
      },
    ],
  },

  nexus: {
    id: "nexus",
    title: "The next step, not another spreadsheet",
    subtitle:
      "A client workspace for Nexus Business Solutions, so records, follow-ups, and tasks sit in one place and the due work comes first.",
    kind: "Product dashboard",
    role: "Product UI and front-end",
    duration: "5 weeks",
    tools: "Flows, HTML, CSS",
    team: "Solo",
    overview:
      "Nexus is a sign-in workspace for keeping client records, follow-ups, and next steps together. The risk was building a tidy database that still made someone hunt for who they owed a call. I designed it so the day’s work is the first thing on screen.",
    facts: [
      ["Product", "Client dashboard"],
      ["Role", "Product UI and front-end"],
      ["Duration", "5 weeks"],
      ["Tools", "Flows, HTML, CSS"],
      ["Team", "Solo"],
    ],
    problemTitle: "A full record can still hide the work",
    problemLead:
      "The team needed one place for a client. What they actually do each morning is narrower: who is waiting, what was promised, and what happens next.",
    problemText:
      "Follow-ups, tasks, and engagement were easy to split across notes and inboxes. A table of every client field would have stored the truth and still failed the morning. The interface had to sort by urgency, then open the record, then make the next step obvious enough to write down.",
    problems: [
      "Records and follow-ups lived in different places",
      "A wide table shows every column and highlights none of them",
      "“Who is at risk” is useless if it does not change the order of the list",
      "Sign-in is a gate, so the next screen cannot be a second explanation",
      "The next action was a note, not a field with a place",
    ],
    solutions: [
      "State the product’s job on the sign-in screen in one line",
      "Lead the workspace with follow-ups and tasks, not with a master table",
      "Open a client onto the record and the next step together",
      "Use status, not colour alone, so a due item is readable",
      "Keep the interface dark and quiet so it can stay open through the day",
    ],
    discoveryIntro:
      "I defined the job as “who needs me today” and checked every layout against that sentence. Anything that did not help the next action was a candidate to move down.",
    persona: {
      name: "Sipho D.",
      meta: "Client lead · starts the day from follow-ups",
      quote:
        "Don’t show me everyone. Show me who I said I would contact, and let me write the next step before I close the record.",
      pains: [
        "Due follow-ups buried in a general list",
        "Opening a client and still not seeing the last promise",
        "Notes that never become a dated next step",
      ],
      goals: [
        "See today’s follow-ups before the full client list",
        "Open one record without losing the task",
        "Leave a next step that tomorrow’s list will surface",
      ],
    },
    methods: [
      {
        title: "Task framing",
        why: "A dashboard can justify almost any column. I wrote the morning task in one line so later screens had something to refuse.",
        found:
          "“Manage clients” is not a task. “See who is due, open them, record the next step” is. The sign-in line on the live product, “Client records, follow-ups, and next steps,” came out of that cut.",
        next: "Sign-in introduces that sentence, and the first workspace view is the follow-up list rather than a profile grid.",
      },
      {
        title: "Layout comparison",
        why: "I put a spreadsheet-style table next to a follow-up-first list and walked Sipho’s morning through both.",
        found:
          "The table won on completeness and lost on the first minute. He could not see the due work without reading across. The list won because status and the next action were the row, not a column he had to find.",
        next: "The full record stayed, one level in. The home of the product is the work that is due.",
      },
    ],
    steps: [
      "Name the morning task",
      "Compare table and list",
      "Wire the record",
      "Build the workspace",
    ],
    processNote:
      "The table failed as a home screen because it treated every fact as equal. The fix was not fewer facts. It was a sequence: due work, then the client, then a next step with a place to live. Sign-in stays short on purpose. After a password, nobody needs a second pitch.",
    before: [
      { label: "Every client, every column", size: "lg" },
      { label: "Follow-up as one more cell", size: "sm" },
      { label: "Next step in a note", size: "sm" },
    ],
    after: [
      { label: "Due follow-ups", size: "md" },
      { label: "Open one client", size: "sm" },
      { label: "Record and next step together", size: "md" },
    ],
    beforeCaption: "Complete, and slow to start from.",
    afterCaption: "The morning has an order.",
    finalIntro:
      "The other option was a light, airy admin skin with the table as the product. It looked like a settings page. The final interface is dark, with a short sign-in and a workspace that puts follow-ups in front of the archive. Blue is reserved for the action, sage for what is due, so the two signals do not share a colour.",
    type: {
      display: "One sans, no display face",
      body: "Short labels, comfortable reading size",
      note: "A dashboard is read in glances. I kept a single sans and used weight, not a second typeface, to separate a label from a name.",
    },
    weights: ["Regular", "Medium", "Semibold"],
    colors: [
      { name: "Ink", hex: "#10141C", ink: "light" },
      { name: "Panel", hex: "#1A2230", ink: "light" },
      { name: "Action", hex: "#3C6FBF", ink: "light" },
      { name: "Paper", hex: "#E7EEF5", ink: "dark" },
    ],
    screens: [
      {
        variant: "signin",
        caption: "Sign-in says what the product is for, in one line, and then gets out of the way.",
      },
      {
        variant: "list",
        caption: "Follow-ups are the home of the workspace. The due row is marked in more than colour.",
      },
      {
        variant: "record",
        caption: "A client opens onto the record and the next step, side by side.",
      },
    ],
    impact: [
      {
        title: "The product has a sentence",
        text: "Before someone is inside, the screen already says it holds client records, follow-ups, and next steps. The workspace does not have to re-explain itself.",
      },
      {
        title: "Due work is the front door",
        text: "Follow-ups and tasks are a view, not a column you discover later. The full record is still there when you open a person.",
      },
      {
        title: "A next step has a place",
        text: "Leaving a record means writing what happens next, so tomorrow’s list is made of decisions rather than leftover notes.",
      },
    ],
    learnings: [
      {
        title: "Completeness is not the home screen",
        text: "I still want every useful field. I don’t want them all competing at 8am. The order is the design.",
      },
      {
        title: "Status needs a word",
        text: "A coloured dot is not enough for something that means “call today.” The label has to say due, waiting, or done.",
      },
      {
        title: "Next time, a real count",
        text: "I would instrument how often a follow-up is closed the day it appears. The layout argues for that behaviour. A number would tell me if the argument holds.",
      },
    ],
  },

  elmas: {
    id: "elmas",
    title: "Choose the meal before you sit down",
    subtitle:
      "A redesign of Elma’s existing Mayville Mall site, so a family can see today’s food, find a way into the menu, and call or visit without reading the whole history first.",
    kind: "Website redesign",
    role: "UI, UX, and front-end",
    duration: "3 weeks",
    tools: "Sketches, HTML, CSS",
    team: "Solo",
    overview:
      "Elma’s already had a website full of real menu, history since 1992, and contact details. This project reworks that existing site so a hungry visitor in Mayville Mall can choose a meal and act in under a minute — same restaurant, clearer structure.",
    facts: [
      ["Product", "Website redesign"],
      ["Role", "UI, UX, and front-end"],
      ["Duration", "3 weeks"],
      ["Tools", "Sketches, HTML, CSS"],
      ["Team", "Solo"],
    ],
    problemTitle: "The existing site led with history",
    problemLead:
      "Thirty years of history matters to regulars. It does not help a parent in the mall who needs to know, in a minute, whether to come in.",
    problemText:
      "The original page already had breakfasts, burgers, waffles, milkshakes, kiddies’ meals, and weekday specials — but the story sat on top of the food. On a phone in a corridor that order delayed the decision. The redesign kept the content and rewrote the sequence.",
    problems: [
      "Visitors decide by craving, not by reading thirteen categories",
      "Weekday specials change, so a static menu block goes stale",
      "A history-first page delays the only decision that matters",
      "Families need a visible children’s option, not a footnote",
      "Call, visit, and delivery have to stay findable after the scroll",
    ],
    solutions: [
      "Open with the food and a short promise, not the founding story",
      "Turn the menu into a few cravings: breakfast, burgers, waffles, kiddies, milkshakes, specials",
      "Give “today at Elma’s” its own block so a weekday offer can change without rewriting the page",
      "Keep the phone number and Mayville Mall in the header and again at the end",
      "Tell the story after the meal, for the people who want to stay",
    ],
    discoveryIntro:
      "I watched the decision as a one-minute task in a mall, not as a reading task at a desk. That reordered the page.",
    persona: {
      name: "Reneilwe M.",
      meta: "Parent · deciding inside Mayville Mall",
      quote:
        "We’ve finished the shops. I need to know there’s something for my daughter and something I’ll actually eat, then I’ll walk over.",
      pains: [
        "A menu that starts as a long list",
        "No obvious children’s option",
        "Today’s special mixed into everything else",
      ],
      goals: [
        "Pick a direction in under a minute",
        "See that children are expected",
        "Call or find the mall entrance without scrolling back to the top",
      ],
    },
    methods: [
      {
        title: "Visit framing",
        why: "Elma’s is in a mall. Most first reads happen standing up, often with a child, often with a weekday special as the reason to stop. I framed the page around that minute.",
        found:
          "The useful objects were already in the business: cravings, a senior special on weekdays, a Tuesday waffle, a phone number, and a street address inside Mayville Mall. They were not yet the structure of the page.",
        next: "I made “pick a craving” and “today” the two blocks above the story.",
      },
      {
        title: "Order test",
        why: "I tried a history-first layout because the 1992 opening is a good story. I then ran Reneilwe’s minute against it.",
        found:
          "She learned that Elma Read opened when the mall was still rubble. She did not learn, yet, whether there was a kiddies’ meal. The story earned its place. It had taken the wrong one.",
        next: "Food, specials, then the neighbourhood story. Regulars still get the history. Hungry people get lunch.",
      },
    ],
    steps: [
      "Name the one-minute task",
      "Test story against food",
      "Wire the cravings",
      "Build the page",
    ],
    processNote:
      "The history-first wireframe failed the mall test. Nothing in it was wrong. The sequence was. Specials also could not live as a line inside a permanent menu, because Tuesday is not the same offer as Friday. “Today” became a block that can change without touching the rest of the page.",
    before: [
      { label: "The 1992 story", size: "lg" },
      { label: "Then a long menu", size: "md" },
      { label: "Specials as a footnote", size: "sm" },
    ],
    after: [
      { label: "Pick a craving", size: "md" },
      { label: "Today at Elma’s", size: "sm" },
      { label: "The story, after the meal", size: "md" },
      { label: "Call, visit, order", size: "sm" },
    ],
    beforeCaption: "A good story in the way of lunch.",
    afterCaption: "Choose first. Stay for the history.",
    finalIntro:
      "The other visual direction was a full-bleed food photograph on every section. It looked rich and made the menu harder to scan on a phone. The final page uses a navy bar, a warm page, and an orange action for calling, with type doing more of the work than photography. The cravings read as choices. The special reads as today.",
    type: {
      display: "A serif for Elma’s and the headlines",
      body: "A sans for prices, hours, and the menu",
      note: "The name can feel like a place. Prices and the phone number should feel like information, so they stay in the sans.",
    },
    weights: ["Regular", "Medium", "Semibold"],
    colors: [
      { name: "Navy", hex: "#10284F", ink: "light" },
      { name: "Call", hex: "#E07A2F", ink: "light" },
      { name: "Cream", hex: "#F6F1E8", ink: "dark" },
      { name: "Ink", hex: "#1C2430", ink: "light" },
    ],
    screens: [
      {
        variant: "home",
        caption: "The first screen is the food and two ways forward: call, or see the menu.",
      },
      {
        variant: "today",
        caption: "Weekday specials sit in their own block, so Tuesday can change without a new layout.",
      },
      {
        variant: "visit",
        caption: "The mall, the phone number, and delivery stay together once the choice is made.",
      },
    ],
    impact: [
      {
        title: "The page starts with a choice",
        text: "Breakfast, burgers, waffles, kiddies, milkshakes, and specials are the way in. Thirteen categories still exist. They are no longer the first thing to parse.",
      },
      {
        title: "Today can change",
        text: "The senior special and the Tuesday waffle have a home that is allowed to be about the day, not about the permanent menu.",
      },
      {
        title: "The story survived the edit",
        text: "1992, Elma Read, and Mayville Mall are still on the page. They sit where a regular can enjoy them, after a new visitor has already decided to come.",
      },
    ],
    learnings: [
      {
        title: "Hospitality copy has a queue",
        text: "Story, menu, and practical details are all needed. The mistake is serving them in the order a historian would.",
      },
      {
        title: "A special is a component",
        text: "If the offer changes by weekday, it needs its own block. A sentence inside the about text will go stale and get skipped.",
      },
      {
        title: "Next time, the actual plate",
        text: "I would add a few honest photos of the food once the structure is doing its job. Photography should confirm the choice, not replace the menu.",
      },
    ],
  },
};

export function getCaseStudy(id) {
  return caseStudies[id] ?? null;
}
