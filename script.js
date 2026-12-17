/**
 * JALAUN TAEKWONDO ASSOCIATION - ORAI, DISTRICT JALAUN (U.P.)
 * General Secretary: Sudheer Yagik
 * Interactive Core Script
 * Features:
 * - Web Audio API Synthesizer (Zero-dependency martial arts sound FX)
 * - Belt Progression Roadmap (English terminology & Kup/Dan advancement)
 * - Dojo Strike Lab (Kinetic Force & Speed Analyzer)
 * - District Timetable & Schedule (Orai Central Dojang & Stadium batches)
 * - Calorie Burn & Fitness Calculator
 * - Membership Fees in Indian Rupees (₹)
 * - Admissions & Trial Class Registration Modal
 */

document.addEventListener('DOMContentLoaded', () => {
  initAudioSynthesizer();
  initNavigation();
  initBeltRoadmap();
  initStrikeLab();
  initTimetable();
  initFitnessCalculator();
  initPricingToggle();
  initFaqAccordion();
  initBookingModal();
});

/* ==========================================================================
   1. WEB AUDIO API SYNTHESIZER (ZERO-DEPENDENCY SOUND FX)
   ========================================================================== */
let audioCtx = null;
let soundEnabled = true;

function initAudioSynthesizer() {
  const toggleBtn = document.getElementById('soundToggleBtn');
  if (!toggleBtn) return;

  function ensureAudioContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  toggleBtn.addEventListener('click', () => {
    ensureAudioContext();
    soundEnabled = !soundEnabled;
    toggleBtn.classList.toggle('active', soundEnabled);
    const icon = toggleBtn.querySelector('span') || toggleBtn;
    icon.textContent = soundEnabled ? '🔊' : '🔇';
    toggleBtn.setAttribute('title', soundEnabled ? 'Martial Arts Sound FX Enabled' : 'Sound Effects Muted');
    if (soundEnabled) playChimeSound();
  });
}

function playImpactSound() {
  if (!soundEnabled || !audioCtx) return;
  try {
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    const now = audioCtx.currentTime;

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(35, now + 0.25);

    gainNode.gain.setValueAtTime(1, now);
    gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.28);

    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + 0.3);
  } catch (e) {
    console.warn('Audio play error', e);
  }
}

function playSwooshSound() {
  if (!soundEnabled || !audioCtx) return;
  try {
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    const now = audioCtx.currentTime;

    osc.type = 'sine';
    osc.frequency.setValueAtTime(450, now);
    osc.frequency.exponentialRampToValueAtTime(150, now + 0.15);

    gainNode.gain.setValueAtTime(0.3, now);
    gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.16);

    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + 0.18);
  } catch (e) {}
}

function playChimeSound() {
  if (!soundEnabled || !audioCtx) return;
  try {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const now = audioCtx.currentTime;

    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, now); // D5
    osc.frequency.setValueAtTime(880, now + 0.08); // A5

    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + 0.45);
  } catch (e) {}
}

/* ==========================================================================
   2. NAVIGATION & SMOOTH SCROLLING
   ========================================================================== */
function initNavigation() {
  const header = document.querySelector('.site-header');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  const allNavLinks = document.querySelectorAll('.nav-link');

  // Sticky header background
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const isOpen = navLinks.classList.contains('open');
      mobileToggle.innerHTML = isOpen ? '&times;' : '&#9776;';
    });

    // Close menu on link click
    allNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        if (mobileToggle) mobileToggle.innerHTML = '&#9776;';
      });
    });
  }

  // Active section indicator on scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const targetNav = document.querySelector(`.nav-link[href*="${sectionId}"]`);

      if (targetNav) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          targetNav.classList.add('active');
        } else {
          targetNav.classList.remove('active');
        }
      }
    });
  });
}

/* ==========================================================================
   3. BELT PROGRESSION ROADMAP (IN ENGLISH)
   ========================================================================== */
const BELT_DATA = {
  white: {
    name: 'White Belt (10th Kup)',
    subTitle: 'Beginning Rank • Purity & Foundation',
    colorCode: '#f8fafc',
    philosophy: 'Represents innocence and a clean slate, as a beginner who has no previous knowledge of Taekwondo.',
    poomsae: 'Basic Fundamentals (Kibon Dongjak) & Stances',
    kicks: 'Front Snap Kick (Ap Chagi), Leg Rising Stretch',
    sparring: 'One-Step Controlled Sparring Basics',
    minTime: '2 - 3 Months Training',
    boardBreaking: 'Foam Practice Target Mats'
  },
  yellow: {
    name: 'Yellow Belt (8th - 7th Kup)',
    subTitle: 'The Sprout • Grounding & Stances',
    colorCode: '#eab308',
    philosophy: 'Represents the fertile earth, where a plant sprouts and takes deep roots as the foundation of skill is built.',
    poomsae: 'Taegeuk 1 & 2 (Il-Jang & Ee-Jang)',
    kicks: 'Roundhouse Kick (Dollyo Chagi), Side Thrust Kick (Yop Chagi)',
    sparring: 'Semi-Contact Controlled Footwork Sparring',
    minTime: '3 - 4 Months Training',
    boardBreaking: 'Wooden Target Board (Front Snap Kick)'
  },
  green: {
    name: 'Green Belt (6th - 5th Kup)',
    subTitle: 'Growth & Vitality • Power Generation',
    colorCode: '#16a34a',
    philosophy: 'Represents the green plant reaching upward as Taekwondo techniques blossom and physical agility develops.',
    poomsae: 'Taegeuk 3 & 4 (Sam-Jang & Sa-Jang)',
    kicks: 'Back Kick (Dwi Chagi), Overhead Axe Kick (Naeryeo Chagi)',
    sparring: 'Padded Sparring with Chest Guard (Hogu) & Head Guard',
    minTime: '4 - 6 Months Training',
    boardBreaking: '1-inch Pine Wood Board (Roundhouse Break)'
  },
  blue: {
    name: 'Blue Belt (4th - 3rd Kup)',
    subTitle: 'Reaching the Sky • Athletic Maturity',
    colorCode: '#2563eb',
    philosophy: 'Represents the boundless heavens, toward which the mature tree grows as training deepens into competitive mastery.',
    poomsae: 'Taegeuk 5 & 6 (Oh-Jang & Yook-Jang)',
    kicks: 'Jumping Back Kick, Spinning Reverse Hook Kick (Dwi Huryeo Chagi)',
    sparring: 'State Tournament Rules Continuous Sparring (Kyorugi)',
    minTime: '6 Months Regular Practice',
    boardBreaking: 'Hardwood Target Board (Side Kick Penetration)'
  },
  red: {
    name: 'Red Belt (2nd - 1st Kup)',
    subTitle: 'Danger & Caution • High Competence',
    colorCode: '#dc2626',
    philosophy: 'Represents fire and danger, cautioning the athlete to exercise mental discipline, humility, and self-restraint.',
    poomsae: 'Taegeuk 7 & 8 (Chil-Jang & Pal-Jang)',
    kicks: '360 Jumping Double Roundhouse (Narae Chagi), 540 Kick basics',
    sparring: 'Full Electronic Sensor Daedo Sparring Practice',
    minTime: '6 - 9 Months Rigorous Training',
    boardBreaking: 'Double Suspended Board Break (Back Kick)'
  },
  black: {
    name: 'Black Belt (1st Dan & Above)',
    subTitle: 'Mastery & Leadership • The Journey Begins',
    colorCode: '#0f172a',
    philosophy: 'Opposite of white, signifies technical excellence, maturity, and unshakeable discipline. Here, true leadership begins.',
    poomsae: 'Koryo, Keumgang, and National Dan Syllabus',
    kicks: 'Acrobatic Freestyle Kicks, Flying Kicks, Multi-target Breaks',
    sparring: 'National Games & World Taekwondo Championship Rules',
    minTime: '3+ Years Dedicated Martial Arts Training',
    boardBreaking: 'Triple Suspended Aerial Breaking Demonstration'
  }
};

function initBeltRoadmap() {
  const nodes = document.querySelectorAll('.belt-node');
  const strapVisual = document.getElementById('beltStrapVisual');
  const nameEl = document.getElementById('beltNameDisplay');
  const subTitleEl = document.getElementById('beltKoreanDisplay');
  const quoteEl = document.getElementById('beltQuoteDisplay');
  const poomsaeEl = document.getElementById('beltPoomsaeDisplay');
  const kicksEl = document.getElementById('beltKicksDisplay');
  const sparringEl = document.getElementById('beltSparringDisplay');
  const timeEl = document.getElementById('beltTimeDisplay');
  const breakingEl = document.getElementById('beltBreakingDisplay');

  if (!nodes.length) return;

  function updateBelt(beltKey) {
    const data = BELT_DATA[beltKey];
    if (!data) return;

    if (strapVisual) {
      strapVisual.style.backgroundColor = data.colorCode;
      strapVisual.style.border = beltKey === 'white' ? '1px solid #94a3b8' : 'none';
      strapVisual.style.boxShadow = `0 10px 30px ${beltKey === 'black' ? 'rgba(0,0,0,0.8)' : data.colorCode + '44'}`;
    }

    if (nameEl) nameEl.textContent = data.name;
    if (subTitleEl) subTitleEl.textContent = data.subTitle;
    if (quoteEl) quoteEl.textContent = `“${data.philosophy}”`;
    if (poomsaeEl) poomsaeEl.textContent = data.poomsae;
    if (kicksEl) kicksEl.textContent = data.kicks;
    if (sparringEl) sparringEl.textContent = data.sparring;
    if (timeEl) timeEl.textContent = data.minTime;
    if (breakingEl) breakingEl.textContent = data.boardBreaking;

    playSwooshSound();
  }

  nodes.forEach(node => {
    node.addEventListener('click', () => {
      nodes.forEach(n => n.classList.remove('active'));
      node.classList.add('active');
      const beltKey = node.getAttribute('data-belt');
      updateBelt(beltKey);
    });
  });
}

/* ==========================================================================
   4. THE DOJO STRIKE LAB (ALL IN ENGLISH)
   ========================================================================== */
const KICK_DATA = {
  tornado: {
    name: '540 Tornado Kick',
    subText: 'Rotational Aerial Kick (Hoeori Chagi)',
    speed: 125,
    speedUnit: 'km/h',
    force: 920,
    forceUnit: 'PSI',
    difficulty: '9.8 / 10',
    target: 'Head Guard & Upper Temple',
    tip: 'Keep your core tight, swing the non-kicking knee high to generate vertical lift, and whip the hips rapidly for 360-540 degree aerial rotation.'
  },
  dwichagi: {
    name: 'Turning Back Kick (Dwi Chagi)',
    subText: 'Straight Counter Strike (Maximum Force)',
    speed: 105,
    speedUnit: 'km/h',
    force: 1350,
    forceUnit: 'PSI',
    difficulty: '7.5 / 10',
    target: 'Chest Guard (Hogu) & Solar Plexus',
    tip: 'Taekwondo’s most powerful counter kick. Pivot sharply on the supporting foot, look directly over your shoulder, and drive the heel straight like a piston.'
  },
  axe: {
    name: 'Overhead Axe Kick (Naeryeo Chagi)',
    subText: 'Downward Heel Snap (Guards Down)',
    speed: 98,
    speedUnit: 'km/h',
    force: 880,
    forceUnit: 'PSI',
    difficulty: '8.2 / 10',
    target: 'Clavicle & Face Protector',
    tip: 'Raise the leg straight past the opponent’s guard at a high angle, then snap downward powerfully using hip flexor and abdominal acceleration.'
  },
  narae: {
    name: 'Double Roundhouse (Narae Chagi)',
    subText: 'Olympic Rapid Scoring Combination',
    speed: 140,
    speedUnit: 'km/h',
    force: 780,
    forceUnit: 'PSI',
    difficulty: '8.8 / 10',
    target: 'Body to Head Instant Combo',
    tip: 'The gold standard of Olympic electronic scoring. The first low tap distracts the guard while the immediate high follow-up roundhouse scores points.'
  },
  huryeo: {
    name: 'Spinning Reverse Hook Kick',
    subText: 'High Speed Knockout Heel Strike',
    speed: 118,
    speedUnit: 'km/h',
    force: 1100,
    forceUnit: 'PSI',
    difficulty: '9.1 / 10',
    target: 'Side Helmet / Temple',
    tip: 'Turn your head first to spot the target before unleashing the heel. Follow through with a sharp, whipping hook motion across the striking plane.'
  }
};

function initStrikeLab() {
  const kickBtns = document.querySelectorAll('.kick-item-btn');
  const nameEl = document.getElementById('kickHeroName');
  const subTextEl = document.getElementById('kickKoreanSubtitle');
  const speedValEl = document.getElementById('kickSpeedVal');
  const speedBarEl = document.getElementById('kickSpeedBar');
  const forceValEl = document.getElementById('kickForceVal');
  const forceBarEl = document.getElementById('kickForceBar');
  const diffValEl = document.getElementById('kickDiffVal');
  const diffBarEl = document.getElementById('kickDiffBar');
  const tipEl = document.getElementById('kickTipText');
  const testImpactBtn = document.getElementById('testImpactBtn');
  const impactSparkBox = document.getElementById('impactSparkBox');

  let currentKickKey = 'tornado';

  function updateKickView(key) {
    const data = KICK_DATA[key];
    if (!data) return;
    currentKickKey = key;

    if (nameEl) nameEl.textContent = data.name;
    if (subTextEl) subTextEl.textContent = data.subText;
    if (speedValEl) speedValEl.textContent = data.speed;
    if (forceValEl) forceValEl.textContent = data.force;
    if (diffValEl) diffValEl.textContent = data.difficulty.split(' ')[0];
    if (tipEl) tipEl.textContent = data.tip;

    // Animate gauges
    if (speedBarEl) speedBarEl.style.width = `${Math.min(100, (data.speed / 160) * 100)}%`;
    if (forceBarEl) forceBarEl.style.width = `${Math.min(100, (data.force / 1500) * 100)}%`;
    if (diffBarEl) diffBarEl.style.width = `${parseFloat(data.difficulty) * 10}%`;

    playSwooshSound();
  }

  kickBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      kickBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const key = btn.getAttribute('data-kick');
      updateKickView(key);
    });
  });

  // Test Impact Button interaction
  if (testImpactBtn && impactSparkBox) {
    testImpactBtn.addEventListener('click', () => {
      const data = KICK_DATA[currentKickKey];
      playImpactSound();

      // Screen impact feedback
      impactSparkBox.innerHTML = `<span class="hit-spark-fx">💥 IMPACT! ${data.force} PSI</span>`;
      testImpactBtn.style.transform = 'scale(0.95)';
      
      setTimeout(() => {
        testImpactBtn.style.transform = '';
      }, 150);

      setTimeout(() => {
        impactSparkBox.innerHTML = `<span class="hit-spark-fx" style="background: rgba(56, 189, 248, 0.15); border-color: var(--cheong-bright); color: var(--cheong-bright);">TARGET: ${data.target}</span>`;
      }, 1800);
    });
  }
}

/* ==========================================================================
   5. TIMETABLE & SCHEDULE (ORAI CENTRAL DOJO & DISTRICT STADIUM BATCHES)
   ========================================================================== */
const SCHEDULE_DATA = {
  mon: [
    { time: '06:00 AM - 07:30 AM', title: 'Morning State Championship Squad', coach: 'Sudheer Yagik (Gen. Secretary)', venue: 'District Sports Stadium, Orai', level: 'Junior / Senior Athletes' },
    { time: '04:30 PM - 05:30 PM', title: 'Sub-Junior & Kids Foundation Batch', coach: 'Coach Rahul Sharma', venue: 'Central Dojang, Orai', level: 'Beginners (Ages 5-11)' },
    { time: '05:30 PM - 06:45 PM', title: 'Olympic Sparring & Footwork Drills', coach: 'Sudheer Yagik', venue: 'Central Dojang, Orai', level: 'Color Belts & Cadets' },
    { time: '06:45 PM - 07:45 PM', title: 'Girls & Women Self-Defense Batch', coach: 'Senior Female Instructor', venue: 'Central Dojang, Orai', level: 'All Women & Students' }
  ],
  tue: [
    { time: '06:00 AM - 07:30 AM', title: 'Speed, Agility & Stamina Conditioning', coach: 'Coach Amit Verma', venue: 'Stadium Track, Orai', level: 'Open to All Athletes' },
    { time: '04:30 PM - 05:30 PM', title: 'Sub-Junior Stances & Kicking Drills', coach: 'Coach Rahul Sharma', venue: 'Central Dojang, Orai', level: 'White to Green Belts' },
    { time: '05:30 PM - 06:45 PM', title: 'Traditional Taegeuk Poomsae Forms', coach: 'Sudheer Yagik', venue: 'Central Dojang, Orai', level: 'All Graded Students' },
    { time: '06:45 PM - 08:00 PM', title: 'Competition Electronic Gear Practice', coach: 'Sudheer Yagik', venue: 'Central Dojang, Orai', level: 'State Selection Team' }
  ],
  wed: [
    { time: '06:00 AM - 07:30 AM', title: 'Morning National Games Preparation', coach: 'Sudheer Yagik', venue: 'District Sports Stadium, Orai', level: 'Elite District Squad' },
    { time: '04:30 PM - 05:30 PM', title: 'Kids Discipline & Reaction Drills', coach: 'Coach Rahul Sharma', venue: 'Central Dojang, Orai', level: 'Ages 5 to 12' },
    { time: '05:30 PM - 06:45 PM', title: 'Counter Kicking & Ring Strategy', coach: 'Sudheer Yagik', venue: 'Central Dojang, Orai', level: 'Cadet & Junior Fighters' },
    { time: '06:45 PM - 07:45 PM', title: 'Women Self-Defense (Mission Shakti)', coach: 'Senior Female Instructor', venue: 'Central Dojang, Orai', level: 'Open to All Girls & Women' }
  ],
  thu: [
    { time: '06:00 AM - 07:30 AM', title: 'Plyometrics, Core & Balance Training', coach: 'Coach Amit Verma', venue: 'Stadium Ground, Orai', level: 'Competitive Athletes' },
    { time: '04:30 PM - 05:30 PM', title: 'Sub-Junior Sparring & Footwork', coach: 'Coach Rahul Sharma', venue: 'Central Dojang, Orai', level: 'Yellow & Green Belts' },
    { time: '05:30 PM - 06:45 PM', title: 'Poomsae Precision & Synchronized Forms', coach: 'Sudheer Yagik', venue: 'Central Dojang, Orai', level: 'Intermediate to Black Belt' },
    { time: '06:45 PM - 08:00 PM', title: 'Continuous Match Rounds (Kyorugi)', coach: 'Sudheer Yagik', venue: 'Central Dojang, Orai', level: 'District Sparring Pool' }
  ],
  fri: [
    { time: '06:00 AM - 07:30 AM', title: 'Morning High-Intensity Sparring', coach: 'Sudheer Yagik', venue: 'District Sports Stadium, Orai', level: 'Tournament Fighters' },
    { time: '04:30 PM - 05:30 PM', title: 'Kids Fun Agility & Confidence Games', coach: 'Coach Rahul Sharma', venue: 'Central Dojang, Orai', level: 'Beginners' },
    { time: '05:30 PM - 07:00 PM', title: 'Target Pad & Board Breaking Practice', coach: 'Sudheer Yagik', venue: 'Central Dojang, Orai', level: 'All Belt Levels' },
    { time: '07:00 PM - 08:00 PM', title: 'Self-Defense Practical Street Safety', coach: 'Senior Instructor', venue: 'Central Dojang, Orai', level: 'Youth & Adults' }
  ],
  sat: [
    { time: '06:30 AM - 08:30 AM', title: 'All-Jalaun District Combined Weekend Mat', coach: 'Sudheer Yagik (Head Master)', venue: 'District Sports Stadium, Orai', level: 'Open District Mat' },
    { time: '04:30 PM - 06:00 PM', title: 'Promotion Belt Testing Prep & Review', coach: 'Sudheer Yagik & Examiners', venue: 'Central Dojang, Orai', level: 'Eligible Candidates' },
    { time: '06:00 PM - 07:30 PM', title: 'Inter-School Sparring League (Orai)', coach: 'Association Coaches', venue: 'Central Dojang, Orai', level: 'School Athletes' }
  ]
};

function initTimetable() {
  const dayTabs = document.querySelectorAll('.day-tab-btn');
  const tableContainer = document.getElementById('scheduleTableContent');

  if (!dayTabs.length || !tableContainer) return;

  function renderDay(dayKey) {
    const classes = SCHEDULE_DATA[dayKey] || [];
    tableContainer.innerHTML = classes.map(item => `
      <div class="class-row">
        <div class="class-time">${item.time}</div>
        <div class="class-title-block">
          <h4>${item.title}</h4>
          <p><span class="badge" style="color: var(--gold-accent);">LEVEL:</span> ${item.level} • <span style="color: var(--text-muted);">${item.venue}</span></p>
        </div>
        <div class="class-coach-badge">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
          <span>${item.coach}</span>
        </div>
        <div>
          <button class="btn btn-outline btn-sm reserve-class-btn" data-class="${item.title}" data-time="${item.time}">Join Batch</button>
        </div>
      </div>
    `).join('');

    // Attach click listener to newly rendered reserve buttons
    tableContainer.querySelectorAll('.reserve-class-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const classTitle = btn.getAttribute('data-class');
        openBookingModalWithClass(classTitle);
      });
    });
  }

  dayTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      dayTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const dayKey = tab.getAttribute('data-day');
      renderDay(dayKey);
      playSwooshSound();
    });
  });

  // Default day
  renderDay('mon');
}

/* ==========================================================================
   6. TAEKWONDO FITNESS & CALORIE BURN CALCULATOR
   ========================================================================== */
function initFitnessCalculator() {
  const weightInput = document.getElementById('calcWeight');
  const intensitySelect = document.getElementById('calcIntensity');
  const durationSelect = document.getElementById('calcDuration');
  const resultNum = document.getElementById('calcResultVal');
  const heartRateZone = document.getElementById('calcHeartRateZone');

  if (!weightInput || !intensitySelect || !durationSelect || !resultNum) return;

  function calculate() {
    const weight = parseFloat(weightInput.value) || 60; // kg default for youth/adults
    const met = parseFloat(intensitySelect.value) || 10.0;
    const minutes = parseFloat(durationSelect.value) || 60;

    // Formula: Calories = (MET * 3.5 * weightInKg / 200) * minutes
    const calories = Math.round(((met * 3.5 * weight) / 200) * minutes);
    resultNum.textContent = calories;

    if (heartRateZone) {
      if (met >= 11.5) {
        heartRateZone.textContent = 'Peak Competition Intensity (85-95% Max Heart Rate)';
        heartRateZone.style.color = 'var(--hong-red)';
      } else if (met >= 9.0) {
        heartRateZone.textContent = 'Speed Endurance & Kicking Agility (75-85% Max Heart Rate)';
        heartRateZone.style.color = 'var(--cheong-bright)';
      } else {
        heartRateZone.textContent = 'Form Accuracy, Flexibility & Stamina (65-75% Max Heart Rate)';
        heartRateZone.style.color = 'var(--gold-accent)';
      }
    }
  }

  weightInput.addEventListener('input', calculate);
  intensitySelect.addEventListener('change', calculate);
  durationSelect.addEventListener('change', calculate);

  calculate();
}

/* ==========================================================================
   7. MEMBERSHIP FEES SWITCHER (INDIAN RUPEES ₹)
   ========================================================================== */
function initPricingToggle() {
  const billingCheckbox = document.getElementById('billingPeriodToggle');
  const starterPrice = document.getElementById('starterPrice');
  const athletePrice = document.getElementById('athletePrice');
  const dynastyPrice = document.getElementById('dynastyPrice');

  if (!billingCheckbox) return;

  billingCheckbox.addEventListener('change', () => {
    const isAnnual = billingCheckbox.checked;
    // Monthly vs Annual discounted rates in INR (₹)
    if (starterPrice) starterPrice.textContent = isAnnual ? '400' : '500';
    if (athletePrice) athletePrice.textContent = isAnnual ? '650' : '800';
    if (dynastyPrice) dynastyPrice.textContent = isAnnual ? '1200' : '1500';
    playSwooshSound();
  });
}

/* ==========================================================================
   8. FAQ ACCORDION
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question-btn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(i => i.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
        playSwooshSound();
      }
    });
  });
}

/* ==========================================================================
   9. BOOKING MODAL & REGISTRATION
   ========================================================================== */
function openBookingModalWithClass(classTitle) {
  const modal = document.getElementById('bookingModal');
  const programSelect = document.getElementById('modalProgramSelect');
  if (modal) {
    modal.classList.add('open');
    if (programSelect && classTitle) {
      const options = Array.from(programSelect.options);
      const match = options.find(opt => opt.text.toLowerCase().includes(classTitle.toLowerCase()));
      if (match) {
        programSelect.value = match.value;
      }
    }
  }
}

function initBookingModal() {
  const modal = document.getElementById('bookingModal');
  const openBtns = document.querySelectorAll('.open-booking-modal');
  const closeBtn = document.getElementById('modalCloseBtn');
  const bookingForm = document.getElementById('trialBookingForm');
  const formSuccess = document.getElementById('modalFormSuccess');

  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (modal) modal.classList.add('open');
      playChimeSound();
    });
  });

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('open');
    });
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('open');
      }
    });
  }

  // Form submission
  if (bookingForm && formSuccess) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('modalStudentName');
      const studentName = nameInput ? nameInput.value : 'Athlete';
      
      playImpactSound();
      bookingForm.style.display = 'none';
      formSuccess.style.display = 'block';
      
      const successMsg = formSuccess.querySelector('.success-name');
      if (successMsg) successMsg.textContent = studentName;
    });
  }
}
