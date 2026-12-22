import {
  BadgeCheck,
  BarChart3,
  ClipboardCheck,
  FileCheck2,
  MessageCircle,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react'
import { photos, type PhotoInfo } from './photos'

export type Service = {
  slug: string
  icon: LucideIcon
  title: string
  text: string
  overview: string
  includes: string[]
  photo: PhotoInfo
}

export const services: Service[] = [
  {
    slug: 'medical-coding',
    photo: photos.screen,
    icon: FileCheck2,
    title: 'Medical coding',
    text: 'Diagnosis and procedure codes that match what the record says, with questions sent back to you before the claim goes out.',
    overview: 'We review clinical documentation and assign appropriate diagnosis and service codes based on the record and applicable coding guidance. Coding questions are surfaced for provider review when clarification is needed.',
    includes: [
      'Diagnosis and procedure coding review',
      'Modifier and code-pair checks where applicable',
      'Documentation-related coding feedback',
      'Specialty and workflow alignment',
    ],
  },
  {
    slug: 'revenue-cycle-support',
    photo: photos.desk,
    icon: BarChart3,
    title: 'Revenue cycle support',
    text: 'Claim follow-up from charge capture to payment, with reports your team can read at a glance.',
    overview: 'We help practices organize the administrative steps between a completed visit and a resolved claim. Scope is tailored to your existing systems, team responsibilities, and payer mix.',
    includes: [
      'Charge and claim readiness checks',
      'Submission status and follow-up workflows',
      'Payment and adjustment review support',
      'Work queues and clear operational reporting',
    ],
  },
  {
    slug: 'denial-management',
    photo: photos.chart,
    icon: ClipboardCheck,
    title: 'Denial management',
    text: 'Denials sorted by cause, prepared for correction or appeal, and traced back to the pattern behind them.',
    overview: 'We organize denial follow-up around the payer’s stated reason, the claim record, and applicable plan requirements. Corrected claims or appeals are prepared for practice review and authorization before submission.',
    includes: [
      'Denial categorization and prioritization',
      'Remittance and claim detail review',
      'Correction or appeal documentation support',
      'Root-cause trends and follow-up tracking',
    ],
  },
  {
    slug: 'credentialing-support',
    photo: photos.physician,
    icon: BadgeCheck,
    title: 'Credentialing support',
    text: 'Payer enrollment, revalidation and roster updates, with dates and open items tracked.',
    overview: 'We help coordinate the information and follow-up involved in payer enrollment and ongoing provider record maintenance. Payer requirements and timelines vary, so we track status and outstanding items with your team.',
    includes: [
      'Application preparation and document tracking',
      'Enrollment and revalidation status follow-up',
      'Provider roster maintenance support',
      'Outstanding-item and next-step summaries',
    ],
  },
  {
    slug: 'documentation-guidance',
    photo: photos.clipboard,
    icon: MessageCircle,
    title: 'Documentation guidance',
    text: 'Short, practical feedback on the documentation gaps that keep causing coding questions.',
    overview: 'We identify recurring documentation gaps that affect coding clarity and share practical feedback with your team. Clinical judgment and the final documentation remain the responsibility of the treating provider.',
    includes: [
      'Documentation pattern reviews',
      'Coding-focused feedback for providers',
      'Clarification workflow recommendations',
      'Education topics based on recurring patterns',
    ],
  },
  {
    slug: 'compliance-minded-review',
    photo: photos.handover,
    icon: ShieldCheck,
    title: 'Compliance-minded review',
    text: 'Sample-based checks that show where coding and billing habits need attention.',
    overview: 'Structured reviews can help teams spot inconsistencies, understand recurring risk areas, and strengthen internal workflows. Reviews are scoped with the practice and are not a certification or guarantee of compliance.',
    includes: [
      'Sample-based coding and claim quality checks',
      'Findings organized by pattern and priority',
      'Process observations and suggested follow-up',
      'Review notes for practice leadership',
    ],
  },
]
