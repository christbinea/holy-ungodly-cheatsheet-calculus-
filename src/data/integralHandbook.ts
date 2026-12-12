import { PART_1_AND_2_TOPICS } from './part1And2';
import { PART_3_AND_4_TOPICS } from './part3And4';
import {
  HANDBOOK_PARTS,
  TRIAGE_FLOW_STEPS,
  TRIAGE_OPTIONS,
  TRIAGE_WIZARD_STEPS,
} from './triageData';
import type { TopicEntry } from '../types/calculus';

export const ALL_TOPICS: TopicEntry[] = [...PART_1_AND_2_TOPICS, ...PART_3_AND_4_TOPICS];

export { HANDBOOK_PARTS, TRIAGE_FLOW_STEPS, TRIAGE_OPTIONS, TRIAGE_WIZARD_STEPS };
