import{i as e}from"./preload-helper-CCSz8wUY.js";import{Bt as t,Et as n,J as r,g as i,h as a,i as o,m as s,o as c,p as l,r as u,s as d}from"./ScrollView-D_eUZDUF.js";import{n as f,t as p}from"./BorderedIcon-yM03qdSd.js";import{r as m,t as h}from"./LakeButton-3LKHGKrH.js";import{n as g,t as _}from"./function-ppNUHeEM.js";import{a as v,s as y}from"./i18n-LekYwdKD.js";import{n as b,t as x}from"./LakeHeading-vxU71QWb.js";import{i as S,t as C}from"./Tile-D13n7NH2.js";import{n as w,r as T,t as E}from"./_StoriesComponents-B95OZBR4.js";import{i as D,n as O,r as k}from"./FraudReportLayout-Dc2LKJo1.js";var A,j,M=e((()=>{f(),i(),m(),b(),d(),o(),S(),v(),k(),A=r(),j=({loading:e,onRetry:t})=>(0,A.jsx)(C,{paddingVertical:D()?32:48,children:(0,A.jsxs)(a,{alignItems:`center`,children:[(0,A.jsx)(p,{name:`lake-denied`,color:`negative`,size:100,padding:16}),(0,A.jsx)(u,{height:24}),(0,A.jsxs)(a,{children:[(0,A.jsx)(x,{level:3,variant:`h3`,align:`center`,children:y(`fraudReport.rejected.title`)}),(0,A.jsx)(u,{height:4}),(0,A.jsx)(c,{align:`center`,variant:`smallRegular`,children:y(`fraudReport.rejected.description`)}),(0,A.jsx)(u,{height:24}),(0,A.jsx)(h,{mode:`secondary`,color:`gray`,size:`small`,ariaLabel:e===!0?y(`fraudReport.rejected.tryAgain`):void 0,loading:e,onPress:t,children:y(`fraudReport.rejected.tryAgain`)})]})]})}),j.__docgenInfo={description:``,methods:[],displayName:`RejectedStep`,props:{loading:{required:!1,tsType:{name:`boolean`},description:``},onRetry:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``}}}})),N,P,F,I,L,R,z,B,V,H,U;e((()=>{s(),_(),n(),k(),M(),T(),N=r(),{expect:P,fn:F}=__STORYBOOK_MODULE_TEST__,I={title:`Fraud report/FraudReportRejectedStep`,component:j},L=t.create({mobile:{maxWidth:390}}),R=({loading:e,onRetry:t=g})=>(0,N.jsx)(O,{activeStep:`Rejected`,detailsSteps:[`Card`],children:(0,N.jsx)(j,{loading:e,onRetry:t})}),z=()=>(0,N.jsx)(l,{variant:`live`,children:(0,N.jsxs)(E,{title:`Rejected step`,description:[`What the user sees when the report couldn't be sent`],children:[(0,N.jsx)(w,{title:`Desktop`,children:(0,N.jsx)(R,{})}),(0,N.jsx)(w,{title:`Sending again`,children:(0,N.jsx)(R,{loading:!0})}),(0,N.jsx)(w,{title:`Mobile`,style:L.mobile,children:(0,N.jsx)(R,{})})]})}),B=e=>(0,N.jsx)(l,{variant:`live`,children:(0,N.jsx)(R,{...e})}),V={args:{onRetry:F()},parameters:{a11y:{test:`off`}},render:B,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByRole(`button`,{name:`Try again`})),await P(e.onRetry).toHaveBeenCalledTimes(1)}},H={args:{loading:!0,onRetry:F()},parameters:{a11y:{test:`off`}},render:B,play:async({args:e,canvas:t,userEvent:n})=>{let r=t.getByRole(`button`,{name:`Try again`});await P(r).toHaveAttribute(`aria-busy`,`true`),await n.click(r),await P(e.onRetry).not.toHaveBeenCalled()}},z.__docgenInfo={description:``,methods:[],displayName:`States`},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`() => <WithCurrentColor variant="live">
    <StoryBlock title="Rejected step" description={["What the user sees when the report couldn't be sent"]}>
      <StoryPart title="Desktop">
        <Step />
      </StoryPart>

      <StoryPart title="Sending again">
        <Step loading={true} />
      </StoryPart>

      <StoryPart title="Mobile" style={styles.mobile}>
        <Step />
      </StoryPart>
    </StoryBlock>
  </WithCurrentColor>`,...z.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    onRetry: fn()
  },
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render,
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole("button", {
      name: "Try again"
    }));
    await expect(args.onRetry).toHaveBeenCalledTimes(1);
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    loading: true,
    onRetry: fn()
  },
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render,
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    const button = canvas.getByRole("button", {
      name: "Try again"
    });
    await expect(button).toHaveAttribute("aria-busy", "true");
    await userEvent.click(button);
    await expect(args.onRetry).not.toHaveBeenCalled();
  }
}`,...H.parameters?.docs?.source}}},U=[`States`,`TryAgain`,`SendingAgain`]}))();export{H as SendingAgain,z as States,V as TryAgain,U as __namedExportsOrder,I as default};
//# sourceMappingURL=FraudReportRejectedStep.stories-CCIcX49w.js.map