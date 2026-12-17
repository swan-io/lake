import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{B as t,C as n,G as r,J as i,U as a,W as o}from"./ScrollView-Cv92yp1s.js";import{a as s,s as c}from"./i18n-BXsF7lE7.js";import{n as l,t as u}from"./LakeLabel-Xa7KQgGw.js";import{n as d,t as f}from"./MultiSelect-C8YM7DoX.js";import{n as p,t as m}from"./RadioGroup-D4IOTBOH.js";import{r as h,t as g}from"./Tile-rIa8Cqqj.js";import{n as _,t as v}from"./dist-DDywqQWu.js";import{i as y,r as b,t as x}from"./FraudReportLayout-D8tBYEWD.js";var S,C;function w(){return(w=e((()=>{o(),S=(e,t)=>a(e).returnType().with(r.nullish,[],()=>({answer:t,items:[]})).with(r.array(r.not(`None`)),e=>({answer:`Yes`,items:e})).otherwise(()=>({answer:`No`,items:[]})),C=({answer:e,items:t})=>a(e).with(`No`,()=>[`None`]).with(`Yes`,()=>t.length>0?t:void 0).with(void 0,()=>void 0).exhaustive()})))()}var T,E,D,O;function k(){return(k=e((()=>{n(),l(),d(),p(),h(),v(),w(),s(),b(),T=i(),E=()=>({BankDetails:c(`fraudReport.fraudster.shared.BankDetails`),CardDetails:c(`fraudReport.fraudster.shared.CardDetails`),VerificationCode:c(`fraudReport.fraudster.shared.VerificationCode`),SwanPasscode:c(`fraudReport.fraudster.shared.SwanPasscode`),PartnerPassword:c(`fraudReport.fraudster.shared.PartnerPassword`),PersonalInformation:c(`fraudReport.fraudster.shared.PersonalInformation`),Other:c(`fraudReport.fraudster.shared.Other`)}),D=()=>({Application:c(`fraudReport.fraudster.channel.Application`),Email:c(`fraudReport.fraudster.channel.Email`),Phone:c(`fraudReport.fraudster.channel.Phone`),Sms:c(`fraudReport.fraudster.channel.Sms`),Website:c(`fraudReport.fraudster.channel.Website`),Other:c(`fraudReport.fraudster.channel.Other`)}),O=({values:e,onNext:n,onPrevious:r,loading:i})=>{let a=y(),o=S(e.sharedInformationWithFraudster,e.sharedInformationAnswer),{Field:s,FieldsListener:l,submitForm:d}=_({fraudsterChannels:{initialValue:e.fraudsterChannels??[]},sharedInformationAnswer:{initialValue:o.answer},sharedInformationItems:{initialValue:o.items}}),p=D(),h=E(),v=t(p).map(([e,t])=>({label:t,value:e,group:``})),b=t(h).map(([e,t])=>({label:t,value:e,group:``})),w=[{name:c(`common.yes`),value:`Yes`},{name:c(`common.no`),value:`No`}];return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(g,{title:c(`fraudReport.fraudster.title`),description:c(`fraudReport.fraudster.description`),children:[(0,T.jsx)(s,{name:`fraudsterChannels`,children:({value:e,onChange:t})=>(0,T.jsx)(u,{label:c(`fraudReport.fraudster.channelLabel`),optionalLabel:c(`common.optional`),render:n=>(0,T.jsx)(f,{id:n,enableFilter:!1,enableGroups:!1,showCheckboxes:!0,items:v,values:e,onValueChange:t})})}),(0,T.jsx)(s,{name:`sharedInformationAnswer`,children:({value:e,onChange:t})=>(0,T.jsx)(u,{type:`radioGroup`,label:c(`fraudReport.fraudster.sharedLabel`),optionalLabel:c(`common.optional`),render:()=>(0,T.jsx)(m,{direction:a?`column`:`row`,items:w,value:e,onValueChange:t})})}),(0,T.jsx)(l,{names:[`sharedInformationAnswer`],children:({sharedInformationAnswer:e})=>e.value===`Yes`?(0,T.jsx)(s,{name:`sharedInformationItems`,children:({value:e,onChange:t})=>(0,T.jsx)(u,{label:c(`fraudReport.fraudster.sharedItemsLabel`),optionalLabel:c(`common.optional`),render:n=>(0,T.jsx)(f,{id:n,enableFilter:!1,enableGroups:!1,showCheckboxes:!0,items:b,values:e,onValueChange:t})})}):null})]}),(0,T.jsx)(x,{onPrevious:r,onNext:()=>d({onSuccess:({fraudsterChannels:e,sharedInformationAnswer:t,sharedInformationItems:r})=>{let i=e.getOr([]);n({fraudsterChannels:i.length>0?i:void 0,sharedInformationWithFraudster:C({answer:t.toUndefined(),items:r.getOr([])}),sharedInformationAnswer:t.toUndefined()})}}),loading:i})]})},O.__docgenInfo={description:``,methods:[],displayName:`FraudsterDetailsStep`,props:{values:{required:!0,tsType:{name:`Pick`,elements:[{name:`signature`,type:`object`,raw:`{
  transactions: FraudReportTransaction[];
  victimAccountMembershipId?: string;
  reportedReason?: FraudReason;
  reportedTypology?: FraudTypology;
  description?: string;
  discoveredAt?: string;
  discoveryDetails?: string;
  fraudsterChannels?: FraudsterChannel[];
  sharedInformationWithFraudster?: SharedInformationWithFraudster[];
  sharedInformationAnswer?: SharedInformationAnswer;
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
| "None"`,elements:[{name:`literal`,value:`"SwanPasscode"`},{name:`literal`,value:`"PartnerPassword"`},{name:`literal`,value:`"VerificationCode"`},{name:`literal`,value:`"PersonalInformation"`},{name:`literal`,value:`"CardDetails"`},{name:`literal`,value:`"BankDetails"`},{name:`literal`,value:`"Other"`},{name:`literal`,value:`"None"`}]}],raw:`SharedInformationWithFraudster[]`,required:!1}},{key:`sharedInformationAnswer`,value:{name:`union`,raw:`"Yes" | "No"`,elements:[{name:`literal`,value:`"Yes"`},{name:`literal`,value:`"No"`}],required:!1}},{key:`hasFiledPoliceComplaint`,value:{name:`boolean`,required:!1}},{key:`isLostOrStolen`,value:{name:`boolean`,required:!1}},{key:`lostOrStolenNoticedAt`,value:{name:`string`,required:!1}},{key:`hasContactedMerchant`,value:{name:`boolean`,required:!1}},{key:`hasContactedBankOrBeneficiary`,value:{name:`boolean`,required:!1}},{key:`externalReference`,value:{name:`string`,required:!1}}]}},{name:`K`}],raw:`Pick<FraudReportFormValues, K>`},description:``},onNext:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(values: Pick<FraudReportFormValues, K>) => void`,signature:{arguments:[{type:{name:`Pick`,elements:[{name:`signature`,type:`object`,raw:`{
  transactions: FraudReportTransaction[];
  victimAccountMembershipId?: string;
  reportedReason?: FraudReason;
  reportedTypology?: FraudTypology;
  description?: string;
  discoveredAt?: string;
  discoveryDetails?: string;
  fraudsterChannels?: FraudsterChannel[];
  sharedInformationWithFraudster?: SharedInformationWithFraudster[];
  sharedInformationAnswer?: SharedInformationAnswer;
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
| "None"`,elements:[{name:`literal`,value:`"SwanPasscode"`},{name:`literal`,value:`"PartnerPassword"`},{name:`literal`,value:`"VerificationCode"`},{name:`literal`,value:`"PersonalInformation"`},{name:`literal`,value:`"CardDetails"`},{name:`literal`,value:`"BankDetails"`},{name:`literal`,value:`"Other"`},{name:`literal`,value:`"None"`}]}],raw:`SharedInformationWithFraudster[]`,required:!1}},{key:`sharedInformationAnswer`,value:{name:`union`,raw:`"Yes" | "No"`,elements:[{name:`literal`,value:`"Yes"`},{name:`literal`,value:`"No"`}],required:!1}},{key:`hasFiledPoliceComplaint`,value:{name:`boolean`,required:!1}},{key:`isLostOrStolen`,value:{name:`boolean`,required:!1}},{key:`lostOrStolenNoticedAt`,value:{name:`string`,required:!1}},{key:`hasContactedMerchant`,value:{name:`boolean`,required:!1}},{key:`hasContactedBankOrBeneficiary`,value:{name:`boolean`,required:!1}},{key:`externalReference`,value:{name:`string`,required:!1}}]}},{name:`K`}],raw:`Pick<FraudReportFormValues, K>`},name:`values`}],return:{name:`void`}}},description:``},onPrevious:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},loading:{required:!1,tsType:{name:`boolean`},description:``}}}})))()}export{S as a,k as i,D as n,w as o,E as r,O as t};
//# sourceMappingURL=FraudsterDetailsStep-fG04qjKv.js.map