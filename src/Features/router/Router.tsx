import { lazy, Suspense } from "react";
import { createBrowserRouter, Navigate, RouteObject } from "react-router-dom";
import PrivateRoute from "./PrivateRoute";
import MainLayout from "../../layouts/MainLayout";
import ErrorPage from "../../shared/ErrorPage";
import PageNotFound from "../../shared/PageNotFound";
import LandingPage from "../Landing/Pages/LandingPage";

const BC = lazy(() => import("../Tools/Pages/BC/BC"));
const EquityAccessComparison = lazy(() => import("../Tools/Pages/EquityAccessComparison/EquityAccessComparison"));
const MoneyStretch = lazy(() => import("../Tools/Pages/MoneyStretch/MoneyStretch"));
const SimpleMoneyStretch = lazy(() => import("../Tools/Pages/MoneyStretch/SimpleMoneyStretch"));
const RetirementProjection = lazy(() => import("../Tools/Pages/RetirementProjection/RetirementProjection"));
const NetWorthSecondVersion = lazy(() => import("../Tools/Pages/NetWorthSecondVersion/NetWorthSecondVersion"));
const RetirementSimulator = lazy(() => import("../Tools/Pages/RetirementCalculator/RetirementSimulator"));
const BgtEduForm = lazy(() => import("../Tools/Pages/BC/BudgetIncomeForms/BgtEduForm"));
const BgtHousingForm = lazy(() => import("../Tools/Pages/BC/BudgetIncomeForms/BgtHousingForm"));
const BgtIncomeForm = lazy(() => import("../Tools/Pages/BC/BudgetIncomeForms/BgtIncomeForm"));
const BgtLoanForm = lazy(() => import("../Tools/Pages/BC/BudgetIncomeForms/BgtLoanForm"));
const BgtOtherForm = lazy(() => import("../Tools/Pages/BC/BudgetIncomeForms/BgtOtherForm"));
const BgtSavingsForm = lazy(() => import("../Tools/Pages/BC/BudgetIncomeForms/BgtSavingsForm"));
const BgtTransportForm = lazy(() => import("../Tools/Pages/BC/BudgetIncomeForms/BgtTransportForm"));
const BCSummary = lazy(() => import("../Tools/Pages/BC/BCSummary/BCSummary"));
const EstimatedCostCalculatorPage = lazy(() => import("../Tools/Pages/COLC/COLCPages/EstimatedCostCalculatorPage"));
const CloseCityLivingCost = lazy(() => import("../Tools/Pages/COLC/COLCPages/CloseCityLivingCost"));
const Crime = lazy(() => import("../Tools/Pages/COLC/COLCPages/Crime"));
const CrimeExplanation = lazy(() => import("../Tools/Pages/COLC/COLCPages/CrimeExplanation"));
const HealthCare = lazy(() => import("../Tools/Pages/COLC/COLCPages/HealthCare"));
const HealthCareExplanationPage = lazy(() => import("../Tools/Pages/COLC/COLCPages/HealthCareExplanationPage"));
const Pollution = lazy(() => import("../Tools/Pages/COLC/COLCPages/Pollution"));
const PollutionIndicesExplanation = lazy(() => import("../Tools/Pages/COLC/COLCPages/PollutionIndicesExplanation"));
const PropertyPrice = lazy(() => import("../Tools/Pages/COLC/COLCPages/PropertyPrice"));
const PropertyPriceExplanationPage = lazy(() => import("../Tools/Pages/COLC/COLCPages/PropertyPriceExplanationPage"));
const QualityLife = lazy(() => import("../Tools/Pages/COLC/COLCPages/QualityLife"));
const QualityLifeIndexExplanation = lazy(() => import("../Tools/Pages/COLC/COLCPages/QualityLifeIndexExplanation"));
const StickyCurrencyPage = lazy(() => import("../Tools/Pages/COLC/COLCPages/StickyCurrencyPage"));
const Traffic = lazy(() => import("../Tools/Pages/COLC/COLCPages/Traffic"));
const TrafficIndexExplanation = lazy(() => import("../Tools/Pages/COLC/COLCPages/TrafficIndexExplanation"));
const IndexExplanation = lazy(() => import("../Tools/Pages/COLC/IndexExplanation"));
const ResetPasswordForm = lazy(() => import("../OTPVerification/Pages/ResetPasswordForm"));
const SendOtpForm = lazy(() => import("../OTPVerification/Pages/SendOtpForm"));
const VerifyOtpForm = lazy(() => import("../OTPVerification/Pages/VerifyOtpForm"));
const AdminLogin = lazy(() => import("../Dashboard/Pages/DF/AdminLogin"));
const Ebook1 = lazy(() => import("../Ebook/Ebook1").then((m) => ({ default: m.Ebook1 })));
const CostOfLivingPersonalizedCalculator = lazy(() => import("../Tools/Pages/COLC/PersonalizedCostOfLivingCalculator/CostOfLivingPersonalizedCalculator"));
const HomeThreePage = lazy(() => import("../Landing/Pages/HomeThreePage"));
const HomeTwoPage = lazy(() => import("../Landing/Pages/HomeTwoPage"));
const FeedbackForm = lazy(() => import("../Ebook/BookLandingPage/FeedbackForm"));
const PaymentSuccess = lazy(() => import("../Ebook/BookLandingPage/PaymentSuccess"));
const PaymentCancel = lazy(() => import("../Ebook/BookLandingPage/PaymentCancel"));
const POCInterestForm = lazy(() => import("../Tools/Pages/RetirementCalculator/POCInterestForm"));
const AdminLayout = lazy(() => import("../../layouts/AdminLayout"));
const Contact = lazy(() => import("../Policies/Pages/Contact"));
const Privacy = lazy(() => import("../Policies/Pages/Privacy"));
const RefundPolicy = lazy(() => import("../Policies/Pages/RefundPolicy"));
const Terms = lazy(() => import("../Policies/Pages/Terms"));
const DashboardOverview = lazy(() => import("../Dashboard/Pages/DF/DashboardOverview"));
const EbookDownloadedUserTable = lazy(() => import("../Dashboard/Pages/DF/EbookDownloadedUserTable"));
const EbookReaderFeedbacks = lazy(() => import("../Dashboard/Pages/DF/EbookReaderFeedbacks"));
const PdfDownloadedUserTable = lazy(() => import("../Dashboard/Pages/DF/PdfDownloadedUserTable"));
const POCInterestDetails = lazy(() => import("../Dashboard/Pages/DF/POCInterestDetails"));
const SessionDetails = lazy(() => import("../Dashboard/Components/SessionDetails"));
const BookLandingPage = lazy(() => import("../Ebook/BookLandingPage/BookLandingPage"));
const ToolsPage = lazy(() => import("../Tools/Pages/ToolsPage/ToolsPage"));
const FitFormPage = lazy(() => import("../POC/Pages/FitFormPage"));
const HowPOCWorksPage = lazy(() => import("../POC/Pages/HowPOCWorksPage"));
const HumanGuidancePage = lazy(() => import("../POC/Pages/HumanGuidancePage"));
const POCBridgePage = lazy(() => import("../POC/Pages/POCBridgePage"));
const ReadinessChecklistPage = lazy(() => import("../POC/Pages/ReadinessChecklistPage"));
const VijayawadaBasePage = lazy(() => import("../POC/Pages/VijayawadaBasePage"));
const HumanGuidanceRequest = lazy(() => import("../Dashboard/Pages/DF/HumanGuidanceRequest"));
const HumanGuidanceLayout = lazy(() => import("../Dashboard/Components/HumanGuidanceLayout"));
const POCFitRequests = lazy(() => import("../Dashboard/Pages/DF/POCFitRequests"));
const POCFitDetails = lazy(() => import("../Dashboard/Pages/DF/POCFitDetails"));
const Settings = lazy(() => import("../Dashboard/Pages/DF/Settings"));
const PaymentSuccessPage = lazy(() => import("../POC/Components/PaymentSuccessPage"));
const PaymentFailedPage = lazy(() => import("../POC/Components/PaymentFailedPage"));
const RHDashboardOverview = lazy(() => import("../Dashboard/Pages/RH/RHDashboardOverview"));
const RHHumanGuidanceLayout = lazy(() => import("../Dashboard/Pages/RH/RHHumanGuidanceLayout"));
const RHHumanGuidanceRequest = lazy(() => import("../Dashboard/Pages/RH/RHHumanGuidanceRequest"));
const RHPOCInterestDetails = lazy(() => import("../Dashboard/Pages/RH/RHPOCInterestDetails"));
const RHSessionDetails = lazy(() => import("../Dashboard/Pages/RH/RHSessionDetails"));
const RHPOCInterestRequests = lazy(() => import("../Dashboard/Pages/RH/RHPOCInterestRequests"));
const LivingCostComparison = lazy(() => import("../Tools/Pages/LivingCostComparison/LivingCostComparison"));
const RHContactSubmissions = lazy(() => import("../Dashboard/Pages/RH/RHContactSubmissions"));
const RHFreePOCFitCalls = lazy(() => import("../Dashboard/Pages/RH/RHFreePOCFitCalls"));
const RHFreePOCFitContainer = lazy(() => import("../Dashboard/Pages/RH/RHFreePOCFitContainer"));
const SpecificRHFreePOCFitCall = lazy(() => import("../Dashboard/Pages/RH/SpecificRHFreePOCFitCall"));
const RHConsultationSession = lazy(() => import("../Dashboard/Pages/RH/RHConsultationSession"));
const RHRescheduleFreePOCFitCall = lazy(() => import("../Dashboard/Pages/RH/RHRescheduleFreePOCFitCall"));
const RHCandidateApplications = lazy(() => import("../Dashboard/Pages/RH/RHCandidateApplications"));
const RHCandidateApplicationDetails = lazy(() => import("../Dashboard/Pages/RH/RHCandidateApplicationDetails"));
const AboutPage = lazy(() => import("../../site/AboutPage"));
const ResourcesPage = lazy(() => import("../../site/ResourcesPage"));
const AccessibilityPage = lazy(() => import("../../site/AccessibilityPage"));

const routes: RouteObject[] = [
  // User/Public Routes
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "cost-of-living-comparison",
        element: <LivingCostComparison />,
      },
      // Supporting Pages
      {
        path: "cost-of-living-comparison/quality-life/:countryCity",
        element: <QualityLife />,
      },
      {
        path: "cost-of-living-comparison/quality-life/quality-life-indices-explanation",
        element: <QualityLifeIndexExplanation />,
      },

      {
        path: "cost-of-living-comparison/crime/:countryCity",
        element: <Crime />,
      },
      {
        path: "cost-of-living-comparison/crime/crime-explanation",
        element: <CrimeExplanation />,
      },
      {
        path: "cost-of-living-comparison/health-care/:countryCity",
        element: <HealthCare />,
      },
      {
        path: "cost-of-living-comparison/health-care/healthcare-explanation",
        element: <HealthCareExplanationPage />,
      },
      {
        path: "cost-of-living-comparison/pollution/:countryCity",
        element: <Pollution />,
      },
      {
        path: "cost-of-living-comparison/pollution/pollution-indices-explanation",
        element: <PollutionIndicesExplanation />,
      },
      {
        path: "cost-of-living-comparison/property-prices/:countryCity",
        element: <PropertyPrice />,
      },
      {
        path: "cost-of-living-comparison/property-prices/property-price-index-explanation",
        element: <PropertyPriceExplanationPage />,
      },
      {
        path: "cost-of-living-comparison/traffic/:countryCity",
        element: <Traffic />,
      },
      {
        path: "cost-of-living-comparison/traffic/traffic-index-explanation",
        element: <TrafficIndexExplanation />,
      },

      {
        path: "net-worth-calculator",
        element: <NetWorthSecondVersion />,
      },
      {
        path: "budget-calculator",
        element: <BC />,
        children: [
          {
            index: true,
            element: <BgtIncomeForm />,
          },
          {
            path: "housing-expenses",
            element: <BgtHousingForm />,
          },
          {
            path: "transport-expenses",
            element: <BgtTransportForm />,
          },
          {
            path: "educational-expenses",
            element: <BgtEduForm />,
          },
          {
            path: "other-expenses",
            element: <BgtOtherForm />,
          },
          {
            path: "loans",
            element: <BgtLoanForm />,
          },
          {
            path: "savings",
            element: <BgtSavingsForm />,
          },
        ],
      },

      {
        path: "budget-summary",
        element: <BCSummary />,
      },
      {
        path: "cost-of-living-comparison/estimated-cost-calculator",
        element: <EstimatedCostCalculatorPage />,
      },

      {
        path: "cost-of-living-comparison/indices-explanation",
        element: <IndexExplanation />,
      },

      {
        path: "cost-of-living-comparison/property-prices/sticky-currency",
        element: <StickyCurrencyPage />,
      },
      {
        path: "cost-of-living-comparison/close-city-living-cost/:countryCity",
        element: <CloseCityLivingCost />,
      },
      {
        path: "money-stretch",
        element: <MoneyStretch />,
      },
      {
        path: "simple-money-stretch",
        element: <SimpleMoneyStretch />,
      },
      {
        path: "retirement-projection-tool",
        element: <RetirementProjection />,
      },
      {
        path: "equity-access-comparison",
        element: <EquityAccessComparison />,
      },
      {
        path: "admin-login",
        element: <AdminLogin />,
      },

      {
        path: "send-otp",
        element: <SendOtpForm />,
      },
      {
        path: "verify-otp-form",
        element: <VerifyOtpForm />,
      },
      {
        path: "reset-password-form",
        element: <ResetPasswordForm />,
      },

      {
        path: "/ebook1",
        element: <Ebook1 />,
      },
      {
        path: "personalized-calculator",
        element: <CostOfLivingPersonalizedCalculator />,
      },
      {
        path: "book-landing",
        element: <BookLandingPage />,
      },
      {
        path: "privacy-policy",
        element: <Privacy />,
      },
      {
        path: "refund-policy",
        element: <RefundPolicy />,
      },
      {
        path: "terms-and-condition",
        element: <Terms />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "feedback-form",
        element: <FeedbackForm />,
      },
      {
        path: "success",
        element: <PaymentSuccess />,
      },
      {
        path: "cancel",
        element: <PaymentCancel />,
      },
      {
        path: "retirement-simulator",
        element: <RetirementSimulator />,
      },
      // Retired pages: redirect to the closest live page
      {
        path: "retirement-simulator/retire-how-form",
        element: <Navigate to="/retirement-simulator" replace />,
      },
      {
        path: "compound-interest-comparison-calculator",
        element: <Navigate to="/tools" replace />,
      },
      {
        path: "retirement-simulator/standard-living",
        element: <Navigate to="/human-guidance" replace />,
      },
      {
        path: "retirement-simulator/poc-interest",
        element: <POCInterestForm />,
      },
      {
        path: "retirement-simulator/contact",
        element: <Contact />,
      },
      {
        path: "retirement-simulator/privacy",
        element: <Privacy />,
      },
      {
        path: "retirement-simulator/terms",
        element: <Terms />,
      },

      // Landing & its Connected Pages
      {
        path: "/",
        element: <LandingPage />,
      },
      // Second and third home pages for review. They aren't in the menu or in search.
      { path: "/home-2", element: <HomeTwoPage /> },
      { path: "/home-3", element: <HomeThreePage /> },
      {
        path: "/tools",
        element: <ToolsPage />,
      },

      //POC Page
      {
        path: "/how-poc-works",
        element: <HowPOCWorksPage />,
      },
      {
        path: "/readiness-checklist",
        element: <ReadinessChecklistPage />,
      },
      {
        path: "/poc-fit",
        element: <FitFormPage />,
      },
      {
        path: "/vijayawada-base",
        element: <VijayawadaBasePage />,
      },
      {
        path: "/poc-bridge",
        element: <POCBridgePage />,
      },
      {
        path: "/human-guidance",
        element: <HumanGuidancePage />,
      },
      // Human Guidance Payment Page
      {
        path: "/payment-success",
        element: <PaymentSuccessPage />,
      },
      {
        path: "/payment-failed",
        element: <PaymentFailedPage />,
      },
      { path: "/about", element: <AboutPage /> },
      { path: "/resources", element: <ResourcesPage /> },
      { path: "/personas", element: <Navigate to="/tools" replace /> },
      { path: "/ecosystem", element: <Navigate to="/#ecosystem" replace /> },
      { path: "/listen", element: <Navigate to="/resources" replace /> },
      { path: "/accessibility", element: <AccessibilityPage /> },
      { path: "*", element: <PageNotFound /> },
    ],
  },

  // Admin Dashboard Routes
  {
    path: "dashboard",
    errorElement: <ErrorPage />,
    element: (
      <PrivateRoute>
        <Suspense fallback={null}>
          <AdminLayout />
        </Suspense>
      </PrivateRoute>
    ),
    children: [
      {
        index: true,
        element: <DashboardOverview />,
      },
      {
        path: "pdf-reports",
        element: <PdfDownloadedUserTable />,
      },
      {
        path: "ebook-downloads",
        element: <EbookDownloadedUserTable />,
      },
      {
        path: "ebook-feedbacks",
        element: <EbookReaderFeedbacks />,
      },
      {
        path: "human-guidance",
        element: <HumanGuidanceLayout />,
        children: [
          {
            path: "",
            element: <HumanGuidanceRequest />,
          },
          {
            path: "session-details/:sessionId",
            element: <SessionDetails />,
          },
          {
            path: "poc-interest-details/:pocInterestId",
            element: <POCInterestDetails />,
          },
        ],
      },
      {
        path: "poc-fit-requests",
        element: <POCFitRequests />,
      },
      {
        path: "poc-fit-details/:pocFitId",
        element: <POCFitDetails />,
      },
      {
        path: "settings",
        element: <Settings />,
      },
      {
        path: "contact-submissions",
        element: <RHContactSubmissions />
      },
    ],
  },

  {
    path: "rh-dashboard",
    errorElement: <ErrorPage />,
    element: (
      <PrivateRoute>
        <Suspense fallback={null}>
          <AdminLayout />
        </Suspense>
      </PrivateRoute>
    ),
    children: [
      {
        index: true,
        element: <RHDashboardOverview />,
      },
      {
        path: "human-guidance",
        element: <RHHumanGuidanceLayout />,
        children: [
          {
            path: "",
            element: <RHHumanGuidanceRequest />,
          },
          {
            path: "session-details/:sessionId",
            element: <RHSessionDetails />,
          },
          {
            path: "poc-interest-details/:pocInterestId",
            element: <RHPOCInterestDetails />,
          },
        ],
      },
      {
        path: "poc-interest-requests",
        element: <RHPOCInterestRequests />,
      },
      {
        path: "poc-interest-details/:pocInterestId",
        element: <RHPOCInterestDetails />,
      },
      {
        path: "settings",
        element: <Settings />,
      },
      {
        path: "contact-submissions",
        element: <RHContactSubmissions />,
      },
      {
        path: "poc-fit-calls",
        element: <RHFreePOCFitContainer />,
        children: [
          {
            path: "",
            element: <RHFreePOCFitCalls />
          },
          {
            path: ":pocId",
            element: <SpecificRHFreePOCFitCall />
          },
          {
            path: "reschedule/:rescheduleId",
            element: <RHRescheduleFreePOCFitCall />,
          },
        ]
      },
      {
        path: "consultation-sessions",
        element: <RHConsultationSession />,
      },
      {
        path: "candidate-applications",
        element: <RHCandidateApplications />,
      },
      {
        path: "candidate-applications/:applicationId",
        element: <RHCandidateApplicationDetails />,
      },
    ],
  },
];

export const router = createBrowserRouter(routes);
