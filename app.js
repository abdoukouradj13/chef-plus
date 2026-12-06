// Chef+ — open-source static edition.
// Loads data/recipes.json, no build step, no server needed (serve over HTTP for fetch).
let recipes = [];
let lang = 'fr'; // 'fr' | 'ar'
let category = 'Toutes';
let query = '';
let favOnly = false;
let favourites = new Set(JSON.parse(localStorage.getItem('chefplus-fav') || '[]'));

const grid = document.getElementById('grid');
const countEl = document.getElementById('count');
const emptyEl = document.getElementById('empty');
const catsEl = document.getElementById('categories');
const searchEl = document.getElementById('search');
const dialog = document.getElementById('detail');
const detailBody = document.getElementById('detail-body');

function t(r) {
  if (lang === 'ar') return r.titleAr || r.title;
  return r.title;
}
function ingredients(r) {
  if (lang === 'ar') return r.ingredientsAr && r.ingredientsAr.length ? r.ingredientsAr : r.ingredients;
  return r.ingredients || [];
}
function steps(r) {
  if (lang === 'ar') return r.stepsAr && r.stepsAr.length ? r.stepsAr : r.steps;
  return r.steps || [];
}
function saveFavs() { localStorage.setItem('chefplus-fav', JSON.stringify([...favourites])); }

function filtered() {
  const q = query.trim().toLowerCase();
  return recipes.filter(r => {
    if (favOnly && !favourites.has(String(r.id))) return false;
    if (category !== 'Toutes' && r.category !== category) return false;
    if (!q) return true;
    return [r.title, r.titleOriginal, r.titleAr, r.category, r.country, r.area, r.wilaya, (r.goals || []).join(' ')]
      .filter(Boolean).join(' ').toLowerCase().includes(q);
  });
}

function renderCategories() {
  const cats = ['Toutes', ...new Set(recipes.map(r => r.category).filter(Boolean))].sort((a, b) => a === 'Toutes' ? -1 : b === 'Toutes' ? 1 : a.localeCompare(b, 'fr'));
  catsEl.innerHTML = '';
  cats.forEach(c => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = c;
    b.className = c === category ? 'active' : '';
    b.onclick = () => { category = c; renderCategories(); render(); };
    catsEl.appendChild(b);
  });
}

function render() {
  const list = filtered();
  countEl.textContent = lang === 'ar'
    ? `${list.length} وصفة من أصل ${recipes.length}`
    : `${list.length} recette(s) sur ${recipes.length}`;
  emptyEl.hidden = list.length > 0;
  grid.innerHTML = '';
  list.slice(0, 200).forEach(r => {
    const card = document.createElement('article');
    card.className = 'card';
    card.tabIndex = 0;
    const isFav = favourites.has(String(r.id));
    card.innerHTML = `
      <button class="fav" type="button" aria-label="Favori">${isFav ? '♥' : '♡'}</button>
      <h3></h3>
      <p class="meta"></p>
      <div class="tags"></div>`;
    card.querySelector('h3').textContent = t(r);
    card.querySelector('.meta').textContent = [r.category, r.country || r.area, r.wilaya].filter(Boolean).join(' • ')
      + (r.baseServings ? ` • ${r.baseServings} pers.` : '');
    const tags = card.querySelector('.tags');
    (r.goals || []).forEach(g => { const s = document.createElement('span'); s.className = 'tag'; s.textContent = g; tags.appendChild(s); });
    if (r.nutritionPerPortion && r.nutritionPerPortion.kcal) {
      const s = document.createElement('span'); s.className = 'tag'; s.textContent = `${r.nutritionPerPortion.kcal} kcal / portion`; tags.appendChild(s);
    }
    card.querySelector('.fav').onclick = (e) => {
      e.stopPropagation();
      const id = String(r.id);
      favourites.has(id) ? favourites.delete(id) : favourites.add(id);
      saveFavs(); render();
    };
    const open = () => showDetail(r);
    card.onclick = open;
    card.onkeydown = (e) => { if (e.key === 'Enter') open(); };
    grid.appendChild(card);
  });
  if (list.length > 200) {
    const p = document.createElement('p');
    p.className = 'count';
    p.textContent = lang === 'ar' ? 'يتم عرض أول 200 نتيجة — حدّد بحثك.' : '200 premiers résultats affichés — affinez votre recherche.';
    grid.appendChild(p);
  }
}

function showDetail(r) {
  const n = r.nutritionPerPortion || {};
  const ing = ingredients(r).map(i => `<li>${escapeHtml(i.measure ? i.measure + ' — ' : '')}${escapeHtml(i.name)}</li>`).join('');
  const st = steps(r).map(s => `<li>${escapeHtml(s)}</li>`).join('');
  detailBody.innerHTML = `
    <h2></h2>
    <p class="meta">${escapeHtml([r.category, r.country || r.area, r.wilaya].filter(Boolean).join(' • '))}</p>
    ${r.youtube ? `<p><a href="${escapeHtml(r.youtube)}" target="_blank" rel="noopener">▶ Voir la vidéo</a></p>` : ''}
    <div class="nutri">
      ${nutriCell(n.kcal, lang === 'ar' ? 'سعرة' : 'kcal')}
      ${nutriCell(n.protein, lang === 'ar' ? 'بروتين (غ)' : 'protéines (g)')}
      ${nutriCell(n.carbs, lang === 'ar' ? 'كربوهيدرات (غ)' : 'glucides (g)')}
      ${nutriCell(n.fat, lang === 'ar' ? 'دهون (غ)' : 'lipides (g)')}
    </div>
    <p>${lang === 'ar' ? 'الحصص' : 'Portions'} : ${r.baseServings || '—'}</p>
    <h3>${lang === 'ar' ? 'المكوّنات' : 'Ingrédients'}</h3><ul>${ing || '<li>—</li>'}</ul>
    <h3>${lang === 'ar' ? 'الخطوات' : 'Étapes'}</h3><ol>${st || '<li>—</li>'}</ol>`;
  detailBody.querySelector('h2').textContent = t(r);
  dialog.showModal();
}
function nutriCell(v, label) { return v == null ? '' : `<div><strong>${v}</strong><span>${label}</span></div>`; }
function escapeHtml(s) { return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

function setLang(l) {
  lang = l;
  document.documentElement.lang = l === 'ar' ? 'ar' : 'fr';
  document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
  document.getElementById('lang-fr').classList.toggle('active', l === 'fr');
  document.getElementById('lang-ar').classList.toggle('active', l === 'ar');
  document.getElementById('hero-title').textContent = l === 'ar' ? '453 وصفة موثّقة' : '453 recettes vérifiées';
  document.getElementById('hero-sub').textContent = l === 'ar'
    ? 'بالفرنسية والإنجليزية والعربية — منها 54 وصفة جزائرية من 33 ولاية. بدون لحم خنزير.'
    : 'Français, anglais et arabe — dont 54 recettes algériennes de 33 wilayas. Sans porc.';
  searchEl.placeholder = l === 'ar' ? 'ابحث عن وصفة… مثال: كسكس، شوربة، طاجين' : 'Rechercher une recette… ex. couscous, chorba, tajine';
  render();
}

document.getElementById('lang-fr').onclick = () => setLang('fr');
document.getElementById('lang-ar').onclick = () => setLang('ar');
document.getElementById('close').onclick = () => dialog.close();
dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
searchEl.addEventListener('input', () => { query = searchEl.value; render(); });
document.getElementById('fav-only').onclick = (e) => {
  favOnly = !favOnly;
  e.currentTarget.setAttribute('aria-pressed', String(favOnly));
  render();
};

fetch('data/recipes.json')
  .then(r => r.json())
  .then(d => { recipes = d.recipes || d; renderCategories(); render(); })
  .catch(() => {
    grid.innerHTML = '<p class="empty">Impossible de charger data/recipes.json — ouvrez le site avec un petit serveur local : <code>python3 -m http.server 8000</code></p>';
  });
