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

## 8. Rig and walk

```text
GOAL
Put the new trooper on [the MetaHuman skeleton from prompt 3b] and carry over the original walk.

FACTS ABOUT THE ORIGINAL WALK
- Clip "Shotgunwalk": 2.44 s, 25 keys per second, loops cleanly.
- Forward travel is on the bone "general", not on the root. It covers 3.73 m, about 1.5 m/s.
- Every vertex follows exactly one bone. Do not copy those weights.
- The shotgun is rigidly attached to general_R_Hand.

DO
- Skin cloth and body smoothly, with up to 8 influences. Use the skeleton's twist bones
  in the arms and thighs. If it has none, tell me before adding any. Weight hard gear 100% to one bone.
- The current correctives (Fit_Crouch, Fit_Sprint, Fit_Aim, Fit_LookDown) each fit one whole pose, so
  they would pop or misfit in real animation. Keep them only as targets to compare against. Improve the
  weights first. Then add small correctives per joint, driven by that joint's angle: each hip, knee,
  shoulder and elbow, left and right separately, plus the neck. The waist unit and other rigid gear must
  stay solid with any mix of them.
- The sleeve chevrons must stay on the outside of the arm as it turns, without twisting or stretching.
- Fix the shoulders when the arms are raised. A sharp dent forms on top of the shoulder beside the
  chevron, and the cloth under the arm hangs like a bag. Fix the weights first. If that isn't enough,
  add corrective shapes for arms raised to the side and arms forward. The A-pose must not change.
- Fix the knees and hips too. In the crouch, the yellow trouser stripe breaks into a zigzag at the hip.
  In the sprint, the back leg's knee guard stands away from the knee and shows an open gap behind it.
- Attach the shotgun through a hand socket, using GRIP_R. Use IK to keep the left hand on GRIP_L.
- Retarget the walk with Unreal's IK Retargeter. The two rigs need matching poses first, so pose the
  original to the new skeleton's reference pose instead of using its curled rest pose.
- Move forward travel onto the root bone. Keep hip sway on the pelvis.
- Pose the fingers around the grip and fore-end. The original has none.
- Add light physics to the backpack flap, loose straps and pouch.

CHECK
- Export a video of the walk from the front, side and back, beside the original.
- Feet do not slide. Shoulders, elbows and knees do not pinch, including in the two-handed aim. The pack, cuffs and knee guards do not clip.
- The loop has no pop at the seam.
STOP and show me.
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
