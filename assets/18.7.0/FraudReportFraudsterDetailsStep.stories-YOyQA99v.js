import{i as e}from"./preload-helper-CCSz8wUY.js";import{Bt as t,Et as n,J as r,m as i,p as a}from"./ScrollView-D_eUZDUF.js";import{n as o,t as s}from"./function-ppNUHeEM.js";import{n as c,r as l,t as u}from"./_StoriesComponents-B95OZBR4.js";import{n as d,r as f}from"./FraudReportLayout-Dc2LKJo1.js";import{i as p,t as m}from"./FraudsterDetailsStep-DyF6d_Sc.js";var h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;e((()=>{i(),s(),n(),f(),p(),l(),h=r(),{expect:g,fn:_,waitFor:v,within:y}=__STORYBOOK_MODULE_TEST__,b={title:`Fraud report/FraudReportFraudsterDetailsStep`,component:m},x=t.create({mobile:{maxWidth:390}}),S={fraudsterChannels:[`Phone`],sharedInformationWithFraudster:[`SwanPasscode`]},C=({values:e={},loading:t,onNext:n=o,onPrevious:r=o})=>(0,h.jsx)(d,{activeStep:`Fraudster`,detailsSteps:[`Fraudster`],children:(0,h.jsx)(m,{values:e,loading:t,onNext:n,onPrevious:r})}),w={render:()=>(0,h.jsx)(a,{variant:`live`,children:(0,h.jsxs)(u,{title:`Fraudster details step`,description:[`How the fraudster acted`],children:[(0,h.jsx)(c,{title:`No answer yet`,children:(0,h.jsx)(C,{})}),(0,h.jsx)(c,{title:`Shared information`,children:(0,h.jsx)(C,{values:S})}),(0,h.jsx)(c,{title:`Nothing shared`,children:(0,h.jsx)(C,{values:{fraudsterChannels:[`Email`],sharedInformationWithFraudster:[`None`]}})}),(0,h.jsx)(c,{title:`Saving`,children:(0,h.jsx)(C,{values:S,loading:!0})}),(0,h.jsx)(c,{title:`No answer yet, mobile`,style:x.mobile,children:(0,h.jsx)(C,{})}),(0,h.jsx)(c,{title:`Shared information, mobile`,style:x.mobile,children:(0,h.jsx)(C,{values:S})})]})})},T=e=>(0,h.jsx)(a,{variant:`live`,children:(0,h.jsx)(C,{...e})}),E={args:{values:{},onNext:_(),onPrevious:_()},parameters:{a11y:{test:`off`}},render:T,play:async({canvas:e,userEvent:t})=>{await g(e.queryByText(`What did you share?`)).toBeNull(),await t.click(e.getByText(`Yes`)),await g(await e.findByText(`What did you share?`)).toBeVisible(),await t.click(e.getByText(`No`)),await v(()=>g(e.queryByText(`What did you share?`)).toBeNull())}},D={args:{values:{},onNext:_(),onPrevious:_()},parameters:{a11y:{test:`off`}},render:T,play:async({args:e,canvas:t,userEvent:n})=>{let r=y(document.body);await n.click(t.getByRole(`button`,{name:/How did they contact you\?/})),await n.click(await r.findByText(`Phone call`)),await n.click(t.getByText(`Yes`)),await n.click(await t.findByRole(`button`,{name:/What did you share\?/})),await n.click(await r.findByText(`Passcode used to confirm payments`)),await n.click(t.getByRole(`button`,{name:`Continue`})),await v(()=>g(e.onNext).toHaveBeenCalledTimes(1)),await g(e.onNext).toHaveBeenCalledWith({fraudsterChannels:[`Phone`],sharedInformationWithFraudster:[`SwanPasscode`]})}},O={args:{values:{},onNext:_(),onPrevious:_()},parameters:{a11y:{test:`off`}},render:T,play:async({canvas:e,userEvent:t})=>{let n=y(document.body);await t.click(e.getByRole(`button`,{name:/How did they contact you\?/})),await t.type(await n.findByRole(`searchbox`),`Carrier pigeon`),await g(await n.findByText(`Empty result`)).toBeVisible()}},k={args:{values:S,onNext:_(),onPrevious:_()},parameters:{a11y:{test:`off`}},render:T,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByText(`No`)),await v(()=>g(t.queryByText(`What did you share?`)).toBeNull()),await n.click(t.getByText(`Yes`)),await g(await t.findByText(`Passcode used to confirm payments`)).toBeVisible(),await n.click(t.getByRole(`button`,{name:`Continue`})),await v(()=>g(e.onNext).toHaveBeenCalledTimes(1)),await g(e.onNext).toHaveBeenCalledWith(S)}},A={args:{values:S,onNext:_(),onPrevious:_()},parameters:{a11y:{test:`off`}},render:T,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByText(`No`)),await n.click(t.getByRole(`button`,{name:`Continue`})),await v(()=>g(e.onNext).toHaveBeenCalledTimes(1)),await g(e.onNext).toHaveBeenCalledWith({fraudsterChannels:[`Phone`],sharedInformationWithFraudster:[`None`]})}},j={args:{values:{},onNext:_(),onPrevious:_()},parameters:{a11y:{test:`off`}},render:T,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByRole(`button`,{name:`Continue`})),await v(()=>g(e.onNext).toHaveBeenCalledTimes(1)),await g(e.onNext).toHaveBeenCalledWith({fraudsterChannels:void 0,sharedInformationWithFraudster:void 0})}},M={args:{values:{},onNext:_(),onPrevious:_()},parameters:{a11y:{test:`off`}},render:T,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByRole(`button`,{name:`Previous`})),await g(e.onPrevious).toHaveBeenCalledTimes(1),await g(e.onNext).not.toHaveBeenCalled()}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => <WithCurrentColor variant="live">
      <StoryBlock title="Fraudster details step" description={["How the fraudster acted"]}>
        <StoryPart title="No answer yet">
          <Step />
        </StoryPart>

        <StoryPart title="Shared information">
          <Step values={answers} />
        </StoryPart>

        <StoryPart title="Nothing shared">
          <Step values={{
          fraudsterChannels: ["Email"],
          sharedInformationWithFraudster: ["None"]
        }} />
        </StoryPart>

        <StoryPart title="Saving">
          <Step values={answers} loading={true} />
        </StoryPart>

        <StoryPart title="No answer yet, mobile" style={styles.mobile}>
          <Step />
        </StoryPart>

        <StoryPart title="Shared information, mobile" style={styles.mobile}>
          <Step values={answers} />
        </StoryPart>
      </StoryBlock>
    </WithCurrentColor>
}`,...w.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    values: {},
    onNext: fn(),
    onPrevious: fn()
  },
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render,
  play: async ({
    canvas,
    userEvent
  }) => {
    await expect(canvas.queryByText("What did you share?")).toBeNull();
    await userEvent.click(canvas.getByText("Yes"));
    await expect(await canvas.findByText("What did you share?")).toBeVisible();
    await userEvent.click(canvas.getByText("No"));
    await waitFor(() => expect(canvas.queryByText("What did you share?")).toBeNull());
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    values: {},
    onNext: fn(),
    onPrevious: fn()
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
    const list = within(document.body);
    await userEvent.click(canvas.getByRole("button", {
      name: /How did they contact you\\?/
    }));
    await userEvent.click(await list.findByText("Phone call"));
    await userEvent.click(canvas.getByText("Yes"));
    await userEvent.click(await canvas.findByRole("button", {
      name: /What did you share\\?/
    }));
    await userEvent.click(await list.findByText("Passcode used to confirm payments"));
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await waitFor(() => expect(args.onNext).toHaveBeenCalledTimes(1));
    await expect(args.onNext).toHaveBeenCalledWith({
      fraudsterChannels: ["Phone"],
      sharedInformationWithFraudster: ["SwanPasscode"]
    });
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    values: {},
    onNext: fn(),
    onPrevious: fn()
  },
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render,
  play: async ({
    canvas,
    userEvent
  }) => {
    const list = within(document.body);
    await userEvent.click(canvas.getByRole("button", {
      name: /How did they contact you\\?/
    }));
    await userEvent.type(await list.findByRole("searchbox"), "Carrier pigeon");
    await expect(await list.findByText("Empty result")).toBeVisible();
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    values: answers,
    onNext: fn(),
    onPrevious: fn()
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
    await userEvent.click(canvas.getByText("No"));
    await waitFor(() => expect(canvas.queryByText("What did you share?")).toBeNull());
    await userEvent.click(canvas.getByText("Yes"));
    await expect(await canvas.findByText("Passcode used to confirm payments")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await waitFor(() => expect(args.onNext).toHaveBeenCalledTimes(1));
    await expect(args.onNext).toHaveBeenCalledWith(answers);
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    values: answers,
    onNext: fn(),
    onPrevious: fn()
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
    await userEvent.click(canvas.getByText("No"));
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await waitFor(() => expect(args.onNext).toHaveBeenCalledTimes(1));
    await expect(args.onNext).toHaveBeenCalledWith({
      fraudsterChannels: ["Phone"],
      sharedInformationWithFraudster: ["None"]
    });
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    values: {},
    onNext: fn(),
    onPrevious: fn()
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
      name: "Continue"
    }));
    await waitFor(() => expect(args.onNext).toHaveBeenCalledTimes(1));
    await expect(args.onNext).toHaveBeenCalledWith({
      fraudsterChannels: undefined,
      sharedInformationWithFraudster: undefined
    });
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    values: {},
    onNext: fn(),
    onPrevious: fn()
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
      name: "Previous"
    }));
    await expect(args.onPrevious).toHaveBeenCalledTimes(1);
    await expect(args.onNext).not.toHaveBeenCalled();
  }
}`,...M.parameters?.docs?.source}}},N=[`States`,`ShowWhatWasShared`,`Answer`,`SearchWithoutMatch`,`SharedItemsAfterNoThenYes`,`NothingShared`,`NoAnswer`,`Previous`]}))();export{D as Answer,j as NoAnswer,A as NothingShared,M as Previous,O as SearchWithoutMatch,k as SharedItemsAfterNoThenYes,E as ShowWhatWasShared,w as States,N as __namedExportsOrder,b as default};
//# sourceMappingURL=FraudReportFraudsterDetailsStep.stories-YOyQA99v.js.map