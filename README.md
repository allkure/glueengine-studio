<p align="center">
  <a href="https://allkure.org/studio/">
    <img src="docs/assets/allkure_logo.png" alt="ALLKURE" height="44" />
  </a>
</p>

<h1 align="center">GlueEngine Studio</h1>

<p align="center">
  Interactive 3D structural viewer for <strong>BioEmu-2</strong> ternary molecular glues, explicit-solvent MD, and alchemical FEP resistance maps.
</p>

<p align="center">
  <a href="https://allkure.org/studio/"><img src="https://img.shields.io/badge/Live_Studio-allkure.org%2Fstudio-1D8F7C?style=for-the-badge" alt="Live Studio" /></a>
  <a href="https://arxiv.org/abs/2612.09095"><img src="https://img.shields.io/badge/Preprint-arXiv:2612.09095-7E57A6?style=for-the-badge" alt="Preprint" /></a>
  <a href="https://github.com/allkure/glueemu"><img src="https://img.shields.io/badge/Pipeline-allkure%2Fglueemu-0F172A?style=for-the-badge" alt="GlueEmu" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-E85D3F?style=for-the-badge" alt="MIT License" /></a>
</p>

<br />

<p align="center">
  <a href="https://allkure.org/studio/">
    <img src="docs/assets/hero_showcase.png" alt="GlueEngine Studio — 4-Pane Live Showcase" width="100%" />
  </a>
</p>

<br />

### Interactive Pocket & Transfer Views

<table>
  <tr>
    <td width="50%" align="center">
      <a href="https://allkure.org/studio/">
        <img src="docs/assets/demo_alk_fep_atoms.png" alt="ALK–CRBN ATP-Pocket HREX-MBAR FEP in Atoms mode" width="100%" />
      </a>
      <br />
      <sub><strong>ALK → CRBN · Live FEP in <code>Atoms</code> Mode</strong><br />L1196M tolerant (0.0) · L1198F escape (+4.7) · G1202R (+2.8)</sub>
    </td>
    <td width="50%" align="center">
      <a href="https://allkure.org/studio/">
        <img src="docs/assets/demo_metex14_cbl_4a4c.png" alt="METex14 to c-Cbl–UbcH5B 4A4C transfer geometry" width="100%" />
      </a>
      <br />
      <sub><strong>METex14 → c-Cbl · <code>4A4C</code> Holo-E2 Reach</strong><br />R294 anchor (−45.5) · K1101/K1102 at 26.7–29.9 Å to UbcH5B Cys85</sub>
    </td>
  </tr>
</table>

<br />

### Pipeline

<p align="center">
  <img src="docs/assets/pipeline.svg" alt="BioEmu-2 + OpenMM/OpenFE to GlueEngine Studio Pipeline" width="96%" />
</p>

<br />

### What's Inside

| Tier / Category | Systems Included | Highlights |
| :--- | :--- | :--- |
| **`✦ In Silico Validated`** | `ALK → CRBN`, `c-MET → CRBN` | 3×10 ns post-MD PDBs, `< 5 kcal/mol` relaxed strain, 0 DDB1 clashes, live ATP-pocket FEP & 2D chemistry |
| **`✦ Mechanistic Candidate`** | `METex14 → c-Cbl` (`4A4C`) | 4-chain holo `pY371-c-Cbl–UbcH5B` complex, zero E2 clashes, native `pY1003` degron restoration |
| **`✦ Exploratory`** | `KRAS G12D`, VHL / c-Cbl backups | Initial 2×5 ns BioEmu-2 screens (KRAS flagged pending explicit `GDP+Mg²⁺` & paralog checks) |
| **External Benchmarks** | `CDK12 (6TD3)`, `ENL (9DUR)`, `GSPT1 (5HXB)`, `VHL (5T35/6HAX)`, `ALK (9XZG)`, `IKZF1 (6H0F)` | `(R)-CR8`, `(S)-dHTC1`, Hanzl/Ciulli/Winter DMS FEP (`E377K`, `N351M`, `VHL R69Q` flip) |

<br />

### Run Locally

Pure static HTML/JS/WebGL (`3Dmol.js`) — zero build step, zero backend required:

```bash
git clone https://github.com/allkure/glueengine-studio.git
cd glueengine-studio
python3 -m http.server 8791
# Open http://localhost:8791
```

<p align="center">
  <sub>Built by <a href="https://allkure.org">ALLKURE ETS</a> (Rome, Italy) · Powered by <a href="https://arxiv.org/abs/2611.27924">BioEmu-2</a>, <a href="https://openmm.org">OpenMM</a>, <a href="https://openfree.energy">OpenFE</a> &amp; <a href="https://3dmol.csb.pitt.edu">3Dmol.js</a></sub>
</p>
