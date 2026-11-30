import { parseBooleanEnv } from '@happier-dev/protocol';

/**
 * Per-session prompt switches, read from the session process environment.
 * Set them per session with `happier session create --env <KEY=VALUE>`.
 * Both default to ON, so sessions that do not set them keep today's prompt.
 */
export const SESSION_PROMPT_RESPONSE_OPTIONS_ENV = 'HAPPIER_PROMPT_RESPONSE_OPTIONS__ENABLED';
export const SESSION_PROMPT_ATTACHMENT_NOTES_ENV = 'HAPPIER_PROMPT_ATTACHMENT_NOTES__ENABLED';

export function resolveSessionPromptEnvSwitches(env: NodeJS.ProcessEnv): Readonly<{
  responseOptionsEnabled: boolean;
  attachmentNotesEnabled: boolean;
}> {
  return {
    responseOptionsEnabled: parseBooleanEnv(env[SESSION_PROMPT_RESPONSE_OPTIONS_ENV], true),
    attachmentNotesEnabled: parseBooleanEnv(env[SESSION_PROMPT_ATTACHMENT_NOTES_ENV], true),
  };
}
