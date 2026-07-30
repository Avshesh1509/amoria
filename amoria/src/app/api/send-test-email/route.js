import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(req) {
  try {
    // ==============================
    // CHECK API KEY
    // ==============================

    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      console.error("❌ RESEND_API_KEY missing");

      return NextResponse.json(
        {
          success: false,
          message: "RESEND_API_KEY is missing",
        },
        { status: 500 }
      );
    }

    // ==============================
    // RESEND
    // ==============================

    const resend = new Resend(apiKey);

    // ==============================
    // REQUEST DATA
    // ==============================

    const body = await req.json();

    const {
      email,
      orderId,
      customerName,
      items,
      total,
      paymentMethod,
      shipping,
      status,
    } = body;

    // ==============================
    // VALIDATION
    // ==============================

    if (!email) {
      return NextResponse.json(
        {
          success: false,
          message: "Customer email is required",
        },
        { status: 400 }
      );
    }

    if (!orderId) {
      return NextResponse.json(
        {
          success: false,
          message: "Order ID is required",
        },
        { status: 400 }
      );
    }

    // ==============================
    // PRODUCTS HTML
    // ==============================

    const productsHTML = (items || [])
      .map((item) => {
        const price = Number(item.price) || 0;
        const quantity = Number(item.quantity) || 1;

        return `
          <div style="
            padding: 16px 0;
            border-bottom: 1px solid #eeeeee;
          ">

            <div style="
              display: flex;
              justify-content: space-between;
              gap: 20px;
            ">

              <div>
                <p style="
                  margin: 0;
                  font-size: 16px;
                  font-weight: bold;
                  color: #333333;
                ">
                  ${item.name || "Product"}
                </p>

                <p style="
                  margin: 6px 0 0;
                  color: #777777;
                  font-size: 14px;
                ">
                  Quantity: ${quantity}
                </p>
              </div>

              <p style="
                margin: 0;
                color: #7e22ce;
                font-size: 16px;
                font-weight: bold;
              ">
                ₹${(price * quantity).toLocaleString("en-IN")}
              </p>

            </div>

          </div>
        `;
      })
      .join("");

    // ==============================
    // SEND EMAIL
    // ==============================

    const { data, error } = await resend.emails.send({
      from: "AMORIA <onboarding@resend.dev>",

      to: [email],

      subject: `AMORIA Order Confirmed 🎉 #${String(
        orderId
      ).slice(0, 8)}`,

      html: `
        <div style="
          margin: 0;
          padding: 40px 20px;
          background: #faf5ff;
          font-family: Arial, Helvetica, sans-serif;
        ">

          <div style="
            max-width: 620px;
            margin: auto;
            background: #ffffff;
            border-radius: 20px;
            overflow: hidden;
            box-shadow: 0 10px 30px rgba(0,0,0,0.08);
          ">

            <!-- HEADER -->

            <div style="
              background: #7e22ce;
              padding: 30px;
              text-align: center;
            ">

              <h1 style="
                margin: 0;
                color: #ffffff;
                font-size: 32px;
                letter-spacing: 1px;
              ">
                AMORIA
              </h1>

              <p style="
                margin: 8px 0 0;
                color: #f3e8ff;
                font-size: 14px;
              ">
                Premium Handmade Resin Art
              </p>

            </div>

            <!-- CONTENT -->

            <div style="
              padding: 35px;
            ">

              <h2 style="
                margin-top: 0;
                color: #222222;
                font-size: 24px;
              ">
                Order Confirmed 🎉
              </h2>

              <p style="
                color: #555555;
                font-size: 16px;
                line-height: 1.6;
              ">
                Hi ${customerName || "Customer"},
              </p>

              <p style="
                color: #555555;
                font-size: 15px;
                line-height: 1.6;
              ">
                Thank you for shopping with AMORIA.
                Your order has been successfully placed
                and we have received your order details.
              </p>

              <!-- ORDER INFO -->

              <div style="
                background: #faf5ff;
                border-radius: 14px;
                padding: 18px;
                margin: 25px 0;
              ">

                <p style="
                  margin: 6px 0;
                  color: #444444;
                ">
                  <strong>Order ID:</strong>
                  #${String(orderId).slice(0, 8)}
                </p>

                <p style="
                  margin: 6px 0;
                  color: #444444;
                ">
                  <strong>Payment:</strong>
                  ${paymentMethod || "COD"}
                </p>

                <p style="
                  margin: 6px 0;
                  color: #444444;
                ">
                  <strong>Status:</strong>
                  ${status || "Pending"}
                </p>

              </div>

              <!-- PRODUCTS -->

              <h3 style="
                color: #333333;
                margin-bottom: 10px;
              ">
                Your Products
              </h3>

              ${productsHTML}

              <!-- TOTAL -->

              <div style="
                margin-top: 25px;
                padding: 20px;
                background: #f3e8ff;
                border-radius: 14px;
                text-align: right;
              ">

                <span style="
                  font-size: 16px;
                  color: #555555;
                ">
                  Total Amount
                </span>

                <div style="
                  margin-top: 5px;
                  font-size: 28px;
                  font-weight: bold;
                  color: #7e22ce;
                ">
                  ₹${Number(total || 0).toLocaleString("en-IN")}
                </div>

              </div>

              <!-- SHIPPING -->

              <h3 style="
                color: #333333;
                margin-top: 30px;
              ">
                Shipping Address
              </h3>

              <div style="
                background: #fafafa;
                padding: 18px;
                border-radius: 14px;
                color: #555555;
                line-height: 1.7;
              ">

                <strong>
                  ${shipping?.name || customerName || ""}
                </strong>

                <br />

                ${shipping?.address || ""}

                <br />

                ${shipping?.city || ""},
                ${shipping?.state || ""}

                <br />

                ${shipping?.pincode || ""}

                <br />

                Phone:
                ${shipping?.phone || ""}

              </div>

              <p style="
                margin-top: 30px;
                color: #555555;
                line-height: 1.6;
              ">
                We will keep you updated about your
                order status.
              </p>

              <p style="
                color: #7e22ce;
                font-weight: bold;
                text-align: center;
                margin-top: 30px;
              ">
                Thank you for choosing AMORIA 💜
              </p>

            </div>

            <!-- FOOTER -->

            <div style="
              padding: 20px;
              background: #fafafa;
              text-align: center;
              color: #888888;
              font-size: 13px;
            ">
              © AMORIA — Premium Handmade Resin Art
            </div>

          </div>

        </div>
      `,
    });

    // ==============================
    // RESEND ERROR
    // ==============================

    if (error) {
      console.error("❌ RESEND ORDER EMAIL ERROR:", error);

      return NextResponse.json(
        {
          success: false,
          message:
            error.message ||
            "Order confirmation email could not be sent",
        },
        { status: 500 }
      );
    }

    // ==============================
    // SUCCESS
    // ==============================

    console.log(
      "✅ Order confirmation email sent:",
      data
    );

    return NextResponse.json({
      success: true,
      message: "Order confirmation email sent successfully",
      data,
    });

  } catch (error) {
    console.error(
      "❌ SEND ORDER EMAIL ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          error?.message ||
          "Something went wrong while sending order email",
      },
      { status: 500 }
    );
  }
}