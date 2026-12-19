import LegalLayout from '../components/LegalLayout.jsx'
import { LEGAL_DOCS } from '../data/legal.js'

export default function PrivacyPage() {
  return <LegalLayout doc={LEGAL_DOCS.privacy} />
}
