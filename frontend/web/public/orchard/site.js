// 手机导航和滚动时的顶栏颜色
const get = selector => document.querySelector(selector);
function updateHeader(){
  get('header').classList.toggle('solid', scrollY > 40);
}
updateHeader();
window.addEventListener('scroll',updateHeader);
function toggleMenu(open){
  get('nav').classList.toggle('open',open);
  get('#menu').setAttribute('aria-expanded',String(open));
}
get('#menu').onclick = () => toggleMenu(!get('nav').classList.contains('open'));
get('header .brand').onclick = get('nav').onclick = () => toggleMenu(false);
document.addEventListener('keydown',e => {if(e.key==='Escape') toggleMenu(false)});

// 旧版首页的栏目链接仍可打开对应的新页面。
const legacyPages = {
  '#about': 'about.html',
  '#story': 'about.html#story',
  '#products': 'products.html',
  '#tech': 'growing.html',
  '#certificates': 'certificates.html',
  '#news': 'news.html'
};
function redirectLegacyPage() {
  if (get('.hero') && Object.hasOwn(legacyPages, location.hash)) {
    location.replace(legacyPages[location.hash]);
  }
}
redirectLegacyPage();
window.addEventListener('hashchange', redirectLegacyPage);