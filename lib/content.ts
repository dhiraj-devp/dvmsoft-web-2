export const copyrightYear = 2026;

export const site = {
  name: "Dvmsoft",
  legalName: "Dvmsoft Technologies",
  location: "India",
  // Placeholder until you confirm the public address.
  email: "hello@dvmsoft.in",
  emailHref: "mailto:hello@dvmsoft.in",
  // Listed on a public directory for dvmsoft.in. Change it here if it is wrong.
  phone: "+91 80103 08357",
  phoneHref: "tel:+918010308357",
  description:
    "Dvmsoft designs and builds websites, mobile apps, and AI tools for businesses in India and beyond.",
};

export const nav = [
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/#work" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "Contact", href: "/#contact" },
] as const;

export const hero = {
  eyebrow: "Web, apps, and AI",
  title: "We build software your customers can actually use.",
  lede: "Tell us what you need. We design it, build it, and put it live. You keep the code and can keep improving it.",
  primary: { label: "Start a project", href: "/#contact" },
  secondary: { label: "See our work", href: "/#work" },
};

export const industries = [
  "Finance",
  "Healthcare",
  "E-commerce",
  "Education",
  "Real Estate",
  "Social",
  "Logistics",
  "Travel",
  "Taxi booking",
] as const;

export const stack = [
  "React",
  "Next.js",
  "Angular",
  "Vue",
  "Node.js",
  "Java",
  "Spring Boot",
  "Flutter",
  "Kotlin",
  "React Native",
  "MongoDB",
  "MySQL",
  "PostgreSQL",
  "Docker",
  "AWS",
] as const;

export const services = [
  {
    index: "01",
    slug: "web-development",
    title: "Web Development",
    summary: "Company websites and web apps you can update and keep running.",
    detail: "A public website, a login dashboard, or both — built so your team can change content without calling us every time.",
    size: "feature",
    headline: "Websites that stay fast and easy to update.",
    lede: "We build the site your customers see and the tools your team uses behind it. You get a live website, a way to edit pages, and the code in your name.",
    audience: "A good fit if you need a new site, a better one than you have now, or a simple dashboard people log into.",
    engagement: "A company website usually takes 4–8 weeks. A web app people log into usually takes 8–16 weeks for the first version.",
    stackLine: "We often use Next.js, React, and Node.js, with a database and hosting you own.",
    youBring: [
      "Your current website, or examples you like",
      "Who will check the work each week",
      "Which pages you need first",
    ],
    offerings: [
      "Company websites: home, services, blog, contact, and search-friendly pages",
      "Web apps: login, roles, and dashboards your team uses every day",
      "Speed and mobile layout so the site works well on phones",
      "A short walkthrough so you know how to update and publish",
    ],
    outcomes: [
      "A live site on your domain",
      "Pages you can change without a developer for every headline",
      "The code in your account — you own it",
    ],
    portfolio: [
      {
        name: "Thread Clothes",
        field: "Fashion site",
        summary: "A clothing catalog with sizes, colours, and filters. The website and the app show the same products.",
        frame: "catalog",
      },
      {
        name: "Needss",
        field: "Store dashboard",
        summary: "A screen for grocery staff: new orders, delivery times, and order status they can update quickly.",
        frame: "basket",
      },
      {
        name: "Wavelink",
        field: "Product site",
        summary: "A simple site that explains the NFC card and sends people to a profile after they tap.",
        frame: "card",
      },
    ],
    workflow: [
      {
        title: "Plan",
        text: "We list the pages, what can wait, and what “done” means. You see a week-by-week plan before we build.",
        icon: "Plan",
      },
      {
        title: "Structure",
        text: "We agree the layout, how pages connect, and how you will edit content.",
        icon: "Design",
      },
      {
        title: "Build",
        text: "Each week you can click a test site. You review real pages, not slides.",
        icon: "Build",
      },
      {
        title: "Check",
        text: "We test phones, forms, and the things that usually break at launch — then we fix them.",
        icon: "Prove",
      },
      {
        title: "Launch",
        text: "We put the site on your domain and stay for the first two weeks in case anything needs a fix.",
        icon: "Launch",
      },
    ],
    faq: [
      {
        question: "Can you rebuild our current website?",
        answer: "Yes. We keep what still works (like pages that rank on Google) and replace what is slow or hard to update.",
      },
      {
        question: "Can we change text and photos ourselves?",
        answer: "Yes, if you want that. We set up simple editing for the pages you change often.",
      },
      {
        question: "Who owns the website?",
        answer: "You do. Hosting, domain, and code sit in your name. We are not locking you in.",
      },
      {
        question: "How do we work together each week?",
        answer: "One short review (about 30–45 minutes) with someone who can say yes or no. That keeps the project moving.",
      },
      {
        question: "How do you price this?",
        answer: "We send a written plan and a price after we understand the pages. We do not quote on the first call.",
      },
    ],
    formTitle: "Tell us about your website.",
    formLede: "Share your current link (or say it is new), the pages you need, and a date if you have one.",
  },
  {
    index: "02",
    slug: "app-development",
    title: "App Development",
    summary: "iPhone and Android apps — from the first screen to the app stores.",
    detail: "Shopping, delivery, booking, and similar apps. You can test on your own phone before customers download it.",
    size: "side",
    headline: "Phone apps that do one job well.",
    lede: "We build iPhone and Android apps people open again: shop, order, book, or track. You get test builds first, then a listing in the stores.",
    audience: "A good fit if you know what the app should do on the first open — for example, place an order or share a contact.",
    engagement: "A test build you can install is often 6–10 weeks. A first store release on both phones is often 12–18 weeks.",
    stackLine: "Flutter or React Native when both phones should feel the same. Native when the phone’s own features matter more.",
    youBring: [
      "Apple and Google developer accounts (we can help you set these up)",
      "The one thing the first version must do",
      "Someone who can answer product questions twice a week",
    ],
    offerings: [
      "Customer apps: browse, pay, and track on iPhone and Android",
      "Staff apps: picking, delivery, or field work",
      "Store listing: icon, screenshots, and the text Apple and Google ask for",
      "A way to send updates after launch without starting over",
    ],
    outcomes: [
      "The app in the App Store and Google Play",
      "A first-open path that gets to the main job in a few taps",
      "Crash alerts turned on before the public download",
    ],
    portfolio: [
      {
        name: "Thread Clothes",
        field: "Shopping app",
        summary: "A women’s wear app to browse, pick a size, and check out. Stock matches the website.",
        frame: "catalog",
      },
      {
        name: "Needss",
        field: "Grocery app",
        summary: "Order groceries, pick a delivery time, and pay. The basket stays saved if the signal drops.",
        frame: "basket",
      },
      {
        name: "Foodiz",
        field: "Food app",
        summary: "Menu, pay, and live order status. The kitchen and the customer see the same order.",
        frame: "route",
      },
    ],
    workflow: [
      {
        title: "Plan",
        text: "We write down the one job the first version must finish. Extra ideas wait for later.",
        icon: "Plan",
      },
      {
        title: "Screens",
        text: "You tap through the flow on a phone-sized prototype before we spend weeks coding.",
        icon: "Design",
      },
      {
        title: "Build",
        text: "Each week you install a test app on your phone and tell us what feels wrong.",
        icon: "Build",
      },
      {
        title: "Test",
        text: "We try mid-range Androids and current iPhones, weak signal, and failed payments.",
        icon: "Prove",
      },
      {
        title: "Release",
        text: "We submit to the stores, help with review questions, and stay for the first week of real users.",
        icon: "Launch",
      },
    ],
    faq: [
      {
        question: "iPhone, Android, or both?",
        answer: "Usually both. If one store matters first, we can ship that one first and follow with the other.",
      },
      {
        question: "Do you build from scratch or take over an app we have?",
        answer: "Both. If you already have an app, we start with what is live and only rewrite if it cannot be updated safely.",
      },
      {
        question: "Who pays for the Apple and Google accounts?",
        answer: "You do, in your company name. That way the listing and the users stay yours.",
      },
      {
        question: "What happens after launch?",
        answer: "We stay for crash fixes. New features can be a next phase or a monthly plan.",
      },
      {
        question: "How long does store review take?",
        answer: "Google is often a few days. Apple can take a week or more. We plan for that in the timeline.",
      },
    ],
    formTitle: "Tell us about your app.",
    formLede: "What should the app do on first open? iPhone, Android, or both? Do you have a launch date?",
  },
  {
    index: "03",
    slug: "ui-ux-design",
    title: "UI/UX Design",
    summary: "Clear screens and a clickable prototype before anyone writes code.",
    detail: "We map the steps a user takes, design the screens, and hand engineers something they can build without guessing.",
    size: "side",
    headline: "See the product before you pay to build it.",
    lede: "We design the path a customer follows and the screens they tap. You try a prototype first. Then engineering builds the right thing.",
    audience: "A good fit if you are about to start development, or users drop off and you are not sure why.",
    engagement: "A focused set of screens is often 3–5 weeks. A full app or product system is often 6–10 weeks.",
    stackLine: "We design in Figma and share a prototype you can tap on your phone.",
    youBring: [
      "Your logo and brand colours if you have them",
      "Who the user is and where they get stuck today",
      "A few real users or staff who can try the prototype, if possible",
    ],
    offerings: [
      "A map of the user journey before we draw screens",
      "A simple visual system so later screens match the first ones",
      "A clickable prototype of the main path",
      "Notes for developers: empty states, errors, and button labels",
    ],
    outcomes: [
      "An agreed main path so coding does not start with guesswork",
      "A set of reusable components for later screens",
      "Files you own and can keep using",
    ],
    portfolio: [
      {
        name: "Thread Clothes",
        field: "Shopping",
        summary: "Browse, filter, pick a size, add to bag. Easy on a phone, with the clothes front and centre.",
        frame: "catalog",
      },
      {
        name: "Wavelink",
        field: "Tap to share",
        summary: "Tap the card, open the profile, save the contact. Three steps. The design stays out of the way.",
        frame: "card",
      },
      {
        name: "Foodiz",
        field: "Ordering",
        summary: "Choose food, pay, and see where the order is — without hunting for a hidden orders tab.",
        frame: "route",
      },
    ],
    workflow: [
      {
        title: "Listen",
        text: "We learn the user, the goal, and what is failing today. Support tickets and analytics help if you have them.",
        icon: "Plan",
      },
      {
        title: "Map",
        text: "Simple flow diagrams first. You approve the path before we polish how it looks.",
        icon: "Design",
      },
      {
        title: "Design",
        text: "Type, colour, and components. New screens should feel like they belong together.",
        icon: "Build",
      },
      {
        title: "Prototype",
        text: "You tap the main path on a phone. We collect notes in one review, then lock the path.",
        icon: "Prove",
      },
      {
        title: "Handoff",
        text: "We walk engineers through the files and stay available for questions in the first build.",
        icon: "Launch",
      },
    ],
    faq: [
      {
        question: "Do you only design, or also build?",
        answer: "Either. Many clients keep us through build so the design does not drift. Design-only is fine if you already have developers.",
      },
      {
        question: "What do we get at the end?",
        answer: "Editable design files, a prototype link, images, and a short note covering errors and empty screens. You own the files.",
      },
      {
        question: "How many changes can we ask for?",
        answer: "Two reviews on the flow, two on the look of the main path. Extra exploration is a separate piece of work.",
      },
      {
        question: "We already have a brand. Will you ignore it?",
        answer: "No. We use your brand and fill in what it usually misses: forms, lists, empty screens, and buttons.",
      },
    ],
    formTitle: "Tell us about your product.",
    formLede: "Who is it for, where do they get stuck, and do you need design only or design plus build?",
  },
  {
    index: "04",
    slug: "ai-solutions",
    title: "AI Solutions",
    summary: "AI inside your product that does a real task — with a person in the loop when it is unsure.",
    detail: "Not a random chatbot. We add help where your team already works: answers, search, drafts, or routing.",
    size: "third",
    headline: "AI that does a job you can measure.",
    lede: "We pick one slow, repeated task — like answering the same questions or finding the right document — and add a careful AI feature inside your product.",
    audience: "A good fit if you can name the task, show us the information it should use, and accept that version one still has a human check.",
    engagement: "A first live feature is often 4–8 weeks. A wider rollout with checks and admin controls is often 8–12 weeks.",
    stackLine: "We use your existing app, plus an AI model you approve. Your data stays in your systems.",
    youBring: [
      "The task, how often it happens, and what a good answer looks like",
      "Access to the files or systems the feature should read",
      "Someone who will check wrong answers in the first week",
    ],
    offerings: [
      "Answers from your own documents or catalog — not the open internet",
      "Help with drafts, sorting, or summaries, with a confirm step",
      "Clear sources so people can check what the AI used",
      "Limits, logs, and a way to turn it off if something goes wrong",
    ],
    outcomes: [
      "A live feature on a real screen, tied to a simple goal (faster answers, fewer tickets)",
      "Wrong answers go to a person instead of making things up",
      "A log of what was asked, what was shown, and what it cost",
    ],
    portfolio: [
      {
        name: "Needss",
        field: "Store help",
        summary: "Short tips for staff on stock and delivery times, so they spend less time hunting the same answers.",
        frame: "board",
      },
      {
        name: "Foodiz",
        field: "Order help",
        summary: "“Where is my order?” is answered from live status. If the system is unsure, a person takes over.",
        frame: "nodes",
      },
      {
        name: "Wavelink",
        field: "Profile fill",
        summary: "Contact fields fill after a tap, then a person can edit. The AI never silently overwrites a name.",
        frame: "card",
      },
    ],
    workflow: [
      {
        title: "Pick the job",
        text: "One task and one way to measure it. We will not add “AI” as a vague extra layer.",
        icon: "Plan",
      },
      {
        title: "Data",
        text: "We agree what the AI may see and who is allowed to see it. Then we start.",
        icon: "Design",
      },
      {
        title: "Try it",
        text: "A small version on a test site with real or sample data. You try it. We write down misses.",
        icon: "Build",
      },
      {
        title: "Safety",
        text: "Tests, fallbacks, and a human check. It goes live only after this exists.",
        icon: "Prove",
      },
      {
        title: "Launch",
        text: "We turn it on for some users first, watch quality and cost, then widen it.",
        icon: "Launch",
      },
    ],
    faq: [
      {
        question: "Is this just ChatGPT on our website?",
        answer: "No. The model is one piece. The work is your data, the screen, the checks, and what happens when the answer is wrong. You keep the account keys.",
      },
      {
        question: "Do we need lots of training data?",
        answer: "Usually no. Using your existing documents is enough to start. Training a custom model is a later choice, not the default.",
      },
      {
        question: "Is our data safe?",
        answer: "It stays in your systems. We do not send customer records to a model until you agree the path.",
      },
      {
        question: "How do we know it works?",
        answer: "We test it on real questions with known good answers. If it does not beat the current process, we say so and stop.",
      },
    ],
    formTitle: "Tell us the task.",
    formLede: "What should the AI do, how often, and where does the information live today?",
  },
  {
    index: "05",
    slug: "cloud",
    title: "Cloud",
    summary: "Hosting, test copies, and a simple way to publish updates.",
    detail: "So a release is a button, not a weekend. You own the cloud account.",
    size: "third",
    headline: "Publishing updates without the stress.",
    lede: "We set up hosting, a test copy of your site, and a clear path from “save” to “live”. Then we show your team how to use it.",
    audience: "A good fit if only one person knows how to publish, or the test site does not match the live one.",
    engagement: "A new setup is often 2–4 weeks. Cleaning up an existing one is often 3–6 weeks.",
    stackLine: "We often use AWS, Docker, and GitHub. If you already use another host, we can work there.",
    youBring: [
      "A cloud account in your company name",
      "Who publishes updates today",
      "Any recent outages you remember",
    ],
    offerings: [
      "A test site that matches the live site",
      "A publish path from your code to live, with a way to undo",
      "Simple alerts when something is down",
      "A short guide: how to publish, how to undo, who to call",
    ],
    outcomes: [
      "Your team can publish without guessing",
      "You can try changes on a test site first",
      "The bill sits in your account, sized for what you actually use",
    ],
    portfolio: [
      {
        name: "Foodiz",
        field: "Busy hours",
        summary: "Order traffic around dinner. Health checks so a bad update does not sit live through the rush.",
        frame: "route",
      },
      {
        name: "Needss",
        field: "Test and live",
        summary: "Matching test and live setups so grocery updates are not a surprise.",
        frame: "board",
      },
      {
        name: "Wavelink",
        field: "Small team",
        summary: "A simple publish path for a small product. No extra hire needed to send a fix.",
        frame: "nodes",
      },
    ],
    workflow: [
      {
        title: "Look first",
        text: "We write down what is live, who can publish, and what recently broke. We do not change production on day one.",
        icon: "Plan",
      },
      {
        title: "Copies",
        text: "Test and live, named clearly, with passwords stored properly.",
        icon: "Design",
      },
      {
        title: "Publish path",
        text: "From your code, to test, to live — plus a way to go back.",
        icon: "Build",
      },
      {
        title: "Watch",
        text: "Alerts that mean “someone should look”, not a noisy channel nobody reads.",
        icon: "Prove",
      },
      {
        title: "Handoff",
        text: "You publish once with us watching, then once without us. We stay reachable for an agreed window.",
        icon: "Launch",
      },
    ],
    faq: [
      {
        question: "Do we have to move to AWS?",
        answer: "No. If your current host is fine, we work there. We suggest AWS when you are starting fresh.",
      },
      {
        question: "Do we need a full-time cloud person?",
        answer: "Not for one product at normal traffic. We leave a path a developer on your team can run.",
      },
      {
        question: "Can you fix a messy live setup?",
        answer: "Yes. First we back it up. Then we make it stable. We do not rebuild everything on day one.",
      },
      {
        question: "Who owns the cloud account?",
        answer: "You do. We get access you can remove at any time.",
      },
    ],
    formTitle: "Tell us how you publish today.",
    formLede: "How do updates go live now, what goes wrong, and which host do you already use?",
  },
  {
    index: "06",
    slug: "api-development",
    title: "API Development",
    summary: "A shared connection so your website, app, and partners all talk to the same system.",
    detail: "Clear rules, login, and docs another team can follow without a long call.",
    size: "third",
    headline: "One connection your website and app can both trust.",
    lede: "We build the layer that holds orders, users, and payments. Your website, app, and partners use the same rules — so they stay in sync.",
    audience: "A good fit if your app and website are starting to copy the same logic, or a partner needs access.",
    engagement: "A first version for an existing product is often 4–8 weeks. More partners and extras often take 8–12 weeks.",
    stackLine: "We usually build a REST API with Node.js or Java, plus clear docs. You own the hosting.",
    youBring: [
      "What the website, app, or partner needs to do",
      "Who is a customer, who is staff, who is a partner",
      "Payment, SMS, or map accounts you already have",
    ],
    offerings: [
      "A clear set of actions: create order, pay, get status, and so on",
      "Login for users, staff, and partners, with keys you can turn off",
      "Payments, SMS, or maps behind your system — not five separate logins in the app",
      "Simple docs and a test setup another team can use this week",
    ],
    outcomes: [
      "Website and app using the same source of truth",
      "A partner can connect from the docs, without a standing meeting",
      "Changes that would break others are planned and dated",
    ],
    portfolio: [
      {
        name: "Foodiz",
        field: "Orders",
        summary: "Create order, pay, and track. Kitchen, rider, and customer all read the same order.",
        frame: "route",
      },
      {
        name: "Wavelink",
        field: "Contacts",
        summary: "A tap writes a contact. Simple, exact fields — the kind of connection that should just work.",
        frame: "card",
      },
      {
        name: "Needss",
        field: "Catalog",
        summary: "Products, basket, and delivery times shared by the shopper app and the store desk.",
        frame: "nodes",
      },
    ],
    workflow: [
      {
        title: "Rules",
        text: "We write what each action does, and what an error looks like. You review this before we code.",
        icon: "Plan",
      },
      {
        title: "Access",
        text: "Who can do what. Keys you can turn off. Written down, not guessed.",
        icon: "Design",
      },
      {
        title: "Build",
        text: "We build it and connect the first real app or website.",
        icon: "Build",
      },
      {
        title: "Test",
        text: "We try busy traffic, bad requests, and payment retries — then we fix what breaks.",
        icon: "Prove",
      },
      {
        title: "Docs",
        text: "We publish simple examples so another team can connect without waiting on us.",
        icon: "Launch",
      },
    ],
    faq: [
      {
        question: "What is an API, in plain words?",
        answer: "It is how your app, website, and other tools share the same data — like orders and users — instead of each keeping a private copy.",
      },
      {
        question: "Can you connect tools we already pay for?",
        answer: "Yes. Payments, SMS, maps, and similar. Your app talks to us; we talk to those tools.",
      },
      {
        question: "Will it be public on the internet?",
        answer: "Only if you want that. Most of our APIs are private, with keys.",
      },
      {
        question: "Who hosts it?",
        answer: "You do. We can set that up if you do not have it yet.",
      },
    ],
    formTitle: "Tell us what needs to connect.",
    formLede: "Website, app, partner — and whether this is new or something that already exists and needs a cleanup.",
  },
  {
    index: "07",
    slug: "saas-products",
    title: "SaaS Products",
    summary: "Software your customers log into, use every week, and can pay for.",
    detail: "Accounts, roles, the main job, and a way to add billing later — not a demo that has to be rebuilt.",
    size: "wide",
    headline: "Software your first customers can log into.",
    lede: "We build the product people sign in to: companies, team members, and the job they pay you for. You can add a second customer without copying everything by hand.",
    audience: "A good fit if you are turning a service or spreadsheet into software, and you know who pays and who uses it daily.",
    engagement: "A first version a real customer can use is often 10–16 weeks. Payments and extra admin often take another 4–8 weeks.",
    stackLine: "A web app (often Next.js), a database, login, and Stripe or Razorpay when you are ready to charge.",
    youBring: [
      "Who pays vs who uses it every day (they are often different people)",
      "The one job you will charge for",
      "Whether each company must only see their own data (almost always yes)",
    ],
    offerings: [
      "Companies, invites, and roles so the right people see the right things",
      "The main screens for the job customers pay for",
      "A simple admin so you can help a customer without digging in the database",
      "Plans and limits, even if you turn on payments in the next phase",
    ],
    outcomes: [
      "A link a real customer can sign up to (or be invited to)",
      "A second company can join without copying the first one",
      "Room to add features later without starting over",
    ],
    portfolio: [
      {
        name: "Needss",
        field: "Store software",
        summary: "Each grocery store is its own workspace: staff, orders, and delivery times.",
        frame: "board",
      },
      {
        name: "Thread Clothes",
        field: "Retail admin",
        summary: "Catalog, staff, and orders a brand can run after launch.",
        frame: "catalog",
      },
      {
        name: "Wavelink",
        field: "Team accounts",
        summary: "Companies and members around the NFC card — the account is what people come back to.",
        frame: "card",
      },
    ],
    workflow: [
      {
        title: "Companies",
        text: "We decide how companies, teams, and data are split. Getting this wrong is expensive later.",
        icon: "Plan",
      },
      {
        title: "Accounts",
        text: "Sign up or invite, email check, and roles. Support access is planned, not improvised.",
        icon: "Design",
      },
      {
        title: "Main job",
        text: "The thing people pay for, working end to end, with one test customer.",
        icon: "Build",
      },
      {
        title: "Plans",
        text: "What each plan includes. Payments when you have a price — not a fake pricing page.",
        icon: "Prove",
      },
      {
        title: "Go live",
        text: "A few real customers, a way to help them, and a list of next features that will not break the core.",
        icon: "Launch",
      },
    ],
    faq: [
      {
        question: "Is this an MVP?",
        answer: "It is a first version a customer can actually use. Login and separate company data are included. Extra growth features wait.",
      },
      {
        question: "When do we take payments?",
        answer: "When you have a price. We still design plans so turning on Stripe or Razorpay is a switch, not a rebuild.",
      },
      {
        question: "Can we start with one customer?",
        answer: "Yes. We still treat them as one company among many, so customer two is not a panic.",
      },
      {
        question: "Do you keep running it for us?",
        answer: "You run it. We can stay for new features. The code, hosting, and customer data stay in your accounts.",
      },
    ],
    formTitle: "Tell us about the product.",
    formLede: "Who pays, who logs in every day, and what job do they need done? Link a prototype if you have one.",
  },
  {
    index: "08",
    slug: "e-commerce",
    title: "E-commerce",
    summary: "Catalog, cart, checkout, and orders — on the web, an app, or both.",
    detail: "Shopify when a standard store is enough. Custom when you need your own checkout, delivery slots, or app.",
    size: "base",
    headline: "A store people can finish paying in.",
    lede: "We set up products, cart, payment, and the screen your team uses to fulfil orders. Website and app can share stock so you are not running two shops.",
    audience: "A good fit if you already sell (or have products ready) and checkout, stock, or mobile is where you lose sales.",
    engagement: "A Shopify store is often 4–8 weeks. A custom store (web or app) is often 10–16 weeks, including payments and orders.",
    stackLine: "Shopify, or a custom site and app. Payments with Razorpay, Stripe, PayU, or what your customers already use.",
    youBring: [
      "Your product list, or the current store to move",
      "How you take payment, and how you deliver",
      "Who handles orders after someone pays",
    ],
    offerings: [
      "Product pages, search, cart, and a short checkout",
      "Payments that handle failed cards and mark an order paid only once",
      "An order list, stock updates, and a simple export if you need it",
      "Website and app sharing the same products and prices",
    ],
    outcomes: [
      "A customer can find a product, add it, and pay without calling you",
      "Your team sees the order when the money is actually in",
      "You can add products without a developer every time, unless the catalog is very custom",
    ],
    portfolio: [
      {
        name: "Thread Clothes",
        field: "Fashion",
        summary: "Women’s wear with sizes, filters, and checkout. Website and app share stock so you cannot oversell.",
        frame: "catalog",
      },
      {
        name: "Needss",
        field: "Grocery",
        summary: "Basket, address, delivery window, pay. The next shopper sees updated slots and stock.",
        frame: "basket",
      },
      {
        name: "Foodiz",
        field: "Food",
        summary: "Menu, cart, pay, kitchen ticket. A failed payment does not send a ghost order to the kitchen.",
        frame: "route",
      },
    ],
    workflow: [
      {
        title: "Products",
        text: "How items are listed, and how people find them. A move plan if a store already exists.",
        icon: "Plan",
      },
      {
        title: "Cart",
        text: "Basket, delivery or shipping, and discounts — decided before payment, not during.",
        icon: "Design",
      },
      {
        title: "Pay",
        text: "Success, fail, and pending. We test the awkward cases, not only the happy one.",
        icon: "Build",
      },
      {
        title: "Orders",
        text: "The desk your team uses, stock, and what “cancelled” means for money and inventory.",
        icon: "Prove",
      },
      {
        title: "Launch",
        text: "Start with a smaller catalog if needed, watch the first paid orders, then open the rest.",
        icon: "Launch",
      },
    ],
    faq: [
      {
        question: "Shopify or a custom store?",
        answer: "Shopify if your products and checkout are standard. Custom if you need delivery slots, a special checkout, or your own app. We will recommend after we see the products.",
      },
      {
        question: "Which payments can you add?",
        answer: "Razorpay, Stripe, PayU, and others your customers already use — including UPI and cards if you need both.",
      },
      {
        question: "Can you move our current store?",
        answer: "Yes. We move products and, where possible, customers. We keep the old store up until the new one takes real payments.",
      },
      {
        question: "Website and app together?",
        answer: "Yes. One product list, one set of orders. Two shops that disagree on stock lose money and trust.",
      },
    ],
    formTitle: "Tell us about your store.",
    formLede: "What do you sell, do you have a store today, and do you need a website, an app, or both?",
  },
] as const;

export type Service = (typeof services)[number];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function getServiceSlugs(): string[] {
  return services.map((service) => service.slug);
}

export const process = [
  {
    index: "01",
    title: "Plan",
    text: "We write down the goal, the timeline, and what “done” means — before we build.",
  },
  {
    index: "02",
    title: "Design",
    text: "You see the screens and try the flow. We agree the path, then we code.",
  },
  {
    index: "03",
    title: "Build",
    text: "Each week you click a test version. Real software, not a slide deck.",
  },
  {
    index: "04",
    title: "Check",
    text: "We test phones, payments, and login — the things that usually break at launch.",
  },
  {
    index: "05",
    title: "Launch",
    text: "We go live on your accounts, then stay for the first real users.",
  },
] as const;

export const projects = [
  {
    name: "Thread Clothes",
    field: "Retail",
    year: "2024",
    summary:
      "A women’s fashion shop: browse, pick a size, and check out. The website and the app share the same stock.",
    frame: "catalog",
  },
  {
    name: "Needss",
    field: "Grocery",
    year: "2025",
    summary:
      "Order groceries, choose a delivery time, and pay. Store staff see the same orders on a simple desk.",
    frame: "basket",
  },
  {
    name: "Wavelink",
    field: "Identity",
    year: "2024",
    summary:
      "An NFC business card. One tap shares a contact and opens a profile — no paper, no “just email me”.",
    frame: "card",
  },
  {
    name: "Foodiz",
    field: "Food",
    year: "2025",
    summary:
      "Order food, pay, and watch the status. The kitchen and the customer see the same order.",
    frame: "route",
  },
] as const;

export const testimonials = [
  {
    quote:
      "They cut the list to what people would actually use, then shipped that. We were in the stores instead of still debating features.",
    role: "Product lead",
  },
  {
    quote:
      "The screens were decided before coding started. The team did not have to invent the product while building it.",
    role: "Founder",
  },
  {
    quote:
      "We knew the launch week from the first plan. The test site matched the live one, so going live was calm.",
    role: "Operations",
  },
] as const;

export const cta = {
  eyebrow: "Next",
  title: "Tell us what you want to build.",
  lede: "A short note is enough: what it is, when you need it, and what done looks like. We will reply with a plan and a timeline.",
  action: { label: "Start a project", href: "/#contact" },
};

/** Empty hrefs stay in the file until you add the real profiles. They are not rendered. */
export const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/dvmsoft-technologies",
  },
  { label: "Instagram", href: "" },
  { label: "X", href: "" },
  { label: "GitHub", href: "" },
] as const;

export const activeSocials = socials.filter((item) => item.href.length > 0);
