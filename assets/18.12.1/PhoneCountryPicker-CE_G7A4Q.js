import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{s as t}from"./iframe-CP1158Ez.js";import{J as n,K as r,Ot as i,St as a,Tt as o,cn as s,ct as c,g as l,h as u,ht as d,i as f,kt as p,ln as m,lt as h,o as g,ot as _,q as v,r as y,s as b,vt as x,wt as S}from"./ScrollView-2V1BmN3I.js";import{n as C,t as w}from"./TextInput-DAmC6i4P.js";import{n as T,t as E}from"./useBoolean-BMazlLmP.js";import{r as D,t as O}from"./Pressable-D6HOTg09.js";import{n as k,t as A}from"./Separator-BNsc1FuX.js";import{n as j,t as M}from"./Popover-BU1GUTFG.js";import{n as N,t as P}from"./FlatList-CPfBkW95.js";import{r as F,t as I}from"./string-D7pG0eBK.js";import{c as L,d as R}from"./countries-DOUmKp2V.js";import{n as z,t as B}from"./Flag-qqSw6BAt.js";import{n as V,t as H}from"./useDebounce-BNfKwjqA.js";var U,W,G,K,q;function J(){return(J=e((()=>{l(),N(),v(),b(),j(),D(),k(),f(),x(),E(),H(),_(),F(),U=t(),s(),C(),p(),R(),z(),W=n(),G=48,K=m.create({trigger:{alignItems:`center`,backgroundColor:d.gray[50],borderColor:d.gray[100],borderTopLeftRadius:a[4],borderTopRightRadius:a[4],borderBottomLeftRadius:a[4],borderBottomRightRadius:a[4],borderWidth:1,flexDirection:`row`,height:40,justifyContent:`center`,outlineStyle:`none`,paddingLeft:S[16],paddingRight:S[12],transitionDuration:`150ms`,transitionProperty:`background-color`},triggerPressed:{backgroundColor:d.gray[100]},triggerErrored:{borderColor:d.negative[500]},triggerDisabled:{borderColor:d.gray[50]},list:{height:230},listDropdown:{width:360},searchIcon:{position:`absolute`,left:16},searchInput:{...o.regular,color:d.gray[700],flexGrow:1,height:G,outlineStyle:`none`,paddingLeft:44},row:{flexDirection:`row`,alignItems:`center`,height:G,paddingHorizontal:16,transitionProperty:`background-color`,transitionDuration:`150ms`},rowHovered:{backgroundColor:d.gray[50]},rowPressed:{backgroundColor:d.gray[100]},rowName:{flexGrow:1}}),q=({value:e,onValueChange:t,countries:n,style:a,disabled:o=!1,readOnly:s=!1,error:l,ariaLabel:f=`Select country`})=>{let p=(0,U.useRef)(null),m=(0,U.useRef)(null),[_,{on:v,off:b}]=T(!1),x=(0,U.useMemo)(()=>n.filter((e,t,n)=>n.indexOf(e)===t).map(e=>L(e)),[n]),[S,C]=(0,U.useState)(x);(0,U.useEffect)(()=>{C(x)},[x]),(0,U.useEffect)(()=>{_&&setTimeout(()=>m.current?.focus(),250)},[_]);let E=V((0,U.useCallback)(e=>{let t=I(e.trim().toLowerCase());if(t===``){C(x);return}let n=x.filter(e=>e.deburr.includes(t)||e.idd.includes(t)||`+${e.idd}`.includes(t));C(n)},[x]),200);return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(O,{ref:p,role:`button`,"aria-label":f,disabled:_||o||s,onPress:v,style:({pressed:e})=>[K.trigger,a,!_&&e&&K.triggerPressed,(o||s)&&K.triggerDisabled,h(l)&&K.triggerErrored],children:[(0,W.jsx)(B,{code:e.cca2,width:16}),(0,W.jsx)(y,{width:8}),(0,W.jsxs)(g,{color:d.gray[600],numberOfLines:1,userSelect:`none`,variant:`smallSemibold`,children:[`+`,e.idd]}),(0,W.jsx)(y,{width:8}),(0,W.jsx)(r,{name:`chevron-down-filled`,color:d.gray[600],size:16})]}),(0,W.jsx)(M,{referenceRef:p,visible:_,onDismiss:b,matchReferenceWidth:!1,children:({mode:n})=>(0,W.jsxs)(i,{style:[K.list,n===`dropdown`&&K.listDropdown],children:[(0,W.jsxs)(u,{direction:`row`,alignItems:`center`,children:[(0,W.jsx)(r,{name:`search-filled`,color:d.gray[300],size:18,style:K.searchIcon}),(0,W.jsx)(w,{ref:m,inputMode:`search`,style:K.searchInput,onChangeText:E,onSubmitEditing:()=>{c(S[0])&&(t(S[0]),b())}})]}),(0,W.jsx)(A,{}),(0,W.jsx)(P,{data:S,ItemSeparatorComponent:(0,W.jsx)(A,{}),keyExtractor:e=>e.uid,renderItem:({item:n})=>(0,W.jsxs)(O,{role:`button`,"aria-label":n.name,style:({hovered:e,pressed:t})=>[K.row,e&&K.rowHovered,t&&K.rowPressed],onPress:()=>{t(n),b()},children:[(0,W.jsx)(B,{code:n.cca2,width:16}),(0,W.jsx)(y,{width:12}),(0,W.jsx)(g,{numberOfLines:1,style:K.rowName,userSelect:`none`,variant:`smallRegular`,children:n.name}),n.uid===e.uid&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(y,{width:12}),(0,W.jsx)(r,{name:`checkmark-filled`,color:d.positive[500],size:16})]}),(0,W.jsx)(y,{width:12}),(0,W.jsxs)(g,{userSelect:`none`,variant:`smallRegular`,children:[`+`,n.idd]})]})})]})})]})},q.__docgenInfo={description:``,methods:[],displayName:`PhoneCountryPicker`,props:{value:{required:!0,tsType:{name:`Simplify`,elements:[{name:`intersection`,raw:`Pick<(typeof readonlyCountries)[number], "cca2" | "cca3"> & {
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
//# sourceMappingURL=PhoneCountryPicker-CE_G7A4Q.js.map