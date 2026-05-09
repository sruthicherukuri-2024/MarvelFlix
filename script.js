const movies = [
  { id:1,  title:"Iron Man",                        year:2008, phase:"Phase 1", rating:7.9, img:"images/1.jpeg",  cast:"R.Downey Jr, G.Paltrow",    desc:"Tony Stark builds an armored suit and becomes Iron Man."           },
  { id:2,  title:"The Incredible Hulk",             year:2008, phase:"Phase 1", rating:6.7, img:"images/2.jpeg",  cast:"E.Norton, L.Tyler",          desc:"Bruce Banner hunted while searching for a cure."                   },
  { id:3,  title:"Iron Man 2",                      year:2010, phase:"Phase 1", rating:7.0, img:"images/3.jpeg",  cast:"R.Downey Jr, M.Rourke",      desc:"Tony faces a new enemy while battling his own mortality."          },
  { id:4,  title:"Thor",                            year:2011, phase:"Phase 1", rating:7.0, img:"images/4.jpeg",  cast:"C.Hemsworth, N.Portman",     desc:"Arrogant god Thor is banished to Earth to learn humility."         },
  { id:5,  title:"Captain America: First Avenger",  year:2011, phase:"Phase 1", rating:7.0, img:"images/5.jpeg",  cast:"C.Evans, H.Atwell",          desc:"Steve Rogers becomes Captain America in World War II."             },
  { id:6,  title:"The Avengers",                    year:2012, phase:"Phase 1", rating:8.0, img:"images/6.jpeg",  cast:"R.Downey Jr, C.Evans",       desc:"Heroes assemble to stop Loki from conquering Earth."               },
  { id:7,  title:"Iron Man 3",                      year:2013, phase:"Phase 2", rating:7.1, img:"images/7.jpeg",  cast:"R.Downey Jr, G.Paltrow",     desc:"Tony fights the Mandarin and confronts his past."                  },
  { id:8,  title:"Thor: The Dark World",            year:2013, phase:"Phase 2", rating:6.8, img:"images/8.jpeg",  cast:"C.Hemsworth, T.Hiddleston",  desc:"Thor battles the Dark Elves to save the Nine Realms."              },
  { id:9,  title:"Captain America: Winter Soldier", year:2014, phase:"Phase 2", rating:7.7, img:"images/9.jpeg",  cast:"C.Evans, S.Johansson",       desc:"Cap uncovers a conspiracy inside S.H.I.E.L.D."                    },
  { id:10, title:"Guardians of the Galaxy",         year:2014, phase:"Phase 2", rating:8.0, img:"images/10.jpeg", cast:"C.Pratt, Z.Saldana",         desc:"Misfits team up to protect the galaxy from a deadly villain."      },
  { id:11, title:"Avengers: Age of Ultron",         year:2015, phase:"Phase 2", rating:7.3, img:"images/11.jpeg", cast:"R.Downey Jr, C.Evans",       desc:"Tony's AI Ultron turns against all of humanity."                   },
  { id:12, title:"Ant-Man",                         year:2015, phase:"Phase 2", rating:7.3, img:"images/12.jpeg", cast:"P.Rudd, M.Douglas",          desc:"Scott Lang becomes Ant-Man to pull off a crucial heist."           },
  { id:13, title:"Captain America: Civil War",      year:2016, phase:"Phase 3", rating:7.8, img:"images/13.jpeg", cast:"C.Evans, R.Downey Jr",       desc:"Cap and Iron Man clash over the Sokovia Accords."                  },
  { id:14, title:"Doctor Strange",                  year:2016, phase:"Phase 3", rating:7.5, img:"images/14.jpeg", cast:"B.Cumberbatch, T.Swinton",   desc:"A surgeon discovers the world of magic and alternate dimensions."  },
  { id:15, title:"Guardians of the Galaxy Vol. 2",  year:2017, phase:"Phase 3", rating:7.6, img:"images/15.jpeg", cast:"C.Pratt, K.Russell",         desc:"The Guardians unravel the mystery of Peter Quill's father."        },
  { id:16, title:"Spider-Man: Homecoming",          year:2017, phase:"Phase 3", rating:7.4, img:"images/16.jpeg", cast:"T.Holland, M.Keaton",        desc:"Peter Parker juggles school life and being Spider-Man."            },
  { id:17, title:"Thor: Ragnarok",                  year:2017, phase:"Phase 3", rating:7.9, img:"images/17.jpeg", cast:"C.Hemsworth, T.Hiddleston",  desc:"Thor must escape Sakaar and stop Hela destroying Asgard."          },
  { id:18, title:"Black Panther",                   year:2018, phase:"Phase 3", rating:7.3, img:"images/18.jpeg", cast:"C.Boseman, M.B.Jordan",      desc:"T'Challa fights to keep his throne and protect Wakanda."           },
  { id:19, title:"Avengers: Infinity War",          year:2018, phase:"Phase 3", rating:8.4, img:"images/19.jpeg", cast:"R.Downey Jr, J.Brolin",      desc:"Thanos collects the Infinity Stones to wipe out half of life."     },
  { id:20, title:"Ant-Man and the Wasp",            year:2018, phase:"Phase 3", rating:7.0, img:"images/20.jpeg", cast:"P.Rudd, E.Lilly",            desc:"Scott and Hope uncover secrets from the Quantum Realm."            },
  { id:21, title:"Captain Marvel",                  year:2019, phase:"Phase 3", rating:6.8, img:"images/21.jpeg", cast:"B.Larson, S.L.Jackson",      desc:"Carol Danvers becomes one of the universe's most powerful heroes." },
  { id:22, title:"Avengers: Endgame",               year:2019, phase:"Phase 3", rating:8.4, img:"images/22.jpeg", cast:"R.Downey Jr, C.Evans",       desc:"The Avengers time-travel to undo Thanos' devastating Snap."        },
  { id:23, title:"Spider-Man: Far From Home",       year:2019, phase:"Phase 3", rating:7.4, img:"images/23.jpeg", cast:"T.Holland, J.Gyllenhaal",    desc:"Peter Parker faces Mysterio during a European school trip."        },
  { id:24, title:"Black Widow",                     year:2021, phase:"Phase 4", rating:6.7, img:"images/24.jpeg", cast:"S.Johansson, F.Pugh",        desc:"Natasha Romanoff confronts her dark spy origins."                  },
  { id:25, title:"Shang-Chi: Legend of Ten Rings",  year:2021, phase:"Phase 4", rating:7.4, img:"images/25.jpeg", cast:"S.Liu, T.Leung",             desc:"Shang-Chi faces his father and the Ten Rings organization."        },
  { id:26, title:"Eternals",                        year:2021, phase:"Phase 4", rating:6.3, img:"images/26.jpeg", cast:"G.Chan, R.Madden",           desc:"Immortal beings reunite to battle the evil Deviants on Earth."     },
  { id:27, title:"Spider-Man: No Way Home",         year:2021, phase:"Phase 4", rating:8.2, img:"images/27.jpeg", cast:"T.Holland, B.Cumberbatch",   desc:"A spell pulls villains from across the multiverse."                },
  { id:28, title:"Doctor Strange: Multiverse",      year:2022, phase:"Phase 4", rating:6.9, img:"images/28.jpeg", cast:"B.Cumberbatch, E.Olsen",     desc:"Strange and America Chavez battle multiverse threats."             },
  { id:29, title:"Thor: Love and Thunder",          year:2022, phase:"Phase 4", rating:6.2, img:"images/29.jpeg", cast:"C.Hemsworth, N.Portman",     desc:"Thor faces Gorr the God Butcher alongside the Mighty Thor."        },
  { id:30, title:"Black Panther: Wakanda Forever",  year:2022, phase:"Phase 4", rating:6.7, img:"images/30.jpeg", cast:"L.Wright, A.Bassett",        desc:"Wakanda faces new threats after the death of King T'Challa."       },
  { id:31, title:"Ant-Man: Quantumania",            year:2023, phase:"Phase 5", rating:6.1, img:"images/31.jpeg", cast:"P.Rudd, J.Majors",           desc:"Scott Lang is pulled into the Quantum Realm and faces Kang."       },
  { id:32, title:"Guardians of the Galaxy Vol. 3",  year:2023, phase:"Phase 5", rating:7.9, img:"images/32.jpeg", cast:"C.Pratt, B.Cooper",          desc:"The Guardians go on a mission to protect Rocket from his past."    },
  { id:33, title:"The Marvels",                     year:2023, phase:"Phase 5", rating:5.5, img:"images/33.jpeg", cast:"B.Larson, I.Vellani",        desc:"Carol Kamala and Monica swap places when they use powers."         },
  { id:34, title:"Deadpool & Wolverine",            year:2024, phase:"Phase 5", rating:7.7, img:"images/34.jpeg", cast:"R.Reynolds, H.Jackman",      desc:"Wade Wilson teams up with Wolverine to save the MCU."              },
  { id:35, title:"Captain America: Brave New World",year:2025, phase:"Phase 5", rating:5.9, img:"images/35.jpeg", cast:"A.Mackie, H.Ford",           desc:"Sam Wilson as the new Captain America faces a global threat."      },
  { id:36, title:"Thunderbolts*",                   year:2025, phase:"Phase 5", rating:7.3, img:"images/36.jpeg", cast:"F.Pugh, S.Stan",             desc:"Marvel antiheroes thrown together on a dangerous mission."          },
  { id:37, title:"Fantastic Four: First Steps",     year:2025, phase:"Phase 6", rating:null, img:"images/37.jpeg", cast:"P.Pascal, V.Kirby",         desc:"Marvel's First Family make their MCU debut.",                       cs:true },
  { id:38, title:"Spider-Man: Brand New Day",       year:2026, phase:"Phase 6", rating:null, img:"images/38.jpeg", cast:"T.Holland, Zendaya",        desc:"Peter Parker swings into a brand new chapter.",                     cs:true },
  { id:39, title:"Avengers: Doomsday",              year:2026, phase:"Phase 6", rating:null, img:"images/39.jpeg", cast:"R.Downey Jr, P.Pascal",     desc:"Earth's Mightiest Heroes face Doctor Doom in an epic showdown.",    cs:true },
  { id:40, title:"Avengers: Secret Wars",           year:2027, phase:"Phase 6", rating:null, img:"images/40.jpeg", cast:"The entire MCU",            desc:"The ultimate conclusion of the Multiverse Saga.",                   cs:true },
];

let filter = 'All';
let saved  = [];
let cur    = null;

function checkLogin() {
  const username = localStorage.getItem('username');
  const user_id  = localStorage.getItem('user_id');
  if (username && user_id) {
    document.getElementById('navUser').textContent = '👤 ' + username;
    document.getElementById('logoutBtn').style.display = 'inline-block';
    document.getElementById('loginLink').style.display = 'none';
  } else {
    document.getElementById('navUser').textContent = '';
    document.getElementById('logoutBtn').style.display = 'none';
    document.getElementById('loginLink').style.display = 'inline-block';
  }
}

function logout() {
  localStorage.removeItem('user_id');
  localStorage.removeItem('username');
  saved = [];
  checkLogin();
  toast('👋 Logged out!');
}

async function loadWatchlist() {
  const user_id = localStorage.getItem('user_id');
  if (!user_id) return;
  try {
    const res = await fetch('/watchlist/' + user_id);
    const data = await res.json();
    saved = data.watchlist;
  } catch (err) { saved = []; }
}

async function toggleSave() {
  if (!cur) return;
  const user_id = localStorage.getItem('user_id');
  if (!user_id) { toast('⚠️ Please login to save!'); return; }
  try {
    const res = await fetch('/watchlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_id: user_id, movie_id: cur.id })
    });
    const data = await res.json();
    if (data.action === 'added') {
      saved.push(cur.id);
      document.getElementById('mSave').textContent = '✓ Saved';
      toast('✓ Added to Watchlist!');
    } else if (data.action === 'removed') {
      saved = saved.filter(id => id !== cur.id);
      document.getElementById('mSave').textContent = '🔖 Save';
      toast('Removed from Watchlist!');
    } else {
      toast('❌ Error: ' + data.message);
    }
  } catch (err) { toast('❌ Could not update watchlist!'); }
}

async function rateMovie(rating) {
  const user_id = localStorage.getItem('user_id');
  if (!user_id) { document.getElementById('rateMsg').textContent = '⚠️ Please login to rate!'; return; }
  for (let i = 1; i <= 5; i++) document.getElementById('s' + i).textContent = i <= rating ? '⭐' : '☆';
  try {
    const res = await fetch('/rate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_id: user_id, movie_id: cur.id, rating: rating })
    });
    const data = await res.json();
    if (data.success === false) {
      document.getElementById('rateMsg').textContent = '❌ ' + data.message;
    } else {
      document.getElementById('rateMsg').textContent = '✅ You rated ' + rating + '/5 stars!';
      loadAvgRating(cur.id);
    }
  } catch (err) {
    document.getElementById('rateMsg').textContent = '❌ Could not submit rating: ' + err.message;
  }
}

async function loadAvgRating(movie_id) {
  try {
    const res = await fetch('/avgrating/' + movie_id);
    const data = await res.json();
    document.getElementById('avgRating').textContent = data.avg
      ? '🌟 Average user rating: ' + data.avg + '/5'
      : 'No ratings yet. Be the first!';
  } catch (err) { document.getElementById('avgRating').textContent = ''; }
}

function buildRows() {
  const ottRows = document.getElementById('ottRows');
  const divider = document.querySelector('.divider');
  if (filter !== 'All') {
    ottRows.innerHTML = '';
    divider.style.display = 'none';
    return;
  }
  divider.style.display = '';
  const all = movies.filter(m => !m.cs);
  ottRows.innerHTML = `
    <div class="ott-section">
      <div class="ott-header">
        <div class="ott-title">🎬 Marvel Movies</div>
        <div class="ott-arrows">
          <button class="ott-arrow" onclick="scrollRow('all',-1)">&#8249;</button>
          <button class="ott-arrow" onclick="scrollRow('all', 1)">&#8250;</button>
        </div>
      </div>
      <div class="ott-row" id="row-all">
        ${all.map(m => `
          <div class="ott-card" onclick="openModal(${m.id})">
            <img src="${m.img}" alt="${m.title}" onerror="this.style.background='#333'">
            <div class="ott-card-name">${m.title}</div>
            <div class="ott-card-rating">⭐ ${m.rating}</div>
          </div>`).join('')}
      </div>
    </div>`;
}

function scrollRow(id, dir) {
  document.getElementById('row-' + id).scrollBy({ left: dir * 380, behavior: 'smooth' });
}

function setFilter(f, btn) {
  filter = f;
  document.querySelectorAll('.filters button').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  buildRows();
  render();
}

function render() {
  const q = document.getElementById('search').value.toLowerCase();
  const phaseOrder = ['Phase 1','Phase 2','Phase 3','Phase 4','Phase 5','Phase 6'];

  let list = movies.filter(m => {
    if (filter === 'Coming Soon') return m.cs;
    if (filter === 'All') return true;
    if (m.phase !== filter) return false;
    if (q && !m.title.toLowerCase().includes(q) && !m.cast.toLowerCase().includes(q)) return false;
    return true;
  });

  if (q && filter === 'All') {
    list = movies.filter(m => m.title.toLowerCase().includes(q) || m.cast.toLowerCase().includes(q));
  }

  const mainList = filter === 'All' ? list.filter(m => !m.cs) : list;
  const phases = phaseOrder.filter(ph => mainList.some(m => m.phase === ph));

  let html = phases.map(ph => `
    <div class="section-title">${ph}</div>
    <div class="grid">
      ${mainList.filter(m => m.phase === ph).map(m => `
        <div class="card" onclick="openModal(${m.id})">
          <img src="${m.img}" alt="${m.title}" onerror="this.style.background='#333'">
          ${m.rating ? `<div class="card-rating">⭐${m.rating}</div>` : ''}
          <div class="card-hover">
            <div class="play-btn">▶</div>
            <span>${m.rating ? '⭐' + m.rating : 'TBA'}</span>
          </div>
          <div class="card-info">${m.title}</div>
        </div>`).join('')}
    </div>`).join('');

  if (filter === 'All') {
    const phase6 = movies.filter(m => m.cs);
    html += `
      <div class="section-title">Phase 6</div>
      <div class="grid">
        ${phase6.map(m => `
          <div class="card" onclick="openModal(${m.id})">
            <img src="${m.img}" alt="${m.title}" onerror="this.style.background='#333'">
            <div class="card-coming">Soon</div>
            <div class="card-hover">
              <div class="play-btn">▶</div>
              <span>TBA</span>
            </div>
            <div class="card-info">${m.title}</div>
          </div>`).join('')}
      </div>`;

    html += `
      <div class="ott-section" style="padding:16px 20px 8px;">
        <div class="ott-header">
          <div class="ott-title">🔜 Coming Soon</div>
          <div class="ott-arrows">
            <button class="ott-arrow" onclick="scrollRow('cs',-1)">&#8249;</button>
            <button class="ott-arrow" onclick="scrollRow('cs', 1)">&#8250;</button>
          </div>
        </div>
        <div class="ott-row" id="row-cs">
          ${phase6.map(m => `
            <div class="ott-card" onclick="openModal(${m.id})">
              <img src="${m.img}" alt="${m.title}" onerror="this.style.background='#333'">
              <div class="ott-card-name">${m.title}</div>
              <div class="ott-card-rating">🔜 ${m.year}</div>
            </div>`).join('')}
        </div>
      </div>`;
  }

  if (!list.length) {
    document.getElementById('main').innerHTML = '<div class="empty">😕 No results</div>';
    return;
  }

  document.getElementById('main').innerHTML = html;
}

function openModal(id) {
  cur = movies.find(m => m.id === id);
  document.getElementById('mImg').src    = cur.img;
  document.getElementById('mTitle').textContent = cur.title;
  document.getElementById('mMeta').textContent  = `${cur.phase} · ${cur.year} ${cur.rating ? '· ⭐' + cur.rating : '· Coming Soon'}`;
  document.getElementById('mDesc').textContent  = cur.desc;
  document.getElementById('mCast').textContent  = '🎬 ' + cur.cast;
  document.getElementById('mSave').textContent  = saved.includes(id) ? '✓ Saved' : '🔖 Save';
  for (let i = 1; i <= 5; i++) document.getElementById('s' + i).textContent = '☆';
  document.getElementById('rateMsg').textContent   = '';
  document.getElementById('avgRating').textContent = '';
  loadAvgRating(cur.id);
  document.getElementById('overlay').classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeModal(e) {
  if (!e || e.target === document.getElementById('overlay')) {
    document.getElementById('overlay').classList.remove('show');
    document.body.style.overflow = '';
  }
}

let toastTimer;
function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2500);
}

function toggleTheme() {
  document.body.classList.toggle('light');
  const l = document.body.classList.contains('light');
  document.getElementById('themeBtn').textContent = l ? '☀️' : '🌙';
  localStorage.setItem('mflix_theme', l ? 'light' : 'dark');
}

window.addEventListener('scroll', () => {
  document.getElementById('topBtn').classList.toggle('show', scrollY > 400);
});

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

if (localStorage.getItem('mflix_theme') === 'light') {
  document.body.classList.add('light');
  document.getElementById('themeBtn').textContent = '☀️';
}

checkLogin();
loadWatchlist();
buildRows();
render();