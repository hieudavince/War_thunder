# Asset import guidelines

## Rules

1. **Licence first.** No asset enters the repo manifest without a recorded licence, source URL and attribution text
   (if required). Acceptable: CC0, CC-BY (with credit), or a paid licence that allows commercial game use.
   Not acceptable: non-commercial (CC-BY-NC), no-derivatives (CC-BY-ND) if edits are needed, "free for personal use",
   ripped game assets, or anything with unclear provenance.
2. **Real-world designs.** Historical vehicles may carry trademark or design rights (e.g. manufacturer names, insignia).
   This project uses fictional names and designations; keep imported model names and decals consistent with that.
3. **Binaries stay out of git.** Upload to the CDN bucket or Firebase Storage `game-assets/` with the same relative path as `file` in the manifest.
4. **One manifest entry per file**, validated against `assets/manifest/asset-manifest.schema.json`.

## Formats and conventions

| Type | Preferred | Also accepted | Notes |
| --- | --- | --- | --- |
| Models | GLB (glTF 2.0) | glTF, FBX, OBJ | Convert FBX/OBJ to GLB during import. Y-up, metres, origin at centre of ground contact. |
| Textures | KTX2 (Basis) for runtime | PNG, JPG sources | PBR set: albedo, normal (OpenGL), metallic, roughness, AO. Power-of-two sizes. |
| LODs | `*_lod0.glb … *_lodN.glb` | — | Record each level in `lods`. |
| Animation | Embedded in GLB or separate GLB | FBX | List clip names in `animations`. |
| Audio | OGG (loops, effects) | WAV sources, MP3 | Record loudness-normalised files. |

## Naming

`<category>/<faction-or-neutral>/<asset-id>[_lodN].<ext>` e.g. `vehicles/tanks/vlg-mbt72-gromoboy_lod0.glb`.
Asset IDs are lowercase kebab-case and are referenced from `Vehicle.assetId`, `GameMap.assetId` and so on.

## Import checklist

- [ ] Licence checked and recorded (`license`, `licenseUrl`, `commercialUseAllowed`)
- [ ] Credit added to `assets/LICENSES.md` if attribution is required
- [ ] Polygon count and texture resolution recorded
- [ ] LODs generated for anything seen at distance
- [ ] Optimisation status set (`raw → cleaned → optimized → production-ready`)
- [ ] Manifest entry validates against the schema
- [ ] Binary uploaded to storage under the same relative path
