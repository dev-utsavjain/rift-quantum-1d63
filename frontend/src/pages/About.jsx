import React, { useState } from 'react';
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
          <Link to="/about" className="text-sm font-medium text-slate-700 hover:text-indigo-600 transition-colors">About</Link>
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

const FeatureCard = ({ icon, title, text }) => {
  return (
    <div className="bg-white/70 backdrop-blur-xl rounded-2xl border border-slate-200/60 p-6 shadow-sm hover:shadow-lg transition-all duration-300">
      <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-4">
        <Icon name={icon} className="w-6 h-6 text-indigo-600" />
      </div>
      <h3 className="text-lg font-semibold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-600">{text}</p>
    </div>
  );
};

const StepCard = ({ number, title, text }) => {
  return (
    <div className="flex gap-4">
      <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm">{number}</div>
      <div>
        <h3 className="text-lg font-semibold text-slate-900 mb-1">{title}</h3>
        <p className="text-slate-600">{text}</p>
      </div>
    </div>
  );
};

const About = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: connect API endpoint /api/contact [POST]
    alert('Thank you! We\'ll be in touch soon.');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50">
      <Header />
      <main className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <section className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">Your tasks, perfectly organized</h1>
              <p className="text-lg text-slate-600 mb-8 max-w-prose">
                TaskFlow is a minimalist todo dashboard designed to help you focus on what matters. Clean interface, powerful features, zero distractions.
              </p>
              <div className="flex gap-4">
                <Link
                  to="/"
                  className="px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 active:scale-95 transition-all duration-300 font-medium flex items-center gap-2"
                >
                  <Icon name="Rocket" className="w-5 h-5" />
                  Get Started
                </Link>
                <a
                  href="#features"
                  className="px-6 py-3 bg-white text-slate-700 border border-slate-200 rounded-xl hover:bg-slate-50 active:scale-95 transition-all duration-300 font-medium"
                >
                  Learn More
                </a>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop&auto=format"
                alt="TaskFlow Dashboard Screenshot"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/1200x800/1a1a2e/eaeaea?text=Dashboard';
                }}
              />
            </div>
          </div>

          <section id="features" className="mb-24">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Built for productivity</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">Everything you need to manage tasks efficiently—nothing you don't.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <FeatureCard icon="PlusCircle" title="Quick Add" text="Add tasks in seconds with our streamlined input." />
              <FeatureCard icon="Edit3" title="Inline Edit" text="Double-click any task to edit text on the spot." />
              <FeatureCard icon="Filter" title="Smart Filters" text="Focus on active, completed, or all tasks instantly." />
              <FeatureCard icon="Smartphone" title="Fully Responsive" text="Works beautifully on mobile, tablet, and desktop." />
            </div>
          </section>

          <section className="mb-24">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">How it works</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">Three simple steps to master your day.</p>
            </div>
            <div className="max-w-3xl mx-auto space-y-8">
              <StepCard number={1} title="Add your tasks" text="Type into the input field and hit Enter or click Add. Your task appears instantly." />
              <StepCard number={2} title="Stay organized" text="Use filters to view active or completed tasks. Mark items done with a single click." />
              <StepCard number={3} title="Edit & delete" text="Hover any task to reveal edit or delete options. Double-click to rename inline." />
            </div>
          </section>

          <section>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Get in touch</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">Questions, feedback, or feature requests? We'd love to hear from you.</p>
            </div>
            <div className="max-w-2xl mx-auto bg-white/70 backdrop-blur-xl rounded-2xl border border-slate-200/60 p-8 shadow-lg">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300"
                    placeholder="Tell us anything..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 active:scale-95 transition-all duration-300 font-medium flex items-center justify-center gap-2"
                >
                  <Icon name="Send" className="w-5 h-5" />
                  Send Message
                </button>
              </form>
              <div className="mt-8 pt-6 border-t border-slate-200 text-center">
                <p className="text-sm text-slate-600">Or email us directly at</p>
                <a href="mailto:hello@taskflow.app" className="text-indigo-600 hover:text-indigo-700 font-medium">hello@taskflow.app</a>
              </div>
            </div>
          </section>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;