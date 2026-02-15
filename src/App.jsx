import React, { useState, useEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Trash2,
  CheckCircle2,
  Circle,
  Calendar,
  Search,
  Clock,
  LayoutGrid,
  List,
  Moon,
  Sun,
  Flame,
} from "lucide-react";

/**
 * Modern Productivity Todo Application
 * Features: Dark Mode, LocalStorage, Framer Motion, Categorization, Search, Stats
 */

export default function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("zen-todo-v1");
    return saved ? JSON.parse(saved) : [];
  });
  const [inputValue, setInputValue] = useState("");
  const [filter, setFilter] = useState("all"); // all, active, completed
  const [searchQuery, setSearchQuery] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [category, setCategory] = useState("Personal");

  useEffect(() => {
    localStorage.setItem("zen-todo-v1", JSON.stringify(todos));
  }, [todos]);

  const stats = useMemo(
    () => ({
      total: todos.length,
      completed: todos.filter((t) => t.completed).length,
      pending: todos.filter((t) => !t.completed).length,
      streak:
        todos.filter((t) => t.completed).length > 0
          ? Math.floor(Math.random() * 5) + 1
          : 0, // Mock streak logic
    }),
    [todos],
  );

  const filteredTodos = todos.filter((todo) => {
    const matchesFilter =
      filter === "all"
        ? true
        : filter === "completed"
          ? todo.completed
          : !todo.completed;
    const matchesSearch = todo.text
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const addTodo = useCallback(
    (e) => {
      e.preventDefault();
      if (!inputValue.trim()) return;

      const newTodo = {
        id: Date.now(),
        text: inputValue.trim(),
        completed: false,
        category,
        createdAt: new Date().toISOString(),
      };

      setTodos((prev) => [newTodo, ...prev]);
      setInputValue("");
    },
    [inputValue, category],
  );

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  return (
    <div className={`${isDarkMode ? "dark" : ""}`}>
      <div className="min-h-screen bg-slate-50 dark:bg-[#0f172a] text-slate-900 dark:text-slate-100 transition-colors duration-300 font-sans p-4 md:p-8">
        <main className="max-w-4xl mx-auto">
          {/* Header Section */}
          <header className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
            <div>
              <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-4xl font-black tracking-tight bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent"
              >
                ZEN FLOW
              </motion.h1>
              <p className="text-slate-500 dark:text-slate-400 mt-1">
                Design your day, master your time.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-3 rounded-2xl bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700 hover:scale-105 transition-transform"
              >
                {isDarkMode ? (
                  <Sun size={20} className="text-yellow-400" />
                ) : (
                  <Moon size={20} className="text-indigo-600" />
                )}
              </button>
              <div className="flex flex-col items-end px-4 py-2 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  Efficiency
                </span>
                <span className="text-xl font-mono font-bold text-indigo-500">
                  {stats.total > 0
                    ? Math.round((stats.completed / stats.total) * 100)
                    : 0}
                  %
                </span>
              </div>
            </div>
          </header>

          {/* Stats Grid */}
          <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              {
                label: "Total Tasks",
                value: stats.total,
                icon: <LayoutGrid size={18} />,
                color: "text-blue-500",
              },
              {
                label: "Pending",
                value: stats.pending,
                icon: <Clock size={18} />,
                color: "text-amber-500",
              },
              {
                label: "Completed",
                value: stats.completed,
                icon: <CheckCircle2 size={18} />,
                color: "text-emerald-500",
              },
              {
                label: "Streak",
                value: stats.streak,
                icon: <Flame size={18} />,
                color: "text-orange-500",
              },
            ].map((stat, i) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                key={stat.label}
                className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm"
              >
                <div className={`${stat.color} mb-2`}>{stat.icon}</div>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-xs text-slate-500 font-medium uppercase">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </section>

          {/* Input & Filters */}
          <section className="space-y-6">
            <form onSubmit={addTodo} className="relative group">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="What's your next focus?"
                className="w-full h-16 pl-6 pr-32 rounded-3xl bg-white dark:bg-slate-800 border-2 border-transparent focus:border-indigo-500 outline-none shadow-xl transition-all text-lg placeholder:text-slate-400 dark:text-white"
              />
              <div className="absolute right-2 top-2 bottom-2 flex gap-2">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="hidden md:block bg-slate-100 dark:bg-slate-700 px-3 rounded-2xl text-xs font-bold border-none outline-none cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                >
                  <option>Personal</option>
                  <option>Work</option>
                  <option>Idea</option>
                </select>
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 rounded-2xl flex items-center gap-2 font-bold transition-all hover:shadow-lg active:scale-95"
                >
                  <Plus size={20} />
                  <span className="hidden sm:inline">Add</span>
                </button>
              </div>
            </form>

            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white/50 dark:bg-slate-800/50 p-2 rounded-2xl backdrop-blur-sm">
              <div className="flex gap-1 p-1 bg-slate-200 dark:bg-slate-900 rounded-xl w-full sm:w-auto">
                {["all", "active", "completed"].map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`flex-1 sm:flex-none px-6 py-2 rounded-lg text-sm font-bold capitalize transition-all ${
                      filter === f
                        ? "bg-white dark:bg-slate-700 shadow-sm text-indigo-600 dark:text-indigo-400"
                        : "text-slate-500 hover:text-slate-700"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  size={16}
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search tasks..."
                  className="w-full pl-10 pr-4 py-2 bg-transparent border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 ring-indigo-500/20 outline-none text-sm transition-all"
                />
              </div>
            </div>
          </section>

          {/* Todo List */}
          <section className="mt-8 space-y-3">
            <AnimatePresence mode="popLayout">
              {filteredTodos.map((todo) => (
                <motion.div
                  key={todo.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{
                    opacity: 0,
                    scale: 0.9,
                    transition: { duration: 0.2 },
                  }}
                  className={`group flex items-center justify-between p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all ${todo.completed ? "opacity-60" : ""}`}
                >
                  <div className="flex items-center gap-4 flex-1">
                    <button
                      onClick={() => toggleTodo(todo.id)}
                      className="text-indigo-500 transition-transform active:scale-90"
                    >
                      {todo.completed ? (
                        <CheckCircle2 size={24} />
                      ) : (
                        <Circle
                          size={24}
                          className="text-slate-300 dark:text-slate-600"
                        />
                      )}
                    </button>
                    <div className="flex flex-col">
                      <span
                        className={`text-lg font-medium transition-all ${todo.completed ? "line-through text-slate-400" : "text-slate-700 dark:text-slate-200"}`}
                      >
                        {todo.text}
                      </span>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-tighter px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400">
                          {todo.category}
                        </span>
                        <span className="flex items-center gap-1 text-[10px] text-slate-400">
                          <Calendar size={10} />
                          {new Date(todo.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 size={20} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>

            {filteredTodos.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20 bg-slate-200/20 dark:bg-slate-800/20 rounded-[40px] border-2 border-dashed border-slate-200 dark:border-slate-800"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-white dark:bg-slate-800 rounded-full shadow-lg">
                    <List size={40} className="text-slate-300" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-400">
                  Your flow is clear
                </h3>
                <p className="text-slate-500 text-sm">
                  Add a new task to get started
                </p>
              </motion.div>
            )}
          </section>

          {/* Footer Info */}
          <footer className="mt-12 text-center text-slate-400 text-sm">
            <p>© 2026 Zen Flow Productivity. Built for excellence.</p>
          </footer>
        </main>
      </div>
    </div>
  );
}
