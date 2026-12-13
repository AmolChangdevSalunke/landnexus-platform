import type { LucideIcon } from 'lucide-react'
import {
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Info,
  MapPin,
  MapPinned,
  ShieldCheck,
} from 'lucide-react'

interface PreviewStepProps {
  step: string
  title: string
  meta: string
  status: string
  icon: LucideIcon
  statusIcon: LucideIcon
}

function PreviewStep({
  step,
  title,
  meta,
  status,
  icon: Icon,
  statusIcon: StatusIcon,
}: PreviewStepProps) {
  return (
    <div className="rounded-2xl bg-white p-3 text-slate-900 shadow-[0_8px_24px_-16px_rgba(4,32,20,0.6)]">
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-forest-50 text-forest-700">
          <Icon aria-hidden="true" className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-slate-400">
            {step}
          </p>
          <p className="mt-0.5 truncate text-sm font-bold text-slate-900">{title}</p>
          <p className="truncate text-[11px] text-slate-500">{meta}</p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-forest-50 px-2 py-1 text-[9px] font-semibold text-forest-700">
          <StatusIcon aria-hidden="true" className="h-3 w-3" />
          <span className="hidden min-[430px]:inline">{status}</span>
        </span>
      </div>
    </div>
  )
}

function StepConnector({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 px-1 py-1">
      <span aria-hidden="true" className="h-px flex-1 bg-white/15" />
      <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[9px] font-medium text-emerald-50/80">
        {label}
      </span>
      <span aria-hidden="true" className="h-px flex-1 bg-white/15" />
    </div>
  )
}

export function HeroPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[560px] lg:mr-0 lg:max-w-none">
      <div
        aria-hidden="true"
        className="absolute -right-8 -top-10 h-44 w-44 rounded-full bg-forest-200/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-12 -left-10 h-52 w-52 rounded-full bg-forest-300/30 blur-3xl"
      />

      <div className="relative rounded-[2rem] bg-forest-800 p-2.5 shadow-[0_40px_80px_-32px_rgba(6,40,28,0.6)] ring-1 ring-forest-900/20 sm:p-3">
        <div className="rounded-[1.5rem] bg-forest-900 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-100">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-70 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300" />
              </span>
              Acquisition workflow · Preview
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-50 ring-1 ring-white/15">
              <Info aria-hidden="true" className="h-3 w-3" />
              Sample case
            </span>
          </div>

          <h2 className="mt-3 text-lg font-bold tracking-tight text-white">
            Pune Metro Corridor <span className="text-emerald-200/70">·</span> Maharashtra
          </h2>
          <p className="mt-0.5 text-[11px] leading-5 text-emerald-100/70">
            From approved proposal to possession, tracked in one place.
          </p>

          <div className="mt-4">
            <PreviewStep
              step="Step 1 · Proposal"
              title="Proposal approved"
              meta="12.4 ha · Pune district"
              status="Approved"
              icon={FileCheck2}
              statusIcon={CheckCircle2}
            />
            <StepConnector label="Records linked" />
            <PreviewStep
              step="Step 2 · Land records"
              title="18 parcels verified"
              meta="3 villages · ownership checked"
              status="Verified"
              icon={MapPinned}
              statusIcon={ShieldCheck}
            />
            <StepConnector label="Acquisition in progress" />
            <PreviewStep
              step="Step 3 · Award & possession"
              title="Notices issued to 18 owners"
              meta="Compensation ready · R&R tracked"
              status="Notice issued"
              icon={ClipboardCheck}
              statusIcon={CheckCircle2}
            />
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <div className="rounded-2xl bg-white/[0.06] p-3 ring-1 ring-white/10">
              <div className="flex items-center justify-between gap-1">
                <span className="text-[10px] font-medium text-emerald-100/70">Case progress</span>
                <span className="rounded-full bg-emerald-300/15 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-emerald-200">
                  On track
                </span>
              </div>
              <p className="mt-1 text-2xl font-bold tracking-tight text-white">72%</p>
              <p className="text-[10px] text-emerald-100/60">18 of 25 milestones</p>
              <div
                role="img"
                aria-label="Case progress: 72 percent complete"
                className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10"
              >
                <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-emerald-300 to-emerald-200" />
              </div>
            </div>

            <div className="rounded-2xl bg-white/[0.06] p-3 ring-1 ring-white/10">
              <div className="flex items-center justify-between gap-1">
                <span className="text-[10px] font-medium text-emerald-100/70">Field survey</span>
                <span className="rounded-full bg-emerald-300/15 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-emerald-200">
                  Scheduled
                </span>
              </div>
              <p className="mt-1 text-sm font-bold leading-5 text-white">Pune → 3 villages</p>
              <p className="text-[10px] text-emerald-100/60">18 parcels mapped</p>
              <div className="mt-3 flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-emerald-200" />
                <span className="h-px flex-1 bg-emerald-200/40" />
                <span className="h-2 w-2 rounded-full bg-emerald-200/70" />
                <span className="h-px flex-1 bg-emerald-200/40" />
                <span className="h-2 w-2 rounded-full border border-emerald-200/70" />
              </div>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white/[0.06] px-3 py-2 text-[9px] font-medium text-emerald-100/80 ring-1 ring-white/10">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5 text-emerald-200" />
              Every change audited
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-emerald-200" />
              District-scoped access
            </span>
          </div>
        </div>
      </div>

      <p className="mx-auto mt-4 max-w-sm text-center text-[10px] font-medium leading-4 text-slate-500">
        Illustrative workflow only. No live personal or land data is shown.
      </p>

      <div className="absolute -right-1 -top-3 hidden items-center gap-2 rounded-xl bg-white px-3 py-2 text-[10px] font-bold text-forest-800 shadow-[0_16px_36px_-18px_rgba(6,40,28,0.55)] ring-1 ring-forest-100 sm:flex lg:-right-5">
        <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-forest-50">
          <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5 text-forest-600" />
        </span>
        Possession ready
      </div>

      <div className="absolute -bottom-4 left-2 hidden items-center gap-2 rounded-xl bg-white px-3 py-2 text-[10px] font-bold text-forest-800 shadow-[0_16px_36px_-18px_rgba(6,40,28,0.55)] ring-1 ring-forest-100 sm:flex lg:-left-5">
        <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-forest-50">
          <Building2 aria-hidden="true" className="h-3.5 w-3.5 text-forest-600" />
        </span>
        Next: compensation
      </div>
    </div>
  )
}
