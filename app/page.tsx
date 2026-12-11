import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Activity,
  BarChart3,
  Bot,
  Boxes,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Cpu,
  Factory,
  Gauge,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const modules = [
  {
    icon: ClipboardList,
    number: "01",
    title: "Órdenes de fabricación",
    description:
      "Consulta el estado de los trabajos, prioridades y órdenes de producción desde un único lugar.",
    href: "/protected",
    tag: "Producción",
  },
  {
    icon: Gauge,
    number: "02",
    title: "Control de planta",
    description:
      "Visualiza los indicadores clave y sigue el rendimiento de la actividad productiva.",
    href: "/protected",
    tag: "Rendimiento",
  },
  {
    icon: ShieldCheck,
    number: "03",
    title: "Calidad e incidencias",
    description:
      "Registra incidencias, facilita su seguimiento y mejora la trazabilidad de cada proceso.",
    href: "/protected",
    tag: "Calidad",
  },
  {
    icon: Bot,
    number: "04",
    title: "Inteligencia artificial",
    description:
      "Aprovecha la asistencia inteligente para clasificar incidencias y consultar información.",
    href: "/protected",
    tag: "IA aplicada",
  },
];

const capabilities = [
  { icon: Activity, title: "Visibilidad en tiempo real", text: "Información centralizada para tomar mejores decisiones." },
  { icon: BarChart3, title: "Decisiones basadas en datos", text: "Indicadores que ayudan a entender el rendimiento." },
  { icon: Cpu, title: "Tecnología conectada", text: "Una plataforma que une producción, calidad y análisis." },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f5f7fb] text-slate-900">
      <SiteHeader />

      <section className="relative isolate overflow-hidden bg-[#101d35]">
        <div className="absolute inset-0 -z-10 opacity-25 [background-image:linear-gradient(rgba(255,255,255,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.07)_1px,transparent_1px)] [background-size:44px_44px]" />
        <div className="absolute -right-32 -top-40 -z-10 h-[520px] w-[520px] rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -bottom-48 left-1/4 -z-10 h-[420px] w-[420px] rounded-full bg-cyan-400/10 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 sm:px-10 lg:grid-cols-[1.05fr_.95fr] lg:px-12 lg:py-28">
          <div className="max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-white/[0.07] px-4 py-2 text-xs font-semibold tracking-[.16em] text-blue-200">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,.8)]" />
              DIGITALIZACIÓN INDUSTRIAL · TXIRBIL
            </div>

            <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
              La fábrica del futuro,
              <span className="mt-2 block bg-gradient-to-r from-blue-300 to-cyan-200 bg-clip-text text-transparent">
                conectada hoy.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Toda la información de tu planta en un mismo espacio. Controla
              la producción, mejora la calidad y convierte los datos en
              decisiones inteligentes.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/protected"
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-blue-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/30 transition hover:-translate-y-0.5 hover:bg-blue-400"
              >
                Acceder a la plataforma
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
              <a
                href="#soluciones"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Explorar funcionalidades
                <ChevronRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/10 pt-7 text-sm text-slate-300">
              <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> Producción</span>
              <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> Calidad</span>
              <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> Inteligencia artificial</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[540px]">
            <div className="absolute -inset-5 rounded-[2rem] bg-blue-400/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#172844]/90 p-5 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[.18em] text-blue-200">TXIRBIL · PLANTA 4.0</p>
                  <h2 className="mt-1 text-lg font-semibold text-white">Centro de operaciones</h2>
                </div>
                <div className="rounded-xl border border-emerald-300/20 bg-emerald-400/10 p-3 text-emerald-300">
                  <Factory className="h-5 w-5" />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                  <div className="flex items-center justify-between text-slate-300">
                    <span className="text-xs">Producción</span><Activity className="h-4 w-4 text-blue-300" />
                  </div>
                  <p className="mt-4 text-2xl font-semibold text-white">Control</p>
                  <p className="mt-1 text-xs text-slate-400">Seguimiento de órdenes</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                  <div className="flex items-center justify-between text-slate-300">
                    <span className="text-xs">Rendimiento</span><BarChart3 className="h-4 w-4 text-cyan-300" />
                  </div>
                  <p className="mt-4 text-2xl font-semibold text-white">Análisis</p>
                  <p className="mt-1 text-xs text-slate-400">Indicadores de planta</p>
                </div>
              </div>

              <div className="mt-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-300">Ecosistema digital</p>
                    <p className="mt-1 text-sm font-semibold text-white">Procesos conectados</p>
                  </div>
                  <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-[11px] font-medium text-emerald-300">Plataforma 4.0</span>
                </div>
                <div className="mt-5 grid grid-cols-3 gap-2">
                  {[
                    { icon: ClipboardList, label: "Órdenes" },
                    { icon: ShieldCheck, label: "Calidad" },
                    { icon: Bot, label: "IA" },
                  ].map((item) => (
                    <div key={item.label} className="flex flex-col items-center gap-2 rounded-xl bg-[#0f1d34] px-2 py-4 text-center">
                      <item.icon className="h-5 w-5 text-blue-300" />
                      <span className="text-[11px] font-medium text-slate-300">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex items-center gap-3 rounded-xl bg-blue-500/10 px-4 py-3">
                <Sparkles className="h-4 w-4 shrink-0 text-cyan-300" />
                <p className="text-xs leading-5 text-blue-100">Tecnología, datos e innovación al servicio de la industria.</p>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-2xl border border-white/10 bg-white p-4 shadow-xl sm:flex">
              <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600"><Wrench className="h-5 w-5" /></div>
              <div><p className="text-xs font-semibold text-slate-900">Gestión inteligente</p><p className="text-[11px] text-slate-500">Una planta, una plataforma</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="soluciones" className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12 lg:py-24">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-blue-600">Una plataforma integral</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Todo lo que necesitas para gestionar tu planta.</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-500">Accede a las herramientas que conectan las distintas áreas de TXIRBIL y simplifican el trabajo diario.</p>
        </div>

        <div className="mt-11 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {modules.map((module) => (
            <Link
              key={module.number}
              href={module.href}
              className="group flex min-h-[260px] flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/[0.06]"
            >
              <div className="flex items-start justify-between">
                <div className="rounded-xl bg-blue-50 p-3 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                  <module.icon className="h-5 w-5" />
                </div>
                <span className="text-xs font-semibold tracking-widest text-slate-300">{module.number}</span>
              </div>
              <span className="mt-6 text-[10px] font-bold uppercase tracking-[.16em] text-blue-600">{module.tag}</span>
              <h3 className="mt-2 text-lg font-semibold text-slate-900">{module.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-slate-500">{module.description}</p>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-slate-700">
                <span>Descubrir</span>
                <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-600" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200/70 bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:px-10 lg:grid-cols-[.8fr_1.2fr] lg:px-12 lg:py-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-blue-600">Industria inteligente</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">Más información. Mejores decisiones.</h2>
            <p className="mt-5 text-sm leading-7 text-slate-500">La digitalización permite conectar los procesos de la planta, detectar oportunidades de mejora y trabajar con una visión global del negocio.</p>
            <Link href="/protected" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-500">
              Entrar en TXIRBIL Planta 4.0 <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {capabilities.map((item) => (
              <div key={item.title} className="rounded-2xl bg-[#f5f7fb] p-5">
                <div className="inline-flex rounded-xl bg-white p-3 text-blue-600 shadow-sm"><item.icon className="h-5 w-5" /></div>
                <h3 className="mt-5 text-sm font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-xs leading-6 text-slate-500">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-blue-700 to-[#174078] px-7 py-9 shadow-xl shadow-blue-950/10 sm:px-10 lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-blue-200">Da el siguiente paso</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">Entra en la planta digital de TXIRBIL.</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100/80">Accede a tu espacio de trabajo y descubre las herramientas disponibles.</p>
          </div>
          <Link href="/protected" className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-blue-800 transition hover:bg-blue-50">
            Acceder ahora <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
