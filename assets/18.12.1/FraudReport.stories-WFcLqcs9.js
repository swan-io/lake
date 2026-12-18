import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{s as t}from"./iframe-BRuHv738.js";import{A as n,C as r,G as i,J as a,L as o,M as s,O as c,Ot as l,R as u,U as d,W as f,cn as p,ht as m,i as h,kt as g,ln as _,m as v,p as y,r as b,vt as ee}from"./ScrollView-4eJRRO8l.js";import{n as te,t as x}from"./useBoolean-BIuqGWyI.js";import{r as S,t as C}from"./LakeButton-HkbwsHDQ.js";import{n as w,t as T}from"./BulletList-elRfMtad.js";import{n as ne,t as re}from"./LakeAlert-D-ZdBgj9.js";import{a as ie,s as E}from"./i18n-Md8q_pCq.js";import{c as D,l as ae,s as oe,t as se}from"./dist-Di8npcHZ.js";import{n as ce,r as le,t as ue}from"./_StoriesComponents-B9eLg7NM.js";import{a as de,n as fe,o as pe,s as me,t as he}from"./TransactionPicker-DEUwR2gq.js";import{a as ge,c as _e,i as ve,n as O,o as ye,s as be,t as xe}from"./stepper-BTafk7J8.js";import{i as Se,n as Ce,r as we,t as Te}from"./CardDetailsStep-DGQWKttO.js";import{i as Ee,n as De,r as Oe}from"./FraudReportLayout-D3RYKHv4.js";import{n as ke,t as Ae}from"./DocumentsStep-CE-cNbsb.js";import{a as je,i as Me,o as Ne,t as Pe}from"./FraudsterDetailsStep-ClmViaxq.js";import{r as Fe,t as Ie}from"./IncidentStep-B3N21U74.js";import{a as Le,c as Re,i as ze,l as Be,n as Ve,r as He,s as Ue,t as We}from"./resume-DmH1wxvY.js";import{n as Ge,t as Ke}from"./IntroStep-CHrgyPzf.js";import{n as qe,t as Je}from"./OpeningPage-Bvqk0PAs.js";import{n as Ye,t as Xe}from"./RejectedStep-pxOa_dqV.js";import{n as Ze,t as Qe}from"./ReviewStep-DBvx43BF.js";import{i as $e,l as et,o as tt,r as nt}from"./TransactionRows-CZQqNE49.js";import{n as rt,t as it}from"./SubmittedStep-DyvdWM1k.js";import{n as at,t as ot}from"./TransactionsStep-Da7aSub5.js";import{n as st,t as ct}from"./TransferDetailsStep-B2_iny_F.js";import{i as lt,n as ut,r as dt,t as ft}from"./VictimStep-DZjkkyQP.js";import{i as pt,n as mt,r as ht,t as gt}from"./fakeApi-D9p6qf_w.js";var _t,k,vt,yt;function bt(){return(bt=e((()=>{r(),_t={Victim:`victim`,Transactions:`transactions`,Incident:`incident`,Fraudster:`fraudster`,Card:`card`,Transfer:`transfer`,Documents:`documents`,Review:`review`,Submitted:`submitted`,Rejected:`rejected`},k=e=>e===`Intro`?void 0:_t[e],vt=e=>e==null?o.Some(`Intro`):o.fromUndefined(Object.keys(_t).find(t=>_t[t]===e)),yt=e=>{let[t,n]=e;return n!=null||vt(t).isNone()?{disputeCaseId:t,urlStep:n}:{disputeCaseId:void 0,urlStep:t}}})))()}var A,j,xt,St,Ct,wt,Tt;function Et(){return(Et=e((()=>{r(),w(),ne(),S(),h(),ee(),x(),se(),A=t(),g(),f(),me(),_e(),bt(),ie(),Ce(),ke(),Oe(),Me(),Fe(),Ge(),qe(),Ye(),Ze(),rt(),et(),at(),st(),ut(),j=a(),xt=({message:e,details:t})=>{let n=Ee(),[r,{toggle:i}]=te(!0);return(0,j.jsxs)(l,{role:`alert`,children:[(0,j.jsx)(re,{variant:t.isSome()?`warning`:`error`,title:e,subtitle:r?t.map(({description:e})=>e).toUndefined():void 0,callToAction:t.isSome()?(0,j.jsx)(C,{mode:`tertiary`,size:`small`,color:`warning`,icon:r?`chevron-up-filled`:`chevron-down-filled`,ariaLabel:E(r?`fraudReport.transactions.sentBack.showLess`:`fraudReport.transactions.sentBack.showMore`),ariaExpanded:r,onPress:i}):void 0,children:t.filter(()=>r).map(({transactions:e})=>(0,j.jsx)(T,{color:m.warning[700],items:e.map(e=>[$e(e),e.counterparty,nt(e),tt(e.type)].join(` · `))})).toNull()}),(0,j.jsx)(b,{height:n?16:24})]})},St=e=>{let t=e,n=t?.querySelector(`[role="alert"], [role="heading"], [role="progressbar"]`)??t;n!=null&&(n.hasAttribute(`tabindex`)||n.setAttribute(`tabindex`,`-1`),n.focus())},Ct=(e,t)=>{let n=vt(t.urlStep),r=e.disputeCaseId.toUndefined(),i=e=>{t.disputeCaseId!==r&&D(t.getStepUrl(k(e),r))};if(n.toUndefined()===e.step){i(e.step);return}let a=()=>D(t.getStepUrl(k(e.step),r));e.step===`Submitted`||e.step===`Rejected`?e.saving?a():e.cancel():n.filter(e.goTo).match({Some:i,None:a})},wt=(e,t)=>{let n=(0,A.useRef)(e),r=(0,A.useRef)(t),i=(0,A.useRef)(e.step),a=(0,A.useRef)(e.isOpening),{step:o,movedBy:s,isOpening:c}=e,l=t?.urlStep,u=t?.disputeCaseId;(0,A.useLayoutEffect)(()=>{n.current=e,r.current=t}),(0,A.useEffect)(()=>{let e=i.current;i.current=o;let t=r.current,c=k(o),l=n.current.disputeCaseId.toUndefined();if(t==null||e===o||o===`Intro`||a.current||c===t.urlStep&&l===t.disputeCaseId)return;let u=t.getStepUrl(c,l);s===`User`&&e!==`Intro`&&e!==`Rejected`?oe(u):D(u)},[o,s]),(0,A.useEffect)(()=>{let e=n.current,t=r.current;t!=null&&(e.isOpening?e.openingFailure!=null&&e.cancel():Ct(e,{...t,urlStep:l,disputeCaseId:u}))},[l,u]),(0,A.useEffect)(()=>{let e=a.current&&!c;a.current=c;let t=n.current,i=r.current;e&&i!=null&&t.step!==`Intro`&&Ct(t,i)},[c])},Tt=({flow:e,api:t,accountMemberships:n,accountMembershipsLoadFailed:r,onRetryAccountMemberships:i,currentAccountMembership:a,renderPicker:s,renderTransactionLink:c,stepUrl:u})=>{let{step:f,values:p,detailsSteps:m,saving:h,error:g,errorCall:_}=e,v=(0,A.useRef)(null),y=(0,A.useRef)(f),[b,ee]=(0,A.useState)(o.None()),te=f===`Intro`?void 0:g.toUndefined(),{isOpening:x,openingFailure:S}=e,C=x?S??`Loading`:`Opened`,w=(0,A.useRef)(C);if(wt(e,u),(0,A.useEffect)(()=>{let e=y.current!==f,t=w.current!==C;y.current=f,w.current=C,(e||t||te!=null)&&St(v.current)},[f,C,te]),x)return(0,j.jsx)(l,{ref:v,children:(0,j.jsx)(Je,{failure:S,onRetry:e.retryOpening,onStartNew:()=>{e.startNew()&&u!=null&&D(u.getStepUrl(void 0,void 0))}})});let T={values:p,onNext:e.next,onPrevious:e.previous,loading:h||e.uploading},ne=g.filter(({kind:e})=>f!==`Rejected`||e===`error`),re=[...n,...a.match({Some:e=>[e],None:()=>[]})].find(({id:e})=>e===p.victimAccountMembershipId)?.name,ie=e.supportingDocumentCollectionId.flatMap(e=>b.flatMap(t=>t.collectionId===e?o.Some(t.documents):o.None())).getOr([]),E=d(f).with(`Intro`,()=>(0,j.jsx)(Ke,{onStart:()=>e.next(),onCancel:e.cancel})).with(`Victim`,()=>(0,j.jsx)(ft,{values:p,onNext:e.next,transactions:p.transactions,currentAccountMembership:a,canReportForOthers:e.canReportForOthers,accountMemberships:n,accountMembershipsLoadFailed:r,onRetryAccountMemberships:i})).with(`Transactions`,()=>(0,j.jsx)(ot,{...T,renderPicker:s})).with(`Incident`,()=>(0,j.jsx)(Ie,{...T})).with(`Card`,()=>(0,j.jsx)(Te,{...T,hasTransfers:be(p.transactions).toUndefined()===`Mixed`})).with(`Transfer`,()=>(0,j.jsx)(ct,{...T})).with(`Fraudster`,()=>(0,j.jsx)(Pe,{...T})).with(`Documents`,()=>e.supportingDocumentCollectionId.match({None:()=>null,Some:n=>(0,j.jsx)(Ae,{supportingDocumentCollectionId:n,api:t,initialDocuments:ie,onDocumentsChange:e=>ee(o.Some({collectionId:n,documents:e})),onUploadingChange:e.setUploading,...T},n)})).with(`Review`,()=>(0,j.jsx)(Qe,{values:p,victimName:re,documents:ie,onSubmit:()=>e.next(),onPrevious:e.previous,loading:h,renderTransactionLink:c})).with(`Submitted`,()=>(0,j.jsx)(it,{})).with(`Rejected`,()=>(0,j.jsx)(Xe,{loading:h,onRetry:()=>e.retry()})).exhaustive();return(0,j.jsx)(l,{ref:v,children:f===`Intro`?E:(0,j.jsxs)(De,{activeStep:f,detailsSteps:m,getStepUrl:u==null||h||e.uploading?void 0:t=>u.getStepUrl(k(t),e.disputeCaseId.toUndefined()),children:[ne.match({None:()=>null,Some:e=>(0,j.jsx)(xt,{message:de(e,_.toUndefined()),details:pe(e,p.transactions)})}),E]})})},Tt.__docgenInfo={description:``,methods:[],displayName:`FraudReport`,props:{flow:{required:!0,tsType:{name:`ReturnType`,elements:[{name:`useFraudReportFlow`}],raw:`ReturnType<typeof useFraudReportFlow>`},description:``},api:{required:!0,tsType:{name:`Pick`,elements:[{name:`signature`,type:`object`,raw:`{
  draft: (
    input: DraftFraudDisputeCaseInput,
  ) => FraudReportApiResult<FraudReportCase, DraftFraudDisputeCaseRejection>;
  update: (
    input: UpdateDraftFraudDisputeCaseInput,
  ) => FraudReportApiResult<FraudReportCase, UpdateDraftFraudDisputeCaseRejection>;
  submit: (
    input: SubmitDisputeCaseInput,
  ) => FraudReportApiResult<FraudReportCase, SubmitDisputeCaseRejection>;
  cancel?: (
    input: CancelDisputeCaseInput,
  ) => FraudReportApiResult<FraudReportCase, CancelDisputeCaseRejection>;
  // None when the case doesn't exist, the caller can't read it, or the API refuses the ID as
  // malformed: a mistyped link then reads as not found, not as a load error.
  getCase: (input: { disputeCaseId: string }) => FraudReportApiResult<Option<FraudReportCase>>;
  // Drafts on the account that include at least one of the transactions, newest first.
  findDrafts: (input: {
    accountId: string;
    transactionIds: string[];
  }) => FraudReportApiResult<FraudReportCase[]>;
  generateUpload: (input: {
    supportingDocumentCollectionId: string;
    fileName: string;
    purpose: FraudReportDocumentPurpose;
  }) => Future<Result<UploadOutputWithId<UploadOutput>, unknown>>;
  uploadFile?: (
    config: UploadFileInput<UploadOutput>,
  ) => Future<Result<Response<string>, NetworkError | TimeoutError>>;
  removeFile: (file: SwanFile) => Future<Result<unknown, unknown>>;
}`,signature:{properties:[{key:`draft`,value:{name:`signature`,type:`function`,raw:`(
  input: DraftFraudDisputeCaseInput,
) => FraudReportApiResult<FraudReportCase, DraftFraudDisputeCaseRejection>`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  transactionIds: string[];
  fraudDetails?: FraudDetailsInput | null;
  fraudCardDetails?: FraudCardDetailsInput | null;
  fraudTransferDetails?: FraudTransferDetailsInput | null;
  victimAccountMembershipId?: string | null;
  externalReference?: string | null;
}`,signature:{properties:[{key:`transactionIds`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}},{key:`fraudDetails`,value:{name:`union`,raw:`FraudDetailsInput | null`,elements:[{name:`signature`,type:`object`,raw:`{
  reportedReason: FraudReason;
  reportedTypology: FraudTypology;
  description: string;
  discoveredAt?: string | null;
  discoveryDetails?: string | null;
  fraudsterChannels?: FraudsterChannel[] | null;
  sharedInformationWithFraudster?: SharedInformationWithFraudster[] | null;
  hasFiledPoliceComplaint?: boolean | null;
}`,signature:{properties:[{key:`reportedReason`,value:{name:`union`,raw:`"Unauthorized" | "Manipulated"`,elements:[{name:`literal`,value:`"Unauthorized"`},{name:`literal`,value:`"Manipulated"`}],required:!0}},{key:`reportedTypology`,value:{name:`union`,raw:`| "FakeAdvisor"
| "ImpersonationOrPhishing"
| "FakeWebsite"
| "FakeSupplierOrInvoice"
| "InvestmentScam"
| "RomanceScam"
| "Other"`,elements:[{name:`literal`,value:`"FakeAdvisor"`},{name:`literal`,value:`"ImpersonationOrPhishing"`},{name:`literal`,value:`"FakeWebsite"`},{name:`literal`,value:`"FakeSupplierOrInvoice"`},{name:`literal`,value:`"InvestmentScam"`},{name:`literal`,value:`"RomanceScam"`},{name:`literal`,value:`"Other"`}],required:!0}},{key:`description`,value:{name:`string`,required:!0}},{key:`discoveredAt`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`discoveryDetails`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`fraudsterChannels`,value:{name:`union`,raw:`FraudsterChannel[] | null`,elements:[{name:`Array`,elements:[{name:`union`,raw:`"Email" | "Sms" | "Phone" | "Website" | "Application" | "Other"`,elements:[{name:`literal`,value:`"Email"`},{name:`literal`,value:`"Sms"`},{name:`literal`,value:`"Phone"`},{name:`literal`,value:`"Website"`},{name:`literal`,value:`"Application"`},{name:`literal`,value:`"Other"`}]}],raw:`FraudsterChannel[]`},{name:`null`}],required:!1}},{key:`sharedInformationWithFraudster`,value:{name:`union`,raw:`SharedInformationWithFraudster[] | null`,elements:[{name:`Array`,elements:[{name:`union`,raw:`| "SwanPasscode"
| "PartnerPassword"
| "VerificationCode"
| "PersonalInformation"
| "CardDetails"
| "BankDetails"
| "Other"
| "None"`,elements:[{name:`literal`,value:`"SwanPasscode"`},{name:`literal`,value:`"PartnerPassword"`},{name:`literal`,value:`"VerificationCode"`},{name:`literal`,value:`"PersonalInformation"`},{name:`literal`,value:`"CardDetails"`},{name:`literal`,value:`"BankDetails"`},{name:`literal`,value:`"Other"`},{name:`literal`,value:`"None"`}]}],raw:`SharedInformationWithFraudster[]`},{name:`null`}],required:!1}},{key:`hasFiledPoliceComplaint`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!1}}]}},{name:`null`}],required:!1}},{key:`fraudCardDetails`,value:{name:`union`,raw:`FraudCardDetailsInput | null`,elements:[{name:`signature`,type:`object`,raw:`{
  isLostOrStolen?: boolean | null;
  lostOrStolenNoticedAt?: string | null;
  hasContactedMerchant?: boolean | null;
}`,signature:{properties:[{key:`isLostOrStolen`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!1}},{key:`lostOrStolenNoticedAt`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`hasContactedMerchant`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!1}}]}},{name:`null`}],required:!1}},{key:`fraudTransferDetails`,value:{name:`union`,raw:`FraudTransferDetailsInput | null`,elements:[{name:`signature`,type:`object`,raw:`{
  hasContactedBankOrBeneficiary?: boolean | null;
}`,signature:{properties:[{key:`hasContactedBankOrBeneficiary`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!1}}]}},{name:`null`}],required:!1}},{key:`victimAccountMembershipId`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`externalReference`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}}]}},name:`input`}],return:{name:`Future`,elements:[{name:`Result`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  accountId: string;
  statusInfo: DisputeCaseStatusInfo;
  // Only the case's transactions the caller can view (\`reportedTransactions\`). Never send them
  // back as \`transactionIds\`: hidden ones would be dropped from the case.
  transactions: FraudReportTransaction[];
  fraudDetails: FraudDetails | null;
  fraudCardDetails: FraudCardDetails | null;
  fraudTransferDetails: FraudTransferDetails | null;
  // Null when there is no victim yet, or when the caller can't see it: check \`hasVictim\`.
  victimAccountMembershipId: string | null;
  hasVictim: boolean;
  externalReference: string | null;
  supportingDocumentCollection: {
    id: string;
    status: SupportingDocumentCollectionStatus;
  };
  createdAt: string;
  updatedAt: string;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`accountId`,value:{name:`string`,required:!0}},{key:`statusInfo`,value:{name:`union`,raw:`| { status: "Draft"; expiresAt: string }
| { status: "Expired"; expiredAt: string }
| { status: "Canceled"; canceledAt: string }
| { status: "Submitted"; submittedAt: string }`,elements:[{name:`signature`,type:`object`,raw:`{ status: "Draft"; expiresAt: string }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Draft"`,required:!0}},{key:`expiresAt`,value:{name:`string`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "Expired"; expiredAt: string }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Expired"`,required:!0}},{key:`expiredAt`,value:{name:`string`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "Canceled"; canceledAt: string }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Canceled"`,required:!0}},{key:`canceledAt`,value:{name:`string`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "Submitted"; submittedAt: string }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Submitted"`,required:!0}},{key:`submittedAt`,value:{name:`string`,required:!0}}]}}],required:!0}},{key:`transactions`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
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
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}],required:!0}},{key:`executionDate`,value:{name:`string`,required:!0}},{key:`counterparty`,value:{name:`string`,required:!0}},{key:`amount`,value:{name:`signature`,type:`object`,raw:`{ value: string; currency: string }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`currency`,value:{name:`string`,required:!0}}]},required:!0}}]}}],raw:`FraudReportTransaction[]`,required:!0}},{key:`fraudDetails`,value:{name:`union`,raw:`FraudDetails | null`,elements:[{name:`signature`,type:`object`,raw:`{
  reportedReason: FraudReason;
  reportedTypology: FraudTypology;
  description: string;
  discoveredAt: string | null;
  discoveryDetails: string | null;
  fraudsterChannels: FraudsterChannel[];
  sharedInformationWithFraudster: SharedInformationWithFraudster[];
  hasFiledPoliceComplaint: boolean | null;
}`,signature:{properties:[{key:`reportedReason`,value:{name:`union`,raw:`"Unauthorized" | "Manipulated"`,elements:[{name:`literal`,value:`"Unauthorized"`},{name:`literal`,value:`"Manipulated"`}],required:!0}},{key:`reportedTypology`,value:{name:`union`,raw:`| "FakeAdvisor"
| "ImpersonationOrPhishing"
| "FakeWebsite"
| "FakeSupplierOrInvoice"
| "InvestmentScam"
| "RomanceScam"
| "Other"`,elements:[{name:`literal`,value:`"FakeAdvisor"`},{name:`literal`,value:`"ImpersonationOrPhishing"`},{name:`literal`,value:`"FakeWebsite"`},{name:`literal`,value:`"FakeSupplierOrInvoice"`},{name:`literal`,value:`"InvestmentScam"`},{name:`literal`,value:`"RomanceScam"`},{name:`literal`,value:`"Other"`}],required:!0}},{key:`description`,value:{name:`string`,required:!0}},{key:`discoveredAt`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0}},{key:`discoveryDetails`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0}},{key:`fraudsterChannels`,value:{name:`Array`,elements:[{name:`union`,raw:`"Email" | "Sms" | "Phone" | "Website" | "Application" | "Other"`,elements:[{name:`literal`,value:`"Email"`},{name:`literal`,value:`"Sms"`},{name:`literal`,value:`"Phone"`},{name:`literal`,value:`"Website"`},{name:`literal`,value:`"Application"`},{name:`literal`,value:`"Other"`}]}],raw:`FraudsterChannel[]`,required:!0}},{key:`sharedInformationWithFraudster`,value:{name:`Array`,elements:[{name:`union`,raw:`| "SwanPasscode"
| "PartnerPassword"
| "VerificationCode"
| "PersonalInformation"
| "CardDetails"
| "BankDetails"
| "Other"
| "None"`,elements:[{name:`literal`,value:`"SwanPasscode"`},{name:`literal`,value:`"PartnerPassword"`},{name:`literal`,value:`"VerificationCode"`},{name:`literal`,value:`"PersonalInformation"`},{name:`literal`,value:`"CardDetails"`},{name:`literal`,value:`"BankDetails"`},{name:`literal`,value:`"Other"`},{name:`literal`,value:`"None"`}]}],raw:`SharedInformationWithFraudster[]`,required:!0}},{key:`hasFiledPoliceComplaint`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!0}}]}},{name:`null`}],required:!0}},{key:`fraudCardDetails`,value:{name:`union`,raw:`FraudCardDetails | null`,elements:[{name:`signature`,type:`object`,raw:`{
  isLostOrStolen: boolean | null;
  lostOrStolenNoticedAt: string | null;
  hasContactedMerchant: boolean | null;
}`,signature:{properties:[{key:`isLostOrStolen`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!0}},{key:`lostOrStolenNoticedAt`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0}},{key:`hasContactedMerchant`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!0}}]}},{name:`null`}],required:!0}},{key:`fraudTransferDetails`,value:{name:`union`,raw:`FraudTransferDetails | null`,elements:[{name:`signature`,type:`object`,raw:`{
  hasContactedBankOrBeneficiary: boolean | null;
}`,signature:{properties:[{key:`hasContactedBankOrBeneficiary`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!0}}]}},{name:`null`}],required:!0}},{key:`victimAccountMembershipId`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0}},{key:`hasVictim`,value:{name:`boolean`,required:!0}},{key:`externalReference`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0}},{key:`supportingDocumentCollection`,value:{name:`signature`,type:`object`,raw:`{
  id: string;
  status: SupportingDocumentCollectionStatus;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`union`,raw:`| "WaitingForDocument"
| "PendingReview"
| "Approved"
| "Canceled"
| "Rejected"`,elements:[{name:`literal`,value:`"WaitingForDocument"`},{name:`literal`,value:`"PendingReview"`},{name:`literal`,value:`"Approved"`},{name:`literal`,value:`"Canceled"`},{name:`literal`,value:`"Rejected"`}],required:!0}}]},required:!0}},{key:`createdAt`,value:{name:`string`,required:!0}},{key:`updatedAt`,value:{name:`string`,required:!0}}]}},{name:`union`,raw:`| { kind: "rejection"; rejection: Rejection }
| { kind: "error"; error: unknown }`,elements:[{name:`signature`,type:`object`,raw:`{ kind: "rejection"; rejection: Rejection }`,signature:{properties:[{key:`kind`,value:{name:`literal`,value:`"rejection"`,required:!0}},{key:`rejection`,value:{name:`union`,raw:`| DisputeCaseTransactionsNotFoundRejection
| DisputeCaseTransactionsLimitExceededRejection
| DisputeCaseMultipleAccountsRejection
| DisputeCaseMultipleCardHoldersRejection
| DisputeCaseTransactionsNotReportableRejection
| DisputeCaseTransactionsOutsideReportingWindowRejection
| DisputeCaseDetailsNotApplicableRejection
| AccountMembershipNotFoundRejection`,elements:[{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseTransactionsNotFoundRejection";
  message: string;
  transactionIds: string[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseTransactionsNotFoundRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`transactionIds`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseTransactionsLimitExceededRejection";
  message: string;
  transactionCount: number;
  maxTransactionCount: number;
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseTransactionsLimitExceededRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`transactionCount`,value:{name:`number`,required:!0}},{key:`maxTransactionCount`,value:{name:`number`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseMultipleAccountsRejection";
  message: string;
  accountIds: string[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseMultipleAccountsRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`accountIds`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseMultipleCardHoldersRejection";
  message: string;
  accountMembershipIds: string[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseMultipleCardHoldersRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`accountMembershipIds`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseTransactionsNotReportableRejection";
  message: string;
  transactions: { transactionId: string; reason: DisputeCaseTransactionNotReportableReason }[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseTransactionsNotReportableRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`transactions`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ transactionId: string; reason: DisputeCaseTransactionNotReportableReason }`,signature:{properties:[{key:`transactionId`,value:{name:`string`,required:!0}},{key:`reason`,value:{name:`union`,raw:`| "TransactionTypeNotReportable"
| "TransactionStatusNotReportable"`,elements:[{name:`literal`,value:`"TransactionTypeNotReportable"`},{name:`literal`,value:`"TransactionStatusNotReportable"`}],required:!0}}]}}],raw:`{ transactionId: string; reason: DisputeCaseTransactionNotReportableReason }[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseTransactionsOutsideReportingWindowRejection";
  message: string;
  transactions: { transactionId: string; reportingWindowEndedAt: string }[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseTransactionsOutsideReportingWindowRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`transactions`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ transactionId: string; reportingWindowEndedAt: string }`,signature:{properties:[{key:`transactionId`,value:{name:`string`,required:!0}},{key:`reportingWindowEndedAt`,value:{name:`string`,required:!0}}]}}],raw:`{ transactionId: string; reportingWindowEndedAt: string }[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseDetailsNotApplicableRejection";
  message: string;
  fields: DisputeCaseFieldPath[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseDetailsNotApplicableRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`fields`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ path: string[] }`,signature:{properties:[{key:`path`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}}]}}],raw:`DisputeCaseFieldPath[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "AccountMembershipNotFoundRejection";
  message: string;
  id: string;
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"AccountMembershipNotFoundRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`id`,value:{name:`string`,required:!0}}]}}],required:!0}}]}},{name:`signature`,type:`object`,raw:`{ kind: "error"; error: unknown }`,signature:{properties:[{key:`kind`,value:{name:`literal`,value:`"error"`,required:!0}},{key:`error`,value:{name:`unknown`,required:!0}}]}}]}],raw:`Result<Value, FraudReportApiError<Rejection>>`}],raw:`Future<
  Result<Value, FraudReportApiError<Rejection>>
>`}},required:!0}},{key:`update`,value:{name:`signature`,type:`function`,raw:`(
  input: UpdateDraftFraudDisputeCaseInput,
) => FraudReportApiResult<FraudReportCase, UpdateDraftFraudDisputeCaseRejection>`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  disputeCaseId: string;
  transactionIds?: string[];
  fraudDetails?: FraudDetailsInput | null;
  fraudCardDetails?: FraudCardDetailsInput | null;
  fraudTransferDetails?: FraudTransferDetailsInput | null;
  victimAccountMembershipId?: string | null;
  externalReference?: string | null;
}`,signature:{properties:[{key:`disputeCaseId`,value:{name:`string`,required:!0}},{key:`transactionIds`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!1}},{key:`fraudDetails`,value:{name:`union`,raw:`FraudDetailsInput | null`,elements:[{name:`signature`,type:`object`,raw:`{
  reportedReason: FraudReason;
  reportedTypology: FraudTypology;
  description: string;
  discoveredAt?: string | null;
  discoveryDetails?: string | null;
  fraudsterChannels?: FraudsterChannel[] | null;
  sharedInformationWithFraudster?: SharedInformationWithFraudster[] | null;
  hasFiledPoliceComplaint?: boolean | null;
}`,signature:{properties:[{key:`reportedReason`,value:{name:`union`,raw:`"Unauthorized" | "Manipulated"`,elements:[{name:`literal`,value:`"Unauthorized"`},{name:`literal`,value:`"Manipulated"`}],required:!0}},{key:`reportedTypology`,value:{name:`union`,raw:`| "FakeAdvisor"
| "ImpersonationOrPhishing"
| "FakeWebsite"
| "FakeSupplierOrInvoice"
| "InvestmentScam"
| "RomanceScam"
| "Other"`,elements:[{name:`literal`,value:`"FakeAdvisor"`},{name:`literal`,value:`"ImpersonationOrPhishing"`},{name:`literal`,value:`"FakeWebsite"`},{name:`literal`,value:`"FakeSupplierOrInvoice"`},{name:`literal`,value:`"InvestmentScam"`},{name:`literal`,value:`"RomanceScam"`},{name:`literal`,value:`"Other"`}],required:!0}},{key:`description`,value:{name:`string`,required:!0}},{key:`discoveredAt`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`discoveryDetails`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`fraudsterChannels`,value:{name:`union`,raw:`FraudsterChannel[] | null`,elements:[{name:`Array`,elements:[{name:`union`,raw:`"Email" | "Sms" | "Phone" | "Website" | "Application" | "Other"`,elements:[{name:`literal`,value:`"Email"`},{name:`literal`,value:`"Sms"`},{name:`literal`,value:`"Phone"`},{name:`literal`,value:`"Website"`},{name:`literal`,value:`"Application"`},{name:`literal`,value:`"Other"`}]}],raw:`FraudsterChannel[]`},{name:`null`}],required:!1}},{key:`sharedInformationWithFraudster`,value:{name:`union`,raw:`SharedInformationWithFraudster[] | null`,elements:[{name:`Array`,elements:[{name:`union`,raw:`| "SwanPasscode"
| "PartnerPassword"
| "VerificationCode"
| "PersonalInformation"
| "CardDetails"
| "BankDetails"
| "Other"
| "None"`,elements:[{name:`literal`,value:`"SwanPasscode"`},{name:`literal`,value:`"PartnerPassword"`},{name:`literal`,value:`"VerificationCode"`},{name:`literal`,value:`"PersonalInformation"`},{name:`literal`,value:`"CardDetails"`},{name:`literal`,value:`"BankDetails"`},{name:`literal`,value:`"Other"`},{name:`literal`,value:`"None"`}]}],raw:`SharedInformationWithFraudster[]`},{name:`null`}],required:!1}},{key:`hasFiledPoliceComplaint`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!1}}]}},{name:`null`}],required:!1}},{key:`fraudCardDetails`,value:{name:`union`,raw:`FraudCardDetailsInput | null`,elements:[{name:`signature`,type:`object`,raw:`{
  isLostOrStolen?: boolean | null;
  lostOrStolenNoticedAt?: string | null;
  hasContactedMerchant?: boolean | null;
}`,signature:{properties:[{key:`isLostOrStolen`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!1}},{key:`lostOrStolenNoticedAt`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`hasContactedMerchant`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!1}}]}},{name:`null`}],required:!1}},{key:`fraudTransferDetails`,value:{name:`union`,raw:`FraudTransferDetailsInput | null`,elements:[{name:`signature`,type:`object`,raw:`{
  hasContactedBankOrBeneficiary?: boolean | null;
}`,signature:{properties:[{key:`hasContactedBankOrBeneficiary`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!1}}]}},{name:`null`}],required:!1}},{key:`victimAccountMembershipId`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`externalReference`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}}]}},name:`input`}],return:{name:`Future`,elements:[{name:`Result`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  accountId: string;
  statusInfo: DisputeCaseStatusInfo;
  // Only the case's transactions the caller can view (\`reportedTransactions\`). Never send them
  // back as \`transactionIds\`: hidden ones would be dropped from the case.
  transactions: FraudReportTransaction[];
  fraudDetails: FraudDetails | null;
  fraudCardDetails: FraudCardDetails | null;
  fraudTransferDetails: FraudTransferDetails | null;
  // Null when there is no victim yet, or when the caller can't see it: check \`hasVictim\`.
  victimAccountMembershipId: string | null;
  hasVictim: boolean;
  externalReference: string | null;
  supportingDocumentCollection: {
    id: string;
    status: SupportingDocumentCollectionStatus;
  };
  createdAt: string;
  updatedAt: string;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`accountId`,value:{name:`string`,required:!0}},{key:`statusInfo`,value:{name:`union`,raw:`| { status: "Draft"; expiresAt: string }
| { status: "Expired"; expiredAt: string }
| { status: "Canceled"; canceledAt: string }
| { status: "Submitted"; submittedAt: string }`,elements:[{name:`signature`,type:`object`,raw:`{ status: "Draft"; expiresAt: string }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Draft"`,required:!0}},{key:`expiresAt`,value:{name:`string`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "Expired"; expiredAt: string }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Expired"`,required:!0}},{key:`expiredAt`,value:{name:`string`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "Canceled"; canceledAt: string }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Canceled"`,required:!0}},{key:`canceledAt`,value:{name:`string`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "Submitted"; submittedAt: string }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Submitted"`,required:!0}},{key:`submittedAt`,value:{name:`string`,required:!0}}]}}],required:!0}},{key:`transactions`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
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
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}],required:!0}},{key:`executionDate`,value:{name:`string`,required:!0}},{key:`counterparty`,value:{name:`string`,required:!0}},{key:`amount`,value:{name:`signature`,type:`object`,raw:`{ value: string; currency: string }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`currency`,value:{name:`string`,required:!0}}]},required:!0}}]}}],raw:`FraudReportTransaction[]`,required:!0}},{key:`fraudDetails`,value:{name:`union`,raw:`FraudDetails | null`,elements:[{name:`signature`,type:`object`,raw:`{
  reportedReason: FraudReason;
  reportedTypology: FraudTypology;
  description: string;
  discoveredAt: string | null;
  discoveryDetails: string | null;
  fraudsterChannels: FraudsterChannel[];
  sharedInformationWithFraudster: SharedInformationWithFraudster[];
  hasFiledPoliceComplaint: boolean | null;
}`,signature:{properties:[{key:`reportedReason`,value:{name:`union`,raw:`"Unauthorized" | "Manipulated"`,elements:[{name:`literal`,value:`"Unauthorized"`},{name:`literal`,value:`"Manipulated"`}],required:!0}},{key:`reportedTypology`,value:{name:`union`,raw:`| "FakeAdvisor"
| "ImpersonationOrPhishing"
| "FakeWebsite"
| "FakeSupplierOrInvoice"
| "InvestmentScam"
| "RomanceScam"
| "Other"`,elements:[{name:`literal`,value:`"FakeAdvisor"`},{name:`literal`,value:`"ImpersonationOrPhishing"`},{name:`literal`,value:`"FakeWebsite"`},{name:`literal`,value:`"FakeSupplierOrInvoice"`},{name:`literal`,value:`"InvestmentScam"`},{name:`literal`,value:`"RomanceScam"`},{name:`literal`,value:`"Other"`}],required:!0}},{key:`description`,value:{name:`string`,required:!0}},{key:`discoveredAt`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0}},{key:`discoveryDetails`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0}},{key:`fraudsterChannels`,value:{name:`Array`,elements:[{name:`union`,raw:`"Email" | "Sms" | "Phone" | "Website" | "Application" | "Other"`,elements:[{name:`literal`,value:`"Email"`},{name:`literal`,value:`"Sms"`},{name:`literal`,value:`"Phone"`},{name:`literal`,value:`"Website"`},{name:`literal`,value:`"Application"`},{name:`literal`,value:`"Other"`}]}],raw:`FraudsterChannel[]`,required:!0}},{key:`sharedInformationWithFraudster`,value:{name:`Array`,elements:[{name:`union`,raw:`| "SwanPasscode"
| "PartnerPassword"
| "VerificationCode"
| "PersonalInformation"
| "CardDetails"
| "BankDetails"
| "Other"
| "None"`,elements:[{name:`literal`,value:`"SwanPasscode"`},{name:`literal`,value:`"PartnerPassword"`},{name:`literal`,value:`"VerificationCode"`},{name:`literal`,value:`"PersonalInformation"`},{name:`literal`,value:`"CardDetails"`},{name:`literal`,value:`"BankDetails"`},{name:`literal`,value:`"Other"`},{name:`literal`,value:`"None"`}]}],raw:`SharedInformationWithFraudster[]`,required:!0}},{key:`hasFiledPoliceComplaint`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!0}}]}},{name:`null`}],required:!0}},{key:`fraudCardDetails`,value:{name:`union`,raw:`FraudCardDetails | null`,elements:[{name:`signature`,type:`object`,raw:`{
  isLostOrStolen: boolean | null;
  lostOrStolenNoticedAt: string | null;
  hasContactedMerchant: boolean | null;
}`,signature:{properties:[{key:`isLostOrStolen`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!0}},{key:`lostOrStolenNoticedAt`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0}},{key:`hasContactedMerchant`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!0}}]}},{name:`null`}],required:!0}},{key:`fraudTransferDetails`,value:{name:`union`,raw:`FraudTransferDetails | null`,elements:[{name:`signature`,type:`object`,raw:`{
  hasContactedBankOrBeneficiary: boolean | null;
}`,signature:{properties:[{key:`hasContactedBankOrBeneficiary`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!0}}]}},{name:`null`}],required:!0}},{key:`victimAccountMembershipId`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0}},{key:`hasVictim`,value:{name:`boolean`,required:!0}},{key:`externalReference`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0}},{key:`supportingDocumentCollection`,value:{name:`signature`,type:`object`,raw:`{
  id: string;
  status: SupportingDocumentCollectionStatus;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`union`,raw:`| "WaitingForDocument"
| "PendingReview"
| "Approved"
| "Canceled"
| "Rejected"`,elements:[{name:`literal`,value:`"WaitingForDocument"`},{name:`literal`,value:`"PendingReview"`},{name:`literal`,value:`"Approved"`},{name:`literal`,value:`"Canceled"`},{name:`literal`,value:`"Rejected"`}],required:!0}}]},required:!0}},{key:`createdAt`,value:{name:`string`,required:!0}},{key:`updatedAt`,value:{name:`string`,required:!0}}]}},{name:`union`,raw:`| { kind: "rejection"; rejection: Rejection }
| { kind: "error"; error: unknown }`,elements:[{name:`signature`,type:`object`,raw:`{ kind: "rejection"; rejection: Rejection }`,signature:{properties:[{key:`kind`,value:{name:`literal`,value:`"rejection"`,required:!0}},{key:`rejection`,value:{name:`union`,raw:`| DisputeCaseTransactionsNotFoundRejection
| DisputeCaseTransactionsLimitExceededRejection
| DisputeCaseMultipleAccountsRejection
| DisputeCaseMultipleCardHoldersRejection
| DisputeCaseTransactionsNotReportableRejection
| DisputeCaseTransactionsOutsideReportingWindowRejection
| DisputeCaseDetailsNotApplicableRejection
| AccountMembershipNotFoundRejection`,elements:[{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseTransactionsNotFoundRejection";
  message: string;
  transactionIds: string[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseTransactionsNotFoundRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`transactionIds`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseTransactionsLimitExceededRejection";
  message: string;
  transactionCount: number;
  maxTransactionCount: number;
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseTransactionsLimitExceededRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`transactionCount`,value:{name:`number`,required:!0}},{key:`maxTransactionCount`,value:{name:`number`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseMultipleAccountsRejection";
  message: string;
  accountIds: string[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseMultipleAccountsRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`accountIds`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseMultipleCardHoldersRejection";
  message: string;
  accountMembershipIds: string[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseMultipleCardHoldersRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`accountMembershipIds`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseTransactionsNotReportableRejection";
  message: string;
  transactions: { transactionId: string; reason: DisputeCaseTransactionNotReportableReason }[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseTransactionsNotReportableRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`transactions`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ transactionId: string; reason: DisputeCaseTransactionNotReportableReason }`,signature:{properties:[{key:`transactionId`,value:{name:`string`,required:!0}},{key:`reason`,value:{name:`union`,raw:`| "TransactionTypeNotReportable"
| "TransactionStatusNotReportable"`,elements:[{name:`literal`,value:`"TransactionTypeNotReportable"`},{name:`literal`,value:`"TransactionStatusNotReportable"`}],required:!0}}]}}],raw:`{ transactionId: string; reason: DisputeCaseTransactionNotReportableReason }[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseTransactionsOutsideReportingWindowRejection";
  message: string;
  transactions: { transactionId: string; reportingWindowEndedAt: string }[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseTransactionsOutsideReportingWindowRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`transactions`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ transactionId: string; reportingWindowEndedAt: string }`,signature:{properties:[{key:`transactionId`,value:{name:`string`,required:!0}},{key:`reportingWindowEndedAt`,value:{name:`string`,required:!0}}]}}],raw:`{ transactionId: string; reportingWindowEndedAt: string }[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseDetailsNotApplicableRejection";
  message: string;
  fields: DisputeCaseFieldPath[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseDetailsNotApplicableRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`fields`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ path: string[] }`,signature:{properties:[{key:`path`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}}]}}],raw:`DisputeCaseFieldPath[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "AccountMembershipNotFoundRejection";
  message: string;
  id: string;
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"AccountMembershipNotFoundRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`id`,value:{name:`string`,required:!0}}]}}],required:!0}}]}},{name:`signature`,type:`object`,raw:`{ kind: "error"; error: unknown }`,signature:{properties:[{key:`kind`,value:{name:`literal`,value:`"error"`,required:!0}},{key:`error`,value:{name:`unknown`,required:!0}}]}}]}],raw:`Result<Value, FraudReportApiError<Rejection>>`}],raw:`Future<
  Result<Value, FraudReportApiError<Rejection>>
>`}},required:!0}},{key:`submit`,value:{name:`signature`,type:`function`,raw:`(
  input: SubmitDisputeCaseInput,
) => FraudReportApiResult<FraudReportCase, SubmitDisputeCaseRejection>`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{ disputeCaseId: string }`,signature:{properties:[{key:`disputeCaseId`,value:{name:`string`,required:!0}}]}},name:`input`}],return:{name:`Future`,elements:[{name:`Result`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  accountId: string;
  statusInfo: DisputeCaseStatusInfo;
  // Only the case's transactions the caller can view (\`reportedTransactions\`). Never send them
  // back as \`transactionIds\`: hidden ones would be dropped from the case.
  transactions: FraudReportTransaction[];
  fraudDetails: FraudDetails | null;
  fraudCardDetails: FraudCardDetails | null;
  fraudTransferDetails: FraudTransferDetails | null;
  // Null when there is no victim yet, or when the caller can't see it: check \`hasVictim\`.
  victimAccountMembershipId: string | null;
  hasVictim: boolean;
  externalReference: string | null;
  supportingDocumentCollection: {
    id: string;
    status: SupportingDocumentCollectionStatus;
  };
  createdAt: string;
  updatedAt: string;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`accountId`,value:{name:`string`,required:!0}},{key:`statusInfo`,value:{name:`union`,raw:`| { status: "Draft"; expiresAt: string }
| { status: "Expired"; expiredAt: string }
| { status: "Canceled"; canceledAt: string }
| { status: "Submitted"; submittedAt: string }`,elements:[{name:`signature`,type:`object`,raw:`{ status: "Draft"; expiresAt: string }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Draft"`,required:!0}},{key:`expiresAt`,value:{name:`string`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "Expired"; expiredAt: string }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Expired"`,required:!0}},{key:`expiredAt`,value:{name:`string`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "Canceled"; canceledAt: string }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Canceled"`,required:!0}},{key:`canceledAt`,value:{name:`string`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "Submitted"; submittedAt: string }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Submitted"`,required:!0}},{key:`submittedAt`,value:{name:`string`,required:!0}}]}}],required:!0}},{key:`transactions`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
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
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}],required:!0}},{key:`executionDate`,value:{name:`string`,required:!0}},{key:`counterparty`,value:{name:`string`,required:!0}},{key:`amount`,value:{name:`signature`,type:`object`,raw:`{ value: string; currency: string }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`currency`,value:{name:`string`,required:!0}}]},required:!0}}]}}],raw:`FraudReportTransaction[]`,required:!0}},{key:`fraudDetails`,value:{name:`union`,raw:`FraudDetails | null`,elements:[{name:`signature`,type:`object`,raw:`{
  reportedReason: FraudReason;
  reportedTypology: FraudTypology;
  description: string;
  discoveredAt: string | null;
  discoveryDetails: string | null;
  fraudsterChannels: FraudsterChannel[];
  sharedInformationWithFraudster: SharedInformationWithFraudster[];
  hasFiledPoliceComplaint: boolean | null;
}`,signature:{properties:[{key:`reportedReason`,value:{name:`union`,raw:`"Unauthorized" | "Manipulated"`,elements:[{name:`literal`,value:`"Unauthorized"`},{name:`literal`,value:`"Manipulated"`}],required:!0}},{key:`reportedTypology`,value:{name:`union`,raw:`| "FakeAdvisor"
| "ImpersonationOrPhishing"
| "FakeWebsite"
| "FakeSupplierOrInvoice"
| "InvestmentScam"
| "RomanceScam"
| "Other"`,elements:[{name:`literal`,value:`"FakeAdvisor"`},{name:`literal`,value:`"ImpersonationOrPhishing"`},{name:`literal`,value:`"FakeWebsite"`},{name:`literal`,value:`"FakeSupplierOrInvoice"`},{name:`literal`,value:`"InvestmentScam"`},{name:`literal`,value:`"RomanceScam"`},{name:`literal`,value:`"Other"`}],required:!0}},{key:`description`,value:{name:`string`,required:!0}},{key:`discoveredAt`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0}},{key:`discoveryDetails`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0}},{key:`fraudsterChannels`,value:{name:`Array`,elements:[{name:`union`,raw:`"Email" | "Sms" | "Phone" | "Website" | "Application" | "Other"`,elements:[{name:`literal`,value:`"Email"`},{name:`literal`,value:`"Sms"`},{name:`literal`,value:`"Phone"`},{name:`literal`,value:`"Website"`},{name:`literal`,value:`"Application"`},{name:`literal`,value:`"Other"`}]}],raw:`FraudsterChannel[]`,required:!0}},{key:`sharedInformationWithFraudster`,value:{name:`Array`,elements:[{name:`union`,raw:`| "SwanPasscode"
| "PartnerPassword"
| "VerificationCode"
| "PersonalInformation"
| "CardDetails"
| "BankDetails"
| "Other"
| "None"`,elements:[{name:`literal`,value:`"SwanPasscode"`},{name:`literal`,value:`"PartnerPassword"`},{name:`literal`,value:`"VerificationCode"`},{name:`literal`,value:`"PersonalInformation"`},{name:`literal`,value:`"CardDetails"`},{name:`literal`,value:`"BankDetails"`},{name:`literal`,value:`"Other"`},{name:`literal`,value:`"None"`}]}],raw:`SharedInformationWithFraudster[]`,required:!0}},{key:`hasFiledPoliceComplaint`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!0}}]}},{name:`null`}],required:!0}},{key:`fraudCardDetails`,value:{name:`union`,raw:`FraudCardDetails | null`,elements:[{name:`signature`,type:`object`,raw:`{
  isLostOrStolen: boolean | null;
  lostOrStolenNoticedAt: string | null;
  hasContactedMerchant: boolean | null;
}`,signature:{properties:[{key:`isLostOrStolen`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!0}},{key:`lostOrStolenNoticedAt`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0}},{key:`hasContactedMerchant`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!0}}]}},{name:`null`}],required:!0}},{key:`fraudTransferDetails`,value:{name:`union`,raw:`FraudTransferDetails | null`,elements:[{name:`signature`,type:`object`,raw:`{
  hasContactedBankOrBeneficiary: boolean | null;
}`,signature:{properties:[{key:`hasContactedBankOrBeneficiary`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!0}}]}},{name:`null`}],required:!0}},{key:`victimAccountMembershipId`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0}},{key:`hasVictim`,value:{name:`boolean`,required:!0}},{key:`externalReference`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0}},{key:`supportingDocumentCollection`,value:{name:`signature`,type:`object`,raw:`{
  id: string;
  status: SupportingDocumentCollectionStatus;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`union`,raw:`| "WaitingForDocument"
| "PendingReview"
| "Approved"
| "Canceled"
| "Rejected"`,elements:[{name:`literal`,value:`"WaitingForDocument"`},{name:`literal`,value:`"PendingReview"`},{name:`literal`,value:`"Approved"`},{name:`literal`,value:`"Canceled"`},{name:`literal`,value:`"Rejected"`}],required:!0}}]},required:!0}},{key:`createdAt`,value:{name:`string`,required:!0}},{key:`updatedAt`,value:{name:`string`,required:!0}}]}},{name:`union`,raw:`| { kind: "rejection"; rejection: Rejection }
| { kind: "error"; error: unknown }`,elements:[{name:`signature`,type:`object`,raw:`{ kind: "rejection"; rejection: Rejection }`,signature:{properties:[{key:`kind`,value:{name:`literal`,value:`"rejection"`,required:!0}},{key:`rejection`,value:{name:`union`,raw:`| DisputeCaseTransactionsNotFoundRejection
| DisputeCaseTransactionsLimitExceededRejection
| DisputeCaseMultipleAccountsRejection
| DisputeCaseMultipleCardHoldersRejection
| DisputeCaseTransactionsNotReportableRejection
| DisputeCaseTransactionsOutsideReportingWindowRejection
| DisputeCaseDetailsNotApplicableRejection
| AccountMembershipNotFoundRejection`,elements:[{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseTransactionsNotFoundRejection";
  message: string;
  transactionIds: string[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseTransactionsNotFoundRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`transactionIds`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseTransactionsLimitExceededRejection";
  message: string;
  transactionCount: number;
  maxTransactionCount: number;
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseTransactionsLimitExceededRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`transactionCount`,value:{name:`number`,required:!0}},{key:`maxTransactionCount`,value:{name:`number`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseMultipleAccountsRejection";
  message: string;
  accountIds: string[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseMultipleAccountsRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`accountIds`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseMultipleCardHoldersRejection";
  message: string;
  accountMembershipIds: string[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseMultipleCardHoldersRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`accountMembershipIds`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseTransactionsNotReportableRejection";
  message: string;
  transactions: { transactionId: string; reason: DisputeCaseTransactionNotReportableReason }[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseTransactionsNotReportableRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`transactions`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ transactionId: string; reason: DisputeCaseTransactionNotReportableReason }`,signature:{properties:[{key:`transactionId`,value:{name:`string`,required:!0}},{key:`reason`,value:{name:`union`,raw:`| "TransactionTypeNotReportable"
| "TransactionStatusNotReportable"`,elements:[{name:`literal`,value:`"TransactionTypeNotReportable"`},{name:`literal`,value:`"TransactionStatusNotReportable"`}],required:!0}}]}}],raw:`{ transactionId: string; reason: DisputeCaseTransactionNotReportableReason }[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseTransactionsOutsideReportingWindowRejection";
  message: string;
  transactions: { transactionId: string; reportingWindowEndedAt: string }[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseTransactionsOutsideReportingWindowRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`transactions`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ transactionId: string; reportingWindowEndedAt: string }`,signature:{properties:[{key:`transactionId`,value:{name:`string`,required:!0}},{key:`reportingWindowEndedAt`,value:{name:`string`,required:!0}}]}}],raw:`{ transactionId: string; reportingWindowEndedAt: string }[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseDetailsNotApplicableRejection";
  message: string;
  fields: DisputeCaseFieldPath[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseDetailsNotApplicableRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`fields`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ path: string[] }`,signature:{properties:[{key:`path`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}}]}}],raw:`DisputeCaseFieldPath[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "AccountMembershipNotFoundRejection";
  message: string;
  id: string;
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"AccountMembershipNotFoundRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`id`,value:{name:`string`,required:!0}}]}}],required:!0}}]}},{name:`signature`,type:`object`,raw:`{ kind: "error"; error: unknown }`,signature:{properties:[{key:`kind`,value:{name:`literal`,value:`"error"`,required:!0}},{key:`error`,value:{name:`unknown`,required:!0}}]}}]}],raw:`Result<Value, FraudReportApiError<Rejection>>`}],raw:`Future<
  Result<Value, FraudReportApiError<Rejection>>
>`}},required:!0}},{key:`cancel`,value:{name:`signature`,type:`function`,raw:`(
  input: CancelDisputeCaseInput,
) => FraudReportApiResult<FraudReportCase, CancelDisputeCaseRejection>`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{ disputeCaseId: string }`,signature:{properties:[{key:`disputeCaseId`,value:{name:`string`,required:!0}}]}},name:`input`}],return:{name:`Future`,elements:[{name:`Result`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  accountId: string;
  statusInfo: DisputeCaseStatusInfo;
  // Only the case's transactions the caller can view (\`reportedTransactions\`). Never send them
  // back as \`transactionIds\`: hidden ones would be dropped from the case.
  transactions: FraudReportTransaction[];
  fraudDetails: FraudDetails | null;
  fraudCardDetails: FraudCardDetails | null;
  fraudTransferDetails: FraudTransferDetails | null;
  // Null when there is no victim yet, or when the caller can't see it: check \`hasVictim\`.
  victimAccountMembershipId: string | null;
  hasVictim: boolean;
  externalReference: string | null;
  supportingDocumentCollection: {
    id: string;
    status: SupportingDocumentCollectionStatus;
  };
  createdAt: string;
  updatedAt: string;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`accountId`,value:{name:`string`,required:!0}},{key:`statusInfo`,value:{name:`union`,raw:`| { status: "Draft"; expiresAt: string }
| { status: "Expired"; expiredAt: string }
| { status: "Canceled"; canceledAt: string }
| { status: "Submitted"; submittedAt: string }`,elements:[{name:`signature`,type:`object`,raw:`{ status: "Draft"; expiresAt: string }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Draft"`,required:!0}},{key:`expiresAt`,value:{name:`string`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "Expired"; expiredAt: string }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Expired"`,required:!0}},{key:`expiredAt`,value:{name:`string`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "Canceled"; canceledAt: string }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Canceled"`,required:!0}},{key:`canceledAt`,value:{name:`string`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "Submitted"; submittedAt: string }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Submitted"`,required:!0}},{key:`submittedAt`,value:{name:`string`,required:!0}}]}}],required:!0}},{key:`transactions`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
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
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}],required:!0}},{key:`executionDate`,value:{name:`string`,required:!0}},{key:`counterparty`,value:{name:`string`,required:!0}},{key:`amount`,value:{name:`signature`,type:`object`,raw:`{ value: string; currency: string }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`currency`,value:{name:`string`,required:!0}}]},required:!0}}]}}],raw:`FraudReportTransaction[]`,required:!0}},{key:`fraudDetails`,value:{name:`union`,raw:`FraudDetails | null`,elements:[{name:`signature`,type:`object`,raw:`{
  reportedReason: FraudReason;
  reportedTypology: FraudTypology;
  description: string;
  discoveredAt: string | null;
  discoveryDetails: string | null;
  fraudsterChannels: FraudsterChannel[];
  sharedInformationWithFraudster: SharedInformationWithFraudster[];
  hasFiledPoliceComplaint: boolean | null;
}`,signature:{properties:[{key:`reportedReason`,value:{name:`union`,raw:`"Unauthorized" | "Manipulated"`,elements:[{name:`literal`,value:`"Unauthorized"`},{name:`literal`,value:`"Manipulated"`}],required:!0}},{key:`reportedTypology`,value:{name:`union`,raw:`| "FakeAdvisor"
| "ImpersonationOrPhishing"
| "FakeWebsite"
| "FakeSupplierOrInvoice"
| "InvestmentScam"
| "RomanceScam"
| "Other"`,elements:[{name:`literal`,value:`"FakeAdvisor"`},{name:`literal`,value:`"ImpersonationOrPhishing"`},{name:`literal`,value:`"FakeWebsite"`},{name:`literal`,value:`"FakeSupplierOrInvoice"`},{name:`literal`,value:`"InvestmentScam"`},{name:`literal`,value:`"RomanceScam"`},{name:`literal`,value:`"Other"`}],required:!0}},{key:`description`,value:{name:`string`,required:!0}},{key:`discoveredAt`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0}},{key:`discoveryDetails`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0}},{key:`fraudsterChannels`,value:{name:`Array`,elements:[{name:`union`,raw:`"Email" | "Sms" | "Phone" | "Website" | "Application" | "Other"`,elements:[{name:`literal`,value:`"Email"`},{name:`literal`,value:`"Sms"`},{name:`literal`,value:`"Phone"`},{name:`literal`,value:`"Website"`},{name:`literal`,value:`"Application"`},{name:`literal`,value:`"Other"`}]}],raw:`FraudsterChannel[]`,required:!0}},{key:`sharedInformationWithFraudster`,value:{name:`Array`,elements:[{name:`union`,raw:`| "SwanPasscode"
| "PartnerPassword"
| "VerificationCode"
| "PersonalInformation"
| "CardDetails"
| "BankDetails"
| "Other"
| "None"`,elements:[{name:`literal`,value:`"SwanPasscode"`},{name:`literal`,value:`"PartnerPassword"`},{name:`literal`,value:`"VerificationCode"`},{name:`literal`,value:`"PersonalInformation"`},{name:`literal`,value:`"CardDetails"`},{name:`literal`,value:`"BankDetails"`},{name:`literal`,value:`"Other"`},{name:`literal`,value:`"None"`}]}],raw:`SharedInformationWithFraudster[]`,required:!0}},{key:`hasFiledPoliceComplaint`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!0}}]}},{name:`null`}],required:!0}},{key:`fraudCardDetails`,value:{name:`union`,raw:`FraudCardDetails | null`,elements:[{name:`signature`,type:`object`,raw:`{
  isLostOrStolen: boolean | null;
  lostOrStolenNoticedAt: string | null;
  hasContactedMerchant: boolean | null;
}`,signature:{properties:[{key:`isLostOrStolen`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!0}},{key:`lostOrStolenNoticedAt`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0}},{key:`hasContactedMerchant`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!0}}]}},{name:`null`}],required:!0}},{key:`fraudTransferDetails`,value:{name:`union`,raw:`FraudTransferDetails | null`,elements:[{name:`signature`,type:`object`,raw:`{
  hasContactedBankOrBeneficiary: boolean | null;
}`,signature:{properties:[{key:`hasContactedBankOrBeneficiary`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!0}}]}},{name:`null`}],required:!0}},{key:`victimAccountMembershipId`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0}},{key:`hasVictim`,value:{name:`boolean`,required:!0}},{key:`externalReference`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0}},{key:`supportingDocumentCollection`,value:{name:`signature`,type:`object`,raw:`{
  id: string;
  status: SupportingDocumentCollectionStatus;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`union`,raw:`| "WaitingForDocument"
| "PendingReview"
| "Approved"
| "Canceled"
| "Rejected"`,elements:[{name:`literal`,value:`"WaitingForDocument"`},{name:`literal`,value:`"PendingReview"`},{name:`literal`,value:`"Approved"`},{name:`literal`,value:`"Canceled"`},{name:`literal`,value:`"Rejected"`}],required:!0}}]},required:!0}},{key:`createdAt`,value:{name:`string`,required:!0}},{key:`updatedAt`,value:{name:`string`,required:!0}}]}},{name:`union`,raw:`| { kind: "rejection"; rejection: Rejection }
| { kind: "error"; error: unknown }`,elements:[{name:`signature`,type:`object`,raw:`{ kind: "rejection"; rejection: Rejection }`,signature:{properties:[{key:`kind`,value:{name:`literal`,value:`"rejection"`,required:!0}},{key:`rejection`,value:{name:`union`,raw:`| DisputeCaseTransactionsNotFoundRejection
| DisputeCaseTransactionsLimitExceededRejection
| DisputeCaseMultipleAccountsRejection
| DisputeCaseMultipleCardHoldersRejection
| DisputeCaseTransactionsNotReportableRejection
| DisputeCaseTransactionsOutsideReportingWindowRejection
| DisputeCaseDetailsNotApplicableRejection
| AccountMembershipNotFoundRejection`,elements:[{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseTransactionsNotFoundRejection";
  message: string;
  transactionIds: string[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseTransactionsNotFoundRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`transactionIds`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseTransactionsLimitExceededRejection";
  message: string;
  transactionCount: number;
  maxTransactionCount: number;
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseTransactionsLimitExceededRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`transactionCount`,value:{name:`number`,required:!0}},{key:`maxTransactionCount`,value:{name:`number`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseMultipleAccountsRejection";
  message: string;
  accountIds: string[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseMultipleAccountsRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`accountIds`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseMultipleCardHoldersRejection";
  message: string;
  accountMembershipIds: string[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseMultipleCardHoldersRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`accountMembershipIds`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseTransactionsNotReportableRejection";
  message: string;
  transactions: { transactionId: string; reason: DisputeCaseTransactionNotReportableReason }[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseTransactionsNotReportableRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`transactions`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ transactionId: string; reason: DisputeCaseTransactionNotReportableReason }`,signature:{properties:[{key:`transactionId`,value:{name:`string`,required:!0}},{key:`reason`,value:{name:`union`,raw:`| "TransactionTypeNotReportable"
| "TransactionStatusNotReportable"`,elements:[{name:`literal`,value:`"TransactionTypeNotReportable"`},{name:`literal`,value:`"TransactionStatusNotReportable"`}],required:!0}}]}}],raw:`{ transactionId: string; reason: DisputeCaseTransactionNotReportableReason }[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseTransactionsOutsideReportingWindowRejection";
  message: string;
  transactions: { transactionId: string; reportingWindowEndedAt: string }[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseTransactionsOutsideReportingWindowRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`transactions`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ transactionId: string; reportingWindowEndedAt: string }`,signature:{properties:[{key:`transactionId`,value:{name:`string`,required:!0}},{key:`reportingWindowEndedAt`,value:{name:`string`,required:!0}}]}}],raw:`{ transactionId: string; reportingWindowEndedAt: string }[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseDetailsNotApplicableRejection";
  message: string;
  fields: DisputeCaseFieldPath[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseDetailsNotApplicableRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`fields`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ path: string[] }`,signature:{properties:[{key:`path`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}}]}}],raw:`DisputeCaseFieldPath[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "AccountMembershipNotFoundRejection";
  message: string;
  id: string;
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"AccountMembershipNotFoundRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`id`,value:{name:`string`,required:!0}}]}}],required:!0}}]}},{name:`signature`,type:`object`,raw:`{ kind: "error"; error: unknown }`,signature:{properties:[{key:`kind`,value:{name:`literal`,value:`"error"`,required:!0}},{key:`error`,value:{name:`unknown`,required:!0}}]}}]}],raw:`Result<Value, FraudReportApiError<Rejection>>`}],raw:`Future<
  Result<Value, FraudReportApiError<Rejection>>
>`}},required:!1}},{key:`getCase`,value:{name:`signature`,type:`function`,raw:`(input: { disputeCaseId: string }) => FraudReportApiResult<Option<FraudReportCase>>`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{ disputeCaseId: string }`,signature:{properties:[{key:`disputeCaseId`,value:{name:`string`,required:!0}}]}},name:`input`}],return:{name:`Future`,elements:[{name:`Result`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  accountId: string;
  statusInfo: DisputeCaseStatusInfo;
  // Only the case's transactions the caller can view (\`reportedTransactions\`). Never send them
  // back as \`transactionIds\`: hidden ones would be dropped from the case.
  transactions: FraudReportTransaction[];
  fraudDetails: FraudDetails | null;
  fraudCardDetails: FraudCardDetails | null;
  fraudTransferDetails: FraudTransferDetails | null;
  // Null when there is no victim yet, or when the caller can't see it: check \`hasVictim\`.
  victimAccountMembershipId: string | null;
  hasVictim: boolean;
  externalReference: string | null;
  supportingDocumentCollection: {
    id: string;
    status: SupportingDocumentCollectionStatus;
  };
  createdAt: string;
  updatedAt: string;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`accountId`,value:{name:`string`,required:!0}},{key:`statusInfo`,value:{name:`union`,raw:`| { status: "Draft"; expiresAt: string }
| { status: "Expired"; expiredAt: string }
| { status: "Canceled"; canceledAt: string }
| { status: "Submitted"; submittedAt: string }`,elements:[{name:`signature`,type:`object`,raw:`{ status: "Draft"; expiresAt: string }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Draft"`,required:!0}},{key:`expiresAt`,value:{name:`string`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "Expired"; expiredAt: string }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Expired"`,required:!0}},{key:`expiredAt`,value:{name:`string`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "Canceled"; canceledAt: string }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Canceled"`,required:!0}},{key:`canceledAt`,value:{name:`string`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "Submitted"; submittedAt: string }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Submitted"`,required:!0}},{key:`submittedAt`,value:{name:`string`,required:!0}}]}}],required:!0}},{key:`transactions`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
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
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}],required:!0}},{key:`executionDate`,value:{name:`string`,required:!0}},{key:`counterparty`,value:{name:`string`,required:!0}},{key:`amount`,value:{name:`signature`,type:`object`,raw:`{ value: string; currency: string }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`currency`,value:{name:`string`,required:!0}}]},required:!0}}]}}],raw:`FraudReportTransaction[]`,required:!0}},{key:`fraudDetails`,value:{name:`union`,raw:`FraudDetails | null`,elements:[{name:`signature`,type:`object`,raw:`{
  reportedReason: FraudReason;
  reportedTypology: FraudTypology;
  description: string;
  discoveredAt: string | null;
  discoveryDetails: string | null;
  fraudsterChannels: FraudsterChannel[];
  sharedInformationWithFraudster: SharedInformationWithFraudster[];
  hasFiledPoliceComplaint: boolean | null;
}`,signature:{properties:[{key:`reportedReason`,value:{name:`union`,raw:`"Unauthorized" | "Manipulated"`,elements:[{name:`literal`,value:`"Unauthorized"`},{name:`literal`,value:`"Manipulated"`}],required:!0}},{key:`reportedTypology`,value:{name:`union`,raw:`| "FakeAdvisor"
| "ImpersonationOrPhishing"
| "FakeWebsite"
| "FakeSupplierOrInvoice"
| "InvestmentScam"
| "RomanceScam"
| "Other"`,elements:[{name:`literal`,value:`"FakeAdvisor"`},{name:`literal`,value:`"ImpersonationOrPhishing"`},{name:`literal`,value:`"FakeWebsite"`},{name:`literal`,value:`"FakeSupplierOrInvoice"`},{name:`literal`,value:`"InvestmentScam"`},{name:`literal`,value:`"RomanceScam"`},{name:`literal`,value:`"Other"`}],required:!0}},{key:`description`,value:{name:`string`,required:!0}},{key:`discoveredAt`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0}},{key:`discoveryDetails`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0}},{key:`fraudsterChannels`,value:{name:`Array`,elements:[{name:`union`,raw:`"Email" | "Sms" | "Phone" | "Website" | "Application" | "Other"`,elements:[{name:`literal`,value:`"Email"`},{name:`literal`,value:`"Sms"`},{name:`literal`,value:`"Phone"`},{name:`literal`,value:`"Website"`},{name:`literal`,value:`"Application"`},{name:`literal`,value:`"Other"`}]}],raw:`FraudsterChannel[]`,required:!0}},{key:`sharedInformationWithFraudster`,value:{name:`Array`,elements:[{name:`union`,raw:`| "SwanPasscode"
| "PartnerPassword"
| "VerificationCode"
| "PersonalInformation"
| "CardDetails"
| "BankDetails"
| "Other"
| "None"`,elements:[{name:`literal`,value:`"SwanPasscode"`},{name:`literal`,value:`"PartnerPassword"`},{name:`literal`,value:`"VerificationCode"`},{name:`literal`,value:`"PersonalInformation"`},{name:`literal`,value:`"CardDetails"`},{name:`literal`,value:`"BankDetails"`},{name:`literal`,value:`"Other"`},{name:`literal`,value:`"None"`}]}],raw:`SharedInformationWithFraudster[]`,required:!0}},{key:`hasFiledPoliceComplaint`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!0}}]}},{name:`null`}],required:!0}},{key:`fraudCardDetails`,value:{name:`union`,raw:`FraudCardDetails | null`,elements:[{name:`signature`,type:`object`,raw:`{
  isLostOrStolen: boolean | null;
  lostOrStolenNoticedAt: string | null;
  hasContactedMerchant: boolean | null;
}`,signature:{properties:[{key:`isLostOrStolen`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!0}},{key:`lostOrStolenNoticedAt`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0}},{key:`hasContactedMerchant`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!0}}]}},{name:`null`}],required:!0}},{key:`fraudTransferDetails`,value:{name:`union`,raw:`FraudTransferDetails | null`,elements:[{name:`signature`,type:`object`,raw:`{
  hasContactedBankOrBeneficiary: boolean | null;
}`,signature:{properties:[{key:`hasContactedBankOrBeneficiary`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!0}}]}},{name:`null`}],required:!0}},{key:`victimAccountMembershipId`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0}},{key:`hasVictim`,value:{name:`boolean`,required:!0}},{key:`externalReference`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0}},{key:`supportingDocumentCollection`,value:{name:`signature`,type:`object`,raw:`{
  id: string;
  status: SupportingDocumentCollectionStatus;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`union`,raw:`| "WaitingForDocument"
| "PendingReview"
| "Approved"
| "Canceled"
| "Rejected"`,elements:[{name:`literal`,value:`"WaitingForDocument"`},{name:`literal`,value:`"PendingReview"`},{name:`literal`,value:`"Approved"`},{name:`literal`,value:`"Canceled"`},{name:`literal`,value:`"Rejected"`}],required:!0}}]},required:!0}},{key:`createdAt`,value:{name:`string`,required:!0}},{key:`updatedAt`,value:{name:`string`,required:!0}}]}},{name:`union`,raw:`| { kind: "rejection"; rejection: Rejection }
| { kind: "error"; error: unknown }`,elements:[{name:`signature`,type:`object`,raw:`{ kind: "rejection"; rejection: Rejection }`,signature:{properties:[{key:`kind`,value:{name:`literal`,value:`"rejection"`,required:!0}},{key:`rejection`,value:{name:`union`,raw:`| DisputeCaseTransactionsNotFoundRejection
| DisputeCaseTransactionsLimitExceededRejection
| DisputeCaseMultipleAccountsRejection
| DisputeCaseMultipleCardHoldersRejection
| DisputeCaseTransactionsNotReportableRejection
| DisputeCaseTransactionsOutsideReportingWindowRejection
| DisputeCaseDetailsNotApplicableRejection
| AccountMembershipNotFoundRejection`,elements:[{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseTransactionsNotFoundRejection";
  message: string;
  transactionIds: string[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseTransactionsNotFoundRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`transactionIds`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseTransactionsLimitExceededRejection";
  message: string;
  transactionCount: number;
  maxTransactionCount: number;
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseTransactionsLimitExceededRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`transactionCount`,value:{name:`number`,required:!0}},{key:`maxTransactionCount`,value:{name:`number`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseMultipleAccountsRejection";
  message: string;
  accountIds: string[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseMultipleAccountsRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`accountIds`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseMultipleCardHoldersRejection";
  message: string;
  accountMembershipIds: string[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseMultipleCardHoldersRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`accountMembershipIds`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseTransactionsNotReportableRejection";
  message: string;
  transactions: { transactionId: string; reason: DisputeCaseTransactionNotReportableReason }[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseTransactionsNotReportableRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`transactions`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ transactionId: string; reason: DisputeCaseTransactionNotReportableReason }`,signature:{properties:[{key:`transactionId`,value:{name:`string`,required:!0}},{key:`reason`,value:{name:`union`,raw:`| "TransactionTypeNotReportable"
| "TransactionStatusNotReportable"`,elements:[{name:`literal`,value:`"TransactionTypeNotReportable"`},{name:`literal`,value:`"TransactionStatusNotReportable"`}],required:!0}}]}}],raw:`{ transactionId: string; reason: DisputeCaseTransactionNotReportableReason }[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseTransactionsOutsideReportingWindowRejection";
  message: string;
  transactions: { transactionId: string; reportingWindowEndedAt: string }[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseTransactionsOutsideReportingWindowRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`transactions`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ transactionId: string; reportingWindowEndedAt: string }`,signature:{properties:[{key:`transactionId`,value:{name:`string`,required:!0}},{key:`reportingWindowEndedAt`,value:{name:`string`,required:!0}}]}}],raw:`{ transactionId: string; reportingWindowEndedAt: string }[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseDetailsNotApplicableRejection";
  message: string;
  fields: DisputeCaseFieldPath[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseDetailsNotApplicableRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`fields`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ path: string[] }`,signature:{properties:[{key:`path`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}}]}}],raw:`DisputeCaseFieldPath[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "AccountMembershipNotFoundRejection";
  message: string;
  id: string;
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"AccountMembershipNotFoundRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`id`,value:{name:`string`,required:!0}}]}}],required:!0}}]}},{name:`signature`,type:`object`,raw:`{ kind: "error"; error: unknown }`,signature:{properties:[{key:`kind`,value:{name:`literal`,value:`"error"`,required:!0}},{key:`error`,value:{name:`unknown`,required:!0}}]}}]}],raw:`Result<Value, FraudReportApiError<Rejection>>`}],raw:`Future<
  Result<Value, FraudReportApiError<Rejection>>
>`}},required:!0}},{key:`findDrafts`,value:{name:`signature`,type:`function`,raw:`(input: {
  accountId: string;
  transactionIds: string[];
}) => FraudReportApiResult<FraudReportCase[]>`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  accountId: string;
  transactionIds: string[];
}`,signature:{properties:[{key:`accountId`,value:{name:`string`,required:!0}},{key:`transactionIds`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}}]}},name:`input`}],return:{name:`Future`,elements:[{name:`Result`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  accountId: string;
  statusInfo: DisputeCaseStatusInfo;
  // Only the case's transactions the caller can view (\`reportedTransactions\`). Never send them
  // back as \`transactionIds\`: hidden ones would be dropped from the case.
  transactions: FraudReportTransaction[];
  fraudDetails: FraudDetails | null;
  fraudCardDetails: FraudCardDetails | null;
  fraudTransferDetails: FraudTransferDetails | null;
  // Null when there is no victim yet, or when the caller can't see it: check \`hasVictim\`.
  victimAccountMembershipId: string | null;
  hasVictim: boolean;
  externalReference: string | null;
  supportingDocumentCollection: {
    id: string;
    status: SupportingDocumentCollectionStatus;
  };
  createdAt: string;
  updatedAt: string;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`accountId`,value:{name:`string`,required:!0}},{key:`statusInfo`,value:{name:`union`,raw:`| { status: "Draft"; expiresAt: string }
| { status: "Expired"; expiredAt: string }
| { status: "Canceled"; canceledAt: string }
| { status: "Submitted"; submittedAt: string }`,elements:[{name:`signature`,type:`object`,raw:`{ status: "Draft"; expiresAt: string }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Draft"`,required:!0}},{key:`expiresAt`,value:{name:`string`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "Expired"; expiredAt: string }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Expired"`,required:!0}},{key:`expiredAt`,value:{name:`string`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "Canceled"; canceledAt: string }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Canceled"`,required:!0}},{key:`canceledAt`,value:{name:`string`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "Submitted"; submittedAt: string }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Submitted"`,required:!0}},{key:`submittedAt`,value:{name:`string`,required:!0}}]}}],required:!0}},{key:`transactions`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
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
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}],required:!0}},{key:`executionDate`,value:{name:`string`,required:!0}},{key:`counterparty`,value:{name:`string`,required:!0}},{key:`amount`,value:{name:`signature`,type:`object`,raw:`{ value: string; currency: string }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`currency`,value:{name:`string`,required:!0}}]},required:!0}}]}}],raw:`FraudReportTransaction[]`,required:!0}},{key:`fraudDetails`,value:{name:`union`,raw:`FraudDetails | null`,elements:[{name:`signature`,type:`object`,raw:`{
  reportedReason: FraudReason;
  reportedTypology: FraudTypology;
  description: string;
  discoveredAt: string | null;
  discoveryDetails: string | null;
  fraudsterChannels: FraudsterChannel[];
  sharedInformationWithFraudster: SharedInformationWithFraudster[];
  hasFiledPoliceComplaint: boolean | null;
}`,signature:{properties:[{key:`reportedReason`,value:{name:`union`,raw:`"Unauthorized" | "Manipulated"`,elements:[{name:`literal`,value:`"Unauthorized"`},{name:`literal`,value:`"Manipulated"`}],required:!0}},{key:`reportedTypology`,value:{name:`union`,raw:`| "FakeAdvisor"
| "ImpersonationOrPhishing"
| "FakeWebsite"
| "FakeSupplierOrInvoice"
| "InvestmentScam"
| "RomanceScam"
| "Other"`,elements:[{name:`literal`,value:`"FakeAdvisor"`},{name:`literal`,value:`"ImpersonationOrPhishing"`},{name:`literal`,value:`"FakeWebsite"`},{name:`literal`,value:`"FakeSupplierOrInvoice"`},{name:`literal`,value:`"InvestmentScam"`},{name:`literal`,value:`"RomanceScam"`},{name:`literal`,value:`"Other"`}],required:!0}},{key:`description`,value:{name:`string`,required:!0}},{key:`discoveredAt`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0}},{key:`discoveryDetails`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0}},{key:`fraudsterChannels`,value:{name:`Array`,elements:[{name:`union`,raw:`"Email" | "Sms" | "Phone" | "Website" | "Application" | "Other"`,elements:[{name:`literal`,value:`"Email"`},{name:`literal`,value:`"Sms"`},{name:`literal`,value:`"Phone"`},{name:`literal`,value:`"Website"`},{name:`literal`,value:`"Application"`},{name:`literal`,value:`"Other"`}]}],raw:`FraudsterChannel[]`,required:!0}},{key:`sharedInformationWithFraudster`,value:{name:`Array`,elements:[{name:`union`,raw:`| "SwanPasscode"
| "PartnerPassword"
| "VerificationCode"
| "PersonalInformation"
| "CardDetails"
| "BankDetails"
| "Other"
| "None"`,elements:[{name:`literal`,value:`"SwanPasscode"`},{name:`literal`,value:`"PartnerPassword"`},{name:`literal`,value:`"VerificationCode"`},{name:`literal`,value:`"PersonalInformation"`},{name:`literal`,value:`"CardDetails"`},{name:`literal`,value:`"BankDetails"`},{name:`literal`,value:`"Other"`},{name:`literal`,value:`"None"`}]}],raw:`SharedInformationWithFraudster[]`,required:!0}},{key:`hasFiledPoliceComplaint`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!0}}]}},{name:`null`}],required:!0}},{key:`fraudCardDetails`,value:{name:`union`,raw:`FraudCardDetails | null`,elements:[{name:`signature`,type:`object`,raw:`{
  isLostOrStolen: boolean | null;
  lostOrStolenNoticedAt: string | null;
  hasContactedMerchant: boolean | null;
}`,signature:{properties:[{key:`isLostOrStolen`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!0}},{key:`lostOrStolenNoticedAt`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0}},{key:`hasContactedMerchant`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!0}}]}},{name:`null`}],required:!0}},{key:`fraudTransferDetails`,value:{name:`union`,raw:`FraudTransferDetails | null`,elements:[{name:`signature`,type:`object`,raw:`{
  hasContactedBankOrBeneficiary: boolean | null;
}`,signature:{properties:[{key:`hasContactedBankOrBeneficiary`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!0}}]}},{name:`null`}],required:!0}},{key:`victimAccountMembershipId`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0}},{key:`hasVictim`,value:{name:`boolean`,required:!0}},{key:`externalReference`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0}},{key:`supportingDocumentCollection`,value:{name:`signature`,type:`object`,raw:`{
  id: string;
  status: SupportingDocumentCollectionStatus;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`union`,raw:`| "WaitingForDocument"
| "PendingReview"
| "Approved"
| "Canceled"
| "Rejected"`,elements:[{name:`literal`,value:`"WaitingForDocument"`},{name:`literal`,value:`"PendingReview"`},{name:`literal`,value:`"Approved"`},{name:`literal`,value:`"Canceled"`},{name:`literal`,value:`"Rejected"`}],required:!0}}]},required:!0}},{key:`createdAt`,value:{name:`string`,required:!0}},{key:`updatedAt`,value:{name:`string`,required:!0}}]}},{name:`union`,raw:`| { kind: "rejection"; rejection: Rejection }
| { kind: "error"; error: unknown }`,elements:[{name:`signature`,type:`object`,raw:`{ kind: "rejection"; rejection: Rejection }`,signature:{properties:[{key:`kind`,value:{name:`literal`,value:`"rejection"`,required:!0}},{key:`rejection`,value:{name:`union`,raw:`| DisputeCaseTransactionsNotFoundRejection
| DisputeCaseTransactionsLimitExceededRejection
| DisputeCaseMultipleAccountsRejection
| DisputeCaseMultipleCardHoldersRejection
| DisputeCaseTransactionsNotReportableRejection
| DisputeCaseTransactionsOutsideReportingWindowRejection
| DisputeCaseDetailsNotApplicableRejection
| AccountMembershipNotFoundRejection`,elements:[{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseTransactionsNotFoundRejection";
  message: string;
  transactionIds: string[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseTransactionsNotFoundRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`transactionIds`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseTransactionsLimitExceededRejection";
  message: string;
  transactionCount: number;
  maxTransactionCount: number;
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseTransactionsLimitExceededRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`transactionCount`,value:{name:`number`,required:!0}},{key:`maxTransactionCount`,value:{name:`number`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseMultipleAccountsRejection";
  message: string;
  accountIds: string[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseMultipleAccountsRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`accountIds`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseMultipleCardHoldersRejection";
  message: string;
  accountMembershipIds: string[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseMultipleCardHoldersRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`accountMembershipIds`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseTransactionsNotReportableRejection";
  message: string;
  transactions: { transactionId: string; reason: DisputeCaseTransactionNotReportableReason }[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseTransactionsNotReportableRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`transactions`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ transactionId: string; reason: DisputeCaseTransactionNotReportableReason }`,signature:{properties:[{key:`transactionId`,value:{name:`string`,required:!0}},{key:`reason`,value:{name:`union`,raw:`| "TransactionTypeNotReportable"
| "TransactionStatusNotReportable"`,elements:[{name:`literal`,value:`"TransactionTypeNotReportable"`},{name:`literal`,value:`"TransactionStatusNotReportable"`}],required:!0}}]}}],raw:`{ transactionId: string; reason: DisputeCaseTransactionNotReportableReason }[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseTransactionsOutsideReportingWindowRejection";
  message: string;
  transactions: { transactionId: string; reportingWindowEndedAt: string }[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseTransactionsOutsideReportingWindowRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`transactions`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ transactionId: string; reportingWindowEndedAt: string }`,signature:{properties:[{key:`transactionId`,value:{name:`string`,required:!0}},{key:`reportingWindowEndedAt`,value:{name:`string`,required:!0}}]}}],raw:`{ transactionId: string; reportingWindowEndedAt: string }[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "DisputeCaseDetailsNotApplicableRejection";
  message: string;
  fields: DisputeCaseFieldPath[];
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"DisputeCaseDetailsNotApplicableRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`fields`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ path: string[] }`,signature:{properties:[{key:`path`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}}]}}],raw:`DisputeCaseFieldPath[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  __typename: "AccountMembershipNotFoundRejection";
  message: string;
  id: string;
}`,signature:{properties:[{key:`__typename`,value:{name:`literal`,value:`"AccountMembershipNotFoundRejection"`,required:!0}},{key:`message`,value:{name:`string`,required:!0}},{key:`id`,value:{name:`string`,required:!0}}]}}],required:!0}}]}},{name:`signature`,type:`object`,raw:`{ kind: "error"; error: unknown }`,signature:{properties:[{key:`kind`,value:{name:`literal`,value:`"error"`,required:!0}},{key:`error`,value:{name:`unknown`,required:!0}}]}}]}],raw:`Result<Value, FraudReportApiError<Rejection>>`}],raw:`Future<
  Result<Value, FraudReportApiError<Rejection>>
>`}},required:!0}},{key:`generateUpload`,value:{name:`signature`,type:`function`,raw:`(input: {
  supportingDocumentCollectionId: string;
  fileName: string;
  purpose: FraudReportDocumentPurpose;
}) => Future<Result<UploadOutputWithId<UploadOutput>, unknown>>`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  supportingDocumentCollectionId: string;
  fileName: string;
  purpose: FraudReportDocumentPurpose;
}`,signature:{properties:[{key:`supportingDocumentCollectionId`,value:{name:`string`,required:!0}},{key:`fileName`,value:{name:`string`,required:!0}},{key:`purpose`,value:{name:`union`,raw:`| "PoliceReport"
| "FraudEvidence"
| "DisputeCorrespondence"
| "Other"`,elements:[{name:`literal`,value:`"PoliceReport"`},{name:`literal`,value:`"FraudEvidence"`},{name:`literal`,value:`"DisputeCorrespondence"`},{name:`literal`,value:`"Other"`}],required:!0}}]}},name:`input`}],return:{name:`Future`,elements:[{name:`Result`,elements:[{name:`signature`,type:`object`,raw:`{ id: string; upload: UploadOutput }`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`upload`,value:{name:`signature`,type:`object`,raw:`{ url: string; fields: { key: string; value: string }[] }`,signature:{properties:[{key:`url`,value:{name:`string`,required:!0}},{key:`fields`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ key: string; value: string }`,signature:{properties:[{key:`key`,value:{name:`string`,required:!0}},{key:`value`,value:{name:`string`,required:!0}}]}}],raw:`{ key: string; value: string }[]`,required:!0}}]},required:!0}}]}},{name:`unknown`}],raw:`Result<UploadOutputWithId<UploadOutput>, unknown>`}],raw:`Future<Result<UploadOutputWithId<UploadOutput>, unknown>>`}},required:!0}},{key:`uploadFile`,value:{name:`signature`,type:`function`,raw:`(
  config: UploadFileInput<UploadOutput>,
) => Future<Result<Response<string>, NetworkError | TimeoutError>>`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  id: string;
  upload: UploadOutput;
  file: File;
  onProgress: (progress: number) => void;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`upload`,value:{name:`signature`,type:`object`,raw:`{ url: string; fields: { key: string; value: string }[] }`,signature:{properties:[{key:`url`,value:{name:`string`,required:!0}},{key:`fields`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ key: string; value: string }`,signature:{properties:[{key:`key`,value:{name:`string`,required:!0}},{key:`value`,value:{name:`string`,required:!0}}]}}],raw:`{ key: string; value: string }[]`,required:!0}}]},required:!0}},{key:`file`,value:{name:`File`,required:!0}},{key:`onProgress`,value:{name:`signature`,type:`function`,raw:`(progress: number) => void`,signature:{arguments:[{type:{name:`number`},name:`progress`}],return:{name:`void`}},required:!0}}]}},name:`config`}],return:{name:`Future`,elements:[{name:`Result`,elements:[{name:`Response`,elements:[{name:`string`}],raw:`Response<string>`},{name:`union`,raw:`NetworkError | TimeoutError`,elements:[{name:`NetworkError`},{name:`TimeoutError`}]}],raw:`Result<Response<string>, NetworkError | TimeoutError>`}],raw:`Future<Result<Response<string>, NetworkError | TimeoutError>>`}},required:!1}},{key:`removeFile`,value:{name:`signature`,type:`function`,raw:`(file: SwanFile) => Future<Result<unknown, unknown>>`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  id: string;
  statusInfo: SwanFileStatusInfo;
  name: string;
  url?: string;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`statusInfo`,value:{name:`union`,raw:`| { status: "Uploading"; progress: number }
| { status: "Uploaded" }
| { status: "UploadFailed" }
| { status: "Pending" }
| { status: "Validated" }
| {
    status: "Refused";
    reason?: string;
    reasonCode: string;
  }`,elements:[{name:`signature`,type:`object`,raw:`{ status: "Uploading"; progress: number }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Uploading"`,required:!0}},{key:`progress`,value:{name:`number`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "Uploaded" }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Uploaded"`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "UploadFailed" }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"UploadFailed"`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "Pending" }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Pending"`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "Validated" }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Validated"`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  status: "Refused";
  reason?: string;
  reasonCode: string;
}`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Refused"`,required:!0}},{key:`reason`,value:{name:`string`,required:!1}},{key:`reasonCode`,value:{name:`string`,required:!0}}]}}],required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`url`,value:{name:`string`,required:!1}}]}},name:`file`}],return:{name:`Future`,elements:[{name:`Result`,elements:[{name:`unknown`},{name:`unknown`}],raw:`Result<unknown, unknown>`}],raw:`Future<Result<unknown, unknown>>`}},required:!0}}]}},{name:`union`,raw:`"generateUpload" | "uploadFile" | "removeFile"`,elements:[{name:`literal`,value:`"generateUpload"`},{name:`literal`,value:`"uploadFile"`},{name:`literal`,value:`"removeFile"`}]}],raw:`Pick<FraudReportApi, "generateUpload" | "uploadFile" | "removeFile">`},description:``},accountMemberships:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  name: string;
  email?: string;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`email`,value:{name:`string`,required:!1}}]}}],raw:`FraudReportAccountMembership[]`},description:``},accountMembershipsLoadFailed:{required:!1,tsType:{name:`boolean`},description:``},onRetryAccountMemberships:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},currentAccountMembership:{required:!0,tsType:{name:`Option`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  name: string;
  email?: string;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`email`,value:{name:`string`,required:!1}}]}}],raw:`Option<FraudReportAccountMembership>`},description:``},renderPicker:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(props: FraudReportTransactionPickerProps) => ReactNode`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  visible: boolean;
  selected: FraudReportTransaction[];
  onConfirm: (transactions: FraudReportTransaction[]) => void;
  onClose: () => void;
}`,signature:{properties:[{key:`visible`,value:{name:`boolean`,required:!0}},{key:`selected`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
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
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}],required:!0}},{key:`executionDate`,value:{name:`string`,required:!0}},{key:`counterparty`,value:{name:`string`,required:!0}},{key:`amount`,value:{name:`signature`,type:`object`,raw:`{ value: string; currency: string }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`currency`,value:{name:`string`,required:!0}}]},required:!0}}]}}],raw:`FraudReportTransaction[]`,required:!0}},{key:`onConfirm`,value:{name:`signature`,type:`function`,raw:`(transactions: FraudReportTransaction[]) => void`,signature:{arguments:[{type:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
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
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}],required:!0}},{key:`executionDate`,value:{name:`string`,required:!0}},{key:`counterparty`,value:{name:`string`,required:!0}},{key:`amount`,value:{name:`signature`,type:`object`,raw:`{ value: string; currency: string }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`currency`,value:{name:`string`,required:!0}}]},required:!0}}]}}],raw:`FraudReportTransaction[]`},name:`transactions`}],return:{name:`void`}},required:!0}},{key:`onClose`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!0}}]}},name:`props`}],return:{name:`ReactNode`}}},description:``},renderTransactionLink:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(transaction: FraudReportTransaction) => ReactElement`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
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
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}],required:!0}},{key:`executionDate`,value:{name:`string`,required:!0}},{key:`counterparty`,value:{name:`string`,required:!0}},{key:`amount`,value:{name:`signature`,type:`object`,raw:`{ value: string; currency: string }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`currency`,value:{name:`string`,required:!0}}]},required:!0}}]}},name:`transaction`}],return:{name:`ReactElement`}}},description:``},stepUrl:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{
  // The step's segment in the app's URL, as its route reads it: undefined on the intro
  urlStep: string | undefined;
  // The case ID in the app's URL, as its route reads it: undefined until the first save
  disputeCaseId: string | undefined;
  // The app's URL for a step's segment and a case ID
  getStepUrl: (urlStep: string | undefined, disputeCaseId: string | undefined) => string;
}`,signature:{properties:[{key:`urlStep`,value:{name:`union`,raw:`string | undefined`,elements:[{name:`string`},{name:`undefined`}],required:!0}},{key:`disputeCaseId`,value:{name:`union`,raw:`string | undefined`,elements:[{name:`string`},{name:`undefined`}],required:!0}},{key:`getStepUrl`,value:{name:`signature`,type:`function`,raw:`(urlStep: string | undefined, disputeCaseId: string | undefined) => string`,signature:{arguments:[{type:{name:`union`,raw:`string | undefined`,elements:[{name:`string`},{name:`undefined`}]},name:`urlStep`},{type:{name:`union`,raw:`string | undefined`,elements:[{name:`string`},{name:`undefined`}]},name:`disputeCaseId`}],return:{name:`string`}},required:!0}}]}},description:``}}}})))()}var Dt,Ot;function kt(){return(kt=e((()=>{Dt=Object.prototype.hasOwnProperty,Ot=(e,t)=>{if(Object.is(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;let n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(let r of n)if(!Dt.call(t,r)||!Ot(e[r],t[r]))return!1;return!0}})))()}var At,jt;function Mt(){return(Mt=e((()=>{r(),f(),He(),ve(),At=(e,t)=>e.filter(e=>e.accountId===t).match({None:()=>u.Error(`NotFound`),Some:e=>d(e.statusInfo.status).returnType().with(`Draft`,()=>u.Ok(e)).with(`Expired`,`Canceled`,`Submitted`,e=>u.Error(e)).exhaustive()}),jt=(e,t)=>{let n=Ve(e),r=We(n),i=O(e),a=i.indexOf(r);return{step:t.filter(e=>{let t=i.indexOf(e);return e!==`Intro`&&t!==-1&&t<=a}).getOr(n),furthestStep:r}}})))()}var Nt;function Pt(){return(Pt=e((()=>{Ne(),ze(),Nt=({transactions:e,fraudDetails:t,fraudCardDetails:n,fraudTransferDetails:r,victimAccountMembershipId:i,externalReference:a})=>({transactions:e,victimAccountMembershipId:i??void 0,reportedReason:t?.reportedReason,reportedTypology:t?.reportedTypology,description:t?.description,discoveredAt:t?.discoveredAt??void 0,discoveryDetails:t?.discoveryDetails??void 0,fraudsterChannels:Ue(t?.fraudsterChannels).toUndefined(),sharedInformationWithFraudster:Ue(t?.sharedInformationWithFraudster).toUndefined(),sharedInformationAnswer:je(t?.sharedInformationWithFraudster).answer,hasFiledPoliceComplaint:t?.hasFiledPoliceComplaint===!0||void 0,isLostOrStolen:n?.isLostOrStolen??void 0,lostOrStolenNoticedAt:n?.lostOrStolenNoticedAt??void 0,hasContactedMerchant:n?.hasContactedMerchant===!0||void 0,hasContactedBankOrBeneficiary:r?.hasContactedBankOrBeneficiary===!0||void 0,externalReference:a??void 0})})))()}var Ft,It,Lt,Rt,zt,Bt;function Vt(){return(Vt=e((()=>{r(),f(),ye(),Ft=[`Victim`,`Transactions`,`Incident`,...ge],It=(e,{detailsSteps:t})=>t.includes(e)?e:d(e).returnType().with(`Fraudster`,()=>`Incident`).with(`Card`,`Transfer`,()=>`Transactions`).exhaustive(),Lt=({path:e},t)=>d(e).returnType().with([`victimAccountMembershipId`],()=>o.Some(`Victim`)).with([`transactionIds`],()=>o.Some(`Transactions`)).with([`fraudDetails`,i.union(`fraudsterChannels`,`sharedInformationWithFraudster`)],()=>o.Some(It(`Fraudster`,t))).with([`fraudDetails`],[`fraudDetails`,i.union(`reportedReason`,`reportedTypology`,`description`,`discoveredAt`,`discoveryDetails`)],()=>o.Some(`Incident`)).with([`fraudCardDetails`],[`fraudCardDetails`,i.union(`isLostOrStolen`,`lostOrStolenNoticedAt`)],()=>o.Some(It(`Card`,t))).otherwise(()=>o.None()),Rt=(e,t)=>{let n=s(e,e=>Lt(e,t));return Ft.find(e=>n.includes(e))??`Rejected`},zt=(e,{selectedTransactionIds:t})=>{let n=new Set(e.map(({transactionId:e})=>e));return t.some(e=>n.has(e))&&t.some(e=>!n.has(e))},Bt=(e,t)=>d(e).returnType().with({__typename:`AccountMembershipNotFoundRejection`},()=>t.canReportForOthers?`Victim`:`Rejected`).with({__typename:i.union(`DisputeCaseTransactionsNotFoundRejection`,`DisputeCaseTransactionsNotReportableRejection`,`DisputeCaseTransactionsLimitExceededRejection`,`DisputeCaseMultipleAccountsRejection`,`DisputeCaseMultipleCardHoldersRejection`,`DisputeCaseDetailsNotApplicableRejection`)},()=>`Transactions`).with({__typename:`DisputeCaseIncompleteRejection`},({missingFields:e})=>Rt(e,t)).with({__typename:`DisputeCaseWrongStatusRejection`,currentStatus:`Submitted`},()=>`Submitted`).with({__typename:i.union(`DisputeCaseTransactionsAlreadyReportedRejection`,`DisputeCaseTransactionsOutsideReportingWindowRejection`),transactions:i.when(e=>zt(e,t))},()=>`Transactions`).with({__typename:i.union(`DisputeCaseTransactionsAlreadyReportedRejection`,`DisputeCaseTransactionsOutsideReportingWindowRejection`,`DisputeCaseWrongStatusRejection`,`DisputeCaseNotFoundRejection`)},()=>`Rejected`).exhaustive()})))()}var M,N,P,Ht,Ut,Wt,Gt,Kt,qt,Jt,Yt,Xt,Zt,Qt,$t;function en(){return(en=e((()=>{r(),kt(),M=t(),f(),Se(),Mt(),Pt(),_e(),Vt(),He(),bt(),ve(),ze(),lt(),N={step:`Intro`,furthestStep:`Intro`,movedBy:`Flow`,values:{transactions:[]},savedCase:o.None(),savedTransactionIds:[],saving:!1,error:o.None(),resumable:n.NotAsked(),failedCall:o.None(),uploadingGroups:[],opening:n.NotAsked()},P=e=>e.map(()=>o.None()),Ht=e=>e.resumable.toOption().flatMap(e=>e),Ut=5e3,Wt=15e3,Gt=e=>e===`Submitted`||e===`Rejected`,Kt=e=>e.opening.match({NotAsked:()=>!1,Loading:()=>!0,Done:e=>e.isError()}),qt=e=>e.opening.toOption().flatMap(e=>e.match({Ok:()=>o.None(),Error:o.Some})).toUndefined(),Jt=(e,t,n,r,i)=>{let a=d(n).returnType().with({kind:`rejection`},({rejection:e})=>Bt(e,{detailsSteps:xe(t),selectedTransactionIds:Re(t),canReportForOthers:i})).with({kind:`error`},()=>e.step).exhaustive();return{step:a,error:a===`Submitted`?o.None():o.Some({error:n,call:r})}},Yt=(e,t)=>{let n=O(t);return o.fromUndefined(n[n.indexOf(e)+1]).getOr(e)},Xt=(e,t,n)=>{if(!Ot(t,e.values))return n;let r=O(t);return r.indexOf(e.furthestStep)>r.indexOf(n)?e.furthestStep:n},Zt=(e,t)=>{let n=Nt(e);return{...t(n),movedBy:`Flow`,values:n,savedCase:o.Some(e),savedTransactionIds:Re(n),error:o.None()}},Qt=(e,t)=>d(e).returnType().with(`Intro`,()=>o.Some({type:`Started`})).with(`Victim`,`Transactions`,`Incident`,`Card`,`Transfer`,`Fraudster`,`Documents`,e=>o.Some({type:`StepDone`,step:e})).with(`Review`,()=>be(t.transactions).map(e=>({type:`Submitted`,rail:e}))).with(`Submitted`,`Rejected`,()=>o.None()).exhaustive(),$t=({api:e,onExit:t,onEvent:r,resumeFrom:i,openCase:a,canReportForOthers:s})=>{let c=e.getCase==null?void 0:a,[l,f]=(0,M.useState)(()=>c==null?i==null?N:{...N,resumable:n.Loading()}:{...N,opening:n.Loading()}),p=(0,M.useRef)(!1),m=(0,M.useRef)(!1),h=(0,M.useRef)(t),g=(0,M.useRef)(r),_=(0,M.useRef)(!1),v=(0,M.useRef)({api:e,resumeFrom:i,openCase:c}),y=(0,M.useRef)(o.None());(0,M.useLayoutEffect)(()=>{h.current=t,g.current=r}),(0,M.useEffect)(()=>(m.current=!0,()=>{m.current=!1}),[]),(0,M.useEffect)(()=>{let{api:e,resumeFrom:t,openCase:r}=v.current;if(t==null||r!=null)return;let i=e.findDrafts(t),a=e=>{f(t=>({...t,resumable:t.resumable.isLoading()?n.Done(e):t.resumable}))},s=setTimeout(()=>{i.cancel(),a(o.None())},Ut);return i.onResolve(e=>{clearTimeout(s),a(e.toOption().flatMap(e=>o.fromUndefined(e[0])))}),()=>{clearTimeout(s),i.cancel()}},[]);let b=(0,M.useCallback)(()=>{let{api:e,openCase:t}=v.current,{getCase:r}=e;if(t==null||r==null)return;y.current.tapSome(e=>e());let i=r({disputeCaseId:t.disputeCaseId}),a=e=>f(t=>({...t,opening:n.Done(u.Error(e))})),s=setTimeout(()=>{i.cancel(),y.current=o.None(),a(`LoadFailed`)},Wt);y.current=o.Some(()=>{clearTimeout(s),i.cancel()}),i.onResolve(e=>{clearTimeout(s),y.current=o.None(),e.mapError(()=>`LoadFailed`).flatMap(e=>At(e,t.accountId)).match({Ok:e=>{_.current=!0,f(r=>({...r,...Zt(e,e=>jt(e,vt(t.urlStep))),opening:n.Done(u.Ok(null))}))},Error:a})})},[]);(0,M.useEffect)(()=>(b(),()=>{y.current.tapSome(e=>e())}),[b]);let ee=(0,M.useCallback)(()=>{qt(l)===`LoadFailed`&&(f(e=>({...e,opening:n.Loading()})),b())},[b,l]),te=(0,M.useCallback)(()=>{let e=qt(l);return e!==`Expired`&&e!==`Canceled`?!1:(f(N),!0)},[l]);(0,M.useLayoutEffect)(()=>{p.current=l.saving},[l]);let x=(0,M.useCallback)((t,n)=>d(t).returnType().with(`Intro`,`Victim`,`Documents`,`Submitted`,`Rejected`,()=>o.None()).with(`Transactions`,`Incident`,`Card`,`Transfer`,`Fraudster`,()=>o.Some(l.savedCase.match({None:()=>e.draft(Le(n)),Some:t=>e.update(Be({disputeCaseId:t.id,values:n,savedTransactionIds:l.savedTransactionIds}))}))).with(`Review`,()=>l.savedCase.map(({id:t})=>e.submit({disputeCaseId:t}))).exhaustive(),[e,l]),S=(0,M.useCallback)((e,t,n)=>{let r=Re(t),i=Yt(e,t);p.current=!0,f(e=>({...e,values:t,saving:!0,error:o.None()})),n.onResolve(n=>{n.match({Ok:n=>{f(e=>({...e,savedCase:o.Some(n),savedTransactionIds:r,saving:!1,step:i,furthestStep:Xt(l,t,i),movedBy:`User`,failedCall:o.None()})),Qt(e,t).tapSome(e=>g.current?.(e))},Error:n=>{let r=Jt(l,t,n,e===`Review`?`Submit`:`Save`,s);f(i=>({...i,saving:!1,failedCall:o.Some({step:e,values:t}),movedBy:`Flow`,furthestStep:n.kind===`rejection`?r.step:Xt(l,t,e),...r})),l.step!==`Rejected`&&r.step===`Rejected`&&n.kind===`rejection`&&g.current?.({type:`Rejected`,rejection:n.rejection.__typename})}})})},[s,l]),C=(0,M.useCallback)((e={})=>{if(p.current||l.saving||l.uploadingGroups.length>0||Gt(l.step)||Kt(l)||l.step===`Intro`&&l.resumable.isLoading()||l.step===`Review`&&l.savedCase.isNone())return;let t={...l.values,...e},{changed:n,kept:r}=dt({transactions:t.transactions,previousVictimAccountMembershipId:l.values.victimAccountMembershipId,victimAccountMembershipId:e.victimAccountMembershipId}),i=n?{...t,transactions:r,...we}:t;x(l.step,i).match({None:()=>{let e=Yt(l.step,i);f(t=>({...t,values:i,step:e,furthestStep:Xt(l,i,e),movedBy:`User`,error:o.None(),resumable:P(t.resumable)})),Qt(l.step,i).filter(({type:e})=>e!==`Started`||!_.current).tapSome(e=>g.current?.(e)),_.current=!0},Some:e=>S(l.step,i,e)})},[x,S,l]),w=(0,M.useCallback)(()=>!p.current&&!l.saving&&l.uploadingGroups.length===0&&!Gt(l.step)&&!Kt(l),[l]),T=(0,M.useCallback)(e=>{f(t=>({...t,step:e,movedBy:`User`,error:o.None()}))},[]),ne=(0,M.useCallback)(()=>{if(!w())return;let e=O(l.values);o.fromUndefined(e[e.indexOf(l.step)-1]).tapSome(T)},[w,T,l]),re=(0,M.useCallback)(e=>{if(!w()||e===`Intro`||e===l.step)return!1;let t=O(l.values),n=t.indexOf(e);return n===-1||n>t.indexOf(l.furthestStep)?!1:(T(e),!0)},[w,T,l]),ie=(0,M.useCallback)((e,t)=>{f(n=>{let r=n.uploadingGroups.filter(t=>t!==e),i=t?[...r,e]:r;return i.length===n.uploadingGroups.length?n:{...n,uploadingGroups:i}})},[]),E=(0,M.useCallback)(()=>{y.current.tapSome(e=>e()),y.current=o.None(),m.current&&(f(N),h.current())},[]),D=(0,M.useCallback)(({cancelCase:e,disputeCaseId:t})=>{p.current=!0,f(e=>({...e,saving:!0,error:o.None()})),e({disputeCaseId:t}).onResolve(e=>{e.match({Ok:E,Error:e=>d(e).with({kind:`rejection`},()=>{let t=Jt(l,l.values,e,`Cancel`,s);t.step===`Submitted`?f(e=>({...e,saving:!1,movedBy:`Flow`,furthestStep:t.step,...t})):E()}).with({kind:`error`},()=>{f(t=>({...t,saving:!1,error:o.Some({error:e,call:`Cancel`})}))}).exhaustive()})})},[s,E,l]),ae=(0,M.useCallback)(()=>{if(p.current||l.saving)return;let t=Gt(l.step)?o.None():l.savedCase.map(({id:e})=>e);o.allFromDict({cancelCase:o.fromUndefined(e.cancel),disputeCaseId:t}).match({None:E,Some:D})},[e,E,D,l]),oe=(0,M.useCallback)(()=>{p.current||l.saving||l.step!==`Rejected`||l.failedCall.tapSome(({step:e,values:t})=>{x(e,t).tapSome(n=>S(e,t,n))})},[x,S,l]),se=(0,M.useCallback)(()=>{p.current||l.saving||l.step!==`Intro`||Ht(l).tapSome(e=>{_.current=!0,f(t=>({...t,...Zt(e,e=>{let t=Ve(e,v.current.resumeFrom?.transactionIds);return{step:t,furthestStep:We(t)}}),resumable:P(t.resumable)}))})},[l]),ce=(0,M.useCallback)(()=>{p.current||l.saving||l.step!==`Intro`||Ht(l).tapSome(t=>{e.cancel==null?f(e=>({...e,error:o.None(),resumable:P(e.resumable)})):(p.current=!0,f(e=>({...e,saving:!0,error:o.None()})),e.cancel({disputeCaseId:t.id}).onResolve(e=>{f(n=>{let r={resumable:P(n.resumable)};return{...n,saving:!1,...e.match({Ok:()=>r,Error:e=>{let n=Jt(l,l.values,e,`Cancel`,s);return d(e).returnType().with({kind:`rejection`},()=>n.step===`Submitted`?{...n,...r,savedCase:o.Some(t),movedBy:`Flow`,furthestStep:n.step}:r).with({kind:`error`},()=>({error:o.Some({error:e,call:`Cancel`})})).exhaustive()}})}})}))})},[e,s,l]);return{step:l.step,movedBy:l.movedBy,detailsSteps:xe(l.values),values:l.values,disputeCaseId:l.savedCase.map(({id:e})=>e),supportingDocumentCollectionId:l.savedCase.map(({supportingDocumentCollection:e})=>e.id),saving:l.saving,error:l.error.map(({error:e})=>e),errorCall:l.error.map(({call:e})=>e),uploading:l.uploadingGroups.length>0,next:C,previous:ne,goTo:re,setUploading:ie,cancel:ae,retry:oe,canReportForOthers:s,resumable:l.resumable,resume:se,startOver:ce,isOpening:Kt(l),openingFailure:qt(l),retryOpening:ee,startNew:te}}})))()}var F,I,L,tn,R,z,B,nn,V,rn,H,an,U,W,on,sn,G,cn,K,ln,q,J,Y,X,Z,Q,un,dn,fn,pn,mn,hn,gn,_n,vn,yn,bn,xn,Sn,Cn,wn,$,Tn,En,Dn,On,kn,An,jn,Mn,Nn,Pn,Fn,In,Ln,Rn;function zn(){return(zn=e((()=>{r(),v(),se(),F=t(),p(),g(),Et(),fe(),en(),ht(),bt(),le(),I=a(),{expect:L,fn:tn,userEvent:R,waitFor:z,within:B}=__STORYBOOK_MODULE_TEST__,nn={title:`Fraud report/FraudReport`,component:Tt},V=`account-1`,rn=_.create({mobile:{maxWidth:390},short:{height:400,overflow:`scroll`},desktop:{width:1e3}}),H={id:`member-1`,name:`Julia Fox`},an={id:`member-2`,name:`Nicolas Martin`},U=mt(`abe8df9b-1877-46ac-8535-ed01d88be739`,`SepaCreditTransferOut`,{counterparty:`REWE`,executionDate:`2026-11-04T12:00:00.000Z`,amount:{value:`3010.99`,currency:`EUR`}}),W=mt(`79a640cb-6223-423c-8321-4192f73f668b`,`SepaInstantCreditTransferOut`,{counterparty:`Lidl`,executionDate:`2026-11-03T12:00:00.000Z`,amount:{value:`9434.69`,currency:`EUR`}}),on=mt(`5c1f0e7a-3d2b-4a8e-9f61-2b7c4d9e8a10`,`CardOutDebit`,{counterparty:`Edeka`,executionDate:`2026-11-02T12:00:00.000Z`,amount:{value:`58.20`,currency:`EUR`}}),sn=[U,W].map(e=>({transaction:e,cardAccountMembershipId:null,alreadyReported:!1})),G=(e={})=>gt({transactions:[{id:U.id,type:`SepaCreditTransferOut`,accountId:V},{id:W.id,type:`SepaInstantCreditTransferOut`,accountId:V}],accountMemberships:[H,an].map(({id:e})=>({id:e,accountId:V})),...e}),cn=e=>{let t=ae(),[{base:n,search:r}]=(0,F.useState)(()=>({base:window.location.pathname.replace(/\/$/,``),search:window.location.search}));(0,F.useEffect)(()=>e?()=>D(`${n}${r}`):void 0,[n,e,r]);let i=`${n}/fraud-report`,a=t.raw.path===i||t.raw.path.startsWith(`${i}/`),{disputeCaseId:o,urlStep:s}=yt(a?t.raw.path.slice(i.length+1).split(`/`).filter(e=>e!==``):[]);return e?{urlStep:s,disputeCaseId:o,getStepUrl:(e,t)=>`${[i,t,e].filter(e=>e!=null).join(`/`)}${r}`}:void 0},K=({makeApi:e,pickerRows:t=sn,canReportForOthers:n=!1,asOperator:r=!1,accountMembershipsLoadFailed:i,onRetryAccountMemberships:a,withStepUrl:s=!1})=>{let[c]=(0,F.useState)(e),l=cn(s),[u,d]=(0,F.useState)(!1),[f,p]=(0,F.useState)(`Desc`),m=$t({api:c,onExit:()=>d(!0),canReportForOthers:n});return u?null:(0,I.jsx)(y,{variant:`live`,children:(0,I.jsx)(Tt,{flow:m,api:c,accountMemberships:i===!0?[]:[H,an],accountMembershipsLoadFailed:i,onRetryAccountMemberships:a,currentAccountMembership:r?o.None():o.Some(H),renderPicker:e=>(0,I.jsx)(he,{...e,rows:pt(t,f),victimAccountMembershipId:m.values.victimAccountMembershipId,onSortChange:p}),stepUrl:l})})},ln=()=>(0,I.jsx)(ue,{title:`Fraud report`,description:[`The whole flow, from the intro to the confirmation, on the fake adapter`],children:(0,I.jsx)(ce,{title:`Report for yourself`,children:(0,I.jsx)(K,{makeApi:()=>G({delay:300})})})}),q=e=>(0,I.jsx)(K,{...e}),J=(e,t)=>e.findByRole(`heading`,{name:t}),Y=async(e,t,n,r=`Continue`)=>(await t.click(e.getByRole(`button`,{name:r})),J(e,n)),X=(e,t)=>z(()=>L(e.getByRole(`button`,{name:t})).toHaveAttribute(`aria-busy`,`true`)),Z=async(e,t,{withLidl:n=!1}={})=>{let r=B(document.body);await t.click(e.getByRole(`button`,{name:`Select transactions`})),await t.click(await r.findByRole(`checkbox`,{name:/^Select REWE/})),n&&await t.click(r.getByRole(`checkbox`,{name:/^Select Lidl/})),await t.click(r.getByRole(`button`,{name:`Confirm selection`})),await z(()=>L(r.queryByRole(`button`,{name:`Confirm selection`})).toBeNull())},Q=async(e,{checkLoading:t=!1,forNicolas:n=!1,withLidl:r=!1}={})=>{let i=R.setup({pointerEventsCheck:0}),a=B(document.body);await i.click(e.getByRole(`button`,{name:`Start`}));let o=await J(e,n?`Choose who this report is for`:`Confirm who this report is for`);await z(()=>L(o).toHaveFocus()),n?(await i.click(e.getByText(`No`)),await i.click(await e.findByRole(`button`,{name:/Who are you reporting for\?/})),await i.click(await a.findByRole(`option`,{name:/Nicolas Martin/}))):await L(e.getByText(`Julia Fox`)).toBeVisible();let s=await Y(e,i,`Select transactions to report`);await z(()=>L(s).toHaveFocus()),await Z(e,i,{withLidl:r}),await i.click(e.getByRole(`button`,{name:`Continue`})),t&&await X(e,`Continue`),await J(e,`Describe what happened`),await i.click(e.getByText(`No`)),await i.type(e.getByRole(`textbox`,{name:`What happened`}),`Payments I didn't make`),await i.click(e.getByRole(`button`,{name:`Type of fraud`}));let[c]=a.getAllByRole(`option`);c!=null&&await i.click(c),await Y(e,i,`Select who you informed about the fraud`),await Y(e,i,`Add supporting documents`),await i.upload(e.getByLabelText(/Police report/),new File([`file`],`police_report.pdf`,{type:`application/pdf`})),await L(await e.findByText(`police_report.pdf`)).toBeVisible();let l=await Y(e,i,`Check your report`,`Review report`);return await z(()=>L(l).toHaveFocus()),i},un={args:{makeApi:()=>G()},parameters:{a11y:{test:`off`}},render:q,play:async({canvas:e})=>{let t=await Q(e);await L(e.getByText(`Julia Fox`)).toBeVisible(),await L(e.getByText(`Payments I didn't make`)).toBeVisible(),await L(e.getByRole(`heading`,{level:3,name:/^Uploaded documents/})).toHaveTextContent(/^Uploaded documents\s*1$/),await t.click(e.getByRole(`button`,{name:/^Uploaded documents/})),await z(()=>L(e.getByText(`police_report.pdf`)).toBeVisible()),await Y(e,t,`Add supporting documents`,`Previous`),await L(await e.findByText(`police_report.pdf`)).toBeVisible(),await Y(e,t,`Check your report`,`Review report`),await L(e.getByText(/^\d+\. Confirmation$/)).toBeVisible();let n=await Y(e,t,`Report submitted`,`Submit report`);await z(()=>L(n).toHaveFocus()),await L(e.queryByText(/^\d+\. Confirmation$/)).toBeNull()}},dn={args:{makeApi:()=>G({delay:300}),withStepUrl:!0},parameters:{a11y:{test:`off`}},render:e=>(0,I.jsx)(l,{style:rn.desktop,children:(0,I.jsx)(K,{...e})}),play:async({canvas:e})=>{let t=R.setup({pointerEventsCheck:0}),n=B(document.body);await t.click(e.getByRole(`button`,{name:`Start`})),await J(e,`Confirm who this report is for`),await L(window.location.pathname).toMatch(/\/fraud-report\/victim$/),await L(e.queryAllByRole(`link`)).toHaveLength(0),await Y(e,t,`Select transactions to report`),await L(e.getAllByRole(`link`)).toHaveLength(1),await Z(e,t),await t.click(e.getByRole(`button`,{name:`Continue`})),await X(e,`Continue`),await L(e.queryAllByRole(`link`)).toHaveLength(0),await J(e,`Describe what happened`),await z(()=>L(window.location.pathname).toMatch(/\/fraud-report\/[\w-]+\/incident$/));let r=e.getAllByRole(`link`);await L(r).toHaveLength(2),await L(r[0]).toHaveTextContent(`1. Report for`),await L(r[0]?.getAttribute(`href`)).toMatch(/\/fraud-report\/[\w-]+\/victim\?/),await L(r[1]).toHaveTextContent(`2. Transactions`),await L(r[1]?.getAttribute(`href`)).toMatch(/\/fraud-report\/[\w-]+\/transactions\?/),await t.click(r[0]),await J(e,`Confirm who this report is for`),await L(window.location.pathname).toMatch(/\/fraud-report\/[\w-]+\/victim$/),await L(e.queryAllByRole(`link`)).toHaveLength(0),await Y(e,t,`Select transactions to report`),await Y(e,t,`Describe what happened`),await t.click(e.getByText(`No`)),await t.type(e.getByRole(`textbox`,{name:`What happened`}),`Payments I didn't make`),await t.click(e.getByRole(`button`,{name:`Type of fraud`}));let[i]=n.getAllByRole(`option`);i!=null&&await t.click(i),await Y(e,t,`Select who you informed about the fraud`),await Y(e,t,`Add supporting documents`),await L(e.getAllByRole(`link`).length).toBeGreaterThan(0),await t.upload(e.getByLabelText(/Police report/),new File([`file`],`police_report.pdf`,{type:`application/pdf`})),await z(()=>L(e.queryAllByRole(`link`)).toHaveLength(0)),await z(()=>L(e.getAllByRole(`link`).length).toBeGreaterThan(0))}},fn={args:{makeApi:()=>G(),canReportForOthers:!0},parameters:{a11y:{test:`off`}},render:q,play:async({canvas:e})=>{let t=await Q(e,{forNicolas:!0});await L(e.getByText(`Nicolas Martin`)).toBeVisible(),await L(e.queryByText(`Julia Fox`)).toBeNull(),await Y(e,t,`Report submitted`,`Submit report`)}},pn={args:{makeApi:()=>G(),canReportForOthers:!0,asOperator:!0,accountMembershipsLoadFailed:!0,onRetryAccountMemberships:tn()},parameters:{a11y:{test:`off`}},render:q,play:async({args:e,canvas:t})=>{let n=R.setup({pointerEventsCheck:0});await n.click(t.getByRole(`button`,{name:`Start`}));let r=await J(t,`Choose who this report is for`);await z(()=>L(r).toHaveFocus());let i=t.getByRole(`alert`);await L(i).toHaveTextContent(`We couldn't load the account members. Try again.`),await n.click(B(i).getByRole(`button`,{name:`Try again`})),await L(e.onRetryAccountMemberships).toHaveBeenCalledTimes(1)}},mn={args:{makeApi:()=>G(),accountMembershipsLoadFailed:!0},parameters:{a11y:{test:`off`}},render:q,play:async({canvas:e})=>{await Q(e),await L(e.getByText(`Julia Fox`)).toBeVisible()}},hn={args:{makeApi:()=>G()},parameters:{a11y:{test:`off`}},render:q,play:async({canvas:e,canvasElement:t})=>{let n=R.setup({pointerEventsCheck:0});await J(e,`Report fraud`),await n.click(e.getByRole(`button`,{name:`Cancel`})),await z(()=>L(t).toBeEmptyDOMElement())}},gn=()=>c.value(u.Error({kind:`error`,error:Error(`Network error`)})),_n=()=>c.value(u.Error({kind:`rejection`,rejection:{__typename:`DisputeCaseIncompleteRejection`,message:``,missingFields:[{path:[`fraudDetails`,`reportedTypology`]}]}})),vn=(e,t)=>{let n=0;return{...e,submit:r=>{let i=t[n++]??`send`;return i===`networkError`?gn():i===`typologyMissing`?_n():e.submit(r)}}},yn={args:{makeApi:()=>{let e=G();return{...e,draft:tn(e.draft).mockImplementationOnce(gn)}}},parameters:{a11y:{test:`off`}},render:e=>(0,I.jsx)(l,{testID:`scroller`,style:rn.short,children:(0,I.jsx)(K,{...e})}),play:async({canvas:e})=>{let t=R.setup({pointerEventsCheck:0});await t.click(e.getByRole(`button`,{name:`Start`})),await Y(e,t,`Select transactions to report`),await Z(e,t);let n=e.getByTestId(`scroller`);n.scrollTop=n.scrollHeight,await L(e.getByRole(`heading`,{name:`Select transactions to report`}).getBoundingClientRect().bottom).toBeLessThanOrEqual(n.getBoundingClientRect().top),await t.click(e.getByRole(`button`,{name:`Continue`}));let r=await e.findByRole(`alert`);await L(r).toHaveTextContent(`We couldn't save your changes. Try again.`),await z(()=>L(r).toHaveFocus()),await L(r.getBoundingClientRect().top).toBeGreaterThanOrEqual(n.getBoundingClientRect().top),await L(e.getByRole(`heading`,{name:`Select transactions to report`})).toBeVisible(),await Y(e,t,`Describe what happened`),await L(e.queryByRole(`alert`)).toBeNull()}},bn=async(e,t)=>{let{left:n,right:r}=t.getBoundingClientRect(),i=e.map(e=>e.getBoundingClientRect());await L(i.map(({height:e})=>e)).toEqual(i.map(()=>40)),await L(i[0]?.left).toBeCloseTo(n,0),await L(i.at(-1)?.right).toBeCloseTo(r,0)},xn={args:{makeApi:()=>G()},globals:{viewport:{value:`mobile1`,isRotated:!1}},parameters:{a11y:{test:`off`}},render:e=>(0,I.jsx)(ce,{title:`Mobile`,style:rn.mobile,children:(0,I.jsx)(l,{testID:`report`,children:(0,I.jsx)(K,{...e})})}),play:async({canvas:e})=>{let t=R.setup({pointerEventsCheck:0}),n=e.getByTestId(`report`);await bn([e.getByRole(`button`,{name:`Cancel`}),e.getByRole(`button`,{name:`Start`})],n),await Y(e,t,`Confirm who this report is for`,`Start`),await bn([e.getByRole(`button`,{name:`Continue`})],n),await Y(e,t,`Select transactions to report`),await L(e.getByRole(`button`,{name:`Select transactions`}).getBoundingClientRect().height).toBe(40),await bn([e.getByRole(`button`,{name:`Previous`}),e.getByRole(`button`,{name:`Continue`})],n)}},Sn={args:{makeApi:()=>vn(G(),[`networkError`])},parameters:{a11y:{test:`off`}},render:q,play:async({canvas:e})=>{let t=await Q(e);await t.click(e.getByRole(`button`,{name:`Submit report`}));let n=await e.findByRole(`alert`);await L(n).toHaveTextContent(`An error occurred`),await z(()=>L(n).toHaveFocus()),await L(e.getByRole(`heading`,{name:`Check your report`})).toBeVisible(),await Y(e,t,`Report submitted`,`Submit report`),await L(e.queryByText(`An error occurred`)).toBeNull()}},Cn={args:{makeApi:()=>vn(G(),[`typologyMissing`])},parameters:{a11y:{test:`off`}},render:q,play:async({canvas:e})=>{await(await Q(e)).click(e.getByRole(`button`,{name:`Submit report`})),await J(e,`Describe what happened`);let t=e.getByRole(`alert`);await L(t).toHaveTextContent(`Some information is missing from this report`),await z(()=>L(t).toHaveFocus())}},wn=()=>G({delay:300,alreadyReported:[{transactionId:U.id,disputeCaseId:null}]}),$=tn(),Tn=()=>{let e=wn();return $.mockReset(),$.mockImplementation(e.submit),{...e,submit:$}},En={args:{makeApi:Tn},parameters:{a11y:{test:`off`}},render:q,play:async({canvas:e})=>{let t=await Q(e,{checkLoading:!0});await t.click(e.getByRole(`button`,{name:`Submit report`})),await X(e,`Submit report`);let n=await J(e,`Report not submitted`);await z(()=>L(n).toHaveFocus()),await L(e.getByRole(`listitem`,{current:`step`})).toHaveTextContent(`Confirmation`),await L(e.queryByRole(`alert`)).toBeNull(),await L($).toHaveBeenCalledTimes(1),await t.click(e.getByRole(`button`,{name:`Try again`})),await X(e,`Try again`),await z(()=>L($).toHaveBeenCalledTimes(2)),await L($.mock.calls[1]).toEqual($.mock.calls[0]),await z(()=>L(e.getByRole(`button`,{name:`Try again`})).toHaveAttribute(`aria-busy`,`false`)),await L(e.getByRole(`heading`,{name:`Report not submitted`})).toBeVisible(),await L(e.queryByRole(`alert`)).toBeNull(),await z(()=>L(e.getByRole(`heading`,{name:`Report not submitted`})).toHaveFocus())}},Dn={args:{makeApi:()=>vn(wn(),[`send`,`networkError`])},parameters:{a11y:{test:`off`}},render:q,play:async({canvas:e})=>{let t=await Q(e);await Y(e,t,`Report not submitted`,`Submit report`),await t.click(e.getByRole(`button`,{name:`Try again`}));let n=await e.findByRole(`alert`);await L(n).toHaveTextContent(`An error occurred`),await z(()=>L(n).toHaveFocus()),await L(e.getByRole(`heading`,{name:`Report not submitted`})).toBeVisible()}},On={args:{makeApi:()=>G({alreadyReported:[{transactionId:U.id,disputeCaseId:null}]})},render:e=>(0,I.jsx)(ue,{title:`Rejected`,description:[`The report ends on the rejected screen`],children:(0,I.jsx)(ce,{title:`Desktop`,children:(0,I.jsx)(K,{...e})})}),play:async({canvas:e})=>{let t=await Q(e);await Y(e,t,`Report not submitted`,`Submit report`)}},kn=async(e,t,n)=>{await J(e,`Select transactions to report`);let r=await e.findByRole(`alert`);await L(r).toHaveTextContent(t),await L(r).toHaveTextContent(n),await z(()=>L(r).toHaveFocus()),await L(B(r).getAllByRole(`listitem`)).toHaveLength(1),await L(B(r).getByRole(`listitem`)).toHaveTextContent(`04/11/2026 · REWE · €3,010.99 · SEPA Credit Transfer`),await L(e.getByRole(`button`,{name:/^Remove REWE/})).toBeVisible(),await L(e.getByRole(`button`,{name:/^Remove Lidl/})).toBeVisible()},An=async(e,t,n)=>{let r=R.setup({pointerEventsCheck:0}),i=e.getByRole(`alert`),a=B(i).getByRole(`button`,{name:`Show less`});await L(a).toHaveAttribute(`aria-expanded`,`true`),await r.click(a);let o=B(i).getByRole(`button`,{name:`Show more`});await L(o).toHaveAttribute(`aria-expanded`,`false`),await L(i).toHaveTextContent(t),await L(i).not.toHaveTextContent(n),await L(B(i).queryByRole(`listitem`)).toBeNull(),await r.click(o),await L(B(i).getByRole(`button`,{name:`Show less`})).toHaveAttribute(`aria-expanded`,`true`),await L(i).toHaveTextContent(n),await L(B(i).getAllByRole(`listitem`)).toHaveLength(1)},jn={args:{makeApi:()=>G({transactions:[{id:U.id,type:`SepaCreditTransferOut`,accountId:V},{id:on.id,type:`CardOutDebit`,accountId:V,cardholderAccountMembershipId:H.id}]}),pickerRows:[...sn,{transaction:on,cardAccountMembershipId:H.id,alreadyReported:!1}]},parameters:{a11y:{test:`off`}},render:q,play:async({canvas:e})=>{let t=R.setup({pointerEventsCheck:0}),n=B(document.body);await t.click(e.getByRole(`button`,{name:`Start`})),await J(e,`Confirm who this report is for`),await Y(e,t,`Select transactions to report`),await t.click(e.getByRole(`button`,{name:`Select transactions`})),await t.click(await n.findByRole(`checkbox`,{name:/^Select REWE/})),await t.click(n.getByRole(`checkbox`,{name:/^Select Edeka/})),await t.click(n.getByRole(`button`,{name:`Confirm selection`})),await z(()=>L(n.queryByRole(`button`,{name:`Confirm selection`})).toBeNull()),await Y(e,t,`Describe what happened`),await t.type(e.getByRole(`textbox`,{name:`What happened`}),`Payments I didn't make`),await t.click(e.getByRole(`button`,{name:`Type of fraud`}));let[r]=await n.findAllByRole(`option`);r!=null&&await t.click(r),await Y(e,t,`Confirm the status of your cards`),await t.click(e.getByRole(`button`,{name:/Select all that apply/})),await t.click(await n.findByRole(`option`,{name:`Bank or recipient`})),await t.keyboard(`{Escape}`),await Y(e,t,`Add supporting documents`)}},Mn={args:{makeApi:()=>G({alreadyReported:[{transactionId:U.id,disputeCaseId:null}]})},render:q,play:async({canvas:e})=>{await(await Q(e,{withLidl:!0})).click(e.getByRole(`button`,{name:`Submit report`})),await kn(e,`Some transactions were already reported`,`1 of the transactions you selected was already reported. Remove it to continue.`),await z(()=>L(e.getByRole(`alert`)).toHaveFocus())}},Nn=async e=>{let t=R.setup({pointerEventsCheck:0});return await t.click(e.getByRole(`button`,{name:`Start`})),await J(e,`Confirm who this report is for`),await Y(e,t,`Select transactions to report`),await Z(e,t,{withLidl:!0}),await t.click(e.getByRole(`button`,{name:`Continue`})),t},Pn=()=>G({transactions:[{id:U.id,type:`SepaCreditTransferOut`,accountId:V,reportingWindowEndsAt:`2026-01-01T00:00:00.000Z`},{id:W.id,type:`SepaInstantCreditTransferOut`,accountId:V}]}),Fn={args:{makeApi:Pn},parameters:{a11y:{test:`off`}},render:q,play:async({canvas:e})=>{await Nn(e),await kn(e,`Some transactions are too old to report`,`You can only report transactions from the last 13 months. Remove them to continue.`),await An(e,`Some transactions are too old to report`,`You can only report transactions from the last 13 months. Remove them to continue.`)}},In={args:{makeApi:()=>G({transactions:[{id:U.id,type:`SepaCreditTransferOut`,accountId:V,notReportableReason:`TransactionStatusNotReportable`},{id:W.id,type:`SepaInstantCreditTransferOut`,accountId:V}]})},parameters:{a11y:{test:`off`}},render:q,play:async({canvas:e})=>{await Nn(e),await kn(e,`Some transactions can't be reported`,`Remove them from your report to continue.`)}},Ln={args:{makeApi:Pn},parameters:{a11y:{test:`off`}},render:q,play:async({canvas:e})=>{let t=await Nn(e);await L(await e.findByRole(`alert`)).toHaveTextContent(`REWE`),await t.click(e.getByRole(`button`,{name:/^Remove REWE/})),await Y(e,t,`Describe what happened`),await L(e.queryByRole(`alert`)).toBeNull()}},ln.__docgenInfo={description:``,methods:[],displayName:`Flow`},Rn=[`Flow`,`ReportForYourself`,`StepUrls`,`ReportForSomeoneElse`,`MembersLoadError`,`ReportForYourselfWhileMembersFailed`,`CancelOnIntro`,`ErrorOnSave`,`FlowOnMobile`,`ErrorOnSubmit`,`SentBackToAStep`,`RejectedThenTryAgain`,`TryAgainFails`,`Rejected`,`CardAndTransfer`,`AlreadyReportedSentBack`,`TooOldSentBack`,`NotReportableSentBack`,`RemoveSentBackTransaction`]})))()}zn();export{Mn as AlreadyReportedSentBack,hn as CancelOnIntro,jn as CardAndTransfer,yn as ErrorOnSave,Sn as ErrorOnSubmit,ln as Flow,xn as FlowOnMobile,pn as MembersLoadError,In as NotReportableSentBack,On as Rejected,En as RejectedThenTryAgain,Ln as RemoveSentBackTransaction,fn as ReportForSomeoneElse,un as ReportForYourself,mn as ReportForYourselfWhileMembersFailed,Cn as SentBackToAStep,dn as StepUrls,Fn as TooOldSentBack,Dn as TryAgainFails,Rn as __namedExportsOrder,nn as default};
//# sourceMappingURL=FraudReport.stories-WFcLqcs9.js.map