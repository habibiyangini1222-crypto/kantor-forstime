// Tes logika kantor: node scripts/test.mjs
import assert from 'node:assert/strict';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { runnerImport } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const O = (await runnerImport(path.join(root, 'src/office.ts'), { root, configFile: false, cacheDir: path.join(os.tmpdir(), 'kantor-vite'), logLevel: 'error' })).module;

let n = 0;
const t = async (name, fn) => {
  try {
    await fn();
  } catch (e) {
    console.error(`GAGAL: ${name}`);
    throw e;
  }
  n++;
};
await t('jadwal pagi, laporan, belajar, libur', () => {
  assert.equal(O.agentDoing('raka', 1, '07:57').label, 'radar tender…');
  assert.equal(O.agentDoing('riska', 1, '07:32').activity, 'kerja');
  assert.equal(O.agentDoing('esok', 1, '15:50').activity, 'laporan');
  assert.equal(O.agentDoing('lita', 6, '21:00').activity, 'belajar');
  assert.equal(O.agentDoing('raka', 1, '10:00').activity, 'siaga');
  assert.equal(O.agentDoing('raka', 1, '23:00').activity, 'pulang');
  assert.equal(O.agentDoing('raka', 6, '07:57').activity, 'pulang');
  assert.equal(O.agentDoing('raka', 6, '07:57', true).activity, 'kerja');
});
await t('timelapse tiga babak, berulang', () => {
  assert.equal(O.LAPSE_SECONDS, 30);
  assert.equal(O.lapseAt(0).time, '07:28');
  assert.equal(O.lapseAt(16).act, 1);
  assert.equal(O.lapseAt(30).time, '07:28');
});
await t('agen santai pergi dan kembali', () => {
  const seen = new Set();
  for (let x = 0; x < 48; x += 0.5) seen.add(O.idleAt('raka', x).spot);
  assert.ok(seen.has('meja') && seen.size >= 3);
});
await t('meja dan Mission Board', () => {
  const desks = O.officeDesks(1, '10:00');
  assert.equal(desks.length, 12);
  assert.ok(desks.every((d) => d.bubble));
  const board = O.missionBoard(desks);
  assert.ok(board.items.length >= 4 && board.items.length <= 8);
});
await t('12 agen di 4 ruangan: kunci unik, meja muat dan tidak bertumpuk', async () => {
  const C = (await runnerImport(path.join(root, 'src/config.ts'), { root, configFile: false, cacheDir: path.join(os.tmpdir(), 'kantor-vite'), logLevel: 'error' })).module;
  assert.equal(C.RUANGAN.length, 4);
  assert.equal(C.AGEN.length, 12);
  assert.equal(new Set(C.AGEN.map((a) => a.key)).size, 12);
  assert.equal(C.KANTOR.nama, 'forstime');
  const rooms = new Map(C.RUANGAN.map((r) => [r.key, r]));
  for (const a of C.AGEN) {
    const r = rooms.get(a.ruang);
    assert.ok(r, `ruangan ${a.ruang} tidak ada`);
    assert.ok(a.x - 0.7 >= r.x0 + 0.05 && a.x + 0.7 <= r.x1 - 0.05, `${a.key} keluar dari ruangannya`);
    assert.ok(C.LAPORAN[a.key]?.ringkasan, `${a.key} belum punya laporan`);
    assert.ok(C.JADWAL.some((j) => j.agen === '*' || j.agen.includes(a.key)), `${a.key} belum punya jadwal`);
  }
  for (let i = 0; i < C.AGEN.length; i++)
    for (let j = i + 1; j < C.AGEN.length; j++) {
      const p = C.AGEN[i];
      const q = C.AGEN[j];
      assert.ok(Math.abs(p.x - q.x) >= 1.5 || Math.abs(p.z - q.z) >= 0.9, `${p.key} dan ${q.key} bertumpuk`);
    }
  // Lorong tengah untuk Mission Board, pantry, dan sofa harus kosong dari meja.
  assert.ok(C.AGEN.every((a) => Math.abs(a.x) >= 1.9 + 0.7 - 0.05));
});
await t('parameter URL', () => {
  assert.deepEqual(O.params(new URLSearchParams('timelapse=1&rekam=1&jam=08.10')), { lapse: true, rec: true, time: '08:10', alwaysWork: true });
});
const G = (await runnerImport(path.join(root, 'src/gaya/daftar.ts'), { root, configFile: false, cacheDir: path.join(os.tmpdir(), 'kantor-vite'), logLevel: 'error' })).module;
await t('16 gaya + asli, urutan pilihan gaya', () => {
  assert.equal(G.DAFTAR_GAYA.length, 17);
  assert.equal(new Set(G.DAFTAR_GAYA.map((g) => g.id)).size, 17);
  assert.equal(G.DAFTAR_GAYA.filter((g) => g.jenis === 'paduan').length, 9);
  assert.equal(G.gayaAwal('clay', 'voxel', 'asli'), 'clay');
  assert.equal(G.gayaAwal('ngawur', 'voxel', 'asli'), 'voxel');
  assert.equal(G.gayaAwal(null, null, 'taman'), 'taman');
  assert.equal(G.gayaAwal(null, 'x', 'y'), 'asli');
  assert.equal(G.cariGaya('ngawur').id, 'asli');
});
console.log(`${n} tes lulus`);
