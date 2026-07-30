import Razorpay from "razorpay";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    // ==============================
    // RAZORPAY KEYS
    // ==============================

    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
      console.error("❌ Razorpay keys missing");

      return NextResponse.json(
        {
          success: false,
          message: "Razorpay keys are missing",
        },
        { status: 500 }
      );
    }

    // ==============================
    // RAZORPAY INSTANCE
    // ==============================

    const razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });

    // ==============================
    // GET REQUEST DATA
    // ==============================

    const body = await req.json();

    const rawAmount = body?.amount;

    console.log("💰 Amount received:", rawAmount);

    // ==============================
    // VALIDATE AMOUNT
    // ==============================

    if (
      rawAmount === undefined ||
      rawAmount === null ||
      rawAmount === ""
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Payment amount is missing",
        },
        { status: 400 }
      );
    }

    // ==============================
    // CLEAN PRICE
    // Supports:
    // 1499
    // "1499"
    // "₹1499"
    // "₹1,499"
    // "1,499"
    // ==============================

    const cleanedAmount = String(rawAmount)
      .replace(/₹/g, "")
      .replace(/,/g, "")
      .replace(/\s/g, "")
      .trim();

    const amountInRupees = Number(cleanedAmount);

    console.log("💰 Clean amount:", amountInRupees);

    // ==============================
    // CHECK VALID NUMBER
    // ==============================

    if (!Number.isFinite(amountInRupees)) {
      return NextResponse.json(
        {
          success: false,
          message: `Invalid payment amount: ${rawAmount}`,
        },
        { status: 400 }
      );
    }

    // Razorpay minimum amount = ₹1
    if (amountInRupees < 1) {
      return NextResponse.json(
        {
          success: false,
          message: "Payment amount must be at least ₹1",
        },
        { status: 400 }
      );
    }

    // ==============================
    // CONVERT RUPEES → PAISE
    // ==============================

    const amountInPaise = Math.round(amountInRupees * 100);

    console.log("💰 Razorpay amount in paise:", amountInPaise);

    // ==============================
    // CREATE RAZORPAY ORDER
    // ==============================

    const order = await razorpay.orders.create({
      amount: amountInPaise,
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    });

    console.log("✅ Razorpay order created:", order.id);

    // ==============================
    // RESPONSE
    // ==============================

    return NextResponse.json({
      success: true,
      order,
    });
  } catch (error) {
    console.error("❌ Razorpay Order Error:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          error?.error?.description ||
          error?.message ||
          "Unable to create Razorpay order",
      },
      { status: 500 }
    );
  }
}