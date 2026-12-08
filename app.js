(() => {
  "use strict";

  const STORAGE_KEY = "tartib_dashboard_v2";
  const SYNC_ID_KEY = "tartib_sync_id_v1";
  const PENDING_SYNC_KEY = "tartib_pending_sync_v1";
  const DEFAULT_SYNC_ID = "tartib-main-2026";
  const SUPABASE_URL = "https://yiyawvrnhelxuzluvwpd.supabase.co";
  const SUPABASE_KEY = "sb_publishable_CI_1iW1wQdXZrhcFnaGnSA_tLGg-I7x";
  const SUPABASE_TABLE = "tartib_sync";

  const I18N = {
    uz: {
      appTitle: "Tartib",
      streakUnit: "kun",
      navToday: "📋 Bugungi kun tartibi",
      navHistory: "📅 Kunlar tarixi va reyting",
      dailyProgressLabel: "Bugungi natija",
      matchRatingLabel: "Kunlik reyting",
      autoRatingHint: "Ishlar bajarilishiga qarab",
      tierNone: "Baholanmagan",
      tierPoor: "Juda past",
      tierLow: "Kuchaytirish kerak",
      tierOk: "O'rtacha forma",
      tierGood: "Yaxshi forma",
      tierMotm: "Kun qahramoni ★",
      weeklyTitle: "So'nggi 7 kun (bosing)",
      streakRule: "50%+ = 🔥 kun",
      startTimeLabel: "Boshlanish",
      endTimeLabel: "Tugash",
      categoryLabel: "Yo'nalish",
      catEnglish: "🇬🇧 Ingliz tili",
      catStudy: "📚 O'qish",
      catGoal: "🎯 Maqsad",
      catDaily: "✅ Kundalik ish",
      taskPlaceholder: "Masalan: 20 ta yangi so'z yodlash...",
      dailyRepeat: "Har kunlik routine",
      priorityLabel: "⭐ Muhim",
      addBtn: "Qo'shish",
      filterAll: "Barchasi",
      routineTitle: "🕒 Kunlik Jadval (Soatlar bo'yicha)",
      histTotalDaysLabel: "Kunlar",
      histAvgRatingLabel: "O'rtacha baho",
      histAvgPercentLabel: "Bajarilish",
      heatmapTitle: "🟩 Yillik Reyting Setkasi",
      heatmapRatedSuffix: "kun baholangan (so'nggi 1 yil)",
      monthNames: ["Yan", "Fev", "Mar", "Apr", "May", "Iyn", "Iyl", "Avg", "Sen", "Okt", "Noy", "Dek"],
      weekdayShorts: ["Du", "", "Ch", "", "Ju", "", ""],
      histDaysListTitle: "📆 Kunlar ro'yxati",
      histNoData: "Hali birorta kun tarixi yozilmagan.",
      histDetailTasks: "Kunlik ishlar va soatlar",
      histDetailNoTasks: "Bu kunda vazifalar kiritilmagan.",
      histDoneLabel: "Bajarildi",
      modalTitle: "Sozlamalar va Ma'lumotlar",
      cloudSyncTitle: "☁️ Bulutli sinxronizatsiya (2 ta qurilma)",
      cloudSyncDesc: "Ikkala telefoningizda ham bir xil Sync kodi tursa, ma'lumotlar avtomatik sinxronlashadi. Internetsiz paytda telefonda saqlanib, internet chiqqanda o'zi yuklanadi.",
      syncNowBtn: "🔄 Sinxronlash",
      syncCloud: "Bulut Sync",
      syncOffline: "Offline",
      syncPending: "Kutilmoqda",
      syncOkMsg: "Bulut bilan muvaffaqiyatli sinxronlandi!",
      syncOfflineMsg: "Internet yo'q — ma'lumot telefonda saqlandi, internet chiqqanda yuklanadi.",
      syncErrMsg: "Sinxronlashda xatolik (Supabase jadvalini tekshiring).",
      exportSectionTitle: "Excel va Zaxira nusxa",
      exportDesc: "Har bir kunlik reyting va bajarilgan ishlarni Excelga (CSV) yuklab olishingiz yoki JSON orqali ko'chirishingiz mumkin.",
      exportCsvBtn: "📊 Excel (CSV) yuklash",
      exportJsonBtn: "💾 JSON zaxira",
      importJsonBtn: "📥 JSON yuklash",
      dayControlTitle: "Kunlik boshqaruv",
      dayControlDesc: "Har kunlik routine'ni yangi kun uchun tozalash yoki barcha ma'lumotlarni noldan boshlash.",
      resetDayBtn: "🔄 Har kunlik vazifalarni yangilash",
      resetAllBtn: "🗑 Barchasini tozalash",
      emptyRoutine: "Hozircha kun tartibingiz bo'sh. Yuqoridan soat va maqsadlaringizni o'zingiz kiriting!",
      emptyFilter: "Tanlangan yo'nalishda vazifalar yo'q.",
      tagDaily: "Har kunlik",
      tagPriority: "Muhim",
      editBtnTitle: "Tahrirlash",
      deleteBtnTitle: "O'chirish",
      minShort: "daq",
      syncLocal: "Local",
      syncWifi: "Wi-Fi Sync",
      dayNames: ["Ya", "Du", "Se", "Ch", "Pa", "Ju", "Sh"],
      mot0: "O'z soatlaringizni kiriting va kichik qadamdan boshlang.",
      motLow: "Yaxshi boshlanish! Davom eting, tartib har kuni kuchayadi.",
      motMid: "Zo'r! Kunlik rejaning yarmidan ko'pi bajarildi.",
      motFull: "Ajoyib! Bugungi barcha vazifalar bajarildi 🎉",
      confirmResetDay: "Bugungi natija tarixga saqlanib, har kunlik routine yangilansinmi?",
      confirmResetAll: "Barcha vazifalar, reyting va kunlar tarixi o'chirilsinmi?",
      importSuccess: "Ma'lumotlar muvaffaqiyatli yuklandi!",
      importError: "JSON fayl formati noto'g'ri.",
      editTitlePrompt: "Vazifa / maqsad nomini tahrirlang:",
      editTimePrompt: "Vaqtni tahrirlang (HH:MM-HH:MM):"
    },
    en: {
      appTitle: "Tartib",
      streakUnit: "days",
      navToday: "📋 Today's Routine",
      navHistory: "📅 Daily History & Ratings",
      dailyProgressLabel: "Today's Progress",
      matchRatingLabel: "Match Rating",
      autoRatingHint: "Calculated from daily tasks",
      tierNone: "Not rated",
      tierPoor: "Poor",
      tierLow: "Below par",
      tierOk: "Average form",
      tierGood: "Top form",
      tierMotm: "Man of the Match ★",
      weeklyTitle: "Last 7 Days (click any day)",
      streakRule: "50%+ = 🔥 day",
      startTimeLabel: "Start",
      endTimeLabel: "End",
      categoryLabel: "Category",
      catEnglish: "🇬🇧 English",
      catStudy: "📚 Studying",
      catGoal: "🎯 Goal",
      catDaily: "✅ Daily",
      taskPlaceholder: "e.g. Memorize 20 new vocabulary words...",
      dailyRepeat: "Daily routine",
      priorityLabel: "⭐ Priority",
      addBtn: "Add",
      filterAll: "All",
      routineTitle: "🕒 Daily Schedule (By Hours)",
      histTotalDaysLabel: "Days",
      histAvgRatingLabel: "Avg Rating",
      histAvgPercentLabel: "Completion",
      heatmapTitle: "🟩 Yearly Rating Grid",
      heatmapRatedSuffix: "rated days (last 12 months)",
      monthNames: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      weekdayShorts: ["Mo", "", "We", "", "Fr", "", ""],
      histDaysListTitle: "📆 Recorded Days",
      histNoData: "No recorded days yet.",
      histDetailTasks: "Scheduled Routine & Tasks",
      histDetailNoTasks: "No tasks were recorded on this day.",
      histDoneLabel: "Completed",
      modalTitle: "Settings & Data",
      cloudSyncTitle: "☁️ Cloud Sync (2 Devices)",
      cloudSyncDesc: "Use the same Sync code on both devices to keep data automatically synced. Changes made offline sync automatically when back online.",
      syncNowBtn: "🔄 Sync Now",
      syncCloud: "Cloud Sync",
      syncOffline: "Offline",
      syncPending: "Pending",
      syncOkMsg: "Synced with cloud successfully!",
      syncOfflineMsg: "You are offline — saved locally, will sync when online.",
      syncErrMsg: "Sync error (check Supabase table setup).",
      exportSectionTitle: "Excel & Backup",
      exportDesc: "Download your daily ratings and completed tasks as an Excel-ready CSV file or JSON backup.",
      exportCsvBtn: "📊 Download Excel (CSV)",
      exportJsonBtn: "💾 Export JSON",
      importJsonBtn: "📥 Import JSON",
      dayControlTitle: "Day Controls",
      dayControlDesc: "Reset recurring daily routine for a new day or clear everything.",
      resetDayBtn: "🔄 Start Fresh Day",
      resetAllBtn: "🗑 Reset Everything",
      emptyRoutine: "Your schedule is empty. Add your own hours and goals above!",
      emptyFilter: "No tasks in this category.",
      tagDaily: "Daily",
      tagPriority: "Priority",
      editBtnTitle: "Edit",
      deleteBtnTitle: "Delete",
      minShort: "min",
      syncLocal: "Local",
      syncWifi: "Wi-Fi Sync",
      dayNames: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
      mot0: "Add your own routine hours and start with one small step.",
      motLow: "Good start! Keep going, consistency beats perfection.",
      motMid: "Great job! Over half of today's plan is complete.",
      motFull: "Awesome! All tasks for today are done 🎉",
      confirmResetDay: "Save today's log to history and reset daily routine?",
      confirmResetAll: "Delete all tasks, ratings, and history?",
      importSuccess: "Data imported successfully!",
      importError: "Invalid JSON backup file.",
      editTitlePrompt: "Edit task title:",
      editTimePrompt: "Edit time range (HH:MM-HH:MM):"
    }
  };

  function getLocalDateKey(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function createId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }
    return `id_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  }

  function parseTimeToMinutes(hhmm) {
    if (typeof hhmm !== "string" || !/^\d{2}:\d{2}$/.test(hhmm)) return 0;
    const [h, m] = hhmm.split(":").map(Number);
    return h * 60 + m;
  }

  function calcDurationMinutes(startTime, endTime) {
    const start = parseTimeToMinutes(startTime);
    const end = parseTimeToMinutes(endTime);
    if (end > start) return end - start;
    if (end < start) return 24 * 60 - start + end;
    return 30;
  }

  function formatMinutesToTime(totalMin) {
    const wrapped = ((totalMin % (24 * 60)) + 24 * 60) % (24 * 60);
    const h = String(Math.floor(wrapped / 60)).padStart(2, "0");
    const m = String(wrapped % 60).padStart(2, "0");
    return `${h}:${m}`;
  }

  function createDefaultState() {
    return {
      version: 2,
      lang: "uz",
      theme: "light",
      currentDate: getLocalDateKey(),
      tasks: [],
      history: {},
      updatedAt: 0
    };
  }

  let state = loadLocalState();
  let activeView = "today"; // "today" | "history"
  let activeFilter = "all";
  let selectedHistoryDate = state.currentDate;
  let syncStatus = navigator.onLine ? "local" : "offline"; // "synced" | "offline" | "local"
  let syncTimeout = null;
  let isSyncing = false;

  const els = {
    todayDateText: document.getElementById("todayDateText"),
    syncBadge: document.getElementById("syncBadge"),
    syncText: document.getElementById("syncText"),
    streakCount: document.getElementById("streakCount"),
    langToggleBtn: document.getElementById("langToggleBtn"),
    langLabel: document.getElementById("langLabel"),
    themeToggleBtn: document.getElementById("themeToggleBtn"),
    themeIcon: document.getElementById("themeIcon"),
    dataModalBtn: document.getElementById("dataModalBtn"),
    navTodayBtn: document.getElementById("navTodayBtn"),
    navHistoryBtn: document.getElementById("navHistoryBtn"),
    todayView: document.getElementById("todayView"),
    historyView: document.getElementById("historyView"),
    progressPercent: document.getElementById("progressPercent"),
    progressFraction: document.getElementById("progressFraction"),
    heroRatingBadge: document.getElementById("heroRatingBadge"),
    heroRatingTier: document.getElementById("heroRatingTier"),
    progressTrack: document.getElementById("progressTrack"),
    progressFill: document.getElementById("progressFill"),
    motivationText: document.getElementById("motivationText"),
    weekStrip: document.getElementById("weekStrip"),
    addTaskForm: document.getElementById("addTaskForm"),
    taskStartTime: document.getElementById("taskStartTime"),
    taskEndTime: document.getElementById("taskEndTime"),
    taskCategory: document.getElementById("taskCategory"),
    taskTitle: document.getElementById("taskTitle"),
    taskDaily: document.getElementById("taskDaily"),
    taskPriority: document.getElementById("taskPriority"),
    filterChips: document.querySelectorAll(".filter-chip"),
    routineCount: document.getElementById("routineCount"),
    routineContainer: document.getElementById("routineContainer"),
    histTotalDays: document.getElementById("histTotalDays"),
    histAvgRating: document.getElementById("histAvgRating"),
    histAvgPercent: document.getElementById("histAvgPercent"),
    heatmapSubtitle: document.getElementById("heatmapSubtitle"),
    heatmapScroll: document.getElementById("heatmapScroll"),
    heatmapMonths: document.getElementById("heatmapMonths"),
    heatmapWeekdays: document.getElementById("heatmapWeekdays"),
    heatmapGrid: document.getElementById("heatmapGrid"),
    historyDaysList: document.getElementById("historyDaysList"),
    historyDetailCard: document.getElementById("historyDetailCard"),
    dataModal: document.getElementById("dataModal"),
    closeModalBtn: document.getElementById("closeModalBtn"),
    syncIdInput: document.getElementById("syncIdInput"),
    saveSyncIdBtn: document.getElementById("saveSyncIdBtn"),
    cloudSyncStatus: document.getElementById("cloudSyncStatus"),
    exportCsvBtn: document.getElementById("exportCsvBtn"),
    exportJsonBtn: document.getElementById("exportJsonBtn"),
    importJsonInput: document.getElementById("importJsonInput"),
    resetDayBtn: document.getElementById("resetDayBtn"),
    resetAllBtn: document.getElementById("resetAllBtn")
  };

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.uz[key] || key;
  }

  function categoryLabel(cat) {
    if (cat === "english") return t("catEnglish");
    if (cat === "study") return t("catStudy");
    if (cat === "goal") return t("catGoal");
    return t("catDaily");
  }

  function loadLocalState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      return normalizeState(JSON.parse(raw));
    } catch {
      return createDefaultState();
    }
  }

  function normalizeTask(task) {
    const startTime = typeof task.startTime === "string" && /^\d{2}:\d{2}$/.test(task.startTime)
      ? task.startTime
      : "08:00";
    const endTime = typeof task.endTime === "string" && /^\d{2}:\d{2}$/.test(task.endTime)
      ? task.endTime
      : formatMinutesToTime(parseTimeToMinutes(startTime) + (Number(task.minutes) || 30));

    return {
      id: task.id || createId(),
      category: ["english", "study", "goal", "daily"].includes(task.category) ? task.category : "daily",
      title: String(task.title || "").trim(),
      startTime,
      endTime,
      minutes: calcDurationMinutes(startTime, endTime),
      daily: Boolean(task.daily),
      priority: Boolean(task.priority),
      completed: Boolean(task.completed)
    };
  }

  function normalizeState(raw) {
    const def = createDefaultState();
    if (!raw || typeof raw !== "object") return def;

    return {
      version: 2,
      lang: raw.lang === "en" ? "en" : "uz",
      theme: raw.theme === "dark" ? "dark" : "light",
      currentDate: typeof raw.currentDate === "string" ? raw.currentDate : def.currentDate,
      tasks: Array.isArray(raw.tasks) ? raw.tasks.map(normalizeTask).filter((item) => item.title) : [],
      history: raw.history && typeof raw.history === "object" ? raw.history : {},
      updatedAt: Number(raw.updatedAt) || 0
    };
  }

  function getTodayStats() {
    const total = state.tasks.length;
    const completed = state.tasks.filter((task) => task.completed).length;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
    const autoRating = computeAutoRating(percent, state.tasks);
    return { completed, total, percent, autoRating };
  }

  function computeAutoRating(percent, tasksList) {
    const totalTasks = Array.isArray(tasksList) ? tasksList.length : 0;
    if (totalTasks === 0) return 0;

    const prioTasks = tasksList.filter((item) => item.priority);
    const prioBonus = prioTasks.length > 0 && prioTasks.every((item) => item.completed) ? 0.4 : 0;
    const rawScore = 2.0 + (percent / 100) * 8.0 + prioBonus;
    return Math.max(1.0, Math.min(10.0, Math.round(rawScore * 10) / 10));
  }

  function getRatingTier(score) {
    const val = Number(score) || 0;
    if (val <= 0) return { cls: "tier-none", labelKey: "tierNone" };
    if (val >= 9.0) return { cls: "tier-motm", labelKey: "tierMotm" };
    if (val >= 7.5) return { cls: "tier-good", labelKey: "tierGood" };
    if (val >= 6.0) return { cls: "tier-ok", labelKey: "tierOk" };
    if (val >= 4.0) return { cls: "tier-low", labelKey: "tierLow" };
    return { cls: "tier-poor", labelKey: "tierPoor" };
  }

  function formatRating(score, { withStar = false } = {}) {
    const val = Number(score) || 0;
    if (val <= 0) return "—";
    const text = val.toFixed(1);
    return withStar && val >= 9.0 ? `${text} ★` : text;
  }

  function syncTodayIntoHistory() {
    if (!state.currentDate) return;
    const { completed, total, percent, autoRating } = getTodayStats();
    state.history[state.currentDate] = {
      date: state.currentDate,
      completed,
      total,
      percent,
      autoRating,
      tasks: state.tasks.map((task) => ({
        id: task.id,
        title: task.title,
        category: task.category,
        startTime: task.startTime,
        endTime: task.endTime,
        minutes: task.minutes,
        priority: task.priority,
        completed: task.completed
      }))
    };
  }

  function getSyncId() {
    try {
      const saved = localStorage.getItem(SYNC_ID_KEY);
      if (saved && saved.trim()) return saved.trim();
    } catch {
      // ignore
    }
    return DEFAULT_SYNC_ID;
  }

  function setSyncId(nextId) {
    const clean = (nextId || "").trim() || DEFAULT_SYNC_ID;
    try {
      localStorage.setItem(SYNC_ID_KEY, clean);
    } catch {
      // ignore
    }
    return clean;
  }

  function isPendingSync() {
    try {
      return localStorage.getItem(PENDING_SYNC_KEY) === "1";
    } catch {
      return false;
    }
  }

  function setPendingSync(flag) {
    try {
      localStorage.setItem(PENDING_SYNC_KEY, flag ? "1" : "0");
    } catch {
      // ignore
    }
  }

  function supabaseHeaders(extra = {}) {
    const headers = {
      apikey: SUPABASE_KEY,
      "Content-Type": "application/json",
      ...extra
    };
    if (SUPABASE_KEY.startsWith("eyJ")) {
      headers.Authorization = `Bearer ${SUPABASE_KEY}`;
    }
    return headers;
  }

  function saveState({ skipCloud = false } = {}) {
    syncTodayIntoHistory();
    state.updatedAt = Date.now();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }

    if (!skipCloud) {
      setPendingSync(true);
      if (!navigator.onLine) {
        syncStatus = "offline";
        updateSyncBadge();
        return;
      }
      clearTimeout(syncTimeout);
      syncTimeout = setTimeout(() => {
        pushToCloud();
      }, 350);
    }
  }

  async function pushToCloud({ showModalStatus = false } = {}) {
    if (!navigator.onLine) {
      syncStatus = "offline";
      updateSyncBadge();
      if (showModalStatus) setModalSyncMsg(t("syncOfflineMsg"), "");
      return false;
    }

    const syncId = getSyncId();
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/${SUPABASE_TABLE}?on_conflict=sync_id`, {
        method: "POST",
        headers: supabaseHeaders({ Prefer: "resolution=merge-duplicates" }),
        body: JSON.stringify({
          sync_id: syncId,
          payload: state,
          updated_at: state.updatedAt || Date.now()
        })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      setPendingSync(false);
      syncStatus = "synced";
      updateSyncBadge();
      if (showModalStatus) setModalSyncMsg(t("syncOkMsg"), "ok");
      return true;
    } catch {
      syncStatus = navigator.onLine ? "local" : "offline";
      updateSyncBadge();
      if (showModalStatus) {
        setModalSyncMsg(navigator.onLine ? t("syncErrMsg") : t("syncOfflineMsg"), navigator.onLine ? "err" : "");
      }
      return false;
    }
  }

  async function syncWithCloud({ forceTakeRemote = false, showModalStatus = false } = {}) {
    if (isSyncing) return;
    if (!navigator.onLine) {
      syncStatus = "offline";
      updateSyncBadge();
      if (showModalStatus) setModalSyncMsg(t("syncOfflineMsg"), "");
      return;
    }

    isSyncing = true;
    const syncId = getSyncId();
    try {
      const url = `${SUPABASE_URL}/rest/v1/${SUPABASE_TABLE}?sync_id=eq.${encodeURIComponent(syncId)}&select=payload,updated_at`;
      const res = await fetch(url, { headers: supabaseHeaders(), cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const rows = await res.json();
      const remoteRow = Array.isArray(rows) && rows.length > 0 ? rows[0] : null;

      if (remoteRow && remoteRow.payload) {
        const remoteUpdated = Number(remoteRow.updated_at) || 0;
        const localUpdated = Number(state.updatedAt) || 0;

        if (forceTakeRemote || (!isPendingSync() && remoteUpdated > localUpdated)) {
          state = normalizeState(remoteRow.payload);
          ensureToday();
          saveState({ skipCloud: true });
          setPendingSync(false);
          renderAll();
        } else if (isPendingSync() || localUpdated > remoteUpdated) {
          await pushToCloud({ showModalStatus });
          return;
        }
        syncStatus = "synced";
        updateSyncBadge();
        if (showModalStatus) setModalSyncMsg(t("syncOkMsg"), "ok");
      } else {
        // First time creating this sync_id in cloud
        if (state.tasks.length > 0 || (state.updatedAt || 0) > 0 || Object.keys(state.history).length > 0) {
          await pushToCloud({ showModalStatus });
        } else {
          syncStatus = "synced";
          updateSyncBadge();
          if (showModalStatus) setModalSyncMsg(t("syncOkMsg"), "ok");
        }
      }
    } catch {
      syncStatus = navigator.onLine ? "local" : "offline";
      updateSyncBadge();
      if (showModalStatus) {
        setModalSyncMsg(navigator.onLine ? t("syncErrMsg") : t("syncOfflineMsg"), navigator.onLine ? "err" : "");
      }
    } finally {
      isSyncing = false;
    }
  }

  function setModalSyncMsg(text, kind) {
    if (!els.cloudSyncStatus) return;
    els.cloudSyncStatus.textContent = text;
    els.cloudSyncStatus.className = `sync-status-msg${kind ? " " + kind : ""}`;
  }

  function updateSyncBadge() {
    els.syncBadge.classList.remove("synced", "offline");
    if (!navigator.onLine || syncStatus === "offline") {
      els.syncBadge.classList.add("offline");
      els.syncText.textContent = t("syncOffline");
    } else if (syncStatus === "synced" && !isPendingSync()) {
      els.syncBadge.classList.add("synced");
      els.syncText.textContent = t("syncCloud");
    } else if (isPendingSync()) {
      els.syncText.textContent = t("syncPending");
    } else {
      els.syncText.textContent = t("syncLocal");
    }
  }

  function archiveDayAndRollover(newDateKey) {
    syncTodayIntoHistory();

    state.tasks = state.tasks
      .filter((task) => task.daily || !task.completed)
      .map((task) => (task.daily ? { ...task, completed: false } : task));

    state.currentDate = newDateKey;
    selectedHistoryDate = newDateKey;
    syncTodayIntoHistory();
  }

  function ensureToday() {
    const today = getLocalDateKey();
    if (state.currentDate !== today) {
      archiveDayAndRollover(today);
      saveState();
    }
  }

  function calculateStreak() {
    const today = new Date();
    const todayKey = getLocalDateKey(today);
    const todayStats = getTodayStats();
    let streak = todayStats.percent >= 50 ? 1 : 0;

    const cursor = new Date(today);
    cursor.setDate(cursor.getDate() - 1);

    for (let i = 0; i < 365; i++) {
      const key = getLocalDateKey(cursor);
      if (key === todayKey) continue;
      const entry = state.history[key];
      if (entry && entry.percent >= 50) {
        streak += 1;
        cursor.setDate(cursor.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  }

  function getEarnedRating(entry) {
    if (!entry) return 0;
    return Number(entry.autoRating) || 0;
  }

  function applyThemeAndLang() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.setAttribute("lang", state.lang);
    els.themeIcon.textContent = state.theme === "dark" ? "☀️" : "🌙";
    els.langLabel.textContent = state.lang === "uz" ? "O'Z" : "EN";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(key));
    });

    updateSyncBadge();
  }

  function formatDateDisplay(dateKey) {
    const parts = dateKey.split("-").map(Number);
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    const locale = state.lang === "en" ? "en-US" : "uz-UZ";
    try {
      const formatted = new Intl.DateTimeFormat(locale, {
        weekday: "long",
        day: "numeric",
        month: "long"
      }).format(d);
      return formatted.charAt(0).toUpperCase() + formatted.slice(1);
    } catch {
      return dateKey;
    }
  }

  function renderDateHeader() {
    els.todayDateText.textContent = formatDateDisplay(state.currentDate);
  }

  function renderOverview() {
    const { completed, total, percent, autoRating } = getTodayStats();
    const tier = getRatingTier(autoRating);

    els.progressPercent.textContent = `${percent}%`;
    els.progressFraction.textContent = `${completed} / ${total}`;
    els.progressFill.style.width = `${percent}%`;
    els.progressTrack.setAttribute("aria-valuenow", String(percent));
    els.streakCount.textContent = String(calculateStreak());

    els.heroRatingBadge.className = `rating-pill-lg ${tier.cls}`;
    els.heroRatingBadge.textContent = formatRating(autoRating, { withStar: true });
    els.heroRatingTier.textContent = t(tier.labelKey);

    if (percent === 0) {
      els.motivationText.textContent = t("mot0");
    } else if (percent < 50) {
      els.motivationText.textContent = t("motLow");
    } else if (percent < 100) {
      els.motivationText.textContent = t("motMid");
    } else {
      els.motivationText.textContent = t("motFull");
    }

    renderWeekStrip(percent, autoRating);
  }

  function renderWeekStrip(todayPercent, todayRating) {
    const today = new Date();
    const todayKey = getLocalDateKey(today);
    const dayNames = t("dayNames");
    els.weekStrip.innerHTML = "";

    for (let offset = 6; offset >= 0; offset--) {
      const d = new Date(today);
      d.setDate(today.getDate() - offset);
      const key = getLocalDateKey(d);
      const isToday = key === todayKey;
      const entry = state.history[key];
      const pct = isToday ? todayPercent : (entry?.percent ?? null);
      const rate = isToday ? todayRating : getEarnedRating(entry);

      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = `day-pill${isToday ? " is-today" : ""}`;
      pill.title = `${key}: ${pct !== null ? pct + "%" : "—"}`;
      pill.addEventListener("click", () => {
        selectedHistoryDate = key;
        switchView("history");
      });

      const nameEl = document.createElement("span");
      nameEl.className = "day-pill-name";
      nameEl.textContent = dayNames[d.getDay()];

      const barEl = document.createElement("div");
      barEl.className = "day-pill-bar";
      if (pct !== null && pct >= 50) {
        barEl.classList.add("done");
        barEl.textContent = "✓";
      } else if (pct !== null && pct > 0) {
        barEl.classList.add("partial");
        barEl.textContent = `${pct}%`;
      } else {
        barEl.textContent = "·";
      }

      const rateEl = document.createElement("span");
      const rateTier = getRatingTier(rate);
      rateEl.className = `day-pill-rate ${rateTier.cls}`;
      rateEl.textContent = formatRating(rate);

      pill.appendChild(nameEl);
      pill.appendChild(barEl);
      pill.appendChild(rateEl);
      els.weekStrip.appendChild(pill);
    }
  }

  function renderRoutine() {
    const filtered = state.tasks
      .filter((task) => activeFilter === "all" || task.category === activeFilter)
      .slice()
      .sort((a, b) => parseTimeToMinutes(a.startTime) - parseTimeToMinutes(b.startTime));

    const doneCount = filtered.filter((task) => task.completed).length;
    els.routineCount.textContent = `${doneCount} / ${filtered.length}`;
    els.routineContainer.innerHTML = "";

    if (filtered.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-block";
      empty.textContent = state.tasks.length === 0 ? t("emptyRoutine") : t("emptyFilter");
      els.routineContainer.appendChild(empty);
      return;
    }

    const ul = document.createElement("ul");
    ul.className = "task-list";

    filtered.forEach((task) => {
      const li = document.createElement("li");
      li.className = `task-item${task.completed ? " completed" : ""}`;

      const checkBtn = document.createElement("button");
      checkBtn.type = "button";
      checkBtn.className = "task-check";
      checkBtn.setAttribute("aria-label", task.title);
      checkBtn.innerHTML = task.completed ? "✓" : "";
      checkBtn.addEventListener("click", () => toggleTask(task.id));

      const timeCol = document.createElement("div");
      timeCol.className = "task-time-col";
      timeCol.innerHTML = `
        <span class="task-time-range">${task.startTime}–${task.endTime}</span>
        <span class="task-time-dur">${task.minutes} ${t("minShort")}</span>
      `;

      const content = document.createElement("div");
      content.className = "task-content";

      const titleEl = document.createElement("div");
      titleEl.className = "task-title";
      titleEl.textContent = task.title;
      content.appendChild(titleEl);

      const meta = document.createElement("div");
      meta.className = "task-meta";

      const catBadge = document.createElement("span");
      catBadge.className = `cat-pill ${task.category}`;
      catBadge.textContent = categoryLabel(task.category);
      meta.appendChild(catBadge);

      if (task.daily) {
        const dailyTag = document.createElement("span");
        dailyTag.className = "tag";
        dailyTag.textContent = t("tagDaily");
        meta.appendChild(dailyTag);
      }
      if (task.priority) {
        const prioTag = document.createElement("span");
        prioTag.className = "tag priority";
        prioTag.textContent = `⭐ ${t("tagPriority")}`;
        meta.appendChild(prioTag);
      }
      content.appendChild(meta);

      const actions = document.createElement("div");
      actions.className = "task-actions";

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "mini-btn";
      editBtn.title = t("editBtnTitle");
      editBtn.textContent = "✏️";
      editBtn.addEventListener("click", () => editTask(task.id));

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "mini-btn delete";
      delBtn.title = t("deleteBtnTitle");
      delBtn.textContent = "✕";
      delBtn.addEventListener("click", () => deleteTask(task.id));

      actions.appendChild(editBtn);
      actions.appendChild(delBtn);

      li.appendChild(checkBtn);
      li.appendChild(timeCol);
      li.appendChild(content);
      li.appendChild(actions);
      ul.appendChild(li);
    });

    els.routineContainer.appendChild(ul);
  }

  function renderHeatmap() {
    const now = new Date();
    const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const todayKey = getLocalDateKey(todayMidnight);
    const todayWeekday = (todayMidnight.getDay() + 6) % 7; // Mon=0..Sun=6

    const startDate = new Date(todayMidnight);
    startDate.setDate(todayMidnight.getDate() - todayWeekday - 52 * 7);

    const weekdayShorts = t("weekdayShorts");
    els.heatmapWeekdays.innerHTML = "";
    weekdayShorts.forEach((label) => {
      const span = document.createElement("span");
      span.textContent = label;
      els.heatmapWeekdays.appendChild(span);
    });

    els.heatmapMonths.innerHTML = "";
    els.heatmapGrid.innerHTML = "";

    const monthNames = t("monthNames");
    let lastShownMonth = -1;
    let ratedCount = 0;

    for (let week = 0; week < 53; week++) {
      let monthForCol = null;

      for (let day = 0; day < 7; day++) {
        const cellDate = new Date(startDate);
        cellDate.setDate(startDate.getDate() + week * 7 + day);
        const key = getLocalDateKey(cellDate);
        const isFuture = cellDate.getTime() > todayMidnight.getTime();
        const isToday = key === todayKey;

        if (!isFuture && (day === 0 || cellDate.getDate() === 1)) {
          const m = cellDate.getMonth();
          if (m !== lastShownMonth && monthForCol === null) {
            monthForCol = m;
            lastShownMonth = m;
          }
        }

        const entry = state.history[key];
        const rating = isFuture ? 0 : getEarnedRating(entry);
        if (!isFuture && rating > 0) ratedCount += 1;
        const tier = getRatingTier(rating);

        const cell = document.createElement("button");
        cell.type = "button";
        cell.className = `heatmap-cell ${isFuture ? "tier-none is-future" : tier.cls}${isToday ? " is-today" : ""}${selectedHistoryDate === key && !isFuture ? " is-selected" : ""}`;

        if (isFuture) {
          cell.disabled = true;
          cell.setAttribute("aria-hidden", "true");
        } else {
          const scoreLabel = rating > 0 ? formatRating(rating, { withStar: true }) : "—";
          const taskLabel = entry ? `${entry.completed}/${entry.total}` : "0/0";
          cell.title = `${key}: ${scoreLabel} (${taskLabel})`;
          cell.setAttribute("aria-label", `${key}: ${scoreLabel}`);
          cell.addEventListener("click", () => {
            selectedHistoryDate = key;
            renderHistoryView();
          });
        }

        els.heatmapGrid.appendChild(cell);
      }

      const monthSpan = document.createElement("span");
      monthSpan.className = "heatmap-month-label";
      monthSpan.textContent = monthForCol !== null ? monthNames[monthForCol] : "";
      els.heatmapMonths.appendChild(monthSpan);
    }

    els.heatmapSubtitle.textContent = `${ratedCount} ${t("heatmapRatedSuffix")}`;
    // Scroll to the rightmost (latest) weeks on mobile/narrow viewports
    requestAnimationFrame(() => {
      els.heatmapScroll.scrollLeft = els.heatmapScroll.scrollWidth;
    });
  }

  function renderHistoryView() {
    syncTodayIntoHistory();
    renderHeatmap();
    const dateKeys = Object.keys(state.history).sort().reverse();

    els.histTotalDays.textContent = String(dateKeys.length);

    if (dateKeys.length === 0) {
      els.histAvgRating.innerHTML = `<span class="rating-pill-md tier-none">—</span>`;
      els.histAvgPercent.textContent = "0%";
      els.historyDaysList.innerHTML = `<div class="empty-block">${t("histNoData")}</div>`;
      els.historyDetailCard.innerHTML = `<div class="empty-block">${t("histNoData")}</div>`;
      return;
    }

    const ratedEntries = dateKeys
      .map((key) => getEarnedRating(state.history[key]))
      .filter((val) => val > 0);
    const avgRateNum = ratedEntries.length > 0
      ? Math.round((ratedEntries.reduce((sum, val) => sum + val, 0) / ratedEntries.length) * 10) / 10
      : 0;
    const avgTier = getRatingTier(avgRateNum);
    const avgPct = Math.round(
      dateKeys.reduce((sum, key) => sum + (state.history[key].percent || 0), 0) / dateKeys.length
    );

    els.histAvgRating.innerHTML = `<span class="rating-pill-md ${avgTier.cls}">${formatRating(avgRateNum, { withStar: true })}</span>`;
    els.histAvgPercent.textContent = `${avgPct}%`;

    if (!selectedHistoryDate) {
      selectedHistoryDate = dateKeys[0];
    }

    els.historyDaysList.innerHTML = "";
    dateKeys.forEach((key) => {
      const entry = state.history[key];
      const earnedRating = getEarnedRating(entry);
      const earnedTier = getRatingTier(earnedRating);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `history-day-btn${selectedHistoryDate === key ? " active" : ""}`;
      btn.addEventListener("click", () => {
        selectedHistoryDate = key;
        renderHistoryView();
      });

      const left = document.createElement("div");
      left.innerHTML = `
        <div class="history-day-date">${key}${key === state.currentDate ? " • Bugun" : ""}</div>
        <div class="history-day-sub">${entry.completed}/${entry.total} ${t("histDoneLabel")} (${entry.percent}%)</div>
      `;

      const right = document.createElement("div");
      right.className = "history-day-badges";
      right.innerHTML = `
        <span class="rating-pill-sm ${earnedTier.cls}">${formatRating(earnedRating, { withStar: true })}</span>
      `;

      btn.appendChild(left);
      btn.appendChild(right);
      els.historyDaysList.appendChild(btn);
    });

    renderHistoryDetail(selectedHistoryDate);
  }

  function renderHistoryDetail(dateKey) {
    const entry = state.history[dateKey];
    if (!entry) {
      els.historyDetailCard.innerHTML = `
        <div class="history-detail-head">
          <div>
            <h3 class="history-detail-title">${formatDateDisplay(dateKey)}</h3>
            <div class="history-day-sub">${dateKey}</div>
          </div>
          <span class="rating-pill-md tier-none">—</span>
        </div>
        <div class="empty-block">${t("histDetailNoTasks")}</div>
      `;
      return;
    }

    const tasks = Array.isArray(entry.tasks)
      ? entry.tasks.slice().sort((a, b) => parseTimeToMinutes(a.startTime) - parseTimeToMinutes(b.startTime))
      : [];
    const earnedRating = getEarnedRating(entry);
    const earnedTier = getRatingTier(earnedRating);

    els.historyDetailCard.innerHTML = `
      <div class="history-detail-head">
        <div>
          <h3 class="history-detail-title">${formatDateDisplay(dateKey)}</h3>
          <div class="history-day-sub">${dateKey} · ${t(earnedTier.labelKey)}</div>
        </div>
        <div class="history-meta-pills">
          <span class="rating-pill-md ${earnedTier.cls}">${formatRating(earnedRating, { withStar: true })}</span>
          <span class="streak-badge">${entry.completed}/${entry.total} (${entry.percent}%)</span>
        </div>
      </div>

      <div class="history-section">
        <h4>${t("histDetailTasks")}</h4>
        <div id="historyTasksWrap"></div>
      </div>
    `;

    const tasksWrap = els.historyDetailCard.querySelector("#historyTasksWrap");
    if (tasks.length === 0) {
      tasksWrap.innerHTML = `<div class="empty-block">${t("histDetailNoTasks")}</div>`;
    } else {
      const ul = document.createElement("ul");
      ul.className = "history-task-list";
      tasks.forEach((task) => {
        const li = document.createElement("li");
        li.className = "history-task-row";
        li.innerHTML = `
          <div class="history-task-left">
            <span class="history-task-status ${task.completed ? "done" : "missed"}">${task.completed ? "✓" : "○"}</span>
            <span><strong>${escapeHtml(task.startTime || "")}–${escapeHtml(task.endTime || "")}</strong> · ${escapeHtml(task.title)}</span>
          </div>
          <span class="cat-pill ${task.category}">${categoryLabel(task.category)}</span>
        `;
        ul.appendChild(li);
      });
      tasksWrap.appendChild(ul);
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function switchView(viewName) {
    activeView = viewName;
    els.todayView.hidden = viewName !== "today";
    els.historyView.hidden = viewName !== "history";
    els.navTodayBtn.classList.toggle("active", viewName === "today");
    els.navHistoryBtn.classList.toggle("active", viewName === "history");
    if (viewName === "history") {
      renderHistoryView();
    }
  }

  function renderAll() {
    applyThemeAndLang();
    renderDateHeader();
    renderOverview();
    renderRoutine();
    if (activeView === "history") {
      renderHistoryView();
    }
  }

  // Task Operations
  function toggleTask(id) {
    const task = state.tasks.find((item) => item.id === id);
    if (!task) return;
    task.completed = !task.completed;
    saveState();
    renderOverview();
    renderRoutine();
  }

  function addTask(e) {
    e.preventDefault();
    const title = els.taskTitle.value.trim();
    if (!title) return;

    const startTime = els.taskStartTime.value || "07:00";
    const endTime = els.taskEndTime.value || "08:00";
    const minutes = calcDurationMinutes(startTime, endTime);

    state.tasks.push({
      id: createId(),
      category: els.taskCategory.value,
      title,
      startTime,
      endTime,
      minutes,
      daily: els.taskDaily.checked,
      priority: els.taskPriority.checked,
      completed: false
    });

    els.taskStartTime.value = endTime;
    els.taskEndTime.value = formatMinutesToTime(parseTimeToMinutes(endTime) + 60);
    els.taskTitle.value = "";
    els.taskPriority.checked = false;

    saveState();
    renderOverview();
    renderRoutine();
  }

  function editTask(id) {
    const task = state.tasks.find((item) => item.id === id);
    if (!task) return;

    const nextTitle = window.prompt(t("editTitlePrompt"), task.title);
    if (nextTitle === null) return;
    const trimmedTitle = nextTitle.trim();
    if (!trimmedTitle) return;

    const currentRange = `${task.startTime}-${task.endTime}`;
    const nextRange = window.prompt(t("editTimePrompt"), currentRange);
    if (nextRange !== null) {
      const match = nextRange.trim().match(/^(\d{2}:\d{2})\s*[-–]\s*(\d{2}:\d{2})$/);
      if (match) {
        task.startTime = match[1];
        task.endTime = match[2];
        task.minutes = calcDurationMinutes(task.startTime, task.endTime);
      }
    }

    task.title = trimmedTitle;
    saveState();
    renderRoutine();
  }

  function deleteTask(id) {
    state.tasks = state.tasks.filter((item) => item.id !== id);
    saveState();
    renderOverview();
    renderRoutine();
  }

  // Export & Import
  function csvCell(value) {
    const str = String(value ?? "").replace(/"/g, '""');
    return `"${str}"`;
  }

  function exportCsv() {
    syncTodayIntoHistory();
    const rows = [
      [
        "Sana / Date",
        "Bajarildi / Done",
        "Jami / Total",
        "Foiz / Percent (%)",
        "Reyting (1-10)",
        "Bajarilgan ishlar / Completed Tasks"
      ]
    ];

    const sortedDates = Object.keys(state.history).sort();
    sortedDates.forEach((dateKey) => {
      const entry = state.history[dateKey];
      const doneList = (entry.tasks || [])
        .filter((item) => item.completed)
        .map((item) => `${item.startTime}-${item.endTime} ${item.title}`)
        .join("; ");

      rows.push([
        dateKey,
        entry.completed,
        entry.total,
        entry.percent,
        entry.autoRating || 0,
        doneList
      ]);
    });

    const csvContent = "\uFEFF" + rows.map((row) => row.map(csvCell).join(",")).join("\r\n");
    downloadFile(csvContent, `tartib-hisobot-${state.currentDate}.csv`, "text/csv;charset=utf-8");
  }

  function exportJson() {
    syncTodayIntoHistory();
    const jsonContent = JSON.stringify(state, null, 2);
    downloadFile(jsonContent, `tartib-zaxira-${state.currentDate}.json`, "application/json");
  }

  function downloadFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function importJson(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        state = normalizeState(parsed);
        ensureToday();
        saveState();
        renderAll();
        alert(t("importSuccess"));
        els.dataModal.hidden = true;
      } catch {
        alert(t("importError"));
      }
      e.target.value = "";
    };
    reader.readAsText(file);
  }

  // Event Listeners
  els.navTodayBtn.addEventListener("click", () => switchView("today"));
  els.navHistoryBtn.addEventListener("click", () => switchView("history"));

  els.addTaskForm.addEventListener("submit", addTask);

  els.filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      activeFilter = chip.getAttribute("data-filter");
      els.filterChips.forEach((btn) => btn.classList.toggle("active", btn === chip));
      renderRoutine();
    });
  });

  els.langToggleBtn.addEventListener("click", () => {
    state.lang = state.lang === "uz" ? "en" : "uz";
    saveState();
    renderAll();
  });

  els.themeToggleBtn.addEventListener("click", () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    saveState();
    applyThemeAndLang();
  });

  els.dataModalBtn.addEventListener("click", () => {
    els.syncIdInput.value = getSyncId();
    setModalSyncMsg("", "");
    els.dataModal.hidden = false;
  });

  els.saveSyncIdBtn.addEventListener("click", () => {
    const prevId = getSyncId();
    const nextId = setSyncId(els.syncIdInput.value);
    els.syncIdInput.value = nextId;
    const changed = nextId !== prevId;
    syncWithCloud({ forceTakeRemote: changed, showModalStatus: true });
  });

  els.closeModalBtn.addEventListener("click", () => {
    els.dataModal.hidden = true;
  });

  els.dataModal.addEventListener("click", (e) => {
    if (e.target === els.dataModal) {
      els.dataModal.hidden = true;
    }
  });

  els.exportCsvBtn.addEventListener("click", exportCsv);
  els.exportJsonBtn.addEventListener("click", exportJson);
  els.importJsonInput.addEventListener("change", importJson);

  els.resetDayBtn.addEventListener("click", () => {
    if (!window.confirm(t("confirmResetDay"))) return;
    archiveDayAndRollover(getLocalDateKey());
    saveState();
    renderAll();
    els.dataModal.hidden = true;
  });

  els.resetAllBtn.addEventListener("click", () => {
    if (!window.confirm(t("confirmResetAll"))) return;
    const keepLang = state.lang;
    const keepTheme = state.theme;
    state = createDefaultState();
    state.lang = keepLang;
    state.theme = keepTheme;
    saveState();
    renderAll();
    els.dataModal.hidden = true;
  });

  // Boot
  ensureToday();
  syncTodayIntoHistory();
  renderAll();
  syncWithCloud();

  if ("serviceWorker" in navigator && (window.location.protocol === "http:" || window.location.protocol === "https:")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {
        // Ignore registration errors in unsupported contexts
      });
    });
  }

  window.addEventListener("online", () => {
    syncWithCloud();
  });

  window.addEventListener("offline", () => {
    syncStatus = "offline";
    updateSyncBadge();
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      syncWithCloud();
    }
  });

  setInterval(ensureToday, 60000);
})();
