import { describe, expect, test } from "bun:test";
import { registrationSchema } from "../supabase/functions/register-interest/schema";

const valid = {
  submission_token: "69eb2062-1c15-43d2-8a19-8acd880db622",
  applicant_type: "parent",
  participant_first_name: "Alex",
  participant_age: "12",
  guardian_name: "Test responsable",
  guardian_email: "test@example.com",
  guardian_phone: "+225 0102030405",
  guardian_whatsapp: "+225 0708091011",
  privacy_acknowledged: true,
  guardian_consent: true,
  website: "",
};

describe("parent and child programme registration", () => {
  test("stores separate phone and WhatsApp contact numbers", () => {
    const result = registrationSchema.safeParse(valid);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.guardian_phone).toBe("+225 0102030405");
      expect(result.data.guardian_whatsapp).toBe("+225 0708091011");
    }
  });
  test("accepts registration without interests", () => {
    const result = registrationSchema.safeParse(valid);
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.interests).toEqual([]);
  });
  test("rejects an invalid WhatsApp number", () => {
    expect(registrationSchema.safeParse({ ...valid, guardian_whatsapp: "not a number" }).success).toBe(false);
    expect(registrationSchema.safeParse({ ...valid, guardian_whatsapp: "+ (1) -" }).success).toBe(false);
  });
  test("telephone is mandatory for parent and child registrations", () => {
    for (const applicant_type of ["parent", "youth"]) {
      const submission = { ...valid, applicant_type, guardian_consent: applicant_type === "parent" ? true : null };
      for (const guardian_phone of ["", "   ", undefined, null]) {
        expect(registrationSchema.safeParse({ ...submission, guardian_phone }).success).toBe(false);
      }
    }
  });
  test("WhatsApp is mandatory for parent and child registrations", () => {
    for (const applicant_type of ["parent", "youth"]) {
      const submission = { ...valid, applicant_type, guardian_consent: applicant_type === "parent" ? true : null };
      for (const guardian_whatsapp of ["", "   ", undefined, null]) {
        expect(registrationSchema.safeParse({ ...submission, guardian_whatsapp }).success).toBe(false);
      }
    }
  });
  test("accepts a parent registration", () => {
    const result = registrationSchema.safeParse(valid);
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.applicant_type).toBe("parent");
  });
  test("accepts a child's request with a guardian contact", () => {
    const result = registrationSchema.safeParse({ ...valid, applicant_type: "youth", guardian_consent: null });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.applicant_type).toBe("youth");
  });
  test("does not accept child requests without guardian contact", () => {
    expect(registrationSchema.safeParse({ ...valid, applicant_type: "youth", guardian_consent: null, guardian_email: "" }).success).toBe(false);
  });
  test("requires parent consent on parent submissions", () => {
    expect(registrationSchema.safeParse({ ...valid, guardian_consent: false }).success).toBe(false);
  });
  test("does not let a child assert guardian consent", () => {
    expect(registrationSchema.safeParse({ ...valid, applicant_type: "youth" }).success).toBe(false);
  });
  test("requires privacy acknowledgement", () => {
    expect(registrationSchema.safeParse({ ...valid, privacy_acknowledged: false }).success).toBe(false);
  });
  test("rejects a visitor-supplied follow-up status", () => {
    expect(registrationSchema.safeParse({ ...valid, status: "confirmed" }).success).toBe(false);
  });
  test("keeps age optional rather than inventing programme eligibility", () => {
    const result = registrationSchema.safeParse({ ...valid, participant_age: "" });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.participant_age).toBeUndefined();
  });
  test("rejects invalid contact and automated honeypot submissions", () => {
    expect(registrationSchema.safeParse({ ...valid, guardian_phone: "abcdef" }).success).toBe(false);
    expect(registrationSchema.safeParse({ ...valid, website: "spam" }).success).toBe(false);
  });
});