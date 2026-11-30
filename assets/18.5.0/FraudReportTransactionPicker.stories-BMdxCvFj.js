import{c as e,i as t}from"./preload-helper-CCSz8wUY.js";import{o as n}from"./iframe-IIXiPq0i.js";import{Bt as r,Et as i,Ft as a,J as o,U as s,W as c,g as ee,h as te,ht as ne,i as l,m as u,o as re,p as ie,r as d,s as ae,vt as oe}from"./ScrollView-CRbrpFOo.js";import{r as f,t as p}from"./Pressable-DcZeYlqO.js";import{r as m,t as se}from"./LakeButton-BlDJNM3R.js";import{n as ce,t as le}from"./Tag-DLhzj5T0.js";import{n as h,t as ue}from"./function-C4P8HMwE.js";import{n as de,t as fe}from"./Fill-DyY0LNeJ.js";import{a as pe,s as g}from"./i18n-oD-_YrTj.js";import{r as me,t as he}from"./LakeCheckbox-DtVq6DcI.js";import{n as ge,t as _e}from"./ResponsiveContainer-BzlOGcwU.js";import{a as ve,c as ye,i as be,l as xe,o as _}from"./VirtualizedList-_mXEwST9.js";import{n as Se,t as Ce}from"./PlainListView-DwR0RCBo.js";import{n as we,t as Te}from"./EmptyView-p0SRpNXv.js";import{n as Ee,t as De}from"./LakeModal-COCYM4DV.js";import{n as Oe,r as ke}from"./FraudReportLayout-BrpF2wVQ.js";import{a as Ae,c as je,i as Me,l as Ne,n as Pe,o as Fe,r as Ie,s as Le,t as Re}from"./TransactionsStep-CT_5wly1.js";import{n as ze,t as Be}from"./fakeApi-BGHY_PlN.js";var Ve,v,He,Ue,We,Ge,Ke=t((()=>{c(),je(),Ve=(e,t)=>Ne(e.filter(({transaction:e,cardAccountMembershipId:n})=>s(e.rail).with(`Card`,()=>n===t).with(`Transfer`,()=>!0).exhaustive()).map(({transaction:e})=>e)),v=(e,{id:t})=>e.some(e=>e.id===t),He=(e,t)=>v(e,t)?e.filter(({id:e})=>e!==t.id):[...e,t],Ue=(e,t)=>{let n=t.filter(t=>v(e,t)).length;return n===0?!1:n===t.length||`mixed`},We=(e,t)=>Ue(e,t)===!0?e.filter(e=>!v(t,e)):[...e,...t.filter(t=>!v(e,t))],Ge=(e,t,n)=>t===e.rowCount?e:{rowCount:t,listedCount:n,withoutRows:n>e.listedCount?0:e.withoutRows+1}})),y,b,qe,Je,Ye,Xe,x,Ze,Qe,$e,et,tt,S,nt=t((()=>{ee(),xe(),we(),de(),m(),me(),ae(),Se(),f(),ge(),l(),ce(),oe(),y=e(n()),i(),Ke(),pe(),Ee(),Le(),b=o(),qe=5,Je=48,Ye=420,Xe=800,x=r.create({checkbox:{padding:4},confirm:{alignSelf:`stretch`},loadMore:{alignSelf:`center`}}),Ze=({value:e,label:t,onPress:n})=>(0,b.jsx)(be,{children:(0,b.jsx)(p,{role:`checkbox`,"aria-checked":e,"aria-label":t,style:x.checkbox,onPress:n,children:(0,b.jsx)(he,{value:e})})}),Qe={id:`checkbox`,width:40,title:g(`fraudReport.picker.selectAll`),renderTitle:({title:e,extraInfo:{selectAllValue:t,onToggleAll:n}})=>(0,b.jsx)(Ze,{value:t,label:e,onPress:n}),renderCell:({item:e,extraInfo:{selection:t,onToggle:n}})=>(0,b.jsx)(Ze,{value:t.some(({id:t})=>t===e.id),label:g(`fraudReport.picker.selectTransaction`,{counterparty:e.counterparty,amount:Me(e),date:Ae(e)}),onPress:()=>n(e)})},$e=[Qe,{id:`date`,width:112,title:g(`fraudReport.transactions.date`),renderTitle:({title:e})=>(0,b.jsx)(_,{text:e}),renderCell:({item:e})=>(0,b.jsx)(ye,{text:Ae(e)})},{id:`counterparty`,width:`grow`,title:g(`fraudReport.transactions.paidTo`),renderTitle:({title:e})=>(0,b.jsx)(_,{text:e}),renderCell:({item:e})=>(0,b.jsx)(ye,{text:e.counterparty})},{id:`amount`,width:112,title:g(`fraudReport.transactions.amount`),renderTitle:({title:e})=>(0,b.jsx)(_,{text:e}),renderCell:({item:e})=>(0,b.jsx)(ye,{text:Me(e)})},{id:`paymentMethod`,width:228,title:g(`fraudReport.transactions.paymentMethod`),renderTitle:({title:e})=>(0,b.jsx)(_,{text:e}),renderCell:({item:e})=>(0,b.jsx)(be,{children:(0,b.jsx)(le,{color:`gray`,children:Fe(e.type)})})},{id:`transactionId`,width:128,title:g(`fraudReport.transactions.transactionId`),renderTitle:({title:e})=>(0,b.jsx)(_,{text:e}),renderCell:({item:e})=>(0,b.jsx)(ve,{text:e.id,copyWording:g(`copyButton.copyTooltip`),copiedWording:g(`copyButton.copiedTooltip`)})}],et=[Qe,{id:`summary`,width:`grow`,title:``,renderTitle:()=>null,renderCell:({item:e})=>(0,b.jsxs)(be,{direction:`column`,children:[(0,b.jsx)(re,{numberOfLines:1,color:ne.gray[700],children:e.counterparty}),(0,b.jsx)(re,{variant:`medium`,color:ne.gray[900],children:Me(e)})]})},{id:`date`,width:124,title:``,renderTitle:()=>null,renderCell:({item:e})=>(0,b.jsx)(ye,{align:`right`,color:ne.gray[700],text:Ae(e)})}],tt=({rows:e,victimAccountMembershipId:t,selection:n,loading:r=!1,hasMore:i=!1,large:o,onEndReached:s,onSelectionChange:c,onConfirm:ee})=>{let l=(0,y.useMemo)(()=>Ve(e,t),[e,t]),[u,ie]=(0,y.useState)({rowCount:e.length,listedCount:l.length,withoutRows:0}),[ae,oe]=(0,y.useState)(!1),f=Ge(u,e.length,l.length),p=f!==u&&ae?{...f,withoutRows:0}:f;p!==u&&(ie(p),oe(!1));let m=i&&!r&&p.withoutRows>=3,ce=ae&&i,le=o?56:72,h=r||ce||i&&l.length===0&&!m,ue=(o&&l.length>0?Je:0)+(l.length+(h?qe:0))*le,de=(0,y.useCallback)(()=>s?.(),[s,e.length]);return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(re,{color:ne.gray[700],children:g(`fraudReport.picker.description`)}),(0,b.jsx)(d,{height:24}),l.length===0&&!h?(0,b.jsx)(Te,{icon:`lake-inbox-empty`,borderedIcon:!0,title:g(m?`fraudReport.picker.noneYetTitle`:`fraudReport.picker.emptyTitle`)}):(0,b.jsx)(a,{style:{height:Math.min(Ye,ue)},children:(0,b.jsx)(Ce,{data:l,keyExtractor:({id:e})=>e,extraInfo:{selection:n,selectAllValue:Ue(n,l),onToggle:e=>c(He(n,e)),onToggleAll:()=>c(We(n,l))},columns:$e,smallColumns:et,breakpoint:o?0:1/0,headerHeight:Je,rowHeight:le,groupHeaderHeight:0,loading:{isLoading:h,count:qe},onEndReached:i&&!r&&!m?de:void 0})}),m&&!ce?(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(d,{height:16}),(0,b.jsx)(se,{mode:`secondary`,size:`small`,style:x.loadMore,onPress:()=>{oe(!0),s?.()},children:g(`fraudReport.picker.loadMore`)})]}):null,(0,b.jsx)(d,{height:24}),(0,b.jsxs)(te,{direction:o?`row`:`column`,alignItems:o?`center`:`stretch`,children:[(0,b.jsx)(Ie,{transactions:n}),(0,b.jsx)(fe,{minWidth:24}),o?null:(0,b.jsx)(d,{height:24}),(0,b.jsx)(se,{color:`current`,size:o?`small`:`large`,style:o?void 0:x.confirm,onPress:ee,children:g(`fraudReport.picker.confirm`)})]})]})},S=({visible:e,selected:t,onConfirm:n,onClose:r,...i})=>{let[a,o]=(0,y.useState)(t),[s,c]=(0,y.useState)(e);return e!==s&&(c(e),e&&o(t)),(0,b.jsx)(De,{visible:e,title:g(`fraudReport.picker.title`),maxWidth:915,onPressClose:r,children:(0,b.jsx)(_e,{breakpoint:Xe,children:({large:e})=>(0,b.jsx)(tt,{...i,large:e,selection:a,onSelectionChange:o,onConfirm:()=>n(a)})})})},S.__docgenInfo={description:``,methods:[],displayName:`TransactionPicker`,props:{visible:{required:!0,tsType:{name:`boolean`},description:``},selected:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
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
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}],required:!0}},{key:`executionDate`,value:{name:`string`,required:!0}},{key:`counterparty`,value:{name:`string`,required:!0}},{key:`amount`,value:{name:`signature`,type:`object`,raw:`{ value: string; currency: string }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`currency`,value:{name:`string`,required:!0}}]},required:!0}}]}}],raw:`FraudReportTransaction[]`},description:``},onConfirm:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(transactions: FraudReportTransaction[]) => void`,signature:{arguments:[{type:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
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
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}],required:!0}},{key:`executionDate`,value:{name:`string`,required:!0}},{key:`counterparty`,value:{name:`string`,required:!0}},{key:`amount`,value:{name:`signature`,type:`object`,raw:`{ value: string; currency: string }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`currency`,value:{name:`string`,required:!0}}]},required:!0}}]}}],raw:`FraudReportTransaction[]`},name:`transactions`}],return:{name:`void`}}},description:``},onClose:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},rows:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  transaction: FraudReportTransaction;
  // The account membership of the card the transaction was made with. Null for a transfer.
  cardAccountMembershipId: string | null;
}`,signature:{properties:[{key:`transaction`,value:{name:`signature`,type:`object`,raw:`{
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
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}],required:!0}},{key:`executionDate`,value:{name:`string`,required:!0}},{key:`counterparty`,value:{name:`string`,required:!0}},{key:`amount`,value:{name:`signature`,type:`object`,raw:`{ value: string; currency: string }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`currency`,value:{name:`string`,required:!0}}]},required:!0}}]},required:!0}},{key:`cardAccountMembershipId`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0}}]}}],raw:`FraudReportPickerRow[]`},description:``},victimAccountMembershipId:{required:!0,tsType:{name:`union`,raw:`string | undefined`,elements:[{name:`string`},{name:`undefined`}]},description:``},loading:{required:!1,tsType:{name:`boolean`},description:``},hasMore:{required:!1,tsType:{name:`boolean`},description:``},onEndReached:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``}}}})),C,w,T,E,D,O,rt,it,k,at,A,j,M,N,ot,st,ct,lt,ut,dt,ft,pt,mt,P,F,I,L,R,z,B,ht,gt,V,_t,vt,H,U,W,G,K,q,J,Y,X,Z,yt,Q,bt,$,xt;t((()=>{m(),u(),ue(),C=e(n()),i(),ke(),nt(),Pe(),ze(),w=o(),{expect:T,fn:E,waitFor:D,within:O}=__STORYBOOK_MODULE_TEST__,rt={title:`Fraud report/FraudReportTransactionPicker`,component:S},it=r.create({button:{alignSelf:`flex-start`}}),k=`member-victim`,at=`member-other`,A=(e,t,n,r,i,a=null)=>({transaction:Be(e,t,{counterparty:n,executionDate:i,amount:{value:r,currency:`EUR`}}),cardAccountMembershipId:a}),j=A(`abe8df9b-1877-46ac-8535-ed01d88be739`,`SepaCreditTransferOut`,`REWE`,`3010.99`,`2026-11-04T12:00:00.000Z`),M=A(`1de6ae7d-d05e-4dc0-8ed8-7c98c9849d69`,`CardOutDebit`,`Edeka`,`657.75`,`2026-11-04T12:00:00.000Z`,k),N=A(`79a640cb-6223-423c-8321-4192f73f668b`,`SepaInstantCreditTransferOut`,`Lidl`,`9434.69`,`2026-11-03T12:00:00.000Z`),ot=A(`43c985f1-3b87-4a0f-bc88-95f407044fd6`,`InternationalCreditTransferOut`,`IKEA`,`8506.00`,`2026-11-02T12:00:00.000Z`),st=A(`9f5ff0b7-f174-4d68-83ed-bb74dd5ba703`,`InternalCreditTransferOut`,`Carrefour`,`7618.04`,`2026-10-28T12:00:00.000Z`),ct=A(`5f54ad6c-5bc1-4695-9618-7853831d3fa1`,`CardOutDebit`,`Auchan`,`3807.38`,`2026-10-21T12:00:00.000Z`,at),lt=A(`10a61629-b471-4a7f-881d-a305ca0b533f`,`CardOutDebit`,`Decathlon`,`1121.39`,`2026-10-12T12:00:00.000Z`,k),ut=A(`1fd2498c-c04d-4b19-a3f8-a538d5e71145`,`SepaCreditTransferOut`,`Primark`,`2490.86`,`2026-06-27T12:00:00.000Z`),dt=A(`ba94bd51-26f1-41c7-8ed4-1d893407a807`,`SepaCreditTransferOut`,`ASOS`,`2713.16`,`2026-07-26T12:00:00.000Z`),ft=A(`65d05cda-ab77-41cb-9286-a9f8b090672b`,`SepaCreditTransferOut`,`Tesco`,`8565.22`,`2026-07-26T12:00:00.000Z`),pt=[j,M,N,ot,st,ct,lt,ut,dt,ft],mt=[j.transaction,M.transaction],P=({rows:e=pt,selected:t=mt,victimAccountMembershipId:n=k,visible:r=!0,onConfirm:i=h,onClose:a=h,...o})=>(0,w.jsx)(ie,{variant:`live`,children:(0,w.jsx)(S,{...o,visible:r,rows:e,selected:t,victimAccountMembershipId:n,onConfirm:i,onClose:a})}),F=e=>O(document.body).getByRole(`checkbox`,{name:e}),I={args:{onConfirm:E(),onClose:E()},render:P,play:async()=>{let e=O(document.body);await D(()=>T(e.getByText(`Select transactions`)).toBeVisible()),await T(e.getByText(`Select up to 100 transactions for this report.`)).toBeVisible(),await T(e.getByRole(`checkbox`,{name:`Select all transactions`})).toHaveAttribute(`aria-checked`,`mixed`)}},L={args:{onConfirm:E(),onClose:E()},globals:{viewport:{value:`mobile1`,isRotated:!1}},render:P,play:async({args:e,userEvent:t})=>{let n=O(document.body);await D(()=>T(n.getByText(`REWE`)).toBeVisible()),await T(n.queryByRole(`checkbox`,{name:`Select all transactions`})).toBeNull(),await t.click(F(`Select Lidl, €9,434.69, 03/11/2026`)),await t.click(n.getByRole(`button`,{name:`Confirm selection`})),await T(e.onConfirm).toHaveBeenCalledWith([...mt,N.transaction])}},R={args:{rows:[],selected:[],loading:!0},render:P},z={args:{rows:[j,M,N],loading:!0,hasMore:!0},parameters:{a11y:{test:`off`}},render:P},B=e=>A(e,`CardOutDebit`,`Auchan`,`12.00`,`2026-10-21T12:00:00.000Z`,at),ht=[[B(`page-1`)],[B(`page-2`)],[B(`page-3`)],[B(`page-4`)],[j]],gt=({pages:e})=>{let[t,n]=(0,C.useState)(1),r=(0,C.useCallback)(()=>n(t=>Math.min(t+1,e.length)),[e]);return P({rows:e.slice(0,t).flat(),selected:[],hasMore:t<e.length,onEndReached:r})},V={parameters:{a11y:{test:`off`}},render:()=>(0,w.jsx)(gt,{pages:ht}),play:async({userEvent:e})=>{let t=O(document.body),n=await t.findByRole(`button`,{name:`Load more transactions`});await T(t.getByText(`No transactions found yet`)).toBeVisible(),await T(t.queryByText(`REWE`)).toBeNull(),await e.click(n),await D(()=>T(t.getByText(`REWE`)).toBeVisible()),await T(t.queryByText(`No transactions found yet`)).toBeNull(),await T(t.queryByRole(`button`,{name:`Load more transactions`})).toBeNull(),await T(t.queryByText(`Auchan`)).toBeNull()}},_t=(e,t)=>A(e,`SepaCreditTransferOut`,t,`10.00`,`2026-09-01T12:00:00.000Z`),vt=[Array.from({length:20},(e,t)=>_t(`long-${t}`,`Shop ${t}`)),[B(`long-page-2`)],[B(`long-page-3`)],[_t(`long-last`,`Last shop`)]],H={parameters:{a11y:{test:`off`}},render:()=>(0,w.jsx)(gt,{pages:vt}),play:async()=>{let e=O(document.body);await D(()=>T(e.getByText(`Shop 0`)).toBeVisible()),await T(e.queryByText(`Last shop`)).toBeNull(),e.getByText(`Shop 19`).scrollIntoView(),await D(()=>T(e.getByText(`Last shop`)).toBeInTheDocument())}},U={args:{rows:[j],selected:[],hasMore:!1,onEndReached:E()},parameters:{a11y:{test:`off`}},render:P,play:async({args:e})=>{let t=O(document.body);await D(()=>T(t.getByText(`REWE`)).toBeVisible()),await T(e.onEndReached).not.toHaveBeenCalled()}},W={args:{rows:[ct],selected:[]},render:P,play:async()=>{let e=O(document.body);await D(()=>T(e.getByText(`No transactions to report`)).toBeVisible()),await T(e.queryByText(`Auchan`)).toBeNull()}},G={args:{},parameters:{a11y:{test:`off`}},render:P,play:async()=>{let e=O(document.body);await D(()=>T(e.getByText(`Edeka`)).toBeVisible()),await T(e.getByText(`Decathlon`)).toBeVisible(),await T(e.getByText(`REWE`)).toBeVisible(),await T(e.queryByText(`Auchan`)).toBeNull(),await T(e.getAllByRole(`checkbox`)).toHaveLength(10)}},K={args:{victimAccountMembershipId:at,selected:[]},parameters:{a11y:{test:`off`}},render:P,play:async()=>{let e=O(document.body);await D(()=>T(e.getByText(`Auchan`)).toBeVisible()),await T(e.getByText(`REWE`)).toBeVisible(),await T(e.queryByText(`Edeka`)).toBeNull(),await T(e.queryByText(`Decathlon`)).toBeNull()}},q={args:{},parameters:{a11y:{test:`off`}},render:P,play:async()=>{let e=O(document.body);await D(()=>T(e.getByText(`€3,668.74`)).toBeVisible()),await T(F(`Select REWE, €3,010.99, 04/11/2026`)).toHaveAttribute(`aria-checked`,`true`),await T(F(`Select Edeka, €657.75, 04/11/2026`)).toHaveAttribute(`aria-checked`,`true`),await T(F(`Select Lidl, €9,434.69, 03/11/2026`)).toHaveAttribute(`aria-checked`,`false`),await T(e.getByText(`2`)).toBeVisible()}},J={args:{onConfirm:E()},parameters:{a11y:{test:`off`}},render:P,play:async({args:e,userEvent:t})=>{let n=O(document.body),r=F(`Select Lidl, €9,434.69, 03/11/2026`);await t.click(r),await T(r).toHaveAttribute(`aria-checked`,`true`),await D(()=>T(n.getByText(`€13,103.43`)).toBeVisible()),await T(n.getByText(`3`)).toBeVisible(),await t.click(F(`Select REWE, €3,010.99, 04/11/2026`)),await D(()=>T(n.getByText(`€10,092.44`)).toBeVisible()),await T(n.getByText(`2`)).toBeVisible(),await T(e.onConfirm).not.toHaveBeenCalled(),await t.click(n.getByRole(`button`,{name:`Confirm selection`})),await T(e.onConfirm).toHaveBeenCalledTimes(1),await T(e.onConfirm).toHaveBeenCalledWith([M.transaction,N.transaction])}},Y={args:{onConfirm:E(),rows:[j,M,N,ct]},parameters:{a11y:{test:`off`}},render:P,play:async({args:e,userEvent:t})=>{let n=O(document.body),r=n.getByRole(`checkbox`,{name:`Select all transactions`});await t.click(r),await T(r).toHaveAttribute(`aria-checked`,`true`),await D(()=>T(n.getByText(`€13,103.43`)).toBeVisible()),await t.click(n.getByRole(`button`,{name:`Confirm selection`})),await T(e.onConfirm).toHaveBeenLastCalledWith([j.transaction,M.transaction,N.transaction]),await t.click(r),await T(r).toHaveAttribute(`aria-checked`,`false`),await D(()=>T(n.getByText(`€0.00`)).toBeVisible()),await t.click(n.getByRole(`button`,{name:`Confirm selection`})),await T(e.onConfirm).toHaveBeenLastCalledWith([])}},X={args:{onConfirm:E(),rows:[j,N],selected:[ft.transaction,j.transaction]},parameters:{a11y:{test:`off`}},render:P,play:async({args:e,userEvent:t})=>{let n=O(document.body);await D(()=>T(n.getByText(`€11,576.21`)).toBeVisible()),await t.click(F(`Select REWE, €3,010.99, 04/11/2026`)),await t.click(F(`Select Lidl, €9,434.69, 03/11/2026`)),await t.click(n.getByRole(`button`,{name:`Confirm selection`})),await T(e.onConfirm).toHaveBeenCalledWith([ft.transaction,N.transaction])}},Z={args:{onConfirm:E(),onClose:E()},parameters:{a11y:{test:`off`}},render:P,play:async({args:e,userEvent:t})=>{let n=O(document.body);await t.click(F(`Select Lidl, €9,434.69, 03/11/2026`)),await t.click(n.getByRole(`button`,{name:`Close`})),await T(e.onClose).toHaveBeenCalledTimes(1),await t.keyboard(`{Escape}`),await T(e.onClose).toHaveBeenCalledTimes(2),await T(e.onConfirm).not.toHaveBeenCalled()}},yt=({onNext:e})=>(0,w.jsx)(ie,{variant:`live`,children:(0,w.jsx)(Oe,{activeStep:`Transactions`,detailsSteps:[],children:(0,w.jsx)(Re,{values:{transactions:mt},onNext:e,onPrevious:h,renderPicker:e=>(0,w.jsx)(S,{...e,rows:pt,victimAccountMembershipId:k})})})}),Q={args:{onNext:E()},parameters:{a11y:{test:`off`}},render:e=>(0,w.jsx)(yt,{...e}),play:async({args:e,canvas:t,userEvent:n})=>{let r=O(document.body);await n.click(t.getByRole(`button`,{name:`Select transactions`})),await n.click(await r.findByRole(`checkbox`,{name:/^Select Lidl/})),await n.click(r.getByRole(`button`,{name:`Close`})),await D(()=>T(r.queryByRole(`checkbox`,{name:/^Select Lidl/})).toBeNull()),await T(t.queryByText(`Lidl`)).toBeNull(),await n.click(t.getByRole(`button`,{name:`Select transactions`})),await T(await r.findByRole(`checkbox`,{name:/^Select Lidl/})).toHaveAttribute(`aria-checked`,`false`),await n.click(r.getByRole(`checkbox`,{name:/^Select Lidl/})),await n.click(r.getByRole(`checkbox`,{name:/^Select REWE/})),await n.click(r.getByRole(`button`,{name:`Confirm selection`})),await D(()=>T(r.queryByRole(`button`,{name:`Confirm selection`})).toBeNull()),await T(await t.findByText(`Lidl`)).toBeVisible(),await T(t.queryByText(`REWE`)).toBeNull(),await n.click(t.getByRole(`button`,{name:`Continue`})),await T(e.onNext).toHaveBeenCalledWith({transactions:[M.transaction,N.transaction]})}},bt=e=>{let[t,n]=(0,C.useState)(!1);return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(se,{color:`live`,size:`small`,style:it.button,onPress:()=>n(!0),children:`Open`}),P({...e,visible:t,onConfirm:()=>n(!1),onClose:()=>n(!1)})]})},$={parameters:{a11y:{test:`off`}},render:e=>(0,w.jsx)(bt,{...e})},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    onConfirm: fn(),
    onClose: fn()
  },
  render,
  play: async () => {
    const modal = within(document.body);
    await waitFor(() => expect(modal.getByText("Select transactions")).toBeVisible());
    await expect(modal.getByText("Select up to 100 transactions for this report.")).toBeVisible();
    await expect(modal.getByRole("checkbox", {
      name: "Select all transactions"
    })).toHaveAttribute("aria-checked", "mixed");
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    onConfirm: fn(),
    onClose: fn()
  },
  globals: {
    viewport: {
      value: "mobile1",
      isRotated: false
    }
  },
  render,
  play: async ({
    args,
    userEvent
  }) => {
    const modal = within(document.body);
    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible());
    await expect(modal.queryByRole("checkbox", {
      name: "Select all transactions"
    })).toBeNull();
    await userEvent.click(getRowCheckbox("Select Lidl, €9,434.69, 03/11/2026"));
    await userEvent.click(modal.getByRole("button", {
      name: "Confirm selection"
    }));
    await expect(args.onConfirm).toHaveBeenCalledWith([...selected, lidl.transaction]);
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    rows: [],
    selected: [],
    loading: true
  },
  render
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    rows: [rewe, edeka, lidl],
    loading: true,
    hasMore: true
  },
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render
}`,...z.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: () => <Paged pages={pages} />,
  play: async ({
    userEvent
  }) => {
    const modal = within(document.body);
    const loadMore = await modal.findByRole("button", {
      name: "Load more transactions"
    });
    await expect(modal.getByText("No transactions found yet")).toBeVisible();
    await expect(modal.queryByText("REWE")).toBeNull();
    await userEvent.click(loadMore);
    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible());
    await expect(modal.queryByText("No transactions found yet")).toBeNull();
    await expect(modal.queryByRole("button", {
      name: "Load more transactions"
    })).toBeNull();
    await expect(modal.queryByText("Auchan")).toBeNull();
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: () => <Paged pages={longPages} />,
  play: async () => {
    const modal = within(document.body);
    await waitFor(() => expect(modal.getByText("Shop 0")).toBeVisible());
    await expect(modal.queryByText("Last shop")).toBeNull();
    modal.getByText("Shop 19").scrollIntoView();
    await waitFor(() => expect(modal.getByText("Last shop")).toBeInTheDocument());
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    rows: [rewe],
    selected: [],
    hasMore: false,
    onEndReached: fn()
  },
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render,
  play: async ({
    args
  }) => {
    const modal = within(document.body);
    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible());
    await expect(args.onEndReached).not.toHaveBeenCalled();
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    rows: [auchan],
    selected: []
  },
  render,
  play: async () => {
    const modal = within(document.body);
    await waitFor(() => expect(modal.getByText("No transactions to report")).toBeVisible());
    await expect(modal.queryByText("Auchan")).toBeNull();
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {},
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render,
  play: async () => {
    const modal = within(document.body);
    await waitFor(() => expect(modal.getByText("Edeka")).toBeVisible());
    await expect(modal.getByText("Decathlon")).toBeVisible();
    await expect(modal.getByText("REWE")).toBeVisible();
    await expect(modal.queryByText("Auchan")).toBeNull();
    await expect(modal.getAllByRole("checkbox")).toHaveLength(10);
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    victimAccountMembershipId: OTHER_MEMBER,
    selected: []
  },
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render,
  play: async () => {
    const modal = within(document.body);
    await waitFor(() => expect(modal.getByText("Auchan")).toBeVisible());
    await expect(modal.getByText("REWE")).toBeVisible();
    await expect(modal.queryByText("Edeka")).toBeNull();
    await expect(modal.queryByText("Decathlon")).toBeNull();
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {},
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render,
  play: async () => {
    const modal = within(document.body);
    await waitFor(() => expect(modal.getByText("€3,668.74")).toBeVisible());
    await expect(getRowCheckbox("Select REWE, €3,010.99, 04/11/2026")).toHaveAttribute("aria-checked", "true");
    await expect(getRowCheckbox("Select Edeka, €657.75, 04/11/2026")).toHaveAttribute("aria-checked", "true");
    await expect(getRowCheckbox("Select Lidl, €9,434.69, 03/11/2026")).toHaveAttribute("aria-checked", "false");
    await expect(modal.getByText("2")).toBeVisible();
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    onConfirm: fn()
  },
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render,
  play: async ({
    args,
    userEvent
  }) => {
    const modal = within(document.body);
    const lidlCheckbox = getRowCheckbox("Select Lidl, €9,434.69, 03/11/2026");
    await userEvent.click(lidlCheckbox);
    await expect(lidlCheckbox).toHaveAttribute("aria-checked", "true");
    await waitFor(() => expect(modal.getByText("€13,103.43")).toBeVisible());
    await expect(modal.getByText("3")).toBeVisible();
    await userEvent.click(getRowCheckbox("Select REWE, €3,010.99, 04/11/2026"));
    await waitFor(() => expect(modal.getByText("€10,092.44")).toBeVisible());
    await expect(modal.getByText("2")).toBeVisible();
    await expect(args.onConfirm).not.toHaveBeenCalled();
    await userEvent.click(modal.getByRole("button", {
      name: "Confirm selection"
    }));
    await expect(args.onConfirm).toHaveBeenCalledTimes(1);
    await expect(args.onConfirm).toHaveBeenCalledWith([edeka.transaction, lidl.transaction]);
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    onConfirm: fn(),
    rows: [rewe, edeka, lidl, auchan]
  },
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render,
  play: async ({
    args,
    userEvent
  }) => {
    const modal = within(document.body);
    const selectAll = modal.getByRole("checkbox", {
      name: "Select all transactions"
    });
    await userEvent.click(selectAll);
    await expect(selectAll).toHaveAttribute("aria-checked", "true");
    await waitFor(() => expect(modal.getByText("€13,103.43")).toBeVisible());
    await userEvent.click(modal.getByRole("button", {
      name: "Confirm selection"
    }));
    await expect(args.onConfirm).toHaveBeenLastCalledWith([rewe.transaction, edeka.transaction, lidl.transaction]);
    await userEvent.click(selectAll);
    await expect(selectAll).toHaveAttribute("aria-checked", "false");
    await waitFor(() => expect(modal.getByText("€0.00")).toBeVisible());
    await userEvent.click(modal.getByRole("button", {
      name: "Confirm selection"
    }));
    await expect(args.onConfirm).toHaveBeenLastCalledWith([]);
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    onConfirm: fn(),
    rows: [rewe, lidl],
    selected: [tesco.transaction, rewe.transaction]
  },
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render,
  play: async ({
    args,
    userEvent
  }) => {
    const modal = within(document.body);
    await waitFor(() => expect(modal.getByText("€11,576.21")).toBeVisible());
    await userEvent.click(getRowCheckbox("Select REWE, €3,010.99, 04/11/2026"));
    await userEvent.click(getRowCheckbox("Select Lidl, €9,434.69, 03/11/2026"));
    await userEvent.click(modal.getByRole("button", {
      name: "Confirm selection"
    }));
    await expect(args.onConfirm).toHaveBeenCalledWith([tesco.transaction, lidl.transaction]);
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    onConfirm: fn(),
    onClose: fn()
  },
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render,
  play: async ({
    args,
    userEvent
  }) => {
    const modal = within(document.body);
    await userEvent.click(getRowCheckbox("Select Lidl, €9,434.69, 03/11/2026"));
    await userEvent.click(modal.getByRole("button", {
      name: "Close"
    }));
    await expect(args.onClose).toHaveBeenCalledTimes(1);
    await userEvent.keyboard("{Escape}");
    await expect(args.onClose).toHaveBeenCalledTimes(2);
    await expect(args.onConfirm).not.toHaveBeenCalled();
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    onNext: fn()
  },
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: args => <InStep {...args} />,
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    const modal = within(document.body);
    await userEvent.click(canvas.getByRole("button", {
      name: "Select transactions"
    }));
    await userEvent.click(await modal.findByRole("checkbox", {
      name: /^Select Lidl/
    }));
    await userEvent.click(modal.getByRole("button", {
      name: "Close"
    }));
    await waitFor(() => expect(modal.queryByRole("checkbox", {
      name: /^Select Lidl/
    })).toBeNull());
    await expect(canvas.queryByText("Lidl")).toBeNull();
    await userEvent.click(canvas.getByRole("button", {
      name: "Select transactions"
    }));
    await expect(await modal.findByRole("checkbox", {
      name: /^Select Lidl/
    })).toHaveAttribute("aria-checked", "false");
    await userEvent.click(modal.getByRole("checkbox", {
      name: /^Select Lidl/
    }));
    await userEvent.click(modal.getByRole("checkbox", {
      name: /^Select REWE/
    }));
    await userEvent.click(modal.getByRole("button", {
      name: "Confirm selection"
    }));
    await waitFor(() => expect(modal.queryByRole("button", {
      name: "Confirm selection"
    })).toBeNull());
    await expect(await canvas.findByText("Lidl")).toBeVisible();
    await expect(canvas.queryByText("REWE")).toBeNull();
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await expect(args.onNext).toHaveBeenCalledWith({
      transactions: [edeka.transaction, lidl.transaction]
    });
  }
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: args => <Opener {...args} />
}`,...$.parameters?.docs?.source}}},xt=[`Default`,`Mobile`,`Loading`,`LoadingMore`,`PagesWithoutRows`,`SparsePagesAfterLongList`,`LastPage`,`NoTransactions`,`VictimFilter`,`OtherVictim`,`StartsFromSelection`,`ToggleRows`,`SelectAll`,`KeepsRowsNotListed`,`Close`,`InTransactionsStep`,`OpenFromButton`]}))();export{Z as Close,I as Default,Q as InTransactionsStep,X as KeepsRowsNotListed,U as LastPage,R as Loading,z as LoadingMore,L as Mobile,W as NoTransactions,$ as OpenFromButton,K as OtherVictim,V as PagesWithoutRows,Y as SelectAll,H as SparsePagesAfterLongList,q as StartsFromSelection,J as ToggleRows,G as VictimFilter,xt as __namedExportsOrder,rt as default};
//# sourceMappingURL=FraudReportTransactionPicker.stories-BMdxCvFj.js.map