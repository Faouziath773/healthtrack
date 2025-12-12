import { PageTransition } from '../components/common/PageTransition';
import { StatCard } from '../components/cards/StatCard';
import { HeartRateChart } from '../components/charts/HeartRateChart';
import { TemperatureChart } from '../components/charts/TemperatureChart';
import { InsightsSection } from '../components/insights/InsightsSection';
import { useHealthData } from '../hooks/useHealthData';
import { useTimeComparison } from '../hooks/useTimeComparison';
import { Heart, Thermometer, Wind, Activity } from 'lucide-react';

export const Dashboard = () => {
  const { data, history, getStatus } = useHealthData();
  const comparisons = useTimeComparison(history, data);

  return (
    <PageTransition>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-display font-bold text-dark-text mb-2">
            Dashboard
          </h1>
          <p className="text-dark-text-muted">
            Vue d'ensemble de vos données de santé en temps réel
          </p>
        </div>

        {/* 4 Stats Cards avec tendances */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Heart Rate"
            value={data.heartRate}
            unit="BPM"
            icon={Heart}
            status={getStatus('heartRate')}
            trend={comparisons.heartRate.trend}
          />
          <StatCard
            title="Body Temperature"
            value={data.temperature}
            unit="°C"
            icon={Thermometer}
            status={getStatus('temperature')}
            trend={comparisons.temperature.trend}
          />
          <StatCard
            title="Oxygen Level"
            value={data.oxygen}
            unit="%"
            icon={Wind}
            status={getStatus('oxygen')}
            trend={comparisons.oxygen.trend}
          />
          <StatCard
            title="Stress Score"
            value={data.stressScore}
            unit=""
            icon={Activity}
            status={getStatus('stressScore')}
            trend={comparisons.stressScore.trend}
          />
        </div>

        {/* 2 Grands Graphiques */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <HeartRateChart data={history} />
          <TemperatureChart data={history} />
        </div>

        {/* Section Insights */}
        <InsightsSection history={history} currentData={data} />
      </div>
    </PageTransition>
  );
};

