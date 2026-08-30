# Executive pitch page

`energy-without-meters.html` is a standalone, self-contained HTML page built for pitching the
building energy prediction project to an executive audience. It is not part of the Flask website
(`website/`) and has no dependency on the saved models or datasets — it's a static summary of
results already produced by the project.

**Live hosted version:** https://claude.ai/code/artifact/28eeebad-1e46-4167-88a3-b8926ab03f4a

Content is sourced from `completed/final report.docx` (Fig. 10 — the five-fold cross-validated R²
comparison across model architectures for RECS 2020 and CBECS 2012) and `backend.py`'s choice of
the MLP models (`recs20.h5`, `cbecs12.h5`) as the ones actually deployed on the website.

To edit: open `energy-without-meters.html` directly in a browser to preview, or re-publish it as
an Artifact via Claude Code to get a shareable hosted link and redeploy the same URL on future
edits.
