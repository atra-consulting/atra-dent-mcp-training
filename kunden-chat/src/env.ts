import { defineEnvVars } from '@sveltejs/kit/env';

// Laufzeit-Variablen; fehlende Werte sind erlaubt (undefined), Defaults stehen an den Verwendungsstellen.
export const variables = defineEnvVars({
	WISSEN_URL: { schema: (input) => input },
	KERNSYSTEM_URL: { schema: (input) => input },
	KERNSYSTEM_API_KEY: { schema: (input) => input },
	TARIFE_YAML_PATH: { schema: (input) => input },
	AGENTEN_TRACELOG: { schema: (input) => input },
	AGENT_CLIENT: { schema: (input) => input },
	AGENT_URL: { schema: (input) => input }
});
