"""Bake a one-piece, non-repeating sealed-concrete PBR set with Blender 5.x.

The UV canvas covers the full 107.333 x 68.5 ft sales-floor slab. Procedural
noise is generated in floor-space coordinates and baked once, so the exported
maps have no tile joints and do not need repeating runtime shaders.
"""

from pathlib import Path
import bpy
import math

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "src/assets/materials/sealed-concrete"
SIZE = 1024
FLOOR_WIDTH_FT = 107.333
FLOOR_DEPTH_FT = 68.5


def socket(node, name, value):
    node.inputs[name].default_value = value
    return node


def noise(nodes, vector, scale, detail, roughness, name):
    node = nodes.new("ShaderNodeTexNoise")
    node.name = name
    node.label = name
    node.inputs["Scale"].default_value = scale
    node.inputs["Detail"].default_value = detail
    node.inputs["Roughness"].default_value = roughness
    nodes.id_data.links.new(vector, node.inputs["Vector"])
    return node.outputs["Fac"]


def centered_weight(nodes, links, source, weight, name):
    center = nodes.new("ShaderNodeMath")
    center.operation = "SUBTRACT"
    center.inputs[1].default_value = 0.5
    center.label = name + " centered"
    links.new(source, center.inputs[0])
    scale = nodes.new("ShaderNodeMath")
    scale.operation = "MULTIPLY"
    scale.inputs[1].default_value = weight
    scale.label = name + " subtle scale"
    links.new(center.outputs[0], scale.inputs[0])
    return scale.outputs[0]


def add(nodes, links, a, b, name):
    node = nodes.new("ShaderNodeMath")
    node.operation = "ADD"
    node.label = name
    links.new(a, node.inputs[0])
    if hasattr(b, "is_output"):
        links.new(b, node.inputs[1])
    else:
        node.inputs[1].default_value = b
    return node.outputs[0]


def make_image(name, colorspace):
    image = bpy.data.images.new(name, width=SIZE, height=SIZE, alpha=False, float_buffer=False)
    image.colorspace_settings.name = colorspace
    image.file_format = "PNG"
    image.filepath_raw = str(OUT / (name.lower().replace(" ", "-") + ".png"))
    return image


def bake(image_node, image, bake_type, scene):
    nodes = bpy.context.object.active_material.node_tree.nodes
    for node in nodes:
        node.select = False
    image_node.image = image
    image_node.select = True
    nodes.active = image_node
    result = bpy.ops.object.bake(type=bake_type)
    if "FINISHED" not in result:
        raise RuntimeError(f"Blender bake failed: {bake_type}: {result}")
    image.save()
    print(f"Baked {bake_type}: {image.filepath_raw}")


def normal_from_height(height_image, output_image):
    """Convert the baked floor-space height field into a tangent normal map."""
    values = list(height_image.pixels)
    height = [values[index] for index in range(0, len(values), 4)]
    result = [0.0] * (SIZE * SIZE * 4)
    texel_x = FLOOR_WIDTH_FT / SIZE
    texel_y = FLOOR_DEPTH_FT / SIZE
    for y in range(SIZE):
        row = y * SIZE
        up = ((y - 1) % SIZE) * SIZE
        down = ((y + 1) % SIZE) * SIZE
        for x in range(SIZE):
            left = row + ((x - 1) % SIZE)
            right = row + ((x + 1) % SIZE)
            center = row + x
            sx = (height[right] - height[left]) / (2.0 * texel_x)
            sy = (height[down + x] - height[up + x]) / (2.0 * texel_y)
            nx, ny, nz = -sx, -sy, 1.0
            length = math.sqrt(nx * nx + ny * ny + nz * nz)
            offset = center * 4
            result[offset] = nx / length * 0.5 + 0.5
            result[offset + 1] = ny / length * 0.5 + 0.5
            result[offset + 2] = nz / length * 0.5 + 0.5
            result[offset + 3] = 1.0
    output_image.pixels[:] = result
    output_image.update()
    output_image.save()


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)

    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.samples = 1
    scene.cycles.use_denoising = False
    scene.render.resolution_x = SIZE
    scene.render.resolution_y = SIZE
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGB"
    scene.render.image_settings.color_depth = "8"
    scene.render.bake.target = "IMAGE_TEXTURES"
    scene.render.bake.margin = 16
    scene.render.bake.margin_type = "EXTEND"
    scene.render.bake.use_clear = True
    scene.render.bake.use_pass_color = True
    scene.render.bake.use_pass_direct = False
    scene.render.bake.use_pass_indirect = False
    scene.render.bake.normal_space = "TANGENT"
    scene.view_settings.view_transform = "Standard"
    scene.view_settings.look = "None"
    scene.view_settings.exposure = 0
    scene.view_settings.gamma = 1
    scene.unit_settings.system = "IMPERIAL"
    scene.render.filepath = "//"
    scene.cycles.device = "CPU"
    scene["asset_source"] = "Original procedural material authored and baked in Blender; no external texture assets."
    scene["floor_dimensions_ft"] = [FLOOR_WIDTH_FT, FLOOR_DEPTH_FT]

    bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 0, 0))
    floor = bpy.context.object
    floor.name = "Sealed retail concrete floor UV bake source"
    floor.scale = (FLOOR_WIDTH_FT / 2, FLOOR_DEPTH_FT / 2, 1)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    uv = floor.data.uv_layers.active.data
    for loop in uv:
        # Primitive plane UVs already cover 0..1; keep them explicit in source.
        loop.uv.x = max(0.0, min(1.0, loop.uv.x))
        loop.uv.y = max(0.0, min(1.0, loop.uv.y))

    material = bpy.data.materials.new("Sealed commercial concrete - baked one-piece slab")
    material.use_nodes = True
    material.diffuse_color = (0.27, 0.275, 0.27, 1)
    floor.data.materials.append(material)
    nodes = material.node_tree.nodes
    links = material.node_tree.links
    principled = nodes.get("Principled BSDF")
    output = nodes.get("Material Output")
    tex = nodes.new("ShaderNodeTexCoord")
    mapping = nodes.new("ShaderNodeMapping")
    mapping.label = "Floor-space coordinates in feet"
    socket(mapping, "Scale", (FLOOR_WIDTH_FT, FLOOR_DEPTH_FT, 1))
    links.new(tex.outputs["Generated"], mapping.inputs["Vector"])

    macro = noise(nodes, mapping.outputs["Vector"], 0.22, 3.0, 0.68, "Broad mineral mottling")
    mid = noise(nodes, mapping.outputs["Vector"], 1.8, 2.2, 0.64, "Fine concrete variation")
    fine = noise(nodes, mapping.outputs["Vector"], 7.5, 1.5, 0.60, "Soft aggregate grain")
    color_value = centered_weight(nodes, links, macro, 0.065, "Broad mineral")
    color_value = add(nodes, links, color_value,
                      centered_weight(nodes, links, mid, 0.022, "Fine variation"), "Layered concrete tone")
    color_value = add(nodes, links, color_value,
                      centered_weight(nodes, links, fine, 0.007, "Aggregate grain"), "Natural surface tone")
    color_value = add(nodes, links, color_value, 0.27, "Neutral sealed gray")
    links.new(color_value, principled.inputs["Base Color"])

    rough_macro = centered_weight(nodes, links, macro, 0.07, "Polish variation")
    rough_mid = centered_weight(nodes, links, mid, 0.035, "Fine roughness variation")
    rough_value = add(nodes, links, rough_macro, rough_mid, "Layered roughness")
    rough_value = add(nodes, links, rough_value, 0.74, "Polished sealed concrete roughness")
    links.new(rough_value, principled.inputs["Roughness"])
    bump = nodes.new("ShaderNodeBump")
    bump.label = "Subtle floor-scale microtexture"
    bump.inputs["Strength"].default_value = 0.22
    bump.inputs["Distance"].default_value = 0.0015
    links.new(fine, bump.inputs["Height"])
    links.new(bump.outputs["Normal"], principled.inputs["Normal"])

    target = nodes.new("ShaderNodeTexImage")
    target.label = "Bake target - generated PBR maps"

    color = make_image("Color", "sRGB")
    bake(target, color, "DIFFUSE", scene)
    roughness = make_image("Roughness", "Non-Color")
    bake(target, roughness, "ROUGHNESS", scene)

    # Bake a very low-relief floor-space height field, then derive a stable
    # tangent normal map with physical foot-scale gradients. Blender's direct
    # normal bake from a single plane omits bump-only relief on some builds.
    height_mid = centered_weight(nodes, links, mid, 0.004, "Concrete relief medium scale")
    height_fine = centered_weight(nodes, links, fine, 0.0025, "Concrete relief fine scale")
    height_value = add(nodes, links, height_mid, height_fine, "Layered height relief")
    height_value = add(nodes, links, height_value, 0.5, "Neutral height midpoint")
    emission = nodes.new("ShaderNodeEmission")
    links.new(height_value, emission.inputs["Color"])
    links.new(emission.outputs["Emission"], output.inputs["Surface"])
    height_image = make_image("Height", "Non-Color")
    bake(target, height_image, "EMIT", scene)
    normal = make_image("Normal", "Non-Color")
    normal_from_height(height_image, normal)
    Path(height_image.filepath_raw).unlink(missing_ok=True)
    bpy.data.images.remove(height_image)
    nodes.remove(emission)
    links.new(principled.outputs["BSDF"], output.inputs["Surface"])

    # Save the editable node graph and bake source alongside its runtime maps.
    target.image = color
    target.select = False
    bpy.context.view_layer.objects.active = floor
    floor.select_set(True)
    blend_path = OUT / "sealed-concrete-source.blend"
    bpy.ops.wm.save_as_mainfile(filepath=str(blend_path))
    print("Saved editable Blender source:", blend_path)

    license_path = OUT / "PROVENANCE.txt"
    license_path.write_text(
        "Sealed concrete PBR material\n"
        "Authored procedurally for Loose Change Depot with Blender 5.2.3.\n"
        "No downloaded textures or third-party models are used in this material.\n"
        f"Baked at {SIZE}x{SIZE}; full single-map UV coverage for {FLOOR_WIDTH_FT} x {FLOOR_DEPTH_FT} ft.\n"
        "Polished roughness bake target: 0.74; runtime PBR roughness factor: 0.54.\n"
        "Maps: color.png (sRGB), normal.png (tangent-space, non-color), roughness.png (non-color).\n"
    )


main()
