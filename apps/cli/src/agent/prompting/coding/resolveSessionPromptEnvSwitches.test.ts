import { describe, expect, it } from 'vitest';

import { resolveSessionPromptEnvSwitches } from './resolveSessionPromptEnvSwitches';

describe('resolveSessionPromptEnvSwitches', () => {
  it('defaults both switches to on', () => {
    expect(resolveSessionPromptEnvSwitches({})).toEqual({ responseOptionsEnabled: true, attachmentNotesEnabled: true });
  });

  it('turns each switch off independently', () => {
    expect(resolveSessionPromptEnvSwitches({ HAPPIER_PROMPT_RESPONSE_OPTIONS__ENABLED: '0' }))
      .toEqual({ responseOptionsEnabled: false, attachmentNotesEnabled: true });
    expect(resolveSessionPromptEnvSwitches({ HAPPIER_PROMPT_ATTACHMENT_NOTES__ENABLED: 'false' }))
      .toEqual({ responseOptionsEnabled: true, attachmentNotesEnabled: false });
  });

  it('keeps the default for an unrecognised value', () => {
    expect(resolveSessionPromptEnvSwitches({ HAPPIER_PROMPT_RESPONSE_OPTIONS__ENABLED: 'maybe' }).responseOptionsEnabled).toBe(true);
  });
});
