import React, { useState, useEffect } from 'react';
import { Search, ChevronRight, Server, Database, Shield, Globe, HardDrive, Layout, Terminal, Code, Cpu } from 'lucide-react';

const categoryIcons = {
  Compute: <Server className="w-4 h-4" />,
  Storage: <HardDrive className="w-4 h-4" />,
  Database: <Database className="w-4 h-4" />,
  Networking: <Globe className="w-4 h-4" />,
  Security: <Shield className="w-4 h-4" />,
  Management: <Terminal className="w-4 h-4" />,
  Integration: <Code className="w-4 h-4" />,
  default: <Cpu className="w-4 h-4" />
};

// Helper function to highlight English technical terms mixed in Thai text
const formatText = (text) => {
  if (!text) return null;
  // Match English words, numbers, and common technical characters
  const regex = /([a-zA-Z0-9-()\/_]+(?:\s+[a-zA-Z0-9-()\/_]+)*)/g;
  const parts = text.split(regex);
  
  return parts.map((part, i) => {
    if (regex.test(part) && /[a-zA-Z]/.test(part)) {
      return (
        <span key={i} className="font-mono text-sm px-1 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 mx-0.5">
          {part}
        </span>
      );
    }
    return <span key={i}>{part}</span>;
  });
};

function App() {
  const [services, setServices] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedService, setSelectedService] = useState(null);
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    fetch('/data/aws-services.json')
      .then(res => res.json())
      .then(data => {
        setServices(data);
        if (data.length > 0) {
          setSelectedService(data[0]);
        }
      })
      .catch(err => console.error("Error loading services:", err));
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const filteredServices = services.filter(service => 
    service.serviceName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const categories = [...new Set(services.map(s => s.category))];

  return (
    <div className="flex flex-col h-screen overflow-hidden transition-colors duration-200">
      {/* Top Navbar */}
      <nav className="h-16 flex items-center justify-between px-6 border-b bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 z-10 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-orange-500 flex items-center justify-center text-white font-bold text-xl">
            A
          </div>
          <h1 className="font-bold text-lg hidden sm:block">AWS SAA-C03 Prep</h1>
        </div>
        
        <div className="flex-1 max-w-xl mx-4">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search services (e.g. EC2, S3)..." 
              className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-full py-2 pl-10 pr-4 focus:ring-2 focus:ring-orange-500 focus:outline-none text-sm transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <button 
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </nav>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 border-r border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 overflow-y-auto hidden md:block shrink-0">
          <div className="p-4">
            {categories.map(category => (
              <div key={category} className="mb-6">
                <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                  {categoryIcons[category] || categoryIcons.default}
                  {category}
                </h2>
                <ul className="space-y-1">
                  {filteredServices.filter(s => s.category === category).map(service => (
                    <li key={service.serviceName}>
                      <button
                        onClick={() => setSelectedService(service)}
                        className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                          selectedService?.serviceName === service.serviceName 
                            ? 'bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400 font-medium' 
                            : 'hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {service.serviceName}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-white dark:bg-slate-950 p-4 md:p-8">
          {selectedService ? (
            <div className="max-w-4xl mx-auto pb-20">
              <div className="flex items-center gap-2 text-sm text-orange-500 font-medium mb-2">
                {categoryIcons[selectedService.category] || categoryIcons.default}
                {selectedService.category} <ChevronRight className="w-4 h-4" /> {selectedService.serviceName}
              </div>
              <h1 className="text-4xl font-extrabold mb-8 text-slate-900 dark:text-white tracking-tight">
                {selectedService.serviceName}
              </h1>

              {/* Purpose Box */}
              <div className="bg-gradient-to-r from-orange-500/10 to-orange-500/5 border border-orange-500/20 rounded-xl p-6 mb-8">
                <h3 className="text-lg font-bold text-orange-600 dark:text-orange-400 mb-4 flex items-center gap-2">
                  <span className="bg-orange-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">?</span>
                  Core Purpose
                </h3>
                <ul className="space-y-3">
                  {selectedService.purpose.map((p, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 shrink-0"></div>
                      <p className="leading-relaxed font-sans">{formatText(p)}</p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Architecture Diagram */}
              <div className="mb-10">
                <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm bg-slate-100 dark:bg-slate-900 flex justify-center p-4">
                  <img 
                    src={selectedService.imageUrl.replace('[Service+Name]', selectedService.serviceName.replace(/ /g, '+'))} 
                    alt={`${selectedService.serviceName} Architecture`}
                    className="max-w-full h-auto rounded-lg object-contain shadow-sm"
                  />
                </div>
                <p className="text-center text-sm text-slate-500 mt-3 italic">{selectedService.imageCaption}</p>
              </div>

              {/* Use Cases */}
              <div className="mb-10">
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
                  <Layout className="w-6 h-6 text-indigo-500" />
                  Real-World Use Cases
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedService.useCases.map((uc, i) => (
                    <div key={i} className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 hover:border-indigo-500/50 transition-colors">
                      <div className="flex gap-3">
                        <div className="text-indigo-500 mt-1 shrink-0">
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">{formatText(uc)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pros and Cons */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-emerald-700 dark:text-emerald-400 mb-4 flex items-center gap-2">
                    <span className="bg-emerald-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs">✓</span>
                    Pros / Advantages
                  </h3>
                  <ul className="space-y-3">
                    {selectedService.pros.map((pro, i) => (
                      <li key={i} className="flex gap-2 text-sm text-slate-700 dark:text-slate-300">
                        <span className="text-emerald-500 shrink-0">•</span>
                        <span className="leading-relaxed">{formatText(pro)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-red-700 dark:text-red-400 mb-4 flex items-center gap-2">
                    <span className="bg-red-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs">✕</span>
                    Cons / Limitations
                  </h3>
                  <ul className="space-y-3">
                    {selectedService.cons.map((con, i) => (
                      <li key={i} className="flex gap-2 text-sm text-slate-700 dark:text-slate-300">
                        <span className="text-red-500 shrink-0">•</span>
                        <span className="leading-relaxed">{formatText(con)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Compare */}
              {selectedService.compare && selectedService.compare.length > 0 && (
                <div className="mb-10">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                    </svg>
                    Comparisons
                  </h3>
                  <div className="bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800">
                    {selectedService.compare.map((comp, i) => (
                      <div key={i} className="p-4 text-sm text-slate-700 dark:text-slate-300">
                        <span className="font-mono bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300 px-2 py-0.5 rounded mr-2 inline-block mb-1">
                          VS
                        </span>
                        <span className="leading-relaxed">{formatText(comp)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Cost & Performance */}
              <div className="bg-blue-50 dark:bg-blue-950/30 border-l-4 border-blue-500 rounded-r-lg p-6">
                <h3 className="text-lg font-bold text-blue-800 dark:text-blue-400 mb-4 flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Cost & Performance Tips
                </h3>
                <ul className="space-y-2">
                  {selectedService.costPerformance.map((tip, i) => (
                    <li key={i} className="flex gap-3 text-sm text-blue-900 dark:text-blue-200">
                      <div className="mt-1 shrink-0 text-blue-500">★</div>
                      <p className="leading-relaxed">{formatText(tip)}</p>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-slate-400">
              {searchQuery ? "No services match your search." : "Loading services..."}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
