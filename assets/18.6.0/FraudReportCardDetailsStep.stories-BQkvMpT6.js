import{i as e}from"./preload-helper-CCSz8wUY.js";import{Bt as t,Et as n,Ft as r,J as i,U as ee,W as a,ht as o,i as s,m as c,o as l,p as u,r as d,s as f,vt as te}from"./ScrollView-CNi6ccXs.js";import{n as p,t as ne}from"./function-ykjNB_1w.js";import{a as re,s as m}from"./i18n-MNZOV1qc.js";import{n as ie,t as h}from"./LakeLabel-CWkbZ667.js";import{n as ae,t as oe}from"./Grid-DzIjz1J_.js";import{n as g,t as _}from"./MultiSelect-BF3PrnDU.js";import{n as v,t as y}from"./RadioGroup-Znu72qXl.js";import{i as b,t as x}from"./Tile-DAiOD-Kv.js";import{n as S,r as se,t as C}from"./_StoriesComponents-El5wkjmN.js";import{n as ce,t as w}from"./dist-DytrQ2jD.js";import{n as T,t as E}from"./InlineDatePicker-Cq68qxZJ.js";import{i as D,n as le}from"./validation-CFyjUIPT.js";import{i as ue,n as de,r as O,t as fe}from"./FraudReportLayout-B8peHCxr.js";var k,A,j=e((()=>{k=({hasContactedMerchant:e,hasFiledPoliceComplaint:t})=>[...e===!0?[`Merchant`]:[],...t===!0?[`Police`]:[]],A=({isLostOrStolen:e,lostOrStolenNoticedAt:t,actions:n})=>({isLostOrStolen:e,lostOrStolenNoticedAt:e===!0?t:void 0,hasContactedMerchant:n.includes(`Merchant`)?!0:void 0,hasFiledPoliceComplaint:n.includes(`Police`)?!0:void 0})})),M,N,P=e((()=>{ae(),ie(),f(),g(),v(),s(),b(),te(),w(),a(),j(),le(),re(),T(),O(),M=i(),N=({values:e,onNext:t,onPrevious:n,loading:r})=>{let i=ue(),{Field:a,FieldsListener:s,submitForm:c}=ce({isLostOrStolen:{initialValue:e.isLostOrStolen},lostOrStolenNoticedAt:{initialValue:e.lostOrStolenNoticedAt,validate:D},actions:{initialValue:k(e)}}),u=[{name:m(`common.yes`),value:!0},{name:m(`common.no`),value:!1}],f=[{label:m(`fraudReport.card.action.merchant`),value:`Merchant`,group:``},{label:m(`fraudReport.card.action.police`),value:`Police`,group:``}];return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(x,{title:m(`fraudReport.card.title`),children:[(0,M.jsxs)(oe,{numColumns:i?1:2,horizontalSpace:24,children:[(0,M.jsx)(a,{name:`isLostOrStolen`,children:({value:e,onChange:t})=>(0,M.jsx)(h,{type:`radioGroup`,label:m(`fraudReport.card.lostOrStolenLabel`),optionalLabel:m(`common.optional`),render:()=>(0,M.jsx)(y,{direction:i?`column`:`row`,items:u,value:e,onValueChange:t})})}),(0,M.jsx)(s,{names:[`isLostOrStolen`],children:({isLostOrStolen:e})=>e.value===!0?(0,M.jsx)(a,{name:`lostOrStolenNoticedAt`,children:({value:e,error:t,onChange:n})=>(0,M.jsx)(E,{label:m(`fraudReport.card.noticedAtLabel`),optionalLabel:m(`common.optional`),responsive:!i,value:e,error:ee(t).with(`InvalidDate`,()=>m(`fraudReport.card.noticedAtInvalid`)).with(`DateInFuture`,()=>m(`fraudReport.card.noticedAtInFuture`)).otherwise(()=>void 0),validate:()=>void 0,onValueChange:n})}):null})]}),(0,M.jsx)(s,{names:[`isLostOrStolen`],children:({isLostOrStolen:e})=>e.value===!0?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(d,{height:24}),(0,M.jsx)(l,{variant:`smallRegular`,color:o.gray[500],children:m(`fraudReport.card.blockCards`)})]}):null})]}),(0,M.jsx)(d,{height:24}),(0,M.jsx)(x,{title:m(`fraudReport.card.actionsTitle`),children:(0,M.jsx)(a,{name:`actions`,children:({value:e,onChange:t})=>(0,M.jsx)(h,{label:m(`fraudReport.card.actionsLabel`),optionalLabel:m(`common.optional`),render:n=>(0,M.jsx)(_,{id:n,enableGroups:!1,placeholder:m(`fraudReport.card.actionsPlaceholder`),items:f,values:e,onValueChange:t})})})}),(0,M.jsx)(fe,{onPrevious:n,onNext:()=>c({onSuccess:({isLostOrStolen:e,lostOrStolenNoticedAt:n,actions:r})=>t(A({isLostOrStolen:e.toUndefined(),lostOrStolenNoticedAt:n.toUndefined(),actions:r.getOr([])}))}),loading:r})]})},N.__docgenInfo={description:``,methods:[],displayName:`CardDetailsStep`,props:{values:{required:!0,tsType:{name:`Pick`,elements:[{name:`signature`,type:`object`,raw:`{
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
| "None"`,elements:[{name:`literal`,value:`"SwanPasscode"`},{name:`literal`,value:`"PartnerPassword"`},{name:`literal`,value:`"VerificationCode"`},{name:`literal`,value:`"PersonalInformation"`},{name:`literal`,value:`"CardDetails"`},{name:`literal`,value:`"BankDetails"`},{name:`literal`,value:`"Other"`},{name:`literal`,value:`"None"`}]}],raw:`SharedInformationWithFraudster[]`,required:!1}},{key:`hasFiledPoliceComplaint`,value:{name:`boolean`,required:!1}},{key:`isLostOrStolen`,value:{name:`boolean`,required:!1}},{key:`lostOrStolenNoticedAt`,value:{name:`string`,required:!1}},{key:`hasContactedMerchant`,value:{name:`boolean`,required:!1}},{key:`hasContactedBankOrBeneficiary`,value:{name:`boolean`,required:!1}},{key:`externalReference`,value:{name:`string`,required:!1}}]}},{name:`K`}],raw:`Pick<FraudReportFormValues, K>`},name:`values`}],return:{name:`void`}}},description:``},onPrevious:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},loading:{required:!1,tsType:{name:`boolean`},description:``}}}})),F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{c(),ne(),n(),P(),O(),se(),F=i(),{expect:I,fn:L,waitFor:R,within:z}=__STORYBOOK_MODULE_TEST__,B={title:`Fraud report/FraudReportCardDetailsStep`,component:N},V=t.create({mobile:{maxWidth:390}}),H={isLostOrStolen:!0,lostOrStolenNoticedAt:`2026-10-21`,hasContactedMerchant:!0,hasFiledPoliceComplaint:!0},U=({values:e={},loading:t,onNext:n=p,onPrevious:r=p})=>(0,F.jsx)(de,{activeStep:`Card`,detailsSteps:[`Card`],children:(0,F.jsx)(N,{values:e,loading:t,onNext:n,onPrevious:r})}),W={render:()=>(0,F.jsx)(u,{variant:`live`,children:(0,F.jsxs)(C,{title:`Card details step`,description:[`Card status and actions taken`],children:[(0,F.jsx)(S,{title:`Date in the future`,children:(0,F.jsx)(r,{testID:`dateInFuture`,children:(0,F.jsx)(U,{values:{...H,lostOrStolenNoticedAt:`2999-01-01`}})})}),(0,F.jsx)(S,{title:`No answer yet`,children:(0,F.jsx)(U,{})}),(0,F.jsx)(S,{title:`Lost or stolen`,children:(0,F.jsx)(U,{values:H})}),(0,F.jsx)(S,{title:`Not lost or stolen`,children:(0,F.jsx)(U,{values:{isLostOrStolen:!1}})}),(0,F.jsx)(S,{title:`Saving`,children:(0,F.jsx)(U,{values:H,loading:!0})}),(0,F.jsx)(S,{title:`No answer yet, mobile`,style:V.mobile,children:(0,F.jsx)(U,{})}),(0,F.jsx)(S,{title:`Lost or stolen, mobile`,style:V.mobile,children:(0,F.jsx)(U,{values:H})})]})}),play:async({canvas:e,userEvent:t})=>{await t.click(z(e.getByTestId(`dateInFuture`)).getByRole(`button`,{name:`Continue`})),await e.findByText(`Enter a date that's today or earlier.`)}},G=e=>(0,F.jsx)(u,{variant:`live`,children:(0,F.jsx)(U,{...e})}),K={args:{values:{},onNext:L(),onPrevious:L()},parameters:{a11y:{test:`off`}},render:G,play:async({canvas:e,userEvent:t})=>{await I(e.queryByText(`When did you first notice a card was missing?`)).toBeNull(),await t.click(e.getByText(`Yes`)),await I(await e.findByText(`When did you first notice a card was missing?`)).toBeVisible(),await I(e.getByText(`If you haven't already, block your cards now.`)).toBeVisible(),await t.click(e.getByText(`No`)),await R(()=>I(e.queryByText(`When did you first notice a card was missing?`)).toBeNull()),await I(e.queryByText(`If you haven't already, block your cards now.`)).toBeNull()}},q={args:{values:{isLostOrStolen:!0,lostOrStolenNoticedAt:`2999-01-01`},onNext:L(),onPrevious:L()},parameters:{a11y:{test:`off`}},render:G,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByRole(`button`,{name:`Continue`})),await I(await t.findByText(`Enter a date that's today or earlier.`)).toBeVisible(),await I(e.onNext).not.toHaveBeenCalled()}},J={args:{values:{isLostOrStolen:!0},onNext:L(),onPrevious:L()},parameters:{a11y:{test:`off`}},render:G,play:async({args:e,canvas:t,userEvent:n})=>{await n.type(t.getByPlaceholderText(`Day`),`31`),await n.click(t.getByRole(`button`,{name:`Month`})),await n.click(z(document.body).getByRole(`option`,{name:`February`})),await n.type(t.getByPlaceholderText(`Year`),`2026`),await n.click(t.getByRole(`button`,{name:`Continue`})),await I(await t.findByText(`Enter a valid date.`)).toBeVisible(),await I(e.onNext).not.toHaveBeenCalled()}},Y={args:{values:{},onNext:L(),onPrevious:L()},parameters:{a11y:{test:`off`}},render:G,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByText(`Yes`)),await n.type(await t.findByPlaceholderText(`Day`),`21`),await n.click(t.getByRole(`button`,{name:`Month`})),await n.click(z(document.body).getByRole(`option`,{name:`October`})),await n.type(t.getByPlaceholderText(`Year`),`2026`);let r=t.getByRole(`button`,{name:/Select all that apply/});await n.click(r),await n.click(await z(document.body).findByText(`Merchant`)),await n.click(r),await n.click(await z(document.body).findByText(`Police`)),await n.click(t.getByRole(`button`,{name:`Continue`})),await R(()=>I(e.onNext).toHaveBeenCalledTimes(1)),await I(e.onNext).toHaveBeenCalledWith({isLostOrStolen:!0,lostOrStolenNoticedAt:`2026-10-21`,hasContactedMerchant:!0,hasFiledPoliceComplaint:!0})}},X={args:{values:{...H,lostOrStolenNoticedAt:`2999-01-01`},onNext:L(),onPrevious:L()},parameters:{a11y:{test:`off`}},render:G,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByText(`No`)),await n.click(t.getByRole(`button`,{name:`Continue`})),await R(()=>I(e.onNext).toHaveBeenCalledTimes(1)),await I(e.onNext).toHaveBeenCalledWith({isLostOrStolen:!1,lostOrStolenNoticedAt:void 0,hasContactedMerchant:!0,hasFiledPoliceComplaint:!0})}},Z={args:{values:H,onNext:L(),onPrevious:L()},parameters:{a11y:{test:`off`}},render:G,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getAllByRole(`button`,{name:`dismiss`})[0]),await n.click(t.getByRole(`button`,{name:`Continue`})),await R(()=>I(e.onNext).toHaveBeenCalledTimes(1)),await I(e.onNext).toHaveBeenCalledWith({...H,hasContactedMerchant:void 0})}},Q={args:{values:{},onNext:L(),onPrevious:L()},parameters:{a11y:{test:`off`}},render:G,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByRole(`button`,{name:`Previous`})),await I(e.onPrevious).toHaveBeenCalledTimes(1),await I(e.onNext).not.toHaveBeenCalled()}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => <WithCurrentColor variant="live">
      <StoryBlock title="Card details step" description={["Card status and actions taken"]}>
        <StoryPart title="Date in the future">
          <View testID="dateInFuture">
            <Step values={{
            ...answers,
            lostOrStolenNoticedAt: "2999-01-01"
          }} />
          </View>
        </StoryPart>

        <StoryPart title="No answer yet">
          <Step />
        </StoryPart>

        <StoryPart title="Lost or stolen">
          <Step values={answers} />
        </StoryPart>

        <StoryPart title="Not lost or stolen">
          <Step values={{
          isLostOrStolen: false
        }} />
        </StoryPart>

        <StoryPart title="Saving">
          <Step values={answers} loading={true} />
        </StoryPart>

        <StoryPart title="No answer yet, mobile" style={styles.mobile}>
          <Step />
        </StoryPart>

        <StoryPart title="Lost or stolen, mobile" style={styles.mobile}>
          <Step values={answers} />
        </StoryPart>
      </StoryBlock>
    </WithCurrentColor>,
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(within(canvas.getByTestId("dateInFuture")).getByRole("button", {
      name: "Continue"
    }));
    await canvas.findByText("Enter a date that's today or earlier.");
  }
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
    await expect(canvas.queryByText("When did you first notice a card was missing?")).toBeNull();
    await userEvent.click(canvas.getByText("Yes"));
    await expect(await canvas.findByText("When did you first notice a card was missing?")).toBeVisible();
    await expect(canvas.getByText("If you haven't already, block your cards now.")).toBeVisible();
    await userEvent.click(canvas.getByText("No"));
    await waitFor(() => expect(canvas.queryByText("When did you first notice a card was missing?")).toBeNull());
    await expect(canvas.queryByText("If you haven't already, block your cards now.")).toBeNull();
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    values: {
      isLostOrStolen: true,
      lostOrStolenNoticedAt: "2999-01-01"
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
      name: "Continue"
    }));
    await expect(await canvas.findByText("Enter a date that's today or earlier.")).toBeVisible();
    await expect(args.onNext).not.toHaveBeenCalled();
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    values: {
      isLostOrStolen: true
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
    await userEvent.type(await canvas.findByPlaceholderText("Day"), "21");
    await userEvent.click(canvas.getByRole("button", {
      name: "Month"
    }));
    await userEvent.click(within(document.body).getByRole("option", {
      name: "October"
    }));
    await userEvent.type(canvas.getByPlaceholderText("Year"), "2026");
    const actions = canvas.getByRole("button", {
      name: /Select all that apply/
    });
    await userEvent.click(actions);
    await userEvent.click(await within(document.body).findByText("Merchant"));
    await userEvent.click(actions);
    await userEvent.click(await within(document.body).findByText("Police"));
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await waitFor(() => expect(args.onNext).toHaveBeenCalledTimes(1));
    await expect(args.onNext).toHaveBeenCalledWith({
      isLostOrStolen: true,
      lostOrStolenNoticedAt: "2026-10-21",
      hasContactedMerchant: true,
      hasFiledPoliceComplaint: true
    });
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    values: {
      ...answers,
      lostOrStolenNoticedAt: "2999-01-01"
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
    await userEvent.click(canvas.getByText("No"));
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await waitFor(() => expect(args.onNext).toHaveBeenCalledTimes(1));
    await expect(args.onNext).toHaveBeenCalledWith({
      isLostOrStolen: false,
      lostOrStolenNoticedAt: undefined,
      hasContactedMerchant: true,
      hasFiledPoliceComplaint: true
    });
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
    await userEvent.click(canvas.getAllByRole("button", {
      name: "dismiss"
    })[0] as HTMLElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await waitFor(() => expect(args.onNext).toHaveBeenCalledTimes(1));
    await expect(args.onNext).toHaveBeenCalledWith({
      ...answers,
      hasContactedMerchant: undefined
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
}`,...Q.parameters?.docs?.source}}},$=[`States`,`LostOrStolen`,`DateInFuture`,`InvalidDate`,`Answer`,`NotLostOrStolen`,`RemoveAction`,`Previous`]}))();export{Y as Answer,q as DateInFuture,J as InvalidDate,K as LostOrStolen,X as NotLostOrStolen,Q as Previous,Z as RemoveAction,W as States,$ as __namedExportsOrder,B as default};
//# sourceMappingURL=FraudReportCardDetailsStep.stories-BQkvMpT6.js.map