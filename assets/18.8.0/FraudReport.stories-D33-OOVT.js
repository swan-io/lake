import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{s as t}from"./iframe-DfQiSI2J.js";import{A as n,C as r,G as i,J as a,L as o,M as s,O as c,Ot as l,P as u,R as d,U as f,W as p,i as m,kt as h,m as g,p as _,r as v}from"./ScrollView-w9bRD-Rt.js";import{n as ee,t as y}from"./LakeAlert-hzUJjmR6.js";import{n as b,r as te,t as x}from"./_StoriesComponents-4ifhoYus.js";import{a as ne,n as re,o as ie,t as ae}from"./TransactionPicker-Z1m3UnEQ.js";import{i as oe,n as se,r as ce,t as le}from"./CardDetailsStep-CKvBo-0d.js";import{a as S,c as ue,d as de,i as fe,l as pe,n as me,o as he,r as ge,s as _e,u as ve}from"./FraudReportLayout-PDtVy51Y.js";import{n as ye,t as be}from"./DocumentsStep-C3tfsSr7.js";import{i as xe,t as Se}from"./FraudsterDetailsStep-CNgNm3oO.js";import{r as Ce,t as we}from"./IncidentStep-BisZf6SR.js";import{n as Te,t as Ee}from"./IntroStep-mImKChON.js";import{n as De,t as Oe}from"./RejectedStep-C2hMU7gS.js";import{a as ke,c as Ae,i as je,n as Me,o as Ne,r as Pe,s as C,t as Fe}from"./ReviewStep-CwRmV-kd.js";import{n as Ie,t as Le}from"./SubmittedStep-ChvxTGrh.js";import{n as Re,t as ze}from"./TransactionsStep-ByCkpw__.js";import{n as Be,t as Ve}from"./TransferDetailsStep-DuzEC9sn.js";import{i as He,n as Ue,r as We,t as Ge}from"./VictimStep-DBiyMrU8.js";import{n as Ke,r as qe,t as Je}from"./fakeApi-Deqxvhxb.js";var w,T,Ye,Xe,E;function Ze(){return(Ze=e((()=>{r(),ee(),m(),w=t(),h(),p(),ie(),se(),ye(),ge(),xe(),Ce(),Te(),De(),Me(),Ie(),Re(),Be(),Ue(),T=a(),Ye=({message:e})=>{let t=fe();return(0,T.jsxs)(l,{role:`alert`,children:[(0,T.jsx)(y,{variant:`error`,title:e}),(0,T.jsx)(v,{height:t?16:24})]})},Xe=e=>{let t=e,n=t?.querySelector(`[role="alert"]`),r=t?.querySelector(`[role="heading"]`),i=n??r??t;i!=null&&(i.hasAttribute(`tabindex`)||i.setAttribute(`tabindex`,`-1`),i.focus())},E=({flow:e,api:t,accountMemberships:n,currentAccountMembership:r,renderPicker:i,renderTransactionLink:a})=>{let{step:s,values:c,detailsSteps:u,saving:d,error:p}=e,m=(0,w.useRef)(null),h=(0,w.useRef)(s),[g,_]=(0,w.useState)(o.None());(0,w.useEffect)(()=>{h.current!==s&&(h.current=s,Xe(m.current))},[s]);let v={values:c,onNext:e.next,onPrevious:e.previous,loading:d},ee=p.filter(({kind:e})=>s!==`Rejected`||e===`error`),y=n.find(({id:e})=>e===c.victimAccountMembershipId)?.name,b=f(s).with(`Intro`,()=>(0,T.jsx)(Ee,{onStart:()=>e.next()})).with(`Victim`,()=>(0,T.jsx)(Ge,{values:c,onNext:e.next,transactions:c.transactions,currentAccountMembership:r,canReportForOthers:e.canReportForOthers,accountMemberships:n})).with(`Transactions`,()=>(0,T.jsx)(ze,{...v,renderPicker:i})).with(`Incident`,()=>(0,T.jsx)(we,{...v})).with(`Card`,()=>(0,T.jsx)(le,{...v})).with(`Transfer`,()=>(0,T.jsx)(Ve,{...v})).with(`Fraudster`,()=>(0,T.jsx)(Se,{...v})).with(`Documents`,()=>e.supportingDocumentCollectionId.match({None:()=>null,Some:e=>(0,T.jsx)(be,{supportingDocumentCollectionId:e,api:t,initialDocuments:g.flatMap(t=>t.collectionId===e?o.Some(t.documents):o.None()).getOr([]),onDocumentsChange:t=>_(o.Some({collectionId:e,documents:t})),...v},e)})).with(`Review`,()=>(0,T.jsx)(Fe,{values:c,victimName:y,onSubmit:()=>e.next(),onPrevious:e.previous,loading:d,renderTransactionLink:a})).with(`Submitted`,()=>(0,T.jsx)(Le,{})).with(`Rejected`,()=>(0,T.jsx)(Oe,{loading:d,onRetry:()=>e.retry()})).exhaustive();return(0,T.jsx)(l,{ref:m,children:s===`Intro`?b:(0,T.jsxs)(me,{activeStep:s,detailsSteps:u,children:[ee.match({None:()=>null,Some:e=>(0,T.jsx)(Ye,{message:ne(e)})}),b]})})},E.__docgenInfo={description:``,methods:[],displayName:`FraudReport`,props:{flow:{required:!0,tsType:{name:`ReturnType`,elements:[{name:`useFraudReportFlow`}],raw:`ReturnType<typeof useFraudReportFlow>`},description:``},api:{required:!0,tsType:{name:`Pick`,elements:[{name:`signature`,type:`object`,raw:`{
  draft: (
    input: DraftFraudDisputeCaseInput,
  ) => FraudReportApiResult<FraudReportCase, DraftFraudDisputeCaseRejection>;
  update: (
    input: UpdateDraftFraudDisputeCaseInput,
  ) => FraudReportApiResult<FraudReportCase, UpdateDraftFraudDisputeCaseRejection>;
  submit: (
    input: SubmitDisputeCaseInput,
  ) => FraudReportApiResult<FraudReportCase, SubmitDisputeCaseRejection>;
  cancel: (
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
>`}},required:!0}},{key:`getCase`,value:{name:`signature`,type:`function`,raw:`(input: { disputeCaseId: string }) => FraudReportApiResult<Option<FraudReportCase>>`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{ disputeCaseId: string }`,signature:{properties:[{key:`disputeCaseId`,value:{name:`string`,required:!0}}]}},name:`input`}],return:{name:`Future`,elements:[{name:`Result`,elements:[{name:`signature`,type:`object`,raw:`{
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
}`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Refused"`,required:!0}},{key:`reason`,value:{name:`string`,required:!1}},{key:`reasonCode`,value:{name:`string`,required:!0}}]}}],required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`url`,value:{name:`string`,required:!1}}]}},name:`file`}],return:{name:`Future`,elements:[{name:`Result`,elements:[{name:`unknown`},{name:`unknown`}],raw:`Result<unknown, unknown>`}],raw:`Future<Result<unknown, unknown>>`}},required:!0}}]}},{name:`union`,raw:`"generateUpload" | "uploadFile" | "removeFile"`,elements:[{name:`literal`,value:`"generateUpload"`},{name:`literal`,value:`"uploadFile"`},{name:`literal`,value:`"removeFile"`}]}],raw:`Pick<FraudReportApi, "generateUpload" | "uploadFile" | "removeFile">`},description:``},accountMemberships:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ id: string; name: string; phoneNumber?: string }`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`phoneNumber`,value:{name:`string`,required:!1}}]}}],raw:`FraudReportAccountMembership[]`},description:``},currentAccountMembership:{required:!0,tsType:{name:`Option`,elements:[{name:`signature`,type:`object`,raw:`{ id: string; name: string; phoneNumber?: string }`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`phoneNumber`,value:{name:`string`,required:!1}}]}}],raw:`Option<FraudReportAccountMembership>`},description:``},renderPicker:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(props: FraudReportTransactionPickerProps) => ReactNode`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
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
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}],required:!0}},{key:`executionDate`,value:{name:`string`,required:!0}},{key:`counterparty`,value:{name:`string`,required:!0}},{key:`amount`,value:{name:`signature`,type:`object`,raw:`{ value: string; currency: string }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`currency`,value:{name:`string`,required:!0}}]},required:!0}}]}},name:`transaction`}],return:{name:`ReactElement`}}},description:``}}}})))()}var Qe;function $e(){return($e=e((()=>{Qe=({transactions:e,fraudDetails:t,fraudCardDetails:n,fraudTransferDetails:r,victimAccountMembershipId:i,externalReference:a})=>({transactions:e,victimAccountMembershipId:i??void 0,reportedReason:t?.reportedReason,reportedTypology:t?.reportedTypology,description:t?.description,discoveredAt:t?.discoveredAt??void 0,discoveryDetails:t?.discoveryDetails??void 0,fraudsterChannels:t?.fraudsterChannels,sharedInformationWithFraudster:t?.sharedInformationWithFraudster,hasFiledPoliceComplaint:t?.hasFiledPoliceComplaint??void 0,isLostOrStolen:n?.isLostOrStolen??void 0,lostOrStolenNoticedAt:n?.lostOrStolenNoticedAt??void 0,hasContactedMerchant:n?.hasContactedMerchant??void 0,hasContactedBankOrBeneficiary:r?.hasContactedBankOrBeneficiary??void 0,externalReference:a??void 0})})))()}var et,D,tt,nt,rt,it;function at(){return(at=e((()=>{r(),p(),pe(),et=[`Victim`,`Transactions`,`Incident`,..._e],D=(e,{detailsSteps:t})=>t.includes(e)?e:f(e).returnType().with(`Fraudster`,()=>`Incident`).with(`Card`,`Transfer`,()=>`Transactions`).exhaustive(),tt=({path:e},t)=>f(e).returnType().with([`victimAccountMembershipId`],()=>o.Some(`Victim`)).with([`transactionIds`],()=>o.Some(`Transactions`)).with([`fraudDetails`,i.union(`fraudsterChannels`,`sharedInformationWithFraudster`)],()=>o.Some(D(`Fraudster`,t))).with([`fraudDetails`],[`fraudDetails`,i.union(`reportedReason`,`reportedTypology`,`description`,`discoveredAt`,`discoveryDetails`)],()=>o.Some(`Incident`)).with([`fraudCardDetails`],[`fraudCardDetails`,i.union(`isLostOrStolen`,`lostOrStolenNoticedAt`)],()=>o.Some(D(`Card`,t))).otherwise(()=>o.None()),nt=(e,t)=>{let n=s(e,e=>tt(e,t));return et.find(e=>n.includes(e))??`Rejected`},rt=(e,{selectedTransactionIds:t})=>{let n=new Set(e.map(({transactionId:e})=>e));return t.some(e=>n.has(e))&&t.some(e=>!n.has(e))},it=(e,t)=>f(e).returnType().with({__typename:`AccountMembershipNotFoundRejection`},()=>t.canReportForOthers?`Victim`:`Rejected`).with({__typename:i.union(`DisputeCaseTransactionsNotFoundRejection`,`DisputeCaseTransactionsNotReportableRejection`,`DisputeCaseTransactionsLimitExceededRejection`,`DisputeCaseMultipleAccountsRejection`,`DisputeCaseMultipleCardHoldersRejection`,`DisputeCaseDetailsNotApplicableRejection`)},()=>`Transactions`).with({__typename:`DisputeCaseIncompleteRejection`},({missingFields:e})=>nt(e,t)).with({__typename:`DisputeCaseWrongStatusRejection`,currentStatus:`Submitted`},()=>`Submitted`).with({__typename:i.union(`DisputeCaseTransactionsAlreadyReportedRejection`,`DisputeCaseTransactionsOutsideReportingWindowRejection`),transactions:i.when(e=>rt(e,t))},()=>`Transactions`).with({__typename:i.union(`DisputeCaseTransactionsAlreadyReportedRejection`,`DisputeCaseTransactionsOutsideReportingWindowRejection`,`DisputeCaseWrongStatusRejection`,`DisputeCaseNotFoundRejection`)},()=>`Rejected`).exhaustive()})))()}var ot,st;function ct(){return(ct=e((()=>{r(),p(),he(),Pe(),ot=(e,t)=>f(e).with(`Card`,()=>t.isLostOrStolen!=null||t.hasContactedMerchant!=null).with(`Transfer`,()=>!0).with(`Fraudster`,()=>ke(t.fraudsterChannels).isSome()||ke(t.sharedInformationWithFraudster).isSome()).exhaustive(),st=(e,t=[])=>{let n=new Set(C(e));return n.size===0||t.some(e=>!n.has(e))?`Transactions`:Ne(e).isNone()?`Incident`:u(S(e),t=>ot(t,e)?o.None():o.Some(t)).getOr(`Documents`)}})))()}var O,k,A,j,lt,M,N,P,F,I,ut;function dt(){return(dt=e((()=>{r(),O=t(),p(),oe(),$e(),de(),at(),ct(),he(),Pe(),pe(),He(),k={step:`Intro`,values:{transactions:[]},savedCase:o.None(),savedTransactionIds:[],saving:!1,error:o.None(),resumable:n.NotAsked(),failedCall:o.None()},A=e=>e.map(()=>o.None()),j=e=>e.resumable.toOption().flatMap(e=>e),lt=5e3,M=e=>e===`Submitted`||e===`Rejected`,N=(e,t,n,r)=>{let i=f(n).returnType().with({kind:`rejection`},({rejection:e})=>it(e,{detailsSteps:S(t),selectedTransactionIds:C(t),canReportForOthers:r})).with({kind:`error`},()=>e.step).exhaustive();return{step:i,error:i===`Submitted`?o.None():o.Some(n)}},P=e=>ue.flatMap(t=>t===`Details`?S(e):[t]),F=(e,t)=>{let n=P(t);return o.fromUndefined(n[n.indexOf(e)+1]).getOr(e)},I=(e,t)=>f(e).returnType().with(`Intro`,()=>o.Some({type:`Started`})).with(`Victim`,`Transactions`,`Incident`,`Card`,`Transfer`,`Fraudster`,`Documents`,e=>o.Some({type:`StepDone`,step:e})).with(`Review`,()=>ve(t.transactions).map(e=>({type:`Submitted`,rail:e}))).with(`Submitted`,`Rejected`,()=>o.None()).exhaustive(),ut=({api:e,onExit:t,onEvent:r,resumeFrom:i,canReportForOthers:a})=>{let[s,c]=(0,O.useState)(()=>i==null?k:{...k,resumable:n.Loading()}),l=(0,O.useRef)(!1),u=(0,O.useRef)(!1),d=(0,O.useRef)(t),p=(0,O.useRef)(r),m=(0,O.useRef)(!1),h=(0,O.useRef)({api:e,resumeFrom:i});(0,O.useLayoutEffect)(()=>{d.current=t,p.current=r}),(0,O.useEffect)(()=>(u.current=!0,()=>{u.current=!1}),[]),(0,O.useEffect)(()=>{let{api:e,resumeFrom:t}=h.current;if(t==null)return;let r=e.findDrafts(t),i=e=>{c(t=>({...t,resumable:t.resumable.isLoading()?n.Done(e):t.resumable}))},a=setTimeout(()=>{r.cancel(),i(o.None())},lt);return r.onResolve(e=>{clearTimeout(a),i(e.toOption().flatMap(e=>o.fromUndefined(e[0])))}),()=>{clearTimeout(a),r.cancel()}},[]),(0,O.useLayoutEffect)(()=>{l.current=s.saving},[s]);let g=(0,O.useCallback)((t,n)=>f(t).returnType().with(`Intro`,`Victim`,`Documents`,`Submitted`,`Rejected`,()=>o.None()).with(`Transactions`,`Incident`,`Card`,`Transfer`,`Fraudster`,()=>o.Some(s.savedCase.match({None:()=>e.draft(je(n)),Some:t=>e.update(Ae({disputeCaseId:t.id,values:n,savedTransactionIds:s.savedTransactionIds}))}))).with(`Review`,()=>s.savedCase.map(({id:t})=>e.submit({disputeCaseId:t}))).exhaustive(),[e,s]),_=(0,O.useCallback)((e,t,n)=>{let r=C(t);l.current=!0,c(e=>({...e,values:t,saving:!0,error:o.None()})),n.onResolve(n=>{n.match({Ok:n=>{c(i=>({...i,savedCase:o.Some(n),savedTransactionIds:r,saving:!1,step:F(e,t),failedCall:o.None()})),I(e,t).tapSome(e=>p.current?.(e))},Error:n=>{let r=N(s,t,n,a);c(n=>({...n,saving:!1,failedCall:o.Some({step:e,values:t}),...r})),s.step!==`Rejected`&&r.step===`Rejected`&&n.kind===`rejection`&&p.current?.({type:`Rejected`,rejection:n.rejection.__typename})}})})},[a,s]),v=(0,O.useCallback)((e={})=>{if(l.current||s.saving||M(s.step)||s.step===`Intro`&&s.resumable.isLoading()||s.step===`Review`&&s.savedCase.isNone())return;let t={...s.values,...e},{changed:n,kept:r}=We({transactions:t.transactions,previousVictimAccountMembershipId:s.values.victimAccountMembershipId,victimAccountMembershipId:e.victimAccountMembershipId}),i=n?{...t,transactions:r,...ce}:t;g(s.step,i).match({None:()=>{c(e=>({...e,values:i,step:F(s.step,i),error:o.None(),resumable:A(e.resumable)})),I(s.step,i).filter(({type:e})=>e!==`Started`||!m.current).tapSome(e=>p.current?.(e)),m.current=!0},Some:e=>_(s.step,i,e)})},[g,_,s]),ee=(0,O.useCallback)(()=>{if(l.current||s.saving||M(s.step))return;let e=P(s.values);o.fromUndefined(e[e.indexOf(s.step)-1]).tapSome(e=>{c(t=>({...t,step:e,error:o.None()}))})},[s]),y=(0,O.useCallback)(()=>{u.current&&(c(k),d.current())},[]),b=(0,O.useCallback)(t=>{l.current=!0,c(e=>({...e,saving:!0,error:o.None()})),e.cancel({disputeCaseId:t}).onResolve(e=>{e.match({Ok:y,Error:e=>f(e).with({kind:`rejection`},()=>{let t=N(s,s.values,e,a);t.step===`Submitted`?c(e=>({...e,saving:!1,...t})):y()}).with({kind:`error`},()=>{c(t=>({...t,saving:!1,error:o.Some(e)}))}).exhaustive()})})},[e,a,y,s]),te=(0,O.useCallback)(()=>{l.current||s.saving||(M(s.step)?o.None():s.savedCase.map(({id:e})=>e)).match({None:y,Some:b})},[y,b,s]),x=(0,O.useCallback)(()=>{l.current||s.saving||s.step!==`Rejected`||s.failedCall.tapSome(({step:e,values:t})=>{g(e,t).tapSome(n=>_(e,t,n))})},[g,_,s]),ne=(0,O.useCallback)(()=>{l.current||s.saving||s.step!==`Intro`||j(s).tapSome(e=>{let t=Qe(e);m.current=!0,c(n=>({...n,step:st(t,h.current.resumeFrom?.transactionIds),values:t,savedCase:o.Some(e),savedTransactionIds:C(t),error:o.None(),resumable:A(n.resumable)}))})},[s]),re=(0,O.useCallback)(()=>{l.current||s.saving||s.step!==`Intro`||j(s).tapSome(t=>{l.current=!0,c(e=>({...e,saving:!0,error:o.None()})),e.cancel({disputeCaseId:t.id}).onResolve(e=>{c(n=>{let r={resumable:A(n.resumable)};return{...n,saving:!1,...e.match({Ok:()=>r,Error:e=>{let n=N(s,s.values,e,a);return f(e).returnType().with({kind:`rejection`},()=>n.step===`Submitted`?{...n,...r,savedCase:o.Some(t)}:r).with({kind:`error`},()=>({error:o.Some(e)})).exhaustive()}})}})})})},[e,a,s]);return{step:s.step,detailsSteps:S(s.values),values:s.values,disputeCaseId:s.savedCase.map(({id:e})=>e),supportingDocumentCollectionId:s.savedCase.map(({supportingDocumentCollection:e})=>e.id),saving:s.saving,error:s.error,next:v,previous:ee,cancel:te,retry:x,canReportForOthers:a,resumable:s.resumable,resume:ne,startOver:re}}})))()}var ft,L,R,pt,mt,z,ht,gt,B,V,_t,H,vt,yt,U,W,G,K,q,J,Y,X,bt,xt,St,Ct,Z,wt,Tt,Q,$,Et,Dt,Ot,kt,At;function jt(){return(jt=e((()=>{r(),g(),ft=t(),Ze(),re(),dt(),qe(),te(),L=a(),{expect:R,fn:pt,userEvent:mt,waitFor:z,within:ht}=__STORYBOOK_MODULE_TEST__,gt={title:`Fraud report/FraudReport`,component:E},B=`account-1`,V={id:`member-1`,name:`Julia Fox`},_t={id:`member-2`,name:`Nicolas Martin`},H=Ke(`abe8df9b-1877-46ac-8535-ed01d88be739`,`SepaCreditTransferOut`,{counterparty:`REWE`,executionDate:`2026-11-04T12:00:00.000Z`,amount:{value:`3010.99`,currency:`EUR`}}),vt=Ke(`79a640cb-6223-423c-8321-4192f73f668b`,`SepaInstantCreditTransferOut`,{counterparty:`Lidl`,executionDate:`2026-11-03T12:00:00.000Z`,amount:{value:`9434.69`,currency:`EUR`}}),yt=[H,vt].map(e=>({transaction:e,cardAccountMembershipId:null,alreadyReported:!1})),U=(e={})=>Je({transactions:[{id:H.id,type:`SepaCreditTransferOut`,accountId:B},{id:vt.id,type:`SepaInstantCreditTransferOut`,accountId:B}],accountMemberships:[V,_t].map(({id:e})=>({id:e,accountId:B})),...e}),W=({makeApi:e,canReportForOthers:t=!1})=>{let[n]=(0,ft.useState)(e),[r,i]=(0,ft.useState)(!1),a=ut({api:n,onExit:()=>i(!0),canReportForOthers:t});return r?null:(0,L.jsx)(_,{variant:`live`,children:(0,L.jsx)(E,{flow:a,api:n,accountMemberships:[V,_t],currentAccountMembership:o.Some(V),renderPicker:e=>(0,L.jsx)(ae,{...e,rows:yt,victimAccountMembershipId:a.values.victimAccountMembershipId})})})},G=()=>(0,L.jsx)(x,{title:`Fraud report`,description:[`The whole flow, from the intro to the confirmation, on the fake adapter`],children:(0,L.jsx)(b,{title:`Report for yourself`,children:(0,L.jsx)(W,{makeApi:()=>U({delay:300})})})}),K=e=>(0,L.jsx)(W,{...e}),q=(e,t)=>e.findByRole(`heading`,{name:t}),J=async(e,t,n,r=`Continue`)=>(await t.click(e.getByRole(`button`,{name:r})),q(e,n)),Y=(e,t)=>z(()=>R(e.getByRole(`button`,{name:t})).toHaveAttribute(`aria-busy`,`true`)),X=async(e,{checkLoading:t=!1,forNicolas:n=!1}={})=>{let r=mt.setup({pointerEventsCheck:0}),i=ht(document.body);await r.click(e.getByRole(`button`,{name:`Start`}));let a=await q(e,n?`Choose who this report is for`:`Confirm who this report is for`);await z(()=>R(a).toHaveFocus()),n?(await r.click(e.getByText(`No`)),await r.click(await e.findByRole(`button`,{name:/Who are you reporting for\?/})),await r.click(await i.findByRole(`option`,{name:/Nicolas Martin/}))):await R(e.getByText(`Julia Fox`)).toBeVisible();let o=await J(e,r,`Select transactions to report`);await z(()=>R(o).toHaveFocus()),await r.click(e.getByRole(`button`,{name:`Select transactions`})),await r.click(await i.findByRole(`checkbox`,{name:/^Select REWE/})),await r.click(i.getByRole(`button`,{name:`Confirm selection`})),await z(()=>R(i.queryByRole(`button`,{name:`Confirm selection`})).toBeNull()),await r.click(e.getByRole(`button`,{name:`Continue`})),t&&await Y(e,`Continue`),await q(e,`Describe what happened`),await r.click(e.getByText(`No`)),await r.type(e.getByRole(`textbox`,{name:`What happened`}),`Payments I didn't make`),await r.click(e.getByRole(`button`,{name:`Type of fraud`}));let[s]=i.getAllByRole(`option`);s!=null&&await r.click(s),await J(e,r,`Select who you informed about the fraud`),await J(e,r,`Add supporting documents`),await r.upload(e.getByLabelText(/Police report/),new File([`file`],`police_report.pdf`,{type:`application/pdf`})),await R(await e.findByText(`police_report.pdf`)).toBeVisible();let c=await J(e,r,`Check your report`,`Review report`);return await z(()=>R(c).toHaveFocus()),r},bt={args:{makeApi:()=>U()},parameters:{a11y:{test:`off`}},render:K,play:async({canvas:e})=>{let t=await X(e);await R(e.getByText(`Julia Fox`)).toBeVisible(),await R(e.getByText(`Payments I didn't make`)).toBeVisible(),await J(e,t,`Add supporting documents`,`Previous`),await R(await e.findByText(`police_report.pdf`)).toBeVisible(),await J(e,t,`Check your report`,`Review report`);let n=await J(e,t,`Report submitted`,`Submit report`);await z(()=>R(n).toHaveFocus())}},xt={args:{makeApi:()=>U(),canReportForOthers:!0},parameters:{a11y:{test:`off`}},render:K,play:async({canvas:e})=>{let t=await X(e,{forNicolas:!0});await R(e.getByText(`Nicolas Martin`)).toBeVisible(),await R(e.queryByText(`Julia Fox`)).toBeNull(),await J(e,t,`Report submitted`,`Submit report`)}},St=()=>c.value(d.Error({kind:`error`,error:Error(`Network error`)})),Ct=()=>c.value(d.Error({kind:`rejection`,rejection:{__typename:`DisputeCaseIncompleteRejection`,message:``,missingFields:[{path:[`fraudDetails`,`reportedTypology`]}]}})),Z=(e,t)=>{let n=0;return{...e,submit:r=>{let i=t[n++]??`send`;return i===`networkError`?St():i===`typologyMissing`?Ct():e.submit(r)}}},wt={args:{makeApi:()=>Z(U(),[`networkError`])},parameters:{a11y:{test:`off`}},render:K,play:async({canvas:e})=>{let t=await X(e);await t.click(e.getByRole(`button`,{name:`Submit report`})),await R(await e.findByRole(`alert`)).toHaveTextContent(`An error occurred`),await R(e.getByRole(`heading`,{name:`Check your report`})).toBeVisible(),await J(e,t,`Report submitted`,`Submit report`),await R(e.queryByText(`An error occurred`)).toBeNull()}},Tt={args:{makeApi:()=>Z(U(),[`typologyMissing`])},parameters:{a11y:{test:`off`}},render:K,play:async({canvas:e})=>{await(await X(e)).click(e.getByRole(`button`,{name:`Submit report`})),await q(e,`Describe what happened`);let t=e.getByRole(`alert`);await R(t).toHaveTextContent(`Some information is missing from this report`),await z(()=>R(t).toHaveFocus())}},Q=()=>U({delay:300,alreadyReported:[{transactionId:H.id,disputeCaseId:null}]}),$=pt(),Et=()=>{let e=Q();return $.mockReset(),$.mockImplementation(e.submit),{...e,submit:$}},Dt={args:{makeApi:Et},parameters:{a11y:{test:`off`}},render:K,play:async({canvas:e})=>{let t=await X(e,{checkLoading:!0});await t.click(e.getByRole(`button`,{name:`Submit report`})),await Y(e,`Submit report`);let n=await q(e,`Report not submitted`);await z(()=>R(n).toHaveFocus()),await R(e.getByRole(`listitem`,{current:`step`})).toHaveTextContent(`Confirmation`),await R(e.queryByRole(`alert`)).toBeNull(),await R($).toHaveBeenCalledTimes(1),await t.click(e.getByRole(`button`,{name:`Try again`})),await Y(e,`Try again`),await z(()=>R($).toHaveBeenCalledTimes(2)),await R($.mock.calls[1]).toEqual($.mock.calls[0]),await z(()=>R(e.getByRole(`button`,{name:`Try again`})).toHaveAttribute(`aria-busy`,`false`)),await R(e.getByRole(`heading`,{name:`Report not submitted`})).toBeVisible(),await R(e.queryByRole(`alert`)).toBeNull()}},Ot={args:{makeApi:()=>Z(Q(),[`send`,`networkError`])},parameters:{a11y:{test:`off`}},render:K,play:async({canvas:e})=>{let t=await X(e);await J(e,t,`Report not submitted`,`Submit report`),await t.click(e.getByRole(`button`,{name:`Try again`})),await R(await e.findByRole(`alert`)).toHaveTextContent(`An error occurred`),await R(e.getByRole(`heading`,{name:`Report not submitted`})).toBeVisible()}},kt={args:{makeApi:()=>U({alreadyReported:[{transactionId:H.id,disputeCaseId:null}]})},render:e=>(0,L.jsx)(x,{title:`Rejected`,description:[`The report ends on the rejected screen`],children:(0,L.jsx)(b,{title:`Desktop`,children:(0,L.jsx)(W,{...e})})}),play:async({canvas:e})=>{let t=await X(e);await J(e,t,`Report not submitted`,`Submit report`)}},G.__docgenInfo={description:``,methods:[],displayName:`Flow`},At=[`Flow`,`ReportForYourself`,`ReportForSomeoneElse`,`ErrorOnSubmit`,`SentBackToAStep`,`RejectedThenTryAgain`,`TryAgainFails`,`Rejected`]})))()}jt();export{wt as ErrorOnSubmit,G as Flow,kt as Rejected,Dt as RejectedThenTryAgain,xt as ReportForSomeoneElse,bt as ReportForYourself,Tt as SentBackToAStep,Ot as TryAgainFails,At as __namedExportsOrder,gt as default};
//# sourceMappingURL=FraudReport.stories-D33-OOVT.js.map