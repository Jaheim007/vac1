import { useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, Loader2, ShieldCheck, UserRound, UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { supabase } from "@/integrations/supabase/client";
import { gallery } from "@/data/content";
import { interestOptions, registrationSchema, type RegistrationInput } from "../../../supabase/functions/register-interest/schema";

const RegistrationSection = () => {
  const token = useRef(crypto.randomUUID());
  const [reference, setReference] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState("");
  const confirmation = useRef<HTMLDivElement>(null);
  const { register, control, handleSubmit, watch, setValue, reset, formState: { errors, isSubmitting } } = useForm<RegistrationInput>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      submission_token: token.current, applicant_type: "parent", participant_first_name: "", participant_age: "",
      guardian_name: "", guardian_email: "", guardian_phone: "", interests: [], privacy_acknowledged: false,
      guardian_consent: false, website: "",
    },
  });
  const applicantType = watch("applicant_type");
  const parent = applicantType === "parent";
  const errorFor = (field: keyof RegistrationInput) => {
    const message = errors[field]?.message;
    return message ? <p id={`registration-${field}-error`} className="mt-2 text-sm text-destructive">{String(message)}</p> : null;
  };
  const inputA11y = (field: keyof RegistrationInput) => ({
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? `registration-${field}-error` : undefined,
  });

  const submit = handleSubmit(async (values) => {
    setSubmitError("");
    try {
      const { data, error } = await supabase.functions.invoke("register-interest", { body: values });
      if (error) {
        let message = "Votre demande n'a pas pu être enregistrée. Vérifiez votre connexion et réessayez.";
        if ("context" in error && error.context instanceof Response) {
          const response = await error.context.json().catch(() => null);
          if (typeof response?.error === "string") message = response.error;
        }
        setSubmitError(message);
        return;
      }
      if (data?.success !== true || typeof data.reference !== "string") {
        setSubmitError("Votre demande n'a pas pu être enregistrée. Réessayez.");
        return;
      }
      setReference(data.reference);
      requestAnimationFrame(() => confirmation.current?.focus());
    } catch {
      setSubmitError("Vérifiez votre connexion et réessayez. Vos informations sont conservées dans ce formulaire.");
    }
  });

  return (
    <section id="inscription" aria-labelledby="registration-heading" className="scroll-mt-20 border-t border-border bg-secondary py-16 md:py-24">
      <div className="container grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div data-reveal>
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">Inscriptions · Vacances Intelligentes</p>
          <h2 id="registration-heading" className="mt-4 font-display text-4xl leading-tight md:text-5xl">À leur tour de<br className="hidden sm:block" /> révéler leurs talents.</h2>
          <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">Des mots, des idées, des découvertes. Inscrivez votre intérêt pour la prochaine édition des Vacances Intelligentes avec Hacktualiz.</p>
          <figure className="mt-8 overflow-hidden rounded-lg">
            <img src={gallery[1].src} alt={gallery[1].alt} loading="lazy" width={960} height={640} className="aspect-[3/2] w-full object-cover" />
            <figcaption className="mt-3 text-sm text-muted-foreground">Une génération qui crée, apprend et ose.</figcaption>
          </figure>
        </div>

        <div data-reveal className="min-w-0">
          {reference ? (
            <div ref={confirmation} tabIndex={-1} role="status" className="py-12 focus:outline-none">
              <CheckCircle2 className="h-12 w-12 text-primary" />
              <h3 className="mt-5 font-display text-3xl">Demande enregistrée.</h3>
              <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">Merci ! Hacktualiz a reçu votre demande d'inscription. {parent ? "La participation reste à confirmer avec l'équipe." : "La participation reste à confirmer avec votre parent ou responsable et l'équipe."}</p>
              <p className="mt-4 text-sm text-muted-foreground">Référence : <span className="font-mono text-foreground">{reference.slice(0, 8).toUpperCase()}</span></p>
              <Button variant="outline" className="mt-6" onClick={() => {
                token.current = crypto.randomUUID();
                reset({ submission_token: token.current, applicant_type: "parent", participant_first_name: "", participant_age: "", guardian_name: "", guardian_email: "", guardian_phone: "", interests: [], privacy_acknowledged: false, guardian_consent: false, website: "" });
                setReference(null);
              }}>Une autre demande <ArrowRight /></Button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <fieldset disabled={isSubmitting} className="min-w-0 space-y-7">
                <legend className="mb-5 text-lg font-semibold">Demande d'inscription</legend>
                <Controller control={control} name="applicant_type" render={({ field }) => (
                  <RadioGroup aria-label="Vous êtes" value={field.value} onValueChange={(value) => {
                    if (value !== "parent" && value !== "youth") return;
                    field.onChange(value);
                    setValue("guardian_consent", value === "parent" ? false : null, { shouldValidate: false });
                    setValue("privacy_acknowledged", false, { shouldValidate: false });
                  }} className="grid grid-cols-2 gap-3">
                    {[{ value: "parent", label: "Parent / responsable", Icon: UsersRound }, { value: "youth", label: "Enfant / ado", Icon: UserRound }].map(({ value, label, Icon }) => (
                      <Label key={value} htmlFor={`applicant-${value}`} className={`flex min-h-16 cursor-pointer items-center gap-3 rounded-md border p-3 leading-snug transition-colors sm:p-4 ${field.value === value ? "border-primary bg-background text-primary" : "border-border text-muted-foreground"}`}>
                        <RadioGroupItem id={`applicant-${value}`} value={value} />
                        <Icon aria-hidden="true" className="hidden h-5 w-5 shrink-0 sm:block" />
                        <span>{label}</span>
                      </Label>
                    ))}
                  </RadioGroup>
                )} />

                <div>
                  <h3 className="mb-4 text-sm font-semibold text-primary">{parent ? "Le participant" : "À propos de toi"}</h3>
                  <div className="grid gap-4 sm:grid-cols-[1fr_8rem]">
                    <div>
                      <Label htmlFor="participant-first-name">{parent ? "Prénom du participant" : "Ton prénom"} *</Label>
                      <Input id="participant-first-name" autoComplete="given-name" maxLength={80} className="mt-2" {...register("participant_first_name")} {...inputA11y("participant_first_name")} />
                      {errorFor("participant_first_name")}
                    </div>
                    <div>
                      <Label htmlFor="participant-age">Âge <span className="font-normal text-muted-foreground">(facultatif)</span></Label>
                      <Input id="participant-age" type="number" inputMode="numeric" min={1} max={99} className="mt-2" {...register("participant_age")} {...inputA11y("participant_age")} />
                      {errorFor("participant_age")}
                    </div>
                  </div>
                </div>

                <div className="border-t border-border pt-6">
                  <h3 className="mb-4 text-sm font-semibold text-primary">{parent ? "Vos coordonnées" : "Ton parent ou responsable"}</h3>
                  {!parent && <p className="mb-4 text-sm leading-relaxed text-muted-foreground">Prépare cette demande avec ton parent ou responsable. Ses coordonnées sont nécessaires pour confirmer ta participation.</p>}
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="guardian-name">Nom du parent ou responsable *</Label>
                      <Input id="guardian-name" autoComplete="section-guardian name" maxLength={100} className="mt-2" {...register("guardian_name")} {...inputA11y("guardian_name")} />
                      {errorFor("guardian_name")}
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <Label htmlFor="guardian-email">E-mail du responsable *</Label>
                        <Input id="guardian-email" type="email" autoComplete="section-guardian email" maxLength={254} className="mt-2" {...register("guardian_email")} {...inputA11y("guardian_email")} />
                        {errorFor("guardian_email")}
                      </div>
                      <div>
                        <Label htmlFor="guardian-phone">Téléphone <span className="font-normal text-muted-foreground">(facultatif)</span></Label>
                        <Input id="guardian-phone" type="tel" autoComplete="section-guardian tel" maxLength={30} className="mt-2" {...register("guardian_phone")} {...inputA11y("guardian_phone")} />
                        {errorFor("guardian_phone")}
                      </div>
                    </div>
                  </div>
                </div>

                <fieldset>
                  <legend className="mb-4 text-sm font-semibold text-primary">{parent ? "Ses envies" : "Tes envies"} <span className="font-normal text-muted-foreground">(facultatif)</span></legend>
                  <Controller control={control} name="interests" render={({ field }) => (
                    <div className="grid gap-4 sm:grid-cols-2">
                      {interestOptions.map((option) => (
                        <div key={option.value} className="flex items-start gap-3">
                          <Checkbox id={`interest-${option.value}`} checked={field.value.includes(option.value)} onCheckedChange={(checked) => field.onChange(checked ? [...field.value, option.value] : field.value.filter((value) => value !== option.value))} />
                          <Label htmlFor={`interest-${option.value}`} className="cursor-pointer leading-snug">{option.label}</Label>
                        </div>
                      ))}
                    </div>
                  )} />
                  {errorFor("interests")}
                </fieldset>

                <div className="space-y-4 border-t border-border pt-6">
                  <div className="flex items-start gap-3">
                    <ShieldCheck aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" />
                    <p className="text-sm leading-relaxed text-muted-foreground">Ces informations sont réservées à Hacktualiz pour le suivi de cette demande. Elles ne sont pas affichées sur le site.</p>
                  </div>
                  <Controller control={control} name="privacy_acknowledged" render={({ field }) => (
                    <div>
                      <div className="flex items-start gap-3">
                        <Checkbox id="privacy-acknowledged" checked={field.value} onCheckedChange={(checked) => field.onChange(checked === true)} {...inputA11y("privacy_acknowledged")} />
                        <Label htmlFor="privacy-acknowledged" className="cursor-pointer leading-relaxed">J'accepte l'utilisation de ces informations pour le suivi de la demande. *</Label>
                      </div>
                      {errorFor("privacy_acknowledged")}
                    </div>
                  )} />
                  {parent && <Controller control={control} name="guardian_consent" render={({ field }) => (
                    <div>
                      <div className="flex items-start gap-3">
                        <Checkbox id="guardian-consent" checked={field.value === true} onCheckedChange={(checked) => field.onChange(checked === true)} {...inputA11y("guardian_consent")} />
                        <Label htmlFor="guardian-consent" className="cursor-pointer leading-relaxed">Je suis le parent ou responsable et j'autorise cette demande d'inscription. *</Label>
                      </div>
                      {errorFor("guardian_consent")}
                    </div>
                  )} />}
                </div>
                <div className="hidden" aria-hidden="true">
                  <Input tabIndex={-1} autoComplete="off" aria-label="Website" {...register("website")} />
                </div>
                {submitError && <p role="alert" className="text-sm leading-relaxed text-destructive">{submitError}</p>}
                <Button type="submit" size="lg" className="w-full whitespace-normal bg-accent text-accent-foreground hover:bg-accent/90">
                  {isSubmitting ? <><Loader2 className="motion-safe:animate-spin" /> Envoi en cours…</> : <>Envoyer ma demande <ArrowRight /></>}
                </Button>
                <p className="text-xs leading-relaxed text-muted-foreground">* Champs obligatoires. Cette demande ne confirme pas une place ; les modalités de participation restent à convenir avec Hacktualiz.</p>
              </fieldset>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default RegistrationSection;