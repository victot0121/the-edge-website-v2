import { API_ENDPOINTS, apiRequest } from "./client";
import type { ApiRecord } from "./studentAuth";

function readRecord(value: unknown): ApiRecord | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as ApiRecord)
    : null;
}

function unwrapTutor(value: unknown): ApiRecord {
  const record = readRecord(value);
  const data = readRecord(record?.data);
  const tutor =
    readRecord(record?.tutor) ??
    readRecord(data?.tutor) ??
    data ??
    record;

  if (!tutor) {
    throw new Error("The tutors service returned an unexpected response.");
  }

  return tutor;
}

export async function getTutors(): Promise<ApiRecord[]> {
  const response = await apiRequest<unknown>(API_ENDPOINTS.tutors);
  const record = readRecord(response);
  const data = record?.data;
  const dataRecord = readRecord(data);
  let tutors: unknown[] | null = null;
  if (Array.isArray(response)) {
    tutors = response;
  } else if (Array.isArray(data)) {
    tutors = data;
  } else if (Array.isArray(record?.tutors)) {
    tutors = record.tutors;
  } else if (Array.isArray(dataRecord?.tutors)) {
    tutors = dataRecord.tutors;
  }

  if (!tutors || !tutors.every((tutor) => readRecord(tutor))) {
    throw new Error("The tutors service did not return a valid tutor list.");
  }

  return tutors as ApiRecord[];
}

export function getTutor(id: string): Promise<ApiRecord> {
  if (!id.trim()) {
    throw new Error("A tutor ID is required.");
  }

  return apiRequest<unknown>(
    `${API_ENDPOINTS.tutors}/${encodeURIComponent(id.trim())}`,
  ).then(unwrapTutor);
}
