import React, { useState, useEffect } from 'react';
import { Briefcase, User, FileText, BarChart3, Settings, LogOut, Upload, Search, Filter, Download, Eye, Edit2, Trash2, Plus, X, Check, Clock, XCircle, CheckCircle, AlertCircle, Mail, Phone, MapPin, Calendar, Building, GraduationCap, Award, DollarSign, Target } from 'lucide-react';

const initialUsers = [
  { id: 1, email: 'admin@company.com', password: 'admin123', role: 'admin', name: 'Admin User' },
  { id: 2, email: 'john@email.com', password: 'user123', role: 'user', name: 'John Doe' }
];

const jobRoles = [
  'Software Engineer', 'Frontend Developer', 'Backend Developer', 'Full Stack Developer',
  'Data Scientist', 'Product Manager', 'UI/UX Designer', 'DevOps Engineer', 'QA Engineer', 'Marketing Manager'
];

const skillsList = [
  'JavaScript', 'React', 'Node.js', 'Python', 'Java', 'C++', 'SQL', 'MongoDB', 
  'AWS', 'Docker', 'Kubernetes', 'Git', 'TypeScript', 'Angular', 'Vue.js', 'Django', 'Flask', 'Spring Boot'
];

const statusColors = {
  'Applied': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
  'Under Review': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
  'Interview': 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
  'Rejected': 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
  'Accepted': 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
};

const statusIcons = {
  'Applied': Clock,
  'Under Review': AlertCircle,
  'Interview': Eye,
  'Rejected': XCircle,
  'Accepted': CheckCircle
};

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [applications, setApplications] = useState([]);
  const [view, setView] = useState('login');
  const [darkMode, setDarkMode] = useState(true);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
    const storedApps = JSON.parse(localStorage.getItem('applications') || '[]');
    
    if (storedUsers.length === 0) {
      localStorage.setItem('users', JSON.stringify(initialUsers));
      setUsers(initialUsers);
    } else {
      setUsers(storedUsers);
    }
    
    setApplications(storedApps);
  }, []);

  const notify = (message) => {
    setNotificationMessage(message);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const handleLogin = (email, password) => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user);
      setView(user.role === 'admin' ? 'admin-dashboard' : 'user-dashboard');
      notify('Welcome back! Login successful.');
    } else {
      notify('Invalid credentials. Please try again.');
    }
  };

  const handleRegister = (email, password, name) => {
    if (users.find(u => u.email === email)) {
      notify('Email already registered!');
      return;
    }
    const newUser = {
      id: users.length + 1,
      email,
      password,
      role: 'user',
      name
    };
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    notify('Registration successful! Please login.');
    setView('login');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setView('login');
    notify('Logged out successfully!');
  };

  const handleApplicationSubmit = (appData) => {
    const newApp = {
      ...appData,
      id: applications.length + 1,
      userId: currentUser.id,
      submittedDate: new Date().toISOString(),
      status: 'Applied',
      adminNotes: ''
    };
    const updatedApps = [...applications, newApp];
    setApplications(updatedApps);
    localStorage.setItem('applications', JSON.stringify(updatedApps));
    notify('Application submitted successfully!');
    setView('user-dashboard');
  };

  const handleUpdateStatus = (appId, status, notes) => {
    const updatedApps = applications.map(app =>
      app.id === appId ? { ...app, status, adminNotes: notes } : app
    );
    setApplications(updatedApps);
    localStorage.setItem('applications', JSON.stringify(updatedApps));
    notify('Application updated successfully!');
  };

  const handleDeleteApplication = (appId) => {
    const updatedApps = applications.filter(app => app.id !== appId);
    setApplications(updatedApps);
    localStorage.setItem('applications', JSON.stringify(updatedApps));
    notify('Application deleted successfully!');
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900' : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'}`}>
      {showNotification && (
        <div className="fixed top-4 right-4 z-50 animate-slide-in">
          <div className="bg-slate-800 border-l-4 border-indigo-500 px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 backdrop-blur-lg">
            <CheckCircle className="text-indigo-500" size={24} />
            <span className="font-medium text-white">{notificationMessage}</span>
          </div>
        </div>
      )}

      {!currentUser ? (
        view === 'login' ? (
          <LoginPage onLogin={handleLogin} onSwitchToRegister={() => setView('register')} darkMode={darkMode} />
        ) : (
          <RegisterPage onRegister={handleRegister} onSwitchToLogin={() => setView('login')} darkMode={darkMode} />
        )
      ) : (
        <MainApp
          currentUser={currentUser}
          applications={applications}
          view={view}
          setView={setView}
          onLogout={handleLogout}
          onApplicationSubmit={handleApplicationSubmit}
          onUpdateStatus={handleUpdateStatus}
          onDeleteApplication={handleDeleteApplication}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />
      )}
    </div>
  );
}

function LoginPage({ onLogin, onSwitchToRegister }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-500 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 w-full max-w-6xl grid md:grid-cols-2 gap-8 items-center">
        <div className="hidden md:block text-white space-y-8 animate-fade-in">
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center transform rotate-3 shadow-2xl">
                <Briefcase className="text-white" size={32} />
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                  JobTracker Pro
                </h1>
                <p className="text-purple-200 text-sm">Your Career Success Partner</p>
              </div>
            </div>
            
            <h2 className="text-3xl font-bold leading-tight">
              Track Every Application,<br />
              Land Your Dream Job
            </h2>
            
            <p className="text-purple-200 text-lg">
              Streamline your job search journey with our powerful application tracking system. 
              Stay organized, follow up efficiently, and never miss an opportunity.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20">
              <div className="w-10 h-10 bg-indigo-500 rounded-lg flex items-center justify-center">
                <Target size={20} className="text-white" />
              </div>
              <div>
                <h3 className="font-semibold">Smart Tracking</h3>
                <p className="text-sm text-purple-200">Monitor all your applications in one place</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20">
              <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                <BarChart3 size={20} className="text-white" />
              </div>
              <div>
                <h3 className="font-semibold">Analytics Dashboard</h3>
                <p className="text-sm text-purple-200">Visualize your job search progress</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-12 border border-white/20">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h2>
            <p className="text-gray-600">Sign in to continue your journey</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200 bg-white text-gray-900 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 transition-all outline-none"
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-4 rounded-xl border-2 border-gray-200 bg-white text-gray-900 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 transition-all outline-none"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl"
            >
              Sign In
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-gray-600">
              Don't have an account?{' '}
              <button 
                onClick={onSwitchToRegister} 
                className="text-indigo-600 hover:text-indigo-700 font-semibold hover:underline"
              >
                Create Account
              </button>
            </p>
          </div>

          <div className="mt-8 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
            <p className="font-semibold text-gray-900 mb-3 text-sm">🎯 Try Demo Accounts:</p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between bg-white p-2 rounded-lg">
                <span className="text-gray-700">Admin</span>
                <code className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-700">
                  admin@company.com / admin123
                </code>
              </div>
              <div className="flex items-center justify-between bg-white p-2 rounded-lg">
                <span className="text-gray-700">User</span>
                <code className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-700">
                  john@email.com / user123
                </code>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}

function RegisterPage({ onRegister, onSwitchToLogin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onRegister(email, password, name);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-12 w-full max-w-md border border-white/20">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl mb-4 transform rotate-3 shadow-xl">
            <User className="text-white" size={32} />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h1>
          <p className="text-gray-600">Start your journey with JobTracker Pro</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">
              Full Name
            </label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200 bg-white text-gray-900 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 transition-all outline-none"
                placeholder="John Doe"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200 bg-white text-gray-900 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 transition-all outline-none"
                placeholder="you@example.com"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-4 rounded-xl border-2 border-gray-200 bg-white text-gray-900 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 transition-all outline-none"
              placeholder="••••••••"
              required
              minLength={6}
            />
            <p className="text-xs text-gray-500 mt-2">Must be at least 6 characters</p>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl"
          >
            Create Account
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-gray-600">
            Already have an account?{' '}
            <button 
              onClick={onSwitchToLogin} 
              className="text-indigo-600 hover:text-indigo-700 font-semibold hover:underline"
            >
              Sign In
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

function MainApp({ currentUser, applications, view, setView, onLogout, onApplicationSubmit, onUpdateStatus, onDeleteApplication, darkMode, setDarkMode }) {
  return (
    <div className="flex h-screen">
      <Sidebar currentUser={currentUser} view={view} setView={setView} onLogout={onLogout} darkMode={darkMode} setDarkMode={setDarkMode} />
      <main className="flex-1 overflow-auto">
        {view === 'user-dashboard' && <UserDashboard currentUser={currentUser} applications={applications} setView={setView} darkMode={darkMode} />}
        {view === 'application-form' && <ApplicationForm onSubmit={onApplicationSubmit} darkMode={darkMode} />}
        {view === 'admin-dashboard' && <AdminDashboard applications={applications} onUpdateStatus={onUpdateStatus} onDeleteApplication={onDeleteApplication} darkMode={darkMode} />}
      </main>
    </div>
  );
}

function Sidebar({ currentUser, view, setView, onLogout, darkMode, setDarkMode }) {
  const menuItems = currentUser.role === 'admin' ? [
    { id: 'admin-dashboard', label: 'Dashboard', icon: BarChart3 },
  ] : [
    { id: 'user-dashboard', label: 'My Applications', icon: FileText },
    { id: 'application-form', label: 'New Application', icon: Plus },
  ];

  return (
    <div className="w-72 bg-slate-900/50 backdrop-blur-xl border-r border-slate-700 flex flex-col">
      <div className="p-6 border-b border-slate-700/50">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
            <Briefcase className="text-white" size={24} />
          </div>
          <div>
            <h2 className="font-bold text-lg text-white">JobTracker</h2>
            <p className="text-xs text-purple-300">{currentUser.role === 'admin' ? 'Admin Panel' : 'Applicant Portal'}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-4 bg-slate-800/50 rounded-xl border border-slate-700/30">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
            {currentUser.name.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm truncate text-white">{currentUser.name}</p>
            <p className="text-xs text-purple-300 truncate">{currentUser.email}</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = view === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg transform scale-105'
                  : 'text-gray-300 hover:bg-slate-800/50 hover:text-white'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-700/50 space-y-2">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-300 hover:bg-slate-800/50 hover:text-white transition-all"
        >
          <Settings size={20} />
          <span className="font-medium">{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-900/20 hover:text-red-300 transition-all"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
}

function UserDashboard({ currentUser, applications, setView, darkMode }) {
  const [filterStatus, setFilterStatus] = useState('all');
  
  const userApps = applications.filter(app => app.userId === currentUser.id);
  const filteredApps = filterStatus === 'all' ? userApps : userApps.filter(app => app.status === filterStatus);

  const stats = {
    total: userApps.length,
    applied: userApps.filter(a => a.status === 'Applied').length,
    review: userApps.filter(a => a.status === 'Under Review').length,
    interview: userApps.filter(a => a.status === 'Interview').length,
    accepted: userApps.filter(a => a.status === 'Accepted').length,
  };

  return (
    <div className="p-8 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 min-h-full">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              My Applications
            </h1>
            <p className="text-purple-300">Track and manage your job applications</p>
          </div>
          <button
            onClick={() => setView('application-form')}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all flex items-center gap-2 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <Plus size={20} />
            New Application
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          {[
            { title: 'Total', value: stats.total, icon: FileText, gradient: 'from-blue-500 to-blue-600' },
            { title: 'Applied', value: stats.applied, icon: Clock, gradient: 'from-gray-500 to-gray-600' },
            { title: 'Under Review', value: stats.review, icon: AlertCircle, gradient: 'from-yellow-500 to-yellow-600' },
            { title: 'Interview', value: stats.interview, icon: Eye, gradient: 'from-purple-500 to-purple-600' },
            { title: 'Accepted', value: stats.accepted, icon: CheckCircle, gradient: 'from-green-500 to-green-600' }
          ].map((stat, i) => (
            <div key={i} className="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50 hover:border-indigo-500/50 transition-all">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-medium text-gray-400">{stat.title}</p>
                <div className={`p-2 bg-gradient-to-br ${stat.gradient} rounded-lg`}>
                  {React.createElement(stat.icon, { className: 'text-white', size: 20 })}
                </div>
              </div>
              <p className="text-3xl font-bold text-white">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl shadow-2xl p-6 border border-slate-700/50">
          <div className="flex gap-4 mb-6 flex-wrap">
            {['all', 'Applied', 'Under Review', 'Interview', 'Rejected', 'Accepted'].map(status => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  filterStatus === status
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>

          {filteredApps.length === 0 ? (
            <div className="text-center py-16">
              <FileText size={64} className="mx-auto mb-4 text-gray-600" />
              <p className="text-xl text-gray-400 mb-4">No applications found</p>
              <button
                onClick={() => setView('application-form')}
                className="text-indigo-400 hover:text-indigo-300 font-semibold"
              >
                Submit your first application
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredApps.map(app => (
                <ApplicationCard key={app.id} application={app} darkMode={darkMode} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ApplicationCard({ application, darkMode }) {
  const [expanded, setExpanded] = useState(false);
  const StatusIcon = statusIcons[application.status];

  return (
    <div className="bg-slate-700/50 rounded-xl p-6 hover:bg-slate-700/70 transition border border-slate-600/50">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-xl font-bold text-white">{application.desiredRole}</h3>
            <span className={`px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1 ${statusColors[application.status]}`}>
              <StatusIcon size={14} />
              {application.status}
            </span>
          </div>
          <p className="text-gray-400 mb-2">
            Submitted: {new Date(application.submittedDate).toLocaleDateString()}
          </p>
          <div className="flex flex-wrap gap-2 mb-4">
            {application.skills.slice(0, 3).map(skill => (
              <span key={skill} className="px-3 py-1 bg-indigo-900/30 text-indigo-300 rounded-full text-sm">
                {skill}
              </span>
            ))}
            {application.skills.length > 3 && (
              <span className="px-3 py-1 bg-gray-600 text-gray-300 rounded-full text-sm">
                +{application.skills.length - 3} more
              </span>
            )}
          </div>
        </div>
        <button
          onClick={() => setExpanded(!expanded)}
          className="p-2 rounded-lg hover:bg-slate-600 transition"
        >
          {expanded ? <X size={20} className="text-white" /> : <Eye size={20} className="text-white" />}
        </button>
      </div>

      {expanded && (
        <div className="mt-4 pt-4 border-t border-slate-600 space-y-3">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-semibold text-gray-400">Email</p>
              <p className="text-white">{application.email}</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-400">Phone</p>
              <p className="text-white">{application.phone}</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-400">Education</p>
              <p className="text-white">{application.qualification}</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-400">Expected Salary</p>
              <p className="text-white">${application.expectedSalary}</p>
            </div>
          </div>
          {application.adminNotes && (
            <div className="p-4 bg-indigo-900/20 rounded-lg border border-indigo-500/30">
              <p className="text-sm font-semibold mb-2 text-indigo-300">Admin Notes:</p>
              <p className="text-gray-300">{application.adminNotes}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function ApplicationForm({ onSubmit, darkMode }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '', email: '', phone: '', address: '', linkedin: '', github: '', portfolio: '',
    qualification: '', university: '', graduationYear: '', gpa: '',
    companyName: '', role: '', startDate: '', endDate: '', responsibilities: '',
    skills: [], certifications: '', resumeFile: null, coverLetter: '',
    desiredRole: '', expectedSalary: '', locationPreference: ''
  });

  const [errors, setErrors] = useState({});

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const toggleSkill = (skill) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }));
  };

  const validateStep = (stepNum) => {
    const newErrors = {};
    if (stepNum === 1) {
      if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
      if (!formData.email.trim()) newErrors.email = 'Email is required';
      if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
      if (!formData.address.trim()) newErrors.address = 'Address is required';
    } else if (stepNum === 2) {
      if (!formData.qualification) newErrors.qualification = 'Qualification is required';
      if (!formData.university.trim()) newErrors.university = 'University is required';
      if (!formData.graduationYear) newErrors.graduationYear = 'Graduation year is required';
    } else if (stepNum === 4) {
      if (formData.skills.length === 0) newErrors.skills = 'Select at least one skill';
    } else if (stepNum === 5) {
      if (!formData.desiredRole) newErrors.desiredRole = 'Desired role is required';
      if (!formData.expectedSalary) newErrors.expectedSalary = 'Expected salary is required';
      if (!formData.locationPreference.trim()) newErrors.locationPreference = 'Location preference is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(step + 1);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateStep(5)) {
      onSubmit(formData);
    }
  };

  const steps = [
    { num: 1, title: 'Personal', icon: User },
    { num: 2, title: 'Education', icon: GraduationCap },
    { num: 3, title: 'Experience', icon: Building },
    { num: 4, title: 'Skills', icon: Award },
    { num: 5, title: 'Preferences', icon: Target }
  ];

  return (
    <div className="p-8 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 min-h-full">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">New Job Application</h1>

        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((s, idx) => {
              const StepIcon = s.icon;
              const isActive = step === s.num;
              const isCompleted = step > s.num;
              return (
                <React.Fragment key={s.num}>
                  <div className="flex flex-col items-center">
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center font-bold transition ${
                      isCompleted ? 'bg-green-500 text-white' :
                      isActive ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white' :
                      'bg-slate-700 text-gray-400'
                    }`}>
                      {isCompleted ? <Check size={24} /> : <StepIcon size={20} />}
                    </div>
                    <p className={`text-xs mt-2 font-medium ${isActive ? 'text-indigo-400' : 'text-gray-400'}`}>
                      {s.title}
                    </p>
                  </div>
                  {idx < steps.length - 1 && (
                    <div className={`flex-1 h-1 mx-4 rounded ${isCompleted ? 'bg-green-500' : 'bg-slate-700'}`} />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-slate-700/50">
            {step === 1 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold mb-6 text-white">Personal Details</h2>
                
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border bg-slate-700 border-slate-600 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition outline-none ${errors.fullName ? 'border-red-500' : ''}`}
                    placeholder="John Doe"
                  />
                  {errors.fullName && <p className="text-red-400 text-sm mt-1">{errors.fullName}</p>}
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border bg-slate-700 border-slate-600 text-white focus:ring-2 focus:ring-indigo-500 transition outline-none ${errors.email ? 'border-red-500' : ''}`}
                      placeholder="john@email.com"
                    />
                    {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300">
                      Phone <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border bg-slate-700 border-slate-600 text-white focus:ring-2 focus:ring-indigo-500 transition outline-none ${errors.phone ? 'border-red-500' : ''}`}
                      placeholder="+1 234 567 8900"
                    />
                    {errors.phone && <p className="text-red-400 text-sm mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    Address <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={formData.address}
                    onChange={(e) => updateField('address', e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border bg-slate-700 border-slate-600 text-white focus:ring-2 focus:ring-indigo-500 transition outline-none ${errors.address ? 'border-red-500' : ''}`}
                    rows={3}
                    placeholder="123 Main St, City, State, ZIP"
                  />
                  {errors.address && <p className="text-red-400 text-sm mt-1">{errors.address}</p>}
                </div>

                <div className="grid grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300">LinkedIn</label>
                    <input
                      type="url"
                      value={formData.linkedin}
                      onChange={(e) => updateField('linkedin', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border bg-slate-700 border-slate-600 text-white focus:ring-2 focus:ring-indigo-500 transition outline-none"
                      placeholder="linkedin.com/in/..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300">GitHub</label>
                    <input
                      type="url"
                      value={formData.github}
                      onChange={(e) => updateField('github', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border bg-slate-700 border-slate-600 text-white focus:ring-2 focus:ring-indigo-500 transition outline-none"
                      placeholder="github.com/..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300">Portfolio</label>
                    <input
                      type="url"
                      value={formData.portfolio}
                      onChange={(e) => updateField('portfolio', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border bg-slate-700 border-slate-600 text-white focus:ring-2 focus:ring-indigo-500 transition outline-none"
                      placeholder="yoursite.com"
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold mb-6 text-white">Education Details</h2>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    Highest Qualification <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.qualification}
                    onChange={(e) => updateField('qualification', e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border bg-slate-700 border-slate-600 text-white focus:ring-2 focus:ring-indigo-500 transition outline-none ${errors.qualification ? 'border-red-500' : ''}`}
                  >
                    <option value="">Select qualification</option>
                    <option value="High School">High School</option>
                    <option value="Associate Degree">Associate Degree</option>
                    <option value="Bachelor's Degree">Bachelor's Degree</option>
                    <option value="Master's Degree">Master's Degree</option>
                    <option value="PhD">PhD</option>
                  </select>
                  {errors.qualification && <p className="text-red-400 text-sm mt-1">{errors.qualification}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    University/College Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.university}
                    onChange={(e) => updateField('university', e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border bg-slate-700 border-slate-600 text-white focus:ring-2 focus:ring-indigo-500 transition outline-none ${errors.university ? 'border-red-500' : ''}`}
                    placeholder="Stanford University"
                  />
                  {errors.university && <p className="text-red-400 text-sm mt-1">{errors.university}</p>}
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300">
                      Year of Graduation <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={formData.graduationYear}
                      onChange={(e) => updateField('graduationYear', e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border bg-slate-700 border-slate-600 text-white focus:ring-2 focus:ring-indigo-500 transition outline-none ${errors.graduationYear ? 'border-red-500' : ''}`}
                      placeholder="2024"
                      min="1950"
                      max="2030"
                    />
                    {errors.graduationYear && <p className="text-red-400 text-sm mt-1">{errors.graduationYear}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300">GPA/Percentage</label>
                    <input
                      type="text"
                      value={formData.gpa}
                      onChange={(e) => updateField('gpa', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border bg-slate-700 border-slate-600 text-white focus:ring-2 focus:ring-indigo-500 transition outline-none"
                      placeholder="3.8 or 85%"
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold mb-6 text-white">Work Experience</h2>
                <p className="text-gray-400 mb-6">Optional - Leave blank if you're a fresher</p>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300">Company Name</label>
                    <input
                      type="text"
                      value={formData.companyName}
                      onChange={(e) => updateField('companyName', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border bg-slate-700 border-slate-600 text-white focus:ring-2 focus:ring-indigo-500 transition outline-none"
                      placeholder="Tech Corp"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300">Role/Designation</label>
                    <input
                      type="text"
                      value={formData.role}
                      onChange={(e) => updateField('role', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border bg-slate-700 border-slate-600 text-white focus:ring-2 focus:ring-indigo-500 transition outline-none"
                      placeholder="Software Engineer"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300">Start Date</label>
                    <input
                      type="date"
                      value={formData.startDate}
                      onChange={(e) => updateField('startDate', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border bg-slate-700 border-slate-600 text-white focus:ring-2 focus:ring-indigo-500 transition outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300">End Date</label>
                    <input
                      type="date"
                      value={formData.endDate}
                      onChange={(e) => updateField('endDate', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border bg-slate-700 border-slate-600 text-white focus:ring-2 focus:ring-indigo-500 transition outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">Responsibilities</label>
                  <textarea
                    value={formData.responsibilities}
                    onChange={(e) => updateField('responsibilities', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border bg-slate-700 border-slate-600 text-white focus:ring-2 focus:ring-indigo-500 transition outline-none"
                    rows={5}
                    placeholder="Describe your key responsibilities and achievements..."
                  />
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold mb-6 text-white">Skills & Certifications</h2>

                <div>
                  <label className="block text-sm font-medium mb-4 text-gray-300">
                    Select Your Skills <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {skillsList.map(skill => (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => toggleSkill(skill)}
                        className={`px-4 py-3 rounded-xl font-medium transition ${
                          formData.skills.includes(skill)
                            ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                            : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                        }`}
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                  {errors.skills && <p className="text-red-400 text-sm mt-2">{errors.skills}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">Certifications (Optional)</label>
                  <textarea
                    value={formData.certifications}
                    onChange={(e) => updateField('certifications', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border bg-slate-700 border-slate-600 text-white focus:ring-2 focus:ring-indigo-500 transition outline-none"
                    rows={3}
                    placeholder="AWS Certified, Google Cloud Professional, etc."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">Cover Letter (Optional)</label>
                  <textarea
                    value={formData.coverLetter}
                    onChange={(e) => updateField('coverLetter', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border bg-slate-700 border-slate-600 text-white focus:ring-2 focus:ring-indigo-500 transition outline-none"
                    rows={5}
                    placeholder="Why are you interested in this position?"
                  />
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold mb-6 text-white">Job Preference</h2>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    Desired Role <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.desiredRole}
                    onChange={(e) => updateField('desiredRole', e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border bg-slate-700 border-slate-600 text-white focus:ring-2 focus:ring-indigo-500 transition outline-none ${errors.desiredRole ? 'border-red-500' : ''}`}
                  >
                    <option value="">Select a role</option>
                    {jobRoles.map(role => (
                      <option key={role} value={role}>{role}</option>
                    ))}
                  </select>
                  {errors.desiredRole && <p className="text-red-400 text-sm mt-1">{errors.desiredRole}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    Expected Salary (Annual in USD) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    value={formData.expectedSalary}
                    onChange={(e) => updateField('expectedSalary', e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border bg-slate-700 border-slate-600 text-white focus:ring-2 focus:ring-indigo-500 transition outline-none ${errors.expectedSalary ? 'border-red-500' : ''}`}
                    placeholder="80000"
                    min="0"
                  />
                  {errors.expectedSalary && <p className="text-red-400 text-sm mt-1">{errors.expectedSalary}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    Location Preferences <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.locationPreference}
                    onChange={(e) => updateField('locationPreference', e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border bg-slate-700 border-slate-600 text-white focus:ring-2 focus:ring-indigo-500 transition outline-none ${errors.locationPreference ? 'border-red-500' : ''}`}
                    placeholder="Remote, New York, San Francisco"
                  />
                  {errors.locationPreference && <p className="text-red-400 text-sm mt-1">{errors.locationPreference}</p>}
                </div>

                <div className="p-6 bg-indigo-900/20 rounded-xl border border-indigo-500/30">
                  <h3 className="font-semibold mb-4 text-white">Application Summary</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-400">Name:</p>
                      <p className="font-medium text-white">{formData.fullName}</p>
                    </div>
                    <div>
                      <p className="text-gray-400">Email:</p>
                      <p className="font-medium text-white">{formData.email}</p>
                    </div>
                    <div>
                      <p className="text-gray-400">Qualification:</p>
                      <p className="font-medium text-white">{formData.qualification}</p>
                    </div>
                    <div>
                      <p className="text-gray-400">Desired Role:</p>
                      <p className="font-medium text-white">{formData.desiredRole}</p>
                    </div>
                    <div>
                      <p className="text-gray-400">Skills:</p>
                      <p className="font-medium text-white">{formData.skills.length} selected</p>
                    </div>
                    <div>
                      <p className="text-gray-400">Expected Salary:</p>
                      <p className="font-medium text-white">${formData.expectedSalary}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-between mt-8">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="px-6 py-3 rounded-xl font-semibold bg-slate-700 text-gray-300 hover:bg-slate-600 transition"
                >
                  Previous
                </button>
              )}
              
              {step < 5 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="ml-auto bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition"
                >
                  Next
                </button>
              ) : (
                <button
                  type="submit"
                  className="ml-auto bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-3 rounded-xl font-semibold hover:from-green-700 hover:to-green-800 transition flex items-center gap-2"
                >
                  <Check size={20} />
                  Submit Application
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

function AdminDashboard({ applications, onUpdateStatus, onDeleteApplication, darkMode }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterRole, setFilterRole] = useState('all');
  const [selectedApp, setSelectedApp] = useState(null);
  const [editingApp, setEditingApp] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const [newNotes, setNewNotes] = useState('');

  const filteredApps = applications.filter(app => {
    const matchesSearch = app.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || app.status === filterStatus;
    const matchesRole = filterRole === 'all' || app.desiredRole === filterRole;
    return matchesSearch && matchesStatus && matchesRole;
  });

  const stats = {
    total: applications.length,
    applied: applications.filter(a => a.status === 'Applied').length,
    review: applications.filter(a => a.status === 'Under Review').length,
    interview: applications.filter(a => a.status === 'Interview').length,
    accepted: applications.filter(a => a.status === 'Accepted').length,
    rejected: applications.filter(a => a.status === 'Rejected').length,
  };

  const handleEdit = (app) => {
    setEditingApp(app);
    setNewStatus(app.status);
    setNewNotes(app.adminNotes);
  };

  const handleSaveEdit = () => {
    onUpdateStatus(editingApp.id, newStatus, newNotes);
    setEditingApp(null);
  };

  const uniqueRoles = [...new Set(applications.map(app => app.desiredRole))];

  return (
    <div className="p-8 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 min-h-full">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Admin Dashboard</h1>
          <p className="text-purple-300">Manage all job applications</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 mb-8">
          {[
            { title: 'Total', value: stats.total, icon: FileText, gradient: 'from-blue-500 to-blue-600' },
            { title: 'Applied', value: stats.applied, icon: Clock, gradient: 'from-gray-500 to-gray-600' },
            { title: 'Under Review', value: stats.review, icon: AlertCircle, gradient: 'from-yellow-500 to-yellow-600' },
            { title: 'Interview', value: stats.interview, icon: Eye, gradient: 'from-purple-500 to-purple-600' },
            { title: 'Accepted', value: stats.accepted, icon: CheckCircle, gradient: 'from-green-500 to-green-600' },
            { title: 'Rejected', value: stats.rejected, icon: XCircle, gradient: 'from-red-500 to-red-600' }
          ].map((stat, i) => (
            <div key={i} className="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50 hover:border-indigo-500/50 transition-all">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-medium text-gray-400">{stat.title}</p>
                <div className={`p-2 bg-gradient-to-br ${stat.gradient} rounded-lg`}>
                  {React.createElement(stat.icon, { className: 'text-white', size: 20 })}
                </div>
              </div>
              <p className="text-3xl font-bold text-white">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl shadow-2xl p-6 border border-slate-700/50 mb-8">
          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex-1 min-w-[300px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by name or email..."
                  className="w-full pl-10 pr-4 py-3 rounded-xl border bg-slate-700 border-slate-600 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition outline-none"
                />
              </div>
            </div>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-3 rounded-xl border bg-slate-700 border-slate-600 text-white focus:ring-2 focus:ring-indigo-500 transition outline-none"
            >
              <option value="all">All Status</option>
              <option value="Applied">Applied</option>
              <option value="Under Review">Under Review</option>
              <option value="Interview">Interview</option>
              <option value="Rejected">Rejected</option>
              <option value="Accepted">Accepted</option>
            </select>

            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              className="px-4 py-3 rounded-xl border bg-slate-700 border-slate-600 text-white focus:ring-2 focus:ring-indigo-500 transition outline-none"
            >
              <option value="all">All Roles</option>
              {uniqueRoles.map(role => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left p-4 font-semibold text-gray-300">Applicant</th>
                  <th className="text-left p-4 font-semibold text-gray-300">Role</th>
                  <th className="text-left p-4 font-semibold text-gray-300">Status</th>
                  <th className="text-left p-4 font-semibold text-gray-300">Date</th>
                  <th className="text-left p-4 font-semibold text-gray-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredApps.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center py-12">
                      <FileText size={48} className="mx-auto mb-4 text-gray-600" />
                      <p className="text-lg text-gray-400">No applications found</p>
                    </td>
                  </tr>
                ) : (
                  filteredApps.map(app => {
                    const StatusIcon = statusIcons[app.status];
                    return (
                      <tr key={app.id} className="border-b border-slate-700 hover:bg-slate-700/50 transition">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                              {app.fullName.charAt(0)}
                            </div>
                            <div>
                              <p className="font-semibold text-white">{app.fullName}</p>
                              <p className="text-sm text-gray-400">{app.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <p className="font-medium text-white">{app.desiredRole}</p>
                          <p className="text-sm text-gray-400">${app.expectedSalary}</p>
                        </td>
                        <td className="p-4">
                          <span className={`px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1 w-fit ${statusColors[app.status]}`}>
                            <StatusIcon size={14} />
                            {app.status}
                          </span>
                        </td>
                        <td className="p-4">
                          <p className="text-gray-300">
                            {new Date(app.submittedDate).toLocaleDateString()}
                          </p>
                        </td>
                        <td className="p-4">
                          <div className="flex gap-2">
                            <button
                              onClick={() => setSelectedApp(app)}
                              className="p-2 rounded-lg hover:bg-slate-600 text-blue-400 transition"
                              title="View Details"
                            >
                              <Eye size={18} />
                            </button>
                            <button
                              onClick={() => handleEdit(app)}
                              className="p-2 rounded-lg hover:bg-slate-600 text-green-400 transition"
                              title="Edit Status"
                            >
                              <Edit2 size={18} />
                            </button>
                            <button
                              onClick={() => {
                                if (confirm('Are you sure you want to delete this application?')) {
                                  onDeleteApplication(app.id);
                                }
                              }}
                              className="p-2 rounded-lg hover:bg-slate-600 text-red-400 transition"
                              title="Delete"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {selectedApp && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={() => setSelectedApp(null)}>
          <div className="bg-slate-800 rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-auto border border-slate-700" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-slate-800 border-b border-slate-700 p-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">Application Details</h2>
              <button onClick={() => setSelectedApp(null)} className="p-2 rounded-lg hover:bg-slate-700 transition">
                <X size={24} className="text-white" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-2xl">
                  {selectedApp.fullName.charAt(0)}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{selectedApp.fullName}</h3>
                  <p className="text-gray-400">{selectedApp.desiredRole}</p>
                </div>
                <span className={`ml-auto px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 ${statusColors[selectedApp.status]}`}>
                  {React.createElement(statusIcons[selectedApp.status], { size: 16 })}
                  {selectedApp.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-6 p-6 bg-slate-700/50 rounded-xl">
                <div>
                  <p className="text-sm font-semibold mb-1 text-gray-400">Email</p>
                  <p className="font-medium text-white">{selectedApp.email}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold mb-1 text-gray-400">Phone</p>
                  <p className="font-medium text-white">{selectedApp.phone}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold mb-1 text-gray-400">Address</p>
                  <p className="font-medium text-white">{selectedApp.address}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold mb-1 text-gray-400">Submitted Date</p>
                  <p className="font-medium text-white">{new Date(selectedApp.submittedDate).toLocaleDateString()}</p>
                </div>
              </div>

              <div>
                <h4 className="font-bold mb-3 text-lg text-white">Education</h4>
                <div className="p-4 bg-slate-700/50 rounded-xl">
                  <p className="font-semibold text-white">{selectedApp.qualification}</p>
                  <p className="text-gray-400">{selectedApp.university}</p>
                  <p className="text-sm text-gray-500">
                    Graduated: {selectedApp.graduationYear} {selectedApp.gpa && `• GPA: ${selectedApp.gpa}`}
                  </p>
                </div>
              </div>

              {selectedApp.companyName && (
                <div>
                  <h4 className="font-bold mb-3 text-lg text-white">Work Experience</h4>
                  <div className="p-4 bg-slate-700/50 rounded-xl">
                    <p className="font-semibold text-white">{selectedApp.role}</p>
                    <p className="text-gray-400">{selectedApp.companyName}</p>
                    <p className="text-sm text-gray-500 mb-2">
                      {selectedApp.startDate} - {selectedApp.endDate || 'Present'}
                    </p>
                    {selectedApp.responsibilities && (
                      <p className="text-sm text-gray-300">{selectedApp.responsibilities}</p>
                    )}
                  </div>
                </div>
              )}

              <div>
                <h4 className="font-bold mb-3 text-lg text-white">Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedApp.skills.map(skill => (
                    <span key={skill} className="px-4 py-2 bg-indigo-900/30 text-indigo-300 rounded-lg font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {selectedApp.certifications && (
                <div>
                  <h4 className="font-bold mb-3 text-lg text-white">Certifications</h4>
                  <p className="text-gray-300">{selectedApp.certifications}</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold mb-2 text-white">Expected Salary</h4>
                  <p className="text-2xl font-bold text-green-400">${selectedApp.expectedSalary}</p>
                </div>
                <div>
                  <h4 className="font-bold mb-2 text-white">Location Preference</h4>
                  <p className="text-lg text-gray-300">{selectedApp.locationPreference}</p>
                </div>
              </div>

              {selectedApp.coverLetter && (
                <div>
                  <h4 className="font-bold mb-3 text-lg text-white">Cover Letter</h4>
                  <div className="p-4 bg-slate-700/50 rounded-xl">
                    <p className="text-gray-300">{selectedApp.coverLetter}</p>
                  </div>
                </div>
              )}

              {selectedApp.adminNotes && (
                <div>
                  <h4 className="font-bold mb-3 text-lg text-white">Admin Notes</h4>
                  <div className="p-4 bg-yellow-900/20 rounded-xl border-l-4 border-yellow-500">
                    <p className="text-gray-300">{selectedApp.adminNotes}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {editingApp && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={() => setEditingApp(null)}>
          <div className="bg-slate-800 rounded-2xl shadow-2xl max-w-md w-full border border-slate-700" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-slate-700">
              <h2 className="text-2xl font-bold text-white">Update Application Status</h2>
            </div>
            
            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">
                  Status
                </label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border bg-slate-700 border-slate-600 text-white focus:ring-2 focus:ring-indigo-500 transition outline-none"
                >
                  <option value="Applied">Applied</option>
                  <option value="Under Review">Under Review</option>
                  <option value="Interview">Interview</option>
                  <option value="Rejected">Rejected</option>
                  <option value="Accepted">Accepted</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">
                  Admin Notes
                </label>
                <textarea
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border bg-slate-700 border-slate-600 text-white focus:ring-2 focus:ring-indigo-500 transition outline-none"
                  rows={4}
                  placeholder="Add feedback or comments..."
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setEditingApp(null)}
                  className="flex-1 px-4 py-3 rounded-xl font-semibold bg-slate-700 text-gray-300 hover:bg-slate-600 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveEdit}
                  className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-3 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;