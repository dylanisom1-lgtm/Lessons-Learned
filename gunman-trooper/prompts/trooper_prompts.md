# Trooper remake: Astra prompts

Use these with the `AGENTS.md` from the main asset pack. Values in [brackets] are suggestions to
confirm or change.

## Set up

Put these in the project:

- `/refs/trooper/` everything from `trooper_refs.zip`
- `/refs/trooper/base_body/` everything from `trooper_base_body.zip`
- `/refs/trooper/source/` the original `SK_Gunman_trooper_Shotgunwalk.glb`
- `/refs/concept_town.png` the gunman and tanks image, as the quality and mood target

Add this to the end of `AGENTS.md`:

```text
## Characters (overrides the rules above where they conflict)

- Skin and cloth that bend: clean quad topology, detail baked from a high-poly version into
  normal maps, conventional LODs, Nanite off to start with.
- Rigid gear (weapon, buckles, devices, plates): real geometry as usual, one bone per part.
- Original game meshes and textures are reference for shape, color and layout only. Do not
  subdivide them, upscale them, or reuse them in the final asset.
```

Run the prompts in order. Each one stops for your approval.

| # | Prompt | Result |
|---|---|---|
| 1 | Design sheet | The missing detail, decided on paper |
| 2 | Audit and blockout | Correct scale, pose and silhouette |
| 3 | Shotgun | First finished piece, and the quality test |
| 3b | MetaHuman swap | Final body and skeleton, before anything is fitted to it |
| 4 | Hard gear | Cap, devices, buckles, knee guards |
| 5 | Uniform and leather | Jacket, trousers, boots, gloves, pack |
| 6 | Head | Face, stubble, goatee |
| 7 | Surfaces | Textures and wear |
| 8 | Rig and walk | Unreal skeleton and retargeted animation |
| 9 | In-engine match | Side-by-side comparison and fixes |

---

## 1. Design sheet

```text
GOAL
Create a concept sheet that redesigns this 650-triangle soldier at the fidelity of
concept_town.png. He should look like he belongs in the same shot as the gunman in that image.

REFERENCES
- trooper_front.png, trooper_left.png, trooper_back.png: silhouette, layout and colors.
- original_texture_body.png, original_texture_head.png: details painted on the original.
- concept_town.png: realism, material quality, dust and wear.

KEEP, SO HE IS STILL RECOGNIZABLE
- Grey kepi-style cap: flat sloped crown, short black visor, gold double chevron on the front.
- Stern man with a shaved head and a full dark goatee.
- Charcoal-grey uniform jacket with a horizontally seamed padded front and small copper studs down
  the center. Gold double chevrons on both upper sleeves. A small ribbon bar on his left chest.
- Two black suspender straps with steel buckles.
- Dark trousers with a gold stripe down each outer seam.
- Large, boxy brown leather backpack, high on the shoulders, with a flap and pouches.
- Brown leather waist pouch with a grey electronic unit clipped on top.
- Pale metal forearm cuffs, each carrying a device with red lights. Dark ribbed gloves.
- Pale steel knee guards with a pointed lower edge, over tall brown leather boots.

REDESIGN
- Give everything real construction: seams, stitching, piping, straps that go somewhere, buckles
  that work, thickness at every edge.
- Use natural human proportions. The original's small head and blocky limbs are technical limits.
- Wear: sun-faded cloth, dust on shoulders and boots, creased and scuffed leather, chipped metal.

OUTPUT
- Front, left and back views of the same man, same scale, relaxed A-pose, no weapon, plain light
  grey background, flat even light.
- Detail callouts: forearm device, waist unit, backpack side device, knee guard and boot top, cap.
Check that every item matches across all views. List anything that does not.
STOP and show me.
```

---

## 2. Audit and blockout

```text
GOAL
Set the scale, pose and silhouette for the new trooper before any detail.

KNOWN FACTS ABOUT THE SOURCE FILE
- 550 triangles for the soldier, 104 for the shotgun, 24 bones, no fingers.
- Its rest pose is curled into a ball. Never bind to it or measure from it.
- Use trooper_original_apose_guide.glb for scale. It is the original, straightened into an A-pose:
  1.90 m to the top of the cap, facing -Y. The shotgun beside it is 0.88 m long.

BUILD
- Keep the guide in its own locked GUIDE collection and never export it.
- Start from /refs/trooper/base_body/trooper_base_body.blend. It holds a rigged 1.78 m body and the
  guide, already lined up. Save it as a new file and leave the original alone. Do not resculpt the
  body. Its forearms angle forward more than the guide's; that is expected.
- This body may be replaced by a MetaHuman of the same proportions later, so keep the blocked-in
  items as separate objects and not merged into it.
- Block in each item as a separate simple shape: cap, jacket, straps, waist pouch and unit, forearm
  cuffs and devices, gloves, trousers, knee guards, boots, backpack.

DECIDE WITH ME
The original mirrors its texture, so some items are doubled by accident. Propose which are real pairs:
- Forearm devices: [both arms]
- Backpack side devices: [left side only]
- Boot knife in a sheath: [one, outside of the right boot]
- Round steel disc on each hip: [a clip that anchors the pack strap]

CHECK
Render front, left, back, right and three-quarter views in clay, beside the matching guide view.
Pose a crouch, a sprint stride and a two-handed aim. The pack must clear the head, the cuffs must
clear the gloves, and the knee guards must clear the trousers.
STOP and show me.
```

---

## 3. Shotgun

Do this before the rest of the character. If this doesn't reach your quality bar, the harder pieces won't.

```text
ASSET: SM_TrooperShotgun
REFERENCE: shotgun_sheet.png, original_texture_shotgun.png

DESIGN
Compact, heavy over-under shotgun, 0.88 m long. From front to back:
- Short perforated steel muzzle shroud. An oval end cap holds two bores, one above the other.
- Two exposed barrels, held by a clamp.
- Angular dark front collar with stepped ribs.
- A large polished steel cylinder forms the top of the receiver.
- Angular fore-end below it, with a cranked linkage arm on each side and three cooling slots.
- Dark rear receiver with bolts and an inset latch panel on top.
- Two-hole steel link plates join the receiver to a dark, scarred wooden stock with a studded butt
  plate. The stock has an angular pistol-grip bump under the link.

INVENT WHAT THE ORIGINAL LEAVES OUT
Trigger and guard, a way to load it, simple sights, a sling loop. Show me your proposal before
adding them. It must look as if it could work, but it is a game prop, so keep the inside empty
except for what the player can see.

CONSTRAINTS
- Up to [80k] triangles. The shroud holes are real openings with visible thickness.
- Separate parts with correct pivots: trigger, fore-end, linkage arms, latch panel, stock.
- Empties named GRIP_R, GRIP_L, MUZZLE and SHELL_EJECT.
- Unique 4K textures. Bare steel, dark parkerized steel and dark wood must read as three materials.
- Wear: bright edges on the shroud, carbon around the bores, handling polish on grip and fore-end,
  dust in the slots.

STAGES
Blockout, STOP. Detail in clay, STOP. Surface and in-engine screenshot, STOP.

DONE WHEN
It holds up at 50 cm in L_Look_Neutral, and in L_Look_Town beside the weapon in concept_town.png.
```

---

## 3b. Swap in the MetaHuman body

Do this before prompt 4. Cuffs, clothes and boots are fitted to the body, so changing it later means
refitting them. The "From Custom Mesh" tool needs Unreal 5.8 or later.

**In Unreal (you)**

1. In the Epic Games Launcher, open your engine's Launch > Options, tick **MetaHuman Creator Core
   Data**, and apply. It is a separate download.
2. In your project, open Edit > Plugins, enable **MetaHuman Creator**, and restart.
3. Import `SM_Trooper_BodyForMetaHuman.fbx` into the Content Browser. Check that it is about 178 units
   tall.
4. Right-click in the Content Browser, choose **MetaHuman > MetaHuman Character**, and name it
   `MHC_Trooper`. Double-click it to open MetaHuman Creator.
5. Use the import option for a custom mesh, pick **Full Character**, load the body, and click
   **Auto Solve**. If the hands or feet look off, add keypoints there and solve again.
6. Adjust the face toward `original_texture_head.png`. It can be refined later in prompt 6, but settle
   the body and neck now.
7. Open the **Export Tool**, choose **Geometry Export**, tick **Full Body Skeletal Mesh**, and click
   **Export Geometry**.
8. Right-click the new mesh, choose **Asset Actions > Export**, and save it as
   `/refs/trooper/base_body/SK_Trooper_MetaHuman.fbx`.

**Then give Astra this**

```text
GOAL
Move the approved blockout onto the final MetaHuman body.

DO
- Import /refs/trooper/base_body/SK_Trooper_MetaHuman.fbx. Do not rename, move or delete its bones.
- Compare it with Trooper_BaseBody: height, shoulder width, and joint positions. Report differences
  over 2 cm.
- Refit each blocked-in item to the new body and its A-pose. Keep the approved silhouette.
- Repeat the crouch, sprint and aim checks.
- From here on, this is the base body and its skeleton is the target skeleton. Record that in notes.md.
STOP and show me.
```

**Skipping MetaHuman?** The supplied body works on its own for a background soldier. Its rig has
fingers and Unreal-style bone names, but no twist bones or facial rig, and its face is plain.

---

## 4. Hard gear

```text
GOAL
Build the trooper's rigid gear on the approved blockout, matching the approved design sheet.

ITEMS
- Cap: stiffened wool over a formed shell, leather visor with a stitched edge, embroidered or metal
  chevron badge, thin band above the visor.
- Forearm cuffs: pale worn metal shaped to the arm, hinged, with a strap or latch. Device on top with
  a tapered housing, small screen and two red lights.
- Waist unit: small grey field computer with keys, a tiny display and a clip to the pouch.
- Backpack device: tall metal panel with a red screen, dials and two round ports.
- Knee guards: pale steel, pointed lower edge, rolled rim, visible straps behind the knee.
- Hardware: strap buckles, studs, hip discs, pouch latches, boot buckle, knife and sheath.

CONSTRAINTS
- Every item sits on something and is held by something. No floating parts.
- Up to [80k] triangles in total. Lights and screens use their own emissive material.
- Each part is a separate object, named with the bone it will follow, such as CuffL__lowerarm_l.
- Put buckles, studs and latches in /library.

CHECK
Clay renders of each item alone and on the body. Repeat the three test poses from the blockout.
STOP and show me.
```

---

## 5. Uniform and leather

Run this after the jacket front is approved. It has four stages, and each one stops for you.

```text
GOAL
Replace the trooper's placeholder clothing with believable heavy cloth and worn leather, matching
the approved design sheet. Work in the four stages below and STOP after each one.

KEEP
- The approved torso shape, chest width, trouser width and armhole positions.
- The MetaHuman body and skeleton, the shotgun, and all approved hard gear. Refit gear only where
  new cloth or leather sits under it, and tell me what moved.

METHOD
- Build garments from panels around the body, with real hems, seams and thickness. Use Blender cloth
  simulation for the main folds, then clean up with hand-placed sculpting. Do not fake folds with
  noise.
- Every fold needs a cause: a bent joint, a strap pulling, or cloth bunching above something tight.

STAGE 1: RIGHT SLEEVE TEST, AND NOTHING ELSE
- Shoulder seam to metal cuff. Thick wool that bunches at the elbow and above the cuff.
- Show it in clay beside the design sheet, in the A-pose, with the elbow bent, and aiming. STOP.
- If it still looks like smooth rubber or inflated plastic after three rounds, say so and stop. I
  will supply garments from a cloth tool, and you will fit, retopologize and bake them.

STAGE 2: JACKET AND TROUSERS (after I approve the sleeve)
- Jacket: heavy flat wool front with an overlapping flap, studs along its stitched edge, and a few
  shallow horizontal seams, as approved. Not quilted or puffy. Keep it thin at the sides and under
  the arms.
- Collar: stand-up, and it follows the neck. When he aims, only a small natural gap may open behind.
- Trousers: loose at the hips and thighs, bunching above the steel knee pieces.
- Add as thin sewn cloth: a double chevron on the outside of each upper sleeve, points toward the
  elbow; the stripe down each outer trouser seam; and the ribbon bar on his left chest. Place and
  size them as on the design sheet. They must bend with the cloth, not float above it. Leave thread
  detail for the surface step.
- Show front, side, back and the three test poses. STOP.

STAGE 3: LEATHER AND STRAPS (after I approve the cloth)
- Backpack: rebuild it to match the design sheet's left and back views. Do this as a simple shape
  first, show me, and STOP before adding leather detail.
  - One main bag with one large flap that folds over the top and covers the upper half of the back.
    Remove the two separate pockets and their latches.
  - Two long straps come out from under the flap, pass through buckles, and hang down the front of
    the bag. Both buckles sit the same way up.
  - Keep the height and width. Reduce the total depth from about 27 cm to about 22 cm.
  - Soft, heavy leather that sags under its load and tapers in toward the bottom. No straight sides
    or boxy corners.
  - It rests against his back from the shoulders to the lower edge, with no gap in the A-pose.
  - Keep the device on his left side only, set into the leather with a stitched border.
- Waist pouch: soft leather with a real flap, still holding the field computer.
- Straps: lie on the jacket in every pose, bend over the shoulders and press into the cloth. They
  must not lift off the chest or stand up like a shelf.
- Boots: stiff shafts that crease at the ankle, and a sole with the tread from
  original_texture_body.png. Keep the knife seated against the right boot.
- Gloves: ribbed leather with seams, thin enough to keep the approved shotgun grip.
- Show front, side, back, close-ups of the pack and boots, and the three test poses. STOP.

STAGE 4: GAME MESH (after I approve the leather)
- Make clean quads from the high-poly version, with loops at every joint, up to 90k triangles for
  all cloth and leather. Bake normals, AO and curvature.
- Delete body surfaces that are always covered, leaving a margin at the collar and cuffs.
- Show the game mesh beside the high-poly version, and a wireframe. Report the triangle count. STOP.

THE THREE TEST POSES
Crouch, sprint, and aiming the shotgun with both hands. In each one, nothing pokes through, the
forearm devices clear the stock and chest, and the approved hand grip still holds.
```

---

## 6. Head

### 6a. Shape the head: a separate agent, working in Unreal

**Set up (you)**

1. Save the two images as `/refs/trooper/head_reference.png` and `/refs/trooper/head_guide.png`.
2. Open the project in Unreal 5.8 or later. In Edit > Plugins, check that **Unreal MCP**, **All
   Toolsets**, **MetaHuman Creator** and **Python Editor Script Plugin** are on. Restart if asked.
3. In a terminal, run `codex mcp add unreal --url http://127.0.0.1:8000/mcp`. Skip this if Codex
   already lists Unreal.
4. Close the `MHC_Trooper` window if it's open. Leave Unreal running.
5. Start a new Codex session in the project folder, and paste this:

```text
ROLE
You shape one face in MetaHuman Creator through Unreal MCP and Python. A different agent is working on
this trooper in Blender. Do not open Blender, and do not change its .blend files or exports.

GOAL
Make the trooper's MetaHuman head look like the man in head_reference.png, without changing his body.

FILES
- /refs/trooper/head_reference.png: the approved likeness, in four views. Shape from the clean-shaven
  front view and the profile. Use the goatee views for hair.
- /refs/trooper/head_guide.png: his current face beside the target.
- MHC_Trooper: the approved MetaHuman Character. Find it in the Content Browser. Read only.

STAGE 0: CHECK, CHANGE NOTHING
1. Confirm the Unreal version is 5.8 or later, you can run editor Python, and
   unreal.MetaHumanCharacterEditorSubsystem exists. Read its Python help before calling it, and trust
   that over this prompt if names differ.
2. Prove you can see: take a viewport screenshot of MHC_Trooper's face and open the image.
3. Report the result, and whether MHC_Trooper is rigged. If you can't run Python or see your
   screenshots, STOP. Do not shape a face blind.

STAGE 1: SET UP
1. Duplicate MHC_Trooper as MHC_Trooper_Head01. Never open the original for editing or save over it.
2. Open the copy with try_add_object_to_edit. If it is rigged, call remove_face_rig on the copy only.
3. Set up neutral, even lighting, a neutral expression, eyes looking straight ahead, no hair, and three
   fixed cameras: front, three-quarter and left profile, long lens, matching the reference framing.
   Use these same cameras for every screenshot.
4. Record the body and neck vertex positions, to compare at the end.
5. Map the landmarks. get_face_landmarks gives positions without names, so work out which index is
   which from position, test-move a few by a small amount, check the screenshot, and undo. Save the map
   to notes_head.md in /assets/Trooper/.

STAGE 2: SHAPE
Use translate_face_landmarks, then commit_face_state. Work in small steps, in mirrored left and right
pairs. Move neighboring landmarks together with a soft falloff, so nothing pinches. In this order:
1. Lower face longer. Moving down from the eyes: nose base about 0.7 cm, mouth about 1 cm, chin about
   1.5 to 2 cm. Stop at 2 cm even though the guide shows more. His chin is already close to the collar.
2. Nose longer, wider and further forward, with a strong, slightly hooked bridge and a slightly
   drooping tip.
3. Jaw and chin wider and squarer, with a broad chin.
4. Brow heavy, straight and low. Eyes deeper set.
5. Cheeks flat and hollow. Mouth wide, thin-lipped, corners slightly down.
6. Ears long and close to the head.
After each item, take all three screenshots and put them beside the reference. Keep the change only if
it is closer. If it is worse, go back. Save a numbered copy of the asset after each item you keep.
The landmarks may resist extreme shapes. If one stops responding, leave it and tell me. Don't force it.
STOP and show me the comparison before Stage 3.

STAGE 3: SKIN AND HAIR
- Skin: tanned, olive, weathered, freckled, age 40 to 45. Eyes: brown.
- Hair from the installed MetaHuman wardrobe: very short buzz cut, thick straight dark brows, and the
  beard and moustache nearest to a full, short goatee. List the slot names and items first. Do not
  download or buy anything. If nothing is close, show me the best two and leave the beard off.
STOP and show me: three views with hair, beside the reference.

STAGE 4: FINISH, ONLY AFTER I APPROVE
1. Compare body and neck vertices with your Stage 1 record. If anything below the jaw moved more than
   2 mm, STOP and tell me.
2. If the export needs high-resolution textures or a face rig, request them. They use Epic's cloud
   service. If a sign-in window opens, STOP and let me sign in.
3. Export the full body skeletal mesh, then save it as FBX to
   /refs/trooper/base_body/SK_Trooper_MetaHuman_Head.fbx. Do not overwrite SK_Trooper_MetaHuman.fbx.
4. Save, release the character with remove_object_to_edit, and list every asset and file you made.

NEVER
- Use the body tools, From Custom Mesh, any conform function or Blend. They can change the body or
  overwrite the sculpt.
- Copy the reference's neck. It is thicker than his, and the collar is fitted to his.
- Say it matches because a script ran without errors. Judge from the screenshots.
```

**If Stage 0 fails,** shape the head yourself: duplicate `MHC_Trooper`, then work through the same list
with Head Transform for the big proportions and Head Sculpt for the details.

### 6b. Fit the uniform to the head: your Blender agent

Run this after 6a is approved and exported.

```text
GOAL
Fit the finished MetaHuman head to the trooper. Do not model or reshape the face.

FILES
- /refs/trooper/head_reference.png: the approved likeness, in four views.
- /refs/trooper/base_body/SK_Trooper_MetaHuman_Head.fbx: the updated export, for fitting only. The
  game uses the MetaHuman head from Unreal, so never edit, rename or re-export its face mesh or bones.

CHECK FIRST
- Compare the new export's body, neck and skeleton with SK_Trooper_MetaHuman.fbx. If anything below
  the jaw moved more than 2 mm, STOP and tell me.

DO
- Cap: seat it on the new head, level, with no gap at the temples or back. The visor shades the eyes
  but doesn't hide them from the front.
- Collar: clear the longer chin and jaw. No clipping when he looks down, up or to either side.
- Aiming: refit the head and cheek to the shotgun stock.
- Goatee and eyebrows: leave them out here. They are made in 6c.
- Keep the head separate, so other troopers can use other heads with the same uniform.

CHECK
Front, three-quarter and profile, with and without the cap, beside head_reference.png. Then the three
test poses, and the head turned left, right, up and down. STOP and show me.
```

### 6c. Custom goatee and eyebrows

MetaHuman's built-in grooms leave a gap between lip and chin, so these are made by hand. Run this after
the final head is exported. It can go before or after 6b.

**First, your Blender agent:**

```text
GOAL
Make a goatee with moustache, and a pair of eyebrows, as hair curves for the finished MetaHuman head.

FILES
- /refs/trooper/head_reference.png: match the hair in the goatee views.
- /refs/trooper/base_body/SK_Trooper_MetaHuman_Head.fbx: grow the hair from this. Do not change the
  face mesh, its scale, position or vertex order.

TEST FIRST
Export about 20 strands as an Alembic (.abc) file, using hair curves only. The other agent will import
it into Unreal. Don't groom anything until I confirm that position, scale and strand thickness are right.

GOATEE
- One solid shape: the moustache joins the beard at both sides, and the chin is fully covered up to a
  soulpatch below the lower lip. Small bare areas beside the soulpatch are fine, as in the reference.
- Neat, rounded lower edge. Short and trimmed: about 6 to 10 mm on the lip, 12 to 20 mm at the chin.
- Dense enough that no skin shows through at 40 cm, except along the edges.
- Hair grows down and slightly outward, following the face. Small clumps, varied length and angle, a
  few stray hairs. No long wisps, no spikes, no hair over the lips.
- Soft edge: shorter, thinner hairs where it meets the skin.

EYEBROWS
- Thick, dark and nearly straight, sitting low on the brow ridge. Full near the nose, tapering outward.
- Hairs start upward near the nose, then sweep outward and lie flat. Slight differences left to right.

OUTPUT
- Two files: ABC_Trooper_Goatee.abc and ABC_Trooper_Eyebrows.abc in /export/Trooper/Groom/.
- Strands thin toward the tip. Mark a few percent of the goatee strands as a second group, for grey.
- Add simple hair cards for each, for distance.

CHECK
Front, three-quarter, profile and a close-up, beside the reference. Report strand counts. STOP and show me.
```

**Then your head agent, in Unreal:**

```text
Import the goatee and eyebrow .abc files from /export/Trooper/Groom/ as grooms. For the first test file,
check only position, scale and strand thickness, and report back.
For the finished files:
- Create a groom binding for each to the trooper's final head, and add them to the approved MetaHuman in
  place of the temporary beard, moustache and eyebrows. Work on a numbered copy.
- Color: very dark brown, not black or blue-grey. The second goatee group is grey.
- Set up the hair cards for the lower detail levels.
CHECK: the same three cameras and a close-up, in soft light and hard sunlight, beside the reference.
Then open the mouth and raise the brows once the face is rigged, and check that the hair follows.
STOP and show me.
```

---

## 7. Surfaces

Run this once the cap, collar and shoulders are approved. The goatee and eyebrows don't have to be
finished, because they use none of these textures.

```text
GOAL
Texture the trooper's uniform and gear to match the approved design sheet. Each material should be
obvious in a black-and-white screenshot, before color helps.

BEFORE YOU START
- Read AGENTS.md and the trooper's notes. Open the newest approved .blend, from stage 06D (fit review),
  and tell me its path. Save a new numbered version and work only on that.
- The mesh and UVs are locked. If a texture problem needs a shape or UV change, STOP and ask.
- Match the design sheet for color and material, and concept_town.png for wear and mood. The pale gray
  cloth in the current renders is a placeholder.
- Leave out the head, skin, goatee and eyebrows. Another agent handles those in Unreal. Leave the
  shotgun's textures alone.

MATERIALS
- Jacket and cap: heavy charcoal wool-cotton, visible weave up close, faded on shoulders and forearms.
- Trousers: darker, denser twill. The gold stripe is sewn-on braid, frayed and dirty.
- Chevrons: the cap's are approved. Make the sleeve chevrons match them: the same raised gold thread,
  stitch size and dark border. They are a flat print now.
- Leather: warm brown and oiled, darker in creases, pale scuffs at corners. The pack, pouch and
  boots should not all match. Straps, cap band, visor and gloves are nearly black.
- Pale metal: chipped, scratched, stained at the edges. Not chrome, not white.
- Screens and lights: red, on their own emissive mask.

WEAR STORY
He has marched for days through the canyon in concept_town.png. Dust is heaviest on boots and lower
trousers, light on shoulders and pack. Straps leave cleaner cloth beneath them. The right glove and
cuff are more worn from the weapon.

TEXTURE SETS
- One 4K set for jacket, trousers and cap cloth.
- One 4K set for boots, gloves, pouch, belts, straps and pack.
- One 2K set for hard gear.
- Tiling detail normals for wool, twill and leather, so the cloth holds up at close range.
Keep the existing UV sets if they are already split differently, and tell me how.
Follow the texture names and packing in AGENTS.md. No baked lighting in base color.

STAGE 0: LAST SHAPE CHECK, CHANGE NOTHING
Render close-ups of the boot ankles and heels, the waist from the front, the back of the thighs, the
pouch bands and the strap tops. Mark any outline that still shows straight segments, and any stretched
or overlapping UVs. STOP and show me. This is the last chance to change the shape cheaply.

STAGE 1: CLEAN MATERIALS
Color, weave, grain and roughness only, with no dirt or damage. Show front, side and back beside the
design sheet, plus close-ups of wool, twill, leather and metal. STOP and show me.

STAGE 2: WEAR, AFTER I APPROVE
Add the wear story. Show the same views, plus one in grayscale. STOP and show me.
```

**Stage 3, once the levels are finished and 07.07 is approved:**

```text
07.07 is approved. This is Stage 3: bring the uniform into Unreal. The look-dev levels are finished, and
no other agent is using the editor.

BEFORE YOU START
- Read AGENTS.md, the 07.07 Review.md, Export_manifest.csv and /assets/Trooper/HEAD_HANDOFF.md.
- Work in /Game/Characters/Trooper/Uniform/. Don't change the MetaHuman, its materials, the levels'
  lighting or the project settings. If something needs a setting change, STOP and ask.

1. IMPORT
- Import SK_Trooper_Uniform, SK_Trooper_Cap and SK_Trooper_Backpack onto the existing MetaHuman body
  skeleton. Don't create a new skeleton or let the import change it. If bones don't match, STOP.
- Import normals, tangents, both UV channels and the morph targets. Leave Nanite off for these meshes.
- Check the size: 182.27 cm to the top of the cap.

2. TEXTURES
- Base color and emissive: sRGB on. Normal maps: normal map compression, already DirectX style, so don't
  flip green. ORM and masks: sRGB off.

3. MATERIALS
- One master material, with an instance each for Wool, Leather, Gear, Cap and the lights.
- The tiling weave and its detail normal use UV1. Everything else uses UV0. Fade the weave out with
  distance, so it doesn't shimmer.
- Wool and cap: matte cloth shading. Steel: metallic, dull and uneven. Screens and lights: glow gently
  and stay readable in sunlight.
- Expose dust, grime, edge wear, roughness and glow strength as sliders on each instance.

4. PLACE HIM
- Put the three meshes in L_Look_Neutral and L_Look_Town on the marked spot, following one skeleton.
  Leave the head off for now. Hide the placeholder figure.
- Keep every morph target at 0. They are tested later.

5. MATCH
Compare Unreal with the approved Blender renders. If the colors are off, look for an import or material
mistake first. Don't repaint textures or change the lights to hide it.

CHECK
- L_Look_Neutral: full body front, left and back, beside the Blender renders and the design sheet. Then
  3 m, 1 m and 40 cm.
- Close-ups: collar and buttons, sleeve chevrons, pack, pouch and waist unit, a cuff, a knee guard, boots.
- L_Look_Town: the matched camera, beside concept_town.png.
- Crouch, sprint and aim, with all morphs at 0.
- A short list of errors, warnings, texture sizes and the material cost.
Save everything. STOP and show me.
```

**Stage 3 correction (08.02): too dark in Unreal**

```text
The import is approved. Before the head goes on, fix one thing: he is too dark, mostly in the black
leather and from behind. Work from 08.01 and save as 08.02. Keep every 07.07 and 08.01 file.

WHAT I SEE
In your comparison pictures the wool, pouch, steel and boots are roughly half as bright as in Blender.
The gloves and shoulder straps are far darker than that, down to about a tenth, and so is the pack.
Their folds and stitching nearly vanish. My guess is two causes: the level has little light from behind,
and Blender's bright white background was hiding leather that is painted too black. Check that guess first.

1. FIND THE CAUSE
- View base color only in Unreal (Buffer Visualization). Sample wool, cap, gloves, shoulder straps, pack,
  pouch and boots, and compare each with the same spot in its texture file. They should match. If they
  don't, that is an import or material mistake: fix it and tell me.
- Turn the gray 18% card to face front, left, right and back at his chest. List its brightness each time.

2. LIGHT THE BACK (L_Look_Neutral only)
- Add soft, neutral side and back light until the card reads within 15% of the front in all four
  directions. The front view must stay the same. Save a backup of the level first.
- Don't touch the lights in L_Look_Town. They match the concept.

3. LIFT THE DARK LEATHER
- With the light fixed, lighten only what is still too dark: the gloves, shoulder straps, pack and other
  near-black leather. Use the design sheet as the target, front and back.
- Average base color to aim for, in sRGB: straps about 45, gloves about 50 to 55, pack about 60 to 65 and
  a warm brown. Keep the stitching, orange worn edges and scratches. No milky or gray haze.
- If a slider can't do it without changing the pouch and boots, make a new 08.02 leather base color map
  for those parts only. The pouch, boots, belt edges and steel stay as they are.
- If the wool and cap still look darker than the design sheet, brighten both by the same amount, 25% at
  most. They must stay dark charcoal.

4. TEXTURE LOADING
You found 4K maps loading at 256. Press Play, walk up to him, wait 3 seconds, and list the size each map
really loads at from 3 m and 1 m. If they stay blurry, tell me the cause and the setting you'd change,
and ask before changing it.

SHOW ME
- Neutral: front, left and back, each as design sheet / 08.01 / 08.02.
- Close-ups before and after: a glove, a shoulder strap, the pack from behind, the cap.
- Town: the matched camera, plus new full-size shots from 3 m, front and three-quarter, with a close-up
  of a cuff and a knee guard.
- The base color table, the card readings and the loaded texture sizes.
Morphs stay at 0. Don't change the shape, UVs, skeleton or head. Save everything. STOP and show me.
```

---

## 7b. Put the head on (08.03)

Run this after 08.02, with the same Blender agent. It also fixes the gloves and steel.

```text
08.02 is approved for brightness, the pack, straps, wool, cap and boots. Next: two small texture fixes,
then his head goes on. Save this round as 08.03 and keep every earlier version. Do parts A and B in one go.

BEFORE YOU START
- Read /assets/Trooper/HEAD_HANDOFF.md. It says how the head, hair, bindings and materials are set up.
- The approved head is /Game/Characters/Trooper/MHC_Trooper_Head_FINAL. Never change it or its materials
  directly. Work on copies.
- For tests in play, use Standalone, not Play in Editor.

PART A. TEXTURE FIXES
1. Gloves. Lifting them also lifted the orange wear, so they now look like rusty brown suede. On the
   design sheet they are dark gray-brown leather.
   - Keep the average brightness at 50 to 55 sRGB, but make the leather itself close to neutral: red no
     more than about 1.3 times blue. It is about 2 now.
   - Cut the orange wear to about a quarter. Leave it on seams, fingertips and the grip side of the palm.
   - Let the folds and stitching show, as on the design sheet.
2. Steel on the knee guards and wrist cuffs. In the town they look like cream-colored leather, and in
   neutral like flat gray paint. The design sheet shows old steel: cloudy light and dark patches, with
   brown rust creeping in from the edges and rivets.
   - First check the Metallic and Roughness buffers. Bare steel should be metallic 1, rust near 0. Fix
     any mistake there first.
   - Then add that patchy tarnish and rust, and vary the roughness between about 0.35 and 0.6, so light
     breaks up across it. Keep the base color a neutral gray. Use fewer small white scratches.
   - In the town it must read as gray steel catching warm light. Not chrome, not clean, not cream.
   - Leave the waist computer, pack panel, buckles and buttons alone.
3. L_Look_Neutral has a faint straight line across the floor from the new lights. Soften it without
   changing the light on him.

PART B. PUT THE HEAD ON
1. Build one Blueprint, BP_Trooper, in /Game/Characters/Trooper/. One body skeleton leads. The uniform,
   cap, backpack and MetaHuman head all follow it. The face keeps its own facial rig.
2. Hide the MetaHuman's own body where the uniform covers it, so no skin pokes through. Keep enough neck
   that nobody can see a hole down the collar.
3. Keep the cap's approved position and tilt. No hair or scalp through the cap, no gap at the temples or
   back, and the eyes visible from the front. If the head and uniform don't line up, find the offset or
   scale mistake. Don't reshape anything. If you can't find it, STOP and tell me.
4. Make 08.03 the default materials on the uniform, cap and backpack meshes, so he looks right anywhere,
   not only in these two levels.
5. Face dust and sweat, on a copy of the skin material:
   - Dust: thin and tan, the same color as the dust on the uniform. Mostly in the forehead lines, beside
     the nose, under the eyes, on the cheekbones and on the neck above the collar. Two or three faint
     dirt smudges, not mirrored.
   - Sweat: a slight sheen on the forehead, temples and nose. Not wet or oily.
   - One slider for each. At 0 the face must look exactly like the approved one.
   - Keep it subtle. Nothing on the eyes, lips or hair. He must still be the same man at first glance.
6. Place BP_Trooper on the marked spot in both levels, in place of the loose meshes. Morphs stay at 0.

SHOW ME
- Part A: a glove, a knee guard and a cuff, as design sheet / 08.02 / 08.03, in neutral. Then the knee
  guard and cuff in the town.
- Neutral: full body front, left and back, beside the design sheet. Use the same smooth capture for all
  three. The last front view had jagged edges.
- Head with cap: front, three-quarter and profile, beside head_reference.png. Then the face at 40 cm with
  dust and sweat off, and on.
- Collar close-ups: head straight, turned left, turned right, looking up, looking down.
- Mouth open and brows raised, to show the goatee and eyebrows follow.
- Aiming the shotgun, from the side, with a close-up of the cheek and stock.
- Town: the matched camera, 3 m front and three-quarter, and a face close-up.
- GPU frame time in the town with one trooper, then four, with the resolution and graphics card.
- A short list of errors, warnings and anything you had to change.
Don't change the shape, UVs, skeleton, lights in the town or project settings. If you need to, STOP and ask.
Save everything. STOP and show me.
```

---

## 7c. Hair and skin at game distance (08.04)

Run this after 08.03, with the same agent, before rigging.

```text
08.03 is approved for the gloves, knee guards, wrist cuffs, cap fit, collar, face rig and performance.
One short round on the head before rigging. Save it as 08.04 and keep every earlier version.

BEFORE YOU START
- Work on the 08.03 copies. Never change /Game/Characters/Trooper/MHC_Trooper_Head_FINAL or its materials.
- Find the cause of each problem before changing anything, and tell me what it was.

1. BEARD AND EYEBROWS AT 3 METERS (most important)
   Up close they are good hair. In 14_Town they turn into flat brown shapes with a jagged cut edge, and
   the three-quarter view has two pale vertical stripes down the beard. In Town_Matched the lit side is
   speckled gold. Players will see him at these distances most of the time.
   - Check first whether the hair is switching to its simplified version (cards or mesh) too early.
     Report which version is showing at each distance.
   - Keep real strands on the beard and eyebrows out to about 6 to 8 m.
   - Then fix the simplified version, so the change is hard to notice: same shape, same color, soft edge,
     no stripes, no gold speckles.
2. BEARD COLOR
   In neutral light the beard is almost pure black, about 3 sRGB, so the strands disappear. On
   head_reference.png it is about 34, 28, 24: very dark brown with lighter strands.
   - Compare it with the approved head in the same light first. If 08.03 is darker, a setting was lost
     when the beard was restored. Fix that.
   - If they match, lighten the copy until single strands show in neutral. Keep it dark brown. Don't
     change its shape or thickness. Match the eyebrows to it.
3. DUST AND SWEAT
   I can't see the difference between off and on. At 0.83 the skin changes by about 1 step out of 255.
   - Check that the dust mask is really reaching the skin, then raise the range.
   - At the default setting, dust should be easy to spot at 40 cm beside the clean face, and only just
     visible at 3 m: thin tan dust in the forehead lines, beside the nose, under the eyes, on the
     cheekbones and on the neck above the collar, plus two or three faint smudges.
   - Sweat should show as a slight shine on the nose, temples and forehead.
   - Set both sliders so 0.5 is the look I described, and 0 is still the approved face.
4. SMALL SKIN AND HAIR FLAWS
   Check each one on the approved head too, and tell me if it was already there.
   - A thin pale line runs straight down the middle of the hair at the back of the head.
   - The hair outline at the back of the neck has a blue-green fringe in profile.
   - The skin just in front of the earlobe looks yellow and stretched.
5. MATCH THE REST OF THE STEEL
   The forearm device frames, the round hip discs and the metal belt clips still have the old flat cream
   finish beside the new steel. Give them the same metal treatment, with less rust on the small parts.
   Leave the waist computer, pack panel, buckles and buttons alone.

SHOW ME
- Head in the town at 1, 2, 3, 5, 8 and 12 m, front and three-quarter. Crop each to the same head size, and
  label it with the hair version showing.
- A short video moving from 1 m to 12 m, so I can see any pop.
- Neutral: beard beside head_reference.png and the approved head, all in matching crops.
- Face at 40 cm: sliders at 0, 0.5 and 1.
- Back of the head, the profile neckline and the earlobe, before and after.
- One forearm, one hip disc and one belt clip, before and after.
- GPU time in the town for one and four troopers, at 1920 x 1080, with the hair change in.
Don't change the shape, UVs, skeleton, cap position, town lights or project settings. If you need to, STOP
and ask. Save everything. STOP and show me.
```

---

## 7d. Beard color and head-swap test (08.05)

Run this after 08.04, with the same agent. It is the last round before rigging.

```text
08.04 is approved for strand distance, performance, the hairline, ear and steel fixes. Two parts: a small
color correction, then a head-swap test. Save the correction as 08.05. Keep every earlier version, and never
change the approved MetaHuman or its materials.

PART A. BEARD AND DUST
1. My beard target was wrong. I took it from a photo that is lit much brighter than L_Look_Neutral, so the
   beard now reads as gray in neutral, and sandy blond on the sunlit side in the town at 1 to 3 m.
   - Judge it by eye against the skin next to it, not by matching the photo's numbers.
   - He has dark brown, nearly black hair. Aim for an average of about 18 to 22 sRGB on the chin in
     neutral, with the mustache no lighter than the chin.
   - The reference looks rich because dark hair and dark gaps sit beside a few bright strands. 08.04
     lifted everything evenly. Bring the darkest hairs and gaps back down, and keep only a scattering of
     lighter strands.
   - In the town's sun it should be dark brown with warm glints. No blond, no gold patch on the chin.
   - Match the eyebrows, and match the simplified version so the change at 7.5 m stays hidden.
2. Dust is visible now, but it looks like yellow skin under the eyes and like bruises on the cheeks.
   - Make it finer and grainier, and closer to the uniform's dust color. Less yellow.
   - The two dark cheek smudges sit at almost the same height on both sides. Move one to the jaw or temple
     and make both fainter.
   - Leave the sweat as it is.
3. The change at 7.5 m still flashes brighter for a few frames. Make one attempt to remove it. If it needs a
   project setting, leave it and tell me what the setting is.

PART B. HEAD-SWAP TEST
This only proves the system works. It is not a finished character.
1. Add a Head option to BP_Trooper that sets the face, hair, eyebrows, facial hair and skin together. The
   approved head stays the default and must look the same as before.
2. Duplicate the approved MetaHuman under a new name. Keep its body exactly the same. Give the copy a clearly
   different face, skin tone, and short hair that fits under the cap.
3. Give it the same strand distances and dust and sweat sliders.

SHOW ME
- Neutral: the reference, the approved head, 08.04 and 08.05, as matching beard crops, then full faces.
- Town: 08.04 and 08.05 at 1, 2 and 3 m, front and three-quarter.
- Face at 40 cm with dust at 0 and at the default.
- Both troopers side by side in neutral: front, three-quarter, profile and back.
- The second head turned left and right, looking up and looking down, with collar and cap close-ups.
- The same open-mouth, raised-brow expression on both.
- The extra memory the second head uses, and GPU time with two of each in the town.
Don't change the shape, UVs, skeleton, cap position, lights or project settings. If you need to, STOP and
ask. Save everything. STOP and show me.
```

---

## 8. Rig and walk

Three rounds, each reviewed before the next. Approve one before you paste the next.

### 8a. Make him bend (09.01)

```text
08.05 is approved for the beard color, the dust and the head-swap system. Now we rig him, in three rounds:
8a makes his body and clothes bend well, 8b makes him walk with the shotgun, 8c handles loose parts and
weapon pickup. This is 8a only. Save it as 09.01 and keep every earlier version.

BEFORE YOU START
- Check free space on C:. If it is under 15 GB, STOP and tell me.
- Re-read AGENTS.md.

PART A. TWO QUICK CHECKS
1. In 05_Swap.png the default head has the old, almost black beard: about 2 sRGB on the chin. In
   01_Neutral.png the same beard is about 20 to 24. Find out why. BP_Trooper's default Head must use the 08.05
   beard, eyebrows and dust, including after switching to the test head and back.
2. Your report didn't mention the forearm frames and hip discs. If you haven't done them: keep the 08.04
   steel, bring back about half of the rust and grime they had in 08.03, around the screws, in the inside
   corners and in the grooves, and dull the bright outer ring of the discs a little. Leave the belt clips,
   cuffs and knee guards alone.

PART B. MAKE HIM BEND
Use the 342-bone MetaHuman body skeleton he already has. Don't add, rename or move bones. Work in Blender,
then update the meshes in Unreal. You may change skin weights and add corrective shapes. The A-pose must look
exactly the same as 08.05.
1. First show the problem: test the current weights in the poses listed below, before changing anything.
2. Weights. Cloth and body bend smoothly, with up to 8 influences per point. Use the twist bones in the
   arms and thighs. Hard gear follows one bone at 100%: cuffs, forearm devices, knee guards, waist unit,
   buckles, hip discs, belt clips, knife and pack hardware.
3. Correctives. Fit_Crouch, Fit_Sprint, Fit_Aim and Fit_LookDown each fit one whole pose, so they would pop
   in real animation. Keep them only to compare against. Where weights aren't enough, add small shapes driven
   by the angle of one joint: each shoulder, elbow, hip and knee, left and right separately, plus the neck.
   They must also work in combination.
4. Known problems to fix:
   - Shoulders: a sharp dent beside the chevron when the arms go up, and cloth under the arm that hangs
     like a bag.
   - Aiming: from his left, an oval patch under the armpit looks like an opening in the sleeve. Find out what
     it is and close it.
   - Chevrons: they stay on the outside of the arm as it turns, without twisting or stretching.
   - Crouch: the yellow trouser stripe breaks into a zigzag at the hip.
   - Sprint: the back leg's knee guard stands away from the knee and shows a gap behind it.
5. Add empty sockets to the skeleton: WeaponSocket_R, WeaponSocket_L, and HolsterSocket_R on the outside of
   his right thigh. The original gunmantrooper_ng wears a holstered gauss pistol there. Don't model it now.

SHOW ME
- The default head after switching to the test head and back, front, in neutral, beside 01_Neutral.png.
- One forearm and one hip disc: 08.03 / 08.04 / now.
- A-pose, 08.05 beside 09.01, front and back.
- Before and after, front, side and back, for each pose: arms forward 90 degrees, arms out to the side 90
  degrees, elbows bent 120, forearms turned both ways, deep crouch, sprint, two-handed aim, looking down.
- Close-ups of the shoulder, armpit, elbow, hip stripe and back knee in the worst pose for each.
- A short video moving slowly through all of those poses in Unreal, front and side.
- A list of the correctives you added, and anything still pinching or clipping.
Don't change the shape, UVs, cap position, lights or project settings. If you need to, STOP and ask.
Save everything. STOP and show me.
```

### 8a, second pass. Smooth shoulders in motion (09.01b)

```text
09.01 is approved for the steel, the head fix, the hip stripe, the elbows and the final poses. The shoulders
break while the arms are moving between poses. Fix that before we do the walk. Save it as 09.01b and keep every
earlier version. If C: has under 15 GB free, STOP and tell me.

WHAT I SEE IN Trooper_09_01_Motion.mp4
- 1.3 to 1.8 s, arms rising forward: a sharp peak grows on top of each shoulder, then disappears when the
  arm arrives. It is back from 3.0 to 3.4 s, moving from forward to side, and worse on his right.
- 1.4 to 3.9 s, front view: thin loops of cloth hang under both armpits, with daylight showing through. The
  right one also shows faintly during the aim.
- 3.0 to 3.8 s: the chevrons slide over the top of the shoulder, vanish, and slide back.
The end poses look right, so testing only those hid the problem.

1. FIND THE CAUSE FIRST
   Scrub both arm raises slowly with all correctives off, then on. Tell me which part is at fault:
   - the skin weights,
   - a corrective that starts too early or too late,
   - the forward and side correctives overlapping halfway between them,
   - the MetaHuman body's own shoulder helper bones pushing at the same time as ours, or
   - the upper arm twisting along its length.
2. FIX IT
   - The shoulder must stay smooth at every angle, not only at 90 degrees. Set up shapes or weights for the
     in-between angles too, including diagonals between forward and side.
   - Handle twist separately from raising, so the chevrons stay on the outside of the arm.
   - Let the collarbone rise a little as the arm goes up, as a real shoulder does, if the rig allows it.
   - Keep the sleeve and jacket joined under the arm. No loops, no gaps, no light showing through.
   - Prefer the simplest fix. If fewer correctives work better, use fewer.
3. SMALL REGRESSION
   In the sprint, the yellow stripe above the back knee now has a sharp kink. It was smooth in 08.05.
4. SOCKETS
   My instruction put the sockets on the shared MetaHuman plugin skeleton. An engine update could wipe them, and
   they affect other projects. Move them onto the trooper's own body mesh inside the project as mesh sockets,
   then restore the plugin skeleton from your backup. If that can't work, leave it and tell me why.

SHOW ME
- Stills every 15 degrees, from arms down to 90, front, side and back, for: arms forward, arms to the side,
  and arms diagonal. Then every 15 degrees from forward to side with the arms held at 90.
- The same five moments from the old video, before and after: 1.5, 1.75, 2.0, 3.25 and 3.5 s.
- Armpit close-ups from the front and from below at the worst angle.
- The back knee in the sprint: 08.05 / 09.01 / now.
- A slow video, zoomed in on the chest and shoulders: front, side and back. Raise forward, sweep to the side,
  lower, raise diagonally, then into the aim and back.
- Proof that all three sockets still work, and where they are stored now.
The A-pose must stay exactly the same. Don't change the shape, UVs, bones, cap position, lights or project
settings. If you need to, STOP and ask. Save everything. STOP and show me.
```

### 8b. Walk with the shotgun (09.02)

```text
09.01b is approved for how he bends. This is round 8b: he walks with the shotgun. Save it as 09.02 and keep
every earlier version. If C: has under 15 GB free, STOP and tell me.

FACTS ABOUT THE ORIGINAL WALK
- gunmantrooper has two clips named "Shotgunwalk". Use the common one, clip number 2 counting from 0, weight 5.
  Clip 3 is a rarer, lower walk. Leave it for later.
- Clip 2: 2.44 s, 25 keys per second, loops cleanly.
- Forward travel is on the bone "general", not on the root. It covers 3.73 m, about 1.5 m/s.
- The shotgun is rigidly attached to general_R_Hand. The original has no finger movement.
- He carries it low across his body with both elbows bent. He is not aiming. While walking, the muzzle points
  forward, a little to his left and slightly down, and it sways with his steps.
- While standing in "Shotgunidle", the muzzle points up instead. Use the common one, clip 0: 31 keys at 20 per
  second. The change between the two happens as he starts and stops walking.
- Study both clips yourself before you start. If anything here doesn't match them, the clips are right.

DO
1. Move the walk onto the new skeleton with Unreal's IK Retargeter. The two rigs need matching poses first, so
   pose the original to the new skeleton's reference pose instead of using its curled rest pose.
2. Put forward travel on the root bone. Keep hip sway on the pelvis. Lock the feet to the ground.
3. Follow "Characters and weapons" in AGENTS.md. The shotgun stays its own asset, held by WeaponSocket_R at
   GRIP_R. Use IK to keep the left hand on GRIP_L, with a switch that fades it out.
4. Pose the fingers around the grip and fore-end.
5. Do the original's common Shotgunidle the same way, and blend smoothly between standing and walking.
6. With his arms low, the shoulders look a little padded. The original is broad there too, so keep him broad.
   Compare them side by side while he walks. If his shoulders look wider or puffier than the original's,
   add one small corrective for lowered arms. The A-pose and the raised poses must not change.
Keep the character of the original movement. Fix only what is broken by the higher detail.

SHOW ME
- Video of the walk from the front, side and back, beside the original at the same size and speed.
- Video of idle to walk to idle, in the town at 3 m and 8 m.
- One standing and one walking moment beside the original, front, side and three-quarter, at the same size.
- Close-ups of both hands on the gun, and of the feet touching the ground.
- The shoulders and armpits during the walk, close up, front and back.
- Any place where the feet slide, the loop pops, or the pack, cuffs, gun or knee guards clip.
Don't change the shape, UVs, skeleton, lights or project settings. If you need to, STOP and ask.
Save everything. STOP and show me.
```

### 8b, second pass. Hips, lean and gun carry (09.02b)

```text
09.02 is approved for foot contact, the loop, the hand grip and the shoulders. The hips, the lean and the gun
carry don't match the original yet. Save this round as 09.02b and keep every earlier version. If C: has under
15 GB free, STOP and tell me.

WHAT WENT WRONG
1. BELT SWAY. In the original, "general Pelvis" turns 34 degrees left to right during the walk, but no part of
   the body is attached to that bone. Nobody ever saw it. The original's belt, pouch and hips follow "general
   Spine", which turns only 8 degrees, and the thighs hang from Spine too. We copied the hidden bone onto a
   pelvis that carries the whole belt, so ours swings about 38 degrees.
2. LEAN. The original leans his body forward about 10 degrees while walking. Ours is upright, with his belly
   forward and his arms stretched out in front.
3. GUN. My last prompt was wrong. It said the muzzle points "a little to his left". It points well across his
   body, and he keeps the gun close.

TARGETS, measured from the original clips (walk is clip 2, idle is clip 0)
                                              Walk                 Idle
  Hips and belt, total left-right turn        8 degrees            almost none
  Hips, total front-back tip / side tilt      3 / 2 degrees        almost none
  Chest, total left-right turn                13 degrees           almost none
  Body lean, hips to base of neck             10 forward           upright
  Gun, turned left from straight ahead        57 (49 to 69)        44
  Gun muzzle                                  8 down (0 to 16)     19 up
  Butt / muzzle height from the ground        114 / 102 cm         113 / 142 cm
  Elbows (180 is straight), right / left      94 / 125             94 / 94
  Hands ahead of the shoulders, right / left  19 / 26 cm

DO
1. Drive the new pelvis from "general Spine". Ignore the turning of "general Pelvis". Then solve the legs again,
   keeping the feet exactly as well planted as they are now.
2. Match the lean by bending through the whole spine, not only at the waist. Keep his head up and looking ahead,
   with the original's small looks left and right.
3. Bring the gun in and across his body to match the table. The butt sits beside his right ribs, with both
   elbows bent. If the pouch, waist unit or cuffs get in the way, move the gun the smallest distance that clears
   them, and tell me how far.
4. Stopping now waits up to 2.44 seconds. He should be able to stop on the next footstep, within about 0.6
   seconds, without a pop or a slide.
5. Trousers inside the knee guards: leave them, as long as nothing shows from outside.
Within 3 degrees or 3 cm of the table is close enough. If hitting a number makes him look worse, trust your eye
and tell me.

FIX THE COMPARISON VIDEO
In the side view, the original's body is missing in about two thirds of the frames, and only his gun shows. That
hid the lean. It may be disappearing because its bounds are too small. Look at every view before you send it.

SHOW ME
- The walk beside the original: front, side and back, at real speed, then the side view again at half speed.
- The same table, with our measured numbers beside the targets.
- One frame each at the farthest left and farthest right turn of the hips, front view, both characters.
- Standing, walking and stopping in the town, at 3 m.
- Close-ups of both hands, and of the gun beside the pouch, waist unit and cuffs.
Don't change the shape, UVs, skeleton, weights, lights or project settings. If you need to, STOP and ask.
Save everything. STOP and show me.
```

### 8b, third pass. Match the movement, not the averages (09.02c)

Attach `walk_02b_problems.png`.

```
09.02b is approved for the hips, the belt and the foot planting. The arms, the head and the timing of the body
need another pass. Save this round as 09.02c and keep every earlier version. If C: has under 15 GB free, STOP and
tell me. walk_02b_problems.png is attached. It was measured from your 09.02b video, so its cm are approximate.

WHAT WENT WRONG
Your averages hit my table, but he moves worse than before. My table only gave averages, and an average says
nothing about how he gets from one frame to the next. This time, match the original's whole movement.
1. TWITCH. The gun, both hands and the right forearm hop sideways together, up to about 3 cm in a single frame,
   often back and forth. It happens from 0.64 to 1.08 s and from 1.60 to 2.30 s. The original is smooth there.
   They all hop together, so I suspect the gun is being moved and the arms are following it.
2. RIGHT ELBOW. It is lifted up and out like a wing, with the forearm sloping down to the grip. The original's
   elbow hangs low, about level with the gun.
3. WEIGHT. His body falls into each step 1 to 2 frames too early. At about 1.84 s it drops around 3 cm in one
   frame. The original sinks smoothly and never moves more than about 1.6 cm in a frame.
4. HEAD. The original pushes his head forward and turns it as he walks. Ours stands straight up over the chest,
   roughly 8 cm further back, and moves side to side about half as much. That is most of the missing menace.

FIRST, FIND THE CAUSE OF THE TWITCH
Look at the gun's position relative to the chest, frame by frame. Check for corrections keyed frame by frame to
hit my numbers, clearance nudges away from the pouch and waist unit, elbow direction flipping, and shoulder
corrections switching on and off. Tell me which it was. Remove the cause. Don't hide it with a smoothing filter.

THEN REBUILD THE UPPER BODY FROM THE ORIGINAL CLIP
Use clip 2, all 62 keys, as the source of the movement. Not the averages.
1. GUN. Copy the original gun's movement relative to his chest. If it needs to move to clear the pouch, waist
   unit or cuffs, use ONE fixed offset for the whole walk. Never a different nudge on different frames.
2. HANDS stay locked to GRIP_R and GRIP_L.
3. ELBOWS. Take their direction from the original's elbows, so they swing smoothly and never flip. Averages,
   measured from the shoulder joint and relative to the chest:
                        Out to the side     Below       Ahead
     Right elbow        13.5 (12 to 16)     25          11 cm
     Left elbow         4 (0 to 9)          29          8 cm
   The right upper arm leans about 28 degrees out from straight down. Scale the distances to our arm length and
   keep the 28 degrees. If the elbow and the gun can't both match, keep the elbow low and move the gun.
4. BODY. Use the original's up and down, side to side and front to back movement, on the same frames. He bobs
   about 7 cm, is lowest just after each foot lands (0.16, 0.76, 1.40, 2.00 s) and highest at 0.48, 1.08, 1.72
   and 2.36 s. If a leg runs out of reach, bend the knee more. Never let the body snap down to meet the foot.
5. LEGS. Feet land at 0.12, 0.68, 1.28 and 1.92 s. The knee is already bent about 25 degrees at landing, and the
   back foot swings through quickly. Keep the planted feet as steady as they are now.
6. HEAD AND NECK. I told you to keep his head up. That was too much. Push the neck forward the way the original
   does, about 36 degrees from upright, spread smoothly from the upper spine to the head, with his eyes still
   looking ahead. Bring back the original's head turns, about 34 degrees in total. The collar, beard and cap must
   not clip or stretch.
The original has a few small jerks of its own, mostly in the left arm. Ease those gently. Keep everything else,
including the quick parts. Smooth does not mean soft: he should look like he is walking at someone.

CHECK IT YOURSELF BEFORE YOU SEND IT
- Plot ours over the original, frame by frame: the gun, both hands and both elbows relative to the chest, plus
  body height, both feet and the head turn. The peaks should land within 1 frame of the original.
- Twitch: for the gun, hands and elbows, work out position now, minus twice the last frame, plus the one before.
  The original averages 0.2 to 0.5 cm. Ours should be no higher than the original for each part, with no single
  spike over 1.5 cm.
- Watch the whole loop at half speed, including the point where it repeats.
If the numbers and your eye disagree, trust your eye and tell me.

SHOW ME
- The walk beside the original: front, side and back at real speed, then front AND side at half speed.
- A close-up video of both arms and the gun, ours beside the original, at half speed.
- The plots, with ours and the original on the same axes.
- One front and one side still at 0.16, 0.48, 0.76 and 1.08 s, beside the original.
- One extra still of his face with a slightly lowered brow and a set jaw. Don't add it to the walk yet.
Leave the idle pose alone, but check that he can still start and stop without a pop. Don't change the shape, UVs,
skeleton, weights, lights or project settings. If you need to, STOP and ask.
Save everything. STOP and show me.
```

### 8b, fourth pass. Default expression (09.02d)

The sleeve and elbow parts of this round were removed because they made the upper arm swell. Attach `scowl_reference.png`.

```
HIS DEFAULT FACE
Give him a scowl as his normal expression in the walk and the idle. scowl_reference.png is attached.
- Don't use the 09.02c study. It reads as worried or tired: the inner ends of his eyebrows sit higher than the outer
  ends, the upper lids droop, and nothing pulls together between the brows.
- Use "Brows lowered" from the Expression checks sheet for MHC_Trooper_Head03_07_Brows. Find the control values behind
  that picture. If the same values look different on the current head, find out why and tell me. Check whether the
  controls reach the game rig, and whether the eyebrow hairs still follow the skin. Don't sculpt around the problem.
- It must match the target: the inner ends lower than the outer ends, the brows pulled in toward the nose, a crease
  between them, and the upper lids level and tense. Mouth closed and firm, with no teeth.
- Set it up as one adjustable expression, on top of whatever animation is playing, so later clips can change it.
  It must also work with the Head swap option. Don't sculpt it into the head.
- The eyebrow hairs must move with the skin, at every hair distance level. He should still blink.
- The visor shades his eyes. Show me about 75, 100 and 125 percent of the sheet's values, at 1, 3 and 5 m under the cap.
  Never go past the point where the skin or hairs break. Use 100 in the video.
```

### 8b, fifth pass. Back to the 09.02c arms, with the scowl (09.02e)

```
The 09.02d scowl is approved. The 09.02d arms are rejected: the right upper arm swells into a bulb and shrinks again
during the walk (see arm_02d_problems.png). The last prompt's chevron and elbow instructions caused it. Ignore them.

This round is a rollback, not a repair. Save it as 09.02e and keep every earlier version.
1. ARMS: bring both arms back exactly as they were in 09.02c. That means the sleeve weights, twist setup, corrective
   shapes and MetaHuman's own post-process. Don't keep any arm change from 09.02d, and don't blend the two versions.
2. FACE: keep the 09.02d scowl exactly as it is, at 100 percent, in the walk and the idle, with both heads.
3. CHEVRONS: leave them wherever the 09.02c sleeve puts them. It doesn't matter if they turn with the arm.
4. Change nothing else. If the scowl depends on the 09.02d arm setup, STOP and tell me before working around it.
If C: has under 15 GB free, STOP and tell me.

In AGENTS.md, delete the rule that starts "Check limb roll as well as joint positions" and put this in its place:
- Arm and leg shape comes before decals. A limb must keep its thickness through the whole movement, with no swelling
  or pinching. Never re-weight, re-twist or reshape a limb to fix a badge. If a badge must be fixed, move only the badge.

CHECK: play 09.02c and 09.02e together from the front, both sides and the back. Apart from the face, they must be
identical in every frame. If they aren't, tell me where.

SHOW ME one video: 09.02c, 09.02d and 09.02e side by side, from the front, his right side, his left side and the back,
at real speed, then his right side at half speed. Nothing else is needed. Save everything. STOP and show me.
```

### 8b, sixth pass. Shoulders back in their sockets (09.02f)

Attach `shoulder_slide.png`.

```
Start from 09.02e, which is the 09.02c arms with the approved scowl. If 09.02e doesn't exist yet, make it first. Save
this round as 09.02f and keep every earlier version. If C: has under 15 GB free, STOP and tell me.
shoulder_slide.png is attached. Look at it first.

ONE PROBLEM: both upper arms look dislocated from the shoulders. It is clearest from his left side, at 9.0 s in the
09.02d video. The arm sits too far forward on the chest. It leaves a flat pad of cloth between the arm and the armhole
seam, and a dark hole opens at the back of the armhole when the arm swings forward. The right shoulder does it too.
09.02b didn't have this. It started in 09.02c, when the arms were rebuilt from the original clip.

FIND THE CAUSE FIRST
Compare the collarbone and upper arm bones in 09.02b, 09.02c and the rest pose, on both sides, through all 62 keys.
I suspect the shoulder joints were pulled forward to match the original's proportions, or so the hands could reach the
gun. Check for any sliding or stretching between the collarbone and the upper arm. Tell me what you find.

THEN FIX IT IN THE POSE, NOT IN THE SLEEVE
1. The shoulder joints come first. The upper arm rotates in its socket and never slides away from it. The collarbone may
   rotate a little, as a real one does when someone holds a rifle, but it can't stretch or carry the arm off the chest.
2. If the hands then can't reach, bring the gun closer to his body with one fixed offset for the whole walk. Bend the
   elbows as much as they need. Both hands stay on their grips.
3. The elbow distances I gave you for 09.02c came from the original's body, which has different proportions. Ignore them.
   Keep the elbows low and relaxed, with no chicken wing on the right.
4. Don't change the sleeve weights, twist setup, corrective shapes, skeleton or mesh to hide this. If the pad is still
   there with the shoulder joints in the right place, STOP and show me.
5. Keep the legs, feet, hips, spine, head, timing and scowl as they are.

CHECK BY EYE, NOT BY NUMBERS
Look at all 62 frames from his left and from his right, brightened so the dark cloth is readable. In every frame the arm
must grow out of the armhole like a real shoulder, with no pad behind it and no hole. If even one frame looks
dislocated, it isn't finished.

SHOW ME
- One video, 09.02e beside 09.02f: left side, right side, front and back at real speed, then both sides at half speed.
  Brighten the light on the uniform for this video only, so I can see the shoulders.
- Close-up stills of both shoulders at 0, 0.4, 0.8, 1.2, 1.68 and 2.2 s of the walk.
- What caused it, and how far the gun moved.
Save everything. STOP and show me.
```

### 8c. Loose gear (09.03)

```
The walk, idle and scowl in 09.02f are approved and locked. Save this round as 09.03 and keep every earlier version.
If C: has under 15 GB free, STOP and tell me.

ONE JOB: make the loose gear move a little as he walks.
1. First list the parts that would really hang or flap: the backpack flap, loose strap ends, the pouch flap and
   anything similar. If a part has no loose end in the model, leave it rigid. Don't add new straps.
2. Give those parts light movement. They follow the body with a small delay and settle quickly. Think heavy, worn
   leather: no jiggling, no bouncing, and still within about a second when he stops.
3. The attached end stays fixed. Nothing passes through the body, the arms, the gun or other gear.
4. Use the simplest method that works and tell me which you chose. If a part needs its own bones, keep them on that
   piece of gear. Don't add bones to the shared character skeleton.
5. The belt, cuffs, buckles and hard parts stay exactly as they are.
Don't touch the walk, idle, body, arms, sleeves, weights on the uniform, UVs, lights or project settings. If you need
to, STOP and ask.

CHECK IT YOURSELF: play 09.02f and 09.03 together. Apart from the loose gear, they must be identical. Then start, stop
and turn him sharply ten times, and look for parts that get stuck, stretch or fly out.

SHOW ME
- One video, 09.02f beside 09.03: left side, right side and back at real speed, then the back at half speed.
  Use the brighter light on the uniform.
- A close-up of the backpack flap and straps while he walks, stops and turns.
- GPU and CPU time in the town with four troopers walking, before and after.
Save everything. STOP and show me.
```

### 8d. Put down and pick up (09.04)

```
09.03 is approved. Save this round as 09.04 and keep every earlier version. If C: has under 15 GB free, STOP and tell me.

ONE JOB: prove he can put the shotgun down and pick it up again. This is a rough test of the attachment, not a finished
animation. The original has no clip for it. For the crouch, use its duck_idle and ducktoidle clips (15 to 17) as the guide.
1. GROUND. He crouches, lays the shotgun on its side, lets go and stands up. The gun stays where he left it. Then he
   crouches, takes hold of it again and stands up into his idle.
2. TABLE. The same on a plain table about 0.9 m high, bending only as much as he needs to.
3. ANY WEAPON. Repeat the ground test with a plain box of a different size, with its own GRIP_R and GRIP_L, and no
   changes to the character.
At the moment he lets go, the gun changes from held to loose without jumping, turning or changing size. On pick-up, his
hands go to the grips. The gun doesn't fly to his hands.

HIS BODY STILL HAS TO LOOK REAL
- The shoulders stay in their sockets, as in 09.02f. If he can't reach, bend the knees, hips and back more, or put the
  gun closer to his feet.
- Both feet stay planted, and the knees point the same way as the feet.
- If the sleeves, trousers or gear look bad in the crouch, show me. Don't fix the mesh or weights in this round.
Don't change the walk, idle, mesh, weights, shared skeleton, UVs, lights or project settings. If you need to, STOP and ask.

CHECK BY EYE: go through both sides, brightened, and look for dislocated shoulders, twisted wrists, fingers passing
through the gun, and the gun sinking into the ground or floating above it.

SHOW ME
- Video of the ground, table and box tests from the front, left and right, at real speed.
- The frames just before, at and just after he lets go and takes hold, close up.
- A list of anything that looks wrong in the crouch, with a still of each.
Save everything. STOP and show me.
```

### 8e. Showpiece: original beside remake

Run this once 8d is approved.

```
ONE JOB: make a showpiece of the original trooper and ours: a video of them walking side by side, and a set of matching
stills. This is for showing people, not for checking faults. Use the latest approved trooper, and don't change him or his animation in any way.
If C: has under 15 GB free, STOP and tell me.

SETUP
1. Make a new level, L_Showpiece, so nothing else in the project changes. Plain dark gray backdrop and floor, with soft
   studio light bright enough to read the folds and leather of his dark uniform. Don't light the two differently.
2. Original on the left, ours on the right. Same height, same camera, same light, and the same walk in step from the
   first frame. Both walk in place with their feet on the floor.
3. Show the original honestly, with its own model, textures and shotgun. Don't smooth it, sharpen it or make it worse.
4. Small, plain labels at the bottom: "Original, 2000" and "Remake". No other text, logos or music.

SHOTS, about 30 seconds in total, with whole walk loops so nothing jumps
1. Both, full body, from the front at a slight angle.
2. Both, full body, from his left side.
3. The camera stays still while both turn once on the spot, slowly and smoothly, in step with each other.
4. Both from the waist up, close enough to see the face, chest and gun.
5. One trooper in the middle, front at a slight angle. A thin vertical line moves slowly across him and turns the
   original into ours, in the same pose at the same moment.

QUALITY: video at 1920x1080, 60 frames a second, rendered with the best offline settings that finish in a reasonable time. No
flicker in the hair, no shimmering, no hard cut in the middle of a step.

COMPARISON STILLS, 3840x2160 PNG
Each still shows the original on the left and ours on the right, in the same pose, at the same size, with the same camera
and light. Same small labels as the video.
1. Full body, standing in the idle: front, front at a slight angle, left side, right side and back.
2. Full body, mid-stride: front at a slight angle and left side, at the same moment of the walk.
3. Close-ups: face and cap, chest and medals, sleeve badge and cuff, belt and pouches, backpack, boots, and shotgun.
Line up the close-ups on the same feature in both. If the original has only a painted-on version of a part, show it
as it is.
4. One overview image with all of the full-body pairs in a neat grid.

CHECK IT YOURSELF: watch the video from start to finish. Look for feet sliding or floating, the two drifting out of step, parts
cut off by the frame, and labels covering anything.
Then look at every still at full size, and check that each pair matches in pose, size and angle.

SHOW ME
- The finished video, under 100 MB, plus shot 5 as its own short clip.
- All the comparison stills, plus one of shot 5 with the line halfway across.
Keep L_Showpiece and its cameras set up so the next character can be dropped in.
Save everything. STOP and show me.
```

---

## 9. In-engine match

```text
GOAL
Judge the finished trooper in Unreal against the quality of concept_town.png.

DO
- Place him in L_Look_Town where the gunman stands, holding the shotgun, with the camera from the image.
- Put the screenshot beside concept_town.png at the same size. Compare the quality of the materials,
  silhouette, folds and wear, not the costume. They are different characters.
- List the five things that most clearly say "game model" and not "concept art". Fix them in order and
  repeat, up to five rounds.
- If a problem comes from the lighting, say so and leave the character alone.
- Place four copies in a loose wedge, [5 m] apart. Report frame time, and make LODs that hold up
  at 10 m, 25 m and 50 m.

DONE WHEN
- He is recognizable beside trooper_front.png in silhouette, colors and insignia.
- He holds up at 1 m in both L_Look_Town and L_Look_Neutral.
- Remaining problems are listed, each with a reason and a suggested owner: Astra, me, or another tool.
```

---

## Critic prompt (use in a fresh chat)

```text
You are reviewing a game character. Image 1 is the quality target. Image 2 is the original
low-poly design. Image 3 is the current remake.

Do not praise it and do not suggest a redesign. List up to ten specific faults, worst first. For each,
name the body part, what is wrong, and what a correct version would look like. Then list any design
feature in image 2 that is missing or wrong in image 3.
```
