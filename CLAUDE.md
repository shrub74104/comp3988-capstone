# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

Research + website project (COMP3988 capstone, team FR10_04_P34) on predicting building energy
consumption from survey data. It compares model architectures trained on public building-energy
surveys (RECS, CBECS), tests whether merging datasets by common features hurts accuracy, and tests
whether an NLP encoder (DistilBERT) can let a model use survey columns that don't line up across
datasets. The website is the applied output: a form-driven energy prediction demo backed by the
best-performing trained models.

A submission-archive snapshot of this repo (final reports, presentations, recordings, and a copy
of `website/`) lives at `../capstone`, which is not itself a git repo — this (`comp3988`) is the
real repo with history; treat it as the source of truth.

## System / environment

Developed under WSL2, Python 3.10, TensorFlow 2.16.1, NumPy 1.26.4, Pandas 2.2.1. No
`requirements.txt` — install as needed:

```shell
pip install pandas numpy tensorflow scikit-learn flask flask-cors
```

Notebooks can be memory- and time-heavy; the kernel may crash on a full "run all" — prefer running
section by section (Ctrl+Enter) when iterating.

## Running the website

```shell
cd website
python backend.py
```

Then visit `http://localhost:5000`. `website/backend.py` loads `models/saved_models/recs20.h5` and
`models/saved_models/cbecs12.h5` (paths relative to `website/`, i.e. `../models/saved_models/...`),
and re-derives `StandardScaler`s and per-column default values from `datasets/recs2020_public_v7.csv`
and `datasets/2012_public_use_data_aug2016.csv` at import time — so both `datasets/` and
`models/saved_models/` must be populated before the server will start.

Two prediction endpoints, `POST /api/predict/residential` and `POST /api/predict/commercial`, each
map a small set of human-readable JSON fields (e.g. `sqft`, `yearMadeRange`, `wallType`) onto the
much larger raw survey column set, overlay them onto the precomputed per-column defaults (any field
not sent by the client keeps the dataset mean), scale with the fitted `StandardScaler`, run the
model, inverse-scale, and return one target value as JSON (`KWH` for residential, `ELCNS` for
commercial). Unit conversions happen inline (sqft m²→ft² via `*10.764`, degree-days→hours via
`*24`) — if you touch these mappings, keep the conversions and exact survey column names (`TYPEHUQ`,
`HDD65`, `PBA`, etc.) in sync with the codebooks in `datasets/*microdata_codebook.xlsx`.

Page routes (`/`, `/about`, `/donate`, `/faq`, `/legal`) render `website/templates/*.html`. Those
templates load `static/navbar.html` and `static/footer.html` client-side via `fetch()` in
`static/file/app.js` — not server-side includes. All frontend logic (residential/commercial mode
toggle, preset storage in `localStorage`, Chart.js bar charts, calling the two `/api/predict/*`
endpoints) lives in `static/file/app.js`.

## Model / notebook pipeline (`models/`)

- `customModels.py` — shared model builders and utilities used across the notebooks: `linear()`
  (an MLP with BatchNorm/Dropout blocks) and `transformer()` (a small stack of custom
  `TransformerBlock` layers over the tabular input), plus the shared `r_squared` Keras metric and a
  `LearningRecorder` callback that captures per-epoch MAE/R² history for plotting.
- `final.ipynb` — base models (train/plot functions, cross-validation) for the RECS and CBECS
  datasets in their original (non-transformed) form.
- `final_oh.ipynb` — like `final.ipynb`, plus one-hot encoding per the codebook and cross-validation
  for the CBECS one-hot models.
- `final_string.ipynb` — builds on `final_oh.ipynb`, adding DistilBERT-based encoding and
  cross-validation for the CBECS DistilBERT models.
- `comparisons.ipynb` — trains all model variants once and produces the comparison plots (outputs
  land in `../plots/`).
- `merger.ipynb` — merges datasets by common features and specifically checks for data leakage
  introduced by the merge.
- `data_viewer.ipynb` — exploratory inspection of the datasets.
- `unused models/` — earlier experiments/architectures that were tried and dropped; not part of the
  current pipeline, kept for reference only.
- `saved_models/*.h5` — the trained models `website/backend.py` actually loads
  (`recs20.h5`, `cbecs12.h5`); `recs15.h5` and `cbecs18.h5` are earlier-dataset-year variants not
  currently wired into the website.

`data vis/visualisations.ipynb` produces the summary/normalized-data plots checked into `data vis/`.

## Datasets (`datasets/`)

Raw survey CSVs (RECS 2015/2020, CBECS 2012/2018) plus their microdata codebooks (`.xlsx`) that map
numeric-coded columns to their meanings — consult these codebooks, not the notebooks, when adding or
reinterpreting a survey field.

## Administration

`user_stories/`, `meeting_mins/` (client/group/tutor meetings), `roles/roles.md`, and the deed
polls / group contract are process records for the unit, not code — consult them for project
history/decisions but don't treat them as living documentation to keep in sync with code changes.
