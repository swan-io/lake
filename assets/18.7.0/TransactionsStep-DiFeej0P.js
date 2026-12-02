import{c as e,i as t}from"./preload-helper-CCSz8wUY.js";import{a as n,o as r}from"./iframe-B1vzqVAd.js";import{J as i,U as a,W as o,g as s,h as ee,ht as c,i as l,o as u,pt as te,r as d,s as f,vt as p}from"./ScrollView-C8yLtbVy.js";import{r as m,t as h}from"./LakeButton-CdXCY1wz.js";import{n as g,t as _}from"./Tag-DDufzVBt.js";import{a as v,n as y,o as ne,r as b,s as x}from"./i18n-DTWSxTy2.js";import{a as S,c as C,i as w,l as T,o as E}from"./VirtualizedList-BC2o-opY.js";import{n as re,t as ie}from"./PlainListView-GgdqixpG.js";import{i as D,n as O,t as k}from"./Tile-lhvF2yYt.js";import{n as A,t as j}from"./EmptyView-721CRPDi.js";import{i as M,n as N,r as P}from"./transactions-CyPlGQHd.js";import{i as F,r as I,t as L}from"./FraudReportLayout-D2pIZm50.js";var R,z,B,V,H,U,W,G,K,q=t((()=>{f(),l(),p(),R=e(n()),o(),P(),v(),z=i(),B=e=>a(e).with(`CardOutDebit`,()=>x(`fraudReport.transactions.paymentMethod.card`)).with(`SepaCreditTransferOut`,()=>x(`fraudReport.transactions.paymentMethod.sepaCreditTransfer`)).with(`SepaInstantCreditTransferOut`,()=>x(`fraudReport.transactions.paymentMethod.sepaInstantCreditTransfer`)).with(`InternationalCreditTransferOut`,()=>x(`fraudReport.transactions.paymentMethod.internationalCreditTransfer`)).with(`InternalCreditTransferOut`,()=>x(`fraudReport.transactions.paymentMethod.internalCreditTransfer`)).exhaustive(),V=({executionDate:e})=>(0,R.default)(e).format(ne.dateFormat),H=({amount:e})=>y(Number(e.value),e.currency),U=e=>t=>(0,z.jsx)(u,{variant:`medium`,color:e,children:t}),W=U(c.current[600]),G=U(c.negative[700]),K=({transactions:e,overLimit:t=!1})=>{let n=N(e);return(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(u,{color:c.gray[700],children:b(`fraudReport.transactions.total`,{amount:y(n.value,n.currency),highlight:W})}),(0,z.jsx)(d,{width:32,height:8}),(0,z.jsx)(u,{color:c.gray[700],children:b(`fraudReport.transactions.selectedCount`,{count:e.length,highlight:t?G:W})})]})},K.__docgenInfo={description:``,methods:[],displayName:`TransactionsTotals`,props:{transactions:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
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
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}],required:!0}},{key:`executionDate`,value:{name:`string`,required:!0}},{key:`counterparty`,value:{name:`string`,required:!0}},{key:`amount`,value:{name:`signature`,type:`object`,raw:`{ value: string; currency: string }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`currency`,value:{name:`string`,required:!0}}]},required:!0}}]}}],raw:`FraudReportTransaction[]`},description:``},overLimit:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}}}}})),J,Y,X,Z,Q,$,ae=t((()=>{s(),T(),A(),m(),f(),re(),l(),g(),D(),p(),J=e(r()),P(),v(),I(),q(),Y=i(),X={id:`remove`,width:56,title:``,renderTitle:()=>null,renderCell:({item:e,extraInfo:{disabled:t,onRemove:n,setRemoveButton:r}})=>(0,Y.jsx)(w,{align:`right`,children:(0,Y.jsx)(h,{ref:t=>r(e.id,t),mode:`tertiary`,size:`small`,color:`negative`,icon:`subtract-circle-regular`,disabled:t,ariaLabel:x(`fraudReport.transactions.remove`,{counterparty:e.counterparty,amount:H(e),date:V(e)}),onPress:()=>n(e.id)})})},Z=[{id:`date`,width:120,title:x(`fraudReport.transactions.date`),renderTitle:({title:e})=>(0,Y.jsx)(E,{text:e}),renderCell:({item:e})=>(0,Y.jsx)(C,{text:V(e)})},{id:`counterparty`,width:`grow`,title:x(`fraudReport.transactions.paidTo`),renderTitle:({title:e})=>(0,Y.jsx)(E,{text:e}),renderCell:({item:e})=>(0,Y.jsx)(C,{text:e.counterparty})},{id:`amount`,width:130,title:x(`fraudReport.transactions.amount`),renderTitle:({title:e})=>(0,Y.jsx)(E,{text:e}),renderCell:({item:e})=>(0,Y.jsx)(C,{text:H(e)})},{id:`paymentMethod`,width:240,title:x(`fraudReport.transactions.paymentMethod`),renderTitle:({title:e})=>(0,Y.jsx)(E,{text:e}),renderCell:({item:e})=>(0,Y.jsx)(w,{children:(0,Y.jsx)(_,{color:`gray`,children:B(e.type)})})},{id:`transactionId`,width:`grow`,title:x(`fraudReport.transactions.transactionId`),renderTitle:({title:e})=>(0,Y.jsx)(E,{text:e}),renderCell:({item:e})=>(0,Y.jsx)(S,{text:e.id,copyWording:x(`copyButton.copyTooltip`),copiedWording:x(`copyButton.copiedTooltip`)})},X],Q=[{id:`summary`,width:`grow`,title:``,renderTitle:()=>null,renderCell:({item:e})=>(0,Y.jsxs)(w,{direction:`column`,children:[(0,Y.jsx)(u,{numberOfLines:1,color:c.gray[700],children:e.counterparty}),(0,Y.jsx)(u,{variant:`medium`,color:c.gray[900],children:H(e)})]})},X],$=({values:e,onNext:t,onPrevious:n,loading:r,renderPicker:i})=>{let a=F(),[o,s]=(0,J.useState)(e.transactions),[c,l]=(0,J.useState)(!1),u=(0,J.useRef)(new Map),f=(0,J.useRef)(null),[p,m]=(0,J.useState)();(0,J.useEffect)(()=>{p!==void 0&&(p.id===null?f.current:u.current.get(p.id))?.focus()},[p]);let g=e=>{let t=o.findIndex(t=>t.id===e),n=o[t+1]??o[t-1];m({id:n?.id??null}),s(o.filter(t=>t.id!==e))},v=o.length===0,y=(0,Y.jsx)(h,{ref:f,size:a?`large`:`small`,grow:a,mode:`secondary`,icon:`add-circle-regular`,disabled:r,onPress:()=>l(!0),children:x(`fraudReport.transactions.select`)});return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(k,{title:x(`fraudReport.transactions.title`),description:x(`fraudReport.transactions.description`),children:(0,Y.jsx)(ee,{direction:a?`column`:`row`,children:(0,Y.jsx)(K,{transactions:o})})}),(0,Y.jsx)(d,{height:24}),(0,Y.jsxs)(k,{title:(0,Y.jsxs)(Y.Fragment,{children:[x(`fraudReport.transactions.listTitle`),(0,Y.jsx)(d,{width:8}),(0,Y.jsx)(_,{color:v?`negative`:`gray`,children:String(o.length)})]}),headerEnd:a?void 0:y,children:[v?(0,Y.jsx)(j,{icon:`lake-inbox-empty`,borderedIcon:!0,title:x(`fraudReport.transactions.emptyTitle`),subtitle:a?void 0:x(`fraudReport.transactions.emptySubtitle`)}):(0,Y.jsx)(O,{children:(0,Y.jsx)(ie,{data:o,keyExtractor:({id:e})=>e,extraInfo:{disabled:r===!0,onRemove:g,setRemoveButton:(e,t)=>{t===null?u.current.delete(e):u.current.set(e,t)}},columns:Z,smallColumns:Q,breakpoint:a?1/0:0,withoutScroll:!0,headerHeight:48,rowHeight:a?72:56,groupHeaderHeight:48,headerBackgroundColor:te.accented})}),a?(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(d,{height:24}),y]}):null]}),i({visible:c,selected:o,onConfirm:e=>{s(M(e)),l(!1)},onClose:()=>l(!1)}),(0,Y.jsx)(L,{onPrevious:n,onNext:()=>t({transactions:o}),loading:r,nextDisabled:v})]})},$.__docgenInfo={description:``,methods:[],displayName:`TransactionsStep`,props:{values:{required:!0,tsType:{name:`Pick`,elements:[{name:`signature`,type:`object`,raw:`{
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
| "None"`,elements:[{name:`literal`,value:`"SwanPasscode"`},{name:`literal`,value:`"PartnerPassword"`},{name:`literal`,value:`"VerificationCode"`},{name:`literal`,value:`"PersonalInformation"`},{name:`literal`,value:`"CardDetails"`},{name:`literal`,value:`"BankDetails"`},{name:`literal`,value:`"Other"`},{name:`literal`,value:`"None"`}]}],raw:`SharedInformationWithFraudster[]`,required:!1}},{key:`hasFiledPoliceComplaint`,value:{name:`boolean`,required:!1}},{key:`isLostOrStolen`,value:{name:`boolean`,required:!1}},{key:`lostOrStolenNoticedAt`,value:{name:`string`,required:!1}},{key:`hasContactedMerchant`,value:{name:`boolean`,required:!1}},{key:`hasContactedBankOrBeneficiary`,value:{name:`boolean`,required:!1}},{key:`externalReference`,value:{name:`string`,required:!1}}]}},{name:`K`}],raw:`Pick<FraudReportFormValues, K>`},name:`values`}],return:{name:`void`}}},description:``},onPrevious:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},loading:{required:!1,tsType:{name:`boolean`},description:``},renderPicker:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(props: FraudReportTransactionPickerProps) => ReactNode`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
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
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}],required:!0}},{key:`executionDate`,value:{name:`string`,required:!0}},{key:`counterparty`,value:{name:`string`,required:!0}},{key:`amount`,value:{name:`signature`,type:`object`,raw:`{ value: string; currency: string }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`currency`,value:{name:`string`,required:!0}}]},required:!0}}]}}],raw:`FraudReportTransaction[]`},name:`transactions`}],return:{name:`void`}},required:!0}},{key:`onClose`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!0}}]}},name:`props`}],return:{name:`ReactNode`}}},description:``}}}}));export{V as a,H as i,ae as n,B as o,K as r,q as s,$ as t};
//# sourceMappingURL=TransactionsStep-DiFeej0P.js.map