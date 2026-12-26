# Covers

The 3D covers are rendered with Blender (the `bpy` Python package). `screens/` holds the pages shown on the devices, `scene.py` builds and renders each scene, and `post.py` fades the shadow at the edges and saves the WebP for `public/covers/`. The paths in `scene.py` point to the folder it was last run in.
