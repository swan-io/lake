import{c as e,i as t}from"./preload-helper-CCSz8wUY.js";import{o as n}from"./iframe-OIOt1f-3.js";import{Bt as r,Et as i,Ft as ee,J as te,ht as ne,vt as re}from"./ScrollView-D_eUZDUF.js";import{n as a,r as ie,t as ae}from"./_StoriesComponents-Dpxf8IjR.js";import{n as oe,t as se}from"./LakeLabel-Bk8yzrNf.js";import{n as ce,t as le}from"./MultiSelect-fkFDpddj.js";var ue,o,s,c,l,u,de,fe,pe,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,me,he,z,B,V,ge,H,U,W,G,K,q,J,Y,X,Z,Q,$,_e;t((()=>{ue=e(n()),i(),oe(),ce(),re(),ie(),o=te(),{expect:s,fireEvent:c,waitFor:l,within:u}=__STORYBOOK_MODULE_TEST__,de=r.create({select:{maxWidth:400},tallPage:{height:2e3}}),fe={title:`Forms/MultiSelect`,component:le},pe=[{label:`Camille`,value:`camille`,group:`C`},{label:`Charlotte`,value:`charlotte`,group:`C`},{label:`Francis`,value:`francis`,group:`F`},{label:`Émilie`,value:`emilie`,group:`E`},{label:`François`,value:`francois`,group:`F`},{label:`Laura`,value:`laura`,group:`L`},{label:`Marie-Anne`,value:`marie_anne`,group:`M`},{label:`Natasha`,value:`natasha`,group:`N`,disabled:!0},{label:`Nicolas`,value:`nicolas`,group:`N`},{label:`Pierre`,value:`pierre`,group:`P`}],d=({initialValues:e=[],withLabel:t=!0,updateDelay:n,...r})=>{let[i,ee]=(0,ue.useState)(e),te=e=>(0,o.jsx)(le,{id:e,placeholder:`Select people...`,filterPlaceholder:`Search...`,emptyResultText:`No result`,values:i,items:pe,onValueChange:n==null?ee:e=>setTimeout(()=>ee(e),n),style:t?void 0:de.select,...r});return t?(0,o.jsx)(se,{label:`People`,style:de.select,render:te}):te()},f=()=>(0,o.jsxs)(ae,{title:`MultiSelect variations`,children:[(0,o.jsx)(a,{title:`Default`,children:(0,o.jsx)(d,{})}),(0,o.jsx)(a,{title:`Without a label`,children:(0,o.jsx)(d,{withLabel:!1})}),(0,o.jsx)(a,{title:`Without groups`,children:(0,o.jsx)(d,{enableGroups:!1})}),(0,o.jsx)(a,{title:`Disabled`,children:(0,o.jsx)(d,{disabled:!0})}),(0,o.jsx)(a,{title:`Disabled with a value`,children:(0,o.jsx)(d,{disabled:!0,initialValues:[`charlotte`]})}),(0,o.jsx)(a,{title:`Without any option`,children:(0,o.jsx)(d,{items:[]})})]}),p=()=>(0,o.jsx)(ae,{title:`MultiSelect colors`,children:Object.keys(ne).map(e=>(0,o.jsx)(a,{title:e,children:(0,o.jsx)(d,{color:e})},e))}),m=[`camille`,`laura`],h=()=>(0,o.jsx)(d,{initialValues:m}),g=()=>(0,o.jsx)(d,{initialValues:m,enableGroups:!1}),_=e=>e.closest(`[tabindex='-1']`),v=()=>(0,o.jsxs)(ae,{title:`MultiSelect with values`,children:[(0,o.jsx)(a,{title:`With a label`,children:(0,o.jsx)(d,{initialValues:m})}),(0,o.jsx)(a,{title:`Without a label`,children:(0,o.jsx)(d,{initialValues:m,withLabel:!1})}),(0,o.jsx)(a,{title:`With an id and no label`,children:(0,o.jsx)(d,{initialValues:m,withLabel:!1,id:`people`})}),(0,o.jsx)(a,{title:`Without a label or a placeholder`,children:(0,o.jsx)(d,{initialValues:m,withLabel:!1,placeholder:``})})]}),y=async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`People`}));let n=await u(document.body).findByRole(`listbox`,{name:`People`});await s(n).toHaveAttribute(`aria-multiselectable`,`true`)},b={a11y:{config:{rules:[{id:`color-contrast-enhanced`,enabled:!1}]}}},x={parameters:b,render:h,play:y},S={parameters:b,render:g,play:y},C={parameters:b,render:h,play:async e=>{let t=u(document.body);await y(e),await s(t.getByRole(`status`)).toBeEmptyDOMElement(),await e.userEvent.type(t.getByRole(`searchbox`),`No one`),await s(t.getByRole(`searchbox`)).toHaveValue(`No one`),await l(()=>s(t.getByRole(`status`)).toHaveTextContent(`No result`)),await s(t.queryByRole(`listbox`)).toBeNull()}},w={parameters:b,render:()=>(0,o.jsx)(d,{initialValues:m,emptyResultText:void 0}),play:async e=>{let t=u(document.body);await y(e),await e.userEvent.type(t.getByRole(`searchbox`),`Nobody`),await u(t.getByRole(`status`)).findByRole(`img`,{name:`Empty result`})}},T={parameters:b,render:()=>(0,o.jsx)(d,{initialValues:m,withLabel:!1}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Select people...`})),await u(document.body).findByRole(`listbox`,{name:`Select people...`})}},E={parameters:b,render:()=>(0,o.jsx)(d,{initialValues:m,withLabel:!1,placeholder:``}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Open`})),await u(document.body).findByRole(`listbox`,{name:`Options`})}},D={parameters:{a11y:{test:`off`}},render:h,play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:`People`});await t.tab(),await s(n).toHaveFocus(),await s(n).toHaveAttribute(`aria-haspopup`,`listbox`),await s(n).toHaveAttribute(`aria-expanded`,`false`),await l(()=>s(getComputedStyle(_(n)).boxShadow).not.toBe(`none`)),await t.keyboard(`{Enter}`),await u(document.body).findByRole(`searchbox`),await s(n).toHaveAttribute(`aria-expanded`,`true`)}},O={parameters:{a11y:{test:`off`}},render:h,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByText(`People`)),await s(e.getByRole(`button`,{name:`People`})).toHaveFocus()}},k={parameters:{a11y:{test:`off`}},render:()=>(0,o.jsx)(d,{disabled:!0,initialValues:m}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:`People`});await s(n).toBeDisabled(),await t.click(e.getByText(`Camille`)),await s(n).toHaveAttribute(`aria-expanded`,`false`)}},A={parameters:{a11y:{test:`off`}},render:h,play:async({canvas:e})=>{let t=e.getByRole(`button`,{name:`People`});await s(await c.keyDown(t,{key:`Enter`,repeat:!0})).toBe(!1),await s(await c.keyDown(t,{key:`Tab`,repeat:!0})).toBe(!0)}},j={parameters:{a11y:{test:`off`}},render:h,play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:`People`}),r=_(n);await t.hover(e.getByText(`Camille`)),await l(()=>s(getComputedStyle(r).boxShadow).not.toBe(`none`)),await t.hover(n),await new Promise(e=>setTimeout(e,300)),await s(getComputedStyle(r).boxShadow).not.toBe(`none`)}},M={parameters:{a11y:{test:`off`}},render:h,play:async({canvas:e})=>{await s(getComputedStyle(e.getByText(`Camille`)).userSelect).toBe(`none`)}},N={parameters:{a11y:{test:`off`}},render:h,play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:`People`}),r=_(n),i=e.getByText(`Camille`);n.focus(),await l(()=>s(getComputedStyle(r).borderColor).toBe(`rgb(115, 114, 118)`)),await t.pointer({keys:`[MouseLeft>]`,target:i}),await new Promise(e=>setTimeout(e,300)),await s(getComputedStyle(r).borderColor).toBe(`rgb(115, 114, 118)`),await t.pointer({keys:`[/MouseLeft]`,target:i})}},P={parameters:{a11y:{test:`off`}},render:h,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`People`})),await t.click(await u(document.body).findByRole(`option`,{name:`Pierre`})),await s(await e.findByRole(`button`,{name:`Remove Pierre`})).toBeVisible()}},F={parameters:{a11y:{test:`off`}},render:h,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Remove Camille`})),await l(()=>s(e.queryByText(`Camille`)).toBeNull()),await s(e.getByText(`Laura`)).toBeVisible(),await s(u(document.body).queryByRole(`searchbox`)).toBeNull(),await s(e.getByRole(`button`,{name:`People`})).toHaveFocus()}},I={parameters:{a11y:{test:`off`}},render:h,play:async({canvas:e,userEvent:t})=>{e.getByRole(`button`,{name:`Remove Camille`}).focus(),await t.keyboard(`{Enter}`),await l(()=>s(e.queryByText(`Camille`)).toBeNull()),await s(u(document.body).queryByRole(`searchbox`)).toBeNull(),await s(e.getByRole(`button`,{name:`People`})).toHaveFocus()}},L={parameters:{a11y:{test:`off`}},render:h,play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:`Clear the selection`}),{left:r,top:i,width:ee,height:te}=n.getBoundingClientRect();await s(n.contains(document.elementFromPoint(r+ee/2,i+te/2))).toBe(!0),await t.click(n),await l(()=>s(e.queryByText(`Camille`)).toBeNull()),await s(e.queryByText(`Laura`)).toBeNull(),await s(u(document.body).queryByRole(`searchbox`)).toBeNull(),await s(e.getByRole(`button`,{name:`People`})).toHaveFocus()}},R=async({canvas:e,userEvent:t})=>{await t.click(e.getByText(`Camille`));let n=await u(document.body).findByRole(`searchbox`);return await l(()=>s(n).toHaveFocus()),n},me=()=>document.querySelector(`[aria-hidden='true'][tabindex='-1']`),he=({userEvent:e})=>e.click(me()),z=async({canvas:e})=>{let t=e.getByRole(`button`,{name:`People`});await l(()=>s(t).toHaveAttribute(`aria-expanded`,`false`)),await s(t).toHaveFocus()},B={parameters:{a11y:{test:`off`}},render:h,play:async e=>{await R(e),await he(e),await z(e)}},V={parameters:{a11y:{test:`off`}},globals:{viewport:{value:`mobile1`,isRotated:!1}},render:h,play:async e=>{await R(e),await he(e),await z(e)}},ge=async e=>{await c.click(e.canvas.getByText(`Camille`));let t=await u(document.body).findByRole(`searchbox`);await s(t).not.toHaveFocus(),await c.click(me()),await new Promise(e=>setTimeout(e,100)),await z(e)},H={parameters:{a11y:{test:`off`}},render:h,play:ge},U={parameters:{a11y:{test:`off`}},globals:{viewport:{value:`mobile1`,isRotated:!1}},render:h,play:ge},W={parameters:{a11y:{test:`off`}},render:h,play:async e=>{let t=await R(e);await e.userEvent.keyboard(`{Escape}{Enter}`),await l(()=>s(t).toHaveFocus()),await e.userEvent.keyboard(`{Escape}`),await z(e)}},G={parameters:{a11y:{test:`off`}},render:g,play:async e=>{let t=u(document.body),n=await R(e);await e.userEvent.keyboard(`{Shift>}{ArrowDown}{/Shift}`),await s(n).toHaveFocus(),await e.userEvent.keyboard(`{ArrowDown}`),await s(t.getByRole(`option`,{name:`Charlotte`})).toHaveFocus(),await e.userEvent.keyboard(`{ArrowDown}`),await s(t.getByRole(`option`,{name:`Francis`})).toHaveFocus(),await e.userEvent.keyboard(`{ArrowUp}{ArrowUp}`),await s(n).toHaveFocus()}},K={parameters:{a11y:{test:`off`}},render:g,play:async e=>{let t=u(document.body);await R(e),await e.userEvent.keyboard(`{ArrowDown} `),await e.canvas.findByRole(`button`,{name:`Remove Charlotte`}),await l(()=>s(t.getByRole(`option`,{name:`Francis`})).toHaveFocus()),await s(await c.keyDown(t.getByRole(`option`,{name:`Francis`}),{key:` `,repeat:!0})).toBe(!1),await s(e.canvas.queryByRole(`button`,{name:`Remove Francis`})).toBeNull(),await e.userEvent.keyboard(`{Enter}`),await e.canvas.findByRole(`button`,{name:`Remove Francis`}),await l(()=>s(t.getByRole(`option`,{name:`Émilie`})).toHaveFocus())}},q={parameters:{a11y:{test:`off`}},render:g,play:async e=>{let t=await R(e);await e.userEvent.type(t,`Fran`),await e.userEvent.keyboard(`{ArrowDown}{ArrowDown}{Enter}`),await e.canvas.findByRole(`button`,{name:`Remove François`}),await l(()=>s(u(document.body).getByRole(`option`,{name:`Francis`})).toHaveFocus()),await e.userEvent.keyboard(`{Enter}`),await e.canvas.findByRole(`button`,{name:`Remove Francis`}),await l(()=>s(t).toHaveFocus())}},J={parameters:{a11y:{test:`off`}},render:h,play:async e=>{await R(e),await e.userEvent.keyboard(`{ArrowDown>5/}{Enter}`),await e.canvas.findByRole(`button`,{name:`Remove François`}),await l(()=>s(u(document.body).getByRole(`option`,{name:`Émilie`})).toHaveFocus())}},Y={parameters:{a11y:{test:`off`}},render:h,play:async e=>{await R(e),await e.userEvent.keyboard(`{ArrowDown} `),await e.canvas.findByRole(`button`,{name:`Remove Charlotte`}),await l(()=>s(u(document.body).getByRole(`option`,{name:`F`})).toHaveFocus())}},X={parameters:{a11y:{test:`off`}},render:()=>(0,o.jsx)(d,{initialValues:m,enableGroups:!1,updateDelay:50}),play:async e=>{await R(e),await e.userEvent.keyboard(`{ArrowDown}{Enter}{Escape}`),await e.canvas.findByRole(`button`,{name:`Remove Charlotte`}),await new Promise(e=>setTimeout(e,200)),await z(e)}},Z={parameters:{a11y:{test:`off`}},render:h,play:async e=>{await R(e),await e.userEvent.keyboard(`{Enter}{Escape}`),await z(e)}},Q={parameters:{a11y:{test:`off`}},render:()=>(0,o.jsx)(ee,{style:de.tallPage,children:(0,o.jsx)(d,{initialValues:pe.map(({value:e})=>e)})}),play:async e=>{let t=e.canvas.getByRole(`button`,{name:`People`});window.scrollTo(0,window.scrollY+_(t).getBoundingClientRect().bottom-20);let n=window.scrollY;await s(t.getBoundingClientRect().bottom).toBeLessThan(0),await c.click(e.canvas.getByText(`Pierre`));let r=await u(document.body).findByRole(`searchbox`);await l(()=>s(r).toHaveFocus()),await s(window.scrollY).toBe(n),await e.userEvent.keyboard(`{Escape}`),await z(e),await s(window.scrollY).toBe(n)}},$={parameters:{a11y:{test:`off`}},render:()=>(0,o.jsx)(d,{filterPlaceholder:void 0}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`People`})),await u(document.body).findByRole(`searchbox`,{name:`Search`})}},f.__docgenInfo={description:``,methods:[],displayName:`Variations`},p.__docgenInfo={description:``,methods:[],displayName:`Colors`},v.__docgenInfo={description:``,methods:[],displayName:`WithValues`},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`() => {
  return <StoryBlock title="MultiSelect variations">
      <StoryPart title="Default">
        <EditableMultiSelect />
      </StoryPart>

      <StoryPart title="Without a label">
        <EditableMultiSelect withLabel={false} />
      </StoryPart>

      <StoryPart title="Without groups">
        <EditableMultiSelect enableGroups={false} />
      </StoryPart>

      <StoryPart title="Disabled">
        <EditableMultiSelect disabled={true} />
      </StoryPart>

      <StoryPart title="Disabled with a value">
        <EditableMultiSelect disabled={true} initialValues={["charlotte"]} />
      </StoryPart>

      <StoryPart title="Without any option">
        <EditableMultiSelect items={[]} />
      </StoryPart>
    </StoryBlock>;
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`() => {
  return <StoryBlock title="MultiSelect colors">
      {Object.keys(colors).map(color => <StoryPart key={color} title={color}>
          <EditableMultiSelect color={color as ColorVariants} />
        </StoryPart>)}
    </StoryBlock>;
}`,...p.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`() => <StoryBlock title="MultiSelect with values">
    <StoryPart title="With a label">
      <EditableMultiSelect initialValues={selection} />
    </StoryPart>

    <StoryPart title="Without a label">
      <EditableMultiSelect initialValues={selection} withLabel={false} />
    </StoryPart>

    <StoryPart title="With an id and no label">
      <EditableMultiSelect initialValues={selection} withLabel={false} id="people" />
    </StoryPart>

    <StoryPart title="Without a label or a placeholder">
      <EditableMultiSelect initialValues={selection} withLabel={false} placeholder="" />
    </StoryPart>
  </StoryBlock>`,...v.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  parameters: withoutEnhancedContrast,
  render: fieldWithValues,
  play: openList
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  parameters: withoutEnhancedContrast,
  render: fieldWithoutGroups,
  play: openList
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  parameters: withoutEnhancedContrast,
  render: fieldWithValues,
  play: async context => {
    const page = within(document.body);
    await openList(context);
    await expect(page.getByRole("status")).toBeEmptyDOMElement();
    await context.userEvent.type(page.getByRole("searchbox"), "No one");
    await expect(page.getByRole("searchbox")).toHaveValue("No one");
    await waitFor(() => expect(page.getByRole("status")).toHaveTextContent("No result"));
    await expect(page.queryByRole("listbox")).toBeNull();
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  parameters: withoutEnhancedContrast,
  render: () => <EditableMultiSelect initialValues={selection} emptyResultText={undefined} />,
  play: async context => {
    const page = within(document.body);
    await openList(context);
    await context.userEvent.type(page.getByRole("searchbox"), "Nobody");
    await within(page.getByRole("status")).findByRole("img", {
      name: "Empty result"
    });
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  parameters: withoutEnhancedContrast,
  render: () => <EditableMultiSelect initialValues={selection} withLabel={false} />,
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole("button", {
      name: "Select people..."
    }));
    await within(document.body).findByRole("listbox", {
      name: "Select people..."
    });
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  parameters: withoutEnhancedContrast,
  render: () => <EditableMultiSelect initialValues={selection} withLabel={false} placeholder="" />,
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole("button", {
      name: "Open"
    }));
    await within(document.body).findByRole("listbox", {
      name: "Options"
    });
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: fieldWithValues,
  play: async ({
    canvas,
    userEvent
  }) => {
    const field = canvas.getByRole("button", {
      name: "People"
    });
    await userEvent.tab();
    await expect(field).toHaveFocus();
    await expect(field).toHaveAttribute("aria-haspopup", "listbox");
    await expect(field).toHaveAttribute("aria-expanded", "false");
    await waitFor(() => expect(getComputedStyle(getFieldBox(field)).boxShadow).not.toBe("none"));
    await userEvent.keyboard("{Enter}");
    await within(document.body).findByRole("searchbox");
    await expect(field).toHaveAttribute("aria-expanded", "true");
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: fieldWithValues,
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByText("People"));
    await expect(canvas.getByRole("button", {
      name: "People"
    })).toHaveFocus();
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: () => <EditableMultiSelect disabled={true} initialValues={selection} />,
  play: async ({
    canvas,
    userEvent
  }) => {
    const field = canvas.getByRole("button", {
      name: "People"
    });
    await expect(field).toBeDisabled();
    await userEvent.click(canvas.getByText("Camille"));
    await expect(field).toHaveAttribute("aria-expanded", "false");
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: fieldWithValues,
  play: async ({
    canvas
  }) => {
    const field = canvas.getByRole("button", {
      name: "People"
    });
    await expect(await fireEvent.keyDown(field, {
      key: "Enter",
      repeat: true
    })).toBe(false);
    await expect(await fireEvent.keyDown(field, {
      key: "Tab",
      repeat: true
    })).toBe(true);
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: fieldWithValues,
  play: async ({
    canvas,
    userEvent
  }) => {
    const field = canvas.getByRole("button", {
      name: "People"
    });
    const box = getFieldBox(field);
    await userEvent.hover(canvas.getByText("Camille"));
    await waitFor(() => expect(getComputedStyle(box).boxShadow).not.toBe("none"));
    await userEvent.hover(field);
    await new Promise(resolve => setTimeout(resolve, 300));
    await expect(getComputedStyle(box).boxShadow).not.toBe("none");
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: fieldWithValues,
  play: async ({
    canvas
  }) => {
    await expect(getComputedStyle(canvas.getByText("Camille")).userSelect).toBe("none");
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: fieldWithValues,
  play: async ({
    canvas,
    userEvent
  }) => {
    const field = canvas.getByRole("button", {
      name: "People"
    });
    const box = getFieldBox(field);
    const tag = canvas.getByText("Camille");
    field.focus();
    await waitFor(() => expect(getComputedStyle(box).borderColor).toBe("rgb(115, 114, 118)"));
    await userEvent.pointer({
      keys: "[MouseLeft>]",
      target: tag
    });
    await new Promise(resolve => setTimeout(resolve, 300));
    await expect(getComputedStyle(box).borderColor).toBe("rgb(115, 114, 118)");
    await userEvent.pointer({
      keys: "[/MouseLeft]",
      target: tag
    });
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: fieldWithValues,
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole("button", {
      name: "People"
    }));
    await userEvent.click(await within(document.body).findByRole("option", {
      name: "Pierre"
    }));
    await expect(await canvas.findByRole("button", {
      name: "Remove Pierre"
    })).toBeVisible();
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: fieldWithValues,
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole("button", {
      name: "Remove Camille"
    }));
    await waitFor(() => expect(canvas.queryByText("Camille")).toBeNull());
    await expect(canvas.getByText("Laura")).toBeVisible();
    await expect(within(document.body).queryByRole("searchbox")).toBeNull();
    await expect(canvas.getByRole("button", {
      name: "People"
    })).toHaveFocus();
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: fieldWithValues,
  play: async ({
    canvas,
    userEvent
  }) => {
    canvas.getByRole("button", {
      name: "Remove Camille"
    }).focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(canvas.queryByText("Camille")).toBeNull());
    await expect(within(document.body).queryByRole("searchbox")).toBeNull();
    await expect(canvas.getByRole("button", {
      name: "People"
    })).toHaveFocus();
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: fieldWithValues,
  play: async ({
    canvas,
    userEvent
  }) => {
    const clear = canvas.getByRole("button", {
      name: "Clear the selection"
    });
    const {
      left,
      top,
      width,
      height
    } = clear.getBoundingClientRect();
    await expect(clear.contains(document.elementFromPoint(left + width / 2, top + height / 2))).toBe(true);
    await userEvent.click(clear);
    await waitFor(() => expect(canvas.queryByText("Camille")).toBeNull());
    await expect(canvas.queryByText("Laura")).toBeNull();
    await expect(within(document.body).queryByRole("searchbox")).toBeNull();
    await expect(canvas.getByRole("button", {
      name: "People"
    })).toHaveFocus();
  }
}`,...L.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: fieldWithValues,
  play: async context => {
    await openFromATag(context);
    await clickOutside(context);
    await expectClosedWithFocusOnTheField(context);
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "off"
    }
  },
  globals: {
    viewport: {
      value: "mobile1",
      isRotated: false
    }
  },
  render: fieldWithValues,
  play: async context => {
    await openFromATag(context);
    await clickOutside(context);
    await expectClosedWithFocusOnTheField(context);
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: fieldWithValues,
  play: closeBeforeTheListTakesFocus
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "off"
    }
  },
  globals: {
    viewport: {
      value: "mobile1",
      isRotated: false
    }
  },
  render: fieldWithValues,
  play: closeBeforeTheListTakesFocus
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: fieldWithValues,
  play: async context => {
    const search = await openFromATag(context);
    await context.userEvent.keyboard("{Escape}{Enter}");
    await waitFor(() => expect(search).toHaveFocus());
    await context.userEvent.keyboard("{Escape}");
    await expectClosedWithFocusOnTheField(context);
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: fieldWithoutGroups,
  play: async context => {
    const page = within(document.body);
    const search = await openFromATag(context);
    await context.userEvent.keyboard("{Shift>}{ArrowDown}{/Shift}");
    await expect(search).toHaveFocus();
    await context.userEvent.keyboard("{ArrowDown}");
    await expect(page.getByRole("option", {
      name: "Charlotte"
    })).toHaveFocus();
    await context.userEvent.keyboard("{ArrowDown}");
    await expect(page.getByRole("option", {
      name: "Francis"
    })).toHaveFocus();
    await context.userEvent.keyboard("{ArrowUp}{ArrowUp}");
    await expect(search).toHaveFocus();
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: fieldWithoutGroups,
  play: async context => {
    const page = within(document.body);
    await openFromATag(context);
    await context.userEvent.keyboard("{ArrowDown} ");
    await context.canvas.findByRole("button", {
      name: "Remove Charlotte"
    });
    await waitFor(() => expect(page.getByRole("option", {
      name: "Francis"
    })).toHaveFocus());
    await expect(await fireEvent.keyDown(page.getByRole("option", {
      name: "Francis"
    }), {
      key: " ",
      repeat: true
    })).toBe(false);
    await expect(context.canvas.queryByRole("button", {
      name: "Remove Francis"
    })).toBeNull();
    await context.userEvent.keyboard("{Enter}");
    await context.canvas.findByRole("button", {
      name: "Remove Francis"
    });
    await waitFor(() => expect(page.getByRole("option", {
      name: "Émilie"
    })).toHaveFocus());
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: fieldWithoutGroups,
  play: async context => {
    const search = await openFromATag(context);
    await context.userEvent.type(search, "Fran");
    await context.userEvent.keyboard("{ArrowDown}{ArrowDown}{Enter}");
    await context.canvas.findByRole("button", {
      name: "Remove François"
    });
    await waitFor(() => expect(within(document.body).getByRole("option", {
      name: "Francis"
    })).toHaveFocus());
    await context.userEvent.keyboard("{Enter}");
    await context.canvas.findByRole("button", {
      name: "Remove Francis"
    });
    await waitFor(() => expect(search).toHaveFocus());
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: fieldWithValues,
  play: async context => {
    await openFromATag(context);
    await context.userEvent.keyboard("{ArrowDown>5/}{Enter}");
    await context.canvas.findByRole("button", {
      name: "Remove François"
    });
    await waitFor(() => expect(within(document.body).getByRole("option", {
      name: "Émilie"
    })).toHaveFocus());
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: fieldWithValues,
  play: async context => {
    await openFromATag(context);
    await context.userEvent.keyboard("{ArrowDown} ");
    await context.canvas.findByRole("button", {
      name: "Remove Charlotte"
    });
    await waitFor(() => expect(within(document.body).getByRole("option", {
      name: "F"
    })).toHaveFocus());
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: () => <EditableMultiSelect initialValues={selection} enableGroups={false} updateDelay={50} />,
  play: async context => {
    await openFromATag(context);
    await context.userEvent.keyboard("{ArrowDown}{Enter}{Escape}");
    await context.canvas.findByRole("button", {
      name: "Remove Charlotte"
    });
    await new Promise(resolve => setTimeout(resolve, 200));
    await expectClosedWithFocusOnTheField(context);
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: fieldWithValues,
  play: async context => {
    await openFromATag(context);
    await context.userEvent.keyboard("{Enter}{Escape}");
    await expectClosedWithFocusOnTheField(context);
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: () => <View style={styles.tallPage}>
      <EditableMultiSelect initialValues={items.map(({
      value
    }) => value)} />
    </View>,
  play: async context => {
    const field = context.canvas.getByRole("button", {
      name: "People"
    });
    window.scrollTo(0, window.scrollY + getFieldBox(field).getBoundingClientRect().bottom - 20);
    const scrollY = window.scrollY;
    await expect(field.getBoundingClientRect().bottom).toBeLessThan(0);
    await fireEvent.click(context.canvas.getByText("Pierre"));
    const search = await within(document.body).findByRole("searchbox");
    await waitFor(() => expect(search).toHaveFocus());
    await expect(window.scrollY).toBe(scrollY);
    await context.userEvent.keyboard("{Escape}");
    await expectClosedWithFocusOnTheField(context);
    await expect(window.scrollY).toBe(scrollY);
  }
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render: () => <EditableMultiSelect filterPlaceholder={undefined} />,
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole("button", {
      name: "People"
    }));
    await within(document.body).findByRole("searchbox", {
      name: "Search"
    });
  }
}`,...$.parameters?.docs?.source}}},_e=`Variations.Colors.WithValues.OpenList.OpenListWithoutGroups.OpenListWithoutResult.OpenListWithoutResultText.OpenListWithoutALabel.OpenListWithoutALabelOrPlaceholder.OpenWithKeyboard.ClickTheLabel.DisabledFieldDoesNotOpen.HeldEnterDoesNotActivateTheField.HoverTheFieldButton.TagTextIsNotSelectable.PressingATagKeepsTheFocusedBorder.SelectAnOption.RemoveATag.RemoveATagWithKeyboard.ClearTheSelection.ClickOutsideReturnsFocusToTheField.ClosingTheBottomPanelReturnsFocusToTheField.ClosingBeforeTheListTakesFocus.ClosingTheBottomPanelBeforeItTakesFocus.ReopenRightAfterClosing.MoveThroughTheOptionsWithArrowKeys.SelectOptionsWithTheKeyboard.SelectingTheLastOptionsKeepsFocusInTheList.SelectTheLastItemOfAGroupWithTheKeyboard.SelectAGroupWithTheKeyboard.SelectingWithALateParentDoesNotMoveFocusAfterClosing.EnterInTheSearchFieldKeepsFocusInTheList.OpeningAndClosingTheListDoesNotScrollThePage.SearchWithoutPlaceholder`.split(`.`)}))();export{L as ClearTheSelection,B as ClickOutsideReturnsFocusToTheField,O as ClickTheLabel,H as ClosingBeforeTheListTakesFocus,U as ClosingTheBottomPanelBeforeItTakesFocus,V as ClosingTheBottomPanelReturnsFocusToTheField,p as Colors,k as DisabledFieldDoesNotOpen,Z as EnterInTheSearchFieldKeepsFocusInTheList,A as HeldEnterDoesNotActivateTheField,j as HoverTheFieldButton,G as MoveThroughTheOptionsWithArrowKeys,x as OpenList,T as OpenListWithoutALabel,E as OpenListWithoutALabelOrPlaceholder,S as OpenListWithoutGroups,C as OpenListWithoutResult,w as OpenListWithoutResultText,D as OpenWithKeyboard,Q as OpeningAndClosingTheListDoesNotScrollThePage,N as PressingATagKeepsTheFocusedBorder,F as RemoveATag,I as RemoveATagWithKeyboard,W as ReopenRightAfterClosing,$ as SearchWithoutPlaceholder,Y as SelectAGroupWithTheKeyboard,P as SelectAnOption,K as SelectOptionsWithTheKeyboard,J as SelectTheLastItemOfAGroupWithTheKeyboard,q as SelectingTheLastOptionsKeepsFocusInTheList,X as SelectingWithALateParentDoesNotMoveFocusAfterClosing,M as TagTextIsNotSelectable,f as Variations,v as WithValues,_e as __namedExportsOrder,fe as default};
//# sourceMappingURL=MultiSelect.stories-D7T-9U8u.js.map