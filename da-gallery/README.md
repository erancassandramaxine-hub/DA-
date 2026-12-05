# DA Design Gallery

Eight selected comparisons, with the original DA page on the left and the redesigned page on the right. Each pair has a specific title, explanation and original-size PNG links.

Open dist/index.html or use the workspace preview server.

## Host on Vercel

In the GitHub repository `erancassandramaxine-hub/DA-`, select `da-gallery` as
the **Root Directory** and **Other** as the **Framework Preset**.
`vercel.json` already sets **Output Directory** to `dist` and skips both
installation and building. No dependencies or environment variables are required.
Click **Deploy**, or redeploy after saving these settings on an existing project.

Only the contents of `dist` are published: the gallery, local fonts, and all
16 screenshots. Keep `dist` tracked in Git; deployment uses these ready-made
files and does not run the curation script or require the sibling portal.

To rebuild the selected set from the full screenshot archive, run node scripts/curate-gallery.mjs. The full archive is preserved in ../da-prototype/screenshots.
