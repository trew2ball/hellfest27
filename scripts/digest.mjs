// Résumé quotidien des commentaires → notification OneSignal (lancé par GitHub Actions)
const API = 'https://script.google.com/macros/s/AKfycbxqdGvN2gPCRHYS1Owfep79iQ9YvYnAcvJ_UmIYE_IuroiwD3ITBj_jdD0GE8R-KflE/exec';
const APP_ID = '0874a60c-a3b7-41b6-ab15-309501599583';
const { HF_CODE, ONESIGNAL_API_KEY, DRY_RUN } = process.env;
if (!HF_CODE || !ONESIGNAL_API_KEY) { console.log('Secrets manquants (HF_CODE, ONESIGNAL_API_KEY).'); process.exit(0); }

const r = await fetch(`${API}?api=boot&code=${encodeURIComponent(HF_CODE)}&token=digestBotDigestBotDigest01`);
const j = await r.json();
if (!j.ok) throw new Error('API: ' + j.error);
const names = Object.fromEntries(j.data.concerts.rows.map(b => [b.id, b.n]));
const since = Date.now() - 24 * 3600 * 1000;
const items = [];
for (const v of j.data.all.votes) {
  const d = v.data || {}, who = (d.pseudo || 'Quelqu\'un').trim();
  for (const [bid, arr] of Object.entries(d.c || {})) for (const m of arr || []) if (m && +m.at > since) items.push({ who, band: names[bid] || bid, at: +m.at });
}
if (!items.length) { console.log('Aucun nouveau commentaire.'); process.exit(0); }
items.sort((a, b) => a.at - b.at);
const parts = [...new Map(items.map(i => [i.who + '|' + i.band, `${i.who} sur ${i.band}`])).values()];
const title = items.length > 1 ? `${items.length} nouveaux commentaires` : '1 nouveau commentaire';
const body = parts.slice(0, 4).join(', ') + (parts.length > 4 ? ` et ${parts.length - 4} autre(s)` : '') + '.';
console.log(title, '—', body);
if (DRY_RUN) process.exit(0);
const res = await fetch('https://api.onesignal.com/notifications', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Authorization: `Key ${ONESIGNAL_API_KEY}` },
  body: JSON.stringify({
    app_id: APP_ID, target_channel: 'push',
    filters: [{ field: 'tag', key: 'digest', relation: '=', value: '1' }],
    headings: { en: title, fr: title }, contents: { en: body, fr: body },
    url: 'https://trew2ball.github.io/hellfest27/'
  })
});
console.log('OneSignal:', res.status, await res.text());
if (!res.ok) process.exit(1);
