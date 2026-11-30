import React from 'react'
import type { Metadata } from 'next'
import NavLayout from '../../components/layouts/NavLayout'
import ProfileAndContentLayout from '../../components/layouts/ProvileAndContentLayout'
import ContactSection from '../../components/contact/ContactSection'
import { pageMetadata } from '../pageMetadata'

export const metadata: Metadata = pageMetadata({
  title: 'Contact',
  description: 'Get in touch with Michael Tabb.',
  path: '/contact',
})

const ContactPage = () => (
  <NavLayout>
    <ProfileAndContentLayout>
      <ContactSection />
    </ProfileAndContentLayout>
  </NavLayout>
)

export default ContactPage
