import type { ConfigContext, ExpoConfig } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => {
  const validBaseConfig = validateConfig(config);

  // environment variables and secrets will be loaded here

  return {
    ...validBaseConfig,
    extra: {
      githubClientId: process.env.GITHUB_CLIENT_ID,
      githubClientSecret: process.env.GITHUB_CLIENT_SECRET,
    },
  };
};

const validateConfig = (config: Partial<ExpoConfig>) => {
  if (!config.name || !config.slug) {
    throw new Error('Missing required fields in app.json or app.config.ts');
  }

  return config as ExpoConfig;
};
