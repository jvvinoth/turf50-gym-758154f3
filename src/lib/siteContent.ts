export const siteContent = {
  meta: {
    title: "Turf50 Gym | Premium Gym & Online Training in Coimbatore",
    description: "World-class coaching whether you show up in person at our Coimbatore gym or train online from anywhere. Flexible memberships. Real results. Zero fluff.",
    lang: "ta"
  },
  
  hero: {
    badge: "💪 Your gym, your way",
    headline: {
      line1: "Train Your Way.",
      line2: "Build Strength.",
      highlight: "Your Way"
    },
    subtext: "World-class coaching whether you show up in person at our Coimbatore gym or train online from anywhere. Flexible memberships. Real results. Zero fluff.",
    primaryCta: {
      text: "Start Your Free Trial →",
      url: "https://wa.me/919876543210?text=Hi%2C%20I%27d%20like%20to%20start%20my%20free%20trial%20at%20Turf50%20Gym"
    },
    secondaryCta: {
      text: "View Packages",
      anchor: "#offerings"
    },
    trustIndicator: "⭐⭐⭐⭐⭐ Trusted by 500+ members in Coimbatore",
    imageUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Athlete training with kettlebell at Turf50 Gym"
  },

  howItWorks: {
    overline: "Choose Your Path",
    heading: "Gym Membership or Online Training?",
    subtext: "We meet you where you are — in our gym or on your screen.",
    paths: [
      {
        id: "gym",
        icon: "Dumbbell",
        iconColor: "primary",
        title: "Full Gym Access",
        description: "Train at our fully-equipped Coimbatore facility. Access all equipment, group classes, and in-person coaching. Built for those who thrive in a high-energy environment.",
        features: [
          "Unlimited gym access",
          "Group fitness classes",
          "In-person coaching sessions",
          "Locker & shower facilities"
        ],
        link: {
          text: "Learn more →",
          anchor: "#offerings"
        }
      },
      {
        id: "online",
        icon: "MonitorPlay",
        iconColor: "accent",
        title: "Online Training Packages",
        description: "Personalized workout plans, video coaching, and progress tracking — all from your phone. Perfect for home workouts, travel, or flexible schedules.",
        features: [
          "Custom workout plans",
          "Video coaching library",
          "Progress tracking dashboard",
          "WhatsApp support from trainers"
        ],
        link: {
          text: "Learn more →",
          anchor: "#offerings"
        }
      }
    ]
  },

  offerings: {
    overline: "Membership Packages",
    heading: "Choose Your Level",
    subtext: "All plans include access to our expert coaching team and proven training systems.",
    packages: [
      {
        id: "gym-only",
        featured: false,
        name: "Gym Access",
        tagline: "For in-person warriors",
        priceMonthly: "₹2,499",
        priceYearly: "₹24,990",
        billingNote: "per month, billed monthly",
        description: "Full access to our Coimbatore facility with all the equipment and energy you need to crush your goals.",
        features: [
          "Unlimited gym access (6 AM - 10 PM)",
          "All strength & cardio equipment",
          "Group fitness classes",
          "Locker & shower facilities",
          "Free parking"
        ],
        cta: {
          text: "Get Started →",
          url: "https://wa.me/919876543210?text=Hi%2C%20I%27d%20like%20to%20sign%20up%20for%20Gym%20Access%20at%20Turf50"
        }
      },
      {
        id: "online",
        featured: true,
        badge: "Most Popular",
        name: "Online Training",
        tagline: "Train from anywhere",
        priceMonthly: "₹1,999",
        priceYearly: "₹19,990",
        billingNote: "per month, billed monthly",
        description: "Personalized programming and coaching via our app — perfect for home, travel, or flexible schedules.",
        features: [
          "Custom workout plans (updated weekly)",
          "Video exercise library (500+ movements)",
          "Progress tracking dashboard",
          "WhatsApp coach support",
          "Nutrition guidance & meal plans"
        ],
        cta: {
          text: "Get Started →",
          url: "https://wa.me/919876543210?text=Hi%2C%20I%27d%20like%20to%20sign%20up%20for%20Online%20Training%20at%20Turf50"
        }
      },
      {
        id: "hybrid",
        featured: false,
        name: "Hybrid Elite",
        tagline: "Best of both worlds",
        priceMonthly: "₹3,999",
        priceYearly: "₹39,990",
        billingNote: "per month, billed monthly",
        description: "Gym access plus online coaching — maximum flexibility, accountability, and results.",
        features: [
          "Everything in Gym + Online",
          "Unlimited gym access",
          "Custom online programming",
          "Weekly 1-on-1 coach check-ins",
          "Priority WhatsApp support",
          "Body composition tracking"
        ],
        cta: {
          text: "Get Started →",
          url: "https://wa.me/919876543210?text=Hi%2C%20I%27d%20like%20to%20sign%20up%20for%20Hybrid%20Elite%20at%20Turf50"
        }
      }
    ]
  },

  proof: {
    overline: "Real People, Real Results",
    heading: "Trusted by Athletes & Everyday Heroes",
    testimonials: [
      {
        id: 1,
        quote: "Three months in and I've lost 15kg. The coaches here actually care and push you to be better every single day.",
        author: "Priya R.",
        role: "Gym Member",
        rating: 5
      },
      {
        id: 2,
        quote: "The online training gave me the flexibility I needed as a working parent. Best investment I've made in myself.",
        author: "Karthik M.",
        role: "Online Member",
        rating: 5
      },
      {
        id: 3,
        quote: "I've tried other gyms but the community here is unmatched. Everyone supports each other and the energy is electric.",
        author: "Ananya S.",
        role: "Gym Member",
        rating: 5
      },
      {
        id: 4,
        quote: "The hybrid plan changed my life. I can train at home when traveling and hit the gym when I'm in town. Perfect balance.",
        author: "Rahul V.",
        role: "Hybrid Member",
        rating: 5
      }
    ],
    transformationImages: {
      before: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80",
      after: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=80",
      alt: "Client transformation results at Turf50 Gym"
    }
  },

  ctaBanner: {
    overline: "Ready to Start?",
    heading: "Your First Week is Free",
    subtext: "No commitment. No credit card. Just show up and train. See if Turf50 is right for you.",
    cta: {
      text: "Claim Your Free Trial →",
      url: "https://wa.me/919876543210?text=Hi%2C%20I%27d%20like%20to%20claim%20my%20free%20trial%20week%20at%20Turf50%20Gym"
    },
    note: "Join 500+ members who chose results over excuses"
  },

  footer: {
    tagline: "Train your way. Build strength.",
    contact: {
      whatsapp: {
        number: "+91 98765 43210",
        url: "https://wa.me/919876543210"
      },
      email: "hello@turf50.com",
      address: {
        line1: "Turf50 Fitness Center",
        line2: "RS Puram, Coimbatore",
        line3: "Tamil Nadu 641002"
      }
    },
    hours: {
      weekdays: "Monday - Friday: 6:00 AM - 10:00 PM",
      weekends: "Saturday - Sunday: 7:00 AM - 8:00 PM"
    },
    social: [
      {
        platform: "Instagram",
        url: "https://instagram.com/turf50gym",
        icon: "Instagram"
      },
      {
        platform: "Facebook",
        url: "https://facebook.com/turf50gym",
        icon: "Facebook"
      },
      {
        platform: "YouTube",
        url: "https://youtube.com/@turf50gym",
        icon: "Youtube"
      }
    ],
    links: [
      { text: "About", anchor: "#about" },
      { text: "Packages", anchor: "#offerings" },
      { text: "Contact", anchor: "#contact" }
    ],
    copyright: `© ${new Date().getFullYear()} Turf50 Gym. All rights reserved.`
  }
} as const;

export type SiteContent = typeof siteContent;
