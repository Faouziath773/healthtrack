import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { motion } from 'framer-motion';

export const ComparisonChart = ({ title, data, color, unit, domain }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="card"
    >
      <h3 className="text-lg font-semibold text-dark-text mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#29292c" />
          <XAxis
            dataKey="time"
            stroke="#a3a3a3"
            style={{ fontSize: '12px' }}
            interval="preserveStartEnd"
          />
          <YAxis
            stroke="#a3a3a3"
            style={{ fontSize: '12px' }}
            domain={domain}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1c1c1e',
              border: '1px solid #29292c',
              borderRadius: '8px',
              color: '#e5e5e5',
            }}
            formatter={(value) => `${value}${unit}`}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="current"
            name="Aujourd'hui"
            stroke={color}
            strokeWidth={2}
            dot={{ fill: color, r: 4 }}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="previous"
            name="Période précédente"
            stroke="#6b7280"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={{ fill: '#6b7280', r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

