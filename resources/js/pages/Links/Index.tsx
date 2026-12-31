import { Link, useForm } from '@inertiajs/react';
import type { FormEvent, ReactNode } from 'react';

type Link = {
    id: number;
    url: string;
    code: string;
    clicks: number;
    expires_at: string | null;
    created_at: string;
    updated_at: string;
};

interface Props {
    links: Link[];
}

export default function Index({ links }: Props) {
    const form = useForm({ url: '' });
    const totalClicks = links.reduce((total, link) => total + link.clicks, 0);

    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        form.post('/links', {
            onSuccess: () => form.reset(),
        });
    }

    return (
        <div className="relative min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-linear-to-b from-indigo-100/70 to-transparent dark:from-indigo-950/40"
            />
            <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-5 py-8 sm:px-8 lg:px-10">
                <header className="flex items-center justify-between">
                    <Link
                        href="/"
                        className="flex items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600"
                    >
                        <span className="flex size-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/20">
                            <LinkIcon className="size-5" />
                        </span>
                        <span className="text-3xl font-bold tracking-tight">Shortener</span>
                    </Link>
                    <span className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3.5 py-2 text-xs font-medium text-slate-600 shadow-sm sm:inline-flex dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300">
                        <span className="size-2 rounded-full bg-emerald-500" />
                        Seu espaço de links
                    </span>
                </header>

                <main className="mx-auto w-full max-w-4xl flex-1 py-14 sm:py-20">
                    <section className="mb-10 text-center sm:mb-12">
                        <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-white/80 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-indigo-700 shadow-sm dark:border-indigo-900 dark:bg-slate-900/80 dark:text-indigo-300">
                            LINKS SIMPLES. RESULTADOS CLAROS.
                        </span>
                        <h1 className="text-4xl leading-tight font-bold tracking-tight text-slate-950 sm:text-5xl dark:text-white">
                            Encurte seus links.
                            <span className="block bg-linear-to-r from-indigo-600 to-violet-500 bg-clip-text text-transparent dark:from-indigo-400 dark:to-violet-300">
                                Amplie seu alcance.
                            </span>
                        </h1>
                        <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg dark:text-slate-400">
                            Transforme URLs longas em links curtos e acompanhe cada acesso em um só lugar.
                        </p>
                    </section>

                    <section
                        aria-labelledby="create-link-heading"
                        className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xl shadow-slate-200/60 sm:p-8 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20"
                    >
                        <div className="mb-5 flex items-start gap-4">
                            <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300">
                                <LinkIcon className="size-5" />
                            </span>
                            <div>
                                <h2 id="create-link-heading" className="text-lg font-semibold tracking-tight">
                                    Crie um novo link
                                </h2>
                                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                    Cole abaixo o endereço que você quer compartilhar.
                                </p>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
                            <label className="relative min-w-0 flex-1">
                                <span className="sr-only">URL para encurtar</span>
                                <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-slate-400">
                                    <GlobeIcon className="size-5" />
                                </span>
                                <input
                                    type="url"
                                    value={form.data.url}
                                    onChange={(e) => form.setData('url', e.target.value)}
                                    placeholder="https://exemplo.com/seu-link"
                                    aria-invalid={Boolean(form.errors.url)}
                                    aria-describedby={form.errors.url ? 'url-error' : undefined}
                                    className="h-14 w-full rounded-2xl border border-slate-200 bg-slate-50/80 pr-4 pl-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100 disabled:opacity-60 sm:text-base dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-indigo-500 dark:focus:bg-slate-950 dark:focus:ring-indigo-950"
                                />
                            </label>
                            <button
                                type="submit"
                                disabled={form.processing}
                                className="inline-flex h-14 shrink-0 items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-6 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {form.processing ? 'Encurtando…' : 'Encurtar link'}
                                {!form.processing && <ArrowRightIcon className="size-4" />}
                            </button>
                        </form>
                        {form.errors.url && (
                            <p
                                id="url-error"
                                role="alert"
                                className="mt-3 text-sm font-medium text-rose-600 dark:text-rose-400"
                            >
                                {form.errors.url}
                            </p>
                        )}
                    </section>

                    <section aria-label="Resumo dos links" className="mt-6 grid gap-4 sm:grid-cols-2">
                        <StatCard
                            icon={<LinkIcon className="size-5" />}
                            label="Links criados"
                            value={links.length}
                            accent="indigo"
                        />
                        <StatCard
                            icon={<ClickIcon className="size-5" />}
                            label="Acessos registrados"
                            value={totalClicks}
                            accent="violet"
                        />
                    </section>

                    <section aria-labelledby="links-heading" className="mt-10">
                        <div className="mb-4 flex items-end justify-between gap-4">
                            <div>
                                <p className="text-xs font-semibold tracking-[0.16em] text-indigo-600 uppercase dark:text-indigo-400">
                                    Sua biblioteca
                                </p>
                                <h2 id="links-heading" className="mt-1 text-xl font-bold tracking-tight">
                                    Links recentes
                                </h2>
                            </div>
                            <span className="rounded-full bg-slate-200/70 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                                {links.length} {links.length === 1 ? 'link' : 'links'}
                            </span>
                        </div>

                        {links.length === 0 ? (
                            <div className="rounded-3xl border border-dashed border-slate-300 bg-white/70 px-6 py-12 text-center dark:border-slate-700 dark:bg-slate-900/50">
                                <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300">
                                    <LinkIcon className="size-5" />
                                </span>
                                <h3 className="mt-4 font-semibold">Sua lista está pronta para começar</h3>
                                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500 dark:text-slate-400">
                                    Crie seu primeiro link usando o campo acima. Ele aparecerá aqui com a contagem de
                                    acessos.
                                </p>
                            </div>
                        ) : (
                            <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
                                <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                                    {links.map((link) => (
                                        <li
                                            key={link.id}
                                            className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6"
                                        >
                                            <div className="flex min-w-0 items-start gap-4">
                                                <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300">
                                                    <GlobeIcon className="size-5" />
                                                </span>
                                                <div className="min-w-0">
                                                    <a
                                                        href={`/${link.code}`}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="inline-flex max-w-full items-center gap-1.5 font-semibold text-indigo-700 hover:text-indigo-900 hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:text-indigo-300 dark:hover:text-indigo-200"
                                                    >
                                                        <span className="truncate">/{link.code}</span>
                                                        <ArrowUpRightIcon className="size-4 shrink-0" />
                                                    </a>
                                                    <p
                                                        title={link.url}
                                                        className="mt-1 max-w-2xl truncate text-sm text-slate-500 dark:text-slate-400"
                                                    >
                                                        {link.url}
                                                    </p>
                                                    {link.expires_at && (
                                                        <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-amber-700 dark:text-amber-400">
                                                            <ClockIcon className="size-3.5" />
                                                            Expira em {link.expires_at}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="flex shrink-0 items-center gap-2 pl-14 text-sm sm:pl-0">
                                                <span className="flex size-8 items-center justify-center rounded-lg bg-violet-50 text-violet-600 dark:bg-violet-950 dark:text-violet-300">
                                                    <ClickIcon className="size-4" />
                                                </span>
                                                <span className="font-semibold tabular-nums">
                                                    {link.clicks.toLocaleString('pt-BR')}
                                                </span>
                                                <span className="text-slate-500 dark:text-slate-400">
                                                    {link.clicks === 1 ? 'acesso' : 'acessos'}
                                                </span>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </section>
                </main>

                <footer className="py-6 text-center text-xs text-slate-400 dark:text-slate-500">
                    Feito para compartilhar o que importa.
                </footer>
            </div>
        </div>
    );
}

function StatCard({
    icon,
    label,
    value,
    accent,
}: {
    icon: ReactNode;
    label: string;
    value: number;
    accent: 'indigo' | 'violet';
}) {
    const accentClasses =
        accent === 'indigo'
            ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300'
            : 'bg-violet-50 text-violet-600 dark:bg-violet-950 dark:text-violet-300';

    return (
        <div className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white px-5 py-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <span className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${accentClasses}`}>
                {icon}
            </span>
            <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
                <p className="mt-0.5 text-2xl font-bold tracking-tight tabular-nums">{value.toLocaleString('pt-BR')}</p>
            </div>
        </div>
    );
}

function LinkIcon({ className }: { className?: string }) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className={className}
        >
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10 13a5 5 0 0 0 7.07 0l3-3A5 5 0 0 0 13 2.93l-1.72 1.71"
            />
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M14 11a5 5 0 0 0-7.07 0l-3 3A5 5 0 0 0 11 21.07l1.72-1.71"
            />
        </svg>
    );
}

function GlobeIcon({ className }: { className?: string }) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className={className}
        >
            <circle cx="12" cy="12" r="9" />
            <path strokeLinecap="round" d="M3 12h18M12 3a14 14 0 0 1 0 18m0-18a14 14 0 0 0 0 18" />
        </svg>
    );
}

function ClickIcon({ className }: { className?: string }) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className={className}
        >
            <path strokeLinecap="round" strokeLinejoin="round" d="m5 3 14 9-7 1-3 7L5 3Z" />
        </svg>
    );
}

function ArrowRightIcon({ className }: { className?: string }) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className={className}
        >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
        </svg>
    );
}

function ArrowUpRightIcon({ className }: { className?: string }) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className={className}
        >
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 17 17 7M7 7h10v10" />
        </svg>
    );
}

function ClockIcon({ className }: { className?: string }) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className={className}
        >
            <circle cx="12" cy="12" r="9" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
        </svg>
    );
}
