import PaymentPage from '@/components/PaymentPage'
import React from 'react'

const Username = async({params}) => {
  const p = await params
  return (
    <>
    <PaymentPage username={p.username}/>
    </>
  )
}

export default Username
