/**
 * SDK Environment Helper for Vocareum/containerized environments
 */
export function buildSdkEnv(): Record<string, string> {
  const env: Record<string, string> = {};
  const essentialVars = [
    'PATH', 'HOME', 'USER', 'SHELL', 'TERM', 'NODE_ENV',
    'ANTHROPIC_API_KEY', 'ANTHROPIC_MODEL', 'ANTHROPIC_BASE_URL',
    'AWS_ACCESS_KEY_ID', 'AWS_SECRET_ACCESS_KEY', 'AWS_REGION',
    'GITHUB_TOKEN', 'GITHUB_PERSONAL_ACCESS_TOKEN',
  ];
  for (const key of essentialVars) {
    if (process.env[key]) env[key] = process.env[key]!;
  }
  return env;
}
