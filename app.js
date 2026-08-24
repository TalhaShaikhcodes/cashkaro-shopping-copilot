/* ==========================================================================
   CashKaro Shopping Copilot - Conversational State Engine
   ========================================================================== */

// 1. Mock Database
const productDatabase = {
  shoes: [
    {
      id: 'shoe-nike',
      name: 'Nike Pegasus 41',
      retailer: 'Myntra',
      retailerShort: 'MYN',
      originalPrice: 4799,
      cashback: 240,
      effectivePrice: 4559,
      image: 'assets/images/nike_pegasus.png',
      tagline: 'Best for daily road running',
      badge: 'Best Match',
      badgeClass: 'orange',
      highlights: [
        'Fits your ₹5,000 budget perfectly',
        'Designed specifically for daily road running mileage',
        'Strongest net value after ₹240 estimated cashback',
        'Sourced from Myntra, an eligible CashKaro tracked retailer'
      ]
    },
    {
      id: 'shoe-asics',
      name: 'ASICS Gel-Contend',
      retailer: 'Ajio',
      retailerShort: 'AJI',
      originalPrice: 4699,
      cashback: 180,
      effectivePrice: 4519,
      image: 'assets/images/asics_gel.png',
      tagline: 'Good cushioning for everyday runs',
      badge: 'Highly Cushioned',
      badgeClass: 'blue',
      highlights: [
        'Premium Gel cushioning protects heels during road impact',
        'Optimal ventilation mesh keeps feet cool',
        'Earn ₹180 estimated cashback on Ajio orders'
      ]
    },
    {
      id: 'shoe-adidas',
      name: 'Adidas Duramo Speed',
      retailer: 'Flipkart',
      retailerShort: 'FK',
      originalPrice: 4599,
      cashback: 120,
      effectivePrice: 4479,
      image: 'assets/images/adidas_duramo.png',
      tagline: 'Best budget option',
      badge: 'Lowest Price',
      badgeClass: 'blue',
      highlights: [
        'Lowest effective price in the selection (₹4,479)',
        'Durable Adiwear rubber outsole resists pavement wear',
        'Eligible for Flipkart affiliate rewards tracking'
      ]
    }
  ],
  phones: [
    {
      id: 'phone-oneplus',
      name: 'OnePlus Nord CE 4 5G',
      retailer: 'Amazon',
      retailerShort: 'AMZ',
      originalPrice: 24999,
      cashback: 500,
      effectivePrice: 24499,
      image: 'assets/images/asics_gel.png', // Fallback visual
      tagline: 'Best battery and clean OS',
      badge: 'Best Match',
      badgeClass: 'orange',
      highlights: [
        'Fits your ₹30,000 budget with room to spare',
        'Fast 100W SuperVOOC charger included',
        '₹500 estimated cashback will transfer to bank'
      ]
    },
    {
      id: 'phone-realme',
      name: 'Realme 12 Pro 5G',
      retailer: 'Ajio',
      retailerShort: 'AJI',
      originalPrice: 23999,
      cashback: 600,
      effectivePrice: 23399,
      image: 'assets/images/nike_pegasus.png', // Fallback visual
      tagline: 'Exceptional camera design',
      badge: 'Highest Cashback',
      badgeClass: 'orange',
      highlights: [
        '120Hz curved AMOLED display feels premium',
        'Sony IMX882 sensor captures stunning low-light shots',
        'Get ₹600 estimated cashback via Ajio affiliate track'
      ]
    },
    {
      id: 'phone-redmi',
      name: 'Redmi Note 13 Pro 5G',
      retailer: 'Flipkart',
      retailerShort: 'FK',
      originalPrice: 25999,
      cashback: 400,
      effectivePrice: 25599,
      image: 'assets/images/adidas_duramo.png', // Fallback visual
      tagline: 'Highest megapixel resolution',
      badge: 'Best Camera',
      badgeClass: 'blue',
      highlights: [
        'Unreal 200MP camera for ultra-high detail zooming',
        'Corning Gorilla Glass Victus screen durability',
        'Includes ₹400 Flipkart cashback tracking'
      ]
    }
  ],
  laptops: [
    {
      id: 'laptop-lenovo',
      name: 'Lenovo IdeaPad Slim 3',
      retailer: 'Amazon',
      retailerShort: 'AMZ',
      originalPrice: 38990,
      cashback: 800,
      effectivePrice: 38190,
      image: 'assets/images/adidas_duramo.png', // Fallback visual
      tagline: 'Best college all-rounder',
      badge: 'Best Match',
      badgeClass: 'orange',
      highlights: [
        'Under your ₹40,000 constraint',
        'Lightweight design (1.55kg) fits in backpacks easily',
        '₹800 estimated cashback tracks to account'
      ]
    },
    {
      id: 'laptop-hp',
      name: 'HP 15s Ryzen 3',
      retailer: 'Flipkart',
      retailerShort: 'FK',
      originalPrice: 37990,
      cashback: 600,
      effectivePrice: 37390,
      image: 'assets/images/asics_gel.png', // Fallback visual
      tagline: 'Longest battery life',
      badge: 'Value Pick',
      badgeClass: 'blue',
      highlights: [
        'Up to 9 hours of battery runtime for lectures',
        'Full-size keyboard with numeric keypad',
        '₹600 tracked cashback available'
      ]
    },
    {
      id: 'laptop-asus',
      name: 'ASUS Vivobook 15',
      retailer: 'Croma',
      retailerShort: 'CRO',
      originalPrice: 39990,
      cashback: 1000,
      effectivePrice: 38990,
      image: 'assets/images/nike_pegasus.png', // Fallback visual
      tagline: 'Crispest screen display',
      badge: 'Highest Cashback',
      badgeClass: 'orange',
      highlights: [
        'Narrow-bezel anti-glare display panel',
        'Ryzen processor delivers fast multitasking performance',
        '₹1,000 highest cashback available via Croma tracking'
      ]
    }
  ],
  skincare: [
    {
      id: 'skin-minimalist',
      name: 'Minimalist Oily Skin Set',
      retailer: 'Myntra',
      retailerShort: 'MYN',
      originalPrice: 1499,
      cashback: 150,
      effectivePrice: 1349,
      image: 'assets/images/nike_pegasus.png', // Fallback visual
      tagline: 'Best for acne & pore control',
      badge: 'Best Match',
      badgeClass: 'orange',
      highlights: [
        'Well under your ₹2,000 budget',
        'Contains Salicylic Acid Cleanser + Niacinamide Serum',
        'Earn ₹150 estimated cashback via Myntra'
      ]
    },
    {
      id: 'skin-derma',
      name: 'The Derma Co Acne Combo',
      retailer: 'Nykaa',
      retailerShort: 'NYK',
      originalPrice: 1299,
      cashback: 100,
      effectivePrice: 1199,
      image: 'assets/images/asics_gel.png', // Fallback visual
      tagline: 'Best dermatologist approved',
      badge: 'Derm Pick',
      badgeClass: 'blue',
      highlights: [
        'Fragrance-free formula ideal for sensitive oily skin',
        'Helps control sebum production',
        '₹100 Nykaa cashback subject to tracking validation'
      ]
    },
    {
      id: 'skin-foxtale',
      name: 'Foxtale Hydrating Kit',
      retailer: 'Amazon',
      retailerShort: 'AMZ',
      originalPrice: 999,
      cashback: 50,
      effectivePrice: 949,
      image: 'assets/images/adidas_duramo.png', // Fallback visual
      tagline: 'Best budget daily routine',
      badge: 'Lowest Price',
      badgeClass: 'blue',
      highlights: [
        'Very budget friendly (₹949 net)',
        'Combines daily cleanser + lightweight moisturizer gel',
        'Tracked Amazon rewards applied automatically'
      ]
    }
  ],
  headphones: [
    {
      id: 'head-sony',
      name: 'Sony WH-CH720N Wireless ANC',
      retailer: 'Amazon',
      retailerShort: 'AMZ',
      originalPrice: 4990,
      cashback: 300,
      effectivePrice: 4690,
      image: 'assets/images/asics_gel.png', // Fallback visual
      tagline: 'Best entry-level ANC travel headphones',
      badge: 'Best Match',
      badgeClass: 'orange',
      highlights: [
        'Active Noise Cancellation blocks cabin noise during travel',
        'Lightweight design (192g) for long-duration wear comfort',
        'Earn ₹300 estimated cashback via Amazon reward scheme'
      ]
    },
    {
      id: 'head-jbl',
      name: 'JBL Tune 770NC',
      retailer: 'Croma',
      retailerShort: 'CRO',
      originalPrice: 4799,
      cashback: 200,
      effectivePrice: 4599,
      image: 'assets/images/nike_pegasus.png', // Fallback visual
      tagline: 'Deep bass tuning and 70-hour battery',
      badge: 'Value Pick',
      badgeClass: 'blue',
      highlights: [
        'Up to 70 hours of massive battery life',
        'JBL Pure Bass Sound profile',
        '₹200 tracked cashback available via Croma'
      ]
    }
  ]
};

// 2. Global State object
const appState = {
  currentScreen: 'screen-home',
  isConversing: false,
  historyStack: [],
  userQuery: '',
  intent: {
    category: '',
    budget: '',
    useCase: '',
    key: 'shoes'
  },
  products: [],
  selectedProduct: null,
  activeSort: 'match',
  trackingLog: {
    sessionId: '',
    timeActivated: ''
  },
  savedIntents: [
    {
      id: 'saved-shoes',
      category: 'Running shoes',
      budget: 'under ₹5,000',
      useCase: 'Daily road running',
      summary: 'Best options',
      dbKey: 'shoes',
      dateSaved: 'Aug 24',
      recency: 'Today',
      queryText: 'I need running shoes under ₹5,000 for daily road running'
    },
    {
      id: 'saved-headphones',
      category: 'Wireless headphones',
      budget: 'under ₹5,000',
      useCase: 'Travel + ANC',
      summary: 'Travel + ANC',
      dbKey: 'headphones',
      dateSaved: 'Aug 24',
      recency: 'Today',
      queryText: 'I need wireless headphones under ₹5,000 with ANC for travel'
    },
    {
      id: 'saved-phone',
      category: 'Best phone',
      budget: 'under ₹30,000',
      useCase: 'Camera + battery',
      summary: 'Camera + battery',
      dbKey: 'phones',
      dateSaved: 'Aug 23',
      recency: 'Yesterday',
      queryText: 'Find me the best smartphone under ₹30,000 with a great camera'
    },
    {
      id: 'saved-laptop',
      category: 'Laptop for college',
      budget: 'under ₹60,000',
      useCase: 'Under ₹60,000',
      summary: 'Under ₹60,000',
      dbKey: 'laptops',
      dateSaved: 'Aug 21',
      recency: 'Earlier',
      queryText: 'Suggest a budget laptop for college students around ₹40,000'
    }
  ],
  isResuming: false
};

// 3. Navigation History and Screen Routers
// Global helper to display simulated app notifications/toasts
function triggerToast(tabName) {
  const body = document.getElementById('app-body');
  const existing = document.querySelector('.mock-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'mock-toast';
  toast.style.cssText = `
    position: absolute;
    bottom: 110px; /* Stay clear of the elevated input bar */
    left: 50%;
    transform: translateX(-50%);
    background-color: #334155;
    color: #ffffff;
    padding: 8px 16px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 600;
    white-space: nowrap;
    z-index: 1000;
    opacity: 0;
    transition: opacity 0.2s ease-out;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  `;
  toast.textContent = tabName.includes('Exit') ? `${tabName}...` : `CK ${tabName} is fully integrated in live app.`;
  body.appendChild(toast);
  
  setTimeout(() => { toast.style.opacity = '1'; }, 50);
  setTimeout(() => { 
    toast.style.opacity = '0'; 
    setTimeout(() => { toast.remove(); }, 200);
  }, 2200);
}

function navigateTo(screenId) {
  const targetScreen = document.getElementById(screenId);
  if (!targetScreen) return;

  if (appState.currentScreen !== screenId) {
    if (screenId === 'screen-home') {
      appState.historyStack = [];
    } else {
      appState.historyStack.push(appState.currentScreen);
    }
  }

  document.querySelectorAll('.app-screen').forEach(screen => {
    screen.classList.remove('active');
  });
  targetScreen.classList.add('active');
  appState.currentScreen = screenId;

  // Render Header Back and Chats Button states
  const backBtn = document.getElementById('btn-back');
  const chatsBtn = document.getElementById('btn-header-chats');
  const disabledBackScreens = ['screen-handoff', 'screen-success'];
  
  if (screenId === 'screen-chats') {
    backBtn.classList.add('visible');
    if (chatsBtn) chatsBtn.classList.remove('visible');
  } else if (screenId === 'screen-home') {
    backBtn.classList.add('visible');
    if (chatsBtn) chatsBtn.classList.add('visible');
  } else {
    if (disabledBackScreens.includes(screenId)) {
      backBtn.classList.remove('visible');
    } else {
      backBtn.classList.add('visible');
    }
    if (chatsBtn) chatsBtn.classList.remove('visible');
  }

  // Scroll viewport to top on screen swap
  document.getElementById('app-body').scrollTop = 0;
}

function navigateBack() {
  if (appState.currentScreen === 'screen-home') {
    if (appState.isConversing) {
      // If on home screen and conversing, go back to empty chat canvas
      resetToWelcomeCanvas();
    } else {
      // Simulate exiting Copilot to CashKaro main app Home screen
      triggerToast('Exit to CashKaro Home screen');
    }
  } else if (appState.currentScreen === 'screen-chats') {
    navigateTo('screen-home');
  } else if (appState.currentScreen === 'screen-detail') {
    // Return back to conversational thread
    navigateTo('screen-home');
    scrollToChatBottom();
  } else if (appState.historyStack.length > 0) {
    const previousScreen = appState.historyStack.pop();
    appState.currentScreen = previousScreen; 
    navigateTo(previousScreen);
  }
}

// Reset conversational state back to empty welcome canvas
function resetToWelcomeCanvas() {
  appState.isConversing = false;
  appState.isResuming = false;
  appState.userQuery = '';
  
  // Slide elements back
  const welcome = document.getElementById('chat-welcome-canvas');
  if (welcome) welcome.classList.remove('fade-out');
  
  const thread = document.getElementById('chat-thread');
  if (thread) {
    thread.style.display = 'none';
    thread.innerHTML = '';
  }
  
  document.getElementById('chat-input').value = '';
  
  // Restore default welcome title
  const titleEl = document.querySelector('.welcome-title');
  if (titleEl) titleEl.textContent = 'Shop smarter with CashKaro';

  // Update header buttons
  const backBtn = document.getElementById('btn-back');
  if (backBtn) backBtn.classList.add('visible');
  const chatsBtn = document.getElementById('btn-header-chats');
  if (chatsBtn) chatsBtn.classList.add('visible');

  // Sync Chats UI
  renderSavedIntentsUI();
}

// 4. Intent parsing algorithm
function parseQuery(queryText) {
  appState.userQuery = queryText;
  const cleanText = queryText.toLowerCase();
  
  let category = 'Running Shoes';
  let budget = '₹5,000 max';
  let useCase = 'Daily road running';
  let dbKey = 'shoes';
  let replyText = "Got it. I'll prioritize road-running shoes under ₹5,000 and focus on cushioning and value. Here are the strongest matches:";

  if (cleanText.includes('phone') || cleanText.includes('mobile') || cleanText.includes('smartphone')) {
    category = 'Smartphones';
    dbKey = 'phones';
    budget = '₹30,000 max';
    useCase = 'Photography & Fast Charging';
    replyText = "Got it. I'll prioritize smartphones under ₹30,000 and focus on camera qualities and fast charging. Here are the strongest matches:";
    
    const budgetMatch = queryText.match(/₹?\s?(\d{2,3},?\d{3})/);
    if (budgetMatch) {
      budget = `₹${budgetMatch[1]} max`;
      replyText = `Got it. I'll prioritize smartphones under ${budget} and find the best value options. Here are the matches:`;
    }
  } else if (cleanText.includes('laptop') || cleanText.includes('computer')) {
    category = 'Laptops';
    dbKey = 'laptops';
    budget = '₹40,000 max';
    useCase = 'College workload & portability';
    replyText = "Got it. I'll prioritize student laptops under ₹40,000 and focus on battery runtime and lightweight frames. Here are the matches:";

    const budgetMatch = queryText.match(/₹?\s?(\d{2,3},?\d{3})/);
    if (budgetMatch) {
      budget = `₹${budgetMatch[1]} max`;
      replyText = `Got it. I'll prioritize student laptops under ${budget} and check retailer cashback options. Here are the matches:`;
    }
  } else if (cleanText.includes('skin') || cleanText.includes('cream') || cleanText.includes('serum') || cleanText.includes('skincare')) {
    category = 'Skincare Products';
    dbKey = 'skincare';
    budget = '₹2,000 max';
    useCase = 'Oily skin daily regimen';
    replyText = "Got it. I'll prioritize oily-skin skincare combos under ₹2,000 with active ingredients and high cashback. Here are the matches:";

    const budgetMatch = queryText.match(/₹?\s?(\d{1,3},?\d{3})/);
    if (budgetMatch) {
      budget = `₹${budgetMatch[1]} max`;
      replyText = `Got it. I'll prioritize skincare products under ${budget} that fit oily skin routines. Here are the matches:`;
    }
  } else if (cleanText.includes('headphone') || cleanText.includes('earphone') || cleanText.includes('audio') || cleanText.includes('sound')) {
    category = 'Wireless Headphones';
    dbKey = 'headphones';
    budget = '₹5,000 max';
    useCase = 'Travel + ANC';
    replyText = "Got it. I'll prioritize wireless headphones under ₹5,000 and focus on Active Noise Cancellation (ANC) and travel features. Here are the matches:";

    const budgetMatch = queryText.match(/₹?\s?(\d{1,3},?\d{3})/);
    if (budgetMatch) {
      budget = `₹${budgetMatch[1]} max`;
      replyText = `Got it. I'll prioritize wireless headphones under ${budget} and check Croma/Amazon cashback. Here are the matches:`;
    }
  } else {
    // Default running shoe parsing
    const budgetMatch = queryText.match(/₹?\s?(\d{1,3},?\d{3})/);
    if (budgetMatch) {
      budget = `₹${budgetMatch[1]} max`;
      replyText = `Got it. I'll prioritize road-running shoes under ${budget} focusing on comfort and value. Here are the matches:`;
    }
    
    if (cleanText.includes('trail') || cleanText.includes('forest') || cleanText.includes('mountain')) {
      useCase = 'Trail running / Off-road';
      replyText = `Got it. I'll prioritize trail-running shoes under ${budget} with rugged outsoles. Here are the matches:`;
    }
  }

  appState.intent = {
    category,
    budget,
    useCase,
    key: dbKey,
    replyText
  };

  appState.products = [...productDatabase[dbKey]];
}

// 5. Append User and Assistant Bubbles to thread
function runIntentAnalysis(queryText) {
  if (appState.currentScreen !== 'screen-home') {
    navigateTo('screen-home');
  }

  appState.isConversing = true;
  document.getElementById('btn-back').classList.add('visible');

  // Fade out welcome canvas
  const welcomeCanvas = document.getElementById('chat-welcome-canvas');
  welcomeCanvas.classList.add('fade-out');

  // Prepare chat thread
  const chatThread = document.getElementById('chat-thread');
  chatThread.style.display = 'flex';
  chatThread.innerHTML = ''; // Clear previous bubbles

  // A. Append User bubble
  appendChatBubble(queryText, 'user');

  // B. Append Copilot Typing bubble
  const typingBubble = appendTypingIndicator();

  // Scroll to bottom
  scrollToChatBottom();

  // Trigger parsing and timer
  parseQuery(queryText);

  setTimeout(() => {
    // Remove typing bubble
    typingBubble.remove();

    // C. Append Copilot response text bubble
    appendChatBubble(appState.intent.replyText, 'assistant');

    // D. Append Contextual Match Deck (sorting tabs + list cards)
    appendCommerceMatchDeck();

    // Scroll to bottom
    scrollToChatBottom();
  }, 1200);
}

function appendChatBubble(text, sender) {
  const thread = document.getElementById('chat-thread');
  const bubble = document.createElement('div');
  bubble.className = `message-bubble ${sender}-message`;
  bubble.textContent = text;
  thread.appendChild(bubble);
  return bubble;
}

function appendTypingIndicator() {
  const thread = document.getElementById('chat-thread');
  const bubble = document.createElement('div');
  bubble.className = 'message-bubble assistant-message';
  bubble.innerHTML = `
    <div class="typing-indicator">
      <span></span>
      <span></span>
      <span></span>
    </div>
  `;
  thread.appendChild(bubble);
  return bubble;
}

function appendCommerceMatchDeck() {
  const thread = document.getElementById('chat-thread');
  const deck = document.createElement('div');
  deck.className = 'chat-recommendations-deck';
  deck.id = 'inline-recommendations-deck';

  deck.innerHTML = `
    <div class="chat-sort-header">
      <!-- Inline Price disclaimer -->
      <div class="price-disclaimer-badge">
        <span class="material-icons-round">info</span>
        <span>Effective Price = Retail Price − Estimated Cashback</span>
      </div>
      <!-- Sort pills -->
      <div class="filter-sort-controls">
        <button class="control-btn ${appState.activeSort === 'match' ? 'active' : ''}" id="sort-match">
          <span class="material-icons-round sort-btn-icon">auto_awesome</span>
          <span>Best Match</span>
        </button>
        <button class="control-btn ${appState.activeSort === 'price' ? 'active' : ''}" id="sort-price">
          <span class="material-icons-round sort-btn-icon">price_check</span>
          <span>Lowest Price</span>
        </button>
        <button class="control-btn ${appState.activeSort === 'cashback' ? 'active' : ''}" id="sort-cashback">
          <span class="material-icons-round sort-btn-icon">savings</span>
          <span>Most Cashback</span>
        </button>
      </div>
    </div>
    
    <!-- Matching Product list wrapper -->
    <div class="recommendations-list" id="inline-product-cards-container">
      <!-- Injected cards -->
    </div>
    
    <!-- Explainer accordion -->
    <div class="why-these-accordion">
      <details class="accordion-details">
        <summary class="accordion-summary">
          <span class="material-icons-round summary-icon">lightbulb</span>
          <span>How did the Copilot pick these?</span>
          <span class="material-icons-round summary-arrow">expand_more</span>
        </summary>
        <div class="accordion-content">
          <p>We cross-referenced top CashKaro retailers (Myntra, Ajio, Flipkart, Amazon) and factored in active affiliate tracking margins to yield the absolute lowest net <strong>Effective Price</strong> for your intent.</p>
        </div>
      </details>
    </div>
  `;

  thread.appendChild(deck);

  // Wire up sort click listeners inside the deck
  const sortMatch = deck.querySelector('#sort-match');
  const sortPrice = deck.querySelector('#sort-price');
  const sortCashback = deck.querySelector('#sort-cashback');

  const clearSortActive = () => {
    sortMatch.classList.remove('active');
    sortPrice.classList.remove('active');
    sortCashback.classList.remove('active');
  };

  sortMatch.addEventListener('click', () => {
    clearSortActive();
    sortMatch.classList.add('active');
    appState.activeSort = 'match';
    renderInlineProducts();
  });
  sortPrice.addEventListener('click', () => {
    clearSortActive();
    sortPrice.classList.add('active');
    appState.activeSort = 'price';
    renderInlineProducts();
  });
  sortCashback.addEventListener('click', () => {
    clearSortActive();
    sortCashback.classList.add('active');
    appState.activeSort = 'cashback';
    renderInlineProducts();
  });

  // Render product cards inside the deck
  renderInlineProducts();
}

// Generate a one-sentence intent-contextual reason for each card
function getCardReason(product, rankLabel, intent) {
  const budget = intent.budget || '';
  const useCase = (intent.useCase || '').toLowerCase();
  const category = (intent.category || '').toLowerCase();

  if (rankLabel === 'Best Match') {
    if (useCase) return `Best match for ${useCase}.`;
    return `Best overall match for your search.`;
  }
  if (rankLabel === 'Lowest Price' || rankLabel === 'Value Pick') {
    if (budget) return `Lowest effective price within your ${budget} budget.`;
    return `Lowest effective price in your shortlist.`;
  }
  if (rankLabel === 'Highest Cashback') {
    return `Highest cashback available — maximises your savings.`;
  }
  if (rankLabel === 'Derm Pick') {
    return `Dermatologist-approved formula for ${useCase || category}.`;
  }
  if (rankLabel === 'Best Camera') {
    return `Top camera performance in this price range.`;
  }
  // Fallback to tagline
  return product.tagline ? `${product.tagline}.` : `Strong option for your intent.`;
}

function renderInlineProducts() {
  const container = document.getElementById('inline-product-cards-container');
  if (!container) return;
  container.innerHTML = '';

  // Sort logic
  let sortedProducts = [...appState.products];
  if (appState.activeSort === 'price') {
    sortedProducts.sort((a, b) => {
      let aPrice = a.effectivePrice;
      let bPrice = b.effectivePrice;
      if (appState.isResuming) {
        if (a.id === 'shoe-nike') aPrice = 4859;
        if (b.id === 'shoe-nike') bPrice = 4859;
        if (a.id === 'shoe-asics') aPrice = 4549;
        if (b.id === 'shoe-asics') bPrice = 4549;
      }
      return aPrice - bPrice;
    });
  } else if (appState.activeSort === 'cashback') {
    sortedProducts.sort((a, b) => {
      let aCash = a.cashback;
      let bCash = b.cashback;
      if (appState.isResuming) {
        if (a.id === 'shoe-asics') aCash = 150;
        if (b.id === 'shoe-asics') bCash = 150;
      }
      return bCash - aCash;
    });
  }

  sortedProducts.forEach((product, index) => {
    // Default prices
    let originalPrice = product.originalPrice;
    let cashback = product.cashback;
    let effectivePrice = product.effectivePrice;

    // Price change metadata for strip (only on resume)
    let changeStrip = null;
    if (appState.isResuming) {
      if (product.id === 'shoe-nike') {
        changeStrip = {
          icon: 'trending_up',
          type: 'price',
          text: 'Price increased since your last visit: ₹4,799 → ₹5,099'
        };
        originalPrice = 5099;
        effectivePrice = 4859;
      } else if (product.id === 'shoe-asics') {
        changeStrip = {
          icon: 'trending_down',
          type: 'cashback',
          text: 'Cashback reduced since your last visit: ₹180 → ₹150'
        };
        cashback = 150;
        effectivePrice = 4549;
      }
    }

    // Determine rank label — one per card, derived from sort context
    let rankLabel = product.badge || '';
    if (appState.activeSort === 'match' && index === 0) rankLabel = 'Best Match';
    else if (appState.activeSort === 'price' && index === 0) rankLabel = 'Lowest Price';
    else if (appState.activeSort === 'cashback' && index === 0) rankLabel = 'Most Cashback';

    const reason = getCardReason(product, rankLabel, appState.intent);

    // Build change strip + card into a group wrapper
    const group = document.createElement('div');
    group.className = 'product-card-group';

    // Build change strip element (sibling above card, not inside it)
    if (changeStrip) {
      const strip = document.createElement('div');
      strip.className = `price-change-strip ${changeStrip.type === 'cashback' ? 'cashback' : ''}`;
      strip.innerHTML = `
        <span class="material-icons-round price-change-strip-icon">${changeStrip.icon}</span>
        <span>${changeStrip.text}</span>
      `;
      group.appendChild(strip);
    }

    // Build card
    const card = document.createElement('div');
    card.className = 'product-recommend-card';

    card.addEventListener('click', () => {
      selectProduct({ ...product, originalPrice, cashback, effectivePrice });
    });

    card.innerHTML = `
      <div class="card-top-row">
        ${rankLabel ? `<span class="card-rank-chip ${index === 0 ? 'primary' : 'secondary'}">${rankLabel}</span>` : '<span></span>'}
        <span class="card-cashback-tag">₹${cashback} cashback</span>
      </div>

      <div class="card-body-row">
        <div class="card-image-wrapper">
          <img src="${product.image}" alt="${product.name}" class="card-product-img" onerror="this.src='assets/images/nike_pegasus.png'">
        </div>
        <div class="card-info">
          <h3 class="card-product-name">${product.name}</h3>
          <span class="card-retailer-label">${product.retailer}</span>

          <div class="card-price-block">
            <div class="card-effective-price-row">
              <span class="card-effective-label">Effective price</span>
              <span class="card-effective-value">₹${effectivePrice.toLocaleString('en-IN')}</span>
            </div>
            <div class="card-retail-cashback-row">
              <span class="card-retail-price">₹${originalPrice.toLocaleString('en-IN')}</span>
              <span class="card-cashback-saving">−₹${cashback} cashback</span>
            </div>
          </div>
        </div>
      </div>

      <p class="card-reason-text">${reason}</p>

      <div class="card-action-link">
        <span>Why this match</span>
        <span class="material-icons-round card-action-arrow">arrow_forward</span>
      </div>
    `;

    group.appendChild(card);
    container.appendChild(group);
  });
}

// 6. Select Product & Render Screen 2 (Detail View)
function selectProduct(product) {
  appState.selectedProduct = product;

  document.getElementById('detail-img').src = product.image;
  document.getElementById('detail-img').onerror = function() {
    this.src = 'assets/images/nike_pegasus.png';
  };
  
  document.getElementById('detail-retailer-badge').textContent = product.retailer;
  document.getElementById('detail-title').textContent = product.name;
  document.getElementById('detail-tagline').textContent = `"${product.tagline}"`;
  
  document.getElementById('detail-retailer-price').textContent = `₹${product.originalPrice.toLocaleString('en-IN')}`;
  document.getElementById('detail-cashback').textContent = `-₹${product.cashback.toLocaleString('en-IN')}`;
  document.getElementById('detail-effective-price').textContent = `₹${product.effectivePrice.toLocaleString('en-IN')}`;
  
  document.getElementById('detail-buy-text').textContent = `Buy with ₹${product.cashback} cashback`;

  // Checklist items
  const checklist = document.getElementById('detail-checklist');
  checklist.innerHTML = '';
  product.highlights.forEach(highlight => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span class="material-icons-round checklist-check">check_circle</span>
      <span>${highlight}</span>
    `;
    checklist.appendChild(li);
  });

  navigateTo('screen-detail');
}

// Helper: Scroll active chat viewport to bottom
function scrollToChatBottom() {
  setTimeout(() => {
    const chatBody = document.getElementById('app-body');
    chatBody.scrollTo({
      top: chatBody.scrollHeight,
      behavior: 'smooth'
    });
  }, 50);
}

// 7. Redirection/Tracking animation triggers
function runPurchaseHandoff() {
  const product = appState.selectedProduct;
  if (!product) return;

  document.getElementById('handoff-cashback-val').textContent = `₹${product.cashback}`;
  document.getElementById('handoff-retailer').textContent = product.retailer;
  
  const forceBtn = document.getElementById('btn-force-handoff');
  forceBtn.querySelector('span').textContent = `Continue to ${product.retailer}`;
  
  navigateTo('screen-handoff');

  // Simulated redirect timer
  const fill = document.getElementById('handoff-progress-fill');
  fill.style.width = '0%';

  let progress = 0;
  const interval = setInterval(() => {
    progress += 4;
    fill.style.width = `${Math.min(progress, 100)}%`;

    if (appState.currentScreen !== 'screen-handoff') {
      clearInterval(interval);
      return;
    }

    if (progress >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        triggerSuccessState();
      }, 300);
    }
  }, 100);
}

function triggerSuccessState() {
  const product = appState.selectedProduct;
  if (!product) return;

  // Generate dynamic session details
  const randomId = Math.floor(100000 + Math.random() * 900000);
  const sessionId = `CK-${randomId}-${product.retailerShort}`;
  
  const now = new Date();
  const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  document.getElementById('success-session-id').textContent = sessionId;
  document.getElementById('success-retailer').textContent = product.retailer;
  document.getElementById('success-category').textContent = appState.intent.category;
  document.getElementById('success-price').textContent = `₹${product.originalPrice.toLocaleString('en-IN')}`;
  document.getElementById('success-cashback').textContent = `₹${product.cashback}`;
  document.getElementById('time-activated').textContent = `Today, ${timeStr}`;

  navigateTo('screen-success');
}

// 7.5 Saved Intent Handlers
function saveCurrentIntent() {
  if (!appState.userQuery) return;
  
  const exists = appState.savedIntents.find(i => i.queryText.toLowerCase() === appState.userQuery.toLowerCase());
  if (exists) {
    triggerToast('Already Saved');
    return;
  }

  const now = new Date();
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const dateStr = `${months[now.getMonth()]} ${now.getDate()}`;

  const newIntent = {
    id: 'saved-' + Date.now(),
    category: appState.intent.category,
    budget: appState.intent.budget,
    useCase: appState.intent.useCase,
    dbKey: appState.intent.key,
    dateSaved: dateStr,
    lastActive: 'Just now',
    queryText: appState.userQuery
  };

  appState.savedIntents.unshift(newIntent);
  renderSavedIntentsUI();

  const saveBtn = document.getElementById('btn-save-intent');
  if (saveBtn) {
    saveBtn.classList.add('active');
    saveBtn.innerHTML = `<span class="material-icons-round">bookmark</span><span>Saved to Shopping</span>`;
  }

  triggerToast("Saved to Shopping");
}

function unsaveIntent(id) {
  appState.savedIntents = appState.savedIntents.filter(i => i.id !== id);
  renderSavedIntentsUI();
  triggerToast('Removed from Saved Shopping');
}

function renderSavedIntentsUI() {
  const fullContainer = document.getElementById('chats-history-container');
  const homeContainer = document.getElementById('home-previous-cards-container');

  // 1. Sync Home screen welcome canvas previous search list
  if (homeContainer) {
    if (appState.savedIntents.length === 0) {
      homeContainer.innerHTML = `
        <div class="previous-empty-state">
          <span class="previous-empty-title">No saved shopping searches yet</span>
          <span class="previous-empty-desc">Your shopping searches will appear here so you can continue later.</span>
        </div>
      `;
    } else {
      homeContainer.innerHTML = '';
      appState.savedIntents.slice(0, 2).forEach(intent => {
        const card = document.createElement('div');
        card.className = 'previous-intent-card';
        
        // Match user's updated copy requirements
        const timeText = (intent.id === 'saved-headphones') ? 'Updated 2 days ago' : 'Updated today';
        const formattedBudget = intent.budget ? intent.budget.replace(' max', '').replace('under', '').trim() : '';
        const categoryText = intent.category.toLowerCase().includes('shoes') ? 'Running shoes' : (intent.category.toLowerCase().includes('headphones') ? 'Wireless headphones' : intent.category);
        const titleText = `${categoryText} under ${formattedBudget}`;

        card.innerHTML = `
          <div class="previous-card-left">
            <span class="previous-card-bookmark-emoji">🔖</span>
            <div class="previous-card-details">
              <span class="previous-card-title">${titleText}</span>
              <span class="previous-card-subtitle">${intent.useCase} · ${timeText}</span>
            </div>
          </div>
          <span class="previous-card-action-arrow">→</span>
        `;
        card.addEventListener('click', () => {
          resumeIntent(intent.id);
        });
        homeContainer.appendChild(card);
      });
    }
  }

  // 2. Sync Dedicated chats screen grouped history list
  if (fullContainer) {
    if (appState.savedIntents.length === 0) {
      fullContainer.innerHTML = `
        <div class="chats-empty-state">
          <span class="material-icons-round empty-icon">forum</span>
          <h3>No saved chats yet</h3>
          <p>Your shopping conversations will appear here so you can continue later.</p>
        </div>
      `;
      return;
    }

    // Group chats by recency
    const groups = {
      'Today': [],
      'Yesterday': [],
      'Earlier': []
    };

    appState.savedIntents.forEach(intent => {
      const rec = intent.recency || 'Earlier';
      if (groups[rec]) {
        groups[rec].push(intent);
      } else {
        groups['Earlier'].push(intent);
      }
    });

    fullContainer.innerHTML = '';

    Object.keys(groups).forEach(groupName => {
      const list = groups[groupName];
      if (list.length === 0) return;

      const groupDiv = document.createElement('div');
      groupDiv.className = 'history-group-container';

      const groupTitle = document.createElement('div');
      groupTitle.className = 'history-group-title';
      groupTitle.textContent = groupName;
      groupDiv.appendChild(groupTitle);

      const rowsList = document.createElement('div');
      rowsList.className = 'history-rows-list';

      list.forEach(intent => {
        const row = document.createElement('div');
        row.className = 'history-chat-row';

        const subtitleText = intent.id === 'saved-phone' ? 'Camera + battery' : 
                             intent.id === 'saved-laptop' ? 'Under ₹60,000' :
                             intent.id === 'saved-headphones' ? 'Travel + ANC' :
                             'Daily road running · Best options';

        const formattedBudget = intent.budget ? ` ${intent.budget}` : '';
        const titleText = `${intent.category}${formattedBudget}`;

        row.innerHTML = `
          <div class="history-row-left">
            <span class="material-icons-round history-row-icon">forum</span>
            <div class="history-row-details">
              <span class="history-row-title">${titleText}</span>
              <span class="history-row-subtitle">${subtitleText}</span>
            </div>
          </div>
          <div class="history-row-actions-group">
            <button type="button" class="history-row-delete-btn" aria-label="Delete chat">
              <span class="material-icons-round">delete_outline</span>
            </button>
            <span class="material-icons-round history-row-arrow">chevron_right</span>
          </div>
        `;

        row.querySelector('.history-row-delete-btn').addEventListener('click', (e) => {
          e.stopPropagation();
          unsaveIntent(intent.id);
        });

        row.addEventListener('click', () => {
          resumeIntent(intent.id);
        });

        rowsList.appendChild(row);
      });

      groupDiv.appendChild(rowsList);
      fullContainer.appendChild(groupDiv);
    });
  }
}

function resumeIntent(intentId) {
  const intent = appState.savedIntents.find(i => i.id === intentId);
  if (!intent) return;

  navigateTo('screen-home');
  appState.isConversing = true;
  appState.isResuming = true;

  // Hide welcome canvas
  const welcomeCanvas = document.getElementById('chat-welcome-canvas');
  welcomeCanvas.classList.add('fade-out');

  // Prepare chat thread
  const chatThread = document.getElementById('chat-thread');
  chatThread.style.display = 'flex';
  chatThread.innerHTML = ''; // Clear previous bubbles

  // A. Print User bubble
  appendChatBubble(intent.queryText, 'user');

  // B. Print Copilot welcome back + refreshing bubble
  const refreshBubble = document.createElement('div');
  refreshBubble.className = 'message-bubble assistant-message';
  refreshBubble.innerHTML = `
    <div style="margin-bottom: 8px;">Welcome back! I am checking for changes and fetching the latest options...</div>
    <div class="refresh-indicator">
      <div class="refresh-spinner"></div>
      <span>Refreshing the latest prices & cashback...</span>
    </div>
  `;
  chatThread.appendChild(refreshBubble);
  scrollToChatBottom();

  // Run intent parsing
  parseQuery(intent.queryText);

  setTimeout(() => {
    // Remove loading refresh sub-box from welcome bubble
    refreshBubble.innerHTML = `Welcome back. I refreshed the latest options and cashback. Here are the best options right now:`;

    // Append Commerce Matches Deck
    appendCommerceMatchDeck();
    scrollToChatBottom();
  }, 1600);
}

function createNewChat() {
  resetToWelcomeCanvas();
  const titleEl = document.querySelector('.welcome-title');
  if (titleEl) {
    titleEl.textContent = 'What are you shopping for?';
  }
  navigateTo('screen-home');
}

// 8. Event Listeners Setup
document.addEventListener('DOMContentLoaded', () => {
  // Initial render of saved items
  renderSavedIntentsUI();

  // Update Simulated Time Bar
  const timeBar = document.getElementById('simulated-time');
  if (timeBar) {
    const updateTime = () => {
      const now = new Date();
      timeBar.textContent = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    };
    updateTime();
    setInterval(updateTime, 60000);
  }

  // Header Back Button
  document.getElementById('btn-back').addEventListener('click', navigateBack);

  // Open full chats list view
  const headerChatsBtn = document.getElementById('btn-header-chats');
  if (headerChatsBtn) {
    headerChatsBtn.addEventListener('click', () => {
      navigateTo('screen-chats');
    });
  }

  // Create new chat
  const newChatHistoryBtn = document.getElementById('btn-new-chat-history');
  if (newChatHistoryBtn) {
    newChatHistoryBtn.addEventListener('click', () => {
      createNewChat();
    });
  }

  // Chat Input Composer Submit
  const composerForm = document.getElementById('chat-composer-form');
  composerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const inputField = document.getElementById('chat-input');
    const val = inputField.value.trim();
    if (val) {
      runIntentAnalysis(val);
      inputField.value = ''; // Clear input field
    }
  });

  // Suggestion Chips
  document.querySelectorAll('.suggestion-chips-container .chip-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const query = btn.getAttribute('data-query');
      runIntentAnalysis(query);
    });
  });

  // Detail Controls
  document.getElementById('btn-detail-compare').addEventListener('click', () => {
    navigateTo('screen-home');
    scrollToChatBottom();
  });
  document.getElementById('btn-detail-buy').addEventListener('click', runPurchaseHandoff);

  // Screen 5: Force Redirect
  document.getElementById('btn-force-handoff').addEventListener('click', () => {
    triggerSuccessState();
  });

  // Screen 6: Reset / Repeat flow
  document.getElementById('btn-success-home').addEventListener('click', () => {
    resetToWelcomeCanvas();
    navigateTo('screen-home');
  });

  document.getElementById('btn-composer-attach').addEventListener('click', () => {
    triggerToast('Image & Receipt Upload');
  });
  document.getElementById('btn-composer-mic').addEventListener('click', () => {
    triggerToast('Voice Search Input');
  });
  document.getElementById('btn-profile').addEventListener('click', () => {
    triggerToast('Profile & Settings');
  });
});
