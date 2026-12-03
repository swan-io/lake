import{i as e}from"./preload-helper-CCSz8wUY.js";import{Bt as t,Et as n,Ft as r,J as i,m as a,p as o}from"./ScrollView-D209UmV8.js";import{n as s,t as c}from"./function-CFY9kMSn.js";import{n as l,r as u,t as d}from"./_StoriesComponents-Dg8d1SrB.js";import{n as f,t as p}from"./validation-Cw_4Eb92.js";import{n as m,r as h}from"./FraudReportLayout-wUIibp73.js";import{r as g,t as _}from"./IncidentStep-Xj_NcZ13.js";var v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R;e((()=>{a(),c(),n(),h(),g(),f(),u(),v=i(),{expect:y,fn:b,waitFor:x,within:S}=__STORYBOOK_MODULE_TEST__,C={title:`Fraud report/FraudReportIncidentStep`,component:_},w=t.create({mobile:{maxWidth:390}}),T={reportedReason:`Manipulated`,reportedTypology:`FakeAdvisor`,description:`Someone called me pretending to be my bank advisor and asked me to approve a payment.`,discoveredAt:`2026-10-21`},E={...T,description:`a`.repeat(p+1),discoveredAt:`2999-01-01`},D=({values:e={},loading:t,onNext:n=s,onPrevious:r=s})=>(0,v.jsx)(m,{activeStep:`Incident`,detailsSteps:[],children:(0,v.jsx)(_,{values:e,loading:t,onNext:n,onPrevious:r})}),O={render:()=>(0,v.jsx)(o,{variant:`live`,children:(0,v.jsxs)(d,{title:`Incident step`,description:[`What happened during the fraud`],children:[(0,v.jsx)(l,{title:`Missing answers`,children:(0,v.jsx)(r,{testID:`missingAnswers`,children:(0,v.jsx)(D,{})})}),(0,v.jsx)(l,{title:`Invalid answers`,children:(0,v.jsx)(r,{testID:`invalidAnswers`,children:(0,v.jsx)(D,{values:E})})}),(0,v.jsx)(l,{title:`No answer yet`,children:(0,v.jsx)(D,{})}),(0,v.jsx)(l,{title:`Tricked into paying`,children:(0,v.jsx)(D,{values:T})}),(0,v.jsx)(l,{title:`Not tricked, no date`,children:(0,v.jsx)(D,{values:{reportedReason:`Unauthorized`,reportedTypology:`Other`,description:`I don't recognize this card payment.`}})}),(0,v.jsx)(l,{title:`Saving`,children:(0,v.jsx)(D,{values:T,loading:!0})}),(0,v.jsx)(l,{title:`No answer yet, mobile`,style:w.mobile,children:(0,v.jsx)(D,{})}),(0,v.jsx)(l,{title:`Tricked into paying, mobile`,style:w.mobile,children:(0,v.jsx)(D,{values:T})})]})}),play:async({canvas:e,userEvent:t})=>{for(let n of[`missingAnswers`,`invalidAnswers`])await t.click(S(e.getByTestId(n)).getByRole(`button`,{name:`Continue`}));await e.findByText(`Select Yes or No.`),await e.findByText(`Keep this under 2,000 characters.`)}},k=e=>(0,v.jsx)(o,{variant:`live`,children:(0,v.jsx)(D,{...e})}),A={args:{values:{},onNext:b(),onPrevious:b()},parameters:{a11y:{test:`off`}},render:k,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByRole(`button`,{name:`Continue`})),await y(await t.findByText(`Select Yes or No.`)).toBeVisible(),await y(await t.findByText(`Tell us what happened.`)).toBeVisible(),await y(await t.findByText(`Select the type of fraud.`)).toBeVisible(),await y(e.onNext).not.toHaveBeenCalled()}},j={args:{values:E,onNext:b(),onPrevious:b()},parameters:{a11y:{test:`off`}},render:k,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByRole(`button`,{name:`Continue`})),await y(await t.findByText(`Keep this under 2,000 characters.`)).toBeVisible(),await y(await t.findByText(`Enter a date that's today or earlier.`)).toBeVisible(),await y(e.onNext).not.toHaveBeenCalled()}},M={args:{values:{...T,discoveredAt:void 0},onNext:b(),onPrevious:b()},parameters:{a11y:{test:`off`}},render:k,play:async({args:e,canvas:t,userEvent:n})=>{await n.type(t.getByPlaceholderText(`Day`),`31`),await n.click(t.getByRole(`button`,{name:`Month`})),await n.click(S(document.body).getByRole(`option`,{name:`February`})),await n.type(t.getByPlaceholderText(`Year`),`2026`),await n.click(t.getByRole(`button`,{name:`Continue`})),await y(await t.findByText(`Enter a valid date.`)).toBeVisible(),await y(e.onNext).not.toHaveBeenCalled()}},N={args:{values:{},onNext:b(),onPrevious:b()},parameters:{a11y:{test:`off`}},render:k,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByText(`Yes`)),await n.type(t.getByRole(`textbox`,{name:`What happened`}),`A fake advisor`),await n.click(t.getByRole(`button`,{name:`Type of fraud`})),await n.click(S(document.body).getByRole(`option`,{name:`Fake bank advisor`})),await n.type(t.getByPlaceholderText(`Day`),`21`),await n.click(t.getByRole(`button`,{name:`Month`})),await n.click(S(document.body).getByRole(`option`,{name:`October`})),await n.type(t.getByPlaceholderText(`Year`),`2026`),await n.click(t.getByRole(`button`,{name:`Continue`})),await x(()=>y(e.onNext).toHaveBeenCalledTimes(1)),await y(e.onNext).toHaveBeenCalledWith({reportedReason:`Manipulated`,reportedTypology:`FakeAdvisor`,description:`A fake advisor`,discoveredAt:`2026-10-21`})}},P={args:{values:T,onNext:b(),onPrevious:b()},parameters:{a11y:{test:`off`}},render:k,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByText(`No`)),await n.click(t.getByRole(`button`,{name:`Continue`})),await x(()=>y(e.onNext).toHaveBeenCalledTimes(1)),await y(e.onNext).toHaveBeenCalledWith({...T,reportedReason:`Unauthorized`})}},F={args:{values:{},onNext:b(),onPrevious:b()},parameters:{a11y:{test:`off`}},render:k,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByRole(`button`,{name:`Previous`})),await y(e.onPrevious).toHaveBeenCalledTimes(1),await y(e.onNext).not.toHaveBeenCalled(),await y(t.queryByText(`Tell us what happened.`)).toBeNull()}},I={args:{values:{...T,discoveredAt:void 0},onNext:b(),onPrevious:b()},parameters:{a11y:{test:`off`}},render:k,play:async({args:e,canvas:t,userEvent:n})=>{await n.type(t.getByPlaceholderText(`Day`),`21`),await n.click(t.getByRole(`button`,{name:`Month`})),await n.click(S(document.body).getByRole(`option`,{name:`October`})),await n.type(t.getByPlaceholderText(`Year`),`2026`),await n.clear(t.getByPlaceholderText(`Day`)),await y(await t.findByText(`Enter a valid date.`)).toBeVisible(),await n.clear(t.getByPlaceholderText(`Year`)),await x(()=>y(t.queryByText(`Enter a valid date.`)).toBeNull()),await n.click(t.getByRole(`button`,{name:`Continue`})),await x(()=>y(e.onNext).toHaveBeenCalledTimes(1)),await y(e.onNext).toHaveBeenCalledWith({...T,discoveredAt:void 0})}},L={args:{values:T,onNext:b(),onPrevious:b()},parameters:{a11y:{test:`off`}},render:k,play:async({args:e,canvas:t,userEvent:n})=>{await n.clear(t.getByPlaceholderText(`Day`)),await n.clear(t.getByPlaceholderText(`Year`)),await n.click(t.getByRole(`button`,{name:`Continue`})),await x(()=>y(e.onNext).toHaveBeenCalledTimes(1)),await y(e.onNext).toHaveBeenCalledWith({...T,discoveredAt:void 0})}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => <WithCurrentColor variant="live">
      <StoryBlock title="Incident step" description={["What happened during the fraud"]}>
        <StoryPart title="Missing answers">
          <View testID="missingAnswers">
            <Step />
          </View>
        </StoryPart>

        <StoryPart title="Invalid answers">
          <View testID="invalidAnswers">
            <Step values={invalidAnswers} />
          </View>
        </StoryPart>

        <StoryPart title="No answer yet">
          <Step />
        </StoryPart>

        <StoryPart title="Tricked into paying">
          <Step values={answers} />
        </StoryPart>

        <StoryPart title="Not tricked, no date">
          <Step values={{
          reportedReason: "Unauthorized",
          reportedTypology: "Other",
          description: "I don't recognize this card payment."
        }} />
        </StoryPart>

        <StoryPart title="Saving">
          <Step values={answers} loading={true} />
        </StoryPart>

        <StoryPart title="No answer yet, mobile" style={styles.mobile}>
          <Step />
        </StoryPart>

        <StoryPart title="Tricked into paying, mobile" style={styles.mobile}>
          <Step values={answers} />
        </StoryPart>
      </StoryBlock>
    </WithCurrentColor>,
  play: async ({
    canvas,
    userEvent
  }) => {
    for (const testId of ["missingAnswers", "invalidAnswers"]) {
      await userEvent.click(within(canvas.getByTestId(testId)).getByRole("button", {
        name: "Continue"
      }));
    }
    await canvas.findByText("Select Yes or No.");
    await canvas.findByText("Keep this under 2,000 characters.");
  }
}`,...O.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
    await expect(await canvas.findByText("Select Yes or No.")).toBeVisible();
    await expect(await canvas.findByText("Tell us what happened.")).toBeVisible();
    await expect(await canvas.findByText("Select the type of fraud.")).toBeVisible();
    await expect(args.onNext).not.toHaveBeenCalled();
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    values: invalidAnswers,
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
    await expect(await canvas.findByText("Keep this under 2,000 characters.")).toBeVisible();
    await expect(await canvas.findByText("Enter a date that's today or earlier.")).toBeVisible();
    await expect(args.onNext).not.toHaveBeenCalled();
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    values: {
      ...answers,
      discoveredAt: undefined
    },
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
    await userEvent.type(canvas.getByPlaceholderText("Day"), "31");
    await userEvent.click(canvas.getByRole("button", {
      name: "Month"
    }));
    await userEvent.click(within(document.body).getByRole("option", {
      name: "February"
    }));
    await userEvent.type(canvas.getByPlaceholderText("Year"), "2026");
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await expect(await canvas.findByText("Enter a valid date.")).toBeVisible();
    await expect(args.onNext).not.toHaveBeenCalled();
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
    await userEvent.click(canvas.getByText("Yes"));
    await userEvent.type(canvas.getByRole("textbox", {
      name: "What happened"
    }), "A fake advisor");
    await userEvent.click(canvas.getByRole("button", {
      name: "Type of fraud"
    }));
    await userEvent.click(within(document.body).getByRole("option", {
      name: "Fake bank advisor"
    }));
    await userEvent.type(canvas.getByPlaceholderText("Day"), "21");
    await userEvent.click(canvas.getByRole("button", {
      name: "Month"
    }));
    await userEvent.click(within(document.body).getByRole("option", {
      name: "October"
    }));
    await userEvent.type(canvas.getByPlaceholderText("Year"), "2026");
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await waitFor(() => expect(args.onNext).toHaveBeenCalledTimes(1));
    await expect(args.onNext).toHaveBeenCalledWith({
      reportedReason: "Manipulated",
      reportedTypology: "FakeAdvisor",
      description: "A fake advisor",
      discoveredAt: "2026-10-21"
    });
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
      ...answers,
      reportedReason: "Unauthorized"
    });
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
    await expect(canvas.queryByText("Tell us what happened.")).toBeNull();
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    values: {
      ...answers,
      discoveredAt: undefined
    },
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
    await userEvent.type(canvas.getByPlaceholderText("Day"), "21");
    await userEvent.click(canvas.getByRole("button", {
      name: "Month"
    }));
    await userEvent.click(within(document.body).getByRole("option", {
      name: "October"
    }));
    await userEvent.type(canvas.getByPlaceholderText("Year"), "2026");
    await userEvent.clear(canvas.getByPlaceholderText("Day"));
    await expect(await canvas.findByText("Enter a valid date.")).toBeVisible();
    await userEvent.clear(canvas.getByPlaceholderText("Year"));
    await waitFor(() => expect(canvas.queryByText("Enter a valid date.")).toBeNull());
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await waitFor(() => expect(args.onNext).toHaveBeenCalledTimes(1));
    await expect(args.onNext).toHaveBeenCalledWith({
      ...answers,
      discoveredAt: undefined
    });
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
    await userEvent.clear(canvas.getByPlaceholderText("Day"));
    await userEvent.clear(canvas.getByPlaceholderText("Year"));
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await waitFor(() => expect(args.onNext).toHaveBeenCalledTimes(1));
    await expect(args.onNext).toHaveBeenCalledWith({
      ...answers,
      discoveredAt: undefined
    });
  }
}`,...L.parameters?.docs?.source}}},R=[`States`,`MissingAnswers`,`InvalidAnswers`,`InvalidDate`,`Answer`,`PreviousAnswers`,`Previous`,`EmptiedDate`,`ClearedSavedDate`]}))();export{N as Answer,L as ClearedSavedDate,I as EmptiedDate,j as InvalidAnswers,M as InvalidDate,A as MissingAnswers,F as Previous,P as PreviousAnswers,O as States,R as __namedExportsOrder,C as default};
//# sourceMappingURL=FraudReportIncidentStep.stories-Dx7qn_BU.js.map