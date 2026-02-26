import {
  createRouter,
  createRoute,
  createRootRoute,
  RouterProvider,
  Outlet,
} from '@tanstack/react-router';
import HomePage from './pages/HomePage';
import SpecsPage from './pages/SpecsPage';
import EnrollPage from './pages/EnrollPage';
import PaymentPage from './pages/PaymentPage';
import ThankYouPage from './pages/ThankYouPage';
import RulesPage from './pages/RulesPage';
import AdminPage from './pages/AdminPage';

// Root route
const rootRoute = createRootRoute({
  component: Outlet,
});

// Page routes
const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const specsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/specs',
  component: SpecsPage,
});

const enrollRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/enroll',
  component: EnrollPage,
});

const paymentRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/payment',
  component: PaymentPage,
});

const thankYouRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/thankyou',
  component: ThankYouPage,
});

const rulesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/rules',
  component: RulesPage,
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: AdminPage,
});

// Route tree
const routeTree = rootRoute.addChildren([
  homeRoute,
  specsRoute,
  enrollRoute,
  paymentRoute,
  thankYouRoute,
  rulesRoute,
  adminRoute,
]);

// Router instance
const router = createRouter({ routeTree });

// TypeScript type registration
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
