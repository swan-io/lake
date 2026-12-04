import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{s as t}from"./iframe-DqUQXGdH.js";import{C as n,J as r,O as i,R as a,U as o,W as s,i as c,m as l,on as u,p as d,r as ee,sn as te}from"./ScrollView-DWdBIALK.js";import{n as f,t as ne}from"./function-DlETNEqT.js";import{a as re,d as ie,m as ae,s as p}from"./i18n-Dbt-j3xC.js";import{n as oe,t as se}from"./LakeLabel-CJFaob_j.js";import{i as ce,t as le}from"./Tile-CWBHWbLC.js";import{n as m,r as ue,t as de}from"./_StoriesComponents-ByPmNxYC.js";import{n as fe,t as pe}from"./FilesUploader-CBFZCOad.js";import{n as me,r as h,t as he}from"./FraudReportLayout-CYRDFDx0.js";import{n as ge,r as _e}from"./SupportingDocumentCollection-CIH21re2.js";import{r as ve,t as ye}from"./fakeApi--EM29ONB.js";var g;function _(){return(_=e((()=>{g=2e7})))()}var v,y,b,x,S,C;function w(){return(w=e((()=>{v=[`PoliceReport`,`OtherDocuments`],y={PoliceReport:`PoliceReport`,OtherDocuments:`FraudEvidence`},b=e=>y[e],x=e=>e===`PoliceReport`?`PoliceReport`:`OtherDocuments`,S=(e,t)=>e.filter(({purpose:e})=>x(e)===t).map(({file:e})=>e),C=(e,t,n)=>[...e.filter(({purpose:e})=>x(e)!==t),...n.map(n=>({file:n,purpose:e.find(e=>e.file.id===n.id)?.purpose??y[t]}))]})))()}var T,E,D,O,k,A;function j(){return(j=e((()=>{oe(),c(),ce(),T=t(),s(),_(),w(),re(),fe(),ge(),h(),E=r(),D=[`application/pdf`,`image/jpeg`,`image/png`,`image/heic`],O=(e,t)=>e.length===t.length&&e.every(e=>t.some(({file:t,purpose:n})=>t===e.file&&n===e.purpose)),k=e=>o(e).with(`PoliceReport`,()=>({label:p(`fraudReport.documents.policeReport`),description:p(`fraudReport.documents.policeReportDescription`)})).with(`OtherDocuments`,()=>({label:p(`fraudReport.documents.otherDocuments`),description:p(`fraudReport.documents.otherDocumentsDescription`)})).exhaustive(),A=({supportingDocumentCollectionId:e,api:t,initialDocuments:n,onDocumentsChange:r,onNext:i,onPrevious:a,loading:o})=>{let s=(0,T.useRef)(n),[c,l]=(0,T.useState)({}),u=Object.values(c).some(Boolean);return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(le,{title:p(`fraudReport.documents.title`),description:p(`fraudReport.documents.description`),children:v.map((i,a)=>{let{label:o,description:c}=k(i);return(0,E.jsxs)(T.Fragment,{children:[a>0?(0,E.jsx)(ee,{height:24}):null,(0,E.jsx)(se,{label:o,optionalLabel:p(`common.optional`),description:c,render:a=>(0,E.jsx)(pe,{id:a,accept:D,maxSize:g,icon:`document-regular`,formatAndSizeDescription:p(`fraudReport.documents.formats`,{maxSizeMB:20}),initialFiles:S(n,i),getUploadConfig:e=>({fileName:e.name,purpose:b(i)}),generateUpload:n=>t.generateUpload({supportingDocumentCollectionId:e,...n}),uploadFile:t.uploadFile??_e,onRemoveFile:t.removeFile,onChange:e=>{l(t=>({...t,[i]:e.some(({statusInfo:e})=>e.status===`Uploading`)}));let t=C(s.current,i,e.filter(({statusInfo:e})=>e.status!==`Uploading`));O(t,s.current)||(s.current=t,r(t))}})})]},i)})}),(0,E.jsx)(he,{onPrevious:a,onNext:()=>i({}),loading:o===!0||u,nextLabel:p(`fraudReport.documents.reviewReport`)})]})},A.__docgenInfo={description:``,methods:[],displayName:`DocumentsStep`,props:{values:{required:!0,tsType:{name:`Pick`,elements:[{name:`signature`,type:`object`,raw:`{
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
| "None"`,elements:[{name:`literal`,value:`"SwanPasscode"`},{name:`literal`,value:`"PartnerPassword"`},{name:`literal`,value:`"VerificationCode"`},{name:`literal`,value:`"PersonalInformation"`},{name:`literal`,value:`"CardDetails"`},{name:`literal`,value:`"BankDetails"`},{name:`literal`,value:`"Other"`},{name:`literal`,value:`"None"`}]}],raw:`SharedInformationWithFraudster[]`,required:!1}},{key:`hasFiledPoliceComplaint`,value:{name:`boolean`,required:!1}},{key:`isLostOrStolen`,value:{name:`boolean`,required:!1}},{key:`lostOrStolenNoticedAt`,value:{name:`string`,required:!1}},{key:`hasContactedMerchant`,value:{name:`boolean`,required:!1}},{key:`hasContactedBankOrBeneficiary`,value:{name:`boolean`,required:!1}},{key:`externalReference`,value:{name:`string`,required:!1}}]}},{name:`K`}],raw:`Pick<FraudReportFormValues, K>`},name:`values`}],return:{name:`void`}}},description:``},supportingDocumentCollectionId:{required:!0,tsType:{name:`string`},description:``},api:{required:!0,tsType:{name:`Pick`,elements:[{name:`signature`,type:`object`,raw:`{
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
}`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Refused"`,required:!0}},{key:`reason`,value:{name:`string`,required:!1}},{key:`reasonCode`,value:{name:`string`,required:!0}}]}}],required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`url`,value:{name:`string`,required:!1}}]}},name:`file`}],return:{name:`Future`,elements:[{name:`Result`,elements:[{name:`unknown`},{name:`unknown`}],raw:`Result<unknown, unknown>`}],raw:`Future<Result<unknown, unknown>>`}},required:!0}}]}},{name:`union`,raw:`"generateUpload" | "uploadFile" | "removeFile"`,elements:[{name:`literal`,value:`"generateUpload"`},{name:`literal`,value:`"uploadFile"`},{name:`literal`,value:`"removeFile"`}]}],raw:`Pick<FraudReportApi, "generateUpload" | "uploadFile" | "removeFile">`},description:``},initialDocuments:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ purpose: Purpose; file: SwanFile }`,signature:{properties:[{key:`purpose`,value:{name:`union`,raw:`| "PoliceReport"
| "FraudEvidence"
| "DisputeCorrespondence"
| "Other"`,elements:[{name:`literal`,value:`"PoliceReport"`},{name:`literal`,value:`"FraudEvidence"`},{name:`literal`,value:`"DisputeCorrespondence"`},{name:`literal`,value:`"Other"`}],required:!0}},{key:`file`,value:{name:`signature`,type:`object`,raw:`{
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
}`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Refused"`,required:!0}},{key:`reason`,value:{name:`string`,required:!1}},{key:`reasonCode`,value:{name:`string`,required:!0}}]}}],required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`url`,value:{name:`string`,required:!1}}]},required:!0}}]}}],raw:`FraudReportDocument[]`},description:``},onDocumentsChange:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(documents: FraudReportDocument[]) => void`,signature:{arguments:[{type:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ purpose: Purpose; file: SwanFile }`,signature:{properties:[{key:`purpose`,value:{name:`union`,raw:`| "PoliceReport"
| "FraudEvidence"
| "DisputeCorrespondence"
| "Other"`,elements:[{name:`literal`,value:`"PoliceReport"`},{name:`literal`,value:`"FraudEvidence"`},{name:`literal`,value:`"DisputeCorrespondence"`},{name:`literal`,value:`"Other"`}],required:!0}},{key:`file`,value:{name:`signature`,type:`object`,raw:`{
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
}`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Refused"`,required:!0}},{key:`reason`,value:{name:`string`,required:!1}},{key:`reasonCode`,value:{name:`string`,required:!0}}]}}],required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`url`,value:{name:`string`,required:!1}}]},required:!0}}]}}],raw:`FraudReportDocument[]`},name:`documents`}],return:{name:`void`}}},description:``},onPrevious:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},loading:{required:!1,tsType:{name:`boolean`},description:``}}}})))()}var M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,be,xe,Se,Ce,Z,Q,$,we;function Te(){return(Te=e((()=>{n(),ae(),l(),ne(),u(),j(),h(),ge(),ve(),ue(),M=r(),{expect:N,fn:P,mocked:F,userEvent:I,waitFor:L,within:R}=__STORYBOOK_MODULE_TEST__,z={title:`Fraud report/FraudReportDocumentsStep`,component:A},B=te.create({mobile:{maxWidth:390}}),V=`supporting-document-collection`,H=[{purpose:`PoliceReport`,file:{id:`police`,name:`police_report.pdf`,statusInfo:{status:`Uploaded`}}},{purpose:`FraudEvidence`,file:{id:`screenshot`,name:`screenshot.heic`,statusInfo:{status:`Uploaded`}}},{purpose:`DisputeCorrespondence`,file:{id:`email`,name:`email_to_the_merchant.pdf`,statusInfo:{status:`Uploaded`}}}],U=ye({transactions:[],accountMemberships:[]}),W=({initialDocuments:e=[],loading:t,onNext:n=f,onPrevious:r=f,onDocumentsChange:i=f,api:a=U})=>(0,M.jsx)(me,{activeStep:`Documents`,detailsSteps:[`Card`],children:(0,M.jsx)(A,{values:{},supportingDocumentCollectionId:V,api:a,initialDocuments:e,loading:t,onNext:n,onPrevious:r,onDocumentsChange:i})}),G={render:()=>(0,M.jsx)(d,{variant:`live`,children:(0,M.jsxs)(de,{title:`Documents step`,description:[`Police report and other documents`],children:[(0,M.jsx)(m,{title:`No documents yet`,children:(0,M.jsx)(W,{})}),(0,M.jsx)(m,{title:`With documents`,children:(0,M.jsx)(W,{initialDocuments:H})}),(0,M.jsx)(m,{title:`Saving`,children:(0,M.jsx)(W,{initialDocuments:H,loading:!0})}),(0,M.jsx)(m,{title:`No documents yet, mobile`,style:B.mobile,children:(0,M.jsx)(W,{})}),(0,M.jsx)(m,{title:`With documents, mobile`,style:B.mobile,children:(0,M.jsx)(W,{initialDocuments:H})})]})})},K=e=>(0,M.jsx)(d,{variant:`live`,children:(0,M.jsx)(W,{...e})}),q=()=>{let e=ye({transactions:[],accountMemberships:[],delay:200}),{uploadFile:t=_e}=e;return{generateUpload:P(e.generateUpload),uploadFile:P(t),removeFile:P(e.removeFile)}},J=()=>i.value(a.Error(`network`)),Y=()=>i.value(a.Error(new ie(`https://example.org`))),X=q(),be={args:{initialDocuments:[],onDocumentsChange:P(),onNext:P(),api:X},parameters:{a11y:{test:`off`}},render:K,play:async({args:e,canvas:t})=>{let n=I.setup({pointerEventsCheck:0}),r=f;F(X.generateUpload).mockImplementationOnce(()=>i.make(e=>{r=()=>e(a.Ok({id:`police`,upload:{url:`https://example.org/upload`,fields:[]}}))})),await n.upload(t.getByLabelText(/Police report/),new File([`file`],`police_report.pdf`,{type:`application/pdf`}));let o=t.getByRole(`button`,{name:`Review report`});await L(()=>N(o).toHaveAttribute(`aria-busy`,`true`)),await N(t.getByRole(`button`,{name:`Previous`})).toHaveAttribute(`aria-disabled`,`true`),await n.click(o),await N(e.onNext).not.toHaveBeenCalled(),r(),await N(await t.findByText(`police_report.pdf`)).toBeVisible(),await L(()=>N(o).toHaveAttribute(`aria-busy`,`false`)),await N(X.uploadFile).toHaveBeenCalled(),await N(e.api.generateUpload).toHaveBeenCalledWith({supportingDocumentCollectionId:V,fileName:`police_report.pdf`,purpose:`PoliceReport`}),await n.upload(t.getByLabelText(/Other documents/),new File([`file`],`screenshot.png`,{type:`image/png`})),await N(await t.findByText(`screenshot.png`)).toBeVisible(),await N(e.api.generateUpload).toHaveBeenCalledWith({supportingDocumentCollectionId:V,fileName:`screenshot.png`,purpose:`FraudEvidence`}),await L(()=>N(e.onDocumentsChange).toHaveBeenLastCalledWith([{purpose:`PoliceReport`,file:N.objectContaining({name:`police_report.pdf`,statusInfo:{status:`Uploaded`}})},{purpose:`FraudEvidence`,file:N.objectContaining({name:`screenshot.png`,statusInfo:{status:`Uploaded`}})}])),await N(e.onDocumentsChange).toHaveBeenCalledTimes(2);let s=F(e.onDocumentsChange).mock.calls.flatMap(([e])=>e.map(({file:e})=>e.statusInfo.status));await N(s).not.toContain(`Uploading`),await n.click(o),await N(e.onNext).toHaveBeenCalledWith({})}},xe={args:{initialDocuments:H,onDocumentsChange:P(),api:q()},parameters:{a11y:{test:`off`}},render:K,play:async({args:e,canvas:t})=>{let n=I.setup(),[r]=t.getAllByRole(`button`,{name:`Remove`});await n.click(r),await n.click(await R(document.body).findByRole(`button`,{name:`Delete`})),await L(()=>N(t.queryByText(`police_report.pdf`)).toBeNull()),await N(e.api.removeFile).toHaveBeenCalledWith(N.objectContaining({id:`police`})),await L(()=>N(e.onDocumentsChange).toHaveBeenLastCalledWith(H.slice(1)))}},Se={args:{initialDocuments:[],api:q()},parameters:{a11y:{test:`off`}},render:K,play:async({args:e,canvas:t})=>{let n=I.setup({applyAccept:!1}),r=t.getByLabelText(/Police report/),i=new File([`file`],`large.pdf`,{type:`application/pdf`});Object.defineProperty(i,"size",{value:20000001}),await n.upload(r,i),await N(await t.findByText(`This file is too large. Upload a file up to 20 MB.`)).toBeVisible(),await n.upload(r,new File([`file`],`notes.txt`,{type:`text/plain`})),await N(await t.findByText(`This file type isn't supported. Upload a PDF, JPEG, PNG, or HEIC file.`)).toBeVisible(),await N(e.api.generateUpload).not.toHaveBeenCalled()}},Ce={args:{initialDocuments:[],onNext:P(),onPrevious:P()},parameters:{a11y:{test:`off`}},render:K,play:async({args:e,canvas:t})=>{let n=I.setup();await n.click(t.getByRole(`button`,{name:`Review report`})),await N(e.onNext).toHaveBeenCalledWith({}),await n.click(t.getByRole(`button`,{name:`Previous`})),await N(e.onPrevious).toHaveBeenCalled()}},Z=q(),Q={args:{initialDocuments:H.slice(0,1),onDocumentsChange:P(),api:Z},render:K,play:async({args:e,canvas:t})=>{let n=I.setup({applyAccept:!1}),r=new File([`file`],`large.pdf`,{type:`application/pdf`});Object.defineProperty(r,"size",{value:20000001}),await n.upload(t.getByLabelText(/Police report/),r),await N(await t.findByText(`This file is too large. Upload a file up to 20 MB.`)).toBeVisible(),F(Z.uploadFile).mockImplementationOnce(Y),await n.upload(t.getByLabelText(/Other documents/),new File([`file`],`screenshot.png`,{type:`image/png`})),await N(await t.findByText(`We couldn't upload this file. Try again.`)).toBeVisible(),F(Z.removeFile).mockImplementationOnce(J);let[i]=t.getAllByRole(`button`,{name:`Remove`});await n.click(i),await n.click(await R(document.body).findByRole(`button`,{name:`Delete`})),await N(await t.findByText(`We couldn't remove this file. Try again.`)).toBeVisible(),await N(e.onDocumentsChange).not.toHaveBeenCalled()}},$={...Q,render:e=>(0,M.jsx)(d,{variant:`live`,children:(0,M.jsx)(m,{title:`Mobile`,style:B.mobile,children:(0,M.jsx)(W,{...e})})})},we=[`States`,`UploadDocuments`,`RemoveADocument`,`RejectedFiles`,`ReviewReport`,`Errors`,`ErrorsOnMobile`]})))()}Te();export{Q as Errors,$ as ErrorsOnMobile,Se as RejectedFiles,xe as RemoveADocument,Ce as ReviewReport,G as States,be as UploadDocuments,we as __namedExportsOrder,z as default};
//# sourceMappingURL=FraudReportDocumentsStep.stories-S6Sa9LBJ.js.map