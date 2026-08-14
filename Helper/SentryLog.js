import "dotenv/config";
import * as Sentry from "@sentry/node";

let initialized = false;

function ensureInitialized() {
  if (initialized) return;
  Sentry.init({ dsn: process.env.SENTRY_DSN, debug: true });
  initialized = true;
}

export async function uploadLog(message, logStreamName, customerId) {
  ensureInitialized();

  const body = JSON.stringify({ customerId, message });

  let eventId;
  Sentry.withScope((scope) => {
    scope.setTag("logStreamName", logStreamName);
    scope.setUser({ id: customerId });
    eventId = Sentry.captureMessage(message);
  });

  await Sentry.flush(2000);

  console.log(`Log uploaded to Sentry [${logStreamName}] (eventId: ${eventId}):`, body);
}

export async function captureException(error, logStreamName, customerId) {
  ensureInitialized();

  let eventId;
  Sentry.withScope((scope) => {
    scope.setTag("logStreamName", logStreamName);
    scope.setUser({ id: customerId });
    eventId = Sentry.captureException(error);
  });

  await Sentry.flush(2000);

  console.log(`Exception captured to Sentry [${logStreamName}] (eventId: ${eventId}):`, error.message);
}
