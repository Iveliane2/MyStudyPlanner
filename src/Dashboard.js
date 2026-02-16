import React, { useEffect, useState } from "react";
import "./Dashboard.css";
import WebLayout from "./components/WebLayout";
import { getTasks, addTask, updateTask, deleteTask } from "./services/api";

//Composant principal du dashboard, affichant les tâches et les statistiques
const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ title: "", matiere: "", status: "en cours", priority: "normal", deadline: "" });

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await getTasks();
      const tasksData = (res.data || []).filter(t => t && typeof t === 'object');
      setTasks(tasksData);
    } catch (e) {
      console.error("Erreur chargement des tâches:", e);
      setTasks([]);
    }
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.matiere) return;
    try {
      const res = await addTask(formData);
      setTasks([...tasks, res.data]);
      setFormData({ title: "", matiere: "", status: "en cours", priority: "normal", deadline: "" });
      setShowModal(false);
    } catch (e) {
      console.error("Erreur ajout tâche");
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await deleteTask(id);
      setTasks(tasks.filter(t => t.id !== id));
    } catch (e) {
      console.error("Erreur suppression tâche");
    }
  };

  const handleToggleStatus = async (task) => {
    const newStatus = task.status === "terminé" ? "en cours" : "terminé";
    try {
      await updateTask(task.id, { ...task, status: newStatus });
      setTasks(tasks.map(t => t.id === task.id ? { ...t, status: newStatus } : t));
    } catch (e) {
      console.error("Erreur mise à jour tâche");
    }
  };

  const filteredTasks = tasks.filter(t => t && typeof t === 'object');

  const urgentTasks = filteredTasks.filter(t => t && (t.priority === "urgent" || t.priority === "élevée") && t.status !== "terminé").slice(0, 2);
  const completionRate = tasks.length > 0 ? Math.round((tasks.filter(t => t && t.status === "terminé").length / tasks.length) * 100) : 0;

  return (
    <WebLayout>
      <div className="space-y-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-slate-800/50 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 dark:text-slate-400 text-sm font-medium">Total Tâches</p>
                <p className="text-3xl font-bold mt-2">{tasks.length}</p>
              </div>
              <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center">
                <span className="material-icons-round text-blue-500 text-2xl">assignment</span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800/50 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 dark:text-slate-400 text-sm font-medium">En cours</p>
                <p className="text-3xl font-bold mt-2">{tasks.filter(t => t && t.status === "en cours").length}</p>
              </div>
              <div className="w-12 h-12 bg-amber-500/10 rounded-lg flex items-center justify-center">
                <span className="material-icons-round text-amber-500 text-2xl">hourglass_top</span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800/50 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 dark:text-slate-400 text-sm font-medium">Terminées</p>
                <p className="text-3xl font-bold mt-2">{tasks.filter(t => t && t.status === "terminé").length}</p>
              </div>
              <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
                <span className="material-icons-round text-green-500 text-2xl">check_circle</span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800/50 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 dark:text-slate-400 text-sm font-medium">Urgentes</p>
                <p className="text-3xl font-bold mt-2">{urgentTasks.length}</p>
              </div>
              <div className="w-12 h-12 bg-red-500/10 rounded-lg flex items-center justify-center">
                <span className="material-icons-round text-red-500 text-2xl">priority_high</span>
              </div>
            </div>
          </div>
        </div>

        {/* Progress & Urgent Tasks */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Progress Circle */}
          <div className="bg-white dark:bg-slate-800/50 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
            <h3 className="font-bold text-lg mb-4">Progression</h3>
            <div className="flex flex-col items-center">
              <div className="relative w-32 h-32 mb-4">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 96 96">
                  <circle className="text-slate-100 dark:text-slate-700" cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" strokeWidth="8"></circle>
                  <circle className="text-primary" cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" strokeDasharray="251.2" strokeDashoffset={251.2 * (1 - completionRate / 100)} strokeWidth="8"></circle>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl font-bold">{completionRate}%</span>
                </div>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 text-center">
                {tasks.filter(t => t && t.status === "terminé").length} / {tasks.length} tâches complétées
              </p>
            </div>
          </div>

          {/* Urgent Tasks */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-800/50 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <span className="w-2 h-6 bg-red-500 rounded-full"></span>Tâches Urgentes
              </h3>
              <button onClick={() => setShowModal(true)} className="text-primary text-sm font-semibold hover:underline">
                Ajouter
              </button>
            </div>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {urgentTasks && urgentTasks.length > 0 ? (
                urgentTasks.map((task) => (
                  <div key={task.id} className="p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg border-l-4 border-red-500 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-semibold text-base">{task.title}</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{task.matiere}</p>
                      </div>
                      <span className="text-red-600 dark:text-red-400 text-xs font-bold bg-red-100 dark:bg-red-500/20 px-2 py-1 rounded">
                        {task.priority?.toUpperCase()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <button
                        onClick={() => handleToggleStatus(task)}
                        className="text-xs text-primary font-medium hover:underline"
                      >
                        {task.status === "terminé" ? "Marquée terminée ✓" : "Marquer terminée"}
                      </button>
                      <button
                        onClick={() => handleDeleteTask(task.id)}
                        className="text-red-500 hover:text-red-700 text-xs font-medium"
                      >
                        Supprimer
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-6 text-slate-400">
                  <p>Aucune tâche urgente • Bravo! 🎉</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* All Tasks */}
        <div className="bg-white dark:bg-slate-800/50 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg">Toutes les tâches</h3>
            <button
              onClick={() => setShowModal(true)}
              className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors"
            >
              <span className="material-icons-round">add</span>
              Nouvelle tâche
            </button>
          </div>
          
          {filteredTasks && filteredTasks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredTasks.map((task) => (
                <div
                  key={task.id}
                  className="p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-semibold">{task.title}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{task.matiere}</p>
                    </div>
                    <span
                      className={`text-[10px] font-bold px-2 py-1 rounded ${
                        task.priority === "urgent" || task.priority === "élevée"
                          ? "bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400"
                          : "bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400"
                      }`}
                    >
                      {task.priority?.toUpperCase()}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-3 text-xs text-slate-600 dark:text-slate-400">
                    {task.deadline && (
                      <>
                        <span className="material-icons-round text-sm">calendar_today</span>
                        <span>{task.deadline}</span>
                      </>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-600">
                    <button
                      onClick={() => handleToggleStatus(task)}
                      className={`text-xs font-medium flex items-center gap-1 ${
                        task.status === "terminé"
                          ? "text-green-600 dark:text-green-400"
                          : "text-amber-600 dark:text-amber-400"
                      }`}
                    >
                      <span className="material-icons-round text-base">
                        {task.status === "terminé" ? "check_circle" : "radio_button_unchecked"}
                      </span>
                      {task.status?.toUpperCase()}
                    </button>
                    <button
                      onClick={() => handleDeleteTask(task.id)}
                      className="text-red-500 hover:text-red-700 text-xs"
                    >
                      <span className="material-icons-round text-base">delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-slate-400">
              <span className="material-icons-round text-6xl mb-3 block">inbox</span>
              <p>Aucune tâche. Ajoute une tâche pour commencer!</p>
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-8 w-full max-w-md shadow-xl">
            <h3 className="text-2xl font-bold mb-6">Ajouter une tâche</h3>
            <form onSubmit={handleAddTask} className="space-y-4">
              <input
                type="text"
                placeholder="Titre de la tâche"
                className="w-full px-4 py-2.5 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary/50"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
              <select
                className="w-full px-4 py-2.5 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary/50"
                value={formData.matiere}
                onChange={(e) => setFormData({ ...formData, matiere: e.target.value })}
                required
              >
                <option value="">Choisir une matière</option>
                <option value="Réseaux">Réseaux</option>
                <option value="Bases de Données">Bases de Données</option>
                <option value="Systèmes d'Exploitation">Systèmes d'Exploitation</option>
                <option value="IA Appliquée">IA Appliquée</option>
                <option value="Algorithmique">Algorithmique</option>
                <option value="Compilation">Compilation</option>
              </select>
              <select
                className="w-full px-4 py-2.5 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary/50"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                <option value="en cours">En cours</option>
                <option value="terminé">Terminé</option>
              </select>
              <select
                className="w-full px-4 py-2.5 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary/50"
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
              >
                <option value="normal">Normal</option>
                <option value="élevée">Élevée</option>
                <option value="urgent">Urgent</option>
              </select>
              <input
                type="date"
                className="w-full px-4 py-2.5 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary/50"
                value={formData.deadline}
                onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
              />
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2.5 bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white rounded-lg font-medium hover:bg-slate-300 dark:hover:bg-slate-600"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2.5 bg-primary text-white rounded-lg font-medium hover:bg-primary/90"
                >
                  Ajouter
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </WebLayout>
  );
};

export default Dashboard;
