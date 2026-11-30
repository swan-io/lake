import{c as e,i as t}from"./preload-helper-CCSz8wUY.js";import{o as n}from"./iframe-Cd7JetdL.js";import{Bt as r,Dt as i,Et as a,Ft as o,J as s,K as c,St as l,Tt as u,ct as d,g as f,h as p,ht as m,i as h,lt as g,o as _,ot as v,q as y,r as b,s as x,vt as S,wt as C}from"./ScrollView-BjKndbL1.js";import{n as w,t as T}from"./useBoolean-D9k4vhpO.js";import{r as E,t as D}from"./Pressable-33EhxQKV.js";import{n as O,t as k}from"./Separator-DKS3OXCi.js";import{n as A,t as j}from"./Popover-LibqXyll.js";import{n as M,t as N}from"./FlatList-UlabjI4X.js";import{r as P,t as F}from"./string-C_svbhpf.js";import{c as I,d as L}from"./countries-CSP3uDD_.js";import{n as R,t as z}from"./Flag-BsE3iDkw.js";import{n as B,t as V}from"./useDebounce-Cv_21nBL.js";var H,U,W,G,K,q=t((()=>{f(),M(),y(),x(),A(),E(),O(),h(),S(),T(),V(),v(),P(),H=e(n()),a(),L(),R(),U=s(),W=48,G=r.create({trigger:{alignItems:`center`,backgroundColor:m.gray[50],borderColor:m.gray[100],borderTopLeftRadius:l[4],borderTopRightRadius:l[4],borderBottomLeftRadius:l[4],borderBottomRightRadius:l[4],borderWidth:1,flexDirection:`row`,height:40,justifyContent:`center`,outlineStyle:`none`,paddingLeft:C[16],paddingRight:C[12],transitionDuration:`150ms`,transitionProperty:`background-color`},triggerPressed:{backgroundColor:m.gray[100]},triggerErrored:{borderColor:m.negative[500]},triggerDisabled:{borderColor:m.gray[50]},list:{height:230},listDropdown:{width:360},searchIcon:{position:`absolute`,left:16},searchInput:{...u.regular,color:m.gray[700],flexGrow:1,height:W,outlineStyle:`none`,paddingLeft:44},row:{flexDirection:`row`,alignItems:`center`,height:W,paddingHorizontal:16,transitionProperty:`background-color`,transitionDuration:`150ms`},rowHovered:{backgroundColor:m.gray[50]},rowPressed:{backgroundColor:m.gray[100]},rowName:{flexGrow:1}}),K=({value:e,onValueChange:t,countries:n,style:r,disabled:a=!1,readOnly:s=!1,error:l,ariaLabel:u=`Select country`})=>{let f=(0,H.useRef)(null),h=(0,H.useRef)(null),[v,{on:y,off:x}]=w(!1),S=(0,H.useMemo)(()=>n.filter((e,t,n)=>n.indexOf(e)===t).map(e=>I(e)),[n]),[C,T]=(0,H.useState)(S);(0,H.useEffect)(()=>{T(S)},[S]),(0,H.useEffect)(()=>{v&&setTimeout(()=>h.current?.focus(),250)},[v]);let E=B((0,H.useCallback)(e=>{let t=F(e.trim().toLowerCase());if(t===``){T(S);return}let n=S.filter(e=>e.deburr.includes(t)||e.idd.includes(t)||`+${e.idd}`.includes(t));T(n)},[S]),200);return(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)(D,{ref:f,role:`button`,"aria-label":u,disabled:v||a||s,onPress:y,style:({pressed:e})=>[G.trigger,r,!v&&e&&G.triggerPressed,(a||s)&&G.triggerDisabled,g(l)&&G.triggerErrored],children:[(0,U.jsx)(z,{code:e.cca2,width:16}),(0,U.jsx)(b,{width:8}),(0,U.jsxs)(_,{color:m.gray[600],numberOfLines:1,userSelect:`none`,variant:`smallSemibold`,children:[`+`,e.idd]}),(0,U.jsx)(b,{width:8}),(0,U.jsx)(c,{name:`chevron-down-filled`,color:m.gray[600],size:16})]}),(0,U.jsx)(j,{referenceRef:f,visible:v,onDismiss:x,matchReferenceWidth:!1,children:({mode:n})=>(0,U.jsxs)(o,{style:[G.list,n===`dropdown`&&G.listDropdown],children:[(0,U.jsxs)(p,{direction:`row`,alignItems:`center`,children:[(0,U.jsx)(c,{name:`search-filled`,color:m.gray[300],size:18,style:G.searchIcon}),(0,U.jsx)(i,{ref:h,inputMode:`search`,style:G.searchInput,onChangeText:E,onSubmitEditing:()=>{d(C[0])&&(t(C[0]),x())}})]}),(0,U.jsx)(k,{}),(0,U.jsx)(N,{data:C,ItemSeparatorComponent:(0,U.jsx)(k,{}),keyExtractor:e=>e.uid,renderItem:({item:n})=>(0,U.jsxs)(D,{role:`button`,"aria-label":n.name,style:({hovered:e,pressed:t})=>[G.row,e&&G.rowHovered,t&&G.rowPressed],onPress:()=>{t(n),x()},children:[(0,U.jsx)(z,{code:n.cca2,width:16}),(0,U.jsx)(b,{width:12}),(0,U.jsx)(_,{numberOfLines:1,style:G.rowName,userSelect:`none`,variant:`smallRegular`,children:n.name}),n.uid===e.uid&&(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(b,{width:12}),(0,U.jsx)(c,{name:`checkmark-filled`,color:m.positive[500],size:16})]}),(0,U.jsx)(b,{width:12}),(0,U.jsxs)(_,{userSelect:`none`,variant:`smallRegular`,children:[`+`,n.idd]})]})})]})})]})},K.__docgenInfo={description:``,methods:[],displayName:`PhoneCountryPicker`,props:{value:{required:!0,tsType:{name:`Simplify`,elements:[{name:`intersection`,raw:`Pick<(typeof readonlyCountries)[number], "cca2" | "cca3"> & {
  name: string;
  deburr: string;
  idd: string;
  uid: string;
  flag: string;
  isNationality: boolean;
}`,elements:[{name:`Pick`,elements:[{name:`unknown[number]`,raw:`(typeof readonlyCountries)[number]`},{name:`union`,raw:`"cca2" | "cca3"`,elements:[{name:`literal`,value:`"cca2"`},{name:`literal`,value:`"cca3"`}]}],raw:`Pick<(typeof readonlyCountries)[number], "cca2" | "cca3">`},{name:`signature`,type:`object`,raw:`{
  name: string;
  deburr: string;
  idd: string;
  uid: string;
  flag: string;
  isNationality: boolean;
}`,signature:{properties:[{key:`name`,value:{name:`string`,required:!0}},{key:`deburr`,value:{name:`string`,required:!0}},{key:`idd`,value:{name:`string`,required:!0}},{key:`uid`,value:{name:`string`,required:!0}},{key:`flag`,value:{name:`string`,required:!0}},{key:`isNationality`,value:{name:`boolean`,required:!0}}]}}]}],raw:`Simplify<
  Pick<(typeof readonlyCountries)[number], "cca2" | "cca3"> & {
    name: string;
    deburr: string;
    idd: string;
    uid: string;
    flag: string;
    isNationality: boolean;
  }
>`},description:``},onValueChange:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(country: Country) => void`,signature:{arguments:[{type:{name:`Simplify`,elements:[{name:`intersection`,raw:`Pick<(typeof readonlyCountries)[number], "cca2" | "cca3"> & {
  name: string;
  deburr: string;
  idd: string;
  uid: string;
  flag: string;
  isNationality: boolean;
}`,elements:[{name:`Pick`,elements:[{name:`unknown[number]`,raw:`(typeof readonlyCountries)[number]`},{name:`union`,raw:`"cca2" | "cca3"`,elements:[{name:`literal`,value:`"cca2"`},{name:`literal`,value:`"cca3"`}]}],raw:`Pick<(typeof readonlyCountries)[number], "cca2" | "cca3">`},{name:`signature`,type:`object`,raw:`{
  name: string;
  deburr: string;
  idd: string;
  uid: string;
  flag: string;
  isNationality: boolean;
}`,signature:{properties:[{key:`name`,value:{name:`string`,required:!0}},{key:`deburr`,value:{name:`string`,required:!0}},{key:`idd`,value:{name:`string`,required:!0}},{key:`uid`,value:{name:`string`,required:!0}},{key:`flag`,value:{name:`string`,required:!0}},{key:`isNationality`,value:{name:`boolean`,required:!0}}]}}]}],raw:`Simplify<
  Pick<(typeof readonlyCountries)[number], "cca2" | "cca3"> & {
    name: string;
    deburr: string;
    idd: string;
    uid: string;
    flag: string;
    isNationality: boolean;
  }
>`},name:`country`}],return:{name:`void`}}},description:``},countries:{required:!0,tsType:{name:`Array`,elements:[{name:`Simplify["cca3"]`,raw:`Country["cca3"]`}],raw:`CountryCCA3[]`},description:``},style:{required:!1,tsType:{name:`StyleProp`,elements:[{name:`ViewStyle`}],raw:`StyleProp<ViewStyle>`},description:``},disabled:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},readOnly:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},error:{required:!1,tsType:{name:`string`},description:``},ariaLabel:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`"Select country"`,computed:!1}}}}}));export{q as n,K as t};
//# sourceMappingURL=PhoneCountryPicker-CKuGSsE7.js.map