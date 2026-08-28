// Central content store for the site. In a real build this would be
// swapped for a CMS or database call — every component reads through
// the helper functions below so that swap only touches this file.

export const siteCategories = [
  { slug: "home", name: "HOME", href: "/", dropdown: false },
  { slug: "world", name: "World", href: "/world", dropdown: false },
  { slug: "us", name: "U.S", href: "/us", dropdown: false },
  { slug: "business", name: "Business", href: "/business", dropdown: false },
  { slug: "finance", name: "Finance", href: "/finance", dropdown: false },
  { slug: "entertainment", name: "Entertainment", href: "/entertainment", dropdown: false },
  { slug: "technology", name: "Technology", href: "/technology", dropdown: false },
  { slug: "politics", name: "Politics", href: "/politics", dropdown: false },
  { slug: "sports", name: "Sports", href: "/sports", dropdown: false },
  { slug: "authors", name: "Authors", href: "/authors", dropdown: false },
];

export const categories = [
  { slug: "world", name: "World", tint: "#315A7D", href: "/world" },
  { slug: "us", name: "U.S", tint: "#244E70", href: "/us" },
  { slug: "business", name: "Business", tint: "#7A4B2A", href: "/business" },
  { slug: "finance", name: "Finance", tint: "#2E6B57", href: "/finance" },
  { slug: "entertainment", name: "Entertainment", tint: "#8A3D6E", href: "/entertainment" },
  { slug: "technology", name: "Technology", tint: "#3F5C8A", href: "/technology" },
  { slug: "politics", name: "Politics", tint: "#A52D2D", href: "/politics" },
  { slug: "sports", name: "Sports", tint: "#4D6F2B", href: "/sports" },
];

export const authors = [
  {
    slug: "jack-donovan",
    name: "Jack Donovan",
    role: "Senior Defense Correspondent",
    city: "Washington, D.C.",
    avatar: "/authors/jack-donovan.jpg",
    bio: "Jack covers procurement, doctrine and the Pentagon budget fights that decide what the force looks like a decade from now.",
  },
  {
    slug: "elena-brooks",
    name: "Elena Brooks",
    role: "Naval Affairs Editor",
    city: "Norfolk, VA",
    avatar: "/authors/elena-brooks.jpg",
    bio: "Elena reports on fleet readiness and shipbuilding from the largest naval base in the world.",
  },
  {
    slug: "marcus-reyes",
    name: "Marcus Reyes",
    role: "Ground Forces Reporter",
    city: "Fort Liberty, NC",
    avatar: "/authors/marcus-reyes.jpg",
    bio: "A former infantry NCO turned journalist, Marcus writes on training, doctrine and life in the ranks.",
  },
  {
    slug: "priya-nair",
    name: "Priya Nair",
    role: "Air & Space Correspondent",
    city: "Colorado Springs, CO",
    avatar: "/authors/priya-nair.jpg",
    bio: "Priya tracks airpower, drones and the fast-moving space domain for the newsroom.",
  },
  {
    slug: "tom-whitfield",
    name: "Tom Whitfield",
    role: "Weapons & Technology Writer",
    city: "Quantico, VA",
    avatar: "/authors/tom-whitfield.jpg",
    bio: "Tom writes on small arms, armor and the hardware that ends up in a soldier's hands.",
  },
];

export const posts = [
  {
    slug: "lawmakers-demand-more-information-on-army-helicopter-award",
    title: "Lawmakers Demand More Information on Army Helicopter Award",
    excerpt:
      "A bipartisan group on the Armed Services Committee wants a full accounting of how the latest rotorcraft contract was scored.",
    category: "politics",
    author: "jack-donovan",
    date: "2026-08-14",
    readTime: 6,
    image: "vanguard-01",
    featured: true,
    content: [
      "The award closed out a competition that had run for the better part of three years, and it did so with a margin narrow enough that the losing team requested a formal debrief within forty-eight hours. That request has since turned into a congressional inquiry.",
      "At issue is not the winning airframe itself but the scoring methodology used to compare sustainment costs across two very different maintenance philosophies. Committee staff say the gap between the two bids on that single line item was large enough to flip the outcome had it been weighted differently.",
      "The Army has defended its process as consistent with the solicitation as written, and officials note that every major award of this size draws a protest of some kind. Still, the committee has asked for briefing materials by the end of the month, and a public hearing has not been ruled out.",
    ],
  },
  {
    slug: "16-types-of-military-helicopters-used-by-the-us-military",
    title: "16 Types of Military Helicopters Used By The US Military 16 Types of Military Helicopters Used By The US Military 16 Types of Military Helicopters Used By The US Military",
    excerpt:
      "From heavy-lift transports to attack platforms, a guide to the rotorcraft currently in service across all branches.",
    category: "technology",
    author: "priya-nair",
    date: "2026-08-10",
    readTime: 9,
    image: "vanguard-02",
    featured: true,
    content: [
      "The US fleet spans roles that have very little in common with one another beyond the rotor overhead: medevac, heavy lift, close air support, special operations insertion and ship-based anti-submarine work all have dedicated airframes, and several of them are now decades into service life extensions rather than replacement programs.",
      "What unites most of the newer additions to the fleet is a shift toward modularity — sensor packages, weapons stations and mission kits that can be swapped between sorties rather than airframes built around a single fixed role.",
      "Attrition replacement remains the quiet driver behind most near-term procurement. Training accidents and simple airframe fatigue account for more retirements than combat losses, and the pipeline to replace them takes years to spin up even when funding is approved on schedule.",
    ],
  },
  {
    slug: "bournemouth-air-festival-the-uks-largest-air-festival",
    title: "Bournemouth Air Festival: The UK's Largest Air Festival",
    excerpt:
      "Hundreds of thousands turned out for four days of formation flying, display teams and a joint allied flypast.",
    category: "entertainment",
    author: "priya-nair",
    date: "2026-08-06",
    readTime: 5,
    image: "vanguard-03",
    featured: false,
    content: [
      "The seafront display drew crowds on a scale organisers hadn't seen since before the pandemic, helped by clear skies and a headline flypast that combined display teams from three allied air forces for the first time in the event's history.",
      "For the aircrews involved, the show doubles as a recruiting tool — several of the pilots flying in formation over the beach spent the following days at static displays answering questions from teenagers who, organisers hope, will be filling out applications within the year.",
    ],
  },
  {
    slug: "most-popular-fighter-jets-in-service-around-the-world",
    title: "Most Popular Fighter Jets in Service Around The World",
    excerpt:
      "A look at the airframes that make up the bulk of allied and rival fighter fleets heading into the back half of the decade.",
    category: "world",
    author: "priya-nair",
    date: "2026-08-02",
    readTime: 8,
    image: "vanguard-04",
    featured: false,
    content: [
      "Fifth-generation fighters get most of the headlines, but fourth-generation airframes still make up the majority of active fighter inventories worldwide, kept relevant through radar, avionics and weapons upgrades that cost a fraction of a new build.",
      "That gap is expected to narrow steadily over the next decade as production lines for newer platforms scale up and older airframes reach the end of viable upgrade paths, but for now the math still favors keeping proven jets flying.",
    ],
  },
  {
    slug: "what-navy-recruits-go-through-in-boot-camp",
    title: "What Navy Recruits Go Through in Boot Camp ",
    excerpt:
      "Seven weeks, one battle station, and the physical and academic tests that decide who ships out to the fleet.",
    category: "us",
    author: "elena-brooks",
    date: "2026-07-30",
    readTime: 7,
    image: "vanguard-05",
    featured: true,
    content: [
      "Recruit Training Command runs recruits through a schedule built as much around sleep deprivation and shifting priorities as physical exertion, on the theory that shipboard emergencies rarely announce themselves at a convenient hour.",
      "The centerpiece is Battle Stations, a capstone exercise that compresses simulated damage control, firefighting and man-overboard drills into a single overnight event. Divisions that fail key evolutions repeat them rather than move on, which keeps the pass rate lower than most recruits expect going in.",
      "Instructors say the goal isn't to wash recruits out but to normalize working through exhaustion and conflicting orders before anyone does it for real at sea.",
    ],
  },
  {
    slug: "biggest-warship-in-the-world-moors-off-the-south-coast",
    title: "Biggest Warship in The World Moors Off The South Coast",
    excerpt:
      "The carrier's brief port call drew crowds and a formal delegation, part of a wider allied task group deployment.",
    category: "world",
    author: "elena-brooks",
    date: "2026-07-26",
    readTime: 5,
    image: "vanguard-06",
    featured: false,
    content: [
      "The visit was scheduled months in advance as part of a broader deployment meant to demonstrate interoperability between allied carrier strike groups, and local officials used the stop to host a trade delegation aboard for the first time.",
      "For the crew, a port call this size means a rare stretch of shore leave sandwiched between weeks of flight operations — and a logistics headache for the supply officers responsible for restocking a ship that size before it puts back to sea.",
    ],
  },
  {
    slug: "air-force-wants-to-move-fast-on-boat-plane-for-special-operators",
    title: "Air Force Wants to Move Fast on Boat Plane for Special Operators",
    excerpt:
      "A prototype amphibious aircraft aimed at contested-logistics missions is moving toward a fast-tracked evaluation.",
    category: "technology",
    author: "jack-donovan",
    date: "2026-07-21",
    readTime: 6,
    image: "vanguard-07",
    featured: false,
    content: [
      "The concept borrows more from Cold War-era flying boats than from anything currently in the inventory, built around the idea of moving small teams and cargo into locations without a runway — or without a runway anyone wants to be seen using.",
      "Program officials are pushing for an accelerated evaluation timeline, arguing that contested-logistics scenarios in the Pacific make the capability gap urgent enough to skip some of the usual milestone reviews. Not everyone on the requirements side agrees that's wise.",
    ],
  },
  {
    slug: "strategies-to-improve-learning-and-retention-during-training",
    title: "Strategies to Improve Learning and Retention During Training",
    excerpt:
      "New instructional methods are cutting the time it takes recruits to reach proficiency on core combat skills.",
    category: "business",
    author: "marcus-reyes",
    date: "2026-07-17",
    readTime: 6,
    image: "vanguard-08",
    featured: false,
    content: [
      "Spaced repetition and immediate after-action feedback are replacing block-scheduled classroom instruction across several basic training pipelines, following studies showing recruits retained marksmanship fundamentals significantly longer when drills were broken up and repeated over days rather than crammed into a single range session.",
      "Instructors report a longer adjustment period for cadre used to teaching the old way, but say the payoff shows up clearly in qualification scores once a full training cycle has gone through the new model.",
    ],
  },
  {
    slug: "improving-the-effectiveness-of-joint-military-exercises",
    title: "Improving the Effectiveness of Joint Military Exercises",
    excerpt:
      "After a decade of scripted war games, planners are pushing for scenarios with fewer guardrails and less predictable outcomes.",
    category: "world",
    author: "marcus-reyes",
    date: "2026-07-13",
    readTime: 7,
    image: "vanguard-09",
    featured: false,
    content: [
      "Traditional exercises follow a script closely enough that units learn the scenario rather than the underlying problem, according to planners pushing for reform. The proposed alternative introduces an independent opposing force with real decision-making authority, which makes outcomes far less predictable — and far more useful, they argue.",
      "The tradeoff is cost and complexity. A scripted exercise can be run on a fixed budget and timeline; a freeplay exercise with an empowered adversary cell requires more evaluators, more logistics support, and a tolerance for exercises that occasionally go badly for the home team on paper.",
    ],
  },
  {
    slug: "basic-training-is-changing-with-a-focus-on-mentorship",
    title: "Basic Training is Changing With a Focus on Mentorship",
    excerpt:
      "Drill instructors are taking on a coaching role earlier in the cycle, a shift from the traditional shock-first approach.",
    category: "us",
    author: "marcus-reyes",
    date: "2026-07-09",
    readTime: 5,
    image: "vanguard-10",
    featured: false,
    content: [
      "The change reflects a broader rethink of how much of the traditional first-week shock treatment actually serves training outcomes, versus how much simply weeds out recruits who might have succeeded with a different introduction to the culture.",
      "Supporters point to retention numbers through the first year of service; skeptics within the instructor corps worry that softening the opening weeks risks producing troops less prepared for the genuine stress of deployment.",
    ],
  },
  {
    slug: "air-raid-and-fire-drill-instructions-for-the-main-center",
    title: "Air-Raid and Fire Drill Instructions for The Main Center",
    excerpt:
      "Updated protocols standardize response times across installations that had been running on decades-old procedures.",
    category: "us",
    author: "marcus-reyes",
    date: "2026-07-05",
    readTime: 4,
    image: "vanguard-11",
    featured: false,
    content: [
      "The revised protocol consolidates guidance that had drifted apart installation by installation over the years, standardizing muster points, accountability procedures and communication channels so that units rotating between bases aren't relearning the drill from scratch each time.",
    ],
  },
  {
    slug: "adapting-immersive-training-environments-to-develop-squad",
    title: "Adapting Immersive Training Environments to Develop Squad Cohesion",
    excerpt:
      "Mixed-reality training rigs are letting squads rehearse close-quarters scenarios dozens of times a day instead of once a week.",
    category: "technology",
    author: "marcus-reyes",
    date: "2026-07-01",
    readTime: 6,
    image: "vanguard-12",
    featured: false,
    content: [
      "Live-fire range time is expensive and limited, but a mixed-reality rig lets a squad run the same room-clearing scenario a dozen times in an afternoon, with instructors adjusting variables between runs and reviewing decision points on tape immediately afterward.",
      "Early data suggests units training this way reach proficiency faster, though nobody involved argues it replaces live range time entirely — the physical weight of gear and recoil still has to be learned the old way.",
    ],
  },
  {
    slug: "army-continues-build-up-of-integrated-tactical-network",
    title: "Army Continues Build Up of Integrated Tactical Network",
    excerpt:
      "The next tranche of network equipment rolls out to line units this fall, closing gaps identified in the last field exercise.",
    category: "technology",
    author: "jack-donovan",
    date: "2026-06-27",
    readTime: 6,
    image: "vanguard-13",
    featured: false,
    content: [
      "The rollout schedule prioritizes units most likely to deploy in the next eighteen months, a departure from earlier tranches that were distributed roughly evenly regardless of readiness posture.",
      "Soldiers who used earlier hardware versions in field exercises reported improved reliability but flagged battery life as a continuing complaint — a problem the program office says is being addressed in the next equipment refresh rather than the current tranche.",
    ],
  },
  {
    slug: "what-types-of-firearms-are-used-in-the-military",
    title: "What Types of Firearms Are Used in The Military?",
    excerpt:
      "A breakdown of the standard-issue rifles, sidearms and support weapons currently fielded across the services.",
    category: "us",
    author: "tom-whitfield",
    date: "2026-06-22",
    readTime: 8,
    image: "vanguard-14",
    featured: false,
    content: [
      "Standard-issue rifles have converged more than most people expect across the services, with modular receiver systems that let armorers swap barrel lengths and calibers to suit a unit's mission rather than issuing entirely different weapons.",
      "Sidearms and support weapons have seen slower turnover, largely because the case for replacing a platform that already works reliably has to clear a much higher bar than adding a new accessory rail.",
    ],
  },
  {
    slug: "air-force-positions-autonomous-drones-networked-weapon",
    title: "Air Force Positions Autonomous Drones, Networked Weapons Systems",
    excerpt:
      "Unmanned wingmen are moving from demonstration flights to programs of record faster than most analysts expected.",
    category: "technology",
    author: "tom-whitfield",
    date: "2026-06-18",
    readTime: 7,
    image: "vanguard-15",
    featured: false,
    content: [
      "The concept pairs a crewed fighter with several autonomous drones flying in formation, splitting sensor and weapons load across the group so a single pilot can effectively control a much larger strike package than the cockpit alone would allow.",
      "Cost is the argument doing most of the persuading in budget hearings: each drone is priced to be treated as expendable in a way a crewed fighter never can be, which changes the risk calculus for contested missions entirely.",
    ],
  },
  {
    slug: "differences-between-us-military-tanks-and-armored-vehicles",
    title: "F-22 Raptor Fighter Shot Down Cylindrical Object Flying Over Sea",
    excerpt:
      "Details remain limited, but officials confirmed the intercept was authorized after the object entered restricted airspace.",
    category: "world",
    author: "priya-nair",
    date: "2026-06-14",
    readTime: 5,
    image: "vanguard-16",
    featured: false,
    content: [
      "Officials have declined to characterize the object beyond confirming it was unmanned and posed no immediate threat to persons on the ground, a description that has done little to quiet speculation given how few details have been released publicly.",
      "The intercept is the latest in a string of similar incidents this year, and lawmakers on the relevant oversight committees have asked for a classified briefing before the next public statement is issued.",
    ],
  },
  {
    slug: "navy-joins-one-of-the-most-extensive-military-exercises",
    title: "Navy Joins One of The Most Extensive Military Exercises This Year",
    excerpt:
      "More than a dozen allied nations are contributing ships, aircraft and personnel to the multi-week exercise.",
    category: "world",
    author: "elena-brooks",
    date: "2026-06-10",
    readTime: 6,
    image: "vanguard-17",
    featured: false,
    content: [
      "Coordination alone is most of the challenge at this scale — communications protocols, rules of engagement and even basic terminology have to be reconciled across a dozen navies before a single ship gets underway together.",
      "Planners say the value of the exercise has less to do with any single scenario rehearsed and more to do with the relationships built between staff officers who will be the ones coordinating a real response if one is ever needed.",
    ],
  },
  {
    slug: "top-10-fastest-aircraft-carriers-and-warship-in-the-world",
    title: "Top 10 Fastest Aircraft Carriers and Warships in The World",
    excerpt:
      "Speed matters less than it used to for carrier operations, but the numbers still make for a good argument at the bar.",
    category: "world",
    author: "elena-brooks",
    date: "2026-06-06",
    readTime: 7,
    image: "vanguard-18",
    featured: false,
    content: [
      "Top speed on a modern carrier is rarely the operational constraint it once was — sortie generation rate and magazine depth matter far more to a strike group's effectiveness than a few extra knots. Still, the numbers remain a point of national pride and a genuine engineering achievement.",
    ],
  },
  {
    slug: "military-training-and-exercise-management-solutions",
    title: "Military Training and Exercise Management Solutions",
    excerpt:
      "A new scheduling platform is cutting the administrative overhead that used to eat into actual training time.",
    category: "business",
    author: "marcus-reyes",
    date: "2026-06-02",
    readTime: 5,
    image: "vanguard-19",
    featured: false,
    content: [
      "Range scheduling conflicts and paperwork bottlenecks have historically eaten a surprising share of available training time, according to unit training officers who welcomed the new platform mostly for what it lets them stop doing rather than any new capability it adds.",
    ],
  },
  {
    slug: "guide-on-setting-up-search-and-rescue-teams",
    title: "Guide on Setting Up Search and Rescue Teams",
    excerpt:
      "Standing up a combat search and rescue detachment from scratch takes more than volunteers and a helicopter.",
    category: "us",
    author: "marcus-reyes",
    date: "2026-05-29",
    readTime: 6,
    image: "vanguard-20",
    featured: false,
    content: [
      "Certification requirements alone can take the better part of a year to satisfy, and that's before accounting for the aircrew coordination and medical training that separates a functional CSAR detachment from a group of volunteers with good intentions.",
    ],
  },
];

export function getAllPosts() {
  return [...posts].sort((a, b) => new Date(b.date) - new Date(a.date));
}

export function getFeaturedPosts() {
  return posts.filter((p) => p.featured);
}

export function getPostBySlug(slug) {
  return posts.find((p) => p.slug === slug);
}

export function getPostsByCategory(slug) {
  return getAllPosts().filter((p) => p.category === slug);
}

export function getPostsByAuthor(slug) {
  return getAllPosts().filter((p) => p.author === slug);
}

export function getCategoryBySlug(slug) {
  return categories.find((c) => c.slug === slug);
}

export function getPostHref(post) {
  const category = getCategoryBySlug(post.category);
  return category ? `${category.href}/${post.slug}` : `/${post.slug}`;
}

export function getCategoryHref(slug) {
  return getCategoryBySlug(slug)?.href || "/";
}

export function getAuthorBySlug(slug) {
  return authors.find((a) => a.slug === slug);
}

export function getRelatedPosts(post, count = 3) {
  return getAllPosts()
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, count);
}

export function getPopularPosts(count = 3) {
  return posts.slice(0, count);
}

export function searchPosts(query) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return posts.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.excerpt.toLowerCase().includes(q) ||
      getCategoryBySlug(p.category)?.name.toLowerCase().includes(q)
  );
}

export function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
