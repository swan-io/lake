import{c as e,i as t}from"./preload-helper-CCSz8wUY.js";import{a as n,o as r}from"./iframe-IIXiPq0i.js";import{J as i,U as a,W as o,g as s,h as c,ht as l,i as u,o as d,pt as f,r as p,s as m,vt as h}from"./ScrollView-CRbrpFOo.js";import{r as g,t as _}from"./LakeButton-BlDJNM3R.js";import{n as v,t as y}from"./Tag-DLhzj5T0.js";import{a as b,n as x,o as S,r as C,s as w}from"./i18n-oD-_YrTj.js";import{a as T,c as E,i as D,l as O,o as k}from"./VirtualizedList-_mXEwST9.js";import{n as A,t as ee}from"./PlainListView-DwR0RCBo.js";import{i as te,n as ne,t as j}from"./Tile-CvDwmnej.js";import{n as M,t as N}from"./EmptyView-p0SRpNXv.js";import{i as P,r as F,t as I}from"./FraudReportLayout-BrpF2wVQ.js";var L,R,z=t((()=>{L=e=>e.filter((t,n)=>e.findIndex(({id:e})=>e===t.id)===n),R=e=>({value:e.reduce((e,{amount:t})=>e+Math.round(Number(t.value)*100),0)/100,currency:e[0]?.amount.currency??`EUR`})})),B,V,H,U,W,G,K,q=t((()=>{m(),u(),h(),B=e(n()),o(),z(),b(),V=i(),H=e=>a(e).with(`CardOutDebit`,()=>w(`fraudReport.transactions.paymentMethod.card`)).with(`SepaCreditTransferOut`,()=>w(`fraudReport.transactions.paymentMethod.sepaCreditTransfer`)).with(`SepaInstantCreditTransferOut`,()=>w(`fraudReport.transactions.paymentMethod.sepaInstantCreditTransfer`)).with(`InternationalCreditTransferOut`,()=>w(`fraudReport.transactions.paymentMethod.internationalCreditTransfer`)).with(`InternalCreditTransferOut`,()=>w(`fraudReport.transactions.paymentMethod.internalCreditTransfer`)).exhaustive(),U=({executionDate:e})=>(0,B.default)(e).format(S.dateFormat),W=({amount:e})=>x(Number(e.value),e.currency),G=e=>(0,V.jsx)(d,{variant:`medium`,color:l.current[600],children:e}),K=({transactions:e})=>{let t=R(e);return(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(d,{color:l.gray[700],children:C(`fraudReport.transactions.total`,{amount:x(t.value,t.currency),highlight:G})}),(0,V.jsx)(p,{width:32,height:8}),(0,V.jsx)(d,{color:l.gray[700],children:C(`fraudReport.transactions.selectedCount`,{count:e.length,highlight:G})})]})},K.__docgenInfo={description:``,methods:[],displayName:`TransactionsTotals`,props:{transactions:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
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
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}],required:!0}},{key:`executionDate`,value:{name:`string`,required:!0}},{key:`counterparty`,value:{name:`string`,required:!0}},{key:`amount`,value:{name:`signature`,type:`object`,raw:`{ value: string; currency: string }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`currency`,value:{name:`string`,required:!0}}]},required:!0}}]}}],raw:`FraudReportTransaction[]`},description:``}}}})),J,Y,X,Z,Q,$,re=t((()=>{s(),O(),M(),g(),m(),A(),u(),v(),te(),h(),J=e(r()),z(),b(),F(),q(),Y=i(),X={id:`remove`,width:56,title:``,renderTitle:()=>null,renderCell:({item:e,extraInfo:{disabled:t,onRemove:n,setRemoveButton:r}})=>(0,Y.jsx)(D,{align:`right`,children:(0,Y.jsx)(_,{ref:t=>r(e.id,t),mode:`tertiary`,size:`small`,color:`negative`,icon:`subtract-circle-regular`,disabled:t,ariaLabel:w(`fraudReport.transactions.remove`,{counterparty:e.counterparty,amount:W(e),date:U(e)}),onPress:()=>n(e.id)})})},Z=[{id:`date`,width:120,title:w(`fraudReport.transactions.date`),renderTitle:({title:e})=>(0,Y.jsx)(k,{text:e}),renderCell:({item:e})=>(0,Y.jsx)(E,{text:U(e)})},{id:`counterparty`,width:`grow`,title:w(`fraudReport.transactions.paidTo`),renderTitle:({title:e})=>(0,Y.jsx)(k,{text:e}),renderCell:({item:e})=>(0,Y.jsx)(E,{text:e.counterparty})},{id:`amount`,width:130,title:w(`fraudReport.transactions.amount`),renderTitle:({title:e})=>(0,Y.jsx)(k,{text:e}),renderCell:({item:e})=>(0,Y.jsx)(E,{text:W(e)})},{id:`paymentMethod`,width:240,title:w(`fraudReport.transactions.paymentMethod`),renderTitle:({title:e})=>(0,Y.jsx)(k,{text:e}),renderCell:({item:e})=>(0,Y.jsx)(D,{children:(0,Y.jsx)(y,{color:`gray`,children:H(e.type)})})},{id:`transactionId`,width:`grow`,title:w(`fraudReport.transactions.transactionId`),renderTitle:({title:e})=>(0,Y.jsx)(k,{text:e}),renderCell:({item:e})=>(0,Y.jsx)(T,{text:e.id,copyWording:w(`copyButton.copyTooltip`),copiedWording:w(`copyButton.copiedTooltip`)})},X],Q=[{id:`summary`,width:`grow`,title:``,renderTitle:()=>null,renderCell:({item:e})=>(0,Y.jsxs)(D,{direction:`column`,children:[(0,Y.jsx)(d,{numberOfLines:1,color:l.gray[700],children:e.counterparty}),(0,Y.jsx)(d,{variant:`medium`,color:l.gray[900],children:W(e)})]})},X],$=({values:e,onNext:t,onPrevious:n,loading:r,renderPicker:i})=>{let a=P(),[o,s]=(0,J.useState)(e.transactions),[l,u]=(0,J.useState)(!1),d=(0,J.useRef)(new Map),m=(0,J.useRef)(null),[h,g]=(0,J.useState)();(0,J.useEffect)(()=>{h!==void 0&&(h.id===null?m.current:d.current.get(h.id))?.focus()},[h]);let v=e=>{let t=o.findIndex(t=>t.id===e),n=o[t+1]??o[t-1];g({id:n?.id??null}),s(o.filter(t=>t.id!==e))},b=o.length===0,x=(0,Y.jsx)(_,{ref:m,size:a?`large`:`small`,grow:a,mode:`secondary`,icon:`add-circle-regular`,disabled:r,onPress:()=>u(!0),children:w(`fraudReport.transactions.select`)});return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(j,{title:w(`fraudReport.transactions.title`),description:w(`fraudReport.transactions.description`),children:(0,Y.jsx)(c,{direction:a?`column`:`row`,children:(0,Y.jsx)(K,{transactions:o})})}),(0,Y.jsx)(p,{height:24}),(0,Y.jsxs)(j,{title:(0,Y.jsxs)(Y.Fragment,{children:[w(`fraudReport.transactions.listTitle`),(0,Y.jsx)(p,{width:8}),(0,Y.jsx)(y,{color:b?`negative`:`gray`,children:String(o.length)})]}),headerEnd:a?void 0:x,children:[b?(0,Y.jsx)(N,{icon:`lake-inbox-empty`,borderedIcon:!0,title:w(`fraudReport.transactions.emptyTitle`),subtitle:a?void 0:w(`fraudReport.transactions.emptySubtitle`)}):(0,Y.jsx)(ne,{children:(0,Y.jsx)(ee,{data:o,keyExtractor:({id:e})=>e,extraInfo:{disabled:r===!0,onRemove:v,setRemoveButton:(e,t)=>{t===null?d.current.delete(e):d.current.set(e,t)}},columns:Z,smallColumns:Q,breakpoint:a?1/0:0,withoutScroll:!0,headerHeight:48,rowHeight:a?72:56,groupHeaderHeight:48,headerBackgroundColor:f.accented})}),a?(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(p,{height:24}),x]}):null]}),i({visible:l,selected:o,onConfirm:e=>{s(L(e)),u(!1)},onClose:()=>u(!1)}),(0,Y.jsx)(I,{onPrevious:n,onNext:()=>t({transactions:o}),loading:r,nextDisabled:b})]})},$.__docgenInfo={description:``,methods:[],displayName:`TransactionsStep`,props:{values:{required:!0,tsType:{name:`Pick`,elements:[{name:`signature`,type:`object`,raw:`{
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
| "None"`,elements:[{name:`literal`,value:`"SwanPasscode"`},{name:`literal`,value:`"PartnerPassword"`},{name:`literal`,value:`"VerificationCode"`},{name:`literal`,value:`"PersonalInformation"`},{name:`literal`,value:`"CardDetails"`},{name:`literal`,value:`"BankDetails"`},{name:`literal`,value:`"Other"`},{name:`literal`,value:`"None"`}]}],raw:`SharedInformationWithFraudster[]`,required:!1}},{key:`hasFiledPoliceComplaint`,value:{name:`boolean`,required:!1}},{key:`isLostOrStolen`,value:{name:`boolean`,required:!1}},{key:`lostOrStolenNoticedAt`,value:{name:`string`,required:!1}},{key:`hasContactedMerchant`,value:{name:`boolean`,required:!1}},{key:`externalReference`,value:{name:`string`,required:!1}}]}},{name:`K`}],raw:`Pick<FraudReportFormValues, K>`},description:``},onNext:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(values: Pick<FraudReportFormValues, K>) => void`,signature:{arguments:[{type:{name:`Pick`,elements:[{name:`signature`,type:`object`,raw:`{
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
| "None"`,elements:[{name:`literal`,value:`"SwanPasscode"`},{name:`literal`,value:`"PartnerPassword"`},{name:`literal`,value:`"VerificationCode"`},{name:`literal`,value:`"PersonalInformation"`},{name:`literal`,value:`"CardDetails"`},{name:`literal`,value:`"BankDetails"`},{name:`literal`,value:`"Other"`},{name:`literal`,value:`"None"`}]}],raw:`SharedInformationWithFraudster[]`,required:!1}},{key:`hasFiledPoliceComplaint`,value:{name:`boolean`,required:!1}},{key:`isLostOrStolen`,value:{name:`boolean`,required:!1}},{key:`lostOrStolenNoticedAt`,value:{name:`string`,required:!1}},{key:`hasContactedMerchant`,value:{name:`boolean`,required:!1}},{key:`externalReference`,value:{name:`string`,required:!1}}]}},{name:`K`}],raw:`Pick<FraudReportFormValues, K>`},name:`values`}],return:{name:`void`}}},description:``},onPrevious:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},loading:{required:!1,tsType:{name:`boolean`},description:``},renderPicker:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(props: FraudReportTransactionPickerProps) => ReactNode`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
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
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}],required:!0}},{key:`executionDate`,value:{name:`string`,required:!0}},{key:`counterparty`,value:{name:`string`,required:!0}},{key:`amount`,value:{name:`signature`,type:`object`,raw:`{ value: string; currency: string }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`currency`,value:{name:`string`,required:!0}}]},required:!0}}]}}],raw:`FraudReportTransaction[]`},name:`transactions`}],return:{name:`void`}},required:!0}},{key:`onClose`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!0}}]}},name:`props`}],return:{name:`ReactNode`}}},description:``}}}}));export{U as a,z as c,W as i,L as l,re as n,H as o,K as r,q as s,$ as t};
//# sourceMappingURL=TransactionsStep-CT_5wly1.js.map