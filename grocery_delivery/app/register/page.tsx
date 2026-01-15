"use client"
import RegisterForm from '@/util/components/Auth/register-form'
import WelcomePage from '@/util/components/Auth/welcome-page'
import React from 'react'

const Register = () => {
  const [setp , setStep] = React.useState<boolean>(false)
  return (
    <div>
      {
         setp ? <RegisterForm setStep = {setStep}></RegisterForm>  : <WelcomePage setStep= { setStep }></WelcomePage>
      }
    </div>
  )
}

export default Register
