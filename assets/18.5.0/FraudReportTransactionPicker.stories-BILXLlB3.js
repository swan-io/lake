import{c as e,i as t}from"./preload-helper-CCSz8wUY.js";import{a as n,o as r}from"./iframe-Cd7JetdL.js";import{Bt as i,Et as a,Ft as o,J as s,K as c,St as l,U as u,W as d,g as f,h as ee,ht as p,i as m,m as te,o as h,p as ne,q as re,r as g,s as ie,vt as ae,wt as _}from"./ScrollView-BjKndbL1.js";import{r as oe,t as v}from"./Pressable-33EhxQKV.js";import{r as se,t as ce}from"./LakeButton-B4ASPiJJ.js";import{n as le,t as ue}from"./Tag-CTZcuHVm.js";import{n as y,t as de}from"./function-DwdtLDHp.js";import{n as fe,t as pe}from"./Popover-LibqXyll.js";import{n as me,t as he}from"./LakeTextInput-DktcS57G.js";import{n as ge,t as _e}from"./Fill-DgWPHmY6.js";import{a as ve,o as ye,s as b}from"./i18n-DKyGpCkG.js";import{r as be,t as xe}from"./LakeCheckbox-CV0IIQAZ.js";import{n as Se,t as Ce}from"./ResponsiveContainer-C_rxEwm3.js";import{a as we,c as Te,i as Ee,l as De,o as Oe}from"./VirtualizedList-CVm6gzOu.js";import{n as ke,t as Ae}from"./PlainListView-uEJAh9g5.js";import{n as je,t as Me}from"./EmptyView-BmnKH3tr.js";import{n as Ne,r as Pe}from"./DatePicker-BfSfYfXA.js";import{n as Fe,t as Ie}from"./LakeModal-TxMNNnOg.js";import{n as Le,r as Re}from"./FraudReportLayout-DdlmppLk.js";import{a as ze,c as Be,i as Ve,l as He,n as Ue,o as We,r as Ge,s as Ke,t as qe}from"./TransactionsStep-D0yHlKCx.js";import{n as Je,t as Ye}from"./useDebounce-Cv_21nBL.js";import{n as Xe,t as Ze}from"./fakeApi-C19cUCc-.js";var Qe,$e,et,tt,nt,rt,it,at=t((()=>{d(),Be(),Qe=(e,t)=>He(e.filter(({transaction:e,cardAccountMembershipId:n})=>u(e.rail).with(`Card`,()=>n===t).with(`Transfer`,()=>!0).exhaustive()).map(({transaction:e})=>e)),$e=(e,{id:t})=>e.some(e=>e.id===t),et=(e,t)=>$e(e,t)?e.filter(({id:e})=>e!==t.id):[...e,t],tt=(e,t)=>{let n=t.filter(t=>$e(e,t)).length;return n===0?!1:n===t.length||`mixed`},nt=(e,t)=>tt(e,t)===!0?e.filter(e=>!$e(t,e)):[...e,...t.filter(t=>!$e(e,t))],rt=e=>({...e,withoutRows:0,restarted:!0}),it=(e,t,n,r=!1)=>{if(t===e.rowCount&&!(e.restarted&&r))return e;if(t===0)return{rowCount:t,listedCount:n,withoutRows:0,restarted:!1};let i=e.restarted||t<e.rowCount;return{rowCount:t,listedCount:n,withoutRows:(i?n>0:n>e.listedCount)?0:i?1:e.withoutRows+1,restarted:!1}}})),ot,st,ct,lt,ut,x,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt=t((()=>{ot=e(n()),st=`YYYY-MM-DD`,ct={CardOutDebit:!0,SepaCreditTransferOut:!0,SepaInstantCreditTransferOut:!0,InternationalCreditTransferOut:!0,InternalCreditTransferOut:!0},lt=Object.keys(ct),ut=(e=[],t)=>lt.filter(n=>n===t?!e.includes(t):e.includes(n)),x=e=>e==null||e.length===0,dt=(e,t)=>{let{search:n,fromDate:r,toDate:i,amount:a,types:o}={...e,...t},s=n?.trim();return{...x(s)?{}:{search:s},...x(r)?{}:{fromDate:r},...x(i)?{}:{toDate:i},...x(a)?{}:{amount:a},...x(o)?{}:{types:o}}},ft=(e,t)=>e.search===t.search&&e.fromDate===t.fromDate&&e.toDate===t.toDate&&e.amount===t.amount&&(e.types??[]).join()===(t.types??[]).join(),pt=e=>Object.keys(e).length>0,mt=/^\d+(\.\d{1,2})?$/,ht=e=>{let t=e.trim().replace(`,`,`.`);return t===``?{amount:void 0}:mt.test(t)?{amount:t}:{error:`InvalidAmount`}},gt=e=>ot.default.utc(e,st,!0).isValid(),_t=(e,t)=>gt(e)?t!=null&&e>t?`StartAfterEnd`:void 0:`InvalidDate`,vt=(e,t)=>gt(e)?t!=null&&e<t?`StartAfterEnd`:void 0:`InvalidDate`,yt=({fromDate:e,toDate:t})=>({...e==null?{}:{isAfterExecutionDate:(0,ot.default)(e).startOf(`day`).toISOString()},...t==null?{}:{isBeforeExecutionDate:(0,ot.default)(t).add(1,`day`).startOf(`day`).toISOString()}})})),xt,S,C,St,w,Ct,wt,Tt,Et,Dt,Ot,kt,At,jt,Mt,Nt=t((()=>{f(),re(),se(),be(),ie(),me(),fe(),oe(),m(),ae(),Ye(),xt=e(n()),S=e(r()),a(),d(),bt(),ve(),Pe(),Ke(),C=s(),St=500,w=i.create({chips:{gap:8},chip:{alignItems:`center`,borderColor:p.gray[200],borderRadius:l[8],borderStyle:`dashed`,borderWidth:1,flexDirection:`row`,height:28,overflow:`hidden`},chipWithValue:{borderStyle:`solid`},chipClear:{paddingLeft:_[8],paddingRight:_[4],paddingVertical:_[4]},chipButton:{alignItems:`center`,alignSelf:`stretch`,flexDirection:`row`,gap:2,paddingHorizontal:_[8],transitionDuration:`150ms`,transitionProperty:`background-color`},chipButtonWithValue:{paddingLeft:0},chipButtonHovered:{backgroundColor:p.gray[50]},chipButtonPressed:{backgroundColor:p.gray[100]},chipSeparator:{backgroundColor:p.gray[100],height:16,marginHorizontal:_[8],width:1},chipValue:{maxWidth:150},popover:{padding:_[20]},list:{minWidth:200,paddingVertical:_[12]},listItem:{alignItems:`center`,flexDirection:`row`,height:_[32],paddingHorizontal:_[20],transitionDuration:`150ms`,transitionProperty:`background-color`},listItemHovered:{backgroundColor:p.gray[50]},search:{flexBasis:200,flexGrow:1,flexShrink:0,marginLeft:`auto`,maxWidth:350},searchClear:{borderRadius:l[4],padding:_[8]}}),Ct=({ref:e,label:t,value:n,expanded:r,popoverId:i,onPress:a,onClear:s})=>{let l=n!=null,u=(0,S.useRef)(null);return(0,C.jsxs)(o,{ref:e,style:[w.chip,l&&w.chipWithValue],children:[l?(0,C.jsx)(v,{role:`button`,"aria-label":b(`fraudReport.picker.filters.clear`,{filter:t}),style:w.chipClear,onPress:()=>{u.current?.focus(),s()},children:(0,C.jsx)(c,{name:`dismiss-circle-regular`,size:16,color:p.gray[600]})}):null,(0,C.jsxs)(v,{ref:u,role:`button`,"aria-haspopup":`dialog`,"aria-expanded":r,"aria-controls":r?i:void 0,style:({hovered:e,pressed:t})=>[w.chipButton,l&&w.chipButtonWithValue,e&&w.chipButtonHovered,t&&w.chipButtonPressed],onPress:a,children:[l?null:(0,C.jsx)(c,{name:`add-circle-regular`,size:16,color:p.gray[600]}),(0,C.jsx)(h,{variant:`smallMedium`,color:p.gray[700],userSelect:`none`,children:t}),l?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(o,{style:w.chipSeparator}),(0,C.jsx)(h,{variant:`smallMedium`,color:p.current[600],numberOfLines:1,userSelect:`none`,style:w.chipValue,children:n})]}):null]})]})},wt=e=>xt.default.utc(e,st,!0).format(ye.dateFormat),Tt=e=>{let t=xt.default.utc(e,ye.dateFormat,!0);return t.isValid()?t.format(st):``},Et=({year:e,month:t,day:n})=>xt.default.utc().year(e).month(t).date(n).format(st),Dt=e=>u(e).with(`InvalidDate`,()=>b(`validation.invalidDate`)).with(`StartAfterEnd`,()=>b(`fraudReport.picker.filters.startAfterEnd`)).with(void 0,()=>void 0).exhaustive(),Ot=({label:e,value:t,visible:n,validate:r,onChange:i,onOpen:a,onClose:o})=>{let s=t==null?void 0:wt(t);return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Ct,{label:e,value:s,expanded:n,onPress:a,onClear:()=>i(void 0)}),(0,C.jsx)(Ne,{visible:n,format:ye.dateFormat,firstWeekDay:`monday`,label:e,cancelLabel:b(`common.cancel`),confirmLabel:b(`fraudReport.picker.filters.apply`),value:s,isSelectable:e=>r(Et(e))==null,validate:e=>e===``?void 0:Dt(r(Tt(e))),onChange:e=>i(Tt(e)),onDismiss:o},s??``)]})},kt=({label:e,value:t,visible:n,onChange:r,onOpen:i,onClose:a})=>{let s=(0,S.useRef)(null),c=(0,S.useId)(),[l,u]=(0,S.useState)(t??``),[d,f]=(0,S.useState)(!1),ee=()=>{u(t??``),f(!1),i()},p=()=>{let e=ht(l);if(`error`in e)return f(!0);r(e.amount),a()};return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Ct,{ref:s,label:e,value:t,expanded:n,popoverId:c,onPress:ee,onClear:()=>r(void 0)}),(0,C.jsx)(pe,{id:c,label:e,placement:`left`,referenceRef:s,visible:n,onDismiss:a,children:(0,C.jsxs)(o,{style:w.popover,children:[(0,C.jsx)(he,{"aria-label":e,placeholder:e,inputMode:`decimal`,value:l,error:d?b(`fraudReport.picker.filters.invalidAmount`):void 0,onChangeText:e=>{u(e),f(!1)},onSubmitEditing:p}),(0,C.jsx)(g,{height:8}),(0,C.jsx)(ce,{color:`current`,size:`small`,onPress:p,children:b(`fraudReport.picker.filters.apply`)})]})})]})},At=({label:e,value:t,visible:n,onChange:r,onOpen:i,onClose:a})=>{let s=(0,S.useRef)(null),c=(0,S.useId)(),l=t??[];return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Ct,{ref:s,label:e,value:l.length===0?void 0:l.map(We).join(`, `),expanded:n,popoverId:c,onPress:i,onClear:()=>r(void 0)}),(0,C.jsx)(pe,{id:c,label:e,placement:`left`,referenceRef:s,visible:n,onDismiss:a,children:(0,C.jsx)(o,{role:`group`,"aria-label":e,style:w.list,children:lt.map(e=>{let t=l.includes(e);return(0,C.jsxs)(v,{role:`checkbox`,"aria-checked":t,style:({hovered:e})=>[w.listItem,e&&w.listItemHovered],onPress:()=>r(ut(l,e)),children:[(0,C.jsx)(xe,{value:t}),(0,C.jsx)(g,{width:12}),(0,C.jsx)(h,{variant:`smallRegular`,color:p.gray[900],userSelect:`none`,children:We(e)})]},e)})})})]})},jt=({initialValue:e,large:t,onChange:n})=>{let[r,i]=(0,S.useState)(e),a=(0,S.useRef)(void 0),s=(0,S.useRef)(n);(0,S.useEffect)(()=>{s.current=n});let l=Je((0,S.useCallback)(e=>s.current(e),[]),St);(0,S.useEffect)(()=>()=>a.current?.(),[]);let u=e=>{i(e),a.current=l(e)},d=()=>{a.current?.(),i(``),n(``)};return(0,C.jsx)(o,{style:t?w.search:void 0,children:(0,C.jsx)(he,{"aria-label":b(`fraudReport.picker.search`),placeholder:b(`fraudReport.picker.search`),icon:`search-filled`,inputMode:`search`,hideErrors:!0,value:r,onChangeText:u,renderEnd:()=>r===``?null:(0,C.jsx)(v,{role:`button`,"aria-label":b(`fraudReport.picker.clearSearch`),style:w.searchClear,onPress:d,children:(0,C.jsx)(c,{name:`dismiss-filled`,size:12,color:p.gray[600]})})})})},Mt=({filters:e,large:t,onChange:n})=>{let[r,i]=(0,S.useState)(),a=()=>i(void 0),o=(0,C.jsxs)(ee,{direction:`row`,wrap:`wrap`,alignItems:`center`,shrink:1,style:w.chips,children:[(0,C.jsx)(Ot,{label:b(`fraudReport.picker.filters.startDate`),value:e.fromDate,visible:r===`fromDate`,validate:t=>_t(t,e.toDate),onChange:e=>n({fromDate:e}),onOpen:()=>i(`fromDate`),onClose:a}),(0,C.jsx)(Ot,{label:b(`fraudReport.picker.filters.endDate`),value:e.toDate,visible:r===`toDate`,validate:t=>vt(t,e.fromDate),onChange:e=>n({toDate:e}),onOpen:()=>i(`toDate`),onClose:a}),(0,C.jsx)(kt,{label:b(`fraudReport.transactions.amount`),value:e.amount,visible:r===`amount`,onChange:e=>n({amount:e}),onOpen:()=>i(`amount`),onClose:a}),(0,C.jsx)(At,{label:b(`fraudReport.transactions.paymentMethod`),value:e.types,visible:r===`types`,onChange:e=>n({types:e}),onOpen:()=>i(`types`),onClose:a})]}),s=(0,C.jsx)(jt,{initialValue:e.search??``,large:t,onChange:e=>n({search:e})});return t?(0,C.jsxs)(ee,{direction:`row`,alignItems:`center`,children:[o,(0,C.jsx)(g,{width:16}),s]}):(0,C.jsxs)(C.Fragment,{children:[s,(0,C.jsx)(g,{height:12}),o]})},Mt.__docgenInfo={description:``,methods:[],displayName:`TransactionPickerFilters`,props:{filters:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{
  // Trimmed. The API looks for it in the ID, the counterparty, the label and the reference.
  search?: string;
  // Execution dates, \`YYYY-MM-DD\`, both included.
  fromDate?: string;
  toDate?: string;
  // An exact amount, with a dot as the decimal separator.
  amount?: string;
  types?: FraudReportTransactionType[];
}`,signature:{properties:[{key:`search`,value:{name:`string`,required:!1}},{key:`fromDate`,value:{name:`string`,required:!1}},{key:`toDate`,value:{name:`string`,required:!1}},{key:`amount`,value:{name:`string`,required:!1}},{key:`types`,value:{name:`Array`,elements:[{name:`union`,raw:`| "CardOutDebit"
| "SepaCreditTransferOut"
| "SepaInstantCreditTransferOut"
| "InternationalCreditTransferOut"
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}]}],raw:`FraudReportTransactionType[]`,required:!1}}]}},description:``},large:{required:!0,tsType:{name:`boolean`},description:``},onChange:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(patch: FraudReportPickerFilters) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  // Trimmed. The API looks for it in the ID, the counterparty, the label and the reference.
  search?: string;
  // Execution dates, \`YYYY-MM-DD\`, both included.
  fromDate?: string;
  toDate?: string;
  // An exact amount, with a dot as the decimal separator.
  amount?: string;
  types?: FraudReportTransactionType[];
}`,signature:{properties:[{key:`search`,value:{name:`string`,required:!1}},{key:`fromDate`,value:{name:`string`,required:!1}},{key:`toDate`,value:{name:`string`,required:!1}},{key:`amount`,value:{name:`string`,required:!1}},{key:`types`,value:{name:`Array`,elements:[{name:`union`,raw:`| "CardOutDebit"
| "SepaCreditTransferOut"
| "SepaInstantCreditTransferOut"
| "InternationalCreditTransferOut"
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}]}],raw:`FraudReportTransactionType[]`,required:!1}}]}},name:`patch`}],return:{name:`void`}}},description:``}}}})),T,E,Pt,Ft,It,Lt,Rt,zt,Bt,Vt,Ht,Ut,Wt,Gt,Kt,qt=t((()=>{f(),De(),je(),ge(),se(),be(),ie(),ke(),oe(),Se(),m(),le(),ae(),T=e(r()),a(),at(),bt(),ve(),Fe(),Nt(),Ke(),E=s(),Pt=e(r()),Ft=5,It=48,Lt=420,Rt=800,zt=i.create({checkbox:{padding:4},confirm:{alignSelf:`stretch`},loadMore:{alignSelf:`center`}}),Bt=({value:e,label:t,onPress:n})=>(0,E.jsx)(Ee,{children:(0,E.jsx)(v,{role:`checkbox`,"aria-checked":e,"aria-label":t,style:zt.checkbox,onPress:n,children:(0,E.jsx)(xe,{value:e})})}),Vt={id:`checkbox`,width:40,title:b(`fraudReport.picker.selectAll`),renderTitle:({title:e,extraInfo:{selectAllValue:t,onToggleAll:n}})=>(0,E.jsx)(Bt,{value:t,label:e,onPress:n}),renderCell:({item:e,extraInfo:{selection:t,onToggle:n}})=>(0,E.jsx)(Bt,{value:t.some(({id:t})=>t===e.id),label:b(`fraudReport.picker.selectTransaction`,{counterparty:e.counterparty,amount:Ve(e),date:ze(e)}),onPress:()=>n(e)})},Ht=[Vt,{id:`date`,width:112,title:b(`fraudReport.transactions.date`),renderTitle:({title:e})=>(0,E.jsx)(Oe,{text:e}),renderCell:({item:e})=>(0,E.jsx)(Te,{text:ze(e)})},{id:`counterparty`,width:`grow`,title:b(`fraudReport.transactions.paidTo`),renderTitle:({title:e})=>(0,E.jsx)(Oe,{text:e}),renderCell:({item:e})=>(0,E.jsx)(Te,{text:e.counterparty})},{id:`amount`,width:112,title:b(`fraudReport.transactions.amount`),renderTitle:({title:e})=>(0,E.jsx)(Oe,{text:e}),renderCell:({item:e})=>(0,E.jsx)(Te,{text:Ve(e)})},{id:`paymentMethod`,width:228,title:b(`fraudReport.transactions.paymentMethod`),renderTitle:({title:e})=>(0,E.jsx)(Oe,{text:e}),renderCell:({item:e})=>(0,E.jsx)(Ee,{children:(0,E.jsx)(ue,{color:`gray`,children:We(e.type)})})},{id:`transactionId`,width:128,title:b(`fraudReport.transactions.transactionId`),renderTitle:({title:e})=>(0,E.jsx)(Oe,{text:e}),renderCell:({item:e})=>(0,E.jsx)(we,{text:e.id,copyWording:b(`copyButton.copyTooltip`),copiedWording:b(`copyButton.copiedTooltip`)})}],Ut=[Vt,{id:`summary`,width:`grow`,title:``,renderTitle:()=>null,renderCell:({item:e})=>(0,E.jsxs)(Ee,{direction:`column`,children:[(0,E.jsx)(h,{numberOfLines:1,color:p.gray[700],children:e.counterparty}),(0,E.jsx)(h,{variant:`medium`,color:p.gray[900],children:Ve(e)})]})},{id:`date`,width:124,title:``,renderTitle:()=>null,renderCell:({item:e})=>(0,E.jsx)(Te,{align:`right`,color:p.gray[700],text:ze(e)})}],Wt=({rows:e,victimAccountMembershipId:t,selection:n,loading:r=!1,hasMore:i=!1,large:a,filters:s,onFiltersPatch:c,onEndReached:l,onSelectionChange:u,onConfirm:d})=>{let f=(0,T.useMemo)(()=>Qe(e,t),[e,t]),[m,te]=(0,T.useState)({rowCount:e.length,listedCount:f.length,withoutRows:0,restarted:!1}),[ne,re]=(0,T.useState)(s),ie=s===ne?m:rt(m),[ae,_]=(0,T.useState)(!1),[oe,v]=(0,T.useState)(r),se=oe&&!r,le=it(ie,e.length,f.length,se),ue=le!==ie&&ae?{...le,withoutRows:0}:le;r!==oe&&v(r),ue!==m&&(te(ue),re(s),_(!1));let y=i&&!r&&ue.withoutRows>=3,de=ae&&i,fe=a?56:72,pe=r||de||i&&f.length===0&&!y,me=(a&&f.length>0?It:0)+(f.length+(pe?Ft:0))*fe,he=(0,T.useCallback)(()=>l?.(),[l,e.length]);return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(h,{color:p.gray[700],children:b(`fraudReport.picker.description`)}),(0,E.jsx)(g,{height:24}),c==null?null:(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(Mt,{filters:s,large:a,onChange:c}),(0,E.jsx)(g,{height:24})]}),f.length===0&&!pe?(0,E.jsx)(Me,{icon:`lake-inbox-empty`,borderedIcon:!0,title:b(y?`fraudReport.picker.noneYetTitle`:pt(s)?`fraudReport.picker.noMatchTitle`:`fraudReport.picker.emptyTitle`)}):(0,E.jsx)(o,{style:{height:Math.min(Lt,me)},children:(0,E.jsx)(Ae,{data:f,keyExtractor:({id:e})=>e,extraInfo:{selection:n,selectAllValue:tt(n,f),onToggle:e=>u(et(n,e)),onToggleAll:()=>u(nt(n,f))},columns:Ht,smallColumns:Ut,breakpoint:a?0:1/0,headerHeight:It,rowHeight:fe,groupHeaderHeight:0,loading:{isLoading:pe,count:Ft},onEndReached:i&&!r&&!y?he:void 0})}),y&&!de?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(g,{height:16}),(0,E.jsx)(ce,{mode:`secondary`,size:`small`,style:zt.loadMore,onPress:()=>{_(!0),l?.()},children:b(`fraudReport.picker.loadMore`)})]}):null,(0,E.jsx)(g,{height:24}),(0,E.jsxs)(ee,{direction:a?`row`:`column`,alignItems:a?`center`:`stretch`,children:[(0,E.jsx)(Ge,{transactions:n}),(0,E.jsx)(_e,{minWidth:24}),a?null:(0,E.jsx)(g,{height:24}),(0,E.jsx)(ce,{color:`current`,size:a?`small`:`large`,style:a?void 0:zt.confirm,onPress:d,children:b(`fraudReport.picker.confirm`)})]})]})},Gt={},Kt=({visible:e,selected:t,onConfirm:n,onClose:r,onFiltersChange:i,...a})=>{let[o,s]=(0,T.useState)(t),[c,l]=(0,T.useState)(e),[u,d]=(0,T.useState)(Gt),[f,ee]=(0,T.useState)(0);e!==c&&(l(e),e&&(s(t),d(Gt),ee(f+1)));let p=(0,T.useRef)(e);(0,T.useEffect)(()=>{p.current=e},[e]);let m=e=>{ft(u,e)||(d(e),i?.(e))},te=e=>{m(Gt),e()};return(0,E.jsx)(Ie,{visible:e,title:b(`fraudReport.picker.title`),maxWidth:915,onPressClose:()=>te(r),children:(0,E.jsx)(Ce,{breakpoint:Rt,children:({large:e})=>(0,Pt.createElement)(Wt,{...a,key:f,large:e,filters:u,onFiltersPatch:i==null?void 0:e=>{p.current&&m(dt(u,e))},selection:o,onSelectionChange:s,onConfirm:()=>te(()=>n(o))})})})},Kt.__docgenInfo={description:``,methods:[],displayName:`TransactionPicker`,props:{visible:{required:!0,tsType:{name:`boolean`},description:``},selected:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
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
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}],required:!0}},{key:`executionDate`,value:{name:`string`,required:!0}},{key:`counterparty`,value:{name:`string`,required:!0}},{key:`amount`,value:{name:`signature`,type:`object`,raw:`{ value: string; currency: string }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`currency`,value:{name:`string`,required:!0}}]},required:!0}}]},required:!0}},{key:`cardAccountMembershipId`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0}}]}}],raw:`FraudReportPickerRow[]`},description:``},victimAccountMembershipId:{required:!0,tsType:{name:`union`,raw:`string | undefined`,elements:[{name:`string`},{name:`undefined`}]},description:``},loading:{required:!1,tsType:{name:`boolean`},description:``},hasMore:{required:!1,tsType:{name:`boolean`},description:``},onEndReached:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onFiltersChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(filters: FraudReportPickerFilters) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  // Trimmed. The API looks for it in the ID, the counterparty, the label and the reference.
  search?: string;
  // Execution dates, \`YYYY-MM-DD\`, both included.
  fromDate?: string;
  toDate?: string;
  // An exact amount, with a dot as the decimal separator.
  amount?: string;
  types?: FraudReportTransactionType[];
}`,signature:{properties:[{key:`search`,value:{name:`string`,required:!1}},{key:`fromDate`,value:{name:`string`,required:!1}},{key:`toDate`,value:{name:`string`,required:!1}},{key:`amount`,value:{name:`string`,required:!1}},{key:`types`,value:{name:`Array`,elements:[{name:`union`,raw:`| "CardOutDebit"
| "SepaCreditTransferOut"
| "SepaInstantCreditTransferOut"
| "InternationalCreditTransferOut"
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}]}],raw:`FraudReportTransactionType[]`,required:!1}}]}},name:`filters`}],return:{name:`void`}}},description:``}}}})),D,O,k,A,j,M,Jt,Yt,Xt,Zt,N,P,F,I,Qt,$t,en,tn,nn,rn,an,on,sn,L,R,z,B,V,H,U,cn,ln,W,un,dn,G,K,q,J,Y,fn,pn,mn,hn,gn,_n,vn,yn,X,Z,bn,Q,xn,Sn,Cn,wn,Tn,En,Dn,On,kn,An,$,jn,Mn,Nn;t((()=>{se(),te(),de(),D=e(r()),a(),Re(),qt(),Ue(),Xe(),bt(),O=s(),{expect:k,fn:A,waitFor:j,within:M}=__STORYBOOK_MODULE_TEST__,Jt={title:`Fraud report/FraudReportTransactionPicker`,component:Kt},Yt=i.create({button:{alignSelf:`flex-start`}}),Xt=`member-victim`,Zt=`member-other`,N=(e,t,n,r,i,a=null)=>({transaction:Ze(e,t,{counterparty:n,executionDate:i,amount:{value:r,currency:`EUR`}}),cardAccountMembershipId:a}),P=N(`abe8df9b-1877-46ac-8535-ed01d88be739`,`SepaCreditTransferOut`,`REWE`,`3010.99`,`2026-11-04T12:00:00.000Z`),F=N(`1de6ae7d-d05e-4dc0-8ed8-7c98c9849d69`,`CardOutDebit`,`Edeka`,`657.75`,`2026-11-04T12:00:00.000Z`,Xt),I=N(`79a640cb-6223-423c-8321-4192f73f668b`,`SepaInstantCreditTransferOut`,`Lidl`,`9434.69`,`2026-11-03T12:00:00.000Z`),Qt=N(`43c985f1-3b87-4a0f-bc88-95f407044fd6`,`InternationalCreditTransferOut`,`IKEA`,`8506.00`,`2026-11-02T12:00:00.000Z`),$t=N(`9f5ff0b7-f174-4d68-83ed-bb74dd5ba703`,`InternalCreditTransferOut`,`Carrefour`,`7618.04`,`2026-10-28T12:00:00.000Z`),en=N(`5f54ad6c-5bc1-4695-9618-7853831d3fa1`,`CardOutDebit`,`Auchan`,`3807.38`,`2026-10-21T12:00:00.000Z`,Zt),tn=N(`10a61629-b471-4a7f-881d-a305ca0b533f`,`CardOutDebit`,`Decathlon`,`1121.39`,`2026-10-12T12:00:00.000Z`,Xt),nn=N(`1fd2498c-c04d-4b19-a3f8-a538d5e71145`,`SepaCreditTransferOut`,`Primark`,`2490.86`,`2026-06-27T12:00:00.000Z`),rn=N(`ba94bd51-26f1-41c7-8ed4-1d893407a807`,`SepaCreditTransferOut`,`ASOS`,`2713.16`,`2026-07-26T12:00:00.000Z`),an=N(`65d05cda-ab77-41cb-9286-a9f8b090672b`,`SepaCreditTransferOut`,`Tesco`,`8565.22`,`2026-07-26T12:00:00.000Z`),on=[P,F,I,Qt,$t,en,tn,nn,rn,an],sn=[P.transaction,F.transaction],L=({rows:e=on,selected:t=sn,victimAccountMembershipId:n=Xt,visible:r=!0,onConfirm:i=y,onClose:a=y,...o})=>(0,O.jsx)(ne,{variant:`live`,children:(0,O.jsx)(Kt,{...o,visible:r,rows:e,selected:t,victimAccountMembershipId:n,onConfirm:i,onClose:a})}),R=e=>M(document.body).getByRole(`checkbox`,{name:e}),z={args:{onConfirm:A(),onClose:A()},render:L,play:async()=>{let e=M(document.body);await j(()=>k(e.getByText(`Select transactions`)).toBeVisible()),await k(e.getByText(`Select up to 100 transactions for this report.`)).toBeVisible(),await k(e.getByRole(`checkbox`,{name:`Select all transactions`})).toHaveAttribute(`aria-checked`,`mixed`)}},B={args:{onConfirm:A(),onClose:A()},globals:{viewport:{value:`mobile1`,isRotated:!1}},render:L,play:async({args:e,userEvent:t})=>{let n=M(document.body);await j(()=>k(n.getByText(`REWE`)).toBeVisible()),await k(n.queryByRole(`checkbox`,{name:`Select all transactions`})).toBeNull(),await t.click(R(`Select Lidl, €9,434.69, 03/11/2026`)),await t.click(n.getByRole(`button`,{name:`Confirm selection`})),await k(e.onConfirm).toHaveBeenCalledWith([...sn,I.transaction])}},V={args:{rows:[],selected:[],loading:!0},render:L},H={args:{rows:[P,F,I],loading:!0,hasMore:!0},parameters:{a11y:{test:`off`}},render:L},U=e=>N(e,`CardOutDebit`,`Auchan`,`12.00`,`2026-10-21T12:00:00.000Z`,Zt),cn=[[U(`page-1`)],[U(`page-2`)],[U(`page-3`)],[U(`page-4`)],[P]],ln=({pages:e})=>{let[t,n]=(0,D.useState)(1),r=(0,D.useCallback)(()=>n(t=>Math.min(t+1,e.length)),[e]);return L({rows:e.slice(0,t).flat(),selected:[],hasMore:t<e.length,onEndReached:r})},W={parameters:{a11y:{test:`off`}},render:()=>(0,O.jsx)(ln,{pages:cn}),play:async({userEvent:e})=>{let t=M(document.body),n=await t.findByRole(`button`,{name:`Load more transactions`});await k(t.getByText(`No transactions found yet`)).toBeVisible(),await k(t.queryByText(`REWE`)).toBeNull(),await e.click(n),await j(()=>k(t.getByText(`REWE`)).toBeVisible()),await k(t.queryByText(`No transactions found yet`)).toBeNull(),await k(t.queryByRole(`button`,{name:`Load more transactions`})).toBeNull(),await k(t.queryByText(`Auchan`)).toBeNull()}},un=(e,t)=>N(e,`SepaCreditTransferOut`,t,`10.00`,`2026-09-01T12:00:00.000Z`),dn=[Array.from({length:20},(e,t)=>un(`long-${t}`,`Shop ${t}`)),[U(`long-page-2`)],[U(`long-page-3`)],[un(`long-last`,`Last shop`)]],G={parameters:{a11y:{test:`off`}},render:()=>(0,O.jsx)(ln,{pages:dn}),play:async()=>{let e=M(document.body);await j(()=>k(e.getByText(`Shop 0`)).toBeVisible()),await k(e.queryByText(`Last shop`)).toBeNull(),e.getByText(`Shop 19`).scrollIntoView(),await j(()=>k(e.getByText(`Last shop`)).toBeInTheDocument())}},K={args:{rows:[P],selected:[],hasMore:!1,onEndReached:A()},parameters:{a11y:{test:`off`}},render:L,play:async({args:e})=>{let t=M(document.body);await j(()=>k(t.getByText(`REWE`)).toBeVisible()),await k(e.onEndReached).not.toHaveBeenCalled()}},q={args:{rows:[en],selected:[]},render:L,play:async()=>{let e=M(document.body);await j(()=>k(e.getByText(`No transactions to report`)).toBeVisible()),await k(e.queryByText(`Auchan`)).toBeNull()}},J={args:{},parameters:{a11y:{test:`off`}},render:L,play:async()=>{let e=M(document.body);await j(()=>k(e.getByText(`Edeka`)).toBeVisible()),await k(e.getByText(`Decathlon`)).toBeVisible(),await k(e.getByText(`REWE`)).toBeVisible(),await k(e.queryByText(`Auchan`)).toBeNull(),await k(e.getAllByRole(`checkbox`)).toHaveLength(10)}},Y={args:{victimAccountMembershipId:Zt,selected:[]},parameters:{a11y:{test:`off`}},render:L,play:async()=>{let e=M(document.body);await j(()=>k(e.getByText(`Auchan`)).toBeVisible()),await k(e.getByText(`REWE`)).toBeVisible(),await k(e.queryByText(`Edeka`)).toBeNull(),await k(e.queryByText(`Decathlon`)).toBeNull()}},fn={args:{},parameters:{a11y:{test:`off`}},render:L,play:async()=>{let e=M(document.body);await j(()=>k(e.getByText(`€3,668.74`)).toBeVisible()),await k(R(`Select REWE, €3,010.99, 04/11/2026`)).toHaveAttribute(`aria-checked`,`true`),await k(R(`Select Edeka, €657.75, 04/11/2026`)).toHaveAttribute(`aria-checked`,`true`),await k(R(`Select Lidl, €9,434.69, 03/11/2026`)).toHaveAttribute(`aria-checked`,`false`),await k(e.getByText(`2`)).toBeVisible()}},pn={args:{onConfirm:A()},parameters:{a11y:{test:`off`}},render:L,play:async({args:e,userEvent:t})=>{let n=M(document.body),r=R(`Select Lidl, €9,434.69, 03/11/2026`);await t.click(r),await k(r).toHaveAttribute(`aria-checked`,`true`),await j(()=>k(n.getByText(`€13,103.43`)).toBeVisible()),await k(n.getByText(`3`)).toBeVisible(),await t.click(R(`Select REWE, €3,010.99, 04/11/2026`)),await j(()=>k(n.getByText(`€10,092.44`)).toBeVisible()),await k(n.getByText(`2`)).toBeVisible(),await k(e.onConfirm).not.toHaveBeenCalled(),await t.click(n.getByRole(`button`,{name:`Confirm selection`})),await k(e.onConfirm).toHaveBeenCalledTimes(1),await k(e.onConfirm).toHaveBeenCalledWith([F.transaction,I.transaction])}},mn={args:{onConfirm:A(),rows:[P,F,I,en]},parameters:{a11y:{test:`off`}},render:L,play:async({args:e,userEvent:t})=>{let n=M(document.body),r=n.getByRole(`checkbox`,{name:`Select all transactions`});await t.click(r),await k(r).toHaveAttribute(`aria-checked`,`true`),await j(()=>k(n.getByText(`€13,103.43`)).toBeVisible()),await t.click(n.getByRole(`button`,{name:`Confirm selection`})),await k(e.onConfirm).toHaveBeenLastCalledWith([P.transaction,F.transaction,I.transaction]),await t.click(r),await k(r).toHaveAttribute(`aria-checked`,`false`),await j(()=>k(n.getByText(`€0.00`)).toBeVisible()),await t.click(n.getByRole(`button`,{name:`Confirm selection`})),await k(e.onConfirm).toHaveBeenLastCalledWith([])}},hn={args:{onConfirm:A(),rows:[P,I],selected:[an.transaction,P.transaction]},parameters:{a11y:{test:`off`}},render:L,play:async({args:e,userEvent:t})=>{let n=M(document.body);await j(()=>k(n.getByText(`€11,576.21`)).toBeVisible()),await t.click(R(`Select REWE, €3,010.99, 04/11/2026`)),await t.click(R(`Select Lidl, €9,434.69, 03/11/2026`)),await t.click(n.getByRole(`button`,{name:`Confirm selection`})),await k(e.onConfirm).toHaveBeenCalledWith([an.transaction,I.transaction])}},gn={args:{onConfirm:A(),onClose:A()},parameters:{a11y:{test:`off`}},render:L,play:async({args:e,userEvent:t})=>{let n=M(document.body);await t.click(R(`Select Lidl, €9,434.69, 03/11/2026`)),await t.click(n.getByRole(`button`,{name:`Close`})),await k(e.onClose).toHaveBeenCalledTimes(1),await t.keyboard(`{Escape}`),await k(e.onClose).toHaveBeenCalledTimes(2),await k(e.onConfirm).not.toHaveBeenCalled()}},_n=({onNext:e})=>(0,O.jsx)(ne,{variant:`live`,children:(0,O.jsx)(Le,{activeStep:`Transactions`,detailsSteps:[],children:(0,O.jsx)(qe,{values:{transactions:sn},onNext:e,onPrevious:y,renderPicker:e=>(0,O.jsx)(Kt,{...e,rows:on,victimAccountMembershipId:Xt})})})}),vn={args:{onNext:A()},parameters:{a11y:{test:`off`}},render:e=>(0,O.jsx)(_n,{...e}),play:async({args:e,canvas:t,userEvent:n})=>{let r=M(document.body);await n.click(t.getByRole(`button`,{name:`Select transactions`})),await n.click(await r.findByRole(`checkbox`,{name:/^Select Lidl/})),await n.click(r.getByRole(`button`,{name:`Close`})),await j(()=>k(r.queryByRole(`checkbox`,{name:/^Select Lidl/})).toBeNull()),await k(t.queryByText(`Lidl`)).toBeNull(),await n.click(t.getByRole(`button`,{name:`Select transactions`})),await k(await r.findByRole(`checkbox`,{name:/^Select Lidl/})).toHaveAttribute(`aria-checked`,`false`),await n.click(r.getByRole(`checkbox`,{name:/^Select Lidl/})),await n.click(r.getByRole(`checkbox`,{name:/^Select REWE/})),await n.click(r.getByRole(`button`,{name:`Confirm selection`})),await j(()=>k(r.queryByRole(`button`,{name:`Confirm selection`})).toBeNull()),await k(await t.findByText(`Lidl`)).toBeVisible(),await k(t.queryByText(`REWE`)).toBeNull(),await n.click(t.getByRole(`button`,{name:`Continue`})),await k(e.onNext).toHaveBeenCalledWith({transactions:[F.transaction,I.transaction]})}},yn=({transaction:e},{search:t,amount:n,types:r,...i})=>{let{isAfterExecutionDate:a,isBeforeExecutionDate:o}=yt(i),s=t?.toLowerCase();return(s==null||e.counterparty.toLowerCase().includes(s)||e.id.includes(s))&&(n==null||Number(e.amount.value)===Number(n))&&(r==null||r.includes(e.type))&&(a==null||e.executionDate>=a)&&(o==null||e.executionDate<o)},X=({rows:e=on,onFiltersChange:t,...n})=>{let[r,i]=(0,D.useState)({});return L({...n,rows:e.filter(e=>yn(e,r)),onFiltersChange:e=>{i(e),t?.(e)}})},Z={onConfirm:A(),onClose:A(),onFiltersChange:A()},bn={args:Z,render:e=>(0,O.jsx)(X,{...e}),play:async()=>{let e=M(document.body);await j(()=>k(e.getByRole(`button`,{name:`Start date`})).toBeVisible()),await k(e.getByRole(`button`,{name:`End date`})).toBeVisible(),await k(e.getByRole(`button`,{name:`Amount`})).toBeVisible(),await k(e.getByRole(`button`,{name:`Payment method`})).toBeVisible(),await k(e.getByRole(`searchbox`,{name:`Search`})).toBeVisible()}},Q={args:Z,globals:{viewport:{value:`mobile1`,isRotated:!1}},render:e=>(0,O.jsx)(X,{...e}),play:async()=>{let e=M(document.body);await j(()=>k(e.getByRole(`button`,{name:`Start date`})).toBeVisible()),await k(e.getByRole(`searchbox`,{name:`Search`})).toBeVisible()}},xn={args:Z,render:e=>(0,O.jsx)(X,{...e}),play:async({args:e,userEvent:t})=>{let n=M(document.body);await j(()=>k(n.getByText(`REWE`)).toBeVisible()),await t.click(n.getByRole(`button`,{name:`Payment method`})),await t.click(await n.findByRole(`checkbox`,{name:`Internal transfer`})),await k(e.onFiltersChange).toHaveBeenLastCalledWith({types:[`InternalCreditTransferOut`]}),await t.click(n.getByRole(`checkbox`,{name:`Card`})),await k(e.onFiltersChange).toHaveBeenLastCalledWith({types:[`CardOutDebit`,`InternalCreditTransferOut`]}),await k(e.onFiltersChange).toHaveBeenCalledTimes(2),await j(()=>k(n.queryByText(`REWE`)).toBeNull()),await k(n.getByText(`Edeka`)).toBeVisible(),await k(n.getByText(`Carrefour`)).toBeVisible(),await k(n.getByText(`Card, Internal transfer`)).toBeVisible(),await t.click(n.getByRole(`checkbox`,{name:`Card`})),await k(e.onFiltersChange).toHaveBeenLastCalledWith({types:[`InternalCreditTransferOut`]})}},Sn={args:Z,parameters:{a11y:{test:`off`}},render:e=>(0,O.jsx)(X,{...e}),play:async({args:e,userEvent:t})=>{let n=M(document.body);await j(()=>k(n.getByText(`REWE`)).toBeVisible()),await t.click(n.getByRole(`button`,{name:`Amount`}));let r=await n.findByRole(`textbox`,{name:`Amount`});await t.type(r,`abc`),await t.click(n.getByRole(`button`,{name:`Apply`})),await k(n.getByText(`Enter a valid amount.`)).toBeVisible(),await k(e.onFiltersChange).not.toHaveBeenCalled(),await t.clear(r),await t.type(r,`657,75`),await t.click(n.getByRole(`button`,{name:`Apply`})),await k(e.onFiltersChange).toHaveBeenCalledWith({amount:`657.75`}),await k(e.onFiltersChange).toHaveBeenCalledTimes(1),await j(()=>k(n.queryByText(`REWE`)).toBeNull()),await k(n.getByText(`Edeka`)).toBeVisible()}},Cn={args:Z,parameters:{a11y:{test:`off`}},render:e=>(0,O.jsx)(X,{...e}),play:async({args:e,userEvent:t})=>{let n=M(document.body);await j(()=>k(n.getByText(`REWE`)).toBeVisible()),await t.click(n.getByRole(`button`,{name:`Start date`})),await t.type(await n.findByRole(`textbox`,{name:`Start date`}),`03112026`),await t.click(n.getByRole(`button`,{name:`Apply`})),await k(e.onFiltersChange).toHaveBeenLastCalledWith({fromDate:`2026-11-03`}),await j(()=>k(n.queryByText(`IKEA`)).toBeNull()),await k(n.getByText(`Lidl`)).toBeVisible(),await t.click(n.getByRole(`button`,{name:`End date`}));let r=await n.findByRole(`textbox`,{name:`End date`});await t.type(r,`02112026`),await t.click(n.getByRole(`button`,{name:`Apply`})),await k(n.getByText(`The start date must be on or before the end date.`)).toBeVisible(),await k(e.onFiltersChange).toHaveBeenCalledTimes(1),await t.clear(r),await t.type(r,`03112026`),await t.click(n.getByRole(`button`,{name:`Apply`})),await k(e.onFiltersChange).toHaveBeenLastCalledWith({fromDate:`2026-11-03`,toDate:`2026-11-03`}),await j(()=>k(n.queryByText(`REWE`)).toBeNull()),await k(n.getByText(`Lidl`)).toBeVisible(),await t.click(n.getByRole(`button`,{name:`Clear the filter: End date`})),await k(e.onFiltersChange).toHaveBeenLastCalledWith({fromDate:`2026-11-03`}),await t.click(n.getByRole(`button`,{name:`End date`})),await k(await n.findByRole(`textbox`,{name:`End date`})).toHaveValue(``),await t.click(n.getByRole(`button`,{name:`Apply`})),await j(()=>k(n.queryByRole(`textbox`,{name:`End date`})).toBeNull()),await k(e.onFiltersChange).toHaveBeenCalledTimes(3)}},wn={args:Z,parameters:{a11y:{test:`off`}},render:e=>(0,O.jsx)(X,{...e}),play:async({args:e,userEvent:t})=>{let n=M(document.body);await j(()=>k(n.getByText(`REWE`)).toBeVisible());let r=async e=>{await t.click(n.getByRole(`button`,{name:`Payment method`})),await t.click(await n.findByRole(`checkbox`,{name:e})),await t.keyboard(`{Escape}`),await j(()=>k(n.queryByRole(`checkbox`,{name:e})).toBeNull())},i=async()=>{await t.click(n.getByRole(`button`,{name:`Amount`})),await t.type(await n.findByRole(`textbox`,{name:`Amount`}),`12{Enter}`)};await r(`Card`),await i(),await k(e.onFiltersChange).toHaveBeenLastCalledWith({amount:`12`,types:[`CardOutDebit`]}),await t.click(n.getByRole(`button`,{name:`Clear the filter: Amount`})),await k(e.onFiltersChange).toHaveBeenLastCalledWith({types:[`CardOutDebit`]}),await i(),await t.type(n.getByRole(`searchbox`,{name:`Search`}),`edeka`),await j(()=>k(e.onFiltersChange).toHaveBeenLastCalledWith({search:`edeka`,amount:`12`,types:[`CardOutDebit`]})),await t.click(n.getByRole(`button`,{name:`Clear the filter: Amount`})),await k(e.onFiltersChange).toHaveBeenLastCalledWith({search:`edeka`,types:[`CardOutDebit`]}),await k(n.getByRole(`button`,{name:`Amount`})).toHaveFocus(),await t.click(n.getByRole(`button`,{name:`Clear the filter: Payment method`})),await k(e.onFiltersChange).toHaveBeenLastCalledWith({search:`edeka`}),await t.click(n.getByRole(`button`,{name:`Clear the search`})),await k(e.onFiltersChange).toHaveBeenLastCalledWith({}),await j(()=>k(n.getByText(`REWE`)).toBeVisible())}},Tn={args:Z,parameters:{a11y:{test:`off`}},render:e=>(0,O.jsx)(X,{...e}),play:async({args:e,userEvent:t})=>{let n=M(document.body);await j(()=>k(n.getByText(`REWE`)).toBeVisible()),await t.type(n.getByRole(`searchbox`,{name:`Search`}),` lidl `),await k(e.onFiltersChange).not.toHaveBeenCalled(),await j(()=>k(e.onFiltersChange).toHaveBeenCalledWith({search:`lidl`})),await k(e.onFiltersChange).toHaveBeenCalledTimes(1),await j(()=>k(n.queryByText(`REWE`)).toBeNull()),await k(n.getByText(`Lidl`)).toBeVisible()}},En={args:Z,parameters:{a11y:{test:`off`}},render:e=>(0,O.jsx)(X,{...e}),play:async({userEvent:e})=>{let t=M(document.body);await j(()=>k(t.getByText(`REWE`)).toBeVisible()),await e.type(t.getByRole(`searchbox`,{name:`Search`}),`nothing`),await j(()=>k(t.getByText(`No transactions match these filters`)).toBeVisible()),await k(t.getByRole(`searchbox`,{name:`Search`})).toBeVisible()}},Dn={args:Z,parameters:{a11y:{test:`off`}},render:e=>(0,O.jsx)(X,{...e}),play:async({args:e,userEvent:t})=>{let n=M(document.body);await j(()=>k(n.getByText(`REWE`)).toBeVisible()),await t.click(n.getByRole(`button`,{name:`Payment method`})),await t.click(await n.findByRole(`checkbox`,{name:`Internal transfer`})),await t.keyboard(`{Escape}`),await j(()=>k(n.queryByText(`REWE`)).toBeNull()),await k(n.getByText(`€3,668.74`)).toBeVisible(),await t.click(R(`Select Carrefour, €7,618.04, 28/10/2026`)),await k(n.getByText(`€11,286.78`)).toBeVisible(),await t.click(n.getByRole(`button`,{name:`Confirm selection`})),await k(e.onConfirm).toHaveBeenCalledWith([...sn,$t.transaction])}},On=e=>{let[t,n]=(0,D.useState)(!1);return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(ce,{color:`live`,size:`small`,style:Yt.button,onPress:()=>n(!0),children:`Open`}),L({...e,visible:t,onConfirm:()=>n(!1),onClose:()=>n(!1)})]})},kn={parameters:{a11y:{test:`off`}},render:e=>(0,O.jsx)(On,{...e})},An=({onFiltersChange:e})=>{let[t,n]=(0,D.useState)({});return(0,O.jsx)(On,{rows:on.filter(e=>yn(e,t)),onFiltersChange:t=>{n(t),e?.(t)}})},$={args:{onFiltersChange:A()},parameters:{a11y:{test:`off`}},render:e=>(0,O.jsx)(An,{...e}),play:async({args:e,canvas:t,userEvent:n})=>{let r=M(document.body);await n.click(t.getByRole(`button`,{name:`Open`})),await n.type(await r.findByRole(`searchbox`,{name:`Search`}),`lidl`),await j(()=>k(e.onFiltersChange).toHaveBeenLastCalledWith({search:`lidl`}),{timeout:3e3}),await j(()=>k(r.queryByText(`REWE`)).toBeNull()),await n.click(r.getByRole(`button`,{name:`Close`})),await k(e.onFiltersChange).toHaveBeenLastCalledWith({}),await j(()=>k(r.queryByText(`Lidl`)).toBeNull(),{timeout:3e3}),await n.click(t.getByRole(`button`,{name:`Open`})),await j(()=>k(r.getByText(`REWE`)).toBeVisible(),{timeout:3e3}),await k(r.getByRole(`searchbox`,{name:`Search`})).toHaveValue(``),await k(e.onFiltersChange).toHaveBeenCalledTimes(2),await n.type(r.getByRole(`searchbox`,{name:`Search`}),`ikea`),await new Promise(e=>setTimeout(e,250)),await n.click(r.getByRole(`button`,{name:`Close`})),await new Promise(e=>setTimeout(e,600)),await k(e.onFiltersChange).toHaveBeenLastCalledWith({}),await n.click(t.getByRole(`button`,{name:`Open`})),await j(()=>k(r.getByText(`REWE`)).toBeVisible(),{timeout:3e3}),await k(r.getByRole(`searchbox`,{name:`Search`})).toHaveValue(``)}},jn=()=>{let[e,t]=(0,D.useState)(1),n=(0,D.useCallback)(()=>t(e=>Math.min(e+1,cn.length)),[]);return L({rows:cn.slice(0,e).flat(),selected:[],hasMore:e<cn.length,onEndReached:n,onFiltersChange:y})},Mn={parameters:{a11y:{test:`off`}},render:()=>(0,O.jsx)(jn,{}),play:async({userEvent:e})=>{let t=M(document.body);await t.findByRole(`button`,{name:`Load more transactions`}),await e.click(t.getByRole(`button`,{name:`Amount`})),await e.type(await t.findByRole(`textbox`,{name:`Amount`}),`12{Enter}`),await j(()=>k(t.getByText(`REWE`)).toBeVisible()),await k(t.queryByRole(`button`,{name:`Load more transactions`})).toBeNull()}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    rows: [],
    selected: [],
    loading: true
  },
  render
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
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
}`,...H.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source}}},fn.parameters={...fn.parameters,docs:{...fn.parameters?.docs,source:{originalSource:`{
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
}`,...fn.parameters?.docs?.source}}},pn.parameters={...pn.parameters,docs:{...pn.parameters?.docs,source:{originalSource:`{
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
}`,...pn.parameters?.docs?.source}}},mn.parameters={...mn.parameters,docs:{...mn.parameters?.docs,source:{originalSource:`{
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
}`,...mn.parameters?.docs?.source}}},hn.parameters={...hn.parameters,docs:{...hn.parameters?.docs,source:{originalSource:`{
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
}`,...hn.parameters?.docs?.source}}},gn.parameters={...gn.parameters,docs:{...gn.parameters?.docs,source:{originalSource:`{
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
}`,...gn.parameters?.docs?.source}}},vn.parameters={...vn.parameters,docs:{...vn.parameters?.docs,source:{originalSource:`{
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
}`,...vn.parameters?.docs?.source}}},bn.parameters={...bn.parameters,docs:{...bn.parameters?.docs,source:{originalSource:`{
  args: filterArgs,
  render: args => <Filtered {...args} />,
  play: async () => {
    const modal = within(document.body);
    await waitFor(() => expect(modal.getByRole("button", {
      name: "Start date"
    })).toBeVisible());
    await expect(modal.getByRole("button", {
      name: "End date"
    })).toBeVisible();
    await expect(modal.getByRole("button", {
      name: "Amount"
    })).toBeVisible();
    await expect(modal.getByRole("button", {
      name: "Payment method"
    })).toBeVisible();
    await expect(modal.getByRole("searchbox", {
      name: "Search"
    })).toBeVisible();
  }
}`,...bn.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: filterArgs,
  globals: {
    viewport: {
      value: "mobile1",
      isRotated: false
    }
  },
  render: args => <Filtered {...args} />,
  play: async () => {
    const modal = within(document.body);
    await waitFor(() => expect(modal.getByRole("button", {
      name: "Start date"
    })).toBeVisible());
    await expect(modal.getByRole("searchbox", {
      name: "Search"
    })).toBeVisible();
  }
}`,...Q.parameters?.docs?.source}}},xn.parameters={...xn.parameters,docs:{...xn.parameters?.docs,source:{originalSource:`{
  args: filterArgs,
  render: args => <Filtered {...args} />,
  play: async ({
    args,
    userEvent
  }) => {
    const modal = within(document.body);
    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible());
    await userEvent.click(modal.getByRole("button", {
      name: "Payment method"
    }));
    await userEvent.click(await modal.findByRole("checkbox", {
      name: "Internal transfer"
    }));
    await expect(args.onFiltersChange).toHaveBeenLastCalledWith({
      types: ["InternalCreditTransferOut"]
    });
    await userEvent.click(modal.getByRole("checkbox", {
      name: "Card"
    }));

    // In the order of the list, not of the ticks.
    await expect(args.onFiltersChange).toHaveBeenLastCalledWith({
      types: ["CardOutDebit", "InternalCreditTransferOut"]
    });
    await expect(args.onFiltersChange).toHaveBeenCalledTimes(2);
    await waitFor(() => expect(modal.queryByText("REWE")).toBeNull());
    await expect(modal.getByText("Edeka")).toBeVisible();
    await expect(modal.getByText("Carrefour")).toBeVisible();
    await expect(modal.getByText("Card, Internal transfer")).toBeVisible();
    await userEvent.click(modal.getByRole("checkbox", {
      name: "Card"
    }));
    await expect(args.onFiltersChange).toHaveBeenLastCalledWith({
      types: ["InternalCreditTransferOut"]
    });
  }
}`,...xn.parameters?.docs?.source}}},Sn.parameters={...Sn.parameters,docs:{...Sn.parameters?.docs,source:{originalSource:`{
  args: filterArgs,
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: args => <Filtered {...args} />,
  play: async ({
    args,
    userEvent
  }) => {
    const modal = within(document.body);
    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible());
    await userEvent.click(modal.getByRole("button", {
      name: "Amount"
    }));
    const input = await modal.findByRole("textbox", {
      name: "Amount"
    });
    await userEvent.type(input, "abc");
    await userEvent.click(modal.getByRole("button", {
      name: "Apply"
    }));
    await expect(modal.getByText("Enter a valid amount.")).toBeVisible();
    await expect(args.onFiltersChange).not.toHaveBeenCalled();
    await userEvent.clear(input);
    await userEvent.type(input, "657,75");
    await userEvent.click(modal.getByRole("button", {
      name: "Apply"
    }));
    await expect(args.onFiltersChange).toHaveBeenCalledWith({
      amount: "657.75"
    });
    await expect(args.onFiltersChange).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(modal.queryByText("REWE")).toBeNull());
    await expect(modal.getByText("Edeka")).toBeVisible();
  }
}`,...Sn.parameters?.docs?.source}}},Cn.parameters={...Cn.parameters,docs:{...Cn.parameters?.docs,source:{originalSource:`{
  args: filterArgs,
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: args => <Filtered {...args} />,
  play: async ({
    args,
    userEvent
  }) => {
    const modal = within(document.body);
    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible());
    await userEvent.click(modal.getByRole("button", {
      name: "Start date"
    }));
    await userEvent.type(await modal.findByRole("textbox", {
      name: "Start date"
    }), "03112026");
    await userEvent.click(modal.getByRole("button", {
      name: "Apply"
    }));
    await expect(args.onFiltersChange).toHaveBeenLastCalledWith({
      fromDate: "2026-11-03"
    });
    await waitFor(() => expect(modal.queryByText("IKEA")).toBeNull());
    await expect(modal.getByText("Lidl")).toBeVisible();

    // The range can't end before it starts.
    await userEvent.click(modal.getByRole("button", {
      name: "End date"
    }));
    const to = await modal.findByRole("textbox", {
      name: "End date"
    });
    await userEvent.type(to, "02112026");
    await userEvent.click(modal.getByRole("button", {
      name: "Apply"
    }));
    await expect(modal.getByText("The start date must be on or before the end date.")).toBeVisible();
    await expect(args.onFiltersChange).toHaveBeenCalledTimes(1);
    await userEvent.clear(to);
    await userEvent.type(to, "03112026");
    await userEvent.click(modal.getByRole("button", {
      name: "Apply"
    }));
    await expect(args.onFiltersChange).toHaveBeenLastCalledWith({
      fromDate: "2026-11-03",
      toDate: "2026-11-03"
    });
    await waitFor(() => expect(modal.queryByText("REWE")).toBeNull());
    await expect(modal.getByText("Lidl")).toBeVisible();

    // A cleared date doesn't come back when the chip is opened again, and applying nothing
    // changes nothing.
    await userEvent.click(modal.getByRole("button", {
      name: "Clear the filter: End date"
    }));
    await expect(args.onFiltersChange).toHaveBeenLastCalledWith({
      fromDate: "2026-11-03"
    });
    await userEvent.click(modal.getByRole("button", {
      name: "End date"
    }));
    await expect(await modal.findByRole("textbox", {
      name: "End date"
    })).toHaveValue("");
    await userEvent.click(modal.getByRole("button", {
      name: "Apply"
    }));
    await waitFor(() => expect(modal.queryByRole("textbox", {
      name: "End date"
    })).toBeNull());
    await expect(args.onFiltersChange).toHaveBeenCalledTimes(3);
  }
}`,...Cn.parameters?.docs?.source}}},wn.parameters={...wn.parameters,docs:{...wn.parameters?.docs,source:{originalSource:`{
  args: filterArgs,
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: args => <Filtered {...args} />,
  play: async ({
    args,
    userEvent
  }) => {
    const modal = within(document.body);
    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible());
    const tick = async (name: string) => {
      await userEvent.click(modal.getByRole("button", {
        name: "Payment method"
      }));
      await userEvent.click(await modal.findByRole("checkbox", {
        name
      }));
      await userEvent.keyboard("{Escape}");
      await waitFor(() => expect(modal.queryByRole("checkbox", {
        name
      })).toBeNull());
    };
    const setAmount = async () => {
      await userEvent.click(modal.getByRole("button", {
        name: "Amount"
      }));
      await userEvent.type(await modal.findByRole("textbox", {
        name: "Amount"
      }), "12{Enter}");
    };
    await tick("Card");
    await setAmount();
    await expect(args.onFiltersChange).toHaveBeenLastCalledWith({
      amount: "12",
      types: ["CardOutDebit"]
    });
    await userEvent.click(modal.getByRole("button", {
      name: "Clear the filter: Amount"
    }));
    await expect(args.onFiltersChange).toHaveBeenLastCalledWith({
      types: ["CardOutDebit"]
    });
    await setAmount();
    await userEvent.type(modal.getByRole("searchbox", {
      name: "Search"
    }), "edeka");
    await waitFor(() => expect(args.onFiltersChange).toHaveBeenLastCalledWith({
      search: "edeka",
      amount: "12",
      types: ["CardOutDebit"]
    }));

    // Clearing a chip keeps the search and the other chips, and the focus stays on the chip.
    await userEvent.click(modal.getByRole("button", {
      name: "Clear the filter: Amount"
    }));
    await expect(args.onFiltersChange).toHaveBeenLastCalledWith({
      search: "edeka",
      types: ["CardOutDebit"]
    });
    await expect(modal.getByRole("button", {
      name: "Amount"
    })).toHaveFocus();
    await userEvent.click(modal.getByRole("button", {
      name: "Clear the filter: Payment method"
    }));
    await expect(args.onFiltersChange).toHaveBeenLastCalledWith({
      search: "edeka"
    });
    await userEvent.click(modal.getByRole("button", {
      name: "Clear the search"
    }));
    await expect(args.onFiltersChange).toHaveBeenLastCalledWith({});
    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible());
  }
}`,...wn.parameters?.docs?.source}}},Tn.parameters={...Tn.parameters,docs:{...Tn.parameters?.docs,source:{originalSource:`{
  args: filterArgs,
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: args => <Filtered {...args} />,
  play: async ({
    args,
    userEvent
  }) => {
    const modal = within(document.body);
    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible());
    await userEvent.type(modal.getByRole("searchbox", {
      name: "Search"
    }), " lidl ");

    // Nothing is sent while the user types.
    await expect(args.onFiltersChange).not.toHaveBeenCalled();
    await waitFor(() => expect(args.onFiltersChange).toHaveBeenCalledWith({
      search: "lidl"
    }));
    await expect(args.onFiltersChange).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(modal.queryByText("REWE")).toBeNull());
    await expect(modal.getByText("Lidl")).toBeVisible();
  }
}`,...Tn.parameters?.docs?.source}}},En.parameters={...En.parameters,docs:{...En.parameters?.docs,source:{originalSource:`{
  args: filterArgs,
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: args => <Filtered {...args} />,
  play: async ({
    userEvent
  }) => {
    const modal = within(document.body);
    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible());
    await userEvent.type(modal.getByRole("searchbox", {
      name: "Search"
    }), "nothing");
    await waitFor(() => expect(modal.getByText("No transactions match these filters")).toBeVisible());
    await expect(modal.getByRole("searchbox", {
      name: "Search"
    })).toBeVisible();
  }
}`,...En.parameters?.docs?.source}}},Dn.parameters={...Dn.parameters,docs:{...Dn.parameters?.docs,source:{originalSource:`{
  args: filterArgs,
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: args => <Filtered {...args} />,
  play: async ({
    args,
    userEvent
  }) => {
    const modal = within(document.body);
    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible());
    await userEvent.click(modal.getByRole("button", {
      name: "Payment method"
    }));
    await userEvent.click(await modal.findByRole("checkbox", {
      name: "Internal transfer"
    }));
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(modal.queryByText("REWE")).toBeNull());
    // REWE (€3,010.99) and Edeka (€657.75) are still counted.
    await expect(modal.getByText("€3,668.74")).toBeVisible();
    await userEvent.click(getRowCheckbox("Select Carrefour, €7,618.04, 28/10/2026"));
    await expect(modal.getByText("€11,286.78")).toBeVisible();
    await userEvent.click(modal.getByRole("button", {
      name: "Confirm selection"
    }));
    await expect(args.onConfirm).toHaveBeenCalledWith([...selected, carrefour.transaction]);
  }
}`,...Dn.parameters?.docs?.source}}},kn.parameters={...kn.parameters,docs:{...kn.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: args => <Opener {...args} />
}`,...kn.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: {
    onFiltersChange: fn()
  },
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: args => <FilteredOpener {...args} />,
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    const modal = within(document.body);
    await userEvent.click(canvas.getByRole("button", {
      name: "Open"
    }));
    await userEvent.type(await modal.findByRole("searchbox", {
      name: "Search"
    }), "lidl");
    await waitFor(() => expect(args.onFiltersChange).toHaveBeenLastCalledWith({
      search: "lidl"
    }), {
      timeout: 3000
    });
    await waitFor(() => expect(modal.queryByText("REWE")).toBeNull());
    await userEvent.click(modal.getByRole("button", {
      name: "Close"
    }));
    await expect(args.onFiltersChange).toHaveBeenLastCalledWith({});
    await waitFor(() => expect(modal.queryByText("Lidl")).toBeNull(), {
      timeout: 3000
    });
    await userEvent.click(canvas.getByRole("button", {
      name: "Open"
    }));
    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible(), {
      timeout: 3000
    });
    await expect(modal.getByRole("searchbox", {
      name: "Search"
    })).toHaveValue("");
    await expect(args.onFiltersChange).toHaveBeenCalledTimes(2);

    // A search typed shortly before the close is dropped: its turn comes while the modal fades
    // out, after the app was told to drop the filters.
    await userEvent.type(modal.getByRole("searchbox", {
      name: "Search"
    }), "ikea");
    await new Promise(resolve => setTimeout(resolve, 250));
    await userEvent.click(modal.getByRole("button", {
      name: "Close"
    }));
    await new Promise(resolve => setTimeout(resolve, 600));

    // Whenever the search's turn came, the app ends without filters.
    await expect(args.onFiltersChange).toHaveBeenLastCalledWith({});
    await userEvent.click(canvas.getByRole("button", {
      name: "Open"
    }));
    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible(), {
      timeout: 3000
    });
    await expect(modal.getByRole("searchbox", {
      name: "Search"
    })).toHaveValue("");
  }
}`,...$.parameters?.docs?.source}}},Mn.parameters={...Mn.parameters,docs:{...Mn.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: () => <PagedWithFilters />,
  play: async ({
    userEvent
  }) => {
    const modal = within(document.body);
    await modal.findByRole("button", {
      name: "Load more transactions"
    });
    await userEvent.click(modal.getByRole("button", {
      name: "Amount"
    }));
    await userEvent.type(await modal.findByRole("textbox", {
      name: "Amount"
    }), "12{Enter}");
    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible());
    await expect(modal.queryByRole("button", {
      name: "Load more transactions"
    })).toBeNull();
  }
}`,...Mn.parameters?.docs?.source}}},Nn=`Default.Mobile.Loading.LoadingMore.PagesWithoutRows.SparsePagesAfterLongList.LastPage.NoTransactions.VictimFilter.OtherVictim.StartsFromSelection.ToggleRows.SelectAll.KeepsRowsNotListed.Close.InTransactionsStep.Filters.FiltersMobile.FilterByPaymentMethod.FilterByAmount.FilterByDate.ClearFilters.Search.SearchWithoutMatch.SelectionSurvivesFilters.OpenFromButton.FiltersEndWithThePicker.FiltersRestartPaging`.split(`.`)}))();export{wn as ClearFilters,gn as Close,z as Default,Sn as FilterByAmount,Cn as FilterByDate,xn as FilterByPaymentMethod,bn as Filters,$ as FiltersEndWithThePicker,Q as FiltersMobile,Mn as FiltersRestartPaging,vn as InTransactionsStep,hn as KeepsRowsNotListed,K as LastPage,V as Loading,H as LoadingMore,B as Mobile,q as NoTransactions,kn as OpenFromButton,Y as OtherVictim,W as PagesWithoutRows,Tn as Search,En as SearchWithoutMatch,mn as SelectAll,Dn as SelectionSurvivesFilters,G as SparsePagesAfterLongList,fn as StartsFromSelection,pn as ToggleRows,J as VictimFilter,Nn as __namedExportsOrder,Jt as default};
//# sourceMappingURL=FraudReportTransactionPicker.stories-BILXLlB3.js.map