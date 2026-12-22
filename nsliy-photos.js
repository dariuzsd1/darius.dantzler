/* nsliy-photos.js: the NSLI-Y Moscow photos, 2019, and the full-size viewer.
   Used by Education-Gallery.html and Chronology.html. To add one, put
   name.jpg (1600px long edge) and name-sm.jpg (800px) in assets/nsliy. */
window.NSLIY_PHOTOS = [
  {"file": "red-square", "w": 1600, "h": 1202, "caption": "Red Square", "alt": "Selfie on wet cobblestones in Red Square, with St. Basil's Cathedral, the Spasskaya Tower and Lenin's Mausoleum behind"},
  {"file": "st-basils", "w": 1200, "h": 1600, "caption": "St. Basil's Cathedral", "alt": "Crouching on the painted lines of Red Square in aviator sunglasses, St. Basil's Cathedral behind"},
  {"file": "marigolds", "w": 1600, "h": 1200, "caption": "Marigolds by the State Historical Museum", "alt": "Orange marigolds in focus, with a Kremlin tower and the red State Historical Museum blurred behind"},
  {"file": "bolshoi", "w": 1200, "h": 1600, "caption": "The Bolshoi Theatre", "alt": "Standing in the square in front of the white columns of the Bolshoi Theatre"},
  {"file": "peter-the-great", "w": 1200, "h": 1600, "caption": "Peter the Great, on the Moskva", "alt": "The Peter the Great statue, a figure at the wheel of a ship on a tall column, dark against a cloudy sky"},
  {"file": "red-chair", "w": 1200, "h": 1600, "caption": "A chair built for someone bigger", "alt": "Sitting on a giant red chair in a yellow floral shirt and orange sunglasses, feet well off the ground"},
  {"file": "painted-gallery", "w": 1200, "h": 1600, "caption": "Inside St. Basil's", "alt": "Sitting at the top of worn stone steps under a vaulted ceiling painted with flowers"},
  {"file": "vintage-car", "w": 1200, "h": 1600, "caption": "Vintage car, painted Kremlin", "alt": "Laughing with one hand on the door of a black vintage car, in front of a mural of the Kremlin"},
  {"file": "mushroom", "w": 1200, "h": 1600, "caption": "A very large mushroom", "alt": "Holding up a wild mushroom wider than a hand, in the woods"},
  {"file": "pine-forest", "w": 1600, "h": 1200, "caption": "Morning in a Pine Forest, Ivan Shishkin", "alt": "Shishkin's painting of a bear and three cubs climbing a fallen pine, in a carved gilt frame"},
  {"file": "victory-museum", "w": 1600, "h": 1200, "caption": "Hall of Remembrance, Victory Museum", "alt": "White marble sculpture of a mother mourning a fallen soldier, under strands of lights and glass beads"},
  {"file": "presentation", "w": 1152, "h": 864, "caption": "Class presentation: where do Muscovites spend the weekend?", "alt": "Standing beside a projected slide in Russian listing the park, the dacha and home, with a camera on a tripod recording"}
];

(function () {
  var css = '.photo-btn{display:block;width:100%;padding:0;border:1px solid rgba(20,20,20,.16);border-radius:12px;overflow:hidden;background:rgba(20,20,20,.05);cursor:zoom-in;box-shadow:0 6px 18px rgba(20,20,20,.07)}'
    + '.photo-btn img{display:block;width:100%;height:100%;object-fit:cover}'
    + '.photo-btn:focus-visible,.pv button:focus-visible{outline:3px solid var(--dds-color-accent);outline-offset:3px}'
    + '.pv{width:100vw;height:100vh;height:100dvh;max-width:none;max-height:none;margin:0;padding:18px;border:0;background:rgba(20,20,20,.94);color:#f5f3ec}'
    + '.pv[open]{display:grid;grid-template-rows:minmax(0,1fr) auto;gap:14px}'
    + '.pv img{width:100%;height:100%;object-fit:contain;min-height:0}'
    + '.pv-bar{display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap}'
    + '.pv-cap{font-family:var(--dds-font-sans);font-size:.95rem;line-height:1.4;margin:0;text-align:center;flex:0 1 520px}'
    + '.pv button{width:44px;height:44px;border-radius:999px;border:1px solid rgba(245,243,236,.4);background:transparent;color:inherit;font-size:1.2rem;line-height:1;cursor:pointer}'
    + '.pv button:hover{background:#f5f3ec;color:#141414}'
    + '@media(max-width:560px){.pv-cap{order:-1;flex-basis:100%}}';
  document.head.appendChild(document.createElement('style')).textContent = css;

  var photos = window.NSLIY_PHOTOS, dlg, img, cap, at = 0;
  function show(i) {
    at = (i + photos.length) % photos.length;
    var p = photos[at];
    img.src = 'assets/nsliy/' + p.file + '.jpg';
    img.alt = p.alt;
    cap.textContent = p.caption + ' · ' + (at + 1) + ' / ' + photos.length;
  }
  function build() {
    dlg = document.createElement('dialog');
    dlg.className = 'pv';
    dlg.setAttribute('aria-label', 'Photo viewer');
    dlg.innerHTML = '<img alt=""><div class="pv-bar"><button type="button" aria-label="Previous photo">←</button>'
      + '<p class="pv-cap" aria-live="polite"></p><button type="button" aria-label="Next photo">→</button>'
      + '<button type="button" aria-label="Close">✕</button></div>';
    img = dlg.querySelector('img'); cap = dlg.querySelector('.pv-cap');
    var b = dlg.querySelectorAll('button');
    b[0].addEventListener('click', function () { show(at - 1); });
    b[1].addEventListener('click', function () { show(at + 1); });
    b[2].addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', function () { document.documentElement.style.overflow = ''; });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(at - 1);
      if (e.key === 'ArrowRight') show(at + 1);
    });
    document.body.appendChild(dlg);
  }

  /* a figure with a button that opens the viewer at photo i */
  window.nsliyFigure = function (i) {
    var p = photos[i], fig = document.createElement('figure');
    fig.style.setProperty('--r', (p.w / p.h).toFixed(4));
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'photo-btn';
    var im = document.createElement('img');
    im.loading = 'lazy'; im.width = p.w; im.height = p.h; im.alt = p.alt;
    im.src = 'assets/nsliy/' + p.file + '-sm.jpg';
    btn.appendChild(im);
    btn.addEventListener('click', function () {
      if (!dlg) build();
      show(i); dlg.showModal();
      document.documentElement.style.overflow = 'hidden';
    });
    var fc = document.createElement('figcaption');
    fc.textContent = p.caption;
    fig.appendChild(btn); fig.appendChild(fc);
    return fig;
  };
})();
