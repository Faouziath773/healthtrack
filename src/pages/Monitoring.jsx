import { PageTransition } from '../components/common/PageTransition';
import { useHealthData } from '../hooks/useHealthData';
import { RealTimeChart } from '../components/charts/RealTimeChart';
import { motion } from 'framer-motion';
import { Heart, Thermometer, Wind, Clock, Activity } from 'lucide-react';

export const Monitoring = () => {
  const { data, history, getStatus } = useHealthData(2000); // Mise à jour toutes les 2 secondes

  const metrics = [
    {
      key: 'heartRate',
      label: 'BPM',
      value: data.heartRate,
      unit: ' bpm',
      icon: Heart,
      color: '#f87171',
      bgColor: 'bg-red-alert/10',
      chartKey: 'heartRate',
      domain: [50, 120],
      alertThreshold: 110,
    },
    {
      key: 'oxygen',
      label: 'O₂',
      value: data.oxygen,
      unit: '%',
      icon: Wind,
      color: '#4ade80',
      bgColor: 'bg-green-normal/10',
      chartKey: 'oxygen',
      domain: [90, 100],
      alertThreshold: 92,
    },
    {
      key: 'temperature',
      label: 'Temp',
      value: data.temperature,
      unit: '°C',
      icon: Thermometer,
      color: '#60a5fa',
      bgColor: 'bg-blue-info/10',
      chartKey: 'temperature',
      domain: [35.5, 38],
    },
    {
      key: 'stressScore',
      label: 'Stress',
      value: data.stressScore,
      unit: '',
      icon: Activity,
      color: '#fbbf24',
      bgColor: 'bg-orange-warning/10',
      chartKey: 'stressScore',
      domain: [0, 100],
      alertThreshold: 80,
    },
  ];

  // Déterminer la couleur de la carte selon les seuils
  const getCardColor = (metric) => {
    const status = getStatus(metric.key);
    
    if (metric.key === 'heartRate' && data.heartRate > metric.alertThreshold) {
      return 'border-orange-warning bg-orange-warning/5';
    }
    if (metric.key === 'oxygen' && data.oxygen < metric.alertThreshold) {
      return 'border-red-alert bg-red-alert/5';
    }
    if (metric.key === 'stressScore' && data.stressScore > metric.alertThreshold) {
      return 'border-red-alert bg-red-alert/5';
    }
    
    if (status === 'alert') {
      return 'border-red-alert bg-red-alert/5';
    }
    if (status === 'warning') {
      return 'border-orange-warning bg-orange-warning/5';
    }
    return 'border-dark-border';
  };

  return (
    <PageTransition>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-display font-bold text-dark-text mb-2">
            Monitoring en Temps Réel
          </h1>
          <p className="text-dark-text-muted">
            Suivi en direct de vos paramètres vitaux - Mise à jour toutes les 2 secondes
          </p>
        </div>

        {/* Timestamp */}
        <div className="card flex items-center gap-3">
          <Clock className="w-5 h-5 text-green-normal" />
          <div>
            <p className="text-sm text-dark-text-muted">Dernière mise à jour</p>
            <p className="text-dark-text font-medium">
              {new Date(data.timestamp).toLocaleString('fr-FR', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
              })}
            </p>
          </div>
        </div>

        {/* Graphique principal animé */}
        <RealTimeChart
          data={history}
          title="Heart Rate"
          color="#f87171"
          unit=" bpm"
          domain={[50, 120]}
          dataKey="heartRate"
        />

        {/* Colonne d'infos en temps réel */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric) => {
            const status = getStatus(metric.key);
            const Icon = metric.icon;
            const cardColor = getCardColor(metric);

            return (
              <motion.div
                key={metric.key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`card border-2 transition-all duration-300 ${cardColor}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl ${metric.bgColor}`}>
                    <Icon className="w-6 h-6" style={{ color: metric.color }} />
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      status === 'normal'
                        ? 'bg-green-normal/20 text-green-normal'
                        : status === 'warning'
                        ? 'bg-orange-warning/20 text-orange-warning'
                        : 'bg-red-alert/20 text-red-alert'
                    }`}
                  >
                    {status === 'normal' ? 'Normal' : status === 'warning' ? 'Warning' : 'Alert'}
                  </span>
                </div>

                <div>
                  <p className="text-dark-text-muted text-sm mb-2">{metric.label}</p>
                  <motion.div
                    key={metric.value}
                    initial={{ scale: 1.1, x: 10 }}
                    animate={{ scale: 1, x: 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-baseline gap-2"
                  >
                    <span className="text-3xl font-bold text-dark-text">{metric.value}</span>
                    <span className="text-lg text-dark-text-muted">{metric.unit}</span>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </PageTransition>
  );
};

