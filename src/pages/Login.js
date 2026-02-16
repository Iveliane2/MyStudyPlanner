import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../components/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = login(email, password);
    if (ok) navigate("/dashboard");
  };

  return (
    <main className="flex-1 flex flex-col max-w-md mx-auto w-full bg-white dark:bg-background-dark shadow-2xl overflow-hidden min-h-screen">
      <div className="relative h-64 bg-primary/10 flex flex-col items-center justify-center p-8 overflow-hidden">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-primary/30 rounded-full blur-2xl"></div>
        <div className="z-10 text-center">
          <div className="w-20 h-20 bg-primary rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary/40">
            <span className="material-icons-outlined text-white text-5xl"></span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">MyStudyPlanner</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 font-medium">L3 Informatique</p>
        </div>
        <div className="absolute bottom-0 right-0 opacity-10">
          <img className="w-full h-full object-cover grayscale" alt="Illustration" src="https://lh3.googleusercontent.com/aida-public/AB6AXuALdz1Fqxdu8rrBzcpj_aLLV0gFVEA0taA6mi65BlbyaMM_4JaWPKDqzc0fNOHMIGem9FGkJlEt1OvhsF3Qwj40so0fLjwJ2SHIWEu7-4h70eAM_u6WoIqQ2zg23WHT4WsLb73w_Y7U2lY-zJSh7o-Dr-S_-Vjwc73nioZBMeuwRzTFzacY0F4PJJ-dEHYHu6g1DI9hsFY-Wybu_EMz_CY7wldPJvViSpB1ow4luyZLTBNG0Rie2PBlfi4_Im5S_zrzl5_mqvtq"/>
        </div>
      </div>

      <div className="flex-1 px-8 pt-10 pb-12 bg-white dark:bg-background-dark">
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Bienvenue</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Connectez-vous pour gérer vos projets.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2" htmlFor="email">Adresse email</label>
            <div className="relative">
              <span className="material-icons-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl"></span>
              <input id="email" name="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all dark:text-white placeholder:text-slate-400" placeholder="nom@universite.fr" required type="email" />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300" htmlFor="password">Mot de passe</label>
              <button type="button" className="text-sm font-medium text-primary hover:underline">Oublié ?</button>
            </div>
            <div className="relative">
              <span className="material-icons-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl"></span>
              <input id="password" name="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full pl-11 pr-12 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all dark:text-white placeholder:text-slate-400" placeholder="••••••••" required type="password" />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none" type="button">
                <span className="material-icons-outlined text-xl"></span>
              </button>
            </div>
          </div>

          <button className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-4 rounded-xl shadow-lg shadow-primary/30 transition-all flex items-center justify-center gap-2 mt-4" type="submit">
            <span>Se connecter</span>
            <span className="material-icons-outlined text-lg">login</span>
          </button>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-slate-200 dark:border-slate-700"></span>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white dark:bg-background-dark text-slate-500 uppercase tracking-wider text-xs">Accès rapide</span>
            </div>
          </div>

          <button type="button" className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-300 font-medium">
            <img alt="Google" className="w-5 h-5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDc_JSjrdYzCHfzPGrLWfshuhrz07wYPbONpfX4qQuypsa3MHG4pmUzHK1Ur7rAAmtoTVcnNA0l8PtaFeJHQqFSTHpR-rbVgou-7eeUXwXWxENhnU9DjZG9tlb1uu4rslwksljyK1w1egu2vZj-IuwXAYZB2DH4_SmfLIFvJ8Ot7AwUKJhHtTLOjd272sOxivnp3JFiZsDTIKdXIkY7FkY_P9wvpzd_rF32HvC77joFkCUxPIZYtvs8w7w2pKRUypeoQayjB0UE"/>
            Continuer avec Google
          </button>
        </form>

        <div className="mt-10 text-center">
          <p className="text-slate-500 dark:text-slate-400 text-sm">Pas encore de compte ? <button type="button" className="text-primary font-bold hover:underline ml-1">S'inscrire</button></p>
        </div>
      </div>

      <div className="h-8 w-full flex items-end justify-center pb-2">
        <div className="w-32 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
      </div>

      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden opacity-50 dark:opacity-20 hidden lg:block">
        <svg className="absolute top-0 left-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
          <defs>
            <linearGradient id="grad1" x1="0%" x2="100%" y1="0%" y2="100%">
              <stop offset="0%" style={{stopColor: 'var(--primary)', stopOpacity: 0.1}} />
              <stop offset="100%" style={{stopColor: 'transparent', stopOpacity: 0}} />
            </linearGradient>
          </defs>
          <circle cx="10" cy="10" fill="url(#grad1)" r="40"></circle>
          <circle cx="90" cy="90" fill="url(#grad1)" r="30"></circle>
        </svg>
      </div>
    </main>
  );
};

export default Login;
