import useReveal from '../hooks/useReveal'

export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const [ref, show] = useReveal()
  return (
    <Tag ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${show ? 'show' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  )
}

export function SectionHeading({ eyebrow, title, text, className = '' }) {
  return (
    <Reveal className={`mx-auto max-w-3xl text-center ${className}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="title mt-3">{title}</h2>
      <div className="divider" />
      {text && <p className="text-base leading-relaxed text-white/65 sm:text-lg">{text}</p>}
    </Reveal>
  )
}
