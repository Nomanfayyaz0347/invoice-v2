interface InvoiceItem {
  article: string;
  qty: number;
  color: string;
  perPiece: number;
}

interface CustomField {
  label: string;
  value: string;
}

interface InvoiceTableProps {
  items: InvoiceItem[];
  customFields: CustomField[];
  updateItem: (index: number, field: keyof InvoiceItem, value: string | number) => void;
  removeItem: (index: number) => void;
  updateCustomField: (index: number, field: keyof CustomField, value: string) => void;
  removeCustomField: (index: number) => void;
  calculateTotal: (item: InvoiceItem) => number;
  calculateGrandTotal: () => number;
}

export default function InvoiceTable({
  items,
  customFields,
  updateItem,
  removeItem,
  updateCustomField,
  removeCustomField,
  calculateTotal,
  calculateGrandTotal,
}: InvoiceTableProps) {
  return (
    <div className="mb-4 -mx-5">
      <table className="w-full border-collapse table-fixed border border-gray-300">
        <colgroup>
          <col className="w-[14%]" />
          <col className="w-[14%]" />
          <col className="w-[15%]" />
          <col className="w-[15%]" />
          <col className="w-[15%]" />
          <col className="w-[8%] print:hidden" />
        </colgroup>
        <thead>
          <tr className="bg-gradient-to-r from-sky-400 to-cyan-400 text-white print:bg-black print:text-white">
            <th className="px-2 py-2 text-left text-xs font-semibold font-[var(--font-poppins)] border border-gray-300">Article</th>
            <th className="px-2 py-2 text-left text-xs font-semibold font-[var(--font-poppins)] border border-gray-300">Color</th>
            <th className="px-1 py-2 text-left text-xs font-semibold font-[var(--font-poppins)] border border-gray-300">Qty</th>
            <th className="px-1 py-2 text-left text-xs font-semibold font-[var(--font-poppins)] border border-gray-300">P.Price</th>
            <th className="px-2 py-2 text-left text-xs font-semibold font-[var(--font-poppins)] border border-gray-300">Total</th>
            <th className="px-1 py-2 text-center text-xs font-semibold font-[var(--font-poppins)] border border-gray-300 print:hidden">Del</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => (
            <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
              <td className="px-2 py-2 bg-white border border-gray-300">
                <input
                  type="text"
                  value={item.article}
                  onChange={(e) => updateItem(index, "article", e.target.value)}
                  className="w-full px-2 py-1.5 border border-gray-200 rounded text-gray-900 print:border-none text-xs font-medium bg-white transition-all print:p-0 print:rounded-none focus:outline-none"
                  placeholder="Item"
                />
              </td>
              <td className="px-2 py-2 bg-white border border-gray-300">
                <input
                  type="text"
                  value={item.color}
                  onChange={(e) => updateItem(index, "color", e.target.value)}
                  className="w-full px-2 py-1.5 border border-gray-200 rounded text-gray-900 print:border-none text-xs font-medium bg-white transition-all print:p-0 print:rounded-none focus:outline-none"
                  placeholder="Color"
                />
              </td>
              <td className="px-1 py-2 bg-white border border-gray-300">
                <input
                  type="number"
                  value={item.qty === 0 ? "" : item.qty}
                  onChange={(e) => updateItem(index, "qty", parseInt(e.target.value) || 0)}
                  className="w-full px-2 py-1.5 border border-gray-200 rounded text-gray-900 print:border-none text-xs font-medium bg-white transition-all print:p-0 print:rounded-none focus:outline-none"
                  min="1"
                />
              </td>
              <td className="px-1 py-2 bg-white border border-gray-300">
                <input
                  type="number"
                  value={item.perPiece === 0 ? "" : item.perPiece}
                  onChange={(e) => updateItem(index, "perPiece", parseFloat(e.target.value) || 0)}
                  className="w-full px-2 py-1.5 border border-gray-200 rounded text-gray-900 print:border-none text-xs font-medium bg-white transition-all print:p-0 print:rounded-none focus:outline-none"
                  min="0"
                  step="0.01"
                />
              </td>
              <td className="px-2 py-2 font-bold text-gray-800 text-xs bg-gray-50 border border-gray-300">
                {Math.round(calculateTotal(item))}
              </td>
              <td className="px-1 py-2 text-center print:hidden bg-white border border-gray-300">
                <button
                  onClick={() => removeItem(index)}
                  className="text-red-600 hover:text-red-800 font-bold text-base"
                  disabled={items.length === 1}
                >
                  ×
                </button>
              </td>
            </tr>
          ))}
          {customFields.map((field, index) => (
            <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
              <td colSpan={3} className="px-2 py-2 bg-white border border-gray-300">
                <input
                  type="text"
                  value={field.label}
                  onChange={(e) => updateCustomField(index, "label", e.target.value)}
                  className="w-full px-2 py-1.5 border border-gray-200 rounded text-gray-900 text-xs font-medium bg-white transition-all print:hidden focus:outline-none"
                  placeholder="Custom Text"
                />
                <span className="hidden print:inline text-xs font-medium text-gray-900">{field.label}</span>
              </td>
              <td className="px-1 py-2 bg-white border border-gray-300">
                <input
                  type="number"
                  value={field.value}
                  onChange={(e) => updateCustomField(index, "value", e.target.value)}
                  className="w-full px-2 py-1.5 border border-gray-200 rounded text-gray-900 text-xs font-medium bg-white transition-all print:hidden print:p-0 focus:outline-none"
                  placeholder=""
                  step="0.01"
                />
                <span className="hidden print:inline text-xs font-medium text-gray-900">{field.value}</span>
              </td>
              <td className="px-2 py-2 font-bold text-gray-800 text-xs bg-gray-50 border border-gray-300">
                {field.value ? Math.round(parseFloat(field.value) || 0) : '0'}
              </td>
              <td className="px-1 py-2 text-center print:hidden bg-white border border-gray-300">
                <button
                  onClick={() => removeCustomField(index)}
                  className="text-red-600 hover:text-red-800 font-bold text-base"
                >
                  ×
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {/* Grand Total Card - Separate from table */}
      <div className="mt-3 flex justify-end">
        <div className="bg-gradient-to-r from-sky-400 to-cyan-400 text-white px-4 py-2.5 rounded-lg shadow-md min-w-[250px] print:bg-black print:text-white print:shadow-none">
          <div className="flex justify-between items-center gap-4">
            <span className="text-sm font-bold font-[var(--font-poppins)]">Grand Total:</span>
            <span className="text-lg font-bold font-[var(--font-poppins)]">Rs. {Math.round(calculateGrandTotal())}</span>
          </div>
        </div>
      </div>

      {/* Amount in Words */}
      <div className="mt-3 bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">
        <p className="text-xs text-gray-500 font-medium mb-1">Amount in Words:</p>
        <p className="text-sm font-bold text-gray-800 capitalize">
          {convertToWords(Math.round(calculateGrandTotal()))} Rupees Only
        </p>
        <p className="text-xs text-gray-600 mt-2 italic">
          {convertToUrdu(Math.round(calculateGrandTotal()))} Rupay
        </p>
      </div>
    </div>
  );
}

function convertToUrdu(num: number): string {
  if (num === 0) return "Sifar";
  
  const ones = ["", "Ek", "Do", "Teen", "Char", "Paanch", "Che", "Saat", "Aath", "Nau"];
  const tens = ["", "", "Bees", "Tees", "Chalis", "Pachas", "Saath", "Sattar", "Assi", "Nawwe"];
  const teens = ["Das", "Gyarah", "Barah", "Terah", "Chaudah", "Pandrah", "Solah", "Satrah", "Atharah", "Unnees"];

  function convertLessThanHundred(n: number): string {
    if (n === 0) return "";
    if (n < 10) return ones[n];
    if (n < 20) return teens[n - 10];
    return tens[Math.floor(n / 10)] + (n % 10 !== 0 ? " " + ones[n % 10] : "");
  }

  function convertLessThanThousand(n: number): string {
    if (n === 0) return "";
    if (n < 100) return convertLessThanHundred(n);
    return ones[Math.floor(n / 100)] + " Sau" + (n % 100 !== 0 ? " " + convertLessThanHundred(n % 100) : "");
  }

  if (num < 1000) return convertLessThanThousand(num);
  if (num < 100000) {
    const thousands = Math.floor(num / 1000);
    const remainder = num % 1000;
    return convertLessThanThousand(thousands) + " Hazaar" + (remainder !== 0 ? " " + convertLessThanThousand(remainder) : "");
  }
  if (num < 10000000) {
    const lakhs = Math.floor(num / 100000);
    const remainder = num % 100000;
    return convertLessThanThousand(lakhs) + " Lakh" + (remainder !== 0 ? " " + convertToUrdu(remainder) : "");
  }
  
  const crores = Math.floor(num / 10000000);
  const remainder = num % 10000000;
  return convertLessThanThousand(crores) + " Crore" + (remainder !== 0 ? " " + convertToUrdu(remainder) : "");
}

function convertToWords(num: number): string {
  if (num === 0) return "Zero";
  
  const ones = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];
  const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
  const teens = ["Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];

  function convertLessThanThousand(n: number): string {
    if (n === 0) return "";
    if (n < 10) return ones[n];
    if (n < 20) return teens[n - 10];
    if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 !== 0 ? " " + ones[n % 10] : "");
    return ones[Math.floor(n / 100)] + " Hundred" + (n % 100 !== 0 ? " " + convertLessThanThousand(n % 100) : "");
  }

  if (num < 1000) return convertLessThanThousand(num);
  if (num < 100000) {
    const thousands = Math.floor(num / 1000);
    const remainder = num % 1000;
    return convertLessThanThousand(thousands) + " Thousand" + (remainder !== 0 ? " " + convertLessThanThousand(remainder) : "");
  }
  if (num < 10000000) {
    const lakhs = Math.floor(num / 100000);
    const remainder = num % 100000;
    return convertLessThanThousand(lakhs) + " Lakh" + (remainder !== 0 ? " " + convertToWords(remainder) : "");
  }
  
  const crores = Math.floor(num / 10000000);
  const remainder = num % 10000000;
  return convertLessThanThousand(crores) + " Crore" + (remainder !== 0 ? " " + convertToWords(remainder) : "");
}
