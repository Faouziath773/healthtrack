import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus, BarChart3 } from 'lucide-react';
import { ComparisonChart } from '../charts/ComparisonChart';
import { useTimeComparison } from '../../hooks/useTimeComparison';

export const InsightsSection = ({ history, currentData }) => {
  // Vérifications de sécurité
  if (!history || !currentData) {
    return null;
  }

  const comparisons = useTimeComparison(history, currentData);

  // Préparer les données pour les graphiques comparatifs
  const prepareChartData = (metricKey) => {
    if (!history || history.length < 10) return [];

    // Prendre les 20 dernières valeurs
    const recent = history.slice(-20);
    const previous = history.slice(-40, -20);

    return recent.map((item, index) => {
      const prevItem = previous[index] || previous[previous.length - 1] || null;
      return {
        time: new Date(item.timestamp).toLocaleTimeString('fr-FR', {
          hour: '2-digit',
          minute: '2-digit',
        }),
        current: item[metricKey] || 0,
        previous: prevItem ? (prevItem[metricKey] || 0) : null,
      };
    });
  };

  const heartRateData = useMemo(() => prepareChartData('heartRate'), [history]);
  const temperatureData = useMemo(() => prepareChartData('temperature'), [history]);

  const getTrendIcon = (trend) => {
    if (trend > 0) return <TrendingUp className="w-4 h-4 text-red-alert" />;
    if (trend < 0) return <TrendingDown className="w-4 h-4 text-green-normal" />;
    return <Minus className="w-4 h-4 text-dark-text-muted" />;
  };

  const metrics = [
    {
      key: 'heartRate',
      label: 'Fréquence Cardiaque',
      value: currentData.heartRate,
      unit: ' bpm',
      trend: comparisons.heartRate.trend,
      color: '#f87171',
      domain: [50, 120],
    },
    {
      key: 'temperature',
      label: 'Température',
      value: currentData.temperature,
      unit: '°C',
      trend: comparisons.temperature.trend,
      color: '#60a5fa',
      domain: [35.5, 38],
    },
    {
      key: 'oxygen',
      label: 'Saturation O₂',
      value: currentData.oxygen,
      unit: '%',
      trend: comparisons.oxygen.trend,
      color: '#4ade80',
      domain: [90, 100],
    },
    {
      key: 'stressScore',
      label: 'Stress Score',
      value: currentData.stressScore,
      unit: '',
      trend: comparisons.stressScore.trend,
      color: '#fbbf24',
      domain: [0, 100],
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <BarChart3 className="w-6 h-6 text-primary-500" />
        <div>
          <h2 className="text-2xl font-display font-bold text-dark-text">Insights & Tendances</h2>
          <p className="text-dark-text-muted text-sm">Comparaisons temporelles et analyses</p>
        </div>
      </div>

      {/* Résumé des tendances */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric) => (
          <motion.div
            key={metric.key}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="card"
          >
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-dark-text-muted">{metric.label}</p>
              {getTrendIcon(metric.trend)}
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-dark-text">{metric.value}</span>
              <span className="text-sm text-dark-text-muted">{metric.unit}</span>
            </div>
            {metric.trend !== 0 && (
              <div className="mt-2 flex items-center gap-1 text-xs">
                <span className={metric.trend > 0 ? 'text-red-alert' : 'text-green-normal'}>
                  {metric.trend > 0 ? '↑' : '↓'} {Math.abs(metric.trend)}%
                </span>
                <span className="text-dark-text-muted">vs période précédente</span>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Graphiques comparatifs */}
      {heartRateData.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ComparisonChart
            title="Fréquence Cardiaque - Comparaison"
            data={heartRateData}
            color="#f87171"
            unit=" bpm"
            domain={[50, 120]}
          />
          <ComparisonChart
            title="Température - Comparaison"
            data={temperatureData}
            color="#60a5fa"
            unit="°C"
            domain={[35.5, 38]}
          />
        </div>
      )}
    </div>
  );
};

