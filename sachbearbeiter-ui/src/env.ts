import { defineEnvVars } from '@sveltejs/kit/env';

// Laufzeit-Variablen; fehlende Werte sind erlaubt (undefined), Defaults stehen an den Verwendungsstellen.
export const variables = defineEnvVars({
	GOZ_YAML_PATH: { schema: (input) => input },
	SCHADENSFALLAGENT_URL: { schema: (input) => input },
	TARIFE_YAML_PATH: { schema: (input) => input },
	WISSEN_URL: { schema: (input) => input },
	KERNSYSTEM_URL: { schema: (input) => input },
	KERNSYSTEM_API_KEY: { schema: (input) => input },
	RECHENKERN_URL: { schema: (input) => input }
});
