import { writeFile } from "node:fs/promises";
import { getTrue100TrackableGroups } from "../../FFIX-Guide/src/domain/companion.ts";
import { createDefaultLibrary } from "../../FFIX-Guide/src/domain/progress.ts";

const routes = ["standard", "advanced-perfect", "excalibur-ii"];
const baseProfile = createDefaultLibrary().profiles[0];

function toCompletionSet(route) {
  const groups = getTrue100TrackableGroups({ ...baseProfile, route });
  const keys = [];
  const complexGroups = [];
  for (const obj of groups.objectives) {
    if (obj.anyOf || obj.threshold) {
      complexGroups.push({
        id: obj.id,
        ...(obj.anyOf ? { anyOf: [...obj.anyOf] } : {}),
        ...(obj.threshold
          ? { threshold: { keys: [...obj.threshold.keys], minimum: obj.threshold.minimum } }
          : {}),
      });
    } else {
      keys.push(obj.id);
    }
  }
  keys.push(
    ...groups.blueMagic,
    ...groups.synthesis,
    ...groups.supportMastery,
    ...groups.actionMastery,
  );
  return { keys, groups: complexGroups };
}

const byRouteRaw = Object.fromEntries(routes.map((route) => [route, toCompletionSet(route)]));
const commonKeySet = new Set(
  byRouteRaw.standard.keys.filter((key) =>
    routes.every((route) => byRouteRaw[route].keys.includes(key)),
  ),
);
const groupSignature = (group) => JSON.stringify(group);
const commonGroupSigs = new Set(
  byRouteRaw.standard.groups
    .map(groupSignature)
    .filter((sig) =>
      routes.every((route) => byRouteRaw[route].groups.some((candidate) => groupSignature(candidate) === sig)),
    ),
);

const common = {
  keys: byRouteRaw.standard.keys.filter((key) => commonKeySet.has(key)),
  groups: byRouteRaw.standard.groups.filter((group) => commonGroupSigs.has(groupSignature(group))),
};

const byRoute = Object.fromEntries(
  routes.map((route) => [
    route,
    {
      keys: byRouteRaw[route].keys.filter((key) => !commonKeySet.has(key)),
      groups: byRouteRaw[route].groups.filter((group) => !commonGroupSigs.has(groupSignature(group))),
    },
  ]),
);

const source = `// Generated from FFIX-Guide/src/domain/companion.ts via scripts/generate-ff9-completion.mjs.
// Do not edit by hand.

export interface Ff9CompletionGroup {
  readonly id: string;
  readonly anyOf?: readonly string[];
  readonly threshold?: { readonly keys: readonly string[]; readonly minimum: number };
}

export interface Ff9CompletionSet {
  readonly keys: readonly string[];
  readonly groups: readonly Ff9CompletionGroup[];
}

export type Ff9Route = 'standard' | 'advanced-perfect' | 'excalibur-ii';

export const FF9_COMPLETION_COMMON: Ff9CompletionSet = ${JSON.stringify(common, null, 2)};

export const FF9_COMPLETION_BY_ROUTE: Readonly<Record<Ff9Route, Ff9CompletionSet>> = ${JSON.stringify(byRoute, null, 2)};
`;

await writeFile(new URL("../src/data/ff9Completion.generated.ts", import.meta.url), source);
const standardTotal =
  common.keys.length + common.groups.length + byRoute.standard.keys.length + byRoute.standard.groups.length;
const ex2Total =
  common.keys.length + common.groups.length + byRoute["excalibur-ii"].keys.length + byRoute["excalibur-ii"].groups.length;
console.log(`Generated ff9Completion.generated.ts (standard=${standardTotal}, excalibur-ii=${ex2Total}).`);
