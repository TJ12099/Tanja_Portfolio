import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dir = path.join(__dirname, "..", "public");

function apply(file, pairs) {
  let html = fs.readFileSync(path.join(dir, file), "utf8");
  for (const [from, to] of pairs) {
    if (!html.includes(from)) {
      console.error("MISSING in", file, ":", from.slice(0, 100));
      process.exitCode = 1;
      continue;
    }
    const count = html.split(from).length - 1;
    html = html.split(from).join(to);
    if (count !== 1) console.warn("replaced", count, "times:", from.slice(0, 60));
  }
  fs.writeFileSync(path.join(dir, file), html);
  console.log("updated", file);
}

const karin = [
  [
    "Nexus Business Solutions — UX Case Study | Tanja Nel",
    "Karin Bronkhorst — UX Case Study | Tanja Nel",
  ],
  [
    "https://tj12099.github.io/Nexus_Dashboard/",
    "https://tj12099.github.io/Karin-Bronkhorst/karin_latest.html",
  ],
  [" — Nexus Business Solutions", " — Karin Bronkhorst"],
  [">Nexus Business Solutions</p>", ">Karin Bronkhorst</p>"],
  [
    "Nexus Business Solutions is a dark-mode client management and executive analytics web dashboard designed to replace scattered spreadsheets with a unified daily command center. The interface balances restful obsidian surfaces with luminous cobalt and cyan accents so teams can review client health, manage workspaces, and track deliverables with calm precision.",
    "Karin Bronkhorst is an educational psychologist in Bryanston. The site introduces her, holds a long list of therapies, and still feels safe for someone deciding whether to call. I designed and built the page around that first decision, not around a brochure of every method.",
  ],
  [
    "Role:</strong> UI/UX Designer &amp; Front-End Developer",
    "Role:</strong> UI, UX, and front-end",
  ],
  ["Scope:</strong> Client Management Web App", "Scope:</strong> Practice website"],
  [
    "Focus:</strong> Workflow Clarity &amp; Dark-Mode UI",
    "Focus:</strong> Trust &amp; first-contact clarity",
  ],
  ["Tools:</strong> Figma, Canva, Cursor AI", "Tools:</strong> Sketches, HTML, CSS"],
  ["Scattered Tools &amp; Mental Fatigue", "Too many therapies, one anxious question"],
  [
    "Small business teams often bounce between separate spreadsheets, calendar tabs, and task lists just to check client health. Bright, cramped interfaces add visual strain during long workdays and hide urgent priorities behind deep menus.",
    "People do not arrive looking for an acronym. They arrive wondering if this practice can help them, their child, or a teenager, and whether it is all right to make contact. Put the full therapy list first and the page starts to feel like a clinic menu.",
  ],
  ["A Calm, Focused Command Center", "A calmer way to start therapy"],
  [
    "Nexus unifies executive KPIs, dedicated client workspaces, and milestone timelines inside a low-glare obsidian interface. Clear visual hierarchy and gentle luminous accents guide attention straight to what needs action today.",
    "The page opens with Karin, her qualification, and a plain description of the work. Services stay scannable after the introduction, contact repeats so the next step is never one screen away, and a personal palette keeps the visit from feeling like a hospital.",
  ],
  [
    "Human-centered 5-stage UX workflow",
    "From content audit to a calmer first visit",
  ],
  [
    "Identified where scattered client records, disconnected spreadsheets, and manual status updates slowed the team down during daily operations.",
    "Audited the existing practice copy to see what a first-time visitor is asked to understand before they are offered a next step.",
  ],
  [
    "Prioritized the core workspace views needed for quick client status checks, streamlined task tracking, and clear next steps across every account.",
    "Defined the primary job of the first screen: who Karin is, who she sees, and how to reach the Bryanston office.",
  ],
  [
    "Organized dashboard layouts, navigation hierarchies, and summary cards so key project details stand out immediately without visual clutter.",
    "Explored service-first versus person-first layouts, keeping the eight therapies while refusing to let the list be the hero.",
  ],
  [
    "Built an interactive front-end version in Cursor AI to test real navigation flows, client switching, and everyday scheduling tasks.",
    "Wired the introduction, scannable services, four-step path into care, and repeated contact blocks into a working page.",
  ],
  [
    "Reviewed visual clarity, spacing balance, and responsiveness across desktop and mobile screen sizes, refining rough spots for a smoother experience.",
    "Walked the page as a parent looking for help after a hard term at school, then refined language and order so trust shows up before every modality.",
  ],
  // Style guide colors (scoped — do not touch dark-mode CSS vars)
  ["copyHex('#070913', 'Deep Obsidian')", "copyHex('#002E62', 'Navy')"],
  ["bg-[#070913]", "bg-[#002E62]"],
  [">Deep Obsidian</p>", ">Navy</p>"],
  ["copyHex('#3B28CC', 'Electric Indigo')", "copyHex('#2A63A7', 'Blue mid')"],
  ["bg-[#3B28CC]", "bg-[#2A63A7]"],
  [">Electric Indigo</p>", ">Blue mid</p>"],
  ["copyHex('#00D2FF', 'Luminous Cyan')", "copyHex('#83BEFF', 'Sky')"],
  ["bg-[#00D2FF]", "bg-[#83BEFF]"],
  [">Luminous Cyan</p>", ">Sky</p>"],
  ["copyHex('#FF3B6B', 'Signal Coral')", "copyHex('#D1E3FD', 'Light blue')"],
  ["bg-[#FF3B6B]", "bg-[#D1E3FD]"],
  [">Signal Coral</p>", ">Light blue</p>"],
  ["              #070913\n", "              #002E62\n"],
  ["              #3B28CC\n", "              #2A63A7\n"],
  ["              #00D2FF\n", "              #83BEFF\n"],
  ["              #FF3B6B\n", "              #D1E3FD\n"],
  ["Confident headers &amp; KPI numbers", "The Nautigal for the name"],
  ["Bold Display", "Script name"],
  [">Montserrat</p>", ">The Nautigal</p>"],
  ["Clean UI &amp; Body", "Readable body"],
  ["Montserrat Medium", "Montserrat"],
  [
    "Breezy legibility for schedules, notes &amp; client metadata.",
    "Services, steps, and phone numbers stay easy to scan.",
  ],
  ["Dark-Mode Focus", "Personal palette"],
  ["Clear Visual Hierarchy", "Plain-language intro"],
  ["Scannable Card Grid", "Scannable services"],
  ["Calming Color Contrast", "Contact within reach"],
  // Solutions tabs
  ["Executive Analytics", "Who Karin is"],
  [">Overview</span>", ">Intro</span>"],
  ["Client Workspaces", "Who she sees"],
  [">Directory</span>", ">Audience</span>"],
  ["Schedule &amp; Tasks", "Reach out"],
  [">Timeline</span>", ">Contact</span>"],
  ["Feature 01 • Executive Overview", "Feature 01 • First screen"],
  [
    "Instant Daily Clarity Without Metric Overload",
    "The first screen answers the visit",
  ],
  [
    "<strong>Real-Time KPI Summary Cards:</strong> Surfaces active retainers, completion velocity, and urgent priorities in a single scannable row.",
    "<strong>Name and qualification first:</strong> A visitor can tell this is an educational psychologist before learning eight therapy names.",
  ],
  [
    "<strong>Completion Ring &amp; Priority Feed:</strong> Visualizes daily sprint progress alongside one-click deliverable checklists.",
    "<strong>A clear way in:</strong> Phone, email, and the Bryanston office sit with the introduction, not only at the end.",
  ],
  [
    "Feature 02 • Client Directory &amp; Workspace",
    "Feature 02 • Services &amp; audience",
  ],
  [
    "Dedicated Client Context in One Click",
    "Services you can scan after the introduction",
  ],
  [
    "<strong>Searchable Client Profiles:</strong> Instant filtering by account status, project tier, or lead point of contact.",
    "<strong>Who the practice sees:</strong> Children, teens, adults, parents, and LGBTQIA+ clients are named near the top.",
  ],
  [
    "<strong>Dedicated Route Workspaces (/clients/1):</strong> Houses stakeholder details, active scopes, and status badges in one view.",
    "<strong>Eight therapies as a set:</strong> EMDR, sandplay, play therapy, and the rest stay findable without owning the first read.",
  ],
  [
    "Feature 03 • Schedule &amp; Deliverables",
    "Feature 03 • Path into care",
  ],
  [
    "Zero Missed Deadlines or Handoff Bottlenecks",
    "Reach out, from the first screen",
  ],
  [
    "<strong>Interactive Milestone Timeline:</strong> Chronological view linking client check-ins directly to deliverable due dates.",
    "<strong>Four clear steps:</strong> Reach out, assessment, a plan, and ongoing work — so the path feels human, not clinical.",
  ],
  [
    "<strong>Color-Coded Urgency Signals:</strong> Distinguishes sync calls, client reviews, and final handoffs at a glance.",
    "<strong>Contact repeated:</strong> The next step is never one long scroll away when someone is ready to call.",
  ],
  // Interfaces
  ["Primary Command Screen", "Opening visit"],
  [
    "Executive Overview &amp; AI Insights",
    "Introduction &amp; first contact",
  ],
  [
    "Designed as the daily starting point, pairing a live client health ring with proactive AI priority alerts so leads immediately spot bottlenecks before digging into individual accounts.",
    "The first screen names Karin, her qualification, and offers a way in — so a worried parent does not have to translate clinical terms before deciding to reach out.",
  ],
  ["At-a-glance status visibility", "Who Karin is, up front"],
  ["Priority-first information hierarchy", "Plain language before modalities"],
  ["One-click daily triage", "Contact on the first screen"],
  ["Account Navigation", "Services on the page"],
  ["Client Directory &amp; Workspace", "Therapies you can scan"],
  [
    "Replaces nested folder trees with scannable account cards that surface account health, active deliverables, and a one-click jump into each client’s dedicated workspace.",
    "Services stay on the page as a set you can scan, not as the headline. Someone who already wants EMDR or an assessment can still find it.",
  ],
  ["Scannable status badges", "Eight services, second read"],
  ["Streamlined search &amp; filtering", "Who the practice sees"],
  ["Unified client context", "No clinic-menu overwhelm"],
  ["Milestone Execution", "Getting in touch"],
  [
    "Schedule &amp; Deliverable Management",
    "Phone, email &amp; Bryanston office",
  ],
  [
    "Groups upcoming client checkpoints and handoff milestones chronologically with interactive completion states, keeping delivery momentum visible without manual status chasing.",
    "Phone, email, and the Bryanston office are a block of their own — available with the introduction and again at the close.",
  ],
  ["Clear timeline visibility", "Contact as its own block"],
  ["Automated deadline grouping", "Repeated through the page"],
  ["Reduced manual follow-ups", "Matches how people decide"],
  // CTA
  ["Explore Nexus Business Solutions", "Explore Karin Bronkhorst"],
  [
    "Test the responsive navigation, client directory workspaces, and dark-mode dashboard directly in your browser.",
    "Open the live practice site and walk the first visit: introduction, services, and how to get in touch.",
  ],
  ["Launch Live Dashboard", "View Live Site"],
  ["href=\"#/work/elmas\"", "href=\"#/work/nexus\""],
  [
    "goToProject(event, '/work/elmas')",
    "goToProject(event, '/work/nexus')",
  ],
];

const elmas = [
  [
    "Nexus Business Solutions — UX Case Study | Tanja Nel",
    "Elma's — UX Case Study | Tanja Nel",
  ],
  [
    "https://tj12099.github.io/Nexus_Dashboard/",
    "https://tj12099.github.io/Elma-s/",
  ],
  [" — Nexus Business Solutions", " — Elma's"],
  [">Nexus Business Solutions</p>", ">Elma's</p>"],
  [
    "Nexus Business Solutions is a dark-mode client management and executive analytics web dashboard designed to replace scattered spreadsheets with a unified daily command center. The interface balances restful obsidian surfaces with luminous cobalt and cyan accents so teams can review client health, manage workspaces, and track deliverables with calm precision.",
    "Elma's already had a website — full of real menu, history since 1992, and contact details. This case study is a redesign of that existing site: same restaurant, same content, reworked so a hungry visitor in Mayville Mall can choose a meal and act in under a minute.",
  ],
  [
    "Role:</strong> UI/UX Designer &amp; Front-End Developer",
    "Role:</strong> UI, UX, and front-end",
  ],
  ["Scope:</strong> Client Management Web App", "Scope:</strong> Website redesign"],
  [
    "Focus:</strong> Workflow Clarity &amp; Dark-Mode UI",
    "Focus:</strong> Restructure for the mall visit",
  ],
  ["Tools:</strong> Figma, Canva, Cursor AI", "Tools:</strong> Sketches, HTML, CSS"],
  ["Scattered Tools &amp; Mental Fatigue", "The existing site led with history"],
  [
    "Small business teams often bounce between separate spreadsheets, calendar tabs, and task lists just to check client health. Bright, cramped interfaces add visual strain during long workdays and hide urgent priorities behind deep menus.",
    "The original page already had the menu, specials, and contact details — but the 1992 story sat on top of the food. On a phone in the mall corridor, that order delayed the only decision that mattered: whether to walk in now.",
  ],
  ["A Calm, Focused Command Center", "Keep the content, rewrite the order"],
  [
    "Nexus unifies executive KPIs, dedicated client workspaces, and milestone timelines inside a low-glare obsidian interface. Clear visual hierarchy and gentle luminous accents guide attention straight to what needs action today.",
    "The redesign kept Elma's story, menu, and contact — then reworked the structure. Food and cravings open the page, “today” gets its own block, and the neighbourhood history moves after the meal for people who want to stay.",
  ],
  [
    "Human-centered 5-stage UX workflow",
    "Audit → restructure → redesign of the live site",
  ],
  [
    "Identified where scattered client records, disconnected spreadsheets, and manual status updates slowed the team down during daily operations.",
    "Walked the existing site as a one-minute mall visit — standing, often with a child, often hunting for today’s special before committing to walk over.",
  ],
  [
    "Prioritized the core workspace views needed for quick client status checks, streamlined task tracking, and clear next steps across every account.",
    "Audited what the live site already had: cravings, weekday specials, phone, and Mayville Mall. The problem was sequence, not missing content.",
  ],
  [
    "Organized dashboard layouts, navigation hierarchies, and summary cards so key project details stand out immediately without visual clutter.",
    "Compared keeping the history-first layout against a food-first rework. The story earned its place — on the original site it had taken the wrong one.",
  ],
  [
    "Built an interactive front-end version in Cursor AI to test real navigation flows, client switching, and everyday scheduling tasks.",
    "Rebuilt the page around the reworked order: cravings, today’s specials, then the neighbourhood story, with call / visit / order kept findable.",
  ],
  [
    "Reviewed visual clarity, spacing balance, and responsiveness across desktop and mobile screen sizes, refining rough spots for a smoother experience.",
    "Checked the redesign against the original: a parent could pick a direction in under a minute and still find the mall and phone without scrolling back up.",
  ],
  // Style guide colors (scoped — do not touch dark-mode CSS vars)
  ["copyHex('#070913', 'Deep Obsidian')", "copyHex('#10284F', 'Navy')"],
  ["bg-[#070913]", "bg-[#10284F]"],
  [">Deep Obsidian</p>", ">Navy</p>"],
  ["copyHex('#3B28CC', 'Electric Indigo')", "copyHex('#E07A2F', 'Call')"],
  ["bg-[#3B28CC]", "bg-[#E07A2F]"],
  [">Electric Indigo</p>", ">Call</p>"],
  ["copyHex('#00D2FF', 'Luminous Cyan')", "copyHex('#F6F1E8', 'Cream')"],
  ["bg-[#00D2FF]", "bg-[#F6F1E8]"],
  [">Luminous Cyan</p>", ">Cream</p>"],
  ["copyHex('#FF3B6B', 'Signal Coral')", "copyHex('#1C2430', 'Ink')"],
  ["bg-[#FF3B6B]", "bg-[#1C2430]"],
  [">Signal Coral</p>", ">Ink</p>"],
  ["              #070913\n", "              #10284F\n"],
  ["              #3B28CC\n", "              #E07A2F\n"],
  ["              #00D2FF\n", "              #F6F1E8\n"],
  ["              #FF3B6B\n", "              #1C2430\n"],
  ["Confident headers &amp; KPI numbers", "Elma's and the headlines"],
  ["Bold Display", "Place name"],
  [">Montserrat</p>", ">Serif display</p>"],
  ["Clean UI &amp; Body", "Menu &amp; details"],
  ["Montserrat Medium", "Sans for prices &amp; hours"],
  [
    "Breezy legibility for schedules, notes &amp; client metadata.",
    "Prices and the phone number should feel like information.",
  ],
  ["Dark-Mode Focus", "Warm page ground"],
  ["Clear Visual Hierarchy", "Food before story"],
  ["Scannable Card Grid", "Specials extracted"],
  ["Calming Color Contrast", "Orange call action"],
  // Solutions tabs
  ["Executive Analytics", "Food first"],
  [">Overview</span>", ">Rework</span>"],
  ["Client Workspaces", "Today at Elma's"],
  [">Directory</span>", ">Specials</span>"],
  ["Schedule &amp; Tasks", "Visit &amp; call"],
  [">Timeline</span>", ">Find us</span>"],
  ["Feature 01 • Executive Overview", "Feature 01 • Restructured hero"],
  [
    "Instant Daily Clarity Without Metric Overload",
    "From history-first to choice-first",
  ],
  [
    "<strong>Real-Time KPI Summary Cards:</strong> Surfaces active retainers, completion velocity, and urgent priorities in a single scannable row.",
    "<strong>Same menu, clearer entry:</strong> Breakfast, burgers, waffles, kiddies, and milkshakes become the way in — the long category list stays, but it no longer opens the visit.",
  ],
  [
    "<strong>Completion Ring &amp; Priority Feed:</strong> Visualizes daily sprint progress alongside one-click deliverable checklists.",
    "<strong>Reworked first screen:</strong> Call or see the menu replace the founding story as the first actions.",
  ],
  [
    "Feature 02 • Client Directory &amp; Workspace",
    "Feature 02 • Specials extracted",
  ],
  [
    "Dedicated Client Context in One Click",
    "Pulled “today” out of the old menu tangle",
  ],
  [
    "<strong>Searchable Client Profiles:</strong> Instant filtering by account status, project tier, or lead point of contact.",
    "<strong>Weekday specials as their own block:</strong> On the original site they got lost. The redesign gives Tuesday its own home without rewriting the permanent menu.",
  ],
  [
    "<strong>Dedicated Route Workspaces (/clients/1):</strong> Houses stakeholder details, active scopes, and status badges in one view.",
    "<strong>Children made visible:</strong> Kiddies' meals move from a footnote in the old structure to a clear craving option.",
  ],
  [
    "Feature 03 • Schedule &amp; Deliverables",
    "Feature 03 • Contact &amp; story",
  ],
  [
    "Zero Missed Deadlines or Handoff Bottlenecks",
    "Practical details stay; history moves down",
  ],
  [
    "<strong>Interactive Milestone Timeline:</strong> Chronological view linking client check-ins directly to deliverable due dates.",
    "<strong>Contact regrouped:</strong> Mayville Mall, phone, and delivery sit together once the meal is picked — easier to find than on the old long scroll.",
  ],
  [
    "<strong>Color-Coded Urgency Signals:</strong> Distinguishes sync calls, client reviews, and final handoffs at a glance.",
    "<strong>Story kept, not cut:</strong> 1992 and Elma Read remain — moved after the decision so regulars still get the history.",
  ],
  // Interfaces
  ["Primary Command Screen", "Before → after hero"],
  ["Executive Overview &amp; AI Insights", "Food &amp; a way forward"],
  [
    "Designed as the daily starting point, pairing a live client health ring with proactive AI priority alerts so leads immediately spot bottlenecks before digging into individual accounts.",
    "Where the original opened on history, the redesign opens on food and two ways forward: call, or see the menu — so a parent finishing the shops can decide in under a minute.",
  ],
  ["At-a-glance status visibility", "Cravings replace the old lead"],
  ["Priority-first information hierarchy", "Call or menu, immediately"],
  ["One-click daily triage", "History no longer blocks lunch"],
  ["Account Navigation", "Restructured offers"],
  ["Client Directory &amp; Workspace", "Today at Elma's"],
  [
    "Replaces nested folder trees with scannable account cards that surface account health, active deliverables, and a one-click jump into each client’s dedicated workspace.",
    "Specials used to sit inside the permanent menu. The redesign gives them their own block so the senior special and Tuesday waffle can change without touching the rest of the page.",
  ],
  ["Scannable status badges", "Specials pulled into a component"],
  ["Streamlined search &amp; filtering", "Children’s option made obvious"],
  ["Unified client context", "No longer buried in the old menu"],
  ["Milestone Execution", "Reordered close"],
  ["Schedule &amp; Deliverable Management", "Mall, phone &amp; delivery"],
  [
    "Groups upcoming client checkpoints and handoff milestones chronologically with interactive completion states, keeping delivery momentum visible without manual status chasing.",
    "Contact details were always on the old site — just hard to recover mid-scroll. The redesign groups mall, phone, and delivery after the choice, and parks the neighbourhood story for people who want to stay.",
  ],
  ["Clear timeline visibility", "Mayville Mall easier to find"],
  ["Automated deadline grouping", "Phone kept in reach"],
  ["Reduced manual follow-ups", "Story kept, moved after the meal"],
  // CTA
  ["Explore Nexus Business Solutions", "Explore Elma's"],
  ["Experience the Live Prototype", "See the redesigned site"],
  [
    "Test the responsive navigation, client directory workspaces, and dark-mode dashboard directly in your browser.",
    "Open the reworked live site and walk the one-minute visit: pick a craving, check today, then call or find the mall.",
  ],
  ["Launch Live Dashboard", "View Live Site"],
  ["href=\"#/work/elmas\"", "href=\"#/work/riakona-electrical\""],
  [
    "goToProject(event, '/work/elmas')",
    "goToProject(event, '/work/riakona-electrical')",
  ],
];

const riakona = [
  [
    "Nexus Business Solutions — UX Case Study | Tanja Nel",
    "Riakona Electrical — UX Case Study | Tanja Nel",
  ],
  [
    "https://tj12099.github.io/Nexus_Dashboard/",
    "https://tj12099.github.io/Riakona-Electrical/",
  ],
  [" — Nexus Business Solutions", " — Riakona Electrical"],
  [">Nexus Business Solutions</p>", ">Riakona Electrical</p>"],
  [
    "Nexus Business Solutions is a dark-mode client management and executive analytics web dashboard designed to replace scattered spreadsheets with a unified daily command center. The interface balances restful obsidian surfaces with luminous cobalt and cyan accents so teams can review client health, manage workspaces, and track deliverables with calm precision.",
    "Riakona Electrical Solutions and Projects is a 24/7 electrical contracting site for Pretoria Central. The page has to prove they can handle urgent faults, installations, backup power, and compliance — then make calling or requesting a quote the easiest next step.",
  ],
  [
    "Role:</strong> UI/UX Designer &amp; Front-End Developer",
    "Role:</strong> UI, UX, and front-end",
  ],
  ["Scope:</strong> Client Management Web App", "Scope:</strong> Business website"],
  [
    "Focus:</strong> Workflow Clarity &amp; Dark-Mode UI",
    "Focus:</strong> Trust, services &amp; fast contact",
  ],
  ["Tools:</strong> Figma, Canva, Cursor AI", "Tools:</strong> Sketches, HTML, CSS"],
  [
    "Scattered Tools &amp; Mental Fatigue",
    "Urgent need buried under a long service list",
  ],
  [
    "Small business teams often bounce between separate spreadsheets, calendar tabs, and task lists just to check client health. Bright, cramped interfaces add visual strain during long workdays and hide urgent priorities behind deep menus.",
    "Someone with a tripped board or a dark house does not want a brochure first. They need to know Riakona is 24/7 in Pretoria, what the team covers, and how to call or WhatsApp immediately.",
  ],
  [
    "A Calm, Focused Command Center",
    "A clear path from fault to dispatch",
  ],
  [
    "Nexus unifies executive KPIs, dedicated client workspaces, and milestone timelines inside a low-glare obsidian interface. Clear visual hierarchy and gentle luminous accents guide attention straight to what needs action today.",
    "The site leads with the 24/7 promise, groups services into scannable categories, proves trust with reviews and experience, and keeps phone, WhatsApp, and quote requests visible throughout.",
  ],
  [
    "Human-centered 5-stage UX workflow",
    "From emergency callout to a clear website path",
  ],
  [
    "Identified where scattered client records, disconnected spreadsheets, and manual status updates slowed the team down during daily operations.",
    "Mapped the two real visits: an urgent fault at night, and a planned quote for wiring, solar, or a COC.",
  ],
  [
    "Prioritized the core workspace views needed for quick client status checks, streamlined task tracking, and clear next steps across every account.",
    "Defined what had to sit above the fold: open hours, Pretoria Central, the main phone numbers, and a short promise of domestic, commercial, industrial, and solar work.",
  ],
  [
    "Organized dashboard layouts, navigation hierarchies, and summary cards so key project details stand out immediately without visual clutter.",
    "Grouped services into Emergency &amp; Faults, Installations &amp; Upgrades, Backup Power &amp; Solar, and Compliance &amp; Contracting instead of one endless list.",
  ],
  [
    "Built an interactive front-end version in Cursor AI to test real navigation flows, client switching, and everyday scheduling tasks.",
    "Built the live page with hero, service sections, about, reviews, and a request-a-quote / WhatsApp path that reuses the same job details.",
  ],
  [
    "Reviewed visual clarity, spacing balance, and responsiveness across desktop and mobile screen sizes, refining rough spots for a smoother experience.",
    "Checked that contact stayed findable on a phone during an outage, and that planned-project visitors could still scan services without losing the call action.",
  ],
  // Style guide colors (scoped — do not touch dark-mode CSS vars)
  ["copyHex('#070913', 'Deep Obsidian')", "copyHex('#0D1526', 'Midnight')"],
  ["bg-[#070913]", "bg-[#0D1526]"],
  [">Deep Obsidian</p>", ">Midnight</p>"],
  ["copyHex('#3B28CC', 'Electric Indigo')", "copyHex('#1A2744', 'Steel navy')"],
  ["bg-[#3B28CC]", "bg-[#1A2744]"],
  [">Electric Indigo</p>", ">Steel navy</p>"],
  ["copyHex('#00D2FF', 'Luminous Cyan')", "copyHex('#FFC400', 'Signal amber')"],
  ["bg-[#00D2FF]", "bg-[#FFC400]"],
  [">Luminous Cyan</p>", ">Signal amber</p>"],
  ["copyHex('#FF3B6B', 'Signal Coral')", "copyHex('#EAF3FF', 'Paper')"],
  ["bg-[#FF3B6B]", "bg-[#EAF3FF]"],
  [">Signal Coral</p>", ">Paper</p>"],
  ["              #070913\n", "              #0D1526\n"],
  ["              #3B28CC\n", "              #1A2744\n"],
  ["              #00D2FF\n", "              #FFC400\n"],
  ["              #FF3B6B\n", "              #EAF3FF\n"],
  ["Confident headers &amp; KPI numbers", "Name and section titles"],
  ["Bold Display", "Strong display"],
  [">Montserrat</p>", ">Montserrat Bold</p>"],
  ["Clean UI &amp; Body", "Services &amp; contact"],
  ["Montserrat Medium", "Montserrat"],
  [
    "Breezy legibility for schedules, notes &amp; client metadata.",
    "Addresses, hours, and phone numbers stay easy to scan in a rush.",
  ],
  ["Dark-Mode Focus", "Night-ready contrast"],
  ["Clear Visual Hierarchy", "24/7 promise first"],
  ["Scannable Card Grid", "Service categories"],
  ["Calming Color Contrast", "Amber call accents"],
  // Solutions tabs
  ["Executive Analytics", "24/7 promise"],
  [">Overview</span>", ">Hero</span>"],
  ["Client Workspaces", "Service groups"],
  [">Directory</span>", ">Services</span>"],
  ["Schedule &amp; Tasks", "Call &amp; quote"],
  [">Timeline</span>", ">Contact</span>"],
  ["Feature 01 • Executive Overview", "Feature 01 • First screen"],
  [
    "Instant Daily Clarity Without Metric Overload",
    "Prove urgency coverage before the brochure",
  ],
  [
    "<strong>Real-Time KPI Summary Cards:</strong> Surfaces active retainers, completion velocity, and urgent priorities in a single scannable row.",
    "<strong>Open 24/7 in Pretoria Central:</strong> Hours, location, and the core electrical promise sit where a stressed visitor can find them first.",
  ],
  [
    "<strong>Completion Ring &amp; Priority Feed:</strong> Visualizes daily sprint progress alongside one-click deliverable checklists.",
    "<strong>Trust signals up front:</strong> Experience, rating, and availability support the decision to call without reading every service.",
  ],
  [
    "Feature 02 • Client Directory &amp; Workspace",
    "Feature 02 • Service categories",
  ],
  [
    "Dedicated Client Context in One Click",
    "Four clear service paths instead of one long list",
  ],
  [
    "<strong>Searchable Client Profiles:</strong> Instant filtering by account status, project tier, or lead point of contact.",
    "<strong>Emergency, installs, backup, compliance:</strong> Visitors pick the job type that matches their night, home, or project.",
  ],
  [
    "<strong>Dedicated Route Workspaces (/clients/1):</strong> Houses stakeholder details, active scopes, and status badges in one view.",
    "<strong>Domestic to industrial:</strong> Homes, businesses, solar, and COC work stay findable without competing as a wall of text.",
  ],
  [
    "Feature 03 • Schedule &amp; Deliverables",
    "Feature 03 • Dispatch &amp; quote",
  ],
  [
    "Zero Missed Deadlines or Handoff Bottlenecks",
    "Phone, WhatsApp, and quote in one place",
  ],
  [
    "<strong>Interactive Milestone Timeline:</strong> Chronological view linking client check-ins directly to deliverable due dates.",
    "<strong>Request a quote or dispatch:</strong> Job details feed the office form and open WhatsApp with the same message for a faster reply.",
  ],
  [
    "<strong>Color-Coded Urgency Signals:</strong> Distinguishes sync calls, client reviews, and final handoffs at a glance.",
    "<strong>Contact repeated:</strong> Mobile, office, email, and address stay available after services and reviews.",
  ],
  // Interfaces
  ["Primary Command Screen", "Opening visit"],
  [
    "Executive Overview &amp; AI Insights",
    "Hero &amp; 24/7 promise",
  ],
  [
    "Designed as the daily starting point, pairing a live client health ring with proactive AI priority alerts so leads immediately spot bottlenecks before digging into individual accounts.",
    "The first screen states 24/7 electrical contracting in Pretoria and puts call / WhatsApp within reach before asking anyone to read every service.",
  ],
  ["At-a-glance status visibility", "Hours and location first"],
  ["Priority-first information hierarchy", "Urgent call path visible"],
  ["One-click daily triage", "Trust stats without clutter"],
  ["Account Navigation", "What they cover"],
  ["Client Directory &amp; Workspace", "Electrical &amp; backup solutions"],
  [
    "Replaces nested folder trees with scannable account cards that surface account health, active deliverables, and a one-click jump into each client’s dedicated workspace.",
    "Services are grouped into emergency faults, installations, backup power and solar, and compliance — so planned and urgent visitors each find a way in.",
  ],
  ["Scannable status badges", "Four service categories"],
  ["Streamlined search &amp; filtering", "Fault vs planned project"],
  ["Unified client context", "No endless service wall"],
  ["Milestone Execution", "Getting hold of them"],
  [
    "Schedule &amp; Deliverable Management",
    "Quote, WhatsApp &amp; address",
  ],
  [
    "Groups upcoming client checkpoints and handoff milestones chronologically with interactive completion states, keeping delivery momentum visible without manual status chasing.",
    "The close of the page gathers address, phone, email, and a quote path so dispatch is never buried under reviews or about copy.",
  ],
  ["Clear timeline visibility", "Office and mobile numbers"],
  ["Automated deadline grouping", "WhatsApp with same details"],
  ["Reduced manual follow-ups", "Pretoria Central address clear"],
  // CTA
  ["Explore Nexus Business Solutions", "Explore Riakona Electrical"],
  [
    "Test the responsive navigation, client directory workspaces, and dark-mode dashboard directly in your browser.",
    "Open the live site and walk the urgent visit: confirm 24/7 cover, scan services, then call or request a quote.",
  ],
  ["Launch Live Dashboard", "View Live Site"],
  ["href=\"#/work/elmas\"", "href=\"#/work/karin-bronkhorst\""],
  [
    "goToProject(event, '/work/elmas')",
    "goToProject(event, '/work/karin-bronkhorst')",
  ],
];

// Fresh copies from nexus each run
fs.copyFileSync(
  path.join(dir, "nexus-case-study.html"),
  path.join(dir, "karin-case-study.html"),
);
fs.copyFileSync(
  path.join(dir, "nexus-case-study.html"),
  path.join(dir, "elmas-case-study.html"),
);
fs.copyFileSync(
  path.join(dir, "nexus-case-study.html"),
  path.join(dir, "riakona-case-study.html"),
);

apply("karin-case-study.html", karin);
apply("elmas-case-study.html", elmas);
apply("riakona-case-study.html", riakona);
