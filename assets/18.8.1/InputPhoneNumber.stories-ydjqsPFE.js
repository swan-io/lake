import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{s as t}from"./iframe-BsLJSVib.js";import{C as n,J as r,L as i,Ot as a,R as o,g as s,h as c,ht as l,i as u,kt as d,lt as f,o as ee,on as p,ot as m,r as h,s as g,sn as _,vt as v}from"./ScrollView-33-fUlgl.js";import{r as y,t as b}from"./LakeButton-CNPE4Xvv.js";import{n as x,t as S}from"./LakeTextInput-KkPyG8Mn.js";import{n as C,t as w}from"./LakeLabel-BZaiXb5L.js";import{n as T,r as E,t as D}from"./_StoriesComponents-CZrD0izr.js";import{a as O,c as k,d as A,f as j,m as M,p as N,s as P}from"./countries-CxAgY7Fo.js";import{n as F,t as I}from"./dist-DFYVZX1N.js";import{n as L,t as te}from"./PhoneCountryPicker-DkQe3-bl.js";var R,z,B,V;function H(){return(H=e((()=>{s(),g(),x(),u(),v(),m(),R=t(),p(),A(),L(),z=r(),B=_.create({picker:{borderTopRightRadius:0,borderBottomRightRadius:0,borderRightWidth:0},pickerDisabled:{borderRightWidth:1,borderRightColor:l.gray[100]},input:{borderTopLeftRadius:0,borderBottomLeftRadius:0}}),V=({ref:e,id:t,country:n,value:r,countries:i,error:a,help:o,valid:s=!1,autofocus:u=!1,disabled:d=!1,readOnly:p=!1,countryAriaLabel:m,hideErrors:g=!1,onCountryChange:_,onChangeText:v,onSubmitEditing:y,onBlur:b})=>{let x=(0,R.useRef)(null),C=e=>{e===e.replace(/[^ +0-9-()]/g,``)&&v(e)};(0,R.useEffect)(()=>{u&&x.current&&setTimeout(()=>x.current?.focus(),250)},[u,n]),(0,R.useImperativeHandle)(e,()=>({focus:()=>x.current?.focus(),blur:()=>x.current?.blur()}),[]);let w=[B.picker,(d||p)&&B.pickerDisabled];return(0,z.jsxs)(z.Fragment,{children:[(0,z.jsxs)(c,{direction:`row`,children:[(0,z.jsx)(te,{value:n,countries:i??N,onValueChange:_,disabled:d,readOnly:p,error:a,ariaLabel:m,style:w}),(0,z.jsx)(S,{id:t,ref:x,autoComplete:`tel`,inputMode:`tel`,rows:1,hideErrors:!0,value:r,valid:s,error:a,disabled:d,readOnly:p,onChangeText:C,onSubmitEditing:y,onBlur:b,style:B.input})]}),!g&&(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(h,{height:4}),(0,z.jsx)(ee,{variant:`smallRegular`,color:f(a)?l.negative[500]:l.gray[500],children:a??o??` `})]})]})},V.__docgenInfo={description:``,methods:[{name:`focus`,docblock:null,modifiers:[],params:[],returns:null},{name:`blur`,docblock:null,modifiers:[],params:[],returns:null}],displayName:`InputPhoneNumber`,props:{ref:{required:!1,tsType:{name:`Ref`,elements:[{name:`signature`,type:`object`,raw:`{
  focus: () => void;
  blur: () => void;
}`,signature:{properties:[{key:`focus`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!0}},{key:`blur`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!0}}]}}],raw:`Ref<InputPhoneNumberRef>`},description:``},id:{required:!1,tsType:{name:`string`},description:``},country:{required:!0,tsType:{name:`Simplify`,elements:[{name:`intersection`,raw:`Pick<(typeof readonlyCountries)[number], "cca2" | "cca3"> & {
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
>`},description:``},value:{required:!0,tsType:{name:`string`},description:``},countries:{required:!1,tsType:{name:`Array`,elements:[{name:`Simplify["cca3"]`,raw:`Country["cca3"]`}],raw:`CountryCCA3[]`},description:``},error:{required:!1,tsType:{name:`string`},description:``},help:{required:!1,tsType:{name:`string`},description:``},valid:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},autofocus:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},disabled:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},readOnly:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},countryAriaLabel:{required:!1,tsType:{name:`string`},description:``},hideErrors:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},onCountryChange:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(country: Country) => void`,signature:{arguments:[{type:{name:`Simplify`,elements:[{name:`intersection`,raw:`Pick<(typeof readonlyCountries)[number], "cca2" | "cca3"> & {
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
>`},name:`country`}],return:{name:`void`}}},description:``},onChangeText:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(text: string) => void`,signature:{arguments:[{type:{name:`string`},name:`text`}],return:{name:`void`}}},description:``},onSubmitEditing:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onBlur:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``}}}})))()}var U,W,G;function K(){return(K=e((()=>{n(),A(),U={fr:`FRA`,de:`DEU`,es:`ESP`,it:`ITA`,nl:`NLD`,pt:`PRT`},W=e=>o.fromExecution(()=>new Intl.Locale(e)).toOption().flatMap(({language:e,region:t})=>i.fromNullable(t).filter(j).map(P).filter(e=>M.includes(e.cca3)).orElse(i.fromNullable(U[e]).map(k))),G=(e=navigator.languages)=>{for(let t of e){let e=W(t);if(e.isSome())return e.get()}return O}})))()}var q,J,Y,X,Z,Q;function $(){return($=e((()=>{y(),C(),u(),I(),p(),d(),H(),A(),K(),E(),q=r(),J=_.create({container:{maxWidth:400}}),Y={title:`Forms/InputPhoneNumber`,component:V},X=({initialCountry:e=k(`FRA`),initialValue:t=``,help:n,disabled:r,readOnly:i,autofocus:o})=>{let{Field:s,submitForm:c}=F({phoneNumber:{initialValue:{country:e,nationalNumber:t},sanitize:({country:e,nationalNumber:t})=>({country:e,nationalNumber:t.trim()}),validate:({nationalNumber:e})=>{if(e.trim()===``)return`Phone number is required`;if(e.replace(/\D/g,``).length<6)return`Invalid phone number`}}});return(0,q.jsxs)(a,{style:J.container,children:[(0,q.jsx)(s,{name:`phoneNumber`,children:({value:e,onBlur:t,onChange:a,valid:s,error:c,ref:l})=>(0,q.jsx)(w,{label:`Phone number`,render:u=>(0,q.jsx)(V,{id:u,ref:l,autofocus:o,country:e.country,value:e.nationalNumber,valid:s,error:c,help:n,disabled:r,readOnly:i,onCountryChange:t=>a({country:t,nationalNumber:e.nationalNumber}),onChangeText:t=>a({country:e.country,nationalNumber:t}),onBlur:t})})}),(0,q.jsx)(h,{height:8}),(0,q.jsx)(b,{size:`small`,color:`current`,onPress:()=>c({onSuccess:e=>console.log(e)}),children:`Submit`})]})},Z=()=>(0,q.jsxs)(D,{title:`InputPhoneNumber variations`,children:[(0,q.jsx)(T,{title:`Default (France)`,children:(0,q.jsx)(X,{})}),(0,q.jsx)(T,{title:`Default from the browser language`,children:(0,q.jsx)(X,{initialCountry:G(),help:`Browser languages: ${navigator.languages.join(`, `)}`})}),(0,q.jsx)(T,{title:`With initial value`,children:(0,q.jsx)(X,{initialValue:`06 12 34 56 78`})}),(0,q.jsx)(T,{title:`Different initial country (UK)`,children:(0,q.jsx)(X,{initialCountry:k(`GBR`),initialValue:`07 1234 5678`})}),(0,q.jsx)(T,{title:`With help`,children:(0,q.jsx)(X,{help:`Required for permissions`})}),(0,q.jsx)(T,{title:`Disabled`,children:(0,q.jsx)(X,{initialValue:`06 12 34 56 78`,disabled:!0})}),(0,q.jsx)(T,{title:`Readonly`,children:(0,q.jsx)(X,{initialValue:`06 12 34 56 78`,readOnly:!0})}),(0,q.jsx)(T,{title:`Autofocus (refocuses on country change)`,children:(0,q.jsx)(X,{autofocus:!0})})]}),Z.__docgenInfo={description:``,methods:[],displayName:`Variations`},Q=[`Variations`]})))()}$();export{Z as Variations,Q as __namedExportsOrder,Y as default};
//# sourceMappingURL=InputPhoneNumber.stories-ydjqsPFE.js.map