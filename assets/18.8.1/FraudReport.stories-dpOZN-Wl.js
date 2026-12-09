import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{s as t}from"./iframe-HJgDf7MK.js";import{A as n,C as r,G as i,J as a,L as o,M as s,O as c,Ot as l,R as u,U as d,W as f,i as p,kt as m,m as h,on as g,p as _,r as v,sn as ee}from"./ScrollView-DPa38vnv.js";import{n as y,t as b}from"./LakeAlert-CIXu4CDv.js";import{n as x,r as te,t as S}from"./_StoriesComponents-p1t-dxUB.js";import{c as ne,i as re,n as ie,r as ae,s as oe,t as se}from"./resume-Xanrugxw.js";import{a as ce,n as le,o as ue,t as de}from"./TransactionPicker-DobfnDAZ.js";import{i as fe,n as pe,r as me,t as he}from"./CardDetailsStep-D38qYhjZ.js";import{a as ge,c as _e,i as ve,o as ye,r as be,s as xe,t as C}from"./stepper-bhet8fD1.js";import{i as Se,n as Ce,r as we}from"./FraudReportLayout-Vq8mR3UG.js";import{n as Te,t as Ee}from"./DocumentsStep-BJX9Nl4O.js";import{i as De,t as Oe}from"./FraudsterDetailsStep-Db_qCWiD.js";import{r as ke,t as Ae}from"./IncidentStep-9tcRUAlG.js";import{n as je,t as Me}from"./IntroStep-DUq7mUwd.js";import{n as Ne,t as Pe}from"./RejectedStep-Dz677ufR.js";import{n as Fe,t as Ie}from"./ReviewStep-D4-lDaCf.js";import{n as Le,t as Re}from"./SubmittedStep-DuopVwj8.js";import{n as ze,t as Be}from"./TransactionsStep--0yYBYc4.js";import{n as Ve,t as He}from"./TransferDetailsStep-CW1Iz19Z.js";import{i as Ue,n as We,r as Ge,t as Ke}from"./VictimStep-Dw2R0eXB.js";import{n as qe,r as Je,t as Ye}from"./fakeApi-D-E_sCQ6.js";var w,T,Xe,Ze,E;function Qe(){return(Qe=e((()=>{r(),y(),p(),w=t(),m(),f(),ue(),pe(),Te(),we(),De(),ke(),je(),Ne(),Fe(),Le(),ze(),Ve(),We(),T=a(),Xe=({message:e})=>{let t=Se();return(0,T.jsxs)(l,{role:`alert`,children:[(0,T.jsx)(b,{variant:`error`,title:e}),(0,T.jsx)(v,{height:t?16:24})]})},Ze=e=>{let t=e,n=t?.querySelector(`[role="alert"], [role="heading"]`)??t;n!=null&&(n.hasAttribute(`tabindex`)||n.setAttribute(`tabindex`,`-1`),n.focus())},E=({flow:e,api:t,accountMemberships:n,accountMembershipsLoadFailed:r,onRetryAccountMemberships:i,currentAccountMembership:a,renderPicker:s,renderTransactionLink:c})=>{let{step:u,values:f,detailsSteps:p,saving:m,error:h,errorCall:g}=e,_=(0,w.useRef)(null),v=(0,w.useRef)(u),[ee,y]=(0,w.useState)(o.None());(0,w.useEffect)(()=>{v.current!==u&&(v.current=u,Ze(_.current))},[u]);let b={values:f,onNext:e.next,onPrevious:e.previous,loading:m},x=h.filter(({kind:e})=>u!==`Rejected`||e===`error`),te=[...n,...a.match({Some:e=>[e],None:()=>[]})].find(({id:e})=>e===f.victimAccountMembershipId)?.name,S=d(u).with(`Intro`,()=>(0,T.jsx)(Me,{onStart:()=>e.next(),onCancel:e.cancel})).with(`Victim`,()=>(0,T.jsx)(Ke,{values:f,onNext:e.next,transactions:f.transactions,currentAccountMembership:a,canReportForOthers:e.canReportForOthers,accountMemberships:n,accountMembershipsLoadFailed:r,onRetryAccountMemberships:i})).with(`Transactions`,()=>(0,T.jsx)(Be,{...b,renderPicker:s})).with(`Incident`,()=>(0,T.jsx)(Ae,{...b})).with(`Card`,()=>(0,T.jsx)(he,{...b})).with(`Transfer`,()=>(0,T.jsx)(He,{...b})).with(`Fraudster`,()=>(0,T.jsx)(Oe,{...b})).with(`Documents`,()=>e.supportingDocumentCollectionId.match({None:()=>null,Some:e=>(0,T.jsx)(Ee,{supportingDocumentCollectionId:e,api:t,initialDocuments:ee.flatMap(t=>t.collectionId===e?o.Some(t.documents):o.None()).getOr([]),onDocumentsChange:t=>y(o.Some({collectionId:e,documents:t})),...b},e)})).with(`Review`,()=>(0,T.jsx)(Ie,{values:f,victimName:te,onSubmit:()=>e.next(),onPrevious:e.previous,loading:m,renderTransactionLink:c})).with(`Submitted`,()=>(0,T.jsx)(Re,{})).with(`Rejected`,()=>(0,T.jsx)(Pe,{loading:m,onRetry:()=>e.retry()})).exhaustive();return(0,T.jsx)(l,{ref:_,children:u===`Intro`?S:(0,T.jsxs)(Ce,{activeStep:u,detailsSteps:p,children:[x.match({None:()=>null,Some:e=>(0,T.jsx)(Xe,{message:ce(e,g.toUndefined())})}),S]})})},E.__docgenInfo={description:``,methods:[],displayName:`FraudReport`,props:{flow:{required:!0,tsType:{name:`ReturnType`,elements:[{name:`useFraudReportFlow`}],raw:`ReturnType<typeof useFraudReportFlow>`},description:``},api:{required:!0,tsType:{name:`Pick`,elements:[{name:`signature`,type:`object`,raw:`{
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
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}],required:!0}},{key:`executionDate`,value:{name:`string`,required:!0}},{key:`counterparty`,value:{name:`string`,required:!0}},{key:`amount`,value:{name:`signature`,type:`object`,raw:`{ value: string; currency: string }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`currency`,value:{name:`string`,required:!0}}]},required:!0}}]}},name:`transaction`}],return:{name:`ReactElement`}}},description:``}}}})))()}var $e;function et(){return(et=e((()=>{$e=({transactions:e,fraudDetails:t,fraudCardDetails:n,fraudTransferDetails:r,victimAccountMembershipId:i,externalReference:a})=>({transactions:e,victimAccountMembershipId:i??void 0,reportedReason:t?.reportedReason,reportedTypology:t?.reportedTypology,description:t?.description,discoveredAt:t?.discoveredAt??void 0,discoveryDetails:t?.discoveryDetails??void 0,fraudsterChannels:t?.fraudsterChannels,sharedInformationWithFraudster:t?.sharedInformationWithFraudster,hasFiledPoliceComplaint:t?.hasFiledPoliceComplaint??void 0,isLostOrStolen:n?.isLostOrStolen??void 0,lostOrStolenNoticedAt:n?.lostOrStolenNoticedAt??void 0,hasContactedMerchant:n?.hasContactedMerchant??void 0,hasContactedBankOrBeneficiary:r?.hasContactedBankOrBeneficiary??void 0,externalReference:a??void 0})})))()}var tt,nt,rt,it,at,ot;function st(){return(st=e((()=>{r(),f(),ye(),tt=[`Victim`,`Transactions`,`Incident`,...ve],nt=(e,{detailsSteps:t})=>t.includes(e)?e:d(e).returnType().with(`Fraudster`,()=>`Incident`).with(`Card`,`Transfer`,()=>`Transactions`).exhaustive(),rt=({path:e},t)=>d(e).returnType().with([`victimAccountMembershipId`],()=>o.Some(`Victim`)).with([`transactionIds`],()=>o.Some(`Transactions`)).with([`fraudDetails`,i.union(`fraudsterChannels`,`sharedInformationWithFraudster`)],()=>o.Some(nt(`Fraudster`,t))).with([`fraudDetails`],[`fraudDetails`,i.union(`reportedReason`,`reportedTypology`,`description`,`discoveredAt`,`discoveryDetails`)],()=>o.Some(`Incident`)).with([`fraudCardDetails`],[`fraudCardDetails`,i.union(`isLostOrStolen`,`lostOrStolenNoticedAt`)],()=>o.Some(nt(`Card`,t))).otherwise(()=>o.None()),it=(e,t)=>{let n=s(e,e=>rt(e,t));return tt.find(e=>n.includes(e))??`Rejected`},at=(e,{selectedTransactionIds:t})=>{let n=new Set(e.map(({transactionId:e})=>e));return t.some(e=>n.has(e))&&t.some(e=>!n.has(e))},ot=(e,t)=>d(e).returnType().with({__typename:`AccountMembershipNotFoundRejection`},()=>t.canReportForOthers?`Victim`:`Rejected`).with({__typename:i.union(`DisputeCaseTransactionsNotFoundRejection`,`DisputeCaseTransactionsNotReportableRejection`,`DisputeCaseTransactionsLimitExceededRejection`,`DisputeCaseMultipleAccountsRejection`,`DisputeCaseMultipleCardHoldersRejection`,`DisputeCaseDetailsNotApplicableRejection`)},()=>`Transactions`).with({__typename:`DisputeCaseIncompleteRejection`},({missingFields:e})=>it(e,t)).with({__typename:`DisputeCaseWrongStatusRejection`,currentStatus:`Submitted`},()=>`Submitted`).with({__typename:i.union(`DisputeCaseTransactionsAlreadyReportedRejection`,`DisputeCaseTransactionsOutsideReportingWindowRejection`),transactions:i.when(e=>at(e,t))},()=>`Transactions`).with({__typename:i.union(`DisputeCaseTransactionsAlreadyReportedRejection`,`DisputeCaseTransactionsOutsideReportingWindowRejection`,`DisputeCaseWrongStatusRejection`,`DisputeCaseNotFoundRejection`)},()=>`Rejected`).exhaustive()})))()}var D,O,k,ct,lt,A,j,ut,dt,ft,pt;function mt(){return(mt=e((()=>{r(),D=t(),f(),fe(),et(),_e(),st(),ie(),be(),ae(),ye(),Ue(),O={step:`Intro`,values:{transactions:[]},savedCase:o.None(),savedTransactionIds:[],saving:!1,error:o.None(),resumable:n.NotAsked(),failedCall:o.None()},k=e=>e.map(()=>o.None()),ct=e=>e.resumable.toOption().flatMap(e=>e),lt=5e3,A=e=>e===`Submitted`||e===`Rejected`,j=(e,t,n,r,i)=>{let a=d(n).returnType().with({kind:`rejection`},({rejection:e})=>ot(e,{detailsSteps:C(t),selectedTransactionIds:oe(t),canReportForOthers:i})).with({kind:`error`},()=>e.step).exhaustive();return{step:a,error:a===`Submitted`?o.None():o.Some({error:n,call:r})}},ut=e=>ge.flatMap(t=>t===`Details`?C(e):[t]),dt=(e,t)=>{let n=ut(t);return o.fromUndefined(n[n.indexOf(e)+1]).getOr(e)},ft=(e,t)=>d(e).returnType().with(`Intro`,()=>o.Some({type:`Started`})).with(`Victim`,`Transactions`,`Incident`,`Card`,`Transfer`,`Fraudster`,`Documents`,e=>o.Some({type:`StepDone`,step:e})).with(`Review`,()=>xe(t.transactions).map(e=>({type:`Submitted`,rail:e}))).with(`Submitted`,`Rejected`,()=>o.None()).exhaustive(),pt=({api:e,onExit:t,onEvent:r,resumeFrom:i,canReportForOthers:a})=>{let[s,c]=(0,D.useState)(()=>i==null?O:{...O,resumable:n.Loading()}),l=(0,D.useRef)(!1),u=(0,D.useRef)(!1),f=(0,D.useRef)(t),p=(0,D.useRef)(r),m=(0,D.useRef)(!1),h=(0,D.useRef)({api:e,resumeFrom:i});(0,D.useLayoutEffect)(()=>{f.current=t,p.current=r}),(0,D.useEffect)(()=>(u.current=!0,()=>{u.current=!1}),[]),(0,D.useEffect)(()=>{let{api:e,resumeFrom:t}=h.current;if(t==null)return;let r=e.findDrafts(t),i=e=>{c(t=>({...t,resumable:t.resumable.isLoading()?n.Done(e):t.resumable}))},a=setTimeout(()=>{r.cancel(),i(o.None())},lt);return r.onResolve(e=>{clearTimeout(a),i(e.toOption().flatMap(e=>o.fromUndefined(e[0])))}),()=>{clearTimeout(a),r.cancel()}},[]),(0,D.useLayoutEffect)(()=>{l.current=s.saving},[s]);let g=(0,D.useCallback)((t,n)=>d(t).returnType().with(`Intro`,`Victim`,`Documents`,`Submitted`,`Rejected`,()=>o.None()).with(`Transactions`,`Incident`,`Card`,`Transfer`,`Fraudster`,()=>o.Some(s.savedCase.match({None:()=>e.draft(re(n)),Some:t=>e.update(ne({disputeCaseId:t.id,values:n,savedTransactionIds:s.savedTransactionIds}))}))).with(`Review`,()=>s.savedCase.map(({id:t})=>e.submit({disputeCaseId:t}))).exhaustive(),[e,s]),_=(0,D.useCallback)((e,t,n)=>{let r=oe(t);l.current=!0,c(e=>({...e,values:t,saving:!0,error:o.None()})),n.onResolve(n=>{n.match({Ok:n=>{c(i=>({...i,savedCase:o.Some(n),savedTransactionIds:r,saving:!1,step:dt(e,t),failedCall:o.None()})),ft(e,t).tapSome(e=>p.current?.(e))},Error:n=>{let r=j(s,t,n,e===`Review`?`Submit`:`Save`,a);c(n=>({...n,saving:!1,failedCall:o.Some({step:e,values:t}),...r})),s.step!==`Rejected`&&r.step===`Rejected`&&n.kind===`rejection`&&p.current?.({type:`Rejected`,rejection:n.rejection.__typename})}})})},[a,s]),v=(0,D.useCallback)((e={})=>{if(l.current||s.saving||A(s.step)||s.step===`Intro`&&s.resumable.isLoading()||s.step===`Review`&&s.savedCase.isNone())return;let t={...s.values,...e},{changed:n,kept:r}=Ge({transactions:t.transactions,previousVictimAccountMembershipId:s.values.victimAccountMembershipId,victimAccountMembershipId:e.victimAccountMembershipId}),i=n?{...t,transactions:r,...me}:t;g(s.step,i).match({None:()=>{c(e=>({...e,values:i,step:dt(s.step,i),error:o.None(),resumable:k(e.resumable)})),ft(s.step,i).filter(({type:e})=>e!==`Started`||!m.current).tapSome(e=>p.current?.(e)),m.current=!0},Some:e=>_(s.step,i,e)})},[g,_,s]),ee=(0,D.useCallback)(()=>{if(l.current||s.saving||A(s.step))return;let e=ut(s.values);o.fromUndefined(e[e.indexOf(s.step)-1]).tapSome(e=>{c(t=>({...t,step:e,error:o.None()}))})},[s]),y=(0,D.useCallback)(()=>{u.current&&(c(O),f.current())},[]),b=(0,D.useCallback)(({cancelCase:e,disputeCaseId:t})=>{l.current=!0,c(e=>({...e,saving:!0,error:o.None()})),e({disputeCaseId:t}).onResolve(e=>{e.match({Ok:y,Error:e=>d(e).with({kind:`rejection`},()=>{let t=j(s,s.values,e,`Cancel`,a);t.step===`Submitted`?c(e=>({...e,saving:!1,...t})):y()}).with({kind:`error`},()=>{c(t=>({...t,saving:!1,error:o.Some({error:e,call:`Cancel`})}))}).exhaustive()})})},[a,y,s]),x=(0,D.useCallback)(()=>{if(l.current||s.saving)return;let t=A(s.step)?o.None():s.savedCase.map(({id:e})=>e);o.allFromDict({cancelCase:o.fromUndefined(e.cancel),disputeCaseId:t}).match({None:y,Some:b})},[e,y,b,s]),te=(0,D.useCallback)(()=>{l.current||s.saving||s.step!==`Rejected`||s.failedCall.tapSome(({step:e,values:t})=>{g(e,t).tapSome(n=>_(e,t,n))})},[g,_,s]),S=(0,D.useCallback)(()=>{l.current||s.saving||s.step!==`Intro`||ct(s).tapSome(e=>{let t=$e(e);m.current=!0,c(n=>({...n,step:se(t,h.current.resumeFrom?.transactionIds),values:t,savedCase:o.Some(e),savedTransactionIds:oe(t),error:o.None(),resumable:k(n.resumable)}))})},[s]),ie=(0,D.useCallback)(()=>{l.current||s.saving||s.step!==`Intro`||ct(s).tapSome(t=>{e.cancel==null?c(e=>({...e,error:o.None(),resumable:k(e.resumable)})):(l.current=!0,c(e=>({...e,saving:!0,error:o.None()})),e.cancel({disputeCaseId:t.id}).onResolve(e=>{c(n=>{let r={resumable:k(n.resumable)};return{...n,saving:!1,...e.match({Ok:()=>r,Error:e=>{let n=j(s,s.values,e,`Cancel`,a);return d(e).returnType().with({kind:`rejection`},()=>n.step===`Submitted`?{...n,...r,savedCase:o.Some(t)}:r).with({kind:`error`},()=>({error:o.Some({error:e,call:`Cancel`})})).exhaustive()}})}})}))})},[e,a,s]);return{step:s.step,detailsSteps:C(s.values),values:s.values,disputeCaseId:s.savedCase.map(({id:e})=>e),supportingDocumentCollectionId:s.savedCase.map(({supportingDocumentCollection:e})=>e.id),saving:s.saving,error:s.error.map(({error:e})=>e),errorCall:s.error.map(({call:e})=>e),next:v,previous:ee,cancel:x,retry:te,canReportForOthers:a,resumable:s.resumable,resume:S,startOver:ie}}})))()}var M,N,P,F,I,L,R,ht,z,gt,B,_t,V,vt,yt,H,U,W,G,K,q,J,bt,Y,xt,St,Ct,wt,Tt,Et,Dt,X,Ot,Z,kt,At,jt,Q,$,Mt,Nt,Pt,Ft,It;function Lt(){return(Lt=e((()=>{r(),h(),M=t(),g(),m(),Qe(),le(),mt(),Je(),te(),N=a(),{expect:P,fn:F,userEvent:I,waitFor:L,within:R}=__STORYBOOK_MODULE_TEST__,ht={title:`Fraud report/FraudReport`,component:E},z=`account-1`,gt=ee.create({mobile:{maxWidth:390}}),B={id:`member-1`,name:`Julia Fox`},_t={id:`member-2`,name:`Nicolas Martin`},V=qe(`abe8df9b-1877-46ac-8535-ed01d88be739`,`SepaCreditTransferOut`,{counterparty:`REWE`,executionDate:`2026-11-04T12:00:00.000Z`,amount:{value:`3010.99`,currency:`EUR`}}),vt=qe(`79a640cb-6223-423c-8321-4192f73f668b`,`SepaInstantCreditTransferOut`,{counterparty:`Lidl`,executionDate:`2026-11-03T12:00:00.000Z`,amount:{value:`9434.69`,currency:`EUR`}}),yt=[V,vt].map(e=>({transaction:e,cardAccountMembershipId:null,alreadyReported:!1})),H=(e={})=>Ye({transactions:[{id:V.id,type:`SepaCreditTransferOut`,accountId:z},{id:vt.id,type:`SepaInstantCreditTransferOut`,accountId:z}],accountMemberships:[B,_t].map(({id:e})=>({id:e,accountId:z})),...e}),U=({makeApi:e,canReportForOthers:t=!1,asOperator:n=!1,accountMembershipsLoadFailed:r,onRetryAccountMemberships:i})=>{let[a]=(0,M.useState)(e),[s,c]=(0,M.useState)(!1),l=pt({api:a,onExit:()=>c(!0),canReportForOthers:t});return s?null:(0,N.jsx)(_,{variant:`live`,children:(0,N.jsx)(E,{flow:l,api:a,accountMemberships:r===!0?[]:[B,_t],accountMembershipsLoadFailed:r,onRetryAccountMemberships:i,currentAccountMembership:n?o.None():o.Some(B),renderPicker:e=>(0,N.jsx)(de,{...e,rows:yt,victimAccountMembershipId:l.values.victimAccountMembershipId})})})},W=()=>(0,N.jsx)(S,{title:`Fraud report`,description:[`The whole flow, from the intro to the confirmation, on the fake adapter`],children:(0,N.jsx)(x,{title:`Report for yourself`,children:(0,N.jsx)(U,{makeApi:()=>H({delay:300})})})}),G=e=>(0,N.jsx)(U,{...e}),K=(e,t)=>e.findByRole(`heading`,{name:t}),q=async(e,t,n,r=`Continue`)=>(await t.click(e.getByRole(`button`,{name:r})),K(e,n)),J=(e,t)=>L(()=>P(e.getByRole(`button`,{name:t})).toHaveAttribute(`aria-busy`,`true`)),bt=async(e,t)=>{let n=R(document.body);await t.click(e.getByRole(`button`,{name:`Select transactions`})),await t.click(await n.findByRole(`checkbox`,{name:/^Select REWE/})),await t.click(n.getByRole(`button`,{name:`Confirm selection`})),await L(()=>P(n.queryByRole(`button`,{name:`Confirm selection`})).toBeNull())},Y=async(e,{checkLoading:t=!1,forNicolas:n=!1}={})=>{let r=I.setup({pointerEventsCheck:0}),i=R(document.body);await r.click(e.getByRole(`button`,{name:`Start`}));let a=await K(e,n?`Choose who this report is for`:`Confirm who this report is for`);await L(()=>P(a).toHaveFocus()),n?(await r.click(e.getByText(`No`)),await r.click(await e.findByRole(`button`,{name:/Who are you reporting for\?/})),await r.click(await i.findByRole(`option`,{name:/Nicolas Martin/}))):await P(e.getByText(`Julia Fox`)).toBeVisible();let o=await q(e,r,`Select transactions to report`);await L(()=>P(o).toHaveFocus()),await bt(e,r),await r.click(e.getByRole(`button`,{name:`Continue`})),t&&await J(e,`Continue`),await K(e,`Describe what happened`),await r.click(e.getByText(`No`)),await r.type(e.getByRole(`textbox`,{name:`What happened`}),`Payments I didn't make`),await r.click(e.getByRole(`button`,{name:`Type of fraud`}));let[s]=i.getAllByRole(`option`);s!=null&&await r.click(s),await q(e,r,`Select who you informed about the fraud`),await q(e,r,`Add supporting documents`),await r.upload(e.getByLabelText(/Police report/),new File([`file`],`police_report.pdf`,{type:`application/pdf`})),await P(await e.findByText(`police_report.pdf`)).toBeVisible();let c=await q(e,r,`Check your report`,`Review report`);return await L(()=>P(c).toHaveFocus()),r},xt={args:{makeApi:()=>H()},parameters:{a11y:{test:`off`}},render:G,play:async({canvas:e})=>{let t=await Y(e);await P(e.getByText(`Julia Fox`)).toBeVisible(),await P(e.getByText(`Payments I didn't make`)).toBeVisible(),await q(e,t,`Add supporting documents`,`Previous`),await P(await e.findByText(`police_report.pdf`)).toBeVisible(),await q(e,t,`Check your report`,`Review report`),await P(e.getByText(/^\d+\. Confirmation$/)).toBeVisible();let n=await q(e,t,`Report submitted`,`Submit report`);await L(()=>P(n).toHaveFocus()),await P(e.queryByText(/^\d+\. Confirmation$/)).toBeNull()}},St={args:{makeApi:()=>H(),canReportForOthers:!0},parameters:{a11y:{test:`off`}},render:G,play:async({canvas:e})=>{let t=await Y(e,{forNicolas:!0});await P(e.getByText(`Nicolas Martin`)).toBeVisible(),await P(e.queryByText(`Julia Fox`)).toBeNull(),await q(e,t,`Report submitted`,`Submit report`)}},Ct={args:{makeApi:()=>H(),canReportForOthers:!0,asOperator:!0,accountMembershipsLoadFailed:!0,onRetryAccountMemberships:F()},parameters:{a11y:{test:`off`}},render:G,play:async({args:e,canvas:t})=>{let n=I.setup({pointerEventsCheck:0});await n.click(t.getByRole(`button`,{name:`Start`}));let r=await K(t,`Choose who this report is for`);await L(()=>P(r).toHaveFocus());let i=t.getByRole(`alert`);await P(i).toHaveTextContent(`We couldn't load the account members. Try again.`),await n.click(R(i).getByRole(`button`,{name:`Try again`})),await P(e.onRetryAccountMemberships).toHaveBeenCalledTimes(1)}},wt={args:{makeApi:()=>H(),accountMembershipsLoadFailed:!0},parameters:{a11y:{test:`off`}},render:G,play:async({canvas:e})=>{await Y(e),await P(e.getByText(`Julia Fox`)).toBeVisible()}},Tt={args:{makeApi:()=>H()},parameters:{a11y:{test:`off`}},render:G,play:async({canvas:e,canvasElement:t})=>{let n=I.setup({pointerEventsCheck:0});await K(e,`Report fraud`),await n.click(e.getByRole(`button`,{name:`Cancel`})),await L(()=>P(t).toBeEmptyDOMElement())}},Et=()=>c.value(u.Error({kind:`error`,error:Error(`Network error`)})),Dt=()=>c.value(u.Error({kind:`rejection`,rejection:{__typename:`DisputeCaseIncompleteRejection`,message:``,missingFields:[{path:[`fraudDetails`,`reportedTypology`]}]}})),X=(e,t)=>{let n=0;return{...e,submit:r=>{let i=t[n++]??`send`;return i===`networkError`?Et():i===`typologyMissing`?Dt():e.submit(r)}}},Ot={args:{makeApi:()=>{let e=H();return{...e,draft:F(e.draft).mockImplementationOnce(Et)}}},parameters:{a11y:{test:`off`}},render:G,play:async({canvas:e})=>{let t=I.setup({pointerEventsCheck:0});await t.click(e.getByRole(`button`,{name:`Start`})),await q(e,t,`Select transactions to report`),await bt(e,t),await t.click(e.getByRole(`button`,{name:`Continue`})),await P(await e.findByRole(`alert`)).toHaveTextContent(`We couldn't save your changes. Try again.`),await P(e.getByRole(`heading`,{name:`Select transactions to report`})).toBeVisible(),await q(e,t,`Describe what happened`),await P(e.queryByRole(`alert`)).toBeNull()}},Z=async(e,t)=>{let{left:n,right:r}=t.getBoundingClientRect(),i=e.map(e=>e.getBoundingClientRect());await P(i.map(({height:e})=>e)).toEqual(i.map(()=>40)),await P(i[0]?.left).toBeCloseTo(n,0),await P(i.at(-1)?.right).toBeCloseTo(r,0)},kt={args:{makeApi:()=>H()},globals:{viewport:{value:`mobile1`,isRotated:!1}},parameters:{a11y:{test:`off`}},render:e=>(0,N.jsx)(x,{title:`Mobile`,style:gt.mobile,children:(0,N.jsx)(l,{testID:`report`,children:(0,N.jsx)(U,{...e})})}),play:async({canvas:e})=>{let t=I.setup({pointerEventsCheck:0}),n=e.getByTestId(`report`);await Z([e.getByRole(`button`,{name:`Cancel`}),e.getByRole(`button`,{name:`Start`})],n),await q(e,t,`Confirm who this report is for`,`Start`),await Z([e.getByRole(`button`,{name:`Continue`})],n),await q(e,t,`Select transactions to report`),await P(e.getByRole(`button`,{name:`Select transactions`}).getBoundingClientRect().height).toBe(40),await Z([e.getByRole(`button`,{name:`Previous`}),e.getByRole(`button`,{name:`Continue`})],n)}},At={args:{makeApi:()=>X(H(),[`networkError`])},parameters:{a11y:{test:`off`}},render:G,play:async({canvas:e})=>{let t=await Y(e);await t.click(e.getByRole(`button`,{name:`Submit report`})),await P(await e.findByRole(`alert`)).toHaveTextContent(`An error occurred`),await P(e.getByRole(`heading`,{name:`Check your report`})).toBeVisible(),await q(e,t,`Report submitted`,`Submit report`),await P(e.queryByText(`An error occurred`)).toBeNull()}},jt={args:{makeApi:()=>X(H(),[`typologyMissing`])},parameters:{a11y:{test:`off`}},render:G,play:async({canvas:e})=>{await(await Y(e)).click(e.getByRole(`button`,{name:`Submit report`})),await K(e,`Describe what happened`);let t=e.getByRole(`alert`);await P(t).toHaveTextContent(`Some information is missing from this report`),await L(()=>P(t).toHaveFocus())}},Q=()=>H({delay:300,alreadyReported:[{transactionId:V.id,disputeCaseId:null}]}),$=F(),Mt=()=>{let e=Q();return $.mockReset(),$.mockImplementation(e.submit),{...e,submit:$}},Nt={args:{makeApi:Mt},parameters:{a11y:{test:`off`}},render:G,play:async({canvas:e})=>{let t=await Y(e,{checkLoading:!0});await t.click(e.getByRole(`button`,{name:`Submit report`})),await J(e,`Submit report`);let n=await K(e,`Report not submitted`);await L(()=>P(n).toHaveFocus()),await P(e.getByRole(`listitem`,{current:`step`})).toHaveTextContent(`Confirmation`),await P(e.queryByRole(`alert`)).toBeNull(),await P($).toHaveBeenCalledTimes(1),await t.click(e.getByRole(`button`,{name:`Try again`})),await J(e,`Try again`),await L(()=>P($).toHaveBeenCalledTimes(2)),await P($.mock.calls[1]).toEqual($.mock.calls[0]),await L(()=>P(e.getByRole(`button`,{name:`Try again`})).toHaveAttribute(`aria-busy`,`false`)),await P(e.getByRole(`heading`,{name:`Report not submitted`})).toBeVisible(),await P(e.queryByRole(`alert`)).toBeNull()}},Pt={args:{makeApi:()=>X(Q(),[`send`,`networkError`])},parameters:{a11y:{test:`off`}},render:G,play:async({canvas:e})=>{let t=await Y(e);await q(e,t,`Report not submitted`,`Submit report`),await t.click(e.getByRole(`button`,{name:`Try again`})),await P(await e.findByRole(`alert`)).toHaveTextContent(`An error occurred`),await P(e.getByRole(`heading`,{name:`Report not submitted`})).toBeVisible()}},Ft={args:{makeApi:()=>H({alreadyReported:[{transactionId:V.id,disputeCaseId:null}]})},render:e=>(0,N.jsx)(S,{title:`Rejected`,description:[`The report ends on the rejected screen`],children:(0,N.jsx)(x,{title:`Desktop`,children:(0,N.jsx)(U,{...e})})}),play:async({canvas:e})=>{let t=await Y(e);await q(e,t,`Report not submitted`,`Submit report`)}},W.__docgenInfo={description:``,methods:[],displayName:`Flow`},It=[`Flow`,`ReportForYourself`,`ReportForSomeoneElse`,`MembersLoadError`,`ReportForYourselfWhileMembersFailed`,`CancelOnIntro`,`ErrorOnSave`,`FlowOnMobile`,`ErrorOnSubmit`,`SentBackToAStep`,`RejectedThenTryAgain`,`TryAgainFails`,`Rejected`]})))()}Lt();export{Tt as CancelOnIntro,Ot as ErrorOnSave,At as ErrorOnSubmit,W as Flow,kt as FlowOnMobile,Ct as MembersLoadError,Ft as Rejected,Nt as RejectedThenTryAgain,St as ReportForSomeoneElse,xt as ReportForYourself,wt as ReportForYourselfWhileMembersFailed,jt as SentBackToAStep,Pt as TryAgainFails,It as __namedExportsOrder,ht as default};
//# sourceMappingURL=FraudReport.stories-dpOZN-Wl.js.map