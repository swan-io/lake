import{c as e,i as t}from"./preload-helper-CCSz8wUY.js";import{a as n,o as r}from"./iframe-DUAAgUVX.js";import{Bt as i,Et as a,Ft as o,J as s,K as c,St as l,U as u,W as d,g as f,h as ee,ht as p,i as m,m as te,o as ne,p as re,q as ie,r as h,s as ae,vt as oe,wt as g}from"./ScrollView-DlI9FbDP.js";import{r as se,t as _}from"./Pressable-NBmb75bN.js";import{r as ce,t as le}from"./LakeButton-BhHSunVA.js";import{n as ue,t as de}from"./Tag-BeJykg1B.js";import{n as fe,t as pe}from"./LakeAlert-BoKbhPx3.js";import{n as v,t as me}from"./function-DIGyX3Lw.js";import{n as he,t as ge}from"./Popover-CqApXaXe.js";import{n as _e,t as ve}from"./LakeTextInput-EzVeQeSM.js";import{n as ye,t as be}from"./Fill-DccmwFxE.js";import{a as xe,o as Se,s as y}from"./i18n-D_Wwb_56.js";import{r as Ce,t as we}from"./LakeCheckbox-FmG-hn9k.js";import{n as Te,t as Ee}from"./ResponsiveContainer-DeF9skl2.js";import{a as De,c as Oe,i as ke,l as Ae,o as je}from"./VirtualizedList-qMDjA9TQ.js";import{n as Me,t as Ne}from"./PlainListView-DT8WKgBO.js";import{n as Pe,t as Fe}from"./EmptyView-BijNsWFe.js";import{n as Ie,r as Le}from"./DatePicker-KrqepuLE.js";import{n as Re,t as ze}from"./LakeModal-jgPJxraz.js";import{i as Be,r as Ve,t as He}from"./transactions-CyPlGQHd.js";import{n as Ue,r as We}from"./FraudReportLayout-CpqAPOZI.js";import{n as Ge,r as Ke}from"./fakeApi-BV2KaySv.js";import{i as qe,n as Je,r as Ye,s as Xe,t as Ze}from"./TransactionRows-BrL7Xlmq.js";import{n as Qe,t as $e}from"./useDebounce-Ca09oAyb.js";import{n as et,t as tt}from"./TransactionsStep-ef79dbMs.js";var nt,rt=t((()=>{xe(),Ve(),nt=({max:e=100,toRemove:t}={})=>t==null||t<=0?y(`fraudReport.transactions.limit`,{max:e}):y(`fraudReport.picker.limitExceeded`,{max:e,count:t})})),it,at,ot,st,ct,lt,ut,dt=t((()=>{d(),Ve(),it=(e,t)=>Be(e.filter(({transaction:e,cardAccountMembershipId:n,alreadyReported:r})=>!r&&u(e.rail).with(`Card`,()=>n===t).with(`Transfer`,()=>!0).exhaustive()).map(({transaction:e})=>e)),at=(e,{id:t})=>e.some(e=>e.id===t),ot=(e,t)=>at(e,t)?e.filter(({id:e})=>e!==t.id):[...e,t],st=(e,t)=>{let n=t.filter(t=>at(e,t)).length;return n===0?!1:n===t.length||`mixed`},ct=(e,t)=>st(e,t)===!0?e.filter(e=>!at(t,e)):[...e,...t.filter(t=>!at(e,t))],lt=e=>({...e,withoutRows:0,restarted:!0}),ut=(e,t,n,r=!1)=>{if(t===e.rowCount&&!(e.restarted&&r))return e;if(t===0)return{rowCount:t,listedCount:n,withoutRows:0,restarted:!1};let i=e.restarted||t<e.rowCount;return{rowCount:t,listedCount:n,withoutRows:(i?n>0:n>e.listedCount)?0:i?1:e.withoutRows+1,restarted:!1}}})),ft,pt,mt,ht,gt,b,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et=t((()=>{ft=e(n()),pt=`YYYY-MM-DD`,mt={CardOutDebit:!0,SepaCreditTransferOut:!0,SepaInstantCreditTransferOut:!0,InternationalCreditTransferOut:!0,InternalCreditTransferOut:!0},ht=Object.keys(mt),gt=(e=[],t)=>ht.filter(n=>n===t?!e.includes(t):e.includes(n)),b=e=>e==null||e.length===0,_t=(e,t)=>{let{search:n,fromDate:r,toDate:i,amount:a,types:o}={...e,...t},s=n?.trim();return{...b(s)?{}:{search:s},...b(r)?{}:{fromDate:r},...b(i)?{}:{toDate:i},...b(a)?{}:{amount:a},...b(o)?{}:{types:o}}},vt=(e,t)=>e.search===t.search&&e.fromDate===t.fromDate&&e.toDate===t.toDate&&e.amount===t.amount&&(e.types??[]).join()===(t.types??[]).join(),yt=e=>Object.keys(e).length>0,bt=/^\d+(\.\d{1,2})?$/,xt=e=>{let t=e.trim().replace(`,`,`.`);return t===``?{amount:void 0}:bt.test(t)?{amount:t}:{error:`InvalidAmount`}},St=e=>ft.default.utc(e,pt,!0).isValid(),Ct=(e,t)=>St(e)?t!=null&&e>t?`StartAfterEnd`:void 0:`InvalidDate`,wt=(e,t)=>St(e)?t!=null&&e<t?`StartAfterEnd`:void 0:`InvalidDate`,Tt=({fromDate:e,toDate:t})=>({...e==null?{}:{isAfterExecutionDate:(0,ft.default)(e).startOf(`day`).toISOString()},...t==null?{}:{isBeforeExecutionDate:(0,ft.default)(t).add(1,`day`).startOf(`day`).toISOString()}})})),Dt,x,S,Ot,C,kt,At,jt,Mt,Nt,Pt,Ft,It,Lt,Rt,zt=t((()=>{f(),ie(),ce(),Ce(),ae(),_e(),he(),se(),m(),oe(),$e(),Dt=e(n()),x=e(r()),a(),d(),Et(),xe(),Le(),Xe(),S=s(),Ot=500,C=i.create({largeBar:{gap:16},smallBar:{gap:12},chips:{gap:8},chip:{alignItems:`center`,borderColor:p.gray[200],borderRadius:l[8],borderStyle:`dashed`,borderWidth:1,flexDirection:`row`,height:28,overflow:`hidden`},chipWithValue:{borderStyle:`solid`},chipClear:{paddingLeft:g[8],paddingRight:g[4],paddingVertical:g[4]},chipButton:{alignItems:`center`,alignSelf:`stretch`,flexDirection:`row`,gap:2,paddingHorizontal:g[8],transitionDuration:`150ms`,transitionProperty:`background-color`},chipButtonWithValue:{paddingLeft:0},chipButtonHovered:{backgroundColor:p.gray[50]},chipButtonPressed:{backgroundColor:p.gray[100]},chipSeparator:{backgroundColor:p.gray[100],height:16,marginHorizontal:g[8],width:1},chipValue:{maxWidth:150},popover:{padding:g[20]},list:{minWidth:200,paddingVertical:g[12]},listItem:{alignItems:`center`,flexDirection:`row`,height:g[32],paddingHorizontal:g[20],transitionDuration:`150ms`,transitionProperty:`background-color`},listItemHovered:{backgroundColor:p.gray[50]},search:{flexBasis:200,flexGrow:1,flexShrink:0,marginLeft:`auto`,maxWidth:350},searchClear:{borderRadius:l[4],padding:g[8]}}),kt=({ref:e,label:t,value:n,expanded:r,popoverId:i,onPress:a,onClear:s})=>{let l=n!=null,u=(0,x.useRef)(null);return(0,S.jsxs)(o,{ref:e,style:[C.chip,l&&C.chipWithValue],children:[l?(0,S.jsx)(_,{role:`button`,"aria-label":y(`fraudReport.picker.filters.clear`,{filter:t}),style:C.chipClear,onPress:()=>{u.current?.focus(),s()},children:(0,S.jsx)(c,{name:`dismiss-circle-regular`,size:16,color:p.gray[600]})}):null,(0,S.jsxs)(_,{ref:u,role:`button`,"aria-haspopup":`dialog`,"aria-expanded":r,"aria-controls":r?i:void 0,style:({hovered:e,pressed:t})=>[C.chipButton,l&&C.chipButtonWithValue,e&&C.chipButtonHovered,t&&C.chipButtonPressed],onPress:a,children:[l?null:(0,S.jsx)(c,{name:`add-circle-regular`,size:16,color:p.gray[600]}),(0,S.jsx)(ne,{variant:`smallMedium`,color:p.gray[700],userSelect:`none`,children:t}),l?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(o,{style:C.chipSeparator}),(0,S.jsx)(ne,{variant:`smallMedium`,color:p.current[600],numberOfLines:1,userSelect:`none`,style:C.chipValue,children:n})]}):null]})]})},At=e=>Dt.default.utc(e,pt,!0).format(Se.dateFormat),jt=e=>{let t=Dt.default.utc(e,Se.dateFormat,!0);return t.isValid()?t.format(pt):``},Mt=({year:e,month:t,day:n})=>Dt.default.utc().year(e).month(t).date(n).format(pt),Nt=e=>u(e).with(`InvalidDate`,()=>y(`validation.invalidDate`)).with(`StartAfterEnd`,()=>y(`fraudReport.picker.filters.startAfterEnd`)).with(void 0,()=>void 0).exhaustive(),Pt=({label:e,value:t,visible:n,validate:r,onChange:i,onOpen:a,onClose:o})=>{let s=t==null?void 0:At(t);return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(kt,{label:e,value:s,expanded:n,onPress:a,onClear:()=>i(void 0)}),(0,S.jsx)(Ie,{visible:n,format:Se.dateFormat,firstWeekDay:`monday`,label:e,cancelLabel:y(`common.cancel`),confirmLabel:y(`fraudReport.picker.filters.apply`),value:s,isSelectable:e=>r(Mt(e))==null,validate:e=>e===``?void 0:Nt(r(jt(e))),onChange:e=>i(jt(e)),onDismiss:o},s??``)]})},Ft=({label:e,value:t,visible:n,onChange:r,onOpen:i,onClose:a})=>{let s=(0,x.useRef)(null),c=(0,x.useId)(),[l,u]=(0,x.useState)(t??``),[d,f]=(0,x.useState)(!1),ee=()=>{u(t??``),f(!1),i()},p=()=>{let e=xt(l);if(`error`in e)return f(!0);r(e.amount),a()};return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(kt,{ref:s,label:e,value:t,expanded:n,popoverId:c,onPress:ee,onClear:()=>r(void 0)}),(0,S.jsx)(ge,{id:c,label:e,placement:`left`,referenceRef:s,visible:n,onDismiss:a,children:(0,S.jsxs)(o,{style:C.popover,children:[(0,S.jsx)(ve,{"aria-label":e,placeholder:e,inputMode:`decimal`,value:l,error:d?y(`fraudReport.picker.filters.invalidAmount`):void 0,onChangeText:e=>{u(e),f(!1)},onSubmitEditing:p}),(0,S.jsx)(h,{height:8}),(0,S.jsx)(le,{color:`current`,size:`small`,onPress:p,children:y(`fraudReport.picker.filters.apply`)})]})})]})},It=({label:e,value:t,visible:n,onChange:r,onOpen:i,onClose:a})=>{let s=(0,x.useRef)(null),c=(0,x.useId)(),l=t??[];return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(kt,{ref:s,label:e,value:l.length===0?void 0:l.map(qe).join(`, `),expanded:n,popoverId:c,onPress:i,onClear:()=>r(void 0)}),(0,S.jsx)(ge,{id:c,label:e,placement:`left`,referenceRef:s,visible:n,onDismiss:a,children:(0,S.jsx)(o,{role:`group`,"aria-label":e,style:C.list,children:ht.map(e=>{let t=l.includes(e);return(0,S.jsxs)(_,{role:`checkbox`,"aria-checked":t,style:({hovered:e})=>[C.listItem,e&&C.listItemHovered],onPress:()=>r(gt(l,e)),children:[(0,S.jsx)(we,{value:t}),(0,S.jsx)(h,{width:12}),(0,S.jsx)(ne,{variant:`smallRegular`,color:p.gray[900],userSelect:`none`,children:qe(e)})]},e)})})})]})},Lt=({initialValue:e,large:t,onChange:n})=>{let[r,i]=(0,x.useState)(e),a=(0,x.useRef)(void 0),s=(0,x.useRef)(n);(0,x.useEffect)(()=>{s.current=n});let l=Qe((0,x.useCallback)(e=>s.current(e),[]),Ot);(0,x.useEffect)(()=>()=>a.current?.(),[]);let u=e=>{i(e),a.current=l(e)},d=()=>{a.current?.(),i(``),n(``)};return(0,S.jsx)(o,{style:t?C.search:void 0,children:(0,S.jsx)(ve,{"aria-label":y(`fraudReport.picker.search`),placeholder:y(`fraudReport.picker.search`),icon:`search-filled`,inputMode:`search`,hideErrors:!0,value:r,onChangeText:u,renderEnd:()=>r===``?null:(0,S.jsx)(_,{role:`button`,"aria-label":y(`fraudReport.picker.clearSearch`),style:C.searchClear,onPress:d,children:(0,S.jsx)(c,{name:`dismiss-filled`,size:12,color:p.gray[600]})})})})},Rt=({filters:e,large:t,onChange:n})=>{let[r,i]=(0,x.useState)(),a=()=>i(void 0),o=(0,S.jsxs)(ee,{direction:`row`,wrap:`wrap`,alignItems:`center`,shrink:1,style:C.chips,children:[(0,S.jsx)(Pt,{label:y(`fraudReport.picker.filters.startDate`),value:e.fromDate,visible:r===`fromDate`,validate:t=>Ct(t,e.toDate),onChange:e=>n({fromDate:e}),onOpen:()=>i(`fromDate`),onClose:a}),(0,S.jsx)(Pt,{label:y(`fraudReport.picker.filters.endDate`),value:e.toDate,visible:r===`toDate`,validate:t=>wt(t,e.fromDate),onChange:e=>n({toDate:e}),onOpen:()=>i(`toDate`),onClose:a}),(0,S.jsx)(Ft,{label:y(`fraudReport.transactions.amount`),value:e.amount,visible:r===`amount`,onChange:e=>n({amount:e}),onOpen:()=>i(`amount`),onClose:a}),(0,S.jsx)(It,{label:y(`fraudReport.transactions.paymentMethod`),value:e.types,visible:r===`types`,onChange:e=>n({types:e}),onOpen:()=>i(`types`),onClose:a})]}),s=(0,S.jsx)(Lt,{initialValue:e.search??``,large:t,onChange:e=>n({search:e})});return(0,S.jsxs)(ee,{direction:t?`row`:`columnReverse`,alignItems:t?`center`:`stretch`,style:t?C.largeBar:C.smallBar,children:[o,s]})},Rt.__docgenInfo={description:``,methods:[],displayName:`TransactionPickerFilters`,props:{filters:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{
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
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}]}],raw:`FraudReportTransactionType[]`,required:!1}}]}},name:`patch`}],return:{name:`void`}}},description:``}}}})),w,T,Bt,Vt,Ht,Ut,Wt,Gt,Kt,qt,Jt,Yt,Xt,Zt,Qt,$t=t((()=>{f(),Ae(),Pe(),ye(),fe(),ce(),Ce(),ae(),Me(),se(),Te(),m(),ue(),oe(),w=e(r()),a(),rt(),dt(),Et(),Ve(),xe(),Re(),zt(),Xe(),T=s(),Bt=e(r()),Vt=5,Ht=48,Ut=420,Wt=800,Gt=i.create({checkbox:{padding:4},confirm:{alignSelf:`stretch`},loadMore:{alignSelf:`center`}}),Kt=({value:e,label:t,onPress:n})=>(0,T.jsx)(ke,{children:(0,T.jsx)(_,{role:`checkbox`,"aria-checked":e,"aria-label":t,style:Gt.checkbox,onPress:n,children:(0,T.jsx)(we,{value:e})})}),qt={id:`checkbox`,width:40,title:y(`fraudReport.picker.selectAll`),renderTitle:({title:e,extraInfo:{selectAllValue:t,onToggleAll:n}})=>(0,T.jsx)(Kt,{value:t,label:e,onPress:n}),renderCell:({item:e,extraInfo:{selection:t,onToggle:n}})=>(0,T.jsx)(Kt,{value:t.some(({id:t})=>t===e.id),label:y(`fraudReport.picker.selectTransaction`,{counterparty:e.counterparty,amount:Je(e),date:Ye(e)}),onPress:()=>n(e)})},Jt=[qt,{id:`date`,width:112,title:y(`fraudReport.transactions.date`),renderTitle:({title:e})=>(0,T.jsx)(je,{text:e}),renderCell:({item:e})=>(0,T.jsx)(Oe,{text:Ye(e)})},{id:`counterparty`,width:`grow`,title:y(`fraudReport.transactions.paidTo`),renderTitle:({title:e})=>(0,T.jsx)(je,{text:e}),renderCell:({item:e})=>(0,T.jsx)(Oe,{text:e.counterparty})},{id:`amount`,width:112,title:y(`fraudReport.transactions.amount`),renderTitle:({title:e})=>(0,T.jsx)(je,{text:e}),renderCell:({item:e})=>(0,T.jsx)(Oe,{text:Je(e)})},{id:`paymentMethod`,width:228,title:y(`fraudReport.transactions.paymentMethod`),renderTitle:({title:e})=>(0,T.jsx)(je,{text:e}),renderCell:({item:e})=>(0,T.jsx)(ke,{children:(0,T.jsx)(de,{color:`gray`,children:qe(e.type)})})},{id:`transactionId`,width:128,title:y(`fraudReport.transactions.transactionId`),renderTitle:({title:e})=>(0,T.jsx)(je,{text:e}),renderCell:({item:e})=>(0,T.jsx)(De,{text:e.id,copyWording:y(`copyButton.copyTooltip`),copiedWording:y(`copyButton.copiedTooltip`)})}],Yt=[qt,{id:`summary`,width:`grow`,title:``,renderTitle:()=>null,renderCell:({item:e})=>(0,T.jsxs)(ke,{direction:`column`,children:[(0,T.jsx)(ne,{numberOfLines:1,color:p.gray[700],children:e.counterparty}),(0,T.jsx)(ne,{variant:`medium`,color:p.gray[900],children:Je(e)})]})},{id:`date`,width:124,title:``,renderTitle:()=>null,renderCell:({item:e})=>(0,T.jsx)(Oe,{align:`right`,color:p.gray[700],text:Ye(e)})}],Xt=({rows:e,victimAccountMembershipId:t,selection:n,loading:r=!1,hasMore:i=!1,large:a,filters:s,onFiltersPatch:c,onEndReached:l,onSelectionChange:u,onConfirm:d})=>{let f=(0,w.useMemo)(()=>it(e,t),[e,t]),[m,te]=(0,w.useState)({rowCount:e.length,listedCount:f.length,withoutRows:0,restarted:!1}),[re,ie]=(0,w.useState)(s),ae=s===re?m:lt(m),[oe,g]=(0,w.useState)(!1),[se,_]=(0,w.useState)(r),ce=se&&!r,ue=ut(ae,e.length,f.length,ce),de=ue!==ae&&oe?{...ue,withoutRows:0}:ue;r!==se&&_(r),de!==m&&(te(de),ie(s),g(!1));let fe=i&&!r&&de.withoutRows>=3,v=oe&&i,me=He(n.length),he=a?56:72,ge=r||v||i&&f.length===0&&!fe,_e=(a&&f.length>0?Ht:0)+(f.length+(ge?Vt:0))*he,ve=(0,w.useCallback)(()=>l?.(),[l,e.length]);return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(ne,{color:p.gray[700],children:y(`fraudReport.picker.description`,{max:100})}),(0,T.jsx)(h,{height:24}),me>0?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(o,{role:`alert`,children:(0,T.jsx)(pe,{variant:`error`,title:nt({toRemove:me})})}),(0,T.jsx)(h,{height:24})]}):null,c==null?null:(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(Rt,{filters:s,large:a,onChange:c}),(0,T.jsx)(h,{height:24})]}),f.length===0&&!ge?(0,T.jsx)(Fe,{icon:`lake-inbox-empty`,borderedIcon:!0,title:y(fe?`fraudReport.picker.noneYetTitle`:yt(s)?`fraudReport.picker.noMatchTitle`:`fraudReport.picker.emptyTitle`)}):(0,T.jsx)(o,{style:{height:Math.min(Ut,_e)},children:(0,T.jsx)(Ne,{data:f,keyExtractor:({id:e})=>e,extraInfo:{selection:n,selectAllValue:st(n,f),onToggle:e=>u(ot(n,e)),onToggleAll:()=>u(ct(n,f))},columns:Jt,smallColumns:Yt,breakpoint:a?0:1/0,headerHeight:Ht,rowHeight:he,groupHeaderHeight:0,loading:{isLoading:ge,count:Vt},onEndReached:i&&!r&&!fe?ve:void 0})}),fe&&!v?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(h,{height:16}),(0,T.jsx)(le,{mode:`secondary`,size:`small`,style:Gt.loadMore,onPress:()=>{g(!0),l?.()},children:y(`fraudReport.picker.loadMore`)})]}):null,(0,T.jsx)(h,{height:24}),(0,T.jsxs)(ee,{direction:a?`row`:`column`,alignItems:a?`center`:`stretch`,children:[(0,T.jsx)(Ze,{transactions:n,overLimit:me>0}),(0,T.jsx)(be,{minWidth:24}),a?null:(0,T.jsx)(h,{height:24}),(0,T.jsx)(le,{color:`current`,size:a?`small`:`large`,style:a?void 0:Gt.confirm,disabled:me>0,onPress:d,children:y(`fraudReport.picker.confirm`)})]})]})},Zt={},Qt=({visible:e,selected:t,onConfirm:n,onClose:r,onFiltersChange:i,...a})=>{let[o,s]=(0,w.useState)(t),[c,l]=(0,w.useState)(e),[u,d]=(0,w.useState)(Zt),[f,ee]=(0,w.useState)(0);e!==c&&(l(e),e&&(s(t),d(Zt),ee(f+1)));let p=(0,w.useRef)(e);(0,w.useEffect)(()=>{p.current=e},[e]);let m=e=>{vt(u,e)||(d(e),i?.(e))},te=e=>{m(Zt),e()};return(0,T.jsx)(ze,{visible:e,title:y(`fraudReport.picker.title`),maxWidth:915,onPressClose:()=>te(r),children:(0,T.jsx)(Ee,{breakpoint:Wt,children:({large:e})=>(0,Bt.createElement)(Xt,{...a,key:f,large:e,filters:u,onFiltersPatch:i==null?void 0:e=>{p.current&&m(_t(u,e))},selection:o,onSelectionChange:s,onConfirm:()=>te(()=>n(o))})})})},Qt.__docgenInfo={description:``,methods:[],displayName:`TransactionPicker`,props:{visible:{required:!0,tsType:{name:`boolean`},description:``},selected:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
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
  // The transaction is in a submitted case, so it can't be reported again. A draft doesn't count.
  alreadyReported: boolean;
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
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}],required:!0}},{key:`executionDate`,value:{name:`string`,required:!0}},{key:`counterparty`,value:{name:`string`,required:!0}},{key:`amount`,value:{name:`signature`,type:`object`,raw:`{ value: string; currency: string }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`currency`,value:{name:`string`,required:!0}}]},required:!0}}]},required:!0}},{key:`cardAccountMembershipId`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!0}},{key:`alreadyReported`,value:{name:`boolean`,required:!0}}]}}],raw:`FraudReportPickerRow[]`},description:``},victimAccountMembershipId:{required:!0,tsType:{name:`union`,raw:`string | undefined`,elements:[{name:`string`},{name:`undefined`}]},description:``},loading:{required:!1,tsType:{name:`boolean`},description:``},hasMore:{required:!1,tsType:{name:`boolean`},description:``},onEndReached:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onFiltersChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(filters: FraudReportPickerFilters) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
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
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}]}],raw:`FraudReportTransactionType[]`,required:!1}}]}},name:`filters`}],return:{name:`void`}}},description:``}}}})),E,D,O,k,A,j,en,tn,nn,rn,M,N,P,F,an,on,sn,cn,ln,un,dn,fn,pn,mn,I,L,R,z,B,V,H,hn,gn,U,_n,vn,W,G,K,q,yn,bn,xn,Sn,Cn,wn,Tn,En,J,Dn,Y,X,On,kn,An,jn,Z,Q,Mn,Nn,Pn,Fn,In,Ln,Rn,zn,Bn,Vn,Hn,Un,Wn,Gn,$,Kn;t((()=>{ce(),te(),me(),E=e(r()),a(),We(),$t(),et(),Ke(),Et(),Ve(),D=s(),{expect:O,fn:k,waitFor:A,within:j}=__STORYBOOK_MODULE_TEST__,en={title:`Fraud report/FraudReportTransactionPicker`,component:Qt},tn=i.create({button:{alignSelf:`flex-start`}}),nn=`member-victim`,rn=`member-other`,M=(e,t,n,r,i,a=null,o=!1)=>({transaction:Ge(e,t,{counterparty:n,executionDate:i,amount:{value:r,currency:`EUR`}}),cardAccountMembershipId:a,alreadyReported:o}),N=M(`abe8df9b-1877-46ac-8535-ed01d88be739`,`SepaCreditTransferOut`,`REWE`,`3010.99`,`2026-11-04T12:00:00.000Z`),P=M(`1de6ae7d-d05e-4dc0-8ed8-7c98c9849d69`,`CardOutDebit`,`Edeka`,`657.75`,`2026-11-04T12:00:00.000Z`,nn),F=M(`79a640cb-6223-423c-8321-4192f73f668b`,`SepaInstantCreditTransferOut`,`Lidl`,`9434.69`,`2026-11-03T12:00:00.000Z`),an=M(`43c985f1-3b87-4a0f-bc88-95f407044fd6`,`InternationalCreditTransferOut`,`IKEA`,`8506.00`,`2026-11-02T12:00:00.000Z`),on=M(`9f5ff0b7-f174-4d68-83ed-bb74dd5ba703`,`InternalCreditTransferOut`,`Carrefour`,`7618.04`,`2026-10-28T12:00:00.000Z`),sn=M(`5f54ad6c-5bc1-4695-9618-7853831d3fa1`,`CardOutDebit`,`Auchan`,`3807.38`,`2026-10-21T12:00:00.000Z`,rn),cn=M(`10a61629-b471-4a7f-881d-a305ca0b533f`,`CardOutDebit`,`Decathlon`,`1121.39`,`2026-10-12T12:00:00.000Z`,nn),ln=M(`1fd2498c-c04d-4b19-a3f8-a538d5e71145`,`SepaCreditTransferOut`,`Primark`,`2490.86`,`2026-06-27T12:00:00.000Z`),un=M(`ba94bd51-26f1-41c7-8ed4-1d893407a807`,`SepaCreditTransferOut`,`ASOS`,`2713.16`,`2026-07-26T12:00:00.000Z`),dn=M(`65d05cda-ab77-41cb-9286-a9f8b090672b`,`SepaCreditTransferOut`,`Tesco`,`8565.22`,`2026-07-26T12:00:00.000Z`),fn=M(`c3f1a9e2-6b7d-4e58-9a0c-2d4b8e6f1a73`,`SepaCreditTransferOut`,`Zara`,`1450.00`,`2026-10-30T12:00:00.000Z`,null,!0),pn=[N,P,F,an,on,sn,cn,ln,un,dn,fn],mn=[N.transaction,P.transaction],I=({rows:e=pn,selected:t=mn,victimAccountMembershipId:n=nn,visible:r=!0,onConfirm:i=v,onClose:a=v,...o})=>(0,D.jsx)(re,{variant:`live`,children:(0,D.jsx)(Qt,{...o,visible:r,rows:e,selected:t,victimAccountMembershipId:n,onConfirm:i,onClose:a})}),L=e=>j(document.body).getByRole(`checkbox`,{name:e}),R={args:{onConfirm:k(),onClose:k()},render:I,play:async()=>{let e=j(document.body);await A(()=>O(e.getByText(`Select transactions`)).toBeVisible()),await O(e.getByText(`Select up to 100 transactions for this report.`)).toBeVisible(),await O(e.getByRole(`checkbox`,{name:`Select all transactions`})).toHaveAttribute(`aria-checked`,`mixed`)}},z={args:{onConfirm:k(),onClose:k()},globals:{viewport:{value:`mobile1`,isRotated:!1}},render:I,play:async({args:e,userEvent:t})=>{let n=j(document.body);await A(()=>O(n.getByText(`REWE`)).toBeVisible()),await O(n.queryByRole(`checkbox`,{name:`Select all transactions`})).toBeNull(),await t.click(L(`Select Lidl, €9,434.69, 03/11/2026`)),await t.click(n.getByRole(`button`,{name:`Confirm selection`})),await O(e.onConfirm).toHaveBeenCalledWith([...mn,F.transaction])}},B={args:{rows:[],selected:[],loading:!0},render:I},V={args:{rows:[N,P,F],loading:!0,hasMore:!0},parameters:{a11y:{test:`off`}},render:I},H=e=>M(e,`CardOutDebit`,`Auchan`,`12.00`,`2026-10-21T12:00:00.000Z`,rn),hn=[[H(`page-1`)],[H(`page-2`)],[H(`page-3`)],[H(`page-4`)],[N]],gn=({pages:e})=>{let[t,n]=(0,E.useState)(1),r=(0,E.useCallback)(()=>n(t=>Math.min(t+1,e.length)),[e]);return I({rows:e.slice(0,t).flat(),selected:[],hasMore:t<e.length,onEndReached:r})},U={parameters:{a11y:{test:`off`}},render:()=>(0,D.jsx)(gn,{pages:hn}),play:async({userEvent:e})=>{let t=j(document.body),n=await t.findByRole(`button`,{name:`Load more transactions`});await A(()=>O(t.getByText(`No transactions found yet`)).toBeVisible()),await O(t.queryByText(`REWE`)).toBeNull(),await e.click(n),await A(()=>O(t.getByText(`REWE`)).toBeVisible()),await O(t.queryByText(`No transactions found yet`)).toBeNull(),await O(t.queryByRole(`button`,{name:`Load more transactions`})).toBeNull(),await O(t.queryByText(`Auchan`)).toBeNull()}},_n=(e,t)=>M(e,`SepaCreditTransferOut`,t,`10.00`,`2026-09-01T12:00:00.000Z`),vn=[Array.from({length:20},(e,t)=>_n(`long-${t}`,`Shop ${t}`)),[H(`long-page-2`)],[H(`long-page-3`)],[_n(`long-last`,`Last shop`)]],W={parameters:{a11y:{test:`off`}},render:()=>(0,D.jsx)(gn,{pages:vn}),play:async()=>{let e=j(document.body);await A(()=>O(e.getByText(`Shop 0`)).toBeVisible()),await O(e.queryByText(`Last shop`)).toBeNull(),e.getByText(`Shop 19`).scrollIntoView(),await A(()=>O(e.getByText(`Last shop`)).toBeInTheDocument())}},G={args:{rows:[N],selected:[],hasMore:!1,onEndReached:k()},parameters:{a11y:{test:`off`}},render:I,play:async({args:e})=>{let t=j(document.body);await A(()=>O(t.getByText(`REWE`)).toBeVisible()),await O(e.onEndReached).not.toHaveBeenCalled()}},K={args:{rows:[sn],selected:[]},render:I,play:async()=>{let e=j(document.body);await A(()=>O(e.getByText(`No transactions to report`)).toBeVisible()),await O(e.queryByText(`Auchan`)).toBeNull()}},q={args:{},parameters:{a11y:{test:`off`}},render:I,play:async()=>{let e=j(document.body);await A(()=>O(e.getByText(`Edeka`)).toBeVisible()),await O(e.getByText(`Decathlon`)).toBeVisible(),await O(e.getByText(`REWE`)).toBeVisible(),await O(e.queryByText(`Auchan`)).toBeNull(),await O(e.getAllByRole(`checkbox`)).toHaveLength(10)}},yn={args:{victimAccountMembershipId:rn,selected:[]},parameters:{a11y:{test:`off`}},render:I,play:async()=>{let e=j(document.body);await A(()=>O(e.getByText(`Auchan`)).toBeVisible()),await O(e.getByText(`REWE`)).toBeVisible(),await O(e.queryByText(`Edeka`)).toBeNull(),await O(e.queryByText(`Decathlon`)).toBeNull()}},bn={args:{rows:[N,fn],selected:[],onConfirm:k()},parameters:{a11y:{test:`off`}},render:I,play:async({args:e,userEvent:t})=>{let n=j(document.body);await A(()=>O(n.getByText(`REWE`)).toBeVisible()),await O(n.queryByText(`Zara`)).toBeNull(),await t.click(L(`Select all transactions`)),await t.click(n.getByRole(`button`,{name:`Confirm selection`})),await O(e.onConfirm).toHaveBeenCalledWith([N.transaction])}},xn={args:{},parameters:{a11y:{test:`off`}},render:I,play:async()=>{let e=j(document.body);await A(()=>O(e.getByText(`€3,668.74`)).toBeVisible()),await O(L(`Select REWE, €3,010.99, 04/11/2026`)).toHaveAttribute(`aria-checked`,`true`),await O(L(`Select Edeka, €657.75, 04/11/2026`)).toHaveAttribute(`aria-checked`,`true`),await O(L(`Select Lidl, €9,434.69, 03/11/2026`)).toHaveAttribute(`aria-checked`,`false`),await O(e.getByText(`2`)).toBeVisible()}},Sn={args:{onConfirm:k()},parameters:{a11y:{test:`off`}},render:I,play:async({args:e,userEvent:t})=>{let n=j(document.body),r=await n.findByRole(`checkbox`,{name:`Select Lidl, €9,434.69, 03/11/2026`});await t.click(r),await O(r).toHaveAttribute(`aria-checked`,`true`),await A(()=>O(n.getByText(`€13,103.43`)).toBeVisible()),await O(n.getByText(`3`)).toBeVisible(),await t.click(L(`Select REWE, €3,010.99, 04/11/2026`)),await A(()=>O(n.getByText(`€10,092.44`)).toBeVisible()),await O(n.getByText(`2`)).toBeVisible(),await O(e.onConfirm).not.toHaveBeenCalled(),await t.click(n.getByRole(`button`,{name:`Confirm selection`})),await O(e.onConfirm).toHaveBeenCalledTimes(1),await O(e.onConfirm).toHaveBeenCalledWith([P.transaction,F.transaction])}},Cn={args:{onConfirm:k(),rows:[N,P,F,sn]},parameters:{a11y:{test:`off`}},render:I,play:async({args:e,userEvent:t})=>{let n=j(document.body),r=await n.findByRole(`checkbox`,{name:`Select all transactions`});await t.click(r),await O(r).toHaveAttribute(`aria-checked`,`true`),await A(()=>O(n.getByText(`€13,103.43`)).toBeVisible()),await t.click(n.getByRole(`button`,{name:`Confirm selection`})),await O(e.onConfirm).toHaveBeenLastCalledWith([N.transaction,P.transaction,F.transaction]),await t.click(r),await O(r).toHaveAttribute(`aria-checked`,`false`),await A(()=>O(n.getByText(`€0.00`)).toBeVisible()),await t.click(n.getByRole(`button`,{name:`Confirm selection`})),await O(e.onConfirm).toHaveBeenLastCalledWith([])}},wn={args:{onConfirm:k(),rows:[N,F],selected:[dn.transaction,N.transaction]},parameters:{a11y:{test:`off`}},render:I,play:async({args:e,userEvent:t})=>{let n=j(document.body);await A(()=>O(n.getByText(`€11,576.21`)).toBeVisible()),await t.click(L(`Select REWE, €3,010.99, 04/11/2026`)),await t.click(L(`Select Lidl, €9,434.69, 03/11/2026`)),await t.click(n.getByRole(`button`,{name:`Confirm selection`})),await O(e.onConfirm).toHaveBeenCalledWith([dn.transaction,F.transaction])}},Tn={args:{onConfirm:k(),onClose:k()},parameters:{a11y:{test:`off`}},render:I,play:async({args:e,userEvent:t})=>{let n=j(document.body);await t.click(await n.findByRole(`checkbox`,{name:`Select Lidl, €9,434.69, 03/11/2026`})),await t.click(n.getByRole(`button`,{name:`Close`})),await O(e.onClose).toHaveBeenCalledTimes(1),await t.keyboard(`{Escape}`),await O(e.onClose).toHaveBeenCalledTimes(2),await O(e.onConfirm).not.toHaveBeenCalled()}},En=({onNext:e})=>(0,D.jsx)(re,{variant:`live`,children:(0,D.jsx)(Ue,{activeStep:`Transactions`,detailsSteps:[],children:(0,D.jsx)(tt,{values:{transactions:mn},onNext:e,onPrevious:v,renderPicker:e=>(0,D.jsx)(Qt,{...e,rows:pn,victimAccountMembershipId:nn})})})}),J={args:{onNext:k()},parameters:{a11y:{test:`off`}},render:e=>(0,D.jsx)(En,{...e}),play:async({args:e,canvas:t,userEvent:n})=>{let r=j(document.body);await n.click(t.getByRole(`button`,{name:`Select transactions`})),await n.click(await r.findByRole(`checkbox`,{name:/^Select Lidl/})),await n.click(r.getByRole(`button`,{name:`Close`})),await A(()=>O(r.queryByRole(`checkbox`,{name:/^Select Lidl/})).toBeNull()),await O(t.queryByText(`Lidl`)).toBeNull(),await n.click(t.getByRole(`button`,{name:`Select transactions`})),await O(await r.findByRole(`checkbox`,{name:/^Select Lidl/})).toHaveAttribute(`aria-checked`,`false`),await n.click(r.getByRole(`checkbox`,{name:/^Select Lidl/})),await n.click(r.getByRole(`checkbox`,{name:/^Select REWE/})),await n.click(r.getByRole(`button`,{name:`Confirm selection`})),await A(()=>O(r.queryByRole(`button`,{name:`Confirm selection`})).toBeNull()),await O(await t.findByText(`Lidl`)).toBeVisible(),await O(t.queryByText(`REWE`)).toBeNull(),await n.click(t.getByRole(`button`,{name:`Continue`})),await O(e.onNext).toHaveBeenCalledWith({transactions:[P.transaction,F.transaction]})}},Dn=Array.from({length:102},(e,t)=>_n(`many-${t}`,`Shop ${t+1}`)),Y=`You can report up to 100 transactions at a time.`,X={args:{onConfirm:k(),rows:Dn,selected:Dn.map(({transaction:e})=>e)},render:I,play:async({args:e,userEvent:t})=>{let n=j(document.body),r=await n.findByRole(`button`,{name:`Confirm selection`});await A(()=>O(n.getByText(`${Y} Remove 2 to continue.`)).toBeVisible()),await O(n.getByRole(`alert`)).toHaveTextContent(`${Y} Remove 2 to continue.`),await O(r).toBeDisabled();let i=getComputedStyle(n.getByText(`102`)).color;await t.click(r),await O(e.onConfirm).not.toHaveBeenCalled(),await t.click(L(`Select Shop 1, €10.00, 01/09/2026`)),await O(n.getByText(`${Y} Remove 1 to continue.`)).toBeVisible(),await O(r).toBeDisabled(),await t.click(L(`Select Shop 2, €10.00, 01/09/2026`)),await O(n.queryByRole(`alert`)).toBeNull(),await O(r).toBeEnabled(),await O(getComputedStyle(n.getByText(`100`)).color).not.toBe(i),await t.click(r),await O(e.onConfirm).toHaveBeenCalledWith(Dn.slice(2).map(({transaction:e})=>e))}},On={args:X.args,globals:{viewport:{value:`mobile1`,isRotated:!1}},render:I,play:async()=>{let e=j(document.body);await A(()=>O(e.getByText(`${Y} Remove 2 to continue.`)).toBeVisible()),await O(e.getByRole(`button`,{name:`Confirm selection`})).toBeDisabled()}},kn={args:{onConfirm:k(),rows:Dn,selected:[]},parameters:{a11y:{test:`off`}},render:I,play:async({userEvent:e})=>{let t=j(document.body),n=await t.findByRole(`button`,{name:`Confirm selection`});await O(n).toBeEnabled(),await e.click(await t.findByRole(`checkbox`,{name:`Select all transactions`})),await O(t.getByText(`${Y} Remove 2 to continue.`)).toBeVisible(),await O(n).toBeDisabled()}},An={args:{onConfirm:k(),rows:[N,F],selected:Dn.slice(0,100).map(({transaction:e})=>e)},parameters:{a11y:{test:`off`}},render:I,play:async({userEvent:e})=>{let t=j(document.body),n=await t.findByRole(`button`,{name:`Confirm selection`});await A(()=>O(t.getByText(`REWE`)).toBeVisible()),await O(n).toBeEnabled(),await O(t.queryByText(Y,{exact:!1})).toBeNull(),await e.click(L(`Select REWE, €3,010.99, 04/11/2026`)),await O(t.getByText(`${Y} Remove 1 to continue.`)).toBeVisible(),await O(n).toBeDisabled(),await e.click(L(`Select REWE, €3,010.99, 04/11/2026`)),await O(t.queryByRole(`alert`)).toBeNull(),await O(n).toBeEnabled()}},jn=({transaction:e},{search:t,amount:n,types:r,...i})=>{let{isAfterExecutionDate:a,isBeforeExecutionDate:o}=Tt(i),s=t?.toLowerCase();return(s==null||e.counterparty.toLowerCase().includes(s)||e.id.includes(s))&&(n==null||Number(e.amount.value)===Number(n))&&(r==null||r.includes(e.type))&&(a==null||e.executionDate>=a)&&(o==null||e.executionDate<o)},Z=({rows:e=pn,onFiltersChange:t,...n})=>{let[r,i]=(0,E.useState)({});return I({...n,rows:e.filter(e=>jn(e,r)),onFiltersChange:e=>{i(e),t?.(e)}})},Q={onConfirm:k(),onClose:k(),onFiltersChange:k()},Mn={args:Q,render:e=>(0,D.jsx)(Z,{...e}),play:async()=>{let e=j(document.body);await A(()=>O(e.getByRole(`button`,{name:`Start date`})).toBeVisible()),await O(e.getByRole(`button`,{name:`End date`})).toBeVisible(),await O(e.getByRole(`button`,{name:`Amount`})).toBeVisible(),await O(e.getByRole(`button`,{name:`Payment method`})).toBeVisible(),await O(e.getByRole(`searchbox`,{name:`Search`})).toBeVisible()}},Nn={args:Q,globals:{viewport:{value:`mobile1`,isRotated:!1}},render:e=>(0,D.jsx)(Z,{...e}),play:async()=>{let e=j(document.body);await A(()=>O(e.getByRole(`button`,{name:`Start date`})).toBeVisible()),await O(e.getByRole(`searchbox`,{name:`Search`})).toBeVisible()}},Pn={args:Q,render:e=>(0,D.jsx)(Z,{...e}),play:async({args:e,userEvent:t})=>{let n=j(document.body);await A(()=>O(n.getByText(`REWE`)).toBeVisible()),await t.click(n.getByRole(`button`,{name:`Payment method`})),await t.click(await n.findByRole(`checkbox`,{name:`Internal transfer`})),await O(e.onFiltersChange).toHaveBeenLastCalledWith({types:[`InternalCreditTransferOut`]}),await t.click(n.getByRole(`checkbox`,{name:`Card`})),await O(e.onFiltersChange).toHaveBeenLastCalledWith({types:[`CardOutDebit`,`InternalCreditTransferOut`]}),await O(e.onFiltersChange).toHaveBeenCalledTimes(2),await A(()=>O(n.queryByText(`REWE`)).toBeNull()),await O(n.getByText(`Edeka`)).toBeVisible(),await O(n.getByText(`Carrefour`)).toBeVisible(),await O(n.getByText(`Card, Internal transfer`)).toBeVisible(),await t.click(n.getByRole(`checkbox`,{name:`Card`})),await O(e.onFiltersChange).toHaveBeenLastCalledWith({types:[`InternalCreditTransferOut`]})}},Fn={args:Q,parameters:{a11y:{test:`off`}},render:e=>(0,D.jsx)(Z,{...e}),play:async({args:e,userEvent:t})=>{let n=j(document.body);await A(()=>O(n.getByText(`REWE`)).toBeVisible()),await t.click(n.getByRole(`button`,{name:`Amount`}));let r=await n.findByRole(`textbox`,{name:`Amount`});await t.type(r,`abc`),await t.click(n.getByRole(`button`,{name:`Apply`})),await O(n.getByText(`Enter a valid amount.`)).toBeVisible(),await O(e.onFiltersChange).not.toHaveBeenCalled(),await t.clear(r),await t.type(r,`657,75`),await t.click(n.getByRole(`button`,{name:`Apply`})),await O(e.onFiltersChange).toHaveBeenCalledWith({amount:`657.75`}),await O(e.onFiltersChange).toHaveBeenCalledTimes(1),await A(()=>O(n.queryByText(`REWE`)).toBeNull()),await O(n.getByText(`Edeka`)).toBeVisible()}},In={args:Q,parameters:{a11y:{test:`off`}},render:e=>(0,D.jsx)(Z,{...e}),play:async({args:e,userEvent:t})=>{let n=j(document.body);await A(()=>O(n.getByText(`REWE`)).toBeVisible()),await t.click(n.getByRole(`button`,{name:`Start date`})),await t.type(await n.findByRole(`textbox`,{name:`Start date`}),`03112026`),await t.click(n.getByRole(`button`,{name:`Apply`})),await O(e.onFiltersChange).toHaveBeenLastCalledWith({fromDate:`2026-11-03`}),await A(()=>O(n.queryByText(`IKEA`)).toBeNull()),await O(n.getByText(`Lidl`)).toBeVisible(),await t.click(n.getByRole(`button`,{name:`End date`}));let r=await n.findByRole(`textbox`,{name:`End date`});await t.type(r,`02112026`),await t.click(n.getByRole(`button`,{name:`Apply`})),await O(n.getByText(`The start date must be on or before the end date.`)).toBeVisible(),await O(e.onFiltersChange).toHaveBeenCalledTimes(1),await t.clear(r),await t.type(r,`03112026`),await t.click(n.getByRole(`button`,{name:`Apply`})),await O(e.onFiltersChange).toHaveBeenLastCalledWith({fromDate:`2026-11-03`,toDate:`2026-11-03`}),await A(()=>O(n.queryByText(`REWE`)).toBeNull()),await O(n.getByText(`Lidl`)).toBeVisible(),await t.click(n.getByRole(`button`,{name:`Clear the filter: End date`})),await O(e.onFiltersChange).toHaveBeenLastCalledWith({fromDate:`2026-11-03`}),await t.click(n.getByRole(`button`,{name:`End date`})),await O(await n.findByRole(`textbox`,{name:`End date`})).toHaveValue(``),await t.click(n.getByRole(`button`,{name:`Apply`})),await A(()=>O(n.queryByRole(`textbox`,{name:`End date`})).toBeNull()),await O(e.onFiltersChange).toHaveBeenCalledTimes(3)}},Ln={args:Q,parameters:{a11y:{test:`off`}},render:e=>(0,D.jsx)(Z,{...e}),play:async({args:e,userEvent:t})=>{let n=j(document.body);await A(()=>O(n.getByText(`REWE`)).toBeVisible());let r=async e=>{await t.click(n.getByRole(`button`,{name:`Payment method`})),await t.click(await n.findByRole(`checkbox`,{name:e})),await t.keyboard(`{Escape}`),await A(()=>O(n.queryByRole(`checkbox`,{name:e})).toBeNull())},i=async()=>{await t.click(n.getByRole(`button`,{name:`Amount`})),await t.type(await n.findByRole(`textbox`,{name:`Amount`}),`12{Enter}`)};await r(`Card`),await i(),await O(e.onFiltersChange).toHaveBeenLastCalledWith({amount:`12`,types:[`CardOutDebit`]}),await t.click(n.getByRole(`button`,{name:`Clear the filter: Amount`})),await O(e.onFiltersChange).toHaveBeenLastCalledWith({types:[`CardOutDebit`]}),await i(),await t.type(n.getByRole(`searchbox`,{name:`Search`}),`edeka`),await A(()=>O(e.onFiltersChange).toHaveBeenLastCalledWith({search:`edeka`,amount:`12`,types:[`CardOutDebit`]})),await t.click(n.getByRole(`button`,{name:`Clear the filter: Amount`})),await O(e.onFiltersChange).toHaveBeenLastCalledWith({search:`edeka`,types:[`CardOutDebit`]}),await O(n.getByRole(`button`,{name:`Amount`})).toHaveFocus(),await t.click(n.getByRole(`button`,{name:`Clear the filter: Payment method`})),await O(e.onFiltersChange).toHaveBeenLastCalledWith({search:`edeka`}),await t.click(n.getByRole(`button`,{name:`Clear the search`})),await O(e.onFiltersChange).toHaveBeenLastCalledWith({}),await A(()=>O(n.getByText(`REWE`)).toBeVisible())}},Rn={args:Q,parameters:{a11y:{test:`off`}},render:e=>(0,D.jsx)(Z,{...e}),play:async({args:e,userEvent:t})=>{let n=j(document.body);await A(()=>O(n.getByText(`REWE`)).toBeVisible()),await t.type(n.getByRole(`searchbox`,{name:`Search`}),` lidl `),await O(e.onFiltersChange).not.toHaveBeenCalled(),await A(()=>O(e.onFiltersChange).toHaveBeenCalledWith({search:`lidl`})),await O(e.onFiltersChange).toHaveBeenCalledTimes(1),await A(()=>O(n.queryByText(`REWE`)).toBeNull()),await O(n.getByText(`Lidl`)).toBeVisible()}},zn={args:Q,parameters:{a11y:{test:`off`}},render:e=>(0,D.jsx)(Z,{...e}),play:async({userEvent:e})=>{let t=j(document.body);await A(()=>O(t.getByText(`REWE`)).toBeVisible()),await e.type(t.getByRole(`searchbox`,{name:`Search`}),`nothing`),await A(()=>O(t.getByText(`No transactions match these filters`)).toBeVisible()),await O(t.getByRole(`searchbox`,{name:`Search`})).toBeVisible()}},Bn={args:Q,parameters:{a11y:{test:`off`}},render:e=>(0,D.jsx)(Z,{...e}),play:async({args:e,userEvent:t})=>{let n=j(document.body);await A(()=>O(n.getByText(`REWE`)).toBeVisible()),await t.click(n.getByRole(`button`,{name:`Payment method`})),await t.click(await n.findByRole(`checkbox`,{name:`Internal transfer`})),await t.keyboard(`{Escape}`),await A(()=>O(n.queryByText(`REWE`)).toBeNull()),await O(n.getByText(`€3,668.74`)).toBeVisible(),await t.click(L(`Select Carrefour, €7,618.04, 28/10/2026`)),await O(n.getByText(`€11,286.78`)).toBeVisible(),await t.click(n.getByRole(`button`,{name:`Confirm selection`})),await O(e.onConfirm).toHaveBeenCalledWith([...mn,on.transaction])}},Vn=e=>{let[t,n]=(0,E.useState)(!1);return(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(le,{color:`live`,size:`small`,style:tn.button,onPress:()=>n(!0),children:`Open`}),I({...e,visible:t,onConfirm:()=>n(!1),onClose:()=>n(!1)})]})},Hn={parameters:{a11y:{test:`off`}},render:e=>(0,D.jsx)(Vn,{...e})},Un=({onFiltersChange:e})=>{let[t,n]=(0,E.useState)({});return(0,D.jsx)(Vn,{rows:pn.filter(e=>jn(e,t)),onFiltersChange:t=>{n(t),e?.(t)}})},Wn={args:{onFiltersChange:k()},parameters:{a11y:{test:`off`}},render:e=>(0,D.jsx)(Un,{...e}),play:async({args:e,canvas:t,userEvent:n})=>{let r=j(document.body);await n.click(t.getByRole(`button`,{name:`Open`}));let i=await r.findByRole(`searchbox`,{name:`Search`});await A(()=>O(i.closest(`[role="dialog"]`)?.contains(document.activeElement)).toBe(!0)),await n.type(i,`lidl`),await A(()=>O(i).toHaveValue(`lidl`)),await A(()=>O(e.onFiltersChange).toHaveBeenLastCalledWith({search:`lidl`}),{timeout:3e3}),await A(()=>O(r.queryByText(`REWE`)).toBeNull()),await n.click(r.getByRole(`button`,{name:`Close`})),await O(e.onFiltersChange).toHaveBeenLastCalledWith({}),await A(()=>O(r.queryByText(`Lidl`)).toBeNull(),{timeout:3e3}),await n.click(t.getByRole(`button`,{name:`Open`})),await A(()=>O(r.getByText(`REWE`)).toBeVisible(),{timeout:3e3}),await O(r.getByRole(`searchbox`,{name:`Search`})).toHaveValue(``),await O(e.onFiltersChange).toHaveBeenCalledTimes(2),await n.type(r.getByRole(`searchbox`,{name:`Search`}),`ikea`),await new Promise(e=>setTimeout(e,250)),await n.click(r.getByRole(`button`,{name:`Close`})),await new Promise(e=>setTimeout(e,600)),await O(e.onFiltersChange).toHaveBeenLastCalledWith({}),await n.click(t.getByRole(`button`,{name:`Open`})),await A(()=>O(r.getByText(`REWE`)).toBeVisible(),{timeout:3e3}),await O(r.getByRole(`searchbox`,{name:`Search`})).toHaveValue(``)}},Gn=()=>{let[e,t]=(0,E.useState)(1),n=(0,E.useCallback)(()=>t(e=>Math.min(e+1,hn.length)),[]);return I({rows:hn.slice(0,e).flat(),selected:[],hasMore:e<hn.length,onEndReached:n,onFiltersChange:v})},$={parameters:{a11y:{test:`off`}},render:()=>(0,D.jsx)(Gn,{}),play:async({userEvent:e})=>{let t=j(document.body);await t.findByRole(`button`,{name:`Load more transactions`}),await e.click(t.getByRole(`button`,{name:`Amount`})),await e.type(await t.findByRole(`textbox`,{name:`Amount`}),`12{Enter}`),await A(()=>O(t.getByText(`REWE`)).toBeVisible()),await O(t.queryByRole(`button`,{name:`Load more transactions`})).toBeNull()}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    onConfirm: fn(),
    onClose: fn()
  },
  render,
  play: async () => {
    const modal = within(document.body);
    await waitFor(() => expect(modal.getByText("Select transactions")).toBeVisible());
    await expect(modal.getByText(\`Select up to \${MAX_TRANSACTIONS} transactions for this report.\`)).toBeVisible();
    await expect(modal.getByRole("checkbox", {
      name: "Select all transactions"
    })).toHaveAttribute("aria-checked", "mixed");
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    rows: [],
    selected: [],
    loading: true
  },
  render
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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
}`,...V.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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

    // The modal may still be fading in.
    await waitFor(() => expect(modal.getByText("No transactions found yet")).toBeVisible());
    await expect(modal.queryByText("REWE")).toBeNull();
    await userEvent.click(loadMore);
    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible());
    await expect(modal.queryByText("No transactions found yet")).toBeNull();
    await expect(modal.queryByRole("button", {
      name: "Load more transactions"
    })).toBeNull();
    await expect(modal.queryByText("Auchan")).toBeNull();
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
    await waitFor(() => expect(modal.getByText("Edeka")).toBeVisible());
    await expect(modal.getByText("Decathlon")).toBeVisible();
    await expect(modal.getByText("REWE")).toBeVisible();
    await expect(modal.queryByText("Auchan")).toBeNull();
    await expect(modal.getAllByRole("checkbox")).toHaveLength(10);
  }
}`,...q.parameters?.docs?.source}}},yn.parameters={...yn.parameters,docs:{...yn.parameters?.docs,source:{originalSource:`{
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
}`,...yn.parameters?.docs?.source}}},bn.parameters={...bn.parameters,docs:{...bn.parameters?.docs,source:{originalSource:`{
  args: {
    rows: [rewe, zara],
    selected: [],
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
    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible());
    await expect(modal.queryByText("Zara")).toBeNull();
    await userEvent.click(getRowCheckbox("Select all transactions"));
    await userEvent.click(modal.getByRole("button", {
      name: "Confirm selection"
    }));
    await expect(args.onConfirm).toHaveBeenCalledWith([rewe.transaction]);
  }
}`,...bn.parameters?.docs?.source}}},xn.parameters={...xn.parameters,docs:{...xn.parameters?.docs,source:{originalSource:`{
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
}`,...xn.parameters?.docs?.source}}},Sn.parameters={...Sn.parameters,docs:{...Sn.parameters?.docs,source:{originalSource:`{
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
    const lidlCheckbox = await modal.findByRole("checkbox", {
      name: "Select Lidl, €9,434.69, 03/11/2026"
    });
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
}`,...Sn.parameters?.docs?.source}}},Cn.parameters={...Cn.parameters,docs:{...Cn.parameters?.docs,source:{originalSource:`{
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
    const selectAll = await modal.findByRole("checkbox", {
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
}`,...Cn.parameters?.docs?.source}}},wn.parameters={...wn.parameters,docs:{...wn.parameters?.docs,source:{originalSource:`{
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
}`,...wn.parameters?.docs?.source}}},Tn.parameters={...Tn.parameters,docs:{...Tn.parameters?.docs,source:{originalSource:`{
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
    await userEvent.click(await modal.findByRole("checkbox", {
      name: "Select Lidl, €9,434.69, 03/11/2026"
    }));
    await userEvent.click(modal.getByRole("button", {
      name: "Close"
    }));
    await expect(args.onClose).toHaveBeenCalledTimes(1);
    await userEvent.keyboard("{Escape}");
    await expect(args.onClose).toHaveBeenCalledTimes(2);
    await expect(args.onConfirm).not.toHaveBeenCalled();
  }
}`,...Tn.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    onConfirm: fn(),
    rows: manyRows,
    selected: manyRows.map(({
      transaction
    }) => transaction)
  },
  render,
  play: async ({
    args,
    userEvent
  }) => {
    const modal = within(document.body);
    const confirm = await modal.findByRole("button", {
      name: "Confirm selection"
    });
    await waitFor(() => expect(modal.getByText(\`\${LIMIT_MESSAGE} Remove 2 to continue.\`)).toBeVisible());
    await expect(modal.getByRole("alert")).toHaveTextContent(\`\${LIMIT_MESSAGE} Remove 2 to continue.\`);
    await expect(confirm).toBeDisabled();
    const overLimitColor = getComputedStyle(modal.getByText(String(MAX_TRANSACTIONS + 2))).color;
    await userEvent.click(confirm);
    await expect(args.onConfirm).not.toHaveBeenCalled();
    await userEvent.click(getRowCheckbox("Select Shop 1, €10.00, 01/09/2026"));
    await expect(modal.getByText(\`\${LIMIT_MESSAGE} Remove 1 to continue.\`)).toBeVisible();
    await expect(confirm).toBeDisabled();
    await userEvent.click(getRowCheckbox("Select Shop 2, €10.00, 01/09/2026"));
    await expect(modal.queryByRole("alert")).toBeNull();
    await expect(confirm).toBeEnabled();
    // The count is no longer in the colour of an error.
    await expect(getComputedStyle(modal.getByText(String(MAX_TRANSACTIONS))).color).not.toBe(overLimitColor);
    await userEvent.click(confirm);
    await expect(args.onConfirm).toHaveBeenCalledWith(manyRows.slice(2).map(({
      transaction
    }) => transaction));
  }
}`,...X.parameters?.docs?.source}}},On.parameters={...On.parameters,docs:{...On.parameters?.docs,source:{originalSource:`{
  args: OverLimit.args,
  globals: {
    viewport: {
      value: "mobile1",
      isRotated: false
    }
  },
  render,
  play: async () => {
    const modal = within(document.body);
    await waitFor(() => expect(modal.getByText(\`\${LIMIT_MESSAGE} Remove 2 to continue.\`)).toBeVisible());
    await expect(modal.getByRole("button", {
      name: "Confirm selection"
    })).toBeDisabled();
  }
}`,...On.parameters?.docs?.source}}},kn.parameters={...kn.parameters,docs:{...kn.parameters?.docs,source:{originalSource:`{
  args: {
    onConfirm: fn(),
    rows: manyRows,
    selected: []
  },
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render,
  play: async ({
    userEvent
  }) => {
    const modal = within(document.body);
    const confirm = await modal.findByRole("button", {
      name: "Confirm selection"
    });
    await expect(confirm).toBeEnabled();
    await userEvent.click(await modal.findByRole("checkbox", {
      name: "Select all transactions"
    }));
    await expect(modal.getByText(\`\${LIMIT_MESSAGE} Remove 2 to continue.\`)).toBeVisible();
    await expect(confirm).toBeDisabled();
  }
}`,...kn.parameters?.docs?.source}}},An.parameters={...An.parameters,docs:{...An.parameters?.docs,source:{originalSource:`{
  args: {
    onConfirm: fn(),
    rows: [rewe, lidl],
    selected: manyRows.slice(0, MAX_TRANSACTIONS).map(({
      transaction
    }) => transaction)
  },
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render,
  play: async ({
    userEvent
  }) => {
    const modal = within(document.body);
    const confirm = await modal.findByRole("button", {
      name: "Confirm selection"
    });
    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible());
    await expect(confirm).toBeEnabled();
    await expect(modal.queryByText(LIMIT_MESSAGE, {
      exact: false
    })).toBeNull();
    await userEvent.click(getRowCheckbox("Select REWE, €3,010.99, 04/11/2026"));
    await expect(modal.getByText(\`\${LIMIT_MESSAGE} Remove 1 to continue.\`)).toBeVisible();
    await expect(confirm).toBeDisabled();
    await userEvent.click(getRowCheckbox("Select REWE, €3,010.99, 04/11/2026"));
    await expect(modal.queryByRole("alert")).toBeNull();
    await expect(confirm).toBeEnabled();
  }
}`,...An.parameters?.docs?.source}}},Mn.parameters={...Mn.parameters,docs:{...Mn.parameters?.docs,source:{originalSource:`{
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
}`,...Mn.parameters?.docs?.source}}},Nn.parameters={...Nn.parameters,docs:{...Nn.parameters?.docs,source:{originalSource:`{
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
}`,...Nn.parameters?.docs?.source}}},Pn.parameters={...Pn.parameters,docs:{...Pn.parameters?.docs,source:{originalSource:`{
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
}`,...Pn.parameters?.docs?.source}}},Fn.parameters={...Fn.parameters,docs:{...Fn.parameters?.docs,source:{originalSource:`{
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
}`,...Fn.parameters?.docs?.source}}},In.parameters={...In.parameters,docs:{...In.parameters?.docs,source:{originalSource:`{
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
}`,...In.parameters?.docs?.source}}},Ln.parameters={...Ln.parameters,docs:{...Ln.parameters?.docs,source:{originalSource:`{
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
}`,...Ln.parameters?.docs?.source}}},Rn.parameters={...Rn.parameters,docs:{...Rn.parameters?.docs,source:{originalSource:`{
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
}`,...Rn.parameters?.docs?.source}}},zn.parameters={...zn.parameters,docs:{...zn.parameters?.docs,source:{originalSource:`{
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
}`,...zn.parameters?.docs?.source}}},Bn.parameters={...Bn.parameters,docs:{...Bn.parameters?.docs,source:{originalSource:`{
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
}`,...Bn.parameters?.docs?.source}}},Hn.parameters={...Hn.parameters,docs:{...Hn.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: args => <Opener {...args} />
}`,...Hn.parameters?.docs?.source}}},Wn.parameters={...Wn.parameters,docs:{...Wn.parameters?.docs,source:{originalSource:`{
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
    const search = await modal.findByRole("searchbox", {
      name: "Search"
    });

    // The modal moves the focus inside itself shortly after it opens: typing waits for that,
    // or the focus would leave the search box under the keys.
    await waitFor(() => expect(search.closest('[role="dialog"]')?.contains(document.activeElement)).toBe(true));
    await userEvent.type(search, "lidl");
    await waitFor(() => expect(search).toHaveValue("lidl"));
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
}`,...Wn.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source}}},Kn=`Default.Mobile.Loading.LoadingMore.PagesWithoutRows.SparsePagesAfterLongList.LastPage.NoTransactions.VictimFilter.OtherVictim.ReportedHidden.StartsFromSelection.ToggleRows.SelectAll.KeepsRowsNotListed.Close.InTransactionsStep.OverLimit.OverLimitMobile.SelectAllOverLimit.StepRowsCountInTheLimit.Filters.FiltersMobile.FilterByPaymentMethod.FilterByAmount.FilterByDate.ClearFilters.Search.SearchWithoutMatch.SelectionSurvivesFilters.OpenFromButton.FiltersEndWithThePicker.FiltersRestartPaging`.split(`.`)}))();export{Ln as ClearFilters,Tn as Close,R as Default,Fn as FilterByAmount,In as FilterByDate,Pn as FilterByPaymentMethod,Mn as Filters,Wn as FiltersEndWithThePicker,Nn as FiltersMobile,$ as FiltersRestartPaging,J as InTransactionsStep,wn as KeepsRowsNotListed,G as LastPage,B as Loading,V as LoadingMore,z as Mobile,K as NoTransactions,Hn as OpenFromButton,yn as OtherVictim,X as OverLimit,On as OverLimitMobile,U as PagesWithoutRows,bn as ReportedHidden,Rn as Search,zn as SearchWithoutMatch,Cn as SelectAll,kn as SelectAllOverLimit,Bn as SelectionSurvivesFilters,W as SparsePagesAfterLongList,xn as StartsFromSelection,An as StepRowsCountInTheLimit,Sn as ToggleRows,q as VictimFilter,Kn as __namedExportsOrder,en as default};
//# sourceMappingURL=FraudReportTransactionPicker.stories-CPn6XP6_.js.map