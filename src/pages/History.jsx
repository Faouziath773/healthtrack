import { useState } from 'react';
import { PageTransition } from '../components/common/PageTransition';
import { motion } from 'framer-motion';
import historyData from '../data/historyData.json';
import { AdvancedStats } from '../components/statistics/AdvancedStats';
import { Calendar, Heart, Thermometer, Wind, Activity, Download } from 'lucide-react';

export const History = () => {
  const [filter, setFilter] = useState('all'); // all, week, month, year

  const getStatusColor = (status) => {
    switch (status) {
      case 'alert':
        return 'bg-red-alert/20 text-red-alert border-red-alert/30';
      case 'warning':
        return 'bg-orange-warning/20 text-orange-warning border-orange-warning/30';
      default:
        return 'bg-green-normal/20 text-green-normal border-green-normal/30';
    }
  };

  const filterData = (data) => {
    const now = new Date();
    const filtered = data.filter((item) => {
      const itemDate = new Date(item.date);
      switch (filter) {
        case 'week':
          const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          return itemDate >= weekAgo;
        case 'month':
          const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
          return itemDate >= monthAgo;
        case 'year':
          const yearAgo = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
          return itemDate >= yearAgo;
        default:
          return true;
      }
    });
    return filtered;
  };

  const handleExportCSV = () => {
    // Simulation d'export CSV
    const filtered = filterData(historyData);
    const headers = ['Date', 'Heart Rate (BPM)', 'Temperature (°C)', 'Oxygen (%)', 'Stress Score', 'Status'];
    const rows = filtered.map((item) => [
      new Date(item.date).toLocaleString('fr-FR'),
      item.heartRate,
      item.temperature,
      item.oxygen,
      item.stressScore || 'N/A',
      item.status,
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map((row) => row.join(',')),
    ].join('\n');

    // Simulation : créer un blob et déclencher le téléchargement
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `healthtrack-export-${filter}-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredData = filterData(historyData);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <PageTransition>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-display font-bold text-dark-text mb-2">
            Historique
          </h1>
          <p className="text-dark-text-muted">
            Consultation de vos données de santé passées
          </p>
        </div>

        {/* Filtres et Export */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'all'
                  ? 'bg-green-normal text-white'
                  : 'bg-dark-card text-dark-text-muted hover:bg-dark-surface'
              }`}
            >
              Tout
            </button>
            <button
              onClick={() => setFilter('week')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'week'
                  ? 'bg-green-normal text-white'
                  : 'bg-dark-card text-dark-text-muted hover:bg-dark-surface'
              }`}
            >
              Semaine
            </button>
            <button
              onClick={() => setFilter('month')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'month'
                  ? 'bg-green-normal text-white'
                  : 'bg-dark-card text-dark-text-muted hover:bg-dark-surface'
              }`}
            >
              Mois
            </button>
            <button
              onClick={() => setFilter('year')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'year'
                  ? 'bg-green-normal text-white'
                  : 'bg-dark-card text-dark-text-muted hover:bg-dark-surface'
              }`}
            >
              Année
            </button>
          </div>
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 px-4 py-2 bg-dark-card hover:bg-dark-surface rounded-lg border border-dark-border text-dark-text transition-colors"
          >
            <Download className="w-4 h-4" />
            <span className="text-sm font-medium">Export CSV</span>
          </button>
        </div>

        {/* Statistiques Avancées */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <AdvancedStats
            data={filteredData}
            metric="heartRate"
            label="Fréquence Cardiaque"
            unit=" bpm"
            icon={Heart}
          />
          <AdvancedStats
            data={filteredData}
            metric="temperature"
            label="Température"
            unit="°C"
            icon={Thermometer}
          />
          <AdvancedStats
            data={filteredData}
            metric="oxygen"
            label="Saturation O₂"
            unit="%"
            icon={Wind}
          />
          <AdvancedStats
            data={filteredData}
            metric="stressScore"
            label="Stress Score"
            unit=""
            icon={Activity}
          />
        </div>

        {/* Stats Summary (moyennes simples) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="card">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-red-alert/10 rounded-xl">
                <Heart className="w-6 h-6 text-red-alert" />
              </div>
              <div>
                <p className="text-sm text-dark-text-muted">Moyenne FC</p>
                <p className="text-2xl font-bold text-dark-text">
                  {Math.round(
                    filteredData.reduce((sum, item) => sum + item.heartRate, 0) /
                      (filteredData.length || 1)
                  )}
                  <span className="text-sm text-dark-text-muted ml-1">bpm</span>
                </p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-blue-info/10 rounded-xl">
                <Thermometer className="w-6 h-6 text-blue-info" />
              </div>
              <div>
                <p className="text-sm text-dark-text-muted">Moyenne Temp</p>
                <p className="text-2xl font-bold text-dark-text">
                  {(
                    filteredData.reduce((sum, item) => sum + item.temperature, 0) /
                    (filteredData.length || 1)
                  ).toFixed(1)}
                  <span className="text-sm text-dark-text-muted ml-1">°C</span>
                </p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-green-normal/10 rounded-xl">
                <Wind className="w-6 h-6 text-green-normal" />
              </div>
              <div>
                <p className="text-sm text-dark-text-muted">Moyenne O₂</p>
                <p className="text-2xl font-bold text-dark-text">
                  {Math.round(
                    filteredData.reduce((sum, item) => sum + item.oxygen, 0) /
                      (filteredData.length || 1)
                  )}
                  <span className="text-sm text-dark-text-muted ml-1">%</span>
                </p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-orange-warning/10 rounded-xl">
                <Activity className="w-6 h-6 text-orange-warning" />
              </div>
              <div>
                <p className="text-sm text-dark-text-muted">Moyenne Stress</p>
                <p className="text-2xl font-bold text-dark-text">
                  {Math.round(
                    filteredData.reduce((sum, item) => sum + (item.stressScore || 0), 0) /
                      (filteredData.length || 1)
                  )}
                  <span className="text-sm text-dark-text-muted ml-1"></span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* History Table */}
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-dark-border">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-dark-text-muted">
                    Date & Heure
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-dark-text-muted">
                    FC (bpm)
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-dark-text-muted">
                    Temp (°C)
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-dark-text-muted">
                    O₂ (%)
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-dark-text-muted">
                    Stress
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-dark-text-muted">
                    Statut
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredData
                  .slice()
                  .reverse()
                  .map((item, index) => (
                    <motion.tr
                      key={item.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b border-dark-border/50 hover:bg-dark-surface/50 transition-colors"
                    >
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-dark-text-muted" />
                          <span className="text-dark-text text-sm">{formatDate(item.date)}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-dark-text font-medium">{item.heartRate}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-dark-text font-medium">{item.temperature}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-dark-text font-medium">{item.oxygen}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-dark-text font-medium">{item.stressScore || 'N/A'}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                            item.status
                          )}`}
                        >
                          {item.status === 'normal'
                            ? 'Normal'
                            : item.status === 'warning'
                            ? 'Attention'
                            : 'Alerte'}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

