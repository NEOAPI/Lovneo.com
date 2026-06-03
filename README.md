# LOVNEO React Dist Version

This folder keeps the React/Vite static build version of the LOVNEO website.

## Contents

- `dist/` - extracted production static build.
- `dist.zip` - original React dist archive.
- `lovneo-website.zip` - additional archive copy of the same static build.
- `index.html` - original Vite entry file kept for reference.

## Preview

```bash
cd dist
python -m http.server 4174 --bind 127.0.0.1
```

Then open `http://127.0.0.1:4174/`.
