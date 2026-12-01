import{c as e,i as t}from"./preload-helper-CCSz8wUY.js";import{o as n}from"./iframe-CwiMZ9sN.js";import{Bt as r,Et as i,J as a,ht as o,vt as s}from"./ScrollView-Bg4CGbwl.js";import{n as c,r as l,t as u}from"./_StoriesComponents-Cd_3KgPI.js";import{n as d,t as f}from"./MultiSelect-CeXAICI2.js";var p,m,h,g,_,v,y,b,x;t((()=>{p=e(n()),i(),d(),s(),l(),m=a(),h=r.create({select:{maxWidth:400}}),g={title:`Forms/MultiSelect`,component:f},_=[{label:`Camille`,value:`camille`,group:`C`},{label:`Charlotte`,value:`charlotte`,group:`C`},{label:`Francis`,value:`francis`,group:`F`},{label:`Émilie`,value:`emilie`,group:`E`},{label:`François`,value:`francois`,group:`F`},{label:`Laura`,value:`laura`,group:`L`},{label:`Marie-Anne`,value:`marie_anne`,group:`M`},{label:`Natasha`,value:`natasha`,group:`N`,disabled:!0},{label:`Nicolas`,value:`nicolas`,group:`N`},{label:`Pierre`,value:`pierre`,group:`P`}],v=({initialValues:e=[],...t})=>{let[n,r]=(0,p.useState)(e);return(0,m.jsx)(f,{placeholder:`Select people...`,filterPlaceholder:`Search...`,emptyResultText:`No result`,values:n,items:_,onValueChange:r,style:h.select,...t})},y=()=>(0,m.jsxs)(u,{title:`MultiSelect variations`,children:[(0,m.jsx)(c,{title:`Default`,children:(0,m.jsx)(v,{})}),(0,m.jsx)(c,{title:`Without groups`,children:(0,m.jsx)(v,{enableGroups:!1})}),(0,m.jsx)(c,{title:`Disabled`,children:(0,m.jsx)(v,{disabled:!0})}),(0,m.jsx)(c,{title:`Disabled with a value`,children:(0,m.jsx)(v,{disabled:!0,initialValues:[`charlotte`]})}),(0,m.jsx)(c,{title:`Without any option`,children:(0,m.jsx)(v,{items:[]})})]}),b=()=>(0,m.jsx)(u,{title:`MultiSelect colors`,children:Object.keys(o).map(e=>(0,m.jsx)(c,{title:e,children:(0,m.jsx)(v,{color:e})},e))}),y.__docgenInfo={description:``,methods:[],displayName:`Variations`},b.__docgenInfo={description:``,methods:[],displayName:`Colors`},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`() => {
  return <StoryBlock title="MultiSelect variations">
      <StoryPart title="Default">
        <EditableMultiSelect />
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
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`() => {
  return <StoryBlock title="MultiSelect colors">
      {Object.keys(colors).map(color => <StoryPart key={color} title={color}>
          <EditableMultiSelect color={color as ColorVariants} />
        </StoryPart>)}
    </StoryBlock>;
}`,...b.parameters?.docs?.source}}},x=[`Variations`,`Colors`]}))();export{b as Colors,y as Variations,x as __namedExportsOrder,g as default};
//# sourceMappingURL=MultiSelect.stories-BNgIJOoS.js.map