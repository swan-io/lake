import{c as e,i as t}from"./preload-helper-CCSz8wUY.js";import{o as n}from"./iframe-rXYsUcy-.js";import{C as r,J as i,L as a,O as o,R as s}from"./ScrollView-Cm8cAVpD.js";import{r as c,t as l}from"./LakeButton-F99JfSPr.js";import{n as u,r as d,t as f}from"./_StoriesComponents-DI-RUQi5.js";import{n as p,t as m}from"./SupportingDocumentCollection-heV7P02f.js";var h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j;t((()=>{r(),c(),h=e(n()),p(),d(),g=i(),_={title:`Onboarding/SupportingDocumentCollection`,component:m},v=()=>o.make(e=>{setTimeout(()=>{e(s.Ok({id:crypto.randomUUID(),upload:{url:window.location.href,fields:[]}}))},500)}),y=e=>o.make(e=>{setTimeout(()=>{e(s.Ok({headers:new Headers,status:200,ok:!0,url:``,response:a.None()}))},500)}),b=e=>o.value(s.Ok(void 0)),x=()=>{let[e,t]=(0,h.useState)([]),n=(0,h.useRef)(null);return(0,g.jsx)(f,{title:`SupportingDocument`,description:`Supporting document collection`,children:(0,g.jsxs)(u,{title:`Default`,children:[(0,g.jsx)(m,{ref:n,status:`WaitingForDocument`,generateUpload:v,uploadFile:y,documents:e,onChange:t,onRemoveFile:b,documentPurposes:{CompanyRegistration:{label:`Company registration document`,description:`A document proving the registration of the company (e.g. Kbis in France)`,purposeDetails:`Other details about company registration`,required:!0},ProofOfIdentity:{label:`Proof of identity`,description:`A document proving the identity of a person (e.g. ID card, passport)`,required:!0},SwornStatement:{label:`Sworn statement`,description:`A sworn statement signed by the legal representative of the company, attesting that the information provided is accurate`,required:!0},PowerOfAttorney:{label:`Power of attorney`,description:`A power of attorney signed by the legal representative of the company`,required:!0},ProofOfBusinessActivity:{label:`Proof of business activity`,description:`A document proving the business activity of the company (e.g. invoice, contract)`,required:!0},CompanyFormationRegistration:{label:`Company formation registration`,description:`A document proving the formation registration of the company (e.g. articles of association)`,required:!0},UnknownDocumentType:{label:`Unknown document type`,description:`This is an unknown document type used for testing purposes`,required:!0}},getPurposeMetadata:e=>({title:`Show metadata`,values:[{title:`Purpose`,value:e},{title:`ID`,value:`666`,type:`copy`},{title:`Lorem ipsum`,value:`dolor sit amet`}]})}),(0,g.jsx)(l,{onPress:()=>{n.current!=null&&n.current.addDocument({purpose:`UltimateBeneficialOwnerProofOfAddress`,file:{id:crypto.randomUUID(),name:`toto.jpg`,statusInfo:{status:`Uploaded`}}})},children:`Add other document from outside`})]})})},S=()=>{let[e,t]=(0,h.useState)([]);return(0,g.jsx)(f,{title:`WaitingForDocumentShowIds`,description:`Supporting document collection`,children:(0,g.jsx)(u,{title:`Default`,children:(0,g.jsx)(m,{status:`WaitingForDocument`,generateUpload:v,uploadFile:y,documents:e,onChange:t,documentPurposes:{CompanyRegistration:{label:`Company registration document`,description:`A document proving the registration of the company (e.g. Kbis in France)`,required:!0},ProofOfIdentity:{label:`Proof of identity`,description:`A document proving the identity of a person (e.g. ID card, passport)`,required:!0},SwornStatement:{label:`Sworn statement`,description:`A sworn statement signed by the legal representative of the company, attesting that the information provided is accurate`,required:!0},PowerOfAttorney:{label:`Power of attorney`,description:`A power of attorney signed by the legal representative of the company`,required:!0},UnknownDocumentType:{label:`Unknown document type`,description:`This is an unknown document type used for testing purposes`,required:!0}},showIds:!0})})})},C=()=>{let[e,t]=(0,h.useState)([{purpose:`CompanyRegistration`,file:{id:`id`,name:`CompanyRegistration.pdf`,statusInfo:{status:`Validated`}}},{purpose:`ProofOfIdentity`,file:{id:`id`,name:`IdCard.pdf`,statusInfo:{status:`Validated`}}},{purpose:`SwornStatement`,file:{id:`sworn`,name:`SwornStatement.pdf`,statusInfo:{status:`Uploaded`}}},{purpose:`ProofOfBusinessActivity`,file:{id:`power`,name:`power.pdf`,url:`https://swan.io`,statusInfo:{status:`Refused`,reasonCode:`Invalid document`}}},{purpose:`PowerOfAttorney`,file:{id:`power`,name:`power.pdf`,url:`https://swan.io`,statusInfo:{status:`Refused`,reasonCode:`Invalid document`,reason:`The document is blurry`}}}]);return(0,g.jsx)(f,{title:`SupportingDocument`,description:`Supporting document collection`,children:(0,g.jsx)(u,{title:`Default`,children:(0,g.jsx)(m,{status:`WaitingForDocument`,generateUpload:v,uploadFile:y,documents:e,onChange:t,documentPurposes:{CompanyRegistration:{label:`Company registration document`,description:`A document proving the registration of the company (e.g. Kbis in France)`,required:!0},ProofOfIdentity:{label:`Proof of identity`,description:`A document proving the identity of a person (e.g. ID card, passport)`,required:!0},SwornStatement:{label:`Sworn statement`,description:`A sworn statement signed by the legal representative of the company, attesting that the information provided is accurate`,required:!0},PowerOfAttorney:{label:`Power of attorney`,description:`A power of attorney signed by the legal representative of the company`,required:!0},UnknownDocumentType:{label:`Unknown document type`,description:`This is an unknown document type used for testing purposes`,required:!0}},onRemoveFile:()=>o.make(e=>{setTimeout(()=>{e(s.Ok(void 0))},1e3)})})})})},w=()=>(0,g.jsx)(f,{title:`SupportingDocument`,description:`Supporting document collection`,children:(0,g.jsx)(u,{title:`Default`,children:(0,g.jsx)(m,{status:`PendingReview`,generateUpload:v,uploadFile:y,documents:[{purpose:`ProofOfIdentity`,file:{id:`id`,name:`IdCard.pdf`,url:`https://swan.io`,statusInfo:{status:`Pending`}}}],documentPurposes:{ProofOfIdentity:{label:`Proof of identity`,description:`A document proving the identity of a person (e.g. ID card, passport)`,required:!0}}})})}),T=()=>(0,g.jsx)(f,{title:`SupportingDocument`,description:`Supporting document collection`,children:(0,g.jsx)(u,{title:`Default`,children:(0,g.jsx)(m,{status:`Approved`,generateUpload:v,uploadFile:y,documents:[{purpose:`ProofOfIdentity`,file:{id:`id`,name:`IdCard.pdf`,url:`https://swan.io`,statusInfo:{status:`Validated`}}}],documentPurposes:{ProofOfIdentity:{label:`Proof of identity`,description:`A document proving the identity of a person (e.g. ID card, passport)`,required:!0}}})})}),E=()=>(0,g.jsx)(f,{title:`SupportingDocument`,description:`Supporting document collection`,children:(0,g.jsx)(u,{title:`Default`,children:(0,g.jsx)(m,{status:`Approved`,generateUpload:v,uploadFile:y,documents:[{purpose:`ProofOfIdentity`,file:{id:`id`,name:`IdCard.pdf`,statusInfo:{status:`Validated`}}}],documentPurposes:{ProofOfIdentity:{label:`Proof of identity`,description:`A document proving the identity of a person (e.g. ID card, passport)`,required:!0}}})})}),D=()=>(0,g.jsx)(f,{title:`SupportingDocument`,description:`Supporting document collection`,children:(0,g.jsx)(u,{title:`Default`,children:(0,g.jsx)(m,{status:`Rejected`,generateUpload:v,uploadFile:y,documents:[{purpose:`ProofOfIdentity`,file:{id:`id`,name:`IdCard.pdf`,url:`https://swan.io`,statusInfo:{status:`Refused`,reasonCode:`Invalid document`}}}],documentPurposes:{ProofOfIdentity:{label:`Proof of identity`,description:`A document proving the identity of a person (e.g. ID card, passport)`,required:!0}}})})}),O=()=>{let[e,t]=(0,h.useState)([]);return(0,g.jsx)(f,{title:`WaitingForDocumentShowIds`,description:`Supporting document collection`,children:(0,g.jsx)(u,{title:`Default`,children:(0,g.jsx)(m,{status:`WaitingForDocument`,generateUpload:v,uploadFile:y,documents:e,onChange:t,documentPurposes:{},showIds:!0,readOnly:!0})})})},k=()=>(0,g.jsx)(f,{title:`WaitingForDocumentShowIds`,description:`Supporting document collection`,children:(0,g.jsx)(u,{title:`Default`,children:(0,g.jsx)(m,{status:`WaitingForDocument`,generateUpload:v,uploadFile:y,documents:[{purpose:`ProofOfIdentity`,file:{id:`id`,name:`IdCard.pdf`,url:`https://swan.io`,statusInfo:{status:`Refused`,reason:`Invalid document`,reasonCode:`InvalidDocument`}}}],onChange:()=>{},documentPurposes:{ProofOfIdentity:{label:`Proof of identity`,description:`A document proving the identity of a person (e.g. ID card, passport)`,required:!0}},showIds:!0,readOnly:!0})})}),A=()=>{let[e,t]=(0,h.useState)([]),n=(0,h.useRef)(null);return(0,g.jsx)(f,{title:`SupportingDocumentI18nSupport`,description:`Supporting document collection`,children:[`BEL`,`DEU`,`FRA`,`ITA`,`NLD`,`ESP`,`PRT`].map(r=>(0,g.jsx)(u,{title:r,children:(0,g.jsx)(m,{ref:n,status:`WaitingForDocument`,generateUpload:v,uploadFile:y,documents:e,onChange:t,onRemoveFile:b,companyCountry:r,documentPurposes:{CompanyRegistration:{label:`Company registration document`,description:`A document proving the registration of the company (e.g. Kbis in France)`,purposeDetails:`Other details about company registration`,required:!0}}})},r))})},x.__docgenInfo={description:``,methods:[],displayName:`WaitingForDocument`},S.__docgenInfo={description:``,methods:[],displayName:`WaitingForDocumentShowIds`},C.__docgenInfo={description:``,methods:[],displayName:`WaitingForDocumentWithApprovedAndRejected`},w.__docgenInfo={description:``,methods:[],displayName:`Pending`},T.__docgenInfo={description:``,methods:[],displayName:`Approved`},E.__docgenInfo={description:``,methods:[],displayName:`ApprovedWithoutDownload`},D.__docgenInfo={description:``,methods:[],displayName:`Rejected`},O.__docgenInfo={description:``,methods:[],displayName:`ReadOnlyEmpty`},k.__docgenInfo={description:``,methods:[],displayName:`ReadOnlyWithDocs`},A.__docgenInfo={description:``,methods:[],displayName:`WaitingForDocumentI18nSupport`},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`() => {
  const [documents, setDocuments] = useState<Document<string>[]>([]);
  const ref = useRef<SupportingDocumentCollectionRef<string>>(null);
  return <StoryBlock title="SupportingDocument" description="Supporting document collection">
      <StoryPart title="Default">
        <SupportingDocumentCollection ref={ref} status="WaitingForDocument" generateUpload={generateUpload} uploadFile={uploadFile} documents={documents} onChange={setDocuments} onRemoveFile={onRemoveFile} documentPurposes={{
        CompanyRegistration: {
          label: "Company registration document",
          description: "A document proving the registration of the company (e.g. Kbis in France)",
          purposeDetails: "Other details about company registration",
          required: true
        },
        ProofOfIdentity: {
          label: "Proof of identity",
          description: "A document proving the identity of a person (e.g. ID card, passport)",
          required: true
        },
        SwornStatement: {
          label: "Sworn statement",
          description: "A sworn statement signed by the legal representative of the company, attesting that the information provided is accurate",
          required: true
        },
        PowerOfAttorney: {
          label: "Power of attorney",
          description: "A power of attorney signed by the legal representative of the company",
          required: true
        },
        ProofOfBusinessActivity: {
          label: "Proof of business activity",
          description: "A document proving the business activity of the company (e.g. invoice, contract)",
          required: true
        },
        CompanyFormationRegistration: {
          label: "Company formation registration",
          description: "A document proving the formation registration of the company (e.g. articles of association)",
          required: true
        },
        UnknownDocumentType: {
          label: "Unknown document type",
          description: "This is an unknown document type used for testing purposes",
          required: true
        }
      }} getPurposeMetadata={purpose => ({
        title: "Show metadata",
        values: [{
          title: "Purpose",
          value: purpose
        }, {
          title: "ID",
          value: "666",
          type: "copy"
        }, {
          title: "Lorem ipsum",
          value: "dolor sit amet"
        }]
      })} />

        <LakeButton onPress={() => {
        if (ref.current != null) {
          ref.current.addDocument({
            purpose: "UltimateBeneficialOwnerProofOfAddress",
            file: {
              id: crypto.randomUUID(),
              name: "toto.jpg",
              statusInfo: {
                status: "Uploaded"
              }
            }
          });
        }
      }}>
          Add other document from outside
        </LakeButton>
      </StoryPart>
    </StoryBlock>;
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`() => {
  const [documents, setDocuments] = useState<Document<string>[]>([]);
  return <StoryBlock title="WaitingForDocumentShowIds" description="Supporting document collection">
      <StoryPart title="Default">
        <SupportingDocumentCollection status="WaitingForDocument" generateUpload={generateUpload} uploadFile={uploadFile} documents={documents} onChange={setDocuments} documentPurposes={{
        CompanyRegistration: {
          label: "Company registration document",
          description: "A document proving the registration of the company (e.g. Kbis in France)",
          required: true
        },
        ProofOfIdentity: {
          label: "Proof of identity",
          description: "A document proving the identity of a person (e.g. ID card, passport)",
          required: true
        },
        SwornStatement: {
          label: "Sworn statement",
          description: "A sworn statement signed by the legal representative of the company, attesting that the information provided is accurate",
          required: true
        },
        PowerOfAttorney: {
          label: "Power of attorney",
          description: "A power of attorney signed by the legal representative of the company",
          required: true
        },
        UnknownDocumentType: {
          label: "Unknown document type",
          description: "This is an unknown document type used for testing purposes",
          required: true
        }
      }} showIds={true} />
      </StoryPart>
    </StoryBlock>;
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`() => {
  const [documents, setDocuments] = useState<Document<string>[]>([{
    purpose: "CompanyRegistration",
    file: {
      id: "id",
      name: "CompanyRegistration.pdf",
      statusInfo: {
        status: "Validated"
      }
    }
  }, {
    purpose: "ProofOfIdentity",
    file: {
      id: "id",
      name: "IdCard.pdf",
      statusInfo: {
        status: "Validated"
      }
    }
  }, {
    purpose: "SwornStatement",
    file: {
      id: "sworn",
      name: "SwornStatement.pdf",
      statusInfo: {
        status: "Uploaded"
      }
    }
  }, {
    purpose: "ProofOfBusinessActivity",
    file: {
      id: "power",
      name: "power.pdf",
      url: "https://swan.io",
      statusInfo: {
        status: "Refused",
        reasonCode: "Invalid document"
      }
    }
  }, {
    purpose: "PowerOfAttorney",
    file: {
      id: "power",
      name: "power.pdf",
      url: "https://swan.io",
      statusInfo: {
        status: "Refused",
        reasonCode: "Invalid document",
        reason: "The document is blurry"
      }
    }
  }]);
  return <StoryBlock title="SupportingDocument" description="Supporting document collection">
      <StoryPart title="Default">
        <SupportingDocumentCollection status="WaitingForDocument" generateUpload={generateUpload} uploadFile={uploadFile} documents={documents} onChange={setDocuments} documentPurposes={{
        CompanyRegistration: {
          label: "Company registration document",
          description: "A document proving the registration of the company (e.g. Kbis in France)",
          required: true
        },
        ProofOfIdentity: {
          label: "Proof of identity",
          description: "A document proving the identity of a person (e.g. ID card, passport)",
          required: true
        },
        SwornStatement: {
          label: "Sworn statement",
          description: "A sworn statement signed by the legal representative of the company, attesting that the information provided is accurate",
          required: true
        },
        PowerOfAttorney: {
          label: "Power of attorney",
          description: "A power of attorney signed by the legal representative of the company",
          required: true
        },
        UnknownDocumentType: {
          label: "Unknown document type",
          description: "This is an unknown document type used for testing purposes",
          required: true
        }
      }} onRemoveFile={() => Future.make(resolve => {
        setTimeout(() => {
          resolve(Result.Ok(undefined));
        }, 1_000);
      })} />
      </StoryPart>
    </StoryBlock>;
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`() => {
  return <StoryBlock title="SupportingDocument" description="Supporting document collection">
      <StoryPart title="Default">
        <SupportingDocumentCollection status="PendingReview" generateUpload={generateUpload} uploadFile={uploadFile} documents={[{
        purpose: "ProofOfIdentity",
        file: {
          id: "id",
          name: "IdCard.pdf",
          url: "https://swan.io",
          statusInfo: {
            status: "Pending"
          }
        }
      }]} documentPurposes={{
        ProofOfIdentity: {
          label: "Proof of identity",
          description: "A document proving the identity of a person (e.g. ID card, passport)",
          required: true
        }
      }} />
      </StoryPart>
    </StoryBlock>;
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`() => {
  return <StoryBlock title="SupportingDocument" description="Supporting document collection">
      <StoryPart title="Default">
        <SupportingDocumentCollection status="Approved" generateUpload={generateUpload} uploadFile={uploadFile} documents={[{
        purpose: "ProofOfIdentity",
        file: {
          id: "id",
          name: "IdCard.pdf",
          url: "https://swan.io",
          statusInfo: {
            status: "Validated"
          }
        }
      }]} documentPurposes={{
        ProofOfIdentity: {
          label: "Proof of identity",
          description: "A document proving the identity of a person (e.g. ID card, passport)",
          required: true
        }
      }} />
      </StoryPart>
    </StoryBlock>;
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`() => {
  return <StoryBlock title="SupportingDocument" description="Supporting document collection">
      <StoryPart title="Default">
        <SupportingDocumentCollection status="Approved" generateUpload={generateUpload} uploadFile={uploadFile} documents={[{
        purpose: "ProofOfIdentity",
        file: {
          id: "id",
          name: "IdCard.pdf",
          statusInfo: {
            status: "Validated"
          }
        }
      }]} documentPurposes={{
        ProofOfIdentity: {
          label: "Proof of identity",
          description: "A document proving the identity of a person (e.g. ID card, passport)",
          required: true
        }
      }} />
      </StoryPart>
    </StoryBlock>;
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`() => {
  return <StoryBlock title="SupportingDocument" description="Supporting document collection">
      <StoryPart title="Default">
        <SupportingDocumentCollection status="Rejected" generateUpload={generateUpload} uploadFile={uploadFile} documents={[{
        purpose: "ProofOfIdentity",
        file: {
          id: "id",
          name: "IdCard.pdf",
          url: "https://swan.io",
          statusInfo: {
            status: "Refused",
            reasonCode: "Invalid document"
          }
        }
      }]} documentPurposes={{
        ProofOfIdentity: {
          label: "Proof of identity",
          description: "A document proving the identity of a person (e.g. ID card, passport)",
          required: true
        }
      }} />
      </StoryPart>
    </StoryBlock>;
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`() => {
  const [documents, setDocuments] = useState<Document<string>[]>([]);
  return <StoryBlock title="WaitingForDocumentShowIds" description="Supporting document collection">
      <StoryPart title="Default">
        <SupportingDocumentCollection status="WaitingForDocument" generateUpload={generateUpload} uploadFile={uploadFile} documents={documents} onChange={setDocuments} documentPurposes={{}} showIds={true} readOnly={true} />
      </StoryPart>
    </StoryBlock>;
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`() => {
  return <StoryBlock title="WaitingForDocumentShowIds" description="Supporting document collection">
      <StoryPart title="Default">
        <SupportingDocumentCollection status="WaitingForDocument" generateUpload={generateUpload} uploadFile={uploadFile} documents={[{
        purpose: "ProofOfIdentity",
        file: {
          id: "id",
          name: "IdCard.pdf",
          url: "https://swan.io",
          statusInfo: {
            status: "Refused",
            reason: "Invalid document",
            reasonCode: "InvalidDocument"
          }
        }
      }]} onChange={() => {}} documentPurposes={{
        ProofOfIdentity: {
          label: "Proof of identity",
          description: "A document proving the identity of a person (e.g. ID card, passport)",
          required: true
        }
      }} showIds={true} readOnly={true} />
      </StoryPart>
    </StoryBlock>;
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`() => {
  const [documents, setDocuments] = useState<Document<string>[]>([]);
  const ref = useRef<SupportingDocumentCollectionRef<string>>(null);
  const countries = ["BEL", "DEU", "FRA", "ITA", "NLD", "ESP", "PRT"] satisfies CountryCCA3[];
  return <StoryBlock title="SupportingDocumentI18nSupport" description="Supporting document collection">
      {countries.map(country => <StoryPart key={country} title={country}>
          <SupportingDocumentCollection ref={ref} status="WaitingForDocument" generateUpload={generateUpload} uploadFile={uploadFile} documents={documents} onChange={setDocuments} onRemoveFile={onRemoveFile} companyCountry={country} documentPurposes={{
        CompanyRegistration: {
          label: "Company registration document",
          description: "A document proving the registration of the company (e.g. Kbis in France)",
          purposeDetails: "Other details about company registration",
          required: true
        }
      }} />
        </StoryPart>)}
    </StoryBlock>;
}`,...A.parameters?.docs?.source}}},j=[`WaitingForDocument`,`WaitingForDocumentShowIds`,`WaitingForDocumentWithApprovedAndRejected`,`Pending`,`Approved`,`ApprovedWithoutDownload`,`Rejected`,`ReadOnlyEmpty`,`ReadOnlyWithDocs`,`WaitingForDocumentI18nSupport`]}))();export{T as Approved,E as ApprovedWithoutDownload,w as Pending,O as ReadOnlyEmpty,k as ReadOnlyWithDocs,D as Rejected,x as WaitingForDocument,A as WaitingForDocumentI18nSupport,S as WaitingForDocumentShowIds,C as WaitingForDocumentWithApprovedAndRejected,j as __namedExportsOrder,_ as default};
//# sourceMappingURL=SupportingDocumentCollection.stories-BYT6iCjf.js.map