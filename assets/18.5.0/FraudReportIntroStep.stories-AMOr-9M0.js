import{i as e}from"./preload-helper-CCSz8wUY.js";import{Bt as t,Et as n,J as r,g as i,h as a,ht as o,i as s,m as c,mt as l,o as u,p as d,r as f,s as p,vt as m}from"./ScrollView-DD_gbYw2.js";import{r as h,t as g}from"./LakeButton-XLAtWCA4.js";import{n as _,t as v}from"./BulletList-D6Rrsh76.js";import{n as y,t as b}from"./function-6Ygm-wH_.js";import{a as x,r as S,s as C}from"./i18n-r3S60tsR.js";import{n as w,t as T}from"./ResponsiveContainer-w_GiGZRV.js";import{i as E,t as D}from"./Tile-CerFstR5.js";import{n as O,r as k,t as A}from"./_StoriesComponents-DXRguvF-.js";import{r as j}from"./transactions-CyPlGQHd.js";var M,N,P,F,I=e((()=>{i(),_(),h(),p(),w(),s(),E(),m(),n(),j(),x(),M=r(),N=t.create({root:{alignSelf:`stretch`}}),P=e=>(0,M.jsx)(u,{variant:`smallMedium`,color:o.gray[500],children:e}),F=({onStart:e})=>(0,M.jsx)(T,{breakpoint:l.medium,style:N.root,children:({small:t})=>{let n=t?24:32;return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(D,{title:C(`fraudReport.intro.title`),description:C(`fraudReport.intro.description`),paddingVertical:n,paddingHorizontal:n}),(0,M.jsx)(f,{height:t?24:48}),(0,M.jsxs)(D,{title:C(`fraudReport.intro.rulesTitle`),paddingVertical:n,paddingHorizontal:n,children:[(0,M.jsx)(v,{variant:`smallRegular`,color:o.gray[500],items:[S(`fraudReport.intro.rule.oneVictim`,{bold:P}),S(`fraudReport.intro.rule.transactions`,{bold:P,max:100}),S(`fraudReport.intro.rule.refund`,{bold:P}),S(`fraudReport.intro.rule.deadline`,{bold:P}),S(`fraudReport.intro.rule.saved`,{bold:P}),S(`fraudReport.intro.rule.policeReport`,{bold:P})]}),(0,M.jsx)(f,{height:t?24:32}),(0,M.jsx)(u,{variant:`medium`,color:o.gray[500],children:C(`fraudReport.intro.falseInformation`)})]}),(0,M.jsx)(f,{height:t?24:48}),(0,M.jsx)(a,{direction:`row`,children:(0,M.jsx)(g,{color:`current`,onPress:e,children:C(`fraudReport.intro.start`)})})]})}}),F.__docgenInfo={description:``,methods:[],displayName:`IntroStep`,props:{onStart:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``}}}})),L,R,z,B,V,H,U,W;e((()=>{c(),b(),n(),I(),j(),k(),L=r(),{expect:R,fn:z}=__STORYBOOK_MODULE_TEST__,B={title:`Fraud report/FraudReportIntroStep`,component:F},V=t.create({mobile:{maxWidth:390}}),H=()=>(0,L.jsx)(d,{variant:`live`,children:(0,L.jsxs)(A,{title:`Intro step`,description:[`What the user reads before starting a report`],children:[(0,L.jsx)(O,{title:`Desktop`,children:(0,L.jsx)(F,{onStart:y})}),(0,L.jsx)(O,{title:`Mobile`,style:V.mobile,children:(0,L.jsx)(F,{onStart:y})})]})}),U={args:{onStart:z()},parameters:{a11y:{test:`off`}},render:e=>(0,L.jsx)(d,{variant:`live`,children:(0,L.jsx)(F,{...e})}),play:async({args:e,canvas:t,userEvent:n})=>{await R(t.getByText(`100 transactions`)).toBeVisible(),await n.click(t.getByRole(`button`,{name:`Start`})),await R(e.onStart).toHaveBeenCalledTimes(1)}},H.__docgenInfo={description:``,methods:[],displayName:`States`},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`() => <WithCurrentColor variant="live">
    <StoryBlock title="Intro step" description={["What the user reads before starting a report"]}>
      <StoryPart title="Desktop">
        <IntroStep onStart={noop} />
      </StoryPart>

      <StoryPart title="Mobile" style={styles.mobile}>
        <IntroStep onStart={noop} />
      </StoryPart>
    </StoryBlock>
  </WithCurrentColor>`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    onStart: fn()
  },
  // States runs the a11y checks on the same screen
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: args => <WithCurrentColor variant="live">
      <IntroStep {...args} />
    </WithCurrentColor>,
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    await expect(canvas.getByText(\`\${MAX_TRANSACTIONS} transactions\`)).toBeVisible();
    await userEvent.click(canvas.getByRole("button", {
      name: "Start"
    }));
    await expect(args.onStart).toHaveBeenCalledTimes(1);
  }
}`,...U.parameters?.docs?.source}}},W=[`States`,`Start`]}))();export{U as Start,H as States,W as __namedExportsOrder,B as default};
//# sourceMappingURL=FraudReportIntroStep.stories-AMOr-9M0.js.map