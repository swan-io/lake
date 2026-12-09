import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{J as t,U as n,W as r,i,r as a}from"./ScrollView-33-fUlgl.js";import{a as o,o as s,s as c}from"./i18n-JYpgZ3to.js";import{n as l,t as u}from"./LakeLabel-BZaiXb5L.js";import{n as d,t as f}from"./Grid-BmTgaceg.js";import{n as p,t as m}from"./MultiSelect-yvXRGYB2.js";import{n as h,t as g}from"./RadioGroup-DF8NALCR.js";import{r as _,t as v}from"./Tile-BTmoVIDx.js";import{n as y,t as b}from"./dist-DFYVZX1N.js";import{r as x,t as S}from"./DatePicker-BkJcc2gE.js";import{a as C,i as w,n as T,r as E,s as D}from"./validation-Cgj1XtMA.js";import{i as O,r as k,t as A}from"./FraudReportLayout-ByA68wvI.js";var j,M,N;function P(){return(P=e((()=>{j={isLostOrStolen:void 0,lostOrStolenNoticedAt:void 0,hasContactedMerchant:void 0},M=({hasContactedMerchant:e,hasFiledPoliceComplaint:t})=>[...e===!0?[`Merchant`]:[],...t===!0?[`Police`]:[]],N=({isLostOrStolen:e,lostOrStolenNoticedAt:t,actions:n})=>({isLostOrStolen:e,lostOrStolenNoticedAt:e===!0?t:void 0,hasContactedMerchant:n.includes(`Merchant`)?!0:void 0,hasFiledPoliceComplaint:n.includes(`Police`)?!0:void 0})})))()}var F,I;function L(){return(L=e((()=>{d(),l(),p(),h(),i(),_(),b(),r(),P(),T(),o(),x(),k(),F=t(),I=({values:e,onNext:t,onPrevious:r,loading:i})=>{let o=O(),{Field:l,FieldsListener:d,submitForm:p}=y({isLostOrStolen:{initialValue:e.isLostOrStolen},lostOrStolenNoticedAt:{initialValue:C(e.lostOrStolenNoticedAt,s.dateFormat),validate:D(s.dateFormat)},actions:{initialValue:M(e)}}),h=[{name:c(`common.yes`),value:!0},{name:c(`common.no`),value:!1}],_=[{label:c(`fraudReport.card.action.merchant`),value:`Merchant`,group:``},{label:c(`fraudReport.card.action.police`),value:`Police`,group:``}];return(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(v,{title:c(`fraudReport.card.title`),description:c(`fraudReport.card.blockCards`),children:(0,F.jsxs)(f,{numColumns:o?1:2,horizontalSpace:24,children:[(0,F.jsx)(l,{name:`isLostOrStolen`,children:({value:e,onChange:t})=>(0,F.jsx)(u,{type:`radioGroup`,label:c(`fraudReport.card.lostOrStolenLabel`),optionalLabel:c(`common.optional`),render:()=>(0,F.jsx)(g,{direction:o?`column`:`row`,items:h,value:e,onValueChange:t})})}),(0,F.jsx)(d,{names:[`isLostOrStolen`],children:({isLostOrStolen:e})=>e.value===!0?(0,F.jsx)(l,{name:`lostOrStolenNoticedAt`,children:({value:e,error:t,onChange:r})=>(0,F.jsx)(S,{label:c(`fraudReport.card.noticedAtLabel`),optionalLabel:c(`common.optional`),format:s.dateFormat,firstWeekDay:`monday`,isSelectable:E,value:e,error:n(t).with(`IncompleteDate`,()=>c(`fraudReport.card.noticedAtIncomplete`)).with(`InvalidDate`,()=>c(`fraudReport.card.noticedAtInvalid`)).with(`DateInFuture`,()=>c(`fraudReport.card.noticedAtInFuture`)).otherwise(()=>void 0),onChange:r})}):null})]})}),(0,F.jsx)(a,{height:24}),(0,F.jsx)(v,{title:c(`fraudReport.card.actionsTitle`),children:(0,F.jsx)(l,{name:`actions`,children:({value:e,onChange:t})=>(0,F.jsx)(u,{label:c(`fraudReport.card.actionsLabel`),optionalLabel:c(`common.optional`),render:n=>(0,F.jsx)(m,{id:n,enableGroups:!1,placeholder:c(`fraudReport.card.actionsPlaceholder`),emptyResultText:c(`common.noResult`),items:_,values:e,onValueChange:t})})})}),(0,F.jsx)(A,{onPrevious:r,onNext:()=>p({onSuccess:({isLostOrStolen:e,lostOrStolenNoticedAt:n,actions:r})=>t(N({isLostOrStolen:e.toUndefined(),lostOrStolenNoticedAt:w(n.toUndefined(),s.dateFormat),actions:r.getOr([])}))}),loading:i})]})},I.__docgenInfo={description:``,methods:[],displayName:`CardDetailsStep`,props:{values:{required:!0,tsType:{name:`Pick`,elements:[{name:`signature`,type:`object`,raw:`{
  transactions: FraudReportTransaction[];
  victimAccountMembershipId?: string;
  reportedReason?: FraudReason;
  reportedTypology?: FraudTypology;
  description?: string;
  discoveredAt?: string;
  discoveryDetails?: string;
  fraudsterChannels?: FraudsterChannel[];
  sharedInformationWithFraudster?: SharedInformationWithFraudster[];
  hasFiledPoliceComplaint?: boolean;
  isLostOrStolen?: boolean;
  lostOrStolenNoticedAt?: string;
  hasContactedMerchant?: boolean;
  hasContactedBankOrBeneficiary?: boolean;
  externalReference?: string;
}`,signature:{properties:[{key:`transactions`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  rail: FraudReportRail;
  type: FraudReportTransactionType;
  executionDate: string;
  counterparty: string;
  amount: { value: string; currency: string };
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`rail`,value:{name:`union`,raw:`"Card" | "Transfer"`,elements:[{name:`literal`,value:`"Card"`},{name:`literal`,value:`"Transfer"`}],required:!0}},{key:`type`,value:{name:`union`,raw:`| "CardOutDebit"
| "SepaCreditTransferOut"
| "SepaInstantCreditTransferOut"
| "InternationalCreditTransferOut"
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}],required:!0}},{key:`executionDate`,value:{name:`string`,required:!0}},{key:`counterparty`,value:{name:`string`,required:!0}},{key:`amount`,value:{name:`signature`,type:`object`,raw:`{ value: string; currency: string }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`currency`,value:{name:`string`,required:!0}}]},required:!0}}]}}],raw:`FraudReportTransaction[]`,required:!0}},{key:`victimAccountMembershipId`,value:{name:`string`,required:!1}},{key:`reportedReason`,value:{name:`union`,raw:`"Unauthorized" | "Manipulated"`,elements:[{name:`literal`,value:`"Unauthorized"`},{name:`literal`,value:`"Manipulated"`}],required:!1}},{key:`reportedTypology`,value:{name:`union`,raw:`| "FakeAdvisor"
| "ImpersonationOrPhishing"
| "FakeWebsite"
| "FakeSupplierOrInvoice"
| "InvestmentScam"
| "RomanceScam"
| "Other"`,elements:[{name:`literal`,value:`"FakeAdvisor"`},{name:`literal`,value:`"ImpersonationOrPhishing"`},{name:`literal`,value:`"FakeWebsite"`},{name:`literal`,value:`"FakeSupplierOrInvoice"`},{name:`literal`,value:`"InvestmentScam"`},{name:`literal`,value:`"RomanceScam"`},{name:`literal`,value:`"Other"`}],required:!1}},{key:`description`,value:{name:`string`,required:!1}},{key:`discoveredAt`,value:{name:`string`,required:!1}},{key:`discoveryDetails`,value:{name:`string`,required:!1}},{key:`fraudsterChannels`,value:{name:`Array`,elements:[{name:`union`,raw:`"Email" | "Sms" | "Phone" | "Website" | "Application" | "Other"`,elements:[{name:`literal`,value:`"Email"`},{name:`literal`,value:`"Sms"`},{name:`literal`,value:`"Phone"`},{name:`literal`,value:`"Website"`},{name:`literal`,value:`"Application"`},{name:`literal`,value:`"Other"`}]}],raw:`FraudsterChannel[]`,required:!1}},{key:`sharedInformationWithFraudster`,value:{name:`Array`,elements:[{name:`union`,raw:`| "SwanPasscode"
| "PartnerPassword"
| "VerificationCode"
| "PersonalInformation"
| "CardDetails"
| "BankDetails"
| "Other"
| "None"`,elements:[{name:`literal`,value:`"SwanPasscode"`},{name:`literal`,value:`"PartnerPassword"`},{name:`literal`,value:`"VerificationCode"`},{name:`literal`,value:`"PersonalInformation"`},{name:`literal`,value:`"CardDetails"`},{name:`literal`,value:`"BankDetails"`},{name:`literal`,value:`"Other"`},{name:`literal`,value:`"None"`}]}],raw:`SharedInformationWithFraudster[]`,required:!1}},{key:`hasFiledPoliceComplaint`,value:{name:`boolean`,required:!1}},{key:`isLostOrStolen`,value:{name:`boolean`,required:!1}},{key:`lostOrStolenNoticedAt`,value:{name:`string`,required:!1}},{key:`hasContactedMerchant`,value:{name:`boolean`,required:!1}},{key:`hasContactedBankOrBeneficiary`,value:{name:`boolean`,required:!1}},{key:`externalReference`,value:{name:`string`,required:!1}}]}},{name:`K`}],raw:`Pick<FraudReportFormValues, K>`},description:``},onNext:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(values: Pick<FraudReportFormValues, K>) => void`,signature:{arguments:[{type:{name:`Pick`,elements:[{name:`signature`,type:`object`,raw:`{
  transactions: FraudReportTransaction[];
  victimAccountMembershipId?: string;
  reportedReason?: FraudReason;
  reportedTypology?: FraudTypology;
  description?: string;
  discoveredAt?: string;
  discoveryDetails?: string;
  fraudsterChannels?: FraudsterChannel[];
  sharedInformationWithFraudster?: SharedInformationWithFraudster[];
  hasFiledPoliceComplaint?: boolean;
  isLostOrStolen?: boolean;
  lostOrStolenNoticedAt?: string;
  hasContactedMerchant?: boolean;
  hasContactedBankOrBeneficiary?: boolean;
  externalReference?: string;
}`,signature:{properties:[{key:`transactions`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  rail: FraudReportRail;
  type: FraudReportTransactionType;
  executionDate: string;
  counterparty: string;
  amount: { value: string; currency: string };
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`rail`,value:{name:`union`,raw:`"Card" | "Transfer"`,elements:[{name:`literal`,value:`"Card"`},{name:`literal`,value:`"Transfer"`}],required:!0}},{key:`type`,value:{name:`union`,raw:`| "CardOutDebit"
| "SepaCreditTransferOut"
| "SepaInstantCreditTransferOut"
| "InternationalCreditTransferOut"
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}],required:!0}},{key:`executionDate`,value:{name:`string`,required:!0}},{key:`counterparty`,value:{name:`string`,required:!0}},{key:`amount`,value:{name:`signature`,type:`object`,raw:`{ value: string; currency: string }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`currency`,value:{name:`string`,required:!0}}]},required:!0}}]}}],raw:`FraudReportTransaction[]`,required:!0}},{key:`victimAccountMembershipId`,value:{name:`string`,required:!1}},{key:`reportedReason`,value:{name:`union`,raw:`"Unauthorized" | "Manipulated"`,elements:[{name:`literal`,value:`"Unauthorized"`},{name:`literal`,value:`"Manipulated"`}],required:!1}},{key:`reportedTypology`,value:{name:`union`,raw:`| "FakeAdvisor"
| "ImpersonationOrPhishing"
| "FakeWebsite"
| "FakeSupplierOrInvoice"
| "InvestmentScam"
| "RomanceScam"
| "Other"`,elements:[{name:`literal`,value:`"FakeAdvisor"`},{name:`literal`,value:`"ImpersonationOrPhishing"`},{name:`literal`,value:`"FakeWebsite"`},{name:`literal`,value:`"FakeSupplierOrInvoice"`},{name:`literal`,value:`"InvestmentScam"`},{name:`literal`,value:`"RomanceScam"`},{name:`literal`,value:`"Other"`}],required:!1}},{key:`description`,value:{name:`string`,required:!1}},{key:`discoveredAt`,value:{name:`string`,required:!1}},{key:`discoveryDetails`,value:{name:`string`,required:!1}},{key:`fraudsterChannels`,value:{name:`Array`,elements:[{name:`union`,raw:`"Email" | "Sms" | "Phone" | "Website" | "Application" | "Other"`,elements:[{name:`literal`,value:`"Email"`},{name:`literal`,value:`"Sms"`},{name:`literal`,value:`"Phone"`},{name:`literal`,value:`"Website"`},{name:`literal`,value:`"Application"`},{name:`literal`,value:`"Other"`}]}],raw:`FraudsterChannel[]`,required:!1}},{key:`sharedInformationWithFraudster`,value:{name:`Array`,elements:[{name:`union`,raw:`| "SwanPasscode"
| "PartnerPassword"
| "VerificationCode"
| "PersonalInformation"
| "CardDetails"
| "BankDetails"
| "Other"
| "None"`,elements:[{name:`literal`,value:`"SwanPasscode"`},{name:`literal`,value:`"PartnerPassword"`},{name:`literal`,value:`"VerificationCode"`},{name:`literal`,value:`"PersonalInformation"`},{name:`literal`,value:`"CardDetails"`},{name:`literal`,value:`"BankDetails"`},{name:`literal`,value:`"Other"`},{name:`literal`,value:`"None"`}]}],raw:`SharedInformationWithFraudster[]`,required:!1}},{key:`hasFiledPoliceComplaint`,value:{name:`boolean`,required:!1}},{key:`isLostOrStolen`,value:{name:`boolean`,required:!1}},{key:`lostOrStolenNoticedAt`,value:{name:`string`,required:!1}},{key:`hasContactedMerchant`,value:{name:`boolean`,required:!1}},{key:`hasContactedBankOrBeneficiary`,value:{name:`boolean`,required:!1}},{key:`externalReference`,value:{name:`string`,required:!1}}]}},{name:`K`}],raw:`Pick<FraudReportFormValues, K>`},name:`values`}],return:{name:`void`}}},description:``},onPrevious:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},loading:{required:!1,tsType:{name:`boolean`},description:``}}}})))()}export{P as i,L as n,j as r,I as t};
//# sourceMappingURL=CardDetailsStep-D6fxhhKl.js.map