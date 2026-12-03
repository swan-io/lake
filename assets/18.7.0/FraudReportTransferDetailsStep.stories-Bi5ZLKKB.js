import{i as e}from"./preload-helper-CCSz8wUY.js";import{Bt as t,Et as n,J as r,m as i,p as a}from"./ScrollView-d08_pqMW.js";import{n as o,t as s}from"./function-Da1JoZDp.js";import{a as c,s as l}from"./i18n-h6yjYuiU.js";import{n as u,t as d}from"./LakeLabel-FcOKhW_L.js";import{n as f,t as p}from"./MultiSelect-C_uI-LOq.js";import{i as m,t as h}from"./Tile-BvpQUEqK.js";import{n as g,r as _,t as v}from"./_StoriesComponents-gs-HyFnU.js";import{n as y,t as b}from"./dist-st_6x2kJ.js";import{n as x,r as S,t as C}from"./FraudReportLayout-CHzBBEQ1.js";var w,T,E=e((()=>{w=({hasContactedBankOrBeneficiary:e,hasFiledPoliceComplaint:t})=>[...e===!0?[`BankOrBeneficiary`]:[],...t===!0?[`Police`]:[]],T=e=>({hasContactedBankOrBeneficiary:e.includes(`BankOrBeneficiary`)?!0:void 0,hasFiledPoliceComplaint:e.includes(`Police`)?!0:void 0})})),D,O,k=e((()=>{u(),f(),m(),b(),E(),c(),S(),D=r(),O=({values:e,onNext:t,onPrevious:n,loading:r})=>{let{Field:i,submitForm:a}=y({actions:{initialValue:w(e)}}),o=[{label:l(`fraudReport.transfer.action.bankOrBeneficiary`),value:`BankOrBeneficiary`,group:``},{label:l(`fraudReport.transfer.action.police`),value:`Police`,group:``}];return(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(h,{title:l(`fraudReport.transfer.actionsTitle`),children:(0,D.jsx)(i,{name:`actions`,children:({value:e,onChange:t})=>(0,D.jsx)(d,{label:l(`fraudReport.transfer.actionsLabel`),optionalLabel:l(`common.optional`),render:n=>(0,D.jsx)(p,{id:n,enableGroups:!1,placeholder:l(`fraudReport.transfer.actionsPlaceholder`),items:o,values:e,onValueChange:t})})})}),(0,D.jsx)(C,{onPrevious:n,onNext:()=>a({onSuccess:({actions:e})=>t(T(e.getOr([])))}),loading:r})]})},O.__docgenInfo={description:``,methods:[],displayName:`TransferDetailsStep`,props:{values:{required:!0,tsType:{name:`Pick`,elements:[{name:`signature`,type:`object`,raw:`{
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
| "None"`,elements:[{name:`literal`,value:`"SwanPasscode"`},{name:`literal`,value:`"PartnerPassword"`},{name:`literal`,value:`"VerificationCode"`},{name:`literal`,value:`"PersonalInformation"`},{name:`literal`,value:`"CardDetails"`},{name:`literal`,value:`"BankDetails"`},{name:`literal`,value:`"Other"`},{name:`literal`,value:`"None"`}]}],raw:`SharedInformationWithFraudster[]`,required:!1}},{key:`hasFiledPoliceComplaint`,value:{name:`boolean`,required:!1}},{key:`isLostOrStolen`,value:{name:`boolean`,required:!1}},{key:`lostOrStolenNoticedAt`,value:{name:`string`,required:!1}},{key:`hasContactedMerchant`,value:{name:`boolean`,required:!1}},{key:`hasContactedBankOrBeneficiary`,value:{name:`boolean`,required:!1}},{key:`externalReference`,value:{name:`string`,required:!1}}]}},{name:`K`}],raw:`Pick<FraudReportFormValues, K>`},name:`values`}],return:{name:`void`}}},description:``},onPrevious:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},loading:{required:!1,tsType:{name:`boolean`},description:``}}}})),A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G;e((()=>{i(),s(),n(),S(),k(),_(),A=r(),{expect:j,fn:M,waitFor:N,within:P}=__STORYBOOK_MODULE_TEST__,F={title:`Fraud report/FraudReportTransferDetailsStep`,component:O},I=t.create({mobile:{maxWidth:390}}),L={hasContactedBankOrBeneficiary:!0,hasFiledPoliceComplaint:!0},R=({values:e={},loading:t,onNext:n=o,onPrevious:r=o})=>(0,A.jsx)(x,{activeStep:`Transfer`,detailsSteps:[`Transfer`],children:(0,A.jsx)(O,{values:e,loading:t,onNext:n,onPrevious:r})}),z={render:()=>(0,A.jsx)(a,{variant:`live`,children:(0,A.jsxs)(v,{title:`Transfer details step`,description:[`Actions taken`],children:[(0,A.jsx)(g,{title:`No answer yet`,children:(0,A.jsx)(R,{})}),(0,A.jsx)(g,{title:`Answered`,children:(0,A.jsx)(R,{values:L})}),(0,A.jsx)(g,{title:`Saving`,children:(0,A.jsx)(R,{values:L,loading:!0})}),(0,A.jsx)(g,{title:`No answer yet, mobile`,style:I.mobile,children:(0,A.jsx)(R,{})}),(0,A.jsx)(g,{title:`Answered, mobile`,style:I.mobile,children:(0,A.jsx)(R,{values:L})})]})})},B=e=>(0,A.jsx)(a,{variant:`live`,children:(0,A.jsx)(R,{...e})}),V={args:{values:{},onNext:M(),onPrevious:M()},parameters:{a11y:{test:`off`}},render:B,play:async({args:e,canvas:t,userEvent:n})=>{let r=t.getByRole(`button`,{name:/Select all that apply/});await n.click(r),await n.click(await P(document.body).findByText(`Bank or recipient`)),await n.click(r),await n.click(await P(document.body).findByText(`Police`)),await n.click(t.getByRole(`button`,{name:`Continue`})),await N(()=>j(e.onNext).toHaveBeenCalledTimes(1)),await j(e.onNext).toHaveBeenCalledWith({hasContactedBankOrBeneficiary:!0,hasFiledPoliceComplaint:!0})}},H={args:{values:{},onNext:M(),onPrevious:M()},parameters:{a11y:{test:`off`}},render:B,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByRole(`button`,{name:`Continue`})),await N(()=>j(e.onNext).toHaveBeenCalledTimes(1)),await j(e.onNext).toHaveBeenCalledWith({hasContactedBankOrBeneficiary:void 0,hasFiledPoliceComplaint:void 0})}},U={args:{values:L,onNext:M(),onPrevious:M()},parameters:{a11y:{test:`off`}},render:B,play:async({args:e,canvas:t,userEvent:n})=>{await j(t.getByText(`Bank or recipient`)).toBeVisible(),await n.click(t.getByRole(`button`,{name:`Remove Bank or recipient`})),await n.click(t.getByRole(`button`,{name:`Continue`})),await N(()=>j(e.onNext).toHaveBeenCalledTimes(1)),await j(e.onNext).toHaveBeenCalledWith({hasContactedBankOrBeneficiary:void 0,hasFiledPoliceComplaint:!0})}},W={args:{values:{},onNext:M(),onPrevious:M()},parameters:{a11y:{test:`off`}},render:B,play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByRole(`button`,{name:`Previous`})),await j(e.onPrevious).toHaveBeenCalledTimes(1),await j(e.onNext).not.toHaveBeenCalled()}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => <WithCurrentColor variant="live">
      <StoryBlock title="Transfer details step" description={["Actions taken"]}>
        <StoryPart title="No answer yet">
          <Step />
        </StoryPart>

        <StoryPart title="Answered">
          <Step values={answers} />
        </StoryPart>

        <StoryPart title="Saving">
          <Step values={answers} loading={true} />
        </StoryPart>

        <StoryPart title="No answer yet, mobile" style={styles.mobile}>
          <Step />
        </StoryPart>

        <StoryPart title="Answered, mobile" style={styles.mobile}>
          <Step values={answers} />
        </StoryPart>
      </StoryBlock>
    </WithCurrentColor>
}`,...z.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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
    const actions = canvas.getByRole("button", {
      name: /Select all that apply/
    });
    await userEvent.click(actions);
    await userEvent.click(await within(document.body).findByText("Bank or recipient"));
    await userEvent.click(actions);
    await userEvent.click(await within(document.body).findByText("Police"));
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await waitFor(() => expect(args.onNext).toHaveBeenCalledTimes(1));
    await expect(args.onNext).toHaveBeenCalledWith({
      hasContactedBankOrBeneficiary: true,
      hasFiledPoliceComplaint: true
    });
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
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
      hasContactedBankOrBeneficiary: undefined,
      hasFiledPoliceComplaint: undefined
    });
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
    await expect(canvas.getByText("Bank or recipient")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", {
      name: "Remove Bank or recipient"
    }));
    await userEvent.click(canvas.getByRole("button", {
      name: "Continue"
    }));
    await waitFor(() => expect(args.onNext).toHaveBeenCalledTimes(1));
    await expect(args.onNext).toHaveBeenCalledWith({
      hasContactedBankOrBeneficiary: undefined,
      hasFiledPoliceComplaint: true
    });
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source}}},G=[`States`,`Answer`,`NoAnswer`,`RemoveAction`,`Previous`]}))();export{V as Answer,H as NoAnswer,W as Previous,U as RemoveAction,z as States,G as __namedExportsOrder,F as default};
//# sourceMappingURL=FraudReportTransferDetailsStep.stories-Bi5ZLKKB.js.map