import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{s as t}from"./iframe-fKV_GezN.js";import{A as n,C as r,G as i,J as a,L as o,M as s,O as c,Ot as l,R as u,U as d,W as f,ht as p,i as m,kt as h,m as g,on as _,p as v,r as ee,sn as y,vt as b}from"./ScrollView-Di_p_ArC.js";import{n as x,t as te}from"./BulletList-BdiqrNyf.js";import{n as ne,t as S}from"./LakeAlert-B3O8zV5I.js";import{n as re,r as ie,t as ae}from"./_StoriesComponents-CgOmIe1b.js";import{c as oe,i as se,n as ce,r as le,s as ue,t as de}from"./resume-90F2pVvx.js";import{a as fe,n as pe,o as me,s as he,t as ge}from"./TransactionPicker-CXZGCLy0.js";import{i as _e,n as ve,r as ye,t as be}from"./CardDetailsStep-KjDi-8gj.js";import{a as xe,c as Se,i as Ce,o as we,r as Te,s as Ee,t as De}from"./stepper-SGVTzi-a.js";import{i as Oe,n as ke,r as Ae}from"./FraudReportLayout-DUyoo2DL.js";import{n as je,t as Me}from"./DocumentsStep-CsXVBSWN.js";import{i as Ne,t as Pe}from"./FraudsterDetailsStep-CfncgQIk.js";import{r as Fe,t as Ie}from"./IncidentStep-ChHSoL6A.js";import{n as Le,t as Re}from"./IntroStep-BXRczrHy.js";import{n as ze,t as Be}from"./RejectedStep-CRw8x_mx.js";import{n as Ve,t as He}from"./ReviewStep-B0UbtDit.js";import{c as Ue,i as We,r as Ge}from"./TransactionRows-D0wP46pD.js";import{n as Ke,t as qe}from"./SubmittedStep-BGwwF-Eu.js";import{n as Je,t as Ye}from"./TransactionsStep-CuR94ySw.js";import{n as Xe,t as Ze}from"./TransferDetailsStep-CffYufJ9.js";import{i as Qe,n as $e,r as et,t as tt}from"./VictimStep-EUZFDD-d.js";import{n as nt,r as rt,t as it}from"./fakeApi-pOEjX8J3.js";var C,w,at,ot,T;function st(){return(st=e((()=>{r(),x(),ne(),m(),b(),C=t(),h(),f(),he(),ve(),je(),Ae(),Ne(),Fe(),Le(),ze(),Ve(),Ke(),Ue(),Je(),Xe(),$e(),w=a(),at=({message:e,details:t})=>{let n=Oe();return(0,w.jsxs)(l,{role:`alert`,children:[(0,w.jsx)(S,{variant:`error`,title:e,subtitle:t.map(({description:e})=>e).toUndefined(),children:t.map(({transactions:e})=>(0,w.jsx)(te,{color:p.negative[700],items:e.map(e=>[We(e),e.counterparty,Ge(e)].join(` · `))})).toNull()}),(0,w.jsx)(ee,{height:n?16:24})]})},ot=e=>{let t=e,n=t?.querySelector(`[role="alert"], [role="heading"]`)??t;n!=null&&(n.hasAttribute(`tabindex`)||n.setAttribute(`tabindex`,`-1`),n.focus())},T=({flow:e,api:t,accountMemberships:n,accountMembershipsLoadFailed:r,onRetryAccountMemberships:i,currentAccountMembership:a,renderPicker:s,renderTransactionLink:c})=>{let{step:u,values:f,detailsSteps:p,saving:m,error:h,errorCall:g}=e,_=(0,C.useRef)(null),v=(0,C.useRef)(u),[ee,y]=(0,C.useState)(o.None()),b=u===`Intro`?void 0:h.toUndefined();(0,C.useEffect)(()=>{let e=v.current!==u;v.current=u,(e||b!=null)&&ot(_.current)},[u,b]);let x={values:f,onNext:e.next,onPrevious:e.previous,loading:m},te=h.filter(({kind:e})=>u!==`Rejected`||e===`error`),ne=[...n,...a.match({Some:e=>[e],None:()=>[]})].find(({id:e})=>e===f.victimAccountMembershipId)?.name,S=d(u).with(`Intro`,()=>(0,w.jsx)(Re,{onStart:()=>e.next(),onCancel:e.cancel})).with(`Victim`,()=>(0,w.jsx)(tt,{values:f,onNext:e.next,transactions:f.transactions,currentAccountMembership:a,canReportForOthers:e.canReportForOthers,accountMemberships:n,accountMembershipsLoadFailed:r,onRetryAccountMemberships:i})).with(`Transactions`,()=>(0,w.jsx)(Ye,{...x,renderPicker:s})).with(`Incident`,()=>(0,w.jsx)(Ie,{...x})).with(`Card`,()=>(0,w.jsx)(be,{...x})).with(`Transfer`,()=>(0,w.jsx)(Ze,{...x})).with(`Fraudster`,()=>(0,w.jsx)(Pe,{...x})).with(`Documents`,()=>e.supportingDocumentCollectionId.match({None:()=>null,Some:e=>(0,w.jsx)(Me,{supportingDocumentCollectionId:e,api:t,initialDocuments:ee.flatMap(t=>t.collectionId===e?o.Some(t.documents):o.None()).getOr([]),onDocumentsChange:t=>y(o.Some({collectionId:e,documents:t})),...x},e)})).with(`Review`,()=>(0,w.jsx)(He,{values:f,victimName:ne,onSubmit:()=>e.next(),onPrevious:e.previous,loading:m,renderTransactionLink:c})).with(`Submitted`,()=>(0,w.jsx)(qe,{})).with(`Rejected`,()=>(0,w.jsx)(Be,{loading:m,onRetry:()=>e.retry()})).exhaustive();return(0,w.jsx)(l,{ref:_,children:u===`Intro`?S:(0,w.jsxs)(ke,{activeStep:u,detailsSteps:p,children:[te.match({None:()=>null,Some:e=>(0,w.jsx)(at,{message:fe(e,g.toUndefined()),details:me(e,f.transactions)})}),S]})})},T.__docgenInfo={description:``,methods:[],displayName:`FraudReport`,props:{flow:{required:!0,tsType:{name:`ReturnType`,elements:[{name:`useFraudReportFlow`}],raw:`ReturnType<typeof useFraudReportFlow>`},description:``},api:{required:!0,tsType:{name:`Pick`,elements:[{name:`signature`,type:`object`,raw:`{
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
  // None when the case doesn't exist or the caller can't read it.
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
}`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Refused"`,required:!0}},{key:`reason`,value:{name:`string`,required:!1}},{key:`reasonCode`,value:{name:`string`,required:!0}}]}}],required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`url`,value:{name:`string`,required:!1}}]}},name:`file`}],return:{name:`Future`,elements:[{name:`Result`,elements:[{name:`unknown`},{name:`unknown`}],raw:`Result<unknown, unknown>`}],raw:`Future<Result<unknown, unknown>>`}},required:!0}}]}},{name:`union`,raw:`"generateUpload" | "uploadFile" | "removeFile"`,elements:[{name:`literal`,value:`"generateUpload"`},{name:`literal`,value:`"uploadFile"`},{name:`literal`,value:`"removeFile"`}]}],raw:`Pick<FraudReportApi, "generateUpload" | "uploadFile" | "removeFile">`},description:``},accountMemberships:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ id: string; name: string; phoneNumber?: string }`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`phoneNumber`,value:{name:`string`,required:!1}}]}}],raw:`FraudReportAccountMembership[]`},description:``},accountMembershipsLoadFailed:{required:!1,tsType:{name:`boolean`},description:``},onRetryAccountMemberships:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},currentAccountMembership:{required:!0,tsType:{name:`Option`,elements:[{name:`signature`,type:`object`,raw:`{ id: string; name: string; phoneNumber?: string }`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`phoneNumber`,value:{name:`string`,required:!1}}]}}],raw:`Option<FraudReportAccountMembership>`},description:``},renderPicker:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(props: FraudReportTransactionPickerProps) => ReactNode`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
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
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}],required:!0}},{key:`executionDate`,value:{name:`string`,required:!0}},{key:`counterparty`,value:{name:`string`,required:!0}},{key:`amount`,value:{name:`signature`,type:`object`,raw:`{ value: string; currency: string }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`currency`,value:{name:`string`,required:!0}}]},required:!0}}]}},name:`transaction`}],return:{name:`ReactElement`}}},description:``}}}})))()}var ct;function lt(){return(lt=e((()=>{ct=({transactions:e,fraudDetails:t,fraudCardDetails:n,fraudTransferDetails:r,victimAccountMembershipId:i,externalReference:a})=>({transactions:e,victimAccountMembershipId:i??void 0,reportedReason:t?.reportedReason,reportedTypology:t?.reportedTypology,description:t?.description,discoveredAt:t?.discoveredAt??void 0,discoveryDetails:t?.discoveryDetails??void 0,fraudsterChannels:t?.fraudsterChannels,sharedInformationWithFraudster:t?.sharedInformationWithFraudster,hasFiledPoliceComplaint:t?.hasFiledPoliceComplaint??void 0,isLostOrStolen:n?.isLostOrStolen??void 0,lostOrStolenNoticedAt:n?.lostOrStolenNoticedAt??void 0,hasContactedMerchant:n?.hasContactedMerchant??void 0,hasContactedBankOrBeneficiary:r?.hasContactedBankOrBeneficiary??void 0,externalReference:a??void 0})})))()}var ut,dt,ft,pt,mt,ht;function gt(){return(gt=e((()=>{r(),f(),we(),ut=[`Victim`,`Transactions`,`Incident`,...Ce],dt=(e,{detailsSteps:t})=>t.includes(e)?e:d(e).returnType().with(`Fraudster`,()=>`Incident`).with(`Card`,`Transfer`,()=>`Transactions`).exhaustive(),ft=({path:e},t)=>d(e).returnType().with([`victimAccountMembershipId`],()=>o.Some(`Victim`)).with([`transactionIds`],()=>o.Some(`Transactions`)).with([`fraudDetails`,i.union(`fraudsterChannels`,`sharedInformationWithFraudster`)],()=>o.Some(dt(`Fraudster`,t))).with([`fraudDetails`],[`fraudDetails`,i.union(`reportedReason`,`reportedTypology`,`description`,`discoveredAt`,`discoveryDetails`)],()=>o.Some(`Incident`)).with([`fraudCardDetails`],[`fraudCardDetails`,i.union(`isLostOrStolen`,`lostOrStolenNoticedAt`)],()=>o.Some(dt(`Card`,t))).otherwise(()=>o.None()),pt=(e,t)=>{let n=s(e,e=>ft(e,t));return ut.find(e=>n.includes(e))??`Rejected`},mt=(e,{selectedTransactionIds:t})=>{let n=new Set(e.map(({transactionId:e})=>e));return t.some(e=>n.has(e))&&t.some(e=>!n.has(e))},ht=(e,t)=>d(e).returnType().with({__typename:`AccountMembershipNotFoundRejection`},()=>t.canReportForOthers?`Victim`:`Rejected`).with({__typename:i.union(`DisputeCaseTransactionsNotFoundRejection`,`DisputeCaseTransactionsNotReportableRejection`,`DisputeCaseTransactionsLimitExceededRejection`,`DisputeCaseMultipleAccountsRejection`,`DisputeCaseMultipleCardHoldersRejection`,`DisputeCaseDetailsNotApplicableRejection`)},()=>`Transactions`).with({__typename:`DisputeCaseIncompleteRejection`},({missingFields:e})=>pt(e,t)).with({__typename:`DisputeCaseWrongStatusRejection`,currentStatus:`Submitted`},()=>`Submitted`).with({__typename:i.union(`DisputeCaseTransactionsAlreadyReportedRejection`,`DisputeCaseTransactionsOutsideReportingWindowRejection`),transactions:i.when(e=>mt(e,t))},()=>`Transactions`).with({__typename:i.union(`DisputeCaseTransactionsAlreadyReportedRejection`,`DisputeCaseTransactionsOutsideReportingWindowRejection`,`DisputeCaseWrongStatusRejection`,`DisputeCaseNotFoundRejection`)},()=>`Rejected`).exhaustive()})))()}var E,D,O,_t,vt,k,A,yt,bt,xt,St;function Ct(){return(Ct=e((()=>{r(),E=t(),f(),_e(),lt(),Se(),gt(),ce(),Te(),le(),we(),Qe(),D={step:`Intro`,values:{transactions:[]},savedCase:o.None(),savedTransactionIds:[],saving:!1,error:o.None(),resumable:n.NotAsked(),failedCall:o.None()},O=e=>e.map(()=>o.None()),_t=e=>e.resumable.toOption().flatMap(e=>e),vt=5e3,k=e=>e===`Submitted`||e===`Rejected`,A=(e,t,n,r,i)=>{let a=d(n).returnType().with({kind:`rejection`},({rejection:e})=>ht(e,{detailsSteps:De(t),selectedTransactionIds:ue(t),canReportForOthers:i})).with({kind:`error`},()=>e.step).exhaustive();return{step:a,error:a===`Submitted`?o.None():o.Some({error:n,call:r})}},yt=e=>xe.flatMap(t=>t===`Details`?De(e):[t]),bt=(e,t)=>{let n=yt(t);return o.fromUndefined(n[n.indexOf(e)+1]).getOr(e)},xt=(e,t)=>d(e).returnType().with(`Intro`,()=>o.Some({type:`Started`})).with(`Victim`,`Transactions`,`Incident`,`Card`,`Transfer`,`Fraudster`,`Documents`,e=>o.Some({type:`StepDone`,step:e})).with(`Review`,()=>Ee(t.transactions).map(e=>({type:`Submitted`,rail:e}))).with(`Submitted`,`Rejected`,()=>o.None()).exhaustive(),St=({api:e,onExit:t,onEvent:r,resumeFrom:i,canReportForOthers:a})=>{let[s,c]=(0,E.useState)(()=>i==null?D:{...D,resumable:n.Loading()}),l=(0,E.useRef)(!1),u=(0,E.useRef)(!1),f=(0,E.useRef)(t),p=(0,E.useRef)(r),m=(0,E.useRef)(!1),h=(0,E.useRef)({api:e,resumeFrom:i});(0,E.useLayoutEffect)(()=>{f.current=t,p.current=r}),(0,E.useEffect)(()=>(u.current=!0,()=>{u.current=!1}),[]),(0,E.useEffect)(()=>{let{api:e,resumeFrom:t}=h.current;if(t==null)return;let r=e.findDrafts(t),i=e=>{c(t=>({...t,resumable:t.resumable.isLoading()?n.Done(e):t.resumable}))},a=setTimeout(()=>{r.cancel(),i(o.None())},vt);return r.onResolve(e=>{clearTimeout(a),i(e.toOption().flatMap(e=>o.fromUndefined(e[0])))}),()=>{clearTimeout(a),r.cancel()}},[]),(0,E.useLayoutEffect)(()=>{l.current=s.saving},[s]);let g=(0,E.useCallback)((t,n)=>d(t).returnType().with(`Intro`,`Victim`,`Documents`,`Submitted`,`Rejected`,()=>o.None()).with(`Transactions`,`Incident`,`Card`,`Transfer`,`Fraudster`,()=>o.Some(s.savedCase.match({None:()=>e.draft(se(n)),Some:t=>e.update(oe({disputeCaseId:t.id,values:n,savedTransactionIds:s.savedTransactionIds}))}))).with(`Review`,()=>s.savedCase.map(({id:t})=>e.submit({disputeCaseId:t}))).exhaustive(),[e,s]),_=(0,E.useCallback)((e,t,n)=>{let r=ue(t);l.current=!0,c(e=>({...e,values:t,saving:!0,error:o.None()})),n.onResolve(n=>{n.match({Ok:n=>{c(i=>({...i,savedCase:o.Some(n),savedTransactionIds:r,saving:!1,step:bt(e,t),failedCall:o.None()})),xt(e,t).tapSome(e=>p.current?.(e))},Error:n=>{let r=A(s,t,n,e===`Review`?`Submit`:`Save`,a);c(n=>({...n,saving:!1,failedCall:o.Some({step:e,values:t}),...r})),s.step!==`Rejected`&&r.step===`Rejected`&&n.kind===`rejection`&&p.current?.({type:`Rejected`,rejection:n.rejection.__typename})}})})},[a,s]),v=(0,E.useCallback)((e={})=>{if(l.current||s.saving||k(s.step)||s.step===`Intro`&&s.resumable.isLoading()||s.step===`Review`&&s.savedCase.isNone())return;let t={...s.values,...e},{changed:n,kept:r}=et({transactions:t.transactions,previousVictimAccountMembershipId:s.values.victimAccountMembershipId,victimAccountMembershipId:e.victimAccountMembershipId}),i=n?{...t,transactions:r,...ye}:t;g(s.step,i).match({None:()=>{c(e=>({...e,values:i,step:bt(s.step,i),error:o.None(),resumable:O(e.resumable)})),xt(s.step,i).filter(({type:e})=>e!==`Started`||!m.current).tapSome(e=>p.current?.(e)),m.current=!0},Some:e=>_(s.step,i,e)})},[g,_,s]),ee=(0,E.useCallback)(()=>{if(l.current||s.saving||k(s.step))return;let e=yt(s.values);o.fromUndefined(e[e.indexOf(s.step)-1]).tapSome(e=>{c(t=>({...t,step:e,error:o.None()}))})},[s]),y=(0,E.useCallback)(()=>{u.current&&(c(D),f.current())},[]),b=(0,E.useCallback)(({cancelCase:e,disputeCaseId:t})=>{l.current=!0,c(e=>({...e,saving:!0,error:o.None()})),e({disputeCaseId:t}).onResolve(e=>{e.match({Ok:y,Error:e=>d(e).with({kind:`rejection`},()=>{let t=A(s,s.values,e,`Cancel`,a);t.step===`Submitted`?c(e=>({...e,saving:!1,...t})):y()}).with({kind:`error`},()=>{c(t=>({...t,saving:!1,error:o.Some({error:e,call:`Cancel`})}))}).exhaustive()})})},[a,y,s]),x=(0,E.useCallback)(()=>{if(l.current||s.saving)return;let t=k(s.step)?o.None():s.savedCase.map(({id:e})=>e);o.allFromDict({cancelCase:o.fromUndefined(e.cancel),disputeCaseId:t}).match({None:y,Some:b})},[e,y,b,s]),te=(0,E.useCallback)(()=>{l.current||s.saving||s.step!==`Rejected`||s.failedCall.tapSome(({step:e,values:t})=>{g(e,t).tapSome(n=>_(e,t,n))})},[g,_,s]),ne=(0,E.useCallback)(()=>{l.current||s.saving||s.step!==`Intro`||_t(s).tapSome(e=>{let t=ct(e);m.current=!0,c(n=>({...n,step:de(t,h.current.resumeFrom?.transactionIds),values:t,savedCase:o.Some(e),savedTransactionIds:ue(t),error:o.None(),resumable:O(n.resumable)}))})},[s]),S=(0,E.useCallback)(()=>{l.current||s.saving||s.step!==`Intro`||_t(s).tapSome(t=>{e.cancel==null?c(e=>({...e,error:o.None(),resumable:O(e.resumable)})):(l.current=!0,c(e=>({...e,saving:!0,error:o.None()})),e.cancel({disputeCaseId:t.id}).onResolve(e=>{c(n=>{let r={resumable:O(n.resumable)};return{...n,saving:!1,...e.match({Ok:()=>r,Error:e=>{let n=A(s,s.values,e,`Cancel`,a);return d(e).returnType().with({kind:`rejection`},()=>n.step===`Submitted`?{...n,...r,savedCase:o.Some(t)}:r).with({kind:`error`},()=>({error:o.Some({error:e,call:`Cancel`})})).exhaustive()}})}})}))})},[e,a,s]);return{step:s.step,detailsSteps:De(s.values),values:s.values,disputeCaseId:s.savedCase.map(({id:e})=>e),supportingDocumentCollectionId:s.savedCase.map(({supportingDocumentCollection:e})=>e.id),saving:s.saving,error:s.error.map(({error:e})=>e),errorCall:s.error.map(({call:e})=>e),next:v,previous:ee,cancel:x,retry:te,canReportForOthers:a,resumable:s.resumable,resume:ne,startOver:S}}})))()}var wt,j,M,N,P,F,I,Tt,L,Et,R,Dt,z,B,Ot,V,H,kt,U,W,G,K,q,J,At,jt,Mt,Nt,Pt,Ft,It,Y,Lt,X,Rt,zt,Bt,Vt,Z,Ht,Ut,Wt,Gt,Q,Kt,$,qt,Jt,Yt,Xt,Zt;function Qt(){return(Qt=e((()=>{r(),g(),wt=t(),_(),h(),st(),pe(),Ct(),rt(),ie(),j=a(),{expect:M,fn:N,userEvent:P,waitFor:F,within:I}=__STORYBOOK_MODULE_TEST__,Tt={title:`Fraud report/FraudReport`,component:T},L=`account-1`,Et=y.create({mobile:{maxWidth:390},short:{height:400,overflow:`scroll`}}),R={id:`member-1`,name:`Julia Fox`},Dt={id:`member-2`,name:`Nicolas Martin`},z=nt(`abe8df9b-1877-46ac-8535-ed01d88be739`,`SepaCreditTransferOut`,{counterparty:`REWE`,executionDate:`2026-11-04T12:00:00.000Z`,amount:{value:`3010.99`,currency:`EUR`}}),B=nt(`79a640cb-6223-423c-8321-4192f73f668b`,`SepaInstantCreditTransferOut`,{counterparty:`Lidl`,executionDate:`2026-11-03T12:00:00.000Z`,amount:{value:`9434.69`,currency:`EUR`}}),Ot=[z,B].map(e=>({transaction:e,cardAccountMembershipId:null,alreadyReported:!1})),V=(e={})=>it({transactions:[{id:z.id,type:`SepaCreditTransferOut`,accountId:L},{id:B.id,type:`SepaInstantCreditTransferOut`,accountId:L}],accountMemberships:[R,Dt].map(({id:e})=>({id:e,accountId:L})),...e}),H=({makeApi:e,canReportForOthers:t=!1,asOperator:n=!1,accountMembershipsLoadFailed:r,onRetryAccountMemberships:i})=>{let[a]=(0,wt.useState)(e),[s,c]=(0,wt.useState)(!1),l=St({api:a,onExit:()=>c(!0),canReportForOthers:t});return s?null:(0,j.jsx)(v,{variant:`live`,children:(0,j.jsx)(T,{flow:l,api:a,accountMemberships:r===!0?[]:[R,Dt],accountMembershipsLoadFailed:r,onRetryAccountMemberships:i,currentAccountMembership:n?o.None():o.Some(R),renderPicker:e=>(0,j.jsx)(ge,{...e,rows:Ot,victimAccountMembershipId:l.values.victimAccountMembershipId})})})},kt=()=>(0,j.jsx)(ae,{title:`Fraud report`,description:[`The whole flow, from the intro to the confirmation, on the fake adapter`],children:(0,j.jsx)(re,{title:`Report for yourself`,children:(0,j.jsx)(H,{makeApi:()=>V({delay:300})})})}),U=e=>(0,j.jsx)(H,{...e}),W=(e,t)=>e.findByRole(`heading`,{name:t}),G=async(e,t,n,r=`Continue`)=>(await t.click(e.getByRole(`button`,{name:r})),W(e,n)),K=(e,t)=>F(()=>M(e.getByRole(`button`,{name:t})).toHaveAttribute(`aria-busy`,`true`)),q=async(e,t,{withLidl:n=!1}={})=>{let r=I(document.body);await t.click(e.getByRole(`button`,{name:`Select transactions`})),await t.click(await r.findByRole(`checkbox`,{name:/^Select REWE/})),n&&await t.click(r.getByRole(`checkbox`,{name:/^Select Lidl/})),await t.click(r.getByRole(`button`,{name:`Confirm selection`})),await F(()=>M(r.queryByRole(`button`,{name:`Confirm selection`})).toBeNull())},J=async(e,{checkLoading:t=!1,forNicolas:n=!1,withLidl:r=!1}={})=>{let i=P.setup({pointerEventsCheck:0}),a=I(document.body);await i.click(e.getByRole(`button`,{name:`Start`}));let o=await W(e,n?`Choose who this report is for`:`Confirm who this report is for`);await F(()=>M(o).toHaveFocus()),n?(await i.click(e.getByText(`No`)),await i.click(await e.findByRole(`button`,{name:/Who are you reporting for\?/})),await i.click(await a.findByRole(`option`,{name:/Nicolas Martin/}))):await M(e.getByText(`Julia Fox`)).toBeVisible();let s=await G(e,i,`Select transactions to report`);await F(()=>M(s).toHaveFocus()),await q(e,i,{withLidl:r}),await i.click(e.getByRole(`button`,{name:`Continue`})),t&&await K(e,`Continue`),await W(e,`Describe what happened`),await i.click(e.getByText(`No`)),await i.type(e.getByRole(`textbox`,{name:`What happened`}),`Payments I didn't make`),await i.click(e.getByRole(`button`,{name:`Type of fraud`}));let[c]=a.getAllByRole(`option`);c!=null&&await i.click(c),await G(e,i,`Select who you informed about the fraud`),await G(e,i,`Add supporting documents`),await i.upload(e.getByLabelText(/Police report/),new File([`file`],`police_report.pdf`,{type:`application/pdf`})),await M(await e.findByText(`police_report.pdf`)).toBeVisible();let l=await G(e,i,`Check your report`,`Review report`);return await F(()=>M(l).toHaveFocus()),i},At={args:{makeApi:()=>V()},parameters:{a11y:{test:`off`}},render:U,play:async({canvas:e})=>{let t=await J(e);await M(e.getByText(`Julia Fox`)).toBeVisible(),await M(e.getByText(`Payments I didn't make`)).toBeVisible(),await G(e,t,`Add supporting documents`,`Previous`),await M(await e.findByText(`police_report.pdf`)).toBeVisible(),await G(e,t,`Check your report`,`Review report`),await M(e.getByText(/^\d+\. Confirmation$/)).toBeVisible();let n=await G(e,t,`Report submitted`,`Submit report`);await F(()=>M(n).toHaveFocus()),await M(e.queryByText(/^\d+\. Confirmation$/)).toBeNull()}},jt={args:{makeApi:()=>V(),canReportForOthers:!0},parameters:{a11y:{test:`off`}},render:U,play:async({canvas:e})=>{let t=await J(e,{forNicolas:!0});await M(e.getByText(`Nicolas Martin`)).toBeVisible(),await M(e.queryByText(`Julia Fox`)).toBeNull(),await G(e,t,`Report submitted`,`Submit report`)}},Mt={args:{makeApi:()=>V(),canReportForOthers:!0,asOperator:!0,accountMembershipsLoadFailed:!0,onRetryAccountMemberships:N()},parameters:{a11y:{test:`off`}},render:U,play:async({args:e,canvas:t})=>{let n=P.setup({pointerEventsCheck:0});await n.click(t.getByRole(`button`,{name:`Start`}));let r=await W(t,`Choose who this report is for`);await F(()=>M(r).toHaveFocus());let i=t.getByRole(`alert`);await M(i).toHaveTextContent(`We couldn't load the account members. Try again.`),await n.click(I(i).getByRole(`button`,{name:`Try again`})),await M(e.onRetryAccountMemberships).toHaveBeenCalledTimes(1)}},Nt={args:{makeApi:()=>V(),accountMembershipsLoadFailed:!0},parameters:{a11y:{test:`off`}},render:U,play:async({canvas:e})=>{await J(e),await M(e.getByText(`Julia Fox`)).toBeVisible()}},Pt={args:{makeApi:()=>V()},parameters:{a11y:{test:`off`}},render:U,play:async({canvas:e,canvasElement:t})=>{let n=P.setup({pointerEventsCheck:0});await W(e,`Report fraud`),await n.click(e.getByRole(`button`,{name:`Cancel`})),await F(()=>M(t).toBeEmptyDOMElement())}},Ft=()=>c.value(u.Error({kind:`error`,error:Error(`Network error`)})),It=()=>c.value(u.Error({kind:`rejection`,rejection:{__typename:`DisputeCaseIncompleteRejection`,message:``,missingFields:[{path:[`fraudDetails`,`reportedTypology`]}]}})),Y=(e,t)=>{let n=0;return{...e,submit:r=>{let i=t[n++]??`send`;return i===`networkError`?Ft():i===`typologyMissing`?It():e.submit(r)}}},Lt={args:{makeApi:()=>{let e=V();return{...e,draft:N(e.draft).mockImplementationOnce(Ft)}}},parameters:{a11y:{test:`off`}},render:e=>(0,j.jsx)(l,{testID:`scroller`,style:Et.short,children:(0,j.jsx)(H,{...e})}),play:async({canvas:e})=>{let t=P.setup({pointerEventsCheck:0});await t.click(e.getByRole(`button`,{name:`Start`})),await G(e,t,`Select transactions to report`),await q(e,t);let n=e.getByTestId(`scroller`);n.scrollTop=n.scrollHeight,await M(e.getByRole(`heading`,{name:`Select transactions to report`}).getBoundingClientRect().bottom).toBeLessThanOrEqual(n.getBoundingClientRect().top),await t.click(e.getByRole(`button`,{name:`Continue`}));let r=await e.findByRole(`alert`);await M(r).toHaveTextContent(`We couldn't save your changes. Try again.`),await F(()=>M(r).toHaveFocus()),await M(r.getBoundingClientRect().top).toBeGreaterThanOrEqual(n.getBoundingClientRect().top),await M(e.getByRole(`heading`,{name:`Select transactions to report`})).toBeVisible(),await G(e,t,`Describe what happened`),await M(e.queryByRole(`alert`)).toBeNull()}},X=async(e,t)=>{let{left:n,right:r}=t.getBoundingClientRect(),i=e.map(e=>e.getBoundingClientRect());await M(i.map(({height:e})=>e)).toEqual(i.map(()=>40)),await M(i[0]?.left).toBeCloseTo(n,0),await M(i.at(-1)?.right).toBeCloseTo(r,0)},Rt={args:{makeApi:()=>V()},globals:{viewport:{value:`mobile1`,isRotated:!1}},parameters:{a11y:{test:`off`}},render:e=>(0,j.jsx)(re,{title:`Mobile`,style:Et.mobile,children:(0,j.jsx)(l,{testID:`report`,children:(0,j.jsx)(H,{...e})})}),play:async({canvas:e})=>{let t=P.setup({pointerEventsCheck:0}),n=e.getByTestId(`report`);await X([e.getByRole(`button`,{name:`Cancel`}),e.getByRole(`button`,{name:`Start`})],n),await G(e,t,`Confirm who this report is for`,`Start`),await X([e.getByRole(`button`,{name:`Continue`})],n),await G(e,t,`Select transactions to report`),await M(e.getByRole(`button`,{name:`Select transactions`}).getBoundingClientRect().height).toBe(40),await X([e.getByRole(`button`,{name:`Previous`}),e.getByRole(`button`,{name:`Continue`})],n)}},zt={args:{makeApi:()=>Y(V(),[`networkError`])},parameters:{a11y:{test:`off`}},render:U,play:async({canvas:e})=>{let t=await J(e);await t.click(e.getByRole(`button`,{name:`Submit report`}));let n=await e.findByRole(`alert`);await M(n).toHaveTextContent(`An error occurred`),await F(()=>M(n).toHaveFocus()),await M(e.getByRole(`heading`,{name:`Check your report`})).toBeVisible(),await G(e,t,`Report submitted`,`Submit report`),await M(e.queryByText(`An error occurred`)).toBeNull()}},Bt={args:{makeApi:()=>Y(V(),[`typologyMissing`])},parameters:{a11y:{test:`off`}},render:U,play:async({canvas:e})=>{await(await J(e)).click(e.getByRole(`button`,{name:`Submit report`})),await W(e,`Describe what happened`);let t=e.getByRole(`alert`);await M(t).toHaveTextContent(`Some information is missing from this report`),await F(()=>M(t).toHaveFocus())}},Vt=()=>V({delay:300,alreadyReported:[{transactionId:z.id,disputeCaseId:null}]}),Z=N(),Ht=()=>{let e=Vt();return Z.mockReset(),Z.mockImplementation(e.submit),{...e,submit:Z}},Ut={args:{makeApi:Ht},parameters:{a11y:{test:`off`}},render:U,play:async({canvas:e})=>{let t=await J(e,{checkLoading:!0});await t.click(e.getByRole(`button`,{name:`Submit report`})),await K(e,`Submit report`);let n=await W(e,`Report not submitted`);await F(()=>M(n).toHaveFocus()),await M(e.getByRole(`listitem`,{current:`step`})).toHaveTextContent(`Confirmation`),await M(e.queryByRole(`alert`)).toBeNull(),await M(Z).toHaveBeenCalledTimes(1),await t.click(e.getByRole(`button`,{name:`Try again`})),await K(e,`Try again`),await F(()=>M(Z).toHaveBeenCalledTimes(2)),await M(Z.mock.calls[1]).toEqual(Z.mock.calls[0]),await F(()=>M(e.getByRole(`button`,{name:`Try again`})).toHaveAttribute(`aria-busy`,`false`)),await M(e.getByRole(`heading`,{name:`Report not submitted`})).toBeVisible(),await M(e.queryByRole(`alert`)).toBeNull(),await F(()=>M(e.getByRole(`heading`,{name:`Report not submitted`})).toHaveFocus())}},Wt={args:{makeApi:()=>Y(Vt(),[`send`,`networkError`])},parameters:{a11y:{test:`off`}},render:U,play:async({canvas:e})=>{let t=await J(e);await G(e,t,`Report not submitted`,`Submit report`),await t.click(e.getByRole(`button`,{name:`Try again`}));let n=await e.findByRole(`alert`);await M(n).toHaveTextContent(`An error occurred`),await F(()=>M(n).toHaveFocus()),await M(e.getByRole(`heading`,{name:`Report not submitted`})).toBeVisible()}},Gt={args:{makeApi:()=>V({alreadyReported:[{transactionId:z.id,disputeCaseId:null}]})},render:e=>(0,j.jsx)(ae,{title:`Rejected`,description:[`The report ends on the rejected screen`],children:(0,j.jsx)(re,{title:`Desktop`,children:(0,j.jsx)(H,{...e})})}),play:async({canvas:e})=>{let t=await J(e);await G(e,t,`Report not submitted`,`Submit report`)}},Q=async(e,t,n)=>{await W(e,`Select transactions to report`);let r=await e.findByRole(`alert`);await M(r).toHaveTextContent(t),await M(r).toHaveTextContent(n),await F(()=>M(r).toHaveFocus()),await M(I(r).getAllByRole(`listitem`)).toHaveLength(1),await M(I(r).getByRole(`listitem`)).toHaveTextContent(`04/11/2026 · REWE · €3,010.99`),await M(e.getByRole(`button`,{name:/^Remove REWE/})).toBeVisible(),await M(e.getByRole(`button`,{name:/^Remove Lidl/})).toBeVisible()},Kt={args:{makeApi:()=>V({alreadyReported:[{transactionId:z.id,disputeCaseId:null}]})},render:U,play:async({canvas:e})=>{await(await J(e,{withLidl:!0})).click(e.getByRole(`button`,{name:`Submit report`})),await Q(e,`Some transactions were already reported`,`1 of the transactions you selected were already reported. Remove them to continue.`),await F(()=>M(e.getByRole(`alert`)).toHaveFocus())}},$=async e=>{let t=P.setup({pointerEventsCheck:0});return await t.click(e.getByRole(`button`,{name:`Start`})),await W(e,`Confirm who this report is for`),await G(e,t,`Select transactions to report`),await q(e,t,{withLidl:!0}),await t.click(e.getByRole(`button`,{name:`Continue`})),t},qt=()=>V({transactions:[{id:z.id,type:`SepaCreditTransferOut`,accountId:L,reportingWindowEndsAt:`2026-01-01T00:00:00.000Z`},{id:B.id,type:`SepaInstantCreditTransferOut`,accountId:L}]}),Jt={args:{makeApi:qt},parameters:{a11y:{test:`off`}},render:U,play:async({canvas:e})=>{await $(e),await Q(e,`Some transactions are too old to report`,`You can only report transactions from the last 13 months. Remove them to continue.`)}},Yt={args:{makeApi:()=>V({transactions:[{id:z.id,type:`SepaCreditTransferOut`,accountId:L,notReportableReason:`TransactionStatusNotReportable`},{id:B.id,type:`SepaInstantCreditTransferOut`,accountId:L}]})},parameters:{a11y:{test:`off`}},render:U,play:async({canvas:e})=>{await $(e),await Q(e,`Some transactions can't be reported`,`Remove them from your report to continue.`)}},Xt={args:{makeApi:qt},parameters:{a11y:{test:`off`}},render:U,play:async({canvas:e})=>{let t=await $(e);await M(await e.findByRole(`alert`)).toHaveTextContent(`REWE`),await t.click(e.getByRole(`button`,{name:/^Remove REWE/})),await G(e,t,`Describe what happened`),await M(e.queryByRole(`alert`)).toBeNull()}},kt.__docgenInfo={description:``,methods:[],displayName:`Flow`},Zt=[`Flow`,`ReportForYourself`,`ReportForSomeoneElse`,`MembersLoadError`,`ReportForYourselfWhileMembersFailed`,`CancelOnIntro`,`ErrorOnSave`,`FlowOnMobile`,`ErrorOnSubmit`,`SentBackToAStep`,`RejectedThenTryAgain`,`TryAgainFails`,`Rejected`,`AlreadyReportedSentBack`,`TooOldSentBack`,`NotReportableSentBack`,`RemoveSentBackTransaction`]})))()}Qt();export{Kt as AlreadyReportedSentBack,Pt as CancelOnIntro,Lt as ErrorOnSave,zt as ErrorOnSubmit,kt as Flow,Rt as FlowOnMobile,Mt as MembersLoadError,Yt as NotReportableSentBack,Gt as Rejected,Ut as RejectedThenTryAgain,Xt as RemoveSentBackTransaction,jt as ReportForSomeoneElse,At as ReportForYourself,Nt as ReportForYourselfWhileMembersFailed,Bt as SentBackToAStep,Jt as TooOldSentBack,Wt as TryAgainFails,Zt as __namedExportsOrder,Tt as default};
//# sourceMappingURL=FraudReport.stories-BjzRgCNy.js.map