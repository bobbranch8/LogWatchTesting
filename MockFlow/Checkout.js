import { uploadLog, captureException, getDateSuffixUTC8 } from "../Helper/Log.js";

const LOG_STREAM_NAME = `Checkout_${getDateSuffixUTC8()}`;

export async function mockCheckoutFlow(customerId) {
  try {
    await uploadLog("Checkout flow started", LOG_STREAM_NAME, customerId);
    await uploadLog("Item added to cart", LOG_STREAM_NAME, customerId);
    await uploadLog("Payment processed", LOG_STREAM_NAME, customerId);
    await uploadLog("Order completed", LOG_STREAM_NAME, customerId);
    throw new Error("bob testing");
  } catch (err) {
    await captureException(err, LOG_STREAM_NAME, customerId);
    throw err;
  }
}
