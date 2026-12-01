import type { Dictionary } from "./fa";

/** English strings — must keep the exact shape of the Persian dictionary. */
export const en: Dictionary = {
  meta: {
    title: "Nurita | Nutrition & Diet-Therapy Platform",
    description:
      "Science-based macro calculator, the Nurita Telegram bot, and personalized nutrition counseling.",
  },
  nav: {
    home: "Home",
    calculator: "Calculator",
    services: "Services",
    about: "About",
    bot: "Telegram Bot",
  },
  hero: {
    badge: "Nurita platform, first release",
    title: "Don't guess your nutrition —",
    titleAccent: "calculate it.",
    subtitle:
      "Nurita computes your daily energy and macronutrient needs with scientific formulas, on Telegram and right here. No magic numbers, no cookie-cutter diets — just the math of your own body.",
    ctaPrimary: "Calculate my macros",
    ctaSecondary: "Start on Telegram",
    statNote: "Based on standard energy models: BMR, PAEE, TEF and TEE",
  },
  steps: {
    title: "Three steps to accurate numbers",
    subtitle: "No complicated sign-up, no endless forms — three steps is all it takes.",
    items: [
      { title: "Body profile", description: "Enter height, weight, age and gender — that's it." },
      { title: "Activity level", description: "How moving your day is, from very light to very heavy." },
      { title: "Get your report", description: "BMI, energy needs and your carb, protein and fat split — instantly." },
    ],
  },
  features: {
    title: "Why Nurita?",
    subtitle: "A nutrition tool that shows its math instead of shouting slogans.",
    items: [
      {
        title: "Transparent formulas",
        description:
          "Every calculation uses the standard energy-expenditure model, and the report breaks down BMR, activity and the thermic effect of food separately. No black box.",
      },
      {
        title: "One engine, two platforms",
        description:
          "The web calculator and the Telegram bot share a single calculation engine; the number you see here is the number you see there.",
      },
      {
        title: "Persian-first experience",
        description:
          "Reports, terminology and the interface are designed natively for Persian readers — not a machine-translated foreign app.",
      },
      {
        title: "Honest journey",
        description:
          "We don't tell you what to eat; we tell you what your body needs, so you can plan the route with a real counselor.",
      },
    ],
  },
  services: {
    title: "Nurita services",
    subtitle: "From the free calculator to a fully personalized meal plan.",
    cta: "Explore services",
    preview: [
      { title: "Macro calculator", description: "Free, no sign-up, on the web and in the bot." },
      { title: "Personal meal plan", description: "Built on your numbers, lifestyle and food culture." },
      { title: "Periodic follow-up", description: "Progress reviews and plan adjustments on a fixed cadence." },
    ],
  },
  channels: {
    title: "Follow Nurita",
    subtitle: "Consistent nutrition content, wherever you are.",
    telegramTitle: "Telegram channel",
    telegramDescription: "Daily nutrition notes, answers to common questions and platform updates.",
    instagramTitle: "Instagram",
    instagramDescription: "Short visual lessons, behind-the-scenes and real plan walkthroughs.",
    youtubeTitle: "YouTube",
    youtubeDescription: "Longer educational videos: nutrition science, paper reviews and client stories.",
    botTitle: "Telegram bot",
    botDescription: "A personal calculator in your pocket; a full workup in a few simple messages.",
  },
  calculator: {
    title: "Macro calculator",
    subtitle: "The exact calculations of the Nurita bot — now in your browser.",
    step: "Step",
    of: "of",
    next: "Next",
    back: "Back",
    calculate: "Calculate",
    again: "New calculation",
    fields: {
      name: "Name (optional)",
      gender: "Gender",
      male: "Male",
      female: "Female",
      age: "Age",
      ageUnit: "years",
      height: "Height",
      heightUnit: "cm",
      weight: "Weight",
      weightUnit: "kg",
      activity: "Physical activity level",
    },
    errors: {
      age: "Age must be a number between 10 and 120.",
      height: "Height must be a number between 50 and 250 cm.",
      weight: "Weight must be a number between 20 and 300 kg.",
      gender: "Please select a gender.",
      activity: "Please select an activity level.",
    },
    goal: {
      title: "What's your goal?",
      subtitle: "You can switch goals afterwards and watch the numbers update live.",
    },
    result: {
      title: "Nurita calculation report",
      bodySection: "Body indices",
      energySection: "Energy needs",
      macrosSection: "Daily macronutrients",
      bmi: "Body Mass Index (BMI)",
      bmr: "Basal Metabolic Rate (BMR)",
      paee: "Physical Activity Energy (PAEE)",
      tef: "Thermic Effect of Food (TEF)",
      tee: "Total Daily Energy (TEE)",
      kcal: "kcal",
      gram: "g",
      carbohydrate: "Carbohydrate",
      protein: "Protein",
      fat: "Fat",
      perDay: "per day",
      disclaimer:
        "These numbers are a scientific estimate, not a substitute for professional advice; for a therapeutic plan, work with a Nurita counselor or your physician.",
      share: "Run the same calculation in our Telegram bot →",
    },
    bmi: {
      severeThinness: "Severe thinness",
      thinness: "Thinness",
      normal: "Normal",
      overweight: "Overweight",
      obeseI: "Obesity class I",
      obeseII: "Obesity class II",
      obeseIII: "Obesity class III",
    },
  },
  servicesPage: {
    title: "Nurita services",
    intro:
      "Nurita has a tool for every stage of your nutrition journey: from free calculation to full professional guidance. Services go live gradually as the platform grows.",
    current: "Live in the first release",
    upcoming: "Coming soon",
    items: [
      {
        title: "Macro calculator",
        status: "current",
        description:
          "Free calculation of BMI, energy needs (BMR, PAEE, TEF, TEE) and daily macros on the web and in the Telegram bot — no sign-up, fully localized.",
        deliverables: ["Instant report on the web", "Structured report in the bot", "Lose / maintain / gain goals"],
      },
      {
        title: "Personalized meal plan",
        status: "upcoming",
        description:
          "A plan built from your calculator numbers, lifestyle, taste and food culture — not a generic template, but a real map for your own kitchen.",
        deliverables: ["Full intake interview", "Weekly menu with local dishes", "Shopping list and swaps"],
      },
      {
        title: "Counseling & follow-up",
        status: "upcoming",
        description:
          "Progress-review sessions with gradual plan tuning; bodies change over time and a frozen plan is a dead plan.",
        deliverables: ["Regular review sessions", "Goal re-calibration", "In-bot message support"],
      },
      {
        title: "Education & content",
        status: "upcoming",
        description:
          "Consistent nutrition content on Telegram, Instagram and YouTube — from macro basics to debunking diet myths.",
        deliverables: ["Nurita Telegram channel", "Educational Instagram posts", "Science videos on YouTube"],
      },
    ],
  },
  aboutPage: {
    title: "The Nurita story",
    body1:
      "Nurita was born from a simple question: why should proper nutrition be either expensive or wrapped in internet magic? We built a small Telegram bot that, with a few short questions, computes anyone's energy and macronutrient needs using standard formulas from nutrition science.",
    body2:
      "This platform is the continuation of that path: a website, the bot, content channels, and eventually human counseling — all on one shared calculation engine. The numbers are transparent, the formulas are published, and no miracle is ever promised.",
    body3:
      "Nurita is an educational and estimation tool, not medical diagnosis or treatment; for special medical conditions, always work with a dietitian or physician.",
    values: {
      title: "How we work",
      items: [
        { title: "Science, not slogans", description: "Every number comes from a published formula and is shown in the report." },
        { title: "Simplicity", description: "Fewest questions, most accuracy; a clean, native interface." },
        { title: "Honesty", description: "Where we're not certain, we say it's an estimate — not absolute truth." },
      ],
    },
  },
  footer: {
    blurb: "Nutrition & diet-therapy platform — scientific calculator, Telegram bot and consistent content.",
    linksTitle: "Quick links",
    channelsTitle: "Follow us",
    contactTitle: "Contact",
    disclaimer:
      "Nurita's content is educational and estimative and does not replace medical diagnosis, treatment or in-person advice.",
    rights: "All rights reserved for Nurita.",
  },
  common: {
    switchLang: "فا",
    brandNote: "Nurita",
  },
};
