const $ = id => document.getElementById(id);
const film = $('film');
const domain = document.querySelector('link[rel="canonical"]').href;
const oldTown = document.body.dataset.episode === 'old-town';
const prefix = oldTown ? 'old-town-' : '';
const chapters = oldTown ? [
  [0, '一座城门，两条河', 'One gate, two rivers'],
  [4.63, '人民路与中华路', 'The ring of roads'],
  [13.86, '筑墙护城', 'Walls and moat'],
  [23.1, '寻找老北门', 'Old North Gate'],
  [32.33, '洋泾浜', 'Yangjing Creek'],
  [36.96, '英租界', 'British Settlement'],
  [41.56, '法租界', 'French Concession'],
  [50.8, '英美租界合并', 'The merger'],
  [60, '1882 年的地图', 'The 1882 map'],
  [69.25, '走过两座桥', 'Two bridges'],
  [78.49, '今天的两个路口', 'Two junctions today'],
  [87.72, '拆城填浜与租界终结', 'A changing city']
] : [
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
  for (const link of document.querySelectorAll('.episodes a')) {
    const target = new URL(link.href);
    if (english) target.searchParams.set('lang', 'en');
    else target.searchParams.delete('lang');
    link.href = target;
  }
  renderList();
}

function label(index) {
  if (!oldTown && index === 10 && !ranked && !revealed) return tr('揭晓第一名', 'The winner');
  return chapters[index][english ? 2 : 1];
}

function renderList() {
  if (!oldTown) {
    $('chart').hidden = !ranked;
    $('chapters').setAttribute('aria-pressed', !ranked);
    $('ranking').setAttribute('aria-pressed', ranked);
  }
  const indices = chapters.map((_, i) => i);
  const order = ranked ? indices.slice(1,-1).reverse() : indices;
  $('list').replaceChildren(...order.map(index => {
    const [time,,,km] = chapters[index];
    const item = document.createElement('li');
    const button = document.createElement('button');
    const number = document.createElement('b');
    const name = document.createElement('span');
    const value = document.createElement(ranked ? 'em' : 'time');
    number.textContent = oldTown ? pad(index+1) : km ? pad(11-index) : index === 0 ? '▷' : '≡';
    name.textContent = label(index);
    value.textContent = ranked ? km.toFixed(1) + ' km' : stamp(time);
    button.append(number, name, value);
    button.dataset.index = index;
    button.setAttribute('aria-current', active === index);
    if (!oldTown && index === 10) button.className = 'winner';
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
    if (!oldTown && index === 10) button.querySelector('span').textContent = label(index);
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
  film.poster = '/images/' + prefix + mode + '.webp';
  $('cover').href = '/images/' + prefix + mode + '.png';
  if (!oldTown) $('chart').href = 'images/ranking-' + mode + '.png';
  $('download').href = '/videos/' + prefix + mode + '.mp4';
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
if (!oldTown) $('chapters').onclick = () => { ranked = false; renderList(); };
if (!oldTown) $('ranking').onclick = () => { ranked = true; renderList(); };
$('language').onclick = () => { english = !english; setLanguage(); };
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

const sharing = $('sharing');
const feedback = document.querySelector('output');
let cardFile;
async function makeCard() {
  const cover = new Image();
  const qr = new Image();
  cover.src = '/images/' + prefix + 'wide.webp';
  qr.src = '/images/' + prefix + 'qr.png';
  await Promise.all([cover.decode(), qr.decode(), document.fonts.ready]);
  const canvas = document.createElement('canvas');
  canvas.width = 1280;
  canvas.height = 1032;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#0c1825';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(cover, 0, 0, 1280, 720);
  ctx.fillStyle = '#fff8e8';
  ctx.font = 'bold 46px sans-serif';
  ctx.fillText(oldTown ? tr('扫码看老城厢与租界', 'Watch the Old Town film') : tr('扫码看上海公路前十名', 'Watch the countdown'), 60, 808);
  ctx.font = '32px sans-serif';
  ctx.fillStyle = '#bbcfdf';
  ctx.fillText(tr('1 分 49 秒　·　横竖屏可切换', '1 min 49 sec · Landscape & portrait'), 60, 874);
  ctx.fillStyle = '#ffdc52';
  ctx.font = 'bold 39px monospace';
  ctx.fillText(new URL(domain).hostname + (oldTown ? '/old-town/' : ''), 60, 964);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(qr, 980, 744, 264, 264);
  const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
  if (!blob) throw new Error('PNG unavailable');
  return new File([blob], $('save').download, {type:'image/png'});
}

let serial = 0;
$('share').onclick = async () => {
  const current = ++serial;
  feedback.textContent = tr('正在生成分享图…', 'Preparing image…');
  sharing.showModal();
  try {
    const file = await makeCard();
    if (!sharing.open || current !== serial) return;
    cardFile = file;
    $('card').src = $('save').href = URL.createObjectURL(file);
    $('card').hidden = $('save').hidden = false;
    feedback.textContent = '';
    $('native').hidden = !(navigator.share && navigator.canShare?.({files:[file]}));
  } catch {
    feedback.textContent = tr('图片生成失败，仍可复制链接。', 'Image unavailable. You can still copy the link.');
  }
};
$('save').onclick = () => { feedback.textContent = tr('已请求保存图片', 'Download requested'); };
$('native').onclick = async () => {
  try {
    await navigator.share({files:[cardFile], title:$('filmTitle').textContent, url:domain});
  } catch (error) {
    feedback.textContent = error.name === 'AbortError' ? tr('已取消', 'Cancelled') : tr('请保存图片或复制链接', 'Save the image or copy the link');
  }
};
sharing.addEventListener('click', event => {
  if (event.target !== sharing) return;
  const rect = sharing.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) sharing.close();
});
sharing.addEventListener('close', () => {
  serial++;
  if (cardFile) URL.revokeObjectURL($('card').src);
  $('card').removeAttribute('src');
  $('save').removeAttribute('href');
  $('card').hidden = $('save').hidden = $('native').hidden = true;
  cardFile = undefined;
});
