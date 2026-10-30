import React, { useState, useEffect, useRef } from 'react';
import {
  Dna,
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Truck,
  Microscope,
  Package,
  Calendar,
  Sparkles,
  ShieldCheck,
  User,
  Mail,
  Phone,
  MapPin,
  Clock,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Activity,
  Zap,
  Award,
  Leaf,
  MessageCircle,
  Loader2,
  AlertCircle,
  Heart,
  TrendingUp,
  Smile,
  Info
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { useScrollProgress, useParallax } from '../hooks/useScrollAnimations';
import FloatingNutritionBg from './FloatingNutritionBg';
import './DnaKitPage.css';

export default function DnaKitPage({ onExit }) {
  const containerRef = useRef(null);
  const scrollProgress = useScrollProgress();
  const parallaxOffset = useParallax(0.06);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    sport: 'Fitness & Sports Enthusiast',
    goals: ['Personalised Nutrition', 'Fitness & Exercise Response'],
    preferredSlot: 'Weekday Evening (5 PM - 8 PM)',
    notes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [orderReference, setOrderReference] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  // Scroll reveal IntersectionObserver that observes all animated elements
  useEffect(() => {
    const rootEl = containerRef.current;
    if (!rootEl) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const allReveal = rootEl.querySelectorAll('.reveal-init, .reveal-scale');
      allReveal.forEach((el) => el.classList.add('revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    const revealElements = rootEl.querySelectorAll('.reveal-init, .reveal-scale');
    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [isSubmitted]);

  const scrollToSection = (id) => (e) => {
    if (e) e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const headerOffset = 90;
      const elementPosition = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - headerOffset,
        behavior: 'smooth'
      });
    }
  };

  const goalOptions = [
    'Fitness & Exercise Response',
    'Personalised Nutrition & Macros',
    'Vitamins & Minerals Context',
    'Recovery, Sleep & Stress',
    'Health & Healthy Ageing',
    'Skin & Long-Term Wellness'
  ];

  const handleGoalToggle = (goal) => {
    setFormData((prev) => {
      const exists = prev.goals.includes(goal);
      if (exists) {
        return { ...prev, goals: prev.goals.filter((g) => g !== goal) };
      } else {
        return { ...prev, goals: [...prev.goals, goal] };
      }
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setIsSubmitting(true);

    const refId = `MUHDO-${Math.floor(10000 + Math.random() * 90000)}`;
    const formattedAddress = `${formData.address}, ${formData.city}, ${formData.state} - ${formData.pincode}`;
    const detailedNotes = `[MUHDO DNA TEST ORDER - ${refId}]
Profile Focus: ${formData.sport}
Selected Focus Areas: ${formData.goals.join(', ')}
Preferred Consultation Slot: ${formData.preferredSlot}
Shipping Address: ${formattedAddress}
Client Notes: ${formData.notes || 'None provided'}`;

    const newAppointment = {
      _id: 'muhdo_' + Date.now(),
      fullName: formData.fullName.trim(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
      program: 'MUHDO DNA Test - 187+ Genetic Insights',
      dietPreference: formData.sport,
      preferredDate: formData.preferredSlot,
      notes: detailedNotes,
      status: 'pending',
      createdAt: new Date().toISOString(),
      orderReference: refId
    };

    try {
      if (isSupabaseConfigured() && supabase) {
        const { data, error } = await supabase.from('appointments').insert([
          {
            full_name: newAppointment.fullName,
            email: newAppointment.email,
            phone: newAppointment.phone,
            program: newAppointment.program,
            diet_preference: newAppointment.dietPreference,
            preferred_date: newAppointment.preferredDate,
            time_slot: null,
            notes: detailedNotes,
            status: 'pending'
          }
        ]).select();

        if (error) {
          console.error('Supabase MUHDO DNA insertion error:', error);
          throw new Error(error.message || 'Failed to submit booking');
        }

        if (data && data[0]) {
          newAppointment._id = data[0].id;
        }
      }

      // Save to localStorage so AdminDashboard updates in real-time
      try {
        const existing = JSON.parse(localStorage.getItem('shivangi_appointments') || '[]');
        existing.unshift(newAppointment);
        localStorage.setItem('shivangi_appointments', JSON.stringify(existing));
        window.dispatchEvent(new Event('storage'));
      } catch (err) {
        console.warn('LocalStorage error:', err);
      }

      setOrderReference(refId);
      setIsSubmitted(true);

      // Trigger celebration confetti
      try {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.55 },
          colors: ['#2A7E4B', '#C27803', '#FAD02C', '#16462E']
        });
      } catch {
        // Safe fallback
      }

      const formCard = document.getElementById('dna-form');
      if (formCard) {
        formCard.scrollIntoView({ behavior: 'smooth' });
      }
    } catch (err) {
      console.error('Error submitting MUHDO DNA order:', err);
      setErrorMessage(err.message || 'Unable to submit your order. Please try again or reach out on WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // 6 Areas of Discovery
  const discoveryAreas = [
    {
      icon: Zap,
      iconClass: 'icon-forest',
      title: '1. Fitness & Exercise',
      lead: 'Understand genetic tendencies associated with your physical performance and exercise response.',
      items: [
        'Muscle-related characteristics',
        'Power and endurance',
        'Exercise response',
        'Recovery tendencies'
      ],
      footer: 'Discover additional information that can support more personalised fitness and training discussions.'
    },
    {
      icon: Leaf,
      iconClass: 'icon-leaf',
      title: '2. Nutrition & Dietary Insights',
      lead: 'Your nutritional needs are individual. Your genetic profile may provide additional information to consider when planning your nutrition.',
      items: [
        'Protein metabolism & requirements',
        'Carbohydrates sensitivity',
        'Fats oxidation dynamics',
        'Calorie-related responses',
        'Other nutrition-related characteristics'
      ],
      footer: 'Combine these insights with your current diet, goals and professional nutritional assessment.'
    },
    {
      icon: Sparkles,
      iconClass: 'icon-gold',
      title: '3. Vitamins & Minerals',
      lead: 'Explore genetic factors associated with selected vitamins and minerals.',
      items: [
        'Vitamin D pathways',
        'B Vitamins & methylation',
        'Magnesium utilization',
        'Selenium antioxidant roles',
        'Omega-3 fatty acid uptake'
      ],
      footer: 'Understand where your genetic profile may provide additional context for your nutritional planning.'
    },
    {
      icon: Clock,
      iconClass: 'icon-berry',
      title: '4. Recovery & Lifestyle',
      lead: "Your performance journey doesn't end when your workout finishes.",
      items: [
        'Stress response markers',
        'Recovery tendencies',
        'Sleep cycle characteristics',
        'Lifestyle & daily habit tendencies'
      ],
      footer: 'Use these insights alongside your real-world habits and performance information.'
    },
    {
      icon: TrendingUp,
      iconClass: 'icon-citrus',
      title: '5. Health & Healthy Ageing',
      lead: 'Understand selected genetic characteristics associated with broader wellness and healthy ageing.',
      items: [
        'Metabolism parameters',
        'Muscle characteristics maintenance',
        'Bone-related density characteristics',
        'Cognition-related areas',
        'Healthy ageing resilience'
      ],
      footer: 'Depending on the package, explore longevity and cellular wellness markers.'
    },
    {
      icon: Smile,
      iconClass: 'icon-hydration',
      title: '6. Skin & Other Wellness Insights',
      lead: 'Discover additional areas of genetic information through selected MUHDO wellness reports.',
      items: [
        'Skin elasticity & collagen support',
        'Oxidative stress clearance',
        'Environmental toxin breakdown',
        'Package-dependent wellness reports'
      ],
      footer: 'The specific skin and broader wellness insights available depend on the package selected.'
    }
  ];

  // 5 Why Consider DNA Test Pillars
  const whyPillars = [
    {
      icon: Leaf,
      title: 'Personalised Nutrition',
      desc: 'Explore genetic tendencies alongside your diet, nutritional requirements, body composition and personal goals.'
    },
    {
      icon: Zap,
      title: 'Smarter Fitness Planning',
      desc: 'Add genetic insights to your fitness and exercise assessments to support more individualised training discussions.'
    },
    {
      icon: Heart,
      title: 'Better Understanding of Your Body',
      desc: 'Gain additional information about inherited tendencies that may be relevant to your fitness, nutrition and wellness journey.'
    },
    {
      icon: ShieldCheck,
      title: 'A Long-Term Reference',
      desc: 'Your DNA profile is relatively stable, making it a useful reference point as your lifestyle, fitness and performance evolve.'
    },
    {
      icon: Activity,
      title: 'More Informed Lifestyle Decisions',
      desc: 'Combine genetic information with professional guidance to make more informed decisions about your everyday habits.'
    }
  ];

  // 6 How It Works Steps
  const howSteps = [
    {
      step: 'Step 1',
      title: 'Book Your DNA Kit',
      desc: 'Choose your DNA testing package and complete the registration and consent process.',
      highlight: 'Simple Online Ordering',
      icon: Package
    },
    {
      step: 'Step 2',
      title: 'Collect Your Saliva Sample',
      desc: 'Receive your collection kit and follow the provided instructions to collect your saliva sample.',
      highlight: 'No blood draw is required for the saliva-based kit',
      icon: Dna
    },
    {
      step: 'Step 3',
      title: 'Send Your Sample',
      desc: "Return your collected sample according to the testing provider's instructions via prepaid courier.",
      highlight: 'Prepaid Doorstep Return',
      icon: Truck
    },
    {
      step: 'Step 4',
      title: 'Laboratory Analysis',
      desc: 'Your saliva sample is processed to generate the relevant genetic insights included in your selected package.',
      highlight: 'Certified Genomic Sequencing',
      icon: Microscope
    },
    {
      step: 'Step 5',
      title: 'Receive Your Genetic Report',
      desc: 'Access your genetic report through the applicable MUHDO platform or application.',
      highlight: '187+ Genetic Insights',
      icon: Award
    },
    {
      step: 'Step 6',
      title: 'Understand Your Results',
      desc: 'Review your results with qualified professionals and explore how relevant insights can be considered alongside your fitness, nutrition, lifestyle and wellness assessments.',
      highlight: '1-on-1 Strategic Guidance',
      icon: User
    }
  ];

  // 5 Foundation Elements
  const foundationElements = [
    {
      title: 'DNA Profile',
      desc: 'Understand inherited genetic tendencies.'
    },
    {
      title: 'Sports Testing',
      desc: 'Assess your actual strength, speed, mobility, fitness and performance.'
    },
    {
      title: 'Nutrition',
      desc: 'Consider your current dietary habits and nutritional goals.'
    },
    {
      title: 'Physiotherapy',
      desc: 'Evaluate movement, physical function and relevant needs.'
    },
    {
      title: 'Lifestyle',
      desc: 'Consider sleep, recovery, stress and everyday habits.'
    }
  ];

  // 5 Target Audiences
  const audiences = [
    {
      icon: Zap,
      title: 'Athletes & Sports Enthusiasts',
      desc: 'Explore genetic information related to fitness, exercise, performance and recovery.'
    },
    {
      icon: Activity,
      title: 'Individuals Starting a Fitness Journey',
      desc: 'Add another layer of personal information as you begin working towards your fitness goals.'
    },
    {
      icon: Leaf,
      title: 'People Interested in Personalised Nutrition',
      desc: 'Explore genetic tendencies that can be considered alongside your current diet and nutritional assessment.'
    },
    {
      icon: Heart,
      title: 'Health & Wellness Enthusiasts',
      desc: 'Gain additional information about inherited tendencies relevant to selected wellness and lifestyle areas.'
    },
    {
      icon: ShieldCheck,
      title: 'Individuals Interested in Long-Term Wellness',
      desc: 'Keep your genetic profile as a relatively stable reference point while your lifestyle and performance evolve.'
    }
  ];

  // All 10 FAQs exactly from the user document
  const faqs = [
    {
      q: '1. What is the MUHDO DNA Test?',
      a: 'The MUHDO DNA Test is a saliva-based genetic testing service that provides insights into inherited genetic tendencies. Depending on the package, these insights may cover nutrition, fitness, exercise response, recovery, vitamins and selected wellness characteristics.'
    },
    {
      q: '2. Is the sample collection painful?',
      a: 'No. The kit uses saliva collection and does not require a blood draw.'
    },
    {
      q: '3. How many genetic insights does the test provide?',
      a: 'The MUHDO consumer DNA test is described as covering 187+ genetic insights. The exact areas and report inclusions depend on the selected package.'
    },
    {
      q: '4. Will the DNA test tell me exactly what I should eat?',
      a: 'No. Genetic information can provide additional insights into nutritional tendencies, but your nutrition plan should also consider your current diet, body composition, preferences, goals and professional assessment.'
    },
    {
      q: '5. Can the test improve my sports performance?',
      a: 'The test itself does not improve performance. Its potential value comes from using relevant genetic insights alongside training, nutrition, recovery and actual performance data.'
    },
    {
      q: '6. Can this test predict injuries?',
      a: 'No. Injury risk depends on several factors, including movement patterns, workload, training history, strength and other individual circumstances. Genetic information should not be used alone to predict injuries.'
    },
    {
      q: '7. Does the DNA test include epigenetic testing?',
      a: 'Not automatically. DNA and epigenetic testing are different. Some MUHDO packages may include epigenetic or biological-age testing, but a DNA-only package does not automatically include these features. Confirm the exact package inclusions before booking.'
    },
    {
      q: '8. Is the biological-age result my actual biological age?',
      a: 'No. Where included, a biological-age result is a model-derived wellness indicator based on biological or molecular measurements. It is not an exact measurement or a medical diagnosis.'
    },
    {
      q: '9. Is this a medical diagnostic test?',
      a: 'No. The DNA wellness test is intended for general wellness, informational and research purposes. It does not diagnose diseases, replace clinical testing or substitute for professional medical advice.'
    },
    {
      q: '10. How will I receive my results?',
      a: 'The report can be accessed through the applicable MUHDO platform or application, following laboratory processing.'
    }
  ];

  return (
    <div className="dna-page-root" ref={containerRef}>
      {/* 3D Fruits & Vegetables Floating Background */}
      <FloatingNutritionBg />

      {/* Top Reading Progress Bar */}
      <div
        className="dna-reading-bar"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      {/* Floating Ambient Parallax Elements */}
      <div
        className="dna-ambient-orb dna-ambient-orb-1"
        style={{ transform: `translateY(${parallaxOffset * 0.4}px)` }}
        aria-hidden="true"
      />
      <div
        className="dna-ambient-orb dna-ambient-orb-2"
        style={{ transform: `translateY(${-parallaxOffset * 0.3}px)` }}
        aria-hidden="true"
      />
      <div
        className="dna-ambient-orb dna-ambient-orb-3"
        style={{ transform: `translateY(${parallaxOffset * 0.25}px)` }}
        aria-hidden="true"
      />

      {/* Sticky Top Navigation */}
      <header className="dna-header">
        <div className="container dna-header-container">
          <div className="dna-header-left">
            <div
              className="dna-header-brand"
              onClick={onExit}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter') onExit();
              }}
            >
              <div className="dna-header-logo">
                <Leaf size={19} />
              </div>
              <div>
                <div className="dna-header-brand-title">Shivangi Hun</div>
                <div className="dna-header-brand-sub">MUHDO DNA Test</div>
              </div>
            </div>
          </div>

          <div className="dna-header-actions">
            <button
              type="button"
              onClick={onExit}
              className="dna-back-link"
              title="Return to Programs & Services"
            >
              <ArrowLeft size={16} />
              <span>Back to Programs & Services</span>
            </button>
            <button
              type="button"
              onClick={scrollToSection('dna-form')}
              className="dna-header-jump-btn"
            >
              <Dna size={15} />
              <span>Book DNA Test</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {/* Breadcrumb Row */}
        <div className="container">
          <div className="dna-breadcrumb">
            <button type="button" onClick={onExit}>Home</button>
            <span className="dna-breadcrumb-sep">/</span>
            <button type="button" onClick={onExit}>Programs & Services</button>
            <span className="dna-breadcrumb-sep">/</span>
            <span className="dna-breadcrumb-current">MUHDO DNA Test</span>
          </div>
        </div>

        {/* Hero Section */}
        <section className="dna-hero-section">
          <div className="container">
            <div className="dna-hero-card reveal-init">
              <div className="dna-hero-glow-1" />
              <div className="dna-hero-glow-2" />

              <div className="dna-hero-grid">
                <div className="dna-hero-content">
                  <div className="dna-pill-tag reveal-init stagger-1">
                    <Dna size={14} />
                    <span>MUHDO DNA TEST • 187+ GENETIC INSIGHTS</span>
                  </div>

                  <h1 className="dna-hero-title reveal-init stagger-2">
                    Discover What Makes You Unique. Personalise the Way You Live.
                  </h1>

                  <div className="dna-hero-subtitle-lead reveal-init stagger-3">
                    Unlock Your Genetic Potential
                  </div>

                  <p className="dna-hero-lead reveal-init stagger-3">
                    <strong>Your body has a unique blueprint. It&apos;s time to understand it.</strong><br /><br />
                    Discover how your genetic makeup may influence your nutrition, fitness, exercise response, 
                    recovery and overall wellness. The MUHDO DNA Test uses a simple saliva sample to provide 
                    insights into your genetic tendencies, helping you make more informed decisions about your health, 
                    fitness and lifestyle.<br /><br />
                    Move beyond generic recommendations. Start understanding what may work better for you.
                  </p>

                  <div className="dna-hero-tagline reveal-init stagger-3">
                    Personalised. Precise. Powerful.
                  </div>

                  <div className="dna-hero-badges-row reveal-init stagger-4">
                    <div className="dna-hero-badge-pill">
                      <CheckCircle size={15} color="#FAD02C" />
                      <span><strong>187+</strong> Genetic Insights</span>
                    </div>
                    <div className="dna-hero-badge-pill">
                      <CheckCircle size={15} color="#FAD02C" />
                      <span><strong>Simple</strong> Saliva Sample (No Blood Draw)</span>
                    </div>
                    <div className="dna-hero-badge-pill">
                      <CheckCircle size={15} color="#FAD02C" />
                      <span><strong>Doorstep</strong> Kit Delivery & Pickup</span>
                    </div>
                  </div>

                  <div className="dna-hero-cta-group reveal-init stagger-5">
                    <button
                      type="button"
                      onClick={scrollToSection('dna-form')}
                      className="dna-btn-primary"
                    >
                      <span>BOOK YOUR DNA TEST</span>
                      <ArrowRight size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={scrollToSection('dna-discover')}
                      className="dna-btn-secondary"
                    >
                      <span>Explore What You Can Discover</span>
                    </button>
                  </div>
                </div>

                {/* Hero Visual Card */}
                <div className="dna-hero-visual reveal-scale stagger-2">
                  <img
                    src="https://images.unsplash.com/photo-1637929476734-bd7f5f78e40a?auto=format&fit=crop&w=1200&q=80"
                    alt="MUHDO DNA double helix genetic structure and sports nutrigenomics"
                    className="dna-hero-img"
                  />
                  <div className="dna-hero-visual-overlay">
                    <div className="dna-visual-top-badge">
                      <ShieldCheck size={14} />
                      <span>OFFICIAL MUHDO DNA TESTING</span>
                    </div>
                    <div className="dna-visual-bottom-card">
                      <div className="dna-visual-card-title">
                        <Sparkles size={16} />
                        <span>187+ Genetic Insights</span>
                      </div>
                      <p className="dna-visual-card-desc">
                        Comprehensive evaluation across Fitness, Nutrition, Vitamins, Recovery, Health & Healthy Ageing.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 1: Your Genes. Your Insights. Your Personalised Journey */}
        <section className="dna-intro-banner-section">
          <div className="container">
            <div className="dna-intro-banner reveal-init">
              <h2 className="dna-intro-banner-h2 reveal-init stagger-1">
                Your Genes. Your Insights. Your Personalised Journey.
              </h2>
              <p className="dna-intro-banner-lead reveal-init stagger-2">
                No two individuals are exactly alike. So why follow the same nutrition, fitness and lifestyle recommendations?
                Your genetic profile can offer additional insights into inherited tendencies that may be relevant to how you approach exercise, nutrition, recovery and wellness.
              </p>
              <p className="dna-intro-banner-lead reveal-init stagger-2" style={{ marginTop: '-10px' }}>
                With <strong>187+ genetic insights</strong>, the MUHDO DNA Test offers an additional layer of information to help you and your professional team make more informed, individualised decisions.
              </p>
              <div className="dna-intro-quote-badge reveal-init stagger-3">
                One test. A deeper understanding of you.
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: What Can You Discover About Yourself? (6 Categories) */}
        <section id="dna-discover" className="dna-discover-section">
          <div className="container">
            <div className="dna-section-header reveal-init">
              <div className="dna-section-badge">
                <Dna size={14} />
                <span>GENOMIC SCOPE</span>
              </div>
              <h2 className="dna-section-title">
                What Can You Discover About Yourself?
              </h2>
              <p className="dna-section-subtitle">
                Explore different aspects of your genetic profile and understand the tendencies that may influence your everyday health and performance.
              </p>
            </div>

            <div className="dna-discover-grid">
              {discoveryAreas.map((area, idx) => {
                const IconComponent = area.icon;
                return (
                  <div key={idx} className={`dna-discover-card reveal-init stagger-${idx + 1}`}>
                    <div className="dna-discover-header">
                      <div className={`dna-discover-icon ${area.iconClass}`}>
                        <IconComponent size={22} />
                      </div>
                      <h3 className="dna-discover-card-title">{area.title}</h3>
                    </div>

                    <p className="dna-discover-desc">{area.lead}</p>

                    <ul className="dna-discover-list">
                      {area.items.map((item, iIdx) => (
                        <li key={iIdx} className="dna-discover-item">
                          <span className="dna-discover-dot" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="dna-discover-footer-note">
                      {area.footer}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* In-Section Action Button */}
            <div className="reveal-init stagger-2" style={{ textAlign: 'center', marginTop: '40px' }}>
              <button
                type="button"
                onClick={scrollToSection('dna-form')}
                className="dna-btn-primary"
              >
                <span>BOOK YOUR MUHDO DNA TEST</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </section>

        {/* Section 3: Why Should You Consider a DNA Test? (5 Pillars) */}
        <section className="dna-why-section">
          <div className="container">
            <div className="dna-section-header reveal-init">
              <div className="dna-section-badge">
                <Sparkles size={14} />
                <span>MOVE BEYOND GENERIC RECOMMENDATIONS</span>
              </div>
              <h2 className="dna-section-title">
                Why Should You Consider a DNA Test?
              </h2>
              <p className="dna-section-subtitle">
                Most health and fitness programmes begin with general recommendations. Your genetic profile can provide another layer of information to consider when making personal decisions.
              </p>
            </div>

            <div className="dna-why-grid">
              {whyPillars.map((pillar, idx) => {
                const IconComp = pillar.icon;
                return (
                  <div key={idx} className={`dna-why-card reveal-init stagger-${idx + 1}`}>
                    <div className="dna-why-icon-wrap">
                      <IconComp size={22} />
                    </div>
                    <h3 className="dna-why-card-title">{pillar.title}</h3>
                    <p className="dna-why-card-desc">{pillar.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 4: How Does the MUHDO DNA Test Work? (6 Steps) */}
        <section id="dna-process" className="dna-steps-section">
          <div className="container">
            <div className="dna-section-header reveal-init">
              <div className="dna-section-badge">
                <Clock size={14} />
                <span>6-STEP PROCESS</span>
              </div>
              <h2 className="dna-section-title">
                How Does the MUHDO DNA Test Work?
              </h2>
              <p className="dna-section-subtitle">
                Understanding your genetic profile starts with a simple process.
              </p>
            </div>

            <div className="dna-steps-grid-6">
              {howSteps.map((step, idx) => {
                const IconComp = step.icon;
                return (
                  <div key={idx} className={`dna-step-card-6 reveal-init stagger-${idx + 1}`}>
                    <div className="dna-step-header-row">
                      <span className="dna-step-num-badge">{step.step}</span>
                      <div className="dna-step-icon-wrap">
                        <IconComp size={20} />
                      </div>
                    </div>
                    <h3 className="dna-step-title">{step.title}</h3>
                    <p className="dna-step-desc">{step.desc}</p>
                    <div className="dna-step-highlight">{step.highlight}</div>
                  </div>
                );
              })}
            </div>

            <div className="reveal-init stagger-2" style={{ textAlign: 'center', marginTop: '48px' }}>
              <p style={{ fontStyle: 'italic', fontSize: '1.05rem', color: 'var(--color-forest)', fontWeight: 600, marginBottom: '20px' }}>
                Your journey towards better-informed decisions starts with understanding your genetic profile.
              </p>
              <button
                type="button"
                onClick={scrollToSection('dna-form')}
                className="dna-btn-primary"
              >
                <span>BOOK YOUR DNA KIT TODAY</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </section>

        {/* Section 5: More Than a DNA Report. A Foundation for Personalisation */}
        <section className="dna-foundation-section">
          <div className="container">
            <div className="dna-foundation-card reveal-init">
              <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto' }}>
                <div className="dna-pill-tag reveal-init stagger-1" style={{ margin: '0 auto 16px' }}>
                  <TrendingUp size={14} />
                  <span>COMPREHENSIVE INTEGRATION</span>
                </div>
                <h2 className="dna-foundation-h2 reveal-init stagger-1">
                  More Than a DNA Report. A Foundation for Personalisation.
                </h2>
                <p className="dna-foundation-lead reveal-init stagger-2">
                  Your DNA test becomes more meaningful when its insights are considered alongside your actual health, fitness and lifestyle information. A more comprehensive approach can combine:
                </p>
              </div>

              <div className="dna-foundation-grid">
                {foundationElements.map((elem, idx) => (
                  <div key={idx} className={`dna-foundation-pillar reveal-init stagger-${idx + 1}`}>
                    <div className="dna-pillar-name">{elem.title}</div>
                    <p className="dna-pillar-desc">{elem.desc}</p>
                  </div>
                ))}
              </div>

              <div className="reveal-init stagger-3" style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto' }}>
                <p style={{ color: '#E8EFEA', fontSize: '0.96rem', lineHeight: 1.6, marginBottom: '20px' }}>
                  The objective is to connect genetic insights with real-world information to support a more personalised approach.
                </p>
                <div className="dna-foundation-quote">
                  &ldquo;Your genes provide insights. Your everyday choices shape your journey.&rdquo;
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Is This DNA Test Right for You? (5 Audiences) */}
        <section className="dna-audience-section">
          <div className="container">
            <div className="dna-section-header reveal-init">
              <div className="dna-section-badge">
                <User size={14} />
                <span>WHO IS THIS FOR?</span>
              </div>
              <h2 className="dna-section-title">
                Is This DNA Test Right for You?
              </h2>
              <p className="dna-section-subtitle">
                The MUHDO DNA Test may be particularly interesting for:
              </p>
            </div>

            <div className="dna-audience-grid">
              {audiences.map((aud, idx) => {
                const IconComp = aud.icon;
                return (
                  <div key={idx} className={`dna-audience-card reveal-init stagger-${idx + 1}`}>
                    <div className="dna-audience-icon">
                      <IconComp size={22} />
                    </div>
                    <h3 className="dna-audience-title">{aud.title}</h3>
                    <p className="dna-audience-desc">{aud.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 7: The Booking Form */}
        <section id="dna-form" className="dna-booking-section">
          <div className="container">
            <div className="dna-section-header reveal-init">
              <div className="dna-section-badge">
                <Calendar size={14} />
                <span>SECURE INTAKE & SHIPPING</span>
              </div>
              <h2 className="dna-section-title">
                Book Your MUHDO DNA Test Today
              </h2>
              <p className="dna-section-subtitle">
                Complete your details below to order your MUHDO collection kit. All health and delivery data is strictly confidential.
              </p>
            </div>

            <div className="dna-booking-layout">
              {/* Left Column: Form or Success Card */}
              {isSubmitted ? (
                <div className="dna-success-box reveal-init stagger-1">
                  <div className="dna-success-icon-wrap">
                    <CheckCircle size={40} />
                  </div>

                  <h3 className="dna-success-title">MUHDO DNA Test Order Confirmed!</h3>
                  <p className="dna-success-lead">
                    Thank you, <strong>{formData.fullName}</strong>. Your order has been registered. 
                    Shivangi&apos;s team is preparing your saliva collection kit for priority dispatch.
                  </p>

                  <div className="dna-success-receipt">
                    <div className="dna-receipt-row">
                      <span className="dna-receipt-label">Order Reference:</span>
                      <span className="dna-receipt-val">{orderReference}</span>
                    </div>
                    <div className="dna-receipt-row">
                      <span className="dna-receipt-label">Test Package:</span>
                      <span className="dna-receipt-val">MUHDO DNA Test (187+ Genetic Insights)</span>
                    </div>
                    <div className="dna-receipt-row">
                      <span className="dna-receipt-label">Profile / Focus:</span>
                      <span className="dna-receipt-val">{formData.sport}</span>
                    </div>
                    <div className="dna-receipt-row">
                      <span className="dna-receipt-label">Delivery To:</span>
                      <span className="dna-receipt-val">{formData.city}, {formData.state}</span>
                    </div>
                    <div className="dna-receipt-row">
                      <span className="dna-receipt-label">Consultation Review:</span>
                      <span className="dna-receipt-val">1-on-1 Results Review with Shivangi Hun</span>
                    </div>
                  </div>

                  <div className="dna-success-actions">
                    <a
                      href={`https://wa.me/919999999999?text=${encodeURIComponent(
                        `Hi Shivangi, I just placed an order for the MUHDO DNA Test (Ref: ${orderReference}). Please verify my kit dispatch!`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="dna-btn-wa"
                    >
                      <MessageCircle size={18} />
                      <span>Message on WhatsApp for Instant Confirmation</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          fullName: '',
                          email: '',
                          phone: '',
                          address: '',
                          city: '',
                          state: '',
                          pincode: '',
                          sport: 'Fitness & Sports Enthusiast',
                          goals: ['Personalised Nutrition'],
                          preferredSlot: 'Weekday Evening (5 PM - 8 PM)',
                          notes: ''
                        });
                      }}
                      className="dna-back-link"
                    >
                      <span>Book Another Kit</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="dna-form-card reveal-init stagger-1">
                  <h3 className="dna-form-title">Order Your MUHDO DNA Kit</h3>
                  <p className="dna-form-subtitle">
                    Enter your shipping information and health priorities for your personalized MUHDO genetic testing journey.
                  </p>

                  {errorMessage && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#FEE2E2', border: '1px solid #FCA5A5', padding: '12px 16px', borderRadius: '12px', color: '#991B1B', marginBottom: '20px', fontSize: '0.9rem' }}>
                      <AlertCircle size={18} />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <form onSubmit={handleSubmit}>
                    {/* Full Name & Email */}
                    <div className="dna-form-grid-2">
                      <div className="dna-form-group">
                        <label className="dna-form-label" htmlFor="dna-name">
                          <User size={14} />
                          <span>Full Name</span>
                          <span className="req">*</span>
                        </label>
                        <input
                          id="dna-name"
                          type="text"
                          name="fullName"
                          required
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder="e.g. Rahul Sharma"
                          className="dna-form-input"
                        />
                      </div>

                      <div className="dna-form-group">
                        <label className="dna-form-label" htmlFor="dna-email">
                          <Mail size={14} />
                          <span>Email Address</span>
                          <span className="req">*</span>
                        </label>
                        <input
                          id="dna-email"
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="rahul@example.com"
                          className="dna-form-input"
                        />
                      </div>
                    </div>

                    {/* Phone & Focus */}
                    <div className="dna-form-grid-2">
                      <div className="dna-form-group">
                        <label className="dna-form-label" htmlFor="dna-phone">
                          <Phone size={14} />
                          <span>WhatsApp / Phone Number</span>
                          <span className="req">*</span>
                        </label>
                        <input
                          id="dna-phone"
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                          className="dna-form-input"
                        />
                      </div>

                      <div className="dna-form-group">
                        <label className="dna-form-label" htmlFor="dna-sport">
                          <Activity size={14} />
                          <span>Your Background / Category</span>
                          <span className="req">*</span>
                        </label>
                        <select
                          id="dna-sport"
                          name="sport"
                          value={formData.sport}
                          onChange={handleChange}
                          className="dna-form-select"
                        >
                          <option value="Athletes & Sports Enthusiasts">Athletes & Sports Enthusiasts</option>
                          <option value="Individuals Starting a Fitness Journey">Individuals Starting a Fitness Journey</option>
                          <option value="People Interested in Personalised Nutrition">People Interested in Personalised Nutrition</option>
                          <option value="Health & Wellness Enthusiasts">Health & Wellness Enthusiasts</option>
                          <option value="Individuals Interested in Long-Term Wellness">Individuals Interested in Long-Term Wellness</option>
                        </select>
                      </div>
                    </div>

                    {/* Shipping Address */}
                    <div className="dna-form-group">
                      <label className="dna-form-label" htmlFor="dna-address">
                        <MapPin size={14} />
                        <span>Doorstep Delivery Address</span>
                        <span className="req">*</span>
                      </label>
                      <input
                        id="dna-address"
                        type="text"
                        name="address"
                        required
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="House / Flat No., Street, Landmark"
                        className="dna-form-input"
                      />
                    </div>

                    {/* City, State, PIN */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.2fr 0.8fr', gap: '14px' }}>
                      <div className="dna-form-group">
                        <label className="dna-form-label" htmlFor="dna-city">
                          <span>City</span>
                          <span className="req">*</span>
                        </label>
                        <input
                          id="dna-city"
                          type="text"
                          name="city"
                          required
                          value={formData.city}
                          onChange={handleChange}
                          placeholder="Bengaluru"
                          className="dna-form-input"
                        />
                      </div>

                      <div className="dna-form-group">
                        <label className="dna-form-label" htmlFor="dna-state">
                          <span>State</span>
                          <span className="req">*</span>
                        </label>
                        <input
                          id="dna-state"
                          type="text"
                          name="state"
                          required
                          value={formData.state}
                          onChange={handleChange}
                          placeholder="Karnataka"
                          className="dna-form-input"
                        />
                      </div>

                      <div className="dna-form-group">
                        <label className="dna-form-label" htmlFor="dna-pincode">
                          <span>PIN Code</span>
                          <span className="req">*</span>
                        </label>
                        <input
                          id="dna-pincode"
                          type="text"
                          name="pincode"
                          required
                          value={formData.pincode}
                          onChange={handleChange}
                          placeholder="560001"
                          className="dna-form-input"
                        />
                      </div>
                    </div>

                    {/* Focus Areas */}
                    <div className="dna-form-group">
                      <label className="dna-form-label">
                        <Sparkles size={14} />
                        <span>Key Areas You Want To Understand (Select all that apply)</span>
                      </label>
                      <div className="dna-checkbox-group">
                        {goalOptions.map((g) => (
                          <label key={g} className="dna-checkbox-label">
                            <input
                              type="checkbox"
                              checked={formData.goals.includes(g)}
                              onChange={() => handleGoalToggle(g)}
                            />
                            <span>{g}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Preferred Consultation Slot */}
                    <div className="dna-form-group">
                      <label className="dna-form-label" htmlFor="dna-slot">
                        <Calendar size={14} />
                        <span>Preferred Results Consultation Timing</span>
                      </label>
                      <select
                        id="dna-slot"
                        name="preferredSlot"
                        value={formData.preferredSlot}
                        onChange={handleChange}
                        className="dna-form-select"
                      >
                        <option value="Weekday Morning (8 AM - 12 PM)">Weekday Morning (8 AM - 12 PM)</option>
                        <option value="Weekday Afternoon (1 PM - 4 PM)">Weekday Afternoon (1 PM - 4 PM)</option>
                        <option value="Weekday Evening (5 PM - 8 PM)">Weekday Evening (5 PM - 8 PM)</option>
                        <option value="Weekend Slot (Saturday / Sunday)">Weekend Slot (Saturday / Sunday)</option>
                      </select>
                    </div>

                    {/* Optional Notes */}
                    <div className="dna-form-group">
                      <label className="dna-form-label" htmlFor="dna-notes">
                        <span>Current Training Goals or Health Questions (Optional)</span>
                      </label>
                      <textarea
                        id="dna-notes"
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        placeholder="Mention any specific goals, training queries, or dietary habits..."
                        className="dna-form-textarea"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="dna-submit-btn"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          <span>Registering Your MUHDO Order...</span>
                        </>
                      ) : (
                        <>
                          <Dna size={18} />
                          <span>CONFIRM & BOOK MUHDO DNA TEST</span>
                          <ArrowRight size={18} />
                        </>
                      )}
                    </button>
                  </form>
                </div>
              )}

              {/* Right Column: Order Inclusions Summary Card */}
              <div className="dna-order-summary-card reveal-init stagger-2">
                <span className="dna-summary-badge">OFFICIAL MUHDO PACKAGE</span>
                <h3 className="dna-summary-title">MUHDO DNA Test & Strategic Review</h3>

                <div className="dna-summary-price-box">
                  <div className="dna-summary-price">187+ Genetic Insights</div>
                  <div className="dna-summary-price-note">
                    Complete saliva kit, prepaid laboratory return courier, comprehensive digital report & professional consultation.
                  </div>
                </div>

                <div className="dna-summary-list">
                  <div className="dna-summary-item">
                    <div className="dna-summary-item-icon">
                      <CheckCircle size={13} />
                    </div>
                    <span>Non-invasive saliva collection kit (no blood draw)</span>
                  </div>

                  <div className="dna-summary-item">
                    <div className="dna-summary-item-icon">
                      <CheckCircle size={13} />
                    </div>
                    <span>Doorstep kit delivery and prepaid return pickup</span>
                  </div>

                  <div className="dna-summary-item">
                    <div className="dna-summary-item-icon">
                      <CheckCircle size={13} />
                    </div>
                    <span>Laboratory genomic sequencing across 187+ genetic insights</span>
                  </div>

                  <div className="dna-summary-item">
                    <div className="dna-summary-item-icon">
                      <CheckCircle size={13} />
                    </div>
                    <span>Fitness, Nutrition, Vitamins, Recovery & Ageing analysis</span>
                  </div>

                  <div className="dna-summary-item">
                    <div className="dna-summary-item-icon">
                      <CheckCircle size={13} />
                    </div>
                    <span>Full digital report access via the MUHDO platform</span>
                  </div>

                  <div className="dna-summary-item">
                    <div className="dna-summary-item-icon">
                      <CheckCircle size={13} />
                    </div>
                    <span>Strategic 1-on-1 consultation with Shivangi Hun</span>
                  </div>
                </div>

                <div className="dna-summary-guarantee">
                  <ShieldCheck size={20} color="#FAD02C" style={{ flexShrink: 0 }} />
                  <span>
                    One test for a lifetime reference point. Move beyond generic recommendations.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 8: Frequently Asked Questions (All 10 Questions) */}
        <section className="dna-faq-section">
          <div className="container">
            <div className="dna-section-header reveal-init">
              <div className="dna-section-badge">
                <HelpCircle size={14} />
                <span>FREQUENTLY ASKED QUESTIONS</span>
              </div>
              <h2 className="dna-section-title">
                Frequently Asked Questions
              </h2>
              <p className="dna-section-subtitle">
                Clear answers to common questions about the MUHDO DNA Test process, inclusions, and interpretation.
              </p>
            </div>

            <div className="dna-faq-list">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className={`dna-faq-item reveal-init stagger-${(idx % 4) + 1}`}>
                    <button
                      type="button"
                      className="dna-faq-question-btn"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                    >
                      <span>{faq.q}</span>
                      {isOpen ? <ChevronUp size={18} color="var(--color-forest)" /> : <ChevronDown size={18} color="var(--text-muted)" />}
                    </button>
                    {isOpen && (
                      <div className="dna-faq-answer">
                        <p style={{ margin: 0 }}>{faq.a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 9: Bottom Call To Action & Important Information */}
        <section className="dna-bottom-cta-section">
          <div className="container">
            <div className="dna-bottom-cta-card reveal-init">
              <div className="dna-pill-tag reveal-init stagger-1" style={{ margin: '0 auto 16px' }}>
                <Sparkles size={14} />
                <span>START YOUR PERSONALISED JOURNEY</span>
              </div>

              <h2 className="dna-bottom-cta-h2 reveal-init stagger-1">
                Your Genetic Profile Is Unique. Your Approach Should Be Too.
              </h2>

              <div className="dna-bottom-cta-lead reveal-init stagger-2">
                Stop Relying Only on Generic Recommendations.
              </div>

              <p className="dna-bottom-cta-p reveal-init stagger-2">
                Discover additional insights about your genetic makeup and explore how they can support your fitness, 
                nutrition and wellness journey. Take the first step towards a more personalised understanding of yourself.
              </p>

              <button
                type="button"
                onClick={scrollToSection('dna-form')}
                className="dna-btn-primary reveal-init stagger-3"
                style={{ margin: '0 auto', fontSize: '1.05rem', padding: '16px 36px' }}
              >
                <span>BOOK YOUR MUHDO DNA TEST NOW</span>
                <ArrowRight size={18} />
              </button>

              <div className="dna-bottom-tagline reveal-init stagger-4">
                Know your genes. Understand your body. Make more informed choices.
              </div>
            </div>

            {/* Important Information Box */}
            <div className="dna-disclaimer-card reveal-init stagger-2">
              <div className="dna-disclaimer-title">
                <Info size={16} />
                <span>Important Information</span>
              </div>
              <p style={{ margin: '0 0 10px' }}>
                The MUHDO DNA Test provides genetic insights for general wellness and informational purposes. Results indicate potential genetic tendencies and should not be interpreted as a diagnosis, guarantee of performance or prediction of future health outcomes.
              </p>
              <p style={{ margin: '0 0 10px' }}>
                Genetic information should be considered alongside professional assessment and real-world health, fitness, nutrition and lifestyle information.
              </p>
              <p style={{ margin: 0 }}>
                Product inclusions and features vary by package. Please confirm the exact package details before booking.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer style={{ background: '#0E261D', color: '#FAF8F5', padding: '40px 0', borderTop: '1px solid rgba(222, 200, 154, 0.2)' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 600 }}>
              Shivangi Hun Sports Nutrition & MUHDO DNA Test
            </div>
            <div style={{ fontSize: '0.82rem', color: '#D5DDD8', marginTop: '4px' }}>
              Centre for Sports Science (CSS), Sree Kanteerava Stadium, Bengaluru, India
            </div>
          </div>

          <div style={{ display: 'flex', gap: '16px' }}>
            <button
              type="button"
              onClick={onExit}
              className="dna-back-link"
              style={{ background: 'rgba(255, 255, 255, 0.1)', color: '#FAF8F5', borderColor: 'rgba(255, 255, 255, 0.2)' }}
            >
              <ArrowLeft size={15} />
              <span>Return to Main Website</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
