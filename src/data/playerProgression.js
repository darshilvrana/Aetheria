export const CANONICAL_PLAYER_RANKS = [
  {
    index: 0,
    name: 'Recruit',
    category: 'Frontline Command',
    authorityClass: 'Military Command',
    grantsPoliticalSovereignty: false,
    isSupernaturalDesignation: false,
    correspondingPowerTier: 'Ordinary–Trained Mortal (Lv 0–20)',
    xpThreshold: 0,
    badgeColor: '#94A3B8',
    badgeGradient: 'from-slate-600 to-slate-800',
    title: 'Initiate of the Vanguard',
    commandAuthority: 'Single combat scout; obeys squad orders.',
    loreConstraintNote: 'Frontline military commission only; holds zero civil governance or political sovereignty.',
    tacticalPerks: ['Basic Runic Rifle Handling', 'Emergency Flare Deployment', 'Standard Iron Guard Uniform'],
    loreDescription: 'Every soldier entering the continental war begins here, untested in rune-fire and unproven in blood.'
  },
  {
    index: 1,
    name: 'Lieutenant',
    category: 'Frontline Command',
    authorityClass: 'Military Command',
    grantsPoliticalSovereignty: false,
    isSupernaturalDesignation: false,
    correspondingPowerTier: 'Trained Mortal (Lv 2–20)',
    xpThreshold: 1500,
    badgeColor: '#38BDF8',
    badgeGradient: 'from-sky-600 to-sky-900',
    title: 'Squad Overseer',
    commandAuthority: 'Commands a 12-man shock troop detachment.',
    loreConstraintNote: 'Junior military officer rank; carries zero noble title or territorial sovereignty.',
    tacticalPerks: ['Trench Rally Cry', 'Minor Barrier Overcharge', 'Direct Artillery Radio Link'],
    loreDescription: 'Trusted to lead tactical sorties into contested border outposts and maintain trench discipline under fire.'
  },
  {
    index: 2,
    name: 'Captain',
    category: 'Frontline Command',
    authorityClass: 'Military Command',
    grantsPoliticalSovereignty: false,
    isSupernaturalDesignation: false,
    correspondingPowerTier: 'Elite Mortal (Lv 21–40)',
    xpThreshold: 5000,
    badgeColor: '#00FF9D',
    badgeGradient: 'from-emerald-600 to-emerald-900',
    title: 'Company Commander',
    commandAuthority: 'Commands a full company of 150 armored combatants.',
    loreConstraintNote: 'Tactical military office; subordinate to provincial governors and sovereign monarchs.',
    tacticalPerks: ['Company Shield Formation', 'Aero-Drop Smoke Request', 'Ignis-Round Requisition'],
    loreDescription: 'The frontline backbone of any continental army, captains hold key strongpoints against overwhelming siege machinery.'
  },
  {
    index: 3,
    name: 'General',
    category: 'Frontline Command',
    authorityClass: 'Military Command',
    grantsPoliticalSovereignty: false,
    isSupernaturalDesignation: false,
    correspondingPowerTier: 'Master–Sovereign Mortal (Lv 41–79)',
    xpThreshold: 15000,
    badgeColor: '#F59E0B',
    badgeGradient: 'from-amber-600 to-amber-900',
    title: 'Brigade Warlord',
    commandAuthority: 'Directs multi-regiment armies and heavy siege artillery columns.',
    loreConstraintNote: 'Senior military commission; commands field armies without holding autonomous diplomatic sovereignty.',
    tacticalPerks: ['Continental Strike Authorization', 'Heavy Steam Crawler Summon', 'Fortress Siege Battery Control'],
    loreDescription: 'Generals direct campaigns that determine the fate of entire provinces, coordinating mechanized infantry and air wings.'
  },
  {
    index: 4,
    name: 'Marshal',
    category: 'Frontline Command',
    authorityClass: 'Military Command',
    grantsPoliticalSovereignty: false,
    isSupernaturalDesignation: false,
    correspondingPowerTier: 'Upper Sovereign+ (Lv 75–99)',
    xpThreshold: 35000,
    badgeColor: '#EF4444',
    badgeGradient: 'from-red-600 to-rose-950',
    title: 'Supreme Field Marshal',
    commandAuthority: 'Commands all military theaters across an entire continental front.',
    loreConstraintNote: 'Highest operational theater command inside armed forces; distinct from crown succession.',
    tacticalPerks: ['Theater-Wide Mobilization', 'Dreadnought Bombardment Protocol', 'Elite Rune-Guard Cohort'],
    loreDescription: 'Bearer of the golden field baton; their tactical decisions echo across international war councils.'
  },
  {
    index: 5,
    name: 'Commander-in-Chief',
    category: 'Frontline Command',
    authorityClass: 'Military Command',
    grantsPoliticalSovereignty: false,
    isSupernaturalDesignation: false,
    correspondingPowerTier: 'High Sovereign / Apex Guard (Lv 80–100)',
    xpThreshold: 80000,
    badgeColor: '#C084FC',
    badgeGradient: 'from-purple-600 to-indigo-950',
    title: 'Apex Military Authority',
    commandAuthority: 'Absolute operational control of all combined armed branches of a realm.',
    loreConstraintNote: 'Supreme military post; unless holding a separate Charter, remains constitutionally subordinate to King/Consul/Emperor.',
    tacticalPerks: ['National Emergency War Decrees', 'Titan-Class Siege Engine Release', 'Joint Naval-Skyfleet Overhaul'],
    loreDescription: 'The absolute pinnacle of martial office before entering the geopolitical sovereignty tier.'
  },
  {
    index: 6,
    name: 'Warlord',
    category: 'Regional Sovereign',
    authorityClass: 'Regional / Frontier Political Office',
    grantsPoliticalSovereignty: true,
    isSupernaturalDesignation: false,
    correspondingPowerTier: 'Sovereign-Class+ (Lv 65+ Charter Minimum)',
    xpThreshold: 180000,
    badgeColor: '#FB923C',
    badgeGradient: 'from-orange-600 to-stone-900',
    title: 'Domain Conqueror',
    commandAuthority: 'Rules conquered frontier marchlands through unquestioned personal strength.',
    loreConstraintNote: 'Transition from military hierarchy into de facto territorial sovereignty over contested border marches.',
    tacticalPerks: ['Martial Levy Taxation', 'Frontier Citadel Construction', 'Private Mercenary Syndicate'],
    loreDescription: 'Sovereign rulers of contested border territories who enforce their will beyond civil law.'
  },
  {
    index: 7,
    name: 'Governor',
    category: 'Regional Sovereign',
    authorityClass: 'Civil & Political Administration',
    grantsPoliticalSovereignty: true,
    isSupernaturalDesignation: false,
    correspondingPowerTier: 'Sovereign-Class (Lv 65–79)',
    xpThreshold: 380000,
    badgeColor: '#10B981',
    badgeGradient: 'from-teal-600 to-cyan-950',
    title: 'Provincial Viceroy',
    commandAuthority: 'Administers civil, economic, and defensive infrastructures of a major province.',
    loreConstraintNote: 'Governs civilian law, taxation, and trade charters under royal/imperial commission.',
    tacticalPerks: ['Provincial Resource Reallocation', 'Trade Route Monopoly', 'Civil Defense Militia Enactment'],
    loreDescription: 'Balancing economic prosperity and territorial defense across millions of civilian lives.'
  },
  {
    index: 8,
    name: 'Duke',
    category: 'Regional Sovereign',
    authorityClass: 'Hereditary Nobility & Political Office',
    grantsPoliticalSovereignty: true,
    isSupernaturalDesignation: false,
    correspondingPowerTier: 'Sovereign–Upper Sovereign (Lv 70–95)',
    xpThreshold: 750000,
    badgeColor: '#818CF8',
    badgeGradient: 'from-indigo-600 to-slate-900',
    title: 'High Peer of the Realm',
    commandAuthority: 'Hereditary sovereign of vast duchies, castles, and vassal lords.',
    loreConstraintNote: 'Requires recognized bloodline charter or peerage elevation within a kingdom.',
    tacticalPerks: ['Feudal Banner Levies', 'Ancestral Runic Relic Vault', 'Diplomatic Immunity Pact'],
    loreDescription: 'High nobility whose familial wealth and ancestral legions can defy imperial decrees.'
  },
  {
    index: 9,
    name: 'Archon',
    category: 'Regional Sovereign',
    authorityClass: 'Arcano-Political Sovereignty',
    grantsPoliticalSovereignty: true,
    isSupernaturalDesignation: false,
    correspondingPowerTier: 'Upper Sovereign–Legendary Mortal (Lv 80–99)',
    xpThreshold: 1500000,
    badgeColor: '#E879F9',
    badgeGradient: 'from-fuchsia-600 to-purple-950',
    title: 'Supreme Magister-Lord',
    commandAuthority: 'Commands arcano-military policies and continental judicial assemblies.',
    loreConstraintNote: 'Judicial and esoteric political authority governing sanctuaries, rune academies, and treaty courts.',
    tacticalPerks: ['High Rune Sanction Decrees', 'Arcane Academy Mobilization', 'Boundary Ward Array Activation'],
    loreDescription: 'Elected or appointed custodians of high esoteric order, blending statecraft with magical supremacy.'
  },
  {
    index: 10,
    name: 'Consul',
    category: 'Regional Sovereign',
    authorityClass: 'Confederal / Republican Executive Office',
    grantsPoliticalSovereignty: true,
    isSupernaturalDesignation: false,
    correspondingPowerTier: 'Sovereign-Class+ (Lv 65+ Charter Minimum)',
    xpThreshold: 3000000,
    badgeColor: '#34D399',
    badgeGradient: 'from-emerald-500 to-teal-900',
    title: 'Chief Magistrate of Republics',
    commandAuthority: 'Dual head of state for major democratic unions and continental senates.',
    loreConstraintNote: 'Holds executive republican mandate rather than hereditary dynastic crownship.',
    tacticalPerks: ['Senate Veto Power', 'Pan-Continental Treaty Signing', 'Coalition Army Command'],
    loreDescription: 'Elected supreme leaders who wield the democratic mandate of multi-national confederations.'
  },
  {
    index: 11,
    name: 'King',
    category: 'Regional Sovereign',
    authorityClass: 'National Crown Sovereignty',
    grantsPoliticalSovereignty: true,
    isSupernaturalDesignation: false,
    correspondingPowerTier: 'Sovereign–Mortal Apex (Lv 65–100)',
    xpThreshold: 6000000,
    badgeColor: '#FBBF24',
    badgeGradient: 'from-amber-500 via-yellow-600 to-stone-900',
    title: 'Crowned Monarch',
    commandAuthority: 'Undisputed royal sovereign of an entire kingdom, its cities, and populations.',
    loreConstraintNote: '860 AE Charter requires Lv 65+ mortal deterrence; political office conferred by crown law, not raw combat XP alone.',
    tacticalPerks: ['Royal Crown Decree', 'Total National Conscription', 'Crown Treasury Seizure'],
    loreDescription: 'The sacred ruler of one of Aetheria\'s 52 kingdoms, commanding its flags, banners, and national fate.'
  },
  {
    index: 12,
    name: 'Emperor',
    category: 'Regional Sovereign',
    authorityClass: 'Multi-Kingdom Imperial Sovereignty',
    grantsPoliticalSovereignty: true,
    isSupernaturalDesignation: false,
    correspondingPowerTier: 'Legendary–Mortal Apex (Lv 94–100)',
    xpThreshold: 12000000,
    badgeColor: '#E11D48',
    badgeGradient: 'from-rose-600 via-red-700 to-void-950',
    title: 'Imperial Autocrat',
    commandAuthority: 'Ruler of an Empire encompassing multiple member kingdoms and millions of subjects.',
    loreConstraintNote: 'Political Emperor seat is distinct from combat Emperor-Tier (Lv 101–249); all 7 ruling Emperors are Lv 94–100 mortals.',
    tacticalPerks: ['Imperial Hegemony Mandate', 'Vassal Kingdom Absorption', 'Continental Pax Enforcement'],
    loreDescription: 'Monarch of monarchs; the imperial throne commands kings and reshapes continental maps at will.'
  },
  {
    index: 13,
    name: 'Saint',
    category: 'Transcendent Designation',
    authorityClass: 'Non-Mortal Existence Designation (Not Military Promotion)',
    grantsPoliticalSovereignty: false,
    isSupernaturalDesignation: true,
    correspondingPowerTier: 'Saint-Tier (Lv 250–449 Non-Mortal)',
    xpThreshold: 25000000,
    badgeColor: '#67E8F9',
    badgeGradient: 'from-cyan-400 via-sky-600 to-void-950',
    title: 'Ascended Paragon of Truth',
    commandAuthority: 'Spiritual & battlefield awe outside mortal chains; venerated across kingdoms without holding crown office.',
    loreConstraintNote: 'NOT an ordinary military promotion. Exceeding the Lv 100 mortal ceiling requires rare non-mortal breakthrough or leyline ascension.',
    tacticalPerks: ['Miracle Aegis Shield', 'Spiritual Ascension Aura', 'Planetary Faith Resonance'],
    loreDescription: 'Beings who have transcended the Level 100 mortal boundary into Saint-Tier existence beyond earthly politics.'
  },
  {
    index: 14,
    name: 'DemiGod',
    category: 'Transcendent Designation',
    authorityClass: 'Non-Mortal Existence Designation (Not Military Promotion)',
    grantsPoliticalSovereignty: false,
    isSupernaturalDesignation: true,
    correspondingPowerTier: 'Demigod-Tier (Lv 450–699 Non-Mortal)',
    xpThreshold: 50000000,
    badgeColor: '#A855F7',
    badgeGradient: 'from-violet-500 via-purple-700 to-void-950',
    title: 'Architect of Calamity',
    commandAuthority: 'Demidivine existence able to reshape climates and tectonic basins independent of armies.',
    loreConstraintNote: 'Biological/cosmic transcendence (Lv 450–699), unreachable through normal mortal training or XP accumulation alone.',
    tacticalPerks: ['Tectonic Rift Cleave', 'Atmospheric Storm Control', 'Immortal Essence Regeneration'],
    loreDescription: 'Existing between transcendent flesh and primordial divinity; whole armies dissolve before their presence.'
  },
  {
    index: 15,
    name: 'God',
    category: 'Transcendent Designation',
    authorityClass: 'Planetary Divinity Designation (Not Military Promotion)',
    grantsPoliticalSovereignty: false,
    isSupernaturalDesignation: true,
    correspondingPowerTier: 'God-Tier (Lv 700–899 Non-Mortal)',
    xpThreshold: 100000000,
    badgeColor: '#F43F5E',
    badgeGradient: 'from-gold-400 via-rose-500 to-purple-600',
    title: 'Eternal Sovereign of Reality',
    commandAuthority: 'Planetary reality dominion; shapes biosphere & dimensional anchors beyond empires and crowns.',
    loreConstraintNote: 'Requires primordial/celestial apotheosis beyond Lv 700; simulation milestone represents end-game prophecy attainment.',
    tacticalPerks: ['World Genesis Alteration', 'Absolute Reality Anchor', 'Omniscient War Sight'],
    loreDescription: 'The ultimate transcendence horizon of Aetheria. Neither empires nor mortal armies can stand against the will of a God.'
  }
];

const STORAGE_KEY = 'onewar_player_progression_v1';

export function getInitialProgression() {
  if (typeof window === 'undefined') {
    return {
      currentRankIndex: 0,
      currentXP: 0,
      battlesWon: 0,
      territoriesClaimed: 0
    };
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (typeof parsed.currentRankIndex === 'number' && parsed.currentRankIndex >= 0 && parsed.currentRankIndex <= 15) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Failed to parse player progression from storage', e);
  }

  return {
    currentRankIndex: 0,
    currentXP: 0,
    battlesWon: 0,
    territoriesClaimed: 0
  };
}

export function saveProgression(state) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error('Failed to save player progression', e);
  }
}
