import { z } from "zod";

const contactNumberSchema = (label: string) => z.string({ required_error: `Indiquez le numéro ${label}.` }).trim().min(1, `Indiquez le numéro ${label}.`).max(30, "30 caractères maximum.").refine((value) => value === "" || (value.length >= 6 && /^[+\d() .-]+$/.test(value) && (value.match(/\d/g)?.length ?? 0) >= 6), `Indiquez un numéro ${label} valide.`);

export const registrationSchema = z.object({
  submission_token: z.string().uuid(),
  applicant_type: z.enum(["parent", "youth"]),
  participant_first_name: z.string().trim().min(2, "Indiquez le prénom du participant.").max(80, "80 caractères maximum."),
  participant_age: z.preprocess((value) => value === "" || value === null ? undefined : value,
    z.coerce.number().int("Indiquez un âge entier.").min(1, "Indiquez un âge valide.").max(99, "Indiquez un âge valide.").optional()),
  guardian_name: z.string().trim().min(2, "Indiquez le nom du parent ou responsable.").max(100, "100 caractères maximum."),
  guardian_email: z.string().trim().email("Indiquez une adresse e-mail valide.").max(254).transform((value) => value.toLowerCase()),
  guardian_phone: contactNumberSchema("de téléphone"),
  guardian_whatsapp: contactNumberSchema("WhatsApp"),
  // Older published forms may still submit interests; new forms omit them.
  interests: z.array(z.enum(["sites", "writing", "intelligences", "creativity"])).max(4).transform((values) => [...new Set(values)]).default([]),
  privacy_acknowledged: z.boolean().refine((value) => value, "Veuillez accepter l'utilisation de ces informations pour votre demande."),
  guardian_consent: z.boolean().nullable(),
  website: z.string().max(0, "Demande non valide."),
}).strict().superRefine((data, context) => {
  if (data.applicant_type === "parent" && data.guardian_consent !== true) {
    context.addIssue({ code: z.ZodIssueCode.custom, path: ["guardian_consent"], message: "L'accord du parent ou responsable est nécessaire." });
  }
  if (data.applicant_type === "youth" && data.guardian_consent !== null) {
    context.addIssue({ code: z.ZodIssueCode.custom, path: ["guardian_consent"], message: "L'accord du responsable sera confirmé avec lui." });
  }
});

export type RegistrationInput = z.input<typeof registrationSchema>;