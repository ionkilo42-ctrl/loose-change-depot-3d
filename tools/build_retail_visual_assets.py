"""Build the shared commercial troffer and a matching retail reflection probe.

Run with Blender 5.x in background mode. Geometry is authored in the game's
foot-sized scene units so the exported GLB can be instanced without rescaling.
"""
from pathlib import Path
import bpy
import math

ROOT = Path(__file__).resolve().parents[1]
TROFFER_OUT = ROOT / "src/models/lighting/retail-troffer.glb"
ENV_OUT = ROOT / "src/assets/materials/retail-environment.jpg"


def clear_scene():
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    for block in bpy.data.materials:
        bpy.data.materials.remove(block)


def material(name, color, roughness=0.7, metallic=0.0, emission=None):
    m = bpy.data.materials.new(name)
    m.diffuse_color = (*color, 1)
    m.use_nodes = True
    bsdf = m.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*color, 1)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    if emission:
        bsdf.inputs["Emission Color"].default_value = (*emission[0], 1)
        bsdf.inputs["Emission Strength"].default_value = emission[1]
    return m


def cube(name, dimensions, location, mat, bevel=0.0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=location)
    ob = bpy.context.object
    ob.name = name
    ob.dimensions = dimensions
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    ob.data.materials.append(mat)
    if bevel:
        mod = ob.modifiers.new("Small formed edges", "BEVEL")
        mod.width = bevel
        mod.segments = 2
        bpy.context.view_layer.objects.active = ob
        bpy.ops.object.modifier_apply(modifier=mod.name)
    return ob


def build_troffer():
    clear_scene()
    housing = material("Powder-coated steel housing", (0.70, 0.73, 0.74), 0.58, 0.18)
    lens = material("Opal LED diffuser", (0.82, 0.79, 0.69), 0.42, 0.0,
                    ((1.0, 0.91, 0.74), 0.32))
    pieces = []
    # Low-profile 8 ft strip: 5.5 in wide, 1.7 in deep, with an inset lens.
    pieces.append(cube("Formed housing", (0.46, 7.55, 0.10), (0, 0, 0), housing, 0.018))
    for sx in (-1, 1):
        pieces.append(cube("Rolled side rail", (0.045, 7.40, 0.045),
                           (sx * 0.205, 0, -0.057), housing, 0.012))
        pieces.append(cube("Lens retainer", (0.018, 7.25, 0.018),
                           (sx * 0.157, 0, -0.061), housing, 0.006))
    for sy in (-1, 1):
        pieces.append(cube("End cap", (0.45, 0.10, 0.075),
                           (0, sy * 3.70, -0.047), housing, 0.012))
    # Opal diffuser sits below the reflector, visible from the sales floor.
    pieces.append(cube("Opal diffuser", (0.285, 7.18, 0.010), (0, 0, -0.057), lens, 0.006))
    # Fine longitudinal lens ribs catch the light without a high-poly lens.
    for sx in (-0.075, 0, 0.075):
        pieces.append(cube("Diffuser rib", (0.006, 7.10, 0.004),
                           (sx, 0, -0.065), lens, 0.0015))
    # Four short threaded hangers place the fixture just below the ceiling.
    for sx in (-0.165, 0.165):
        for sy in (-2.65, 2.65):
            pieces.append(cube("Short suspension rod", (0.018, 0.018, 0.25),
                               (sx, sy, 0.175), housing, 0.003))

    bpy.ops.object.select_all(action="DESELECT")
    for ob in pieces:
        ob.select_set(True)
    bpy.context.view_layer.objects.active = pieces[0]
    bpy.ops.object.join()
    troffer = bpy.context.object
    troffer.name = "Retail 8 ft LED strip troffer"
    # Smooth only the small bevels; preserve crisp sheet-metal edges.
    for poly in troffer.data.polygons:
        poly.use_smooth = False
    TROFFER_OUT.parent.mkdir(parents=True, exist_ok=True)
    bpy.ops.export_scene.gltf(filepath=str(TROFFER_OUT), export_format="GLB",
                              export_apply=True, export_animations=False,
                              export_yup=True, export_materials="EXPORT")


def build_environment():
    clear_scene()
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.samples = 12
    scene.cycles.use_denoising = True
    scene.render.resolution_x = 1024
    scene.render.resolution_y = 512
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "JPEG"
    scene.render.image_settings.quality = 92
    scene.render.film_transparent = False
    scene.view_settings.view_transform = "Standard"
    scene.view_settings.look = "None"
    scene.view_settings.exposure = 0
    scene.view_settings.gamma = 1
    world = bpy.data.worlds.new("Neutral retail room fill")
    scene.world = world
    world.use_nodes = True
    world.node_tree.nodes["Background"].inputs["Color"].default_value = (0.42, 0.43, 0.42, 1)
    world.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.18

    ceiling = material("Acoustic ceiling", (0.76, 0.77, 0.75), 0.92)
    wall = material("Warm white drywall", (0.68, 0.67, 0.63), 0.92)
    floor = material("Neutral sealed concrete", (0.37, 0.38, 0.37), 0.80)
    shelf = material("Retail steel shelf", (0.38, 0.42, 0.45), 0.68, 0.12)
    carton = material("Printed cartons", (0.63, 0.47, 0.27), 0.82)
    colors = [material("Pack color %d" % i, c, 0.72) for i, c in enumerate(
        [(0.72, 0.10, 0.08), (0.04, 0.25, 0.55), (0.86, 0.56, 0.08),
         (0.16, 0.43, 0.19), (0.70, 0.66, 0.57), (0.36, 0.18, 0.45)])]
    diffuser = material("4000K broad LED diffuser", (0.82, 0.79, 0.70), 0.5, 0,
                        ((1.0, 0.91, 0.76), 1.25))

    # Enclosed sales-floor slice: no windows, no sunlight, neutral white walls.
    cube("Floor", (50, 64, 0.08), (0, 0, -0.08), floor)
    cube("Back wall", (50, 0.2, 13), (0, 32, 6.5), wall)
    cube("Front wall", (50, 0.2, 13), (0, -32, 6.5), wall)
    cube("Left wall", (0.2, 64, 13), (-25, 0, 6.5), wall)
    cube("Right wall", (0.2, 64, 13), (25, 0, 6.5), wall)
    cube("Suspended ceiling", (50, 64, 0.08), (0, 0, 13), ceiling)
    # T-bar lines in the ceiling are subtle but give the map recognizable scale.
    for x in range(-24, 25, 2):
        cube("Ceiling grid", (0.025, 64, 0.012), (x, 0, 12.94), shelf)
    for y in range(-30, 31, 4):
        cube("Ceiling grid", (50, 0.025, 0.012), (0, y, 12.94), shelf)

    # Shelf runs on both sides of the probe camera, with product blocks at
    # mixed heights so polished objects receive a retail-scale reflection.
    for x in (-8.0, 8.0):
        for z in (0.6, 1.9, 3.2, 4.5, 5.8):
            cube("Shelf deck", (2.0, 56, 0.08), (x, 0, z), shelf)
        for sx in (-0.9, 0.9):
            cube("Gondola upright", (0.09, 56, 6.4), (x + sx, 0, 3.2), shelf)
        for side in range(2):
            for row in range(5):
                for y in range(-26, 27, 3):
                    width = 0.42 + (row % 2) * 0.17
                    height = 0.58 + ((y + row + 30) % 3) * 0.12
                    z = 0.72 + row * 1.3 + height / 2
                    px = x + (-0.5 if side == 0 else 0.5)
                    mat = carton if (y + row) % 4 == 0 else colors[(y + row + 20) % len(colors)]
                    cube("Product package", (width, 0.82, height), (px, y, z), mat, 0.015)

    # Commercial 4000K linear troffers; emissive lenses plus broad area light.
    for x in (-12, -4, 4, 12):
        for y in (-18, -6, 6, 18):
            cube("LED strip diffuser", (0.46, 7.55, 0.025), (x, y, 12.86), diffuser, 0.01)
            data = bpy.data.lights.new("Soft commercial source", "AREA")
            # Blender scene units use meters while the game uses feet; use a
            # realistic LED panel power instead of an overexposed lumen value.
            data.energy = 220
            data.shape = "RECTANGLE"
            data.size = 1.5
            data.size_y = 7.0
            data.color = (1.0, 0.97, 0.91)
            lamp = bpy.data.objects.new("Soft commercial source", data)
            scene.collection.objects.link(lamp)
            lamp.location = (x, y, 12.75)
            lamp.rotation_euler = (0, 0, 0)

    cam_data = bpy.data.cameras.new("Retail reflection panorama")
    cam_data.type = "PANO"
    cam_data.panorama_type = "EQUIRECTANGULAR"
    camera = bpy.data.objects.new("Retail reflection panorama", cam_data)
    scene.collection.objects.link(camera)
    camera.location = (0, 0, 5.3)
    camera.rotation_euler = (math.pi / 2, 0, 0)
    scene.camera = camera
    ENV_OUT.parent.mkdir(parents=True, exist_ok=True)
    scene.render.filepath = str(ENV_OUT)
    bpy.ops.render.render(write_still=True)


build_troffer()
build_environment()
print("Wrote", TROFFER_OUT, TROFFER_OUT.stat().st_size, "bytes")
print("Wrote", ENV_OUT, ENV_OUT.stat().st_size, "bytes")
