"use client";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import toast from "react-hot-toast";

export default function InvoiceButton({ order }) {

  const formatPrice = (price) => {
    const value = Number(
      String(price || 0).replace(/[^\d.]/g, "")
    );

    return value.toLocaleString("en-IN");
  };

  const downloadInvoice = () => {

    const doc = new jsPDF();

    // =========================
    // COMPANY HEADER
    // =========================

    doc.setFillColor(109, 40, 217);
    doc.rect(0, 0, 210, 35, "F");

    doc.setTextColor(255);

    doc.setFontSize(24);
    doc.text("AMORIA", 14, 18);

    doc.setFontSize(11);
    doc.text(
      "Premium Handmade Resin Art Store",
      14,
      28
    );

    // =========================
    // INVOICE TITLE
    // =========================

    doc.setTextColor(0);

    doc.setFontSize(20);
    doc.text("INVOICE", 14, 50);

    doc.setFontSize(11);

    doc.text(
      `Order ID : ${String(order.id).slice(0,8)}`,
      14,
      60
    );

    doc.text(
      `Date : ${
        order.created_at
          ? new Date(
              order.created_at
            ).toLocaleString("en-IN")
          : "-"
      }`,
      14,
      67
    );

    doc.text(
      `Payment : ${
        order.payment_method || "COD"
      }`,
      14,
      74
    );

    doc.text(
      `Status : ${order.status}`,
      14,
      81
    );

    // =========================
    // CUSTOMER DETAILS
    // =========================

    doc.setFillColor(245,245,245);

    doc.roundedRect(
      14,
      90,
      182,
      45,
      3,
      3,
      "F"
    );

    doc.setFontSize(14);

    doc.text(
      "Customer Details",
      18,
      100
    );

    doc.setFontSize(11);

    doc.text(
      `Name : ${order.customer_name}`,
      18,
      109
    );

    doc.text(
      `Email : ${order.customer_email}`,
      18,
      116
    );

    doc.text(
      `Phone : ${order.customer_phone}`,
      18,
      123
    );
        // =========================
    // SHIPPING ADDRESS
    // =========================

    doc.setFillColor(245, 245, 245);

    doc.roundedRect(
      14,
      142,
      182,
      45,
      3,
      3,
      "F"
    );

    doc.setFontSize(14);
    doc.text(
      "Shipping Address",
      18,
      152
    );

    doc.setFontSize(11);

    doc.text(
      `Address : ${order.address}`,
      18,
      161
    );

    doc.text(
      `City : ${order.city}`,
      18,
      168
    );

    doc.text(
      `State : ${order.state}`,
      18,
      175
    );

    doc.text(
      `Pincode : ${order.pincode}`,
      18,
      182
    );

    // =========================
    // PRODUCT TABLE
    // =========================

    autoTable(doc, {
      startY: 195,

      head: [[
        "Product",
        "Qty",
        "Unit Price",
        "Total"
      ]],

      body: (order.items || []).map((item) => {

        const qty = item.quantity || 1;

        const price = Number(
          String(item.price)
            .replace(/[^\d.]/g, "")
        );

        return [

          item.name,

          qty,

          `Rs. ${formatPrice(price)}`,

          `Rs. ${formatPrice(price * qty)}`

        ];

      }),

      theme: "grid",

      headStyles: {
        fillColor: [109, 40, 217],
        textColor: [255, 255, 255],
        fontStyle: "bold",
      },

      styles: {
        fontSize: 10,
        cellPadding: 4,
        halign: "center",
      },

      columnStyles: {
        0: {
          halign: "left",
        },
      },
    });

    const finalY =
      doc.lastAutoTable.finalY + 15;
          // =========================
    // GRAND TOTAL
    // =========================

    doc.setFillColor(109, 40, 217);

    doc.roundedRect(
      14,
      finalY - 8,
      182,
      18,
      4,
      4,
      "F"
    );

    doc.setTextColor(255);
    doc.setFontSize(14);

    doc.text(
      `Grand Total : Rs. ${formatPrice(order.total)}`,
      20,
      finalY + 3
    );

    // =========================
    // FOOTER
    // =========================

    doc.setTextColor(90);

    doc.setFontSize(11);

    doc.text(
      "Thank you for shopping with AMORIA!",
      14,
      finalY + 22
    );

    doc.text(
      "For support contact: support@amoria.com",
      14,
      finalY + 30
    );

    doc.text(
      "Website: www.amoria.com",
      14,
      finalY + 38
    );

    // =========================
    // SAVE PDF
    // =========================

    doc.save(
      `AMORIA-Invoice-${String(order.id).slice(0, 8)}.pdf`
    );

    toast.success("Invoice Downloaded Successfully");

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