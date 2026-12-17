import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{s as t}from"./iframe-CMgJCHOs.js";import{C as n,J as r,O as i,R as a,U as o,W as s,g as c,h as l,i as u,r as d}from"./ScrollView-5DKzbpsr.js";import{n as f,t as p}from"./v4-BilSopO3.js";import{n as m,t as h}from"./FileInput-QNcsy_IX.js";import{n as g,t as _}from"./FileTile-9JUGTat9.js";var v,y;function b(){return(b=e((()=>{v=t(),p(),y=e=>{let[t,n]=(0,v.useState)(e.initialFiles),r=(0,v.useRef)(new Map),i=(0,v.useCallback)(e=>{n(t=>t.some(t=>t.id===e.id)?t.map(t=>t.id===e.id?e:t):[...t,e])},[]),a=(0,v.useCallback)((e,t,n)=>{r.current.set(e,{uploadInput:t,file:n}),i({id:e,name:n.name,statusInfo:{status:`UploadFailed`}})},[i]),o=(0,v.useCallback)((t,r,o=f())=>(i({id:o,name:r.name,statusInfo:{status:`Uploading`,progress:0}}),e.generateUpload(t).tapError(n=>{e.onError!=null&&e.onError(n),a(o,t,r)}).flatMapOk(({upload:i,id:s})=>(n(e=>{let t={id:s,statusInfo:{status:`Uploading`,progress:0},name:r.name};return e.filter(e=>e.id!==s||e.id===o).map(e=>e.id===o?t:e)}),e.uploadFile({id:s,upload:i,file:r,onProgress:e=>{n(t=>t.map(t=>t.id!==s||t.statusInfo.status!==`Uploading`?t:{...t,statusInfo:{status:`Uploading`,progress:e}}))}}).tapOk(()=>{n(e=>e.map(e=>e.id===s?{...e,statusInfo:{status:`Uploaded`}}:e))}).tapError(n=>{e.onError!=null&&e.onError(n),a(s,t,r)})))),[i,e,a]);return{files:t,upload:o,remove:(0,v.useCallback)(e=>{r.current.delete(e),n(t=>t.filter(t=>t.id!==e))},[]),retry:(0,v.useCallback)(e=>{let t=r.current.get(e);t!=null&&(r.current.delete(e),o(t.uploadInput,t.file,e))},[o]),add:i}}})))()}var x,S,C;function w(){return(w=e((()=>{n(),c(),u(),x=t(),s(),b(),m(),g(),S=r(),C=({ref:e,id:t,maxSize:n,accept:r,icon:s,getUploadConfig:c,onRemoveFile:u,onChange:f,formatAndSizeDescription:p,canUpload:m=!0,showIds:g=!1,...v})=>{let{files:b,upload:C,remove:w,retry:T,add:E}=y(v),D=(0,x.useRef)(f);D.current=f;let O=(0,x.useRef)(!0);return(0,x.useImperativeHandle)(e,()=>({add:E})),(0,x.useEffect)(()=>{O.current?O.current=!1:(0,D.current)?.(b.filter(e=>e.statusInfo.status!==`UploadFailed`))},[b]),(0,S.jsxs)(l,{children:[m?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(h,{id:t,layout:`horizontal`,onFiles:e=>{e.forEach(e=>{C(c(e),e)})},accept:r,icon:s,description:p,maxSize:n}),(0,S.jsx)(d,{height:12})]}):null,b.map((e,t)=>(0,S.jsxs)(x.Fragment,{children:[t>0?(0,S.jsx)(d,{height:12}):null,(0,S.jsx)(_,{file:e,showId:g,onRetry:()=>T(e.id),onRemove:o(e.statusInfo.status).with(`UploadFailed`,()=>()=>(w(e.id),i.value(a.Ok(void 0)))).with(`Uploaded`,()=>u==null?void 0:()=>u(e).tapOk(()=>{w(e.id)})).otherwise(()=>void 0)})]},e.id))]})},C.__docgenInfo={description:``,methods:[],displayName:`FilesUploader`,props:{initialFiles:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  statusInfo: SwanFileStatusInfo;
  name: string;
  url?: string;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`statusInfo`,value:{name:`union`,raw:`| { status: "Uploading"; progress: number }
| { status: "Uploaded" }
| { status: "UploadFailed" }
| { status: "Pending" }
| { status: "Validated" }
| {
    status: "Refused";
    reason?: string;
    reasonCode: string;
  }`,elements:[{name:`signature`,type:`object`,raw:`{ status: "Uploading"; progress: number }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Uploading"`,required:!0}},{key:`progress`,value:{name:`number`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "Uploaded" }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Uploaded"`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "UploadFailed" }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"UploadFailed"`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "Pending" }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Pending"`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "Validated" }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Validated"`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  status: "Refused";
  reason?: string;
  reasonCode: string;
}`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Refused"`,required:!0}},{key:`reason`,value:{name:`string`,required:!1}},{key:`reasonCode`,value:{name:`string`,required:!0}}]}}],required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`url`,value:{name:`string`,required:!1}}]}}],raw:`SwanFile[]`},description:``},generateUpload:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(
  config: UploadInput,
) => Future<Result<UploadOutputWithId<UploadOutput>, GenerateUploadError>>`,signature:{arguments:[{type:{name:`UploadInput`},name:`config`}],return:{name:`Future`,elements:[{name:`Result`,elements:[{name:`signature`,type:`object`,raw:`{ id: string; upload: UploadOutput }`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`upload`,value:{name:`UploadOutput`,required:!0}}]}},{name:`GenerateUploadError`}],raw:`Result<UploadOutputWithId<UploadOutput>, GenerateUploadError>`}],raw:`Future<Result<UploadOutputWithId<UploadOutput>, GenerateUploadError>>`}}},description:``},uploadFile:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(config: UploadFileInput<UploadOutput>) => Future<Result<unknown, UploadFileError>>`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  id: string;
  upload: UploadOutput;
  file: File;
  onProgress: (progress: number) => void;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`upload`,value:{name:`UploadOutput`,required:!0}},{key:`file`,value:{name:`File`,required:!0}},{key:`onProgress`,value:{name:`signature`,type:`function`,raw:`(progress: number) => void`,signature:{arguments:[{type:{name:`number`},name:`progress`}],return:{name:`void`}},required:!0}}]}},name:`config`}],return:{name:`Future`,elements:[{name:`Result`,elements:[{name:`unknown`},{name:`UploadFileError`}],raw:`Result<unknown, UploadFileError>`}],raw:`Future<Result<unknown, UploadFileError>>`}}},description:``},onError:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(error: GenerateUploadError | UploadFileError) => void`,signature:{arguments:[{type:{name:`union`,raw:`GenerateUploadError | UploadFileError`,elements:[{name:`GenerateUploadError`},{name:`UploadFileError`}]},name:`error`}],return:{name:`void`}}},description:``},ref:{required:!1,tsType:{name:`Ref`,elements:[{name:`signature`,type:`object`,raw:`{
  add: (file: SwanFile) => void;
}`,signature:{properties:[{key:`add`,value:{name:`signature`,type:`function`,raw:`(file: SwanFile) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  id: string;
  statusInfo: SwanFileStatusInfo;
  name: string;
  url?: string;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`statusInfo`,value:{name:`union`,raw:`| { status: "Uploading"; progress: number }
| { status: "Uploaded" }
| { status: "UploadFailed" }
| { status: "Pending" }
| { status: "Validated" }
| {
    status: "Refused";
    reason?: string;
    reasonCode: string;
  }`,elements:[{name:`signature`,type:`object`,raw:`{ status: "Uploading"; progress: number }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Uploading"`,required:!0}},{key:`progress`,value:{name:`number`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "Uploaded" }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Uploaded"`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "UploadFailed" }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"UploadFailed"`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "Pending" }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Pending"`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "Validated" }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Validated"`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  status: "Refused";
  reason?: string;
  reasonCode: string;
}`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Refused"`,required:!0}},{key:`reason`,value:{name:`string`,required:!1}},{key:`reasonCode`,value:{name:`string`,required:!0}}]}}],required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`url`,value:{name:`string`,required:!1}}]}},name:`file`}],return:{name:`void`}},required:!0}}]}}],raw:`Ref<FilesUploaderRef>`},description:``},id:{required:!1,tsType:{name:`string`},description:``},getUploadConfig:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(file: File) => UploadInput`,signature:{arguments:[{type:{name:`File`},name:`file`}],return:{name:`UploadInput`}}},description:``},accept:{required:!0,tsType:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},description:``},maxSize:{required:!0,tsType:{name:`number`},description:``},icon:{required:!0,tsType:{name:`unknown`},description:``},formatAndSizeDescription:{required:!1,tsType:{name:`string`},description:``},onRemoveFile:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(file: SwanFile) => Future<Result<unknown, unknown>>`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  id: string;
  statusInfo: SwanFileStatusInfo;
  name: string;
  url?: string;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`statusInfo`,value:{name:`union`,raw:`| { status: "Uploading"; progress: number }
| { status: "Uploaded" }
| { status: "UploadFailed" }
| { status: "Pending" }
| { status: "Validated" }
| {
    status: "Refused";
    reason?: string;
    reasonCode: string;
  }`,elements:[{name:`signature`,type:`object`,raw:`{ status: "Uploading"; progress: number }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Uploading"`,required:!0}},{key:`progress`,value:{name:`number`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "Uploaded" }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Uploaded"`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "UploadFailed" }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"UploadFailed"`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "Pending" }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Pending"`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "Validated" }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Validated"`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  status: "Refused";
  reason?: string;
  reasonCode: string;
}`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Refused"`,required:!0}},{key:`reason`,value:{name:`string`,required:!1}},{key:`reasonCode`,value:{name:`string`,required:!0}}]}}],required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`url`,value:{name:`string`,required:!1}}]}},name:`file`}],return:{name:`Future`,elements:[{name:`Result`,elements:[{name:`unknown`},{name:`unknown`}],raw:`Result<unknown, unknown>`}],raw:`Future<Result<unknown, unknown>>`}}},description:``},onChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(files: SwanFile[]) => void`,signature:{arguments:[{type:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  statusInfo: SwanFileStatusInfo;
  name: string;
  url?: string;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`statusInfo`,value:{name:`union`,raw:`| { status: "Uploading"; progress: number }
| { status: "Uploaded" }
| { status: "UploadFailed" }
| { status: "Pending" }
| { status: "Validated" }
| {
    status: "Refused";
    reason?: string;
    reasonCode: string;
  }`,elements:[{name:`signature`,type:`object`,raw:`{ status: "Uploading"; progress: number }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Uploading"`,required:!0}},{key:`progress`,value:{name:`number`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "Uploaded" }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Uploaded"`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "UploadFailed" }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"UploadFailed"`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "Pending" }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Pending"`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ status: "Validated" }`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Validated"`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{
  status: "Refused";
  reason?: string;
  reasonCode: string;
}`,signature:{properties:[{key:`status`,value:{name:`literal`,value:`"Refused"`,required:!0}},{key:`reason`,value:{name:`string`,required:!1}},{key:`reasonCode`,value:{name:`string`,required:!0}}]}}],required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`url`,value:{name:`string`,required:!1}}]}}],raw:`SwanFile[]`},name:`files`}],return:{name:`void`}}},description:``},canUpload:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`true`,computed:!1}},showIds:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}}}}})))()}export{w as n,C as t};
//# sourceMappingURL=FilesUploader-Do5Qi3Sl.js.map