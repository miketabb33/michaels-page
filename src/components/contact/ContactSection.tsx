'use client'

import React from 'react'
import H1 from '../m-blocks/typography/H1'
import P from '../m-blocks/typography/P'
import Spacer from '../m-blocks/Spacer'
import ContactForm from './ContactForm'

const ContactSection = () => (
  <div>
    <H1>Contact</H1>
    <P>Have a project in mind or just want to say hi? Send a message below.</P>
    <Spacer size="medium" />
    <ContactForm />
  </div>
)

export default ContactSection
