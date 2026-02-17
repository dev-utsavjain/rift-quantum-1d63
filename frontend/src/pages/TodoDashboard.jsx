import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/60 backdrop-blur-xl border-b border-slate-200/60">
      <div className="container mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center">
            <Icon name="CheckCircle" className="w-5 h-5 text-indigo-600" />
          </div>
          <h1 className="text-xl font-semibold text-slate-900">TaskFlow</h1>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-sm font-medium text-slate-700 hover:text-indigo-600 transition-colors">Dashboard</Link>
        </nav>
      </div>
    </header>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-200/60">
      <div className="container mx-auto px-4 md:px-6 py-8">
        <div className="flex items-center justify-between text-sm text-slate-500">
          <p>© 2024 TaskFlow. Built with React & Tailwind.</p>
          <div className="flex items-center gap-4">
            <button className="hover:text-indigo-600 transition-colors">GitHub</button>
            <button className="hover:text-indigo-600 transition-colors">Docs</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

const TodoItem = ({ todo, onToggle, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleSave = () => {
    if (editText.trim()) {
      onEdit(todo.id, editText.trim());
      setIsEditing(false);
    }
  };

  return (
    <div className="group flex items-center gap-4 p-4 bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300">
      <button
        onClick={() => onToggle(todo.id)}
        className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all duration-300 ${
          todo.completed
            ? 'bg-indigo-600 border-indigo-600'
            : 'bg-white border-slate-300 hover:border-indigo-400'
        }`}
      >
        {todo.completed && <Icon name="Check" className="w-4 h-4 text-white" />}
      </button>

      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSave()}
          onBlur={handleSave}
          autoFocus
          className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      ) : (
        <span
          className={`flex-1 text-slate-800 ${todo.completed ? 'line-through opacity-60' : ''}`}
        >
          {todo.text}
        </span>
      )}

      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all duration-300"
        >
          <Icon name="Edit2" className="w-4 h-4" />
        </button>
        <button
          onClick={() => onDelete(todo.id)}
          className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-300"
        >
          <Icon name="Trash2" className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

const FilterButton = ({ active, count, label, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
        active
          ? 'bg-indigo-600 text-white shadow-md'
          : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
      }`}
    >
      {label} <span className="ml-1 text-xs opacity-70">({count})</span>
    </button>
  );
};

const TodoDashboard = () => {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Complete the project proposal', completed: false },
    { id: 2, text: 'Review pull requests', completed: true },
    { id: 3, text: 'Update documentation', completed: false },
    { id: 4, text: 'Schedule team meeting', completed: false },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all');

  const addTodo = () => {
    if (inputValue.trim()) {
      const newTodo = {
        id: Date.now(),
        text: inputValue.trim(),
        completed: false,
      };
      setTodos([...todos, newTodo]);
      setInputValue('');
      // TODO: connect API endpoint /api/todos [POST]
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
    // TODO: connect API endpoint /api/todos/:id [PUT]
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
    // TODO: connect API endpoint /api/todos/:id [DELETE]
  };

  const editTodo = (id, newText) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    ));
    // TODO: connect API endpoint /api/todos/:id [PUT]
  };

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = todos.filter(todo => !todo.completed).length;
  const completedCount = todos.filter(todo => todo.completed).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50">
      <Header />
      <main className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <section className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-4">Stay organized</h2>
            <p className="text-lg text-slate-600 max-w-prose mx-auto">A clean, modern todo dashboard to keep track of your daily tasks with ease.</p>
          </div>

          <div className="bg-white/70 backdrop-blur-xl rounded-2xl border border-slate-200/60 shadow-lg p-6 md:p-8">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addTodo()}
                placeholder="Add a new task..."
                className="flex-1 px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300"
              />
              <button
                onClick={addTodo}
                className="px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 active:scale-95 transition-all duration-300 font-medium flex items-center gap-2"
              >
                <Icon name="Plus" className="w-5 h-5" />
                Add Task
              </button>
            </div>

            <div className="flex flex-wrap gap-3 mb-6">
              <FilterButton
                active={filter === 'all'}
                count={todos.length}
                label="All"
                onClick={() => setFilter('all')}
              />
              <FilterButton
                active={filter === 'active'}
                count={activeCount}
                label="Active"
                onClick={() => setFilter('active')}
              />
              <FilterButton
                active={filter === 'completed'}
                count={completedCount}
                label="Completed"
                onClick={() => setFilter('completed')}
              />
            </div>

            <div className="space-y-3">
              {filteredTodos.length === 0 ? (
                <div className="text-center py-12">
                  <Icon name="ClipboardList" className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500">No tasks here. Add one to get started!</p>
                </div>
              ) : (
                filteredTodos.map(todo => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={toggleTodo}
                    onDelete={deleteTodo}
                    onEdit={editTodo}
                  />
                ))
              )}
            </div>

            {todos.length > 0 && (
              <div className="mt-6 pt-6 border-t border-slate-200 flex items-center justify-between text-sm text-slate-600">
                <span>{activeCount} {activeCount === 1 ? 'item' : 'items'} left</span>
                {completedCount > 0 && (
                  <button
                    onClick={clearCompleted}
                    className="text-indigo-600 hover:text-indigo-700 font-medium transition-colors"
                  >
                    Clear completed
                  </button>
                )}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default TodoDashboard;