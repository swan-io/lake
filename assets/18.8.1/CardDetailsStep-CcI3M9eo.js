import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{J as t,U as n,W as r,ht as i,i as a,o,r as s,s as c,vt as l}from"./ScrollView-C5PztIHB.js";import{a as u,o as d,s as f}from"./i18n-CTB9BGyu.js";import{n as p,t as m}from"./LakeLabel-CYONWhUh.js";import{n as h,t as g}from"./Grid-CoG6Lj9R.js";import{n as _,t as v}from"./MultiSelect-Dj3V6AWO.js";import{n as y,t as b}from"./RadioGroup-BNTt1L0b.js";import{r as x,t as S}from"./Tile-CwwoBfu8.js";import{n as C,t as w}from"./dist-DKLfgTUw.js";import{r as T,t as E}from"./DatePicker-BwvYA25h.js";import{a as D,i as O,n as k,r as A,s as j}from"./validation-ClpusJT7.js";import{i as M,r as N,t as P}from"./FraudReportLayout-DbpvfuT6.js";var F,I,L;function R(){return(R=e((()=>{F={isLostOrStolen:void 0,lostOrStolenNoticedAt:void 0,hasContactedMerchant:void 0},I=({hasContactedMerchant:e,hasFiledPoliceComplaint:t})=>[...e===!0?[`Merchant`]:[],...t===!0?[`Police`]:[]],L=({isLostOrStolen:e,lostOrStolenNoticedAt:t,actions:n})=>({isLostOrStolen:e,lostOrStolenNoticedAt:e===!0?t:void 0,hasContactedMerchant:n.includes(`Merchant`)?!0:void 0,hasFiledPoliceComplaint:n.includes(`Police`)?!0:void 0})})))()}var z,B;function V(){return(V=e((()=>{h(),p(),c(),_(),y(),a(),x(),l(),w(),r(),R(),k(),u(),T(),N(),z=t(),B=({values:e,onNext:t,onPrevious:r,loading:a})=>{let c=M(),{Field:l,FieldsListener:u,submitForm:p}=C({isLostOrStolen:{initialValue:e.isLostOrStolen},lostOrStolenNoticedAt:{initialValue:D(e.lostOrStolenNoticedAt,d.dateFormat),validate:j(d.dateFormat)},actions:{initialValue:I(e)}}),h=[{name:f(`common.yes`),value:!0},{name:f(`common.no`),value:!1}],_=[{label:f(`fraudReport.card.action.merchant`),value:`Merchant`,group:``},{label:f(`fraudReport.card.action.police`),value:`Police`,group:``}];return(0,z.jsxs)(z.Fragment,{children:[(0,z.jsxs)(S,{title:f(`fraudReport.card.title`),children:[(0,z.jsxs)(g,{numColumns:c?1:2,horizontalSpace:24,children:[(0,z.jsx)(l,{name:`isLostOrStolen`,children:({value:e,onChange:t})=>(0,z.jsx)(m,{type:`radioGroup`,label:f(`fraudReport.card.lostOrStolenLabel`),optionalLabel:f(`common.optional`),render:()=>(0,z.jsx)(b,{direction:c?`column`:`row`,items:h,value:e,onValueChange:t})})}),(0,z.jsx)(u,{names:[`isLostOrStolen`],children:({isLostOrStolen:e})=>e.value===!0?(0,z.jsx)(l,{name:`lostOrStolenNoticedAt`,children:({value:e,error:t,onChange:r})=>(0,z.jsx)(E,{label:f(`fraudReport.card.noticedAtLabel`),optionalLabel:f(`common.optional`),format:d.dateFormat,firstWeekDay:`monday`,isSelectable:A,value:e,error:n(t).with(`IncompleteDate`,()=>f(`fraudReport.card.noticedAtIncomplete`)).with(`InvalidDate`,()=>f(`fraudReport.card.noticedAtInvalid`)).with(`DateInFuture`,()=>f(`fraudReport.card.noticedAtInFuture`)).otherwise(()=>void 0),onChange:r})}):null})]}),(0,z.jsx)(u,{names:[`isLostOrStolen`],children:({isLostOrStolen:e})=>e.value===!0?(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(s,{height:24}),(0,z.jsx)(o,{variant:`smallRegular`,color:i.gray[500],children:f(`fraudReport.card.blockCards`)})]}):null})]}),(0,z.jsx)(s,{height:24}),(0,z.jsx)(S,{title:f(`fraudReport.card.actionsTitle`),children:(0,z.jsx)(l,{name:`actions`,children:({value:e,onChange:t})=>(0,z.jsx)(m,{label:f(`fraudReport.card.actionsLabel`),optionalLabel:f(`common.optional`),render:n=>(0,z.jsx)(v,{id:n,enableGroups:!1,placeholder:f(`fraudReport.card.actionsPlaceholder`),items:_,values:e,onValueChange:t})})})}),(0,z.jsx)(P,{onPrevious:r,onNext:()=>p({onSuccess:({isLostOrStolen:e,lostOrStolenNoticedAt:n,actions:r})=>t(L({isLostOrStolen:e.toUndefined(),lostOrStolenNoticedAt:O(n.toUndefined(),d.dateFormat),actions:r.getOr([])}))}),loading:a})]})},B.__docgenInfo={description:``,methods:[],displayName:`CardDetailsStep`,props:{values:{required:!0,tsType:{name:`Pick`,elements:[{name:`signature`,type:`object`,raw:`{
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
| "None"`,elements:[{name:`literal`,value:`"SwanPasscode"`},{name:`literal`,value:`"PartnerPassword"`},{name:`literal`,value:`"VerificationCode"`},{name:`literal`,value:`"PersonalInformation"`},{name:`literal`,value:`"CardDetails"`},{name:`literal`,value:`"BankDetails"`},{name:`literal`,value:`"Other"`},{name:`literal`,value:`"None"`}]}],raw:`SharedInformationWithFraudster[]`,required:!1}},{key:`hasFiledPoliceComplaint`,value:{name:`boolean`,required:!1}},{key:`isLostOrStolen`,value:{name:`boolean`,required:!1}},{key:`lostOrStolenNoticedAt`,value:{name:`string`,required:!1}},{key:`hasContactedMerchant`,value:{name:`boolean`,required:!1}},{key:`hasContactedBankOrBeneficiary`,value:{name:`boolean`,required:!1}},{key:`externalReference`,value:{name:`string`,required:!1}}]}},{name:`K`}],raw:`Pick<FraudReportFormValues, K>`},name:`values`}],return:{name:`void`}}},description:``},onPrevious:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},loading:{required:!1,tsType:{name:`boolean`},description:``}}}})))()}export{R as i,V as n,F as r,B as t};
//# sourceMappingURL=CardDetailsStep-CcI3M9eo.js.map