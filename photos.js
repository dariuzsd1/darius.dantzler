/* photos.js: the school photos, one set per gallery, and the full-size viewer.
   Used by Education-Gallery.html and Chronology.html. To add one, put
   name.jpg (1600px long edge) and name-sm.jpg (800px) in
   assets/<set name>, then add a line here.
   caption and alt are English; de, fr and es are [caption, alt]. */
window.PHOTO_SETS = {
nsliy: [
  {"file": "red-square", "w": 1600, "h": 1202, "caption": "Red Square", "alt": "Selfie on wet cobblestones in Red Square, with St. Basil's Cathedral, the Spasskaya Tower and Lenin's Mausoleum behind", "de": ["Roter Platz", "Selfie auf dem nassen Pflaster des Roten Platzes, dahinter die Basilius-Kathedrale, der Spasski-Turm und das Lenin-Mausoleum"], "fr": ["La place Rouge", "Selfie sur les pavés mouillés de la place Rouge, avec la cathédrale Saint-Basile, la tour Spasskaïa et le mausolée de Lénine derrière"], "es": ["La Plaza Roja", "Selfie sobre los adoquines mojados de la Plaza Roja, con la catedral de San Basilio, la torre Spásskaya y el mausoleo de Lenin detrás"]},
  {"file": "st-basils", "w": 1200, "h": 1600, "caption": "St. Basil's Cathedral", "alt": "Crouching on the painted lines of Red Square in aviator sunglasses, St. Basil's Cathedral behind", "de": ["Basilius-Kathedrale", "In der Hocke mit Pilotenbrille auf den Markierungen des Roten Platzes, dahinter die Basilius-Kathedrale"], "fr": ["La cathédrale Saint-Basile", "Accroupi en lunettes d'aviateur sur les lignes peintes de la place Rouge, la cathédrale Saint-Basile derrière"], "es": ["La catedral de San Basilio", "En cuclillas con gafas de aviador sobre las líneas pintadas de la Plaza Roja, con la catedral de San Basilio detrás"]},
  {"file": "marigolds", "w": 1600, "h": 1200, "caption": "Marigolds by the State Historical Museum", "alt": "Orange marigolds in focus, with a Kremlin tower and the red State Historical Museum blurred behind", "de": ["Tagetes am Staatlichen Historischen Museum", "Orangefarbene Tagetes im Fokus, unscharf dahinter ein Kremlturm und das rote Staatliche Historische Museum"], "fr": ["Œillets d'Inde devant le Musée historique d'État", "Des œillets d'Inde orange au premier plan, une tour du Kremlin et le Musée historique d'État rouge flous derrière"], "es": ["Tagetes junto al Museo Estatal de Historia", "Tagetes naranjas enfocados, con una torre del Kremlin y el rojo Museo Estatal de Historia desenfocados detrás"]},
  {"file": "bolshoi", "w": 1200, "h": 1600, "caption": "The Bolshoi Theatre", "alt": "Standing in the square in front of the white columns of the Bolshoi Theatre", "de": ["Das Bolschoi-Theater", "Auf dem Platz vor den weißen Säulen des Bolschoi-Theaters"], "fr": ["Le théâtre Bolchoï", "Debout sur la place devant les colonnes blanches du théâtre Bolchoï"], "es": ["El teatro Bolshói", "De pie en la plaza, ante las columnas blancas del teatro Bolshói"]},
  {"file": "peter-the-great", "w": 1200, "h": 1600, "caption": "Peter the Great, on the Moskva", "alt": "The Peter the Great statue, a figure at the wheel of a ship on a tall column, dark against a cloudy sky", "de": ["Peter der Große an der Moskwa", "Das Denkmal Peters des Großen, eine Figur am Steuer eines Schiffs auf einer hohen Säule, dunkel vor bewölktem Himmel"], "fr": ["Pierre le Grand, sur la Moskova", "La statue de Pierre le Grand, une figure à la barre d'un navire sur une haute colonne, sombre sur un ciel nuageux"], "es": ["Pedro el Grande, en el Moscova", "La estatua de Pedro el Grande, una figura al timón de un barco sobre una alta columna, oscura contra un cielo nublado"]},
  {"file": "red-chair", "w": 1200, "h": 1600, "caption": "A chair built for someone bigger", "alt": "Sitting on a giant red chair in a yellow floral shirt and orange sunglasses, feet well off the ground", "de": ["Ein Stuhl für jemand Größeren", "Auf einem riesigen roten Stuhl, in gelbem Blumenhemd und orangefarbener Sonnenbrille, die Füße weit über dem Boden"], "fr": ["Une chaise pour quelqu'un de plus grand", "Assis sur une chaise rouge géante, en chemise jaune à fleurs et lunettes de soleil orange, les pieds loin du sol"], "es": ["Una silla para alguien más grande", "Sentado en una silla roja gigante, con camisa amarilla de flores y gafas de sol naranjas, los pies lejos del suelo"]},
  {"file": "painted-gallery", "w": 1200, "h": 1600, "caption": "Inside St. Basil's", "alt": "Sitting at the top of worn stone steps under a vaulted ceiling painted with flowers", "de": ["In der Basilius-Kathedrale", "Oben auf abgetretenen Steinstufen, unter einem mit Blumen bemalten Gewölbe"], "fr": ["À l'intérieur de Saint-Basile", "Assis en haut de marches de pierre usées, sous une voûte peinte de fleurs"], "es": ["Dentro de San Basilio", "Sentado en lo alto de unos escalones de piedra gastados, bajo una bóveda pintada con flores"]},
  {"file": "vintage-car", "w": 1200, "h": 1600, "caption": "Vintage car, painted Kremlin", "alt": "Laughing with one hand on the door of a black vintage car, in front of a mural of the Kremlin", "de": ["Oldtimer, gemalter Kreml", "Lachend mit einer Hand an der Tür eines schwarzen Oldtimers, vor einem Wandbild des Kremls"], "fr": ["Voiture ancienne, Kremlin peint", "En train de rire, une main sur la portière d'une voiture ancienne noire, devant une fresque du Kremlin"], "es": ["Coche antiguo, Kremlin pintado", "Riendo, con una mano en la puerta de un coche antiguo negro, ante un mural del Kremlin"]},
  {"file": "mushroom", "w": 1200, "h": 1600, "caption": "A very large mushroom", "alt": "Holding up a wild mushroom wider than a hand, in the woods", "de": ["Ein sehr großer Pilz", "Ein Waldpilz, breiter als eine Hand, in die Kamera gehalten"], "fr": ["Un très gros champignon", "Un champignon sauvage plus large qu'une main, brandi dans les bois"], "es": ["Una seta muy grande", "Una seta silvestre más ancha que una mano, sostenida en alto en el bosque"]},
  {"file": "pine-forest", "w": 1600, "h": 1200, "caption": "Morning in a Pine Forest, Ivan Shishkin", "alt": "Shishkin's painting of a bear and three cubs climbing a fallen pine, in a carved gilt frame", "de": ["Morgen in einem Kiefernwald, Iwan Schischkin", "Schischkins Gemälde einer Bärin mit drei Jungen auf einer umgestürzten Kiefer, in einem geschnitzten Goldrahmen"], "fr": ["Un matin dans une forêt de pins, Ivan Chichkine", "Le tableau de Chichkine : une ourse et trois oursons sur un pin tombé, dans un cadre doré sculpté"], "es": ["Mañana en un bosque de pinos, Iván Shishkin", "El cuadro de Shishkin de una osa y tres oseznos sobre un pino caído, en un marco dorado tallado"]},
  {"file": "victory-museum", "w": 1600, "h": 1200, "caption": "Hall of Remembrance, Victory Museum", "alt": "White marble sculpture of a mother mourning a fallen soldier, under strands of lights and glass beads", "de": ["Halle des Gedenkens, Siegesmuseum", "Weiße Marmorskulptur einer Mutter, die um einen gefallenen Soldaten trauert, unter Lichterketten und Glasperlen"], "fr": ["Salle du Souvenir, musée de la Victoire", "Sculpture en marbre blanc d'une mère pleurant un soldat tombé, sous des fils de lumières et de perles de verre"], "es": ["Sala de la Memoria, Museo de la Victoria", "Escultura de mármol blanco de una madre que llora a un soldado caído, bajo hileras de luces y cuentas de vidrio"]},
  {"file": "presentation", "w": 1152, "h": 864, "caption": "Class presentation: where do Muscovites spend the weekend?", "alt": "Standing beside a projected slide in Russian listing the park, the dacha and home, with a camera on a tripod recording", "de": ["Referat im Kurs: Wo verbringen Moskauer das Wochenende?", "Neben einer projizierten russischen Folie mit den Antworten Park, Datscha und Zuhause, davor eine Kamera auf einem Stativ"], "fr": ["Exposé en classe : où les Moscovites passent-ils le week-end ?", "Debout près d'une diapositive en russe qui cite le parc, la datcha et la maison, une caméra sur trépied devant"], "es": ["Presentación en clase: ¿dónde pasan los moscovitas el fin de semana?", "De pie junto a una diapositiva en ruso que enumera el parque, la dacha y la casa, con una cámara en un trípode delante"]}
],
umgc: [
  {"file": "viewfinder", "w": 990, "h": 1600, "caption": "Before the seats filled", "alt": "Seen on a video camera's screen: leaning toward the lens in cap and gown, rows of empty chairs behind", "de": ["Bevor sich die Reihen füllten", "Auf dem Display einer Videokamera: in Talar und Doktorhut zur Linse gebeugt, dahinter leere Stuhlreihen"], "fr": ["Avant que la salle se remplisse", "Sur l'écran d'une caméra : en toge et toque, penché vers l'objectif, des rangées de chaises vides derrière"], "es": ["Antes de que se llenara la sala", "En la pantalla de una cámara: con toga y birrete, inclinado hacia el objetivo, con filas de sillas vacías detrás"]},
  {"file": "seal", "w": 1600, "h": 1200, "caption": "Class of 2023", "alt": "In cap and gown, one leg kicked up, holding on to a large gold University of Maryland Global Campus seal beside 2023 balloons", "de": ["Abschlussjahrgang 2023", "In Talar und Doktorhut, ein Bein angewinkelt, an einem großen goldenen Siegel des University of Maryland Global Campus, daneben Ballons mit der Zahl 2023"], "fr": ["Promotion 2023", "En toge et toque, une jambe levée, accroché à un grand sceau doré de l'University of Maryland Global Campus, près de ballons 2023"], "es": ["Promoción de 2023", "Con toga y birrete, una pierna levantada, agarrado a un gran sello dorado de University of Maryland Global Campus, junto a globos con el 2023"]},
  {"file": "diploma", "w": 1200, "h": 1600, "caption": "Diploma in hand", "alt": "On stage in cap and gown, smiling and holding a red diploma folder with a university official in red robes", "de": ["Das Diplom in der Hand", "Auf der Bühne in Talar und Doktorhut, lächelnd, mit roter Diplommappe neben einem Vertreter der Universität in roter Robe"], "fr": ["Le diplôme en main", "Sur scène en toge et toque, souriant, une pochette de diplôme rouge en main, avec un responsable de l'université en robe rouge"], "es": ["Con el diploma en la mano", "En el escenario con toga y birrete, sonriendo, con una carpeta roja de diploma junto a un representante de la universidad en toga roja"]},
  {"file": "pointing", "w": 1200, "h": 1600, "caption": "One for the camera", "alt": "Pointing at the camera while taking the red diploma folder on stage", "de": ["Einer für die Kamera", "Zeigt in die Kamera, während die rote Diplommappe auf der Bühne überreicht wird"], "fr": ["Un geste pour la caméra", "Le doigt pointé vers l'objectif en recevant la pochette de diplôme rouge sur scène"], "es": ["Un gesto para la cámara", "Señalando a la cámara mientras recibe la carpeta roja del diploma en el escenario"]}
]
};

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

  var SETS = window.PHOTO_SETS, set, photos, dlg, img, cap, at = 0;
  function T(key, def) { return (window.ddsI18n && window.ddsI18n.t(key)) || def; }
  function words(p) { return p[window.ddsI18n && window.ddsI18n.lang] || [p.caption, p.alt]; }
  function relabel() {
    document.querySelectorAll('[data-photo]').forEach(function (fig) {
      var w = words(SETS[fig.dataset.set][fig.dataset.photo]);
      fig.querySelector('img').alt = w[1];
      fig.querySelector('figcaption').textContent = w[0];
    });
  }
  document.addEventListener('DOMContentLoaded', relabel);
  window.addEventListener('ddslangchange', relabel);
  function show(i) {
    at = (i + photos.length) % photos.length;
    var p = photos[at];
    img.src = 'assets/' + set + '/' + p.file + '.jpg';
    img.alt = words(p)[1];
    cap.textContent = words(p)[0] + ' · ' + (at + 1) + ' / ' + photos.length;
  }
  function build() {
    dlg = document.createElement('dialog');
    dlg.className = 'pv';
    dlg.innerHTML = '<img alt=""><div class="pv-bar"><button type="button">←</button>'
      + '<p class="pv-cap" aria-live="polite"></p><button type="button">→</button>'
      + '<button type="button">✕</button></div>';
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

  /* a figure with a button that opens the viewer at photo i of a set */
  window.photoFigure = function (name, i) {
    var p = SETS[name][i], fig = document.createElement('figure');
    fig.dataset.set = name;
    fig.dataset.photo = i;
    fig.style.setProperty('--r', (p.w / p.h).toFixed(4));
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'photo-btn';
    var im = document.createElement('img');
    im.loading = 'lazy'; im.width = p.w; im.height = p.h; im.alt = p.alt;
    im.src = 'assets/' + name + '/' + p.file + '-sm.jpg';
    btn.appendChild(im);
    btn.addEventListener('click', function () {
      if (!dlg) build();
      dlg.setAttribute('aria-label', T('pv.label', 'Photo viewer'));
      [T('pv.prev', 'Previous photo'), T('pv.next', 'Next photo'), T('pv.close', 'Close')].forEach(function (l, n) {
        dlg.querySelectorAll('button')[n].setAttribute('aria-label', l);
      });
      set = name; photos = SETS[name];
      show(i); dlg.showModal();
      document.documentElement.style.overflow = 'hidden';
    });
    var fc = document.createElement('figcaption');
    fc.textContent = p.caption;
    fig.appendChild(btn); fig.appendChild(fc);
    return fig;
  };
})();
