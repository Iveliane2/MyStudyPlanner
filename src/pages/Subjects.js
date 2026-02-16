import React, { useState } from "react";
import WebLayout from "../components/WebLayout";

const Subjects = () => {
  const [subjects, setSubjects] = useState([
    { id: 1, name: "React.js", professor: "M. Dupont", color: "blue", tasks: 4, icon: "code" },
    { id: 2, name: "Réseaux", professor: "Mme. Martin", color: "emerald", tasks: 2, icon: "lan" },
    { id: 3, name: "IHM", professor: "M. Lefebvre", color: "amber", tasks: 0, icon: "palette" },
    { id: 4, name: "Bases de Données", professor: "Mme. Durand", color: "purple", tasks: 1, icon: "storage" }
  ]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [newSubject, setNewSubject] = useState({ name: "", professor: "" });

  const filteredSubjects = subjects.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const colors = {
    blue: "bg-blue-500",
    emerald: "bg-emerald-500",
    amber: "bg-amber-500",
    purple: "bg-purple-500"
  };

  const colorBg = {
    blue: "bg-blue-500/20 text-blue-500",
    emerald: "bg-emerald-500/20 text-emerald-500",
    amber: "bg-amber-500/20 text-amber-500",
    purple: "bg-purple-500/20 text-purple-500"
  };

  const handleAddSubject = (e) => {
    e.preventDefault();
    if (!newSubject.name || !newSubject.professor) return;
    const newId = Math.max(...subjects.map(s => s.id), 0) + 1;
    setSubjects([...subjects, { id: newId, name: newSubject.name, professor: newSubject.professor, color: "blue", tasks: 0, icon: "book" }]);
    setNewSubject({ name: "", professor: "" });
    setShowModal(false);
  };

  const handleDeleteSubject = (id) => {
    setSubjects(subjects.filter(s => s.id !== id));
  };

  return (
    <WebLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Mes Matières</h1>
            <p className="text-slate-500 mt-2">Gérez vos cours et ressources</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-colors"
          >
            <span className="material-icons-round">add</span>
            Nouvelle Matière
          </button>
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <span className="material-icons-round absolute left-3 top-3 text-slate-400">search</span>
          <input
            type="text"
            placeholder="Rechercher une matière..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary/50"
          />
        </div>

        {/* Subjects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredSubjects.map((subject) => (
            <div
              key={subject.id}
              className="group relative bg-white dark:bg-slate-800/50 p-6 rounded-xl border border-slate-200 dark:border-slate-700/50 shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex justify-between items-start mb-4">
                <div className={`w-12 h-12 rounded-lg ${colorBg[subject.color]} flex items-center justify-center`}>
                  <span className="material-icons-round text-xl">{subject.icon}</span>
                </div>
                <span className={`${subject.tasks > 0 ? 'bg-primary text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-500'} text-xs font-bold px-2.5 py-1.5 rounded-full`}>
                  {subject.tasks}
                </span>
              </div>
              <h3 className="font-bold text-lg mb-1">{subject.name}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">{subject.professor}</p>
              <div className={`absolute bottom-0 left-0 right-0 h-1 ${colors[subject.color]} rounded-b-xl`}></div>
              <button
                onClick={() => handleDeleteSubject(subject.id)}
                className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity p-2 text-red-500 hover:bg-red-500/10 rounded"
              >
                <span className="material-icons-round">close</span>
              </button>
            </div>
          ))}

          {/* Add Subject Button */}
          <button
            onClick={() => setShowModal(true)}
            className="bg-transparent border-2 border-dashed border-slate-300 dark:border-slate-700 p-6 rounded-xl flex flex-col items-center justify-center hover:border-primary transition-colors group"
          >
            <div className="w-14 h-14 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-3 group-hover:bg-primary group-hover:text-white transition-all">
              <span className="material-icons-round text-3xl">add</span>
            </div>
            <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 group-hover:text-primary">Nouvelle Matière</span>
          </button>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-8 w-full max-w-md shadow-xl">
            <h2 className="text-2xl font-bold mb-6">Ajouter une matière</h2>
            <form onSubmit={handleAddSubject} className="space-y-4">
              <input
                type="text"
                placeholder="Nom de la matière"
                value={newSubject.name}
                onChange={(e) => setNewSubject({ ...newSubject, name: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary/50"
              />
              <input
                type="text"
                placeholder="Professeur"
                value={newSubject.professor}
                onChange={(e) => setNewSubject({ ...newSubject, professor: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary/50"
              />
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2.5 bg-slate-200 dark:bg-slate-700 rounded-lg font-medium hover:bg-slate-300 dark:hover:bg-slate-600"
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

export default Subjects;
