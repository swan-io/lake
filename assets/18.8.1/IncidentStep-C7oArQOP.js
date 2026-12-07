import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{B as t,C as n,J as r,U as i,W as a}from"./ScrollView--blf-OYS.js";import{n as o,t as s}from"./LakeTextInput-BqcgB54x.js";import{a as c,s as l}from"./i18n-Bvft7RVu.js";import{n as u,t as d}from"./LakeSelect-BYfxS-Fr.js";import{n as f,t as p}from"./LakeLabel-BLV8mDrs.js";import{n as m,t as h}from"./Grid-CfGRRC6x.js";import{n as g,t as _}from"./RadioGroup-CSCUo9ti.js";import{i as v,t as y}from"./Tile-C-s8WNAv.js";import{n as b,t as x}from"./dist-DJWjiHou.js";import{n as S,t as C}from"./InlineDatePicker-D4uFTAKr.js";import{a as w,i as T,n as E,r as D,t as O}from"./validation-DFiXjwuT.js";import{i as k,r as A,t as j}from"./FraudReportLayout-TXsFrSqE.js";var M,N,P;function F(){return(F=e((()=>{n(),m(),f(),u(),o(),g(),v(),x(),a(),E(),c(),S(),A(),M=r(),N=()=>({FakeAdvisor:l(`fraudReport.incident.typology.FakeAdvisor`),ImpersonationOrPhishing:l(`fraudReport.incident.typology.ImpersonationOrPhishing`),FakeWebsite:l(`fraudReport.incident.typology.FakeWebsite`),FakeSupplierOrInvoice:l(`fraudReport.incident.typology.FakeSupplierOrInvoice`),InvestmentScam:l(`fraudReport.incident.typology.InvestmentScam`),RomanceScam:l(`fraudReport.incident.typology.RomanceScam`),Other:l(`fraudReport.incident.typology.Other`)}),P=({values:e,onNext:n,onPrevious:r,loading:a})=>{let o=k(),{Field:c,submitForm:u}=b({reportedReason:{initialValue:e.reportedReason,validate:w},description:{initialValue:e.description??``,validate:D},reportedTypology:{initialValue:e.reportedTypology,validate:w},discoveredAt:{initialValue:e.discoveredAt,validate:T}}),f=[{name:l(`common.yes`),value:`Manipulated`},{name:l(`common.no`),value:`Unauthorized`}],m=N(),g=t(m).map(([e,t])=>({name:t,value:e}));return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(y,{title:l(`fraudReport.incident.title`),description:l(`fraudReport.incident.description`),children:[(0,M.jsx)(c,{name:`reportedReason`,children:({value:e,error:t,onChange:n})=>(0,M.jsx)(p,{type:`radioGroup`,label:l(`fraudReport.incident.reasonLabel`),render:()=>(0,M.jsx)(_,{direction:o?`column`:`row`,items:f,value:e,error:t===`Required`?l(`fraudReport.incident.reasonRequired`):void 0,onValueChange:n})})}),(0,M.jsx)(c,{name:`description`,children:({ref:e,value:t,error:n,onChange:r,onBlur:a})=>(0,M.jsx)(p,{label:l(`fraudReport.incident.whatHappenedLabel`),render:o=>(0,M.jsx)(s,{id:o,ref:e,multiline:!0,placeholder:l(`fraudReport.incident.whatHappenedPlaceholder`),value:t,error:i(n).with(`Required`,()=>l(`fraudReport.incident.whatHappenedRequired`)).with(`TooLong`,()=>l(`fraudReport.incident.whatHappenedTooLong`,{max:O})).otherwise(()=>void 0),onChangeText:r,onBlur:a})})}),(0,M.jsxs)(h,{numColumns:o?1:2,horizontalSpace:24,children:[(0,M.jsx)(c,{name:`reportedTypology`,children:({ref:e,value:t,error:n,onChange:r})=>(0,M.jsx)(p,{label:l(`fraudReport.incident.typologyLabel`),render:i=>(0,M.jsx)(d,{id:i,ref:e,items:g,value:t,error:n===`Required`?l(`fraudReport.incident.typologyRequired`):void 0,onValueChange:r})})}),(0,M.jsx)(c,{name:`discoveredAt`,children:({value:e,error:t,onChange:n})=>(0,M.jsx)(C,{label:l(`fraudReport.incident.noticedAtLabel`),optionalLabel:l(`common.optional`),responsive:!o,value:e,error:i(t).with(`InvalidDate`,()=>l(`fraudReport.incident.noticedAtInvalid`)).with(`DateInFuture`,()=>l(`fraudReport.incident.noticedAtInFuture`)).otherwise(()=>void 0),validate:()=>void 0,onValueChange:n})})]})]}),(0,M.jsx)(j,{onPrevious:r,onNext:()=>u({onSuccess:({reportedReason:e,reportedTypology:t,description:r,discoveredAt:i})=>n({reportedReason:e.toUndefined(),reportedTypology:t.toUndefined(),description:r.toUndefined(),discoveredAt:i.toUndefined()})}),loading:a})]})},P.__docgenInfo={description:``,methods:[],displayName:`IncidentStep`,props:{values:{required:!0,tsType:{name:`Pick`,elements:[{name:`signature`,type:`object`,raw:`{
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
| "None"`,elements:[{name:`literal`,value:`"SwanPasscode"`},{name:`literal`,value:`"PartnerPassword"`},{name:`literal`,value:`"VerificationCode"`},{name:`literal`,value:`"PersonalInformation"`},{name:`literal`,value:`"CardDetails"`},{name:`literal`,value:`"BankDetails"`},{name:`literal`,value:`"Other"`},{name:`literal`,value:`"None"`}]}],raw:`SharedInformationWithFraudster[]`,required:!1}},{key:`hasFiledPoliceComplaint`,value:{name:`boolean`,required:!1}},{key:`isLostOrStolen`,value:{name:`boolean`,required:!1}},{key:`lostOrStolenNoticedAt`,value:{name:`string`,required:!1}},{key:`hasContactedMerchant`,value:{name:`boolean`,required:!1}},{key:`hasContactedBankOrBeneficiary`,value:{name:`boolean`,required:!1}},{key:`externalReference`,value:{name:`string`,required:!1}}]}},{name:`K`}],raw:`Pick<FraudReportFormValues, K>`},name:`values`}],return:{name:`void`}}},description:``},onPrevious:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},loading:{required:!1,tsType:{name:`boolean`},description:``}}}})))()}export{N as n,F as r,P as t};
//# sourceMappingURL=IncidentStep-C7oArQOP.js.map