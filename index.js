import { randomUUID } from "node:crypto";
import { mockLoginFlow } from "./MockFlow/Login.js";
import { mockCheckoutFlow } from "./MockFlow/Checkout.js";

async function main() {
  const customerId = randomUUID();
  console.log("customer_id:", customerId);

  await mockLoginFlow(customerId);
  await mockCheckoutFlow(customerId);
}

main().catch((err) => {
  console.error("Mock flow failed:", err);
  process.exit(1);
});
