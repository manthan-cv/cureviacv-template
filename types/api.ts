// API Types for Organization Partner Integration Public Info

export interface ProductCategory {
  id: string
  name: string
  __typename: string
}

export interface OrganizationProduct {
  name: string
  imageUrl: string
  categories: ProductCategory[]
  __typename: string
}

export interface QuestionCondition {
  questionIndex: number
  response: string
  __typename: string
}

export interface QuestionDocument {
  id: string
  fileName: string
  isGlobal: boolean
  __typename: string
}

export interface Question {
  hint: string | null
  id: string
  isPHI: boolean
  options: string[]
  placeholder: string | null
  required: boolean
  text: string
  type: 'SINGLESELECT' | 'MULTISELECT' | 'TEXT' | 'TEXTAREA' | 'NUMBER' | 'DATE' | 'EMAIL' | 'PHONE'
  renderMode: string | null
  index: number
  condition: QuestionCondition | null
  document: QuestionDocument | null
  __typename: string
}

export interface Form {
  id: string
  versionId: string
  name: string
  isActive: boolean
  questions: Question[] | null
  showStepsIndividually: boolean
  __typename: string
}

export interface FormVersion {
  forms: Form[]
  __typename: string
}

export interface ProductBundle {
  id: string
  name: string
  description: string
  price: number
  priceUnit: string | null
  initialDiscount: number
  imageUrl: string
  linkName: string
  products: OrganizationProduct[]
  formVersion: FormVersion
  tag: string
  isSoldOut: boolean
  soldOutListText: string | null
  soldOutListColor: string | null
  soldOutModalText: string | null
  soldOutModalColor: string | null
  __typename: string
}

// FormByProductBundle specific interfaces
export interface FormByProductBundleForm {
  caseTypes: string | null
  description: string
  id: string
  isActive: boolean
  name: string
  questions: Question[]
  versionId: string
  versionNumber: number
  showStepsIndividually: boolean
  __typename: string
}

export interface FormByProductBundleResponse {
  data: {
    formByProductBundle: FormByProductBundleForm
  }
}

export interface FormByProductBundleRequest {
  operationName: string
  variables: {
    organizationId: string
    productBundleId: string
  }
  query: string
}

export interface FaqQuestion {
  id: string
  question: string
  answer: string
  index: number
  __typename: string
}

export interface PromoCode {
  name: string
  label: string
  description: string
  __typename: string
}

export interface OrganizationPartnerIntegrationInfo {
  id: string
  organizationId: string
  linkName: string
  monthlyCost: string
  tagline: string | null
  allowSelfSignup: boolean
  enableSelfSignupPayment: boolean
  referralCodeEnabled: boolean
  showCarouselPrices: boolean
  showTestimonials: boolean
  organizationDomainName: string | null
  organizationDomainLink: string | null
  homeLink: string | null
  enableLegitScriptLogo: boolean
  legitScriptIntegrationId: string | null
  membersAreaLink: string | null
  orderStatusLink: string | null
  instructionsLink: string | null
  supportLink: string | null
  videoLink: string | null
  affiliateLink: string | null
  contactEmail: string | null
  contactPhone: string | null
  termsOfServicesLink: string | null
  privacyPolicyLink: string | null
  fulfillmentPolicyLink: string | null
  jotformLink: string | null
  organizationName: string
  medicalConsentLink: string | null
  forCaliforniaResidentsLink: string | null
  billOfRightsLink: string | null
  colorPrimary: string
  colorFaqGradientBottom: string
  primaryMedicationTitleText: string
  primaryMedicationLargeTitleTextColor: string
  primaryMedicationTitleTextColor: string
  primaryMedicationSubtitle1Text: string
  primaryMedicationSubtitle1TextColor: string
  primaryMedicationSubtitle2Text: string
  primaryMedicationSubtitle2TextColor: string | null
  seeIfIQualifyButtonText: string
  seeIfIQualifyButtonTextColor: string
  seeIfIQualifyButtonColor: string
  journeyHeadingTextColor: string
  journeyItem1TitleText: string
  journeyItem1TitleTextColor: string | null
  journeyItem1SubtitleText: string
  journeyItem1SubtitleTextColor: string | null
  journeyItem2TitleText: string
  journeyItem2TitleTextColor: string | null
  journeyItem2SubtitleText: string
  journeyItem2SubtitleTextColor: string | null
  journeyItem3TitleText: string
  journeyItem3TitleTextColor: string | null
  journeyItem3SubtitleText: string
  journeyItem3SubtitleTextColor: string | null
  secondaryMedicationTitleText: string
  secondaryMedicationTitleTextColor: string
  secondaryMedicationBodyText: string
  secondaryMedicationMainBodyTextColor: string
  secondaryMedicationBodyTextColor: string
  productPaymentLabelText: string | null
  productPaymentLabelTextColor: string | null
  signupSuccessMessageText: string | null
  signupSuccessMessageTextColor: string | null
  paymentSuccessMessageText: string | null
  paymentSuccessMessageTextColor: string | null
  attachPaymentInfoSuccessText: string | null
  logosHeadingTextColor: string | null
  logosColor: string | null
  faqTitleTextColor: string
  faqBodyTextColor: string
  complianceLogosTitleTextColor: string | null
  headerLinksTextColor: string | null
  footerLinksTextColor: string | null
  copyrightTextColor: string | null
  legalLinksTextColor: string | null
  carouselProductTextColor: string
  productCategoriesColor: string
  addHomeLinkToHeader: boolean
  homeLinkName: string | null
  showLogos: boolean
  selfSignUpProfileFields: boolean
  selfSignUpSmsNotificationsRequired: boolean
  hideSeeIfQualifyBtn: boolean
  journeyTitleText: string
  useModalForSignup: boolean
  formHeaderColor: string | null
  formHeaderText: string | null
  showProductCategoriesInLandingPage: boolean
  showGDPRLogo: boolean
  autoCreateUserPromoCodes: boolean
  masterUserPromoCodeId: string
  paymentProvider: string
  nmiCollectJsPublicKey: string
  loginCustomizeEnabled: boolean
  loginTitle: string
  loginSubtitle: string
  loginImagePosition: string
  loginAccentColor: string
  isPartner: boolean
  form: any | null
  faq: FaqQuestion[]
  productBundles: ProductBundle[]
  defaultProductBundle: ProductBundle
  visiblePromoCodes: PromoCode[]
  analyticsPromoCodes: PromoCode[]
  __typename: string
}

export interface ApiResponse {
  data: {
    organizationPartnerIntegrationPublicInfo: OrganizationPartnerIntegrationInfo
  }
}

export interface ApiRequest {
  operationName: string
  variables: {
    linkName: string
  }
  query: string
} 