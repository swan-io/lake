import type { ReactNode } from "react";
import { LakeButton } from "../../../packages/lake/src/components/LakeButton";

// The cards of the index: one per component, with the small render shown on top.
// Button shows the real LakeButton; the others are drawings until their page exists.

export const Icon = ({ name, className = "" }: { name: string; className?: string }) => (
  <svg className={`i ${className}`}>
    <use href={`#i-${name}`} />
  </svg>
);

export type GroupId = "actions" | "inputs" | "feedback" | "containers" | "navigation" | "data";

export const GROUPS: [GroupId, string, string][] = [
  ["actions", "Actions", "Start something or copy a value."],
  ["inputs", "Inputs", "Collect values in forms and settings."],
  ["feedback", "Feedback", "Tell people what is happening and what it means."],
  ["containers", "Containers", "Hold content on a surface or above the page."],
  ["navigation", "Navigation", "Move between pages, views and actions."],
  ["data", "Data display", "Show records, details and people."],
];

export type Card = {
  group: GroupId;
  name: string;
  file: string;
  // Path under packages/, when the component isn't in lake/src/components.
  src?: string;
  dim?: boolean;
  description: string;
  render: ReactNode;
};

const calendarDays = [30, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];

export const CARDS: Card[] = [
  {
    group: "actions",
    name: "Button",
    file: "LakeButton.tsx",
    description: "Triggers an action: save, confirm, open or delete.",
    render: (
      <div className="row">
        <LakeButton mode="secondary" color="gray" size="small">
          Cancel
        </LakeButton>
        <LakeButton color="current" size="small">
          Save
        </LakeButton>
      </div>
    ),
  },
  {
    group: "actions",
    name: "Copy button",
    file: "LakeCopyButton.tsx",
    description: "Copies a value like an IBAN or an ID in one click.",
    render: (
      <div className="cpf">
        <div>
          <span className="t12">IBAN</span>
          <div className="mono">FR76 1234 5678 9012</div>
        </div>
        <span className="icb on">
          <Icon name="copy" />
        </span>
        <span className="ctip">Copied!</span>
      </div>
    ),
  },
  {
    group: "actions",
    name: "Link",
    file: "Link.tsx",
    description: "Moves to another page of the app or opens a resource.",
    render: (
      <div className="lk">
        Funds are available once the <span>account holder is verified</span>.
        <br />
        <span className="lk2">
          View account <Icon name="arrow" />
        </span>
      </div>
    ),
  },
  {
    group: "inputs",
    name: "Text input",
    file: "LakeTextInput.tsx",
    description: "Lets people type a single value, with its help and error text.",
    render: (
      <div>
        <div className="lab">Account name</div>
        <div className="inp foc">
          Main account
          <span className="caret" />
        </div>
        <div className="help">Shown on statements.</div>
      </div>
    ),
  },
  {
    group: "inputs",
    name: "Select",
    file: "LakeSelect.tsx",
    description: "Picks one option from a list that opens under the field.",
    render: (
      <div>
        <div className="inp foc">
          Opened
          <Icon name="chev" />
        </div>
        <div className="menu">
          <div className="opt on">
            Opened
            <Icon name="check" />
          </div>
          <div className="opt">Suspended</div>
          <div className="opt">Closed</div>
        </div>
      </div>
    ),
  },
  {
    group: "inputs",
    name: "Checkbox",
    file: "LakeCheckbox.tsx",
    description: "Turns an option on or off, alone or in a list.",
    render: (
      <div className="opts">
        {[
          ["Physical card", true],
          ["Virtual card", true],
          ["Withdrawals", false],
        ].map(([label, on]) => (
          <div className="row" key={String(label)}>
            <span className={on === true ? "chk on" : "chk"}>
              {on === true && <Icon name="check" />}
            </span>
            <span className="t14">{label}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    group: "inputs",
    name: "Radio group",
    file: "RadioGroup.tsx",
    description: "Picks exactly one option among a few visible ones.",
    render: (
      <div className="opts">
        {["Individual", "Company", "Association"].map((label, index) => (
          <div className="row" key={label}>
            <span className={index === 0 ? "rad on" : "rad"} />
            <span className="t14">{label}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    group: "inputs",
    name: "Switch",
    file: "Switch.tsx",
    description: "Turns a setting on or off, with immediate effect.",
    render: (
      <div className="opts">
        {[
          ["Card payments", true],
          ["Online payments", true],
          ["Withdrawals", false],
        ].map(([label, on]) => (
          <div className="row" key={String(label)}>
            <span className="t14">{label}</span>
            <span className={on === true ? "sw on" : "sw"} />
          </div>
        ))}
      </div>
    ),
  },
  {
    group: "inputs",
    name: "Date picker",
    file: "DatePicker.tsx",
    src: "shared-business/src/components/DatePicker.tsx",
    description: "Picks a date or a range from a calendar.",
    render: (
      <div className="cal">
        <div className="calh">
          December 2026
          <span>
            <Icon name="left" />
            <Icon name="right" />
          </span>
        </div>
        <div className="days">
          {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
            <b key={index}>{day}</b>
          ))}
          {calendarDays.map((day, index) =>
            index === 0 ? (
              <span className="o" key={day}>
                {day}
              </span>
            ) : day === 8 ? (
              <span className="sel" data-d="8" key={day} />
            ) : day > 8 && day < 12 ? (
              <span className="rg" key={day}>
                {day}
              </span>
            ) : (
              <span key={day}>{day}</span>
            ),
          )}
        </div>
      </div>
    ),
  },
  {
    group: "inputs",
    name: "Label",
    file: "LakeLabel.tsx",
    description: "Names a field and lays out its help, error and actions.",
    render: (
      <div>
        <div className="lab">
          Email address <i>Optional</i>
        </div>
        <div className="inp">
          <span className="ph">name@company.com</span>
        </div>
        <div className="help">We’ll send the invitation here.</div>
      </div>
    ),
  },
  {
    group: "feedback",
    name: "Alert",
    file: "LakeAlert.tsx",
    description: "Explains a situation on the page: info, success, warning or error.",
    render: (
      <div className="alert">
        <div className="row">
          <Icon name="ok" />
          <div>
            <b>Account holder verified</b>
            <p>Accounts can now receive transfers.</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    group: "feedback",
    name: "Tag",
    file: "Tag.tsx",
    description: "Labels a status or a category in a word or two.",
    render: (
      <div className="tags">
        <span className="tag tg-pos">Enabled</span>
        <span className="tag tg-war">Pending</span>
        <span className="tag tg-neg">Suspended</span>
        <span className="tag tg-gray">Closed</span>
        <span className="tag tg-cur">Live</span>
      </div>
    ),
  },
  {
    group: "feedback",
    name: "Tooltip",
    file: "LakeTooltip.tsx",
    description: "Shows a short hint on hover or focus.",
    render: (
      <div>
        <div className="tip">Includes card payments that aren’t booked yet.</div>
        <div className="anchor">
          Available balance <Icon name="info" />
        </div>
      </div>
    ),
  },
  {
    group: "feedback",
    name: "Toast",
    file: "ToastStack.tsx",
    src: "shared-business/src/components/ToastStack.tsx",
    description: "Confirms an action or reports an error, then goes away.",
    render: (
      <div className="toast">
        <div className="row">
          <Icon name="err" />
          <div>
            <b>Couldn’t suspend the card</b>
            <p>Try again in a few minutes.</p>
          </div>
        </div>
        <Icon name="x" className="x" />
      </div>
    ),
  },
  {
    group: "feedback",
    name: "Loading view",
    file: "LoadingView.tsx",
    description: "Holds the place while content loads.",
    render: (
      <div className="ld">
        <span className="spin" />
      </div>
    ),
  },
  {
    group: "feedback",
    name: "Empty view",
    file: "EmptyView.tsx",
    description: "Says there is nothing here, and what to do next.",
    render: (
      <div className="ev">
        <span className="bi">
          <Icon name="search" />
        </span>
        <b>No results</b>
        <p>Try another search.</p>
      </div>
    ),
  },
  {
    group: "containers",
    name: "Tile",
    file: "Tile.tsx",
    description: "Groups related content on a white surface.",
    render: (
      <div className="tile">
        <b>Balance</b>
        <div className="big">€12,480.00</div>
        <div className="sep" />
        <div className="t12">Available · Booked €12,920.00</div>
      </div>
    ),
  },
  {
    group: "containers",
    name: "Modal",
    file: "LakeModal.tsx",
    src: "shared-business/src/components/LakeModal.tsx",
    dim: true,
    description: "Focuses on one task or decision above the page.",
    render: (
      <div className="mod">
        <b>Close this account?</b>
        <p>The balance must be zero before closing.</p>
        <div className="row">
          <span className="lb s xs">Cancel</span>
          <span className="lb ng xs">Close</span>
        </div>
      </div>
    ),
  },
  {
    group: "navigation",
    name: "Tabs",
    file: "TabView.tsx",
    description: "Switches between views of the same object.",
    render: (
      <div className="tabs">
        <div className="tabr">
          <span className="tab on">Accounts</span>
          <span className="tab">Cards</span>
          <span className="tab">
            Members <span className="cnt">12</span>
          </span>
        </div>
        <div className="ln">
          <i style={{ width: "80%" }} />
          <i style={{ width: "64%" }} />
          <i style={{ width: "72%" }} />
        </div>
      </div>
    ),
  },
  {
    group: "navigation",
    name: "Breadcrumbs",
    file: "Breadcrumbs.tsx",
    description: "Shows where you are and leads back up.",
    render: (
      <div className="bc">
        Accounts
        <Icon name="right" />
        <span>Acme SAS</span>
        <Icon name="right" />
        <span className="cur">Main</span>
      </div>
    ),
  },
  {
    group: "data",
    name: "List",
    file: "VirtualizedList.tsx",
    description: "Shows many records in rows and columns, and scrolls through thousands.",
    render: (
      <div className="tbl">
        <div className="tr th">
          <span>Account</span>
          <span>Status</span>
          <span className="r">Balance</span>
        </div>
        {[
          ["Main account", "pos", "Opened", "€12,480.00", ""],
          ["Payroll", "pos", "Opened", "€3,200.00", " hv"],
          ["Savings", "gray", "Closed", "€0.00", ""],
        ].map(([account, tone, status, balance, hover]) => (
          <div className={`tr${hover}`} key={account}>
            <span>{account}</span>
            <span>
              <span className={`tag sm tg-${tone}`}>{status}</span>
            </span>
            <span className="r">{balance}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    group: "data",
    name: "Read-only field list",
    file: "ReadOnlyFieldList.tsx",
    description: "Shows the details of an object as label and value pairs.",
    render: (
      <div className="ro">
        {[
          ["IBAN", "FR76 1234 5678 9012"],
          ["BIC", "SWNBFR22"],
        ].map(([label, value]) => (
          <div className="rof" key={label}>
            <div>
              <span className="t12">{label}</span>
              <span className="mono">{value}</span>
            </div>
            <Icon name="copy" />
          </div>
        ))}
      </div>
    ),
  },
  {
    group: "data",
    name: "Avatar",
    file: "Avatar.tsx",
    description: "Stands for a person with their initials.",
    render: (
      <div className="col">
        <div className="avrow">
          <span className="av l av-lv">CM</span>
          <span className="who">
            <b>Camille Martin</b>
            <span className="t12">Legal representative</span>
          </span>
        </div>
        <div className="avrow">
          <span className="av av-sh">JD</span>
          <span className="av av-pk">LB</span>
          <span className="av av-lv">AR</span>
        </div>
      </div>
    ),
  },
];
