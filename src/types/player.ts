export type Player = {
  key: string;
  id: number;
  name: string;
  photo: string;
  club: string;
  logo: string;
  country: string;
  age: number | null;
  position: string;
  league: string;
  season: number;
  height: string | null;
  weight: string | null;

  rating: number | null;
  matches: number | null;
  minutes: number | null;
  goals: number | null;
  assists: number | null;
  shots: number | null;
  shotsOn: number | null;
  passes: number | null;
  accuracy: number | null;
  dribbles: number | null;
  tackles: number | null;
  yellow: number | null;
  red: number | null;
};

export const fields = [
  ['rating', 'Середній рейтинг'],
  ['matches', 'Матчі'],
  ['minutes', 'Хвилини'],
  ['goals', 'Голи'],
  ['assists', 'Асисти'],
  ['shots', 'Удари'],
  ['shotsOn', 'Удари у площину'],
  ['passes', 'Передачі'],
  ['accuracy', 'Точність передач (за API)'],
  ['dribbles', 'Успішні обведення'],
  ['tackles', 'Відбори'],
  ['yellow', 'Жовті картки'],
  ['red', 'Червоні картки'],
] as const;

export const show = (
  value: number | string | null | undefined
) => {
  return value == null ? '—' : String(value);
};