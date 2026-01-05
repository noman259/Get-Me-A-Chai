"use server"

import Stripe from 'stripe';
import connectDb from '@/db/connectDb.js';
import User from '@/models/User';
import Payment from  '@models/Payment'


export const initiate = async (amount, to_username, paymentForm) => {
    await connectDb();
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

    let options = {
        amount: Number.parseInt(amount),
        currency: "USD"
    }


    let x = await stripe.paymentIntents.create(options)
    console.log(x);

    await Payment.create({
        oid: x.id, amount: amount, to_username: to_username, name: paymentForm.name, message: paymentForm.message
    })

    return {clientSecret: x.client_secret,paymentIntentId: x.id};
}