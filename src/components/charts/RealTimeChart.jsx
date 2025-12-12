import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

export const RealTimeChart = ({ data, title, color, unit, domain, dataKey }) => {
  // Formater les données pour le graphique (prendre les 30 dernières valeurs)
  const chartData = data.slice(-30).map((item, index) => ({
    time: new Date(item.timestamp).toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }),
    value: item[dataKey] || item.heartRate || item.temperature || item.oxygen || item.stressScore,
    index,
  }));

  // Dernière valeur pour l'animation
  const lastValue = chartData[chartData.length - 1]?.value || 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="card"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-dark-text">{title}</h3>
        <motion.div
          key={lastValue}
          initial={{ scale: 1.2, opacity: 0.5 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="text-2xl font-bold"
          style={{ color }}
        >
          {lastValue}{unit}
        </motion.div>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#29292c" />
          <XAxis
            dataKey="time"
            stroke="#a3a3a3"
            style={{ fontSize: '11px' }}
            interval="preserveStartEnd"
          />
          <YAxis
            stroke="#a3a3a3"
            style={{ fontSize: '11px' }}
            domain={domain}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1c1c1e',
              border: '1px solid #29292c',
              borderRadius: '8px',
              color: '#e5e5e5',
            }}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={3}
            dot={false}
            activeDot={{ r: 6, fill: color }}
            animationDuration={300}
          />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

