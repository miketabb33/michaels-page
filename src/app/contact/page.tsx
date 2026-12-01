import React from 'react'
import type { Metadata } from 'next'
import NavLayout from '../../components/layouts/NavLayout'
import ContactSection from '../../components/contact/ContactSection'
import { pageMetadata } from '../pageMetadata'

export const metadata: Metadata = pageMetadata({
  title: 'Contact',
  description: 'Get in touch with Michael Tabb.',
  path: '/contact',
})

const ContactPage = () => (
  <NavLayout>
    <ContactSection />
  </NavLayout>
)

export default ContactPage
