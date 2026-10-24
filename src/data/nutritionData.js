export const nutritionistProfile = {
  name: "Shivangi Hun",
  headline: "Sports Nutritionist & Clinical Dietitian",
  subheadline: "MSc Sports & Clinical Nutrition (Loughborough University, UK) | B.Sc. Nutrition & Dietetics",
  currentRole: "Lead Sports Nutritionist at Centre for Sports Science (CSS), Sree Kanteerava Stadium",
  bio: "Shivangi Hun is an elite sports and clinical nutritionist dedicated to turning nutritional biochemistry into high-performance human fuel. Holding a double Master's degree (MSc) in Sports and Clinical Nutrition from Loughborough University (UK)—consistently ranked #1 globally for sports science—Shivangi leads athletic fueling strategies for national champions, track & field Olympians, and Paralympic athletes at the prestigious Centre for Sports Science (CSS) in Bengaluru.",
  philosophy: "Nutrition isn't about restriction; it's about intelligent bio-fueling. When you align macronutrient timing, metabolic biochemistry, and behavioral sustainability, your body becomes an unstoppable engine—whether you're breaking personal records on the track or seeking boundless everyday vitality.",
  location: "Centre for Sports Science, Bengaluru, India & Global Virtual Consultations",
  linkedinUrl: "https://www.linkedin.com/in/shivangi-hun-77a061353/",
  instagramUrl: "https://www.instagram.com/curlygirlinsports?dlrf=Z2hmMTA0ajljYzVt",
  email: "mailshivangihun@gmail.com",
  phone: "+44 7469 267162",
  whatsappNumber: "+44 7469 267162",
  whatsappRaw: "447469267162",
  whatsappUrl: "https://wa.me/447469267162?text=Hi%20Shivangi,%20I%20would%20like%20to%20make%20an%20enquiry%20about%20your%20nutrition%20programs",
  stats: [
    { label: "Elite Athletes & Clients Coached", value: "1,200+", icon: "Trophy" },
    { label: "Loughborough Univ. MSc", value: "Global #1", icon: "GraduationCap" },
    { label: "CSS Kanteerava Lead", value: "5+ Yrs", icon: "Award" },
    { label: "Client Goal Attainment", value: "96.4%", icon: "TrendingUp" }
  ],
  education: [
    {
      degree: "MSc in Sports & Clinical Nutrition (Distinction track)",
      institution: "Loughborough University, United Kingdom",
      details: "Specialized in exercise metabolism, periodized glycogen loading, athlete biomarker analysis, and clinical nutritional rehabilitation. Ranked #1 worldwide in sports science.",
      year: "Postgraduate"
    },
    {
      degree: "Bachelor of Science (B.Sc.) in Nutrition & Dietetics",
      institution: "Mount Carmel College, Bengaluru",
      details: "Rigorous foundation in human physiology, biochemistry, food science, therapeutic dietetics, and metabolic disorders.",
      year: "Undergraduate"
    }
  ],
  affiliations: [
    "Centre for Sports Science (CSS), Sree Kanteerava Stadium — Lead Sports Nutritionist",
    "Paralympic Committee of India — Elite Sports Nutrition Support",
    "Athletics Federation & Elite Track/Field Squads Consultant",
    "Active Member of International Clinical & Sports Dietetics Networks"
  ]
};

export const fourPillars = [
  {
    id: 1,
    title: "Periodized Bio-Fueling",
    tagline: "Fueling matches your training intensity",
    description: "Your nutritional requirements dynamically shift between heavy training blocks, competition tapers, and active recovery. We synchronize carbohydrate and protein timing precisely with your circadian rhythm and energy output.",
    icon: "Zap",
    accent: "#E05315",
    softBg: "#FFF3EB",
    borderColor: "#FDCFB5",
    badge: "Glycogen & Bio-Energy",
    benefits: ["Optimized glycogen replenishment", "Zero mid-afternoon energy crashes", "Sharper cognitive drive"]
  },
  {
    id: 2,
    title: "Cellular Recovery & Gut Health",
    tagline: "Total anti-inflammatory restoration",
    description: "Peak performance starts in the gut. By leveraging polyphenols, prebiotic fibers, and targeted electrolytes, we reduce systemic inflammation, accelerate muscle repair, and fortify immunity against overtraining syndrome.",
    icon: "HeartPulse",
    accent: "#2A7E4B",
    softBg: "#E8F5EB",
    borderColor: "#C2E4CA",
    badge: "Chlorophyll & Microbiome",
    benefits: ["Accelerated muscle protein synthesis", "Elimination of digestive distress", "Enhanced micronutrient absorption"]
  },
  {
    id: 3,
    title: "Metabolic & Biomarker Accuracy",
    tagline: "Driven by science, not guesswork",
    description: "Every body possesses a unique metabolic fingerprint. We analyze blood lipid profiles, ferritin, thyroid, HbA1c, and body composition scans (DEXA) to craft interventions tailored to your exact biology.",
    icon: "Activity",
    accent: "#0D9488",
    softBg: "#F0FDFA",
    borderColor: "#99F6E4",
    badge: "Cellular Electrolytes & Lipids",
    benefits: ["Data-backed supplement optimization", "Hormonal & thyroid stabilization", "Sustainable body recomposition"]
  },
  {
    id: 4,
    title: "Culinary & Lifestyle Integration",
    tagline: "Anti-fad, culturally adaptable nutrition",
    description: "The best nutrition plan is the one you actually enjoy following. We integrate traditional whole foods, Indian and international cuisines, flexible dining out strategies, and eliminate guilt around nourishment.",
    icon: "UtensilsCrossed",
    accent: "#BE185D",
    softBg: "#FDF2F8",
    borderColor: "#FBCFE8",
    badge: "Rainbow Whole Foods",
    benefits: ["Zero food fear or restrictive misery", "Seamless family & social meal integration", "Lifelong sustainable habits"]
  }
];

export const interactivePlates = {
  endurance: {
    title: "Endurance Athlete Fueling Plate",
    subtitle: "High glycogen loading & rapid hydration replenishment for runners, cyclists & swimmers.",
    breakdown: { carbs: 55, protein: 25, veggies: 15, fats: 5 },
    plateVisual: {
      carbs: { label: "Complex Carbohydrates (55%)", desc: "Brown rice, sweet potatoes, quinoa, oats, banana", color: "#E05315" },
      protein: { label: "Lean Muscle Repair (25%)", desc: "Wild salmon, chicken breast, tofu, lentils, egg whites", color: "#16462E" },
      veggies: { label: "Antioxidant Greens (15%)", desc: "Spinach, beetroot, bell peppers, berries for nitric oxide", color: "#2A7E4B" },
      fats: { label: "Essential Healthy Fats (5%)", desc: "Cold-pressed extra virgin olive oil, crushed pumpkin seeds", color: "#C27803" }
    },
    nutritionistTip: "In endurance phases, focus on high-glycemic carbohydrates 60 mins pre-session and steady complex grains 3 hours prior to ensure full liver and muscle glycogen saturation."
  },
  hypertrophy: {
    title: "Strength & Muscle Hypertrophy Plate",
    subtitle: "Maximal muscle protein synthesis with balanced energy density and creatine support.",
    breakdown: { carbs: 40, protein: 35, veggies: 15, fats: 10 },
    plateVisual: {
      carbs: { label: "Energy & Insulin Control (40%)", desc: "Sourdough, basmati rice, roasted baby potatoes, apples", color: "#E05315" },
      protein: { label: "High-Leucine Protein (35%)", desc: "Cottage cheese (paneer), whey, organic eggs, lean poultry, soy", color: "#16462E" },
      veggies: { label: "Alkalizing Fiber & Micronutrients (15%)", desc: "Steamed broccoli, zucchini, bell peppers, asparagus", color: "#2A7E4B" },
      fats: { label: "Hormone Optimization Fats (10%)", desc: "Avocado, raw almonds, walnut halves, grass-fed ghee", color: "#C27803" }
    },
    nutritionistTip: "Distribute your protein intake into 4-5 boluses of 25-35g containing at least 2.7g of Leucine every 3-4 hours to keep the mTOR pathway actively triggered."
  },
  metabolic: {
    title: "Metabolic Balance & Fat Oxidation Plate",
    subtitle: "High satiety, insulin sensitivity optimization, and stable all-day cellular energy.",
    breakdown: { carbs: 25, protein: 35, veggies: 30, fats: 10 },
    plateVisual: {
      carbs: { label: "Slow-Release Low-GI Carbs (25%)", desc: "Millet (ragi/jowar), lentils, sprouted mung beans, berries", color: "#E05315" },
      protein: { label: "Satiating Lean Proteins (35%)", desc: "Greek yogurt, tempeh, eggs, white fish, lean poultry", color: "#16462E" },
      veggies: { label: "Volumetric Fiber & Greens (30%)", desc: "Spinach, cucumber, colorful peppers, cabbage slaw, tomatoes", color: "#2A7E4B" },
      fats: { label: "Satiety & Cell Membrane Fats (10%)", desc: "Extra virgin olive oil, chia seeds, flaxseed meal", color: "#C27803" }
    },
    nutritionistTip: "Consuming your fiber and protein first before carbohydrates significantly reduces postprandial glucose spikes and enhances peptide YY (satiety hormone) release."
  },
  longevity: {
    title: "Vitality, Longevity & Gut Microbiome Plate",
    subtitle: "Diverse phytonutrients, fermented probiotics, and cardioprotective micronutrients.",
    breakdown: { carbs: 30, protein: 25, veggies: 35, fats: 10 },
    plateVisual: {
      carbs: { label: "Prebiotic Resistant Starches (30%)", desc: "Cool boiled potatoes, chickpeas, barley, wild berries", color: "#E05315" },
      protein: { label: "Clean Bio-Available Protein (25%)", desc: "Omega-3 rich eggs, edamame, organic dairy/ferments, fish", color: "#16462E" },
      veggies: { label: "Rainbow Phytonutrients (35%)", desc: "Kale, carrots, purple cabbage, cherry tomatoes, herbs", color: "#2A7E4B" },
      fats: { label: "Polyphenol & Monounsaturated Fats (10%)", desc: "Cold-pressed extra virgin olive oil, avocado, walnuts", color: "#C27803" }
    },
    nutritionistTip: "Aim for 30+ distinct plant species per week (nuts, seeds, herbs, vegetables, grains) to nurture a resilient, highly diverse gut microbiome."
  }
};

export const superfoods = [
  {
    name: "Red Bell Pepper & Citrus",
    category: "Immunity & Collagen",
    microNutrient: "Vitamin C & Beta-Carotene",
    metric: "300% Daily Vit C / 100g",
    desc: "Provides thrice the vitamin C of oranges, reducing post-exercise oxidative stress and accelerating tendon collagen synthesis.",
    icon: "Flame",
    color: "#E05315",
    softBg: "#FFF3EB",
    borderColor: "#FDCFB5"
  },
  {
    name: "Dark Leafy Spinach",
    category: "Cellular Oxygenation",
    microNutrient: "Non-Heme Iron, Folate & Nitrates",
    metric: "Natural Nitrates for Vasodilation",
    desc: "Dietary nitrates enhance mitochondrial efficiency, decreasing the oxygen cost of physical exercise and sustaining stamina.",
    icon: "Leaf",
    color: "#2A7E4B",
    softBg: "#E8F5EB",
    borderColor: "#C2E4CA"
  },
  {
    name: "Whole Pastured Eggs",
    category: "Brain & Muscle Recovery",
    microNutrient: "Choline, Lutein & Complete EAAs",
    metric: "Biological Value: 100",
    desc: "The gold standard for bioavailability. Contains essential choline for neuromuscular signaling and zeaxanthin for vision.",
    icon: "Sparkles",
    color: "#C27803",
    softBg: "#FEF7EA",
    borderColor: "#F6D69B"
  },
  {
    name: "Beetroot & Nitrates",
    category: "Vascular Stamina",
    microNutrient: "Betaine & Organic Nitrates",
    metric: "+16% Time to Exhaustion",
    desc: "Elevates plasma nitrite levels, dilates blood vessels, and optimizes muscle tissue perfusion during intense sprints.",
    icon: "Heart",
    color: "#BE185D",
    softBg: "#FDF2F8",
    borderColor: "#FBCFE8"
  },
  {
    name: "Wild Walnuts & Chia",
    category: "Brain & Joint Protection",
    microNutrient: "Plant ALA Omega-3 Fatty Acids",
    metric: "High Polyphenol Density",
    desc: "Supports joint lubrication, blunts post-workout delayed onset muscle soreness (DOMS), and nourishes neuronal membranes.",
    icon: "ShieldCheck",
    color: "#854D0E",
    softBg: "#FEFCE8",
    borderColor: "#FEF08A"
  },
  {
    name: "Fermented Curd / Kefir",
    category: "Gut-Brain Axis",
    microNutrient: "Lactobacillus & Bioactive Peptides",
    metric: "Billions of Live CFU",
    desc: "Strengthens intestinal barrier tight junctions, preventing exercise-induced endotoxemia and digestive cramps.",
    icon: "Smile",
    color: "#0D9488",
    softBg: "#F0FDFA",
    borderColor: "#99F6E4"
  }
];

export const services = [
  {
    id: "elite-sports",
    title: "Elite Athlete High-Performance Fueling",
    badge: "Specialized for Athletes",
    featured: true,
    price: "Custom Monthly Coaching",
    period: "for Track, Marathoners, Swimmers & Pro Competitors",
    description: "The gold standard sports science nutrition program tailored specifically for competitive athletes preparing for national trials, meets, or marathons.",
    features: [
      "Full Metabolic Energy & Glycogen Periodization Blueprint",
      "Competition Day Timing (Pre-race, Intra-race & Recovery Fuel)",
      "Hydration & Sweat Sodium Rate Calculation",
      "Informed-Sport Certified Supplement Audit & Protocol",
      "Weekly Body Composition & DEXA/Skinfold Tracking",
      "Direct 1-on-1 Voice & Chat Consultation Access"
    ],
    idealFor: "Competitive sprinters, endurance runners, badminton/tennis athletes & powerlifters."
  },
  {
    id: "metabolic-reset",
    title: "Metabolic Reset & Body Composition",
    badge: "Most Popular",
    featured: false,
    price: "12-Week Intensive Program",
    period: "Sustainable Fat Loss & Muscle Tone",
    description: "Reverse metabolic slowdown, banish constant hunger, and build lean functional muscle without resorting to starvation or boring boiled food.",
    features: [
      "Custom Macro & Caloric Prescription for Your Routine",
      "Insulin Sensitivity & Hormonal Balance Protocol (PCOS / Thyroid)",
      "Dynamic Weekly Meal Plans Featuring Local & Home-Cooked Dishes",
      "Dining Out & Social Travel Survival Guide",
      "Bi-Weekly Video Consultations & Habit Strategy Adjustments",
      "Exclusive High-Protein Recipe & Meal Prep Guides"
    ],
    idealFor: "Busy professionals, corporate leaders, and individuals seeking permanent body recomposition."
  },
  {
    id: "clinical-wellness",
    title: "Clinical Nutrition & Gut Health Therapy",
    badge: "Medical & Gut Health",
    featured: false,
    price: "Comprehensive 8-Week Protocol",
    period: "Restorative Cellular Health",
    description: "Address chronic inflammation, IBS, bloating, high cholesterol, pre-diabetes, and hormonal imbalances with evidence-based clinical dietetics.",
    features: [
      "In-Depth Blood Chemistry & Biomarker Review",
      "Anti-Inflammatory & Gut Microbiome Restoration Protocol",
      "Food Intolerance & Elimination-Reintroduction Strategy",
      "Therapeutic Micronutrient Balancing (Iron, Vit D3, B12, Zinc)",
      "Weekly Check-ins & Symptom Severity Tracking",
      "Personalized Grocery Basket & Smart Ingredient Swaps"
    ],
    idealFor: "Those dealing with gut distress, chronic fatigue, hormonal irregularities, or metabolic markers."
  },
  {
    id: "discovery-consult",
    title: "1-on-1 Deep-Dive Strategic Consultation",
    badge: "Single Session",
    featured: false,
    price: "60-Minute Comprehensive Audit",
    period: "Immediate Action Plan",
    description: "A focused, intensive 60-minute deep dive into your current diet, athletic routine, biomarkers, and health roadblocks with a clear 30-day roadmap.",
    features: [
      "60-Minute Video Consultation directly with Shivangi Hun",
      "Full Current Dietary Intake & Macro Audit",
      "Personalized 30-Day Fueling & Supplement Guideline PDF",
      "Targeted Hydration & Nutrient Timing Recommendations",
      "Q&A session on popular myths, supplements & workout nutrition"
    ],
    idealFor: "Anyone needing an expert second opinion or a structured kick-start to their fueling journey."
  }
];

export const clientTestimonials = [
  {
    id: 1,
    name: "Arjun R.",
    role: "National 400m Sprinter & Track Athlete",
    achievement: "Cut 0.8s off PB & Eliminated Lactic Fatigue",
    quote: "Working with Shivangi at CSS transformed my career. Her intra-race carb and sodium timing strategy stopped my third-quarter fade. I felt explosive all through national trials.",
    rating: 5,
    tag: "Athletic Performance"
  },
  {
    id: 2,
    name: "Pooja Krishnamurthy",
    role: "Tech Executive & Marathoner",
    achievement: "Sub-4hr Marathon & -7kg Sustainable Fat Loss",
    quote: "I thought I needed to starve myself to lose weight while running long distance. Shivangi taught me to eat MORE of the right complex carbs and timed proteins. My energy is through the roof!",
    rating: 5,
    tag: "Metabolic Health"
  },
  {
    id: 3,
    name: "Devendra S.",
    role: "Para-Badminton Athlete",
    achievement: "Optimized Weight Category & Enhanced Recovery",
    quote: "Her Loughborough background and sports science expertise are unmatched. She took time to understand my exact training stresses and designed delicious, home-cooked food options.",
    rating: 5,
    tag: "Paralympic Sports"
  },
  {
    id: 4,
    name: "Meera Sen",
    role: "Architect & Mother",
    achievement: "PCOS Symptoms Reversed & HbA1c Normalised",
    quote: "Shivangi does not do fad diets or toxic restrictions. Her empathy, biological explanations, and easy recipes made healthy eating second nature for our whole family.",
    rating: 5,
    tag: "Clinical Nutrition"
  }
];

export const quizQuestions = [
  {
    question: "What is your primary health or athletic aspiration right now?",
    options: [
      { text: "Peak Athletic Performance (Speed, Endurance, Sports)", type: "sports" },
      { text: "Sustainable Fat Loss & Lean Definition", type: "recomp" },
      { text: "Fixing Fatigue, Gut Issues or Hormonal Imbalances", type: "clinical" },
      { text: "Longevity, Clean Energy & Healthy Aging", type: "wellness" }
    ]
  },
  {
    question: "When during the day do you feel your energy plunge the most?",
    options: [
      { text: "During the final 30% of my workout / match", type: "intra-fuel" },
      { text: "Between 2:00 PM and 4:30 PM post-lunch", type: "glucose-spike" },
      { text: "First thing in the morning / chronic brain fog", type: "cortisol-circadian" },
      { text: "Late evening cravings for sugary or salty snacks", type: "protein-satiety" }
    ]
  },
  {
    question: "How do you currently plan your protein and meals?",
    options: [
      { text: "I track roughly but struggle with consistent quality", type: "structure" },
      { text: "I eat whatever is available, usually carb-heavy", type: "imbalance" },
      { text: "I train hard but feel my recovery is very slow", type: "recovery" },
      { text: "I have tried strict diets and always ended up rebounding", type: "sustainable" }
    ]
  }
];

export const coreFaqs = [
  {
    q: "How do I get started?",
    a: "To begin, simply reach out to us through our contact form.",
    tag: "Getting Started",
    action: true
  },
  {
    q: "Are the meal plans customizable?",
    a: "Yes, our meal plans are personalized to suit your dietary preferences and requirements.",
    tag: "Customization"
  },
  {
    q: "Is ongoing support provided?",
    a: "Absolutely, we offer continuous support to ensure you stay on track and motivated.",
    tag: "Continuous Support"
  },
  {
    q: "Can the plans be adjusted?",
    a: "Yes, we regularly review and adjust the plans based on your progress and feedback.",
    tag: "Dynamic Review"
  },
  {
    q: "What if I have specific dietary restrictions?",
    a: "Not a problem, we take all dietary restrictions and preferences into account when creating your plan.",
    tag: "Dietary Needs"
  },
  {
    q: "Do you offer virtual consultations?",
    a: "Yes, we provide virtual consultations to make our services accessible to all.",
    tag: "Virtual & Global"
  }
];

export const faqs = [
  {
    q: "Do I need to follow a boring or restrictive diet like plain boiled food?",
    a: "Absolutely not! Shivangi's scientific philosophy embraces real, flavorful food—including traditional Indian, Mediterranean, and continental dishes. We optimize macronutrient ratios and cooking techniques without eliminating cultural delicacies."
  },
  {
    q: "Can I consult virtually if I do not live in Bengaluru?",
    a: "Yes! Over 60% of Shivangi's clients and athletes consult virtually across India, the UK, UAE, and North America via high-definition video sessions and continuous digital check-ins."
  },
  {
    q: "How does sports nutrition differ from standard dieting?",
    a: "Standard diets simply count calories. Sports nutrition at Shivangi's level (backed by Loughborough University sports science) treats food as physiological signals—periodizing fuel around workout intensities, glycogen replenishment, hydration osmolarity, and cellular protein synthesis."
  },
  {
    q: "What credentials does Shivangi Hun hold?",
    a: "Shivangi holds a double Master's degree (MSc) in Sports and Clinical Nutrition from Loughborough University (UK), globally acknowledged as the top university in the world for sports subjects, alongside a B.Sc. in Nutrition & Dietetics from Mount Carmel College. She serves as Lead Sports Nutritionist at the Centre for Sports Science (CSS), Sree Kanteerava Stadium."
  }
];
