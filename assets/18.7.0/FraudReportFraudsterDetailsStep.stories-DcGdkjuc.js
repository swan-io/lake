import{i as e}from"./preload-helper-CCSz8wUY.js";import{B as t,Bt as n,C as r,Et as i,G as a,J as o,U as s,W as c,m as l,p as u}from"./ScrollView-C8yLtbVy.js";import{n as d,t as f}from"./function-Bt9wcirz.js";import{a as p,s as m}from"./i18n-DTWSxTy2.js";import{n as h,t as g}from"./LakeLabel-DhAlW4_1.js";import{n as _,t as v}from"./MultiSelect-Lw-c_3CN.js";import{n as y,t as b}from"./RadioGroup-COetxx5l.js";import{i as x,t as S}from"./Tile-lhvF2yYt.js";import{n as C,r as w,t as T}from"./_StoriesComponents-C0kECaZ0.js";import{n as E,t as D}from"./dist-C-0agNcX.js";import{i as ee,n as te,r as O,t as ne}from"./FraudReportLayout-D2pIZm50.js";var k,A,j=e((()=>{c(),k=e=>s(e).returnType().with(a.nullish,[],()=>({answer:void 0,items:[]})).with(a.array(a.not(`None`)),e=>({answer:`Yes`,items:e})).otherwise(()=>({answer:`No`,items:[]})),A=({answer:e,items:t})=>s(e).with(`No`,()=>[`None`]).with(`Yes`,()=>t.length>0?t:void 0).with(void 0,()=>void 0).exhaustive()})),M,N,P=e((()=>{r(),h(),_(),y(),x(),D(),j(),p(),O(),M=o(),N=({values:e,onNext:n,onPrevious:r,loading:i})=>{let a=ee(),o=k(e.sharedInformationWithFraudster),{Field:s,FieldsListener:c,submitForm:l}=E({fraudsterChannels:{initialValue:e.fraudsterChannels??[]},sharedInformationAnswer:{initialValue:o.answer},sharedInformationItems:{initialValue:o.items}}),u={Phone:m(`fraudReport.fraudster.channel.Phone`),Sms:m(`fraudReport.fraudster.channel.Sms`),Email:m(`fraudReport.fraudster.channel.Email`),Website:m(`fraudReport.fraudster.channel.Website`),Application:m(`fraudReport.fraudster.channel.Application`),Other:m(`fraudReport.fraudster.channel.Other`)},d={SwanPasscode:m(`fraudReport.fraudster.shared.SwanPasscode`),VerificationCode:m(`fraudReport.fraudster.shared.VerificationCode`),PartnerPassword:m(`fraudReport.fraudster.shared.PartnerPassword`),CardDetails:m(`fraudReport.fraudster.shared.CardDetails`),BankDetails:m(`fraudReport.fraudster.shared.BankDetails`),PersonalInformation:m(`fraudReport.fraudster.shared.PersonalInformation`),Other:m(`fraudReport.fraudster.shared.Other`)},f=t(u).map(([e,t])=>({label:t,value:e,group:``})),p=t(d).map(([e,t])=>({label:t,value:e,group:``})),h=[{name:m(`common.yes`),value:`Yes`},{name:m(`common.no`),value:`No`}];return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(S,{title:m(`fraudReport.fraudster.title`),description:m(`fraudReport.fraudster.description`),children:[(0,M.jsx)(s,{name:`fraudsterChannels`,children:({value:e,onChange:t})=>(0,M.jsx)(g,{label:m(`fraudReport.fraudster.channelLabel`),optionalLabel:m(`common.optional`),render:n=>(0,M.jsx)(v,{id:n,enableGroups:!1,emptyResultText:m(`common.noResult`),items:f,values:e,onValueChange:t})})}),(0,M.jsx)(s,{name:`sharedInformationAnswer`,children:({value:e,onChange:t})=>(0,M.jsx)(g,{type:`radioGroup`,label:m(`fraudReport.fraudster.sharedLabel`),optionalLabel:m(`common.optional`),render:()=>(0,M.jsx)(b,{direction:a?`column`:`row`,items:h,value:e,onValueChange:t})})}),(0,M.jsx)(c,{names:[`sharedInformationAnswer`],children:({sharedInformationAnswer:e})=>e.value===`Yes`?(0,M.jsx)(s,{name:`sharedInformationItems`,children:({value:e,onChange:t})=>(0,M.jsx)(g,{label:m(`fraudReport.fraudster.sharedItemsLabel`),optionalLabel:m(`common.optional`),render:n=>(0,M.jsx)(v,{id:n,enableGroups:!1,emptyResultText:m(`common.noResult`),items:p,values:e,onValueChange:t})})}):null})]}),(0,M.jsx)(ne,{onPrevious:r,onNext:()=>l({onSuccess:({fraudsterChannels:e,sharedInformationAnswer:t,sharedInformationItems:r})=>{let i=e.getOr([]);n({fraudsterChannels:i.length>0?i:void 0,sharedInformationWithFraudster:A({answer:t.toUndefined(),items:r.getOr([])})})}}),loading:i})]})},N.__docgenInfo={description:``,methods:[],displayName:`FraudsterDetailsStep`,props:{values:{required:!0,tsType:{name:`Pick`,elements:[{name:`signature`,type:`object`,raw:`{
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
| "None"`,elements:[{name:`literal`,value:`"SwanPasscode"`},{name:`literal`,value:`"PartnerPassword"`},{name:`literal`,value:`"VerificationCode"`},{name:`literal`,value:`"PersonalInformation"`},{name:`literal`,value:`"CardDetails"`},{name:`literal`,value:`"BankDetails"`},{name:`literal`,value:`"Other"`},{name:`literal`,value:`"None"`}]}],raw:`SharedInformationWithFraudster[]`,required:!1}},{key:`hasFiledPoliceComplaint`,value:{name:`boolean`,required:!1}},{key:`isLostOrStolen`,value:{name:`boolean`,required:!1}},{key:`lostOrStolenNoticedAt`,value:{name:`string`,required:!1}},{key:`hasContactedMerchant`,value:{name:`boolean`,required:!1}},{key:`hasContactedBankOrBeneficiary`,value:{name:`boolean`,required:!1}},{key:`externalReference`,value:{name:`string`,required:!1}}]}},{name:`K`}],raw:`Pick<FraudReportFormValues, K>`},description:``},onNext:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(values: Pick<FraudReportFormValues, K>) => void`,signature:{arguments:[{type:{name:`Pick`,elements:[{name:`signature`,type:`object`,raw:`{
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
| "None"`,elements:[{name:`literal`,value:`"SwanPasscode"`},{name:`literal`,value:`"PartnerPassword"`},{name:`literal`,value:`"VerificationCode"`},{name:`literal`,value:`"PersonalInformation"`},{name:`literal`,value:`"CardDetails"`},{name:`literal`,value:`"BankDetails"`},{name:`literal`,value:`"Other"`},{name:`literal`,value:`"None"`}]}],raw:`SharedInformationWithFraudster[]`,required:!1}},{key:`hasFiledPoliceComplaint`,value:{name:`boolean`,required:!1}},{key:`isLostOrStolen`,value:{name:`boolean`,required:!1}},{key:`lostOrStolenNoticedAt`,value:{name:`string`,required:!1}},{key:`hasContactedMerchant`,value:{name:`boolean`,required:!1}},{key:`hasContactedBankOrBeneficiary`,value:{name:`boolean`,required:!1}},{key:`externalReference`,value:{name:`string`,required:!1}}]}},{name:`K`}],raw:`Pick<FraudReportFormValues, K>`},name:`values`}],return:{name:`void`}}},description:``},onPrevious:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},loading:{required:!1,tsType:{name:`boolean`},description:``}}}})),F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{l(),f(),i(),O(),P(),w(),F=o(),{expect:I,fn:L,waitFor:R,within:z}=__STORYBOOK_MODULE_TEST__,B={title:`Fraud report/FraudReportFraudsterDetailsStep`,component:N},V=n.create({mobile:{maxWidth:390}}),H={fraudsterChannels:[`Phone`],sharedInformationWithFraudster:[`SwanPasscode`]},U=({values:e={},loading:t,onNext:n=d,onPrevious:r=d})=>(0,F.jsx)(te,{activeStep:`Fraudster`,detailsSteps:[`Fraudster`],children:(0,F.jsx)(N,{values:e,loading:t,onNext:n,onPrevious:r})}),W={render:()=>(0,F.jsx)(u,{variant:`live`,children:(0,F.jsxs)(T,{title:`Fraudster details step`,description:[`How the fraudster acted`],children:[(0,F.jsx)(C,{title:`No answer yet`,children:(0,F.jsx)(U,{})}),(0,F.jsx)(C,{title:`Shared information`,children:(0,F.jsx)(U,{values:H})}),(0,F.jsx)(C,{title:`Nothing shared`,children:(0,F.jsx)(U,{values:{fraudsterChannels:[`Email`],sharedInformationWithFraudster:[`None`]}})}),(0,F.jsx)(C,{title:`Saving`,children:(0,F.jsx)(U,{values:H,loading:!0})}),(0,F.jsx)(C,{title:`No answer yet, mobile`,style:V.mobile,children:(0,F.jsx)(U,{})}),(0,F.jsx)(C,{title:`Shared information, mobile`,style:V.mobile,children:(0,F.jsx)(U,{values:H})})]})})},G=e=>(0,F.jsx)(u,{variant:`live`,children:(0,F.jsx)(U,{...e})}),K={args:{values:{},onNext:L(),onPrevious:L()},parameters:{a11y:{test:`off`}},render:G,play:async({canvas:e,userEvent:t})=>{await I(e.queryByText(`What did you share?`)).toBeNull(),await t.click(e.getByText(`Yes`)),await I(await e.findByText(`What did you share?`)).toBeVisible(),await t.click(e.getByText(`No`)),await R(()=>I(e.queryByText(`What did you share?`)).toBeNull())}},q={args:{values:{},onNext:L(),onPrevious:L()},parameters:{a11y:{test:`off`}},render:G,play:async({args:e,canvas:t,userEvent:n})=>{let r=z(document.body);await n.click(t.getByRole(`button`,{name:/How did they contact you\?/})),await n.click(await r.findByText(`Phone call`)),await n.click(t.getByText(`Yes`)),await n.click(await t.findByRole(`button`,{name:/What did you share\?/})),await n.click(await r.findByText(`Passcode used to confirm payments`)),await n.click(t.getByRole(`button`,{name:`Continue`})),await R(()=>I(e.onNext).toHaveBeenCalledTimes(1)),await I(e.onNext).toHaveBeenCalledWith({fraudsterChannels:[`Phone`],sharedInformationWithFraudster:[`SwanPasscode`]})}},J={args:{values:{},onNext:L(),onPrevious:L()},parameters:{a11y:{test:`off`}},render:G,play:async({canvas:e,userEvent:t})=>{let n=z(document.body);await t.click(e.getByRole(`button`,{name:/How did they contact you\?/})),await t.type(await n.findByRole(`searchbox`),`Carrier pigeon`),await I(await n.findByText(`Empty result`)).toBeVisible()}},Y={args:{values:H,onNext:L(),onPrevious:L()},parameters:{a11y:{test:`off`}},render:G,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByText(`No`)),await R(()=>I(t.queryByText(`What did you share?`)).toBeNull()),await n.click(t.getByText(`Yes`)),await I(await t.findByText(`Passcode used to confirm payments`)).toBeVisible(),await n.click(t.getByRole(`button`,{name:`Continue`})),await R(()=>I(e.onNext).toHaveBeenCalledTimes(1)),await I(e.onNext).toHaveBeenCalledWith(H)}},X={args:{values:H,onNext:L(),onPrevious:L()},parameters:{a11y:{test:`off`}},render:G,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByText(`No`)),await n.click(t.getByRole(`button`,{name:`Continue`})),await R(()=>I(e.onNext).toHaveBeenCalledTimes(1)),await I(e.onNext).toHaveBeenCalledWith({fraudsterChannels:[`Phone`],sharedInformationWithFraudster:[`None`]})}},Z={args:{values:{},onNext:L(),onPrevious:L()},parameters:{a11y:{test:`off`}},render:G,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByRole(`button`,{name:`Continue`})),await R(()=>I(e.onNext).toHaveBeenCalledTimes(1)),await I(e.onNext).toHaveBeenCalledWith({fraudsterChannels:void 0,sharedInformationWithFraudster:void 0})}},Q={args:{values:{},onNext:L(),onPrevious:L()},parameters:{a11y:{test:`off`}},render:G,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByRole(`button`,{name:`Previous`})),await I(e.onPrevious).toHaveBeenCalledTimes(1),await I(e.onNext).not.toHaveBeenCalled()}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}},$=[`States`,`ShowWhatWasShared`,`Answer`,`SearchWithoutMatch`,`SharedItemsAfterNoThenYes`,`NothingShared`,`NoAnswer`,`Previous`]}))();export{q as Answer,Z as NoAnswer,X as NothingShared,Q as Previous,J as SearchWithoutMatch,Y as SharedItemsAfterNoThenYes,K as ShowWhatWasShared,W as States,$ as __namedExportsOrder,B as default};
//# sourceMappingURL=FraudReportFraudsterDetailsStep.stories-DcGdkjuc.js.map