/**
 * 냉장고의 청소부 (Fridge Butler) - app.js
 * Core application logic and premium UI interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- State Configuration ---
  let state = {
    ingredients: [],
    history: [],
    settings: {
      warningDays: 3,
      notificationsEnabled: false
    },
    activeFilters: {
      search: '',
      location: 'all',
      category: 'all',
      status: 'all',
      sortBy: 'expiration-asc'
    },
    theme: 'dark'
  };

  // --- Emoji Keyword Mapping ---
  const emojiMap = {
    // 과일
    '사과': '🍎', '배': '🍐', '귤': '🍊', '오렌지': '🍊', '한라봉': '🍊', '레몬': '🍋', 
    '바나나': '🍌', '수박': '🍉', '딸기': '🍓', '메론': '🍈', '참외': '🍈', '포도': '🍇', 
    '거봉': '🍇', '블루베리': '🫐', '체리': '🍒', '복숭아': '🍑', '자두': '🍑', '키위': '🥝', 
    '파인애플': '🍍', '망고': '🥭', '코코넛': '🥥', '아보카도': '🥑', '토마토': '🍅', '방울토마토': '🍅',
    '감': '🍊', '홍시': '🍊', '곶감': '🍊', '석류': '🍎',
    
    // 유제품 및 알류
    '우유': '🥛', '두유': '🥛', '요거트': '🥛', '요구르트': '🥛', '치즈': '🧀', '버터': '🧈', 
    '마가린': '🧈', '생크림': '🧁', '휘핑크림': '🧁', '계란': '🥚', '달걀': '🥚', '메추리알': '🥚',
    
    // 채소/야채
    '상추': '🥬', '깻잎': '🥬', '배추': '🥬', '양배추': '🥬', '시금치': '🥬', '양상추': '🥬', 
    '오이': '🥒', '당근': '🥕', '감자': '🥔', '고구마': '🍠', '옥수수': '🌽', '고추': '🌶️', 
    '피망': '🫑', '파프리카': '🫑', '가지': '🍆', '마늘': '🧄', '양파': '🧅', '대파': '🧅', 
    '쪽파': '🧅', '무': '🥬', '버섯': '🍄', '팽이버섯': '🍄', '송이버섯': '🍄', '표고버섯': '🍄', 
    '브로콜리': '🥦', '호박': '🎃', '애호박': '🥒', '단호박': '🎃', '아스파라거스': '🥬', '고사리': '🌿',
    '콩나물': '🌱', '숙주': '🌱', '두부': '⬜', '순두부': '⬜',
    
    // 육류
    '소고기': '🥩', '한우': '🥩', '돼지고기': '🥩', '삼겹살': '🥓', '목살': '🥩', '갈비': '🥩', 
    '닭고기': '🍗', '닭': '🐔', '닭가슴살': '🍗', '오리고기': '🦆', '오리': '🦆', '양고기': '🥩', 
    '베이컨': '🥓', '소시지': '🌭', '비엔나': '🌭', '햄': '🍖', '스팸': '🥫', '고기': '🥩',
    
    // 해산물
    '생선': '🐟', '조기': '🐟', '갈치': '🐟', '고등어': '🐟', '삼치': '🐟', '굴비': '🐟', 
    '오징어': '🦑', '문어': '🐙', '낙지': '🐙', '쭈꾸미': '🐙', '새우': '🍤', '대하': '🍤', 
    '게': '🦀', '꽃게': '🦀', '랍스터': '🦞', '조개': '🦪', '굴': '🦪', '전복': '🦪', 
    '홍합': '🦪', '바지락': '🦪', '김': '🍙', '미역': '🌿', '다시마': '🌿', '회': '🍣', '연어': '🐟',
    
    // 음료/주류
    '물': '💧', '생수': '💧', '탄산수': '🥤', '콜라': '🥤', '사이다': '🥤', '환타': '🥤', 
    '주스': '🧃', '즙': '🧃', '커피': '☕', '원두': '☕', '차': '🍵', '녹차': '🍵', '홍차': '🍵', 
    '맥주': '🍺', '소주': '🍶', '와인': '🍷', '막걸리': '🍶', '양주': '🥃', '보드카': '🥃', 
    '음료': '🥤', '식혜': '🥤',
    
    // 양념/소스
    '케찹': '🥫', '케첩': '🥫', '마요네즈': '🧴', '머스타드': '🥫', '머스터드': '🥫', '소스': '🥫',
    '간장': '🍶', '고추장': '🥫', '된장': '🥫', '쌈장': '🥫', '식초': '🍶', '참기름': '🍶', 
    '들기름': '🍶', '설탕': '🧂', '소금': '🧂', '후추': '🧂', '올리고당': '🍯', '잼': '🍯', 
    '꿀': '🍯', '고춧가루': '🌶️', '와사비': '🟢',
    
    // 가공식품/기타
    '라면': '🍜', '컵라면': '🍜', '햇반': '🍚', '밥': '🍚', '식빵': '🍞', '빵': '🍞', 
    '케이크': '🍰', '피자': '🍕', '치킨': '🍗', '족발': '🐷', '보쌈': '🥩', '떡볶이': '🍢', 
    '어묵': '🍢', '샌드위치': '🥪', '샐러드': '🥗', '파스타': '🍝', '스파게티': '🍝', 
    '시리얼': '🥣', '과자': '🍪', '쿠키': '🍪', '초콜릿': '🍫', '아이스크림': '🍦', '만두': '🥟',
    '치즈케이크': '🍰', '핫도그': '🌭', '밀키트': '📦'
  };

  // --- Category Default Expiration Helper (Days from purchase) ---
  const categoryDefaultDays = {
    '채소': 5,
    '과일': 7,
    '육류': 3,
    '유제품': 7,
    '음료': 30,
    '양념': 180,
    '가공식품': 14,
    '기타': 7
  };

  // --- DOM Elements ---
  const elements = {
    // Navigation
    navItems: document.querySelectorAll('.nav-item'),
    tabPanels: document.querySelectorAll('.tab-panel'),
    themeToggleBtn: document.getElementById('theme-toggle-btn'),
    notificationBellBtn: document.getElementById('notification-bell-btn'),
    notificationBadge: document.getElementById('notification-badge'),
    notificationDrawer: document.getElementById('notification-drawer'),
    closeDrawerBtn: document.getElementById('close-drawer-btn'),
    drawerContent: document.getElementById('drawer-content'),
    
    // Dashboard Tab
    statTotal: document.getElementById('stat-total'),
    statWarning: document.getElementById('stat-warning'),
    statDanger: document.getElementById('stat-danger'),
    statConsumed: document.getElementById('stat-consumed'),
    expiringListContainer: document.getElementById('expiring-list-container'),
    quickAddBtn: document.getElementById('quick-add-btn'),
    boxCountCold: document.getElementById('box-count-cold'),
    boxCountFreeze: document.getElementById('box-count-freeze'),
    boxCountPantry: document.getElementById('box-count-pantry'),
    visualColdItems: document.getElementById('visual-cold-items'),
    visualFreezeItems: document.getElementById('visual-freeze-items'),
    visualPantryItems: document.getElementById('visual-pantry-items'),

    // Fridge Tab
    searchInput: document.getElementById('search-input'),
    filterLocation: document.getElementById('filter-location'),
    filterCategory: document.getElementById('filter-category'),
    filterStatus: document.getElementById('filter-status'),
    sortBy: document.getElementById('sort-by'),
    activeBadgesContainer: document.getElementById('active-badges-container'),
    filteredCount: document.getElementById('filtered-count'),
    addIngredientBtn: document.getElementById('add-ingredient-btn'),
    ingredientsGrid: document.getElementById('ingredients-grid'),

    // Stats Tab
    chartSliceConsumed: document.getElementById('chart-slice-consumed'),
    chartSliceWasted: document.getElementById('chart-slice-wasted'),
    chartPercentageText: document.getElementById('chart-percentage-text'),
    legendCountConsumed: document.getElementById('legend-count-consumed'),
    legendCountWasted: document.getElementById('legend-count-wasted'),
    ecoScore: document.getElementById('eco-score'),
    ecoScoreBar: document.getElementById('eco-score-bar'),
    ecoFeedback: document.getElementById('eco-feedback'),
    clearHistoryBtn: document.getElementById('clear-history-btn'),
    historyTableBody: document.getElementById('history-table-body'),

    // Settings Tab
    pushPermissionBtn: document.getElementById('push-permission-btn'),
    pushStatusText: document.getElementById('push-status-text'),
    settingsWarningDays: document.getElementById('settings-warning-days'),
    testNotifyBtn: document.getElementById('test-notify-btn'),
    loadSampleBtn: document.getElementById('load-sample-btn'),
    resetAllBtn: document.getElementById('reset-all-btn'),

    // Modal
    ingredientModal: document.getElementById('ingredient-modal'),
    modalTitle: document.getElementById('modal-title'),
    modalCloseBtn: document.getElementById('modal-close-btn'),
    ingredientForm: document.getElementById('ingredient-form'),
    ingredientId: document.getElementById('ingredient-id'),
    ingredientName: document.getElementById('ingredient-name'),
    emojiPreview: document.getElementById('emoji-preview'),
    ingredientEmoji: document.getElementById('ingredient-emoji'),
    ingredientCategory: document.getElementById('ingredient-category'),
    ingredientLocation: document.getElementById('ingredient-location'),
    ingredientQuantity: document.getElementById('ingredient-quantity'),
    ingredientPurchaseDate: document.getElementById('ingredient-purchase-date'),
    ingredientExpirationDate: document.getElementById('ingredient-expiration-date'),
    ingredientMemo: document.getElementById('ingredient-memo'),
    modalCancelBtn: document.getElementById('modal-cancel-btn'),
    
    // Toast Container
    toastContainer: document.getElementById('toast-container')
  };

  // --- Initializer Function ---
  function init() {
    loadData();
    setupTheme();
    setupNavigation();
    setupFormDateHelpers();
    registerEventListeners();
    checkNotificationPermissionStatus();
    updateUI();
  }

  // --- LocalStorage Synchronization ---
  function loadData() {
    const savedState = localStorage.getItem('fridge_butler_state');
    if (savedState) {
      try {
        const parsed = JSON.parse(savedState);
        state.ingredients = parsed.ingredients || [];
        state.history = parsed.history || [];
        state.settings = { ...state.settings, ...parsed.settings };
        state.theme = parsed.theme || 'dark';
      } catch (e) {
        console.error("Failed to parse LocalStorage data. Initializing empty state.", e);
      }
    }
  }

  function saveData() {
    localStorage.setItem('fridge_butler_state', JSON.stringify({
      ingredients: state.ingredients,
      history: state.history,
      settings: state.settings,
      theme: state.theme
    }));
  }

  // --- Theme Controller ---
  function setupTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    updateThemeToggleIcon();
  }

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    updateThemeToggleIcon();
    saveData();
    showToast(state.theme === 'dark' ? '다크 모드로 전환되었습니다.' : '라이트 모드로 전환되었습니다.', 'info');
  }

  function updateThemeToggleIcon() {
    const icon = elements.themeToggleBtn.querySelector('i');
    if (state.theme === 'dark') {
      icon.className = 'fa-solid fa-sun';
      elements.themeToggleBtn.title = '라이트 모드로 전환';
    } else {
      icon.className = 'fa-solid fa-moon';
      elements.themeToggleBtn.title = '다크 모드로 전환';
    }
  }

  // --- Navigation Tab Switcher ---
  function setupNavigation() {
    elements.navItems.forEach(btn => {
      btn.addEventListener('click', () => {
        const tabName = btn.dataset.tab;
        
        // Active button style
        elements.navItems.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Tab visibility
        elements.tabPanels.forEach(panel => {
          if (panel.id === `tab-${tabName}`) {
            panel.classList.add('active');
          } else {
            panel.classList.remove('active');
          }
        });
        
        // Redraw calculations for Chart on Tab Switched to stats
        if (tabName === 'stats') {
          renderStatsTab();
        } else if (tabName === 'dashboard') {
          renderDashboardTab();
        } else if (tabName === 'fridge') {
          renderFridgeTab();
        }
      });
    });
  }

  // --- Form Auto-Fill & Date Helpers ---
  function setupFormDateHelpers() {
    // Set default dates
    const today = getTodayDateString();
    elements.ingredientPurchaseDate.value = today;
    elements.ingredientExpirationDate.value = today;

    // Hook date helper buttons (+3 days, +7 days etc.)
    document.querySelectorAll('.date-helper-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const daysToAdd = parseInt(btn.dataset.days);
        const purchaseVal = elements.ingredientPurchaseDate.value || getTodayDateString();
        
        const baseDate = new Date(purchaseVal);
        baseDate.setDate(baseDate.getDate() + daysToAdd);
        
        elements.ingredientExpirationDate.value = formatDateToString(baseDate);
      });
    });

    // When purchase date changes, align expiration helpers
    elements.ingredientPurchaseDate.addEventListener('change', () => {
      // Auto-set expiration if name/category was already selected
      updateDefaultExpirationDate();
    });

    // When Category changes, auto-adjust expiration date
    elements.ingredientCategory.addEventListener('change', () => {
      updateDefaultExpirationDate();
    });
  }

  function updateDefaultExpirationDate() {
    const category = elements.ingredientCategory.value;
    const purchaseDateVal = elements.ingredientPurchaseDate.value || getTodayDateString();
    
    if (category && categoryDefaultDays[category]) {
      const baseDate = new Date(purchaseDateVal);
      baseDate.setDate(baseDate.getDate() + categoryDefaultDays[category]);
      elements.ingredientExpirationDate.value = formatDateToString(baseDate);
    }
  }

  // --- Date Math Helpers ---
  function getTodayDateString() {
    return formatDateToString(new Date());
  }

  function formatDateToString(date) {
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }

  function calculateDDay(expirationStr) {
    const today = new Date(getTodayDateString());
    const expDate = new Date(expirationStr);
    
    // Calculate difference in ms
    const diffTime = expDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays;
  }

  function getIngredientStatus(dday) {
    if (dday < 0) return 'expired';
    if (dday <= state.settings.warningDays) return 'warning';
    return 'fresh';
  }

  // --- Automatic Emoji Matcher ---
  function autoMatchEmoji(name) {
    if (!name) return '🍎';
    
    // 1. Exact match or includes keyword
    const trimmed = name.trim();
    for (const [keyword, emoji] of Object.entries(emojiMap)) {
      if (trimmed.includes(keyword)) {
        return emoji;
      }
    }
    
    // 2. Map based on category if name not matched
    const category = elements.ingredientCategory.value;
    if (category) {
      if (category === '채소') return '🥬';
      if (category === '과일') return '🍋';
      if (category === '육류') return '🥩';
      if (category === '유제품') return '🥛';
      if (category === '음료') return '🥤';
      if (category === '양념') return '🥫';
      if (category === '가공식품') return '🍜';
    }
    
    return '🍎'; // Default emoji fallback
  }

  // --- Toast Manager ---
  function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let iconClass = 'fa-solid fa-circle-check';
    if (type === 'info') iconClass = 'fa-solid fa-circle-info';
    if (type === 'warning') iconClass = 'fa-solid fa-triangle-exclamation';
    if (type === 'danger') iconClass = 'fa-solid fa-circle-exclamation';
    
    toast.innerHTML = `
      <i class="${iconClass} toast-icon"></i>
      <span>${message}</span>
    `;
    
    elements.toastContainer.appendChild(toast);
    
    // Trigger slide down out transition
    setTimeout(() => {
      toast.classList.add('fade-out');
      toast.addEventListener('animationend', () => {
        toast.remove();
      });
    }, 3000);
  }

  // --- Notification Engine ---
  function checkNotificationPermissionStatus() {
    if (!("Notification" in window)) {
      elements.pushStatusText.textContent = '지원되지 않음';
      elements.pushStatusText.className = 'status-indicator warning';
      elements.pushPermissionBtn.disabled = true;
      return;
    }
    
    if (Notification.permission === 'granted') {
      state.settings.notificationsEnabled = true;
      elements.pushStatusText.textContent = '활성화됨';
      elements.pushStatusText.className = 'status-indicator success';
      elements.pushPermissionBtn.style.display = 'none';
    } else if (Notification.permission === 'denied') {
      state.settings.notificationsEnabled = false;
      elements.pushStatusText.textContent = '차단됨';
      elements.pushStatusText.className = 'status-indicator warning';
      elements.pushPermissionBtn.textContent = '재요청';
    } else {
      state.settings.notificationsEnabled = false;
      elements.pushStatusText.textContent = '설정 안 됨';
      elements.pushStatusText.className = 'status-indicator warning';
    }
  }

  function requestNotificationPermission() {
    if (!("Notification" in window)) {
      showToast('이 브라우저는 푸시 알림을 지원하지 않습니다.', 'danger');
      return;
    }

    Notification.requestPermission().then(permission => {
      checkNotificationPermissionStatus();
      if (permission === 'granted') {
        showToast('알림 권한이 허용되었습니다!', 'success');
        triggerPushNotification('냉장고의 청소부 알림', '이제 유통기한이 임박한 식재료에 대해 푸시 알림을 드립니다. 🧹');
      } else {
        showToast('알림 권한이 거부되었습니다. 설정에서 활성화해주세요.', 'warning');
      }
      saveData();
    });
  }

  function triggerPushNotification(title, body) {
    if (Notification.permission === 'granted') {
      new Notification(title, {
        body: body,
        icon: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="20" fill="%234f46e5"/><text x="50" y="65" font-size="50" text-anchor="middle">🧹</text></svg>'
      });
    }
  }

  // Scan and build list of warning/expired notifications
  function checkExpiringIngredients() {
    const expiredCount = state.ingredients.filter(item => calculateDDay(item.expirationDate) < 0).length;
    const warningCount = state.ingredients.filter(item => {
      const dday = calculateDDay(item.expirationDate);
      return dday >= 0 && dday <= state.settings.warningDays;
    }).length;

    let systemNotifications = [];

    state.ingredients.forEach(item => {
      const dday = calculateDDay(item.expirationDate);
      if (dday < 0) {
        systemNotifications.push({
          type: 'danger',
          title: `만료 경고: ${item.emoji} ${item.name}`,
          desc: `유통기한이 ${Math.abs(dday)}일 만료되었습니다. 폐기 여부를 확인해주세요.`,
          time: '방금 전'
        });
      } else if (dday <= state.settings.warningDays) {
        systemNotifications.push({
          type: 'warning',
          title: `소비 권장: ${item.emoji} ${item.name}`,
          desc: `유통기한이 ${dday === 0 ? '오늘' : `${dday}일`} 남았습니다. 얼른 요리해 보세요!`,
          time: '방금 전'
        });
      }
    });

    // Update Notification Bell icon & Badge count
    if (systemNotifications.length > 0) {
      elements.notificationBadge.textContent = systemNotifications.length;
      elements.notificationBadge.classList.remove('hidden');
    } else {
      elements.notificationBadge.classList.add('hidden');
    }

    // Populate drawer content
    elements.drawerContent.innerHTML = '';
    if (systemNotifications.length === 0) {
      elements.drawerContent.innerHTML = '<p class="empty-notifications">새로운 알림이 없습니다.</p>';
    } else {
      systemNotifications.forEach(notify => {
        const itemHtml = document.createElement('div');
        itemHtml.className = `notify-item ${notify.type}`;
        itemHtml.innerHTML = `
          <div class="notify-item-icon">
            <i class="${notify.type === 'danger' ? 'fa-solid fa-circle-exclamation' : 'fa-solid fa-triangle-exclamation'}"></i>
          </div>
          <div class="notify-item-body">
            <span class="notify-title">${notify.title}</span>
            <span class="notify-desc">${notify.desc}</span>
            <span class="notify-time">${notify.time}</span>
          </div>
        `;
        elements.drawerContent.appendChild(itemHtml);
      });
    }

    return { expiredCount, warningCount };
  }

  // Trigger test notification
  function sendTestNotification() {
    if (state.settings.notificationsEnabled) {
      triggerPushNotification('🔔 냉장고의 청소부 테스트', '푸시 알림 기능이 정상적으로 활성화되었습니다! 맛있는 식사 되세요.');
    } else {
      showToast('푸시 알림 권한이 설정되어 있지 않습니다.', 'warning');
    }
  }

  // --- Rendering UI Tabs ---
  function updateUI() {
    const counts = checkExpiringIngredients();
    
    // Overall counts
    elements.statTotal.textContent = state.ingredients.length;
    elements.statWarning.textContent = counts.warningCount;
    elements.statDanger.textContent = counts.expiredCount;
    
    // Monthly consumption count
    const thisMonthStr = getTodayDateString().substring(0, 7); // "YYYY-MM"
    const consumedThisMonth = state.history.filter(h => 
      h.status === 'consumed' && h.actionDate.startsWith(thisMonthStr)
    ).length;
    elements.statConsumed.textContent = consumedThisMonth;

    // Render tab updates
    renderDashboardTab();
    renderFridgeTab();
    renderStatsTab();
  }

  // TAB 1: Dashboard Renderer
  function renderDashboardTab() {
    // 1. Expiring items shelf
    const expiringItems = state.ingredients.filter(item => {
      const dday = calculateDDay(item.expirationDate);
      return dday <= state.settings.warningDays;
    }).sort((a, b) => calculateDDay(a.expirationDate) - calculateDDay(b.expirationDate));

    elements.expiringListContainer.innerHTML = '';
    
    if (expiringItems.length === 0) {
      elements.expiringListContainer.innerHTML = `
        <div class="empty-state">
          <i class="fa-solid fa-circle-check empty-icon"></i>
          <p>유통기한이 임박하거나 만료된 식재료가 없습니다. 안전합니다!</p>
        </div>
      `;
    } else {
      expiringItems.forEach(item => {
        elements.expiringListContainer.appendChild(createIngredientCard(item, false)); // No detailed buttons on dashboard to keep simple
      });
    }

    // 2. Fridge Sections Visualizer
    const coldItems = state.ingredients.filter(item => item.location === 'cold');
    const freezeItems = state.ingredients.filter(item => item.location === 'freeze');
    const pantryItems = state.ingredients.filter(item => item.location === 'pantry');

    elements.boxCountCold.textContent = coldItems.length;
    elements.boxCountFreeze.textContent = freezeItems.length;
    elements.boxCountPantry.textContent = pantryItems.length;

    renderVisualTags(elements.visualColdItems, coldItems);
    renderVisualTags(elements.visualFreezeItems, freezeItems);
    renderVisualTags(elements.visualPantryItems, pantryItems);
  }

  function renderVisualTags(container, list) {
    container.innerHTML = '';
    if (list.length === 0) {
      container.innerHTML = '<span class="text-muted text-btn" style="font-size:11px;">보관된 항목 없음</span>';
      return;
    }
    list.forEach(item => {
      const dday = calculateDDay(item.expirationDate);
      const status = getIngredientStatus(dday);
      
      const tag = document.createElement('div');
      tag.className = `visual-item-tag ${status}`;
      tag.innerHTML = `
        <span>${item.emoji}</span>
        <span>${item.name}</span>
        <span class="visual-item-qty">${item.quantity}</span>
      `;
      // Open details modal on click
      tag.style.cursor = 'pointer';
      tag.addEventListener('click', () => {
        // Open edit/details mode
        openModal(item);
      });
      container.appendChild(tag);
    });
  }

  // TAB 2: Fridge (Full Management) Renderer
  function renderFridgeTab() {
    let filtered = [...state.ingredients];

    // Apply Search filter
    const query = state.activeFilters.search.toLowerCase().trim();
    if (query) {
      filtered = filtered.filter(item => item.name.toLowerCase().includes(query));
    }

    // Apply Location filter
    if (state.activeFilters.location !== 'all') {
      filtered = filtered.filter(item => item.location === state.activeFilters.location);
    }

    // Apply Category filter
    if (state.activeFilters.category !== 'all') {
      filtered = filtered.filter(item => item.category === state.activeFilters.category);
    }

    // Apply Status filter
    if (state.activeFilters.status !== 'all') {
      filtered = filtered.filter(item => {
        const dday = calculateDDay(item.expirationDate);
        return getIngredientStatus(dday) === state.activeFilters.status;
      });
    }

    // Apply Sorting
    filtered.sort((a, b) => {
      if (state.activeFilters.sortBy === 'expiration-asc') {
        return new Date(a.expirationDate) - new Date(b.expirationDate);
      }
      if (state.activeFilters.sortBy === 'expiration-desc') {
        return new Date(b.expirationDate) - new Date(a.expirationDate);
      }
      if (state.activeFilters.sortBy === 'name-asc') {
        return a.name.localeCompare(b.name, 'ko');
      }
      if (state.activeFilters.sortBy === 'added-desc') {
        return b.id.localeCompare(a.id); // Newer timestamps are alphabetically larger
      }
      return 0;
    });

    elements.filteredCount.textContent = filtered.length;

    // Render badges
    renderFilterBadges();

    // Render Grid Cards
    elements.ingredientsGrid.innerHTML = '';
    if (filtered.length === 0) {
      elements.ingredientsGrid.innerHTML = `
        <div class="empty-state">
          <i class="fa-solid fa-magnifying-glass empty-icon"></i>
          <p>등록된 식재료가 없거나 조건에 맞는 식재료가 없습니다. 새로 등록해 보세요!</p>
        </div>
      `;
    } else {
      filtered.forEach(item => {
        elements.ingredientsGrid.appendChild(createIngredientCard(item, true)); // Detailed edit buttons
      });
    }
  }

  function renderFilterBadges() {
    elements.activeBadgesContainer.innerHTML = '';
    
    // Helpers to add badge
    const addBadge = (label, key, defaultValue) => {
      const val = state.activeFilters[key];
      if (val && val !== defaultValue) {
        let text = `${label}: `;
        if (key === 'location') text += val === 'cold' ? '냉장' : val === 'freeze' ? '냉동' : '실온';
        else if (key === 'category') text += val;
        else if (key === 'status') text += val === 'fresh' ? '신선' : val === 'warning' ? '임박' : '만료';
        else if (key === 'search') text += `"${val}"`;

        const badge = document.createElement('div');
        badge.className = 'filter-badge';
        badge.innerHTML = `
          <span>${text}</span>
          <button data-filter-key="${key}" aria-label="Remove filter"><i class="fa-solid fa-xmark"></i></button>
        `;
        badge.querySelector('button').addEventListener('click', () => {
          state.activeFilters[key] = defaultValue;
          if (key === 'search') elements.searchInput.value = '';
          else if (key === 'location') elements.filterLocation.value = defaultValue;
          else if (key === 'category') elements.filterCategory.value = defaultValue;
          else if (key === 'status') elements.filterStatus.value = defaultValue;
          
          renderFridgeTab();
        });
        elements.activeBadgesContainer.appendChild(badge);
      }
    };

    addBadge('검색', 'search', '');
    addBadge('보관', 'location', 'all');
    addBadge('분류', 'category', 'all');
    addBadge('상태', 'status', 'all');
  }

  // Construct card DOM
  function createIngredientCard(item, showDetails = true) {
    const dday = calculateDDay(item.expirationDate);
    const status = getIngredientStatus(dday);
    
    let ddayText = '';
    if (dday < 0) ddayText = `만료 ${Math.abs(dday)}일째`;
    else if (dday === 0) ddayText = 'D-Day';
    else ddayText = `D-${dday}`;

    // Calculate percentage remaining for the progress bar
    // Let's assume progress is based on Purchase -> Expiration. If total days = 0, default to warning/fresh
    const purchaseDate = new Date(item.purchaseDate);
    const expirationDate = new Date(item.expirationDate);
    const totalDuration = expirationDate - purchaseDate;
    const remainingTime = expirationDate - new Date(getTodayDateString());
    
    let percentRemaining = 100;
    if (totalDuration > 0) {
      percentRemaining = Math.max(0, Math.min(100, (remainingTime / totalDuration) * 100));
    }
    if (dday < 0) percentRemaining = 0;

    const card = document.createElement('div');
    card.className = `ingredient-card ${status}`;
    card.innerHTML = `
      <div class="card-top">
        <div class="card-main-info">
          <div class="card-emoji">${item.emoji}</div>
          <div class="card-meta">
            <span class="card-name">${item.name}</span>
            <span class="card-category">${item.category}</span>
          </div>
        </div>
        <span class="dday-badge">${ddayText}</span>
      </div>

      <div class="card-details">
        <div class="detail-row">
          <span class="detail-label"><i class="fa-solid fa-location-dot"></i> 보관 위치</span>
          <span class="detail-val">${item.location === 'cold' ? '냉장실' : item.location === 'freeze' ? '냉동실' : '실온/팬트리'}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label"><i class="fa-solid fa-cubes"></i> 수량</span>
          <span class="detail-val">${item.quantity}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label"><i class="fa-regular fa-calendar-days"></i> 유통기한</span>
          <span class="detail-val">${item.expirationDate}</span>
        </div>
        <div class="card-progress-container">
          <div class="card-progress-bar" style="width: ${percentRemaining}%;"></div>
        </div>
      </div>

      ${item.memo ? `<div class="card-memo">${item.memo}</div>` : ''}

      ${showDetails ? `
        <div class="card-actions">
          <button class="action-btn btn-consume shrink-on-click" data-id="${item.id}">
            <i class="fa-solid fa-utensils"></i> 소비 완료
          </button>
          <button class="action-btn btn-waste shrink-on-click" data-id="${item.id}">
            <i class="fa-solid fa-trash-can"></i> 폐기(버림)
          </button>
        </div>
        <div class="card-actions-edit">
          <button class="icon-action-btn btn-edit shrink-on-click" data-id="${item.id}" title="수정" aria-label="Edit item">
            <i class="fa-solid fa-pen"></i>
          </button>
          <button class="icon-action-btn btn-delete shrink-on-click" data-id="${item.id}" title="삭제" aria-label="Delete item">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      ` : ''}
    `;

    // Hook card action listeners
    if (showDetails) {
      card.querySelector('.btn-consume').addEventListener('click', () => processIngredient(item.id, 'consumed'));
      card.querySelector('.btn-waste').addEventListener('click', () => processIngredient(item.id, 'wasted'));
      card.querySelector('.btn-edit').addEventListener('click', () => openModal(item));
      card.querySelector('.btn-delete').addEventListener('click', () => deleteIngredient(item.id));
    } else {
      // In dashboard view, click card to edit
      card.style.cursor = 'pointer';
      card.addEventListener('click', (e) => {
        openModal(item);
      });
    }

    return card;
  }

  // TAB 3: Consumption Stats Renderer (Includes Dynamic SVG Pie Chart)
  function renderStatsTab() {
    const consumedCount = state.history.filter(h => h.status === 'consumed').length;
    const wastedCount = state.history.filter(h => h.status === 'wasted').length;
    const totalProcessed = consumedCount + wastedCount;

    elements.legendCountConsumed.textContent = consumedCount;
    elements.legendCountWasted.textContent = wastedCount;

    let consumedRatio = 0;
    let wastedRatio = 0;
    let percentageText = '0%';

    if (totalProcessed > 0) {
      consumedRatio = consumedCount / totalProcessed;
      wastedRatio = wastedCount / totalProcessed;
      percentageText = `${Math.round(consumedRatio * 100)}%`;
    }

    elements.chartPercentageText.textContent = percentageText;

    // SVG Pie ring calculation (Radius is 40, Circumference is 2 * PI * 40 ≈ 251.2)
    const circumference = 251.2;
    
    // Set Consumed Slice
    const consumedOffset = circumference - (circumference * consumedRatio);
    elements.chartSliceConsumed.style.strokeDashoffset = consumedOffset;

    // Set Wasted Slice - Starts rotated from end of Consumed slice
    const wastedOffset = circumference - (circumference * wastedRatio);
    elements.chartSliceWasted.style.strokeDashoffset = wastedOffset;
    
    // Set rotation offset for wasted slice so it starts where consumed slice ends
    const rotatedAngle = -90 + (360 * consumedRatio);
    elements.chartSliceWasted.setAttribute('transform', `rotate(${rotatedAngle} 50 50)`);

    // Eco Score logic
    let score = 100;
    if (totalProcessed > 0) {
      // Deduct 10 points for each wasted item, add 2 points for consumed, capped at 100 and min 0
      score = 100 - (wastedCount * 10) + (consumedCount * 2);
      score = Math.max(0, Math.min(100, score));
    }

    elements.ecoScore.textContent = score;
    elements.ecoScoreBar.style.width = `${score}%`;

    // Dynamic environmental suggestions
    let feedback = '';
    if (totalProcessed === 0) {
      feedback = '아직 등록된 소비 기록이 없습니다. 냉장고 식재료를 제때 먹어 에코 스코어를 높여보세요!';
    } else if (score >= 90) {
      feedback = '🎉 대단합니다! 거의 버려지는 음식물 없이 지혜롭게 소비 중이시군요. 지구를 구하고 계십니다!';
    } else if (score >= 70) {
      feedback = '🌱 양호합니다. 식재료를 기한 전에 섭취하기 위해 장보기 계획을 조금만 더 신경 써 보세요!';
    } else {
      feedback = '⚠️ 주의가 필요해요! 유통기한이 지나 냉장고 청소기 신세로 전락한 식재료가 많습니다. 알림을 자주 확인하고, 냉장고 문 쪽에 유통기한을 크게 써 붙여보세요.';
    }
    elements.ecoFeedback.textContent = feedback;

    // Render history log
    renderHistoryTable();
  }

  function renderHistoryTable() {
    elements.historyTableBody.innerHTML = '';
    
    if (state.history.length === 0) {
      elements.historyTableBody.innerHTML = `
        <tr>
          <td colspan="4" class="text-center text-muted">최근 소비/폐기 내역이 없습니다.</td>
        </tr>
      `;
      return;
    }

    // Show latest records first
    const sortedHistory = [...state.history].sort((a, b) => b.actionDate.localeCompare(a.actionDate));

    sortedHistory.forEach(h => {
      const tr = document.createElement('tr');
      
      const badgeClass = h.status === 'consumed' ? 'consumed' : 'wasted';
      const badgeText = h.status === 'consumed' ? '소비함' : '버려짐';

      tr.innerHTML = `
        <td><strong>${h.emoji} ${h.name}</strong></td>
        <td><span class="badge-status ${badgeClass}">${badgeText}</span></td>
        <td><span class="text-muted">${h.expirationDate}</span></td>
        <td>${h.actionDate}</td>
      `;
      elements.historyTableBody.appendChild(tr);
    });
  }

  // --- Ingredient Actions ---
  function processIngredient(id, status) {
    const index = state.ingredients.findIndex(item => item.id === id);
    if (index === -1) return;

    const item = state.ingredients[index];
    
    // Add to history
    state.history.push({
      id: 'h_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
      name: item.name,
      emoji: item.emoji,
      status: status,
      expirationDate: item.expirationDate,
      actionDate: getTodayDateString()
    });

    // Remove from ingredients list
    state.ingredients.splice(index, 1);

    saveData();
    updateUI();

    if (status === 'consumed') {
      showToast(`'${item.name}' 식재료를 맛있게 소비했습니다! 🥗`, 'success');
    } else {
      showToast(`'${item.name}' 식재료를 폐기 기록으로 보냈습니다. 🗑️`, 'warning');
    }
  }

  function deleteIngredient(id) {
    const item = state.ingredients.find(item => item.id === id);
    if (!item) return;

    if (confirm(`'${item.name}'을(를) 정말 삭제하시겠습니까? (소비/폐기 기록에 남지 않습니다)`)) {
      state.ingredients = state.ingredients.filter(i => i.id !== id);
      saveData();
      updateUI();
      showToast(`식재료 '${item.name}'이(가) 완전히 삭제되었습니다.`, 'danger');
    }
  }

  // --- Modal Controllers ---
  function openModal(itemToEdit = null) {
    // Reset form
    elements.ingredientForm.reset();
    
    if (itemToEdit) {
      elements.modalTitle.textContent = '식재료 수정하기';
      elements.ingredientId.value = itemToEdit.id;
      elements.ingredientName.value = itemToEdit.name;
      elements.emojiPreview.textContent = itemToEdit.emoji;
      elements.ingredientEmoji.value = itemToEdit.emoji;
      elements.ingredientCategory.value = itemToEdit.category;
      elements.ingredientLocation.value = itemToEdit.location;
      elements.ingredientQuantity.value = itemToEdit.quantity;
      elements.ingredientPurchaseDate.value = itemToEdit.purchaseDate;
      elements.ingredientExpirationDate.value = itemToEdit.expirationDate;
      elements.ingredientMemo.value = itemToEdit.memo || '';
    } else {
      elements.modalTitle.textContent = '새 식재료 등록하기';
      elements.ingredientId.value = '';
      elements.emojiPreview.textContent = '🍎';
      elements.ingredientEmoji.value = '🍎';
      
      const today = getTodayDateString();
      elements.ingredientPurchaseDate.value = today;
      elements.ingredientExpirationDate.value = today;
    }
    
    elements.ingredientModal.classList.add('active');
  }

  function closeModal() {
    elements.ingredientModal.classList.remove('active');
  }

  function handleFormSubmit(e) {
    e.preventDefault();

    const id = elements.ingredientId.value;
    const name = elements.ingredientName.value.trim();
    const emoji = elements.ingredientEmoji.value;
    const category = elements.ingredientCategory.value;
    const location = elements.ingredientLocation.value;
    const quantity = elements.ingredientQuantity.value.trim();
    const purchaseDate = elements.ingredientPurchaseDate.value;
    const expirationDate = elements.ingredientExpirationDate.value;
    const memo = elements.ingredientMemo.value.trim();

    if (!name || !category || !location || !quantity || !expirationDate) {
      showToast('필수 필드(*)를 모두 입력해 주세요.', 'warning');
      return;
    }

    if (new Date(purchaseDate) > new Date(expirationDate)) {
      showToast('유통기한은 구매일보다 빠를 수 없습니다.', 'warning');
      return;
    }

    if (id) {
      // Edit mode
      const index = state.ingredients.findIndex(item => item.id === id);
      if (index !== -1) {
        state.ingredients[index] = {
          ...state.ingredients[index],
          name, emoji, category, location, quantity, purchaseDate, expirationDate, memo
        };
        showToast(`식재료 '${name}' 수정 완료.`, 'info');
      }
    } else {
      // Add mode
      const newIngredient = {
        id: 'ing_' + Date.now(),
        name, emoji, category, location, quantity, purchaseDate, expirationDate, memo
      };
      state.ingredients.push(newIngredient);
      showToast(`새 식재료 '${name}'이(가) 등록되었습니다.`, 'success');
    }

    saveData();
    closeModal();
    updateUI();
  }

  // --- Setting Actions ---
  function clearHistory() {
    if (confirm('소비/폐기 모든 기록을 영구 삭제하시겠습니까? (복구 불가능)')) {
      state.history = [];
      saveData();
      updateUI();
      showToast('소비 이력이 완전히 청소되었습니다.', 'danger');
    }
  }

  function loadSampleData() {
    const today = new Date();
    
    const dMinus5 = new Date(); dMinus5.setDate(today.getDate() - 5);
    const dMinus2 = new Date(); dMinus2.setDate(today.getDate() - 2);
    
    const dPlus1 = new Date(); dPlus1.setDate(today.getDate() + 1);
    const dPlus2 = new Date(); dPlus2.setDate(today.getDate() + 2);
    const dPlus5 = new Date(); dPlus5.setDate(today.getDate() + 5);
    const dPlus15 = new Date(); dPlus15.setDate(today.getDate() + 15);
    
    const samples = [
      { id: 'sample_1', name: '신선한 우유', emoji: '🥛', category: '유제품', location: 'cold', quantity: '1병', purchaseDate: formatDateToString(dMinus2), expirationDate: formatDateToString(dPlus1), memo: '내일 아침까지 마시기' },
      { id: 'sample_2', name: '돼지 삼겹살', emoji: '🥩', category: '육류', location: 'cold', quantity: '600g', purchaseDate: formatDateToString(dMinus2), expirationDate: formatDateToString(dPlus2), memo: '가급적 빨리 요리하기' },
      { id: 'sample_3', name: '바나나', emoji: '🍌', category: '과일', location: 'pantry', quantity: '1송이', purchaseDate: formatDateToString(today), expirationDate: formatDateToString(dPlus5), memo: '' },
      { id: 'sample_4', name: '냉동 만두', emoji: '🥟', category: '가공식품', location: 'freeze', quantity: '1봉지', purchaseDate: formatDateToString(dMinus5), expirationDate: formatDateToString(dPlus15), memo: '야식용 만두' },
      { id: 'sample_5', name: '상한 상추', emoji: '🥬', category: '채소', location: 'cold', quantity: '1봉지', purchaseDate: formatDateToString(dMinus5), expirationDate: formatDateToString(dMinus2), memo: '헉! 상했나 확인' }
    ];

    state.ingredients = [...state.ingredients, ...samples];
    
    // Add some sample history logs
    const historySamples = [
      { id: 'sh_1', name: '딸기 요거트', emoji: '🥛', status: 'consumed', expirationDate: formatDateToString(dMinus2), actionDate: formatDateToString(dMinus2) },
      { id: 'sh_2', name: '대파', emoji: '🧅', status: 'wasted', expirationDate: formatDateToString(dMinus5), actionDate: formatDateToString(dMinus2) },
      { id: 'sh_3', name: '두부', emoji: '⬜', status: 'consumed', expirationDate: formatDateToString(dMinus2), actionDate: formatDateToString(today) }
    ];
    state.history = [...state.history, ...historySamples];

    saveData();
    updateUI();
    showToast('5개의 샘플 식재료와 통계가 추가되었습니다.', 'success');
  }

  function resetAllData() {
    if (confirm('⚠️ 경고: 모든 식재료, 소비 이력 및 설정을 초기화하고 공장 출하 상태로 되돌립니다. 진행하시겠습니까?')) {
      localStorage.removeItem('fridge_butler_state');
      state = {
        ingredients: [],
        history: [],
        settings: {
          warningDays: 3,
          notificationsEnabled: false
        },
        activeFilters: {
          search: '',
          location: 'all',
          category: 'all',
          status: 'all',
          sortBy: 'expiration-asc'
        },
        theme: 'dark'
      };
      setupTheme();
      checkNotificationPermissionStatus();
      updateUI();
      showToast('앱이 성공적으로 초기화되었습니다.', 'danger');
    }
  }

  // --- Listeners Registration ---
  function registerEventListeners() {
    // Theme toggle button
    elements.themeToggleBtn.addEventListener('click', toggleTheme);

    // Notification Drawer toggle
    elements.notificationBellBtn.addEventListener('click', () => {
      elements.notificationDrawer.classList.toggle('active');
    });
    elements.closeDrawerBtn.addEventListener('click', () => {
      elements.notificationDrawer.classList.remove('active');
    });

    // Quick add / Standard add button
    elements.quickAddBtn.addEventListener('click', () => openModal());
    elements.addIngredientBtn.addEventListener('click', () => openModal());
    elements.modalCloseBtn.addEventListener('click', closeModal);
    elements.modalCancelBtn.addEventListener('click', closeModal);

    // Emoji change by clicking on emoji preview box
    elements.emojiPreview.addEventListener('click', () => {
      const customEmoji = prompt('원하는 이모지 아이콘을 1개 입력해 주세요. (또는 다른 텍스트 입력 가능)', elements.emojiPreview.textContent);
      if (customEmoji !== null) {
        const cleanEmoji = customEmoji.trim().substring(0, 2); // Cap at 2 chars (supports multi-byte emojis)
        if (cleanEmoji) {
          elements.emojiPreview.textContent = cleanEmoji;
          elements.ingredientEmoji.value = cleanEmoji;
        }
      }
    });

    // Form Auto-Emoji Matching on Name Keyup
    elements.ingredientName.addEventListener('input', (e) => {
      const name = e.target.value;
      const matched = autoMatchEmoji(name);
      elements.emojiPreview.textContent = matched;
      elements.ingredientEmoji.value = matched;
    });

    // Form submit
    elements.ingredientForm.addEventListener('submit', handleFormSubmit);

    // Search bar event
    elements.searchInput.addEventListener('input', (e) => {
      state.activeFilters.search = e.target.value;
      renderFridgeTab();
    });

    // Filters event listeners
    elements.filterLocation.addEventListener('change', (e) => {
      state.activeFilters.location = e.target.value;
      renderFridgeTab();
    });
    elements.filterCategory.addEventListener('change', (e) => {
      state.activeFilters.category = e.target.value;
      renderFridgeTab();
    });
    elements.filterStatus.addEventListener('change', (e) => {
      state.activeFilters.status = e.target.value;
      renderFridgeTab();
    });
    elements.sortBy.addEventListener('change', (e) => {
      state.activeFilters.sortBy = e.target.value;
      renderFridgeTab();
    });

    // Setting interactions
    elements.pushPermissionBtn.addEventListener('click', requestNotificationPermission);
    elements.settingsWarningDays.addEventListener('change', (e) => {
      state.settings.warningDays = parseInt(e.target.value);
      saveData();
      updateUI();
      showToast(`임박 기준일이 ${state.settings.warningDays}일 전으로 수정되었습니다.`, 'info');
    });
    elements.testNotifyBtn.addEventListener('click', sendTestNotification);
    elements.loadSampleBtn.addEventListener('click', loadSampleData);
    elements.resetAllBtn.addEventListener('click', resetAllData);
    elements.clearHistoryBtn.addEventListener('click', clearHistory);
  }

  // --- Start the App! ---
  init();
});
