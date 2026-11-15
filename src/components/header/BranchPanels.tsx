import { HeaderBranch, ORDER_OPTIONS } from "@/components/header/useHeaderMenu";

interface BranchHoursListProps {
  branches: HeaderBranch[];
  // Extra classes for the address line (the wide desktop panel leaves room on the right)
  addressClassName?: string;
}

// Contents of the "Branches & Opening Hours" dropdown
export function BranchHoursList({ branches, addressClassName = "" }: BranchHoursListProps) {
  return (
    <div className="p-4">
      <h3 className="sv-heading mb-3 text-lg">Branches & Opening Hours</h3>
      <div className="space-y-3">
        {branches.map((branch) => (
          <div key={branch.id} className="rounded-2xl border border-gold/30 bg-cream/70 p-3">
            <p className="text-sm font-semibold text-maroon">{branch.name}</p>
            <p className={`${addressClassName} text-sm text-ink-muted`.trim()}>{branch.address}</p>
            <p className="text-sm text-ink-muted">Hours: {branch.hours}</p>
            <p className="text-sm text-ink-muted">Phone: {branch.phone}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

interface OrderBranchListProps {
  branches: HeaderBranch[];
  selectedId: string | null;
  onToggle: (id: string) => void;
}

// Branch picker inside the "Order Online" panel; clicking the selected branch again clears it
export function OrderBranchList({ branches, selectedId, onToggle }: OrderBranchListProps) {
  return (
    <div className="space-y-2">
      {branches.map((branch) => (
        <button
          key={branch.id}
          type="button"
          onClick={() => onToggle(branch.id)}
          className={`w-full rounded-2xl border px-3 py-3 text-left transition ${
            selectedId === branch.id
              ? "border-saffron bg-cream"
              : "border-gold/30 bg-parchment/70 hover:border-gold hover:bg-cream"
          }`}
        >
          <p className="text-sm font-semibold text-maroon">{branch.name}</p>
          <p className="text-sm text-ink-muted">{branch.address}</p>
        </button>
      ))}
    </div>
  );
}

interface OrderOptionLinksProps {
  branch: HeaderBranch;
  onSelect: () => void;
}

// Delivery-service links for one branch; services without a link are left out
export function OrderOptionLinks({ branch, onSelect }: OrderOptionLinksProps) {
  return (
    <div className="grid gap-2">
      {ORDER_OPTIONS.filter((option) => branch.orderLinks[option]).map((option) => (
        <a
          key={option}
          href={branch.orderLinks[option]}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onSelect}
          className="block w-full rounded-2xl border border-gold/40 bg-ivory px-3 py-2.5 text-center text-sm text-ink hover:bg-cream"
        >
          {option}
        </a>
      ))}
    </div>
  );
}
