# assets/

Source-of-truth layout for game assets. **Binary files are not committed** (see `.gitignore`);
only the manifest in `manifest/` is. Upload binaries to the CDN bucket or Firebase Storage
(`game-assets/…`) using the same relative paths.

```
vehicles/{aircraft,tanks,helicopters,naval,submarines}
weapons/  maps/  environments/  characters/  animations/
textures/  audio/  ui/  effects/
manifest/   asset-manifest.schema.json, assets.example.json
```

Every asset needs a manifest entry with a recorded licence before it is used. See `docs/ASSET_GUIDELINES.md`.
