extends RefCounted
## Example integration after the game's mod merger has selected an item.
## Call close() when the owning game system shuts down.

var engine = load("res://addons/resolver/src/godot/VmEngineNode.cs").new()
var prepared = null
var last_inspection_json: String = ""
const EXCHANGE_MAX_BYTES := 8 * 1024 * 1024
const EXCHANGE_WINDOW_MS := 120_000
const LIVE_INSPECTION_INTERVAL_MS := 250
const EXCHANGE_FILE := "inspection.v1.json"
const EXCHANGE_TEMP := "inspection.tmp"
var _exchange_directory := ""
var _exchange_deadline := 0
var _exchange_armed := false
var _exchange_live := false
var _next_live_capture := 0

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
    var invocation_preparation = prepared
    if invocation_preparation == null:
        push_error("No valid onAttack event has been loaded.")
        return null
    var options = load("res://addons/resolver/src/godot/VmExecutionOptionsObject.cs").new()
    options.Explain = true
    var live_capture := _exchange_live
    var capture_directory := _exchange_directory if live_capture else ""
    if _exchange_armed:
        _exchange_armed = false
        if Time.get_ticks_msec() < _exchange_deadline:
            capture_directory = _exchange_directory
    var result = engine.Execute(invocation_preparation.Script, variables, options)
    # Argument/conversion failures can happen before the VM creates an explanation.
    # Keep that typed diagnostic as a standalone export instead of attaching a false trace.
    last_inspection_json = invocation_preparation.ExportInspectionJson(result) if result.Explanation != null else result.ToJson()
    if not capture_directory.is_empty() and capture_directory == _exchange_directory:
        if live_capture and Time.get_ticks_msec() < _next_live_capture:
            return result
        var published := _publish_inspection(last_inspection_json)
        if live_capture:
            _next_live_capture = Time.get_ticks_msec() + LIVE_INSPECTION_INTERVAL_MS
        if not published:
            push_warning("Could not publish the inspection in the exchange folder. Manual export is still available.")
    return result

## In a development build, arm the next real attack and return the folder
## to select in Resolver Atelier. An empty string means the exchange could not start.
func start_inspection_exchange() -> String:
    return _start_inspection_exchange(false)

## In a development build, publish the latest sampled invocation to a local session.
## Select the returned folder with Follow game live in Resolver Atelier.
func start_live_inspection_exchange() -> String:
    return _start_inspection_exchange(true)

func _start_inspection_exchange(live: bool) -> String:
    if not OS.is_debug_build():
        return ""
    var session_id := Crypto.new().generate_random_bytes(16)
    if session_id.size() != 16:
        return ""
    var directory := ProjectSettings.globalize_path("user://resolver-inspection-" + session_id.hex_encode())
    if DirAccess.make_dir_absolute(directory) != OK:
        return ""
    stop_inspection_exchange()
    _exchange_directory = directory
    _exchange_deadline = Time.get_ticks_msec() + EXCHANGE_WINDOW_MS
    _exchange_live = live
    _next_live_capture = 0
    _exchange_armed = not live
    return directory

func stop_inspection_exchange() -> void:
    _exchange_armed = false
    _exchange_live = false
    if _exchange_directory.is_empty():
        return
    for filename in [EXCHANGE_TEMP, EXCHANGE_FILE]:
        var file_path := _exchange_directory.path_join(filename)
        if FileAccess.file_exists(file_path):
            DirAccess.remove_absolute(file_path)
    DirAccess.remove_absolute(_exchange_directory)
    _exchange_directory = ""

func _publish_inspection(inspection: String) -> bool:
    var bytes := inspection.to_utf8_buffer()
    if bytes.is_empty() or bytes.size() > EXCHANGE_MAX_BYTES:
        return false
    var temporary := _exchange_directory.path_join(EXCHANGE_TEMP)
    var file := FileAccess.open(temporary, FileAccess.WRITE)
    if file == null:
        return false
    file.store_buffer(bytes)
    file.flush()
    var saved := file.get_error() == OK
    file.close()
    if saved and engine.PublishInspectionCapture(_exchange_directory.get_file()):
        return true
    DirAccess.remove_absolute(temporary)
    return false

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
    stop_inspection_exchange()
    if is_instance_valid(engine):
        engine.free()
