"use client";

import { useState, useRef, useEffect } from "react";
import InvoiceHeader from "./components/InvoiceHeader";
import InvoiceTable from "./components/InvoiceTable";
import BottomNavigation from "./components/BottomNavigation";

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

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [clientName, setClientName] = useState("");
  const [items, setItems] = useState<InvoiceItem[]>([
    { article: "", qty: 0, color: "", perPiece: 0 },
  ]);
  const [customFields, setCustomFields] = useState<CustomField[]>([]);
  const invoiceRef = useRef<HTMLDivElement>(null);

  // Load data from localStorage on mount
  useEffect(() => {
    setMounted(true);
    const savedData = localStorage.getItem("invoiceData");
    if (savedData) {
      try {
        const { clientName: savedClient, items: savedItems, customFields: savedCustomFields } = JSON.parse(savedData);
        if (savedClient) setClientName(savedClient);
        if (savedItems && savedItems.length > 0) setItems(savedItems);
        if (savedCustomFields) setCustomFields(savedCustomFields);
      } catch (error) {
        console.error("Error loading saved data:", error);
      }
    }
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    if (mounted) {
      const dataToSave = {
        clientName,
        items,
        customFields,
      };
      localStorage.setItem("invoiceData", JSON.stringify(dataToSave));
    }
  }, [mounted, clientName, items, customFields]);

  const addItem = () => {
    setItems([...items, { article: "", qty: 0, color: "", perPiece: 0 }]);
  };

  const removeItem = (index: number) => {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
  };

  const updateItem = (index: number, field: keyof InvoiceItem, value: string | number) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    setItems(newItems);
  };

  const calculateTotal = (item: InvoiceItem) => {
    return item.qty * item.perPiece;
  };

  const calculateGrandTotal = () => {
    const itemsTotal = items.reduce((sum, item) => sum + calculateTotal(item), 0);
    const customTotal = customFields.reduce((sum, field) => {
      const price = parseFloat(field.value) || 0;
      return sum + price;
    }, 0);
    return itemsTotal + customTotal;
  };

  const handlePrint = () => {
    window.print();
  };

  const addCustomField = () => {
    setCustomFields([...customFields, { label: "", value: "" }]);
  };

  const removeCustomField = (index: number) => {
    const newFields = customFields.filter((_, i) => i !== index);
    setCustomFields(newFields);
  };

  const updateCustomField = (index: number, field: keyof CustomField, value: string) => {
    const newFields = [...customFields];
    newFields[index] = { ...newFields[index], [field]: value };
    setCustomFields(newFields);
  };

  const clearAll = () => {
    if (confirm("Are you sure you want to clear all data?")) {
      setClientName("");
      setItems([{ article: "", qty: 0, color: "", perPiece: 0 }]);
      setCustomFields([]);
      localStorage.removeItem("invoiceData");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-4 px-3 font-[var(--font-inter)]" suppressHydrationWarning>
      <div ref={invoiceRef} className="w-full max-w-md mx-auto bg-white shadow-md rounded-lg p-5 print:shadow-none print:max-w-full">
        <InvoiceHeader clientName={clientName} setClientName={setClientName} />
        
        <InvoiceTable
          items={items}
          customFields={customFields}
          updateItem={updateItem}
          removeItem={removeItem}
          updateCustomField={updateCustomField}
          removeCustomField={removeCustomField}
          calculateTotal={calculateTotal}
          calculateGrandTotal={calculateGrandTotal}
        />

        <BottomNavigation
          onAddItem={addItem}
          onAddCustomField={addCustomField}
          onSave={handlePrint}
          onClear={clearAll}
        />
      </div>
    </div>
  );
}
