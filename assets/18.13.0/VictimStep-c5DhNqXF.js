import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{s as t}from"./iframe-dYIk5HK4.js";import{C as n,J as r,L as i,Ot as a,St as o,U as s,W as c,c as l,cn as u,ct as d,dt as f,g as p,h as m,ht as h,i as g,kt as _,ln as v,o as y,ot as b,r as x,s as S,u as C,vt as w,wt as T}from"./ScrollView-DTz-cGWp.js";import{r as E,t as D}from"./LakeButton-PHncYe_b.js";import{n as O,t as k}from"./LakeAlert-N-lGYrge.js";import{a as A,s as j}from"./i18n-aPqwhpGH.js";import{n as M,t as ee}from"./LakeSelect-NqUTFmbO.js";import{n as N,t as P}from"./LakeLabel-Sdurqc2R.js";import{n as F,t as te}from"./RadioGroup-BAk42b9B.js";import{r as I,t as ne}from"./Tile-DLeEP_Iw.js";import{n as L,t as re}from"./LakeModal-kOIWLxE0.js";import{i as ie,r as ae,t as oe}from"./FraudReportLayout-CpHQD2zA.js";var R,z,B,V,H;function U(){return(U=e((()=>{n(),c(),R=({currentAccountMembership:e,accountMemberships:t})=>t.filter(({id:t})=>e.match({Some:e=>t!==e.id,None:()=>!0})),z=({currentAccountMembership:e,victimAccountMembershipId:t})=>{let n=i.fromUndefined(t);return{answer:e.map(e=>n.match({Some:t=>t===e.id?`Myself`:`SomeoneElse`,None:()=>`Myself`})),selectedId:n}},B=({currentAccountMembership:e,accountMemberships:t,choice:n})=>n.selectedId.filter(n=>R({currentAccountMembership:e,accountMemberships:t}).some(e=>e.id===n)),V=({currentAccountMembership:e,accountMemberships:t,canReportForOthers:n,choice:r})=>{let a=B({currentAccountMembership:e,accountMemberships:t,choice:r});return e.match({None:()=>a,Some:e=>n?r.answer.flatMap(t=>s(t).with(`Myself`,()=>i.Some(e.id)).with(`SomeoneElse`,()=>a).exhaustive()):i.Some(e.id)})},H=({transactions:e,previousVictimAccountMembershipId:t,victimAccountMembershipId:n})=>{let r=n!=null&&t!==n;return{changed:r,removed:r?e.filter(({rail:e})=>e===`Card`):[],kept:r?e.filter(({rail:e})=>e!==`Card`):e}}})))()}var W,G,K;function q(){return(q=e((()=>{p(),E(),S(),g(),u(),A(),L(),W=r(),G=v.create({confirmButton:{flex:1}}),K=({visible:e,title:t,message:n,confirmText:r,cancelText:i,color:a=`partner`,icon:o,loading:s,onConfirm:c,onCancel:l})=>(0,W.jsxs)(re,{visible:e,title:t,icon:o,color:a,children:[n!=null&&(0,W.jsx)(y,{children:n}),(0,W.jsx)(x,{height:48}),(0,W.jsxs)(m,{direction:`row`,children:[(0,W.jsx)(D,{style:G.confirmButton,mode:`secondary`,onPress:l,children:i??j(`common.cancel`)}),(0,W.jsx)(x,{width:24}),(0,W.jsx)(D,{style:G.confirmButton,color:a,onPress:c,loading:s,children:r})]})]}),K.__docgenInfo={description:``,methods:[],displayName:`ConfirmModal`,props:{visible:{required:!0,tsType:{name:`boolean`},description:``},title:{required:!0,tsType:{name:`string`},description:``},message:{required:!1,tsType:{name:`string`},description:``},confirmText:{required:!0,tsType:{name:`string`},description:``},cancelText:{required:!1,tsType:{name:`string`},description:``},color:{required:!1,tsType:{name:`union`,raw:`keyof typeof colors`,elements:[{name:`literal`,value:`gray`},{name:`literal`,value:`live`},{name:`literal`,value:`sandbox`},{name:`literal`,value:`positive`},{name:`literal`,value:`warning`},{name:`literal`,value:`negative`},{name:`literal`,value:`current`},{name:`literal`,value:`partner`},{name:`literal`,value:`swan`},{name:`literal`,value:`shakespear`},{name:`literal`,value:`darkPink`},{name:`literal`,value:`sunglow`},{name:`literal`,value:`mediumSladeBlue`}]},description:``,defaultValue:{value:`"partner"`,computed:!1}},icon:{required:!0,tsType:{name:`unknown`},description:``},loading:{required:!1,tsType:{name:`boolean`},description:``},onConfirm:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onCancel:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``}}}})))()}var J,Y,X,Z,Q;function $(){return($=e((()=>{n(),p(),O(),E(),N(),M(),S(),C(),F(),g(),I(),w(),b(),J=t(),u(),_(),U(),A(),q(),ae(),Y=r(),X=v.create({reportingFor:{flexDirection:`row`,alignItems:`center`,height:40,paddingHorizontal:T[16],borderRadius:o[6],borderWidth:1,borderColor:h.gray[50],backgroundColor:h.gray[50]},name:{flexShrink:0,maxWidth:`100%`},email:{flexShrink:1,fontStyle:`italic`}}),Z=({name:e,email:t,nameColor:n=h.gray[900]})=>(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(y,{color:n,numberOfLines:1,style:X.name,children:e}),f(t)?null:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(x,{width:8}),(0,Y.jsx)(y,{variant:`smallRegular`,color:h.gray[600],numberOfLines:1,style:X.email,children:t})]})]}),Q=({currentAccountMembership:e,canReportForOthers:t,accountMemberships:n,accountMembershipsLoadFailed:r=!1,onRetryAccountMemberships:o,transactions:s,values:c,onNext:u})=>{let p=ie(),[g,_]=(0,J.useState)(!1),[v,b]=(0,J.useState)(!1),S=(0,J.useRef)(null),C=(0,J.useRef)(r),w=r?[]:n,[T,E]=(0,J.useState)(()=>z({currentAccountMembership:e,victimAccountMembershipId:c.victimAccountMembershipId})),O=B({currentAccountMembership:e,accountMemberships:w,choice:T}),A=V({currentAccountMembership:e,accountMemberships:w,canReportForOthers:t,choice:T});(0,J.useEffect)(()=>{let e=document.activeElement==null||document.activeElement===document.body;C.current!==r&&e&&S.current?.focus(),C.current=r},[r]);let M=e.isSome()&&!t,N=v&&O.isNone()?j(`fraudReport.victim.memberRequired`):void 0,F=[{name:j(`common.yes`),value:`Myself`},{name:j(`common.no`),value:`SomeoneElse`}],I=R({currentAccountMembership:e,accountMemberships:w}).map(({id:e,name:t,email:n})=>({name:t,value:e,email:n,searchTerms:f(n)?void 0:[n]})),L=r?(0,Y.jsx)(a,{ref:S,role:`alert`,tabIndex:-1,children:(0,Y.jsx)(k,{variant:`error`,title:j(`fraudReport.victim.membersLoadError`),children:d(o)?(0,Y.jsx)(m,{alignItems:`start`,children:(0,Y.jsx)(D,{size:`small`,mode:`secondary`,color:`gray`,onPress:()=>{b(!1),o()},children:j(`fraudReport.victim.tryAgain`)})}):null})}):(0,Y.jsx)(P,{label:j(`fraudReport.victim.memberLabel`),help:p||e.isNone()?void 0:(0,Y.jsx)(l,{text:j(`fraudReport.victim.memberHelp`),focusable:!0,width:180}),render:e=>(0,Y.jsx)(ee,{ref:S,id:e,items:I,hasSearch:!0,searchPlaceholder:j(`fraudReport.victim.searchMember`),renderItem:(e,t)=>(0,Y.jsx)(m,{direction:`row`,alignItems:`center`,children:(0,Y.jsx)(Z,{name:e.name,email:e.email,nameColor:t?h.gray[800]:h.gray[900]})}),renderValue:e=>(0,Y.jsx)(Z,{name:e.name,email:e.email}),value:O.toUndefined(),error:N,onValueChange:e=>E(t=>({...t,selectedId:i.Some(e)}))})});return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(ne,{title:j(M?`fraudReport.victim.confirmTitle`:`fraudReport.victim.title`),description:j(`fraudReport.victim.description`),children:e.match({None:()=>L,Some:e=>M?(0,Y.jsx)(P,{type:`view`,label:j(`fraudReport.victim.yourselfLabel`),readOnlyColor:h.gray[700],extra:p?void 0:()=>(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(x,{width:12}),(0,Y.jsx)(l,{text:j(`fraudReport.victim.yourselfHelp`),focusable:!0,width:180})]}),render:()=>(0,Y.jsx)(y,{color:h.gray[900],children:e.name})}):(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(P,{type:`radioGroup`,label:j(`fraudReport.victim.forYourself`),render:()=>(0,Y.jsx)(te,{direction:p?`column`:`row`,items:F,value:T.answer.toUndefined(),onValueChange:e=>{b(!1),E(t=>({...t,answer:i.Some(e)}))}})}),T.answer.toUndefined()===`Myself`?(0,Y.jsx)(P,{type:`view`,label:j(`fraudReport.victim.yourselfLabel`),readOnlyColor:h.gray[700],render:()=>(0,Y.jsx)(a,{style:X.reportingFor,children:(0,Y.jsx)(Z,{name:e.name,email:e.email})})}):null,T.answer.toUndefined()===`SomeoneElse`?L:null]})})}),(0,Y.jsx)(oe,{onNext:()=>{b(!0),A.match({None:()=>S.current?.focus(),Some:e=>{let{removed:t}=H({transactions:s,previousVictimAccountMembershipId:c.victimAccountMembershipId,victimAccountMembershipId:e});t.length>0?_(!0):u({victimAccountMembershipId:e})}})}}),(0,Y.jsx)(K,{visible:g,icon:`warning-regular`,color:`warning`,title:j(`fraudReport.victim.changeTitle`),message:s.some(({rail:e})=>e===`Transfer`)?j(`fraudReport.victim.changeMessage`):j(`fraudReport.victim.changeMessageCardsOnly`),confirmText:j(`fraudReport.victim.changeConfirm`),onCancel:()=>{_(!1),b(!1),E(z({currentAccountMembership:e,victimAccountMembershipId:c.victimAccountMembershipId}))},onConfirm:()=>{_(!1),A.tapSome(e=>u({victimAccountMembershipId:e}))}})]})},Q.__docgenInfo={description:``,methods:[],displayName:`VictimStep`,props:{values:{required:!0,tsType:{name:`Pick`,elements:[{name:`signature`,type:`object`,raw:`{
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
| "None"`,elements:[{name:`literal`,value:`"SwanPasscode"`},{name:`literal`,value:`"PartnerPassword"`},{name:`literal`,value:`"VerificationCode"`},{name:`literal`,value:`"PersonalInformation"`},{name:`literal`,value:`"CardDetails"`},{name:`literal`,value:`"BankDetails"`},{name:`literal`,value:`"Other"`},{name:`literal`,value:`"None"`}]}],raw:`SharedInformationWithFraudster[]`,required:!1}},{key:`sharedInformationAnswer`,value:{name:`union`,raw:`"Yes" | "No"`,elements:[{name:`literal`,value:`"Yes"`},{name:`literal`,value:`"No"`}],required:!1}},{key:`hasFiledPoliceComplaint`,value:{name:`boolean`,required:!1}},{key:`isLostOrStolen`,value:{name:`boolean`,required:!1}},{key:`lostOrStolenNoticedAt`,value:{name:`string`,required:!1}},{key:`hasContactedMerchant`,value:{name:`boolean`,required:!1}},{key:`hasContactedBankOrBeneficiary`,value:{name:`boolean`,required:!1}},{key:`externalReference`,value:{name:`string`,required:!1}}]}},{name:`K`}],raw:`Pick<FraudReportFormValues, K>`},name:`values`}],return:{name:`void`}}},description:``},transactions:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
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
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}],required:!0}},{key:`executionDate`,value:{name:`string`,required:!0}},{key:`counterparty`,value:{name:`string`,required:!0}},{key:`amount`,value:{name:`signature`,type:`object`,raw:`{ value: string; currency: string }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`currency`,value:{name:`string`,required:!0}}]},required:!0}}]}}],raw:`FraudReportTransaction[]`},description:``},currentAccountMembership:{required:!0,tsType:{name:`Option`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  name: string;
  email?: string;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`email`,value:{name:`string`,required:!1}}]}}],raw:`Option<FraudReportAccountMembership>`},description:``},canReportForOthers:{required:!0,tsType:{name:`boolean`},description:``},accountMemberships:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  name: string;
  email?: string;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`email`,value:{name:`string`,required:!1}}]}}],raw:`FraudReportAccountMembership[]`},description:``},accountMembershipsLoadFailed:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},onRetryAccountMemberships:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``}}}})))()}export{U as i,$ as n,H as r,Q as t};
//# sourceMappingURL=VictimStep-c5DhNqXF.js.map