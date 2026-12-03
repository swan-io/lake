import{i as e}from"./preload-helper-CCSz8wUY.js";import{Bt as t,C as n,Et as r,J as i,O as a,R as o}from"./ScrollView-B6wnNjNR.js";import{n as s,t as c}from"./LakeLabel-CV5BqcAb.js";import{n as l,r as u,t as d}from"./_StoriesComponents-DIgK1dmI.js";import{n as f,t as p}from"./FilesUploader-BqxX7t_w.js";var m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;e((()=>{n(),s(),r(),f(),u(),m=i(),{expect:h,fn:g,mocked:_,userEvent:v,waitFor:y,within:b}=__STORYBOOK_MODULE_TEST__,x=t.create({storyPart:{maxWidth:600}}),S=[`application/pdf`,`image/png`,`image/jpeg`,`image/svg+xml`],C={title:`Forms/FilesUploader`,component:p},w=[{id:crypto.randomUUID(),name:`first-document.pdf`,url:`https://swan.io`,statusInfo:{status:`Validated`}},{id:crypto.randomUUID(),name:`second-document.png`,statusInfo:{status:`Pending`}},{id:crypto.randomUUID(),name:`third-document.jpg`,statusInfo:{status:`Refused`,reasonCode:`Invalid document`}},{id:crypto.randomUUID(),name:`third-document.jpg`,statusInfo:{status:`Refused`,reasonCode:`Invalid document`,reason:`Quality of the document was too low`}},{id:crypto.randomUUID(),name:`fourth-document.xls`,statusInfo:{status:`Uploaded`}},{id:crypto.randomUUID(),name:`last-document.png`,statusInfo:{status:`Uploaded`}}],T=()=>(0,m.jsx)(d,{title:`UploadArea with several documents`,children:(0,m.jsx)(l,{title:``,style:x.storyPart,children:(0,m.jsx)(c,{label:`Documents`,render:e=>(0,m.jsx)(p,{id:e,maxSize:2e7,icon:`document-regular`,accept:S,initialFiles:w,getUploadConfig:()=>{},generateUpload:()=>a.value(o.Ok({id:crypto.randomUUID(),upload:{}})),onRemoveFile:()=>a.make(e=>{setTimeout(()=>e(o.Ok(void 0)),1e3)}),uploadFile:({onProgress:e})=>a.wait(1).tap(()=>e(.8)).flatMap(()=>a.wait(1200)).map(o.Ok),formatAndSizeDescription:`20MB max`})})})}),E=()=>a.value(o.Error(`network`)),D={args:{generateUpload:g(()=>a.value(o.Ok({id:crypto.randomUUID(),upload:{}}))),uploadFile:g(()=>a.value(o.Ok(void 0))),onRemoveFile:g(()=>a.value(o.Ok(void 0)))},parameters:{a11y:{test:`off`}},render:({generateUpload:e,uploadFile:t,onRemoveFile:n})=>(0,m.jsx)(d,{title:`Upload and removal failures`,children:(0,m.jsx)(l,{title:``,style:x.storyPart,children:(0,m.jsx)(c,{label:`Documents`,render:r=>(0,m.jsx)(p,{id:r,maxSize:2e7,icon:`document-regular`,accept:S,initialFiles:[{id:`saved`,name:`saved.pdf`,statusInfo:{status:`Uploaded`}}],getUploadConfig:()=>{},generateUpload:e,uploadFile:t,onRemoveFile:n,formatAndSizeDescription:`20MB max`})})})}),play:async({args:e,canvas:t})=>{let n=v.setup(),r=t.getByLabelText(`Documents`),i=`We couldn't upload this file. Try again.`;_(e.uploadFile).mockImplementationOnce(E),await n.upload(r,new File([`file`],`report.pdf`,{type:`application/pdf`})),await h(await t.findByText(i)).toBeVisible(),await h(t.getByText(`report.pdf`)).toBeVisible(),await n.upload(r,new File([`file`],`later.pdf`,{type:`application/pdf`})),await h(await t.findByText(`later.pdf`)).toBeVisible(),await n.click(t.getByRole(`button`,{name:`Try again`})),await y(()=>h(t.queryByText(i)).toBeNull()),await h(t.getAllByText(/^(saved|report|later)\.pdf$/).map(({textContent:e})=>e)).toEqual([`saved.pdf`,`report.pdf`,`later.pdf`]),await h(e.generateUpload).toHaveBeenCalledTimes(3),_(e.generateUpload).mockImplementationOnce(E),await n.upload(r,new File([`file`],`draft.pdf`,{type:`application/pdf`})),await h(await t.findByText(i)).toBeVisible();let a=t.getAllByRole(`button`,{name:`Remove`});await n.click(a[a.length-1]),await y(()=>h(t.queryByText(`draft.pdf`)).toBeNull()),await h(t.queryByText(i)).toBeNull(),await h(e.onRemoveFile).not.toHaveBeenCalled(),_(e.onRemoveFile).mockImplementationOnce(E),await n.click(t.getAllByRole(`button`,{name:`Remove`})[0]),await n.click(await b(document.body).findByRole(`button`,{name:`Delete`})),await h(await t.findByText(`We couldn't remove this file. Try again.`)).toBeVisible(),await h(t.getByText(`saved.pdf`)).toBeVisible(),await n.click(t.getByRole(`button`,{name:`Try again`})),await y(()=>h(t.queryByText(`saved.pdf`)).toBeNull()),await h(e.onRemoveFile).toHaveBeenCalledTimes(2)}},T.__docgenInfo={description:``,methods:[],displayName:`WithSeveralDocuments`},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`() => {
  return <StoryBlock title="UploadArea with several documents">
      <StoryPart title="" style={styles.storyPart}>
        <LakeLabel label="Documents" render={id => <FilesUploader id={id} maxSize={20_000_000} icon="document-regular" accept={ACCEPTED_FORMATS} initialFiles={documents} getUploadConfig={() => {}} generateUpload={() => Future.value(Result.Ok({
        id: crypto.randomUUID(),
        upload: {}
      }))} onRemoveFile={() => Future.make<Result<unknown, unknown>>(resolve => {
        setTimeout(() => resolve(Result.Ok(undefined)), 1_000);
      })} uploadFile={({
        onProgress
      }) => {
        return Future.wait(1).tap(() => onProgress(0.8)).flatMap(() => Future.wait(1200)).map(Result.Ok);
      }} formatAndSizeDescription={"20MB max"} />} />
      </StoryPart>
    </StoryBlock>;
}`,...T.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    generateUpload: fn(() => Future.value(Result.Ok({
      id: crypto.randomUUID(),
      upload: {}
    }))),
    uploadFile: fn(() => Future.value(Result.Ok<unknown, unknown>(undefined))),
    onRemoveFile: fn(() => Future.value(Result.Ok<unknown, unknown>(undefined)))
  },
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: ({
    generateUpload,
    uploadFile,
    onRemoveFile
  }) => <StoryBlock title="Upload and removal failures">
      <StoryPart title="" style={styles.storyPart}>
        <LakeLabel label="Documents" render={id => <FilesUploader id={id} maxSize={20_000_000} icon="document-regular" accept={ACCEPTED_FORMATS} initialFiles={[{
        id: "saved",
        name: "saved.pdf",
        statusInfo: {
          status: "Uploaded"
        }
      }]} getUploadConfig={() => {}} generateUpload={generateUpload} uploadFile={uploadFile} onRemoveFile={onRemoveFile} formatAndSizeDescription="20MB max" />} />
      </StoryPart>
    </StoryBlock>,
  play: async ({
    args,
    canvas
  }) => {
    const user = userEvent.setup();
    const input = canvas.getByLabelText("Documents");
    const uploadFailed = "We couldn't upload this file. Try again.";
    mocked(args.uploadFile).mockImplementationOnce(networkError);
    await user.upload(input, new File(["file"], "report.pdf", {
      type: "application/pdf"
    }));
    await expect(await canvas.findByText(uploadFailed)).toBeVisible();
    await expect(canvas.getByText("report.pdf")).toBeVisible();
    await user.upload(input, new File(["file"], "later.pdf", {
      type: "application/pdf"
    }));
    await expect(await canvas.findByText("later.pdf")).toBeVisible();
    await user.click(canvas.getByRole("button", {
      name: "Try again"
    }));
    await waitFor(() => expect(canvas.queryByText(uploadFailed)).toBeNull());
    await expect(canvas.getAllByText(/^(saved|report|later)\\.pdf$/).map(({
      textContent
    }) => textContent)).toEqual(["saved.pdf", "report.pdf", "later.pdf"]);
    await expect(args.generateUpload).toHaveBeenCalledTimes(3);
    mocked(args.generateUpload).mockImplementationOnce(networkError);
    await user.upload(input, new File(["file"], "draft.pdf", {
      type: "application/pdf"
    }));
    await expect(await canvas.findByText(uploadFailed)).toBeVisible();
    const removeButtons = canvas.getAllByRole("button", {
      name: "Remove"
    });
    await user.click(removeButtons[removeButtons.length - 1] as HTMLElement);
    await waitFor(() => expect(canvas.queryByText("draft.pdf")).toBeNull());
    await expect(canvas.queryByText(uploadFailed)).toBeNull();
    await expect(args.onRemoveFile).not.toHaveBeenCalled();
    const removeFailed = "We couldn't remove this file. Try again.";
    mocked(args.onRemoveFile).mockImplementationOnce(networkError);
    await user.click(canvas.getAllByRole("button", {
      name: "Remove"
    })[0] as HTMLElement);
    await user.click(await within(document.body).findByRole("button", {
      name: "Delete"
    }));
    await expect(await canvas.findByText(removeFailed)).toBeVisible();
    await expect(canvas.getByText("saved.pdf")).toBeVisible();
    await user.click(canvas.getByRole("button", {
      name: "Try again"
    }));
    await waitFor(() => expect(canvas.queryByText("saved.pdf")).toBeNull());
    await expect(args.onRemoveFile).toHaveBeenCalledTimes(2);
  }
}`,...D.parameters?.docs?.source}}},O=[`WithSeveralDocuments`,`UploadAndRemovalFailures`]}))();export{D as UploadAndRemovalFailures,T as WithSeveralDocuments,O as __namedExportsOrder,C as default};
//# sourceMappingURL=FileUploader.stories-Cpr8kqYp.js.map