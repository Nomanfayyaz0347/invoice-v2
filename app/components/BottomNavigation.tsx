interface BottomNavigationProps {
  onAddItem: () => void;
  onAddCustomField: () => void;
  onSave: () => void;
  onClear: () => void;
}

export default function BottomNavigation({
  onAddItem,
  onAddCustomField,
  onSave,
  onClear,
}: BottomNavigationProps) {
    
  return (
    <div className="print:hidden" suppressHydrationWarning>
      {/* Bottom Navigation Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-2xl z-50">
        <div className="grid grid-cols-4 items-center h-16 px-4 max-w-lg mx-auto relative">
          {/* Center Floating Action Button */}
          <button
            onClick={onAddItem}
            className="absolute left-1/2 -translate-x-1/2 -top-6 w-14 h-14 bg-gradient-to-br from-teal-400 to-teal-600 hover:from-teal-500 hover:to-teal-700 text-white rounded-full shadow-2xl hover:shadow-teal-500/60 active:scale-95 transition-all flex items-center justify-center z-[60]"
          >
            <span className="text-2xl">➕</span>
          </button>

          {/* Left Button - Clear */}
          <button
            onClick={onClear}
            className="flex flex-col items-center justify-center gap-1 text-gray-600 hover:text-red-600 transition-colors active:scale-95"
          >
            <span className="text-xl">🗑️</span>
            <span className="text-[9px] font-medium">Clear</span>
          </button>

          {/* Second Button - Custom */}
          <button
            onClick={onAddCustomField}
            className="flex flex-col items-center justify-center gap-1 text-gray-600 hover:text-purple-600 transition-colors active:scale-95"
          >
            <span className="text-xl">✏️</span>
            <span className="text-[9px] font-medium">Custom</span>
          </button>

          {/* Center Space for FAB */}
          <div className="flex items-center justify-center"></div>

          {/* Third Button - Save */}
          <button
            onClick={onSave}
            className="flex flex-col items-center justify-center gap-1 text-gray-600 hover:text-green-600 transition-colors active:scale-95"
          >
            <span className="text-xl">💾</span>
            <span className="text-[9px] font-medium">Save</span>
          </button>
        </div>
      </div>
      
      {/* Bottom Padding for Content */}
      <div className="h-20"></div>
    </div>
  );
}
