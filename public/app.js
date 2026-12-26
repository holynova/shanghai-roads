const $ = id => document.getElementById(id);
const film = $('film');
const domain = document.querySelector('link[rel="canonical"]').href;
const chapters = [
  [0, '从市区出发', 'From the city'],
  [13.834, '沪太路', 'Hutai Rd', 32.8],
  [24.234, '浦星公路', 'Puxing Hwy', 34.8],
  [33.467, '沪杭公路', 'Huhang Hwy', 37.3],
  [41.534, '草港公路', 'Caogang Hwy', 41.9],
  [46.167, '川南奉公路', 'Chuannanfeng Hwy', 42.2],
  [54.234, '沪南公路', 'Hunan Hwy', 45.8],
  [65.767, '大叶公路', 'Daye Hwy', 46.4],
  [73.834, '沪青平公路', 'Huqingping Hwy', 52.4],
  [84.234, '陈海公路', 'Chenhai Hwy', 66.9],
  [90, '北沿公路', 'Beiyan Hwy', 73.6],
  [97.5, '完整榜单', 'All ten roads']
];

const params = new URL(location.href).searchParams;
let mode = params.get('view');
if (!['wide', 'tall'].includes(mode)) mode = matchMedia('(orientation: portrait)').matches ? 'tall' : 'wide';
let english = params.get('lang') === 'en';
let ranked = false;
let active = 0;
let revealed = false;
let started = false;
let position = 0;
let sourceId = 0;
const tr = (zh, en) => english ? en : zh;
const pad = n => String(n).padStart(2, '0');
const stamp = seconds => pad(Math.floor(seconds / 60)) + ':' + pad(Math.floor(seconds % 60));
const strings = Array.from(document.querySelectorAll('[data-en]'), el => [el, el.textContent]);

function setLanguage() {
  document.documentElement.lang = tr('zh-CN', 'en');
  for (const [el, zh] of strings) el.textContent = tr(zh, el.dataset.en);
  $('language').textContent = tr('EN', '中文');
  $('language').lang = tr('en', 'zh-CN');
  $('language').setAttribute('aria-label', tr('English', '中文'));
  $('play').setAttribute('aria-label', tr('播放影片','Play film'));
  $('close').setAttribute('aria-label', tr('关闭','Close'));
  film.setAttribute('aria-label', $('filmTitle').textContent);
  document.title = $('filmTitle').textContent + ' · ' + document.querySelector('.brand').textContent;
  renderList();
}

function label(index) {
  if (index === 10 && !ranked && !revealed) return tr('揭晓第一名', 'The winner');
  return chapters[index][english ? 2 : 1];
}

function renderList() {
  $('chart').hidden = !ranked;
  $('chapters').setAttribute('aria-pressed', !ranked);
  $('ranking').setAttribute('aria-pressed', ranked);
  const indices = chapters.map((_, i) => i);
  const order = ranked ? indices.slice(1,-1).reverse() : indices;
  $('list').replaceChildren(...order.map(index => {
    const [time,,,km] = chapters[index];
    const item = document.createElement('li');
    const button = document.createElement('button');
    const number = document.createElement('b');
    const name = document.createElement('span');
    const value = document.createElement(ranked ? 'em' : 'time');
    number.textContent = km ? pad(11-index) : index === 0 ? '▷' : '≡';
    name.textContent = label(index);
    value.textContent = ranked ? km.toFixed(1) + ' km' : stamp(time);
    button.append(number, name, value);
    button.dataset.index = index;
    button.setAttribute('aria-current', active === index);
    if (index === 10) button.className = 'winner';
    button.onclick = () => {
      start(time);
      if ($('frame').getBoundingClientRect().top < 0) $('frame').scrollIntoView({block:'start'});
    };
    item.append(button);
    return item;
  }));
}

function mark(at) {
  const next = chapters.findLastIndex(([time]) => time <= at);
  if (next === active) return;
  active = next;
  if (next >= 10) revealed = true;
  for (const button of $('list').querySelectorAll('button')) {
    const index = Number(button.dataset.index);
    button.setAttribute('aria-current', index === active);
    if (index === 10) button.querySelector('span').textContent = label(index);
  }
}

function resume() {
  const id = sourceId;
  film.play().catch(error => {
    if (id === sourceId && error.name === 'NotSupportedError') $('error').hidden = false;
  });
}

function start(at) {
  started = true;
  film.controls = true;
  $('play').hidden = $('duration').hidden = true;
  position = at;
  film.currentTime = at;
  mark(at);
  resume();
}

function selectFormat(next) {
  const playing = !film.paused && !film.ended;
  if (film.readyState >= 1) position = film.currentTime;
  mode = next;
  document.querySelector('.stage').classList.toggle('tall', mode === 'tall');
  for (const key of ['wide', 'tall']) $(key).setAttribute('aria-pressed', key === mode);
  film.poster = 'images/' + mode + '.webp';
  $('cover').href = 'images/' + mode + '.png';
  $('chart').href = 'images/ranking-' + mode + '.png';
  $('download').href = 'videos/' + mode + '.mp4';
  if (film.src === $('download').href) return;
  sourceId++;
  $('error').hidden = true;
  film.src = $('download').href;
  if (started) {
    film.preload = 'auto';
    film.load();
    film.currentTime = position;
    if (playing) resume();
  }
}

film.controls = false;
$('play').hidden = false;
film.addEventListener('error', () => { $('error').hidden = false; });
film.addEventListener('timeupdate', () => {
  if (film.readyState >= 1) {
    position = film.currentTime;
    mark(position);
  }
});
film.addEventListener('loadedmetadata', () => {
  if (started && position && Math.abs(position - film.currentTime) > .1) film.currentTime = position;
});
$('play').onclick = () => start(0);
$('wide').onclick = () => selectFormat('wide');
$('tall').onclick = () => selectFormat('tall');
$('chapters').onclick = () => { ranked = false; renderList(); };
$('ranking').onclick = () => { ranked = true; renderList(); };
$('language').onclick = () => { english = !english; setLanguage(); };
$('share').onclick = () => {
  document.querySelector('output').textContent = '';
  $('sharing').showModal();
};
$('copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(domain);
    document.querySelector('output').textContent = tr('链接已复制', 'Link copied');
  } catch {
    const range = document.createRange();
    range.selectNodeContents(document.querySelector('dialog a'));
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    document.querySelector('output').textContent = tr('请复制上方地址', 'Copy the address above');
  }
};
selectFormat(mode);
setLanguage();
