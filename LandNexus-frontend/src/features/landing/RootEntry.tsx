import { useAppSelector } from '../../app/hooks'
import { AppLayout } from '../../components/layout/AppLayout'
import { FullPageLoader } from '../../components/ui/Spinner'
import { MyWorkPage } from '../myWork/MyWorkPage'
import { LandingPage } from './LandingPage'

/**
 * Public entry point.
 *
 * Anonymous visitors see the marketing landing page. Authenticated users keep
 * `/` as their "My work" workspace, which preserves the existing navigation
 * contract while adding a public front door.
 */
export function RootEntry() {
  const user = useAppSelector((state) => state.auth.user)
  const status = useAppSelector((state) => state.auth.status)

  if (status === 'loading') {
    return <FullPageLoader label="Restoring your session" />
  }

  if (!user) {
    return <LandingPage />
  }

  return (
    <AppLayout>
      <MyWorkPage />
    </AppLayout>
  )
}
