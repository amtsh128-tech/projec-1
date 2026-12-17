"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type Lang = "en" | "fa";
export type ThemeMode = "light" | "dark";

const dictionaries = {
  en: {
    // Brand / common
    "brand.tagline": "Work smarter, flow better",
    "common.createTask": "Create New Task",
    "common.save": "Save Changes",
    "common.cancel": "Cancel",
    "common.search": "Search",
    "common.viewAll": "View All",
    "common.seeAll": "See all",
    "common.new": "New",
    "common.edit": "Edit",
    "common.delete": "Delete",
    "common.close": "Close",
    "common.loading": "Loading",
    "common.moreActions": "More actions",
    "common.filters": "Filters",
    "common.all": "All",
    "common.today": "Today",
    "common.yesterday": "Yesterday",
    "common.back": "Back",
    "common.continue": "Continue",
    "common.optional": "optional",
    "common.minAgo": "min ago",
    "common.hourAgo": "hour ago",
    "common.hoursAgo": "hours ago",
    "common.dayAgo": "day ago",
    "common.justNow": "Just now",

    // Navigation
    "nav.dashboard": "Dashboard",
    "nav.myTasks": "My Tasks",
    "nav.calendar": "Calendar",
    "nav.kanban": "Kanban Board",
    "nav.analytics": "Analytics",
    "nav.reports": "Reports",
    "nav.notes": "Notes",
    "nav.notifications": "Notifications",
    "nav.settings": "Settings",
    "nav.profile": "Profile",
    "nav.signOut": "Sign out",
    "nav.collapse": "Collapse sidebar",
    "nav.expand": "Expand sidebar",
    "nav.menu": "Menu",
    "nav.overview": "Overview",
    "nav.manage": "Manage",
    "nav.general": "General",
    "nav.workspace": "Workspace",
    "nav.personal": "Personal",
    "nav.designTeam": "Design Team",
    "nav.product": "Product",

    // Topbar
    "topbar.searchPlaceholder": "Search tasks, projects, notes…",
    "topbar.breadcrumbHome": "Workspace",
    "topbar.notifications": "Notifications",
    "topbar.markAllRead": "Mark all as read",
    "topbar.language": "Language",
    "topbar.theme": "Theme",
    "topbar.lightMode": "Light mode",
    "topbar.darkMode": "Dark mode",
    "topbar.viewProfile": "View profile",
    "topbar.accountSettings": "Account settings",
    "topbar.unreadCount": "unread notifications",

    // Dashboard
    "dashboard.greeting.morning": "Good morning",
    "dashboard.greeting.afternoon": "Good afternoon",
    "dashboard.greeting.evening": "Good evening",
    "dashboard.summary": "You're on fire this week — 24 tasks completed and a 92% on-time rate. Keep the momentum going!",
    "dashboard.summaryShort": "24 tasks done · 92% on-time rate",
    "dashboard.weeklyReport": "Weekly performance looks great",
    "dashboard.todayFocus": "Today's focus",

    // Stats
    "stats.totalTasks": "Total Tasks",
    "stats.completedTasks": "Completed Tasks",
    "stats.inProgress": "In Progress",
    "stats.overdueTasks": "Overdue Tasks",
    "stats.vsLastWeek": "vs last week",
    "stats.vsLastMonth": "vs last month",
    "stats.ofTotal": "of total tasks",

    // Charts
    "charts.weeklyActivity": "Weekly Activity",
    "charts.weeklyActivitySub": "Tasks created and completed over the last 7 days",
    "charts.completed": "Completed",
    "charts.created": "Created",
    "charts.taskStatus": "Task Status",
    "charts.taskStatusSub": "Distribution across all projects",
    "charts.statusTodo": "To Do",
    "charts.statusInProgress": "In Progress",
    "charts.statusReview": "Review",
    "charts.statusCompleted": "Completed",
    "charts.tasksLabel": "tasks",

    // Tasks table
    "tasks.upcomingTasks": "Upcoming Tasks",
    "tasks.upcomingSub": "Stay on top of deadlines",
    "tasks.title": "Task",
    "tasks.project": "Project",
    "tasks.dueDate": "Due Date",
    "tasks.priority": "Priority",
    "tasks.status": "Status",
    "tasks.assignee": "Assignee",
    "tasks.actions": "Actions",
    "tasks.newTask": "New Task",
    "tasks.taskTitle": "Task title",
    "tasks.taskTitlePlaceholder": "e.g. Revamp onboarding flow",
    "tasks.projectPlaceholder": "Select project",
    "tasks.description": "Description",
    "tasks.descriptionPlaceholder": "Add a short description…",
    "tasks.dueDatePlaceholder": "Pick a due date",
    "tasks.create": "Create Task",
    "tasks.createSuccess": "Task created successfully",
    "tasks.completeSuccess": "Nice! Task marked as completed",
    "tasks.empty": "No tasks match your filters",
    "tasks.overdue": "Overdue",
    "tasks.dueSoon": "Due soon",

    // Priorities & statuses
    "priority.urgent": "Urgent",
    "priority.high": "High",
    "priority.medium": "Medium",
    "priority.low": "Low",
    "status.todo": "To Do",
    "status.inProgress": "In Progress",
    "status.review": "Review",
    "status.completed": "Completed",
    "status.blocked": "Blocked",

    // Activity
    "activity.title": "Recent Activity",
    "activity.sub": "What your team has been up to",
    "activity.commentedOn": "commented on",
    "activity.completedTask": "completed task",
    "activity.createdTask": "created task",
    "activity.uploadedFile": "uploaded a file to",
    "activity.movedTask": "moved task to Review in",
    "activity.joinedProject": "joined project",
    "activity.invitedTo": "invited you to",

    // Tasks page
    "tasksPage.title": "My Tasks",
    "tasksPage.subtitle": "Everything assigned to you, beautifully organized",
    "tasksPage.searchPlaceholder": "Search tasks…",
    "tasksPage.filterAll": "All tasks",
    "tasksPage.filterToday": "Due today",
    "tasksPage.filterWeek": "This week",
    "tasksPage.filterOverdue": "Overdue",
    "tasksPage.filterCompleted": "Completed",
    "tasksPage.showing": "Showing",
    "tasksPage.tasks": "tasks",
    "tasksPage.progress": "Progress",
    "tasksPage.sortBy": "Sort by",
    "tasksPage.sortDue": "Due date",
    "tasksPage.sortPriority": "Priority",
    "tasksPage.sortName": "Name",

    // Calendar
    "calendar.title": "Calendar",
    "calendar.subtitle": "Plan your weeks with clarity",
    "calendar.prevMonth": "Previous month",
    "calendar.nextMonth": "Next month",
    "calendar.today": "Today",
    "calendar.agenda": "Upcoming schedule",
    "calendar.noEvents": "No events scheduled",
    "calendar.eventCount": "events",

    // Kanban
    "kanban.title": "Kanban Board",
    "kanban.subtitle": "Drag tasks across stages as work progresses",
    "kanban.addColumn": "Add column",
    "kanban.addCard": "Add task",
    "kanban.cardCount": "cards",
    "kanban.dragHint": "Drag cards between columns to update status",
    "kanban.moved": "Task moved to",

    // Analytics
    "analytics.title": "Analytics",
    "analytics.subtitle": "Insights that help your team move faster",
    "analytics.productivityScore": "Productivity Score",
    "analytics.focusHours": "Focus Hours",
    "analytics.avgCompletion": "Avg. Completion",
    "analytics.onTimeRate": "On-time Rate",
    "analytics.performanceTrend": "Performance Trend",
    "analytics.performanceSub": "Weekly throughput across the last 6 months",
    "analytics.projectDistribution": "Project Distribution",
    "analytics.projectSub": "Where your team's effort goes",
    "analytics.teamPerformance": "Team Performance",
    "analytics.teamSub": "Completion rate by member",
    "analytics.completedPerMonth": "Completed",
    "analytics.createdPerMonth": "Created",
    "analytics.hours": "hrs",
    "analytics.thisQuarter": "this quarter",

    // Reports
    "reports.title": "Reports",
    "reports.subtitle": "Beautiful summaries of everything that matters",
    "reports.generate": "Generate Report",
    "reports.export": "Export PDF",
    "reports.exported": "Report exported successfully",
    "reports.weeklySummary": "Weekly Summary",
    "reports.monthlySummary": "Monthly Summary",
    "reports.quarterlyReview": "Quarterly Review",
    "reports.teamWorkload": "Team Workload",
    "reports.lastUpdated": "Last updated",
    "reports.completionRate": "Completion rate",
    "reports.openTasks": "Open tasks",
    "reports.avgResolution": "Avg. resolution",
    "reports.days": "days",
    "reports.viewReport": "View report",
    "reports.download": "Download",

    // Notifications page
    "notifications.title": "Notifications",
    "notifications.subtitle": "Stay in the loop without the noise",
    "notifications.markAllRead": "Mark all as read",
    "notifications.all": "All",
    "notifications.unread": "Unread",
    "notifications.mentions": "Mentions",
    "notifications.system": "System",
    "notifications.empty": "You're all caught up!",
    "notifications.emptySub": "New notifications will appear here",
    "notifications.markedRead": "All notifications marked as read",
    "notifications.read": "Read",
    "notifications.unreadBadge": "Unread",

    // Notes
    "notes.title": "Notes",
    "notes.subtitle": "Capture ideas before they slip away",
    "notes.newNote": "New Note",
    "notes.pinned": "Pinned",
    "notes.others": "All notes",
    "notes.updated": "Updated",
    "notes.empty": "No notes yet — create your first one",
    "notes.noteTitle": "Note title",
    "notes.noteContent": "Write your note…",
    "notes.noteCreated": "Note created",
    "notes.searchPlaceholder": "Search notes…",
    "notes.wordCount": "words",

    // Profile
    "profile.title": "Profile",
    "profile.subtitle": "Your public presence across the workspace",
    "profile.editProfile": "Edit Profile",
    "profile.saved": "Profile updated successfully",
    "profile.about": "About",
    "profile.bio":
      "Product designer & front-end engineer crafting calm, delightful interfaces. Coffee-fueled, detail-obsessed, and always chasing that perfect flow state.",
    "profile.contact": "Contact",
    "profile.email": "Email",
    "profile.phone": "Phone",
    "profile.location": "Location",
    "profile.role": "Role",
    "profile.roleValue": "Senior Product Designer",
    "profile.stats": "Performance",
    "profile.tasksCompleted": "Tasks completed",
    "profile.projectsActive": "Active projects",
    "profile.hoursFocused": "Focus hours",
    "profile.avgRating": "Avg. rating",
    "profile.skills": "Top skills",
    "profile.recentProjects": "Recent projects",
    "profile.memberSince": "Member since",

    // Settings
    "settings.title": "Settings",
    "settings.subtitle": "Fine-tune TaskFlow to work your way",
    "settings.appearance": "Appearance",
    "settings.appearanceSub": "Theme, typography and visual comfort",
    "settings.account": "Account",
    "settings.accountSub": "Your personal information",
    "settings.notificationsSettings": "Notifications",
    "settings.notificationsSub": "Choose what reaches you",
    "settings.languageSettings": "Language & Region",
    "settings.languageSub": "Interface language and formatting",
    "settings.security": "Security",
    "settings.securitySub": "Password and authentication",
    "settings.themeLabel": "Theme",
    "settings.themeLight": "Light",
    "settings.themeDark": "Dark",
    "settings.themeSystem": "System",
    "settings.accentColor": "Accent color",
    "settings.fullName": "Full name",
    "settings.emailAddress": "Email address",
    "settings.company": "Company",
    "settings.saveChanges": "Save changes",
    "settings.saved": "Settings saved successfully",
    "settings.pushNotifications": "Push notifications",
    "settings.pushSub": "Get notified on this device",
    "settings.emailNotifications": "Email notifications",
    "settings.emailSub": "Receive a daily digest in your inbox",
    "settings.weeklyDigest": "Weekly digest",
    "settings.weeklySub": "A summary of your week every Monday",
    "settings.soundEffects": "Sound effects",
    "settings.soundSub": "Play subtle sounds on interactions",
    "settings.interfaceLanguage": "Interface language",
    "settings.dateFormats": "Date & number formats follow your language",
    "settings.changePassword": "Change password",
    "settings.twoFactor": "Two-factor authentication",
    "settings.twoFactorSub": "Add an extra layer of security",
    "settings.activeSessions": "Active sessions",
    "settings.logoutAll": "Sign out of all sessions",

    // Auth
    "auth.loginTitle": "Welcome back",
    "auth.loginSubtitle": "Sign in to continue your flow",
    "auth.registerTitle": "Create your account",
    "auth.registerSubtitle": "Start your productivity journey today",
    "auth.forgotTitle": "Forgot password?",
    "auth.forgotSubtitle": "No worries — we'll send you reset instructions",
    "auth.email": "Email address",
    "auth.emailPlaceholder": "you@company.com",
    "auth.password": "Password",
    "auth.passwordPlaceholder": "••••••••",
    "auth.fullName": "Full name",
    "auth.fullNamePlaceholder": "Alex Morgan",
    "auth.confirmPassword": "Confirm password",
    "auth.remember": "Remember me",
    "auth.forgot": "Forgot password?",
    "auth.signIn": "Sign In",
    "auth.signUp": "Sign Up",
    "auth.createAccount": "Create Account",
    "auth.sendReset": "Send Reset Link",
    "auth.backToLogin": "Back to sign in",
    "auth.noAccount": "Don't have an account?",
    "auth.haveAccount": "Already have an account?",
    "auth.orContinue": "or continue with",
    "auth.google": "Google",
    "auth.github": "GitHub",
    "auth.agree": "I agree to the",
    "auth.terms": "Terms of Service",
    "auth.and": "and",
    "auth.privacy": "Privacy Policy",
    "auth.resetSent": "Reset link sent — check your inbox",
    "auth.loginSuccess": "Welcome back to TaskFlow",
    "auth.registerSuccess": "Account created — welcome to TaskFlow",
    "auth.invalidEmail": "Please enter a valid email address",
    "auth.passwordShort": "Password must be at least 8 characters",
    "auth.passwordMismatch": "Passwords don't match",
    "auth.nameRequired": "Please enter your name",
    "auth.showPassword": "Show password",
    "auth.hidePassword": "Hide password",

    // Toast
    "toast.taskCreated": "Task created successfully",
    "toast.copied": "Link copied to clipboard",
    "toast.languageChanged": "Language changed",
    "toast.themeChanged": "Theme updated",

    // Time / date helpers
    "date.day": "day",
    "date.week": "week",
    "date.month": "month",
  },
  fa: {
    // Brand / common
    "brand.tagline": "هوشمندانه‌تر کار کن، روان‌تر پیش برو",
    "common.createTask": "ایجاد وظیفه جدید",
    "common.save": "ذخیره تغییرات",
    "common.cancel": "انصراف",
    "common.search": "جستجو",
    "common.viewAll": "مشاهده همه",
    "common.seeAll": "مشاهده همه",
    "common.new": "جدید",
    "common.edit": "ویرایش",
    "common.delete": "حذف",
    "common.close": "بستن",
    "common.loading": "در حال بارگذاری",
    "common.moreActions": "عملیات بیشتر",
    "common.filters": "فیلترها",
    "common.all": "همه",
    "common.today": "امروز",
    "common.yesterday": "دیروز",
    "common.back": "بازگشت",
    "common.continue": "ادامه",
    "common.optional": "اختیاری",
    "common.minAgo": "دقیقه پیش",
    "common.hourAgo": "ساعت پیش",
    "common.hoursAgo": "ساعت پیش",
    "common.dayAgo": "روز پیش",
    "common.justNow": "همین حالا",

    // Navigation
    "nav.dashboard": "داشبورد",
    "nav.myTasks": "وظایف من",
    "nav.calendar": "تقویم",
    "nav.kanban": "تخته کانبان",
    "nav.analytics": "تحلیل‌ها",
    "nav.reports": "گزارش‌ها",
    "nav.notes": "یادداشت‌ها",
    "nav.notifications": "اعلان‌ها",
    "nav.settings": "تنظیمات",
    "nav.profile": "پروفایل",
    "nav.signOut": "خروج از حساب",
    "nav.collapse": "جمع کردن نوار کناری",
    "nav.expand": "باز کردن نوار کناری",
    "nav.menu": "منو",
    "nav.overview": "نمای کلی",
    "nav.manage": "مدیریت",
    "nav.general": "عمومی",
    "nav.workspace": "فضای کاری",
    "nav.personal": "شخصی",
    "nav.designTeam": "تیم طراحی",
    "nav.product": "محصول",

    // Topbar
    "topbar.searchPlaceholder": "جستجوی وظایف، پروژه‌ها، یادداشت‌ها…",
    "topbar.breadcrumbHome": "فضای کاری",
    "topbar.notifications": "اعلان‌ها",
    "topbar.markAllRead": "علامت‌گذاری همه به عنوان خوانده‌شده",
    "topbar.language": "زبان",
    "topbar.theme": "پوسته",
    "topbar.lightMode": "حالت روشن",
    "topbar.darkMode": "حالت تاریک",
    "topbar.viewProfile": "مشاهده پروفایل",
    "topbar.accountSettings": "تنظیمات حساب",
    "topbar.unreadCount": "اعلان خوانده‌نشده",

    // Dashboard
    "dashboard.greeting.morning": "صبح بخیر",
    "dashboard.greeting.afternoon": "عصر بخیر",
    "dashboard.greeting.evening": "شب بخیر",
    "dashboard.summary": "این هفته عالی بودی — ۲۴ وظیفه تکمیل شد و ۹۲٪ به‌موقع بودن. همین روند را ادامه بده!",
    "dashboard.summaryShort": "۲۴ وظیفه انجام‌شده · ۹۲٪ به‌موقع",
    "dashboard.weeklyReport": "عملکرد هفته عالی به نظر می‌رسد",
    "dashboard.todayFocus": "تمرکز امروز",

    // Stats
    "stats.totalTasks": "کل وظایف",
    "stats.completedTasks": "وظایف تکمیل‌شده",
    "stats.inProgress": "در حال انجام",
    "stats.overdueTasks": "وظایف معوق",
    "stats.vsLastWeek": "نسبت به هفته گذشته",
    "stats.vsLastMonth": "نسبت به ماه گذشته",
    "stats.ofTotal": "از کل وظایف",

    // Charts
    "charts.weeklyActivity": "فعالیت هفتگی",
    "charts.weeklyActivitySub": "وظایف ایجادشده و تکمیل‌شده در ۷ روز گذشته",
    "charts.completed": "تکمیل‌شده",
    "charts.created": "ایجادشده",
    "charts.taskStatus": "وضعیت وظایف",
    "charts.taskStatusSub": "توزیع در همه پروژه‌ها",
    "charts.statusTodo": "برای انجام",
    "charts.statusInProgress": "در حال انجام",
    "charts.statusReview": "بازبینی",
    "charts.statusCompleted": "تکمیل‌شده",
    "charts.tasksLabel": "وظیفه",

    // Tasks table
    "tasks.upcomingTasks": "وظایف پیش رو",
    "tasks.upcomingSub": "سررسیدها را زیر نظر داشته باشید",
    "tasks.title": "وظیفه",
    "tasks.project": "پروژه",
    "tasks.dueDate": "تاریخ سررسید",
    "tasks.priority": "اولویت",
    "tasks.status": "وضعیت",
    "tasks.assignee": "مسئول",
    "tasks.actions": "عملیات",
    "tasks.newTask": "وظیفه جدید",
    "tasks.taskTitle": "عنوان وظیفه",
    "tasks.taskTitlePlaceholder": "مثلاً بازطراحی فرآیند ورود کاربران",
    "tasks.projectPlaceholder": "انتخاب پروژه",
    "tasks.description": "توضیحات",
    "tasks.descriptionPlaceholder": "توضیح کوتاهی اضافه کنید…",
    "tasks.dueDatePlaceholder": "انتخاب تاریخ سررسید",
    "tasks.create": "ایجاد وظیفه",
    "tasks.createSuccess": "وظیفه با موفقیت ایجاد شد",
    "tasks.completeSuccess": "آفرین! وظیفه تکمیل شد",
    "tasks.empty": "هیچ وظیفه‌ای با فیلترهای شما مطابقت ندارد",
    "tasks.overdue": "معوق",
    "tasks.dueSoon": "نزدیک به سررسید",

    // Priorities & statuses
    "priority.urgent": "فوری",
    "priority.high": "زیاد",
    "priority.medium": "متوسط",
    "priority.low": "کم",
    "status.todo": "برای انجام",
    "status.inProgress": "در حال انجام",
    "status.review": "بازبینی",
    "status.completed": "تکمیل‌شده",
    "status.blocked": "متوقف",

    // Activity
    "activity.title": "فعالیت‌های اخیر",
    "activity.sub": "تیم شما مشغول چه کارهایی بوده است",
    "activity.commentedOn": "نظر داد درباره",
    "activity.completedTask": "تکمیل کرد",
    "activity.createdTask": "ایجاد کرد",
    "activity.uploadedFile": "فایلی بارگذاری کرد در",
    "activity.movedTask": "وظیفه را به بازبینی منتقل کرد در",
    "activity.joinedProject": "به پروژه پیوست",
    "activity.invitedTo": "شما را دعوت کرد به",

    // Tasks page
    "tasksPage.title": "وظایف من",
    "tasksPage.subtitle": "همه وظایف محول‌شده به شما، به‌صورت منظم",
    "tasksPage.searchPlaceholder": "جستجوی وظایف…",
    "tasksPage.filterAll": "همه وظایف",
    "tasksPage.filterToday": "سررسید امروز",
    "tasksPage.filterWeek": "این هفته",
    "tasksPage.filterOverdue": "معوق",
    "tasksPage.filterCompleted": "تکمیل‌شده",
    "tasksPage.showing": "نمایش",
    "tasksPage.tasks": "وظیفه",
    "tasksPage.progress": "پیشرفت",
    "tasksPage.sortBy": "مرتب‌سازی",
    "tasksPage.sortDue": "تاریخ سررسید",
    "tasksPage.sortPriority": "اولویت",
    "tasksPage.sortName": "نام",

    // Calendar
    "calendar.title": "تقویم",
    "calendar.subtitle": "هفته‌های خود را با شفافیت برنامه‌ریزی کنید",
    "calendar.prevMonth": "ماه قبل",
    "calendar.nextMonth": "ماه بعد",
    "calendar.today": "امروز",
    "calendar.agenda": "برنامه پیش رو",
    "calendar.noEvents": "رویدادی برنامه‌ریزی نشده است",
    "calendar.eventCount": "رویداد",

    // Kanban
    "kanban.title": "تخته کانبان",
    "kanban.subtitle": "با پیشرفت کار، کارت‌ها را بین مراحل جابه‌جا کنید",
    "kanban.addColumn": "افزودن ستون",
    "kanban.addCard": "افزودن وظیفه",
    "kanban.cardCount": "کارت",
    "kanban.dragHint": "برای تغییر وضعیت، کارت‌ها را بین ستون‌ها بکشید",
    "kanban.moved": "وظیفه منتقل شد به",

    // Analytics
    "analytics.title": "تحلیل‌ها",
    "analytics.subtitle": "بینش‌هایی که به تیم شما کمک می‌کند سریع‌تر پیش برود",
    "analytics.productivityScore": "امتیاز بهره‌وری",
    "analytics.focusHours": "ساعت تمرکز",
    "analytics.avgCompletion": "میانگین تکمیل",
    "analytics.onTimeRate": "نرخ به‌موقع",
    "analytics.performanceTrend": "روند عملکرد",
    "analytics.performanceSub": "بازدهی هفتگی در ۶ ماه گذشته",
    "analytics.projectDistribution": "توزیع پروژه‌ها",
    "analytics.projectSub": "تلاش تیم شما کجا صرف می‌شود",
    "analytics.teamPerformance": "عملکرد تیم",
    "analytics.teamSub": "نرخ تکمیل به تفکیک اعضا",
    "analytics.completedPerMonth": "تکمیل‌شده",
    "analytics.createdPerMonth": "ایجادشده",
    "analytics.hours": "ساعت",
    "analytics.thisQuarter": "این فصل",

    // Reports
    "reports.title": "گزارش‌ها",
    "reports.subtitle": "خلاصه‌های زیبا از همه آنچه اهمیت دارد",
    "reports.generate": "ایجاد گزارش",
    "reports.export": "خروجی PDF",
    "reports.exported": "گزارش با موفقیت خروجی گرفته شد",
    "reports.weeklySummary": "خلاصه هفتگی",
    "reports.monthlySummary": "خلاصه ماهانه",
    "reports.quarterlyReview": "بازبینی فصلی",
    "reports.teamWorkload": "حجم کاری تیم",
    "reports.lastUpdated": "آخرین به‌روزرسانی",
    "reports.completionRate": "نرخ تکمیل",
    "reports.openTasks": "وظایف باز",
    "reports.avgResolution": "میانگین حل",
    "reports.days": "روز",
    "reports.viewReport": "مشاهده گزارش",
    "reports.download": "دانلود",

    // Notifications page
    "notifications.title": "اعلان‌ها",
    "notifications.subtitle": "بی‌خبر نمانید، بدون شلوغی اضافه",
    "notifications.markAllRead": "علامت‌گذاری همه به عنوان خوانده‌شده",
    "notifications.all": "همه",
    "notifications.unread": "خوانده‌نشده",
    "notifications.mentions": "اشاره‌ها",
    "notifications.system": "سیستم",
    "notifications.empty": "همه چیز را دیده‌اید!",
    "notifications.emptySub": "اعلان‌های جدید اینجا نمایش داده می‌شوند",
    "notifications.markedRead": "همه اعلان‌ها خوانده‌شده علامت‌گذاری شدند",
    "notifications.read": "خوانده‌شده",
    "notifications.unreadBadge": "جدید",

    // Notes
    "notes.title": "یادداشت‌ها",
    "notes.subtitle": "ایده‌ها را قبل از فراموشی ثبت کنید",
    "notes.newNote": "یادداشت جدید",
    "notes.pinned": "سنجاق‌شده",
    "notes.others": "همه یادداشت‌ها",
    "notes.updated": "به‌روزرسانی",
    "notes.empty": "هنوز یادداشتی ندارید — اولی را بسازید",
    "notes.noteTitle": "عنوان یادداشت",
    "notes.noteContent": "یادداشت خود را بنویسید…",
    "notes.noteCreated": "یادداشت ایجاد شد",
    "notes.searchPlaceholder": "جستجوی یادداشت‌ها…",
    "notes.wordCount": "کلمه",

    // Profile
    "profile.title": "پروفایل",
    "profile.subtitle": "حضور عمومی شما در فضای کاری",
    "profile.editProfile": "ویرایش پروفایل",
    "profile.saved": "پروفایل با موفقیت به‌روزرسانی شد",
    "profile.about": "درباره من",
    "profile.bio":
      "طراح محصول و مهندس فرانت‌اند؛ عاشق ساختن رابط‌های آرام و دلپذیر. با قهوه، وسواس به جزئیات و همیشه در جستجوی حالت عمیق تمرکز.",
    "profile.contact": "اطلاعات تماس",
    "profile.email": "ایمیل",
    "profile.phone": "تلفن",
    "profile.location": "موقعیت",
    "profile.role": "سمت",
    "profile.roleValue": "طراح ارشد محصول",
    "profile.stats": "عملکرد",
    "profile.tasksCompleted": "وظایف تکمیل‌شده",
    "profile.projectsActive": "پروژه‌های فعال",
    "profile.hoursFocused": "ساعت تمرکز",
    "profile.avgRating": "میانگین امتیاز",
    "profile.skills": "مهارت‌های برتر",
    "profile.recentProjects": "پروژه‌های اخیر",
    "profile.memberSince": "عضو از",

    // Settings
    "settings.title": "تنظیمات",
    "settings.subtitle": "تاسک‌فلو را مطابق میل خودتان تنظیم کنید",
    "settings.appearance": "ظاهر",
    "settings.appearanceSub": "پوسته، تایپوگرافی و راحتی بصری",
    "settings.account": "حساب کاربری",
    "settings.accountSub": "اطلاعات شخصی شما",
    "settings.notificationsSettings": "اعلان‌ها",
    "settings.notificationsSub": "انتخاب کنید چه چیزی به شما برسد",
    "settings.languageSettings": "زبان و منطقه",
    "settings.languageSub": "زبان رابط و قالب‌بندی",
    "settings.security": "امنیت",
    "settings.securitySub": "رمز عبور و احراز هویت",
    "settings.themeLabel": "پوسته",
    "settings.themeLight": "روشن",
    "settings.themeDark": "تاریک",
    "settings.themeSystem": "سیستم",
    "settings.accentColor": "رنگ تاکیدی",
    "settings.fullName": "نام کامل",
    "settings.emailAddress": "آدرس ایمیل",
    "settings.company": "شرکت",
    "settings.saveChanges": "ذخیره تغییرات",
    "settings.saved": "تنظیمات با موفقیت ذخیره شد",
    "settings.pushNotifications": "اعلان‌های Push",
    "settings.pushSub": "روی این دستگاه مطلع شوید",
    "settings.emailNotifications": "اعلان‌های ایمیلی",
    "settings.emailSub": "خلاصه روزانه در صندوق ورودی خود دریافت کنید",
    "settings.weeklyDigest": "خلاصه هفتگی",
    "settings.weeklySub": "هر دوشنبه خلاصه‌ای از هفته شما",
    "settings.soundEffects": "جلوه‌های صوتی",
    "settings.soundSub": "پخش صداهای ظریف هنگام تعامل",
    "settings.interfaceLanguage": "زبان رابط کاربری",
    "settings.dateFormats": "قالب تاریخ و اعداد از زبان شما پیروی می‌کند",
    "settings.changePassword": "تغییر رمز عبور",
    "settings.twoFactor": "احراز هویت دو مرحله‌ای",
    "settings.twoFactorSub": "لایه امنیتی بیشتری اضافه کنید",
    "settings.activeSessions": "نشست‌های فعال",
    "settings.logoutAll": "خروج از همه نشست‌ها",

    // Auth
    "auth.loginTitle": "خوش برگشتید",
    "auth.loginSubtitle": "برای ادامه جریان کاری خود وارد شوید",
    "auth.registerTitle": "حساب خود را بسازید",
    "auth.registerSubtitle": "همین امروز سفر بهره‌وری خود را آغاز کنید",
    "auth.forgotTitle": "رمز عبور را فراموش کرده‌اید؟",
    "auth.forgotSubtitle": "نگران نباشید — لینک بازنشانی را برایتان می‌فرستیم",
    "auth.email": "آدرس ایمیل",
    "auth.emailPlaceholder": "you@company.com",
    "auth.password": "رمز عبور",
    "auth.passwordPlaceholder": "••••••••",
    "auth.fullName": "نام کامل",
    "auth.fullNamePlaceholder": "الکس مورگان",
    "auth.confirmPassword": "تکرار رمز عبور",
    "auth.remember": "مرا به خاطر بسپار",
    "auth.forgot": "رمز عبور را فراموش کرده‌اید؟",
    "auth.signIn": "ورود",
    "auth.signUp": "ثبت‌نام",
    "auth.createAccount": "ایجاد حساب",
    "auth.sendReset": "ارسال لینک بازنشانی",
    "auth.backToLogin": "بازگشت به صفحه ورود",
    "auth.noAccount": "حساب کاربری ندارید؟",
    "auth.haveAccount": "قبلاً ثبت‌نام کرده‌اید؟",
    "auth.orContinue": "یا ادامه با",
    "auth.google": "گوگل",
    "auth.github": "گیت‌هاب",
    "auth.agree": "موافقم با",
    "auth.terms": "شرایط خدمات",
    "auth.and": "و",
    "auth.privacy": "سیاست حریم خصوصی",
    "auth.resetSent": "لینک بازنشانی ارسال شد — صندوق ورودی خود را بررسی کنید",
    "auth.loginSuccess": "خوش برگشتید به تاسک‌فلو",
    "auth.registerSuccess": "حساب ایجاد شد — به تاسک‌فلو خوش آمدید",
    "auth.invalidEmail": "لطفاً یک آدرس ایمیل معتبر وارد کنید",
    "auth.passwordShort": "رمز عبور باید حداقل ۸ کاراکتر باشد",
    "auth.passwordMismatch": "رمزهای عبور مطابقت ندارند",
    "auth.nameRequired": "لطفاً نام خود را وارد کنید",
    "auth.showPassword": "نمایش رمز عبور",
    "auth.hidePassword": "پنهان کردن رمز عبور",

    // Toast
    "toast.taskCreated": "وظیفه با موفقیت ایجاد شد",
    "toast.copied": "لینک در کلیپ‌بورد کپی شد",
    "toast.languageChanged": "زبان تغییر کرد",
    "toast.themeChanged": "پوسته به‌روزرسانی شد",

    // Time / date helpers
    "date.day": "روز",
    "date.week": "هفته",
    "date.month": "ماه",
  },
} as const;

export type TranslationKey = keyof (typeof dictionaries)["en"];

type PreferencesValue = {
  lang: Lang;
  theme: ThemeMode;
  dir: "ltr" | "rtl";
  setLang: (lang: Lang) => void;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  t: (key: TranslationKey | string) => string;
  formatNumber: (value: number) => string;
  formatDate: (date: Date, options?: Intl.DateTimeFormatOptions) => string;
  formatShortDate: (date: Date) => string;
  formatTime: (date: Date) => string;
  locale: string;
};

const PreferencesContext = createContext<PreferencesValue | null>(null);

const STORAGE_KEY = "taskflow-preferences";

function readStoredPreferences(): { lang: Lang; theme: ThemeMode } {
  if (typeof window === "undefined") return { lang: "en", theme: "light" };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        lang: parsed.lang === "fa" ? "fa" : "en",
        theme: parsed.theme === "dark" ? "dark" : "light",
      };
    }
  } catch {
    /* ignore */
  }
  return { lang: "en", theme: "light" };
}

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<{ lang: Lang; theme: ThemeMode }>({
    lang: "en",
    theme: "light",
  });
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from localStorage (theme is also applied by the inline script)
  useEffect(() => {
    setState(readStoredPreferences());
    setHydrated(true);
  }, []);

  // Apply theme + direction to the document
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", state.theme === "dark");
    root.dir = state.lang === "fa" ? "rtl" : "ltr";
    root.lang = state.lang;
    if (hydrated) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }, [state, hydrated]);

  const setLang = useCallback((lang: Lang) => {
    setState((prev) => ({ ...prev, lang }));
  }, []);

  const setTheme = useCallback((theme: ThemeMode) => {
    setState((prev) => ({ ...prev, theme }));
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({ ...prev, theme: prev.theme === "dark" ? "light" : "dark" }));
  }, []);

  const t = useCallback(
    (key: TranslationKey | string) => {
      const dict = dictionaries[state.lang] as Record<string, string>;
      return dict[key] ?? (dictionaries.en as Record<string, string>)[key] ?? key;
    },
    [state.lang]
  );

  const locale = state.lang === "fa" ? "fa-IR" : "en-US";

  const formatNumber = useCallback(
    (value: number) => new Intl.NumberFormat(locale).format(value),
    [locale]
  );

  const formatDate = useCallback(
    (date: Date, options?: Intl.DateTimeFormatOptions) =>
      new Intl.DateTimeFormat(locale, options ?? { dateStyle: "full" }).format(date),
    [locale]
  );

  const formatShortDate = useCallback(
    (date: Date) =>
      new Intl.DateTimeFormat(locale, { month: "short", day: "numeric" }).format(date),
    [locale]
  );

  const formatTime = useCallback(
    (date: Date) =>
      new Intl.DateTimeFormat(locale, { hour: "numeric", minute: "2-digit" }).format(date),
    [locale]
  );

  const value = useMemo<PreferencesValue>(
    () => ({
      lang: state.lang,
      theme: state.theme,
      dir: state.lang === "fa" ? "rtl" : "ltr",
      setLang,
      setTheme,
      toggleTheme,
      t,
      formatNumber,
      formatDate,
      formatShortDate,
      formatTime,
      locale,
    }),
    [state.lang, state.theme, setLang, setTheme, toggleTheme, t, formatNumber, formatDate, formatShortDate, formatTime, locale]
  );

  return (
    <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const ctx = useContext(PreferencesContext);
  if (!ctx) throw new Error("usePreferences must be used within PreferencesProvider");
  return ctx;
}
