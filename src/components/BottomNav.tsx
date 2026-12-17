type Activa = 'hoy' | 'semana' | 'compras';

const ITEMS: { id: Activa; href: string; texto: string }[] = [
  { id: 'hoy', href: '#/', texto: 'Hoy' },
  { id: 'semana', href: '#/semana', texto: 'Semana' },
  { id: 'compras', href: '#/compras', texto: 'Compras' },
];

export function BottomNav({ activa }: { activa: Activa }) {
  return (
    <div className="nav-wrap">
      <nav className="nav" aria-label="Principal">
        {ITEMS.map((i) => (
          <a key={i.id} href={i.href} className={i.id === activa ? 'activa' : ''} aria-current={i.id === activa ? 'page' : undefined}>
            {i.texto}
          </a>
        ))}
      </nav>
    </div>
  );
}
