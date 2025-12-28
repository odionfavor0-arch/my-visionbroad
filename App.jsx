import React, { useState } from 'react';
import { Briefcase, Heart, Sparkles, CheckCircle, Calendar, TrendingUp, Award } from 'lucide-react';

const VisionBoard2026 = () => {
  const [selectedPhase, setSelectedPhase] = useState('phase1');
  const [checkedItems, setCheckedItems] = useState({});

  const toggleCheck = (pillar, item) => {
    const key = `${selectedPhase}-${pillar}-${item}`;
    setCheckedItems(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const phases = {
    phase1: {
      name: "Phase 1: Foundation & Momentum",
      period: "Q1: Jan - Mar 2026",
      color: "from-blue-500 to-purple-500",
      
      work: {
        before: {
          state: "Searching for opportunities, building skills",
          image: "Current: Job hunting, learning email marketing"
        },
        after: {
          state: "Employed or freelancing, skilled email marketer, growing audience",
          image: "Goal: Stable income + 2k followers on 2 platforms"
        },
        resources: [
          "4 job platforms (LinkedIn, Indeed, etc.)",
          "Email marketing courses & templates",
          "TikTok & LinkedIn accounts",
          "Content creation tools",
          "Time: 3 days/week for applications"
        ],
        activities: [
          "Apply to 3 intentional jobs Mon/Wed/Fri (9 jobs/week)",
          "Practice cold email marketing",
          "Post content 5x/week (some days 2 posts)",
          "Study email marketing strategies",
          "Network and engage on platforms"
        ],
        outputs: [
          "~108 job applications submitted",
          "Email marketing portfolio pieces",
          "60+ content posts published",
          "500-2000 followers gained",
          "Multiple interview opportunities"
        ],
        weeklyActions: [
          "Mon: Apply 3 jobs + post content",
          "Tue: Email marketing practice + post",
          "Wed: Apply 3 jobs + post content",
          "Thu: Content creation + engagement",
          "Fri: Apply 3 jobs + 2 posts",
          "Weekend: Plan next week's content"
        ],
        outcomes: {
          short: "Job interviews lined up, content rhythm established",
          medium: "Job offer received or freelance clients, 1k+ followers",
          long: "Stable income stream, recognized email marketer"
        }
      },

      personal: {
        before: {
          state: "65kg, inconsistent routines, low energy",
          image: "Current: Struggling with consistency, no structure"
        },
        after: {
          state: "57-60kg, fit & energized, boss lady mindset",
          image: "Goal: Toned body, glowing skin, disciplined habits"
        },
        resources: [
          "YouTube & TikTok workout videos",
          "Walking route/area",
          "Basic skincare products",
          "Supplements",
          "Meal planning notebook"
        ],
        activities: [
          "Walk 1hr, 4x/week (10k steps goal)",
          "Leg raises + Pilates 5x/week, 1hr each",
          "Meal plan 2-3 days ahead, fresh cooking",
          "Shower daily + moisturize",
          "Brush teeth 2x daily",
          "Take supplements daily",
          "Do laundry every Sunday"
        ],
        outputs: [
          "48 walking sessions (4x/week × 12 weeks)",
          "60 workout sessions (5x/week × 12 weeks)",
          "90 healthy meal preps planned",
          "Consistent self-care routine",
          "5-8kg weight loss"
        ],
        weeklyActions: [
          "Mon: Walk 1hr + Pilates 1hr",
          "Tue: Leg raises 1hr",
          "Wed: Walk 1hr + Pilates 1hr",
          "Thu: Leg raises 1hr",
          "Fri: Walk 1hr + Pilates 1hr",
          "Sat: Walk 1hr + Leg raises 1hr",
          "Sun: Leg raises 1hr + LAUNDRY DAY"
        ],
        outcomes: {
          short: "Energy increased, routine established, 2-3kg lost",
          medium: "Visible body changes, 5kg lost, habits automatic",
          long: "Fit body, healthy relationship with food, discipline mastered"
        }
      },

      spiritual: {
        before: {
          state: "Inconsistent prayer, unread books, no structure",
          image: "Current: Disconnected, seeking deeper connection"
        },
        after: {
          state: "Daily prayer habit, well-read, spiritually grounded",
          image: "Goal: Strong faith, wisdom from books, peace & purpose"
        },
        resources: [
          "Bible & 2 unread books",
          "Prayer journal",
          "Quiet prayer space",
          "Webinar access/internet",
          "Reading time carved out"
        ],
        activities: [
          "Pray at least 1x daily (morning or evening)",
          "Read 2-3 pages daily minimum",
          "Finish 1 book per month (3 books in Q1)",
          "Attend webinars as available",
          "Reflect & journal weekly"
        ],
        outputs: [
          "90+ prayer sessions (1x daily × 90 days)",
          "3 books completed",
          "180-270 pages read minimum",
          "Webinars attended",
          "Deeper spiritual understanding"
        ],
        weeklyActions: [
          "Daily: Morning/evening prayer (non-negotiable)",
          "Daily: Read 2-3 pages (can do more!)",
          "Sunday: Weekly reflection & planning",
          "As available: Join webinars",
          "Monthly: Finish 1 book & start next"
        ],
        outcomes: {
          short: "Prayer becomes natural, reading habit formed",
          medium: "Books completed, spiritual wisdom growing",
          long: "Strong faith foundation, structured spiritual life"
        }
      },

      impact: "TRANSFORMATION: Employed/earning, fit & disciplined, spiritually grounded BOSS LADY living with purpose and structure! 💪🏾✨"
    },

    phase2: {
      name: "Phase 2: Double Down & Scale",
      period: "Q2: Apr - Jun 2026",
      color: "from-green-500 to-teal-500",
      
      work: {
        before: {
          state: "Review Q1: What worked? What brought opportunities?",
          image: "Analyze: Which platforms paid off? Which content hit?"
        },
        after: {
          state: "Mastered what works, dropped what didn't, growing fast",
          image: "Goal: 5k followers, steady income, expert reputation"
        },
        resources: [
          "Income from job/freelancing",
          "Q1 data: what worked vs drained",
          "Proven content formats",
          "Growing network",
          "Email marketing track record"
        ],
        activities: [
          "Double down on platforms that gave results",
          "Stop applying where nothing happened",
          "Scale content that performed (more of what worked)",
          "Take on bigger projects/clients",
          "Collaborate with others in niche"
        ],
        outputs: [
          "10k total followers across platforms",
          "Consistent monthly income",
          "Portfolio of successful campaigns",
          "Industry recognition growing",
          "Passive income streams starting"
        ],
        weeklyActions: [
          "Focus ONLY on proven strategies",
          "Create content based on Q1 winners",
          "Network with high-value connections",
          "Raise rates/apply for promotions",
          "Track what pays vs what drains"
        ],
        outcomes: {
          short: "Income increased, audience growing faster",
          medium: "Expert status building, opportunities coming to you",
          long: "Career momentum, multiple income sources"
        }
      },

      personal: {
        before: {
          state: "57-60kg, strong habits, but can go deeper",
          image: "Review: Which workouts worked best? Energy levels?"
        },
        after: {
          state: "52-55kg, abs showing, skin glowing, BOSS ENERGY",
          image: "Goal: Fit AF, healthy glow, unshakeable routine"
        },
        resources: [
          "Proven workout routines from Q1",
          "Meal planning system that worked",
          "Established self-care routine",
          "Possible savings for swim lessons?",
          "Weight loss momentum"
        ],
        activities: [
          "Increase walking to 12k steps or 5x/week",
          "Add new exercises that worked well",
          "Perfect meal timing & portions",
          "Start swim lessons if funds allow",
          "Level up skincare with budget"
        ],
        outputs: [
          "Additional 5-8kg lost (hitting 52-55kg)",
          "Visible muscle definition",
          "Swim lessons started/completed",
          "Glowing skin transformation",
          "Boss lady confidence showing"
        ],
        weeklyActions: [
          "More of what worked in Q1",
          "Less of what felt like struggle",
          "Experiment with new healthy recipes",
          "Track body measurements weekly",
          "Celebrate non-scale victories"
        ],
        outcomes: {
          short: "Body transformation visible, habits effortless",
          medium: "Target weight approaching, swimming progress",
          long: "Dream body achieved, discipline = lifestyle"
        }
      },

      spiritual: {
        before: {
          state: "3 books read, daily prayer habit solid",
          image: "Review: What deepened faith most? What felt forced?"
        },
        after: {
          state: "6+ books read, prayer life rich, wisdom growing",
          image: "Goal: Spiritually mature, teaching others, unshakeable faith"
        },
        resources: [
          "3 new books lined up",
          "Strong prayer foundation",
          "Journal full of insights",
          "Webinar connections made",
          "Spiritual community forming"
        ],
        activities: [
          "Continue daily prayer (deepen it)",
          "Read 3 more books (maybe faster pace?)",
          "Share learnings with others",
          "Lead/organize Bible study?",
          "Mentor someone spiritually"
        ],
        outputs: [
          "6 total books completed",
          "Prayer life transformed",
          "Spiritual insights shared publicly",
          "Community leadership role",
          "Unshakeable peace & purpose"
        ],
        weeklyActions: [
          "Keep what worked, drop what didn't",
          "Add deeper study methods",
          "Connect faith to daily actions",
          "Share journey on social media?",
          "Fast or new spiritual disciplines"
        ],
        outcomes: {
          short: "Spiritual depth increasing, others noticing",
          medium: "Leading others, books transforming mindset",
          long: "Faith = core identity, influencing others"
        }
      },

      impact: "EVOLUTION: Thriving career, dream body achieved, spiritual leader - UNSTOPPABLE BOSS LADY inspiring others! 🔥👑"
    },

    phase3: {
      name: "Phase 3: Mastery & Legacy",
      period: "Q3+Q4: Jul - Dec 2026",
      color: "from-purple-500 to-pink-500",
      
      work: {
        before: {
          state: "Solid foundation, proven systems, growing influence",
          image: "Review: What's scaling? What's next level?"
        },
        after: {
          state: "Industry expert, multiple income streams, dream career",
          image: "Goal: 20k+ followers, sought-after expert, financial freedom"
        },
        resources: [
          "Strong income base",
          "10k+ engaged audience",
          "Proven content & email systems",
          "Industry reputation",
          "Passive income flowing"
        ],
        activities: [
          "Launch signature service/product",
          "Teach others your methods",
          "Get featured in major publications",
          "Speak at events/webinars",
          "Build team/automate processes"
        ],
        outputs: [
          "20k+ total followers",
          "5-figure months consistently",
          "Speaking engagements booked",
          "Courses/products launched",
          "Recognized industry expert"
        ],
        weeklyActions: [
          "High-leverage activities only",
          "Delegate or automate rest",
          "Strategic partnerships",
          "Build assets, not just income",
          "Plan 2027 domination"
        ],
        outcomes: {
          short: "Authority status cemented, opportunities flooding",
          medium: "Financial goals exceeded, legacy building",
          long: "Career mastery, teaching others, generational wealth started"
        }
      },

      personal: {
        before: {
          state: "52-55kg achieved, routines automatic, confidence high",
          image: "Review: Maintain or push further? New challenges?"
        },
        after: {
          state: "GOAL BODY maintained, swimming like a fish, boss lady REALIZED",
          image: "Goal: 50-52kg maintained, swimmer, driver, LIVING DREAM LIFE"
        },
        resources: [
          "Target weight achieved & maintaining",
          "Swim skills acquired",
          "Self-care non-negotiable",
          "Savings for driving lessons",
          "Unstoppable momentum"
        ],
        activities: [
          "Maintain weight with ease",
          "Complete driving lessons",
          "Advanced swimming techniques",
          "Level up wardrobe (new body!)",
          "Inspire others with transformation"
        ],
        outputs: [
          "Weight maintained at 50-55kg",
          "Driver's license obtained",
          "Swimming confidently",
          "Before/after photos shared",
          "Inspiring others' journeys"
        ],
        weeklyActions: [
          "Maintenance mode workouts",
          "Driving practice weekly",
          "Swimming regularly",
          "Document transformation",
          "Enjoy the new lifestyle"
        ],
        outcomes: {
          short: "Maintenance effortless, new skills gained",
          medium: "Full transformation complete, new identity",
          long: "Boss lady lifestyle = permanent, inspiring thousands"
        }
      },

      spiritual: {
        before: {
          state: "6+ books read, prayer life strong, wisdom evident",
          image: "Review: How to deepen? Who to serve?"
        },
        after: {
          state: "Spiritual maturity, teaching others, unshakeable faith foundation",
          image: "Goal: 10+ books, leading others, faith = life compass"
        },
        resources: [
          "Deep spiritual foundation",
          "Library of wisdom built",
          "Community of believers",
          "Platform to influence",
          "Life testimony powerful"
        ],
        activities: [
          "Read 4 more books (10 total)",
          "Lead Bible study/prayer group",
          "Share testimony publicly",
          "Mentor 2-3 people deeply",
          "Create spiritual content"
        ],
        outputs: [
          "10+ books completed in 2026",
          "Prayer life rich & mature",
          "Others growing through your influence",
          "Spiritual content impacting hundreds",
          "Testimony changing lives"
        ],
        weeklyActions: [
          "Advanced spiritual practices",
          "Teaching/mentoring time",
          "Share insights on social media",
          "Live out faith publicly",
          "Prepare for 2027 spiritual goals"
        ],
        outcomes: {
          short: "Spiritual authority recognized, others following",
          medium: "Leading transformation in others' lives",
          long: "Legacy of faith, generational impact, kingdom influence"
        }
      },

      impact: "LEGACY: Financial freedom, dream body & lifestyle, spiritual leader - THE BOSS LADY who transformed her entire life and now transforms others! 👑🌟💎"
    }
  };

  const currentPhase = phases[selectedPhase];

  const ReflectionSection = () => (
    <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border-2 border-yellow-200 mt-8">
      <h3 className="text-xl font-bold text-orange-800 mb-4 flex items-center gap-2">
        <TrendingUp className="text-orange-600" size={24} />
        End of {currentPhase.name} - QUARTERLY REVIEW
      </h3>
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-lg">
          <p className="font-bold text-green-700 mb-2">✅ WHAT WORKED?</p>
          <p className="text-sm text-slate-600">What brought opportunities? What felt natural? What gave results?</p>
          <textarea 
            className="w-full mt-3 p-2 border rounded text-sm"
            rows="4"
            placeholder="Write your wins here..."
          />
        </div>
        <div className="bg-white p-4 rounded-lg">
          <p className="font-bold text-red-700 mb-2">⚠️ WHAT DRAINED ME?</p>
          <p className="text-sm text-slate-600">What felt like struggle? What gave no results? What to drop?</p>
          <textarea 
            className="w-full mt-3 p-2 border rounded text-sm"
            rows="4"
            placeholder="Write what to eliminate..."
          />
        </div>
        <div className="bg-white p-4 rounded-lg">
          <p className="font-bold text-blue-700 mb-2">💰 WHAT PAID ME?</p>
          <p className="text-sm text-slate-600">What brought money, followers, opportunities, growth?</p>
          <textarea 
            className="w-full mt-3 p-2 border rounded text-sm"
            rows="4"
            placeholder="Write what to double down on..."
          />
        </div>
      </div>
      <div className="bg-purple-100 p-4 rounded-lg mt-4">
        <p className="font-bold text-purple-800 mb-2">🎯 NEXT PHASE STRATEGY:</p>
        <p className="text-sm text-slate-700">Based on the above, what will you do MORE of? What will you STOP? What will you START?</p>
        <textarea 
          className="w-full mt-3 p-2 border rounded text-sm"
          rows="3"
          placeholder="Your strategic decisions for next phase..."
        />
      </div>
    </div>
  );

  const PillarCard = ({ title, icon: Icon, data, pillarKey }) => (
    <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-slate-800">
      <div className="flex items-center gap-3 mb-6">
        <Icon className="text-slate-800" size={28} />
        <h2 className="text-2xl font-bold text-slate-800">{title}</h2>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="border-2 border-red-300 rounded-lg p-3 bg-red-50">
          <p className="font-bold text-red-700 text-sm mb-2">📸 BEFORE</p>
          <div className="bg-slate-100 h-24 rounded flex items-center justify-center mb-2">
            <span className="text-xs text-slate-400">[Your image]</span>
          </div>
          <p className="text-xs text-slate-700">{data.before.state}</p>
          <p className="text-xs text-slate-500 italic mt-1">{data.before.image}</p>
        </div>
        <div className="border-2 border-green-300 rounded-lg p-3 bg-green-50">
          <p className="font-bold text-green-700 text-sm mb-2">🎯 AFTER</p>
          <div className="bg-slate-100 h-24 rounded flex items-center justify-center mb-2">
            <span className="text-xs text-slate-400">[Your image]</span>
          </div>
          <p className="text-xs text-slate-700">{data.after.state}</p>
          <p className="text-xs text-slate-500 italic mt-1">{data.after.image}</p>
        </div>
      </div>

      <div className="mb-4 border-l-4 border-blue-500 pl-3">
        <p className="font-bold text-blue-700 text-sm mb-2">💼 RESOURCES</p>
        <div className="space-y-1">
          {data.resources.map((item, i) => (
            <p key={i} className="text-xs text-slate-600">• {item}</p>
          ))}
        </div>
      </div>

      <div className="mb-4 border-l-4 border-orange-500 pl-3">
        <p className="font-bold text-orange-700 text-sm mb-2">⚡ ACTIVITIES</p>
        <div className="space-y-1">
          {data.activities.map((item, i) => (
            <p key={i} className="text-xs text-slate-600">→ {item}</p>
          ))}
        </div>
      </div>

      {data.weeklyActions && (
        <div className="mb-4 bg-yellow-50 border-2 border-yellow-300 rounded-lg p-3">
          <p className="font-bold text-yellow-800 text-sm mb-2 flex items-center gap-2">
            <CheckCircle size={16} />
            WEEKLY NON-NEGOTIABLES
          </p>
          <div className="space-y-2">
            {data.weeklyActions.map((item, i) => {
              const key = `${selectedPhase}-${pillarKey}-${i}`;
              return (
                <label key={i} className="flex items-start gap-2 cursor-pointer text-xs hover:bg-yellow-100 p-1 rounded">
                  <input 
                    type="checkbox"
                    checked={checkedItems[key] || false}
                    onChange={() => toggleCheck(pillarKey, i)}
                    className="mt-0.5 cursor-pointer"
                  />
                  <span className={checkedItems[key] ? 'line-through text-slate-400' : 'text-slate-700'}>
                    {item}
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      )}

      <div className="mb-4 border-l-4 border-green-500 pl-3">
        <p className="font-bold text-green-700 text-sm mb-2">✦ OUTPUTS</p>
        <div className="space-y-1">
          {data.outputs.map((item, i) => (
            <p key={i} className="text-xs text-slate-600">✓ {item}</p>
          ))}
        </div>
      </div>

      <div className="border-l-4 border-purple-500 pl-3">
        <p className="font-bold text-purple-700 text-sm mb-2">📈 OUTCOMES</p>
        <div className="space-y-2">
          <div className="bg-purple-50 p-2 rounded">
            <p className="font-semibold text-purple-800 text-xs">Short-term:</p>
            <p className="text-xs text-slate-600">{data.outcomes.short}</p>
          </div>
          <div className="bg-purple-50 p-2 rounded">
            <p className="font-semibold text-purple-800 text-xs">Medium-term:</p>
            <p className="text-xs text-slate-600">{data.outcomes.medium}</p>
          </div>
          <div className="bg-purple-50 p-2 rounded">
            <p className="font-semibold text-purple-800 text-xs">Long-term:</p>
            <p className="text-xs text-slate-600">{data.outcomes.long}</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-6">
          <h1 className="text-5xl font-bold text-white mb-2">2026: THE YEAR I BECOME A BOSS LADY 👑</h1>
          <p className="text-purple-200 text-lg">Work Life • Personal Life • Spiritual Life</p>
          <p className="text-purple-300 text-sm mt-1">Logic Model × Vision Board × 12-Week Year Method</p>
        </div>

        <div className="flex gap-3 mb-6 justify-center flex-wrap">
          {Object.entries(phases).map(([key, phase]) => (
            <button
              key={key}
              onClick={() => setSelectedPhase(key)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                selectedPhase === key
                  ? `bg-gradient-to-r ${phase.color} text-white shadow-2xl scale-105`
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {phase.name}
              <div className="text-xs font-normal opacity-90">{phase.period}</div>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <PillarCard 
            title="💼 WORK & CAREER" 
            icon={Briefcase} 
            data={currentPhase.work}
            pillarKey="work"
          />
          <PillarCard 
            title="💪 PERSONAL LIFE" 
            icon={Heart} 
            data={currentPhase.personal}
            pillarKey="personal"
          />
          <PillarCard 
            title="✨ SPIRITUAL GROWTH" 
            icon={Sparkles} 
            data={currentPhase.spiritual}
            pillarKey="spiritual"
          />
        </div>

        <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-xl shadow-2xl p-8 text-center mb-6">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Award className="text-white" size={32} />
            <h2 className="text-3xl font-bold text-white">ULTIMATE IMPACT</h2>
            <Award className="text-white" size={32} />
          </div>
          <p className="text-white text-xl font-semibold leading-relaxed">
            {currentPhase.impact}
          </p>
        </div>

        <ReflectionSection />

        <div className="mt-8 text-center">
          <p className="text-purple-200 text-sm">
            ⚡ This is YOUR year to transform EVERYTHING ⚡
          </p>
          <p className="text-purple-300 text-xs mt-2">
            Track weekly, review quarterly, adjust constantly, DOMINATE 2026! 🔥
          </p>
        </div>
      </div>
    </div>
  );
};

export default VisionBoard2026;
