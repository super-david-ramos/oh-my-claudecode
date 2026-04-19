/**
 * Retrospective Agent
 *
 * Reads session transcripts and returns evidence-backed proposals for
 * improving OMC — new or modified agents, new or modified skills, and
 * new tools. Read-only: never modifies files.
 */

import type { AgentConfig, AgentPromptMetadata } from './types.js';
import { loadAgentPrompt } from './utils.js';

export const RETROSPECTIVE_PROMPT_METADATA: AgentPromptMetadata = {
  category: 'reviewer',
  cost: 'EXPENSIVE',
  promptAlias: 'retrospective',
  triggers: [
    {
      domain: 'Session retrospective',
      trigger: 'Summarizing what happened, what worked, what didn\u2019t, and what to change',
    },
    {
      domain: 'System evolution',
      trigger: 'Proposing changes to OMC or to user prompting habits, based on observed patterns',
    },
  ],
  useWhen: [
    'Reviewing a completed session for what went well, what didn\u2019t, and improvement opportunities',
    'Identifying missing agents or routing gaps from repeated manual work patterns',
    'Finding skill-trigger keyword mismatches',
    'Spotting shell command sequences that should become MCP tools',
    'Coaching the user on better prompting when ambiguity derailed a session',
    'Aggregating cross-session patterns via session_search',
  ],
  avoidWhen: [
    'Implementing the proposed changes (delegate to executor/writer)',
    'Live debugging during an active session (use debugger)',
    'Evaluating code quality outside transcript evidence (use code-reviewer)',
  ],
};

export const retrospectiveAgent: AgentConfig = {
  name: 'retrospective',
  description:
    'Reads a session transcript and returns (1) a summary of what happened, (2) what went well, (3) what didn\u2019t work, and (4) evidence-backed proposals — each with an explicit "why" — for improving the OMC framework or the user\u2019s prompting habits, without overfitting to one session (Opus, read-only).',
  prompt: loadAgentPrompt('retrospective'),
  model: 'opus',
  defaultModel: 'opus',
  metadata: RETROSPECTIVE_PROMPT_METADATA,
};
