import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{s as t}from"./iframe-jgZeu1hD.js";import{J as n,K as r,Ot as i,St as a,Tt as o,ct as s,g as c,h as l,ht as u,i as d,kt as f,lt as p,o as m,on as h,ot as g,q as _,r as v,s as y,sn as b,vt as x,wt as S}from"./ScrollView-CZhJy9fb.js";import{i as C,n as w,r as T,t as E}from"./FlatList-RUFhx86_.js";import{n as D,t as O}from"./useBoolean-CestT2IO.js";import{r as k,t as A}from"./Pressable-x4-SxreL.js";import{n as j,t as M}from"./Separator-B_f702Rg.js";import{n as N,t as P}from"./Popover-CdoW0iv5.js";import{r as F,t as I}from"./string-BGAbks2o.js";import{c as L,d as R}from"./countries-BMQ_n1RL.js";import{n as z,t as B}from"./Flag-D-p3Sysi.js";import{n as V,t as H}from"./useDebounce-DnrkMkSy.js";var U,W,G,K,q;function J(){return(J=e((()=>{c(),w(),_(),y(),N(),k(),j(),d(),x(),O(),H(),g(),F(),U=t(),h(),C(),f(),R(),z(),W=n(),G=48,K=b.create({trigger:{alignItems:`center`,backgroundColor:u.gray[50],borderColor:u.gray[100],borderTopLeftRadius:a[4],borderTopRightRadius:a[4],borderBottomLeftRadius:a[4],borderBottomRightRadius:a[4],borderWidth:1,flexDirection:`row`,height:40,justifyContent:`center`,outlineStyle:`none`,paddingLeft:S[16],paddingRight:S[12],transitionDuration:`150ms`,transitionProperty:`background-color`},triggerPressed:{backgroundColor:u.gray[100]},triggerErrored:{borderColor:u.negative[500]},triggerDisabled:{borderColor:u.gray[50]},list:{height:230},listDropdown:{width:360},searchIcon:{position:`absolute`,left:16},searchInput:{...o.regular,color:u.gray[700],flexGrow:1,height:G,outlineStyle:`none`,paddingLeft:44},row:{flexDirection:`row`,alignItems:`center`,height:G,paddingHorizontal:16,transitionProperty:`background-color`,transitionDuration:`150ms`},rowHovered:{backgroundColor:u.gray[50]},rowPressed:{backgroundColor:u.gray[100]},rowName:{flexGrow:1}}),q=({value:e,onValueChange:t,countries:n,style:a,disabled:o=!1,readOnly:c=!1,error:d,ariaLabel:f=`Select country`})=>{let h=(0,U.useRef)(null),g=(0,U.useRef)(null),[_,{on:y,off:b}]=D(!1),x=(0,U.useMemo)(()=>n.filter((e,t,n)=>n.indexOf(e)===t).map(e=>L(e)),[n]),[S,C]=(0,U.useState)(x);(0,U.useEffect)(()=>{C(x)},[x]),(0,U.useEffect)(()=>{_&&setTimeout(()=>g.current?.focus(),250)},[_]);let w=V((0,U.useCallback)(e=>{let t=I(e.trim().toLowerCase());if(t===``){C(x);return}let n=x.filter(e=>e.deburr.includes(t)||e.idd.includes(t)||`+${e.idd}`.includes(t));C(n)},[x]),200);return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(A,{ref:h,role:`button`,"aria-label":f,disabled:_||o||c,onPress:y,style:({pressed:e})=>[K.trigger,a,!_&&e&&K.triggerPressed,(o||c)&&K.triggerDisabled,p(d)&&K.triggerErrored],children:[(0,W.jsx)(B,{code:e.cca2,width:16}),(0,W.jsx)(v,{width:8}),(0,W.jsxs)(m,{color:u.gray[600],numberOfLines:1,userSelect:`none`,variant:`smallSemibold`,children:[`+`,e.idd]}),(0,W.jsx)(v,{width:8}),(0,W.jsx)(r,{name:`chevron-down-filled`,color:u.gray[600],size:16})]}),(0,W.jsx)(P,{referenceRef:h,visible:_,onDismiss:b,matchReferenceWidth:!1,children:({mode:n})=>(0,W.jsxs)(i,{style:[K.list,n===`dropdown`&&K.listDropdown],children:[(0,W.jsxs)(l,{direction:`row`,alignItems:`center`,children:[(0,W.jsx)(r,{name:`search-filled`,color:u.gray[300],size:18,style:K.searchIcon}),(0,W.jsx)(T,{ref:g,inputMode:`search`,style:K.searchInput,onChangeText:w,onSubmitEditing:()=>{s(S[0])&&(t(S[0]),b())}})]}),(0,W.jsx)(M,{}),(0,W.jsx)(E,{data:S,ItemSeparatorComponent:(0,W.jsx)(M,{}),keyExtractor:e=>e.uid,renderItem:({item:n})=>(0,W.jsxs)(A,{role:`button`,"aria-label":n.name,style:({hovered:e,pressed:t})=>[K.row,e&&K.rowHovered,t&&K.rowPressed],onPress:()=>{t(n),b()},children:[(0,W.jsx)(B,{code:n.cca2,width:16}),(0,W.jsx)(v,{width:12}),(0,W.jsx)(m,{numberOfLines:1,style:K.rowName,userSelect:`none`,variant:`smallRegular`,children:n.name}),n.uid===e.uid&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(v,{width:12}),(0,W.jsx)(r,{name:`checkmark-filled`,color:u.positive[500],size:16})]}),(0,W.jsx)(v,{width:12}),(0,W.jsxs)(m,{userSelect:`none`,variant:`smallRegular`,children:[`+`,n.idd]})]})})]})})]})},q.__docgenInfo={description:``,methods:[],displayName:`PhoneCountryPicker`,props:{value:{required:!0,tsType:{name:`Simplify`,elements:[{name:`intersection`,raw:`Pick<(typeof readonlyCountries)[number], "cca2" | "cca3"> & {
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
>`},name:`country`}],return:{name:`void`}}},description:``},countries:{required:!0,tsType:{name:`Array`,elements:[{name:`Simplify["cca3"]`,raw:`Country["cca3"]`}],raw:`CountryCCA3[]`},description:``},style:{required:!1,tsType:{name:`StyleProp`,elements:[{name:`ViewStyle`}],raw:`StyleProp<ViewStyle>`},description:``},disabled:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},readOnly:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},error:{required:!1,tsType:{name:`string`},description:``},ariaLabel:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`"Select country"`,computed:!1}}}}})))()}export{J as n,q as t};
//# sourceMappingURL=PhoneCountryPicker-Btzipc7v.js.map