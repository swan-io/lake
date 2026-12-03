import{c as e,i as t}from"./preload-helper-CCSz8wUY.js";import{o as n}from"./iframe-F7IhmGh5.js";import{Bt as r,C as i,Et as a,Ft as ee,J as o,L as s,U as te,W as c,c as ne,dt as re,g as l,h as ie,ht as u,i as d,m as ae,o as f,ot as p,p as m,r as h,s as g,u as oe,vt as se}from"./ScrollView-d08_pqMW.js";import{r as ce,t as le}from"./LakeButton-B0Y0noZl.js";import{n as ue,t as de}from"./function-Da1JoZDp.js";import{a as fe,r as pe,s as _}from"./i18n-h6yjYuiU.js";import{n as me,t as he}from"./LakeSelect-BCZspDN-.js";import{n as ge,t as _e}from"./LakeLabel-FcOKhW_L.js";import{n as ve,t as ye}from"./RadioGroup-DZeB5H_o.js";import{i as be,t as xe}from"./Tile-BvpQUEqK.js";import{n as v,r as Se,t as Ce}from"./_StoriesComponents-gs-HyFnU.js";import{n as we,t as Te}from"./LakeModal-Rg6Y-ahO.js";import{i as Ee,n as De,r as Oe,t as ke}from"./FraudReportLayout-CHzBBEQ1.js";import{n as Ae,r as je}from"./fakeApi-CygaC-FS.js";var y,b,x,Me,Ne,Pe=t((()=>{i(),c(),y=({currentAccountMembership:e,accountMemberships:t})=>t.filter(({id:t})=>e.match({Some:e=>t!==e.id,None:()=>!0})),b=({currentAccountMembership:e,victimAccountMembershipId:t})=>{let n=s.fromUndefined(t);return{answer:e.flatMap(e=>n.map(t=>t===e.id?`Myself`:`SomeoneElse`)),selectedId:n}},x=({currentAccountMembership:e,accountMemberships:t,choice:n})=>n.selectedId.filter(n=>y({currentAccountMembership:e,accountMemberships:t}).some(e=>e.id===n)),Me=({currentAccountMembership:e,accountMemberships:t,canReportForOthers:n,choice:r})=>{let i=x({currentAccountMembership:e,accountMemberships:t,choice:r});return e.match({None:()=>i,Some:e=>n?r.answer.flatMap(t=>te(t).with(`Myself`,()=>s.Some(e.id)).with(`SomeoneElse`,()=>i).exhaustive()):s.Some(e.id)})},Ne=({transactions:e,previousVictimAccountMembershipId:t,victimAccountMembershipId:n})=>{let r=n!=null&&t!==n;return{changed:r,removed:r?e.filter(({rail:e})=>e===`Card`):[],kept:r?e.filter(({rail:e})=>e!==`Card`):e}}})),S,C,Fe,Ie=t((()=>{l(),ce(),g(),d(),a(),fe(),we(),S=o(),C=r.create({confirmButton:{flex:1}}),Fe=({visible:e,title:t,message:n,confirmText:r,cancelText:i,color:a=`partner`,icon:ee,loading:o,onConfirm:s,onCancel:te})=>(0,S.jsxs)(Te,{visible:e,title:t,icon:ee,color:a,children:[n!=null&&(0,S.jsx)(f,{children:n}),(0,S.jsx)(h,{height:48}),(0,S.jsxs)(ie,{direction:`row`,children:[(0,S.jsx)(le,{style:C.confirmButton,mode:`secondary`,onPress:te,children:i??_(`common.cancel`)}),(0,S.jsx)(h,{width:24}),(0,S.jsx)(le,{style:C.confirmButton,color:a,onPress:s,loading:o,children:r})]})]}),Fe.__docgenInfo={description:``,methods:[],displayName:`ConfirmModal`,props:{visible:{required:!0,tsType:{name:`boolean`},description:``},title:{required:!0,tsType:{name:`string`},description:``},message:{required:!1,tsType:{name:`string`},description:``},confirmText:{required:!0,tsType:{name:`string`},description:``},cancelText:{required:!1,tsType:{name:`string`},description:``},color:{required:!1,tsType:{name:`union`,raw:`keyof typeof colors`,elements:[{name:`literal`,value:`gray`},{name:`literal`,value:`live`},{name:`literal`,value:`sandbox`},{name:`literal`,value:`positive`},{name:`literal`,value:`warning`},{name:`literal`,value:`negative`},{name:`literal`,value:`current`},{name:`literal`,value:`partner`},{name:`literal`,value:`swan`},{name:`literal`,value:`shakespear`},{name:`literal`,value:`darkPink`},{name:`literal`,value:`sunglow`},{name:`literal`,value:`mediumSladeBlue`}]},description:``,defaultValue:{value:`"partner"`,computed:!1}},icon:{required:!0,tsType:{name:`unknown`},description:``},loading:{required:!1,tsType:{name:`boolean`},description:``},onConfirm:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onCancel:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``}}}})),w,T,Le,E,Re=t((()=>{i(),l(),ge(),me(),g(),oe(),ve(),d(),be(),se(),p(),w=e(n()),a(),Pe(),fe(),Ie(),Oe(),T=o(),Le=r.create({column:{flexBasis:0,flexGrow:1}}),E=({currentAccountMembership:e,canReportForOthers:t,accountMemberships:n,transactions:r,values:i,onNext:a})=>{let o=Ee(),[te,c]=(0,w.useState)(!1),[l,d]=(0,w.useState)(()=>b({currentAccountMembership:e,victimAccountMembershipId:i.victimAccountMembershipId})),ae=x({currentAccountMembership:e,accountMemberships:n,choice:l}),p=Me({currentAccountMembership:e,accountMemberships:n,canReportForOthers:t,choice:l}),m=e.isSome()&&!t,g=[{name:_(`common.yes`),value:`Myself`},{name:_(`common.no`),value:`SomeoneElse`}],oe=y({currentAccountMembership:e,accountMemberships:n}).map(({id:e,name:t,phoneNumber:n})=>({name:t,value:e,phoneNumber:n,searchTerms:re(n)?void 0:[n,n.replace(/\s/g,``)]})),se=(0,T.jsx)(_e,{label:_(`fraudReport.victim.memberLabel`),help:o||e.isNone()?void 0:(0,T.jsx)(ne,{text:_(`fraudReport.victim.memberHelp`),focusable:!0}),render:e=>(0,T.jsx)(he,{id:e,items:oe,hasSearch:!0,searchPlaceholder:_(`fraudReport.victim.searchMember`),renderItem:(e,t)=>(0,T.jsxs)(ie,{direction:`column`,children:[(0,T.jsx)(f,{color:t?u.gray[800]:u.gray[900],numberOfLines:1,children:e.name}),re(e.phoneNumber)?null:(0,T.jsx)(f,{variant:`smallRegular`,color:u.gray[600],children:e.phoneNumber})]}),value:ae.toUndefined(),onValueChange:e=>d(t=>({...t,selectedId:s.Some(e)}))})});return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(xe,{title:_(m?`fraudReport.victim.confirmTitle`:`fraudReport.victim.title`),description:_(`fraudReport.victim.description`),children:e.match({None:()=>se,Some:e=>m?(0,T.jsx)(_e,{type:`view`,label:_(`fraudReport.victim.yourselfLabel`),help:o?void 0:(0,T.jsx)(ne,{text:_(`fraudReport.victim.yourselfHelp`),focusable:!0}),render:()=>(0,T.jsx)(f,{color:u.gray[900],children:e.name})}):(0,T.jsxs)(ie,{direction:o?`column`:`row`,children:[(0,T.jsxs)(ee,{style:!o&&Le.column,children:[(0,T.jsx)(_e,{type:`radioGroup`,label:_(`fraudReport.victim.forYourself`),render:()=>(0,T.jsx)(ye,{direction:o?`column`:`row`,hideErrors:!0,items:g,value:l.answer.toUndefined(),onValueChange:e=>d(t=>({...t,answer:s.Some(e)}))})}),l.answer.toUndefined()===`Myself`?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(h,{height:40}),(0,T.jsx)(f,{variant:`medium`,color:u.gray[700],children:pe(`fraudReport.victim.reportingFor`,{name:e.name,highlight:e=>(0,T.jsx)(f,{variant:`medium`,color:u.current[500],children:e})})})]}):null]}),l.answer.toUndefined()===`SomeoneElse`?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(h,{width:24,height:24}),(0,T.jsx)(ee,{style:!o&&Le.column,children:se})]}):null]})})}),(0,T.jsx)(ke,{nextDisabled:p.isNone(),onNext:()=>p.tapSome(e=>{let{removed:t}=Ne({transactions:r,previousVictimAccountMembershipId:i.victimAccountMembershipId,victimAccountMembershipId:e});t.length>0?c(!0):a({victimAccountMembershipId:e})})}),(0,T.jsx)(Fe,{visible:te,icon:`warning-regular`,color:`warning`,title:_(`fraudReport.victim.changeTitle`),message:r.some(({rail:e})=>e===`Transfer`)?_(`fraudReport.victim.changeMessage`):_(`fraudReport.victim.changeMessageCardsOnly`),confirmText:_(`fraudReport.victim.changeConfirm`),onCancel:()=>{c(!1),d(b({currentAccountMembership:e,victimAccountMembershipId:i.victimAccountMembershipId}))},onConfirm:()=>{c(!1),p.tapSome(e=>a({victimAccountMembershipId:e}))}})]})},E.__docgenInfo={description:``,methods:[],displayName:`VictimStep`,props:{values:{required:!0,tsType:{name:`Pick`,elements:[{name:`signature`,type:`object`,raw:`{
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
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}],required:!0}},{key:`executionDate`,value:{name:`string`,required:!0}},{key:`counterparty`,value:{name:`string`,required:!0}},{key:`amount`,value:{name:`signature`,type:`object`,raw:`{ value: string; currency: string }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`currency`,value:{name:`string`,required:!0}}]},required:!0}}]}}],raw:`FraudReportTransaction[]`},description:``},currentAccountMembership:{required:!0,tsType:{name:`Option`,elements:[{name:`signature`,type:`object`,raw:`{ id: string; name: string; phoneNumber?: string }`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`phoneNumber`,value:{name:`string`,required:!1}}]}}],raw:`Option<FraudReportAccountMembership>`},description:``},canReportForOthers:{required:!0,tsType:{name:`boolean`},description:``},accountMemberships:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ id: string; name: string; phoneNumber?: string }`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`phoneNumber`,value:{name:`string`,required:!1}}]}}],raw:`FraudReportAccountMembership[]`},description:``}}}})),ze,D,O,k,A,j,Be,M,Ve,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,He,Z,Q,$,Ue;t((()=>{i(),g(),d(),ae(),de(),ze=e(n()),a(),Oe(),Re(),je(),Se(),D=o(),{expect:O,fn:k,waitFor:A,within:j}=__STORYBOOK_MODULE_TEST__,Be={title:`Fraud report/FraudReportVictimStep`,component:E,args:{canReportForOthers:!0}},M=r.create({mobile:{maxWidth:390}}),Ve={id:`member-1`,name:`Julia Fox`,phoneNumber:`+33 6 12 34 56 78`},N=[Ve,{id:`member-2`,name:`Nicolas Saison`,phoneNumber:`+33 6 98 76 54 32`},{id:`member-3`,name:`Ada Lovelace`}],P=s.Some(Ve),F=s.None(),I=({currentAccountMembership:e,canReportForOthers:t=!0,victimAccountMembershipId:n,onNext:r=ue})=>(0,D.jsx)(De,{activeStep:`Victim`,detailsSteps:[],children:(0,D.jsx)(E,{currentAccountMembership:e,canReportForOthers:t,accountMemberships:N,transactions:[],values:{victimAccountMembershipId:n},onNext:r})}),L=({title:e,currentAccountMembership:t,canReportForOthers:n})=>{let[r,i]=(0,ze.useState)();return(0,D.jsxs)(v,{title:e,children:[(0,D.jsx)(I,{currentAccountMembership:t,canReportForOthers:n,onNext:e=>i(JSON.stringify(e))}),(0,D.jsx)(h,{height:16}),(0,D.jsxs)(f,{children:[`onNext: `,r??`not called`]})]})},R=()=>(0,D.jsx)(m,{variant:`live`,children:(0,D.jsxs)(Ce,{title:`Victim step`,description:[`Who the fraud was committed against`],children:[(0,D.jsx)(L,{title:`Member`,currentAccountMembership:P}),(0,D.jsx)(L,{title:`Member who can only report for themselves`,currentAccountMembership:P,canReportForOthers:!1}),(0,D.jsx)(L,{title:`Operator`,currentAccountMembership:F})]})}),z=()=>(0,D.jsx)(m,{variant:`live`,children:(0,D.jsxs)(Ce,{title:`Victim step`,description:[`Victim step states`],children:[(0,D.jsx)(v,{title:`Member, no answer yet`,children:(0,D.jsx)(I,{currentAccountMembership:P})}),(0,D.jsx)(v,{title:`Member, reporting for themselves`,children:(0,D.jsx)(I,{currentAccountMembership:P,victimAccountMembershipId:`member-1`})}),(0,D.jsx)(v,{title:`Member, reporting for another member`,children:(0,D.jsx)(I,{currentAccountMembership:P,victimAccountMembershipId:`member-2`})}),(0,D.jsx)(v,{title:`Member, previous victim no longer listed`,children:(0,D.jsx)(I,{currentAccountMembership:P,victimAccountMembershipId:`member-9`})}),(0,D.jsx)(v,{title:`Member who can only report for themselves`,children:(0,D.jsx)(I,{currentAccountMembership:P,canReportForOthers:!1})}),(0,D.jsx)(v,{title:`Operator, no member picked`,children:(0,D.jsx)(I,{currentAccountMembership:F})}),(0,D.jsx)(v,{title:`Operator, a member picked`,children:(0,D.jsx)(I,{currentAccountMembership:F,victimAccountMembershipId:`member-3`})}),(0,D.jsx)(v,{title:`Member, reporting for themselves, mobile`,style:M.mobile,children:(0,D.jsx)(I,{currentAccountMembership:P,victimAccountMembershipId:`member-1`})}),(0,D.jsx)(v,{title:`Member, reporting for another member, mobile`,style:M.mobile,children:(0,D.jsx)(I,{currentAccountMembership:P,victimAccountMembershipId:`member-2`})}),(0,D.jsx)(v,{title:`Member who can only report for themselves, mobile`,style:M.mobile,children:(0,D.jsx)(I,{currentAccountMembership:P,canReportForOthers:!1})}),(0,D.jsx)(v,{title:`Operator, a member picked, mobile`,style:M.mobile,children:(0,D.jsx)(I,{currentAccountMembership:F,victimAccountMembershipId:`member-3`})})]})}),B=Ae(`card-1`,`CardOutDebit`),V=Ae(`transfer-1`,`SepaCreditTransferOut`),H=e=>(0,D.jsx)(m,{variant:`live`,children:(0,D.jsx)(De,{activeStep:`Victim`,detailsSteps:[],children:(0,D.jsx)(E,{...e})})}),U={currentAccountMembership:P,accountMemberships:N,values:{victimAccountMembershipId:`member-1`}},W=async({canvas:e,userEvent:t})=>{await t.click(e.getByText(`No`)),await t.click(await e.findByRole(`button`,{name:/Who are you reporting for\?/})),await t.click(j(document.body).getByRole(`option`,{name:/Nicolas Saison/}))},G={args:{...U,transactions:[B,V],onNext:k()},parameters:{a11y:{test:`off`}},render:H,play:async({args:e,canvas:t,userEvent:n})=>{await W({canvas:t,userEvent:n}),await n.click(t.getByRole(`button`,{name:`Continue`}));let r=j(document.body);await O(await r.findByText(`Change the victim?`)).toBeVisible(),await O(r.getByText(`The card transactions you selected belong to the previous victim and will be removed from this report. Transfers stay selected.`)).toBeVisible(),await O(e.onNext).not.toHaveBeenCalled(),await n.click(r.getByRole(`button`,{name:`Change victim`})),await O(e.onNext).toHaveBeenCalledWith({victimAccountMembershipId:`member-2`})}},K={args:{...U,transactions:[B],onNext:k()},parameters:{a11y:{test:`off`}},render:H,play:async({canvas:e,userEvent:t})=>{await W({canvas:e,userEvent:t}),await t.click(e.getByRole(`button`,{name:`Continue`}));let n=j(document.body);await O(await n.findByText(`The card transactions you selected belong to the previous victim and will be removed from this report.`)).toBeVisible(),await O(n.queryByText(/Transfers stay selected/)).toBeNull()}},q={args:{...U,transactions:[B,V],onNext:k()},parameters:{a11y:{test:`off`}},render:H,play:async({args:e,canvas:t,userEvent:n})=>{await W({canvas:t,userEvent:n}),await n.click(t.getByRole(`button`,{name:`Continue`}));let r=j(document.body);await n.click(await r.findByRole(`button`,{name:`Cancel`})),await A(()=>O(r.queryByRole(`heading`,{name:`Change the victim?`})).toBeNull()),await O(await t.findByText(`Julia Fox`)).toBeVisible(),await O(e.onNext).not.toHaveBeenCalled()}},J={args:{...U,transactions:[V],onNext:k()},parameters:{a11y:{test:`off`}},render:H,play:async({args:e,canvas:t,userEvent:n})=>{await W({canvas:t,userEvent:n}),await n.click(t.getByRole(`button`,{name:`Continue`})),await O(e.onNext).toHaveBeenCalledWith({victimAccountMembershipId:`member-2`}),await O(j(document.body).queryByText(`Change the victim?`)).toBeNull()}},Y={args:{...U,transactions:[B,V],onNext:k()},parameters:{a11y:{test:`off`}},render:H,play:async({args:e,canvas:t,userEvent:n})=>{await O(t.getByRole(`heading`,{name:`Choose who this report is for`})).toBeVisible(),await O(t.getByText(`Are you reporting for yourself?`)).toBeVisible(),await W({canvas:t,userEvent:n}),await n.click(t.getByText(`Yes`)),await n.click(t.getByRole(`button`,{name:`Continue`})),await O(e.onNext).toHaveBeenCalledWith({victimAccountMembershipId:`member-1`}),await O(j(document.body).queryByText(`Change the victim?`)).toBeNull()}},X={args:{currentAccountMembership:F,accountMemberships:N,transactions:[],values:{},onNext:k()},parameters:{a11y:{test:`off`}},render:H,play:async({canvas:e,userEvent:t})=>{await t.click(await e.findByRole(`button`,{name:/Who are you reporting for\?/}));let n=j(document.body);await O(await n.findByText(`+33 6 98 76 54 32`)).toBeVisible(),await t.type(n.getByPlaceholderText(`Search for a member`),`Ada`),await A(()=>O(n.queryByRole(`option`,{name:/Nicolas Saison/})).toBeNull()),await O(n.getByRole(`option`,{name:`Ada Lovelace`})).toBeVisible(),await t.clear(n.getByPlaceholderText(`Search for a member`)),await t.type(n.getByPlaceholderText(`Search for a member`),`+33 6 98 76 54 32`),await O(await n.findByRole(`option`,{name:/Nicolas Saison/})).toBeVisible(),await t.clear(n.getByPlaceholderText(`Search for a member`)),await t.type(n.getByPlaceholderText(`Search for a member`),`+33698765432`),await O(await n.findByRole(`option`,{name:/Nicolas Saison/})).toBeVisible()}},He={currentAccountMembership:P,canReportForOthers:!1,accountMemberships:N},Z={args:{...He,transactions:[],values:{},onNext:k()},parameters:{a11y:{test:`off`}},render:H,play:async({args:e,canvas:t,userEvent:n})=>{await O(t.getByRole(`heading`,{name:`Confirm who this report is for`})).toBeVisible(),await O(t.getByText(`You are reporting for`)).toBeVisible(),await O(t.getByText(`Julia Fox`)).toBeVisible(),await O(t.getByRole(`img`,{name:`You can only report for yourself.`})).toBeVisible(),await O(t.queryByText(`Are you reporting for yourself?`)).toBeNull(),await O(t.queryByRole(`button`,{name:/Who are you reporting for\?/})).toBeNull(),await n.click(t.getByRole(`button`,{name:`Continue`})),await O(e.onNext).toHaveBeenCalledWith({victimAccountMembershipId:`member-1`})}},Q={args:{...He,transactions:[B],values:{victimAccountMembershipId:`member-2`},onNext:k()},parameters:{a11y:{test:`off`}},render:H,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByRole(`button`,{name:`Continue`}));let r=j(document.body);await n.click(await r.findByRole(`button`,{name:`Cancel`})),await A(()=>O(r.queryByRole(`heading`,{name:`Change the victim?`})).toBeNull()),await O(t.getByText(`Julia Fox`)).toBeVisible(),await O(e.onNext).not.toHaveBeenCalled(),await n.click(t.getByRole(`button`,{name:`Continue`})),await n.click(await r.findByRole(`button`,{name:`Change victim`})),await O(e.onNext).toHaveBeenCalledWith({victimAccountMembershipId:`member-1`})}},$={args:{currentAccountMembership:F,canReportForOthers:!1,accountMemberships:N,transactions:[],values:{},onNext:k()},parameters:{a11y:{test:`off`}},render:H,play:async({args:e,canvas:t,userEvent:n})=>{await O(t.getByRole(`heading`,{name:`Choose who this report is for`})).toBeVisible(),await n.click(await t.findByRole(`button`,{name:/Who are you reporting for\?/})),await n.click(j(document.body).getByRole(`option`,{name:/Nicolas Saison/})),await n.click(t.getByRole(`button`,{name:`Continue`})),await O(e.onNext).toHaveBeenCalledWith({victimAccountMembershipId:`member-2`})}},R.__docgenInfo={description:``,methods:[],displayName:`Interactive`},z.__docgenInfo={description:``,methods:[],displayName:`States`},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`() => <WithCurrentColor variant="live">
    <StoryBlock title="Victim step" description={["Who the fraud was committed against"]}>
      <InteractivePart title="Member" currentAccountMembership={asMember} />
      <InteractivePart title="Member who can only report for themselves" currentAccountMembership={asMember} canReportForOthers={false} />
      <InteractivePart title="Operator" currentAccountMembership={asOperator} />
    </StoryBlock>
  </WithCurrentColor>`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`() => <WithCurrentColor variant="live">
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
  </WithCurrentColor>`,...z.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source}}},Ue=[`Interactive`,`States`,`ChangeVictim`,`ChangeVictimCardsOnly`,`CancelVictimChange`,`ChangeVictimWithoutCards`,`KeepVictim`,`SearchMembers`,`ReportForThemselvesOnly`,`ReportForThemselvesOnlyAfterAnotherVictim`,`OperatorWithoutTheRight`]}))();export{q as CancelVictimChange,G as ChangeVictim,K as ChangeVictimCardsOnly,J as ChangeVictimWithoutCards,R as Interactive,Y as KeepVictim,$ as OperatorWithoutTheRight,Z as ReportForThemselvesOnly,Q as ReportForThemselvesOnlyAfterAnotherVictim,X as SearchMembers,z as States,Ue as __namedExportsOrder,Be as default};
//# sourceMappingURL=FraudReportVictimStep.stories-BmULEicw.js.map