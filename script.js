const teams = [
  {
    name: 'Kitties',
    conference: 'East',
    overall: '0-0',
    conf: '0-0',
    color: '#ffb14f',
    abbr: 'KT',
    roster: ['tase', 'buxton_', 'mistermuyrico', 'supaboiiii', 'levandro', 'msgbrunson']
  },
  {
    name: 'Voltage',
    conference: 'East',
    overall: '0-0',
    conf: '0-0',
    color: '#5aa9ff',
    abbr: 'VT',
    roster: ['bryceyoungformvp', 'meat', '556s', 'thatboybuba', 'tripleg', 'mike.breen']
  },
  {
    name: 'Mammoths',
    conference: 'East',
    overall: '0-0',
    conf: '0-0',
    color: '#41d7a7',
    abbr: 'MM',
    roster: ['realsabrinacarpenter', 'wmv0', 'taad', 'realbigyahu', 'andthatsallshewrote', 'roku', 'kayvt', 'car.son']
  },
  {
    name: 'Phantoms',
    conference: 'East',
    overall: '0-0',
    conf: '0-0',
    color: '#cb7cff',
    abbr: 'PH',
    roster: ['kenunderrated', 'george', 'richer', 'finsup46', 'arachnid', 'luca', 'mattymck11']
  },
  {
    name: 'Vampires',
    conference: 'West',
    overall: '0-0',
    conf: '0-0',
    color: '#ff6b7f',
    abbr: 'VP',
    roster: ['seahawksfan1', 'jaylen', 'thebaltimoreravens', 'cowan', 'glazerofdrakemaye', 'burden_', 'mbell123']
  },
  {
    name: 'Bandits',
    conference: 'West',
    overall: '0-0',
    conf: '0-0',
    color: '#ffd166',
    abbr: 'BD',
    roster: ['superbowl', 'trentgrishamdadstrength', 'flock.ravens', 'sports', 'mclean26', 'i.love.vladdy', 'washington']
  },
  {
    name: 'Reapers',
    conference: 'West',
    overall: '0-0',
    conf: '0-0',
    color: '#90a4ff',
    abbr: 'RP',
    roster: ['ceedeelambfan', 'laddmcconkey15', 'j.hook', 'derikqueenfan', 'dkbeefcake', 'young', 'sugashow_']
  },
  {
    name: 'Angels',
    conference: 'West',
    overall: '0-0',
    conf: '0-0',
    color: '#7af0d2',
    abbr: 'AN',
    roster: ['prodraiders', 'kenny', 'epiikees', 'cardinalsred123', 'tan', 'damewitdemks', 'bucky1']
  }
];

const schedule = [
  {
    week: 1,
    note: 'Opening slate',
    games: [
      { date: 'Sat, Apr 4', away: 'Kitties', home: 'Bandits', type: 'Non conf' },
      { date: 'Sat, Apr 4', away: 'Voltage', home: 'Reapers', type: 'Non conf' },
      { date: 'Sun, Apr 5', away: 'Mammoths', home: 'Angels', type: 'Non conf' },
      { date: 'Mon, Apr 6', away: 'Phantoms', home: 'Vampires', type: 'Non conf' }
    ]
  },
  {
    week: 2,
    note: 'Conference games begin',
    games: [
      { date: 'Fri, Apr 10', away: 'Kitties', home: 'Mammoths', type: 'Conf East' },
      { date: 'Sat, Apr 11', away: 'Voltage', home: 'Phantoms', type: 'Conf East' },
      { date: 'Sun, Apr 12', away: 'Vampires', home: 'Angels', type: 'Conf West' },
      { date: 'Sun, Apr 12', away: 'Bandits', home: 'Reapers', type: 'Conf West' }
    ]
  },
  {
    week: 3,
    note: 'Mixed slate',
    games: [
      { date: 'Sat, Apr 18', away: 'Voltage', home: 'Mammoths', type: 'Conf East' },
      { date: 'Sat, Apr 18', away: 'Kitties', home: 'Angels', type: 'Non conf' },
      { date: 'Sun, Apr 19', away: 'Phantoms', home: 'Reapers', type: 'Non conf' },
      { date: 'Mon, Apr 20', away: 'Vampires', home: 'Bandits', type: 'Conf West' }
    ]
  },
  {
    week: 4,
    note: 'Return set',
    games: [
      { date: 'Fri, Apr 24', away: 'Kitties', home: 'Voltage', type: 'Non conf or conf' },
      { date: 'Sat, Apr 25', away: 'Reapers', home: 'Angels', type: 'Non conf or conf' },
      { date: 'Sun, Apr 26', away: 'Phantoms', home: 'Bandits', type: 'Non conf or conf' },
      { date: 'Mon, Apr 27', away: 'Mammoths', home: 'Vampires', type: 'Non conf or conf' }
    ]
  },
  {
    week: 5,
    note: 'Cross conference week',
    games: [
      { date: 'Fri, May 1', away: 'Vampires', home: 'Reapers', type: 'Non conf or conf' },
      { date: 'Sat, May 2', away: 'Voltage', home: 'Angels', type: 'Non conf or conf' },
      { date: 'Sun, May 3', away: 'Mammoths', home: 'Bandits', type: 'Non conf or conf' },
      { date: 'Mon, May 4', away: 'Kitties', home: 'Phantoms', type: 'Non conf or conf' }
    ]
  },
  {
    week: 6,
    note: 'All Star break follows',
    games: [
      { date: 'Fri, May 15', away: 'Kitties', home: 'Vampires', type: 'Non conf or conf' },
      { date: 'Sat, May 16', away: 'Phantoms', home: 'Angels', type: 'Non conf or conf' },
      { date: 'Sun, May 17', away: 'Mammoths', home: 'Reapers', type: 'Non conf or conf' },
      { date: 'Mon, May 18', away: 'Voltage', home: 'Bandits', type: 'Non conf or conf' }
    ]
  },
  {
    week: 7,
    note: 'Byes: Kitties and Voltage',
    games: [
      { date: 'Fri, May 22', away: 'Mammoths', home: 'Phantoms', type: 'Non conf or conf' },
      { date: 'Sat, May 23', away: 'Vampires', home: 'Reapers', type: 'Non conf or conf' },
      { date: 'Sun, May 24', away: 'Bandits', home: 'Angels', type: 'Non conf or conf' }
    ]
  },
  {
    week: 8,
    note: 'Byes: Mammoths and Phantoms',
    games: [
      { date: 'Fri, May 29', away: 'Kitties', home: 'Voltage', type: 'Non conf or conf' },
      { date: 'Sat, May 30', away: 'Vampires', home: 'Angels', type: 'Non conf or conf' },
      { date: 'Sun, May 31', away: 'Bandits', home: 'Reapers', type: 'Non conf or conf' }
    ]
  }
];

const draft = [
  [1, 1, 'Voltage', 'by4mvp'],
  [2, 1, 'Mammoths', 'realsabcarp'],
  [3, 1, 'Vampires', 'seahawksfan1'],
  [4, 1, 'Phantoms', 'kenunderated'],
  [5, 1, 'Reapers', 'cdlambfanf'],
  [6, 1, 'Angels', 'prodraiders'],
  [7, 1, 'Phantoms', 'george'],
  [8, 1, 'Bandits', 'superbowl'],
  [9, 2, 'Mammoths', 'wmv0'],
  [10, 2, 'Bandits', 'trentgrishdadstrength'],
  [11, 2, 'Bandits', 'flock.ravens'],
  [12, 2, 'Angels', 'kenny'],
  [13, 2, 'Vampires', 'jaylen'],
  [14, 2, 'Angels', 'epiikees'],
  [15, 2, 'Voltage', 'meat'],
  [16, 2, 'Vampires', 'thebaltimoreravens'],
  [17, 3, 'Mammoths', 'taad'],
  [18, 3, 'Reapers', 'laddmcconkey15'],
  [19, 3, 'Angels', 'cardinalsred123'],
  [20, 3, 'Phantoms', 'richer'],
  [21, 3, 'Reapers', 'j.hook'],
  [22, 3, 'Bandits', 'sports'],
  [23, 3, 'Kitties', 'tase'],
  [24, 3, 'Reapers', 'derikqueenfan'],
  [25, 4, 'Voltage', '556s'],
  [26, 4, 'Angels', 'tan'],
  [27, 4, 'Vampires', 'cowan'],
  [28, 4, 'Reapers', 'dkbeefcake'],
  [29, 4, 'Kitties', 'buxton_'],
  [30, 4, 'Phantoms', 'finsup46'],
  [31, 4, 'Bandits', 'mclean26'],
  [32, 4, 'Mammoths', 'deletedacc'],
  [33, 5, 'Voltage', '556s'],
  [34, 5, 'Mammoths', 'andthatsall'],
  [35, 5, 'Phantoms', 'arachnid'],
  [36, 5, 'Kitties', 'mistermuyrico'],
  [37, 5, 'Voltage', 'thatboybuba'],
  [38, 5, 'Mammoths', 'roku'],
  [39, 5, 'Voltage', 'tripleg'],
  [40, 5, 'Vampires', 'glazerofdrake'],
  [41, 6, 'Reapers', 'young'],
  [42, 6, 'Kitties', 'supaboiiii'],
  [43, 6, 'Kitties', 'gfkmoney'],
  [44, 6, 'Reapers', 'sugashow_'],
  [45, 6, 'Angels', 'damewitdemks'],
  [46, 6, 'Kitties', 'levandro'],
  [47, 6, 'Vampires', 'burden_'],
  [48, 6, 'Mammoths', 'car.son']
];

const futurePicks = [
  { team: 'Kitties', picks: ['Phantoms 6th rd', 'Angels 1st rd', 'Angels 2nd rd'] },
  { team: 'Voltage', picks: ['Phantoms 2nd rd', 'Mammoths rd 4', 'Mammoths rd 3'] },
  { team: 'Mammoths', picks: ['Vampires 6th rd'] },
  { team: 'Phantoms', picks: ['Voltage 2nd rd'] }
];

const standingsGrid = document.getElementById('standingsGrid');
const featuredMatchups = document.getElementById('featuredMatchups');
const teamGrid = document.getElementById('teamGrid');
const teamFilterRow = document.getElementById('teamFilterRow');
const weekTabs = document.getElementById('weekTabs');
const schedulePanel = document.getElementById('schedulePanel');
const draftBody = document.getElementById('draftBody');
const futurePicksGrid = document.getElementById('futurePicksGrid');

function renderStandings() {
  ['East', 'West'].forEach(conf => {
    const card = document.createElement('div');
    card.className = 'section-card conference-card';
    const rows = teams.filter(team => team.conference === conf);

    card.innerHTML = `
      <div class="conference-title">
        <h3>${conf} Conference</h3>
        <div class="conf-tag ${conf === 'East' ? 'conf-east' : 'conf-west'}">${conf}</div>
      </div>
      <table class="standings-table">
        <thead>
          <tr>
            <th>Rank</th>
            <th>Team</th>
            <th>Overall</th>
            <th>Conf</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map((team, i) => `
            <tr>
              <td><div class="rank-pill">${i + 1}</div></td>
              <td>${team.name}</td>
              <td>${team.overall}</td>
              <td>${team.conf}</td>
            </tr>`).join('')}
        </tbody>
      </table>
    `;
    standingsGrid.appendChild(card);
  });
}

function renderFeatured() {
  schedule[0].games.forEach(game => {
    const row = document.createElement('div');
    row.className = 'matchup-row';
    row.innerHTML = `
      <div>
        <div class="matchup-date">${game.date}</div>
        <div class="vs">${game.away} vs ${game.home}</div>
      </div>
      <div class="matchup-type">${game.type}</div>
    `;
    featuredMatchups.appendChild(row);
  });
}

function renderTeamFilters() {
  const filters = ['All', 'East', 'West'];
  filters.forEach(filter => {
    const btn = document.createElement('button');
    btn.className = `team-filter-btn ${filter === 'All' ? 'active' : ''}`;
    btn.textContent = filter;
    btn.addEventListener('click', () => {
      document.querySelectorAll('.team-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderTeams(filter);
    });
    teamFilterRow.appendChild(btn);
  });
}

function renderTeams(filter = 'All') {
  teamGrid.innerHTML = '';
  const filtered = filter === 'All' ? teams : teams.filter(team => team.conference === filter);
  filtered.forEach(team => {
    const card = document.createElement('article');
    card.className = 'team-card';
    card.id = team.name.toLowerCase();
    card.style.setProperty('--team-color', team.color);
    card.innerHTML = `
      <div class="team-top">
        <div class="team-brand">
          <div class="team-logo">${team.abbr}</div>
          <div>
            <div class="team-name">${team.name}</div>
            <div class="team-meta">${team.conference} Conference</div>
          </div>
        </div>
        <div class="record-box">
          <div class="eyebrow">Record</div>
          <div class="record-value">${team.overall}</div>
          <div class="team-meta">Conf ${team.conf}</div>
        </div>
      </div>
      <div class="eyebrow">Roster</div>
      <div class="roster-list">
        ${team.roster.map(player => `<div class="team-chip">${player}</div>`).join('')}
      </div>
    `;
    teamGrid.appendChild(card);
  });
}

function renderWeekTabs() {
  schedule.forEach((item, idx) => {
    const btn = document.createElement('button');
    btn.className = `week-tab ${idx === 0 ? 'active' : ''}`;
    btn.textContent = `Week ${item.week}`;
    btn.addEventListener('click', () => {
      document.querySelectorAll('.week-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderSchedule(item.week);
    });
    weekTabs.appendChild(btn);
  });
}

function renderSchedule(activeWeek = 1) {
  schedulePanel.innerHTML = '';
  const selected = schedule.find(item => item.week === activeWeek);
  const card = document.createElement('div');
  card.className = 'week-card';
  card.innerHTML = `
    <div class="week-header">
      <h3>Week ${selected.week}</h3>
      <div class="week-note">${selected.note}</div>
    </div>
    ${selected.games.map(game => `
      <div class="game-card">
        <div class="date">${game.date}</div>
        <div class="teams"><span>${game.away}</span><span>vs</span><span>${game.home}</span></div>
        <div class="type">${game.type}</div>
      </div>
    `).join('')}
  `;
  schedulePanel.appendChild(card);

  const sidebar = document.createElement('div');
  sidebar.className = 'week-card';
  const nextGames = schedule.flatMap(w => w.games.map(g => ({...g, week: w.week}))).slice(0, 6);
  sidebar.innerHTML = `
    <div class="week-header">
      <h3>Quick view</h3>
      <div class="week-note">Top slate</div>
    </div>
    ${nextGames.map(game => `
      <div class="game-card">
        <div class="date">Week ${game.week} • ${game.date}</div>
        <div class="teams"><span>${game.away}</span><span>vs</span><span>${game.home}</span></div>
        <div class="type">${game.type}</div>
      </div>
    `).join('')}
  `;
  schedulePanel.appendChild(sidebar);
}

function renderDraft() {
  draft.forEach(([pick, round, team, selection]) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>#${pick}</td>
      <td>Round ${round}</td>
      <td>${team}</td>
      <td>${selection}</td>
    `;
    draftBody.appendChild(row);
  });
}

function renderFuturePicks() {
  futurePicks.forEach(item => {
    const card = document.createElement('div');
    card.className = 'pick-card';
    card.innerHTML = `
      <div class="eyebrow">S2 assets</div>
      <h3>${item.team}</h3>
      <div class="pick-list">
        ${item.picks.map(pick => `<div class="pick-pill">${pick}</div>`).join('')}
      </div>
    `;
    futurePicksGrid.appendChild(card);
  });
}

renderStandings();
renderFeatured();
renderTeamFilters();
renderTeams();
renderWeekTabs();
renderSchedule();
renderDraft();
renderFuturePicks();
