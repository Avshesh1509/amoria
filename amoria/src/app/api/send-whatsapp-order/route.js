import { NextResponse } from "next/server";
import twilio from "twilio";

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

export async function POST(req) {
  try {
    const { order } = await req.json();

    // ======================
    // OWNER MESSAGE
    // ======================

    const ownerMessage = `
🛍️ NEW ORDER

Order ID: ${order.id}

Customer: ${order.customer_name}

Phone: ${order.customer_phone}

Amount: ₹${order.total}

Payment: ${order.payment_method}

Address:
${order.address},
${order.city},
${order.state}
${order.pincode}
`;

    await client.messages.create({
      from: process.env.TWILIO_WHATSAPP_NUMBER,
      to: process.env.OWNER_WHATSAPP_NUMBER,
      body: ownerMessage,
    });

    // ======================
    // CUSTOMER MESSAGE
    // ======================

    const customerMessage = `
🎉 Thank you for shopping with AMORIA!

Hi ${order.customer_name},

Your order has been placed successfully.

🧾 Order ID: ${order.id}

💰 Total: ₹${order.total}

💳 Payment:
${order.payment_method}

We have received your order and will start processing it soon.

Thank you ❤️
Team AMORIA
`;

    await client.messages.create({
      from: process.env.TWILIO_WHATSAPP_NUMBER,
      to: `whatsapp:+91${order.customer_phone}`,
      body: customerMessage,
    });

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      {
        status: 500,
      }
    );
  }
}