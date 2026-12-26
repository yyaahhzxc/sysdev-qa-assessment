import React, { useEffect } from 'react';
import { Flag, X } from 'lucide-react';

export interface ContextMenuTarget {
  x: number;
  y: number;
  isBug: boolean;
  bugId?: number;
  elementTitle: string;
}

interface InspectContextMenuProps {
  target: ContextMenuTarget | null;
  onClose: () => void;
  onReportBug: (bugId: number) => void;
  onReportInvalid?: () => void;
}

export const InspectContextMenu: React.FC<InspectContextMenuProps> = ({
  target,
  onClose,
  onReportBug,
  onReportInvalid,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const handleClickOutside = () => {
      onClose();
    };
    if (target) {
      document.addEventListener('keydown', handleKeyDown);
      document.addEventListener('click', handleClickOutside);
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('click', handleClickOutside);
    };
  }, [target, onClose]);

  if (!target) return null;

  const menuX = Math.max(8, Math.min(target.x, window.innerWidth - 208));
  const menuY = Math.max(8, Math.min(target.y, window.innerHeight - 108));

  return (
    <div
      className="fixed z-[9999] bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-700 rounded-lg shadow-lg overflow-hidden w-[200px]"
      style={{ top: menuY, left: menuX }}
      onContextMenu={(e) => e.preventDefault()}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="p-1.5 flex flex-col gap-1">
        <button
          onClick={() => {
            if (target.isBug && target.bugId) {
              onReportBug(target.bugId);
            } else if (onReportInvalid) {
              onReportInvalid();
            }
            onClose();
          }}
          className="w-full px-3 py-2 rounded-md bg-sysdev-navy hover:bg-sysdev-blue text-white dark:bg-sysdev-gold dark:text-sysdev-dark dark:hover:bg-sysdev-goldHover font-semibold text-xs flex items-center gap-2 transition cursor-pointer"
        >
          <Flag className="w-3.5 h-3.5 shrink-0" />
          <span>Report Defect</span>
        </button>

        <button
          onClick={onClose}
          className="w-full px-3 py-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-600 dark:text-zinc-400 font-medium text-xs flex items-center gap-2 transition cursor-pointer"
        >
          <X className="w-3.5 h-3.5 shrink-0" />
          <span>Cancel</span>
        </button>
      </div>
    </div>
  );
};
