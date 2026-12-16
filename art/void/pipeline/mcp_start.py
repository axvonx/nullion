# Run: /Applications/Blender.app/Contents/MacOS/Blender --python .lavish/void-achievements/blender/mcp_start.py
# Enable the MCP for Blender add-on and start its localhost server once the UI is up.
import addon_utils
import bpy

mod = addon_utils.enable("blender_mcp", default_set=True, persistent=True)
if mod is None:
    raise SystemExit("could not enable the blender_mcp add-on")


def start():
    bpy.ops.blendermcp.start_server()
    s = getattr(bpy.types, "blendermcp_server", None)
    print("BLENDERMCP running:", bool(s and s.running), "host", getattr(s, "host", None), "port", getattr(s, "port", None), flush=True)
    return None


bpy.app.timers.register(start, first_interval=2.0)
