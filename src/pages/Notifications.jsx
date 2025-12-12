import { useState, useEffect } from 'react';
import { PageTransition } from '../components/common/PageTransition';
import { useHealthData } from '../hooks/useHealthData';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, CheckCircle, X, Bell } from 'lucide-react';

export const Notifications = () => {
  const { alerts } = useHealthData();
  const [notifications, setNotifications] = useState([]);
  const [dismissedIds, setDismissedIds] = useState(new Set());

  useEffect(() => {
    if (alerts.length > 0) {
      const newNotifications = alerts.map((alert, index) => ({
        ...alert,
        id: `${alert.metric}-${Date.now()}-${index}`,
        timestamp: new Date(),
      }));

      setNotifications((prev) => {
        const existingIds = new Set(prev.map((n) => n.id));
        const filtered = newNotifications.filter((n) => !existingIds.has(n.id));
        return [...prev, ...filtered].slice(-20); // Garder les 20 dernières
      });
    }
  }, [alerts]);

  const dismissNotification = (id) => {
    setDismissedIds((prev) => new Set([...prev, id]));
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
      setDismissedIds((prev) => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
    }, 300);
  };

  const activeNotifications = notifications.filter((n) => !dismissedIds.has(n.id));

  const getAlertIcon = (type) => {
    if (type === 'alert') {
      return <AlertCircle className="w-5 h-5 text-red-alert" />;
    }
    return <AlertCircle className="w-5 h-5 text-orange-warning" />;
  };

  const getAlertBg = (type) => {
    if (type === 'alert') {
      return 'bg-red-alert/10 border-red-alert/30';
    }
    return 'bg-orange-warning/10 border-orange-warning/30';
  };

  const getCategoryLabel = (metric, type) => {
    if (type === 'alert') {
      if (metric === 'heartRate') return 'Critique';
      if (metric === 'oxygen') return 'Critique';
      if (metric === 'stressScore') return 'Critique';
      return 'Alerte';
    }
    return 'Warning';
  };

  const getCategoryIcon = (type) => {
    if (type === 'alert') {
      return '🔴';
    }
    return '🟡';
  };

  return (
    <PageTransition>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-display font-bold text-dark-text mb-2">
            Notifications
          </h1>
          <p className="text-dark-text-muted">
            Alertes et notifications de santé en temps réel
          </p>
        </div>

        {/* Stats avec badges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card relative">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-red-alert/10 rounded-xl">
                <Bell className="w-6 h-6 text-red-alert" />
              </div>
              <div>
                <p className="text-2xl font-bold text-dark-text">
                  {activeNotifications.filter((n) => n.type === 'alert').length}
                </p>
                <p className="text-sm text-dark-text-muted">Critique</p>
              </div>
            </div>
            {activeNotifications.filter((n) => n.type === 'alert').length > 0 && (
              <div className="absolute top-2 right-2 w-3 h-3 bg-red-alert rounded-full animate-pulse" />
            )}
          </div>

          <div className="card relative">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-orange-warning/10 rounded-xl">
                <AlertCircle className="w-6 h-6 text-orange-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-dark-text">
                  {activeNotifications.filter((n) => n.type === 'warning').length}
                </p>
                <p className="text-sm text-dark-text-muted">Warning</p>
              </div>
            </div>
            {activeNotifications.filter((n) => n.type === 'warning').length > 0 && (
              <div className="absolute top-2 right-2 w-3 h-3 bg-orange-warning rounded-full animate-pulse" />
            )}
          </div>

          <div className="card">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-green-normal/10 rounded-xl">
                <CheckCircle className="w-6 h-6 text-green-normal" />
              </div>
              <div>
                <p className="text-2xl font-bold text-dark-text">
                  {activeNotifications.length}
                </p>
                <p className="text-sm text-dark-text-muted">Total actives</p>
              </div>
            </div>
          </div>
        </div>

        {/* Notifications List */}
        <div className="space-y-4">
          {activeNotifications.length === 0 ? (
            <div className="card text-center py-12">
              <CheckCircle className="w-12 h-12 text-primary-500 mx-auto mb-4" />
              <p className="text-dark-text font-medium mb-2">Aucune notification</p>
              <p className="text-dark-text-muted text-sm">
                Tous vos paramètres sont dans les normes
              </p>
            </div>
          ) : (
            <AnimatePresence>
              {activeNotifications.map((notification) => (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className={`card border ${getAlertBg(notification.type)}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="mt-1">{getAlertIcon(notification.type)}</div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-lg">{getCategoryIcon(notification.type)}</span>
                            <p className="font-semibold text-dark-text">
                              {getCategoryLabel(notification.metric, notification.type)}
                            </p>
                          </div>
                          <p className="text-dark-text-muted text-sm mb-2">
                            {notification.message}
                          </p>
                          <p className="text-xs text-dark-text-muted">
                            {notification.timestamp.toLocaleString('fr-FR', {
                              day: '2-digit',
                              month: '2-digit',
                              hour: '2-digit',
                              minute: '2-digit',
                              second: '2-digit',
                            })}
                          </p>
                        </div>
                        <button
                          onClick={() => dismissNotification(notification.id)}
                          className="p-1 rounded-lg hover:bg-dark-surface transition-colors"
                          aria-label="Fermer"
                        >
                          <X className="w-4 h-4 text-dark-text-muted" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>
      </div>
    </PageTransition>
  );
};

