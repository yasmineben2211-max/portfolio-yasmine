import Link from "next/link"

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-5 text-center">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-3 font-serif text-4xl text-ink">Page introuvable · Page not found</h1>
      <Link href="/fr" className="btn-primary mt-8">Accueil · Home</Link>
    </div>
  )
}
