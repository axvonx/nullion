# Scope: Name a 3D model file format
id: 3d-model-file-format · by: claude (draft: the owner may veto any line)

A named file format that stores 3D geometry, scenes or animation data, whether it is a plain mesh format, a full scene interchange format, or a format for skeletal or baked animation. It covers formats from the early web and games era through current industry exchange formats, including formats tied to a single vendor or tool. The prompt asks for the format itself, not the software that reads or writes it.

## Sub-kinds
- mesh and solid geometry: OBJ, STL, PLY, 3MF, AMF (vertices, faces and print geometry, with little or no scene data)
- scene interchange: glTF, COLLADA, USD, X3D, VRML (scene graphs with materials, lights and cameras)
- proprietary exchange: FBX, 3DS, LWO, XSI (rigged and animated scenes from modelling tools)
- animation and motion data: BVH, MD2, MD3, MD5MESH, IQM, Alembic (motion capture, frame and skeletal animation, baked animated geometry)

## In
- Any named format whose main purpose is storing geometry, scenes or animation, from any era or vendor.
- Formats known by file extension or by format name when that is how people refer to them (OBJ, glTF).
- Formats documented as belonging to an engine or game, when they store model or animation data (MD2, IQM).

## Out
- Modelling, rendering, viewing or editing programs (Blender, Maya, 3ds Max, SketchUp), even when people name them by their file type.
- Image and texture formats (PNG, JPEG, DDS, KTX), unless the format also stores geometry.
- Archive and container formats that hold assets without describing 3D data (WAD, PAK).
- 3D printer toolpath and machine instruction files (G-code).
- API calls, data structures and class names (vertex buffer, scene graph node).

## Examples
- off-by-one: OBJ, STL, glTF, FBX, COLLADA
- npe: PLY, 3DS, VRML, X3D, BVH
- leak: MD2, MD3, USD, Alembic, 3MF
- race: AMF, MD5MESH, IQM, LWO, XSI
- heisenbug: PMX, NDO, 3DMF
