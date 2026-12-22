<p align="center">
  <a href="https://allkure.org/studio/">
    <img src="docs/assets/allkure_logo.png" alt="ALLKURE" height="44" />
  </a>
</p>

<h1 align="center">GlueEngine Studio</h1>

<p align="center">
  Interactive 3D structural viewer for published <strong>BioEmu-2</strong> ternary molecular glue calibration benchmarks, explicit-solvent MD, and alchemical FEP resistance maps.
</p>

<p align="center">
  <a href="https://allkure.org/studio/"><img src="https://img.shields.io/badge/Live_Studio-allkure.org%2Fstudio-1D8F7C?style=for-the-badge" alt="Live Studio" /></a>
  <a href="https://arxiv.org/abs/2612.09095"><img src="https://img.shields.io/badge/Preprint-arXiv:2612.09095-7E57A6?style=for-the-badge" alt="Preprint" /></a>
  <a href="https://github.com/allkure/glueemu"><img src="https://img.shields.io/badge/Pipeline-allkure%2Fglueemu-0F172A?style=for-the-badge" alt="GlueEmu" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-E85D3F?style=for-the-badge" alt="MIT License" /></a>
</p>

<br />

### Pipeline

<p align="center">
  <img src="docs/assets/pipeline.svg" alt="BioEmu-2 + OpenMM/OpenFE to GlueEngine Studio Pipeline" width="96%" />
</p>

<br />

### Published Calibration Benchmarks Included

| Category | Systems Included | Highlights |
| :--- | :--- | :--- |
| **Clinical & Reference Glues** | `ALK (9XZG · TRI-611)`, `IKZF1 (6H0F · Pomalidomide)` | Phase 1/2 & FDA-approved CRBN ternary controls, GluePCA DMS |
| **Scale & Chiral Anchors** | `CDK12 (6TD3 · (R)-CR8)`, `ENL (9DUR · (S)-dHTC1)` | `(R)-CR8` vs Roscovitine (`ΔΔG −7.1 kcal/mol`), SuFEx chiral MD control |
| **Alchemical FEP DMS Benchmarks** | `GSPT1 (5HXB · CC-885)`, `BRD4 (5T35 · MZ1)`, `SMARCA2 (6HAX · ACBI1)` | Hanzl/Ciulli/Winter DMS FEP (`E377K`, `N351M`, `VHL R69Q` opposite-sign flip) |

> **Proprietary Therapeutic Programs:** Novel ALLKURE oncology molecular glue & degrader candidates (3D poses, SMILES, explicit-water MD, and alchemical cooperativity dossiers) are **not** hosted publicly and are shared with academic and industrial partners strictly under Mutual CDA.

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
  <sub>Built by <a href="https://allkure.org">ALLKURE</a> (Rome, Italy) · Powered by <a href="https://arxiv.org/abs/2611.27924">BioEmu-2</a>, <a href="https://openmm.org">OpenMM</a>, <a href="https://openfree.energy">OpenFE</a> &amp; <a href="https://3dmol.csb.pitt.edu">3Dmol.js</a></sub>
</p>
