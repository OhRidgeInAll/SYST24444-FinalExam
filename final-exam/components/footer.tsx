type FooterProps = {
  name: string
  year: number
}

export function Footer({ name, year }: FooterProps) {
  return (
    <footer className="mt-8 border-t border-primary/20 bg-secondary/40">
      <div className="container mx-auto flex flex-col items-center py-4 text-sm text-primary italic">
        <div>Sheridan College</div>
        <div>
          {name} &middot; {year}
        </div>
      </div>
    </footer>
  )
}
