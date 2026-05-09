#!/bin/bash

echo "Checking and creating folder structure..."

# -----------------------------
# Create directories if missing
# -----------------------------

DIRS=(
  "src/app/api"
  "src/app/portfolio"
  "src/app/quiz"
  "src/app/services"
  "src/app/blog"
  "src/components/home"
  "src/components/quiz"
  "src/components/portfolio"
  "src/components/shared"
  "src/components/ui"
  "src/lib"
  "src/styles"
  "src/hooks"
  "src/types"
)

for dir in "${DIRS[@]}"; do
  if [ -d "$dir" ]; then
    echo "[EXISTS] Directory: $dir"
  else
    mkdir -p "$dir"
    echo "[CREATED] Directory: $dir"
  fi
done

# -----------------------------
# Create files if missing
# -----------------------------

FILES=(
  "src/app/globals.css"
  "src/app/layout.tsx"
  "src/app/page.tsx"
  "src/lib/supabase.ts"
  "src/lib/openai.ts"
  "src/lib/utils.ts"
  "src/lib/constants.ts"
)

for file in "${FILES[@]}"; do
  if [ -f "$file" ]; then
    echo "[EXISTS] File: $file"
  else
    touch "$file"
    echo "[CREATED] File: $file"
  fi
done

echo ""
echo "Done."#!/bin/bash

echo "Checking and creating folder structure..."

# -----------------------------
# Create directories if missing
# -----------------------------

DIRS=(
  "src/app/api"
  "src/app/portfolio"
  "src/app/quiz"
  "src/app/services"
  "src/app/blog"
  "src/components/home"
  "src/components/quiz"
  "src/components/portfolio"
  "src/components/shared"
  "src/components/ui"
  "src/lib"
  "src/styles"
  "src/hooks"
  "src/types"
)

for dir in "${DIRS[@]}"; do
  if [ -d "$dir" ]; then
    echo "[EXISTS] Directory: $dir"
  else
    mkdir -p "$dir"
    echo "[CREATED] Directory: $dir"
  fi
done

# -----------------------------
# Create files if missing
# -----------------------------

FILES=(
  "src/app/globals.css"
  "src/app/layout.tsx"
  "src/app/page.tsx"
  "src/lib/supabase.ts"
  "src/lib/openai.ts"
  "src/lib/utils.ts"
  "src/lib/constants.ts"
)

for file in "${FILES[@]}"; do
  if [ -f "$file" ]; then
    echo "[EXISTS] File: $file"
  else
    touch "$file"
    echo "[CREATED] File: $file"
  fi
done

echo ""
echo "Done."