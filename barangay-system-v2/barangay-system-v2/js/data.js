// ============================================================
// BARANGAY SYSTEM - MOCK DATA STORE
// ============================================================

const BarangayData = {

  // ── USERS ───────────────────────────────────────────────
  users: [
    { id: 1, name: "Rodrigo Dela Cruz", email: "captain@brgy.ph", password: "captain123", role: "captain", purok: "Admin", avatar: "RC", status: "active", verified: true, phone: "09171234567", address: "Purok 1, Brgy. San Jose", joinDate: "2020-01-15" },
    { id: 2, name: "Maria Santos",      email: "secretary@brgy.ph", password: "sec123",     role: "secretary", purok: "Admin", avatar: "MS", status: "active", verified: true, phone: "09181234567", address: "Purok 2, Brgy. San Jose", joinDate: "2020-02-10" },
    { id: 3, name: "Jose Reyes",        email: "staff@brgy.ph",     password: "staff123",    role: "staff",     purok: "Purok 3", avatar: "JR", status: "active", verified: true, phone: "09191234567", address: "Purok 3, Brgy. San Jose", joinDate: "2021-03-05" },
    { id: 4, name: "Ana Gonzales",      email: "resident@brgy.ph",  password: "res123",      role: "resident",  purok: "Purok 1", avatar: "AG", status: "active", verified: true, phone: "09201234567", address: "Purok 1, Brgy. San Jose", joinDate: "2022-06-20" },
    { id: 5, name: "Carlo Mendoza",     email: "sk@brgy.ph",        password: "sk123",       role: "sk",        purok: "Purok 2", avatar: "CM", status: "active", verified: true, phone: "09211234567", address: "Purok 2, Brgy. San Jose", joinDate: "2023-01-08" },
    { id: 6, name: "Liza Fernandez",    email: "liza@brgy.ph",      password: "res456",      role: "resident",  purok: "Purok 2", avatar: "LF", status: "active", verified: true, phone: "09221234567", address: "Purok 2, Brgy. San Jose", joinDate: "2023-04-12" },
    { id: 7, name: "Pedro Bautista",    email: "pedro@brgy.ph",     password: "res789",      role: "resident",  purok: "Purok 3", avatar: "PB", status: "pending", verified: false, phone: "09231234567", address: "Purok 3, Brgy. San Jose", joinDate: "2024-01-30" },
    { id: 8, name: "Rosa Villanueva",   email: "rosa@brgy.ph",      password: "res000",      role: "resident",  purok: "Purok 4", avatar: "RV", status: "active", verified: true, phone: "09241234567", address: "Purok 4, Brgy. San Jose", joinDate: "2023-08-15" },
  ],

  // ── ROLES ───────────────────────────────────────────────
  roles: [
    { id: "captain",   label: "Barangay Captain",   color: "#e74c3c", icon: "👑", permissions: ["all"] },
    { id: "secretary", label: "Barangay Secretary",  color: "#e67e22", icon: "📋", permissions: ["announcements","users","reports"] },
    { id: "staff",     label: "Barangay Staff",      color: "#3498db", icon: "👷", permissions: ["announcements","notifications"] },
    { id: "resident",  label: "Resident",            color: "#2ecc71", icon: "👤", permissions: ["view","respond","feedback"] },
    { id: "sk",        label: "SK Official",         color: "#9b59b6", icon: "🌟", permissions: ["view","respond","feedback","sk_events"] },
  ],

  // ── CATEGORIES ──────────────────────────────────────────
  categories: [
    { id: "emergency",   label: "Emergency",   color: "#e74c3c", icon: "🚨", bg: "#fdeaea" },
    { id: "health",      label: "Health",      color: "#27ae60", icon: "🏥", bg: "#eafaf1" },
    { id: "education",   label: "Education",   color: "#2980b9", icon: "📚", bg: "#eaf4fb" },
    { id: "livelihood",  label: "Livelihood",  color: "#f39c12", icon: "💼", bg: "#fef9e7" },
    { id: "events",      label: "Events",      color: "#8e44ad", icon: "🎉", bg: "#f5eef8" },
    { id: "general",     label: "General",     color: "#7f8c8d", icon: "📢", bg: "#f2f3f4" },
  ],

  // ── ANNOUNCEMENTS ────────────────────────────────────────
  announcements: [
    {
      id: 1, title: "Barangay Clean-Up Drive",
      content: "All residents are invited to join our barangay-wide clean-up drive on June 15, 2025. Please bring your own cleaning materials. Assembly at the barangay hall at 7:00 AM. Merienda will be provided.",
      category: "events", priority: "high", author: 1, authorName: "Rodrigo Dela Cruz",
      targetRoles: ["all"], targetPurok: ["all"],
      status: "published", date: "2025-06-10", scheduledDate: null,
      views: 420, responses: { acknowledged: 310, willAttend: 180, notAvailable: 45, interested: 75 },
      expiresAt: "2025-06-16", archived: false
    },
    {
      id: 2, title: "Free Vaccination Drive – Senior Citizens",
      content: "The Barangay Health Center will be conducting a FREE vaccination drive specifically for Senior Citizens (60 years and above) on June 20, 2025. Please bring your PhilHealth ID or any valid ID. Vaccines available: Flu, Pneumonia, and Hepatitis B boosters.",
      category: "health", priority: "high", author: 2, authorName: "Maria Santos",
      targetRoles: ["senior"], targetPurok: ["all"],
      status: "published", date: "2025-06-08",
      views: 215, responses: { acknowledged: 180, willAttend: 120, notAvailable: 20, interested: 40 },
      expiresAt: "2025-06-21", archived: false
    },
    {
      id: 3, title: "IMPORTANT: Typhoon Alert – Signal No. 1",
      content: "PAGASA has raised Typhoon Warning Signal No. 1 over our area. All residents are advised to secure loose objects, avoid low-lying areas, and prepare emergency kits. The Barangay Hall is open as an evacuation center 24/7.",
      category: "emergency", priority: "critical", author: 1, authorName: "Rodrigo Dela Cruz",
      targetRoles: ["all"], targetPurok: ["all"],
      status: "published", date: "2025-06-05",
      views: 498, responses: { acknowledged: 490, willAttend: 0, notAvailable: 0, interested: 5 },
      expiresAt: "2025-06-07", archived: true
    },
    {
      id: 4, title: "SK Youth Leadership Summit 2025",
      content: "Attention all SK Members and Youth Leaders! The SK Youth Leadership Summit will be held on June 25, 2025 at the Barangay Multi-Purpose Hall. Topics include community organizing, livelihood projects, and youth advocacy.",
      category: "education", priority: "medium", author: 5, authorName: "Carlo Mendoza",
      targetRoles: ["sk","resident"], targetPurok: ["all"],
      status: "published", date: "2025-06-09",
      views: 89, responses: { acknowledged: 60, willAttend: 45, notAvailable: 10, interested: 30 },
      expiresAt: "2025-06-26", archived: false
    },
    {
      id: 5, title: "Livelihood Training – Magsasaka Program",
      content: "Free livelihood training for residents interested in small-scale farming and vegetable gardening. Training will cover basic soil preparation, organic farming, and vegetable production. Registration open until June 18.",
      category: "livelihood", priority: "medium", author: 3, authorName: "Jose Reyes",
      targetRoles: ["resident","sk"], targetPurok: ["Purok 1","Purok 2","Purok 3"],
      status: "published", date: "2025-06-07",
      views: 135, responses: { acknowledged: 90, willAttend: 55, notAvailable: 25, interested: 60 },
      expiresAt: "2025-06-19", archived: false
    },
    {
      id: 6, title: "Internal Meeting – Barangay Officials",
      content: "Mandatory attendance for all barangay officials. Meeting agenda: Q2 Budget Review, upcoming projects, and community programs for Q3. Please prepare your respective committee reports.",
      category: "general", priority: "high", author: 1, authorName: "Rodrigo Dela Cruz",
      targetRoles: ["captain","secretary","staff"], targetPurok: ["all"],
      status: "scheduled", date: "2025-06-12", scheduledDate: "2025-06-14",
      views: 6, responses: { acknowledged: 5, willAttend: 4, notAvailable: 1, interested: 0 },
      expiresAt: "2025-06-15", archived: false
    },
    {
      id: 7, title: "Back-to-School Assistance Program",
      content: "The barangay will be distributing school supplies to qualified families. Registration forms are available at the barangay hall from June 16-20. Priority will be given to solo parents, indigent families, and PWD households.",
      category: "education", priority: "medium", author: 2, authorName: "Maria Santos",
      targetRoles: ["all"], targetPurok: ["all"],
      status: "draft", date: "2025-06-11",
      views: 0, responses: { acknowledged: 0, willAttend: 0, notAvailable: 0, interested: 0 },
      expiresAt: "2025-06-21", archived: false
    },
  ],

  // ── NOTIFICATIONS ────────────────────────────────────────
  notifications: [
    { id: 1, userId: 4, announcementId: 1, title: "New Announcement: Barangay Clean-Up Drive", message: "You have a new announcement from Barangay Captain.", type: "announcement", read: false, priority: "high", date: "2025-06-10 08:00" },
    { id: 2, userId: 4, announcementId: 2, title: "Health Alert: Free Vaccination Drive", message: "A new health alert has been posted for Senior Citizens.", type: "health", read: true, priority: "medium", date: "2025-06-08 09:30" },
    { id: 3, userId: 4, announcementId: 3, title: "🚨 EMERGENCY: Typhoon Alert Signal No. 1", message: "URGENT: Please take necessary precautions immediately.", type: "emergency", read: true, priority: "critical", date: "2025-06-05 06:00" },
    { id: 4, userId: 4, announcementId: 4, title: "SK Youth Leadership Summit 2025", message: "New event announcement posted for youth and SK members.", type: "event", read: false, priority: "medium", date: "2025-06-09 10:00" },
    { id: 5, userId: 4, announcementId: 5, title: "Livelihood Training – Magsasaka Program", message: "Free training available for Purok 1-3 residents.", type: "livelihood", read: false, priority: "medium", date: "2025-06-07 11:00" },
    { id: 6, userId: 4, title: "Account Verified", message: "Your barangay account has been successfully verified!", type: "system", read: true, priority: "low", date: "2022-06-20 14:00" },
  ],

  // ── RESPONSES ────────────────────────────────────────────
  responses: [
    { id: 1, userId: 4, announcementId: 1, response: "willAttend", date: "2025-06-10 09:15", comment: "Excited to join! See you all there." },
    { id: 2, userId: 4, announcementId: 2, response: "interested", date: "2025-06-08 10:00", comment: "" },
    { id: 3, userId: 4, announcementId: 3, response: "acknowledged", date: "2025-06-05 06:05", comment: "Stay safe everyone." },
    { id: 4, userId: 6, announcementId: 1, response: "notAvailable", date: "2025-06-10 10:30", comment: "May pasok po ako." },
    { id: 5, userId: 5, announcementId: 4, response: "willAttend", date: "2025-06-09 11:00", comment: "Looking forward to it!" },
    { id: 6, userId: 8, announcementId: 5, response: "interested", date: "2025-06-07 12:00", comment: "" },
  ],

  // ── FEEDBACK ─────────────────────────────────────────────
  feedback: [
    { id: 1, userId: 4, type: "suggestion", subject: "Add more streetlights in Purok 1", message: "The street near the basketball court is very dark at night. It poses a safety risk for residents walking home late.", status: "pending", date: "2025-06-01", adminReply: null },
    { id: 2, userId: 6, type: "complaint", subject: "Garbage collection is irregular", message: "For the past two weeks, garbage collection has been very inconsistent. Sometimes it comes on Tuesday, sometimes Wednesday. Please fix the schedule.", status: "in_progress", date: "2025-05-28", adminReply: "We have already coordinated with the waste management team. Schedule will be regularized starting June 15." },
    { id: 3, userId: 8, type: "suggestion", subject: "Create a community garden", message: "Vacant lot near Purok 3 can be turned into a community vegetable garden for livelihood purposes.", status: "resolved", date: "2025-05-15", adminReply: "Great idea! The Livelihood Committee has approved this project. Implementation starts July 2025." },
    { id: 4, userId: 4, type: "complaint", subject: "Noise from construction at night", message: "Construction work near Purok 2 continues past 10 PM. This is disturbing residents and children who have school the next day.", status: "pending", date: "2025-06-09", adminReply: null },
  ],

  // ── ACTIVITY LOGS ────────────────────────────────────────
  activityLogs: [
    { id: 1, userId: 1, action: "Published announcement", detail: "Barangay Clean-Up Drive", date: "2025-06-10 08:00" },
    { id: 2, userId: 4, action: "Responded to announcement", detail: "Will Attend – Clean-Up Drive", date: "2025-06-10 09:15" },
    { id: 3, userId: 2, action: "Published announcement", detail: "Free Vaccination Drive", date: "2025-06-08 09:30" },
    { id: 4, userId: 1, action: "Published emergency alert", detail: "Typhoon Alert Signal No. 1", date: "2025-06-05 06:00" },
    { id: 5, userId: 7, action: "Registered account", detail: "Account pending verification", date: "2024-01-30 14:00" },
    { id: 6, userId: 1, action: "Verified user account", detail: "Liza Fernandez verified", date: "2023-04-12 09:00" },
  ],

  // ── ANALYTICS ────────────────────────────────────────────
  analytics: {
    totalResidents: 850,
    activeResidents: 612,
    totalAnnouncements: 47,
    thisMonthAnnouncements: 7,
    totalNotificationsSent: 3820,
    avgReadRate: 84.2,
    avgParticipationRate: 62.5,
    monthlyData: [
      { month: "Jan", announcements: 5, responses: 210, readRate: 78 },
      { month: "Feb", announcements: 4, responses: 185, readRate: 80 },
      { month: "Mar", announcements: 6, responses: 290, readRate: 82 },
      { month: "Apr", announcements: 8, responses: 340, readRate: 85 },
      { month: "May", announcements: 7, responses: 310, readRate: 83 },
      { month: "Jun", announcements: 7, responses: 375, readRate: 84 },
    ],
    categoryDistribution: [
      { category: "Emergency", count: 5, color: "#e74c3c" },
      { category: "Health", count: 12, color: "#27ae60" },
      { category: "Education", count: 8, color: "#2980b9" },
      { category: "Events", count: 10, color: "#8e44ad" },
      { category: "Livelihood", count: 7, color: "#f39c12" },
      { category: "General", count: 5, color: "#7f8c8d" },
    ],
    purokEngagement: [
      { purok: "Purok 1", residents: 180, active: 145, rate: 80.6 },
      { purok: "Purok 2", residents: 210, active: 168, rate: 80.0 },
      { purok: "Purok 3", residents: 195, active: 150, rate: 76.9 },
      { purok: "Purok 4", residents: 265, active: 149, rate: 56.2 },
    ]
  }
};

// ── SESSION / AUTH STATE ────────────────────────────────────
const AppState = {
  currentUser: null,
  
  login(email, password) {
    const user = BarangayData.users.find(u => u.email === email && u.password === password);
    if (user) {
      this.currentUser = user;
      localStorage.setItem("brgy_session", JSON.stringify(user));
      return { success: true, user };
    }
    return { success: false, error: "Invalid email or password." };
  },

  logout() {
    this.currentUser = null;
    localStorage.removeItem("brgy_session");
    window.location.href = "index.html";
  },

  loadSession() {
    const s = localStorage.getItem("brgy_session");
    if (s) { this.currentUser = JSON.parse(s); return true; }
    return false;
  },

  requireAuth(redirectTo = "index.html") {
    if (!this.loadSession()) { window.location.href = redirectTo; return false; }
    return true;
  },

  hasPermission(perm) {
    if (!this.currentUser) return false;
    const role = BarangayData.roles.find(r => r.id === this.currentUser.role);
    return role && (role.permissions.includes("all") || role.permissions.includes(perm));
  },

  isAdmin() {
    return ["captain","secretary","staff"].includes(this.currentUser?.role);
  },

  getUserNotifications() {
    return BarangayData.notifications.filter(n => n.userId === this.currentUser?.id);
  },

  getUnreadCount() {
    return this.getUserNotifications().filter(n => !n.read).length;
  },

  getUserResponses() {
    return BarangayData.responses.filter(r => r.userId === this.currentUser?.id);
  },

  getAnnouncementResponse(announcementId) {
    return BarangayData.responses.find(r => r.userId === this.currentUser?.id && r.announcementId === announcementId);
  },

  submitResponse(announcementId, responseType, comment = "") {
    const existing = BarangayData.responses.findIndex(r => r.userId === this.currentUser.id && r.announcementId === announcementId);
    const entry = { id: Date.now(), userId: this.currentUser.id, announcementId, response: responseType, date: new Date().toLocaleString(), comment };
    if (existing >= 0) BarangayData.responses[existing] = entry;
    else BarangayData.responses.push(entry);

    const ann = BarangayData.announcements.find(a => a.id === announcementId);
    if (ann) {
      ["acknowledged","willAttend","notAvailable","interested"].forEach(k => {
        ann.responses[k] = BarangayData.responses.filter(r => r.announcementId === announcementId && r.response === k).length;
      });
    }
    return entry;
  },

  registerUser(data) {
    const exists = BarangayData.users.find(u => u.email === data.email);
    if (exists) return { success: false, error: "Email already registered." };
    const newUser = {
      id: Date.now(), name: data.name, email: data.email, password: data.password,
      role: "resident", purok: data.purok, avatar: data.name.split(" ").map(n=>n[0]).join("").substring(0,2).toUpperCase(),
      status: "pending", verified: false, phone: data.phone, address: data.address, joinDate: new Date().toISOString().split("T")[0]
    };
    BarangayData.users.push(newUser);
    return { success: true, user: newUser };
  }
};

// Utility helpers
const Utils = {
  formatDate(d) { return new Date(d).toLocaleDateString("en-PH", { year:"numeric", month:"long", day:"numeric" }); },
  formatDateTime(d) { return new Date(d).toLocaleString("en-PH"); },
  timeAgo(d) {
    const diff = (Date.now() - new Date(d)) / 1000;
    if (diff < 60) return "just now";
    if (diff < 3600) return `${Math.floor(diff/60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff/3600)}h ago`;
    return `${Math.floor(diff/86400)}d ago`;
  },
  getCategoryMeta(id) { return BarangayData.categories.find(c => c.id === id) || { label:"General", color:"#7f8c8d", icon:"📢", bg:"#f2f3f4" }; },
  getPriorityClass(p) { return { critical:"priority-critical", high:"priority-high", medium:"priority-medium", low:"priority-low" }[p] || "priority-low"; },
  getRoleMeta(id) { return BarangayData.roles.find(r => r.id === id) || { label: id, color:"#999", icon:"👤" }; },
  totalResponses(ann) { return Object.values(ann.responses).reduce((a,b) => a+b, 0); },
};
