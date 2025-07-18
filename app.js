// Sample data from the provided JSON
const SAMPLE_DATA = {
  demoCredentials: {
    email: "demo@example.com",
    password: "demo123"
  },
  demoUser: {
    name: "Alex Johnson",
    email: "demo@example.com",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    level: 8,
    xp: 3240,
    streak: 15,
    completedCourses: 12,
    totalCourses: 50,
    interests: ["Programming", "AI", "Design"],
    learningStyle: "Visual",
    preferredFormat: "Video"
  },
  courses: [
    {
      id: 1,
      title: "JavaScript Essentials",
      category: "Programming",
      format: "Video",
      difficulty: "Beginner",
      duration: "4 hours",
      rating: 4.8,
      students: 12450,
      description: "Master the fundamentals of JavaScript programming with hands-on exercises and real-world projects.",
      instructor: "Sarah Chen",
      tags: ["JavaScript", "Programming", "Web Development"],
      progress: 75,
      image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=300&h=200&fit=crop"
    },
    {
      id: 2,
      title: "Modern UI/UX Design",
      category: "Design",
      format: "Interactive",
      difficulty: "Intermediate",
      duration: "6 hours",
      rating: 4.9,
      students: 8900,
      description: "Learn contemporary design principles and create stunning user interfaces that users love.",
      instructor: "Mike Rodriguez",
      tags: ["Design", "UI", "UX", "Figma"],
      progress: 40,
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=300&h=200&fit=crop"
    },
    {
      id: 3,
      title: "Machine Learning Fundamentals",
      category: "AI",
      format: "Interactive",
      difficulty: "Intermediate",
      duration: "8 hours",
      rating: 4.7,
      students: 15600,
      description: "Understand machine learning algorithms and build your first AI models with Python.",
      instructor: "Dr. Emily Watson",
      tags: ["AI", "Machine Learning", "Python", "Data Science"],
      progress: 20,
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=300&h=200&fit=crop"
    },
    {
      id: 4,
      title: "Digital Marketing Mastery",
      category: "Business",
      format: "Video",
      difficulty: "Beginner",
      duration: "5 hours",
      rating: 4.6,
      students: 9800,
      description: "Build effective digital marketing campaigns and grow your online presence.",
      instructor: "James Park",
      tags: ["Marketing", "Business", "Social Media", "SEO"],
      progress: 0,
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=200&fit=crop"
    },
    {
      id: 5,
      title: "React Development",
      category: "Programming",
      format: "Interactive",
      difficulty: "Advanced",
      duration: "7 hours",
      rating: 4.8,
      students: 11200,
      description: "Build modern web applications with React hooks, context, and best practices.",
      instructor: "Lisa Zhang",
      tags: ["React", "JavaScript", "Frontend", "Web Development"],
      progress: 85,
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=300&h=200&fit=crop"
    },
    {
      id: 6,
      title: "Brand Identity Design",
      category: "Design",
      format: "Video",
      difficulty: "Intermediate",
      duration: "4 hours",
      rating: 4.5,
      students: 7300,
      description: "Create compelling brand identities that resonate with your target audience.",
      instructor: "Tom Wilson",
      tags: ["Branding", "Design", "Logo", "Identity"],
      progress: 0,
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=300&h=200&fit=crop"
    },
    {
      id: 7,
      title: "Data Science with Python",
      category: "AI",
      format: "Interactive",
      difficulty: "Advanced",
      duration: "10 hours",
      rating: 4.9,
      students: 13500,
      description: "Analyze data and extract insights using Python, pandas, and machine learning.",
      instructor: "Dr. Robert Kim",
      tags: ["Python", "Data Science", "Analytics", "Machine Learning"],
      progress: 60,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=200&fit=crop"
    },
    {
      id: 8,
      title: "Startup Business Strategy",
      category: "Business",
      format: "Video",
      difficulty: "Intermediate",
      duration: "6 hours",
      rating: 4.7,
      students: 8700,
      description: "Learn how to build and scale a successful startup from idea to market.",
      instructor: "Maria Gonzalez",
      tags: ["Business", "Startup", "Strategy", "Entrepreneurship"],
      progress: 30,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop"
    }
  ],
  achievements: [
    {
      id: 1,
      name: "First Steps",
      description: "Complete your first course",
      icon: "🎯",
      unlocked: true,
      progress: 100,
      requirement: "Complete 1 course"
    },
    {
      id: 2,
      name: "Streak Master",
      description: "Maintain a 7-day learning streak",
      icon: "🔥",
      unlocked: true,
      progress: 100,
      requirement: "7-day streak"
    },
    {
      id: 3,
      name: "Knowledge Seeker",
      description: "Complete 10 courses",
      icon: "📚",
      unlocked: true,
      progress: 100,
      requirement: "Complete 10 courses"
    },
    {
      id: 4,
      name: "Perfect Score",
      description: "Get 100% on a quiz",
      icon: "⭐",
      unlocked: true,
      progress: 100,
      requirement: "Perfect quiz score"
    },
    {
      id: 5,
      name: "Speed Learner",
      description: "Complete 5 courses in one week",
      icon: "⚡",
      unlocked: false,
      progress: 60,
      requirement: "5 courses in 1 week"
    },
    {
      id: 6,
      name: "Expert Level",
      description: "Reach level 10",
      icon: "👑",
      unlocked: false,
      progress: 80,
      requirement: "Reach level 10"
    }
  ],
  recentActivities: [
    {
      id: 1,
      type: "course_completed",
      title: "Completed 'JavaScript Essentials'",
      time: "2 hours ago",
      icon: "✅"
    },
    {
      id: 2,
      type: "achievement_unlocked",
      title: "Unlocked 'Streak Master' achievement",
      time: "1 day ago",
      icon: "🏆"
    },
    {
      id: 3,
      type: "course_started",
      title: "Started 'React Development'",
      time: "3 days ago",
      icon: "🚀"
    },
    {
      id: 4,
      type: "quiz_completed",
      title: "Scored 95% on UI/UX quiz",
      time: "5 days ago",
      icon: "📝"
    }
  ]
};

// Application state
let currentUser = null;
let currentView = 'dashboard';
let filteredContent = [...SAMPLE_DATA.courses];
let bookmarkedContent = [];
let inProgressContent = [];
let completedContent = [];

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
  setupEventListeners();
  setupTheme();
});

function initializeApp() {
  // Check if user is logged in
  const savedUser = localStorage.getItem('currentUser');
  if (savedUser) {
    currentUser = JSON.parse(savedUser);
    showDashboard();
  } else {
    showLogin();
  }
  
  // Load user data
  loadUserData();
}

function setupEventListeners() {
  // Authentication
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  const preferencesForm = document.getElementById('preferences-form');
  const loginBtn = document.getElementById('login-btn');
  const registerBtn = document.getElementById('register-btn');
  const logoutBtn = document.getElementById('logout-btn');
  const showRegisterLink = document.getElementById('show-register');
  const showLoginLink = document.getElementById('show-login');
  const themeToggle = document.getElementById('theme-toggle');
  
  if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
  }
  if (registerForm) {
    registerForm.addEventListener('submit', handleRegister);
  }
  if (preferencesForm) {
    preferencesForm.addEventListener('submit', handlePreferences);
  }
  if (loginBtn) {
    loginBtn.addEventListener('click', showLogin);
  }
  if (registerBtn) {
    registerBtn.addEventListener('click', showRegister);
  }
  if (logoutBtn) {
    logoutBtn.addEventListener('click', handleLogout);
  }
  if (showRegisterLink) {
    showRegisterLink.addEventListener('click', (e) => {
      e.preventDefault();
      showRegister();
    });
  }
  if (showLoginLink) {
    showLoginLink.addEventListener('click', (e) => {
      e.preventDefault();
      showLogin();
    });
  }
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }
  
  // Navigation
  const sidebarLinks = document.querySelectorAll('.sidebar__link');
  sidebarLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const view = e.target.dataset.view;
      if (view) {
        switchView(view);
      }
    });
  });
  
  // Search and filters
  const searchInput = document.getElementById('search-input');
  const categoryFilter = document.getElementById('category-filter');
  const typeFilter = document.getElementById('type-filter');
  
  if (searchInput) {
    searchInput.addEventListener('input', filterContent);
  }
  if (categoryFilter) {
    categoryFilter.addEventListener('change', filterContent);
  }
  if (typeFilter) {
    typeFilter.addEventListener('change', filterContent);
  }
  
  // Modal
  const closeModal = document.getElementById('close-modal');
  const contentModal = document.getElementById('content-modal');
  const startLearning = document.getElementById('start-learning');
  const bookmarkBtn = document.getElementById('bookmark-btn');
  
  if (closeModal) {
    closeModal.addEventListener('click', closeContentModal);
  }
  if (contentModal) {
    contentModal.addEventListener('click', (e) => {
      if (e.target === contentModal) {
        closeContentModal();
      }
    });
  }
  if (startLearning) {
    startLearning.addEventListener('click', startLearningSession);
  }
  if (bookmarkBtn) {
    bookmarkBtn.addEventListener('click', toggleBookmark);
  }
  
  // Profile
  const profileForm = document.getElementById('profile-form');
  const editPreferences = document.getElementById('edit-preferences');
  
  if (profileForm) {
    profileForm.addEventListener('submit', updateProfile);
  }
  if (editPreferences) {
    editPreferences.addEventListener('click', showOnboarding);
  }
}

function setupTheme() {
  const savedTheme = localStorage.getItem('theme');
  const themeToggle = document.getElementById('theme-toggle');
  
  if (savedTheme) {
    document.documentElement.setAttribute('data-color-scheme', savedTheme);
    if (themeToggle) {
      themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
    }
  }
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-color-scheme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  const themeToggle = document.getElementById('theme-toggle');
  
  document.documentElement.setAttribute('data-color-scheme', newTheme);
  localStorage.setItem('theme', newTheme);
  
  if (themeToggle) {
    themeToggle.textContent = newTheme === 'dark' ? '☀️' : '🌙';
  }
}

function showLogin() {
  hideAllScreens();
  const loginScreen = document.getElementById('login-screen');
  if (loginScreen) {
    loginScreen.style.display = 'flex';
  }
}

function showRegister() {
  hideAllScreens();
  const registerScreen = document.getElementById('register-screen');
  if (registerScreen) {
    registerScreen.style.display = 'flex';
  }
}

function showOnboarding() {
  hideAllScreens();
  const onboardingScreen = document.getElementById('onboarding-screen');
  if (onboardingScreen) {
    onboardingScreen.style.display = 'flex';
  }
}

function showDashboard() {
  hideAllScreens();
  const dashboardScreen = document.getElementById('dashboard-screen');
  if (dashboardScreen) {
    dashboardScreen.style.display = 'block';
  }
  updateNavigation();
  updateUserStats();
  renderRecommendedContent();
  renderAchievements();
  renderRecentActivities();
}

function hideAllScreens() {
  const screens = [
    'login-screen',
    'register-screen', 
    'onboarding-screen',
    'dashboard-screen'
  ];
  
  screens.forEach(screenId => {
    const screen = document.getElementById(screenId);
    if (screen) {
      screen.style.display = 'none';
    }
  });
}

function updateNavigation() {
  const navAuth = document.getElementById('nav-auth');
  const navUser = document.getElementById('nav-user');
  const userName = document.getElementById('user-name');
  const dashboardUserName = document.getElementById('dashboard-user-name');
  
  if (currentUser) {
    if (navAuth) navAuth.style.display = 'none';
    if (navUser) navUser.style.display = 'flex';
    if (userName) userName.textContent = currentUser.name;
    if (dashboardUserName) dashboardUserName.textContent = currentUser.name.split(' ')[0];
  } else {
    if (navAuth) navAuth.style.display = 'flex';
    if (navUser) navUser.style.display = 'none';
  }
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;
  
  console.log('Login attempt:', email, password);
  
  // Check against demo credentials
  if (email === SAMPLE_DATA.demoCredentials.email && password === SAMPLE_DATA.demoCredentials.password) {
    currentUser = SAMPLE_DATA.demoUser;
    currentUser.stats = {
      totalXP: SAMPLE_DATA.demoUser.xp,
      streak: SAMPLE_DATA.demoUser.streak,
      level: SAMPLE_DATA.demoUser.level,
      completedContent: SAMPLE_DATA.demoUser.completedCourses
    };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    console.log('Login successful, switching to dashboard');
    showDashboard();
  } else {
    alert('Invalid credentials. Use demo@example.com / demo123');
  }
}

function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById('register-name').value;
  const email = document.getElementById('register-email').value;
  const password = document.getElementById('register-password').value;
  
  // Create new user
  const newUser = {
    id: Date.now(),
    email,
    name,
    preferences: {},
    stats: {
      totalXP: 0,
      streak: 0,
      level: 1,
      completedContent: 0
    }
  };
  
  currentUser = newUser;
  localStorage.setItem('currentUser', JSON.stringify(newUser));
  showOnboarding();
}

function handlePreferences(e) {
  e.preventDefault();
  
  const interests = Array.from(e.target.querySelectorAll('input[type="checkbox"]:checked'))
    .map(cb => cb.value);
  
  const contentFormats = Array.from(e.target.querySelectorAll('input[type="checkbox"]:checked'))
    .filter(cb => ['videos', 'articles', 'interactive'].includes(cb.value))
    .map(cb => cb.value);
  
  const learningStyle = document.getElementById('learning-style');
  const sessionTime = document.getElementById('session-time');
  
  const preferences = {
    interests,
    contentFormats,
    learningStyle: learningStyle ? learningStyle.value : 'visual',
    sessionTime: sessionTime ? sessionTime.value : '30min'
  };
  
  currentUser.preferences = preferences;
  localStorage.setItem('currentUser', JSON.stringify(currentUser));
  showDashboard();
}

function handleLogout() {
  currentUser = null;
  localStorage.removeItem('currentUser');
  showLogin();
}

function switchView(viewName) {
  currentView = viewName;
  
  // Update sidebar active state
  const sidebarLinks = document.querySelectorAll('.sidebar__link');
  sidebarLinks.forEach(link => {
    link.classList.remove('sidebar__link--active');
    if (link.dataset.view === viewName) {
      link.classList.add('sidebar__link--active');
    }
  });
  
  // Hide all views
  const views = document.querySelectorAll('.view');
  views.forEach(view => view.classList.remove('active'));
  
  // Show current view
  const targetView = document.getElementById(`${viewName}-view`);
  if (targetView) {
    targetView.classList.add('active');
  }
  
  // Load view-specific content
  switch(viewName) {
    case 'library':
      renderLibraryContent();
      break;
    case 'learning':
      renderLearningContent();
      break;
    case 'analytics':
      renderAnalytics();
      break;
    case 'profile':
      renderProfile();
      break;
  }
}

function updateUserStats() {
  if (!currentUser) return;
  
  const stats = currentUser.stats;
  const userXP = document.getElementById('user-xp');
  const userStreak = document.getElementById('user-streak');
  const userLevel = document.getElementById('user-level');
  const completedContentCount = document.getElementById('completed-content');
  
  if (userXP) userXP.textContent = stats.totalXP.toLocaleString();
  if (userStreak) userStreak.textContent = stats.streak;
  if (userLevel) userLevel.textContent = stats.level;
  if (completedContentCount) completedContentCount.textContent = stats.completedContent;
}

function renderRecommendedContent() {
  const recommendedContent = document.getElementById('recommended-content');
  if (!recommendedContent) return;
  
  // Get user's interests or show popular content
  const userInterests = currentUser?.interests || [];
  let recommended = SAMPLE_DATA.courses.filter(course => {
    return userInterests.some(interest => 
      course.category.toLowerCase().includes(interest.toLowerCase()) ||
      course.tags.some(tag => tag.toLowerCase().includes(interest.toLowerCase()))
    );
  });
  
  // If no matches, show courses with highest ratings
  if (recommended.length === 0) {
    recommended = SAMPLE_DATA.courses.sort((a, b) => b.rating - a.rating).slice(0, 3);
  } else {
    recommended = recommended.slice(0, 3);
  }
  
  recommendedContent.innerHTML = recommended.map(course => createContentCard(course)).join('');
  
  // Add click listeners
  recommendedContent.querySelectorAll('.content-card').forEach(card => {
    card.addEventListener('click', () => {
      const contentId = parseInt(card.dataset.id);
      openContentModal(contentId);
    });
  });
}

function renderLibraryContent() {
  const libraryContent = document.getElementById('library-content');
  if (!libraryContent) return;
  
  libraryContent.innerHTML = filteredContent.map(course => createContentCard(course)).join('');
  
  // Add click listeners
  libraryContent.querySelectorAll('.content-card').forEach(card => {
    card.addEventListener('click', () => {
      const contentId = parseInt(card.dataset.id);
      openContentModal(contentId);
    });
  });
}

function renderLearningContent() {
  const inProgressContentEl = document.getElementById('in-progress-content');
  const bookmarkedContentEl = document.getElementById('bookmarked-content');
  
  // Show courses with progress > 0 and < 100
  const coursesInProgress = SAMPLE_DATA.courses.filter(course => course.progress > 0 && course.progress < 100);
  
  // Render in-progress content
  if (inProgressContentEl) {
    inProgressContentEl.innerHTML = coursesInProgress.length > 0 
      ? coursesInProgress.map(course => createContentCard(course)).join('')
      : '<p>No courses in progress. Start learning something new!</p>';
  }
  
  // Render bookmarked content
  if (bookmarkedContentEl) {
    bookmarkedContentEl.innerHTML = bookmarkedContent.length > 0
      ? bookmarkedContent.map(course => createContentCard(course)).join('')
      : '<p>No bookmarked courses. Bookmark courses to save them for later!</p>';
  }
  
  // Add click listeners
  const learningView = document.getElementById('learning-view');
  if (learningView) {
    learningView.querySelectorAll('.content-card').forEach(card => {
      card.addEventListener('click', () => {
        const contentId = parseInt(card.dataset.id);
        openContentModal(contentId);
      });
    });
  }
}

function renderAchievements() {
  const userAchievements = document.getElementById('user-achievements');
  if (!userAchievements) return;
  
  userAchievements.innerHTML = SAMPLE_DATA.achievements.map(achievement => {
    const earnedClass = achievement.unlocked ? 'achievement-card--earned' : '';
    
    return `
      <div class="achievement-card ${earnedClass}">
        <div class="achievement-card__icon">${achievement.icon}</div>
        <div class="achievement-card__content">
          <h3>${achievement.name}</h3>
          <p class="achievement-card__description">${achievement.description}</p>
          <div class="achievement-progress">
            <div class="progress-bar" style="margin-top: 8px;">
              <div class="progress-fill" style="width: ${achievement.progress}%"></div>
            </div>
            <small style="color: inherit; opacity: 0.8;">${achievement.progress}% Complete</small>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function renderRecentActivities() {
  const recentActivitiesEl = document.getElementById('recent-activities');
  if (!recentActivitiesEl) return;
  
  const activitiesHtml = SAMPLE_DATA.recentActivities.map(activity => `
    <div class="activity-item">
      <div class="activity-icon">${activity.icon}</div>
      <div class="activity-content">
        <p class="activity-title">${activity.title}</p>
        <span class="activity-time">${activity.time}</span>
      </div>
    </div>
  `).join('');
  
  recentActivitiesEl.innerHTML = activitiesHtml;
}

function renderAnalytics() {
  const timeChart = document.getElementById('time-chart');
  const categoryChart = document.getElementById('category-chart');
  
  if (timeChart) {
    timeChart.style.display = 'flex';
    timeChart.style.alignItems = 'center';
    timeChart.style.justifyContent = 'center';
    timeChart.innerHTML = `
      <div style="text-align: center; color: var(--color-text-secondary);">
        <div style="font-size: 2rem; margin-bottom: 10px;">📊</div>
        <div>Weekly Learning: 12.5 hours</div>
        <div style="font-size: 0.9rem; margin-top: 5px;">+2.3 hours from last week</div>
      </div>
    `;
  }
  
  if (categoryChart) {
    categoryChart.style.display = 'flex';
    categoryChart.style.alignItems = 'center';
    categoryChart.style.justifyContent = 'center';
    categoryChart.innerHTML = `
      <div style="text-align: center; color: var(--color-text-secondary);">
        <div style="font-size: 2rem; margin-bottom: 10px;">📈</div>
        <div>Programming: 45%</div>
        <div>Design: 25%</div>
        <div>AI: 20%</div>
        <div>Business: 10%</div>
      </div>
    `;
  }
}

function renderProfile() {
  if (!currentUser) return;
  
  const profileName = document.getElementById('profile-name');
  const profileEmail = document.getElementById('profile-email');
  const preferencesDisplay = document.getElementById('preferences-display');
  
  if (profileName) profileName.value = currentUser.name;
  if (profileEmail) profileEmail.value = currentUser.email;
  
  // Render preferences
  if (preferencesDisplay) {
    const preferences = currentUser.preferences || {};
    const preferencesHtml = `
      <div class="preference-item">
        <span class="preference-label">Learning Interests</span>
        <span class="preference-value">${currentUser.interests?.join(', ') || 'Not set'}</span>
      </div>
      <div class="preference-item">
        <span class="preference-label">Learning Style</span>
        <span class="preference-value">${currentUser.learningStyle || 'Visual'}</span>
      </div>
      <div class="preference-item">
        <span class="preference-label">Preferred Format</span>
        <span class="preference-value">${currentUser.preferredFormat || 'Video'}</span>
      </div>
      <div class="preference-item">
        <span class="preference-label">Session Time</span>
        <span class="preference-value">${preferences.sessionTime || '30min'}</span>
      </div>
    `;
    
    preferencesDisplay.innerHTML = preferencesHtml;
  }
}

function createContentCard(course) {
  const isBookmarked = bookmarkedContent.some(c => c.id === course.id);
  const progressBar = course.progress > 0 ? `
    <div class="course-progress">
      <div class="progress-bar" style="margin-top: 8px;">
        <div class="progress-fill" style="width: ${course.progress}%"></div>
      </div>
      <small style="color: var(--color-text-secondary);">${course.progress}% Complete</small>
    </div>
  ` : '';
  
  return `
    <div class="content-card" data-id="${course.id}">
      <div class="content-card__image" style="background-image: url('${course.image}')"></div>
      <div class="content-card__body">
        <h3 class="content-card__title">${course.title}</h3>
        <p class="content-card__description">${course.description}</p>
        <div class="content-card__meta">
          <span class="content-type">${course.format}</span>
          <span class="content-duration">${course.duration}</span>
          <span class="content-difficulty">${course.difficulty}</span>
        </div>
        <div class="content-rating">
          ⭐ ${course.rating} (${course.students.toLocaleString()} students)
          ${isBookmarked ? '<span style="margin-left: 8px;">🔖</span>' : ''}
        </div>
        ${progressBar}
      </div>
    </div>
  `;
}

function filterContent() {
  const searchInput = document.getElementById('search-input');
  const categoryFilter = document.getElementById('category-filter');
  const typeFilter = document.getElementById('type-filter');
  
  const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
  const categoryFilterValue = categoryFilter ? categoryFilter.value : 'all';
  const typeFilterValue = typeFilter ? typeFilter.value : 'all';
  
  filteredContent = SAMPLE_DATA.courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm) ||
                         course.description.toLowerCase().includes(searchTerm) ||
                         course.tags.some(tag => tag.toLowerCase().includes(searchTerm));
    
    const matchesCategory = categoryFilterValue === 'all' || 
                           course.category.toLowerCase() === categoryFilterValue.toLowerCase();
    const matchesType = typeFilterValue === 'all' || 
                       course.format.toLowerCase() === typeFilterValue.toLowerCase();
    
    return matchesSearch && matchesCategory && matchesType;
  });
  
  renderLibraryContent();
}

function openContentModal(contentId) {
  const course = SAMPLE_DATA.courses.find(c => c.id === contentId);
  if (!course) return;
  
  const modalTitle = document.getElementById('modal-title');
  const modalType = document.getElementById('modal-type');
  const modalDuration = document.getElementById('modal-duration');
  const modalDifficulty = document.getElementById('modal-difficulty');
  const modalDescription = document.getElementById('modal-description');
  const bookmarkBtn = document.getElementById('bookmark-btn');
  const startLearning = document.getElementById('start-learning');
  const progressFill = document.getElementById('progress-fill');
  const progressText = document.getElementById('progress-text');
  const contentModal = document.getElementById('content-modal');
  
  if (modalTitle) modalTitle.textContent = course.title;
  if (modalType) modalType.textContent = course.format;
  if (modalDuration) modalDuration.textContent = course.duration;
  if (modalDifficulty) modalDifficulty.textContent = course.difficulty;
  if (modalDescription) modalDescription.textContent = course.description;
  
  // Update bookmark button
  const isBookmarked = bookmarkedContent.some(c => c.id === contentId);
  if (bookmarkBtn) {
    bookmarkBtn.textContent = isBookmarked ? 'Remove Bookmark' : 'Bookmark';
    bookmarkBtn.dataset.contentId = contentId;
  }
  if (startLearning) {
    startLearning.dataset.contentId = contentId;
    startLearning.textContent = course.progress > 0 ? 'Continue Learning' : 'Start Learning';
  }
  
  // Update progress
  if (progressFill) progressFill.style.width = `${course.progress}%`;
  if (progressText) progressText.textContent = `${course.progress}% Complete`;
  
  if (contentModal) {
    contentModal.classList.add('active');
  }
}

function closeContentModal() {
  const contentModal = document.getElementById('content-modal');
  if (contentModal) {
    contentModal.classList.remove('active');
  }
}

function startLearningSession() {
  const startLearning = document.getElementById('start-learning');
  if (!startLearning) return;
  
  const contentId = parseInt(startLearning.dataset.contentId);
  const course = SAMPLE_DATA.courses.find(c => c.id === contentId);
  
  if (course) {
    // Simulate learning progress
    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');
    
    let progress = course.progress;
    const interval = setInterval(() => {
      progress += Math.random() * 15;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        
        // Update user stats
        if (currentUser) {
          currentUser.stats.totalXP += 100;
          currentUser.stats.completedContent++;
          localStorage.setItem('currentUser', JSON.stringify(currentUser));
          updateUserStats();
        }
        
        // Update course progress
        course.progress = progress;
        
        alert('Congratulations! You completed this course!');
      }
      
      if (progressFill) progressFill.style.width = `${progress}%`;
      if (progressText) progressText.textContent = `${Math.floor(progress)}% Complete`;
    }, 500);
    
    // Close modal after starting
    setTimeout(() => {
      closeContentModal();
    }, 3000);
  }
}

function toggleBookmark() {
  const bookmarkBtn = document.getElementById('bookmark-btn');
  if (!bookmarkBtn) return;
  
  const contentId = parseInt(bookmarkBtn.dataset.contentId);
  const course = SAMPLE_DATA.courses.find(c => c.id === contentId);
  
  if (course) {
    const isBookmarked = bookmarkedContent.some(c => c.id === contentId);
    
    if (isBookmarked) {
      bookmarkedContent = bookmarkedContent.filter(c => c.id !== contentId);
      bookmarkBtn.textContent = 'Bookmark';
    } else {
      bookmarkedContent.push(course);
      bookmarkBtn.textContent = 'Remove Bookmark';
    }
    
    // Update localStorage
    localStorage.setItem('bookmarkedContent', JSON.stringify(bookmarkedContent));
  }
}

function updateProfile(e) {
  e.preventDefault();
  
  const profileName = document.getElementById('profile-name');
  const profileEmail = document.getElementById('profile-email');
  
  const name = profileName ? profileName.value : '';
  const email = profileEmail ? profileEmail.value : '';
  
  if (currentUser) {
    currentUser.name = name;
    currentUser.email = email;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    updateNavigation();
    alert('Profile updated successfully!');
  }
}

function loadUserData() {
  const savedBookmarks = localStorage.getItem('bookmarkedContent');
  if (savedBookmarks) {
    bookmarkedContent = JSON.parse(savedBookmarks);
  }
  
  const savedProgress = localStorage.getItem('inProgressContent');
  if (savedProgress) {
    inProgressContent = JSON.parse(savedProgress);
  }
  
  const savedCompleted = localStorage.getItem('completedContent');
  if (savedCompleted) {
    completedContent = JSON.parse(savedCompleted);
  }
}

// Save progress data when page unloads
window.addEventListener('beforeunload', () => {
  localStorage.setItem('inProgressContent', JSON.stringify(inProgressContent));
  localStorage.setItem('completedContent', JSON.stringify(completedContent));
});

// Initialize filter with all content
filteredContent = [...SAMPLE_DATA.courses];