import { useAppStore } from "@/store/useAppStore";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";

// Lazy pages
const LoginPage = lazy(() => import("@/pages/LoginPage"));
const SignupPage = lazy(() => import("@/pages/SignupPage"));
const DashboardPage = lazy(() => import("@/pages/DashboardPage"));
const PlansPage = lazy(() => import("@/pages/PlansPage"));
const WalletPage = lazy(() => import("@/pages/WalletPage"));
const ReferralPage = lazy(() => import("@/pages/ReferralPage"));
const WithdrawPage = lazy(() => import("@/pages/WithdrawPage"));
const ProfilePage = lazy(() => import("@/pages/ProfilePage"));
const NotificationsPage = lazy(() => import("@/pages/NotificationsPage"));
const PaymentPage = lazy(() => import("@/pages/PaymentPage"));

function PageLoader() {
  return (
    <div className="flex-1 flex items-center justify-center h-64">
      <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
    </div>
  );
}

// Root route — renders Outlet as the shell (never nest RouterProvider here)
const rootRoute = createRootRoute({
  component: () => <Outlet />,
});

function requireAuth() {
  const isAuthenticated = useAppStore.getState().isAuthenticated;
  if (!isAuthenticated) {
    throw redirect({ to: "/login" });
  }
}

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  beforeLoad: () => {
    const isAuthenticated = useAppStore.getState().isAuthenticated;
    throw redirect({ to: isAuthenticated ? "/dashboard" : "/login" });
  },
  component: () => null,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <LoginPage />
    </Suspense>
  ),
});

const signupRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/signup",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <SignupPage />
    </Suspense>
  ),
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  beforeLoad: requireAuth,
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <DashboardPage />
    </Suspense>
  ),
});

const plansRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/plans",
  beforeLoad: requireAuth,
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <PlansPage />
    </Suspense>
  ),
});

const paymentRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/payment",
  beforeLoad: requireAuth,
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <PaymentPage />
    </Suspense>
  ),
});

const walletRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/wallet",
  beforeLoad: requireAuth,
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <WalletPage />
    </Suspense>
  ),
});

const referralRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/referral",
  beforeLoad: requireAuth,
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ReferralPage />
    </Suspense>
  ),
});

const withdrawRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/withdraw",
  beforeLoad: requireAuth,
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <WithdrawPage />
    </Suspense>
  ),
});

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile",
  beforeLoad: requireAuth,
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ProfilePage />
    </Suspense>
  ),
});

const notificationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/notifications",
  beforeLoad: requireAuth,
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <NotificationsPage />
    </Suspense>
  ),
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  signupRoute,
  dashboardRoute,
  plansRoute,
  paymentRoute,
  walletRoute,
  referralRoute,
  withdrawRoute,
  profileRoute,
  notificationsRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
