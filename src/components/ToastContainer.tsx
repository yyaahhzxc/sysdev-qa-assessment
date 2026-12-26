import React from 'react';
import { ToastMessage } from '../types/assessment';
import { AlertTriangle, Info, X, CheckCircle2 } from 'lucide-react';

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-xs w-full px-4 sm:px-0 pointer-events-none">
      {toasts.map((toast) => {
        let styleClass =
          'bg-white dark:bg-zinc-900 text-slate-900 dark:text-zinc-100 border-slate-200 dark:border-zinc-700';
        let icon = <Info className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />;
        let badgeClass = 'bg-slate-100 text-slate-700 dark:bg-zinc-800 dark:text-zinc-200';
        let barColor = 'bg-slate-400';

        if (toast.type === 'bug_found') {
          styleClass = 'bg-emerald-950 text-emerald-50 border-emerald-700';
          icon = <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />;
          badgeClass = 'bg-emerald-900 text-emerald-200';
          barColor = 'bg-emerald-400';
        } else if (toast.type === 'already_found') {
          styleClass = 'bg-amber-950 text-amber-50 border-amber-700';
          icon = <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />;
          badgeClass = 'bg-amber-900 text-amber-200';
          barColor = 'bg-amber-400';
        } else if (toast.type === 'misclick') {
          styleClass = 'bg-rose-950 text-rose-50 border-rose-700';
          icon = <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />;
          badgeClass = 'bg-rose-900 text-rose-200';
          barColor = 'bg-rose-400';
        }

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto overflow-hidden rounded-lg shadow-md p-3.5 border relative ${styleClass}`}
          >
            <div className="flex items-start gap-2.5">
              {icon}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-semibold text-xs truncate">{toast.title}</h4>
                  {toast.points !== undefined && (
                    <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded shrink-0 ${badgeClass}`}>
                      {toast.points >= 0 ? `+${toast.points}` : toast.points} pts
                    </span>
                  )}
                </div>
                <p className="text-xs mt-0.5 leading-snug opacity-85">{toast.message}</p>
              </div>
              <button
                onClick={() => onDismiss(toast.id)}
                className="opacity-60 hover:opacity-100 p-0.5 rounded transition shrink-0 cursor-pointer"
                title="Dismiss"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-black/15 overflow-hidden">
              <div
                className={`h-full ${barColor}`}
                style={{
                  width: '100%',
                  animation: 'shrink 6s linear forwards',
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
