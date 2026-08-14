import "dotenv/config";
import {
  uploadLog as uploadLogCloudWatch,
  captureException as captureExceptionCloudWatch,
} from "./CloudWatchLog.js";
import {
  uploadLog as uploadLogSentry,
  captureException as captureExceptionSentry,
} from "./SentryLog.js";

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

export async function captureException(error, logStreamName, customerId) {
  switch (LOG_PROVIDER) {
    case "sentry":
      return captureExceptionSentry(error, logStreamName, customerId);
    case "cloudwatch":
      return captureExceptionCloudWatch(error, logStreamName, customerId);
    default:
      return;
  }
}
