function SectionHeading({ tag, title, accent, subtitle, align = 'center' }) {
  const alignClasses =
    align === 'left' ? 'text-left items-start' : 'text-center items-center mx-auto'

  return (
    <div className={`flex flex-col max-w-2xl ${alignClasses}`}>
      {tag && (
        <span className="inline-flex items-center rounded-full border border-[#d9ece3] bg-[#f0faf6] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#155738]">
          {tag}
        </span>
      )}
      <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#101f1a] sm:text-4xl">
        {title}{' '}
        {accent && <span className="text-[#1a9c68]">{accent}</span>}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-[#4d5c56]">
          {subtitle}
        </p>
      )}
    </div>
  )
}

export default SectionHeading
