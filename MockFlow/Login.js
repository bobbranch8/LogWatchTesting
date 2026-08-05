import { uploadLog, getDateSuffixUTC8 } from "../Helper/Log.js";

const LOG_STREAM_NAME = `Login_${getDateSuffixUTC8()}`;

export async function mockLoginFlow(customerId) {
  await uploadLog("Login flow started", LOG_STREAM_NAME, customerId);
  await uploadLog("Validating user credentials", LOG_STREAM_NAME, customerId);
  await uploadLog("Login successful", LOG_STREAM_NAME, customerId);
}
