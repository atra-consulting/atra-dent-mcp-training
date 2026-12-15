<script lang="ts">
	import { Badge } from '#lib/components/ui/badge/index.ts';
	import { schadensfallstatus, schadensfallstatusVariant } from '#lib/format.ts';

	let { status }: { status: string } = $props();
</script>

<Badge variant={schadensfallstatusVariant(status)}>{schadensfallstatus(status)}</Badge>
