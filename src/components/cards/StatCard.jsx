import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export const StatCard = ({ title, value, unit, icon: Icon, status = 'normal', trend }) => {
  const [isChanging, setIsChanging] = useState(false);
  const [prevValue, setPrevValue] = useState(value);

  useEffect(() => {
    if (value !== prevValue) {
      setIsChanging(true);
      setPrevValue(value);
      const timer = setTimeout(() => setIsChanging(false), 300);
      return () => clearTimeout(timer);
    }
  }, [value, prevValue]);

  const statusColors = {
    normal: 'text-green-normal',
    warning: 'text-orange-warning',
    alert: 'text-red-alert',
  };

  const statusBgColors = {
    normal: 'bg-green-normal/10',
    warning: 'bg-orange-warning/10',
    alert: 'bg-red-alert/10',
  };

  const statusDotColors = {
    normal: 'bg-green-normal',
    warning: 'bg-orange-warning',
    alert: 'bg-red-alert',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="card"
    >
      <div className="flex items-center justify-between">
        {/* Icône à gauche */}
        {Icon && (
          <div className={`p-4 rounded-xl ${statusBgColors[status]}`}>
            <Icon className={`w-7 h-7 ${statusColors[status]}`} />
          </div>
        )}

        {/* Contenu au centre */}
        <div className="flex-1 ml-4">
          <p className="text-dark-text-muted text-sm font-medium mb-2">{title}</p>
          <div className="flex items-baseline gap-2">
            <motion.h3
              key={value}
              initial={{ scale: 1.1, opacity: 0.7 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.2 }}
              className={`text-3xl font-bold text-dark-text ${isChanging ? 'value-changing' : ''}`}
            >
              {value}
            </motion.h3>
            {unit && <span className="text-lg text-dark-text-muted">{unit}</span>}
          </div>
        </div>

        {/* Pastille de statut à droite */}
        <div className="flex flex-col items-end gap-2">
          <div
            className={`w-3 h-3 rounded-full ${statusDotColors[status]} ${
              status === 'normal' ? 'animate-pulse-slow' : ''
            }`}
          />
          {trend && (
            <div className="flex items-center gap-1 text-xs">
              <span className={trend > 0 ? 'text-red-alert' : 'text-green-normal'}>
                {trend > 0 ? '↑' : '↓'}
              </span>
              <span className="text-dark-text-muted">{Math.abs(trend)}%</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

