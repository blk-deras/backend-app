import Stripe from "stripe";
import dotenv from "dotenv";

dotenv.config();

const stripe = new Stripe(process.env.SECRET_KEY);

export const createSession = async (req, res) => {
    const session = await stripe.checkout.sessions.create({
        line_items: [
            {
                price_data:{
                    product_data:{
                        name: 'Art',
                        description: 'You are buying this art',
                    },
                    currency: 'mxn',
                    unit_amount: 1000
                },
                quantity: 1,
            }
        ],
        mode: 'payment',
        success_url: 'https://disenodeapp.netlify.app/success',
        cancel_url: 'https://disenodeapp.netlify.app/cancel',
    })
    return res.json(session)

};
