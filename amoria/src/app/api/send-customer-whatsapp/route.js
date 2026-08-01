import { NextResponse } from "next/server";
import twilio from "twilio";

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

export async function POST(req) {
  try {
    const { order } = await req.json();

    if (!order) {
      return NextResponse.json(
        {
          success: false,
          message: "Order missing",
        },
        { status: 400 }
      );
    }

    const message = `🎉 *Thank you for your order!*

Hello ${order.customer_name},

Your order has been received successfully.

🆔 Order ID:
${order.id}

💰 Total:
₹${order.total}

💳 Payment:
${order.payment_method}

📦 Status:
${order.status}

We will start preparing your order shortly.

Thank you for shopping with *AMORIA* ❤️`;

    const response = await client.messages.create({
      from: "whatsapp:+14155238886",
      to: `whatsapp:+91${order.customer_phone}`,
      body: message,
    });

    return NextResponse.json({
      success: true,
      sid: response.sid,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 }
    );
  }
}