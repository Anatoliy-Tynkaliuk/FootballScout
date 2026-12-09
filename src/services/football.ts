import type { Player } from '../types/player';

const API_URL = 'https://v3.football.api-sports.io';

export const leagues = [
  { id: 39, name: 'Premier League' },
  { id: 140, name: 'La Liga' },
  { id: 78, name: 'Bundesliga' },
  { id: 135, name: 'Serie A' },
  { id: 61, name: 'Ligue 1' },
  { id: 94, name: 'Liga Portugal' },
  { id: 333, name: 'Україна — УПЛ' },
];

const toNumber = (value: unknown): number | null => {
  if (
    value === null ||
    value === undefined ||
    value === '' ||
    !Number.isFinite(Number(value))
  ) {
    return null;
  }

  return Number(value);
};

export async function getPlayers(
  league: number,
  season: number,
  page: number,
  search: string,
  signal?: AbortSignal
): Promise<{
  players: Player[];
  total: number;
}> {
  const apiKey =
    process.env.EXPO_PUBLIC_FOOTBALL_API_KEY?.trim();

  if (!apiKey) {
    throw new Error(
      'Додай EXPO_PUBLIC_FOOTBALL_API_KEY у файл .env'
    );
  }

  const query =
    `league=${league}&season=${season}&page=${page}` +
    (search
      ? '&search=' + encodeURIComponent(search)
      : '');

  const response = await fetch(
    `${API_URL}/players?${query}`,
    {
      method: 'GET',

      headers: {
        'x-apisports-key': apiKey,
      },

      signal,
    }
  );

  if (!response.ok) {
    throw new Error(
      `HTTP ${response.status}: перевір API Key або ліміт запитів`
    );
  }

  const data = await response.json();

  if (
    data.errors &&
    Object.keys(data.errors).length > 0
  ) {
    throw new Error(
      Object.values(data.errors)
        .map(String)
        .join('; ')
    );
  }

  if (!Array.isArray(data.response)) {
    throw new Error('Некоректна відповідь API');
  }

  const players: Player[] = data.response.flatMap(
    (row: any) =>
      (row.statistics ?? [])
        .filter((s: any) => s.league?.id === league)
        .map((s: any) => {
          const p = row.player;

          return {
            key: `${p.id}-${league}-${season}-${s.team?.id ?? 0}`,

            id: p.id,
            name: p.name,
            photo: p.photo ?? '',
            country: p.nationality ?? '—',

            age: toNumber(p.age),
            height: p.height ?? null,
            weight: p.weight ?? null,

            club: s.team?.name ?? '—',
            logo: s.team?.logo ?? '',

            league: s.league?.name ?? '—',
            season: season,

            position: s.games?.position ?? '—',

            rating: toNumber(s.games?.rating),
            matches: toNumber(s.games?.appearences),
            minutes: toNumber(s.games?.minutes),

            goals: toNumber(s.goals?.total),
            assists: toNumber(s.goals?.assists),

            shots: toNumber(s.shots?.total),
            shotsOn: toNumber(s.shots?.on),

            passes: toNumber(s.passes?.total),
            accuracy: toNumber(s.passes?.accuracy),

            dribbles: toNumber(s.dribbles?.success),
            tackles: toNumber(s.tackles?.total),

            yellow: toNumber(s.cards?.yellow),
            red: toNumber(s.cards?.red),
          };
        })
  );

  return {
    players,
    total: Math.max(
      1,
      Number(data.paging?.total) || 1
    ),
  };
}