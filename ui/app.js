// Экран «Кассы» через библиотеку моста ядра (/core/yadro.js; 06-ui-shell.md, Ин-76): сессия, тема, внутренний путь, переходы.
import { connectScreen } from '/core/yadro.js';

const $ = (s) => document.querySelector(s);
const show = (p) => { $('#path').textContent = `Путь: ${p}`; };
const y = connectScreen({ onPath: show, onTheme: (d) => { $('#theme').textContent = d ? 'тема: тёмная' : 'тема: светлая'; }, autoHeight: false });
show(y.startPath);
let record = null;
y.ready.then(async () => {
  const me = await y.json('GET', '/me');
  $('#who').textContent = `Касса: ${me.kind} через ${me.via}`;
  const deals = await y.json('POST', '/objects/deal/records/query', { limit: 1 }).catch(() => ({ items: [] }));
  record = deals.items?.[0]?.id ?? null;
});
$('#step').addEventListener('click', () => { y.path('/step/2'); show('/step/2'); });
$('#open').addEventListener('click', () => { if (record) y.open(record); else y.toast('Нет записи', 'error'); });
