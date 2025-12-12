import { useMemo } from 'react';

/**
 * Hook pour calculer les comparaisons temporelles
 * Compare les données actuelles avec les données d'hier, de la semaine dernière, etc.
 */
export const useTimeComparison = (history, currentData) => {
  const comparisons = useMemo(() => {
    if (!history || history.length === 0 || !currentData) {
      return {
        heartRate: { trend: 0, previous: null, current: 0 },
        temperature: { trend: 0, previous: null, current: 0 },
        oxygen: { trend: 0, previous: null, current: 0 },
        stressScore: { trend: 0, previous: null, current: 0 },
      };
    }

    // Calculer les moyennes pour différentes périodes
    const now = new Date();
    const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000);
    const twoHoursAgo = new Date(now.getTime() - 2 * 60 * 60 * 1000);

    // Données récentes (dernière heure)
    const recentData = history.filter(
      (item) => new Date(item.timestamp) >= oneHourAgo
    );

    // Données précédentes (heure d'avant)
    const previousData = history.filter(
      (item) => {
        const itemDate = new Date(item.timestamp);
        return itemDate >= twoHoursAgo && itemDate < oneHourAgo;
      }
    );

    // Calculer les moyennes
    const getAverage = (data, key) => {
      if (data.length === 0) return null;
      const sum = data.reduce((acc, item) => acc + (item[key] || 0), 0);
      return sum / data.length;
    };

    const getTrend = (current, previous) => {
      if (!previous || previous === 0) return 0;
      const change = ((current - previous) / previous) * 100;
      return Math.round(change * 10) / 10; // Arrondir à 1 décimale
    };

    const recentAvg = {
      heartRate: getAverage(recentData, 'heartRate') || currentData.heartRate,
      temperature: getAverage(recentData, 'temperature') || currentData.temperature,
      oxygen: getAverage(recentData, 'oxygen') || currentData.oxygen,
      stressScore: getAverage(recentData, 'stressScore') || currentData.stressScore,
    };

    const previousAvg = {
      heartRate: getAverage(previousData, 'heartRate'),
      temperature: getAverage(previousData, 'temperature'),
      oxygen: getAverage(previousData, 'oxygen'),
      stressScore: getAverage(previousData, 'stressScore'),
    };

    return {
      heartRate: {
        trend: getTrend(recentAvg.heartRate, previousAvg.heartRate),
        previous: previousAvg.heartRate,
        current: recentAvg.heartRate,
      },
      temperature: {
        trend: getTrend(recentAvg.temperature, previousAvg.temperature),
        previous: previousAvg.temperature,
        current: recentAvg.temperature,
      },
      oxygen: {
        trend: getTrend(recentAvg.oxygen, previousAvg.oxygen),
        previous: previousAvg.oxygen,
        current: recentAvg.oxygen,
      },
      stressScore: {
        trend: getTrend(recentAvg.stressScore, previousAvg.stressScore),
        previous: previousAvg.stressScore,
        current: recentAvg.stressScore,
      },
    };
  }, [history, currentData]);

  return comparisons;
};

