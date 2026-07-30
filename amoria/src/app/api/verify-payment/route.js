import { NextResponse } from "next/server";
import crypto from "crypto";

export async function POST(req) {
  try {
    const body = await req.json();

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = body;

    // Check required data
    if (
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Missing Razorpay payment details",
        },
        { status: 400 }
      );
    }

    // Razorpay secret
    const secret =
      process.env.RAZORPAY_KEY_SECRET;

    if (!secret) {
      console.error(
        "RAZORPAY_KEY_SECRET is missing"
      );

      return NextResponse.json(
        {
          success: false,
          message:
            "Razorpay secret key is missing",
        },
        { status: 500 }
      );
    }

    // Create signature
    const generatedSignature =
      crypto
        .createHmac("sha256", secret)
        .update(
          `${razorpay_order_id}|${razorpay_payment_id}`
        )
        .digest("hex");

    // Compare signatures
    if (
      generatedSignature !==
      razorpay_signature
    ) {
      console.error(
        "❌ Razorpay signature mismatch"
      );

      return NextResponse.json(
        {
          success: false,
          message:
            "Payment signature verification failed",
        },
        { status: 400 }
      );
    }

    console.log(
      "✅ Razorpay payment verified:",
      razorpay_payment_id
    );

    return NextResponse.json({
      success: true,
      message:
        "Payment verified successfully",
    });

  } catch (error) {
    console.error(
      "❌ VERIFY PAYMENT ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          error?.message ||
          "Payment verification failed",
      },
      { status: 500 }
    );
  }
}