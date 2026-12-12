import type { PropsWithChildren } from 'react';
import { Link } from 'react-router-dom';
export function Panel({ children }: PropsWithChildren) { return <section className="panel">{children}</section>; }
export function ActionLink({ to, children }: PropsWithChildren<{ to: string }>) { return <Link className="button" to={to}>{children}</Link>; }
