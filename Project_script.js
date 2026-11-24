/* =========================================================
   BidCraft — Online Auction Platform Logic (Vanilla JS)
   Storage: localStorage | Currency: INR (₹)
   ========================================================= */

(() => {
  "use strict";

  const STORAGE_KEY = "bidcraft_state_v2";
  const CATEGORIES = ["All", "Watches", "Electronics", "Collectibles", "Art & Decor", "Automobiles", "Jewellery"];

  const inr = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  });

  /* ---------- Seed Data ---------- */
  function createSeedState() {
    const now = Date.now();
    const min = 60 * 1000;

    return {
      users: [
        { id: "u_user", name: "Rohan Verma", email: "user@bidcraft.in", password: "user123", role: "user" },
        { id: "u_admin", name: "Admin Desk", email: "admin@bidcraft.in", password: "admin123", role: "admin" }
      ],
      currentUserId: null,
      watchlists: {
        u_user: ["lot_1", "lot_4"]
      },
      carts: {
        u_user: ["lot_8"]
      },
      orders: [],
      lots: [
        {
          id: "lot_1",
          title: "HMT Janata Mechanical 1978 Collector Edition",
          category: "Watches",
          condition: "Vintage Restored",
          seller: "Jaipur Heritage Vault",
          description: "Hand-wound 17-jewel classic Indian mechanical wristwatch with ivory dial, serviced movement, and genuine leather strap.",
          startPrice: 6500,
          currentBid: 9500,
          minIncrement: 500,
          endTime: now + 11 * min,
          ended: false,
          winnerId: null,
          bids: [
            { userId: "u_other1", userName: "Kabir M.", amount: 7500, time: now - 35 * min },
            { userId: "u_user", userName: "Rohan Verma", amount: 9500, time: now - 12 * min }
          ],
          reviews: [
            { userName: "Ananya S.", rating: 5, comment: "Authentic dial and smooth winding mechanism.", date: "Nov 2026" }
          ]
        },
        {
          id: "lot_2",
          title: "Sony Alpha A7 III Mirrorless Camera + 50mm Lens",
          category: "Electronics",
          condition: "Excellent",
          seller: "Mumbai Pro Optics",
          description: "Full-frame 24.2MP mirrorless body with low shutter count (8,400), bundled with FE 50mm f/1.8 prime lens and dual batteries.",
          startPrice: 78000,
          currentBid: 89000,
          minIncrement: 1000,
          endTime: now + 42 * min,
          ended: false,
          winnerId: null,
          bids: [
            { userId: "u_other2", userName: "Vikram P.", amount: 82000, time: now - 50 * min },
            { userId: "u_other3", userName: "Neha R.", amount: 89000, time: now - 18 * min }
          ],
          reviews: [
            { userName: "Siddharth K.", rating: 5, comment: "Trusted seller, accurate shutter count verified.", date: "Nov 2026" }
          ]
        },
        {
          id: "lot_3",
          title: "Signed 2011 World Cup Commemorative Cricket Bat",
          category: "Collectibles",
          condition: "Mint / Sealed",
          seller: "Chennai Sports Archive",
          description: "Grade-A English willow commemorative bat housed in a UV-protected acrylic showcase with certificate of authenticity.",
          startPrice: 25000,
          currentBid: 34500,
          minIncrement: 1000,
          endTime: now + 14 * min,
          ended: false,
          winnerId: null,
          bids: [
            { userId: "u_other4", userName: "Arjun D.", amount: 30000, time: now - 40 * min },
            { userId: "u_other1", userName: "Kabir M.", amount: 34500, time: now - 8 * min }
          ],
          reviews: [
            { userName: "Pranav T.", rating: 5, comment: "COA hologram matches registry records cleanly.", date: "Nov 2026" }
          ]
        },
        {
          id: "lot_4",
          title: "Hand-Painted Pichwai Lotus Canvas (36x24 in)",
          category: "Art & Decor",
          condition: "Mint / Sealed",
          seller: "Nathdwara Kala Studio",
          description: "Traditional Rajasthani Pichwai artwork crafted with natural mineral pigments and 24K gold-leaf accents on treated cotton.",
          startPrice: 14000,
          currentBid: 18500,
          minIncrement: 500,
          endTime: now + 75 * min,
          ended: false,
          winnerId: null,
          bids: [
            { userId: "u_other3", userName: "Neha R.", amount: 16500, time: now - 30 * min },
            { userId: "u_other2", userName: "Vikram P.", amount: 18500, time: now - 10 * min }
          ],
          reviews: [
            { userName: "Meera J.", rating: 4, comment: "Intricate brushwork and vibrant gold detailing.", date: "Nov 2026" }
          ]
        },
        {
          id: "lot_5",
          title: "Royal Enfield Bullet 350 Cast-Iron 1994 Classic",
          category: "Automobiles",
          condition: "Vintage Restored",
          seller: "Chandigarh Classic Garage",
          description: "Right-side gear shift cast-iron thumper restored to factory black-and-gold pinstripes with valid RC and fitness certificate.",
          startPrice: 115000,
          currentBid: 132000,
          minIncrement: 2500,
          endTime: now + 125 * min,
          ended: false,
          winnerId: null,
          bids: [
            { userId: "u_other4", userName: "Arjun D.", amount: 125000, time: now - 60 * min },
            { userId: "u_other1", userName: "Kabir M.", amount: 132000, time: now - 22 * min }
          ],
          reviews: [
            { userName: "Harpreet S.", rating: 5, comment: "Crisp exhaust note and clean documentation.", date: "Nov 2026" }
          ]
        },
        {
          id: "lot_6",
          title: "22K Hallmarked Antique Kundan Polki Necklace",
          category: "Jewellery",
          condition: "Excellent",
          seller: "Bikaner Royal Jewellers",
          description: "BIS hallmarked heritage necklace set with uncut polki stones and meenakari reverse enamel work, accompanied by lab report.",
          startPrice: 62000,
          currentBid: 71000,
          minIncrement: 1000,
          endTime: now + 95 * min,
          ended: false,
          winnerId: null,
          bids: [
            { userId: "u_other3", userName: "Neha R.", amount: 71000, time: now - 15 * min }
          ],
          reviews: [
            { userName: "Divya N.", rating: 5, comment: "Hallmark verified and comes in velvet heirloom box.", date: "Nov 2026" }
          ]
        },
        {
          id: "lot_7",
          title: "Apple MacBook Pro M3 (16GB / 512GB Space Black)",
          category: "Electronics",
          condition: "Pre-owned",
          seller: "Bengaluru Tech Exchange",
          description: "14-inch Liquid Retina XDR display, 97% battery health, original MagSafe charger and box included with 6-month seller warranty.",
          startPrice: 92000,
          currentBid: 101500,
          minIncrement: 1000,
          endTime: now + 54 * min,
          ended: false,
          winnerId: null,
          bids: [
            { userId: "u_other2", userName: "Vikram P.", amount: 98000, time: now - 25 * min },
            { userId: "u_other4", userName: "Arjun D.", amount: 101500, time: now - 6 * min }
          ],
          reviews: [
            { userName: "Karthik V.", rating: 4, comment: "Spotless screen and fast dispatch.", date: "Nov 2026" }
          ]
        },
        {
          id: "lot_8",
          title: "Antique Brass Maritime Compass & Sundial (1920s)",
          category: "Collectibles",
          condition: "Vintage Restored",
          seller: "Kochi Antiques Guild",
          description: "Engraved solid brass pocket sundial compass housed in a rosewood box. Settled auction ready in demo user's cart for checkout.",
          startPrice: 4500,
          currentBid: 7200,
          minIncrement: 500,
          endTime: now - 15 * min,
          ended: true,
          winnerId: "u_user",
          bids: [
            { userId: "u_other1", userName: "Kabir M.", amount: 6500, time: now - 45 * min },
            { userId: "u_user", userName: "Rohan Verma", amount: 7200, time: now - 20 * min }
          ],
          reviews: [
            { userName: "Rohan Verma", rating: 5, comment: "Superb brass patina and smooth hinge.", date: "Nov 2026" }
          ]
        }
      ]
    };
  }

  /* ---------- State Persistence ---------- */
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createSeedState();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.lots)) return createSeedState();
      return parsed;
    } catch {
      return createSeedState();
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  let state = loadState();
  let activeView = "explore";
  let activeCategory = "All";
  let activeLotId = null;
  let activeDrawerTab = "cart";
  let activeActivityTab = "bids";

  /* ---------- Inline Offline SVG Artwork ---------- */
  function getCategorySVG(category) {
    const common = 'width="86" height="86" viewBox="0 0 64 64" fill="none"';
    switch (category) {
      case "Watches":
        return `<svg ${common}><rect x="24" y="4" width="16" height="12" rx="3" fill="#334155"/><rect x="24" y="48" width="16" height="12" rx="3" fill="#334155"/><circle cx="32" cy="32" r="18" fill="#0f172a" stroke="#f59e0b" stroke-width="3"/><circle cx="32" cy="32" r="13" fill="#1e293b"/><path d="M32 23v9l6 4" stroke="#f8fafc" stroke-width="2.5" stroke-linecap="round"/><circle cx="32" cy="32" r="2" fill="#f59e0b"/></svg>`;
      case "Electronics":
        return `<svg ${common}><rect x="8" y="14" width="48" height="32" rx="5" fill="#1e293b" stroke="#f59e0b" stroke-width="2.5"/><circle cx="32" cy="30" r="9" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/><circle cx="32" cy="30" r="4" fill="#38bdf8" opacity="0.4"/><rect x="18" y="49" width="28" height="4" rx="2" fill="#64748b"/></svg>`;
      case "Collectibles":
        return `<svg ${common}><polygon points="32,8 39,23 55,25 43,36 46,52 32,44 18,52 21,36 9,25 25,23" fill="#f59e0b" fill-opacity="0.18" stroke="#f59e0b" stroke-width="2.5" stroke-linejoin="round"/><circle cx="32" cy="31" r="6" fill="#f59e0b"/></svg>`;
      case "Art & Decor":
        return `<svg ${common}><rect x="10" y="10" width="44" height="44" rx="4" fill="#1e293b" stroke="#f59e0b" stroke-width="3"/><circle cx="24" cy="24" r="5" fill="#f59e0b"/><path d="M14 48 27 33l9 9 6-7 8 13H14Z" fill="#38bdf8" fill-opacity="0.35" stroke="#e2e8f0" stroke-width="2"/></svg>`;
      case "Automobiles":
        return `<svg ${common}><path d="M10 38h44l-4-12c-1-3-4-5-8-5H22c-4 0-7 2-8 5l-4 12Z" fill="#1e293b" stroke="#f59e0b" stroke-width="2.5"/><circle cx="20" cy="42" r="6" fill="#0f172a" stroke="#e2e8f0" stroke-width="2.5"/><circle cx="44" cy="42" r="6" fill="#0f172a" stroke="#e2e8f0" stroke-width="2.5"/><path d="M22 26h20" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/></svg>`;
      case "Jewellery":
        return `<svg ${common}><polygon points="32,12 50,26 32,52 14,26" fill="#f59e0b" fill-opacity="0.2" stroke="#f59e0b" stroke-width="2.5" stroke-linejoin="round"/><path d="M14 26h36M23 19l9 33 9-33" stroke="#fef3c7" stroke-width="1.6" opacity="0.8"/></svg>`;
      default:
        return `<svg ${common}><rect x="12" y="12" width="40" height="40" rx="8" stroke="#f59e0b" stroke-width="2.5"/><circle cx="32" cy="32" r="9" fill="#f59e0b" opacity="0.35"/></svg>`;
    }
  }

  /* ---------- Helpers ---------- */
  const $ = (id) => document.getElementById(id);

  function getCurrentUser() {
    return state.users.find((u) => u.id === state.currentUserId) || null;
  }

  function getUserWatchlist() {
    const user = getCurrentUser();
    if (!user) return [];
    if (!state.watchlists[user.id]) state.watchlists[user.id] = [];
    return state.watchlists[user.id];
  }

  function getUserCart() {
    const user = getCurrentUser();
    if (!user) return [];
    if (!state.carts[user.id]) state.carts[user.id] = [];
    return state.carts[user.id];
  }

  function getLotStatus(lot) {
    const remaining = lot.endTime - Date.now();
    if (lot.ended || remaining <= 0) return "ended";
    if (remaining <= 15 * 60 * 1000) return "ending";
    return "live";
  }

  function formatCountdown(endTime, ended) {
    const diff = endTime - Date.now();
    if (ended || diff <= 0) return "Ended";
    const totalSec = Math.floor(diff / 1000);
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
  }

  function getAverageRating(lot) {
    if (!lot.reviews || lot.reviews.length === 0) return 0;
    const sum = lot.reviews.reduce((acc, r) => acc + r.rating, 0);
    return +(sum / lot.reviews.length).toFixed(1);
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(message, type = "info") {
    const el = document.createElement("div");
    el.className = `toast ${type === "success" ? "toast-success" : type === "error" ? "toast-error" : ""}`;
    el.textContent = message;
    $("toastContainer").appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }

  /* ---------- Settle Expired Auctions Automatically ---------- */
  function settleExpiredAuctions() {
    let changed = false;
    state.lots.forEach((lot) => {
      if (!lot.ended && lot.endTime <= Date.now()) {
        lot.ended = true;
        changed = true;
        awardHighestBidder(lot);
      }
    });
    if (changed) {
      saveState();
      renderAll();
    }
  }

  function awardHighestBidder(lot) {
    if (!lot.bids || lot.bids.length === 0) return;
    const highest = [...lot.bids].sort((a, b) => b.amount - a.amount)[0];
    lot.winnerId = highest.userId;
    if (!state.carts[highest.userId]) state.carts[highest.userId] = [];
    if (!state.carts[highest.userId].includes(lot.id)) {
      state.carts[highest.userId].push(lot.id);
    }
  }

  /* ---------- Navigation & Views ---------- */
  function switchView(view) {
    const user = getCurrentUser();
    if (view === "admin" && (!user || user.role !== "admin")) {
      showToast("Admin access required.", "error");
      return;
    }
    activeView = view;
    $("exploreView").classList.toggle("hidden", view !== "explore");
    $("activityView").classList.toggle("hidden", view !== "activity");
    $("adminView").classList.toggle("hidden", view !== "admin");

    document.querySelectorAll(".nav-link").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === view);
    });

    if (view === "activity") renderActivity();
    if (view === "admin") renderAdmin();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ---------- Header & Auth Rendering ---------- */
  function renderAuthHeader() {
    const user = getCurrentUser();
    const authArea = $("authArea");
    const adminNavBtn = $("adminNavBtn");

    if (user) {
      adminNavBtn.classList.toggle("hidden", user.role !== "admin");
      const initials = user.name.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase();
      authArea.innerHTML = `
        <div class="user-chip">
          <span class="user-avatar">${escapeHTML(initials)}</span>
          <span class="user-name-label">${escapeHTML(user.name)}</span>
          <button class="logout-link" id="logoutBtn">Logout</button>
        </div>
      `;
      $("logoutBtn").addEventListener("click", () => {
        state.currentUserId = null;
        saveState();
        if (activeView === "admin") switchView("explore");
        renderAll();
        showToast("Logged out successfully.");
      });
    } else {
      adminNavBtn.classList.add("hidden");
      authArea.innerHTML = `<button class="btn btn-primary btn-sm" id="openAuthBtn">Login / Sign Up</button>`;
      $("openAuthBtn").addEventListener("click", () => openModal("authModal"));
    }

    $("watchlistBadge").textContent = getUserWatchlist().length;
    $("cartBadge").textContent = getUserCart().length;
  }

  /* ---------- Category Pills ---------- */
  function renderCategoryPills() {
    $("categoryPills").innerHTML = CATEGORIES.map((cat) => `
      <button class="cat-pill ${cat === activeCategory ? "active" : ""}" data-cat="${escapeHTML(cat)}">
        ${escapeHTML(cat)}
      </button>
    `).join("");

    $("categoryPills").querySelectorAll(".cat-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.cat;
        renderCategoryPills();
        renderCatalogue();
      });
    });
  }

  /* ---------- Filtered & Sorted Catalogue ---------- */
  function getFilteredLots() {
    const query = $("searchInput").value.trim().toLowerCase();
    const status = $("statusFilter").value;
    const maxPriceRaw = $("maxPriceFilter").value.trim();
    const maxPrice = maxPriceRaw ? Number(maxPriceRaw) : Infinity;
    const sortBy = $("sortSelect").value;

    let list = state.lots.filter((lot) => {
      if (activeCategory !== "All" && lot.category !== activeCategory) return false;
      const lotStatus = getLotStatus(lot);
      if (status === "live" && lotStatus === "ended") return false;
      if (status === "ending" && lotStatus !== "ending") return false;
      if (status === "ended" && lotStatus !== "ended") return false;
      if (lot.currentBid > maxPrice) return false;
      if (query) {
        const hay = `${lot.title} ${lot.category} ${lot.seller} ${lot.description}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    list.sort((a, b) => {
      if (sortBy === "price-low") return a.currentBid - b.currentBid;
      if (sortBy === "price-high") return b.currentBid - a.currentBid;
      if (sortBy === "most-bids") return b.bids.length - a.bids.length;
      if (sortBy === "top-rated") return getAverageRating(b) - getAverageRating(a);
      // ending-soon: live first sorted by soonest endTime, then ended
      const aEnded = getLotStatus(a) === "ended" ? 1 : 0;
      const bEnded = getLotStatus(b) === "ended" ? 1 : 0;
      if (aEnded !== bEnded) return aEnded - bEnded;
      return a.endTime - b.endTime;
    });

    return list;
  }

  function renderStatsStrip(visibleCount) {
    const liveCount = state.lots.filter((l) => getLotStatus(l) !== "ended").length;
    const totalBids = state.lots.reduce((sum, l) => sum + l.bids.length, 0);
    const totalVal = state.lots.reduce((sum, l) => sum + l.currentBid, 0);

    $("statLiveCount").textContent = liveCount;
    $("statTotalBids").textContent = totalBids;
    $("statTotalValue").textContent = inr.format(totalVal);
    $("resultsCountText").textContent = `Showing ${visibleCount} of ${state.lots.length} lots`;
  }

  function renderCatalogue() {
    const lots = getFilteredLots();
    renderStatsStrip(lots.length);

    const grid = $("auctionGrid");
    const empty = $("emptyCatalogue");
    const watchlist = getUserWatchlist();

    if (lots.length === 0) {
      grid.innerHTML = "";
      empty.classList.remove("hidden");
      return;
    }

    empty.classList.add("hidden");
    grid.innerHTML = lots.map((lot) => {
      const status = getLotStatus(lot);
      const pillClass = status === "ended" ? "pill-ended" : status === "ending" ? "pill-ending" : "pill-live";
      const pillLabel = status === "ended" ? "Ended" : status === "ending" ? "Ending Soon" : "Live";
      const isSaved = watchlist.includes(lot.id);
      const avg = getAverageRating(lot);

      return `
        <article class="auction-card">
          <div class="card-media" data-open-lot="${lot.id}">
            ${getCategorySVG(lot.category)}
            <div class="card-badges">
              <span class="pill ${pillClass}">${pillLabel}</span>
              <span class="pill pill-cat">${escapeHTML(lot.category)}</span>
            </div>
            <button class="watch-fab ${isSaved ? "saved" : ""}" data-watch-lot="${lot.id}" title="Toggle Watchlist" aria-label="Toggle Watchlist">
              ${isSaved ? "&#9829;" : "&#9825;"}
            </button>
          </div>
          <div class="card-body">
            <h3 class="card-title" data-open-lot="${lot.id}">${escapeHTML(lot.title)}</h3>
            <div class="card-seller">
              <span>${escapeHTML(lot.seller)}</span>
              <span>&#9733; ${avg || "New"}</span>
            </div>
            <div class="card-pricing">
              <div>
                <span class="bid-label">${status === "ended" ? "Final Bid" : "Current Bid"}</span>
                <span class="bid-price">${inr.format(lot.currentBid)}</span>
              </div>
              <div class="card-timer ${status === "ended" ? "ended" : ""}" data-timer-id="${lot.id}">
                ${formatCountdown(lot.endTime, lot.ended)}
              </div>
            </div>
            <div class="card-footer">
              <span class="bid-count-tag">${lot.bids.length} bid${lot.bids.length === 1 ? "" : "s"}</span>
              <button class="btn ${status === "ended" ? "btn-outline" : "btn-primary"} btn-sm" data-open-lot="${lot.id}">
                ${status === "ended" ? "View Lot" : "Place Bid"}
              </button>
            </div>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll("[data-open-lot]").forEach((el) => {
      el.addEventListener("click", () => openLotDetail(el.dataset.openLot));
    });

    grid.querySelectorAll("[data-watch-lot]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleWatchlist(btn.dataset.watchLot);
      });
    });
  }

  /* ---------- Watchlist Logic ---------- */
  function toggleWatchlist(lotId) {
    const user = getCurrentUser();
    if (!user) {
      openModal("authModal");
      showToast("Please log in to save items to your Watchlist.");
      return;
    }
    const list = getUserWatchlist();
    const idx = list.indexOf(lotId);
    if (idx >= 0) {
      list.splice(idx, 1);
      showToast("Removed from Watchlist.");
    } else {
      list.push(lotId);
      showToast("Added to Watchlist.", "success");
    }
    saveState();
    renderAuthHeader();
    renderCatalogue();
    if (activeLotId === lotId) renderLotDetail();
    renderDrawer();
  }

  /* ---------- Lot Details, Bidding & Reviews ---------- */
  function openLotDetail(lotId) {
    activeLotId = lotId;
    renderLotDetail();
    openModal("detailModal");
  }

  function renderLotDetail() {
    const lot = state.lots.find((l) => l.id === activeLotId);
    if (!lot) return;

    const status = getLotStatus(lot);
    const minNext = lot.currentBid + lot.minIncrement;
    const isSaved = getUserWatchlist().includes(lot.id);

    $("detailArt").innerHTML = getCategorySVG(lot.category);
    $("detailCategory").textContent = lot.category;
    $("detailStatusBadge").textContent = status === "ended" ? "Ended" : status === "ending" ? "Ending Soon" : "Live";
    $("detailStatusBadge").className = `pill ${status === "ended" ? "pill-ended" : status === "ending" ? "pill-ending" : "pill-live"}`;
    $("detailTitle").textContent = lot.title;
    $("detailDesc").textContent = lot.description;
    $("detailSeller").textContent = lot.seller;
    $("detailCondition").textContent = lot.condition;
    $("detailStartPrice").textContent = inr.format(lot.startPrice);
    $("detailIncrement").textContent = inr.format(lot.minIncrement);
    $("detailCurrentBid").textContent = inr.format(lot.currentBid);
    $("detailTimer").textContent = formatCountdown(lot.endTime, lot.ended);

    const latestBid = lot.bids.length ? [...lot.bids].sort((a, b) => b.amount - a.amount)[0] : null;
    $("detailLeader").textContent = latestBid ? `Highest bidder: ${latestBid.userName}` : "Be the first to bid";

    const bidInput = $("bidAmountInput");
    bidInput.value = minNext;
    bidInput.min = minNext;
    bidInput.disabled = status === "ended";
    $("placeBidSubmitBtn").disabled = status === "ended";
    $("placeBidSubmitBtn").textContent = status === "ended" ? "Auction Ended" : "Place Bid";
    $("bidError").textContent = "";

    $("detailWatchBtn").textContent = isSaved ? "Remove from Watchlist" : "Add to Watchlist";

    // Bid History
    $("detailBidCount").textContent = lot.bids.length;
    const sortedBids = [...lot.bids].sort((a, b) => b.amount - a.amount);
    $("detailBidHistory").innerHTML = sortedBids.length
      ? sortedBids.map((b) => `
          <li>
            <span><strong>${escapeHTML(b.userName)}</strong> <span class="muted small">(${new Date(b.time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })})</span></span>
            <strong>${inr.format(b.amount)}</strong>
          </li>
        `).join("")
      : `<li class="muted">No bids placed yet.</li>`;

    // Reviews
    const avg = getAverageRating(lot);
    $("detailAvgRating").innerHTML = `&#9733; ${avg.toFixed(1)} (${lot.reviews.length})`;
    $("detailReviewsList").innerHTML = lot.reviews.length
      ? lot.reviews.map((r) => `
          <div class="review-item">
            <div style="display:flex;justify-content:space-between;margin-bottom:3px;">
              <strong>${escapeHTML(r.userName)}</strong>
              <span class="text-gold">${"&#9733;".repeat(r.rating)}</span>
            </div>
            <div>${escapeHTML(r.comment)}</div>
          </div>
        `).join("")
      : `<p class="muted small">No reviews yet. Be the first to review this lot.</p>`;
  }

  $("bidForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const user = getCurrentUser();
    if (!user) {
      openModal("authModal");
      showToast("Please sign in to place a bid.");
      return;
    }

    const lot = state.lots.find((l) => l.id === activeLotId);
    if (!lot || getLotStatus(lot) === "ended") {
      $("bidError").textContent = "This auction has already ended.";
      return;
    }

    const amount = Number($("bidAmountInput").value);
    const minRequired = lot.currentBid + lot.minIncrement;
    if (!amount || amount < minRequired) {
      $("bidError").textContent = `Minimum valid bid is ${inr.format(minRequired)}.`;
      return;
    }

    lot.currentBid = amount;
    lot.bids.push({
      userId: user.id,
      userName: user.name,
      amount,
      time: Date.now()
    });

    saveState();
    renderLotDetail();
    renderCatalogue();
    showToast(`Bid of ${inr.format(amount)} placed!`, "success");
  });

  document.querySelectorAll(".quick-bid-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lot = state.lots.find((l) => l.id === activeLotId);
      if (!lot || getLotStatus(lot) === "ended") return;
      const inc = Number(btn.dataset.inc);
      $("bidAmountInput").value = lot.currentBid + Math.max(inc, lot.minIncrement);
      $("bidError").textContent = "";
    });
  });

  $("detailWatchBtn").addEventListener("click", () => {
    if (activeLotId) toggleWatchlist(activeLotId);
  });

  $("reviewForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const user = getCurrentUser();
    if (!user) {
      openModal("authModal");
      showToast("Sign in to submit a review.");
      return;
    }

    const comment = $("reviewComment").value.trim();
    const rating = Number($("reviewRating").value);
    if (comment.length < 4) {
      $("reviewError").textContent = "Please write at least 4 characters.";
      return;
    }

    const lot = state.lots.find((l) => l.id === activeLotId);
    if (!lot) return;

    lot.reviews.unshift({
      userName: user.name,
      rating,
      comment,
      date: new Date().toLocaleDateString("en-IN", { month: "short", year: "numeric" })
    });

    $("reviewComment").value = "";
    $("reviewError").textContent = "";
    saveState();
    renderLotDetail();
    renderCatalogue();
    showToast("Review submitted!", "success");
  });

  /* ---------- Drawer (Cart & Watchlist) ---------- */
  function openDrawer(tab) {
    activeDrawerTab = tab;
    $("sideDrawer").classList.remove("hidden");
    renderDrawer();
  }

  function renderDrawer() {
    const cartIds = getUserCart();
    const watchIds = getUserWatchlist();
    const user = getCurrentUser();

    $("drawerCartCount").textContent = cartIds.length;
    $("drawerWatchCount").textContent = watchIds.length;

    document.querySelectorAll(".drawer-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.drawerTab === activeDrawerTab);
    });

    $("drawerCartBody").classList.toggle("hidden", activeDrawerTab !== "cart");
    $("drawerWatchBody").classList.toggle("hidden", activeDrawerTab !== "watchlist");
    $("drawerCartFooter").classList.toggle("hidden", activeDrawerTab !== "cart");

    // Cart Body
    if (!user) {
      $("drawerCartBody").innerHTML = `<div class="empty-state"><p>Log in to view your won lots and cart.</p><button class="btn btn-primary btn-sm" id="drawerLoginTrigger">Login</button></div>`;
      $("drawerSubtotal").textContent = inr.format(0);
      $("proceedCheckoutBtn").disabled = true;
      const btn = $("drawerLoginTrigger");
      if (btn) btn.addEventListener("click", () => { $("sideDrawer").classList.add("hidden"); openModal("authModal"); });
    } else if (cartIds.length === 0) {
      $("drawerCartBody").innerHTML = `<div class="empty-state"><p>No won lots in your cart yet. Win an auction to check out!</p></div>`;
      $("drawerSubtotal").textContent = inr.format(0);
      $("proceedCheckoutBtn").disabled = true;
    } else {
      let subtotal = 0;
      $("drawerCartBody").innerHTML = cartIds.map((id) => {
        const lot = state.lots.find((l) => l.id === id);
        if (!lot) return "";
        subtotal += lot.currentBid;
        return `
          <div class="drawer-item">
            <div>
              <strong>${escapeHTML(lot.title)}</strong>
              <div class="small muted">Won Bid: ${inr.format(lot.currentBid)}</div>
            </div>
            <button class="btn btn-ghost btn-xs" data-remove-cart="${lot.id}">Remove</button>
          </div>
        `;
      }).join("");
      $("drawerSubtotal").textContent = inr.format(subtotal);
      $("proceedCheckoutBtn").disabled = false;

      $("drawerCartBody").querySelectorAll("[data-remove-cart]").forEach((b) => {
        b.addEventListener("click", () => {
          const list = getUserCart();
          const idx = list.indexOf(b.dataset.removeCart);
          if (idx >= 0) list.splice(idx, 1);
          saveState();
          renderAuthHeader();
          renderDrawer();
        });
      });
    }

    // Watchlist Body
    if (!user) {
      $("drawerWatchBody").innerHTML = `<div class="empty-state"><p>Log in to view your saved watchlist.</p></div>`;
    } else if (watchIds.length === 0) {
      $("drawerWatchBody").innerHTML = `<div class="empty-state"><p>Your watchlist is empty.</p></div>`;
    } else {
      $("drawerWatchBody").innerHTML = watchIds.map((id) => {
        const lot = state.lots.find((l) => l.id === id);
        if (!lot) return "";
        return `
          <div class="drawer-item">
            <div>
              <strong>${escapeHTML(lot.title)}</strong>
              <div class="small muted">${inr.format(lot.currentBid)} &bull; ${formatCountdown(lot.endTime, lot.ended)}</div>
            </div>
            <div style="display:flex;gap:6px;">
              <button class="btn btn-primary btn-xs" data-open-from-watch="${lot.id}">Bid</button>
              <button class="btn btn-ghost btn-xs" data-unwatch="${lot.id}">&times;</button>
            </div>
          </div>
        `;
      }).join("");

      $("drawerWatchBody").querySelectorAll("[data-open-from-watch]").forEach((b) => {
        b.addEventListener("click", () => {
          $("sideDrawer").classList.add("hidden");
          openLotDetail(b.dataset.openFromWatch);
        });
      });

      $("drawerWatchBody").querySelectorAll("[data-unwatch]").forEach((b) => {
        b.addEventListener("click", () => toggleWatchlist(b.dataset.unwatch));
      });
    }
  }

  /* ---------- Checkout Workflow ---------- */
  function openCheckoutModal() {
    const user = getCurrentUser();
    const cartLots = getUserCart().map((id) => state.lots.find((l) => l.id === id)).filter(Boolean);
    if (!user || cartLots.length === 0) return;

    const subtotal = cartLots.reduce((s, l) => s + l.currentBid, 0);
    const platformFee = Math.round(subtotal * 0.05);
    const gst = Math.round((subtotal + platformFee) * 0.12);
    const grandTotal = subtotal + platformFee + gst;

    $("checkoutSummaryBox").innerHTML = `
      <div class="summary-line"><span>Won Items (${cartLots.length})</span><strong>${inr.format(subtotal)}</strong></div>
      <div class="summary-line"><span>Platform Fee (5%)</span><span>${inr.format(platformFee)}</span></div>
      <div class="summary-line"><span>GST (12%)</span><span>${inr.format(gst)}</span></div>
      <div class="summary-line checkout-total"><span>Total Payable</span><span class="text-gold">${inr.format(grandTotal)}</span></div>
    `;

    $("shipName").value = user.name;
    $("checkoutFormWrap").classList.remove("hidden");
    $("checkoutSuccessBox").classList.add("hidden");
    clearFormErrors("checkoutForm");
    $("sideDrawer").classList.add("hidden");
    openModal("checkoutModal");
  }

  document.querySelectorAll('input[name="payMethod"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      const val = document.querySelector('input[name="payMethod"]:checked').value;
      $("payFieldsUPI").classList.toggle("hidden", val !== "UPI");
      $("payFieldsCard").classList.toggle("hidden", val !== "Card");
      $("payFieldsBank").classList.toggle("hidden", val !== "NetBanking");
    });
  });

  $("checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault();
    clearFormErrors("checkoutForm");
    const user = getCurrentUser();
    const cartIds = getUserCart();
    const cartLots = cartIds.map((id) => state.lots.find((l) => l.id === id)).filter(Boolean);
    if (!user || cartLots.length === 0) return;

    const name = $("shipName").value.trim();
    const phone = $("shipPhone").value.trim();
    const address = $("shipAddress").value.trim();
    const city = $("shipCity").value.trim();
    const stateName = $("shipState").value.trim();
    const pin = $("shipPin").value.trim();
    const payMethod = document.querySelector('input[name="payMethod"]:checked').value;

    let valid = true;
    if (name.length < 2) { $("shipNameErr").textContent = "Enter recipient name."; valid = false; }
    if (!/^[6-9]\d{9}$/.test(phone)) { $("shipPhoneErr").textContent = "Enter valid 10-digit Indian mobile."; valid = false; }
    if (address.length < 5) { $("shipAddressErr").textContent = "Enter full address."; valid = false; }
    if (city.length < 2) { $("shipCityErr").textContent = "Enter city."; valid = false; }
    if (stateName.length < 2) { $("shipStateErr").textContent = "Enter state."; valid = false; }
    if (!/^\d{6}$/.test(pin)) { $("shipPinErr").textContent = "Enter valid 6-digit PIN code."; valid = false; }

    if (payMethod === "UPI") {
      const upi = $("upiId").value.trim();
      if (!/^[\w.-]+@[\w.-]+$/.test(upi)) { $("upiErr").textContent = "Enter valid UPI ID (e.g. name@okaxis)."; valid = false; }
    } else if (payMethod === "Card") {
      const card = $("cardNumber").value.replace(/\s+/g, "");
      const cvv = $("cardCvv").value.trim();
      if (!/^\d{16}$/.test(card)) { $("cardErr").textContent = "Enter 16-digit card number."; valid = false; }
      if (!/^\d{3}$/.test(cvv)) { $("cvvErr").textContent = "Enter 3-digit CVV."; valid = false; }
    }

    if (!valid) return;

    const subtotal = cartLots.reduce((s, l) => s + l.currentBid, 0);
    const platformFee = Math.round(subtotal * 0.05);
    const gst = Math.round((subtotal + platformFee) * 0.12);
    const total = subtotal + platformFee + gst;

    const orderId = `BC-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    state.orders.unshift({
      id: orderId,
      userId: user.id,
      items: cartLots.map((l) => ({ id: l.id, title: l.title, amount: l.currentBid })),
      subtotal,
      platformFee,
      gst,
      total,
      paymentMethod: payMethod,
      shipping: `${name}, ${address}, ${city}, ${stateName} - ${pin} (${phone})`,
      date: new Date().toLocaleString("en-IN")
    });

    state.carts[user.id] = [];
    saveState();
    renderAuthHeader();
    $("checkoutFormWrap").classList.add("hidden");
    $("checkoutSuccessBox").classList.remove("hidden");
    $("checkoutSuccessMsg").textContent = `Order ${orderId} for ${inr.format(total)} via ${payMethod} has been confirmed.`;
    showToast(`Order ${orderId} confirmed!`, "success");
  });

  /* ---------- My Activity View ---------- */
  function renderActivity() {
    const user = getCurrentUser();
    if (!user) {
      $("activityAuthGate").classList.remove("hidden");
      $("activityContent").classList.add("hidden");
      return;
    }

    $("activityAuthGate").classList.add("hidden");
    $("activityContent").classList.remove("hidden");

    const userLots = state.lots.filter((lot) => lot.bids.some((b) => b.userId === user.id));
    const userOrders = state.orders.filter((o) => o.userId === user.id);

    $("myBidsCount").textContent = userLots.length;
    $("myOrdersCount").textContent = userOrders.length;

    $("myBidsPane").classList.toggle("hidden", activeActivityTab !== "bids");
    $("myOrdersPane").classList.toggle("hidden", activeActivityTab !== "orders");

    // Bids pane
    $("myBidsPane").innerHTML = userLots.length
      ? `<div class="activity-list">${userLots.map((lot) => {
          const myHighest = Math.max(...lot.bids.filter((b) => b.userId === user.id).map((b) => b.amount));
          const isLeading = myHighest >= lot.currentBid;
          const status = getLotStatus(lot);
          const badge = status === "ended"
            ? (isLeading ? `<span class="pill pill-live">Won</span>` : `<span class="pill pill-ended">Lost</span>`)
            : (isLeading ? `<span class="pill pill-live">Winning</span>` : `<span class="pill pill-ending">Outbid</span>`);
          return `
            <div class="activity-card">
              <div>
                <strong>${escapeHTML(lot.title)}</strong>
                <div class="small muted">Your Top Bid: ${inr.format(myHighest)} &bull; Current: ${inr.format(lot.currentBid)}</div>
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                ${badge}
                <button class="btn btn-outline btn-sm" data-act-open="${lot.id}">View Lot</button>
              </div>
            </div>
          `;
        }).join("")}</div>`
      : `<div class="empty-state"><p>You haven't placed any bids yet.</p></div>`;

    $("myBidsPane").querySelectorAll("[data-act-open]").forEach((btn) => {
      btn.addEventListener("click", () => openLotDetail(btn.dataset.actOpen));
    });

    // Orders pane
    $("myOrdersPane").innerHTML = userOrders.length
      ? `<div class="activity-list">${userOrders.map((o) => `
          <div class="activity-card">
            <div>
              <strong>Order ${escapeHTML(o.id)}</strong> <span class="pill pill-live">${escapeHTML(o.paymentMethod)}</span>
              <div class="small muted">${o.items.map((i) => escapeHTML(i.title)).join(", ")}</div>
              <div class="small muted">Ship to: ${escapeHTML(o.shipping)}</div>
            </div>
            <div style="text-align:right;">
              <strong>${inr.format(o.total)}</strong>
              <div class="small muted">${escapeHTML(o.date)}</div>
            </div>
          </div>
        `).join("")}</div>`
      : `<div class="empty-state"><p>No confirmed orders yet.</p></div>`;
  }

  /* ---------- Admin CRUD Dashboard ---------- */
  function renderAdmin() {
    const query = $("adminSearchInput").value.trim().toLowerCase();
    const filtered = state.lots.filter((l) =>
      `${l.title} ${l.category} ${l.seller}`.toLowerCase().includes(query)
    );

    const liveLots = state.lots.filter((l) => getLotStatus(l) !== "ended").length;
    const totalBids = state.lots.reduce((s, l) => s + l.bids.length, 0);
    const volume = state.lots.reduce((s, l) => s + l.currentBid, 0);

    $("kpiTotalLots").textContent = state.lots.length;
    $("kpiLiveLots").textContent = liveLots;
    $("kpiTotalBids").textContent = totalBids;
    $("kpiVolume").textContent = inr.format(volume);

    $("adminTableBody").innerHTML = filtered.map((lot) => {
      const status = getLotStatus(lot);
      return `
        <tr>
          <td><strong>${escapeHTML(lot.title)}</strong><div class="small muted">${escapeHTML(lot.seller)}</div></td>
          <td>${escapeHTML(lot.category)}</td>
          <td><strong>${inr.format(lot.currentBid)}</strong></td>
          <td>${lot.bids.length}</td>
          <td><span class="pill ${status === "ended" ? "pill-ended" : "pill-live"}">${formatCountdown(lot.endTime, lot.ended)}</span></td>
          <td>
            <div class="table-actions">
              <button class="btn btn-outline btn-xs" data-edit-lot="${lot.id}">Edit</button>
              ${status !== "ended" ? `<button class="btn btn-gold btn-xs" data-end-lot="${lot.id}">End Early</button>` : ""}
              <button class="btn btn-danger btn-xs" data-delete-lot="${lot.id}">Delete</button>
            </div>
          </td>
        </tr>
      `;
    }).join("");

    $("adminTableBody").querySelectorAll("[data-edit-lot]").forEach((btn) => {
      btn.addEventListener("click", () => openLotFormModal(btn.dataset.editLot));
    });

    $("adminTableBody").querySelectorAll("[data-end-lot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lot = state.lots.find((l) => l.id === btn.dataset.endLot);
        if (!lot) return;
        lot.ended = true;
        lot.endTime = Date.now();
        awardHighestBidder(lot);
        saveState();
        renderAll();
        showToast(`Auction "${lot.title}" ended & awarded to highest bidder.`, "success");
      });
    });

    $("adminTableBody").querySelectorAll("[data-delete-lot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lot = state.lots.find((l) => l.id === btn.dataset.deleteLot);
        if (!lot) return;
        if (!confirm(`Delete "${lot.title}" permanently?`)) return;
        state.lots = state.lots.filter((l) => l.id !== lot.id);
        saveState();
        renderAll();
        showToast("Auction lot deleted.");
      });
    });
  }

  function openLotFormModal(editId = null) {
    clearFormErrors("lotForm");
    if (editId) {
      const lot = state.lots.find((l) => l.id === editId);
      if (!lot) return;
      $("lotModalTitle").textContent = "Edit Auction Lot";
      $("lotEditId").value = lot.id;
      $("lotTitle").value = lot.title;
      $("lotCategory").value = lot.category;
      $("lotCondition").value = lot.condition;
      $("lotStartBid").value = lot.startPrice;
      $("lotMinInc").value = lot.minIncrement;
      $("lotDuration").value = Math.max(5, Math.round((lot.endTime - Date.now()) / 60000));
      $("lotSeller").value = lot.seller;
      $("lotDescription").value = lot.description;
    } else {
      $("lotModalTitle").textContent = "Add New Auction Lot";
      $("lotForm").reset();
      $("lotEditId").value = "";
      $("lotMinInc").value = 500;
      $("lotDuration").value = 60;
    }
    openModal("lotModal");
  }

  $("lotForm").addEventListener("submit", (e) => {
    e.preventDefault();
    clearFormErrors("lotForm");

    const editId = $("lotEditId").value;
    const title = $("lotTitle").value.trim();
    const category = $("lotCategory").value;
    const condition = $("lotCondition").value;
    const startPrice = Number($("lotStartBid").value);
    const minIncrement = Number($("lotMinInc").value);
    const duration = Number($("lotDuration").value);
    const seller = $("lotSeller").value.trim();
    const description = $("lotDescription").value.trim();

    let valid = true;
    if (title.length < 4) { $("lotTitleErr").textContent = "Title must be at least 4 characters."; valid = false; }
    if (!startPrice || startPrice < 100) { $("lotStartBidErr").textContent = "Minimum ₹100 required."; valid = false; }
    if (!minIncrement || minIncrement < 100) { $("lotMinIncErr").textContent = "Minimum ₹100 required."; valid = false; }
    if (!duration || duration < 5) { $("lotDurationErr").textContent = "Minimum 5 minutes."; valid = false; }
    if (seller.length < 2) { $("lotSellerErr").textContent = "Seller name required."; valid = false; }
    if (description.length < 10) { $("lotDescErr").textContent = "Description must be at least 10 characters."; valid = false; }
    if (!valid) return;

    if (editId) {
      const lot = state.lots.find((l) => l.id === editId);
      if (lot) {
        lot.title = title;
        lot.category = category;
        lot.condition = condition;
        lot.startPrice = startPrice;
        lot.currentBid = Math.max(lot.currentBid, startPrice);
        lot.minIncrement = minIncrement;
        lot.seller = seller;
        lot.description = description;
        if (!lot.ended) lot.endTime = Date.now() + duration * 60 * 1000;
      }
      showToast("Auction lot updated!", "success");
    } else {
      state.lots.unshift({
        id: "lot_" + Date.now(),
        title,
        category,
        condition,
        seller,
        description,
        startPrice,
        currentBid: startPrice,
        minIncrement,
        endTime: Date.now() + duration * 60 * 1000,
        ended: false,
        winnerId: null,
        bids: [],
        reviews: []
      });
      showToast("New auction lot created!", "success");
    }

    saveState();
    closeModal("lotModal");
    renderAll();
  });

  /* ---------- Auth Modal & Validation ---------- */
  $("fillDemoUser").addEventListener("click", () => {
    $("loginEmail").value = "user@bidcraft.in";
    $("loginPassword").value = "user123";
  });

  $("fillDemoAdmin").addEventListener("click", () => {
    $("loginEmail").value = "admin@bidcraft.in";
    $("loginPassword").value = "admin123";
  });

  $("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    clearFormErrors("loginForm");
    const email = $("loginEmail").value.trim().toLowerCase();
    const password = $("loginPassword").value;

    let valid = true;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { $("loginEmailErr").textContent = "Enter a valid email address."; valid = false; }
    if (password.length < 4) { $("loginPassErr").textContent = "Enter your password."; valid = false; }
    if (!valid) return;

    const user = state.users.find((u) => u.email.toLowerCase() === email && u.password === password);
    if (!user) {
      $("loginGlobalErr").textContent = "Invalid email or password.";
      return;
    }

    state.currentUserId = user.id;
    saveState();
    closeModal("authModal");
    renderAll();
    showToast(`Welcome back, ${user.name}!`, "success");
  });

  $("registerForm").addEventListener("submit", (e) => {
    e.preventDefault();
    clearFormErrors("registerForm");

    const name = $("regName").value.trim();
    const email = $("regEmail").value.trim().toLowerCase();
    const password = $("regPassword").value;
    const confirmPass = $("regConfirm").value;

    let valid = true;
    if (name.length < 2) { $("regNameErr").textContent = "Enter your full name."; valid = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { $("regEmailErr").textContent = "Enter a valid email."; valid = false; }
    if (state.users.some((u) => u.email.toLowerCase() === email)) { $("regEmailErr").textContent = "Email already registered."; valid = false; }
    if (password.length < 6) { $("regPassErr").textContent = "Password must be at least 6 characters."; valid = false; }
    if (password !== confirmPass) { $("regConfirmErr").textContent = "Passwords do not match."; valid = false; }
    if (!valid) return;

    const newUser = { id: "u_" + Date.now(), name, email, password, role: "user" };
    state.users.push(newUser);
    state.currentUserId = newUser.id;
    saveState();
    closeModal("authModal");
    renderAll();
    showToast(`Account created! Welcome, ${name}.`, "success");
  });

  /* ---------- Modal & Event Utilities ---------- */
  function openModal(id) {
    $(id).classList.remove("hidden");
  }

  function closeModal(id) {
    $(id).classList.add("hidden");
  }

  function clearFormErrors(formId) {
    $(formId).querySelectorAll(".form-error").forEach((el) => (el.textContent = ""));
  }

  function resetAllFilters() {
    $("searchInput").value = "";
    $("clearSearchBtn").classList.add("hidden");
    $("statusFilter").value = "all";
    $("maxPriceFilter").value = "";
    $("sortSelect").value = "ending-soon";
    activeCategory = "All";
    renderCategoryPills();
    renderCatalogue();
  }

  function renderAll() {
    renderAuthHeader();
    renderCategoryPills();
    renderCatalogue();
    renderDrawer();
    if (activeView === "activity") renderActivity();
    if (activeView === "admin") renderAdmin();
  }

  /* ---------- Event Listeners ---------- */
  $("brandHomeBtn").addEventListener("click", (e) => { e.preventDefault(); switchView("explore"); });

  document.querySelectorAll("[data-view]").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.classList.add("hidden");
    });
  });

  document.querySelectorAll("[data-auth-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.authTab;
      document.querySelectorAll("[data-auth-tab]").forEach((b) => b.classList.toggle("active", b === btn));
      $("loginForm").classList.toggle("hidden", tab !== "login");
      $("registerForm").classList.toggle("hidden", tab !== "register");
    });
  });

  document.querySelectorAll("[data-activity-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeActivityTab = btn.dataset.activityTab;
      document.querySelectorAll("[data-activity-tab]").forEach((b) => b.classList.toggle("active", b === btn));
      renderActivity();
    });
  });

  $("openWatchlistBtn").addEventListener("click", () => openDrawer("watchlist"));
  $("openCartBtn").addEventListener("click", () => openDrawer("cart"));
  $("closeDrawerBtn").addEventListener("click", () => $("sideDrawer").classList.add("hidden"));
  $("sideDrawer").addEventListener("click", (e) => {
    if (e.target === $("sideDrawer")) $("sideDrawer").classList.add("hidden");
  });

  document.querySelectorAll(".drawer-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeDrawerTab = btn.dataset.drawerTab;
      renderDrawer();
    });
  });

  $("proceedCheckoutBtn").addEventListener("click", openCheckoutModal);
  $("viewOrdersAfterCheckout").addEventListener("click", () => {
    closeModal("checkoutModal");
    activeActivityTab = "orders";
    switchView("activity");
  });

  $("activityLoginBtn").addEventListener("click", () => openModal("authModal"));
  $("openCreateLotBtn").addEventListener("click", () => openLotFormModal(null));
  $("adminSearchInput").addEventListener("input", renderAdmin);

  $("resetDemoBtn").addEventListener("click", () => {
    if (!confirm("Reset all demo auctions, bids, and orders to defaults?")) return;
    const currentId = state.currentUserId;
    state = createSeedState();
    state.currentUserId = currentId;
    saveState();
    renderAll();
    showToast("Demo data restored!", "success");
  });

  $("searchInput").addEventListener("input", () => {
    $("clearSearchBtn").classList.toggle("hidden", !$("searchInput").value);
    renderCatalogue();
  });

  $("clearSearchBtn").addEventListener("click", () => {
    $("searchInput").value = "";
    $("clearSearchBtn").classList.add("hidden");
    renderCatalogue();
  });

  $("statusFilter").addEventListener("change", renderCatalogue);
  $("maxPriceFilter").addEventListener("input", renderCatalogue);
  $("sortSelect").addEventListener("change", renderCatalogue);
  $("resetFiltersBtn").addEventListener("click", resetAllFilters);
  $("emptyResetBtn").addEventListener("click", resetAllFilters);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-backdrop").forEach((m) => m.classList.add("hidden"));
      $("sideDrawer").classList.add("hidden");
    }
  });

  /* ---------- Live 1-Second Timer Tick ---------- */
  setInterval(() => {
    settleExpiredAuctions();
    document.querySelectorAll("[data-timer-id]").forEach((el) => {
      const lot = state.lots.find((l) => l.id === el.dataset.timerId);
      if (lot) el.textContent = formatCountdown(lot.endTime, lot.ended);
    });
    if (activeLotId && !$("detailModal").classList.contains("hidden")) {
      const lot = state.lots.find((l) => l.id === activeLotId);
      if (lot) $("detailTimer").textContent = formatCountdown(lot.endTime, lot.ended);
    }
  }, 1000);

  /* ---------- Boot ---------- */
  settleExpiredAuctions();
  renderAll();
})();
