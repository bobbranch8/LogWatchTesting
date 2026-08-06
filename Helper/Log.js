import "dotenv/config";
import { uploadLog as uploadLogCloudWatch } from "./CloudWatchLog.js";
import { uploadLog as uploadLogSentry } from "./SentryLog.js";

const LOG_PROVIDER = (process.env.LOG_PROVIDER || "cloudwatch").toLowerCase();

export function getDateSuffixUTC8() {
  const utc8Ms = Date.now() + 8 * 60 * 60 * 1000;
  return new Date(utc8Ms).toISOString().slice(0, 10).replace(/-/g, "");
}

export async function uploadLog(message, logStreamName, customerId) {
  switch (LOG_PROVIDER) {
    case "sentry":
      return uploadLogSentry(message, logStreamName, customerId);
    case "cloudwatch":
    default:
      return uploadLogCloudWatch(message, logStreamName, customerId);
  }
}
