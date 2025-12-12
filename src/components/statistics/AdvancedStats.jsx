import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUp, BarChart3, TrendingUp } from 'lucide-react';

export const AdvancedStats = ({ data, metric, label, unit, icon: Icon }) => {
  const stats = useMemo(() => {
    if (!data || data.length === 0) {
      return { min: 0, max: 0, avg: 0, median: 0 };
    }

    const values = data
      .map((item) => item[metric])
      .filter((val) => val !== null && val !== undefined)
      .sort((a, b) => a - b);

    if (values.length === 0) {
      return { min: 0, max: 0, avg: 0, median: 0 };
    }

    const min = values[0];
    const max = values[values.length - 1];
    const sum = values.reduce((acc, val) => acc + val, 0);
    const avg = sum / values.length;
    const median =
      values.length % 2 === 0
        ? (values[values.length / 2 - 1] + values[values.length / 2]) / 2
        : values[Math.floor(values.length / 2)];

    return {
      min: Number(min.toFixed(1)),
      max: Number(max.toFixed(1)),
      avg: Number(avg.toFixed(1)),
      median: Number(median.toFixed(1)),
    };
  }, [data, metric]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card"
    >
      <div className="flex items-center gap-3 mb-4">
        {Icon && (
          <div className="p-2 bg-primary-500/10 rounded-lg">
            <Icon className="w-5 h-5 text-primary-500" />
          </div>
        )}
        <div>
          <h3 className="font-semibold text-dark-text">{label}</h3>
          <p className="text-xs text-dark-text-muted">{data?.length || 0} mesures</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-dark-text-muted">
            <ArrowDown className="w-3 h-3" />
            <span>Minimum</span>
          </div>
          <p className="text-lg font-bold text-dark-text">
            {stats.min}
            {unit}
          </p>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-dark-text-muted">
            <ArrowUp className="w-3 h-3" />
            <span>Maximum</span>
          </div>
          <p className="text-lg font-bold text-dark-text">
            {stats.max}
            {unit}
          </p>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-dark-text-muted">
            <BarChart3 className="w-3 h-3" />
            <span>Moyenne</span>
          </div>
          <p className="text-lg font-bold text-dark-text">
            {stats.avg}
            {unit}
          </p>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-dark-text-muted">
            <TrendingUp className="w-3 h-3" />
            <span>Médiane</span>
          </div>
          <p className="text-lg font-bold text-dark-text">
            {stats.median}
            {unit}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

