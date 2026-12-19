import LegalLayout from '../components/LegalLayout.jsx'
import { LEGAL_DOCS } from '../data/legal.js'

export default function TermsPage() {
  return <LegalLayout doc={LEGAL_DOCS.terms} />
}
