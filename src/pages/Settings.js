import React, { useContext, useState } from "react";
import WebLayout from "../components/WebLayout";
import { AuthContext } from "../components/AuthContext";

const Settings = () => {
  const { user, logout } = useContext(AuthContext);
  const [theme, setTheme] = useState("dark");
  const [notifications, setNotifications] = useState(true);

  const handleLogout = () => {
    logout();
    window.location.href = "/login";
  };

  return (
    <WebLayout>
      <div className="space-y-8 max-w-4xl">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Paramètres</h1>
          <p className="text-slate-500 mt-2">Gérez vos préférences et votre compte</p>
        </div>

        {/* Profile Section */}
        <div className="bg-white dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 p-8">
          <h2 className="text-xl font-bold mb-6">Profil</h2>
          <div className="flex items-center gap-6 mb-6">
            <img
              alt="Profile"
              className="w-20 h-20 rounded-lg object-cover border-2 border-primary"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCeLN1wKA43R_Y_V-4lSGZqbjpo9TMOHts0t2CryQyE-SJrrFUlnnf3mektTxvF7YJu15IZV8Ynrf5na1dv3ZufdKBMgjHvalCrSsSMnHTd7x-WjznVcON8NXICTHniAFqPRolxmKNZxSH-jod6JI7u66w7F8YCvzUw2lzztsEZyRWBK8dOyJ3sJAZsDzKV0HPgZSpUNLJJCmppLQEdrmR1RpHo4-UfEom7YaYeusp2wqke7LlVo1g0CSaydH0eLzOP8-MH5xA"
            />
            <div>
              <h3 className="font-bold text-lg">{user?.email || "Utilisateur"}</h3>
              <p className="text-sm text-slate-500">L3 Informatique • Semestre 1</p>
              <button className="text-primary text-sm font-medium hover:underline mt-2">
                Modifier le profil
              </button>
            </div>
          </div>
        </div>

        {/* Preferences */}
        <div className="bg-white dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
          <h2 className="text-xl font-bold p-8 pb-6">Préférences</h2>

          {/* Theme */}
          <div className="px-8 py-6 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <span className="material-icons-round text-primary text-2xl">brightness_4</span>
              </div>
              <div>
                <h3 className="font-semibold">Thème</h3>
                <p className="text-sm text-slate-500">Mode sombre ou clair</p>
              </div>
            </div>
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className="px-4 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium"
            >
              <option value="light">Clair</option>
              <option value="dark">Sombre</option>
              <option value="auto">Auto</option>
            </select>
          </div>

          {/* Notifications */}
          <div className="px-8 py-6 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center">
                <span className="material-icons-round text-blue-500 text-2xl">notifications</span>
              </div>
              <div>
                <h3 className="font-semibold">Notifications</h3>
                <p className="text-sm text-slate-500">Rappels de tâches</p>
              </div>
            </div>
            <button
              onClick={() => setNotifications(!notifications)}
              className={`w-14 h-8 rounded-full transition-colors flex items-center ${
                notifications ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-600'
              }`}
            >
              <div className={`w-6 h-6 rounded-full bg-white transition-transform ${notifications ? 'translate-x-7' : 'translate-x-1'}`}></div>
            </button>
          </div>

          {/* Language */}
          <div className="px-8 py-6 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
                <span className="material-icons-round text-green-500 text-2xl">language</span>
              </div>
              <div>
                <h3 className="font-semibold">Langue</h3>
                <p className="text-sm text-slate-500">Langue de l'application</p>
              </div>
            </div>
            <select className="px-4 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium">
              <option>Français</option>
              <option>English</option>
            </select>
          </div>
        </div>

        {/* About */}
        <div className="bg-white dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
          <h2 className="text-xl font-bold p-8 pb-6">À propos</h2>

          <div className="px-8 py-6 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center">
            <div>
              <h3 className="font-semibold">Version</h3>
              <p className="text-sm text-slate-500">Version actuelle de l'application</p>
            </div>
            <span className="text-sm font-medium"> 1.0.0</span>
          </div>

          <div className="px-8 py-6 border-t border-slate-200 dark:border-slate-700">
            <button className="text-primary text-sm font-medium hover:underline">
              Conditions d'utilisation
            </button>
          </div>

          <div className="px-8 py-6 border-t border-slate-200 dark:border-slate-700">
            <button className="text-primary text-sm font-medium hover:underline">
              Politique de confidentialité
            </button>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full px-6 py-4 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
        >
          <span className="material-icons-round">logout</span>
          Se déconnecter
        </button>
      </div>
    </WebLayout>
  );
};

export default Settings;
