interface InvoiceHeaderProps {
  clientName: string;
  setClientName: (name: string) => void;
}

export default function InvoiceHeader({ clientName, setClientName }: InvoiceHeaderProps) {
  return (
    <>
      <div className="border-b-4 border-sky-400 pb-3 mb-5">
        <h1 className="text-xl font-bold text-sky-600 font-[var(--font-poppins)]">Invoice</h1>
      </div>
      
      {/* Client Name */}
      <div className="mb-4">
        <label className="block text-xs font-semibold text-gray-600 mb-1.5 font-[var(--font-poppins)]">
          Client Name
        </label>
        <input
          type="text"
          value={clientName}
          onChange={(e) => setClientName(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 text-sm font-medium transition-all print:border-none bg-white focus:outline-none"
          placeholder="Enter client name"
        />
      </div>
    </>
  );
}
