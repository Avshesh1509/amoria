"use client";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import toast from "react-hot-toast";

export default function InvoiceButton({ order }) {
  const downloadInvoice = () => {
    const doc = new jsPDF();

    // Company
    doc.setFontSize(22);
    doc.setTextColor(98, 0, 234);
    doc.text("AMORIA", 14, 20);

    doc.setFontSize(11);
    doc.setTextColor(120);
    doc.text("Premium Handmade Resin Art Store", 14, 28);

    doc.setDrawColor(220);
    doc.line(14, 34, 196, 34);

    // Invoice Heading
    doc.setFontSize(16);
    doc.setTextColor(0);
    doc.text("INVOICE", 14, 45);

    doc.setFontSize(11);

    doc.text(`Order ID : ${order.id}`, 14, 55);
    doc.text(`Date : ${order.date}`, 14, 62);
    doc.text(`Payment : ${order.paymentMethod}`, 14, 69);
    doc.text(`Status : ${order.status}`, 14, 76);

    // Shipping
    doc.setFontSize(14);
    doc.text("Shipping Address", 14, 90);

    doc.setFontSize(11);
    doc.text(order.shippingAddress.name, 14, 98);
    doc.text(order.shippingAddress.phone, 14, 105);
    doc.text(order.shippingAddress.address, 14, 112);
    doc.text(
      `${order.shippingAddress.city}, ${order.shippingAddress.state}`,
      14,
      119
    );
    doc.text(order.shippingAddress.pincode, 14, 126);

    // Products Table
    autoTable(doc, {
      startY: 138,

      head: [["Product", "Qty", "Price"]],

      body: order.items.map((item) => [
        item.name,
        item.quantity || 1,
        `Rs. ${
          Number(item.price.replace(/[₹,]/g, "")) *
          (item.quantity || 1)
        }`,
      ]),

      theme: "grid",

      headStyles: {
        fillColor: [109, 40, 217],
      },
    });

    const finalY = doc.lastAutoTable.finalY + 15;

    doc.setFontSize(14);
    doc.text(`Total Amount : Rs. ${order.total}`, 14, finalY);

    doc.setFontSize(12);
    doc.setTextColor(80);
    doc.text("Thank you for shopping with AMORIA", 14, finalY + 15);

    doc.save(`Invoice-${order.id}.pdf`);

    toast.success("Invoice Downloaded");
  };

  return (
    <button
      onClick={downloadInvoice}
      className="mt-6 bg-purple-700 hover:bg-purple-800 text-white px-6 py-3 rounded-xl transition"
    >
      Download Invoice
    </button>
  );
}