import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{J as t,U as n,W as r,ht as i,i as a,o,r as s,s as c,vt as l}from"./ScrollView-w9bRD-Rt.js";import{a as u,s as d}from"./i18n-BgGMok5U.js";import{n as f,t as p}from"./LakeLabel-B3EtshzA.js";import{n as m,t as h}from"./Grid-BRzgeDNw.js";import{n as g,t as _}from"./MultiSelect-CY10pc3w.js";import{n as v,t as y}from"./RadioGroup-ax8ReiuH.js";import{i as b,t as x}from"./Tile-CQJphfES.js";import{n as S,t as C}from"./dist-lH0N8z4E.js";import{n as w,t as T}from"./InlineDatePicker-DkKiXDhk.js";import{i as E,n as D}from"./validation-D-ppMpdD.js";import{i as O,r as k,t as A}from"./FraudReportLayout-PDtVy51Y.js";var j,M,N;function P(){return(P=e((()=>{j={isLostOrStolen:void 0,lostOrStolenNoticedAt:void 0,hasContactedMerchant:void 0},M=({hasContactedMerchant:e,hasFiledPoliceComplaint:t})=>[...e===!0?[`Merchant`]:[],...t===!0?[`Police`]:[]],N=({isLostOrStolen:e,lostOrStolenNoticedAt:t,actions:n})=>({isLostOrStolen:e,lostOrStolenNoticedAt:e===!0?t:void 0,hasContactedMerchant:n.includes(`Merchant`)?!0:void 0,hasFiledPoliceComplaint:n.includes(`Police`)?!0:void 0})})))()}var F,I;function L(){return(L=e((()=>{m(),f(),c(),g(),v(),a(),b(),l(),C(),r(),P(),D(),u(),w(),k(),F=t(),I=({values:e,onNext:t,onPrevious:r,loading:a})=>{let c=O(),{Field:l,FieldsListener:u,submitForm:f}=S({isLostOrStolen:{initialValue:e.isLostOrStolen},lostOrStolenNoticedAt:{initialValue:e.lostOrStolenNoticedAt,validate:E},actions:{initialValue:M(e)}}),m=[{name:d(`common.yes`),value:!0},{name:d(`common.no`),value:!1}],g=[{label:d(`fraudReport.card.action.merchant`),value:`Merchant`,group:``},{label:d(`fraudReport.card.action.police`),value:`Police`,group:``}];return(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(x,{title:d(`fraudReport.card.title`),children:[(0,F.jsxs)(h,{numColumns:c?1:2,horizontalSpace:24,children:[(0,F.jsx)(l,{name:`isLostOrStolen`,children:({value:e,onChange:t})=>(0,F.jsx)(p,{type:`radioGroup`,label:d(`fraudReport.card.lostOrStolenLabel`),optionalLabel:d(`common.optional`),render:()=>(0,F.jsx)(y,{direction:c?`column`:`row`,items:m,value:e,onValueChange:t})})}),(0,F.jsx)(u,{names:[`isLostOrStolen`],children:({isLostOrStolen:e})=>e.value===!0?(0,F.jsx)(l,{name:`lostOrStolenNoticedAt`,children:({value:e,error:t,onChange:r})=>(0,F.jsx)(T,{label:d(`fraudReport.card.noticedAtLabel`),optionalLabel:d(`common.optional`),responsive:!c,value:e,error:n(t).with(`InvalidDate`,()=>d(`fraudReport.card.noticedAtInvalid`)).with(`DateInFuture`,()=>d(`fraudReport.card.noticedAtInFuture`)).otherwise(()=>void 0),validate:()=>void 0,onValueChange:r})}):null})]}),(0,F.jsx)(u,{names:[`isLostOrStolen`],children:({isLostOrStolen:e})=>e.value===!0?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(s,{height:24}),(0,F.jsx)(o,{variant:`smallRegular`,color:i.gray[500],children:d(`fraudReport.card.blockCards`)})]}):null})]}),(0,F.jsx)(s,{height:24}),(0,F.jsx)(x,{title:d(`fraudReport.card.actionsTitle`),children:(0,F.jsx)(l,{name:`actions`,children:({value:e,onChange:t})=>(0,F.jsx)(p,{label:d(`fraudReport.card.actionsLabel`),optionalLabel:d(`common.optional`),render:n=>(0,F.jsx)(_,{id:n,enableGroups:!1,placeholder:d(`fraudReport.card.actionsPlaceholder`),items:g,values:e,onValueChange:t})})})}),(0,F.jsx)(A,{onPrevious:r,onNext:()=>f({onSuccess:({isLostOrStolen:e,lostOrStolenNoticedAt:n,actions:r})=>t(N({isLostOrStolen:e.toUndefined(),lostOrStolenNoticedAt:n.toUndefined(),actions:r.getOr([])}))}),loading:a})]})},I.__docgenInfo={description:``,methods:[],displayName:`CardDetailsStep`,props:{values:{required:!0,tsType:{name:`Pick`,elements:[{name:`signature`,type:`object`,raw:`{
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
//# sourceMappingURL=CardDetailsStep-CKvBo-0d.js.map