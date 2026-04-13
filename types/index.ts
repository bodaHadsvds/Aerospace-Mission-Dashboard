export type Launch = {
  id: string;
  name: string;
  date_utc: string;
  success: boolean | null;
  details: string | null;
   upcoming: boolean;
  links: {
    patch: {
      small: string | null;
      large: string | null;
    };
  };
};

export type MissionFilter = "all" | "upcoming" | "past" | "success";