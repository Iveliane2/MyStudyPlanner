import React, { useState, useEffect } from "react";
import WebLayout from "../components/WebLayout";
import { getTasks } from "../services/api";

const Planning = () => {
  const [tasks, setTasks] = useState([]);
  const [currentDate, setCurrentDate] = useState(new Date());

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

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const days = [];

  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  const getTasksForDate = (day) => {
    if (!day) return [];
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return tasks.filter(t => t && t.deadline && t.deadline.includes(dateStr));
  };

  const monthName = currentDate.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });

  return (
    <WebLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Calendrier</h1>
          <p className="text-slate-500 mt-2">Vue d'ensemble de vos tâches par mois</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calendar */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 p-8 shadow-sm">
              <div className="flex items-center justify-between mb-8">
                <button
                  onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))}
                  className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg"
                >
                  <span className="material-icons-round">chevron_left</span>
                </button>
                <h2 className="text-2xl font-bold capitalize">{monthName}</h2>
                <button
                  onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))}
                  className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg"
                >
                  <span className="material-icons-round">chevron_right</span>
                </button>
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-3 mb-4">
                {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map((day) => (
                  <div key={day} className="text-center font-bold text-sm text-slate-500 py-2">
                    {day}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-3">
                {days.map((day, idx) => {
                  const dayTasks = getTasksForDate(day);
                  const isToday = day === new Date().getDate() && currentDate.getMonth() === new Date().getMonth();

                  return (
                    <div
                      key={idx}
                      className={`aspect-square flex flex-col items-center justify-center rounded-lg text-sm font-medium cursor-pointer transition-all ${
                        !day
                          ? 'opacity-0'
                          : isToday
                          ? 'bg-primary text-white ring-2 ring-primary/30'
                          : dayTasks.length > 0
                          ? 'bg-primary/10 text-primary border-2 border-primary/50'
                          : 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600'
                      }`}
                    >
                      {day}
                      {dayTasks.length > 0 && <span className="text-[10px] mt-0.5">●●●</span>}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Upcoming Tasks Sidebar */}
          <div className="bg-white dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm h-fit">
            <h3 className="font-bold text-lg mb-4">À venir</h3>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {tasks.filter(t => t && t.deadline && !t.deadline.includes(new Date().toLocaleDateString('en-CA').split('T')[0])).slice(0, 8).map((task) => (
                <div
                  key={task.id}
                  className="p-3 bg-slate-50 dark:bg-slate-700/30 rounded-lg border border-slate-200 dark:border-slate-700/50 hover:shadow-sm transition-shadow"
                >
                  <h4 className="font-semibold text-sm leading-tight">{task.title}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{task.matiere}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      task.priority === 'urgent' || task.priority === 'élevée' ? 'bg-red-100 dark:bg-red-500/20 text-red-600' : 'bg-amber-100 dark:bg-amber-500/20 text-amber-600'
                    }`}>
                      {task.priority?.toUpperCase()}
                    </span>
                    <span className="text-xs text-slate-500">{task.deadline}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </WebLayout>
  );
};

export default Planning;
