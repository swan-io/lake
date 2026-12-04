import{i as e}from"./preload-helper-CCSz8wUY.js";import{Bt as t,Et as n,J as r,g as i,h as a,i as o,m as s,p as c,r as l}from"./ScrollView-D_eUZDUF.js";import{r as u,t as d}from"./LakeButton-3LKHGKrH.js";import{n as f,t as p}from"./function-ppNUHeEM.js";import{n as m,r as h,t as g}from"./_StoriesComponents-B95OZBR4.js";import{n as _,r as v}from"./FraudReportLayout-Dc2LKJo1.js";import{n as y,r as b}from"./fakeApi-Bp7ZPDmY.js";import{n as x,t as S}from"./TransactionsStep-WOHWK3gW.js";var C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J;e((()=>{i(),u(),o(),s(),p(),n(),v(),x(),b(),h(),C=r(),{expect:w,fn:T,waitFor:E}=__STORYBOOK_MODULE_TEST__,D={title:`Fraud report/FraudReportTransactionsStep`,component:S},O=t.create({mobile:{maxWidth:390}}),k=y(`abe8df9b-1877-46ac-8535-ed01d88be739`,`CardOutDebit`,{executionDate:`2026-11-04T09:12:00.000Z`,counterparty:`REWE`,amount:{value:`3010.99`,currency:`EUR`}}),A=y(`1de6ae7d-d05e-4dc0-8ed8-7c98c9849d69`,`SepaCreditTransferOut`,{executionDate:`2026-05-27T14:30:00.000Z`,counterparty:`Edeka`,amount:{value:`657.75`,currency:`EUR`}}),j=y(`79a640cb-6223-423c-8321-4192f73f668b`,`SepaInstantCreditTransferOut`,{executionDate:`2026-07-26T08:05:00.000Z`,counterparty:`IKEA`,amount:{value:`8506.00`,currency:`EUR`}}),M=y(`c3f1a2b4-5d6e-4f70-8a9b-0c1d2e3f4a5b`,`CardOutDebit`,{executionDate:`2026-10-12T17:45:00.000Z`,counterparty:`Lidl`,amount:{value:`9434.69`,currency:`EUR`}}),N=[k,A,j],P=({visible:e,selected:t,onConfirm:n,onClose:r})=>e?(0,C.jsxs)(a,{direction:`row`,children:[(0,C.jsx)(d,{size:`small`,color:`current`,onPress:()=>n([...t,M,M]),children:`Add Lidl`}),(0,C.jsx)(l,{width:12}),(0,C.jsx)(d,{size:`small`,color:`current`,onPress:()=>n([A,M]),children:`Keep Edeka and Lidl`}),(0,C.jsx)(l,{width:12}),(0,C.jsx)(d,{size:`small`,color:`current`,onPress:()=>n([]),children:`Clear selection`}),(0,C.jsx)(l,{width:12}),(0,C.jsx)(d,{size:`small`,mode:`secondary`,onPress:r,children:`Close picker`})]}):null,F=e=>(0,C.jsx)(P,{...e}),I=({values:e={transactions:N},loading:t,onNext:n=f,onPrevious:r=f})=>(0,C.jsx)(_,{activeStep:`Transactions`,detailsSteps:[],children:(0,C.jsx)(S,{values:e,loading:t,onNext:n,onPrevious:r,renderPicker:F})}),L=()=>(0,C.jsx)(c,{variant:`live`,children:(0,C.jsxs)(g,{title:`Transactions step`,description:[`The transactions the user reports`],children:[(0,C.jsx)(m,{title:`Selected transactions`,children:(0,C.jsx)(I,{})}),(0,C.jsx)(m,{title:`No transaction selected`,children:(0,C.jsx)(I,{values:{transactions:[]}})}),(0,C.jsx)(m,{title:`Saving`,children:(0,C.jsx)(I,{loading:!0})}),(0,C.jsx)(m,{title:`Selected transactions, mobile`,style:O.mobile,children:(0,C.jsx)(I,{})}),(0,C.jsx)(m,{title:`No transaction selected, mobile`,style:O.mobile,children:(0,C.jsx)(I,{values:{transactions:[]}})})]})}),R=e=>(0,C.jsx)(c,{variant:`live`,children:(0,C.jsx)(I,{...e})}),z={args:{values:{transactions:N},onNext:T(),onPrevious:T()},parameters:{a11y:{test:`off`}},render:R,play:async({args:e,canvas:t,userEvent:n})=>{await w(await t.findByText(`€12,174.74`)).toBeVisible(),await w(t.getAllByText(`3`)).toHaveLength(2),await n.click(t.getByRole(`button`,{name:`Remove IKEA, €8,506.00, 26/07/2026`})),await E(()=>w(t.queryByText(`IKEA`)).toBeNull()),await E(()=>w(t.getByRole(`button`,{name:`Remove Edeka, €657.75, 27/05/2026`})).toHaveFocus()),await w(await t.findByText(`€3,668.74`)).toBeVisible(),await w(t.getAllByText(`2`)).toHaveLength(2),await n.click(t.getByRole(`button`,{name:`Continue`})),await w(e.onNext).toHaveBeenCalledTimes(1),await w(e.onNext).toHaveBeenCalledWith({transactions:[k,A]})}},B={args:{values:{transactions:[k]},onNext:T(),onPrevious:T()},parameters:{a11y:{test:`off`}},render:R,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByRole(`button`,{name:`Remove REWE, €3,010.99, 04/11/2026`})),await w(await t.findByText(`No transactions`)).toBeVisible(),await E(()=>w(t.getByRole(`button`,{name:`Select transactions`})).toHaveFocus()),await w(t.getByText(`Select at least one transaction to continue.`)).toBeVisible(),await w(t.getByRole(`button`,{name:`Continue`})).toHaveAttribute(`aria-disabled`,`true`),await n.click(t.getByRole(`button`,{name:`Continue`})),await w(e.onNext).not.toHaveBeenCalled()}},V={args:{values:{transactions:[]},onNext:T(),onPrevious:T()},parameters:{a11y:{test:`off`}},render:R,play:async({args:e,canvas:t,userEvent:n})=>{await w(await t.findByText(`No transactions`)).toBeVisible(),await w(t.getByRole(`button`,{name:`Continue`})).toHaveAttribute(`aria-disabled`,`true`),await n.click(t.getByRole(`button`,{name:`Continue`})),await w(e.onNext).not.toHaveBeenCalled()}},H={args:{values:{transactions:N},onNext:T(),onPrevious:T()},parameters:{a11y:{test:`off`}},render:R,play:async({args:e,canvas:t,userEvent:n})=>{await w(t.queryByRole(`button`,{name:`Add Lidl`})).toBeNull(),await n.click(t.getByRole(`button`,{name:`Remove IKEA, €8,506.00, 26/07/2026`})),await n.click(t.getByRole(`button`,{name:`Select transactions`})),await n.click(await t.findByRole(`button`,{name:`Add Lidl`})),await w(await t.findByText(`Lidl`)).toBeVisible(),await w(t.getAllByText(`Lidl`)).toHaveLength(1),await w(t.queryByRole(`button`,{name:`Add Lidl`})).toBeNull(),await n.click(t.getByRole(`button`,{name:`Continue`})),await w(e.onNext).toHaveBeenCalledWith({transactions:[k,A,M]})}},U={args:{values:{transactions:N},onNext:T(),onPrevious:T()},parameters:{a11y:{test:`off`}},render:R,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByRole(`button`,{name:`Select transactions`})),await n.click(await t.findByRole(`button`,{name:`Keep Edeka and Lidl`})),await E(()=>w(t.queryByText(`REWE`)).toBeNull()),await w(t.queryByText(`IKEA`)).toBeNull(),await w(await t.findByText(`€10,092.44`)).toBeVisible(),await n.click(t.getByRole(`button`,{name:`Continue`})),await w(e.onNext).toHaveBeenCalledWith({transactions:[A,M]})}},W={args:{values:{transactions:N},onNext:T(),onPrevious:T()},parameters:{a11y:{test:`off`}},render:R,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByRole(`button`,{name:`Select transactions`})),await n.click(await t.findByRole(`button`,{name:`Clear selection`})),await w(await t.findByText(`No transactions`)).toBeVisible(),await w(t.getByRole(`button`,{name:`Continue`})).toHaveAttribute(`aria-disabled`,`true`),await n.click(t.getByRole(`button`,{name:`Continue`})),await w(e.onNext).not.toHaveBeenCalled()}},G={args:{values:{transactions:N},loading:!0,onNext:T(),onPrevious:T()},parameters:{a11y:{test:`off`}},render:R,play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:`Remove IKEA, €8,506.00, 26/07/2026`});await w(n).toHaveAttribute(`aria-disabled`,`true`),await w(e.getByRole(`button`,{name:`Select transactions`})).toHaveAttribute(`aria-disabled`,`true`),await t.click(n),await w(e.getByText(`IKEA`)).toBeVisible()}},K={args:{values:{transactions:N},onNext:T(),onPrevious:T()},parameters:{a11y:{test:`off`}},render:R,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByRole(`button`,{name:`Select transactions`})),await n.click(await t.findByRole(`button`,{name:`Close picker`})),await E(()=>w(t.queryByRole(`button`,{name:`Close picker`})).toBeNull()),await n.click(t.getByRole(`button`,{name:`Continue`})),await w(e.onNext).toHaveBeenCalledWith({transactions:N})}},q={args:{values:{transactions:N},onNext:T(),onPrevious:T()},parameters:{a11y:{test:`off`}},render:R,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByRole(`button`,{name:`Previous`})),await w(e.onPrevious).toHaveBeenCalledTimes(1),await w(e.onNext).not.toHaveBeenCalled()}},L.__docgenInfo={description:``,methods:[],displayName:`States`},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`() => <WithCurrentColor variant="live">
    <StoryBlock title="Transactions step" description={["The transactions the user reports"]}>
      <StoryPart title="Selected transactions">
        <Step />
      </StoryPart>

      <StoryPart title="No transaction selected">
        <Step values={{
        transactions: []
      }} />
      </StoryPart>

      <StoryPart title="Saving">
        <Step loading={true} />
      </StoryPart>

      <StoryPart title="Selected transactions, mobile" style={styles.mobile}>
        <Step />
      </StoryPart>

      <StoryPart title="No transaction selected, mobile" style={styles.mobile}>
        <Step values={{
        transactions: []
      }} />
      </StoryPart>
    </StoryBlock>
  </WithCurrentColor>`,...L.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    values: {
      transactions: selection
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
    await expect(await canvas.findByText("€12,174.74")).toBeVisible();
    await expect(canvas.getAllByText("3")).toHaveLength(2);
    await userEvent.click(canvas.getByRole("button", {
      name: "Remove IKEA, €8,506.00, 26/07/2026"
    }));
    await waitFor(() => expect(canvas.queryByText("IKEA")).toBeNull());
    await waitFor(() => expect(canvas.getByRole("button", {
      name: "Remove Edeka, €657.75, 27/05/2026"
    })).toHaveFocus());
    await expect(await canvas.findByText("€3,668.74")).toBeVisible();
    await expect(canvas.getAllByText("2")).toHaveLength(2);
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await expect(args.onNext).toHaveBeenCalledTimes(1);
    await expect(args.onNext).toHaveBeenCalledWith({
      transactions: [rewe, edeka]
    });
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    values: {
      transactions: [rewe]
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
    await userEvent.click(canvas.getByRole("button", {
      name: "Remove REWE, €3,010.99, 04/11/2026"
    }));
    await expect(await canvas.findByText("No transactions")).toBeVisible();
    await waitFor(() => expect(canvas.getByRole("button", {
      name: "Select transactions"
    })).toHaveFocus());
    await expect(canvas.getByText("Select at least one transaction to continue.")).toBeVisible();
    await expect(canvas.getByRole("button", {
      name: "Continue"
    })).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await expect(args.onNext).not.toHaveBeenCalled();
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    values: {
      transactions: []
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
    await expect(await canvas.findByText("No transactions")).toBeVisible();
    await expect(canvas.getByRole("button", {
      name: "Continue"
    })).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await expect(args.onNext).not.toHaveBeenCalled();
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    values: {
      transactions: selection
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
    await expect(canvas.queryByRole("button", {
      name: "Add Lidl"
    })).toBeNull();
    await userEvent.click(canvas.getByRole("button", {
      name: "Remove IKEA, €8,506.00, 26/07/2026"
    }));
    await userEvent.click(canvas.getByRole("button", {
      name: "Select transactions"
    }));
    await userEvent.click(await canvas.findByRole("button", {
      name: "Add Lidl"
    }));
    await expect(await canvas.findByText("Lidl")).toBeVisible();
    await expect(canvas.getAllByText("Lidl")).toHaveLength(1);
    await expect(canvas.queryByRole("button", {
      name: "Add Lidl"
    })).toBeNull();
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await expect(args.onNext).toHaveBeenCalledWith({
      transactions: [rewe, edeka, lidl]
    });
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    values: {
      transactions: selection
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
    await userEvent.click(canvas.getByRole("button", {
      name: "Select transactions"
    }));
    await userEvent.click(await canvas.findByRole("button", {
      name: "Keep Edeka and Lidl"
    }));
    await waitFor(() => expect(canvas.queryByText("REWE")).toBeNull());
    await expect(canvas.queryByText("IKEA")).toBeNull();
    await expect(await canvas.findByText("€10,092.44")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await expect(args.onNext).toHaveBeenCalledWith({
      transactions: [edeka, lidl]
    });
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    values: {
      transactions: selection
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
    await userEvent.click(canvas.getByRole("button", {
      name: "Select transactions"
    }));
    await userEvent.click(await canvas.findByRole("button", {
      name: "Clear selection"
    }));
    await expect(await canvas.findByText("No transactions")).toBeVisible();
    await expect(canvas.getByRole("button", {
      name: "Continue"
    })).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await expect(args.onNext).not.toHaveBeenCalled();
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    values: {
      transactions: selection
    },
    loading: true,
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
    const remove = canvas.getByRole("button", {
      name: "Remove IKEA, €8,506.00, 26/07/2026"
    });
    await expect(remove).toHaveAttribute("aria-disabled", "true");
    await expect(canvas.getByRole("button", {
      name: "Select transactions"
    })).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(remove);
    await expect(canvas.getByText("IKEA")).toBeVisible();
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    values: {
      transactions: selection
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
    await userEvent.click(canvas.getByRole("button", {
      name: "Select transactions"
    }));
    await userEvent.click(await canvas.findByRole("button", {
      name: "Close picker"
    }));
    await waitFor(() => expect(canvas.queryByRole("button", {
      name: "Close picker"
    })).toBeNull());
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await expect(args.onNext).toHaveBeenCalledWith({
      transactions: selection
    });
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    values: {
      transactions: selection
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
    await userEvent.click(canvas.getByRole("button", {
      name: "Previous"
    }));
    await expect(args.onPrevious).toHaveBeenCalledTimes(1);
    await expect(args.onNext).not.toHaveBeenCalled();
  }
}`,...q.parameters?.docs?.source}}},J=[`States`,`RemoveTransaction`,`RemoveLastTransaction`,`EmptySelection`,`SelectTransactions`,`ReplaceSelection`,`ClearSelection`,`Saving`,`ClosePicker`,`Previous`]}))();export{W as ClearSelection,K as ClosePicker,V as EmptySelection,q as Previous,B as RemoveLastTransaction,z as RemoveTransaction,U as ReplaceSelection,G as Saving,H as SelectTransactions,L as States,J as __namedExportsOrder,D as default};
//# sourceMappingURL=FraudReportTransactionsStep.stories-BrHlLlEy.js.map