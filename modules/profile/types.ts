export type Profile={
  id:string;full_name:string|null;avatar_url:string|null;locale:string;timezone:string;
  preferred_currency:string;onboarding_completed:boolean;preferences:Record<string,unknown>;
  created_at:string;updated_at:string;
};
