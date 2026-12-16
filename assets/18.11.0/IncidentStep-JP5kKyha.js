import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{B as t,C as n,J as r,U as i,W as a}from"./ScrollView-BNKTrBuB.js";import{n as o,t as s}from"./LakeTextInput-Bsdv3SyI.js";import{a as c,o as l,s as u}from"./i18n-8fYjs4uC.js";import{n as d,t as f}from"./LakeSelect-BKfGAoKn.js";import{n as p,t as m}from"./LakeLabel-Di130VCu.js";import{n as h,t as g}from"./Grid-CJZVh6ew.js";import{n as _,t as v}from"./RadioGroup-BwUL0K4C.js";import{r as y,t as b}from"./Tile-BP5HF1re.js";import{n as x,t as S}from"./dist-Vfi19Vr2.js";import{r as C,t as w}from"./DatePicker-itqe7UWH.js";import{a as T,c as E,i as D,n as O,o as k,r as A,s as j,t as M}from"./validation-5t1kU0CV.js";import{i as N,r as P,t as F}from"./FraudReportLayout-CXbmBwKQ.js";var I,L,R;function z(){return(z=e((()=>{n(),h(),p(),d(),o(),_(),y(),S(),a(),O(),c(),C(),P(),I=r(),L=()=>({FakeAdvisor:u(`fraudReport.incident.typology.FakeAdvisor`),FakeSupplierOrInvoice:u(`fraudReport.incident.typology.FakeSupplierOrInvoice`),FakeWebsite:u(`fraudReport.incident.typology.FakeWebsite`),ImpersonationOrPhishing:u(`fraudReport.incident.typology.ImpersonationOrPhishing`),InvestmentScam:u(`fraudReport.incident.typology.InvestmentScam`),RomanceScam:u(`fraudReport.incident.typology.RomanceScam`),Other:u(`fraudReport.incident.typology.Other`)}),R=({values:e,onNext:n,onPrevious:r,loading:a})=>{let o=N(),{Field:c,submitForm:d}=x({reportedReason:{initialValue:e.reportedReason??`Unauthorized`},description:{initialValue:e.description??``,validate:k},reportedTypology:{initialValue:e.reportedTypology,validate:E},discoveredAt:{initialValue:T(e.discoveredAt,l.dateFormat),validate:j(l.dateFormat)}}),p=[{name:u(`common.yes`),value:`Manipulated`},{name:u(`common.no`),value:`Unauthorized`}],h=L(),_=t(h).map(([e,t])=>({name:t,value:e}));return(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(b,{title:u(`fraudReport.incident.title`),description:u(`fraudReport.incident.description`),children:[(0,I.jsx)(c,{name:`reportedReason`,children:({value:e,onChange:t})=>(0,I.jsx)(m,{type:`radioGroup`,label:u(`fraudReport.incident.reasonLabel`),render:()=>(0,I.jsx)(v,{direction:o?`column`:`row`,items:p,value:e,onValueChange:t})})}),(0,I.jsx)(c,{name:`description`,children:({ref:e,value:t,error:n,onChange:r,onBlur:a})=>(0,I.jsx)(m,{label:u(`fraudReport.incident.whatHappenedLabel`),render:o=>(0,I.jsx)(s,{id:o,ref:e,multiline:!0,placeholder:u(`fraudReport.incident.whatHappenedPlaceholder`),value:t,error:i(n).with(`Required`,()=>u(`fraudReport.incident.whatHappenedRequired`)).with(`TooLong`,()=>u(`fraudReport.incident.whatHappenedTooLong`,{max:M})).otherwise(()=>void 0),onChangeText:r,onBlur:a})})}),(0,I.jsxs)(g,{numColumns:o?1:2,horizontalSpace:24,children:[(0,I.jsx)(c,{name:`reportedTypology`,children:({ref:e,value:t,error:n,onChange:r})=>(0,I.jsx)(m,{label:u(`fraudReport.incident.typologyLabel`),render:i=>(0,I.jsx)(f,{id:i,ref:e,items:_,placeholder:u(`fraudReport.incident.typologyPlaceholder`),value:t,error:n===`Required`?u(`fraudReport.incident.typologyRequired`):void 0,onValueChange:r})})}),(0,I.jsx)(c,{name:`discoveredAt`,children:({value:e,error:t,onChange:n})=>(0,I.jsx)(w,{label:u(`fraudReport.incident.noticedAtLabel`),optionalLabel:u(`common.optional`),format:l.dateFormat,firstWeekDay:`monday`,isSelectable:A,value:e,error:i(t).with(`IncompleteDate`,()=>u(`fraudReport.incident.noticedAtIncomplete`)).with(`InvalidDate`,()=>u(`fraudReport.incident.noticedAtInvalid`)).with(`DateInFuture`,()=>u(`fraudReport.incident.noticedAtInFuture`)).otherwise(()=>void 0),onChange:n})})]})]}),(0,I.jsx)(F,{onPrevious:r,onNext:()=>d({onSuccess:({reportedReason:e,reportedTypology:t,description:r,discoveredAt:i})=>n({reportedReason:e.toUndefined(),reportedTypology:t.toUndefined(),description:r.toUndefined(),discoveredAt:D(i.toUndefined(),l.dateFormat)})}),loading:a})]})},R.__docgenInfo={description:``,methods:[],displayName:`IncidentStep`,props:{values:{required:!0,tsType:{name:`Pick`,elements:[{name:`signature`,type:`object`,raw:`{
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
| "None"`,elements:[{name:`literal`,value:`"SwanPasscode"`},{name:`literal`,value:`"PartnerPassword"`},{name:`literal`,value:`"VerificationCode"`},{name:`literal`,value:`"PersonalInformation"`},{name:`literal`,value:`"CardDetails"`},{name:`literal`,value:`"BankDetails"`},{name:`literal`,value:`"Other"`},{name:`literal`,value:`"None"`}]}],raw:`SharedInformationWithFraudster[]`,required:!1}},{key:`sharedInformationAnswer`,value:{name:`union`,raw:`"Yes" | "No"`,elements:[{name:`literal`,value:`"Yes"`},{name:`literal`,value:`"No"`}],required:!1}},{key:`hasFiledPoliceComplaint`,value:{name:`boolean`,required:!1}},{key:`isLostOrStolen`,value:{name:`boolean`,required:!1}},{key:`lostOrStolenNoticedAt`,value:{name:`string`,required:!1}},{key:`hasContactedMerchant`,value:{name:`boolean`,required:!1}},{key:`hasContactedBankOrBeneficiary`,value:{name:`boolean`,required:!1}},{key:`externalReference`,value:{name:`string`,required:!1}}]}},{name:`K`}],raw:`Pick<FraudReportFormValues, K>`},name:`values`}],return:{name:`void`}}},description:``},onPrevious:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},loading:{required:!1,tsType:{name:`boolean`},description:``}}}})))()}export{L as n,z as r,R as t};
//# sourceMappingURL=IncidentStep-JP5kKyha.js.map