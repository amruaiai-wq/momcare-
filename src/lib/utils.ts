import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Calculate age from date of birth
export function calculateAge(dateOfBirth: string | Date): {
  years: number
  months: number
  totalMonths: number
} {
  const birth = new Date(dateOfBirth)
  const today = new Date()
  
  let years = today.getFullYear() - birth.getFullYear()
  let months = today.getMonth() - birth.getMonth()
  
  if (months < 0) {
    years--
    months += 12
  }
  
  // Adjust for day of month
  if (today.getDate() < birth.getDate()) {
    months--
    if (months < 0) {
      years--
      months += 12
    }
  }
  
  const totalMonths = years * 12 + months
  
  return { years, months, totalMonths }
}

// Format age for display
export function formatAge(dateOfBirth: string | Date, locale: 'th' | 'en'): string {
  const { years, months, totalMonths } = calculateAge(dateOfBirth)
  
  if (totalMonths < 1) {
    return locale === 'th' ? 'แรกเกิด' : 'Newborn'
  }
  
  if (totalMonths < 12) {
    return locale === 'th' ? `${totalMonths} เดือน` : `${totalMonths} month${totalMonths > 1 ? 's' : ''}`
  }
  
  if (months === 0) {
    return locale === 'th' ? `${years} ปี` : `${years} year${years > 1 ? 's' : ''}`
  }
  
  if (locale === 'th') {
    return `${years} ปี ${months} เดือน`
  }
  
  return `${years} year${years > 1 ? 's' : ''}, ${months} month${months > 1 ? 's' : ''}`
}

// Get age group key for routing
export function getAgeGroupKey(totalMonths: number): string {
  if (totalMonths < 1) return 'newborn'
  if (totalMonths < 4) return '1-3-months'
  if (totalMonths < 7) return '4-6-months'
  if (totalMonths < 13) return '7-12-months'
  if (totalMonths < 25) return '1-2-years'
  if (totalMonths < 37) return '2-3-years'
  if (totalMonths < 49) return '3-4-years'
  if (totalMonths < 61) return '4-5-years'
  return '5-6-years'
}

// Calculate pregnancy week from due date
export function calculatePregnancyWeek(dueDate: string | Date): number {
  const due = new Date(dueDate)
  const today = new Date()
  const totalPregnancyDays = 280 // 40 weeks
  const daysRemaining = Math.ceil((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
  const daysPassed = totalPregnancyDays - daysRemaining
  return Math.max(1, Math.min(42, Math.floor(daysPassed / 7) + 1))
}

// Get trimester from week
export function getTrimester(week: number): 1 | 2 | 3 {
  if (week <= 12) return 1
  if (week <= 26) return 2
  return 3
}
