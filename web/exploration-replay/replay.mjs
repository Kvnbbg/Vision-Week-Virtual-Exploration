// Public archive metadata. Offsets are deliberately synthetic, not telemetry.
export const sources = Object.freeze([
  Object.freeze({
    id: 'mars', name: 'Mars · Perseverance', agency: 'NASA / JPL-Caltech',
    title: 'Autoportrait à Rochette', fact: '10 septembre 2021 · sol 198',
    url: 'https://science.nasa.gov/photojournal/perseverances-selfie-at-rochette/',
  }),
  Object.freeze({
    id: 'ocean', name: 'Océan · Deep Discoverer', agency: 'NOAA Ocean Exploration',
    title: 'Colonie de zoanthides', fact: 'Expédition EXPRESS 2023 · plongée 03 · 3 952 m',
    url: 'https://oceanexplorer.noaa.gov/multimedia/okeanos-explorations-express-ex2301-gallery-media-ex2301-dive03-zoanthid-colony-2/',
  }),
]);

export const duration = 20;
export const staleAfter = 5;
const observationIds = new Set(sources.map(({ id }) => id));
const scenario = Object.freeze([
  Object.freeze({ id: 'mars', at: 2 }),
  Object.freeze({ id: 'ocean', at: 13 }),
  Object.freeze({ id: 'mars', at: 14 }), // A retry is not a newer observation.
]);

export function replayAt(second, packets = scenario) {
  if (!Number.isInteger(second) || second < 0 || second > duration) {
    throw new RangeError('Position hors de la chronologie.');
  }
  const received = new Map();
  let duplicates = 0;
  const link = second < 5 || second >= 12 ? 'open' : 'interrupted';
  for (const { id, at } of packets) {
    if (!observationIds.has(id) || !Number.isInteger(at) || at < 0 || at > duration ||
        (at >= 5 && at < 12)) throw new RangeError('Paquet hors scénario.');
    if (at > second) continue;
    if (received.has(id)) {
      // The earliest arrival wins even if a fixture is not sorted.
      received.set(id, Math.min(received.get(id), at));
      duplicates++;
    } else {
      received.set(id, at);
    }
  }
  const observations = sources.map(({ id }) => {
    const receivedAt = received.get(id) ?? null;
    const age = receivedAt === null ? null : second - receivedAt;
    return { id, receivedAt, age, state: age === null ? 'waiting' : age >= staleAfter ? 'historical' : 'received' };
  });
  return { link, duplicates, observations };
}

export function exportObservations(second) {
  const received = new Set(replayAt(second).observations
    .filter(({ receivedAt }) => receivedAt !== null).map(({ id }) => id));
  return {
    version: 1,
    kind: 'public-archive-observations',
    notice: 'Archives publiques. Ne pas utiliser comme relevé de terrain ni comme flux en direct.',
    observations: sources.filter(({ id }) => received.has(id)).map(({ id, name, agency, title, fact, url }) =>
      ({ id, name, agency, title, fact, source: url })),
  };
}
