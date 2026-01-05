"use client"

import React from 'react'
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";

import {initiate} from '@/actions/useractions.js';

const stripePromise = loadStripe(
  process.env.STRIPE_PUBLISHABLE_KEY
);

const PaymentPage = ({username}) => {
  const stripe = useStripe();
  const elements = useElements();

  const pay = async(amount, orderId )=>{
     const res = await initiate(Number(amount), username, paymentForm);

    // STEP 2: client → Stripe confirm payment
    const result = await stripe.confirmCardPayment(res.clientSecret, {
      payment_method: {
        card: elements.getElement(CardElement),
        billing_details: {
          name,
        },
      },
    }); 
  }
  return (
    <>

      {/* this is new line */}

      <div className='cover relative'>
    <img className='object-cover w-full h-[350]' src="https://c10.patreonusercontent.com/4/patreon-media/p/campaign/4842667/452146dcfeb04f38853368f554aadde1/eyJ3IjoxMjAwLCJ3ZSI6MX0%3D/19.gif?token-hash=VLEUnpc7r_dEkd2Yi1lJzGqSoY629Xtc-YtVzMBAsSQ%3D&token-time=1767484800" alt="" />
    <div className='absolute -bottom-12 right-[46%]'>
      <img width={100} height={100} className='border-2 border-white rounded-full' src="https://i.natgeofe.com/n/548467d8-c5f1-4551-9f58-6817a8d2c45e/NationalGeographic_2572187_square.jpg?wp=1&w=136&h=136" alt="" />
    </div>
    </div>
    <div className="info my-20 flex flex-col gap-2 justify-center items-center">
      <div className='font-bold text-lg'>@{username}</div>
      <div className='text-slate-400'>Creating Animated art for VTT's</div>

      <div className='text-slate-400'>21,677 members . 105 posts . $17,640/release</div>
      <div className="payment flex gap-3 w-[80%] mt-10">
        <div className="supporters w-1/2 bg-slate-900 rounded-lg p-10">
          <h2 className='font-bold text-xl my-5'>Supporters</h2>
          <ul className='mx-5'>
            <li className='my-4 flex gap-2 items-center'>
              <img width={45} src="avatar.gif" alt="user avatar" /> 
              <span>Shubham donated <span className='font-bold'>$30</span> with a message "I support your bro. Lots of 💖" </span></li>
            <li className='my-4 flex gap-2 items-center'>
              <img width={45} src="avatar.gif" alt="user avatar" /> 
              <span>Shubham donated <span className='font-bold'>$30</span> with a message "I support your bro. Lots of 💖" </span></li>
            <li className='my-4 flex gap-2 items-center'>
              <img width={45} src="avatar.gif" alt="user avatar" /> 
              <span>Shubham donated <span className='font-bold'>$30</span> with a message "I support your bro. Lots of 💖" </span></li>
            <li className='my-4 flex gap-2 items-center'>
              <img width={45} src="avatar.gif" alt="user avatar" /> 
              <span>Shubham donated <span className='font-bold'>$30</span> with a message "I support your bro. Lots of 💖" </span></li>
            <li className='my-4 flex gap-2 items-center'>
              <img width={45} src="avatar.gif" alt="user avatar" /> 
              <span>Shubham donated <span className='font-bold'>$30</span> with a message "I support your bro. Lots of 💖" </span></li>
            <li className='my-4 flex gap-2 items-center'>
              <img width={45} src="avatar.gif" alt="user avatar" /> 
              <span>Shubham donated <span className='font-bold'>$30</span> with a message "I support your bro. Lots of 💖" </span></li>
            <li className='my-4 flex gap-2 items-center'>
              <img width={45} src="avatar.gif" alt="user avatar" /> 
              <span>Shubham donated <span className='font-bold'>$30</span> with a message "I support your bro. Lots of 💖" </span></li>
            
          </ul>
        </div>
        <div className="makePayment w-1/2 bg-slate-900 rounded-lg p-10">
          <h2 className='font-bold text-xl my-5'>Make a Payment</h2>
          <div className="flex flex-col gap-2">
            <input type="text" className='w-full p-3 bg-slate-800 rounded-lg' placeholder='Enter Name'/>
            <input type="text" className='w-full p-3 bg-slate-800 rounded-lg' placeholder='Enter Message'/>
            <input type="text" className='w-full p-3 bg-slate-800 rounded-lg' placeholder='Enter Amount'/>
            <button type="button" className="text-white rounded-lg bg-gradient-to-br from-green-500 to-blue-700 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-green-200 dark:focus:ring-green-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">Pay</button>
          </div>
          <div className="flex gap-2 mt-5">
            <button className='p-3 bg-slate-800 rounded-lg'>Pay $10</button>
            <button className='p-3 bg-slate-800 rounded-lg'>Pay $20</button>
            <button className='p-3 bg-slate-800 rounded-lg'>Pay $30</button>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default PaymentPage
