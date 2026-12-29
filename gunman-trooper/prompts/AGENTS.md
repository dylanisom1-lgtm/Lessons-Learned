# Project rules

We are building real-time assets in Blender for Unreal Engine 5. The target is an
in-engine shot that holds up next to the concept images at the same size and camera.

## Folders

- `/refs` concept images and turnarounds (read only)
- `/library` shared parts and materials
- `/assets/<Asset>/` numbered .blend files, renders, notes.md
- `/export/<Asset>/` FBX files and textures for Unreal

## Working rules

- One asset at a time, each in its own .blend file.
- Save a numbered version at every stage. Never overwrite an approved version.
- The turnaround outranks the concept image. The concept image sets mood, material and wear.
- Where references conflict or hide something, write the gap and your proposed answer in
  notes.md and ask before building it. Do not copy image errors such as mismatched parts,
  melted detail or shapes that could not work.
- Check /library before making a new wheel, bolt, vent, hose, piston or material.
- Poly Haven CC0 textures are fine; log each one in notes.md. Ask before using, downloading
  or paying for anything else.
- Judge work from renders and in-engine screenshots, not from a script finishing cleanly.
- If a pass looks worse than the last one, go back to the last one.

## Geometry

- Real scale in meters, scene Unit Scale 1.0, transforms applied.
- Static and rigid moving parts use Nanite. Model bevels, bolts, weld beads, panel gaps,
  dents and grille depth as real geometry. Use normal maps only for grain, scratches and pitting.
- No razor-sharp edges. Every visible hard edge has a bevel.
- Triangle budgets are ceilings, not goals. Spend them on silhouette and curvature.
- Moving parts are separate, clearly named objects with the origin at the real pivot.
- Glass, energy and other see-through parts are separate meshes. Nanite does not take translucency.

## Characters and weapons

- Human characters share one skeleton and the same socket names: `WeaponSocket_R`, `WeaponSocket_L`,
  and `HolsterSocket_R` or `HolsterSocket_L` where the character has a holster.
- Store sockets on the character's own mesh inside the project. Never edit an engine or plugin asset.
- Test how a character bends through the whole movement, every 15 degrees, not only in the final pose.
- Before moving an original animation, list which bones have body parts attached. A bone with nothing attached
  can hold movement that was never visible, so don't copy it onto a bone that carries clothes or gear.
- Measure the original's lean, hip turn, elbow bend and weapon angle, and compare ours with the same numbers.
- Matching averages is not enough. Plot ours over the original frame by frame, and watch it at half speed. Never key
  frame-by-frame corrections to hit a number; if a weapon needs clearance, use one fixed offset for the whole clip.
- When copying an original animation, our joints stay in their own sockets. Copy the angles and the timing, not joint
  distances taken from a body with different proportions. If a hand can't reach, move the weapon, not the shoulder.
- Arm and leg shape comes before decals. A limb must keep its thickness through the whole movement, with no swelling
  or pinching. Never re-weight, re-twist or reshape a limb to fix a badge. If a badge must be fixed, move only the badge.
- Every weapon is its own asset, never part of a character's mesh. The same weapon asset is used in the
  hand, in a holster and on the ground, with simple collision so it can rest on a surface.
- Every weapon has `GRIP_R` at the main grip, and `GRIP_L` if it takes two hands.
- Holsters are hollow and sized around the real gun. Check the fit with the gun in, and look inside
  with it out.
- Headwear is fixed unless the asset's brief says it is removable. If it is, make it a separate mesh with a
  finished inside, simple collision, and complete hair and scalp underneath.
- Judge hair and beards at 1, 3, 5, 8 and 12 m, not only up close. The simplified versions must keep the
  same shape, color and soft edge.
- Decide what comes off or swaps in the brief, before modeling starts. Begin with the body groups in the
  original model file, such as heads, weapons, holster and armor, and list every option.
- Build swappable parts as separate assets in named slots (Head, Weapon, Holster, Armor, Extra). Every option
  in a slot must work with the others, and a character's setup is a list of choices, not a custom Blueprint.

## Materials

- Metal/roughness PBR. No lighting or shadow painted into base color.
- Large assets: tiling materials blended by a unique mask set, not one big unique texture.
  Aim for about 10 pixels per cm on surfaces the player can walk up to.
- Small assets: unique 4K textures.
- Wear needs a cause: chips on exposed edges, dust on upward faces and in recesses, streaks
  running down from bolts and seams, polish where parts rub, soot at muzzles and exhausts.
- Roughness must vary visibly across every surface. Uniform roughness is a fail.

## Textures for Unreal

- `T_<Asset>_BC` base color, sRGB on
- `T_<Asset>_N` normal, DirectX style. Blender bakes OpenGL style, so invert green.
- `T_<Asset>_ORM` R = AO, G = roughness, B = metallic, sRGB off
- `T_<Asset>_M` blend masks, sRGB off. R = edge wear, G = dust, B = rust or grime, A = free
- `T_<Asset>_E` emissive, only where needed

Blender procedural nodes do not survive FBX export. Rebuild the master material in Unreal
from these textures; do not assume it carries over.

## Export

- FBX, using the settings that passed the pipeline test, saved in /library/fbx_preset.py.
- Names: `SM_` static mesh, `SK_` skeletal mesh, `UCX_<MeshName>_00` convex collision.
- Rigid rigs: each part weighted 100% to one bone, no leaf bones, deform bones only.
