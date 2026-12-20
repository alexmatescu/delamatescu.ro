import { Link } from "@tanstack/react-router";

/**
 * Mențiunea despre folosirea AI, afișată la finalul articolelor.
 * Politica completă: /despre/cum-folosesc-ai.
 * Blog: automat pentru articolele cu `date` >= AI_ASSISTED_SINCE (până la
 * jumătatea lui 2025 Alex a scris fără AI). Lab: toate paginile de articol.
 */
export const AI_ASSISTED_SINCE = "2025-07-01";

export const isAiAssistedDate = (date: string) => date >= AI_ASSISTED_SINCE;

type Props = {
  /** Articolul are ilustrații (generate cu AI). */
  images?: boolean;
  /** Articolul poate conține capturi de ecran reale (Lab). */
  captures?: boolean;
};

export default function AiDisclosure({
  images = false,
  captures = false,
}: Props) {
  return (
    <p className="ai-disclosure mt-14 max-w-2xl border-t border-foreground/10 pt-6 text-sm leading-relaxed text-muted-foreground">
      Text redactat cu asistență AI.
      {images && " Ilustrațiile sunt generate cu AI."}
      {captures &&
        " Capturile de ecran și datele provin din sesiuni și măsurători reale."}{" "}
      <Link
        to="/despre/cum-folosesc-ai"
        className="underline underline-offset-4 hover:text-foreground"
      >
        Cum folosesc AI
      </Link>
    </p>
  );
}
