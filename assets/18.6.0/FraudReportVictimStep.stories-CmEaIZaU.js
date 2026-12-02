import{c as e,i as t}from"./preload-helper-CCSz8wUY.js";import{o as n}from"./iframe-BLSk8jlT.js";import{Bt as r,C as i,Et as a,Ft as ee,J as o,L as s,U as c,W as l,c as te,dt as ne,g as u,h as d,ht as f,i as p,m,o as h,ot as re,p as g,r as _,s as v,u as ie,vt as ae}from"./ScrollView-CNi6ccXs.js";import{r as oe,t as se}from"./LakeButton-59aTku3P.js";import{n as ce,t as le}from"./function-ykjNB_1w.js";import{a as ue,r as de,s as y}from"./i18n-MNZOV1qc.js";import{n as fe,t as pe}from"./LakeSelect-Ce_yorqN.js";import{n as me,t as he}from"./LakeLabel-CWkbZ667.js";import{n as ge,t as _e}from"./RadioGroup-Znu72qXl.js";import{i as ve,t as ye}from"./Tile-DAiOD-Kv.js";import{n as b,r as be,t as xe}from"./_StoriesComponents-El5wkjmN.js";import{n as Se,t as Ce}from"./LakeModal-CFokAZkp.js";import{i as we,n as Te,r as Ee,t as De}from"./FraudReportLayout-B8peHCxr.js";import{n as Oe,r as ke}from"./fakeApi-DgJjh7SO.js";var Ae,je,x,Me,Ne,Pe=t((()=>{i(),l(),Ae=({currentAccountMembership:e,accountMemberships:t})=>t.filter(({id:t})=>e.match({Some:e=>t!==e.id,None:()=>!0})),je=({currentAccountMembership:e,victimAccountMembershipId:t})=>{let n=s.fromUndefined(t);return{answer:e.flatMap(e=>n.map(t=>t===e.id?`Myself`:`SomeoneElse`)),selectedId:n}},x=({currentAccountMembership:e,accountMemberships:t,choice:n})=>n.selectedId.filter(n=>Ae({currentAccountMembership:e,accountMemberships:t}).some(e=>e.id===n)),Me=({currentAccountMembership:e,accountMemberships:t,choice:n})=>{let r=x({currentAccountMembership:e,accountMemberships:t,choice:n});return e.match({None:()=>r,Some:e=>n.answer.flatMap(t=>c(t).with(`Myself`,()=>s.Some(e.id)).with(`SomeoneElse`,()=>r).exhaustive())})},Ne=({transactions:e,previousVictimAccountMembershipId:t,victimAccountMembershipId:n})=>{let r=n!=null&&t!==n;return{changed:r,removed:r?e.filter(({rail:e})=>e===`Card`):[],kept:r?e.filter(({rail:e})=>e!==`Card`):e}}})),S,C,w,Fe=t((()=>{u(),oe(),v(),p(),a(),ue(),Se(),S=o(),C=r.create({confirmButton:{flex:1}}),w=({visible:e,title:t,message:n,confirmText:r,cancelText:i,color:a=`partner`,icon:ee,loading:o,onConfirm:s,onCancel:c})=>(0,S.jsxs)(Ce,{visible:e,title:t,icon:ee,color:a,children:[n!=null&&(0,S.jsx)(h,{children:n}),(0,S.jsx)(_,{height:48}),(0,S.jsxs)(d,{direction:`row`,children:[(0,S.jsx)(se,{style:C.confirmButton,mode:`secondary`,onPress:c,children:i??y(`common.cancel`)}),(0,S.jsx)(_,{width:24}),(0,S.jsx)(se,{style:C.confirmButton,color:a,onPress:s,loading:o,children:r})]})]}),w.__docgenInfo={description:``,methods:[],displayName:`ConfirmModal`,props:{visible:{required:!0,tsType:{name:`boolean`},description:``},title:{required:!0,tsType:{name:`string`},description:``},message:{required:!1,tsType:{name:`string`},description:``},confirmText:{required:!0,tsType:{name:`string`},description:``},cancelText:{required:!1,tsType:{name:`string`},description:``},color:{required:!1,tsType:{name:`union`,raw:`keyof typeof colors`,elements:[{name:`literal`,value:`gray`},{name:`literal`,value:`live`},{name:`literal`,value:`sandbox`},{name:`literal`,value:`positive`},{name:`literal`,value:`warning`},{name:`literal`,value:`negative`},{name:`literal`,value:`current`},{name:`literal`,value:`partner`},{name:`literal`,value:`swan`},{name:`literal`,value:`shakespear`},{name:`literal`,value:`darkPink`},{name:`literal`,value:`sunglow`},{name:`literal`,value:`mediumSladeBlue`}]},description:``,defaultValue:{value:`"partner"`,computed:!1}},icon:{required:!0,tsType:{name:`unknown`},description:``},loading:{required:!1,tsType:{name:`boolean`},description:``},onConfirm:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onCancel:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``}}}})),T,E,D,O,Ie=t((()=>{i(),u(),me(),fe(),v(),ie(),ge(),p(),ve(),ae(),re(),T=e(n()),a(),Pe(),ue(),Fe(),Ee(),E=o(),D=r.create({column:{flexBasis:0,flexGrow:1}}),O=({currentAccountMembership:e,accountMemberships:t,transactions:n,values:r,onNext:i})=>{let a=we(),[o,c]=(0,T.useState)(!1),[l,u]=(0,T.useState)(()=>je({currentAccountMembership:e,victimAccountMembershipId:r.victimAccountMembershipId})),p=x({currentAccountMembership:e,accountMemberships:t,choice:l}),m=Me({currentAccountMembership:e,accountMemberships:t,choice:l}),re=[{name:y(`common.yes`),value:`Myself`},{name:y(`common.no`),value:`SomeoneElse`}],g=Ae({currentAccountMembership:e,accountMemberships:t}).map(({id:e,name:t,phoneNumber:n})=>({name:t,value:e,phoneNumber:n,searchTerms:ne(n)?void 0:[n,n.replace(/\s/g,``)]})),v=(0,E.jsx)(he,{label:y(`fraudReport.victim.memberLabel`),help:a||e.isNone()?void 0:(0,E.jsx)(te,{text:y(`fraudReport.victim.memberHelp`),focusable:!0}),render:e=>(0,E.jsx)(pe,{id:e,items:g,hasSearch:!0,searchPlaceholder:y(`fraudReport.victim.searchMember`),renderItem:(e,t)=>(0,E.jsxs)(d,{direction:`column`,children:[(0,E.jsx)(h,{color:t?f.gray[800]:f.gray[900],numberOfLines:1,children:e.name}),ne(e.phoneNumber)?null:(0,E.jsx)(h,{variant:`smallRegular`,color:f.gray[600],children:e.phoneNumber})]}),value:p.toUndefined(),onValueChange:e=>u(t=>({...t,selectedId:s.Some(e)}))})});return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(ye,{title:y(`fraudReport.victim.title`),description:y(`fraudReport.victim.description`),children:e.match({None:()=>v,Some:e=>(0,E.jsxs)(d,{direction:a?`column`:`row`,children:[(0,E.jsxs)(ee,{style:!a&&D.column,children:[(0,E.jsx)(he,{type:`radioGroup`,label:y(`fraudReport.victim.forYourself`),render:()=>(0,E.jsx)(_e,{direction:a?`column`:`row`,hideErrors:!0,items:re,value:l.answer.toUndefined(),onValueChange:e=>u(t=>({...t,answer:s.Some(e)}))})}),l.answer.toUndefined()===`Myself`?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(_,{height:40}),(0,E.jsx)(h,{variant:`medium`,color:f.gray[700],children:de(`fraudReport.victim.reportingFor`,{name:e.name,highlight:e=>(0,E.jsx)(h,{variant:`medium`,color:f.current[500],children:e})})})]}):null]}),l.answer.toUndefined()===`SomeoneElse`?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(_,{width:24,height:24}),(0,E.jsx)(ee,{style:!a&&D.column,children:v})]}):null]})})}),(0,E.jsx)(De,{nextDisabled:m.isNone(),onNext:()=>m.tapSome(e=>{let{removed:t}=Ne({transactions:n,previousVictimAccountMembershipId:r.victimAccountMembershipId,victimAccountMembershipId:e});t.length>0?c(!0):i({victimAccountMembershipId:e})})}),(0,E.jsx)(w,{visible:o,icon:`warning-regular`,color:`warning`,title:y(`fraudReport.victim.changeTitle`),message:n.some(({rail:e})=>e===`Transfer`)?y(`fraudReport.victim.changeMessage`):y(`fraudReport.victim.changeMessageCardsOnly`),confirmText:y(`fraudReport.victim.changeConfirm`),onCancel:()=>{c(!1),u(je({currentAccountMembership:e,victimAccountMembershipId:r.victimAccountMembershipId}))},onConfirm:()=>{c(!1),m.tapSome(e=>i({victimAccountMembershipId:e}))}})]})},O.__docgenInfo={description:``,methods:[],displayName:`VictimStep`,props:{values:{required:!0,tsType:{name:`Pick`,elements:[{name:`signature`,type:`object`,raw:`{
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
| "None"`,elements:[{name:`literal`,value:`"SwanPasscode"`},{name:`literal`,value:`"PartnerPassword"`},{name:`literal`,value:`"VerificationCode"`},{name:`literal`,value:`"PersonalInformation"`},{name:`literal`,value:`"CardDetails"`},{name:`literal`,value:`"BankDetails"`},{name:`literal`,value:`"Other"`},{name:`literal`,value:`"None"`}]}],raw:`SharedInformationWithFraudster[]`,required:!1}},{key:`hasFiledPoliceComplaint`,value:{name:`boolean`,required:!1}},{key:`isLostOrStolen`,value:{name:`boolean`,required:!1}},{key:`lostOrStolenNoticedAt`,value:{name:`string`,required:!1}},{key:`hasContactedMerchant`,value:{name:`boolean`,required:!1}},{key:`hasContactedBankOrBeneficiary`,value:{name:`boolean`,required:!1}},{key:`externalReference`,value:{name:`string`,required:!1}}]}},{name:`K`}],raw:`Pick<FraudReportFormValues, K>`},name:`values`}],return:{name:`void`}}},description:``},transactions:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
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
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}],required:!0}},{key:`executionDate`,value:{name:`string`,required:!0}},{key:`counterparty`,value:{name:`string`,required:!0}},{key:`amount`,value:{name:`signature`,type:`object`,raw:`{ value: string; currency: string }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`currency`,value:{name:`string`,required:!0}}]},required:!0}}]}}],raw:`FraudReportTransaction[]`},description:``},currentAccountMembership:{required:!0,tsType:{name:`Option`,elements:[{name:`signature`,type:`object`,raw:`{ id: string; name: string; phoneNumber?: string }`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`phoneNumber`,value:{name:`string`,required:!1}}]}}],raw:`Option<FraudReportAccountMembership>`},description:``},accountMemberships:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ id: string; name: string; phoneNumber?: string }`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`phoneNumber`,value:{name:`string`,required:!1}}]}}],raw:`FraudReportAccountMembership[]`},description:``}}}})),Le,k,A,j,M,N,Re,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,ze;t((()=>{i(),v(),p(),m(),le(),Le=e(n()),a(),Ee(),Ie(),ke(),be(),k=o(),{expect:A,fn:j,waitFor:M,within:N}=__STORYBOOK_MODULE_TEST__,Re={title:`Fraud report/FraudReportVictimStep`,component:O},P=r.create({mobile:{maxWidth:390}}),F={id:`member-1`,name:`Julia Fox`,phoneNumber:`+33 6 12 34 56 78`},I=[F,{id:`member-2`,name:`Nicolas Saison`,phoneNumber:`+33 6 98 76 54 32`},{id:`member-3`,name:`Ada Lovelace`}],L=s.Some(F),R=s.None(),z=({currentAccountMembership:e,victimAccountMembershipId:t,onNext:n=ce})=>(0,k.jsx)(Te,{activeStep:`Victim`,detailsSteps:[],children:(0,k.jsx)(O,{currentAccountMembership:e,accountMemberships:I,transactions:[],values:{victimAccountMembershipId:t},onNext:n})}),B=({title:e,currentAccountMembership:t})=>{let[n,r]=(0,Le.useState)();return(0,k.jsxs)(b,{title:e,children:[(0,k.jsx)(z,{currentAccountMembership:t,onNext:e=>r(JSON.stringify(e))}),(0,k.jsx)(_,{height:16}),(0,k.jsxs)(h,{children:[`onNext: `,n??`not called`]})]})},V=()=>(0,k.jsx)(g,{variant:`live`,children:(0,k.jsxs)(xe,{title:`Victim step`,description:[`Who the fraud was committed against`],children:[(0,k.jsx)(B,{title:`Member`,currentAccountMembership:L}),(0,k.jsx)(B,{title:`Operator`,currentAccountMembership:R})]})}),H=()=>(0,k.jsx)(g,{variant:`live`,children:(0,k.jsxs)(xe,{title:`Victim step`,description:[`Victim step states`],children:[(0,k.jsx)(b,{title:`Member, no answer yet`,children:(0,k.jsx)(z,{currentAccountMembership:L})}),(0,k.jsx)(b,{title:`Member, reporting for themselves`,children:(0,k.jsx)(z,{currentAccountMembership:L,victimAccountMembershipId:`member-1`})}),(0,k.jsx)(b,{title:`Member, reporting for another member`,children:(0,k.jsx)(z,{currentAccountMembership:L,victimAccountMembershipId:`member-2`})}),(0,k.jsx)(b,{title:`Member, previous victim no longer listed`,children:(0,k.jsx)(z,{currentAccountMembership:L,victimAccountMembershipId:`member-9`})}),(0,k.jsx)(b,{title:`Operator, no member picked`,children:(0,k.jsx)(z,{currentAccountMembership:R})}),(0,k.jsx)(b,{title:`Operator, a member picked`,children:(0,k.jsx)(z,{currentAccountMembership:R,victimAccountMembershipId:`member-3`})}),(0,k.jsx)(b,{title:`Member, reporting for themselves, mobile`,style:P.mobile,children:(0,k.jsx)(z,{currentAccountMembership:L,victimAccountMembershipId:`member-1`})}),(0,k.jsx)(b,{title:`Member, reporting for another member, mobile`,style:P.mobile,children:(0,k.jsx)(z,{currentAccountMembership:L,victimAccountMembershipId:`member-2`})}),(0,k.jsx)(b,{title:`Operator, a member picked, mobile`,style:P.mobile,children:(0,k.jsx)(z,{currentAccountMembership:R,victimAccountMembershipId:`member-3`})})]})}),U=Oe(`card-1`,`CardOutDebit`),W=Oe(`transfer-1`,`SepaCreditTransferOut`),G=e=>(0,k.jsx)(g,{variant:`live`,children:(0,k.jsx)(Te,{activeStep:`Victim`,detailsSteps:[],children:(0,k.jsx)(O,{...e})})}),K={currentAccountMembership:L,accountMemberships:I,values:{victimAccountMembershipId:`member-1`}},q=async({canvas:e,userEvent:t})=>{await t.click(e.getByText(`No`)),await t.click(await e.findByRole(`button`,{name:/For whom are you reporting for\?/})),await t.click(N(document.body).getByRole(`option`,{name:/Nicolas Saison/}))},J={args:{...K,transactions:[U,W],onNext:j()},parameters:{a11y:{test:`off`}},render:G,play:async({args:e,canvas:t,userEvent:n})=>{await q({canvas:t,userEvent:n}),await n.click(t.getByRole(`button`,{name:`Continue`}));let r=N(document.body);await A(await r.findByText(`Change the victim?`)).toBeVisible(),await A(r.getByText(`The card transactions you selected belong to the previous victim and will be removed from this report. Transfers stay selected.`)).toBeVisible(),await A(e.onNext).not.toHaveBeenCalled(),await n.click(r.getByRole(`button`,{name:`Change victim`})),await A(e.onNext).toHaveBeenCalledWith({victimAccountMembershipId:`member-2`})}},Y={args:{...K,transactions:[U],onNext:j()},parameters:{a11y:{test:`off`}},render:G,play:async({canvas:e,userEvent:t})=>{await q({canvas:e,userEvent:t}),await t.click(e.getByRole(`button`,{name:`Continue`}));let n=N(document.body);await A(await n.findByText(`The card transactions you selected belong to the previous victim and will be removed from this report.`)).toBeVisible(),await A(n.queryByText(/Transfers stay selected/)).toBeNull()}},X={args:{...K,transactions:[U,W],onNext:j()},parameters:{a11y:{test:`off`}},render:G,play:async({args:e,canvas:t,userEvent:n})=>{await q({canvas:t,userEvent:n}),await n.click(t.getByRole(`button`,{name:`Continue`}));let r=N(document.body);await n.click(await r.findByRole(`button`,{name:`Cancel`})),await M(()=>A(r.queryByRole(`heading`,{name:`Change the victim?`})).toBeNull()),await A(await t.findByText(`Julia Fox`)).toBeVisible(),await A(e.onNext).not.toHaveBeenCalled()}},Z={args:{...K,transactions:[W],onNext:j()},parameters:{a11y:{test:`off`}},render:G,play:async({args:e,canvas:t,userEvent:n})=>{await q({canvas:t,userEvent:n}),await n.click(t.getByRole(`button`,{name:`Continue`})),await A(e.onNext).toHaveBeenCalledWith({victimAccountMembershipId:`member-2`}),await A(N(document.body).queryByText(`Change the victim?`)).toBeNull()}},Q={args:{...K,transactions:[U,W],onNext:j()},parameters:{a11y:{test:`off`}},render:G,play:async({args:e,canvas:t,userEvent:n})=>{await q({canvas:t,userEvent:n}),await n.click(t.getByText(`Yes`)),await n.click(t.getByRole(`button`,{name:`Continue`})),await A(e.onNext).toHaveBeenCalledWith({victimAccountMembershipId:`member-1`}),await A(N(document.body).queryByText(`Change the victim?`)).toBeNull()}},$={args:{currentAccountMembership:R,accountMemberships:I,transactions:[],values:{},onNext:j()},parameters:{a11y:{test:`off`}},render:G,play:async({canvas:e,userEvent:t})=>{await t.click(await e.findByRole(`button`,{name:/For whom are you reporting for\?/}));let n=N(document.body);await A(await n.findByText(`+33 6 98 76 54 32`)).toBeVisible(),await t.type(n.getByPlaceholderText(`Search for a member`),`Ada`),await M(()=>A(n.queryByRole(`option`,{name:/Nicolas Saison/})).toBeNull()),await A(n.getByRole(`option`,{name:`Ada Lovelace`})).toBeVisible(),await t.clear(n.getByPlaceholderText(`Search for a member`)),await t.type(n.getByPlaceholderText(`Search for a member`),`+33 6 98 76 54 32`),await A(await n.findByRole(`option`,{name:/Nicolas Saison/})).toBeVisible(),await t.clear(n.getByPlaceholderText(`Search for a member`)),await t.type(n.getByPlaceholderText(`Search for a member`),`+33698765432`),await A(await n.findByRole(`option`,{name:/Nicolas Saison/})).toBeVisible()}},V.__docgenInfo={description:``,methods:[],displayName:`Interactive`},H.__docgenInfo={description:``,methods:[],displayName:`States`},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`() => <WithCurrentColor variant="live">
    <StoryBlock title="Victim step" description={["Who the fraud was committed against"]}>
      <InteractivePart title="Member" currentAccountMembership={asMember} />
      <InteractivePart title="Operator" currentAccountMembership={asOperator} />
    </StoryBlock>
  </WithCurrentColor>`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`() => <WithCurrentColor variant="live">
    <StoryBlock title="Victim step" description={["Victim step states"]}>
      <StoryPart title="Member, no answer yet">
        <Step currentAccountMembership={asMember} />
      </StoryPart>

      <StoryPart title="Member, reporting for themselves">
        <Step currentAccountMembership={asMember} victimAccountMembershipId="member-1" />
      </StoryPart>

      <StoryPart title="Member, reporting for another member">
        <Step currentAccountMembership={asMember} victimAccountMembershipId="member-2" />
      </StoryPart>

      <StoryPart title="Member, previous victim no longer listed">
        <Step currentAccountMembership={asMember} victimAccountMembershipId="member-9" />
      </StoryPart>

      <StoryPart title="Operator, no member picked">
        <Step currentAccountMembership={asOperator} />
      </StoryPart>

      <StoryPart title="Operator, a member picked">
        <Step currentAccountMembership={asOperator} victimAccountMembershipId="member-3" />
      </StoryPart>

      <StoryPart title="Member, reporting for themselves, mobile" style={styles.mobile}>
        <Step currentAccountMembership={asMember} victimAccountMembershipId="member-1" />
      </StoryPart>

      <StoryPart title="Member, reporting for another member, mobile" style={styles.mobile}>
        <Step currentAccountMembership={asMember} victimAccountMembershipId="member-2" />
      </StoryPart>

      <StoryPart title="Operator, a member picked, mobile" style={styles.mobile}>
        <Step currentAccountMembership={asOperator} victimAccountMembershipId="member-3" />
      </StoryPart>
    </StoryBlock>
  </WithCurrentColor>`,...H.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    ...reportedForJulia,
    transactions: [card, transfer],
    onNext: fn()
  },
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render,
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    await pickNicolas({
      canvas,
      userEvent
    });
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    const modal = within(document.body);
    await expect(await modal.findByText("Change the victim?")).toBeVisible();
    await expect(modal.getByText("The card transactions you selected belong to the previous victim and will be removed from this report. Transfers stay selected.")).toBeVisible();
    await expect(args.onNext).not.toHaveBeenCalled();
    await userEvent.click(modal.getByRole("button", {
      name: "Change victim"
    }));
    await expect(args.onNext).toHaveBeenCalledWith({
      victimAccountMembershipId: "member-2"
    });
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    ...reportedForJulia,
    transactions: [card],
    onNext: fn()
  },
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render,
  play: async ({
    canvas,
    userEvent
  }) => {
    await pickNicolas({
      canvas,
      userEvent
    });
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    const modal = within(document.body);
    await expect(await modal.findByText("The card transactions you selected belong to the previous victim and will be removed from this report.")).toBeVisible();
    await expect(modal.queryByText(/Transfers stay selected/)).toBeNull();
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    ...reportedForJulia,
    transactions: [card, transfer],
    onNext: fn()
  },
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render,
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    await pickNicolas({
      canvas,
      userEvent
    });
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    const modal = within(document.body);
    await userEvent.click(await modal.findByRole("button", {
      name: "Cancel"
    }));
    await waitFor(() => expect(modal.queryByRole("heading", {
      name: "Change the victim?"
    })).toBeNull());
    await expect(await canvas.findByText("Julia Fox")).toBeVisible();
    await expect(args.onNext).not.toHaveBeenCalled();
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    ...reportedForJulia,
    transactions: [transfer],
    onNext: fn()
  },
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render,
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    await pickNicolas({
      canvas,
      userEvent
    });
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await expect(args.onNext).toHaveBeenCalledWith({
      victimAccountMembershipId: "member-2"
    });
    await expect(within(document.body).queryByText("Change the victim?")).toBeNull();
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    ...reportedForJulia,
    transactions: [card, transfer],
    onNext: fn()
  },
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render,
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    await pickNicolas({
      canvas,
      userEvent
    });
    await userEvent.click(canvas.getByText("Yes"));
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await expect(args.onNext).toHaveBeenCalledWith({
      victimAccountMembershipId: "member-1"
    });
    await expect(within(document.body).queryByText("Change the victim?")).toBeNull();
  }
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: {
    currentAccountMembership: asOperator,
    accountMemberships,
    transactions: [],
    values: {},
    onNext: fn()
  },
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render,
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(await canvas.findByRole("button", {
      name: /For whom are you reporting for\\?/
    }));
    const list = within(document.body);
    await expect(await list.findByText("+33 6 98 76 54 32")).toBeVisible();
    await userEvent.type(list.getByPlaceholderText("Search for a member"), "Ada");
    await waitFor(() => expect(list.queryByRole("option", {
      name: /Nicolas Saison/
    })).toBeNull());
    await expect(list.getByRole("option", {
      name: "Ada Lovelace"
    })).toBeVisible();
    await userEvent.clear(list.getByPlaceholderText("Search for a member"));
    await userEvent.type(list.getByPlaceholderText("Search for a member"), "+33 6 98 76 54 32");
    await expect(await list.findByRole("option", {
      name: /Nicolas Saison/
    })).toBeVisible();
    await userEvent.clear(list.getByPlaceholderText("Search for a member"));
    await userEvent.type(list.getByPlaceholderText("Search for a member"), "+33698765432");
    await expect(await list.findByRole("option", {
      name: /Nicolas Saison/
    })).toBeVisible();
  }
}`,...$.parameters?.docs?.source}}},ze=[`Interactive`,`States`,`ChangeVictim`,`ChangeVictimCardsOnly`,`CancelVictimChange`,`ChangeVictimWithoutCards`,`KeepVictim`,`SearchMembers`]}))();export{X as CancelVictimChange,J as ChangeVictim,Y as ChangeVictimCardsOnly,Z as ChangeVictimWithoutCards,V as Interactive,Q as KeepVictim,$ as SearchMembers,H as States,ze as __namedExportsOrder,Re as default};
//# sourceMappingURL=FraudReportVictimStep.stories-CmEaIZaU.js.map