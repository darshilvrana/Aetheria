import { KINGDOMS_DATA, LEADERS_DATA } from '@/data/worldData';

export function generateNationsForContinent(continentId) {
  // Pull authentic canonical kingdoms from worldData
  const canonicalKingdoms = KINGDOMS_DATA.filter(
    (k) => k.continentId.toLowerCase() === continentId.toLowerCase()
  );

  return canonicalKingdoms.map((k) => {
    const leader = LEADERS_DATA.find((l) => l.id === k.rulerLeaderId);
    
    // Map current status to stance
    let stance = 'Neutral Sovereign';
    if (k.currentStatus === 'Mobilizing for War' || k.currentStatus === 'Under Siege') {
      stance = 'Active Frontline War';
    } else if (k.empireId) {
      stance = 'Imperial Alliance';
    } else if (k.currentStatus === 'Frontline Defense') {
      stance = 'Shadow Espionage';
    }

    return {
      id: k.id,
      name: k.name,
      continentId: k.continentId,
      population: k.population,
      government: k.governmentType,
      runeAffinity: k.resources[0] || 'Solar Light',
      supremeLeader: leader ? `${leader.name} (Lv ${leader.powerLevel})` : 'Unknown Sovereign',
      stance,
      militaryPower: k.militaryStrength,
      capital: k.capital,
      specialtyTech: k.resources.slice(0, 2).join(', '),
      description: k.description,
      empireId: k.empireId,
      territory: k.territory,
      resources: k.resources
    };
  });
}
