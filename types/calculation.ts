import type { HeroTabKey } from "@/lib/constants/hero-tab-media";

export type MatrixSectionItem = {
  id: string;
  title: string;
  /** Short copy always in the document for SEO and previews */
  teaser: string;
  /** When locked, full narrative is omitted until billing is wired */
  locked: boolean;
  /** Optional longer copy when unlocked */
  body?: string;
};

export type MatrixSectionGroup = {
  id: string;
  heading: string;
  items: MatrixSectionItem[];
};

export type HealthCardRow = {
  id: string;
  label: string;
  physics: number;
  energy: number;
  emotions: number;
  hint: string;
};

export type CalculationPreviewData = {
  mode: HeroTabKey;
  /** e.g. "Alex · 15 May 1990" or two dates for compatibility */
  headline: string;
  seoDescription: string;
  matrixOverview: string;
  personalSections?: MatrixSectionItem[];
  compatibilityGroups?: MatrixSectionGroup[];
  childSections?: MatrixSectionItem[];
  healthCard?: {
    title: string;
    subtitle: string;
    rows: HealthCardRow[];
    diagramCaption: string;
  };
  /** Computed Destiny Matrix (1–22 arcana band). Omitted only if date parsing fails. */
  matrixEngine?: {
    /** ISO birth date used for calculation */
    sourceDate: string;
    /** Main octagram vertices / inner points (engine keys → arcana) */
    points: Record<string, number>;
    purposes: {
      sky: number;
      earth: number;
      soulSearching: number;
      femaleLine: number;
      maleLine: number;
      socialization: number;
      general: number;
      planetary: number;
    };
    maleGenerationTriple: [number, number, number];
    femaleGenerationTriple: [number, number, number];
    spiritualKnowledge: number;
  };
  cta: {
    primaryLabel: string;
    secondaryLabel?: string;
    hrefPrimary: string;
    hrefSecondary?: string;
  };
};

export type CalculationPreviewSuccess = {
  ok: true;
  data: CalculationPreviewData & {
    authenticated: boolean;
    userId: string | null;
  };
};

export type CalculationPreviewError = {
  ok: false;
  error: string;
};

export type CalculationPreviewResponse = CalculationPreviewSuccess | CalculationPreviewError;
