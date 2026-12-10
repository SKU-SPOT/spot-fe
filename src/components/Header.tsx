import { Link } from 'react-router'

export default function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-14 items-center border-b border-line bg-bg px-5">
      <Link to="/" className="flex items-center gap-2" aria-label="SPOT 홈">
        <img src="/favicon.svg" alt="" className="size-[26px]" />
        <span className="text-xl font-bold tracking-tight">SPOT</span>
      </Link>
    </header>
  )
}
