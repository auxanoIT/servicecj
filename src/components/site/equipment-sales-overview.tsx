import { equipmentSalesOverview } from "@/data/equipment-sales-overview";
import { ServiceOverview } from "./service-overview";

// Compatibility wrapper; all overview layouts are rendered by ServiceOverview.
export function EquipmentSalesOverview() {
  return <ServiceOverview content={equipmentSalesOverview} />;
}
