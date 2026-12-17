const copyBtn = document.getElementById('copyBtn');
const toast = document.getElementById('toast');
const appContainer = document.getElementById('appContainer');
const homeCards = document.getElementById('homeCards');
const serverRulesSection = document.getElementById('serverRulesSection');
const serverRulesList = document.getElementById('serverRulesList');
const openServerRulesBtn = document.getElementById('openServerRulesBtn');
const openGroupRulesBtn = document.getElementById('openGroupRulesBtn');
const backToHomeBtn = document.getElementById('backToHomeBtn');
const logoHomeLink = document.getElementById('logoHomeLink');
const rulesModalOverlay = document.getElementById('rulesModalOverlay');
const rulesModalIcon = document.getElementById('rulesModalIcon');
const rulesModalTitle = document.getElementById('rulesModalTitle');
const rulesModalBody = document.getElementById('rulesModalBody');
const rulesModalClose = document.getElementById('rulesModalClose');

const SERVER_CODE = '0tasunxw';
const RULES_DATA_URL = 'data/server-rules.json';
const VIEW_TRANSITION_MS = 260;
const MODAL_TRANSITION_MS = 300;

const CHEVRON_ICON_SVG =
  '<svg class="server-rule-chevron" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M7.5 5L12.5 10L7.5 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const ARTICLE_ICON_SVG =
  '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7l-5-5Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 2v5h5M9 13h6M9 17h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const PUNISHMENT_ICON_SVG =
  '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 9v4M12 17h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

const EMPTY_ICON_SVG =
  '<svg class="rules-empty-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 8h6M9 12h4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';

const CATEGORY_ICONS = [
  {
    match: /(пдр|дорож|транспорт|авто)/i,
    svg: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M5 17h14M6 17l1.5-6.5A2 2 0 0 1 9.45 9h5.1a2 2 0 0 1 1.95 1.5L18 17M4 13l2 1m14-1-2 1M7.5 17v2m9-2v2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="8" cy="14" r="1" fill="currentColor"/><circle cx="16" cy="14" r="1" fill="currentColor"/></svg>',
  },
  {
    match: /(кримінал|пограб|банд|збро)/i,
    svg: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 8v4m0 4h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  },
  {
    match: /(держ|нпу|сбу|мед|пож|фракц)/i,
    svg: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  },
  {
    match: /(образ|insult|чат|нонрп|спілкув)/i,
    svg: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 10h6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  },
  {
    match: /(рп|термін|основн)/i,
    svg: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 7h6M9 11h6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  },
];

const DEFAULT_CATEGORY_ICON_SVG =
  '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12 3v18M5 7h14M6 7l-2 6h4l-2-6Zm12 0-2 6h4l-2-6ZM8 21h8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const DEFAULT_SERVER_RULES = {
  categories: [
    {
      title: 'ОСНОВНІ РП-ТЕРМІНИ ТА ПОКАРАННЯ',
      rules: [
        {
          article: 'Стаття 1.',
          description:
            'NonRP (НонРП дії): Будь-які нереалістичні дії, неадекватна поведінка або дії, які персонаж не зміг би зробити в реальному житті.',
          punishment: 'Бан від 300 хвилин (5 годин) до 15 днів',
        },
        {
          article: 'Стаття 2.',
          description:
            'PERESHKHODA (Перешкода адміністрації): Заборонено заважати роботі адміністрації, перебивати, бити, стріляти або вбивати адміна чи гравця під час розгляду скарги (розбірок), а також навмисно затягувати процес.',
          punishment: '',
        },
      ],
    },
    { title: 'ПРАВИЛА ДОРОЖНЬОГО РУХУ (ПДР)', rules: [] },
    { title: 'КРИМІНАЛ ТА ПОГРАБУВАННЯ', rules: [] },
    { title: 'ДЕРЖСТРУКТУРИ (НПУ, СБУ, МЕД, ПОЖ)', rules: [] },
    { title: 'ОБРАЗИ ГРАВЦІВ (INSULT У НОНРП)', rules: [] },
    { title: 'ЗАГАЛЬНІ ПОРУШЕННЯ СЕРВЕРА', rules: [] },
  ],
};

let serverRulesData = null;
let viewTransitionTimer = null;
let modalCloseTimer = null;

function getCategoryIconSvg(title = '') {
  const matched = CATEGORY_ICONS.find((entry) => entry.match.test(title));
  return matched ? matched.svg : DEFAULT_CATEGORY_ICON_SVG;
}

copyBtn.addEventListener('click', () => {
  navigator.clipboard.writeText(SERVER_CODE).catch(() => {});
  showToast(`Код "${SERVER_CODE}" скопійовано!`);
});

openServerRulesBtn.addEventListener('click', (event) => {
  event.preventDefault();
  showServerRulesView();
});

openGroupRulesBtn.addEventListener('click', (event) => {
  event.preventDefault();
  showToast('Розділ Group Rules у розробці');
});

backToHomeBtn.addEventListener('click', () => {
  showHomeView();
});

logoHomeLink.addEventListener('click', (event) => {
  event.preventDefault();
  showHomeView();
});

rulesModalClose.addEventListener('click', closeRulesModal);

rulesModalOverlay.addEventListener('click', (event) => {
  if (event.target === rulesModalOverlay) {
    closeRulesModal();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !rulesModalOverlay.hidden) {
    closeRulesModal();
  }
});

window.addEventListener('hashchange', () => syncViewWithHash(false));

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2200);
}

async function loadServerRules() {
  if (serverRulesData) {
    return serverRulesData;
  }

  try {
    const response = await fetch(RULES_DATA_URL, { cache: 'no-cache' });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const json = await response.json();
    serverRulesData = Array.isArray(json?.categories)
      ? json
      : { categories: [] };
  } catch {
    // Fallback for direct file:// preview where fetch is blocked by CORS.
    serverRulesData = DEFAULT_SERVER_RULES;
  }

  return serverRulesData;
}

function transitionPanels(fromEl, toEl, immediate = false) {
  clearTimeout(viewTransitionTimer);
  fromEl.classList.remove('is-entering', 'is-leaving');
  toEl.classList.remove('is-entering', 'is-leaving');

  if (immediate || fromEl.hidden) {
    fromEl.hidden = true;
    toEl.hidden = false;
    return;
  }

  fromEl.classList.add('is-leaving');
  toEl.classList.add('is-entering');
  toEl.hidden = false;

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      toEl.classList.remove('is-entering');
    });
  });

  viewTransitionTimer = setTimeout(() => {
    fromEl.hidden = true;
    fromEl.classList.remove('is-leaving');
  }, VIEW_TRANSITION_MS);
}

async function showServerRulesView(updateHash = true, immediate = false) {
  closeRulesModal(true);
  appContainer.classList.add('is-server-rules');
  transitionPanels(homeCards, serverRulesSection, immediate);

  if (updateHash && window.location.hash !== '#server-rules') {
    window.location.hash = 'server-rules';
  }

  if (serverRulesData) {
    if (!serverRulesList.children.length) {
      renderServerRulesCategories(serverRulesData.categories);
    }
    return;
  }

  renderServerRulesLoading();
  const data = await loadServerRules();
  renderServerRulesCategories(data.categories);
}

function showHomeView(updateHash = true, immediate = false) {
  closeRulesModal(true);
  appContainer.classList.remove('is-server-rules');
  transitionPanels(serverRulesSection, homeCards, immediate);

  if (updateHash && window.location.hash === '#server-rules') {
    history.pushState(null, '', window.location.pathname + window.location.search);
  }
}

function renderServerRulesLoading() {
  serverRulesList.innerHTML = '';
  const loading = document.createElement('div');
  loading.className = 'rules-empty-state';
  loading.textContent = 'Завантаження правил...';
  serverRulesList.appendChild(loading);
}

function renderServerRulesCategories(categories) {
  serverRulesList.innerHTML = '';

  if (!categories.length) {
    const empty = document.createElement('div');
    empty.className = 'rules-empty-state';
    empty.innerHTML = EMPTY_ICON_SVG;
    const text = document.createElement('span');
    text.textContent = 'Розділи правил ще не додані.';
    empty.appendChild(text);
    serverRulesList.appendChild(empty);
    return;
  }

  categories.forEach((category, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'server-rule-item';
    button.style.setProperty('--item-index', String(index));
    button.addEventListener('click', () => openCategoryModal(category));

    const numSpan = document.createElement('span');
    numSpan.className = 'server-rule-num';
    numSpan.textContent = String(index + 1);

    const nameSpan = document.createElement('span');
    nameSpan.className = 'server-rule-name';
    nameSpan.textContent = category.title || `Розділ ${index + 1}`;

    button.appendChild(numSpan);
    button.appendChild(nameSpan);
    button.insertAdjacentHTML('beforeend', CHEVRON_ICON_SVG);
    serverRulesList.appendChild(button);
  });
}

function openCategoryModal(category) {
  clearTimeout(modalCloseTimer);
  const title = category.title || 'Правила';
  rulesModalIcon.innerHTML = getCategoryIconSvg(title);
  rulesModalTitle.textContent = title;
  rulesModalBody.innerHTML = '';

  const rules = Array.isArray(category.rules) ? category.rules : [];

  if (!rules.length) {
    const empty = document.createElement('div');
    empty.className = 'rules-empty-state';
    empty.innerHTML = EMPTY_ICON_SVG;
    const text = document.createElement('span');
    text.textContent = 'У цьому розділі поки немає правил.';
    empty.appendChild(text);
    rulesModalBody.appendChild(empty);
  } else {
    rules.forEach((rule, index) => {
      const articleEl = document.createElement('article');
      articleEl.className = 'rule-article';
      articleEl.style.setProperty('--article-index', String(index));

      if (rule.article) {
        const titleRow = document.createElement('div');
        titleRow.className = 'rule-article-title-row';

        const iconEl = document.createElement('span');
        iconEl.className = 'rule-article-icon';
        iconEl.setAttribute('aria-hidden', 'true');
        iconEl.innerHTML = ARTICLE_ICON_SVG;

        const titleEl = document.createElement('h4');
        titleEl.className = 'rule-article-title';
        titleEl.textContent = rule.article;

        titleRow.appendChild(iconEl);
        titleRow.appendChild(titleEl);
        articleEl.appendChild(titleRow);
      }

      if (rule.description) {
        const descEl = document.createElement('p');
        descEl.className = 'rule-article-desc';
        descEl.textContent = rule.description;
        articleEl.appendChild(descEl);
      }

      const punishmentText = (rule.punishment || '').trim();
      if (punishmentText) {
        const punishLabel = document.createElement('div');
        punishLabel.className = 'rule-punishment-label';
        punishLabel.innerHTML = PUNISHMENT_ICON_SVG;

        const labelText = document.createElement('span');
        labelText.textContent = 'Покарання';
        punishLabel.appendChild(labelText);

        const punishBox = document.createElement('div');
        punishBox.className = 'rule-punishment-box';
        punishBox.textContent = punishmentText;

        articleEl.appendChild(punishLabel);
        articleEl.appendChild(punishBox);
      }

      rulesModalBody.appendChild(articleEl);
    });
  }

  rulesModalOverlay.hidden = false;
  rulesModalBody.scrollTop = 0;
  document.body.style.overflow = 'hidden';

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      rulesModalOverlay.classList.add('is-open');
    });
  });
}

function closeRulesModal(immediate = false) {
  clearTimeout(modalCloseTimer);
  rulesModalOverlay.classList.remove('is-open');
  document.body.style.overflow = '';

  if (immediate || rulesModalOverlay.hidden) {
    rulesModalOverlay.hidden = true;
    return;
  }

  modalCloseTimer = setTimeout(() => {
    rulesModalOverlay.hidden = true;
  }, MODAL_TRANSITION_MS);
}

function syncViewWithHash(immediate = false) {
  if (window.location.hash === '#server-rules') {
    showServerRulesView(false, immediate);
  } else {
    showHomeView(false, immediate);
  }
}

loadServerRules();
syncViewWithHash(true);
