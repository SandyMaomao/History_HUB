// 

const WIKI_BASE_URL = "https://en.wikipedia.org/api/rest_v1/page/summary/";

// SUPABASE — your free database
// SUPABASE_URL  → the address of your database project
// SUPABASE_KEY  → the "anon public" key — safe to use in frontend code,
//                 it only allows reading (not deleting or changing data)
const SUPABASE_URL = "https://jeljzhpgylrnhqnlqzev.supabase.co";
const SUPABASE_KEY = "sb_publishable_-OBlbgt3uHz6TQjKFUyHTQ_iMOltg4Q";


// =============================================================================
// SECTION 2 — DATA: Array of Category Objects
// =============================================================================

const categories = [
  {
    icon: "🌍",
    title: "Geography & Borders",
    tip: "Political boundaries shift with history — understanding where they came from illuminates why they are so fiercely contested today.",
    newsQuery: "territorial disput",
    wikiSlug: "Political_geography"
  }, 
  {
    icon: "⚖️",
    title: "Human Rights",
    tip: "Rights codified in law are only as strong as the institutions willing to enforce them — and the citizens willing to demand it.",
    newsQuery: "human rights international law",
    wikiSlug: "Human_rights"
  },
  {
    icon: "🌱",
    title: "Climate & Environment",
    tip: "The atmosphere keeps no national borders. Environmental decisions made in one hemisphere ripple across all others.",
    newsQuery: "climate change",
    wikiSlug: "Climate_change"
  },
  {
    icon: "💰",
    title: "Global Economics",
    tip: "Trade routes once traveled by ship and camel now move at the speed of fiber optic cable — the geography of wealth has changed, its inequalities have not.",
    newsQuery: "global economy",
    wikiSlug: "Global_economy"
  },
  {
    icon: "🏛️",
    title: "Governance & Democracy",
    tip: "Democracy is neither inevitable nor irreversible. Each generation inherits a system and decides whether to strengthen or hollow it out.",
    newsQuery: "democracy",
    wikiSlug: "Democracy"
  },
  {
    icon: "⚔️",
    title: "Conflict & Peacebuilding",
    tip: "Most wars begin with misunderstanding and end with exhaustion. The hard work of peace happens in the decades that follow.",
    newsQuery: "war",
    wikiSlug: "Peacebuilding"
  },
  {
    icon: "🤝",
    title: "Cultural Exchange",
    tip: "Cultures do not collide so much as they blend — every language, cuisine, and tradition bears the fingerprints of a dozen others.",
    newsQuery: "diplomacy",
    wikiSlug: "Cultural_diplomacy"
  },
  {
    icon: "🧬",
    title: "Global Health",
    tip: "A pathogen that emerges in one city can reach every continent in 72 hours. Pandemic preparedness is inherently a global project.",
    newsQuery: "global health",
    wikiSlug: "Global_health"
  },
  {
    icon: "🎓",
    title: "Education & Access",
    tip: "Access to quality education is among the strongest predictors of a nation's long-term stability, prosperity, and civic health.",
    newsQuery: "education",
    wikiSlug: "Right_to_education"
  },
  {
    icon: "💻",
    title: "Technology & Society",
    tip: "Every transformative technology reshapes power first before society catches up with rules to govern it.",
    newsQuery: "technology AI digital society",
    wikiSlug: "Impact_of_technology_on_society"
  },
  {
    icon: "🕊️",
    title: "Migration & Refugees",
    tip: "People have always moved toward safety and opportunity. What changes across eras is who builds the walls and who is forced to climb them.",
    newsQuery: "refugees migration asylum",
    wikiSlug: "Refugee"
  },
  {
    icon: "🍚",
    title: "Food & Water Security",
    tip: "Civilizations do not fall to armies first — they fall to droughts, famines, and the collapse of the systems that feed them.",
    newsQuery: "food security water famine",
    wikiSlug: "Food_security"
  }
];


// =============================================================================
// SECTION 3 — CACHE
// =============================================================================
// Stores results so repeat clicks are instant.
// Keys: "news-2", "wiki-5", "links-3" etc.
// NOTE: We do NOT cache the links panel — we want 3 NEW random links
// every time the student clicks, which is the whole point of that feature!
// =============================================================================

const cache = {};


// =============================================================================
// SECTION 4 — buildCard(): Generate HTML for One Card
// =============================================================================
// NOW HAS THREE BUTTONS:
//   📰 Current News    → calls fetchNews()   via handleClick(i, 'news')
//   📜 Wikipedia       → calls fetchWiki()   via handleClick(i, 'wiki')
//   🔗 Resource Links  → calls fetchLinks()  via handleClick(i, 'links')
//
// Each button has its own panel div below it:
//   panel-news-0, panel-wiki-0, panel-links-0  (for card 0)
//   panel-news-1, panel-wiki-1, panel-links-1  (for card 1)
//   etc.
// =============================================================================

function buildCard(cat, i) {
  return '<div class="card">'
    + '<div class="card-header">'
    +   '<span class="card-icon">' + cat.icon + '</span>'
    +   '<span class="card-title">' + cat.title + '</span>'
    + '</div>'
    + '<div class="card-body">'
    +   '<span class="tip-label">Scholar\'s Note</span>'
    +   '<p class="tip-text">' + cat.tip + '</p>'
    +   '<div class="btn-row">'

    // BUTTON 1: Current News
    +     '<button class="btn btn-news" id="btn-news-' + i + '" onclick="handleClick(' + i + ', \'news\')">'
    +       '<span class="btn-icon">📰</span> Current News'
    +     '</button>'

    // BUTTON 2: Wikipedia Summary
    +     '<button class="btn btn-history" id="btn-wiki-' + i + '" onclick="handleClick(' + i + ', \'wiki\')">'
    +       '<span class="btn-icon">📜</span> Wikipedia'
    +     '</button>'

    // BUTTON 3: Resource Links from Supabase database
    +     '<button class="btn btn-links" id="btn-links-' + i + '" onclick="handleClick(' + i + ', \'links\')">'
    +       '<span class="btn-icon">🔗</span> Resource Links'
    +     '</button>'

    +   '</div>'

    // Three separate panels — one per button
    // All start hidden. JS adds class "visible" to show them.
    +   '<div class="panel" id="panel-news-' + i + '"></div>'
    +   '<div class="panel" id="panel-wiki-' + i + '"></div>'
    +   '<div class="panel" id="panel-links-' + i + '"></div>'

    + '</div>'
    + '</div>';
  
  +   '<div class="panel" id="panel-links-' + i + '"></div>'


}


// =============================================================================
// SECTION 5 — Render All 12 Cards
// =============================================================================

document.getElementById('grid').innerHTML = categories.map(buildCard).join('');


// =============================================================================
// SECTION 6 — handleClick(): Button Press Coordinator
// =============================================================================
// Now handles three types: 'news', 'wiki', 'links'
// Same logic as before — close the other two panels, toggle this one,
// check cache, show loading, call the right fetch function.
// =============================================================================

function handleClick(i, type) {

  // The panel types we need to manage
  // ARRAY: all three type names in a list
  var allTypes = ['news', 'wiki', 'links'];

  // Close ALL panels on this card first
  // .forEach() loops through the array — like .map() but doesn't return anything
  allTypes.forEach(function(t) {
    if (t !== type) {
      // !== means "not equal to" — close every panel EXCEPT the one being clicked
      document.getElementById('panel-' + t + '-' + i).classList.remove('visible');
    }
  });

  // Find the panel for the button that was clicked
  var panel = document.getElementById('panel-' + type + '-' + i);

  
  // Toggle: if already open, close it and stop — UNLESS it's a links re-roll
if (panel.classList.contains('visible') && type !== 'links' && type !== 'news') {
  panel.classList.remove('visible');
  return;
}

  // Open the panel
  panel.classList.add('visible');

  // Build cache key e.g. "news-3", "wiki-3", "links-3"
  var cacheKey = type + '-' + i;

  // Check cache — but NOT for links (we want fresh random ones each time!)
  // !== means "not equal to"
  if (cache[cacheKey] && type !== 'links') {
    panel.innerHTML = cache[cacheKey];
    return;
  }

  // Show loading message
  var icons  = { news: '📰', wiki: '📜', links: '🔗' };
  var labels = { news: 'newswire', wiki: 'archives', links: 'resource library' };
  // OBJECT used as a lookup table — icons['news'] → '📰'
  panel.innerHTML = '<div class="panel-loading">' + icons[type] + ' Fetching from the ' + labels[type] + '...</div>';

  // Disable the button while loading
  var btnIds = { news: 'btn-news-', wiki: 'btn-wiki-', links: 'btn-links-' };
  var btn = document.getElementById(btnIds[type] + i);
  btn.disabled = true;

  // Call the right fetch function
  if (type === 'news') {
    fetchNews(i, panel, btn, cacheKey);
  } else if (type === 'wiki') {
    fetchWiki(i, panel, btn, cacheKey);
  } else {
    fetchLinks(i, panel, btn);
    // Notice: no cacheKey passed — links are never cached (always fresh/random)
  }
}

// =============================================================================
// SECTION 7 — fetchNews(): Call GNews API
// =============================================================================
async function fetchNews(i, panel, btn, cacheKey) {
  try {
    var categoryTitle = categories[i].title;

    var url = SUPABASE_URL
      + '/rest/v1/articles'
      + '?category=eq.' + encodeURIComponent(categoryTitle)
      + '&select=title,url,description,published';

    var response = await fetch(url, {
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': 'Bearer ' + SUPABASE_KEY
      }
    });

    if (!response.ok) {
      throw new Error('Database error: ' + response.status);
    }

    var articles = await response.json();

    if (!articles || articles.length === 0) {
      throw new Error('No articles stored yet for: ' + categoryTitle);
    }

    // Shuffle for variety
    for (var j = articles.length - 1; j > 0; j--) {
      var randomIndex = Math.floor(Math.random() * (j + 1));
      var temp = articles[j];
      articles[j] = articles[randomIndex];
      articles[randomIndex] = temp;
    }

    // Pick 4 from the shuffled pool
    articles = articles.slice(0, 4);

    var articlesHtml = articles.map(function(article) {
      var dateStr = '';
      if (article.published) {
        dateStr = new Date(article.published).toLocaleDateString('en-US', {
          month: 'short', day: 'numeric', year: 'numeric'
        });
      }
      var descHtml = article.description
        ? '<div class="news-desc">' + article.description + '</div>'
        : '';
      return '<div class="news-item">'
        + '<div class="news-headline">'
        +   '<a href="' + article.url + '" target="_blank">' + article.title + '</a>'
        + '</div>'
        + '<div class="news-meta">' + dateStr + '</div>'
        + descHtml
        + '</div>';
    }).join('');

    var finalHtml = '<div class="panel-label">📰 Latest Dispatches</div>'
      + articlesHtml
      + '<div class="panel-source" onclick="handleClick(' + i + ', \'news\')" style="cursor:pointer;">🔄 Click for different articles</div>';

    panel.innerHTML = finalHtml;
    // no cache save — fresh fetch every click

  } catch (error) {
    console.error('News error:', error.message);
    panel.innerHTML = '<div class="panel-error">Could not retrieve news: ' + error.message + '</div>';
  }

  btn.disabled = false;
}
// =============================================================================
// SECTION 8 — fetchWiki(): Call the Wikipedia API
// =============================================================================

async function fetchWiki(i, panel, btn, cacheKey) {
  try {

    var slug = categories[i].wikiSlug;
    var url  = WIKI_BASE_URL + slug;

    var response = await fetch(url);

    if (!response.ok) {
      throw new Error('Wikipedia status: ' + response.status);
    }

    var data = await response.json();

    if (data.type === 'disambiguation') {
      throw new Error('No summary available for: ' + slug);
    }

    var extract = data.extract || 'No summary available.';

    var articleUrl = '#';
    if (data.content_urls && data.content_urls.desktop && data.content_urls.desktop.page) {
      articleUrl = data.content_urls.desktop.page;
    }

    var imgHtml = '';
    if (data.thumbnail && data.thumbnail.source) {
      imgHtml = '<img src="' + data.thumbnail.source + '" alt="' + data.title + '" '
        + 'style="float:right;max-width:90px;margin:0 0 0.5rem 0.75rem;border:1px solid #d4c08a;border-radius:2px;">';
    }

    var trimmed = extract;
    if (extract.length > 600) {
      trimmed = extract.slice(0, 600) + '...';
    }

    var finalHtml = '<div class="panel-label">📜 Historical Context</div>'
      + imgHtml
      + '<p class="wiki-extract">' + trimmed + '</p>'
      + '<a class="wiki-read-more" href="' + articleUrl + '" target="_blank">Read full article on Wikipedia →</a>'
      + '<div class="panel-source">Source: Wikipedia (CC BY-SA 4.0)</div>';

    panel.innerHTML = finalHtml;
    cache[cacheKey] = finalHtml;

  } catch (error) {
    console.error('Wikipedia error:', error.message);
    panel.innerHTML = '<div class="panel-error">Could not load historical context: ' + error.message + '</div>';
  }

  btn.disabled = false;
}


// =============================================================================
// SECTION 9 — fetchLinks(): Pull 3 Random Links from Supabase
// =============================================================================
// This is the NEW function that connects to your database!
//
// HOW IT WORKS:
//   1. We call the Supabase REST API with a URL that says:
//      "give me all rows WHERE category matches this card's title"
//   2. Supabase returns a JSON array of matching rows
//   3. We randomly shuffle that array (like shuffling a deck of cards)
//   4. We take the first 3 from the shuffled array
//   5. We build HTML links from those 3 rows and display them
//
// WHY NO CACHE:
//   We want different links every time the student clicks — that's the
//   whole point! So we always fetch fresh and never save to cache.
//
// SUPABASE REST API URL FORMAT:
//   SUPABASE_URL + '/rest/v1/' + TABLE_NAME + '?column=eq.value'
//   "eq" means "equals" — it's Supabase's way of filtering rows
//
// HEADERS:
//   HTTP requests can carry extra information called "headers."
//   Supabase requires two headers to know who is asking:
//     apikey      → your anon key
//     Authorization → "Bearer " + your anon key (standard auth format)
// =============================================================================

async function fetchLinks(i, panel, btn) {
  try {

    // Get the category title for this card
    // This must EXACTLY match what's in your Supabase "category" column
    var categoryName = categories[i].title;

    // Build the Supabase API URL
    // encodeURIComponent makes the category name URL-safe
    // "category=eq." means "WHERE category equals..."
    var url = SUPABASE_URL
      + '/rest/v1/history_links'
      + '?category=eq.' + encodeURIComponent(categoryName)
      + '&select=title,url';
      // select=title,url means only return those two columns (not id, created_at etc.)

    // fetch() with a second argument — an OPTIONS OBJECT
    // This is how we send headers along with the request
    // Headers tell Supabase who we are and that we want JSON back
    var response = await fetch(url, {
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': 'Bearer ' + SUPABASE_KEY,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error('Supabase error: status ' + response.status);
    }

    // Supabase returns a JSON ARRAY of row objects directly
    // Example: [ {title: "NASA Climate", url: "https://..."}, ... ]
    var rows = await response.json();

    // Check we got at least one row back
    if (!rows || rows.length === 0) {
      panel.innerHTML = '<div class="panel-error">No resource links found for this category yet. Check back soon!</div>';
      btn.disabled = false;
      return;
    }

    // RANDOMLY SHUFFLE the array using the Fisher-Yates shuffle algorithm
    // This is a classic computer science algorithm for random shuffling
    //
    // HOW IT WORKS:
    //   Start from the last item and work backwards.
    //   For each item, pick a random position from 0 to current position.
    //   Swap the current item with the randomly chosen one.
    //   Repeat until you reach the front.
    //
    // Math.random() → random NUMBER between 0 and 1 (e.g. 0.743)
    // Math.floor()  → rounds DOWN to nearest whole number
    // Math.floor(Math.random() * (i+1)) → random whole number from 0 to i

    for (var j = rows.length - 1; j > 0; j--) {
      var randomIndex = Math.floor(Math.random() * (j + 1));
      // Swap rows[j] and rows[randomIndex]
      var temp = rows[j];
      rows[j] = rows[randomIndex];
      rows[randomIndex] = temp;
    }

    // Take only the first 3 from the now-shuffled array
    // .slice(0, 3) → items at index 0, 1, 2  (stops before index 3)
    var picked = rows.slice(0, 3);

    // Build HTML for each picked link
    var linksHtml = picked.map(function(row) {
      // row.title → the display text the student sees
      // row.url   → where the link goes
      return '<div class="link-item">'
        + '<a href="' + row.url + '" target="_blank" class="resource-link">'
        +   '🔗 ' + row.title
        + '</a>'
        + '</div>';
    }).join('');

   var finalHtml = '<div class="panel-label">🔗 Resource Links</div>'
  + linksHtml
  + '<div class="panel-source" onclick="handleClick(' + i + ', \'links\')" style="cursor:pointer;">🔄 Click for different links</div>';

    // Display — but do NOT cache, so next click gets fresh random picks
    panel.innerHTML = finalHtml;

  } catch (error) {
    console.error('Supabase error:', error.message);
    panel.innerHTML = '<div class="panel-error">Could not load resource links: ' + error.message + '</div>';
  }

  btn.disabled = false;
}