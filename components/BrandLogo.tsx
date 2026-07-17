import Image from 'next/image'
import Link from 'next/link'

export function BrandLogo() {
  return (
    <Link href="/" className="inline-flex items-center gap-3">
      <Image
        src="/Logo.png"
        alt="Kool Tech Academy"
        width={200}
        height={60}
        className="h-16 w-auto object-contain"
        priority
      />
    </Link>
  )
}
