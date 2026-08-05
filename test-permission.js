import "dotenv/config";
import {
  CloudWatchLogsClient,
  CreateLogStreamCommand,
  ResourceAlreadyExistsException,
} from "@aws-sdk/client-cloudwatch-logs";

const REGION = process.env.AWS_REGION || "ap-southeast-2";
const LOG_GROUP_NAME = "OKR_GroupD_CloudWatch_Testing";
const TEST_STREAM_NAME = `permission-test-${Date.now()}`;

const client = new CloudWatchLogsClient({
  region: REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

try {
  await client.send(
    new CreateLogStreamCommand({
      logGroupName: LOG_GROUP_NAME,
      logStreamName: TEST_STREAM_NAME,
    })
  );
  console.log("✅ 有 logs:CreateLogStream 權限（已建立測試用 stream：" + TEST_STREAM_NAME + "）");
} catch (err) {
  if (err instanceof ResourceAlreadyExistsException) {
    console.log("✅ 有 logs:CreateLogStream 權限（stream 已存在，代表呼叫本身被允許）");
  } else if (err.name === "AccessDeniedException") {
    console.log("❌ 沒有 logs:CreateLogStream 權限");
    console.log(err.message);
  } else {
    console.log("⚠️ 呼叫失敗，但不是權限問題：");
    console.log(err);
  }
}
