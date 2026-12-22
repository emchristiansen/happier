// Keep user-installed tools out of fixtures that exercise executable discovery.
// NixOS provides its system commands through a profile instead of /usr/bin.
export const systemPath = '/usr/bin:/bin:/run/current-system/sw/bin';
