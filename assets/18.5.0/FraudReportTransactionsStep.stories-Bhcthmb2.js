import{c as e,i as t}from"./preload-helper-CCSz8wUY.js";import{a as n,o as r}from"./iframe-sTjdwytk.js";import{Bt as ee,Et as i,J as a,U as o,W as te,g as s,h as ne,ht as c,i as l,m as u,o as d,p as f,pt as re,r as p,s as ie,vt as ae}from"./ScrollView-SQXPvZh3.js";import{r as m,t as h}from"./LakeButton-BqQFs6OQ.js";import{n as g,t as oe}from"./Tag-CIrt0wrw.js";import{n as _,t as se}from"./function-Dx60V2j6.js";import{a as ce,n as v,o as le,r as ue,s as y}from"./i18n-D04ok8Tq.js";import{a as de,c as b,i as x,l as fe,o as S}from"./VirtualizedList-NN1HVoHH.js";import{n as pe,t as me}from"./PlainListView-BaijIweJ.js";import{i as he,n as ge,t as _e}from"./Tile-CBkvfcoz.js";import{n as ve,t as ye}from"./EmptyView-CpYv2KMx.js";import{n as C,r as be,t as xe}from"./_StoriesComponents-KduxiyBS.js";import{i as Se,n as Ce,r as we,t as Te}from"./FraudReportLayout-15rs8Lo1.js";import{n as Ee,t as w}from"./fakeApi-jqPrSm4c.js";var De,Oe,ke=t((()=>{De=e=>e.filter((t,n)=>e.findIndex(({id:e})=>e===t.id)===n),Oe=e=>({value:e.reduce((e,{amount:t})=>e+Math.round(Number(t.value)*100),0)/100,currency:e[0]?.amount.currency??`EUR`})})),Ae,T,E,je,D,O,k,A,Me,Ne,j,Pe=t((()=>{s(),fe(),ve(),m(),ie(),pe(),l(),g(),he(),ae(),Ae=e(n()),T=e(r()),te(),ke(),ce(),we(),E=a(),je=e=>o(e).with(`CardOutDebit`,()=>y(`fraudReport.transactions.paymentMethod.card`)).with(`SepaCreditTransferOut`,()=>y(`fraudReport.transactions.paymentMethod.sepaCreditTransfer`)).with(`SepaInstantCreditTransferOut`,()=>y(`fraudReport.transactions.paymentMethod.sepaInstantCreditTransfer`)).with(`InternationalCreditTransferOut`,()=>y(`fraudReport.transactions.paymentMethod.internationalCreditTransfer`)).with(`InternalCreditTransferOut`,()=>y(`fraudReport.transactions.paymentMethod.internalCreditTransfer`)).exhaustive(),D=e=>(0,E.jsx)(d,{variant:`medium`,color:c.current[500],children:e}),O=({executionDate:e})=>(0,Ae.default)(e).format(le.dateFormat),k=({amount:e})=>v(Number(e.value),e.currency),A={id:`remove`,width:56,title:``,renderTitle:()=>null,renderCell:({item:e,extraInfo:{disabled:t,onRemove:n,setRemoveButton:r}})=>(0,E.jsx)(x,{align:`right`,children:(0,E.jsx)(h,{ref:t=>r(e.id,t),mode:`tertiary`,size:`small`,color:`negative`,icon:`subtract-circle-regular`,disabled:t,ariaLabel:y(`fraudReport.transactions.remove`,{counterparty:e.counterparty,amount:k(e),date:O(e)}),onPress:()=>n(e.id)})})},Me=[{id:`date`,width:120,title:y(`fraudReport.transactions.date`),renderTitle:({title:e})=>(0,E.jsx)(S,{text:e}),renderCell:({item:e})=>(0,E.jsx)(b,{text:O(e)})},{id:`counterparty`,width:`grow`,title:y(`fraudReport.transactions.paidTo`),renderTitle:({title:e})=>(0,E.jsx)(S,{text:e}),renderCell:({item:e})=>(0,E.jsx)(b,{text:e.counterparty})},{id:`amount`,width:130,title:y(`fraudReport.transactions.amount`),renderTitle:({title:e})=>(0,E.jsx)(S,{text:e}),renderCell:({item:e})=>(0,E.jsx)(b,{text:k(e)})},{id:`paymentMethod`,width:240,title:y(`fraudReport.transactions.paymentMethod`),renderTitle:({title:e})=>(0,E.jsx)(S,{text:e}),renderCell:({item:e})=>(0,E.jsx)(x,{children:(0,E.jsx)(oe,{color:`gray`,children:je(e.type)})})},{id:`transactionId`,width:`grow`,title:y(`fraudReport.transactions.transactionId`),renderTitle:({title:e})=>(0,E.jsx)(S,{text:e}),renderCell:({item:e})=>(0,E.jsx)(de,{text:e.id,copyWording:y(`copyButton.copyTooltip`),copiedWording:y(`copyButton.copiedTooltip`)})},A],Ne=[{id:`summary`,width:`grow`,title:``,renderTitle:()=>null,renderCell:({item:e})=>(0,E.jsxs)(x,{direction:`column`,children:[(0,E.jsx)(d,{numberOfLines:1,color:c.gray[700],children:e.counterparty}),(0,E.jsx)(d,{variant:`medium`,color:c.gray[900],children:k(e)})]})},A],j=({values:e,onNext:t,onPrevious:n,loading:r,renderPicker:ee})=>{let i=Se(),[a,o]=(0,T.useState)(e.transactions),[te,s]=(0,T.useState)(!1),l=(0,T.useRef)(new Map),u=(0,T.useRef)(null),[f,ie]=(0,T.useState)();(0,T.useEffect)(()=>{f!==void 0&&(f.id===null?u.current:l.current.get(f.id))?.focus()},[f]);let ae=e=>{let t=a.findIndex(t=>t.id===e),n=a[t+1]??a[t-1];ie({id:n?.id??null}),o(a.filter(t=>t.id!==e))},m=Oe(a),g=a.length===0,_=(0,E.jsx)(h,{ref:u,size:i?`large`:`small`,grow:i,mode:`secondary`,icon:`add-circle-regular`,disabled:r,onPress:()=>s(!0),children:y(`fraudReport.transactions.select`)});return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(_e,{title:y(`fraudReport.transactions.title`),description:y(`fraudReport.transactions.description`),children:(0,E.jsxs)(ne,{direction:i?`column`:`row`,children:[(0,E.jsx)(d,{color:c.gray[700],children:ue(`fraudReport.transactions.total`,{amount:v(m.value,m.currency),highlight:D})}),(0,E.jsx)(p,{width:32,height:8}),(0,E.jsx)(d,{color:c.gray[700],children:ue(`fraudReport.transactions.selectedCount`,{count:a.length,highlight:D})})]})}),(0,E.jsx)(p,{height:24}),(0,E.jsxs)(_e,{title:(0,E.jsxs)(E.Fragment,{children:[y(`fraudReport.transactions.listTitle`),(0,E.jsx)(p,{width:8}),(0,E.jsx)(oe,{color:g?`negative`:`gray`,children:String(a.length)})]}),headerEnd:i?void 0:_,children:[g?(0,E.jsx)(ye,{icon:`lake-inbox-empty`,borderedIcon:!0,title:y(`fraudReport.transactions.emptyTitle`),subtitle:i?void 0:y(`fraudReport.transactions.emptySubtitle`)}):(0,E.jsx)(ge,{children:(0,E.jsx)(me,{data:a,keyExtractor:({id:e})=>e,extraInfo:{disabled:r===!0,onRemove:ae,setRemoveButton:(e,t)=>{t===null?l.current.delete(e):l.current.set(e,t)}},columns:Me,smallColumns:Ne,breakpoint:i?1/0:0,withoutScroll:!0,headerHeight:48,rowHeight:i?72:56,groupHeaderHeight:48,headerBackgroundColor:re.accented})}),i?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(p,{height:24}),_]}):null]}),ee({visible:te,selected:a,onConfirm:e=>{o(De(e)),s(!1)},onClose:()=>s(!1)}),(0,E.jsx)(Te,{onPrevious:n,onNext:()=>t({transactions:a}),loading:r,nextDisabled:g})]})},j.__docgenInfo={description:``,methods:[],displayName:`TransactionsStep`,props:{values:{required:!0,tsType:{name:`Pick`,elements:[{name:`signature`,type:`object`,raw:`{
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
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}],required:!0}},{key:`executionDate`,value:{name:`string`,required:!0}},{key:`counterparty`,value:{name:`string`,required:!0}},{key:`amount`,value:{name:`signature`,type:`object`,raw:`{ value: string; currency: string }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`currency`,value:{name:`string`,required:!0}}]},required:!0}}]}}],raw:`FraudReportTransaction[]`},name:`transactions`}],return:{name:`void`}},required:!0}},{key:`onClose`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!0}}]}},name:`props`}],return:{name:`ReactNode`}}},description:``}}}})),M,N,P,F,Fe,I,L,R,Ie,z,B,Le,Re,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;t((()=>{s(),m(),l(),u(),se(),i(),we(),Pe(),Ee(),be(),M=a(),{expect:N,fn:P,waitFor:F}=__STORYBOOK_MODULE_TEST__,Fe={title:`Fraud report/FraudReportTransactionsStep`,component:j},I=ee.create({mobile:{maxWidth:390}}),L=w(`abe8df9b-1877-46ac-8535-ed01d88be739`,`CardOutDebit`,{executionDate:`2026-11-04T09:12:00.000Z`,counterparty:`REWE`,amount:{value:`3010.99`,currency:`EUR`}}),R=w(`1de6ae7d-d05e-4dc0-8ed8-7c98c9849d69`,`SepaCreditTransferOut`,{executionDate:`2026-05-27T14:30:00.000Z`,counterparty:`Edeka`,amount:{value:`657.75`,currency:`EUR`}}),Ie=w(`79a640cb-6223-423c-8321-4192f73f668b`,`SepaInstantCreditTransferOut`,{executionDate:`2026-07-26T08:05:00.000Z`,counterparty:`IKEA`,amount:{value:`8506.00`,currency:`EUR`}}),z=w(`c3f1a2b4-5d6e-4f70-8a9b-0c1d2e3f4a5b`,`CardOutDebit`,{executionDate:`2026-10-12T17:45:00.000Z`,counterparty:`Lidl`,amount:{value:`9434.69`,currency:`EUR`}}),B=[L,R,Ie],Le=({visible:e,selected:t,onConfirm:n,onClose:r})=>e?(0,M.jsxs)(ne,{direction:`row`,children:[(0,M.jsx)(h,{size:`small`,color:`current`,onPress:()=>n([...t,z,z]),children:`Add Lidl`}),(0,M.jsx)(p,{width:12}),(0,M.jsx)(h,{size:`small`,color:`current`,onPress:()=>n([R,z]),children:`Keep Edeka and Lidl`}),(0,M.jsx)(p,{width:12}),(0,M.jsx)(h,{size:`small`,color:`current`,onPress:()=>n([]),children:`Clear selection`}),(0,M.jsx)(p,{width:12}),(0,M.jsx)(h,{size:`small`,mode:`secondary`,onPress:r,children:`Close picker`})]}):null,Re=e=>(0,M.jsx)(Le,{...e}),V=({values:e={transactions:B},loading:t,onNext:n=_,onPrevious:r=_})=>(0,M.jsx)(Ce,{activeStep:`Transactions`,detailsSteps:[],children:(0,M.jsx)(j,{values:e,loading:t,onNext:n,onPrevious:r,renderPicker:Re})}),H=()=>(0,M.jsx)(f,{variant:`live`,children:(0,M.jsxs)(xe,{title:`Transactions step`,description:[`The transactions the user reports`],children:[(0,M.jsx)(C,{title:`Selected transactions`,children:(0,M.jsx)(V,{})}),(0,M.jsx)(C,{title:`No transaction selected`,children:(0,M.jsx)(V,{values:{transactions:[]}})}),(0,M.jsx)(C,{title:`Saving`,children:(0,M.jsx)(V,{loading:!0})}),(0,M.jsx)(C,{title:`Selected transactions, mobile`,style:I.mobile,children:(0,M.jsx)(V,{})}),(0,M.jsx)(C,{title:`No transaction selected, mobile`,style:I.mobile,children:(0,M.jsx)(V,{values:{transactions:[]}})})]})}),U=e=>(0,M.jsx)(f,{variant:`live`,children:(0,M.jsx)(V,{...e})}),W={args:{values:{transactions:B},onNext:P(),onPrevious:P()},parameters:{a11y:{test:`off`}},render:U,play:async({args:e,canvas:t,userEvent:n})=>{await N(await t.findByText(`€12,174.74`)).toBeVisible(),await N(t.getAllByText(`3`)).toHaveLength(2),await n.click(t.getByRole(`button`,{name:`Remove IKEA, €8,506.00, 26/07/2026`})),await F(()=>N(t.queryByText(`IKEA`)).toBeNull()),await F(()=>N(t.getByRole(`button`,{name:`Remove Edeka, €657.75, 27/05/2026`})).toHaveFocus()),await N(await t.findByText(`€3,668.74`)).toBeVisible(),await N(t.getAllByText(`2`)).toHaveLength(2),await n.click(t.getByRole(`button`,{name:`Continue`})),await N(e.onNext).toHaveBeenCalledTimes(1),await N(e.onNext).toHaveBeenCalledWith({transactions:[L,R]})}},G={args:{values:{transactions:[L]},onNext:P(),onPrevious:P()},parameters:{a11y:{test:`off`}},render:U,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByRole(`button`,{name:`Remove REWE, €3,010.99, 04/11/2026`})),await N(await t.findByText(`No transactions`)).toBeVisible(),await F(()=>N(t.getByRole(`button`,{name:`Select transactions`})).toHaveFocus()),await N(t.getByText(`Select at least one transaction to continue.`)).toBeVisible(),await N(t.getByRole(`button`,{name:`Continue`})).toHaveAttribute(`aria-disabled`,`true`),await n.click(t.getByRole(`button`,{name:`Continue`})),await N(e.onNext).not.toHaveBeenCalled()}},K={args:{values:{transactions:[]},onNext:P(),onPrevious:P()},parameters:{a11y:{test:`off`}},render:U,play:async({args:e,canvas:t,userEvent:n})=>{await N(await t.findByText(`No transactions`)).toBeVisible(),await N(t.getByRole(`button`,{name:`Continue`})).toHaveAttribute(`aria-disabled`,`true`),await n.click(t.getByRole(`button`,{name:`Continue`})),await N(e.onNext).not.toHaveBeenCalled()}},q={args:{values:{transactions:B},onNext:P(),onPrevious:P()},parameters:{a11y:{test:`off`}},render:U,play:async({args:e,canvas:t,userEvent:n})=>{await N(t.queryByRole(`button`,{name:`Add Lidl`})).toBeNull(),await n.click(t.getByRole(`button`,{name:`Remove IKEA, €8,506.00, 26/07/2026`})),await n.click(t.getByRole(`button`,{name:`Select transactions`})),await n.click(await t.findByRole(`button`,{name:`Add Lidl`})),await N(await t.findByText(`Lidl`)).toBeVisible(),await N(t.getAllByText(`Lidl`)).toHaveLength(1),await N(t.queryByRole(`button`,{name:`Add Lidl`})).toBeNull(),await n.click(t.getByRole(`button`,{name:`Continue`})),await N(e.onNext).toHaveBeenCalledWith({transactions:[L,R,z]})}},J={args:{values:{transactions:B},onNext:P(),onPrevious:P()},parameters:{a11y:{test:`off`}},render:U,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByRole(`button`,{name:`Select transactions`})),await n.click(await t.findByRole(`button`,{name:`Keep Edeka and Lidl`})),await F(()=>N(t.queryByText(`REWE`)).toBeNull()),await N(t.queryByText(`IKEA`)).toBeNull(),await N(await t.findByText(`€10,092.44`)).toBeVisible(),await n.click(t.getByRole(`button`,{name:`Continue`})),await N(e.onNext).toHaveBeenCalledWith({transactions:[R,z]})}},Y={args:{values:{transactions:B},onNext:P(),onPrevious:P()},parameters:{a11y:{test:`off`}},render:U,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByRole(`button`,{name:`Select transactions`})),await n.click(await t.findByRole(`button`,{name:`Clear selection`})),await N(await t.findByText(`No transactions`)).toBeVisible(),await N(t.getByRole(`button`,{name:`Continue`})).toHaveAttribute(`aria-disabled`,`true`),await n.click(t.getByRole(`button`,{name:`Continue`})),await N(e.onNext).not.toHaveBeenCalled()}},X={args:{values:{transactions:B},loading:!0,onNext:P(),onPrevious:P()},parameters:{a11y:{test:`off`}},render:U,play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:`Remove IKEA, €8,506.00, 26/07/2026`});await N(n).toHaveAttribute(`aria-disabled`,`true`),await N(e.getByRole(`button`,{name:`Select transactions`})).toHaveAttribute(`aria-disabled`,`true`),await t.click(n),await N(e.getByText(`IKEA`)).toBeVisible()}},Z={args:{values:{transactions:B},onNext:P(),onPrevious:P()},parameters:{a11y:{test:`off`}},render:U,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByRole(`button`,{name:`Select transactions`})),await n.click(await t.findByRole(`button`,{name:`Close picker`})),await F(()=>N(t.queryByRole(`button`,{name:`Close picker`})).toBeNull()),await n.click(t.getByRole(`button`,{name:`Continue`})),await N(e.onNext).toHaveBeenCalledWith({transactions:B})}},Q={args:{values:{transactions:B},onNext:P(),onPrevious:P()},parameters:{a11y:{test:`off`}},render:U,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByRole(`button`,{name:`Previous`})),await N(e.onPrevious).toHaveBeenCalledTimes(1),await N(e.onNext).not.toHaveBeenCalled()}},H.__docgenInfo={description:``,methods:[],displayName:`States`},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`() => <WithCurrentColor variant="live">
    <StoryBlock title="Transactions step" description={["The transactions the user reports"]}>
      <StoryPart title="Selected transactions">
        <Step />
      </StoryPart>

      <StoryPart title="No transaction selected">
        <Step values={{
        transactions: []
      }} />
      </StoryPart>

      <StoryPart title="Saving">
        <Step loading={true} />
      </StoryPart>

      <StoryPart title="Selected transactions, mobile" style={styles.mobile}>
        <Step />
      </StoryPart>

      <StoryPart title="No transaction selected, mobile" style={styles.mobile}>
        <Step values={{
        transactions: []
      }} />
      </StoryPart>
    </StoryBlock>
  </WithCurrentColor>`,...H.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    values: {
      transactions: selection
    },
    onNext: fn(),
    onPrevious: fn()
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
    await expect(await canvas.findByText("€12,174.74")).toBeVisible();
    await expect(canvas.getAllByText("3")).toHaveLength(2);
    await userEvent.click(canvas.getByRole("button", {
      name: "Remove IKEA, €8,506.00, 26/07/2026"
    }));
    await waitFor(() => expect(canvas.queryByText("IKEA")).toBeNull());
    await waitFor(() => expect(canvas.getByRole("button", {
      name: "Remove Edeka, €657.75, 27/05/2026"
    })).toHaveFocus());
    await expect(await canvas.findByText("€3,668.74")).toBeVisible();
    await expect(canvas.getAllByText("2")).toHaveLength(2);
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await expect(args.onNext).toHaveBeenCalledTimes(1);
    await expect(args.onNext).toHaveBeenCalledWith({
      transactions: [rewe, edeka]
    });
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    values: {
      transactions: [rewe]
    },
    onNext: fn(),
    onPrevious: fn()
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
      name: "Remove REWE, €3,010.99, 04/11/2026"
    }));
    await expect(await canvas.findByText("No transactions")).toBeVisible();
    await waitFor(() => expect(canvas.getByRole("button", {
      name: "Select transactions"
    })).toHaveFocus());
    await expect(canvas.getByText("Select at least one transaction to continue.")).toBeVisible();
    await expect(canvas.getByRole("button", {
      name: "Continue"
    })).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await expect(args.onNext).not.toHaveBeenCalled();
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    values: {
      transactions: []
    },
    onNext: fn(),
    onPrevious: fn()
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
    await expect(await canvas.findByText("No transactions")).toBeVisible();
    await expect(canvas.getByRole("button", {
      name: "Continue"
    })).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await expect(args.onNext).not.toHaveBeenCalled();
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    values: {
      transactions: selection
    },
    onNext: fn(),
    onPrevious: fn()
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
    await expect(canvas.queryByRole("button", {
      name: "Add Lidl"
    })).toBeNull();
    await userEvent.click(canvas.getByRole("button", {
      name: "Remove IKEA, €8,506.00, 26/07/2026"
    }));
    await userEvent.click(canvas.getByRole("button", {
      name: "Select transactions"
    }));
    await userEvent.click(await canvas.findByRole("button", {
      name: "Add Lidl"
    }));
    await expect(await canvas.findByText("Lidl")).toBeVisible();
    await expect(canvas.getAllByText("Lidl")).toHaveLength(1);
    await expect(canvas.queryByRole("button", {
      name: "Add Lidl"
    })).toBeNull();
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await expect(args.onNext).toHaveBeenCalledWith({
      transactions: [rewe, edeka, lidl]
    });
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    values: {
      transactions: selection
    },
    onNext: fn(),
    onPrevious: fn()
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
      name: "Select transactions"
    }));
    await userEvent.click(await canvas.findByRole("button", {
      name: "Keep Edeka and Lidl"
    }));
    await waitFor(() => expect(canvas.queryByText("REWE")).toBeNull());
    await expect(canvas.queryByText("IKEA")).toBeNull();
    await expect(await canvas.findByText("€10,092.44")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await expect(args.onNext).toHaveBeenCalledWith({
      transactions: [edeka, lidl]
    });
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    values: {
      transactions: selection
    },
    onNext: fn(),
    onPrevious: fn()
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
      name: "Select transactions"
    }));
    await userEvent.click(await canvas.findByRole("button", {
      name: "Clear selection"
    }));
    await expect(await canvas.findByText("No transactions")).toBeVisible();
    await expect(canvas.getByRole("button", {
      name: "Continue"
    })).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await expect(args.onNext).not.toHaveBeenCalled();
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    values: {
      transactions: selection
    },
    loading: true,
    onNext: fn(),
    onPrevious: fn()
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
    const remove = canvas.getByRole("button", {
      name: "Remove IKEA, €8,506.00, 26/07/2026"
    });
    await expect(remove).toHaveAttribute("aria-disabled", "true");
    await expect(canvas.getByRole("button", {
      name: "Select transactions"
    })).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(remove);
    await expect(canvas.getByText("IKEA")).toBeVisible();
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    values: {
      transactions: selection
    },
    onNext: fn(),
    onPrevious: fn()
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
      name: "Select transactions"
    }));
    await userEvent.click(await canvas.findByRole("button", {
      name: "Close picker"
    }));
    await waitFor(() => expect(canvas.queryByRole("button", {
      name: "Close picker"
    })).toBeNull());
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await expect(args.onNext).toHaveBeenCalledWith({
      transactions: selection
    });
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    values: {
      transactions: selection
    },
    onNext: fn(),
    onPrevious: fn()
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
      name: "Previous"
    }));
    await expect(args.onPrevious).toHaveBeenCalledTimes(1);
    await expect(args.onNext).not.toHaveBeenCalled();
  }
}`,...Q.parameters?.docs?.source}}},$=[`States`,`RemoveTransaction`,`RemoveLastTransaction`,`EmptySelection`,`SelectTransactions`,`ReplaceSelection`,`ClearSelection`,`Saving`,`ClosePicker`,`Previous`]}))();export{Y as ClearSelection,Z as ClosePicker,K as EmptySelection,Q as Previous,G as RemoveLastTransaction,W as RemoveTransaction,J as ReplaceSelection,X as Saving,q as SelectTransactions,H as States,$ as __namedExportsOrder,Fe as default};
//# sourceMappingURL=FraudReportTransactionsStep.stories-Bhcthmb2.js.map