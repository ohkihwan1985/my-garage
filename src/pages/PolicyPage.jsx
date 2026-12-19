import LegalLayout from '../components/LegalLayout.jsx'
import { LEGAL_DOCS } from '../data/legal.js'

export default function PolicyPage() {
  return <LegalLayout doc={LEGAL_DOCS.policy} />
}
