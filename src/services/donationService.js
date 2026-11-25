/**
 * Frontend service helpers for donation, contact, and newsletter workflows.
 * Currently simulates backend responses cleanly so API endpoints can be wired later.
 */

function generateReferenceId(prefix) {
  const randomPart = Math.random().toString(36).substring(2, 8).toUpperCase()
  const timePart = Date.now().toString().slice(-5)
  return `${prefix}-${timePart}-${randomPart}`
}

export function processDonationSubmission(payload) {
  return {
    transactionId: generateReferenceId(payload.isMonthly ? 'SUB' : 'DON'),
    receiptNumber: generateReferenceId('80G'),
    submittedAt: new Date().toISOString(),
    ...payload,
  }
}

export function submitContactMessage(payload) {
  return {
    ticketId: generateReferenceId('MSG'),
    submittedAt: new Date().toISOString(),
    ...payload,
  }
}

export function submitNewsletterSubscription(payload) {
  return {
    subscribedAt: new Date().toISOString(),
    ...payload,
  }
}
