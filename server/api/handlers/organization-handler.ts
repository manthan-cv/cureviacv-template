import type { ApiRequest } from "./base-handler";
import { BaseApiHandler } from "./base-handler";

export interface OrganizationData {
  id: string;
  organizationId: string;
  linkName: string;
  monthlyCost: string;
  tagline: string | null;
  allowSelfSignup: boolean;
  enableSelfSignupPayment: boolean;
  referralCodeEnabled: boolean;
  showCarouselPrices: boolean;
  showTestimonials: boolean;
  organizationDomainName: string | null;
  organizationDomainLink: string | null;
  homeLink: string | null;
  enableLegitScriptLogo: boolean;
  legitScriptIntegrationId: string | null;
  membersAreaLink: string | null;
  orderStatusLink: string | null;
  instructionsLink: string | null;
  supportLink: string | null;
  videoLink: string | null;
  affiliateLink: string | null;
  contactEmail: string | null;
  contactPhone: string | null;
  termsOfServicesLink: string | null;
  privacyPolicyLink: string | null;
  fulfillmentPolicyLink: string | null;
  jotformLink: string | null;
  organizationName: string;
  medicalConsentLink: string | null;
  forCaliforniaResidentsLink: string | null;
  billOfRightsLink: string | null;
  colorPrimary: string;
  colorFaqGradientBottom: string;
  primaryMedicationTitleText: string;
  primaryMedicationLargeTitleTextColor: string;
  primaryMedicationTitleTextColor: string;
  primaryMedicationSubtitle1Text: string;
  primaryMedicationSubtitle1TextColor: string;
  primaryMedicationSubtitle2Text: string;
  primaryMedicationSubtitle2TextColor: string | null;
  seeIfIQualifyButtonText: string;
  seeIfIQualifyButtonTextColor: string;
  seeIfIQualifyButtonColor: string;
  journeyHeadingTextColor: string;
  journeyItem1TitleText: string;
  journeyItem1TitleTextColor: string | null;
  journeyItem1SubtitleText: string;
  journeyItem1SubtitleTextColor: string | null;
  journeyItem2TitleText: string;
  journeyItem2TitleTextColor: string | null;
  journeyItem2SubtitleText: string;
  journeyItem2SubtitleTextColor: string | null;
  journeyItem3TitleText: string;
  journeyItem3TitleTextColor: string | null;
  journeyItem3SubtitleText: string;
  journeyItem3SubtitleTextColor: string | null;
  secondaryMedicationTitleText: string;
  secondaryMedicationTitleTextColor: string;
  secondaryMedicationBodyText: string;
  secondaryMedicationMainBodyTextColor: string;
  secondaryMedicationBodyTextColor: string;
  productPaymentLabelText: string | null;
  productPaymentLabelTextColor: string | null;
  signupSuccessMessageText: string | null;
  signupSuccessMessageTextColor: string | null;
  paymentSuccessMessageText: string | null;
  paymentSuccessMessageTextColor: string | null;
  attachPaymentInfoSuccessText: string | null;
  logosHeadingTextColor: string | null;
  logosColor: string | null;
  faqTitleTextColor: string;
  faqBodyTextColor: string;
  complianceLogosTitleTextColor: string | null;
  headerLinksTextColor: string | null;
  footerLinksTextColor: string | null;
  copyrightTextColor: string | null;
  legalLinksTextColor: string | null;
  carouselProductTextColor: string;
  productCategoriesColor: string;
  addHomeLinkToHeader: boolean;
  homeLinkName: string | null;
  showLogos: boolean;
  selfSignUpProfileFields: boolean;
  selfSignUpSmsNotificationsRequired: boolean;
  hideSeeIfQualifyBtn: boolean;
  journeyTitleText: string;
  useModalForSignup: boolean;
  formHeaderColor: string | null;
  formHeaderText: string | null;
  showProductCategoriesInLandingPage: boolean;
  showGDPRLogo: boolean;
  autoCreateUserPromoCodes: boolean;
  masterUserPromoCodeId: string;
  paymentProvider: string;
  nmiCollectJsPublicKey: string;
  loginCustomizeEnabled: boolean;
  loginTitle: string;
  loginSubtitle: string;
  loginImagePosition: string;
  loginAccentColor: string;
  isPartner: boolean;
  form: any | null;
  faq: any[];
  productBundles: Array<{
    id: string;
    name: string;
    description: string;
    price: number;
    priceUnit: string | null;
    initialDiscount: number;
    imageUrl: string;
    linkName: string;
    products: any[];
    formVersion: any;
    tag: string;
    isSoldOut: boolean;
    soldOutListText: string | null;
    soldOutListColor: string | null;
    soldOutModalText: string | null;
    soldOutModalColor: string | null;
    subtitle?: string;
  }>;
  defaultProductBundle: any;
  visiblePromoCodes: any[];
  analyticsPromoCodes: any[];
}

export class OrganizationHandler extends BaseApiHandler {
  private linkName: string

  constructor(linkName: string) {
    const config = useRuntimeConfig();
    super({
      baseUrl: `${config.graphQl}`,
      headers: {
        "Content-Type": "application/json",
      },
      timeout: 30000,
    });
    this.linkName = linkName;
  }

  private getQuery(): string {
    return `
      query OrganizationPartnerIntegrationPublicInfo($linkName: String) {
        organizationPartnerIntegrationPublicInfo(linkName: $linkName) {
          id
          organizationId
          linkName
          monthlyCost
          tagline
          allowSelfSignup
          enableSelfSignupPayment
          referralCodeEnabled
          showCarouselPrices
          showTestimonials
          organizationDomainName
          organizationDomainLink
          homeLink
          enableLegitScriptLogo
          legitScriptIntegrationId
          membersAreaLink
          orderStatusLink
          instructionsLink
          supportLink
          videoLink
          affiliateLink
          contactEmail
          contactPhone
          termsOfServicesLink
          privacyPolicyLink
          fulfillmentPolicyLink
          jotformLink
          organizationName
          medicalConsentLink
          forCaliforniaResidentsLink
          billOfRightsLink
          colorPrimary
          colorFaqGradientBottom
          primaryMedicationTitleText
          primaryMedicationLargeTitleTextColor
          primaryMedicationTitleTextColor
          primaryMedicationSubtitle1Text
          primaryMedicationSubtitle1TextColor
          primaryMedicationSubtitle2Text
          primaryMedicationSubtitle2TextColor
          seeIfIQualifyButtonText
          seeIfIQualifyButtonTextColor
          seeIfIQualifyButtonColor
          journeyHeadingTextColor
          journeyItem1TitleText
          journeyItem1TitleTextColor
          journeyItem1SubtitleText
          journeyItem1SubtitleTextColor
          journeyItem2TitleText
          journeyItem2TitleTextColor
          journeyItem2SubtitleText
          journeyItem2SubtitleTextColor
          journeyItem3TitleText
          journeyItem3TitleTextColor
          journeyItem3SubtitleText
          journeyItem3SubtitleTextColor
          secondaryMedicationTitleText
          secondaryMedicationTitleTextColor
          secondaryMedicationBodyText
          secondaryMedicationMainBodyTextColor
          secondaryMedicationBodyTextColor
          productPaymentLabelText
          productPaymentLabelTextColor
          signupSuccessMessageText
          signupSuccessMessageTextColor
          paymentSuccessMessageText
          paymentSuccessMessageTextColor
          attachPaymentInfoSuccessText
          logosHeadingTextColor
          logosColor
          faqTitleTextColor
          faqBodyTextColor
          complianceLogosTitleTextColor
          headerLinksTextColor
          footerLinksTextColor
          copyrightTextColor
          legalLinksTextColor
          carouselProductTextColor
          productCategoriesColor
          addHomeLinkToHeader
          homeLinkName
          showLogos
          selfSignUpProfileFields
          selfSignUpSmsNotificationsRequired
          hideSeeIfQualifyBtn
          journeyTitleText
          useModalForSignup
          formHeaderColor
          formHeaderText
          showProductCategoriesInLandingPage
          showGDPRLogo
          autoCreateUserPromoCodes
          masterUserPromoCodeId
          paymentProvider
          nmiCollectJsPublicKey
          loginCustomizeEnabled
          loginTitle
          loginSubtitle
          loginImagePosition
          loginAccentColor
          isPartner
          form {
            description
            id
            isActive
            name
            organization {
              id
              __typename
            }
            questions {
              hint
              id
              isPHI
              options
              placeholder
              required
              text
              type
              renderMode
              index
              condition {
                questionIndex
                response
                __typename
              }
              document {
                id
                fileName
                isGlobal
                __typename
              }
              __typename
            }
            versionId
            versionNumber
            showStepsIndividually
            __typename
          }
          faq {
            id
            question
            answer
            index
            __typename
          }
          productBundles {
            id
            name
            description
            price
            priceUnit
            initialDiscount
            imageUrl
            linkName
            products {
              name
              imageUrl
              categories {
                id
                name
                __typename
              }
              __typename
            }
            formVersion {
              forms {
                id
                versionId
                name
                isActive
                questions {
                  id
                  text
                  __typename
                }
                showStepsIndividually
                __typename
              }
              __typename
            }
            tag
            isSoldOut
            soldOutListText
            soldOutListColor
            soldOutModalText
            soldOutModalColor
            __typename
          }
          defaultProductBundle {
            id
            name
            description
            price
            priceUnit
            initialDiscount
            imageUrl
            linkName
            products {
              name
              imageUrl
              categories {
                id
                name
                __typename
              }
              __typename
            }
            formVersion {
              forms {
                id
                versionId
                name
                isActive
                questions {
                  id
                  text
                  __typename
                }
                showStepsIndividually
                __typename
              }
              __typename
            }
            tag
            isSoldOut
            soldOutListText
            soldOutListColor
            soldOutModalText
            soldOutModalColor
            __typename
          }
          visiblePromoCodes {
            name
            label
            description
            __typename
          }
          analyticsPromoCodes {
            name
            label
            description
            __typename
          }
          __typename
        }
      }
    `;
  }

  private createRequest(): ApiRequest {
    return {
      url: "/graphql/",
      method: "POST",
      body: {
        operationName: "OrganizationPartnerIntegrationPublicInfo",
        variables: {
          linkName: this.linkName,
        },
        query: this.getQuery(),
      },
    };
  }

  async fetchData(): Promise<OrganizationData> {
    try {
      const response = await this.makeRequest<{
        data: { organizationPartnerIntegrationPublicInfo: OrganizationData };
      }>(this.createRequest());
      return response.data.data.organizationPartnerIntegrationPublicInfo;
    } catch (error) {
      console.error("Error fetching organization data:", error);
      throw new Error("Failed to fetch organization data");
    }
  }
}
