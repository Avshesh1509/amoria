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
    // GET REQUEST
    // ==============================

    const body = await req.json();

    const order = body?.order;

    if (!order) {
      return NextResponse.json(
        {
          success: false,
          message: "Order data is required",
        },
        { status: 400 }
      );
    }

    // ==============================
    // ORDER DATA
    // ==============================

    const orderId = order.id;

    const email = order.customer_email;

    const customerName =
      order.customer_name || "Customer";

    const items = Array.isArray(order.items)
      ? order.items
      : [];

    const total = Number(order.total) || 0;

    const paymentMethod =
      order.payment_method || "COD";

    const status =
      order.status || "Pending";

    const shipping = {
      name: order.customer_name || "",
      phone: order.customer_phone || "",
      address: order.address || "",
      city: order.city || "",
      state: order.state || "",
      pincode: order.pincode || "",
    };

    // ==============================
    // VALIDATION
    // ==============================

    if (!orderId) {
      return NextResponse.json(
        {
          success: false,
          message: "Order ID is missing",
        },
        { status: 400 }
      );
    }

    if (!email) {
      return NextResponse.json(
        {
          success: false,
          message: "Customer email is missing",
        },
        { status: 400 }
      );
    }

    // ==============================
    // PRODUCTS HTML
    // ==============================

    const productsHTML = items.length
      ? items
          .map((item) => {
            const price =
              Number(item.price) || 0;

            const quantity =
              Number(item.quantity) || 1;

            const itemTotal =
              price * quantity;

            return `
              <div style="
                padding: 18px 0;
                border-bottom: 1px solid #eeeeee;
              ">

                <div style="
                  display: flex;
                  justify-content: space-between;
                  align-items: flex-start;
                  gap: 20px;
                ">

                  <div>

                    <p style="
                      margin: 0;
                      font-size: 16px;
                      font-weight: 700;
                      color: #333333;
                    ">
                      ${item.name || "Product"}
                    </p>

                    <p style="
                      margin: 7px 0 0;
                      color: #777777;
                      font-size: 14px;
                    ">
                      ₹${price.toLocaleString(
                        "en-IN"
                      )} × ${quantity}
                    </p>

                  </div>

                  <p style="
                    margin: 0;
                    color: #7e22ce;
                    font-size: 16px;
                    font-weight: 700;
                    white-space: nowrap;
                  ">
                    ₹${itemTotal.toLocaleString(
                      "en-IN"
                    )}
                  </p>

                </div>

              </div>
            `;
          })
          .join("")
      : `
        <p style="
          color: #777777;
          padding: 15px 0;
        ">
          No product information available.
        </p>
      `;

    // ==============================
    // ORDER DATE
    // ==============================

    const orderDate = order.created_at
      ? new Date(
          order.created_at
        ).toLocaleString("en-IN")
      : new Date().toLocaleString("en-IN");

    // ==============================
    // SHORT ORDER ID
    // ==============================

    const shortOrderId = String(orderId).slice(
      0,
      8
    );

    // ==============================
    // SEND EMAIL
    // ==============================

    const { data, error } =
      await resend.emails.send({
        from: "AMORIA <onboarding@resend.dev>",

        to: [email],

        subject: `AMORIA Order Confirmed 🎉 #${shortOrderId}`,

        html: `
          <!DOCTYPE html>

          <html>

          <head>

            <meta charset="UTF-8" />

            <meta
              name="viewport"
              content="width=device-width, initial-scale=1.0"
            />

            <title>
              AMORIA Order Confirmation
            </title>

          </head>

          <body style="
            margin: 0;
            padding: 0;
            background: #faf5ff;
            font-family: Arial, Helvetica, sans-serif;
          ">

            <div style="
              width: 100%;
              padding: 35px 15px;
              box-sizing: border-box;
            ">

              <div style="
                max-width: 620px;
                margin: 0 auto;
                background: #ffffff;
                border-radius: 20px;
                overflow: hidden;
                box-shadow: 0 10px 30px rgba(0,0,0,0.08);
              ">

                <!-- HEADER -->

                <div style="
                  background: #7e22ce;
                  padding: 32px 25px;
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
                  padding: 35px 30px;
                ">

                  <h2 style="
                    margin: 0 0 15px;
                    color: #222222;
                    font-size: 25px;
                  ">
                    Order Confirmed 🎉
                  </h2>

                  <p style="
                    margin: 0 0 12px;
                    color: #444444;
                    font-size: 16px;
                    line-height: 1.6;
                  ">
                    Hi ${customerName},
                  </p>

                  <p style="
                    margin: 0;
                    color: #555555;
                    font-size: 15px;
                    line-height: 1.7;
                  ">
                    Thank you for shopping with AMORIA.
                    Your order has been successfully placed.
                    We have received your order and will
                    keep you updated about its progress.
                  </p>

                  <!-- ORDER INFORMATION -->

                  <div style="
                    margin-top: 25px;
                    padding: 20px;
                    background: #faf5ff;
                    border-radius: 15px;
                  ">

                    <p style="
                      margin: 6px 0;
                      color: #444444;
                    ">
                      <strong>Order ID:</strong>
                      #${shortOrderId}
                    </p>

                    <p style="
                      margin: 6px 0;
                      color: #444444;
                    ">
                      <strong>Order Date:</strong>
                      ${orderDate}
                    </p>

                    <p style="
                      margin: 6px 0;
                      color: #444444;
                    ">
                      <strong>Payment:</strong>
                      ${paymentMethod}
                    </p>

                    <p style="
                      margin: 6px 0;
                      color: #444444;
                    ">
                      <strong>Status:</strong>
                      ${status}
                    </p>

                  </div>

                  <!-- PRODUCTS -->

                  <h3 style="
                    margin: 30px 0 10px;
                    color: #333333;
                    font-size: 19px;
                  ">
                    Your Products
                  </h3>

                  ${productsHTML}

                  <!-- TOTAL -->

                  <div style="
                    margin-top: 25px;
                    padding: 20px;
                    background: #f3e8ff;
                    border-radius: 15px;
                    text-align: right;
                  ">

                    <p style="
                      margin: 0;
                      color: #666666;
                      font-size: 14px;
                    ">
                      Total Amount
                    </p>

                    <p style="
                      margin: 6px 0 0;
                      color: #7e22ce;
                      font-size: 28px;
                      font-weight: 700;
                    ">
                      ₹${total.toLocaleString(
                        "en-IN"
                      )}
                    </p>

                  </div>

                  <!-- SHIPPING -->

                  <h3 style="
                    margin: 30px 0 12px;
                    color: #333333;
                    font-size: 19px;
                  ">
                    Shipping Address
                  </h3>

                  <div style="
                    padding: 18px;
                    background: #fafafa;
                    border-radius: 15px;
                    color: #555555;
                    font-size: 14px;
                    line-height: 1.8;
                  ">

                    <strong>
                      ${shipping.name}
                    </strong>

                    <br />

                    ${shipping.address}

                    <br />

                    ${shipping.city},
                    ${shipping.state}

                    <br />

                    ${shipping.pincode}

                    <br />

                    Phone:
                    ${shipping.phone}

                  </div>

                  <!-- MESSAGE -->

                  <p style="
                    margin: 30px 0 0;
                    color: #555555;
                    font-size: 15px;
                    line-height: 1.7;
                  ">
                    We will keep you updated about
                    your order status.
                  </p>

                  <p style="
                    margin: 25px 0 0;
                    text-align: center;
                    color: #7e22ce;
                    font-weight: 700;
                    font-size: 16px;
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
                  font-size: 12px;
                  line-height: 1.6;
                ">

                  © AMORIA — Premium Handmade Resin Art

                </div>

              </div>

            </div>

          </body>

          </html>
        `,
      });

    // ==============================
    // RESEND ERROR
    // ==============================

    if (error) {
      console.error(
        "❌ RESEND ORDER EMAIL ERROR:",
        error
      );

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
      message:
        "Order confirmation email sent successfully",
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