import { useState, useEffect } from 'react';

// Seuils de santé
const THRESHOLDS = {
  heartRate: { min: 60, max: 100, alert: 110 },
  temperature: { min: 36.0, max: 37.5 },
  oxygen: { min: 95, max: 100, alert: 92 },
  stressScore: { min: 0, max: 40, warning: 70, alert: 80 },
};

// Fonction pour générer une valeur réaliste avec variation
const generateValue = (base, min, max, variation = 0.1) => {
  const change = (Math.random() - 0.5) * 2 * variation * (max - min);
  const newValue = base + change;
  return Math.max(min, Math.min(max, newValue));
};

export const useHealthData = (intervalMs = 2000) => {
  const [data, setData] = useState({
    heartRate: 72,
    temperature: 36.5,
    oxygen: 98,
    stressScore: 35,
    timestamp: new Date(),
  });

  const [history, setHistory] = useState([]);

  useEffect(() => {
    // Initialiser avec des valeurs de base
    const initialData = {
      heartRate: 72,
      temperature: 36.5,
      oxygen: 98,
      stressScore: 35,
      timestamp: new Date(),
    };
    setData(initialData);
    setHistory([initialData]);

    // Simuler les données en temps réel
    const interval = setInterval(() => {
      setData((prevData) => {
        // Générer Stress Score de manière réaliste (corrélé avec HR)
        const hrVariation = prevData.heartRate - 72; // Écart par rapport à la normale
        const baseStress = 30 + (hrVariation * 0.5); // Stress augmente avec HR élevée
        const stressScore = Math.max(0, Math.min(100, Math.round(
          generateValue(
            baseStress,
            0,
            100,
            0.2
          )
        )));

        const newData = {
          heartRate: Math.round(
            generateValue(
              prevData.heartRate,
              THRESHOLDS.heartRate.min - 10,
              THRESHOLDS.heartRate.max + 10,
              0.15
            )
          ),
          temperature: Number(
            generateValue(
              prevData.temperature,
              THRESHOLDS.temperature.min - 0.5,
              THRESHOLDS.temperature.max + 0.5,
              0.1
            ).toFixed(1)
          ),
          oxygen: Math.round(
            generateValue(
              prevData.oxygen,
              THRESHOLDS.oxygen.min - 3,
              THRESHOLDS.oxygen.max,
              0.05
            )
          ),
          stressScore,
          timestamp: new Date(),
        };

        // Ajouter à l'historique (garder les 50 dernières valeurs)
        setHistory((prevHistory) => {
          const updated = [...prevHistory, newData];
          return updated.slice(-50);
        });

        return newData;
      });
    }, intervalMs);

    return () => clearInterval(interval);
  }, [intervalMs]);

  // Vérifier les alertes
  const getAlerts = () => {
    const alerts = [];

    if (data.heartRate < THRESHOLDS.heartRate.min) {
      alerts.push({
        type: 'warning',
        metric: 'heartRate',
        message: `Fréquence cardiaque basse: ${data.heartRate} bpm`,
      });
    } else if (data.heartRate > THRESHOLDS.heartRate.max) {
      alerts.push({
        type: 'alert',
        metric: 'heartRate',
        message: `Fréquence cardiaque élevée: ${data.heartRate} bpm`,
      });
    }

    if (data.temperature < THRESHOLDS.temperature.min) {
      alerts.push({
        type: 'warning',
        metric: 'temperature',
        message: `Température basse: ${data.temperature}°C`,
      });
    } else if (data.temperature > THRESHOLDS.temperature.max) {
      alerts.push({
        type: 'alert',
        metric: 'temperature',
        message: `Température élevée: ${data.temperature}°C`,
      });
    }

    if (data.oxygen < THRESHOLDS.oxygen.alert) {
      alerts.push({
        type: 'alert',
        metric: 'oxygen',
        message: `Saturation en oxygène faible: ${data.oxygen}%`,
      });
    }

    if (data.stressScore > THRESHOLDS.stressScore.alert) {
      alerts.push({
        type: 'alert',
        metric: 'stressScore',
        message: `Stress level above normal range: ${data.stressScore}`,
      });
    } else if (data.stressScore > THRESHOLDS.stressScore.warning) {
      alerts.push({
        type: 'warning',
        metric: 'stressScore',
        message: `Stress level elevated: ${data.stressScore}`,
      });
    }

    if (data.heartRate > THRESHOLDS.heartRate.alert) {
      alerts.push({
        type: 'warning',
        metric: 'heartRate',
        message: `Heart rate unusually high: ${data.heartRate} bpm`,
      });
    }

    return alerts;
  };

  // Obtenir le statut d'une métrique
  const getStatus = (metric) => {
    const value = data[metric];
    const threshold = THRESHOLDS[metric];

    if (metric === 'stressScore') {
      if (value > threshold.alert) return 'alert';
      if (value > threshold.warning) return 'warning';
      return 'normal';
    }

    if (metric === 'heartRate' && value > threshold.alert) {
      return 'warning';
    }

    if (metric === 'oxygen' && value < threshold.alert) {
      return 'alert';
    }

    if (value < threshold.min || value > threshold.max) {
      return value < threshold.min ? 'warning' : 'alert';
    }
    return 'normal';
  };

  return {
    data,
    history,
    alerts: getAlerts(),
    getStatus,
    thresholds: THRESHOLDS,
  };
};
