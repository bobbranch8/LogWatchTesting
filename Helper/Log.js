import "dotenv/config";
import {
  CloudWatchLogsClient,
  CreateLogGroupCommand,
  CreateLogStreamCommand,
  PutLogEventsCommand,
  ResourceAlreadyExistsException,
} from "@aws-sdk/client-cloudwatch-logs";

const REGION = process.env.AWS_REGION || "ap-southeast-2";
const LOG_GROUP_NAME = "OKR_GroupD_CloudWatch_Testing";

const client = new CloudWatchLogsClient({
  region: REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

export function getDateSuffixUTC8() {
  const utc8Ms = Date.now() + 8 * 60 * 60 * 1000;
  return new Date(utc8Ms).toISOString().slice(0, 10).replace(/-/g, "");
}

async function ensureLogGroupExists() {
  try {
    await client.send(new CreateLogGroupCommand({ logGroupName: LOG_GROUP_NAME }));
  } catch (err) {
    if (!(err instanceof ResourceAlreadyExistsException)) throw err;
  }
}

async function ensureLogStreamExists(logStreamName) {
  try {
    await client.send(
      new CreateLogStreamCommand({
        logGroupName: LOG_GROUP_NAME,
        logStreamName,
      })
    );
  } catch (err) {
    if (!(err instanceof ResourceAlreadyExistsException)) throw err;
  }
}

export async function uploadLog(message, logStreamName, customerId) {
  await ensureLogGroupExists();
  await ensureLogStreamExists(logStreamName);

  const body = JSON.stringify({ customerId, message });

  await client.send(
    new PutLogEventsCommand({
      logGroupName: LOG_GROUP_NAME,
      logStreamName,
      logEvents: [
        {
          message: body,
          timestamp: Date.now(),
        },
      ],
    })
  );

  console.log(`Log uploaded to CloudWatch [${logStreamName}]:`, body);
}
