import React, { useContext } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "./AuthContext";

const WebLayout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useContext(AuthContext);
  const [showProfileMenu, setShowProfileMenu] = React.useState(false);
  
  // Menu de navigation avec les différentes sections de l'application
  const menuItems = [
    { path: "/dashboard", label: "Tableau de bord", icon: "dashboard" },
    { path: "/subjects", label: "Matières", icon: "grid_view" },
    { path: "/planning", label: "Agenda", icon: "calendar_today" },
    { path: "/settings", label: "Paramètres", icon: "settings" },
  ];

  // Fonction pour vérifier si un chemin de navigation est actif (pour le style du menu)
  const isActive = (path) => location.pathname === path;

  // Fonction de déconnexion, qui utilise le contexte d'authentification pour se déconnecter et rediriger vers la page de login
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="flex h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-screen w-64 bg-white dark:bg-slate-800/50 border-r border-slate-200 dark:border-slate-700 shadow-lg flex flex-col">
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-6 border-b border-slate-200 dark:border-slate-700">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold">
            MS
          </div>
          <div>
            <h1 className="font-bold text-lg">MyStudyPlanner</h1>
            <p className="text-xs text-slate-500">L3 Informatique</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-6 px-3 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-sm font-medium ${
                isActive(item.path)
                  ? "bg-primary text-white shadow-md shadow-primary/30"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/50"
              }`}
            >
              <span className="material-icons-round text-lg">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* User Info */}
        <div className="p-6 border-t border-slate-200 dark:border-slate-700 space-y-3">
          <div className="text-xs text-slate-500">Connecté en tant que</div>
          <div className="flex items-center gap-3">
            <img
              alt="Profile"
              className="w-10 h-10 rounded-full object-cover border-2 border-primary"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCeLN1wKA43R_Y_V-4lSGZqbjpo9TMOHts0t2CryQyE-SJrrFUlnnf3mektTxvF7YJu15IZV8Ynrf5na1dv3ZufdKBMgjHvalCrSsSMnHTd7x-WjznVcON8NXICTHniAFqPRolxmKNZxSH-jod6JI7u66w7F8YCvzUw2lzztsEZyRWBK8dOyJ3sJAZsDzKV0HPgZSpUNLJJCmppLQEdrmR1RpHo4-UfEom7YaYeusp2wqke7LlVo1g0CSaydH0eLzOP8-MH5xA"
            />
            <div className="flex-1">
              <p className="text-sm font-semibold truncate">{user?.email || "Utilisateur"}</p>
              <p className="text-xs text-slate-500">Actif maintenant</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-sm bg-red-500/10 hover:bg-red-500/20 text-red-600 rounded-lg transition-colors font-medium"
          >
            <span className="material-icons-round text-base">logout</span>
            Déconnexion
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="ml-64 flex flex-col flex-1 h-screen">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-800/50 backdrop-blur-md border-b border-slate-200 dark:border-slate-700 px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">Bienvenue</h2>
              <p className="text-sm text-slate-500">Gérez vos devoirs efficacement</p>
            </div>
            <div className="flex items-center gap-4">
              <button className="relative p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                <span className="material-icons-round">notifications</span>
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full"></span>
              </button>
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="relative p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
              >
                <span className="material-icons-round">account_circle</span>
                {showProfileMenu && (
                  <div className="absolute right-0 mt-10 w-48 bg-white dark:bg-slate-800 rounded-lg shadow-xl border border-slate-200 dark:border-slate-700 py-2">
                    <button className="w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700/50 text-sm">
                      Mon profil
                    </button>
                    <button className="w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700/50 text-sm">
                      Préférences
                    </button>
                    <hr className="my-2 border-slate-200 dark:border-slate-700" />
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 hover:bg-red-500/10 text-red-600 text-sm font-medium"
                    >
                      Déconnexion
                    </button>
                  </div>
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default WebLayout;
