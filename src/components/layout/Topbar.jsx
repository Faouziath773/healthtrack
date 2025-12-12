import { useState } from 'react';
import { Menu, ChevronDown, Activity, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePatient } from '../../hooks/usePatient';
import { useTheme } from '../../contexts/ThemeContext';

export const Topbar = ({ onMenuClick }) => {
  const { patients, selectedPatient, setSelectedPatientId } = usePatient();
  const { theme, toggleTheme } = useTheme();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-30 bg-dark-surface/80 backdrop-blur-lg border-b border-dark-border"
    >
      <div className="flex items-center justify-between px-6 py-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg hover:bg-dark-card transition-colors"
          aria-label="Menu"
        >
          <Menu className="w-6 h-6 text-dark-text" />
        </button>

        <div className="flex-1 flex items-center justify-center lg:justify-start lg:ml-6">
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-3 px-4 py-2 bg-dark-card rounded-lg hover:bg-dark-border/50 transition-colors border border-dark-border"
            >
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-green-normal" />
                <div className="text-left">
                  <p className="text-sm font-medium text-dark-text">{selectedPatient.name}</p>
                  <p className="text-xs text-dark-text-muted">{selectedPatient.device}</p>
                </div>
              </div>
              <ChevronDown className={`w-4 h-4 text-dark-text-muted transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {isDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setIsDropdownOpen(false)}
                  />
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 w-64 bg-dark-card rounded-lg border border-dark-border shadow-xl z-50"
                  >
                    <div className="p-2">
                      {patients.map((patient) => (
                        <button
                          key={patient.id}
                          onClick={() => {
                            setSelectedPatientId(patient.id);
                            setIsDropdownOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-lg transition-colors ${
                            selectedPatient.id === patient.id
                              ? 'bg-dark-surface'
                              : 'hover:bg-dark-surface/50'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <div
                              className={`w-2 h-2 rounded-full ${
                                patient.status === 'online'
                                  ? 'bg-green-normal'
                                  : 'bg-red-alert'
                              }`}
                            />
                            <div className="text-left">
                              <p className="text-sm font-medium text-dark-text">{patient.name}</p>
                              <p className="text-xs text-dark-text-muted">{patient.device}</p>
                            </div>
                          </div>
                          {selectedPatient.id === patient.id && (
                            <div className="w-2 h-2 bg-green-normal rounded-full" />
                          )}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="flex items-center gap-4 ml-auto">
          {/* Toggle Theme */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-dark-card hover:bg-dark-surface border border-dark-border transition-colors"
            aria-label="Toggle theme"
            title={theme === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre'}
          >
            {theme === 'dark' ? (
              <Sun className="w-5 h-5 text-dark-text" />
            ) : (
              <Moon className="w-5 h-5 text-dark-text" />
            )}
          </button>

          <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-dark-card rounded-lg border border-dark-border">
            <div
              className={`w-2 h-2 rounded-full ${
                selectedPatient.status === 'online'
                  ? 'bg-green-normal animate-pulse-slow'
                  : 'bg-red-alert'
              }`}
            />
            <span className="text-sm text-dark-text-muted">
              {selectedPatient.status === 'online' ? 'En ligne' : 'Hors ligne'}
            </span>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

