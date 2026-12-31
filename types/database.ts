export type Json=string|number|boolean|null|{[key:string]:Json|undefined}|Json[];
export type Database={public:{Tables:{
  profiles:{
    Row:{id:string;full_name:string|null;avatar_url:string|null;locale:string;timezone:string;preferred_currency:string;onboarding_completed:boolean;preferences:Json;created_at:string;updated_at:string};
    Insert:{id:string;full_name?:string|null;avatar_url?:string|null;locale?:string;timezone?:string;preferred_currency?:string;onboarding_completed?:boolean;preferences?:Json;created_at?:string;updated_at?:string};
    Update:{full_name?:string|null;avatar_url?:string|null;locale?:string;timezone?:string;preferred_currency?:string;onboarding_completed?:boolean;preferences?:Json;updated_at?:string};
    Relationships:[];
  };
};Views:Record<string,never>;Functions:Record<string,never>;Enums:Record<string,never>;CompositeTypes:Record<string,never>}};
