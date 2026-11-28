extends RefCounted
## Example integration after the game's mod merger has selected an item.
## Call close() when the owning game system shuts down.

var engine = load("res://addons/resolver/src/godot/VmEngineNode.cs").new()
var prepared = null
var last_inspection_json: String = ""

func load_attack(item: Dictionary, item_id: String, source_file: String = "<merged>") -> bool:
    var schema = load("res://addons/resolver/src/godot/VmContextSchemaObject.cs").new()
    schema.Variables = {"hp_max_target": "int"}
    schema.ResultTypes.clear()
    schema.ResultTypes.append("int")
    schema.ResultTypes.append("float")
    var metadata = load("res://addons/resolver/src/godot/VmCompilationMetadataObject.cs").new()
    metadata.ScriptId = "items/" + item_id + ":onAttack"
    metadata.SourceFile = source_file
    metadata.RootPath = "/onAttack"
    metadata.Tags["item_id"] = item_id
    # A missing event becomes Null and fails this event's numeric result contract.
    var candidate = engine.PrepareFragment(item.get("onAttack"), schema, metadata)
    last_inspection_json = candidate.ExportInspectionJson()
    if not candidate.Success:
        for diagnostic in candidate.Validation.Diagnostics:
            push_error(diagnostic.ToJson())
        if candidate.CompilationError:
            push_error(candidate.CompilationError.ToJson())
        return false
    # Replace the running event only after both validation and compilation succeeded.
    prepared = candidate
    return true

func execute_attack(variables: Dictionary):
    if prepared == null:
        push_error("No valid onAttack event has been loaded.")
        return null
    var options = load("res://addons/resolver/src/godot/VmExecutionOptionsObject.cs").new()
    options.Explain = true
    var result = engine.Execute(prepared.Script, variables, options)
    # Argument/conversion failures can happen before the VM creates an explanation.
    # Keep that typed diagnostic as a standalone export instead of attaching a false trace.
    last_inspection_json = prepared.ExportInspectionJson(result) if result.Explanation != null else result.ToJson()
    return result

func save_inspection(path: String = "user://onAttack.inspection.json") -> bool:
    if last_inspection_json.is_empty():
        return false
    var file = FileAccess.open(path, FileAccess.WRITE)
    if file == null:
        push_error("Cannot save inspection: " + str(FileAccess.get_open_error()))
        return false
    file.store_string(last_inspection_json)
    var saved: bool = file.get_error() == OK
    file.close()
    return saved

func close() -> void:
    if is_instance_valid(engine):
        engine.free()
