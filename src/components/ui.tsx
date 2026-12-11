import type { PropsWithChildren } from 'react';
import { Link } from 'react-router-dom';
export function Panel({ children }: PropsWithChildren) { return <section className="panel">{children}</section>; }
export function Notice() { return <p className="notice">Belum diimplementasikan · Materi dan latihan akan tersedia pada milestone berikutnya.</p>; }
export function ActionLink({ to, children }: PropsWithChildren<{ to: string }>) { return <Link className="button" to={to}>{children}</Link>; }
