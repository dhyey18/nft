import { Suspense, lazy } from 'react';
import { Navigate, useRoutes, useLocation } from 'react-router-dom';
// layouts
import MainLayout from '../layouts/main';
import PanelLayout from '../layouts/panel';
import LogoOnlyLayout from '../layouts/LogoOnlyLayout';
// guards
import GuestGuard from '../guards/GuestGuard';
import AuthGuard from '../guards/AuthGuard';
// import RoleBasedGuard from '../guards/RoleBasedGuard';
// config
import { PATH_AFTER_LOGIN } from '../config';
// components
import LoadingScreen from '../components/LoadingScreen';

// ----------------------------------------------------------------------

const Loadable = (Component) => (props) => {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const { pathname } = useLocation();

  return (
    <Suspense fallback={<LoadingScreen isDashboard={pathname.includes('/panel')} />}>
      <Component {...props} />
    </Suspense>
  );
};

export default function Router() {
  return useRoutes([
    {
      path: 'auth',
      children: [
        {
          path: 'login',
          element: (
            <GuestGuard>
              <Login />
            </GuestGuard>
          ),
        },
        {
          path: 'register',
          element: (
            <GuestGuard>
              <Register />
            </GuestGuard>
          ),
        },
        { path: 'login-unprotected', element: <Login /> },
        { path: 'register-unprotected', element: <Register /> },
        { path: 'reset-password', element: <ResetPassword /> },
        { path: 'new-password', element: <NewPassword /> },
        { path: 'verify', element: <VerifyCode /> },
      ],
    },

    // Dashboard Routes
    {
      path: 'panel',
      element: (
        <AuthGuard>
          <PanelLayout />
        </AuthGuard>
      ),
      children: [
        { element: <Navigate to={PATH_AFTER_LOGIN} replace />, index: true },
        { path: 'dashboard', element: <GeneralApp /> },
        { path: 'ecommerce', element: <GeneralEcommerce /> },
        { path: 'analytics', element: <GeneralAnalytics /> },
        { path: 'banking', element: <GeneralBanking /> },
        { path: 'booking', element: <GeneralBooking /> },

        {
          path: 'marketing',
          children: [
            { element: <Navigate to="/panel/marketing/reward-definitions" replace />, index: true },
            { path: 'reward-definitions', element: <MarketingRewardDefinitions /> },
            { path: 'reward-claims', element: <MarketingRewardClaims /> },
            { path: 'ambassadors-list', element: <MarketingAmbassadorsList /> },
          ],
        },
        {
          path: 'user',
          children: [
            { element: <Navigate to="/panel/user/profile" replace />, index: true },
            { path: 'profile', element: <UserProfile /> },
            { path: 'cards', element: <UserCards /> },
            { path: 'list', element: <UserList /> },
            { path: 'new', element: <UserCreate /> },
            { path: ':name/edit', element: <UserCreate /> },
            { path: 'account', element: <UserAccount /> },
          ],
        },
        {
          path: 'payments',
          children: [
            { element: <Navigate to="/panel/payments/list" replace />, index: true },
            { path: 'list', element: <PaymentsList /> },
          ],
        },
        {
          path: 'tokens',
          children: [
            { element: <Navigate to="/panel/tokens/list" replace />, index: true },
            { path: 'list', element: <TokensList /> },
            { path: 'tickets', element: <TicketsList /> },
          ],
        },
        { path: 'reveal', element: <RevealPage /> },
        {
          path: 'tickets',
          children: [
            { element: <Navigate to="/panel/tickets/list" replace />, index: true },
            { path: 'list', element: <TicketsList /> },
          ],
        },
        {
          path: 'blog',
          children: [
            { element: <Navigate to="/panel/blog/posts" replace />, index: true },
            { path: 'posts', element: <BlogPosts /> },
            { path: 'post/:title', element: <BlogPost /> },
            { path: 'new', element: <BlogNewPost /> },
          ],
        },
        {
          path: 'mail',
          children: [
            { element: <Navigate to="/panel/mail/all" replace />, index: true },
            { path: 'label/:customLabel', element: <Mail /> },
            { path: 'label/:customLabel/:mailId', element: <Mail /> },
            { path: ':systemLabel', element: <Mail /> },
            { path: ':systemLabel/:mailId', element: <Mail /> },
          ],
        },
        {
          path: 'chat',
          children: [
            { element: <Chat />, index: true },
            { path: 'new', element: <Chat /> },
            { path: ':conversationKey', element: <Chat /> },
          ],
        },
        { path: 'calendar', element: <Calendar /> },
        { path: 'kanban', element: <Kanban /> },
        { path: 'permission-denied', element: <PermissionDenied /> },
      ],
    },

    // Main Routes
    {
      path: '*',
      element: <LogoOnlyLayout />,
      children: [
        { path: 'coming-soon', element: <ComingSoon /> },
        { path: 'maintenance', element: <Maintenance /> },
        { path: 'pricing', element: <Pricing /> },
        { path: 'payment', element: <Payment /> },
        { path: '500', element: <Page500 /> },
        { path: '404', element: <Page404 /> },
        { path: '403', element: <Page403 /> },
        { path: '*', element: <Navigate to="/404" replace /> },
      ],
    },
    {
      path: '/',
      element: <MainLayout />,
      children: [
        { element: <HomePage />, index: true },
        { path: 'about-us', element: <About /> },
        { path: 'contact-us', element: <Contact /> },
        { path: 'faqs', element: <Faqs /> },
      ],
    },
    { path: '*', element: <Navigate to="/404" replace /> },
  ]);
}

// AUTHENTICATION
const Login = Loadable(lazy(() => import('../pages/auth/Login')));
const Register = Loadable(lazy(() => import('../pages/auth/Register')));
const ResetPassword = Loadable(lazy(() => import('../pages/auth/ResetPassword')));
const NewPassword = Loadable(lazy(() => import('../pages/auth/NewPassword')));
const VerifyCode = Loadable(lazy(() => import('../pages/auth/VerifyCode')));

// DASHBOARD

// GENERAL
// const GeneralApp = Loadable(lazy(() => import('../pages/panel/GeneralApp')));
const GeneralApp = Loadable(lazy(() => import('../pages/panel/Dashboard')));
const GeneralEcommerce = Loadable(lazy(() => import('../pages/panel/GeneralEcommerce')));
const GeneralAnalytics = Loadable(lazy(() => import('../pages/panel/GeneralAnalytics')));
const GeneralBanking = Loadable(lazy(() => import('../pages/panel/GeneralBanking')));
const GeneralBooking = Loadable(lazy(() => import('../pages/panel/GeneralBooking')));

// MARKETING
const MarketingRewardClaims = Loadable(lazy(() => import('../pages/panel/MarketingRewardClaims')));
const MarketingRewardDefinitions = Loadable(lazy(() => import('../pages/panel/MarketingRewardDefinitions')));
const MarketingAmbassadorsList = Loadable(lazy(() => import('../pages/panel/MarketingAmbassadorsList')));

// PAYMENTS
const PaymentsList = Loadable(lazy(() => import('../pages/panel/PaymentsList')));

// TOKENS
const TokensList = Loadable(lazy(() => import('../pages/panel/TokensList')));
const TicketsList = Loadable(lazy(() => import('../pages/panel/TokenTicketsList')));
const RevealPage = Loadable(lazy(() => import('../pages/panel/Reveal')));

// BLOG
const BlogPosts = Loadable(lazy(() => import('../pages/panel/BlogPosts')));
const BlogPost = Loadable(lazy(() => import('../pages/panel/BlogPost')));
const BlogNewPost = Loadable(lazy(() => import('../pages/panel/BlogNewPost')));

// USER
const UserProfile = Loadable(lazy(() => import('../pages/panel/UserProfile')));
const UserCards = Loadable(lazy(() => import('../pages/panel/UserCards')));
const UserList = Loadable(lazy(() => import('../pages/panel/UserList')));
const UserAccount = Loadable(lazy(() => import('../pages/panel/UserAccount')));
const UserCreate = Loadable(lazy(() => import('../pages/panel/UserCreate')));

// APP
const Chat = Loadable(lazy(() => import('../pages/panel/Chat')));
const Mail = Loadable(lazy(() => import('../pages/panel/Mail')));
const Calendar = Loadable(lazy(() => import('../pages/panel/Calendar')));
const Kanban = Loadable(lazy(() => import('../pages/panel/Kanban')));

// TEST RENDER PAGE BY ROLE
const PermissionDenied = Loadable(lazy(() => import('../pages/panel/PermissionDenied')));

// MAIN
const HomePage = Loadable(lazy(() => import('../pages/Home')));
const About = Loadable(lazy(() => import('../pages/About')));
const Contact = Loadable(lazy(() => import('../pages/Contact')));
const Faqs = Loadable(lazy(() => import('../pages/Faqs')));
const ComingSoon = Loadable(lazy(() => import('../pages/ComingSoon')));
const Maintenance = Loadable(lazy(() => import('../pages/Maintenance')));
const Pricing = Loadable(lazy(() => import('../pages/Pricing')));
const Payment = Loadable(lazy(() => import('../pages/Payment')));
const Page500 = Loadable(lazy(() => import('../pages/Page500')));
const Page403 = Loadable(lazy(() => import('../pages/Page403')));
const Page404 = Loadable(lazy(() => import('../pages/Page404')));
