import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{J as t,U as n,W as r,ht as i,i as a,r as o,vt as s}from"./ScrollView-DCPYYGap.js";import{a as c,o as l,s as u}from"./i18n-DaCh74ak.js";import{n as d,t as f}from"./Link-Cp3_Ol7S.js";import{n as p,t as m}from"./LakeLabel-CY1jggpi.js";import{n as h,t as g}from"./Grid-D1WTjTkR.js";import{n as _,t as v}from"./MultiSelect-BZNmUHS9.js";import{n as y,t as b}from"./RadioGroup-BFPWEejt.js";import{r as x,t as S}from"./Tile-BGBRuKKj.js";import{n as C,t as w}from"./dist-DrqZyUph.js";import{r as T,t as E}from"./DatePicker-B_YKo3P_.js";import{a as D,i as O,n as k,r as A,s as j}from"./validation-BErMQEoH.js";import{i as M,r as N,t as P}from"./FraudReportLayout-D36q3tcw.js";var F,I,L,R;function z(){return(z=e((()=>{F=e=>`https://support.swan.io/hc/${e===`en`||e===`de`?`en-150`:e}/articles/18538920070045`,I={isLostOrStolen:void 0,lostOrStolenNoticedAt:void 0,hasContactedMerchant:void 0},L=({hasContactedMerchant:e,hasContactedBankOrBeneficiary:t,hasFiledPoliceComplaint:n})=>[...e===!0?[`Merchant`]:[],...t===!0?[`BankOrBeneficiary`]:[],...n===!0?[`Police`]:[]],R=({isLostOrStolen:e,lostOrStolenNoticedAt:t,actions:n})=>({isLostOrStolen:e,lostOrStolenNoticedAt:e===!0?t:void 0,hasContactedMerchant:n.includes(`Merchant`)?!0:void 0,hasContactedBankOrBeneficiary:n.includes(`BankOrBeneficiary`)?!0:void 0,hasFiledPoliceComplaint:n.includes(`Police`)?!0:void 0})})))()}var B,V;function H(){return(H=e((()=>{h(),p(),d(),_(),y(),a(),x(),s(),w(),r(),z(),k(),c(),T(),N(),B=t(),V=({values:e,hasTransfers:t=!1,onNext:r,onPrevious:a,loading:s})=>{let c=M(),d=[{label:u(`fraudReport.card.action.merchant`),value:`Merchant`,group:``},...t?[{label:u(`fraudReport.transfer.action.bankOrBeneficiary`),value:`BankOrBeneficiary`,group:``}]:[],{label:u(`fraudReport.card.action.police`),value:`Police`,group:``}],{Field:p,FieldsListener:h,submitForm:_}=C({isLostOrStolen:{initialValue:e.isLostOrStolen??!1},lostOrStolenNoticedAt:{initialValue:D(e.lostOrStolenNoticedAt,l.dateFormat),validate:j(l.dateFormat)},actions:{initialValue:L(e).filter(e=>d.some(({value:t})=>t===e))}}),y=[{name:u(`common.yes`),value:!0},{name:u(`common.no`),value:!1}];return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(S,{title:u(`fraudReport.card.title`),description:(0,B.jsxs)(B.Fragment,{children:[`${u(`fraudReport.card.blockCards`)} `,(0,B.jsx)(f,{to:F(l.language),target:`blank`,style:{color:i.current.primary,textDecorationLine:`underline`},children:u(`fraudReport.card.blockCardsLink`)})]}),children:(0,B.jsxs)(g,{numColumns:c?1:2,horizontalSpace:24,children:[(0,B.jsx)(p,{name:`isLostOrStolen`,children:({value:e,onChange:t})=>(0,B.jsx)(m,{type:`radioGroup`,label:u(`fraudReport.card.lostOrStolenLabel`),optionalLabel:u(`common.optional`),render:()=>(0,B.jsx)(b,{direction:c?`column`:`row`,items:y,value:e,onValueChange:t})})}),(0,B.jsx)(h,{names:[`isLostOrStolen`],children:({isLostOrStolen:e})=>e.value===!0?(0,B.jsx)(p,{name:`lostOrStolenNoticedAt`,children:({value:e,error:t,onChange:r})=>(0,B.jsx)(E,{label:u(`fraudReport.card.noticedAtLabel`),optionalLabel:u(`common.optional`),format:l.dateFormat,firstWeekDay:`monday`,isSelectable:A,value:e,error:n(t).with(`IncompleteDate`,()=>u(`fraudReport.card.noticedAtIncomplete`)).with(`InvalidDate`,()=>u(`fraudReport.card.noticedAtInvalid`)).with(`DateInFuture`,()=>u(`fraudReport.card.noticedAtInFuture`)).otherwise(()=>void 0),onChange:r})}):null})]})}),(0,B.jsx)(o,{height:24}),(0,B.jsx)(S,{title:u(`fraudReport.card.actionsTitle`),children:(0,B.jsx)(p,{name:`actions`,children:({value:e,onChange:t})=>(0,B.jsx)(m,{label:u(`fraudReport.card.actionsLabel`),optionalLabel:u(`common.optional`),render:n=>(0,B.jsx)(v,{id:n,enableFilter:!1,enableGroups:!1,showCheckboxes:!0,placeholder:u(`fraudReport.card.actionsPlaceholder`),items:d,values:e,onValueChange:t})})})}),(0,B.jsx)(P,{onPrevious:a,onNext:()=>_({onSuccess:({isLostOrStolen:e,lostOrStolenNoticedAt:t,actions:n})=>r(R({isLostOrStolen:e.toUndefined(),lostOrStolenNoticedAt:O(t.toUndefined(),l.dateFormat),actions:n.getOr([])}))}),loading:s})]})},V.__docgenInfo={description:``,methods:[],displayName:`CardDetailsStep`,props:{values:{required:!0,tsType:{name:`Pick`,elements:[{name:`signature`,type:`object`,raw:`{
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
| "None"`,elements:[{name:`literal`,value:`"SwanPasscode"`},{name:`literal`,value:`"PartnerPassword"`},{name:`literal`,value:`"VerificationCode"`},{name:`literal`,value:`"PersonalInformation"`},{name:`literal`,value:`"CardDetails"`},{name:`literal`,value:`"BankDetails"`},{name:`literal`,value:`"Other"`},{name:`literal`,value:`"None"`}]}],raw:`SharedInformationWithFraudster[]`,required:!1}},{key:`sharedInformationAnswer`,value:{name:`union`,raw:`"Yes" | "No"`,elements:[{name:`literal`,value:`"Yes"`},{name:`literal`,value:`"No"`}],required:!1}},{key:`hasFiledPoliceComplaint`,value:{name:`boolean`,required:!1}},{key:`isLostOrStolen`,value:{name:`boolean`,required:!1}},{key:`lostOrStolenNoticedAt`,value:{name:`string`,required:!1}},{key:`hasContactedMerchant`,value:{name:`boolean`,required:!1}},{key:`hasContactedBankOrBeneficiary`,value:{name:`boolean`,required:!1}},{key:`externalReference`,value:{name:`string`,required:!1}}]}},{name:`K`}],raw:`Pick<FraudReportFormValues, K>`},name:`values`}],return:{name:`void`}}},description:``},hasTransfers:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},onPrevious:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},loading:{required:!1,tsType:{name:`boolean`},description:``}}}})))()}export{z as i,H as n,I as r,V as t};
//# sourceMappingURL=CardDetailsStep-3FIqKJH-.js.map