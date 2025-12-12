import * as sdk from "node-appwrite";

//not to use global.d.ts
declare const process: {
  env: {
    NEXT_PUBLIC_ENDPOINT: string;
    NEXT_PUBLIC_PROJECT_ID: string;
    NEXT_PUBLIC_API_KEY: string;
    NEXT_PUBLIC_DATABASE_ID: string;
    NEXT_PUBLIC_PATIENT_COLLECTION_ID: string;
    NEXT_PUBLIC_DOCTOR_COLLECTION_ID: string;
    NEXT_PUBLIC_APPOINTMENT_COLLECTION_ID: string;
    NEXT_PUBLIC_BUCKET_ID: string;
  };
};

//appwrite config
export const {
  NEXT_PUBLIC_ENDPOINT: ENDPOINT,
  NEXT_PUBLIC_PROJECT_ID,
  NEXT_PUBLIC_API_KEY,
  NEXT_PUBLIC_DATABASE_ID,
  NEXT_PUBLIC_PATIENT_COLLECTION_ID,
  NEXT_PUBLIC_DOCTOR_COLLECTION_ID,
  NEXT_PUBLIC_APPOINTMENT_COLLECTION_ID,
  NEXT_PUBLIC_BUCKET_ID: BUCKET_ID,
} = process.env;

// Allow running frontend-only without Appwrite by soft-disabling when envs are missing
export const IS_APPWRITE_ENABLED =
  Boolean(ENDPOINT) &&
  Boolean(NEXT_PUBLIC_PROJECT_ID) &&
  Boolean(NEXT_PUBLIC_API_KEY) &&
  Boolean(NEXT_PUBLIC_DATABASE_ID) &&
  Boolean(NEXT_PUBLIC_PATIENT_COLLECTION_ID) &&
  Boolean(NEXT_PUBLIC_DOCTOR_COLLECTION_ID) &&
  Boolean(NEXT_PUBLIC_APPOINTMENT_COLLECTION_ID) &&
  Boolean(BUCKET_ID);

let client: sdk.Client | null = null;

if (IS_APPWRITE_ENABLED) {
  client = new sdk.Client()
    .setEndpoint(ENDPOINT!)
    .setProject(NEXT_PUBLIC_PROJECT_ID!)
    .setKey(NEXT_PUBLIC_API_KEY!);
}

// Export Appwrite services or minimal stubs so the app can render without crashing
export const databases = client ? new sdk.Databases(client) : null;
export const users = client ? new sdk.Users(client) : null;
export const messaging = client ? new sdk.Messaging(client) : null;
export const storage = client ? new sdk.Storage(client) : null;
