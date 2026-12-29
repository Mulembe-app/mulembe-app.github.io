// The contents: the part you read is open and its line is marked. The field on top finds a topic by any word in it.
(function () {
  var toc = document.querySelector('.guide .toc'), small = matchMedia('(max-width: 920px)');
  var field = toc.querySelector('input'), none = toc.querySelector('.none'), links = {}, current;
  if (small.matches) toc.open = false;
  small.addEventListener('change', function () { toc.open = !small.matches; });
  var groups = [].slice.call(toc.querySelectorAll('.group'));
  function open(group, on) { group.classList.toggle('on', on); group.firstElementChild.setAttribute('aria-expanded', on); }
  groups.forEach(function (g) { g.firstElementChild.addEventListener('click', function () { open(g, !g.classList.contains('on')); }); });
  toc.querySelectorAll('a').forEach(function (a) {
    var section = document.getElementById(a.hash.slice(1));
    links[a.hash.slice(1)] = a;
    a.words = section ? section.textContent.toLowerCase() : a.textContent.toLowerCase();
    a.addEventListener('click', function () { if (small.matches) toc.open = false; });
  });
  function mark(id) {
    var a = links[id];
    if (!a || a === current) return;
    if (current) current.removeAttribute('aria-current');
    a.setAttribute('aria-current', 'true');
    if (!field.value) groups.forEach(function (g) { open(g, g.contains(a)); });
    current = a;
  }
  var seen = new IntersectionObserver(function (list) { list.forEach(function (e) { if (e.isIntersecting) mark(e.target.id); }); }, { rootMargin: '-90px 0px -70% 0px' });
  document.querySelectorAll('.guide section.topic').forEach(function (s) { seen.observe(s); });
  open(groups[0], true);
  field.addEventListener('input', function () {
    var words = field.value.toLowerCase().split(/\s+/).filter(Boolean), found = 0;
    groups.forEach(function (g) {
      var here = 0;
      g.querySelectorAll('a').forEach(function (a) {
        var hit = words.every(function (w) { return a.words.indexOf(w) >= 0; });
        a.parentNode.hidden = !hit; if (hit) here++;
      });
      g.hidden = !here; found += here;
      open(g, words.length ? here > 0 : !!current && g.contains(current));
    });
    none.hidden = found > 0;
  });
})();
