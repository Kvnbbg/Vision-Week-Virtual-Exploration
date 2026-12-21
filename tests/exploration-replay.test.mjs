import test from 'node:test';
import assert from 'node:assert/strict';
import { replayAt, exportObservations } from '../web/exploration-replay/replay.mjs';

test('initial state has no fabricated observations', () => {
  assert.deepEqual(replayAt(0).observations.map(row => row.state), ['waiting', 'waiting']);
});

test('outage retains the last observation without presenting it as current', () => {
  const frame = replayAt(7);
  assert.equal(frame.link, 'interrupted');
  assert.equal(frame.observations[0].state, 'historical');
  assert.equal(frame.observations[0].receivedAt, 2);
  assert.equal(frame.observations[1].state, 'waiting');
});

test('resumed link can deliver an archive; a retry cannot reset age', () => {
  const frame = replayAt(14);
  assert.equal(frame.link, 'open');
  assert.equal(frame.duplicates, 1);
  assert.equal(frame.observations[0].age, 12);
  assert.equal(frame.observations[1].state, 'received');
  assert.deepEqual(replayAt(1).observations.map(row => row.state), ['waiting', 'waiting']);
});

test('duplicate packets retain the earliest reception even when unsorted', () => {
  const frame = replayAt(16, [{ id: 'mars', at: 14 }, { id: 'mars', at: 2 }]);
  assert.equal(frame.observations[0].receivedAt, 2);
  assert.equal(frame.duplicates, 1);
});

test('rejects unknown archives, impossible delivery during a cut and invalid cursor', () => {
  assert.throws(() => replayAt(21), RangeError);
  assert.throws(() => replayAt(2.5), RangeError);
  assert.throws(() => replayAt(9, [{ id: 'mars', at: 8 }]), RangeError);
  assert.throws(() => replayAt(2, [{ id: 'imaginary', at: 2 }]), RangeError);
});

test('exports provenance once per genuinely received archive and no simulated timings', () => {
  assert.deepEqual(exportObservations(1).observations, []);
  assert.equal(exportObservations(8).observations.length, 1);
  const report = exportObservations(14);
  assert.deepEqual(report, exportObservations(13));
  assert.equal(report.observations.length, 2);
  assert.match(report.observations[0].source, /^https:\/\/science\.nasa\.gov\//);
  assert.match(report.observations[1].source, /^https:\/\/oceanexplorer\.noaa\.gov\//);
  assert.doesNotMatch(JSON.stringify(report), /receivedAt|duplicates|telemetry/);
});
