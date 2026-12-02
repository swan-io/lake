import{c as e,i as t}from"./preload-helper-CCSz8wUY.js";import{o as n}from"./iframe-CuhcPFdD.js";import{Bt as r,Et as i,J as a}from"./ScrollView-BAo9_lPw.js";import{n as o,t as s}from"./LakeLabel-CTrc7qs4.js";import{n as c,r as l,t as u}from"./_StoriesComponents-DffqXIHm.js";import{n as d,t as f}from"./FileInput-W1TaVFhP.js";var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;t((()=>{o(),p=e(n()),i(),d(),l(),m=a(),{expect:h,userEvent:g,waitFor:_}=__STORYBOOK_MODULE_TEST__,v=r.create({storyPart:{maxWidth:600}}),y=[`application/pdf`,`image/png`,`image/jpeg`,`image/svg+xml`],b={title:`Forms/FileInput`,component:f},x=({layout:e})=>(0,m.jsxs)(u,{title:`UploadArea`,description:`You check design with vertical and horizontal layout, you can edit it in 'Controls' panel. (Press A to open it)`,children:[(0,m.jsx)(c,{title:`Default`,style:v.storyPart,children:(0,m.jsx)(s,{label:`Document`,render:t=>(0,m.jsx)(f,{id:t,icon:`document-regular`,layout:e,accept:y})})}),(0,m.jsx)(c,{title:`With custom icon`,style:v.storyPart,children:(0,m.jsx)(s,{label:`Document`,render:t=>(0,m.jsx)(f,{id:t,icon:`image-regular`,layout:e,accept:y})})}),(0,m.jsx)(c,{title:`With description`,style:v.storyPart,children:(0,m.jsx)(s,{label:`Document`,render:t=>(0,m.jsx)(f,{id:t,icon:`document-regular`,layout:e,accept:y,description:`Supported documents: .pdf, .png, .jpg`})})}),(0,m.jsx)(c,{title:`With error`,style:v.storyPart,children:(0,m.jsx)(s,{label:`Document`,render:t=>(0,m.jsx)(f,{id:t,icon:`document-regular`,layout:e,accept:y,description:`Supported documents: .pdf, .png, .jpg`,error:`This document is required`})})}),(0,m.jsx)(c,{title:`Disabled`,style:v.storyPart,children:(0,m.jsx)(s,{label:`Document`,render:t=>(0,m.jsx)(f,{id:t,icon:`document-regular`,layout:e,accept:y,description:`Supported documents: .pdf, .png, .jpg`,disabled:!0})})})]}),S=new File([],`myDocument.pdf`,{type:`application/pdf`}),C=new File([],`myDocument.xls`,{type:`application/vnd.ms-excel`}),w=new File([],`myDocument.unknown`,{type:`unknown`}),T=new File([new Blob([`<svg width="237" height="66" viewBox="0 0 237 66" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M8.10867 42.6541C8.98643 52.0835 15.976 58 26.9382 58C38.1173 58 45.7724 51.7989 45.7724 42.5551C45.7724 33.9054 41.092 30.3991 31.1963 28.3917C30.971 28.346 30.8396 28.3189 30.7081 28.2926C30.3755 28.2259 30.042 28.1637 28.1897 27.8165C20.6744 26.4076 18.3322 25.1922 18.3322 21.7793C18.3322 18.4547 21.5647 16.0978 26.6744 16.0978C31.9715 16.0978 34.9865 18.4017 35.5551 22.3692L35.6865 23.286H44.4603L44.3613 22.1267C43.6328 13.5941 36.4401 8 27.1141 8C16.8318 8 9.51127 13.5203 9.51127 21.7793C9.51127 30.074 13.9947 33.2687 24.0379 35.3609C24.1994 35.3945 24.2828 35.4121 24.3662 35.4294C24.5731 35.4724 24.7804 35.5138 26.1823 35.7948C34.3276 37.4276 36.8635 38.8239 36.8635 42.9058C36.8635 47.08 33.3757 49.8146 27.29 49.8146C21.1312 49.8146 17.7145 47.2948 17.0018 42.4011L16.8686 41.4867H8L8.10867 42.6541ZM151.459 56.6533H159.264V48.1861H151.459C143.403 48.1861 137.437 40.9322 137.437 32.338C137.437 23.8521 143.94 16.4673 152.668 16.4673C162.725 16.4673 168.649 21.643 168.649 30.2472V56.8311H177.147V30.2472C177.147 16.7012 167.188 8 152.668 8C138.981 8 128.938 19.4043 128.938 32.338C128.938 45.2781 138.295 56.6533 151.459 56.6533ZM228.339 27.1161C228.339 16.0448 221.062 8 210.166 8C204.399 8 199.531 10.3415 196.691 13.9669V9.33333H187.585V56.8333H196.691V28.6055C196.691 21.7296 201.785 16.619 208.491 16.619C214.599 16.619 219.559 21.1296 219.559 27.5541V56.8333H228.339V27.1161ZM87.848 21.6357L76.6672 56.8333H66.209L51.4051 9.33334H61.148L71.649 45.1564L83.1502 9.33334H92.5532L103.971 45.1565L114.556 9.33334H124.299L109.404 56.8333H98.9455L87.848 21.6357Z" fill="#14191A"/></svg>`])],`swanLogo.svg`,{type:`image/svg+xml`}),E=({layout:e})=>{let[t,n]=(0,p.useState)(void 0);return(0,m.jsxs)(u,{title:`UploadArea with one file`,description:`Here is different file icons depending on file extension`,children:[(0,m.jsx)(c,{title:`Interactive`,style:v.storyPart,children:(0,m.jsx)(s,{label:`Document`,render:r=>(0,m.jsx)(f,{id:r,icon:`document-regular`,layout:e,accept:y,value:t,onFiles:e=>void n(e[0]),onPressRemove:()=>n(void 0),maxSize:2e7,description:`20MB max`})})}),(0,m.jsx)(c,{title:`Interactive (image only)`,style:v.storyPart,children:(0,m.jsx)(s,{label:`Document`,render:r=>(0,m.jsx)(f,{id:r,icon:`document-regular`,layout:e,accept:y.filter(e=>e.startsWith(`image/`)),value:t,onFiles:e=>void n(e[0]),onPressRemove:()=>n(void 0),maxSize:2e7,description:`20MB max`})})}),(0,m.jsx)(c,{title:`PDF`,style:v.storyPart,children:(0,m.jsx)(s,{label:`Document`,render:t=>(0,m.jsx)(f,{id:t,icon:`document-regular`,layout:e,accept:y,value:S,maxSize:2e7,description:`20MB max`})})}),(0,m.jsx)(c,{title:`SVG`,style:v.storyPart,children:(0,m.jsx)(s,{label:`Document`,render:t=>(0,m.jsx)(f,{id:t,icon:`document-regular`,layout:e,accept:[`image/svg+xml`],value:T,maxSize:2e7,description:`20MB max`})})}),(0,m.jsx)(c,{title:`Controlled`,style:v.storyPart,children:(0,m.jsx)(s,{label:`Document`,render:r=>(0,m.jsx)(f,{id:r,icon:`image-regular`,layout:e,accept:y,value:t,onFiles:e=>n(e[0]),maxSize:2e7,description:`20MB max`})})}),(0,m.jsx)(c,{title:`XLS`,style:v.storyPart,children:(0,m.jsx)(s,{label:`Document`,render:t=>(0,m.jsx)(f,{id:t,icon:`document-regular`,layout:e,accept:y,value:C,maxSize:2e7,description:`20MB max`})})}),(0,m.jsx)(c,{title:`Unknown`,style:v.storyPart,children:(0,m.jsx)(s,{label:`Document`,render:t=>(0,m.jsx)(f,{id:t,icon:`document-regular`,layout:e,accept:y,value:w,maxSize:2e7,description:`20MB max`})})}),(0,m.jsx)(c,{title:`Dist file`,style:v.storyPart,children:(0,m.jsx)(s,{label:`Document`,render:t=>(0,m.jsx)(f,{id:t,icon:`document-regular`,layout:e,accept:[`image/png`],value:{url:`https://fakeimg.pl/500x300/?retina=true`},maxSize:2e7,description:`20MB max`})})})]})},D={parameters:{a11y:{test:`off`}},render:()=>(0,m.jsx)(u,{title:`Rejected file`,children:(0,m.jsx)(c,{title:`Too large, or of an unsupported type`,style:v.storyPart,children:(0,m.jsx)(s,{label:`Document`,render:e=>(0,m.jsx)(f,{id:e,icon:`document-regular`,layout:`horizontal`,accept:y,maxSize:2e7,description:`20MB max`})})})}),play:async({canvas:e})=>{let t=g.setup({applyAccept:!1}),n=e.getByLabelText(`Document`),r=new File([`file`],`large.pdf`,{type:`application/pdf`});Object.defineProperty(r,"size",{value:20000001}),await t.upload(n,r),await h(await e.findByText(`This file is too large. Upload a file up to 20 MB.`)).toBeVisible(),await h(n).toHaveAccessibleDescription(`This file is too large. Upload a file up to 20 MB.`),await h(n).toBeInvalid(),await t.upload(n,new File([`file`],`notes.txt`,{type:`text/plain`})),await h(await e.findByText(`This file type isn't supported. Upload a PDF, PNG, JPEG, or SVG file.`)).toBeVisible(),await t.upload(n,new File([`file`],`valid.pdf`,{type:`application/pdf`})),await _(()=>h(e.queryByText(/This file type/)).toBeNull()),await h(n).toBeValid(),await h(e.getByText(`20MB max`)).toBeVisible()}},x.__docgenInfo={description:``,methods:[],displayName:`Variations`,props:{layout:{required:!0,tsType:{name:`union`,raw:`"vertical" | "horizontal"`,elements:[{name:`literal`,value:`"vertical"`},{name:`literal`,value:`"horizontal"`}]},description:``}}},E.__docgenInfo={description:``,methods:[],displayName:`WithOneFile`,props:{layout:{required:!0,tsType:{name:`union`,raw:`"vertical" | "horizontal"`,elements:[{name:`literal`,value:`"vertical"`},{name:`literal`,value:`"horizontal"`}]},description:``}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`({
  layout
}: StoryArgs) => {
  return <StoryBlock title="UploadArea" description="You check design with vertical and horizontal layout, you can edit it in 'Controls' panel. (Press A to open it)">
      <StoryPart title="Default" style={styles.storyPart}>
        <LakeLabel label="Document" render={id => <FileInput id={id} icon="document-regular" layout={layout} accept={ACCEPTED_FORMATS} />} />
      </StoryPart>

      <StoryPart title="With custom icon" style={styles.storyPart}>
        <LakeLabel label="Document" render={id => <FileInput id={id} icon="image-regular" layout={layout} accept={ACCEPTED_FORMATS} />} />
      </StoryPart>

      <StoryPart title="With description" style={styles.storyPart}>
        <LakeLabel label="Document" render={id => <FileInput id={id} icon="document-regular" layout={layout} accept={ACCEPTED_FORMATS} description="Supported documents: .pdf, .png, .jpg" />} />
      </StoryPart>

      <StoryPart title="With error" style={styles.storyPart}>
        <LakeLabel label="Document" render={id => <FileInput id={id} icon="document-regular" layout={layout} accept={ACCEPTED_FORMATS} description="Supported documents: .pdf, .png, .jpg" error="This document is required" />} />
      </StoryPart>

      <StoryPart title="Disabled" style={styles.storyPart}>
        <LakeLabel label="Document" render={id => <FileInput id={id} icon="document-regular" layout={layout} accept={ACCEPTED_FORMATS} description="Supported documents: .pdf, .png, .jpg" disabled={true} />} />
      </StoryPart>
    </StoryBlock>;
}`,...x.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`({
  layout
}: StoryArgs) => {
  const [file, setFile] = useState<File | undefined>(undefined);
  return <StoryBlock title="UploadArea with one file" description="Here is different file icons depending on file extension">
      <StoryPart title="Interactive" style={styles.storyPart}>
        <LakeLabel label="Document" render={id => <FileInput id={id} icon="document-regular" layout={layout} accept={ACCEPTED_FORMATS} value={file} onFiles={files => void setFile(files[0])} onPressRemove={() => setFile(undefined)} maxSize={20_000_000} description={"20MB max"} />} />
      </StoryPart>

      <StoryPart title="Interactive (image only)" style={styles.storyPart}>
        <LakeLabel label="Document" render={id => <FileInput id={id} icon="document-regular" layout={layout} accept={ACCEPTED_FORMATS.filter(item => item.startsWith("image/"))} value={file} onFiles={files => void setFile(files[0])} onPressRemove={() => setFile(undefined)} maxSize={20_000_000} description={"20MB max"} />} />
      </StoryPart>

      <StoryPart title="PDF" style={styles.storyPart}>
        <LakeLabel label="Document" render={id => <FileInput id={id} icon="document-regular" layout={layout} accept={ACCEPTED_FORMATS} value={PDF_FILE} maxSize={20_000_000} description={"20MB max"} />} />
      </StoryPart>

      <StoryPart title="SVG" style={styles.storyPart}>
        <LakeLabel label="Document" render={id => <FileInput id={id} icon="document-regular" layout={layout} accept={["image/svg+xml"]} value={SWAN_LOGO_SVG} maxSize={20_000_000} description={"20MB max"} />} />
      </StoryPart>

      <StoryPart title="Controlled" style={styles.storyPart}>
        <LakeLabel label="Document" render={id => <FileInput id={id} icon="image-regular" layout={layout} accept={ACCEPTED_FORMATS} value={file} onFiles={files => setFile(files[0])} maxSize={20_000_000} description={"20MB max"} />} />
      </StoryPart>

      <StoryPart title="XLS" style={styles.storyPart}>
        <LakeLabel label="Document" render={id => <FileInput id={id} icon="document-regular" layout={layout} accept={ACCEPTED_FORMATS} value={XLS_FILE} maxSize={20_000_000} description={"20MB max"} />} />
      </StoryPart>

      <StoryPart title="Unknown" style={styles.storyPart}>
        <LakeLabel label="Document" render={id => <FileInput id={id} icon="document-regular" layout={layout} accept={ACCEPTED_FORMATS} value={UNKNOWN_FILE} maxSize={20_000_000} description={"20MB max"} />} />
      </StoryPart>

      <StoryPart title="Dist file" style={styles.storyPart}>
        <LakeLabel label="Document" render={id => <FileInput id={id} icon="document-regular" layout={layout} accept={["image/png"]} value={{
        url: "https://fakeimg.pl/500x300/?retina=true"
      }} maxSize={20_000_000} description={"20MB max"} />} />
      </StoryPart>
    </StoryBlock>;
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: () => <StoryBlock title="Rejected file">
      <StoryPart title="Too large, or of an unsupported type" style={styles.storyPart}>
        <LakeLabel label="Document" render={id => <FileInput id={id} icon="document-regular" layout="horizontal" accept={ACCEPTED_FORMATS} maxSize={20_000_000} description="20MB max" />} />
      </StoryPart>
    </StoryBlock>,
  play: async ({
    canvas
  }) => {
    const user = userEvent.setup({
      applyAccept: false
    });
    const input = canvas.getByLabelText("Document");
    const largeFile = new File(["file"], "large.pdf", {
      type: "application/pdf"
    });
    Object.defineProperty(largeFile, "size", {
      value: 20_000_001
    });
    await user.upload(input, largeFile);
    await expect(await canvas.findByText("This file is too large. Upload a file up to 20 MB.")).toBeVisible();
    await expect(input).toHaveAccessibleDescription("This file is too large. Upload a file up to 20 MB.");
    await expect(input).toBeInvalid();
    await user.upload(input, new File(["file"], "notes.txt", {
      type: "text/plain"
    }));
    await expect(await canvas.findByText("This file type isn't supported. Upload a PDF, PNG, JPEG, or SVG file.")).toBeVisible();
    await user.upload(input, new File(["file"], "valid.pdf", {
      type: "application/pdf"
    }));
    await waitFor(() => expect(canvas.queryByText(/This file type/)).toBeNull());
    await expect(input).toBeValid();
    await expect(canvas.getByText("20MB max")).toBeVisible();
  }
}`,...D.parameters?.docs?.source}}},O=[`Variations`,`WithOneFile`,`RejectedFile`]}))();export{D as RejectedFile,x as Variations,E as WithOneFile,O as __namedExportsOrder,b as default};
//# sourceMappingURL=FileInput.stories-wBbU6BXB.js.map