import React from 'react'
import type { Metadata } from 'next'
import NavLayout from '../../components/layouts/NavLayout'
import RecommendedBooks from '../../components/recommended-books/RecommendedBooks'
import { pageMetadata } from '../pageMetadata'

export const metadata: Metadata = pageMetadata({
  title: 'Recommended Books',
  description:
    'Books recommended by Michael Tabb — on software engineering, agile practices, teamwork, and building great products.',
  path: '/recommended-books',
})

const RecommendedBooksPage = () => (
  <NavLayout>
    <RecommendedBooks />
  </NavLayout>
)

export default RecommendedBooksPage
