import * as React from "react"
import { XCircle } from "lucide-react"
import { cn } from "@/lib/utils"

export const Modal = ({ isOpen, onClose, title, children, className }: any) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className={cn("bg-slate-900 border border-slate-800 rounded-xl w-full max-w-lg p-6 shadow-2xl animate-zoom-in", className)}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-slate-100">{title}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-100 transition-colors">
            <XCircle className="w-6 h-6" />
          </button>
        </div>
        <div className="text-slate-300">{children}</div>
      </div>
    </div>
  );
};
