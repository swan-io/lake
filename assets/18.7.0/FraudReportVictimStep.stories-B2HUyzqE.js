import{c as e,i as t}from"./preload-helper-CCSz8wUY.js";import{o as n}from"./iframe-OIOt1f-3.js";import{Bt as r,C as i,Et as a,Ft as ee,J as o,L as s,U as te,W as c,c as ne,dt as re,g as l,h as ie,ht as u,i as d,m as ae,o as f,ot as oe,p,r as m,s as h,u as se,vt as ce}from"./ScrollView-D_eUZDUF.js";import{r as le,t as ue}from"./LakeButton-3LKHGKrH.js";import{n as de,t as fe}from"./function-ppNUHeEM.js";import{a as pe,r as me,s as g}from"./i18n-LekYwdKD.js";import{n as he,t as ge}from"./LakeSelect-BkxpsGnq.js";import{n as _e,t as ve}from"./LakeLabel-Bk8yzrNf.js";import{n as ye,t as be}from"./RadioGroup-Cdd0O3O8.js";import{i as xe,t as Se}from"./Tile-D13n7NH2.js";import{n as _,r as Ce,t as we}from"./_StoriesComponents-B95OZBR4.js";import{n as Te,t as Ee}from"./LakeModal-VOkQ1UGR.js";import{i as De,n as Oe,r as ke,t as Ae}from"./FraudReportLayout-Dc2LKJo1.js";import{n as je,r as Me}from"./fakeApi-Bp7ZPDmY.js";var Ne,Pe,Fe,Ie,Le,Re=t((()=>{i(),c(),Ne=({currentAccountMembership:e,accountMemberships:t})=>t.filter(({id:t})=>e.match({Some:e=>t!==e.id,None:()=>!0})),Pe=({currentAccountMembership:e,victimAccountMembershipId:t})=>{let n=s.fromUndefined(t);return{answer:e.flatMap(e=>n.map(t=>t===e.id?`Myself`:`SomeoneElse`)),selectedId:n}},Fe=({currentAccountMembership:e,accountMemberships:t,choice:n})=>n.selectedId.filter(n=>Ne({currentAccountMembership:e,accountMemberships:t}).some(e=>e.id===n)),Ie=({currentAccountMembership:e,accountMemberships:t,canReportForOthers:n,choice:r})=>{let i=Fe({currentAccountMembership:e,accountMemberships:t,choice:r});return e.match({None:()=>i,Some:e=>n?r.answer.flatMap(t=>te(t).with(`Myself`,()=>s.Some(e.id)).with(`SomeoneElse`,()=>i).exhaustive()):s.Some(e.id)})},Le=({transactions:e,previousVictimAccountMembershipId:t,victimAccountMembershipId:n})=>{let r=n!=null&&t!==n;return{changed:r,removed:r?e.filter(({rail:e})=>e===`Card`):[],kept:r?e.filter(({rail:e})=>e!==`Card`):e}}})),v,ze,Be,Ve=t((()=>{l(),le(),h(),d(),a(),pe(),Te(),v=o(),ze=r.create({confirmButton:{flex:1}}),Be=({visible:e,title:t,message:n,confirmText:r,cancelText:i,color:a=`partner`,icon:ee,loading:o,onConfirm:s,onCancel:te})=>(0,v.jsxs)(Ee,{visible:e,title:t,icon:ee,color:a,children:[n!=null&&(0,v.jsx)(f,{children:n}),(0,v.jsx)(m,{height:48}),(0,v.jsxs)(ie,{direction:`row`,children:[(0,v.jsx)(ue,{style:ze.confirmButton,mode:`secondary`,onPress:te,children:i??g(`common.cancel`)}),(0,v.jsx)(m,{width:24}),(0,v.jsx)(ue,{style:ze.confirmButton,color:a,onPress:s,loading:o,children:r})]})]}),Be.__docgenInfo={description:``,methods:[],displayName:`ConfirmModal`,props:{visible:{required:!0,tsType:{name:`boolean`},description:``},title:{required:!0,tsType:{name:`string`},description:``},message:{required:!1,tsType:{name:`string`},description:``},confirmText:{required:!0,tsType:{name:`string`},description:``},cancelText:{required:!1,tsType:{name:`string`},description:``},color:{required:!1,tsType:{name:`union`,raw:`keyof typeof colors`,elements:[{name:`literal`,value:`gray`},{name:`literal`,value:`live`},{name:`literal`,value:`sandbox`},{name:`literal`,value:`positive`},{name:`literal`,value:`warning`},{name:`literal`,value:`negative`},{name:`literal`,value:`current`},{name:`literal`,value:`partner`},{name:`literal`,value:`swan`},{name:`literal`,value:`shakespear`},{name:`literal`,value:`darkPink`},{name:`literal`,value:`sunglow`},{name:`literal`,value:`mediumSladeBlue`}]},description:``,defaultValue:{value:`"partner"`,computed:!1}},icon:{required:!0,tsType:{name:`unknown`},description:``},loading:{required:!1,tsType:{name:`boolean`},description:``},onConfirm:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onCancel:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``}}}})),y,b,He,x,Ue=t((()=>{i(),l(),_e(),he(),h(),se(),ye(),d(),xe(),ce(),oe(),y=e(n()),a(),Re(),pe(),Ve(),ke(),b=o(),He=r.create({column:{flexBasis:0,flexGrow:1}}),x=({currentAccountMembership:e,canReportForOthers:t,accountMemberships:n,transactions:r,values:i,onNext:a})=>{let o=De(),[te,c]=(0,y.useState)(!1),[l,d]=(0,y.useState)(!1),ae=(0,y.useRef)(null),oe=(0,y.useRef)(null),[p,h]=(0,y.useState)(()=>Pe({currentAccountMembership:e,victimAccountMembershipId:i.victimAccountMembershipId})),se=Fe({currentAccountMembership:e,accountMemberships:n,choice:p}),ce=Ie({currentAccountMembership:e,accountMemberships:n,canReportForOthers:t,choice:p}),le=e.isSome()&&!t,ue=l&&p.answer.isNone()?g(`fraudReport.victim.forYourselfRequired`):void 0,de=l&&se.isNone()?g(`fraudReport.victim.memberRequired`):void 0,fe=[{name:g(`common.yes`),value:`Myself`},{name:g(`common.no`),value:`SomeoneElse`}],pe=Ne({currentAccountMembership:e,accountMemberships:n}).map(({id:e,name:t,phoneNumber:n})=>({name:t,value:e,phoneNumber:n,searchTerms:re(n)?void 0:[n,n.replace(/\s/g,``)]})),he=(0,b.jsx)(ve,{label:g(`fraudReport.victim.memberLabel`),help:o||e.isNone()?void 0:(0,b.jsx)(ne,{text:g(`fraudReport.victim.memberHelp`),focusable:!0}),render:e=>(0,b.jsx)(ge,{ref:oe,id:e,items:pe,hasSearch:!0,searchPlaceholder:g(`fraudReport.victim.searchMember`),renderItem:(e,t)=>(0,b.jsxs)(ie,{direction:`column`,children:[(0,b.jsx)(f,{color:t?u.gray[800]:u.gray[900],numberOfLines:1,children:e.name}),re(e.phoneNumber)?null:(0,b.jsx)(f,{variant:`smallRegular`,color:u.gray[600],children:e.phoneNumber})]}),value:se.toUndefined(),error:de,onValueChange:e=>h(t=>({...t,selectedId:s.Some(e)}))})});return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(Se,{title:g(le?`fraudReport.victim.confirmTitle`:`fraudReport.victim.title`),description:g(`fraudReport.victim.description`),children:e.match({None:()=>he,Some:e=>le?(0,b.jsx)(ve,{type:`view`,label:g(`fraudReport.victim.yourselfLabel`),help:o?void 0:(0,b.jsx)(ne,{text:g(`fraudReport.victim.yourselfHelp`),focusable:!0}),render:()=>(0,b.jsx)(f,{color:u.gray[900],children:e.name})}):(0,b.jsxs)(ie,{direction:o?`column`:`row`,children:[(0,b.jsxs)(ee,{style:!o&&He.column,children:[(0,b.jsx)(ve,{type:`radioGroup`,label:g(`fraudReport.victim.forYourself`),render:()=>(0,b.jsx)(be,{ref:ae,direction:o?`column`:`row`,items:fe,error:ue,value:p.answer.toUndefined(),onValueChange:e=>{d(!1),h(t=>({...t,answer:s.Some(e)}))}})}),p.answer.toUndefined()===`Myself`?(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(m,{height:16}),(0,b.jsx)(f,{variant:`medium`,color:u.gray[700],children:me(`fraudReport.victim.reportingFor`,{name:e.name,highlight:e=>(0,b.jsx)(f,{variant:`medium`,color:u.current[500],children:e})})})]}):null]}),p.answer.toUndefined()===`SomeoneElse`?(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(m,{width:24}),(0,b.jsx)(ee,{style:!o&&He.column,children:he})]}):null]})})}),(0,b.jsx)(Ae,{onNext:()=>{d(!0),ce.match({None:()=>(oe.current??ae.current)?.focus(),Some:e=>{let{removed:t}=Le({transactions:r,previousVictimAccountMembershipId:i.victimAccountMembershipId,victimAccountMembershipId:e});t.length>0?c(!0):a({victimAccountMembershipId:e})}})}}),(0,b.jsx)(Be,{visible:te,icon:`warning-regular`,color:`warning`,title:g(`fraudReport.victim.changeTitle`),message:r.some(({rail:e})=>e===`Transfer`)?g(`fraudReport.victim.changeMessage`):g(`fraudReport.victim.changeMessageCardsOnly`),confirmText:g(`fraudReport.victim.changeConfirm`),onCancel:()=>{c(!1),d(!1),h(Pe({currentAccountMembership:e,victimAccountMembershipId:i.victimAccountMembershipId}))},onConfirm:()=>{c(!1),ce.tapSome(e=>a({victimAccountMembershipId:e}))}})]})},x.__docgenInfo={description:``,methods:[],displayName:`VictimStep`,props:{values:{required:!0,tsType:{name:`Pick`,elements:[{name:`signature`,type:`object`,raw:`{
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
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}],required:!0}},{key:`executionDate`,value:{name:`string`,required:!0}},{key:`counterparty`,value:{name:`string`,required:!0}},{key:`amount`,value:{name:`signature`,type:`object`,raw:`{ value: string; currency: string }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`currency`,value:{name:`string`,required:!0}}]},required:!0}}]}}],raw:`FraudReportTransaction[]`},description:``},currentAccountMembership:{required:!0,tsType:{name:`Option`,elements:[{name:`signature`,type:`object`,raw:`{ id: string; name: string; phoneNumber?: string }`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`phoneNumber`,value:{name:`string`,required:!1}}]}}],raw:`Option<FraudReportAccountMembership>`},description:``},canReportForOthers:{required:!0,tsType:{name:`boolean`},description:``},accountMemberships:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ id: string; name: string; phoneNumber?: string }`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`phoneNumber`,value:{name:`string`,required:!1}}]}}],raw:`FraudReportAccountMembership[]`},description:``}}}})),We,S,C,w,T,E,Ge,D,Ke,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,qe,K,q,J,Y,X,Z,Q,$,Je;t((()=>{i(),h(),d(),ae(),fe(),We=e(n()),a(),ke(),Ue(),Me(),Ce(),S=o(),{expect:C,fn:w,waitFor:T,within:E}=__STORYBOOK_MODULE_TEST__,Ge={title:`Fraud report/FraudReportVictimStep`,component:x,args:{canReportForOthers:!0}},D=r.create({mobile:{maxWidth:390}}),Ke={id:`member-1`,name:`Julia Fox`,phoneNumber:`+33 6 12 34 56 78`},O=[Ke,{id:`member-2`,name:`Nicolas Saison`,phoneNumber:`+33 6 98 76 54 32`},{id:`member-3`,name:`Ada Lovelace`}],k=s.Some(Ke),A=s.None(),j=({currentAccountMembership:e,canReportForOthers:t=!0,victimAccountMembershipId:n,onNext:r=de})=>(0,S.jsx)(Oe,{activeStep:`Victim`,detailsSteps:[],children:(0,S.jsx)(x,{currentAccountMembership:e,canReportForOthers:t,accountMemberships:O,transactions:[],values:{victimAccountMembershipId:n},onNext:r})}),M=({title:e,currentAccountMembership:t,canReportForOthers:n})=>{let[r,i]=(0,We.useState)();return(0,S.jsxs)(_,{title:e,children:[(0,S.jsx)(j,{currentAccountMembership:t,canReportForOthers:n,onNext:e=>i(JSON.stringify(e))}),(0,S.jsx)(m,{height:16}),(0,S.jsxs)(f,{children:[`onNext: `,r??`not called`]})]})},N=()=>(0,S.jsx)(p,{variant:`live`,children:(0,S.jsxs)(we,{title:`Victim step`,description:[`Who the fraud was committed against`],children:[(0,S.jsx)(M,{title:`Member`,currentAccountMembership:k}),(0,S.jsx)(M,{title:`Member who can only report for themselves`,currentAccountMembership:k,canReportForOthers:!1}),(0,S.jsx)(M,{title:`Operator`,currentAccountMembership:A})]})}),P=()=>(0,S.jsx)(p,{variant:`live`,children:(0,S.jsxs)(we,{title:`Victim step`,description:[`Victim step states`],children:[(0,S.jsx)(_,{title:`Member, no answer yet`,children:(0,S.jsx)(j,{currentAccountMembership:k})}),(0,S.jsx)(_,{title:`Member, reporting for themselves`,children:(0,S.jsx)(j,{currentAccountMembership:k,victimAccountMembershipId:`member-1`})}),(0,S.jsx)(_,{title:`Member, reporting for another member`,children:(0,S.jsx)(j,{currentAccountMembership:k,victimAccountMembershipId:`member-2`})}),(0,S.jsx)(_,{title:`Member, previous victim no longer listed`,children:(0,S.jsx)(j,{currentAccountMembership:k,victimAccountMembershipId:`member-9`})}),(0,S.jsx)(_,{title:`Member who can only report for themselves`,children:(0,S.jsx)(j,{currentAccountMembership:k,canReportForOthers:!1})}),(0,S.jsx)(_,{title:`Operator, no member picked`,children:(0,S.jsx)(j,{currentAccountMembership:A})}),(0,S.jsx)(_,{title:`Operator, a member picked`,children:(0,S.jsx)(j,{currentAccountMembership:A,victimAccountMembershipId:`member-3`})}),(0,S.jsx)(_,{title:`Member, reporting for themselves, mobile`,style:D.mobile,children:(0,S.jsx)(j,{currentAccountMembership:k,victimAccountMembershipId:`member-1`})}),(0,S.jsx)(_,{title:`Member, reporting for another member, mobile`,style:D.mobile,children:(0,S.jsx)(j,{currentAccountMembership:k,victimAccountMembershipId:`member-2`})}),(0,S.jsx)(_,{title:`Member who can only report for themselves, mobile`,style:D.mobile,children:(0,S.jsx)(j,{currentAccountMembership:k,canReportForOthers:!1})}),(0,S.jsx)(_,{title:`Operator, a member picked, mobile`,style:D.mobile,children:(0,S.jsx)(j,{currentAccountMembership:A,victimAccountMembershipId:`member-3`})})]})}),F=je(`card-1`,`CardOutDebit`),I=je(`transfer-1`,`SepaCreditTransferOut`),L=e=>(0,S.jsx)(p,{variant:`live`,children:(0,S.jsx)(Oe,{activeStep:`Victim`,detailsSteps:[],children:(0,S.jsx)(x,{...e})})}),R={currentAccountMembership:k,accountMemberships:O,values:{victimAccountMembershipId:`member-1`}},z=async({canvas:e,userEvent:t})=>{await t.click(e.getByText(`No`)),await t.click(await e.findByRole(`button`,{name:/Who are you reporting for\?/})),await t.click(E(document.body).getByRole(`option`,{name:/Nicolas Saison/}))},B={args:{...R,transactions:[F,I],onNext:w()},parameters:{a11y:{test:`off`}},render:L,play:async({args:e,canvas:t,userEvent:n})=>{await z({canvas:t,userEvent:n}),await n.click(t.getByRole(`button`,{name:`Continue`}));let r=E(document.body),i=await r.findByText(`Change the victim?`);await T(()=>C(i).toBeVisible()),await C(r.getByText(`The card transactions you selected belong to the previous victim and will be removed from this report. Transfers stay selected.`)).toBeVisible(),await C(e.onNext).not.toHaveBeenCalled(),await n.click(r.getByRole(`button`,{name:`Change victim`})),await C(e.onNext).toHaveBeenCalledWith({victimAccountMembershipId:`member-2`})}},V={args:{...R,transactions:[F],onNext:w()},parameters:{a11y:{test:`off`}},render:L,play:async({canvas:e,userEvent:t})=>{await z({canvas:e,userEvent:t}),await t.click(e.getByRole(`button`,{name:`Continue`}));let n=E(document.body),r=await n.findByText(`The card transactions you selected belong to the previous victim and will be removed from this report.`);await T(()=>C(r).toBeVisible()),await C(n.queryByText(/Transfers stay selected/)).toBeNull()}},H={args:{...R,transactions:[F,I],onNext:w()},parameters:{a11y:{test:`off`}},render:L,play:async({args:e,canvas:t,userEvent:n})=>{await z({canvas:t,userEvent:n}),await n.click(t.getByRole(`button`,{name:`Continue`}));let r=E(document.body);await n.click(await r.findByRole(`button`,{name:`Cancel`})),await T(()=>C(r.queryByRole(`heading`,{name:`Change the victim?`})).toBeNull()),await C(await t.findByText(`Julia Fox`)).toBeVisible(),await C(e.onNext).not.toHaveBeenCalled()}},U={args:{...R,transactions:[I],onNext:w()},parameters:{a11y:{test:`off`}},render:L,play:async({args:e,canvas:t,userEvent:n})=>{await z({canvas:t,userEvent:n}),await n.click(t.getByRole(`button`,{name:`Continue`})),await C(e.onNext).toHaveBeenCalledWith({victimAccountMembershipId:`member-2`}),await C(E(document.body).queryByText(`Change the victim?`)).toBeNull()}},W={args:{...R,transactions:[F,I],onNext:w()},parameters:{a11y:{test:`off`}},render:L,play:async({args:e,canvas:t,userEvent:n})=>{await C(t.getByRole(`heading`,{name:`Choose who this report is for`})).toBeVisible(),await C(t.getByText(`Are you reporting for yourself?`)).toBeVisible(),await z({canvas:t,userEvent:n}),await n.click(t.getByText(`Yes`)),await n.click(t.getByRole(`button`,{name:`Continue`})),await C(e.onNext).toHaveBeenCalledWith({victimAccountMembershipId:`member-1`}),await C(E(document.body).queryByText(`Change the victim?`)).toBeNull()}},G={args:{currentAccountMembership:A,accountMemberships:O,transactions:[],values:{},onNext:w()},parameters:{a11y:{test:`off`}},render:L,play:async({canvas:e,userEvent:t})=>{await t.click(await e.findByRole(`button`,{name:/Who are you reporting for\?/}));let n=E(document.body),r=await n.findByText(`+33 6 98 76 54 32`);await T(()=>C(r).toBeVisible()),await t.type(n.getByPlaceholderText(`Search for a member`),`Ada`),await T(()=>C(n.queryByRole(`option`,{name:/Nicolas Saison/})).toBeNull()),await C(n.getByRole(`option`,{name:`Ada Lovelace`})).toBeVisible(),await t.clear(n.getByPlaceholderText(`Search for a member`)),await t.type(n.getByPlaceholderText(`Search for a member`),`+33 6 98 76 54 32`),await C(await n.findByRole(`option`,{name:/Nicolas Saison/})).toBeVisible(),await t.clear(n.getByPlaceholderText(`Search for a member`)),await t.type(n.getByPlaceholderText(`Search for a member`),`+33698765432`),await C(await n.findByRole(`option`,{name:/Nicolas Saison/})).toBeVisible()}},qe={currentAccountMembership:k,canReportForOthers:!1,accountMemberships:O},K={args:{...qe,transactions:[],values:{},onNext:w()},parameters:{a11y:{test:`off`}},render:L,play:async({args:e,canvas:t,userEvent:n})=>{await C(t.getByRole(`heading`,{name:`Confirm who this report is for`})).toBeVisible(),await C(t.getByText(`You are reporting for`)).toBeVisible(),await C(t.getByText(`Julia Fox`)).toBeVisible(),await C(t.getByRole(`img`,{name:`You can only report for yourself.`})).toBeVisible(),await C(t.queryByText(`Are you reporting for yourself?`)).toBeNull(),await C(t.queryByRole(`button`,{name:/Who are you reporting for\?/})).toBeNull(),await n.click(t.getByRole(`button`,{name:`Continue`})),await C(e.onNext).toHaveBeenCalledWith({victimAccountMembershipId:`member-1`})}},q={args:{...qe,transactions:[F],values:{victimAccountMembershipId:`member-2`},onNext:w()},parameters:{a11y:{test:`off`}},render:L,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByRole(`button`,{name:`Continue`}));let r=E(document.body);await n.click(await r.findByRole(`button`,{name:`Cancel`})),await T(()=>C(r.queryByRole(`heading`,{name:`Change the victim?`})).toBeNull()),await C(t.getByText(`Julia Fox`)).toBeVisible(),await C(e.onNext).not.toHaveBeenCalled(),await n.click(t.getByRole(`button`,{name:`Continue`})),await n.click(await r.findByRole(`button`,{name:`Change victim`})),await C(e.onNext).toHaveBeenCalledWith({victimAccountMembershipId:`member-1`})}},J={args:{currentAccountMembership:A,canReportForOthers:!1,accountMemberships:O,transactions:[],values:{},onNext:w()},parameters:{a11y:{test:`off`}},render:L,play:async({args:e,canvas:t,userEvent:n})=>{await C(t.getByRole(`heading`,{name:`Choose who this report is for`})).toBeVisible(),await n.click(await t.findByRole(`button`,{name:/Who are you reporting for\?/})),await n.click(E(document.body).getByRole(`option`,{name:/Nicolas Saison/})),await n.click(t.getByRole(`button`,{name:`Continue`})),await C(e.onNext).toHaveBeenCalledWith({victimAccountMembershipId:`member-2`})}},Y={args:{currentAccountMembership:k,accountMemberships:O,transactions:[],values:{},onNext:w()},parameters:{a11y:{test:`off`}},render:L,play:async({args:e,canvas:t,userEvent:n})=>{let r=t.getByRole(`button`,{name:`Continue`});await C(r).toBeEnabled(),await n.click(r),await C(await t.findByText(`Select Yes or No.`)).toBeVisible(),await C(t.getByText(`Yes`).closest(`[tabindex="0"]`)).toHaveFocus(),await C(e.onNext).not.toHaveBeenCalled(),await n.click(t.getByText(`No`)),await C(t.queryByText(`Select Yes or No.`)).toBeNull(),await C(await t.findByRole(`button`,{name:/Who are you reporting for\?/})).toBeVisible(),await C(t.queryByText(`Select who you're reporting for.`)).toBeNull(),await n.click(t.getByText(`Yes`)),await n.click(r),await C(e.onNext).toHaveBeenCalledWith({victimAccountMembershipId:`member-1`})}},X={args:{currentAccountMembership:k,accountMemberships:O,transactions:[],values:{},onNext:w()},parameters:{a11y:{test:`off`}},render:L,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByText(`No`)),await n.click(t.getByRole(`button`,{name:`Continue`})),await C(await t.findByText(`Select who you're reporting for.`)).toBeVisible(),await C(t.queryByText(`Select Yes or No.`)).toBeNull(),await C(t.getByRole(`button`,{name:/Who are you reporting for\?/})).toHaveFocus(),await C(e.onNext).not.toHaveBeenCalled()}},Z={args:{currentAccountMembership:A,accountMemberships:O,transactions:[],values:{},onNext:w()},parameters:{a11y:{test:`off`}},render:L,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByRole(`button`,{name:`Continue`})),await C(await t.findByText(`Select who you're reporting for.`)).toBeVisible(),await C(t.getByRole(`button`,{name:/Who are you reporting for\?/})).toHaveFocus(),await C(e.onNext).not.toHaveBeenCalled(),await n.click(await t.findByRole(`button`,{name:/Who are you reporting for\?/})),await n.click(E(document.body).getByRole(`option`,{name:/Ada Lovelace/})),await C(t.queryByText(`Select who you're reporting for.`)).toBeNull(),await n.click(t.getByRole(`button`,{name:`Continue`})),await C(e.onNext).toHaveBeenCalledWith({victimAccountMembershipId:`member-3`})}},Q={args:{currentAccountMembership:k,accountMemberships:O,transactions:[],values:{victimAccountMembershipId:`member-9`},onNext:w()},parameters:{a11y:{test:`off`}},render:L,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByRole(`button`,{name:`Continue`})),await C(await t.findByText(`Select who you're reporting for.`)).toBeVisible(),await C(e.onNext).not.toHaveBeenCalled()}},$={args:{currentAccountMembership:A,accountMemberships:O,transactions:[F],values:{},onNext:w()},parameters:{a11y:{test:`off`}},render:L,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(await t.findByRole(`button`,{name:/Who are you reporting for\?/})),await n.click(E(document.body).getByRole(`option`,{name:/Nicolas Saison/})),await n.click(t.getByRole(`button`,{name:`Continue`}));let r=E(document.body);await n.click(await r.findByRole(`button`,{name:`Cancel`})),await T(()=>C(r.queryByRole(`heading`,{name:`Change the victim?`})).toBeNull()),await C(t.queryByText(`Select who you're reporting for.`)).toBeNull(),await C(e.onNext).not.toHaveBeenCalled()}},N.__docgenInfo={description:``,methods:[],displayName:`Interactive`},P.__docgenInfo={description:``,methods:[],displayName:`States`},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`() => <WithCurrentColor variant="live">
    <StoryBlock title="Victim step" description={["Who the fraud was committed against"]}>
      <InteractivePart title="Member" currentAccountMembership={asMember} />
      <InteractivePart title="Member who can only report for themselves" currentAccountMembership={asMember} canReportForOthers={false} />
      <InteractivePart title="Operator" currentAccountMembership={asOperator} />
    </StoryBlock>
  </WithCurrentColor>`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`() => <WithCurrentColor variant="live">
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

      <StoryPart title="Member who can only report for themselves">
        <Step currentAccountMembership={asMember} canReportForOthers={false} />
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

      <StoryPart title="Member who can only report for themselves, mobile" style={styles.mobile}>
        <Step currentAccountMembership={asMember} canReportForOthers={false} />
      </StoryPart>

      <StoryPart title="Operator, a member picked, mobile" style={styles.mobile}>
        <Step currentAccountMembership={asOperator} victimAccountMembershipId="member-3" />
      </StoryPart>
    </StoryBlock>
  </WithCurrentColor>`,...P.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
    const title = await modal.findByText("Change the victim?");
    await waitFor(() => expect(title).toBeVisible());
    await expect(modal.getByText("The card transactions you selected belong to the previous victim and will be removed from this report. Transfers stay selected.")).toBeVisible();
    await expect(args.onNext).not.toHaveBeenCalled();
    await userEvent.click(modal.getByRole("button", {
      name: "Change victim"
    }));
    await expect(args.onNext).toHaveBeenCalledWith({
      victimAccountMembershipId: "member-2"
    });
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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
    const message = await modal.findByText("The card transactions you selected belong to the previous victim and will be removed from this report.");
    await waitFor(() => expect(message).toBeVisible());
    await expect(modal.queryByText(/Transfers stay selected/)).toBeNull();
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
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
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
    await expect(canvas.getByRole("heading", {
      name: "Choose who this report is for"
    })).toBeVisible();
    await expect(canvas.getByText("Are you reporting for yourself?")).toBeVisible();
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
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
      name: /Who are you reporting for\\?/
    }));
    const list = within(document.body);
    const phoneNumber = await list.findByText("+33 6 98 76 54 32");
    await waitFor(() => expect(phoneNumber).toBeVisible());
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
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    ...reportingForThemselvesOnly,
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
    args,
    canvas,
    userEvent
  }) => {
    await expect(canvas.getByRole("heading", {
      name: "Confirm who this report is for"
    })).toBeVisible();
    await expect(canvas.getByText("You are reporting for")).toBeVisible();
    await expect(canvas.getByText("Julia Fox")).toBeVisible();
    await expect(canvas.getByRole("img", {
      name: "You can only report for yourself."
    })).toBeVisible();
    await expect(canvas.queryByText("Are you reporting for yourself?")).toBeNull();
    await expect(canvas.queryByRole("button", {
      name: /Who are you reporting for\\?/
    })).toBeNull();
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await expect(args.onNext).toHaveBeenCalledWith({
      victimAccountMembershipId: "member-1"
    });
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    ...reportingForThemselvesOnly,
    transactions: [card],
    values: {
      victimAccountMembershipId: "member-2"
    },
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
    await expect(canvas.getByText("Julia Fox")).toBeVisible();
    await expect(args.onNext).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await userEvent.click(await modal.findByRole("button", {
      name: "Change victim"
    }));
    await expect(args.onNext).toHaveBeenCalledWith({
      victimAccountMembershipId: "member-1"
    });
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    currentAccountMembership: asOperator,
    canReportForOthers: false,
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
    args,
    canvas,
    userEvent
  }) => {
    await expect(canvas.getByRole("heading", {
      name: "Choose who this report is for"
    })).toBeVisible();
    await userEvent.click(await canvas.findByRole("button", {
      name: /Who are you reporting for\\?/
    }));
    await userEvent.click(within(document.body).getByRole("option", {
      name: /Nicolas Saison/
    }));
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await expect(args.onNext).toHaveBeenCalledWith({
      victimAccountMembershipId: "member-2"
    });
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    currentAccountMembership: asMember,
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
    args,
    canvas,
    userEvent
  }) => {
    const next = canvas.getByRole("button", {
      name: "Continue"
    });
    await expect(next).toBeEnabled();
    await userEvent.click(next);
    await expect(await canvas.findByText("Select Yes or No.")).toBeVisible();
    await expect(canvas.getByText("Yes").closest('[tabindex="0"]')).toHaveFocus();
    await expect(args.onNext).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByText("No"));
    await expect(canvas.queryByText("Select Yes or No.")).toBeNull();
    await expect(await canvas.findByRole("button", {
      name: /Who are you reporting for\\?/
    })).toBeVisible();
    await expect(canvas.queryByText("Select who you're reporting for.")).toBeNull();
    await userEvent.click(canvas.getByText("Yes"));
    await userEvent.click(next);
    await expect(args.onNext).toHaveBeenCalledWith({
      victimAccountMembershipId: "member-1"
    });
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    currentAccountMembership: asMember,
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
    args,
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByText("No"));
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await expect(await canvas.findByText("Select who you're reporting for.")).toBeVisible();
    await expect(canvas.queryByText("Select Yes or No.")).toBeNull();
    await expect(canvas.getByRole("button", {
      name: /Who are you reporting for\\?/
    })).toHaveFocus();
    await expect(args.onNext).not.toHaveBeenCalled();
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
    args,
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await expect(await canvas.findByText("Select who you're reporting for.")).toBeVisible();
    await expect(canvas.getByRole("button", {
      name: /Who are you reporting for\\?/
    })).toHaveFocus();
    await expect(args.onNext).not.toHaveBeenCalled();
    await userEvent.click(await canvas.findByRole("button", {
      name: /Who are you reporting for\\?/
    }));
    await userEvent.click(within(document.body).getByRole("option", {
      name: /Ada Lovelace/
    }));
    await expect(canvas.queryByText("Select who you're reporting for.")).toBeNull();
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await expect(args.onNext).toHaveBeenCalledWith({
      victimAccountMembershipId: "member-3"
    });
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    currentAccountMembership: asMember,
    accountMemberships,
    transactions: [],
    values: {
      victimAccountMembershipId: "member-9"
    },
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
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await expect(await canvas.findByText("Select who you're reporting for.")).toBeVisible();
    await expect(args.onNext).not.toHaveBeenCalled();
  }
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: {
    currentAccountMembership: asOperator,
    accountMemberships,
    transactions: [card],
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
    args,
    canvas,
    userEvent
  }) => {
    await userEvent.click(await canvas.findByRole("button", {
      name: /Who are you reporting for\\?/
    }));
    await userEvent.click(within(document.body).getByRole("option", {
      name: /Nicolas Saison/
    }));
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
    await expect(canvas.queryByText("Select who you're reporting for.")).toBeNull();
    await expect(args.onNext).not.toHaveBeenCalled();
  }
}`,...$.parameters?.docs?.source}}},Je=[`Interactive`,`States`,`ChangeVictim`,`ChangeVictimCardsOnly`,`CancelVictimChange`,`ChangeVictimWithoutCards`,`KeepVictim`,`SearchMembers`,`ReportForThemselvesOnly`,`ReportForThemselvesOnlyAfterAnotherVictim`,`OperatorWithoutTheRight`,`MissingAnswer`,`MissingMember`,`OperatorMissingMember`,`MissingMemberAfterUnlistedVictim`,`CancelVictimChangeWithoutPreviousVictim`]}))();export{H as CancelVictimChange,$ as CancelVictimChangeWithoutPreviousVictim,B as ChangeVictim,V as ChangeVictimCardsOnly,U as ChangeVictimWithoutCards,N as Interactive,W as KeepVictim,Y as MissingAnswer,X as MissingMember,Q as MissingMemberAfterUnlistedVictim,Z as OperatorMissingMember,J as OperatorWithoutTheRight,K as ReportForThemselvesOnly,q as ReportForThemselvesOnlyAfterAnotherVictim,G as SearchMembers,P as States,Je as __namedExportsOrder,Ge as default};
//# sourceMappingURL=FraudReportVictimStep.stories-B2HUyzqE.js.map