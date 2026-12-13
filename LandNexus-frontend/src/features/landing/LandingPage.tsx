import type { LucideIcon } from 'lucide-react'
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  Briefcase,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  FileCheck2,
  IndianRupee,
  Landmark,
  MapPinned,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import logoUrl from '../../assets/landnexus-logo.png'
import { LinkButton } from '../../components/ui/LinkButton'
import { APP_TAGLINE } from '../../utils/strings'
import { cn } from '../../utils/cn'
import { HeroPreview } from './HeroPreview'
import { LandingHeader } from './LandingHeader'

const HERO_FEATURES = ['Audit-ready by design', 'Scope-aware access', 'Workflow-driven']

interface WorkflowStep {
  title: string
  description: string
  icon: LucideIcon
}

const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    title: 'Propose',
    description:
      'Consultants and departments create proposals with districts, villages and affected area. Makers and checkers approve them.',
    icon: FileCheck2,
  },
  {
    title: 'Verify records',
    description:
      'Parcels, landowners, 7/12 and 8A extracts and document versions are recorded, validated and audited.',
    icon: MapPinned,
  },
  {
    title: 'Acquire',
    description:
      'Surveys, notices, objections and awards move through a controlled case workflow with SLA tracking.',
    icon: ClipboardCheck,
  },
  {
    title: 'Compensate',
    description:
      'Approved rate cards and rule sets produce transparent estimates. Payments and R&R benefits stay tracked.',
    icon: IndianRupee,
  },
]

interface PlatformFeature {
  title: string
  description: string
  icon: LucideIcon
}

const PLATFORM_FEATURES: PlatformFeature[] = [
  {
    title: 'GIS mapping',
    description:
      'District coverage, project alignments and PostGIS boundaries built from officer-entered geometry.',
    icon: MapPinned,
  },
  {
    title: 'Role-based access',
    description:
      'Permissions and geographic scope are enforced by the backend, not just hidden in the interface.',
    icon: ShieldCheck,
  },
  {
    title: 'Audit-ready',
    description:
      'An append-only audit trail and login history keep every handoff traceable and reviewable.',
    icon: ScrollText,
  },
  {
    title: 'Valuation engine',
    description:
      'Configurable rate cards and rule sets turn approved policy into consistent, explainable estimates.',
    icon: IndianRupee,
  },
  {
    title: 'Alerts and SLA',
    description:
      'Notifications, escalation rules and unread badges keep the right officer informed at the right time.',
    icon: Bell,
  },
  {
    title: 'Monitoring and MIS',
    description:
      'Live dashboards, NLAMS progress and CSV reports give portfolio-level oversight without spreadsheets.',
    icon: BarChart3,
  },
]

interface ImpactItem {
  title: string
  description: string
  icon: LucideIcon
}

const IMPACT_ITEMS: ImpactItem[] = [
  {
    title: 'No orphaned records',
    description:
      'Parcels, notices, awards and documents stay linked to the case that needs them.',
    icon: FileCheck2,
  },
  {
    title: 'No invented numbers',
    description:
      'Compensation comes only from approved rate cards and rule sets, with a visible calculation trail.',
    icon: ScrollText,
  },
  {
    title: 'No hidden scope',
    description:
      'Every action is checked against the user role and assigned state, division or district.',
    icon: ShieldCheck,
  },
]

interface Audience {
  title: string
  description: string
  icon: LucideIcon
}

const AUDIENCES: Audience[] = [
  {
    title: 'Government departments',
    description:
      'Track proposals, projects and acquisition cases across every district in scope.',
    icon: Landmark,
  },
  {
    title: 'Consultants',
    description:
      'Prepare and submit proposals with clear status, versions and review history.',
    icon: Briefcase,
  },
  {
    title: 'Field officers',
    description:
      'Record surveys, serve notices and update case progress from a single worklist.',
    icon: ClipboardCheck,
  },
  {
    title: 'Finance and audit',
    description:
      'Review valuations, simulated payments, R&R benefits and the complete audit trail.',
    icon: IndianRupee,
  },
  {
    title: 'Citizens',
    description:
      'Follow transparent notices and compensation status with personal data masked.',
    icon: Users,
  },
]

function SectionHeading({
  eyebrow,
  title,
  description,
  tone = 'light',
  align = 'center',
}: {
  eyebrow: string
  title: string
  description: string
  tone?: 'light' | 'dark'
  align?: 'center' | 'left'
}) {
  const dark = tone === 'dark'
  return (
    <div
      className={cn(
        'max-w-2xl',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
      )}
    >
      <p
        className={cn(
          'text-xs font-bold uppercase tracking-[0.2em]',
          dark ? 'text-emerald-300' : 'text-forest-600',
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          'mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl',
          dark ? 'text-white' : 'text-navy-900',
        )}
      >
        {title}
      </h2>
      <p
        className={cn(
          'mt-4 text-sm leading-6 sm:text-base',
          dark ? 'text-emerald-100/75' : 'text-slate-600',
        )}
      >
        {description}
      </p>
    </div>
  )
}

export function LandingPage() {
  const year = new Date().getFullYear()

  return (
    <div className="min-h-screen bg-cream text-slate-900">
      <LandingHeader />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-40 top-24 h-80 w-80 rounded-full bg-forest-200/40 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-forest-100/60 blur-3xl"
          />

          <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-5 pb-20 pt-14 sm:px-8 sm:pt-20 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:pb-24 lg:pt-24">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-forest-200 bg-white px-3.5 py-1.5 text-[11px] font-bold text-forest-700 shadow-sm">
                <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
                Smarter land acquisition workflows
              </span>

              <h1 className="mt-6 text-[2.65rem] font-extrabold leading-[1.02] tracking-[-0.045em] text-navy-950 sm:text-6xl xl:text-[4.35rem]">
                From land records{' '}
                <span className="block text-forest-700">to real projects.</span>
              </h1>

              <p className="mt-6 max-w-lg text-base leading-7 text-slate-600">
                LandNexus connects fragmented land records, field surveys and approvals into
                one transparent acquisition workflow — so every project moves from proposal
                to possession with clarity and speed.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <LinkButton
                  to="/login"
                  variant="brand"
                  size="lg"
                  className="rounded-xl px-6 font-bold shadow-lg shadow-forest-900/15"
                >
                  Get started
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </LinkButton>
                <a
                  href="#how-it-works"
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-700 transition-colors hover:border-forest-300 hover:bg-forest-50 hover:text-forest-800"
                >
                  See how it works
                  <ChevronRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </div>

              <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-slate-600">
                {HERO_FEATURES.map((feature) => (
                  <li key={feature} className="inline-flex items-center gap-2">
                    <CheckCircle2
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-forest-600"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <HeroPreview />
          </div>
        </section>

        {/* How it works */}
        <section
          id="how-it-works"
          className="scroll-mt-24 border-y border-forest-100 bg-white py-20"
        >
          <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
            <SectionHeading
              eyebrow="How it works"
              title="One workflow, from proposal to possession."
              description="Land acquisition is a chain of handoffs. LandNexus keeps each handoff visible, permission-checked and connected to the same case."
            />

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {WORKFLOW_STEPS.map((step, index) => (
                <article
                  key={step.title}
                  className="group relative rounded-2xl border border-slate-200 bg-cream/60 p-6 transition-colors hover:border-forest-200 hover:bg-forest-50/60"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-forest-700 shadow-sm ring-1 ring-forest-100">
                      <step.icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-bold tabular-nums text-slate-300">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-bold text-navy-900">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Platform */}
        <section
          id="platform"
          className="relative scroll-mt-24 overflow-hidden bg-forest-900 py-20 text-white"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-48 -left-24 h-96 w-96 rounded-full border border-white/10"
          />

          <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
            <SectionHeading
              tone="dark"
              eyebrow="The platform"
              title="Enterprise controls, without enterprise clutter."
              description="Every module shares one data model, one permission system and one audit trail — so officers spend time on decisions, not reconciliation."
            />

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PLATFORM_FEATURES.map((feature) => (
                <article
                  key={feature.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm transition-colors hover:bg-white/[0.1]"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-300/15 text-emerald-200">
                    <feature.icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-white">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-emerald-100/70">
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Impact */}
        <section id="impact" className="scroll-mt-24 bg-cream py-20">
          <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <SectionHeading
                align="left"
                eyebrow="Impact"
                title="Built for accountability at every stage."
                description="Public land acquisition works only when decisions can be explained. LandNexus keeps the evidence next to the action."
              />

              <div className="mt-8 flex items-center gap-5 rounded-2xl border border-forest-100 bg-white p-5 shadow-sm">
                <p className="text-4xl font-extrabold tracking-tight text-forest-700">8</p>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-navy-900">Integrated modules</p>
                  <p className="mt-0.5 text-xs leading-5 text-slate-500">
                    Proposals, projects, records, acquisition, compensation, GIS, monitoring
                    and notifications in one workspace.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {IMPACT_ITEMS.map((item) => (
                <article
                  key={item.title}
                  className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-forest-200"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest-50 text-forest-700">
                    <item.icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-navy-900">{item.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* For everyone */}
        <section
          id="for-everyone"
          className="scroll-mt-24 border-y border-forest-100 bg-white py-20"
        >
          <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
            <SectionHeading
              eyebrow="For everyone"
              title="One workspace for every role in the chain."
              description="From the consultant preparing a proposal to the citizen reading a notice, each role sees exactly what it needs — and nothing more."
            />

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {AUDIENCES.map((audience) => (
                <article
                  key={audience.title}
                  className="rounded-2xl border border-slate-200 bg-cream/60 p-6 transition-colors hover:border-forest-200 hover:bg-forest-50/60"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-forest-700 shadow-sm ring-1 ring-forest-100">
                    <audience.icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-base font-bold text-navy-900">{audience.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {audience.description}
                  </p>
                </article>
              ))}

              <article className="flex flex-col justify-between rounded-2xl bg-forest-700 p-6 text-white">
                <div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-emerald-200">
                    <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-base font-bold">Bring your team in</h3>
                  <p className="mt-2 text-sm leading-6 text-emerald-100/75">
                    Access is issued by your administrator. Sign in to see the workspace your
                    role and district scope unlock.
                  </p>
                </div>
                <Link
                  to="/login"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-white hover:underline"
                >
                  Sign in to LandNexus
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </article>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-cream py-20">
          <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
            <div className="relative overflow-hidden rounded-[2rem] bg-forest-800 px-6 py-12 shadow-[0_40px_80px_-40px_rgba(6,40,28,0.55)] sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-emerald-300/10 blur-3xl"
              />

              <div className="relative">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-300">
                  Ready when you are
                </p>
                <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Bring every land acquisition into one workspace.
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-6 text-emerald-100/75">
                  Sign in with the credentials issued by your administrator. Access is logged
                  in the audit trail and limited to your assigned scope.
                </p>
              </div>

              <div className="relative mt-7 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0">
                <Link
                  to="/login"
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-white px-5 text-sm font-bold text-forest-800 transition-colors hover:bg-emerald-50"
                >
                  Sign in
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
                <a
                  href="#how-it-works"
                  className="inline-flex h-11 items-center rounded-xl border border-white/25 bg-white/5 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Explore workflow
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-forest-100 bg-cream pb-8 pt-14">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <Link to="/" className="inline-flex items-center gap-2.5" aria-label="LandNexus home">
                <img src={logoUrl} alt="" className="h-10 w-10 object-contain" decoding="async" />
                <span>
                  <span className="block text-base font-extrabold tracking-tight text-forest-900">
                    LandNexus
                  </span>
                  <span className="block max-w-[230px] text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                    {APP_TAGLINE}
                  </span>
                </span>
              </Link>
              <p className="mt-4 max-w-xs text-sm leading-6 text-slate-600">
                A unified digital platform for land acquisition, land records, compensation,
                GIS and project monitoring.
              </p>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
                Explore
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                <li>
                  <a href="#how-it-works" className="hover:text-forest-800">
                    How it works
                  </a>
                </li>
                <li>
                  <a href="#platform" className="hover:text-forest-800">
                    Platform
                  </a>
                </li>
                <li>
                  <a href="#impact" className="hover:text-forest-800">
                    Impact
                  </a>
                </li>
                <li>
                  <a href="#for-everyone" className="hover:text-forest-800">
                    For everyone
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
                Modules
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                <li>Proposals and projects</li>
                <li>Land records and documents</li>
                <li>Acquisition lifecycle</li>
                <li>Valuation and compensation</li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
                Access
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                <li>
                  <Link to="/login" className="hover:text-forest-800">
                    Sign in
                  </Link>
                </li>
                <li>
                  <Link to="/forgot-password" className="hover:text-forest-800">
                    Forgot password
                  </Link>
                </li>
                <li>Access is issued by an administrator</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-forest-100 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>© {year} LandNexus. All rights reserved.</p>
            <p>Demonstration platform · Payments are simulated · No real land data</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
