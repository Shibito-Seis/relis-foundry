import type { CharacterCreationDraft } from "../rules/character-creation";
import { SYSTEM_ID } from "../config";
type Request = {
  id: string;
  player: string;
  draft: string;
  owner: string;
  tool: string;
};
const requested = "improvisedRequest",
  granted = "improvisedGrants";
const users = () => Array.from(game.users ?? []) as any[];
export function needsImprovised(d: CharacterCreationDraft) {
  return d.resources.grantChoices?.choix === "194";
}
function matches(r: Request, d: CharacterCreationDraft) {
  return (
    r?.tool === "MAT-D3-194" &&
    r.player === game.user?.id &&
    r.draft === d.id &&
    r.owner === d.frame.ownerId &&
    r.id === d.resources.toolRequest &&
    !!r.id
  );
}
export function toolAuthorized(d: CharacterCreationDraft) {
  if (!needsImprovised(d)) return true;
  return [...users(), game.user].some(
    (u) =>
      u?.isGM &&
      u.getFlag?.(SYSTEM_ID, granted)?.some((r: Request) => matches(r, d)),
  );
}
export function pendingTools() {
  if (!game.user?.isGM) return [];
  return users().flatMap((u) => {
    const r = u.getFlag?.(SYSTEM_ID, requested);
    if (
      !r?.id ||
      r.player !== u.id ||
      r.tool !== "MAT-D3-194" ||
      users().some(
        (g) =>
          g.isGM &&
          g
            .getFlag?.(SYSTEM_ID, granted)
            ?.some((v: Request) => v.id === r.id && v.player === r.player),
      )
    )
      return [];
    return [{ id: r.id, player: u.id, name: u.name, draft: r.draft }];
  });
}
async function authorize(r: Request) {
  if (!game.user?.isGM) throw Error("Seul le MJ peut valider cet outil.");
  const prior: Request[] = game.user.getFlag(SYSTEM_ID, granted) ?? [];
  await game.user.setFlag(SYSTEM_ID, granted, [
    ...prior.filter((v) => v.player !== r.player || v.draft !== r.draft),
    {
      id: r.id,
      player: r.player,
      draft: r.draft,
      owner: r.owner,
      tool: "MAT-D3-194",
    },
  ]);
}
export async function approveTool(player: string, id: string) {
  const r = users()
    .find((u) => u.id === player)
    ?.getFlag?.(SYSTEM_ID, requested);
  if (!r || !pendingTools().some((v) => v.player === player && v.id === id))
    throw Error("Demande périmée.");
  await authorize(r);
}
export async function requestTool(d: CharacterCreationDraft) {
  if (!needsImprovised(d))
    throw Error("Choisissez le levier de bris dans le socle commun.");
  const r = {
    id: crypto.randomUUID(),
    player: game.user.id,
    draft: d.id,
    owner: d.frame.ownerId,
    tool: "MAT-D3-194",
  };
  d.resources.toolRequest = r.id;
  if (game.user.isGM) await authorize(r);
  else await game.user.setFlag(SYSTEM_ID, requested, r);
}
export async function withdrawTool(d: CharacterCreationDraft) {
  if (!d.resources.toolRequest) return;
  if (
    game.user?.getFlag?.(SYSTEM_ID, requested)?.id === d.resources.toolRequest
  )
    await game.user.unsetFlag(SYSTEM_ID, requested);
  delete d.resources.toolRequest;
}
