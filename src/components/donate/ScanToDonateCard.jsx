import { useState } from 'react'
import { Check, Copy, Landmark, QrCode, ShieldCheck, Smartphone } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { SITE_CONTACT, UPI_DETAILS } from '../../constants/site'

function buildUpiUri({ amount, cause }) {
  const params = new URLSearchParams({
    pa: UPI_DETAILS.upiId,
    pn: UPI_DETAILS.payeeName,
    cu: 'INR',
    tn: cause && cause !== 'Where Needed Most' ? `Donation - ${cause}` : 'NGO Donation',
  })

  if (amount > 0) {
    params.set('am', String(amount))
  }

  return `upi://pay?${params.toString()}`
}

function ScanToDonateCard({ initialCause = 'Where Needed Most', onAmountChange }) {
  const [selectedAmount, setSelectedAmount] = useState(0)
  const [copiedUpi, setCopiedUpi] = useState(false)
  const [showBankDetails, setShowBankDetails] = useState(false)

  const upiUri = buildUpiUri({ amount: selectedAmount, cause: initialCause })

  const handleSelectAmount = (amount) => {
    setSelectedAmount(amount)
    if (onAmountChange) {
      onAmountChange(amount)
    }
  }

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(UPI_DETAILS.upiId)
      setCopiedUpi(true)
      setTimeout(() => setCopiedUpi(false), 2000)
    } catch {
      setCopiedUpi(false)
    }
  }

  return (
    <div
      id="donate-form-card"
      className="rounded-2xl border border-[#e2e8e5] border-t-4 border-t-[#3cc88f] bg-white p-5 shadow-xl shadow-emerald-950/5 sm:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1a9c68]">
            <QrCode className="h-4 w-4" />
            Instant UPI Donation
          </span>
          <h3 className="mt-1 text-xl font-extrabold text-[#101f1a] sm:text-2xl">
            Scan to Donate
          </h3>
          <p className="mt-0.5 text-xs text-[#6b7c75]">
            Scan this QR code with any UPI app to donate directly
          </p>
        </div>

        {initialCause && initialCause !== 'Where Needed Most' && (
          <span className="rounded-full border border-[#b8e8d0] bg-[#f0faf6] px-3 py-1 text-[11px] font-bold text-[#155738]">
            {initialCause}
          </span>
        )}
      </div>

      {/* Optional Quick Amount Chips */}
      <div className="mt-5">
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#6b7c75]">
          Select amount (optional)
        </p>
        <div className="flex flex-wrap gap-2">
          {UPI_DETAILS.quickAmounts.map((amt) => {
            const isActive = selectedAmount === amt
            return (
              <button
                key={amt}
                type="button"
                onClick={() => handleSelectAmount(amt)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition sm:text-sm ${
                  isActive
                    ? 'border-[#1a7a50] bg-[#1a7a50] text-white shadow-xs'
                    : 'border-[#dce4e0] bg-[#f9fcfb] text-[#16241f] hover:border-[#3cc88f]'
                }`}
              >
                {amt === 0 ? 'Any Amount' : `₹${amt.toLocaleString('en-IN')}`}
              </button>
            )
          })}
        </div>
      </div>

      {/* Scannable UPI QR Box */}
      <div className="mt-5 flex flex-col items-center rounded-2xl border border-[#d9ece3] bg-gradient-to-b from-[#f9fcfb] to-[#f0faf6] p-5 text-center sm:p-6">
        <div className="rounded-2xl border border-[#cce3d8] bg-white p-4 shadow-sm">
          <QRCodeSVG
            value={upiUri}
            size={200}
            level="M"
            bgColor="#ffffff"
            fgColor="#0b3326"
            className="h-44 w-44 sm:h-52 sm:w-52"
          />
        </div>

        <p className="mt-4 text-sm font-bold text-[#101f1a]">
          {selectedAmount > 0
            ? `Scan to pay ₹${selectedAmount.toLocaleString('en-IN')}`
            : 'Scan & enter any amount in your UPI app'}
        </p>

        <div className="mt-2 flex flex-wrap items-center justify-center gap-2 text-[11px] font-semibold text-[#4d5c56]">
          <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 shadow-2xs">
            <Smartphone className="h-3 w-3 text-[#1a9c68]" />
            Google Pay
          </span>
          <span className="rounded-full bg-white px-2.5 py-1 shadow-2xs">PhonePe</span>
          <span className="rounded-full bg-white px-2.5 py-1 shadow-2xs">Paytm</span>
          <span className="rounded-full bg-white px-2.5 py-1 shadow-2xs">BHIM</span>
        </div>

        {/* UPI ID with Copy button */}
        <div className="mt-4 flex w-full max-w-sm items-center justify-between gap-2 rounded-xl border border-[#cce3d8] bg-white px-3.5 py-2.5">
          <div className="min-w-0 text-left">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#6b7c75]">
              UPI ID
            </p>
            <p className="truncate font-mono text-xs font-bold text-[#101f1a] sm:text-sm">
              {UPI_DETAILS.upiId}
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyUpi}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#f0faf6] px-3 py-1.5 text-xs font-bold text-[#155738] transition hover:bg-[#d9ece3]"
          >
            {copiedUpi ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#1a9c68]" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy
              </>
            )}
          </button>
        </div>

        {/* Mobile Direct Open in UPI App link */}
        <a
          href={upiUri}
          className="mt-3 inline-flex w-full max-w-sm items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3cc88f] to-[#1a7a50] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:opacity-95 sm:hidden"
        >
          <Smartphone className="h-4 w-4" />
          Open in UPI App
        </a>
      </div>

      {/* Bank Transfer Toggle */}
      <div className="mt-4 rounded-xl border border-[#e2e8e5] bg-[#fafdfc]">
        <button
          type="button"
          onClick={() => setShowBankDetails((prev) => !prev)}
          className="flex w-full items-center justify-between px-4 py-3 text-left text-xs font-bold text-[#155738]"
        >
          <span className="inline-flex items-center gap-2">
            <Landmark className="h-4 w-4 text-[#1a9c68]" />
            Or donate via Bank Transfer (NEFT / IMPS)
          </span>
          <span>{showBankDetails ? 'Hide' : 'View'}</span>
        </button>

        {showBankDetails && (
          <div className="space-y-1.5 border-t border-[#e8f0ec] px-4 py-3 text-xs text-[#4d5c56]">
            <div className="flex flex-wrap justify-between gap-2">
              <span>Account Name</span>
              <strong className="text-[#101f1a]">{UPI_DETAILS.accountName}</strong>
            </div>
            <div className="flex flex-wrap justify-between gap-2">
              <span>Bank</span>
              <strong className="text-[#101f1a]">{UPI_DETAILS.bankName}</strong>
            </div>
            <div className="flex flex-wrap justify-between gap-2">
              <span>Account No.</span>
              <strong className="font-mono text-[#101f1a]">{UPI_DETAILS.accountNumber}</strong>
            </div>
            <div className="flex flex-wrap justify-between gap-2">
              <span>IFSC Code</span>
              <strong className="font-mono text-[#101f1a]">{UPI_DETAILS.ifscCode}</strong>
            </div>
          </div>
        )}
      </div>

      {/* 80G Receipt Instruction */}
      <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#d9ece3] bg-[#f0faf6] p-3.5 text-xs leading-relaxed text-[#155738]">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1a9c68]" />
        <p>
          <strong>Need an 80G tax receipt?</strong> Share your payment screenshot along with your
          name and PAN number at{' '}
          <strong className="break-all">{SITE_CONTACT.email}</strong> or{' '}
          <strong>{SITE_CONTACT.phone}</strong>.
        </p>
      </div>
    </div>
  )
}

export default ScanToDonateCard
