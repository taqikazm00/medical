export type Specialty = { slug: string; name: string; check: string }

// Specialties Keystone supports, and what we look at first on their claims.
export const specialties: Specialty[] = [
  { slug: 'internal-medicine', name: 'Internal medicine', check: 'Whether the visit level matches the decision-making or time in the note, and whether chronic conditions are coded as specifically as the record allows.' },
  { slug: 'cardiology', name: 'Cardiology', check: 'Professional and technical components on tests, visits billed on the same day as a procedure, and authorization for imaging.' },
  { slug: 'family-medicine', name: 'Family medicine', check: 'Preventive visits where a separate problem was also treated, and vaccine products paired with their administration codes.' },
  { slug: 'pediatrics', name: 'Pediatrics', check: 'Age-based preventive codes, vaccine counseling and component counts, and newborn coverage details.' },
  { slug: 'behavioral-health', name: 'Behavioral health', check: 'Session times against time-based codes, telehealth rules for each payer, and visit or authorization limits.' },
  { slug: 'urgent-care', name: 'Urgent care', check: 'Place of service, procedures done during a visit, and coverage details collected at a busy front desk.' },
]
