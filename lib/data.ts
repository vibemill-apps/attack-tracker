export type TimeFrame = '24h' | '7d' | '30d';

export interface StatCard {
  label: string;
  value: number | string;
  unit?: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  color?: 'red' | 'amber' | 'blue' | 'emerald' | 'slate';
  detail?: string;
}

export interface AttackEvent {
  id: string;
  time: string;
  type: string;
  location: string;
  status: 'confirmed' | 'intercepted' | 'damage';
  casualties?: string;
}

export interface NewsItem {
  id: string;
  headline: string;
  source: string;
  url: string;
  time: string;
}

export interface DashboardData {
  title: string;
  lastUpdated: string;
  status: 'critical' | 'warning' | 'normal';
  statCards: StatCard[];
  recentEvents: AttackEvent[];
  newsFeed: NewsItem[];
  regionalImpact: { district: string; status: string; details: string }[];
}

export const dashboardData: Record<TimeFrame, DashboardData> = {
  '24h': {
    title: 'Kyiv Attack Tracker',
    lastUpdated: '2026-05-14 14:30 UTC',
    status: 'critical',
    statCards: [
      { label: 'Killed', value: 1, unit: 'person', trend: 'up', trendValue: '+1', color: 'red', detail: 'Civilian casualty confirmed' },
      { label: 'Injured', value: 31, unit: 'people', trend: 'up', trendValue: '+31', color: 'amber', detail: 'At least 31 injured across districts' },
      { label: 'Districts Hit', value: 6, unit: 'districts', trend: 'neutral', trendValue: '=', color: 'blue', detail: 'Damage reported in Shevchenkivskyi, Pecherskyi, Darnytskyi, Desnyanskyi, Obolonskyi, Solomyanskyi' },
      { label: 'Drones Launched', value: 35, unit: 'drones', trend: 'up', trendValue: '+35', color: 'red', detail: 'Estimated 35 Shahed drones detected' },
      { label: 'Missiles Fired', value: 12, unit: 'missiles', trend: 'up', trendValue: '+12', color: 'red', detail: 'Ballistic missiles (Iskander-K / Kh-47 Kinzhal)' },
    ],
    recentEvents: [
      { id: 'evt-1', time: '2026-05-14 04:20', type: 'Drone strike', location: 'Shevchenkivskyi district', status: 'damage', casualties: '1 killed, 12 injured' },
      { id: 'evt-2', time: '2026-05-14 04:35', type: 'Missile impact', location: 'Pecherskyi district', status: 'damage', casualties: '5 injured' },
      { id: 'evt-3', time: '2026-05-14 04:50', type: 'Drone intercepted', location: 'Darnytskyi district', status: 'intercepted' },
      { id: 'evt-4', time: '2026-05-14 05:10', type: 'Missile intercepted', location: 'Desnyanskyi district', status: 'intercepted' },
      { id: 'evt-5', time: '2026-05-14 05:25', type: 'Drone strike', location: 'Obolonskyi district', status: 'damage', casualties: '8 injured' },
      { id: 'evt-6', time: '2026-05-14 05:40', type: 'Drone strike', location: 'Solomyanskyi district', status: 'damage', casualties: '6 injured' },
    ],
    newsFeed: [
      { id: 'news-1', headline: 'Russia hits Kyiv with drones and ballistic missiles, killing 1 and injuring 31', source: 'NPR', url: 'https://www.npr.org/2026/05/14/g-s1-121998/russia-hits-kyiv-with-drones-and-ballistic-missiles', time: '2026-05-14 12:00' },
      { id: 'news-2', headline: 'Damage reported across six districts of Kyiv after overnight attack', source: 'Kyiv Independent', url: 'https://kyivindependent.com/', time: '2026-05-14 11:30' },
      { id: 'news-3', headline: 'Air defense intercepts 20 of 35 drones, 8 of 12 missiles', source: 'Ukrainian Air Force', url: 'https://www.ukrinform.net/', time: '2026-05-14 10:45' },
    ],
    regionalImpact: [
      { district: 'Shevchenkivskyi', status: 'severe', details: 'Residential building hit, 1 killed, 12 injured' },
      { district: 'Pecherskyi', status: 'moderate', details: 'Office building damaged, 5 injured' },
      { district: 'Darnytskyi', status: 'minor', details: 'Drone debris fell on road, no casualties' },
      { district: 'Desnyanskyi', status: 'minor', details: 'Missile intercepted, fragments damaged cars' },
      { district: 'Obolonskyi', status: 'moderate', details: 'Warehouse hit, 8 injured' },
      { district: 'Solomyanskyi', status: 'moderate', details: 'Apartment block damaged, 6 injured' },
    ],
  },
  '7d': {
    title: 'Kyiv Attack Tracker — Past 7 Days',
    lastUpdated: '2026-05-14 14:30 UTC',
    status: 'warning',
    statCards: [
      { label: 'Total Killed', value: 4, unit: 'people', trend: 'up', trendValue: '+2', color: 'red', detail: '4 civilians killed in past week' },
      { label: 'Total Injured', value: 87, unit: 'people', trend: 'up', trendValue: '+31', color: 'amber', detail: '87 injured across all attacks' },
      { label: 'Attacks', value: 14, unit: 'attacks', trend: 'up', trendValue: '+3', color: 'blue', detail: '14 drone/missile attacks this week' },
      { label: 'Interceptions', value: 68, unit: '%', trend: 'up', trendValue: '+5%', color: 'emerald', detail: '68% of projectiles intercepted' },
      { label: 'Districts Affected', value: 9, unit: 'districts', trend: 'up', trendValue: '+2', color: 'amber', detail: 'Expanding geographic range' },
    ],
    recentEvents: [
      { id: 'evt-7d-1', time: '2026-05-14 04:20', type: 'Combined attack', location: 'Multiple districts', status: 'damage', casualties: '1 killed, 31 injured' },
      { id: 'evt-7d-2', time: '2026-05-12 02:10', type: 'Drone swarm', location: 'Kyiv outskirts', status: 'damage', casualties: '2 killed, 15 injured' },
      { id: 'evt-7d-3', time: '2026-05-10 23:00', type: 'Missile strike', location: 'Kyiv city center', status: 'damage', casualties: '1 killed, 20 injured' },
    ],
    newsFeed: [
      { id: 'news-7d-1', headline: 'Russia hits Kyiv with drones and ballistic missiles, killing 1 and injuring 31', source: 'NPR', url: 'https://www.npr.org/2026/05/14/g-s1-121998/russia-hits-kyiv-with-drones-and-ballistic-missiles', time: '2026-05-14 12:00' },
      { id: 'news-7d-2', headline: 'Kyiv under constant threat: week in review', source: 'Reuters', url: 'https://www.reuters.com/', time: '2026-05-14 08:00' },
    ],
    regionalImpact: [
      { district: 'Shevchenkivskyi', status: 'severe', details: 'Multiple strikes this week' },
      { district: 'Pecherskyi', status: 'moderate', details: 'Two attacks recorded' },
      { district: 'Darnytskyi', status: 'minor', details: 'Debris damage' },
      { district: 'Desnyanskyi', status: 'minor', details: 'Interception debris' },
      { district: 'Obolonskyi', status: 'moderate', details: 'Warehouse and residential damage' },
      { district: 'Solomyanskyi', status: 'moderate', details: 'Apartment damage' },
      { district: 'Holosiivskyi', status: 'minor', details: 'Drone debris' },
      { district: 'Podilskyi', status: 'minor', details: 'Missile interception' },
      { district: 'Sviatoshynskyi', status: 'minor', details: 'Shrapnel damage' },
    ],
  },
  '30d': {
    title: 'Kyiv Attack Tracker — Past 30 Days',
    lastUpdated: '2026-05-14 14:30 UTC',
    status: 'warning',
    statCards: [
      { label: 'Total Killed', value: 11, unit: 'people', trend: 'up', trendValue: '+4', color: 'red', detail: '11 civilians killed in past month' },
      { label: 'Total Injured', value: 203, unit: 'people', trend: 'up', trendValue: '+87', color: 'amber', detail: '203 injured cumulative' },
      { label: 'Attacks', value: 42, unit: 'attacks', trend: 'up', trendValue: '+14', color: 'blue', detail: '42 drone/missile attacks this month' },
      { label: 'Interceptions', value: 71, unit: '%', trend: 'up', trendValue: '+3%', color: 'emerald', detail: '71% interception rate' },
      { label: 'Districts Affected', value: 12, unit: 'districts', trend: 'up', trendValue: '+3', color: 'amber', detail: 'Wider area impacted' },
    ],
    recentEvents: [
      { id: 'evt-30d-1', time: '2026-05-14 04:20', type: 'Combined attack', location: 'Multiple districts', status: 'damage', casualties: '1 killed, 31 injured' },
      { id: 'evt-30d-2', time: '2026-05-02 03:00', type: 'Drone attack', location: 'Kyiv region', status: 'damage', casualties: '3 killed, 22 injured' },
      { id: 'evt-30d-3', time: '2026-04-28 22:15', type: 'Missile attack', location: 'Kyiv', status: 'damage', casualties: '2 killed, 18 injured' },
    ],
    newsFeed: [
      { id: 'news-30d-1', headline: 'Russia hits Kyiv with drones and ballistic missiles, killing 1 and injuring 31', source: 'NPR', url: 'https://www.npr.org/2026/05/14/g-s1-121998/russia-hits-kyiv-with-drones-and-ballistic-missiles', time: '2026-05-14 12:00' },
      { id: 'news-30d-2', headline: 'Monthly casualty report: Kyiv under siege', source: 'BBC', url: 'https://www.bbc.com/', time: '2026-05-14 09:00' },
    ],
    regionalImpact: [
      { district: 'Shevchenkivskyi', status: 'severe', details: 'Frequent strikes' },
      { district: 'Pecherskyi', status: 'moderate', details: 'Multiple incidents' },
      { district: 'Darnytskyi', status: 'moderate', details: 'Several drone debris events' },
      { district: 'Desnyanskyi', status: 'minor', details: 'Interception debris' },
      { district: 'Obolonskyi', status: 'moderate', details: 'Warehouse and residential damage' },
      { district: 'Solomyanskyi', status: 'moderate', details: 'Apartment damage' },
      { district: 'Holosiivskyi', status: 'minor', details: 'Drone debris' },
      { district: 'Podilskyi', status: 'minor', details: 'Missile interception' },
      { district: 'Sviatoshynskyi', status: 'minor', details: 'Shrapnel damage' },
      { district: 'Dniprovskyi', status: 'minor', details: 'Debris fall' },
      { district: 'Pecherskyi', status: 'moderate', details: 'Office damage' },
      { district: 'Shevchenkivskyi', status: 'severe', details: 'Residential hit' },
    ],
  },
};
