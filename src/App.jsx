import React, { useState, useEffect } from 'react';
import { Briefcase, User, FileText, BarChart3, Settings, LogOut, Upload, Search, Filter, Download, Eye, Edit2, Trash2, Plus, X, Check, Clock, XCircle, CheckCircle, AlertCircle } from 'lucide-react';

// Mock initial data
const initialUsers = [
  { id: 1, email: 'admin@company.com', password: 'admin123', role: 'admin', name: 'Admin User' },
  { id: 2, email: 'john@email.com', password: 'user123', role: 'user', name: 'John Doe' }
];

const jobRoles = [
  'Software Engineer',
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'Data Scientist',
  'Product Manager',
  'UI/UX Designer',
  'DevOps Engineer',
  'QA Engineer',
  'Marketing Manager'
];

const skillsList = [
  'JavaScript', 'React', 'Node.js', 'Python', 'Java', 'C++',
  'SQL', 'MongoDB', 'AWS', 'Docker', 'Kubernetes', 'Git',
  'TypeScript', 'Angular', 'Vue.js', 'Django', 'Flask', 'Spring Boot'
];

const statusColors = {
  'Applied': 'bg-blue-100 text-blue-800',
  'Under Review': 'bg-yellow-100 text-yellow-800',
  'Interview': 'bg-purple-100 text-purple-800',
  'Rejected': 'bg-red-100 text-red-800',
  'Accepted': 'bg-green-100 text-green-800'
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
  const [darkMode, setDarkMode] = useState(false);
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
      notify('Login successful!');
    } else {
      notify('Invalid credentials!');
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
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900 text-white' : 'bg-gradient-to-br from-blue-50 to-indigo-100'}`}>
      {showNotification && (
        <div className="fixed top-4 right-4 z-50 animate-slide-in">
          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} px-6 py-4 rounded-lg shadow-2xl border-l-4 border-blue-500 flex items-center gap-3`}>
            <CheckCircle className="text-blue-500" size={24} />
            <span className="font-medium">{notificationMessage}</span>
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

function LoginPage({ onLogin, onSwitchToRegister, darkMode }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-2xl p-8 w-full max-w-md`}>
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full mb-4">
            <Briefcase className="text-white" size={32} />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">JobTracker Pro</h1>
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mt-2`}>Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full px-4 py-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition`}
              placeholder="your@email.com"
              required
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full px-4 py-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition`}
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-indigo-700 transition transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Sign In
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
            Don't have an account?{' '}
            <button onClick={onSwitchToRegister} className="text-blue-500 hover:text-blue-600 font-semibold">
              Sign Up
            </button>
          </p>
        </div>

        <div className={`mt-6 p-4 ${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg text-sm`}>
          <p className="font-semibold mb-2">Demo Accounts:</p>
          <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>Admin: admin@company.com / admin123</p>
          <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>User: john@email.com / user123</p>
        </div>
      </div>
    </div>
  );
}

function RegisterPage({ onRegister, onSwitchToLogin, darkMode }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onRegister(email, password, name);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-2xl p-8 w-full max-w-md`}>
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full mb-4">
            <User className="text-white" size={32} />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Create Account</h1>
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mt-2`}>Join JobTracker Pro today</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={`w-full px-4 py-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition`}
              placeholder="John Doe"
              required
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full px-4 py-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition`}
              placeholder="your@email.com"
              required
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full px-4 py-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition`}
              placeholder="••••••••"
              required
              minLength={6}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-indigo-700 transition transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Create Account
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
            Already have an account?{' '}
            <button onClick={onSwitchToLogin} className="text-blue-500 hover:text-blue-600 font-semibold">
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
    <div className={`w-64 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'} border-r flex flex-col`}>
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
            <Briefcase className="text-white" size={24} />
          </div>
          <div>
            <h2 className="font-bold text-lg">JobTracker</h2>
            <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{currentUser.role === 'admin' ? 'Admin Panel' : 'Applicant Portal'}</p>
          </div>
        </div>
        <div className={`flex items-center gap-3 p-3 ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-lg`}>
          <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold">
            {currentUser.name.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm truncate">{currentUser.name}</p>
            <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'} truncate`}>{currentUser.email}</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = view === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition ${
                isActive
                  ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white'
                  : darkMode
                  ? 'hover:bg-gray-700 text-gray-300'
                  : 'hover:bg-gray-100 text-gray-700'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className={`p-4 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition ${
            darkMode ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-100 text-gray-700'
          }`}
        >
          <Settings size={20} />
          <span className="font-medium">{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
        <button
          onClick={onLogout}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
            darkMode ? 'hover:bg-gray-700 text-red-400' : 'hover:bg-gray-100 text-red-600'
          }`}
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
  const filteredApps = filterStatus === 'all' 
    ? userApps 
    : userApps.filter(app => app.status === filterStatus);

  const stats = {
    total: userApps.length,
    applied: userApps.filter(a => a.status === 'Applied').length,
    review: userApps.filter(a => a.status === 'Under Review').length,
    interview: userApps.filter(a => a.status === 'Interview').length,
    accepted: userApps.filter(a => a.status === 'Accepted').length,
  };

  return (
    <div className={`p-8 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'} min-h-full`}>
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">My Applications</h1>
            <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Track and manage your job applications</p>
          </div>
          <button
            onClick={() => setView('application-form')}
            className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-indigo-700 transition flex items-center gap-2 transform hover:scale-105"
          >
            <Plus size={20} />
            New Application
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <StatCard title="Total" value={stats.total} icon={FileText} color="blue" darkMode={darkMode} />
          <StatCard title="Applied" value={stats.applied} icon={Clock} color="gray" darkMode={darkMode} />
          <StatCard title="Under Review" value={stats.review} icon={AlertCircle} color="yellow" darkMode={darkMode} />
          <StatCard title="Interview" value={stats.interview} icon={Eye} color="purple" darkMode={darkMode} />
          <StatCard title="Accepted" value={stats.accepted} icon={CheckCircle} color="green" darkMode={darkMode} />
        </div>

        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-6`}>
          <div className="flex gap-4 mb-6">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filterStatus === 'all'
                  ? 'bg-blue-500 text-white'
                  : darkMode
                  ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All
            </button>
            {['Applied', 'Under Review', 'Interview', 'Rejected', 'Accepted'].map(status => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  filterStatus === status
                    ? 'bg-blue-500 text-white'
                    : darkMode
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          {filteredApps.length === 0 ? (
            <div className="text-center py-12">
              <FileText size={64} className={`mx-auto mb-4 ${darkMode ? 'text-gray-600' : 'text-gray-300'}`} />
              <p className={`text-xl ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>No applications found</p>
              <button
                onClick={() => setView('application-form')}
                className="mt-4 text-blue-500 hover:text-blue-600 font-semibold"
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

function StatCard({ title, value, icon: Icon, color, darkMode }) {
  const colors = {
    blue: 'from-blue-500 to-blue-600',
    gray: 'from-gray-500 to-gray-600',
    yellow: 'from-yellow-500 to-yellow-600',
    purple: 'from-purple-500 to-purple-600',
    green: 'from-green-500 to-green-600',
  };

  return (
    <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-6 border-l-4 border-${color}-500`}>
      <div className="flex items-center justify-between mb-2">
        <p className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{title}</p>
        <div className={`p-2 bg-gradient-to-br ${colors[color]} rounded-lg`}>
          <Icon className="text-white" size={20} />
        </div>
      </div>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  );
}

function ApplicationCard({ application, darkMode }) {
  const [expanded, setExpanded] = useState(false);
  const StatusIcon = statusIcons[application.status];

  return (
    <div className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-lg p-6 hover:shadow-md transition`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-xl font-bold">{application.desiredRole}</h3>
            <span className={`px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1 ${statusColors[application.status]}`}>
              <StatusIcon size={14} />
              {application.status}
            </span>
          </div>
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-2`}>
            Submitted: {new Date(application.submittedDate).toLocaleDateString()}
          </p>
          <div className="flex flex-wrap gap-2 mb-4">
            {application.skills.slice(0, 3).map(skill => (
              <span key={skill} className={`px-3 py-1 ${darkMode ? 'bg-gray-600' : 'bg-blue-100'} ${darkMode ? 'text-gray-300' : 'text-blue-800'} rounded-full text-sm`}>
                {skill}
              </span>
            ))}
            {application.skills.length > 3 && (
              <span className={`px-3 py-1 ${darkMode ? 'bg-gray-600 text-gray-300' : 'bg-gray-200 text-gray-700'} rounded-full text-sm`}>
                +{application.skills.length - 3} more
              </span>
            )}
          </div>
        </div>
        <button
          onClick={() => setExpanded(!expanded)}
          className={`p-2 rounded-lg transition ${darkMode ? 'hover:bg-gray-600' : 'hover:bg-gray-200'}`}
        >
          {expanded ? <X size={20} /> : <Eye size={20} />}
        </button>
      </div>

      {expanded && (
        <div className={`mt-4 pt-4 border-t ${darkMode ? 'border-gray-600' : 'border-gray-200'} space-y-3`}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className={`text-sm font-semibold ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Email</p>
              <p>{application.email}</p>
            </div>
            <div>
              <p className={`text-sm font-semibold ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Phone</p>
              <p>{application.phone}</p>
            </div>
            <div>
              <p className={`text-sm font-semibold ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Education</p>
              <p>{application.qualification}</p>
            </div>
            <div>
              <p className={`text-sm font-semibold ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Experience</p>
              <p>{application.companyName || 'N/A'}</p>
            </div>
            <div>
              <p className={`text-sm font-semibold ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Expected Salary</p>
              <p>${application.expectedSalary}</p>
            </div>
            <div>
              <p className={`text-sm font-semibold ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Location</p>
              <p>{application.locationPreference}</p>
            </div>
          </div>
          {application.adminNotes && (
            <div className={`p-4 ${darkMode ? 'bg-gray-600' : 'bg-blue-50'} rounded-lg`}>
              <p className={`text-sm font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Admin Notes:</p>
              <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>{application.adminNotes}</p>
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
    fullName: '',
    email: '',
    phone: '',
    address: '',
    linkedin: '',
    github: '',
    portfolio: '',
    qualification: '',
    university: '',
    graduationYear: '',
    gpa: '',
    companyName: '',
    role: '',
    startDate: '',
    endDate: '',
    responsibilities: '',
    skills: [],
    certifications: '',
    resumeFile: null,
    coverLetter: '',
    desiredRole: '',
    expectedSalary: '',
    locationPreference: ''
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
    { num: 1, title: 'Personal Details', icon: User },
    { num: 2, title: 'Education', icon: FileText },
    { num: 3, title: 'Experience', icon: Briefcase },
    { num: 4, title: 'Skills', icon: Settings },
    { num: 5, title: 'Job Preference', icon: Briefcase }
  ];

  return (
    <div className={`p-8 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'} min-h-full`}>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">New Job Application</h1>

        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((s, idx) => {
              const StepIcon = s.icon;
              const isActive = step === s.num;
              const isCompleted = step > s.num;
              return (
                <React.Fragment key={s.num}>
                  <div className="flex flex-col items-center">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition ${
                      isCompleted
                        ? 'bg-green-500 text-white'
                        : isActive
                        ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white'
                        : darkMode
                        ? 'bg-gray-700 text-gray-400'
                        : 'bg-gray-200 text-gray-500'
                    }`}>
                      {isCompleted ? <Check size={24} /> : <StepIcon size={20} />}
                    </div>
                    <p className={`text-xs mt-2 font-medium ${isActive ? 'text-blue-500' : darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {s.title}
                    </p>
                  </div>
                  {idx < steps.length - 1 && (
                    <div className={`flex-1 h-1 mx-4 rounded ${isCompleted ? 'bg-green-500' : darkMode ? 'bg-gray-700' : 'bg-gray-200'}`} />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-8`}>
            {step === 1 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold mb-6">Personal Details</h2>
                
                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    className={`w-full px-4 py-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${errors.fullName ? 'border-red-500' : ''}`}
                    placeholder="John Doe"
                  />
                  {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      className={`w-full px-4 py-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${errors.email ? 'border-red-500' : ''}`}
                      placeholder="john@email.com"
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      Phone <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      className={`w-full px-4 py-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${errors.phone ? 'border-red-500' : ''}`}
                      placeholder="+1 234 567 8900"
                    />
                    {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Address <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={formData.address}
                    onChange={(e) => updateField('address', e.target.value)}
                    className={`w-full px-4 py-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${errors.address ? 'border-red-500' : ''}`}
                    rows={3}
                    placeholder="123 Main St, City, State, ZIP"
                  />
                  {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
                </div>

                <div className="grid grid-cols-3 gap-6">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>LinkedIn</label>
                    <input
                      type="url"
                      value={formData.linkedin}
                      onChange={(e) => updateField('linkedin', e.target.value)}
                      className={`w-full px-4 py-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition`}
                      placeholder="linkedin.com/in/..."
                    />
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>GitHub</label>
                    <input
                      type="url"
                      value={formData.github}
                      onChange={(e) => updateField('github', e.target.value)}
                      className={`w-full px-4 py-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition`}
                      placeholder="github.com/..."
                    />
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Portfolio</label>
                    <input
                      type="url"
                      value={formData.portfolio}
                      onChange={(e) => updateField('portfolio', e.target.value)}
                      className={`w-full px-4 py-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition`}
                      placeholder="yoursite.com"
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold mb-6">Education Details</h2>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Highest Qualification <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.qualification}
                    onChange={(e) => updateField('qualification', e.target.value)}
                    className={`w-full px-4 py-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${errors.qualification ? 'border-red-500' : ''}`}
                  >
                    <option value="">Select qualification</option>
                    <option value="High School">High School</option>
                    <option value="Associate Degree">Associate Degree</option>
                    <option value="Bachelor's Degree">Bachelor's Degree</option>
                    <option value="Master's Degree">Master's Degree</option>
                    <option value="PhD">PhD</option>
                  </select>
                  {errors.qualification && <p className="text-red-500 text-sm mt-1">{errors.qualification}</p>}
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    University/College Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.university}
                    onChange={(e) => updateField('university', e.target.value)}
                    className={`w-full px-4 py-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${errors.university ? 'border-red-500' : ''}`}
                    placeholder="Stanford University"
                  />
                  {errors.university && <p className="text-red-500 text-sm mt-1">{errors.university}</p>}
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      Year of Graduation <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={formData.graduationYear}
                      onChange={(e) => updateField('graduationYear', e.target.value)}
                      className={`w-full px-4 py-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${errors.graduationYear ? 'border-red-500' : ''}`}
                      placeholder="2024"
                      min="1950"
                      max="2030"
                    />
                    {errors.graduationYear && <p className="text-red-500 text-sm mt-1">{errors.graduationYear}</p>}
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>GPA/Percentage</label>
                    <input
                      type="text"
                      value={formData.gpa}
                      onChange={(e) => updateField('gpa', e.target.value)}
                      className={`w-full px-4 py-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition`}
                      placeholder="3.8 or 85%"
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold mb-6">Work Experience</h2>
                <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-6`}>Optional - Leave blank if you're a fresher</p>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Company Name</label>
                    <input
                      type="text"
                      value={formData.companyName}
                      onChange={(e) => updateField('companyName', e.target.value)}
                      className={`w-full px-4 py-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition`}
                      placeholder="Tech Corp"
                    />
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Role/Designation</label>
                    <input
                      type="text"
                      value={formData.role}
                      onChange={(e) => updateField('role', e.target.value)}
                      className={`w-full px-4 py-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition`}
                      placeholder="Software Engineer"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Start Date</label>
                    <input
                      type="date"
                      value={formData.startDate}
                      onChange={(e) => updateField('startDate', e.target.value)}
                      className={`w-full px-4 py-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition`}
                    />
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>End Date</label>
                    <input
                      type="date"
                      value={formData.endDate}
                      onChange={(e) => updateField('endDate', e.target.value)}
                      className={`w-full px-4 py-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition`}
                    />
                  </div>
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Responsibilities</label>
                  <textarea
                    value={formData.responsibilities}
                    onChange={(e) => updateField('responsibilities', e.target.value)}
                    className={`w-full px-4 py-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition`}
                    rows={5}
                    placeholder="Describe your key responsibilities and achievements..."
                  />
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold mb-6">Skills & Certifications</h2>

                <div>
                  <label className={`block text-sm font-medium mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Select Your Skills <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {skillsList.map(skill => (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => toggleSkill(skill)}
                        className={`px-4 py-3 rounded-lg font-medium transition ${
                          formData.skills.includes(skill)
                            ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white'
                            : darkMode
                            ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                  {errors.skills && <p className="text-red-500 text-sm mt-2">{errors.skills}</p>}
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Certifications (Optional)</label>
                  <textarea
                    value={formData.certifications}
                    onChange={(e) => updateField('certifications', e.target.value)}
                    className={`w-full px-4 py-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition`}
                    rows={3}
                    placeholder="AWS Certified, Google Cloud Professional, etc."
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Resume Upload (Optional)</label>
                  <div className={`border-2 border-dashed ${darkMode ? 'border-gray-600 bg-gray-700' : 'border-gray-300 bg-gray-50'} rounded-lg p-8 text-center`}>
                    <Upload className={`mx-auto mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-400'}`} size={48} />
                    <p className={`mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      <span className="font-semibold">Click to upload</span> or drag and drop
                    </p>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>PDF or DOCX (MAX. 5MB)</p>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => updateField('resumeFile', e.target.files[0])}
                      className="hidden"
                    />
                  </div>
                  {formData.resumeFile && (
                    <p className="mt-2 text-sm text-green-600">✓ {formData.resumeFile.name}</p>
                  )}
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Cover Letter (Optional)</label>
                  <textarea
                    value={formData.coverLetter}
                    onChange={(e) => updateField('coverLetter', e.target.value)}
                    className={`w-full px-4 py-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition`}
                    rows={5}
                    placeholder="Why are you interested in this position?"
                  />
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold mb-6">Job Preference</h2>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Desired Role <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.desiredRole}
                    onChange={(e) => updateField('desiredRole', e.target.value)}
                    className={`w-full px-4 py-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${errors.desiredRole ? 'border-red-500' : ''}`}
                  >
                    <option value="">Select a role</option>
                    {jobRoles.map(role => (
                      <option key={role} value={role}>{role}</option>
                    ))}
                  </select>
                  {errors.desiredRole && <p className="text-red-500 text-sm mt-1">{errors.desiredRole}</p>}
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Expected Salary (Annual in USD) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    value={formData.expectedSalary}
                    onChange={(e) => updateField('expectedSalary', e.target.value)}
                    className={`w-full px-4 py-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${errors.expectedSalary ? 'border-red-500' : ''}`}
                    placeholder="80000"
                    min="0"
                  />
                  {errors.expectedSalary && <p className="text-red-500 text-sm mt-1">{errors.expectedSalary}</p>}
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Location Preferences <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.locationPreference}
                    onChange={(e) => updateField('locationPreference', e.target.value)}
                    className={`w-full px-4 py-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${errors.locationPreference ? 'border-red-500' : ''}`}
                    placeholder="Remote, New York, San Francisco"
                  />
                  {errors.locationPreference && <p className="text-red-500 text-sm mt-1">{errors.locationPreference}</p>}
                </div>

                <div className={`p-6 ${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg`}>
                  <h3 className="font-semibold mb-4">Application Summary</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Name:</p>
                      <p className="font-medium">{formData.fullName}</p>
                    </div>
                    <div>
                      <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Email:</p>
                      <p className="font-medium">{formData.email}</p>
                    </div>
                    <div>
                      <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Qualification:</p>
                      <p className="font-medium">{formData.qualification}</p>
                    </div>
                    <div>
                      <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Desired Role:</p>
                      <p className="font-medium">{formData.desiredRole}</p>
                    </div>
                    <div>
                      <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Skills:</p>
                      <p className="font-medium">{formData.skills.length} selected</p>
                    </div>
                    <div>
                      <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Expected Salary:</p>
                      <p className="font-medium">${formData.expectedSalary}</p>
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
                  className={`px-6 py-3 rounded-lg font-semibold transition ${
                    darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Previous
                </button>
              )}
              
              {step < 5 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="ml-auto bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-indigo-700 transition"
                >
                  Next
                </button>
              ) : (
                <button
                  type="submit"
                  className="ml-auto bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-green-600 hover:to-green-700 transition flex items-center gap-2"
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
    <div className={`p-8 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'} min-h-full`}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
          <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Manage all job applications</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 mb-8">
          <StatCard title="Total" value={stats.total} icon={FileText} color="blue" darkMode={darkMode} />
          <StatCard title="Applied" value={stats.applied} icon={Clock} color="gray" darkMode={darkMode} />
          <StatCard title="Under Review" value={stats.review} icon={AlertCircle} color="yellow" darkMode={darkMode} />
          <StatCard title="Interview" value={stats.interview} icon={Eye} color="purple" darkMode={darkMode} />
          <StatCard title="Accepted" value={stats.accepted} icon={CheckCircle} color="green" darkMode={darkMode} />
          <StatCard title="Rejected" value={stats.rejected} icon={XCircle} color="red" darkMode={darkMode} />
        </div>

        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-6 mb-8`}>
          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex-1 min-w-[300px]">
              <div className="relative">
                <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} size={20} />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by name or email..."
                  className={`w-full pl-10 pr-4 py-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition`}
                />
              </div>
            </div>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className={`px-4 py-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition`}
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
              className={`px-4 py-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition`}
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
                <tr className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                  <th className={`text-left p-4 font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Applicant</th>
                  <th className={`text-left p-4 font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Role</th>
                  <th className={`text-left p-4 font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Status</th>
                  <th className={`text-left p-4 font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Date</th>
                  <th className={`text-left p-4 font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredApps.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center py-12">
                      <FileText size={48} className={`mx-auto mb-4 ${darkMode ? 'text-gray-600' : 'text-gray-300'}`} />
                      <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>No applications found</p>
                    </td>
                  </tr>
                ) : (
                  filteredApps.map(app => {
                    const StatusIcon = statusIcons[app.status];
                    return (
                      <tr key={app.id} className={`border-b ${darkMode ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-100 hover:bg-gray-50'} transition`}>
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold">
                              {app.fullName.charAt(0)}
                            </div>
                            <div>
                              <p className="font-semibold">{app.fullName}</p>
                              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{app.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <p className="font-medium">{app.desiredRole}</p>
                          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>${app.expectedSalary}</p>
                        </td>
                        <td className="p-4">
                          <span className={`px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1 w-fit ${statusColors[app.status]}`}>
                            <StatusIcon size={14} />
                            {app.status}
                          </span>
                        </td>
                        <td className="p-4">
                          <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
                            {new Date(app.submittedDate).toLocaleDateString()}
                          </p>
                        </td>
                        <td className="p-4">
                          <div className="flex gap-2">
                            <button
                              onClick={() => setSelectedApp(app)}
                              className={`p-2 rounded-lg transition ${darkMode ? 'hover:bg-gray-600 text-blue-400' : 'hover:bg-blue-50 text-blue-600'}`}
                              title="View Details"
                            >
                              <Eye size={18} />
                            </button>
                            <button
                              onClick={() => handleEdit(app)}
                              className={`p-2 rounded-lg transition ${darkMode ? 'hover:bg-gray-600 text-green-400' : 'hover:bg-green-50 text-green-600'}`}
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
                              className={`p-2 rounded-lg transition ${darkMode ? 'hover:bg-gray-600 text-red-400' : 'hover:bg-red-50 text-red-600'}`}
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
          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-auto`} onClick={(e) => e.stopPropagation()}>
            <div className={`sticky top-0 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b p-6 flex justify-between items-center`}>
              <h2 className="text-2xl font-bold">Application Details</h2>
              <button onClick={() => setSelectedApp(null)} className={`p-2 rounded-lg transition ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}>
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-2xl">
                  {selectedApp.fullName.charAt(0)}
                </div>
                <div>
                  <h3 className="text-2xl font-bold">{selectedApp.fullName}</h3>
                  <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>{selectedApp.desiredRole}</p>
                </div>
                <span className={`ml-auto px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 ${statusColors[selectedApp.status]}`}>
                  {React.createElement(statusIcons[selectedApp.status], { size: 16 })}
                  {selectedApp.status}
                </span>
              </div>

              <div className={`grid grid-cols-2 gap-6 p-6 ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-lg`}>
                <div>
                  <p className={`text-sm font-semibold mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Email</p>
                  <p className="font-medium">{selectedApp.email}</p>
                </div>
                <div>
                  <p className={`text-sm font-semibold mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Phone</p>
                  <p className="font-medium">{selectedApp.phone}</p>
                </div>
                <div>
                  <p className={`text-sm font-semibold mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Address</p>
                  <p className="font-medium">{selectedApp.address}</p>
                </div>
                <div>
                  <p className={`text-sm font-semibold mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Submitted Date</p>
                  <p className="font-medium">{new Date(selectedApp.submittedDate).toLocaleDateString()}</p>
                </div>
              </div>

              <div>
                <h4 className="font-bold mb-3 text-lg">Education</h4>
                <div className={`p-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-lg`}>
                  <p className="font-semibold">{selectedApp.qualification}</p>
                  <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>{selectedApp.university}</p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Graduated: {selectedApp.graduationYear} {selectedApp.gpa && `• GPA: ${selectedApp.gpa}`}
                  </p>
                </div>
              </div>

              {selectedApp.companyName && (
                <div>
                  <h4 className="font-bold mb-3 text-lg">Work Experience</h4>
                  <div className={`p-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-lg`}>
                    <p className="font-semibold">{selectedApp.role}</p>
                    <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>{selectedApp.companyName}</p>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'} mb-2`}>
                      {selectedApp.startDate} - {selectedApp.endDate || 'Present'}
                    </p>
                    {selectedApp.responsibilities && (
                      <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{selectedApp.responsibilities}</p>
                    )}
                  </div>
                </div>
              )}

              <div>
                <h4 className="font-bold mb-3 text-lg">Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedApp.skills.map(skill => (
                    <span key={skill} className={`px-4 py-2 ${darkMode ? 'bg-gray-700' : 'bg-blue-100'} ${darkMode ? 'text-gray-300' : 'text-blue-800'} rounded-lg font-medium`}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {selectedApp.certifications && (
                <div>
                  <h4 className="font-bold mb-3 text-lg">Certifications</h4>
                  <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>{selectedApp.certifications}</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold mb-2">Expected Salary</h4>
                  <p className="text-2xl font-bold text-green-600">${selectedApp.expectedSalary}</p>
                </div>
                <div>
                  <h4 className="font-bold mb-2">Location Preference</h4>
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{selectedApp.locationPreference}</p>
                </div>
              </div>

              {selectedApp.coverLetter && (
                <div>
                  <h4 className="font-bold mb-3 text-lg">Cover Letter</h4>
                  <div className={`p-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-lg`}>
                    <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>{selectedApp.coverLetter}</p>
                  </div>
                </div>
              )}

              {selectedApp.adminNotes && (
                <div>
                  <h4 className="font-bold mb-3 text-lg">Admin Notes</h4>
                  <div className={`p-4 ${darkMode ? 'bg-yellow-900 bg-opacity-20' : 'bg-yellow-50'} rounded-lg border-l-4 border-yellow-500`}>
                    <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>{selectedApp.adminNotes}</p>
                  </div>
                </div>
              )}

              {(selectedApp.linkedin || selectedApp.github || selectedApp.portfolio) && (
                <div>
                  <h4 className="font-bold mb-3 text-lg">Links</h4>
                  <div className="flex gap-3">
                    {selectedApp.linkedin && (
                      <a href={selectedApp.linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">LinkedIn</a>
                    )}
                    {selectedApp.github && (
                      <a href={selectedApp.github} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">GitHub</a>
                    )}
                    {selectedApp.portfolio && (
                      <a href={selectedApp.portfolio} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">Portfolio</a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {editingApp && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={() => setEditingApp(null)}>
          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-2xl max-w-md w-full`} onClick={(e) => e.stopPropagation()}>
            <div className={`p-6 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
              <h2 className="text-2xl font-bold">Update Application Status</h2>
            </div>
            
            <div className="p-6 space-y-6">
              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Status
                </label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition`}
                >
                  <option value="Applied">Applied</option>
                  <option value="Under Review">Under Review</option>
                  <option value="Interview">Interview</option>
                  <option value="Rejected">Rejected</option>
                  <option value="Accepted">Accepted</option>
                </select>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Admin Notes
                </label>
                <textarea
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition`}
                  rows={4}
                  placeholder="Add feedback or comments..."
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setEditingApp(null)}
                  className={`flex-1 px-4 py-3 rounded-lg font-semibold transition ${darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveEdit}
                  className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-indigo-700 transition"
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