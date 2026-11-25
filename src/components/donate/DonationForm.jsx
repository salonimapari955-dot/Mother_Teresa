import { useState } from 'react'
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  CreditCard,
  Heart,
  Info,
  Lock,
  Smartphone,
  Star,
} from 'lucide-react'
import {
  DONATION_CAUSES,
  DONATION_PRESET_AMOUNTS,
  MONTHLY_SUPPORTED_AMOUNTS,
  SITE_NAME,
} from '../../constants/site'
import { processDonationSubmission } from '../../services/donationService'

const PAYMENT_METHODS = [
  { id: 'UPI / QR', label: 'UPI (GPay, PhonePe, Paytm)', icon: Smartphone },
  { id: 'Card', label: 'Credit / Debit Card', icon: CreditCard },
  { id: 'NetBanking', label: 'NetBanking', icon: Lock },
]

function formatINR(value) {
  return `₹${Number(value).toLocaleString('en-IN')}`
}

function DonationForm({ initialCause = 'Where Needed Most', onAmountChange }) {
  const validInitialCause = DONATION_CAUSES.includes(initialCause)
    ? initialCause
    : 'Where Needed Most'

  const [selectedPreset, setSelectedPreset] = useState(null)
  const [customAmount, setCustomAmount] = useState('')
  const [cause, setCause] = useState(validInitialCause)
  const [fullName, setFullName] = useState('')
  const [mobile, setMobile] = useState('')
  const [email, setEmail] = useState('')
  const [pan, setPan] = useState('')
  const [isMonthly, setIsMonthly] = useState(false)
  const [error, setError] = useState('')

  // Step state: 'form' -> 'checkout' -> 'receipt'
  const [step, setStep] = useState('form')
  const [paymentMethod, setPaymentMethod] = useState('UPI / QR')
  const [receipt, setReceipt] = useState(null)

  const parsedCustom = Number.parseInt(customAmount, 10)
  const activeAmount = selectedPreset ?? (parsedCustom > 0 ? parsedCustom : 0)

  const notifyAmount = (nextAmount) => {
    if (onAmountChange) onAmountChange(nextAmount)
  }

  const handleSelectPreset = (amount) => {
    setSelectedPreset(amount)
    setCustomAmount('')
    setError('')
    notifyAmount(amount)
  }

  const handleCustomAmountChange = (e) => {
    const val = e.target.value
    setCustomAmount(val)
    const parsed = Number.parseInt(val, 10)
    if (parsed > 0) {
      setSelectedPreset(null)
      notifyAmount(parsed)
    } else {
      notifyAmount(0)
    }
    setError('')
  }

  const handleContinueToCheckout = (e) => {
    e.preventDefault()

    if (!activeAmount || activeAmount < 1) {
      setError('Please select an amount above or enter a custom amount to continue.')
      return
    }

    if (isMonthly && !MONTHLY_SUPPORTED_AMOUNTS.includes(activeAmount)) {
      setError(
        'Monthly donation is only available for ₹300, ₹500, ₹1,000, ₹2,000, or ₹4,500. Please select one of these amounts, or uncheck the monthly option to donate this amount once.'
      )
      return
    }

    const digitsOnly = mobile.replace(/\D/g, '')
    if (digitsOnly.length !== 10) {
      setError('Please enter a valid 10-digit mobile number.')
      return
    }

    const trimmedPan = pan.trim().toUpperCase()
    if (trimmedPan && !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(trimmedPan)) {
      setError('Please enter a valid PAN number (e.g. ABCDE1234F) or leave it blank.')
      return
    }

    setError('')
    setStep('checkout')
  }

  const handleCompletePayment = () => {
    const result = processDonationSubmission({
      amount: activeAmount,
      isMonthly,
      cause,
      fullName: fullName.trim(),
      mobile: mobile.replace(/\D/g, ''),
      email: email.trim(),
      pan: pan.trim().toUpperCase(),
      paymentMethod,
    })
    setReceipt(result)
    setStep('receipt')
  }

  const handleReset = () => {
    setSelectedPreset(null)
    setCustomAmount('')
    setFullName('')
    setMobile('')
    setEmail('')
    setPan('')
    setIsMonthly(false)
    setError('')
    setReceipt(null)
    setStep('form')
    notifyAmount(0)
  }

  if (step === 'checkout') {
    return (
      <div
        id="donate-form-card"
        className="rounded-2xl border border-[#e2e8e5] border-t-4 border-t-[#3cc88f] bg-white p-5 shadow-xl shadow-emerald-950/5 sm:p-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#eef3f0] pb-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#1a9c68]">
              Step 2 of 2 &bull; Secure Checkout
            </p>
            <h3 className="mt-1 text-xl font-extrabold text-[#101f1a]">
              Confirm Your Contribution
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setStep('form')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#4d5c56] hover:text-[#101f1a]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Edit Details
          </button>
        </div>

        <div className="mt-5 space-y-2.5 rounded-xl border border-[#d9ece3] bg-[#f0faf6] p-4 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[#4d5c56]">Donation Amount</span>
            <span className="text-lg font-extrabold text-[#155738]">
              {formatINR(activeAmount)}
              {isMonthly ? '/month' : ' (One-Time)'}
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-[#4d5c56]">Preferred Cause</span>
            <span className="font-semibold text-[#101f1a]">{cause}</span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-[#4d5c56]">Donor</span>
            <span className="font-semibold text-[#101f1a]">
              {fullName} ({mobile})
            </span>
          </div>
        </div>

        <div className="mt-5">
          <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#6b7c75]">
            Choose Payment Method
          </p>
          <div className="space-y-2.5">
            {PAYMENT_METHODS.map((method) => {
              const Icon = method.icon
              const selected = paymentMethod === method.id
              return (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => setPaymentMethod(method.id)}
                  className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-semibold transition ${
                    selected
                      ? 'border-[#1a7a50] bg-[#f0faf6] text-[#155738]'
                      : 'border-[#e2e8e5] bg-white text-[#16241f] hover:border-[#9adcc0]'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4 shrink-0 text-[#1a9c68]" />
                    <span>{method.label}</span>
                  </span>
                  {selected && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1a9c68]" />}
                </button>
              )
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={handleCompletePayment}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3cc88f] to-[#1a7a50] px-6 py-3.5 text-base font-bold text-white shadow-md transition hover:opacity-95"
        >
          <Lock className="h-4 w-4" />
          Pay {formatINR(activeAmount)}
          {isMonthly ? '/mo' : ''} Securely
        </button>

        <p className="mt-3 flex flex-wrap items-center justify-center gap-1.5 text-center text-xs text-[#7d8c86]">
          <Lock className="h-3.5 w-3.5 shrink-0 text-[#1a9c68]" />
          <span>Secured Payment Gateway | 80G tax receipt provided</span>
        </p>
      </div>
    )
  }

  if (step === 'receipt' && receipt) {
    return (
      <div
        id="donate-form-card"
        className="rounded-2xl border border-[#b8e8d0] border-t-4 border-t-[#1a9c68] bg-white p-5 shadow-xl shadow-emerald-950/5 sm:p-8"
      >
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#e9f8f1] text-[#1a9c68]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h3 className="mt-4 text-2xl font-extrabold text-[#101f1a]">
            Thank You for Your Generosity!
          </h3>
          <p className="mt-1.5 text-sm text-[#4d5c56]">
            Your contribution to {SITE_NAME} has been recorded.
          </p>
        </div>

        <div className="mt-6 space-y-2.5 rounded-xl border border-[#e2e8e5] bg-[#f9fcfb] p-4 text-sm sm:p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-[#6b7c75]">Transaction ID</span>
            <span className="font-mono text-xs font-bold text-[#101f1a] sm:text-sm">
              {receipt.transactionId}
            </span>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-[#6b7c75]">80G Receipt No.</span>
            <span className="font-mono text-xs font-semibold text-[#155738] sm:text-sm">
              {receipt.receiptNumber}
            </span>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-[#6b7c75]">Amount</span>
            <span className="font-extrabold text-[#1a7a50]">
              {formatINR(receipt.amount)}
              {receipt.isMonthly ? '/month (Monthly Plan)' : ' (One-Time)'}
            </span>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-[#6b7c75]">Cause</span>
            <span className="font-semibold text-[#101f1a]">{receipt.cause}</span>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-[#6b7c75]">Payment Mode</span>
            <span className="font-semibold text-[#101f1a]">{receipt.paymentMethod}</span>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-[#6b7c75]">Donor</span>
            <span className="font-semibold text-[#101f1a]">{receipt.fullName}</span>
          </div>
          {receipt.pan && (
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-[#6b7c75]">PAN (80G)</span>
              <span className="font-mono font-semibold text-[#101f1a]">{receipt.pan}</span>
            </div>
          )}
        </div>

        <p className="mt-4 break-words text-center text-xs text-[#6b7c75]">
          A confirmation copy is ready for <strong>{receipt.email}</strong>.
        </p>

        <button
          type="button"
          onClick={handleReset}
          className="mt-6 w-full rounded-xl border border-[#cce3d8] bg-[#f0faf6] px-5 py-3 text-sm font-bold text-[#155738] transition hover:bg-[#e3f5ec]"
        >
          Make Another Donation
        </button>
      </div>
    )
  }

  return (
    <div
      id="donate-form-card"
      className="rounded-2xl border border-[#e2e8e5] border-t-4 border-t-[#3cc88f] bg-white p-5 shadow-xl shadow-emerald-950/5 sm:p-7"
    >
      <h3 className="text-xl font-extrabold text-[#101f1a]">Make a Donation</h3>
      <p className="mt-1 text-xs text-[#7d8c86]">Support our work — choose your amount</p>

      {error && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-xs font-semibold text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleContinueToCheckout} className="mt-5">
        <div className="mb-2.5 flex items-baseline justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#6b7c75]">
            Choose an amount
          </span>
          <span className="text-[11px] text-[#8d9a94]">One-time or monthly</span>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
          {DONATION_PRESET_AMOUNTS.map((item) => {
            const isSelected = selectedPreset === item.amount
            return (
              <div
                key={item.id}
                className={`relative ${item.wide ? 'col-span-3' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => handleSelectPreset(item.amount)}
                  className={`relative flex h-13 w-full items-center justify-center rounded-xl border text-base font-extrabold tracking-tight transition sm:h-14 sm:text-xl ${
                    isSelected
                      ? 'border-[#1a7a50] bg-gradient-to-br from-[#3cc88f] to-[#1a7a50] text-white shadow-md shadow-emerald-900/20'
                      : item.popular
                        ? 'border-[#8ed8b9] bg-[#f8fdfb] text-[#16241f] hover:-translate-y-0.5 hover:border-[#3cc88f]'
                        : 'border-[#e2e8e5] bg-white text-[#16241f] hover:-translate-y-0.5 hover:border-[#9adcc0]'
                  }`}
                >
                  {item.popular && (
                    <span
                      className={`absolute -top-2.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-0.5 whitespace-nowrap rounded-full px-1.5 py-0.5 text-[9px] font-bold shadow-xs sm:gap-1 sm:px-2 sm:text-[10px] ${
                        isSelected
                          ? 'bg-[#0b3326] text-[#3cc88f]'
                          : 'bg-[#1a9c68] text-white'
                      }`}
                    >
                      <Star className="h-2.5 w-2.5 fill-current" />
                      Most donated
                    </span>
                  )}
                  <span
                    className={`mr-0.5 text-xs font-semibold sm:text-sm ${
                      isSelected ? 'text-white/80' : 'text-[#8e9b95]'
                    }`}
                  >
                    ₹
                  </span>
                  {item.amount.toLocaleString('en-IN')}
                  {isSelected && (
                    <Check className="absolute right-1.5 top-1.5 h-3 w-3 text-white/90 sm:right-2" />
                  )}
                </button>
              </div>
            )
          })}
        </div>

        <p className="mt-2.5 flex items-center gap-1.5 text-xs text-[#6b7c75]">
          <Heart className="h-3.5 w-3.5 shrink-0 fill-[#1a9c68] text-[#1a9c68]" />
          <span>₹250 is the amount most of our donors choose.</span>
        </p>

        <div className="mt-4">
          <label
            htmlFor="custom-amt"
            className="mb-1.5 block text-xs font-bold text-[#16241f]"
          >
            Or enter a custom amount (₹)
          </label>
          <input
            id="custom-amt"
            type="number"
            min="1"
            value={customAmount}
            onChange={handleCustomAmountChange}
            placeholder="e.g. 750"
            className={`w-full rounded-xl border-2 px-3.5 py-2.5 text-sm font-semibold text-[#101f1a] focus:outline-none ${
              parsedCustom > 0 && !selectedPreset
                ? 'border-[#3cc88f] bg-[#f8fdfb]'
                : 'border-[#dce4e0] focus:border-[#3cc88f]'
            }`}
          />
        </div>

        {activeAmount > 0 && (
          <div className="mt-3.5 rounded-xl border border-[#b8e8d0] bg-[#f0faf6] px-4 py-2.5 text-center text-sm text-[#155738]">
            You are donating:{' '}
            <strong className="text-base font-extrabold">
              {formatINR(activeAmount)}
              {isMonthly ? '/month' : ''}
            </strong>
          </div>
        )}

        <div className="mt-4">
          <label
            htmlFor="donate-cause"
            className="mb-1.5 block text-xs font-bold text-[#16241f]"
          >
            Preferred cause <span className="font-normal text-[#9aa5a0]">(optional)</span>
          </label>
          <select
            id="donate-cause"
            value={cause}
            onChange={(e) => setCause(e.target.value)}
            className="w-full rounded-xl border border-[#dce4e0] bg-white px-3.5 py-2.5 text-sm text-[#101f1a] focus:border-[#3cc88f] focus:outline-none"
          >
            {DONATION_CAUSES.map((option) => (
              <option key={option} value={option}>
                {option === 'Where Needed Most' ? 'Where needed most' : option}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-3.5 grid gap-3.5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="donor-name" className="mb-1.5 block text-xs font-bold text-[#16241f]">
              Full Name *
            </label>
            <input
              id="donor-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your full name"
              required
              className="w-full rounded-xl border border-[#dce4e0] px-3.5 py-2.5 text-sm text-[#101f1a] focus:border-[#3cc88f] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="donor-mobile"
              className="mb-1.5 block text-xs font-bold text-[#16241f]"
            >
              Mobile Number *
            </label>
            <input
              id="donor-mobile"
              type="tel"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="10-digit mobile number"
              required
              className="w-full rounded-xl border border-[#dce4e0] px-3.5 py-2.5 text-sm text-[#101f1a] focus:border-[#3cc88f] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="donor-email" className="mb-1.5 block text-xs font-bold text-[#16241f]">
              Email Address *
            </label>
            <input
              id="donor-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              className="w-full rounded-xl border border-[#dce4e0] px-3.5 py-2.5 text-sm text-[#101f1a] focus:border-[#3cc88f] focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-3.5">
          <label htmlFor="donor-pan" className="mb-1.5 block text-xs font-bold text-[#16241f]">
            PAN Card Number{' '}
            <span className="font-normal text-[#9aa5a0]">(optional — for 80G receipt)</span>
          </label>
          <input
            id="donor-pan"
            type="text"
            value={pan}
            onChange={(e) => setPan(e.target.value.toUpperCase())}
            placeholder="ABCDE1234F"
            maxLength={10}
            className="w-full rounded-xl border border-[#dce4e0] px-3.5 py-2.5 text-sm uppercase text-[#101f1a] focus:border-[#3cc88f] focus:outline-none"
          />
          <p className="mt-1.5 flex items-start gap-1.5 text-[11px] text-[#7d8c86]">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1a9c68]" />
            <span>You can share this later to get your tax exemption receipt</span>
          </p>
        </div>

        <div className="mt-4 rounded-xl border border-[#b8e8d0] bg-[#f0faf6] px-3.5 py-3">
          <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#155738]">
            <input
              type="checkbox"
              checked={isMonthly}
              onChange={(e) => {
                setIsMonthly(e.target.checked)
                setError('')
              }}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#1a9c68]"
            />
            <span>
              <strong className="block text-[13px]">Make this a monthly donation</strong>
              <span className="text-[11px] text-[#4d5c56]">
                Available for ₹300, ₹500, ₹1,000, ₹2,000, or ₹4,500 monthly plans.
              </span>
            </span>
          </label>
        </div>

        <button
          type="submit"
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3cc88f] to-[#1a7a50] px-6 py-3.5 text-base font-bold text-white shadow-md transition hover:opacity-95"
        >
          <Heart className="h-4 w-4 fill-current" />
          <span>{isMonthly ? 'Subscribe Monthly' : 'Donate Now'}</span>
        </button>
      </form>

      <p className="mt-3.5 flex flex-wrap items-center justify-center gap-1.5 text-center text-xs text-[#7d8c86]">
        <Lock className="h-3.5 w-3.5 shrink-0 text-[#1a9c68]" />
        <span>Secured Payment Gateway | 80G tax receipt provided</span>
      </p>
    </div>
  )
}

export default DonationForm
