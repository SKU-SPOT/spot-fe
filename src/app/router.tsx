import { createBrowserRouter } from 'react-router'
import AlertsPage from '../pages/AlertsPage'
import NotFoundPage from '../pages/NotFoundPage'
import NoticeDetailPage from '../pages/NoticeDetailPage'
import NoticeListPage from '../pages/NoticeListPage'
import OnboardingPage from '../pages/OnboardingPage'
import ProfilePage from '../pages/ProfilePage'
import AppLayout from './AppLayout'
import OnboardingGate from './OnboardingGate'

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        path: '/',
        element: (
          <OnboardingGate>
            <NoticeListPage />
          </OnboardingGate>
        ),
      },
      { path: '/notices/:id', element: <NoticeDetailPage /> },
      { path: '/alerts', element: <AlertsPage /> },
      { path: '/profile', element: <ProfilePage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  {
    element: <AppLayout tabBar={false} />,
    children: [{ path: '/welcome', element: <OnboardingPage /> }],
  },
])
