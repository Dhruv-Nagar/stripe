const Stripe = require("stripe");
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

exports.createCheckoutSession = async (req, res) => {
  try {
    const { product } = req.body;

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "inr",
            product_data: {
              name: product.name,
            },
            unit_amount: product.price * 100, // ₹ → paise
          },
          quantity: 1,
        },
      ],
      success_url: "http://localhost:3000/transactions",
      cancel_url: "http://localhost:3000/check-out",
    });

    res.status(200).json({ url: session.url });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

exports.getAllTransactions = async (req, res) => {
  console.log('res', res)
  try {
    const sessions = await stripe.checkout.sessions.list({
      limit: 50,
      expand: ["data.payment_intent"],
    });

    const transactions = sessions.data.map((session) => ({
      id: session.id,
      amount: session.amount_total / 100,
      currency: session.currency,
      payment_status: session.payment_status,
      customer_email: session.customer_details?.email,
      payment_method:
        session.payment_intent?.payment_method_types?.[0],
      created_at: new Date(session.created * 1000),
    }));

    res.status(200).json(transactions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
