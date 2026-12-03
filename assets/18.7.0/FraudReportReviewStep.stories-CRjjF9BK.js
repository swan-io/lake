import{c as e,i as t}from"./preload-helper-CCSz8wUY.js";import{a as n}from"./iframe-CVj0xw_D.js";import{Bt as r,C as i,Et as a,Ft as ee,J as o,K as s,L as c,U as l,W as u,ct as te,g as ne,h as re,ht as d,i as ie,m as ae,o as f,ot as oe,p,pt as se,q as ce,r as m,s as le,vt as ue}from"./ScrollView-B6wnNjNR.js";import{n as de,t as fe}from"./Separator-D5dzcM7F.js";import{n as pe,t as me}from"./Tag-CgivEpNF.js";import{n as he,t as ge}from"./function-CGev1wnH.js";import{a as _e,o as ve,s as h}from"./i18n-BuwomqRs.js";import{n as ye,t as be}from"./LakeLabel-CV5BqcAb.js";import{n as xe,t as Se}from"./LakeHeading-cYZeJzrf.js";import{i as Ce,l as we}from"./VirtualizedList-BCGlOi--.js";import{n as Te,t as Ee}from"./PlainListView-BnZbyiBZ.js";import{n as De,t as Oe}from"./ReadOnlyFieldList-D-LAhsXD.js";import{i as ke,n as Ae,t as g}from"./Tile--bCQZ8i-.js";import{n as _,r as je,t as Me}from"./_StoriesComponents-DIgK1dmI.js";import{a as v,i as Ne,n as Pe,o as y,r as b,s as Fe,t as Ie}from"./FraudReportLayout-CHYnsjZT.js";import{n as x,r as Le}from"./fakeApi-DAZt3pHc.js";import{a as S,i as Re,n as ze,o as C,r as Be}from"./FraudsterDetailsStep-CYU9_gou.js";import{n as Ve,r as He}from"./IncidentStep-wv-oIwzL.js";import{a as Ue,o as We,s as Ge}from"./TransactionRows-C4zGLfYt.js";var w,T,E=t((()=>{i(),Fe(),y(),w=e=>c.fromNullable(e).filter(e=>e.trim()!==``),T=e=>c.fromNullable(e).filter(e=>e.length>0)})),D,O,Ke=t((()=>{C(),y(),E(),D=e=>{let t=v(e),n=t.includes(`Card`),r=t.includes(`Transfer`);return[...n&&e.hasContactedMerchant===!0?[`Merchant`]:[],...r&&e.hasContactedBankOrBeneficiary===!0?[`BankOrBeneficiary`]:[],...(n||r)&&e.hasFiledPoliceComplaint===!0?[`Police`]:[]]},O=e=>{let t=v(e),n=t.includes(`Card`),r=t.includes(`Fraudster`),i=S(e.sharedInformationWithFraudster),a={reportedReason:e.reportedReason!==void 0,reportedTypology:e.reportedTypology!==void 0,discoveredAt:w(e.discoveredAt).isSome(),fraudsterChannels:r&&T(e.fraudsterChannels).isSome(),sharedInformation:r&&i.items.length>0,isLostOrStolen:n&&e.isLostOrStolen!==void 0,lostOrStolenNoticedAt:n&&e.isLostOrStolen===!0&&w(e.lostOrStolenNoticedAt).isSome(),sharedAnswer:r&&i.answer!==void 0,informedParties:D(e).length>0};return[`reportedReason`,`reportedTypology`,`discoveredAt`,`fraudsterChannels`,`sharedInformation`,`isLostOrStolen`,`lostOrStolenNoticedAt`,`sharedAnswer`,`informedParties`].filter(e=>a[e])}})),k,A,j,M,N,qe,Je,P,F,I,L,Ye=t((()=>{ne(),we(),ce(),xe(),ye(),le(),Te(),De(),de(),ie(),pe(),ke(),ue(),oe(),k=e(n()),a(),u(),C(),Ke(),E(),_e(),b(),Re(),He(),Ge(),A=o(),j=r.create({half:{flexBasis:0,flexGrow:1}}),M=e=>e===void 0?``:(0,k.default)(e).format(ve.dateFormat),N=e=>h(e===!0?`common.yes`:`common.no`),qe=e=>l(e).with(`Merchant`,()=>h(`fraudReport.card.action.merchant`)).with(`BankOrBeneficiary`,()=>h(`fraudReport.transfer.action.bankOrBeneficiary`)).with(`Police`,()=>h(`fraudReport.card.action.police`)).exhaustive(),Je=(e,t)=>l(e).with(`reportedReason`,()=>({label:h(`fraudReport.review.reportedReason`),value:N(t.reportedReason===`Manipulated`)})).with(`reportedTypology`,()=>({label:h(`fraudReport.incident.typologyLabel`),value:t.reportedTypology===void 0?``:Ve()[t.reportedTypology]})).with(`discoveredAt`,()=>({label:h(`fraudReport.review.discoveredAt`),value:M(t.discoveredAt)})).with(`fraudsterChannels`,()=>({label:h(`fraudReport.review.fraudsterChannels`),value:(t.fraudsterChannels??[]).map(e=>ze()[e]).join(`, `)})).with(`sharedInformation`,()=>({label:h(`fraudReport.review.sharedInformation`),value:S(t.sharedInformationWithFraudster).items.map(e=>Be()[e]).join(`, `)})).with(`isLostOrStolen`,()=>({label:h(`fraudReport.review.isLostOrStolen`),value:N(t.isLostOrStolen)})).with(`lostOrStolenNoticedAt`,()=>({label:h(`fraudReport.review.lostOrStolenNoticedAt`),value:M(t.lostOrStolenNoticedAt)})).with(`sharedAnswer`,()=>({label:h(`fraudReport.review.sharedAnswer`),value:N(S(t.sharedInformationWithFraudster).answer===`Yes`)})).with(`informedParties`,()=>({label:h(`fraudReport.review.informedParties`),value:D(t).map(qe).join(`, `)})).exhaustive(),P=({label:e,value:t})=>(0,A.jsx)(be,{type:`view`,label:e,render:()=>(0,A.jsx)(f,{color:d.gray[900],children:t})}),F=e=>(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(P,{...e}),(0,A.jsx)(fe,{horizontal:!1,space:8})]}),I={id:`link`,width:48,title:``,renderTitle:()=>null,renderCell:()=>(0,A.jsx)(Ce,{align:`right`,children:(0,A.jsx)(s,{name:`arrow-right-filled`,size:16,color:d.gray[500]})})},L=({values:e,victimName:t,onSubmit:n,onPrevious:r,loading:i,renderTransactionLink:a})=>{let o=Ne(),s=[...w(t).map(e=>[{label:h(`fraudReport.review.victim`),value:e}]).getOr([]),...O(e).map(t=>Je(t,e))],c=(0,A.jsx)(P,{label:h(`fraudReport.incident.whatHappenedLabel`),value:e.description??``}),l=Array.from({length:Math.ceil(s.length/2)},(e,t)=>s.slice(t*2,t*2+2)),u=te(a);return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(Se,{level:2,variant:`h4`,children:h(`fraudReport.review.title`)}),(0,A.jsx)(m,{height:4}),(0,A.jsx)(f,{variant:`smallRegular`,children:h(`fraudReport.review.description`)}),(0,A.jsx)(m,{height:o?24:32}),(0,A.jsx)(g,{title:h(`fraudReport.review.answersTitle`),children:o?(0,A.jsxs)(Oe,{children:[c,s.map(e=>(0,A.jsx)(P,{...e},e.label))]}):(0,A.jsxs)(A.Fragment,{children:[c,(0,A.jsx)(fe,{horizontal:!1,space:8}),l.map(([e,t])=>(0,A.jsxs)(re,{direction:`row`,children:[(0,A.jsx)(ee,{style:j.half,children:e?(0,A.jsx)(F,{...e}):null}),(0,A.jsx)(m,{width:24}),(0,A.jsx)(ee,{style:j.half,children:t?(0,A.jsx)(F,{...t}):null})]},e?.label))]})}),(0,A.jsx)(m,{height:24}),(0,A.jsx)(g,{collapsible:!0,title:(0,A.jsxs)(A.Fragment,{children:[h(`fraudReport.transactions.listTitle`),(0,A.jsx)(m,{width:8}),(0,A.jsx)(me,{color:`gray`,children:String(e.transactions.length)})]}),children:(0,A.jsx)(Ae,{children:(0,A.jsx)(Ee,{data:e.transactions,keyExtractor:({id:e})=>e,extraInfo:void 0,columns:[...Ue(),...u?[I]:[]],smallColumns:[...We(),...u?[I]:[]],getRowLink:u?({item:e})=>a(e):void 0,breakpoint:o?1/0:0,withoutScroll:!0,headerHeight:48,rowHeight:o?72:56,groupHeaderHeight:48,headerBackgroundColor:se.accented})})}),(0,A.jsx)(Ie,{onPrevious:r,onNext:n,loading:i,nextLabel:h(`fraudReport.review.submit`)})]})},L.__docgenInfo={description:``,methods:[],displayName:`ReviewStep`,props:{values:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{
  transactions: FraudReportTransaction[];
  victimAccountMembershipId?: string;
  reportedReason?: FraudReason;
  reportedTypology?: FraudTypology;
  description?: string;
  discoveredAt?: string;
  discoveryDetails?: string;
  fraudsterChannels?: FraudsterChannel[];
  sharedInformationWithFraudster?: SharedInformationWithFraudster[];
  hasFiledPoliceComplaint?: boolean;
  isLostOrStolen?: boolean;
  lostOrStolenNoticedAt?: string;
  hasContactedMerchant?: boolean;
  hasContactedBankOrBeneficiary?: boolean;
  externalReference?: string;
}`,signature:{properties:[{key:`transactions`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  rail: FraudReportRail;
  type: FraudReportTransactionType;
  executionDate: string;
  counterparty: string;
  amount: { value: string; currency: string };
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`rail`,value:{name:`union`,raw:`"Card" | "Transfer"`,elements:[{name:`literal`,value:`"Card"`},{name:`literal`,value:`"Transfer"`}],required:!0}},{key:`type`,value:{name:`union`,raw:`| "CardOutDebit"
| "SepaCreditTransferOut"
| "SepaInstantCreditTransferOut"
| "InternationalCreditTransferOut"
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}],required:!0}},{key:`executionDate`,value:{name:`string`,required:!0}},{key:`counterparty`,value:{name:`string`,required:!0}},{key:`amount`,value:{name:`signature`,type:`object`,raw:`{ value: string; currency: string }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`currency`,value:{name:`string`,required:!0}}]},required:!0}}]}}],raw:`FraudReportTransaction[]`,required:!0}},{key:`victimAccountMembershipId`,value:{name:`string`,required:!1}},{key:`reportedReason`,value:{name:`union`,raw:`"Unauthorized" | "Manipulated"`,elements:[{name:`literal`,value:`"Unauthorized"`},{name:`literal`,value:`"Manipulated"`}],required:!1}},{key:`reportedTypology`,value:{name:`union`,raw:`| "FakeAdvisor"
| "ImpersonationOrPhishing"
| "FakeWebsite"
| "FakeSupplierOrInvoice"
| "InvestmentScam"
| "RomanceScam"
| "Other"`,elements:[{name:`literal`,value:`"FakeAdvisor"`},{name:`literal`,value:`"ImpersonationOrPhishing"`},{name:`literal`,value:`"FakeWebsite"`},{name:`literal`,value:`"FakeSupplierOrInvoice"`},{name:`literal`,value:`"InvestmentScam"`},{name:`literal`,value:`"RomanceScam"`},{name:`literal`,value:`"Other"`}],required:!1}},{key:`description`,value:{name:`string`,required:!1}},{key:`discoveredAt`,value:{name:`string`,required:!1}},{key:`discoveryDetails`,value:{name:`string`,required:!1}},{key:`fraudsterChannels`,value:{name:`Array`,elements:[{name:`union`,raw:`"Email" | "Sms" | "Phone" | "Website" | "Application" | "Other"`,elements:[{name:`literal`,value:`"Email"`},{name:`literal`,value:`"Sms"`},{name:`literal`,value:`"Phone"`},{name:`literal`,value:`"Website"`},{name:`literal`,value:`"Application"`},{name:`literal`,value:`"Other"`}]}],raw:`FraudsterChannel[]`,required:!1}},{key:`sharedInformationWithFraudster`,value:{name:`Array`,elements:[{name:`union`,raw:`| "SwanPasscode"
| "PartnerPassword"
| "VerificationCode"
| "PersonalInformation"
| "CardDetails"
| "BankDetails"
| "Other"
| "None"`,elements:[{name:`literal`,value:`"SwanPasscode"`},{name:`literal`,value:`"PartnerPassword"`},{name:`literal`,value:`"VerificationCode"`},{name:`literal`,value:`"PersonalInformation"`},{name:`literal`,value:`"CardDetails"`},{name:`literal`,value:`"BankDetails"`},{name:`literal`,value:`"Other"`},{name:`literal`,value:`"None"`}]}],raw:`SharedInformationWithFraudster[]`,required:!1}},{key:`hasFiledPoliceComplaint`,value:{name:`boolean`,required:!1}},{key:`isLostOrStolen`,value:{name:`boolean`,required:!1}},{key:`lostOrStolenNoticedAt`,value:{name:`string`,required:!1}},{key:`hasContactedMerchant`,value:{name:`boolean`,required:!1}},{key:`hasContactedBankOrBeneficiary`,value:{name:`boolean`,required:!1}},{key:`externalReference`,value:{name:`string`,required:!1}}]}},description:``},victimName:{required:!1,tsType:{name:`string`},description:``},onSubmit:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onPrevious:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},loading:{required:!1,tsType:{name:`boolean`},description:``},renderTransactionLink:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(transaction: FraudReportTransaction) => ReactElement`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  id: string;
  rail: FraudReportRail;
  type: FraudReportTransactionType;
  executionDate: string;
  counterparty: string;
  amount: { value: string; currency: string };
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`rail`,value:{name:`union`,raw:`"Card" | "Transfer"`,elements:[{name:`literal`,value:`"Card"`},{name:`literal`,value:`"Transfer"`}],required:!0}},{key:`type`,value:{name:`union`,raw:`| "CardOutDebit"
| "SepaCreditTransferOut"
| "SepaInstantCreditTransferOut"
| "InternationalCreditTransferOut"
| "InternalCreditTransferOut"`,elements:[{name:`literal`,value:`"CardOutDebit"`},{name:`literal`,value:`"SepaCreditTransferOut"`},{name:`literal`,value:`"SepaInstantCreditTransferOut"`},{name:`literal`,value:`"InternationalCreditTransferOut"`},{name:`literal`,value:`"InternalCreditTransferOut"`}],required:!0}},{key:`executionDate`,value:{name:`string`,required:!0}},{key:`counterparty`,value:{name:`string`,required:!0}},{key:`amount`,value:{name:`signature`,type:`object`,raw:`{ value: string; currency: string }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`currency`,value:{name:`string`,required:!0}}]},required:!0}}]}},name:`transaction`}],return:{name:`ReactElement`}}},description:``}}}})),R,z,B,Xe,Ze,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;t((()=>{ae(),ge(),a(),b(),Ye(),Le(),y(),je(),R=o(),{expect:z,fn:B}=__STORYBOOK_MODULE_TEST__,Xe={title:`Fraud report/FraudReportReviewStep`,component:L},Ze=r.create({mobile:{maxWidth:390}}),V=x(`abe8df9b-1877-46ac-8535-ed01d88be739`,`CardOutDebit`,{executionDate:`2026-11-04T09:12:00.000Z`,counterparty:`REWE`,amount:{value:`3010.99`,currency:`EUR`}}),H=x(`1de6ae7d-d05e-4dc0-8ed8-7c98c9849d69`,`SepaCreditTransferOut`,{executionDate:`2026-05-27T14:30:00.000Z`,counterparty:`Edeka`,amount:{value:`657.75`,currency:`EUR`}}),U={transactions:[V,H],victimAccountMembershipId:`member-1`,reportedReason:`Manipulated`,reportedTypology:`FakeAdvisor`,description:`On the morning of November 12th, I received an email that appeared to be from my bank, informing me of unusual activity on my account. I followed the link and entered my login credentials. Shortly after, I noticed several payments I didn't make.`,discoveredAt:`2026-10-21`,fraudsterChannels:[`Phone`,`Email`],sharedInformationWithFraudster:[`SwanPasscode`],hasFiledPoliceComplaint:!0,isLostOrStolen:!0,lostOrStolenNoticedAt:`2026-10-21`,hasContactedMerchant:!0,hasContactedBankOrBeneficiary:!0},W={transactions:[H],reportedReason:`Unauthorized`,reportedTypology:`Other`,description:`Payments I didn't make`},G=({values:e=U,victimName:t=`Nicolas Saison`,loading:n,onSubmit:r=he,onPrevious:i=he,renderTransactionLink:a})=>(0,R.jsx)(Pe,{activeStep:`Submitted`,detailsSteps:v(e),children:(0,R.jsx)(L,{values:e,victimName:t,loading:n,onSubmit:r,onPrevious:i,renderTransactionLink:a})}),K=()=>(0,R.jsx)(p,{variant:`live`,children:(0,R.jsxs)(Me,{title:`Review step`,description:[`The whole report, before it is sent`],children:[(0,R.jsx)(_,{title:`Card, transfer and fraudster answers`,children:(0,R.jsx)(G,{})}),(0,R.jsx)(_,{title:`Transfer only, optional answers left empty`,children:(0,R.jsx)(G,{values:W})}),(0,R.jsx)(_,{title:`Submitting`,children:(0,R.jsx)(G,{loading:!0})}),(0,R.jsx)(_,{title:`Mobile`,style:Ze.mobile,children:(0,R.jsx)(G,{})})]})}),q=e=>(0,R.jsx)(p,{variant:`live`,children:(0,R.jsx)(G,{...e})}),J={args:{values:W,onSubmit:B(),onPrevious:B()},parameters:{a11y:{test:`off`}},render:q,play:async({canvas:e})=>{await z(e.queryAllByRole(`link`)).toEqual([]),await z(e.getByText(`Payments I didn't make`)).toBeVisible(),await z(e.getByText(`Reporting for`)).toBeVisible(),await z(e.getByText(`Type of fraud`)).toBeVisible(),await z(e.queryByText(`Contact channel`)).toBeNull(),await z(e.queryByText(`Cards lost or stolen`)).toBeNull(),await z(e.queryByText(`Fraud noticed on`)).toBeNull()}},Y={args:{onSubmit:B(),onPrevious:B()},parameters:{a11y:{test:`off`}},render:q,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByRole(`button`,{name:`Submit report`})),await z(e.onSubmit).toHaveBeenCalledTimes(1),await z(e.onPrevious).not.toHaveBeenCalled()}},X={args:{onSubmit:B(),onPrevious:B()},parameters:{a11y:{test:`off`}},render:q,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByRole(`button`,{name:`Previous`})),await z(e.onPrevious).toHaveBeenCalledTimes(1),await z(e.onSubmit).not.toHaveBeenCalled()}},Z={args:{loading:!0,onSubmit:B(),onPrevious:B()},parameters:{a11y:{test:`off`}},render:q,play:async({args:e,canvas:t,userEvent:n})=>{let r=n.setup({pointerEventsCheck:0});await r.click(t.getByRole(`button`,{name:`Submit report`})),await r.click(t.getByRole(`button`,{name:`Previous`})),await z(e.onSubmit).not.toHaveBeenCalled(),await z(e.onPrevious).not.toHaveBeenCalled()}},Q={args:{onSubmit:B(),onPrevious:B(),renderTransactionLink:e=>(0,R.jsx)(`a`,{href:`#${e.id}`,children:e.id})},parameters:{a11y:{test:`off`}},render:q,play:async({canvas:e})=>{let t=e.getAllByRole(`link`);await z(t.map(e=>e.getAttribute(`href`))).toEqual([`#${V.id}`,`#${H.id}`])}},K.__docgenInfo={description:``,methods:[],displayName:`States`},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`() => <WithCurrentColor variant="live">
    <StoryBlock title="Review step" description={["The whole report, before it is sent"]}>
      <StoryPart title="Card, transfer and fraudster answers">
        <Step />
      </StoryPart>

      <StoryPart title="Transfer only, optional answers left empty">
        <Step values={transferOnly} />
      </StoryPart>

      <StoryPart title="Submitting">
        <Step loading={true} />
      </StoryPart>

      <StoryPart title="Mobile" style={styles.mobile}>
        <Step />
      </StoryPart>
    </StoryBlock>
  </WithCurrentColor>`,...K.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    values: transferOnly,
    onSubmit: fn(),
    onPrevious: fn()
  },
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render,
  play: async ({
    canvas
  }) => {
    await expect(canvas.queryAllByRole("link")).toEqual([]);
    await expect(canvas.getByText("Payments I didn't make")).toBeVisible();
    await expect(canvas.getByText("Reporting for")).toBeVisible();
    await expect(canvas.getByText("Type of fraud")).toBeVisible();
    await expect(canvas.queryByText("Contact channel")).toBeNull();
    await expect(canvas.queryByText("Cards lost or stolen")).toBeNull();
    await expect(canvas.queryByText("Fraud noticed on")).toBeNull();
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    onSubmit: fn(),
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
      name: "Submit report"
    }));
    await expect(args.onSubmit).toHaveBeenCalledTimes(1);
    await expect(args.onPrevious).not.toHaveBeenCalled();
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    onSubmit: fn(),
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
    await expect(args.onSubmit).not.toHaveBeenCalled();
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    loading: true,
    onSubmit: fn(),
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
    const user = userEvent.setup({
      pointerEventsCheck: 0
    });
    await user.click(canvas.getByRole("button", {
      name: "Submit report"
    }));
    await user.click(canvas.getByRole("button", {
      name: "Previous"
    }));
    await expect(args.onSubmit).not.toHaveBeenCalled();
    await expect(args.onPrevious).not.toHaveBeenCalled();
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    onSubmit: fn(),
    onPrevious: fn(),
    renderTransactionLink: transaction => <a href={\`#\${transaction.id}\`}>{transaction.id}</a>
  },
  parameters: {
    a11y: {
      test: "off"
    }
  },
  render,
  play: async ({
    canvas
  }) => {
    const links = canvas.getAllByRole("link");
    await expect(links.map(link => link.getAttribute("href"))).toEqual([\`#\${rewe.id}\`, \`#\${edeka.id}\`]);
  }
}`,...Q.parameters?.docs?.source}}},$=[`States`,`DetailsOfTheReport`,`Submit`,`Previous`,`Submitting`,`TransactionLink`]}))();export{J as DetailsOfTheReport,X as Previous,K as States,Y as Submit,Z as Submitting,Q as TransactionLink,$ as __namedExportsOrder,Xe as default};
//# sourceMappingURL=FraudReportReviewStep.stories-CRjjF9BK.js.map