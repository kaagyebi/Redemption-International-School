(() => {
const S = window.SCHOOL || {};
const $ = id => document.getElementById(id);
const all = s => [...document.querySelectorAll(s)];
const icon = (el, name) => el.querySelector('use').setAttribute('href', '#i-' + name);
const make = (tag, props = {}, ...kids) => { const el = Object.assign(document.createElement(tag), props); el.append(...kids); return el; };

/* Menu */
const menu = open => { $('nav').classList.toggle('open', open); $('burger').setAttribute('aria-expanded', open); icon($('burger'), open ? 'x' : 'list'); };
$('burger').onclick = () => menu(!$('nav').classList.contains('open'));
addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });
$('nav').addEventListener('click', e => { if (e.target.closest('a')) menu(false); });

/* Details from school.js */
const nums = S.numbers || {};
if ($('pupils') && nums.pupils) $('pupils').textContent = nums.pupils + ' pupils';
if ($('nums')) for (const key of ['pupils', 'teachers', 'parents', 'years']) if (nums[key]) $('nums').append(make('p', {}, make('b', { textContent: nums[key] }), key));
if ($('teachers')) {
  if (S.teachers?.length) for (const t of S.teachers) {
    const img = make('img', { src: 'assets/img/' + t.photo, alt: '', loading: 'lazy' }); img.style.objectPosition = t.focus || '50% 0';
    $('teachers').append(make('div', {}, img, make('h3', { textContent: t.name }), make('p', { textContent: t.role })));
  } else $('teachers').closest('section').hidden = true;
}
if ($('c-phone')) {
  $('c-phone').replaceChildren(S.phone ? make('a', { href: 'tel:' + S.phone.replace(/[^+\d]/g, ''), textContent: S.phone }) : 'Number coming soon');
  $('c-email').replaceChildren(make('a', { href: 'mailto:' + S.email, textContent: S.email }));
  $('c-address').textContent = S.address; $('c-hours').textContent = S.hours;
}

/* A school day */
if ($('times')) {
  const day = [
    ['Arrival', 'Greetings at the gate, then assembly and prayers.'],
    ['First lessons', 'Reading and maths while minds are fresh.'],
    ['Break', 'A snack, then time to play outside.'],
    ['Discovery', 'Science, with plenty to touch and try.'],
    ['Lunch', 'A meal together in the cafeteria.'],
    ['Afternoon', 'Languages, history or computing.'],
    ['Clubs', 'Sport, music and culture.'],
    ['Home time', 'A word with parents at the gate.']
  ];
  let at = 0, timer = 0;
  $('times').replaceChildren(...day.map(d => make('button', { type: 'button', textContent: d[0] })));
  const buttons = all('#times button');
  const show = i => { at = i; $('when').textContent = day[i][0]; $('what').textContent = day[i][1]; buttons.forEach((b, n) => b.setAttribute('aria-pressed', n === i)); };
  const stop = () => { clearInterval(timer); timer = 0; icon($('play'), 'play'); $('play').setAttribute('aria-label', 'Play the school day'); };
  buttons.forEach((b, i) => b.onclick = () => { stop(); show(i); });
  $('play').onclick = () => {
    if (timer) return stop();
    show(at === day.length - 1 ? 0 : at); icon($('play'), 'pause'); $('play').setAttribute('aria-label', 'Pause');
    timer = setInterval(() => { show(at + 1); if (at === day.length - 1) stop(); }, 2400);
  };
  show(0);
}

/* Quiz */
if ($('qt')) {
  const quiz = [
    ['True or false? These pupils are using a telescope', false, 'It is a microscope, for seeing very small things.', 'science-lab.jpg', 'Pupils in blue uniforms gathered round an instrument in the science lab'],
    ['True or false? You can borrow books from a library', true, 'Take one home, read it, then bring it back.', 'library.jpg', 'Rows of library shelves full of books'],
    ['True or false? Clean gloves protect both people in first aid', true, 'They protect you and the person you are helping.', 'health-safety.jpg', 'First aid supplies laid out on a table']
  ];
  let q = 0;
  const ask = () => {
    $('qn').textContent = 'Question ' + (q + 1); $('qt').textContent = quiz[q][0]; $('qi').src = 'assets/img/' + quiz[q][3]; $('qi').alt = quiz[q][4];
    $('res').className = 'res'; icon($('res'), 'paper-plane-tilt'); $('rt').textContent = 'Your turn. Tap the tick for true or the cross for false.'; $('next').hidden = true;
    for (const b of [$('yes'), $('no')]) { b.disabled = false; b.className = ''; }
  };
  const answer = v => {
    const right = v === quiz[q][1];
    $('res').className = right ? 'res' : 'res no'; icon($('res'), right ? 'check-circle' : 'x-circle');
    $('rt').textContent = (right ? 'Correct. ' : 'Not quite. ') + quiz[q][2]; $(v ? 'yes' : 'no').className = 'pick';
    $('yes').disabled = $('no').disabled = true; $('next').textContent = q === quiz.length - 1 ? 'Again' : 'Next'; $('next').hidden = false;
  };
  $('yes').onclick = () => answer(true); $('no').onclick = () => answer(false);
  $('next').onclick = () => { q = (q + 1) % quiz.length; ask(); $('yes').focus(); };
}

/* Example gradebook */
if ($('marks')) {
  const rows = [['Reading', '#1c2bb5', [72, 84]], ['Maths', '#f58220', [65, 78]], ['Science', '#1f9d6e', [80, 85]], ['Computing', '#d42c10', [70, 75]]];
  $('marks').innerHTML = rows.map(r => `<div class="row1" style="--c:${r[1]}"><span>${r[0]}</span><i></i><b></b></div>`).join('');
  const term = t => {
    all('#marks .row1').forEach((el, i) => { el.style.setProperty('--v', rows[i][2][t] + '%'); el.querySelector('b').textContent = rows[i][2][t]; });
    all('[data-term]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.term === t));
  };
  all('[data-term]').forEach(b => b.onclick = () => term(+b.dataset.term)); term(0);
}

/* Messages beside the Head of School */
if ($('more')) {
  const head = S.head ? [S.head, 'Head of School'] : ['Head of School', 'Redemption International School'];
  const quotes = [
    ['“We believe every child deserves a place to grow, explore and shine. I warmly invite you to visit our campus and experience the Redemption family for yourself.”', ...head],
    ['“We are committed to nurturing not just academic excellence, but also character, creativity and compassion.”', ...head],
    ['To be a leading basic school shaping confident, godly young people who contribute meaningfully to society.', 'Our vision', 'What we are working towards']
  ];
  let n = 0;
  const show = () => { $('quote').textContent = quotes[n][0]; $('by').replaceChildren(quotes[n][1], make('small', { textContent: quotes[n][2] })); };
  $('more').onclick = () => { n = (n + 1) % quotes.length; show(); }; show();
}

/* Gallery */
if ($('wall')) {
  const photos = S.gallery || []; let pic = 0;
  photos.forEach((p, i) => $('wall').append(make('button', { type: 'button', onclick: () => { see(i); $('big').showModal(); } }, make('img', { src: 'assets/img/' + p[0], alt: p[1], width: p[2], height: p[3], loading: i < 6 ? 'eager' : 'lazy' }))));
  const see = i => { pic = (i + photos.length) % photos.length; $('big-img').src = 'assets/img/' + photos[pic][0]; $('big-img').alt = $('big-cap').textContent = photos[pic][1]; };
  $('big-close').onclick = () => $('big').close();
  $('big').onclick = e => { if (e.target === $('big')) $('big').close(); };
  $('big').onkeydown = e => { if (e.key === 'ArrowRight') see(pic + 1); if (e.key === 'ArrowLeft') see(pic - 1); };
}

/* Enquiry: the page writes the message and the visitor sends it by email or WhatsApp */
if ($('ask')) {
  const topic = new URLSearchParams(location.search).get('about');
  if (topic && [...$('ask-topic').options].some(o => o.value === topic)) $('ask-topic').value = topic;
  $('ask').onsubmit = e => {
    e.preventDefault();
    const need = { 'ask-name': 'Please add your name.', 'ask-reach': 'Please add a phone number or email so we can reply.', 'ask-message': 'Please write a short message.' };
    const bad = Object.keys(need).find(id => !$(id).value.trim());
    $('ask-err').hidden = !bad;
    if (bad) { $('ask-err').textContent = need[bad]; $('ready').hidden = true; return $(bad).focus(); }
    const about = $('ask-topic').selectedOptions[0].text;
    const text = `${$('ask-message').value.trim()}\n\nChild’s class: ${$('ask-class').value}\nName: ${$('ask-name').value.trim()}\nReply to: ${$('ask-reach').value.trim()}`;
    $('ready-text').textContent = text;
    $('ready-mail').href = `mailto:${S.email}?subject=${encodeURIComponent(about)}&body=${encodeURIComponent(text)}`;
    $('ready-wa').hidden = !S.whatsapp;
    if (S.whatsapp) $('ready-wa').href = `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(about + '\n\n' + text)}`;
    $('ready').hidden = false; $('ready-copy').textContent = 'Copy message'; $('ready').focus();
  };
  $('ready-copy').onclick = async e => {
    try { await navigator.clipboard.writeText($('ready-text').textContent); e.target.textContent = 'Copied'; }
    catch { getSelection().selectAllChildren($('ready-text')); e.target.textContent = 'Selected, now copy it'; }
  };
}

/* Newsletter */
$('sub').onsubmit = e => {
  e.preventDefault();
  const field = $('sub-email'), said = $('said'); said.hidden = false;
  if (!field.value || !field.checkValidity()) { said.textContent = 'Please enter a full email address.'; return field.focus(); }
  said.replaceChildren('One more step: ', make('a', { href: `mailto:${S.email}?subject=Newsletter&body=${encodeURIComponent('Please add me to the newsletter: ' + field.value)}`, textContent: 'email ' + S.email }), ' to join the list.');
};
})();
