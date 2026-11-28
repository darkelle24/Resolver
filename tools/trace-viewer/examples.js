// Generated from real Resolver runs. See tests/InspectionTests.cs.
globalThis.ResolverExamples = [
  {
    "label": "Attack \u00B7 500 damage",
    "document": {
      "kind": "resolver_inspection",
      "format_version": 1,
      "success": true,
      "script_id": "items/sword:onAttack",
      "root_path": "/items/sword/onAttack",
      "source_file": "\u003Cmerged\u003E",
      "source_hash": "1f6b7ca93e9a8c6ca8ae2b70c9c09dcbff743bfca3b87f7083a1f0ae7366c4c2",
      "source_json": "{\n  \u0022operation\u0022: \u0022multiply\u0022,\n  \u0022inputs\u0022: {\n    \u0022left\u0022: { \u0022operation\u0022: \u0022read_variable\u0022, \u0022name\u0022: \u0022hp_max_target\u0022 },\n    \u0022right\u0022: 10\n  }\n}",
      "metadata": {
        "script_id": "items/sword:onAttack",
        "source_file": "\u003Cmerged\u003E",
        "root_path": "/items/sword/onAttack",
        "source_map": {
          "": {
            "file": "mods/sword.json",
            "path": "/onAttack",
            "line": 3,
            "byte_column": 3,
            "has_position": true
          },
          "/inputs/right": {
            "file": "mods/balance.json",
            "path": "/damage_multiplier",
            "line": 2,
            "byte_column": 3,
            "has_position": true
          }
        },
        "tags": {}
      },
      "context_schema": {
        "variables": {
          "hp_max_target": [
            "int"
          ]
        },
        "result_types": [
          "int",
          "float"
        ]
      },
      "validation": {
        "success": true,
        "diagnostics": [],
        "inferred_types": [
          "int"
        ],
        "truncated": false
      },
      "compilation_error": null,
      "program": {
        "format_version": 1,
        "compiler_version": "1",
        "id": "items/sword:onAttack",
        "source_file": "\u003Cmerged\u003E",
        "source_hash": "1f6b7ca93e9a8c6ca8ae2b70c9c09dcbff743bfca3b87f7083a1f0ae7366c4c2",
        "root_path": "/items/sword/onAttack",
        "is_fragment": true,
        "metadata": {
          "script_id": "items/sword:onAttack",
          "source_file": "\u003Cmerged\u003E",
          "root_path": "/items/sword/onAttack",
          "source_map": {
            "": {
              "file": "mods/sword.json",
              "path": "/onAttack",
              "line": 3,
              "byte_column": 3,
              "has_position": true
            },
            "/inputs/right": {
              "file": "mods/balance.json",
              "path": "/damage_multiplier",
              "line": 2,
              "byte_column": 3,
              "has_position": true
            }
          },
          "tags": {}
        },
        "metadata_hash": "ed7921b1173e0184774f43df9b9cb874a9d690d09fd87a055bc484872cf1f7a0",
        "registry_version": 0,
        "registry_hash": "b523458bfae91a0dd58b39fc26ee8a1df68a9bbb7cec63c3914731a993451375",
        "nodes": [
          {
            "id": 0,
            "source": {
              "file": "mods/sword.json",
              "path": "/onAttack",
              "line": 3,
              "byte_column": 3,
              "has_position": true
            },
            "path": "/items/sword/onAttack",
            "operation": "multiply",
            "parent_input": null,
            "parent_node_id": null,
            "parameters": {},
            "input_names": [
              "left",
              "right"
            ],
            "output_types": [
              "int",
              "float",
              "vector2",
              "vector2i",
              "vector3",
              "vector3i",
              "color"
            ],
            "input_types": [
              [
                "any"
              ],
              [
                "any"
              ]
            ]
          },
          {
            "id": 1,
            "source": {
              "file": "mods/sword.json",
              "path": "/onAttack/inputs/left",
              "line": 0,
              "byte_column": 0,
              "has_position": false
            },
            "path": "/items/sword/onAttack/inputs/left",
            "operation": "read_variable",
            "parent_input": "left",
            "parent_node_id": 0,
            "parameters": {
              "name": {
                "type": "string",
                "value": "hp_max_target",
                "truncated": false
              }
            },
            "input_names": [],
            "output_types": [
              "any"
            ],
            "input_types": []
          },
          {
            "id": 2,
            "source": {
              "file": "mods/balance.json",
              "path": "/damage_multiplier",
              "line": 2,
              "byte_column": 3,
              "has_position": true
            },
            "path": "/items/sword/onAttack/inputs/right",
            "operation": "constant",
            "parent_input": "right",
            "parent_node_id": 0,
            "parameters": {
              "value": {
                "type": "int",
                "value": 10,
                "truncated": false
              }
            },
            "input_names": [],
            "output_types": [
              "any"
            ],
            "input_types": []
          }
        ],
        "node_bindings": [],
        "constants": [
          {
            "type": "string",
            "value": "hp_max_target",
            "truncated": false
          },
          {
            "type": "int",
            "value": 10,
            "truncated": false
          }
        ],
        "instructions": [
          {
            "instruction_index": 0,
            "opcode": "EnterNode",
            "a": 0,
            "b": 0,
            "c": 0,
            "node_id": 0
          },
          {
            "instruction_index": 1,
            "opcode": "EnterNode",
            "a": 1,
            "b": 0,
            "c": 0,
            "node_id": 1
          },
          {
            "instruction_index": 2,
            "opcode": "LoadVariable",
            "a": 0,
            "b": 0,
            "c": 0,
            "node_id": 1
          },
          {
            "instruction_index": 3,
            "opcode": "ExitNode",
            "a": 1,
            "b": 0,
            "c": 0,
            "node_id": 1
          },
          {
            "instruction_index": 4,
            "opcode": "EnterNode",
            "a": 2,
            "b": 0,
            "c": 0,
            "node_id": 2
          },
          {
            "instruction_index": 5,
            "opcode": "PushConstant",
            "a": 1,
            "b": 0,
            "c": 0,
            "node_id": 2
          },
          {
            "instruction_index": 6,
            "opcode": "ExitNode",
            "a": 2,
            "b": 0,
            "c": 0,
            "node_id": 2
          },
          {
            "instruction_index": 7,
            "opcode": "Mul",
            "a": 0,
            "b": 0,
            "c": 0,
            "node_id": 0
          },
          {
            "instruction_index": 8,
            "opcode": "ExitNode",
            "a": 0,
            "b": 0,
            "c": 0,
            "node_id": 0
          }
        ]
      },
      "execution": {
        "success": true,
        "value": {
          "type": "int",
          "value": 500,
          "truncated": false
        },
        "error": null,
        "explanation": {
          "format_version": 1,
          "script": "items/sword:onAttack",
          "source_file": "\u003Cmerged\u003E",
          "source_hash": "1f6b7ca93e9a8c6ca8ae2b70c9c09dcbff743bfca3b87f7083a1f0ae7366c4c2",
          "root_path": "/items/sword/onAttack",
          "metadata_hash": "ed7921b1173e0184774f43df9b9cb874a9d690d09fd87a055bc484872cf1f7a0",
          "is_fragment": true,
          "registry_version": 0,
          "registry_hash": "b523458bfae91a0dd58b39fc26ee8a1df68a9bbb7cec63c3914731a993451375",
          "success": true,
          "truncated": false,
          "tree": {
            "execution_id": 1,
            "node_id": 0,
            "path": "/items/sword/onAttack",
            "source": {
              "file": "mods/sword.json",
              "path": "/onAttack",
              "line": 3,
              "byte_column": 3,
              "has_position": true
            },
            "operation": "multiply",
            "inputs": {
              "left": {
                "execution_id": 2,
                "node_id": 1,
                "path": "/items/sword/onAttack/inputs/left",
                "source": {
                  "file": "mods/sword.json",
                  "path": "/onAttack/inputs/left",
                  "line": 0,
                  "byte_column": 0,
                  "has_position": false
                },
                "operation": "read_variable",
                "inputs": {
                  "name": "hp_max_target"
                },
                "output": {
                  "type": "int",
                  "value": 50,
                  "truncated": false
                },
                "error": null,
                "status": "completed",
                "selected_branch": null
              },
              "right": {
                "execution_id": 3,
                "node_id": 2,
                "path": "/items/sword/onAttack/inputs/right",
                "source": {
                  "file": "mods/balance.json",
                  "path": "/damage_multiplier",
                  "line": 2,
                  "byte_column": 3,
                  "has_position": true
                },
                "operation": "constant",
                "inputs": {
                  "value": 10
                },
                "output": {
                  "type": "int",
                  "value": 10,
                  "truncated": false
                },
                "error": null,
                "status": "completed",
                "selected_branch": null
              }
            },
            "output": {
              "type": "int",
              "value": 500,
              "truncated": false
            },
            "error": null,
            "status": "completed",
            "selected_branch": null
          }
        }
      },
      "source_documents": {
        "mods/sword.json": "{\n  \u0022name\u0022: \u0022Excalibur\u0022,\n  \u0022onAttack\u0022: {\n    \u0022operation\u0022: \u0022multiply\u0022,\n    \u0022inputs\u0022: {\n      \u0022left\u0022: { \u0022operation\u0022: \u0022read_variable\u0022, \u0022name\u0022: \u0022hp_max_target\u0022 },\n      \u0022right\u0022: 5\n    }\n  }\n}",
        "mods/balance.json": "{\n  \u0022damage_multiplier\u0022: 10,\n  \u0022attack_stat\u0022: { \u0022variable\u0022: \u0022hp_max_targte\u0022 }\n}"
      }
    }
  },
  {
    "label": "Validation \u00B7 unknown variable",
    "document": {
      "kind": "resolver_inspection",
      "format_version": 1,
      "success": false,
      "script_id": "items/sword:onAttack",
      "root_path": "/items/sword/onAttack",
      "source_file": "\u003Cmerged\u003E",
      "source_hash": "57142f860a4bd6323820be4599969f41209efff23ee6e8d0765ca867bcb3b60a",
      "source_json": "{\n  \u0022operation\u0022: \u0022multiply\u0022,\n  \u0022inputs\u0022: {\n    \u0022left\u0022: { \u0022operation\u0022: \u0022read_variable\u0022, \u0022name\u0022: \u0022hp_max_targte\u0022 },\n    \u0022right\u0022: 10\n  }\n}",
      "metadata": {
        "script_id": "items/sword:onAttack",
        "source_file": "\u003Cmerged\u003E",
        "root_path": "/items/sword/onAttack",
        "source_map": {
          "": {
            "file": "mods/sword.json",
            "path": "/onAttack",
            "line": 3,
            "byte_column": 3,
            "has_position": true
          },
          "/inputs/left": {
            "file": "mods/balance.json",
            "path": "/attack_stat",
            "line": 3,
            "byte_column": 3,
            "has_position": true
          }
        },
        "tags": {}
      },
      "context_schema": {
        "variables": {
          "hp_max_target": [
            "int"
          ]
        },
        "result_types": [
          "int",
          "float"
        ]
      },
      "validation": {
        "success": false,
        "diagnostics": [
          {
            "kind": "compilation",
            "code": "VALIDATION_UNKNOWN_VARIABLE",
            "message": "Variable \u0027hp_max_targte\u0027 is not declared in this context.",
            "source": {
              "file": "mods/balance.json",
              "path": "/attack_stat",
              "line": 3,
              "byte_column": 3,
              "has_position": true
            }
          }
        ],
        "inferred_types": [
          "any"
        ],
        "truncated": false
      },
      "compilation_error": null,
      "program": null,
      "execution": null,
      "source_documents": {
        "mods/sword.json": "{\n  \u0022name\u0022: \u0022Excalibur\u0022,\n  \u0022onAttack\u0022: {\n    \u0022operation\u0022: \u0022multiply\u0022,\n    \u0022inputs\u0022: {\n      \u0022left\u0022: { \u0022operation\u0022: \u0022read_variable\u0022, \u0022name\u0022: \u0022hp_max_target\u0022 },\n      \u0022right\u0022: 5\n    }\n  }\n}",
        "mods/balance.json": "{\n  \u0022damage_multiplier\u0022: 10,\n  \u0022attack_stat\u0022: { \u0022variable\u0022: \u0022hp_max_targte\u0022 }\n}"
      }
    }
  },
  {
    "label": "Execution \u00B7 division by zero",
    "document": {
      "kind": "resolver_inspection",
      "format_version": 1,
      "success": true,
      "script_id": "scenario-2:onAttack",
      "root_path": "/onAttack",
      "source_file": "\u003Cmerged\u003E",
      "source_hash": "50aeb09dced28fad4f0542d9fca9e16fab290490ce7387fcd27e474e820bffef",
      "source_json": "{\u0022operation\u0022:\u0022divide\u0022,\u0022inputs\u0022:{\u0022left\u0022:{\u0022variable\u0022:\u0022hp_max_target\u0022},\u0022right\u0022:0}}",
      "metadata": {
        "script_id": "scenario-2:onAttack",
        "source_file": "\u003Cmerged\u003E",
        "root_path": "/onAttack",
        "source_map": {
          "": {
            "file": "mods/scenario-2.json",
            "path": "/onAttack",
            "line": 0,
            "byte_column": 0,
            "has_position": false
          }
        },
        "tags": {}
      },
      "context_schema": {
        "variables": {
          "hp_max_target": [
            "int"
          ]
        },
        "result_types": [
          "int",
          "float"
        ]
      },
      "validation": {
        "success": true,
        "diagnostics": [],
        "inferred_types": [
          "int"
        ],
        "truncated": false
      },
      "compilation_error": null,
      "program": {
        "format_version": 1,
        "compiler_version": "1",
        "id": "scenario-2:onAttack",
        "source_file": "\u003Cmerged\u003E",
        "source_hash": "50aeb09dced28fad4f0542d9fca9e16fab290490ce7387fcd27e474e820bffef",
        "root_path": "/onAttack",
        "is_fragment": true,
        "metadata": {
          "script_id": "scenario-2:onAttack",
          "source_file": "\u003Cmerged\u003E",
          "root_path": "/onAttack",
          "source_map": {
            "": {
              "file": "mods/scenario-2.json",
              "path": "/onAttack",
              "line": 0,
              "byte_column": 0,
              "has_position": false
            }
          },
          "tags": {}
        },
        "metadata_hash": "f3a5b8fb2b4887eda08b7ff2c5b360616d8e4da780b1246b44e570eafbe66f66",
        "registry_version": 0,
        "registry_hash": "b523458bfae91a0dd58b39fc26ee8a1df68a9bbb7cec63c3914731a993451375",
        "nodes": [
          {
            "id": 0,
            "source": {
              "file": "mods/scenario-2.json",
              "path": "/onAttack",
              "line": 0,
              "byte_column": 0,
              "has_position": false
            },
            "path": "/onAttack",
            "operation": "divide",
            "parent_input": null,
            "parent_node_id": null,
            "parameters": {},
            "input_names": [
              "left",
              "right"
            ],
            "output_types": [
              "int",
              "float",
              "vector2",
              "vector2i",
              "vector3",
              "vector3i",
              "color"
            ],
            "input_types": [
              [
                "any"
              ],
              [
                "any"
              ]
            ]
          },
          {
            "id": 1,
            "source": {
              "file": "mods/scenario-2.json",
              "path": "/onAttack/inputs/left",
              "line": 0,
              "byte_column": 0,
              "has_position": false
            },
            "path": "/onAttack/inputs/left",
            "operation": "read_variable",
            "parent_input": "left",
            "parent_node_id": 0,
            "parameters": {
              "name": {
                "type": "string",
                "value": "hp_max_target",
                "truncated": false
              }
            },
            "input_names": [],
            "output_types": [
              "any"
            ],
            "input_types": []
          },
          {
            "id": 2,
            "source": {
              "file": "mods/scenario-2.json",
              "path": "/onAttack/inputs/right",
              "line": 0,
              "byte_column": 0,
              "has_position": false
            },
            "path": "/onAttack/inputs/right",
            "operation": "constant",
            "parent_input": "right",
            "parent_node_id": 0,
            "parameters": {
              "value": {
                "type": "int",
                "value": 0,
                "truncated": false
              }
            },
            "input_names": [],
            "output_types": [
              "any"
            ],
            "input_types": []
          }
        ],
        "node_bindings": [],
        "constants": [
          {
            "type": "string",
            "value": "hp_max_target",
            "truncated": false
          },
          {
            "type": "int",
            "value": 0,
            "truncated": false
          }
        ],
        "instructions": [
          {
            "instruction_index": 0,
            "opcode": "EnterNode",
            "a": 0,
            "b": 0,
            "c": 0,
            "node_id": 0
          },
          {
            "instruction_index": 1,
            "opcode": "EnterNode",
            "a": 1,
            "b": 0,
            "c": 0,
            "node_id": 1
          },
          {
            "instruction_index": 2,
            "opcode": "LoadVariable",
            "a": 0,
            "b": 0,
            "c": 0,
            "node_id": 1
          },
          {
            "instruction_index": 3,
            "opcode": "ExitNode",
            "a": 1,
            "b": 0,
            "c": 0,
            "node_id": 1
          },
          {
            "instruction_index": 4,
            "opcode": "EnterNode",
            "a": 2,
            "b": 0,
            "c": 0,
            "node_id": 2
          },
          {
            "instruction_index": 5,
            "opcode": "PushConstant",
            "a": 1,
            "b": 0,
            "c": 0,
            "node_id": 2
          },
          {
            "instruction_index": 6,
            "opcode": "ExitNode",
            "a": 2,
            "b": 0,
            "c": 0,
            "node_id": 2
          },
          {
            "instruction_index": 7,
            "opcode": "Div",
            "a": 0,
            "b": 0,
            "c": 0,
            "node_id": 0
          },
          {
            "instruction_index": 8,
            "opcode": "ExitNode",
            "a": 0,
            "b": 0,
            "c": 0,
            "node_id": 0
          }
        ]
      },
      "execution": {
        "success": false,
        "value": null,
        "error": {
          "kind": "execution",
          "code": "DIVISION_BY_ZERO",
          "message": "An integer divisor was zero.",
          "source": {
            "file": "mods/scenario-2.json",
            "path": "/onAttack",
            "line": 0,
            "byte_column": 0,
            "has_position": false
          },
          "json_instruction": {
            "operation": "divide",
            "path": "/onAttack",
            "inputs": {
              "left": {
                "type": "int",
                "value": 50,
                "truncated": false
              },
              "right": {
                "type": "int",
                "value": 0,
                "truncated": false
              }
            }
          },
          "bytecode_instruction": {
            "instruction_index": 7,
            "opcode": "Div",
            "operands": {
              "a": 0,
              "b": 0,
              "c": 0
            },
            "inputs": {
              "left": {
                "type": "int",
                "value": 50,
                "truncated": false
              },
              "right": {
                "type": "int",
                "value": 0,
                "truncated": false
              }
            }
          }
        },
        "explanation": {
          "format_version": 1,
          "script": "scenario-2:onAttack",
          "source_file": "\u003Cmerged\u003E",
          "source_hash": "50aeb09dced28fad4f0542d9fca9e16fab290490ce7387fcd27e474e820bffef",
          "root_path": "/onAttack",
          "metadata_hash": "f3a5b8fb2b4887eda08b7ff2c5b360616d8e4da780b1246b44e570eafbe66f66",
          "is_fragment": true,
          "registry_version": 0,
          "registry_hash": "b523458bfae91a0dd58b39fc26ee8a1df68a9bbb7cec63c3914731a993451375",
          "success": false,
          "truncated": false,
          "tree": {
            "execution_id": 1,
            "node_id": 0,
            "path": "/onAttack",
            "source": {
              "file": "mods/scenario-2.json",
              "path": "/onAttack",
              "line": 0,
              "byte_column": 0,
              "has_position": false
            },
            "operation": "divide",
            "inputs": {
              "left": {
                "execution_id": 2,
                "node_id": 1,
                "path": "/onAttack/inputs/left",
                "source": {
                  "file": "mods/scenario-2.json",
                  "path": "/onAttack/inputs/left",
                  "line": 0,
                  "byte_column": 0,
                  "has_position": false
                },
                "operation": "read_variable",
                "inputs": {
                  "name": "hp_max_target"
                },
                "output": {
                  "type": "int",
                  "value": 50,
                  "truncated": false
                },
                "error": null,
                "status": "completed",
                "selected_branch": null
              },
              "right": {
                "execution_id": 3,
                "node_id": 2,
                "path": "/onAttack/inputs/right",
                "source": {
                  "file": "mods/scenario-2.json",
                  "path": "/onAttack/inputs/right",
                  "line": 0,
                  "byte_column": 0,
                  "has_position": false
                },
                "operation": "constant",
                "inputs": {
                  "value": 0
                },
                "output": {
                  "type": "int",
                  "value": 0,
                  "truncated": false
                },
                "error": null,
                "status": "completed",
                "selected_branch": null
              }
            },
            "output": null,
            "error": {
              "kind": "execution",
              "code": "DIVISION_BY_ZERO",
              "message": "An integer divisor was zero.",
              "source": {
                "file": "mods/scenario-2.json",
                "path": "/onAttack",
                "line": 0,
                "byte_column": 0,
                "has_position": false
              },
              "json_instruction": {
                "operation": "divide",
                "path": "/onAttack",
                "inputs": {
                  "left": {
                    "type": "int",
                    "value": 50,
                    "truncated": false
                  },
                  "right": {
                    "type": "int",
                    "value": 0,
                    "truncated": false
                  }
                }
              },
              "bytecode_instruction": {
                "instruction_index": 7,
                "opcode": "Div",
                "operands": {
                  "a": 0,
                  "b": 0,
                  "c": 0
                },
                "inputs": {
                  "left": {
                    "type": "int",
                    "value": 50,
                    "truncated": false
                  },
                  "right": {
                    "type": "int",
                    "value": 0,
                    "truncated": false
                  }
                }
              }
            },
            "status": "failed",
            "selected_branch": null
          }
        }
      },
      "source_documents": {
        "mods/sword.json": "{\n  \u0022name\u0022: \u0022Excalibur\u0022,\n  \u0022onAttack\u0022: {\n    \u0022operation\u0022: \u0022multiply\u0022,\n    \u0022inputs\u0022: {\n      \u0022left\u0022: { \u0022operation\u0022: \u0022read_variable\u0022, \u0022name\u0022: \u0022hp_max_target\u0022 },\n      \u0022right\u0022: 5\n    }\n  }\n}",
        "mods/balance.json": "{\n  \u0022damage_multiplier\u0022: 10,\n  \u0022attack_stat\u0022: { \u0022variable\u0022: \u0022hp_max_targte\u0022 }\n}",
        "mods/scenario-2.json": "{\u0022onAttack\u0022:{\u0022operation\u0022:\u0022divide\u0022,\u0022inputs\u0022:{\u0022left\u0022:{\u0022variable\u0022:\u0022hp_max_target\u0022},\u0022right\u0022:0}}}"
      }
    }
  },
  {
    "label": "Condition \u00B7 selected branch",
    "document": {
      "kind": "resolver_inspection",
      "format_version": 1,
      "success": true,
      "script_id": "scenario-3:onAttack",
      "root_path": "/onAttack",
      "source_file": "\u003Cmerged\u003E",
      "source_hash": "b71d13bbe2c82ba40737e2fe19b7c3d65937dcb65fe80022c38c50defc83b2c5",
      "source_json": "{\u0022operation\u0022:\u0022if\u0022,\u0022condition\u0022:true,\u0022then\u0022:500,\u0022else\u0022:{\u0022operation\u0022:\u0022call\u0022,\u0022function\u0022:\u0022never_called\u0022}}",
      "metadata": {
        "script_id": "scenario-3:onAttack",
        "source_file": "\u003Cmerged\u003E",
        "root_path": "/onAttack",
        "source_map": {
          "": {
            "file": "mods/scenario-3.json",
            "path": "/onAttack",
            "line": 0,
            "byte_column": 0,
            "has_position": false
          }
        },
        "tags": {}
      },
      "context_schema": {
        "variables": {
          "hp_max_target": [
            "int"
          ]
        },
        "result_types": [
          "int",
          "float"
        ]
      },
      "validation": {
        "success": true,
        "diagnostics": [],
        "inferred_types": [
          "any"
        ],
        "truncated": false
      },
      "compilation_error": null,
      "program": {
        "format_version": 1,
        "compiler_version": "1",
        "id": "scenario-3:onAttack",
        "source_file": "\u003Cmerged\u003E",
        "source_hash": "b71d13bbe2c82ba40737e2fe19b7c3d65937dcb65fe80022c38c50defc83b2c5",
        "root_path": "/onAttack",
        "is_fragment": true,
        "metadata": {
          "script_id": "scenario-3:onAttack",
          "source_file": "\u003Cmerged\u003E",
          "root_path": "/onAttack",
          "source_map": {
            "": {
              "file": "mods/scenario-3.json",
              "path": "/onAttack",
              "line": 0,
              "byte_column": 0,
              "has_position": false
            }
          },
          "tags": {}
        },
        "metadata_hash": "a112a76787a382dde031986f1236c22af0e45c95cfd5d12a48505dd3c1e061c3",
        "registry_version": 0,
        "registry_hash": "b523458bfae91a0dd58b39fc26ee8a1df68a9bbb7cec63c3914731a993451375",
        "nodes": [
          {
            "id": 0,
            "source": {
              "file": "mods/scenario-3.json",
              "path": "/onAttack",
              "line": 0,
              "byte_column": 0,
              "has_position": false
            },
            "path": "/onAttack",
            "operation": "if",
            "parent_input": null,
            "parent_node_id": null,
            "parameters": {},
            "input_names": [
              "condition",
              "then",
              "else"
            ],
            "output_types": [
              "any"
            ],
            "input_types": [
              [
                "bool"
              ],
              [
                "any"
              ],
              [
                "any"
              ]
            ]
          },
          {
            "id": 1,
            "source": {
              "file": "mods/scenario-3.json",
              "path": "/onAttack/condition",
              "line": 0,
              "byte_column": 0,
              "has_position": false
            },
            "path": "/onAttack/condition",
            "operation": "constant",
            "parent_input": "condition",
            "parent_node_id": 0,
            "parameters": {
              "value": {
                "type": "bool",
                "value": true,
                "truncated": false
              }
            },
            "input_names": [],
            "output_types": [
              "any"
            ],
            "input_types": []
          },
          {
            "id": 2,
            "source": {
              "file": "mods/scenario-3.json",
              "path": "/onAttack/then",
              "line": 0,
              "byte_column": 0,
              "has_position": false
            },
            "path": "/onAttack/then",
            "operation": "constant",
            "parent_input": "then",
            "parent_node_id": 0,
            "parameters": {
              "value": {
                "type": "int",
                "value": 500,
                "truncated": false
              }
            },
            "input_names": [],
            "output_types": [
              "any"
            ],
            "input_types": []
          },
          {
            "id": 3,
            "source": {
              "file": "mods/scenario-3.json",
              "path": "/onAttack/else",
              "line": 0,
              "byte_column": 0,
              "has_position": false
            },
            "path": "/onAttack/else",
            "operation": "call",
            "parent_input": "else",
            "parent_node_id": 0,
            "parameters": {
              "function": {
                "type": "string",
                "value": "never_called",
                "truncated": false
              }
            },
            "input_names": [],
            "output_types": [
              "any"
            ],
            "input_types": []
          }
        ],
        "node_bindings": [],
        "constants": [
          {
            "type": "bool",
            "value": true,
            "truncated": false
          },
          {
            "type": "int",
            "value": 500,
            "truncated": false
          },
          {
            "type": "string",
            "value": "never_called",
            "truncated": false
          }
        ],
        "instructions": [
          {
            "instruction_index": 0,
            "opcode": "EnterNode",
            "a": 0,
            "b": 0,
            "c": 0,
            "node_id": 0
          },
          {
            "instruction_index": 1,
            "opcode": "EnterNode",
            "a": 1,
            "b": 0,
            "c": 0,
            "node_id": 1
          },
          {
            "instruction_index": 2,
            "opcode": "PushConstant",
            "a": 0,
            "b": 0,
            "c": 0,
            "node_id": 1
          },
          {
            "instruction_index": 3,
            "opcode": "ExitNode",
            "a": 1,
            "b": 0,
            "c": 0,
            "node_id": 1
          },
          {
            "instruction_index": 4,
            "opcode": "JumpIfFalse",
            "a": 9,
            "b": 1,
            "c": 0,
            "node_id": 0
          },
          {
            "instruction_index": 5,
            "opcode": "EnterNode",
            "a": 2,
            "b": 0,
            "c": 0,
            "node_id": 2
          },
          {
            "instruction_index": 6,
            "opcode": "PushConstant",
            "a": 1,
            "b": 0,
            "c": 0,
            "node_id": 2
          },
          {
            "instruction_index": 7,
            "opcode": "ExitNode",
            "a": 2,
            "b": 0,
            "c": 0,
            "node_id": 2
          },
          {
            "instruction_index": 8,
            "opcode": "Jump",
            "a": 12,
            "b": 0,
            "c": 0,
            "node_id": 0
          },
          {
            "instruction_index": 9,
            "opcode": "EnterNode",
            "a": 3,
            "b": 0,
            "c": 0,
            "node_id": 3
          },
          {
            "instruction_index": 10,
            "opcode": "CallFunction",
            "a": 2,
            "b": 0,
            "c": 0,
            "node_id": 3
          },
          {
            "instruction_index": 11,
            "opcode": "ExitNode",
            "a": 3,
            "b": 0,
            "c": 0,
            "node_id": 3
          },
          {
            "instruction_index": 12,
            "opcode": "ExitNode",
            "a": 0,
            "b": 0,
            "c": 0,
            "node_id": 0
          }
        ]
      },
      "execution": {
        "success": true,
        "value": {
          "type": "int",
          "value": 500,
          "truncated": false
        },
        "error": null,
        "explanation": {
          "format_version": 1,
          "script": "scenario-3:onAttack",
          "source_file": "\u003Cmerged\u003E",
          "source_hash": "b71d13bbe2c82ba40737e2fe19b7c3d65937dcb65fe80022c38c50defc83b2c5",
          "root_path": "/onAttack",
          "metadata_hash": "a112a76787a382dde031986f1236c22af0e45c95cfd5d12a48505dd3c1e061c3",
          "is_fragment": true,
          "registry_version": 0,
          "registry_hash": "b523458bfae91a0dd58b39fc26ee8a1df68a9bbb7cec63c3914731a993451375",
          "success": true,
          "truncated": false,
          "tree": {
            "execution_id": 1,
            "node_id": 0,
            "path": "/onAttack",
            "source": {
              "file": "mods/scenario-3.json",
              "path": "/onAttack",
              "line": 0,
              "byte_column": 0,
              "has_position": false
            },
            "operation": "if",
            "inputs": {
              "condition": {
                "execution_id": 2,
                "node_id": 1,
                "path": "/onAttack/condition",
                "source": {
                  "file": "mods/scenario-3.json",
                  "path": "/onAttack/condition",
                  "line": 0,
                  "byte_column": 0,
                  "has_position": false
                },
                "operation": "constant",
                "inputs": {
                  "value": true
                },
                "output": {
                  "type": "bool",
                  "value": true,
                  "truncated": false
                },
                "error": null,
                "status": "completed",
                "selected_branch": null
              },
              "then": {
                "execution_id": 3,
                "node_id": 2,
                "path": "/onAttack/then",
                "source": {
                  "file": "mods/scenario-3.json",
                  "path": "/onAttack/then",
                  "line": 0,
                  "byte_column": 0,
                  "has_position": false
                },
                "operation": "constant",
                "inputs": {
                  "value": 500
                },
                "output": {
                  "type": "int",
                  "value": 500,
                  "truncated": false
                },
                "error": null,
                "status": "completed",
                "selected_branch": null
              }
            },
            "output": {
              "type": "int",
              "value": 500,
              "truncated": false
            },
            "error": null,
            "status": "completed",
            "selected_branch": "then"
          }
        }
      },
      "source_documents": {
        "mods/sword.json": "{\n  \u0022name\u0022: \u0022Excalibur\u0022,\n  \u0022onAttack\u0022: {\n    \u0022operation\u0022: \u0022multiply\u0022,\n    \u0022inputs\u0022: {\n      \u0022left\u0022: { \u0022operation\u0022: \u0022read_variable\u0022, \u0022name\u0022: \u0022hp_max_target\u0022 },\n      \u0022right\u0022: 5\n    }\n  }\n}",
        "mods/balance.json": "{\n  \u0022damage_multiplier\u0022: 10,\n  \u0022attack_stat\u0022: { \u0022variable\u0022: \u0022hp_max_targte\u0022 }\n}",
        "mods/scenario-3.json": "{\u0022onAttack\u0022:{\u0022operation\u0022:\u0022if\u0022,\u0022condition\u0022:true,\u0022then\u0022:500,\u0022else\u0022:{\u0022operation\u0022:\u0022call\u0022,\u0022function\u0022:\u0022never_called\u0022}}}"
      }
    }
  },
  {
    "label": "Loop \u00B7 repeated occurrences",
    "document": {
      "kind": "resolver_inspection",
      "format_version": 1,
      "success": true,
      "script_id": "scenario-4:onAttack",
      "root_path": "/onAttack",
      "source_file": "\u003Cmerged\u003E",
      "source_hash": "2dbbb148c5901d3cd7587a58a36fd298e205a829a037296be2744fa441a4ff6f",
      "source_json": "{\u0022operation\u0022:\u0022while\u0022,\u0022condition\u0022:{\u0022operation\u0022:\u0022call\u0022,\u0022function\u0022:\u0022condition\u0022},\u0022body\u0022:{\u0022operation\u0022:\u0022call\u0022,\u0022function\u0022:\u0022body\u0022}}",
      "metadata": {
        "script_id": "scenario-4:onAttack",
        "source_file": "\u003Cmerged\u003E",
        "root_path": "/onAttack",
        "source_map": {
          "": {
            "file": "mods/scenario-4.json",
            "path": "/onAttack",
            "line": 0,
            "byte_column": 0,
            "has_position": false
          }
        },
        "tags": {}
      },
      "context_schema": {
        "variables": {
          "hp_max_target": [
            "int"
          ]
        },
        "result_types": [
          "int",
          "float"
        ]
      },
      "validation": {
        "success": true,
        "diagnostics": [],
        "inferred_types": [
          "any"
        ],
        "truncated": false
      },
      "compilation_error": null,
      "program": {
        "format_version": 1,
        "compiler_version": "1",
        "id": "scenario-4:onAttack",
        "source_file": "\u003Cmerged\u003E",
        "source_hash": "2dbbb148c5901d3cd7587a58a36fd298e205a829a037296be2744fa441a4ff6f",
        "root_path": "/onAttack",
        "is_fragment": true,
        "metadata": {
          "script_id": "scenario-4:onAttack",
          "source_file": "\u003Cmerged\u003E",
          "root_path": "/onAttack",
          "source_map": {
            "": {
              "file": "mods/scenario-4.json",
              "path": "/onAttack",
              "line": 0,
              "byte_column": 0,
              "has_position": false
            }
          },
          "tags": {}
        },
        "metadata_hash": "a8c91fb16c2f60cc1e535d3d9c99690ca7d5ac8546acfd4ad8fa4e6f735fb7e2",
        "registry_version": 0,
        "registry_hash": "b523458bfae91a0dd58b39fc26ee8a1df68a9bbb7cec63c3914731a993451375",
        "nodes": [
          {
            "id": 0,
            "source": {
              "file": "mods/scenario-4.json",
              "path": "/onAttack",
              "line": 0,
              "byte_column": 0,
              "has_position": false
            },
            "path": "/onAttack",
            "operation": "while",
            "parent_input": null,
            "parent_node_id": null,
            "parameters": {},
            "input_names": [
              "condition",
              "body"
            ],
            "output_types": [
              "any"
            ],
            "input_types": [
              [
                "bool"
              ],
              [
                "any"
              ]
            ]
          },
          {
            "id": 1,
            "source": {
              "file": "mods/scenario-4.json",
              "path": "/onAttack/condition",
              "line": 0,
              "byte_column": 0,
              "has_position": false
            },
            "path": "/onAttack/condition",
            "operation": "call",
            "parent_input": "condition",
            "parent_node_id": 0,
            "parameters": {
              "function": {
                "type": "string",
                "value": "condition",
                "truncated": false
              }
            },
            "input_names": [],
            "output_types": [
              "any"
            ],
            "input_types": []
          },
          {
            "id": 2,
            "source": {
              "file": "mods/scenario-4.json",
              "path": "/onAttack/body",
              "line": 0,
              "byte_column": 0,
              "has_position": false
            },
            "path": "/onAttack/body",
            "operation": "call",
            "parent_input": "body",
            "parent_node_id": 0,
            "parameters": {
              "function": {
                "type": "string",
                "value": "body",
                "truncated": false
              }
            },
            "input_names": [],
            "output_types": [
              "any"
            ],
            "input_types": []
          }
        ],
        "node_bindings": [],
        "constants": [
          {
            "type": "null",
            "value": null,
            "truncated": false
          },
          {
            "type": "string",
            "value": "condition",
            "truncated": false
          },
          {
            "type": "string",
            "value": "body",
            "truncated": false
          }
        ],
        "instructions": [
          {
            "instruction_index": 0,
            "opcode": "EnterNode",
            "a": 0,
            "b": 0,
            "c": 0,
            "node_id": 0
          },
          {
            "instruction_index": 1,
            "opcode": "PushConstant",
            "a": 0,
            "b": 0,
            "c": 0,
            "node_id": 0
          },
          {
            "instruction_index": 2,
            "opcode": "EnterNode",
            "a": 1,
            "b": 0,
            "c": 0,
            "node_id": 1
          },
          {
            "instruction_index": 3,
            "opcode": "CallFunction",
            "a": 1,
            "b": 0,
            "c": 0,
            "node_id": 1
          },
          {
            "instruction_index": 4,
            "opcode": "ExitNode",
            "a": 1,
            "b": 0,
            "c": 0,
            "node_id": 1
          },
          {
            "instruction_index": 5,
            "opcode": "JumpIfFalse",
            "a": 11,
            "b": 1,
            "c": 0,
            "node_id": 0
          },
          {
            "instruction_index": 6,
            "opcode": "Pop",
            "a": 0,
            "b": 0,
            "c": 0,
            "node_id": 0
          },
          {
            "instruction_index": 7,
            "opcode": "EnterNode",
            "a": 2,
            "b": 0,
            "c": 0,
            "node_id": 2
          },
          {
            "instruction_index": 8,
            "opcode": "CallFunction",
            "a": 2,
            "b": 0,
            "c": 0,
            "node_id": 2
          },
          {
            "instruction_index": 9,
            "opcode": "ExitNode",
            "a": 2,
            "b": 0,
            "c": 0,
            "node_id": 2
          },
          {
            "instruction_index": 10,
            "opcode": "Jump",
            "a": 2,
            "b": 0,
            "c": 0,
            "node_id": 0
          },
          {
            "instruction_index": 11,
            "opcode": "ExitNode",
            "a": 0,
            "b": 0,
            "c": 0,
            "node_id": 0
          }
        ]
      },
      "execution": {
        "success": true,
        "value": {
          "type": "int",
          "value": 3,
          "truncated": false
        },
        "error": null,
        "explanation": {
          "format_version": 1,
          "script": "scenario-4:onAttack",
          "source_file": "\u003Cmerged\u003E",
          "source_hash": "2dbbb148c5901d3cd7587a58a36fd298e205a829a037296be2744fa441a4ff6f",
          "root_path": "/onAttack",
          "metadata_hash": "a8c91fb16c2f60cc1e535d3d9c99690ca7d5ac8546acfd4ad8fa4e6f735fb7e2",
          "is_fragment": true,
          "registry_version": 0,
          "registry_hash": "b523458bfae91a0dd58b39fc26ee8a1df68a9bbb7cec63c3914731a993451375",
          "success": true,
          "truncated": false,
          "tree": {
            "execution_id": 1,
            "node_id": 0,
            "path": "/onAttack",
            "source": {
              "file": "mods/scenario-4.json",
              "path": "/onAttack",
              "line": 0,
              "byte_column": 0,
              "has_position": false
            },
            "operation": "while",
            "inputs": {
              "condition": [
                {
                  "execution_id": 2,
                  "node_id": 1,
                  "path": "/onAttack/condition",
                  "source": {
                    "file": "mods/scenario-4.json",
                    "path": "/onAttack/condition",
                    "line": 0,
                    "byte_column": 0,
                    "has_position": false
                  },
                  "operation": "call",
                  "inputs": {
                    "function": "condition"
                  },
                  "output": {
                    "type": "bool",
                    "value": true,
                    "truncated": false
                  },
                  "error": null,
                  "status": "completed",
                  "selected_branch": null
                },
                {
                  "execution_id": 4,
                  "node_id": 1,
                  "path": "/onAttack/condition",
                  "source": {
                    "file": "mods/scenario-4.json",
                    "path": "/onAttack/condition",
                    "line": 0,
                    "byte_column": 0,
                    "has_position": false
                  },
                  "operation": "call",
                  "inputs": {
                    "function": "condition"
                  },
                  "output": {
                    "type": "bool",
                    "value": true,
                    "truncated": false
                  },
                  "error": null,
                  "status": "completed",
                  "selected_branch": null
                },
                {
                  "execution_id": 6,
                  "node_id": 1,
                  "path": "/onAttack/condition",
                  "source": {
                    "file": "mods/scenario-4.json",
                    "path": "/onAttack/condition",
                    "line": 0,
                    "byte_column": 0,
                    "has_position": false
                  },
                  "operation": "call",
                  "inputs": {
                    "function": "condition"
                  },
                  "output": {
                    "type": "bool",
                    "value": true,
                    "truncated": false
                  },
                  "error": null,
                  "status": "completed",
                  "selected_branch": null
                },
                {
                  "execution_id": 8,
                  "node_id": 1,
                  "path": "/onAttack/condition",
                  "source": {
                    "file": "mods/scenario-4.json",
                    "path": "/onAttack/condition",
                    "line": 0,
                    "byte_column": 0,
                    "has_position": false
                  },
                  "operation": "call",
                  "inputs": {
                    "function": "condition"
                  },
                  "output": {
                    "type": "bool",
                    "value": false,
                    "truncated": false
                  },
                  "error": null,
                  "status": "completed",
                  "selected_branch": null
                }
              ],
              "body": [
                {
                  "execution_id": 3,
                  "node_id": 2,
                  "path": "/onAttack/body",
                  "source": {
                    "file": "mods/scenario-4.json",
                    "path": "/onAttack/body",
                    "line": 0,
                    "byte_column": 0,
                    "has_position": false
                  },
                  "operation": "call",
                  "inputs": {
                    "function": "body"
                  },
                  "output": {
                    "type": "int",
                    "value": 1,
                    "truncated": false
                  },
                  "error": null,
                  "status": "completed",
                  "selected_branch": null
                },
                {
                  "execution_id": 5,
                  "node_id": 2,
                  "path": "/onAttack/body",
                  "source": {
                    "file": "mods/scenario-4.json",
                    "path": "/onAttack/body",
                    "line": 0,
                    "byte_column": 0,
                    "has_position": false
                  },
                  "operation": "call",
                  "inputs": {
                    "function": "body"
                  },
                  "output": {
                    "type": "int",
                    "value": 2,
                    "truncated": false
                  },
                  "error": null,
                  "status": "completed",
                  "selected_branch": null
                },
                {
                  "execution_id": 7,
                  "node_id": 2,
                  "path": "/onAttack/body",
                  "source": {
                    "file": "mods/scenario-4.json",
                    "path": "/onAttack/body",
                    "line": 0,
                    "byte_column": 0,
                    "has_position": false
                  },
                  "operation": "call",
                  "inputs": {
                    "function": "body"
                  },
                  "output": {
                    "type": "int",
                    "value": 3,
                    "truncated": false
                  },
                  "error": null,
                  "status": "completed",
                  "selected_branch": null
                }
              ]
            },
            "output": {
              "type": "int",
              "value": 3,
              "truncated": false
            },
            "error": null,
            "status": "completed",
            "selected_branch": null
          }
        }
      },
      "source_documents": {
        "mods/sword.json": "{\n  \u0022name\u0022: \u0022Excalibur\u0022,\n  \u0022onAttack\u0022: {\n    \u0022operation\u0022: \u0022multiply\u0022,\n    \u0022inputs\u0022: {\n      \u0022left\u0022: { \u0022operation\u0022: \u0022read_variable\u0022, \u0022name\u0022: \u0022hp_max_target\u0022 },\n      \u0022right\u0022: 5\n    }\n  }\n}",
        "mods/balance.json": "{\n  \u0022damage_multiplier\u0022: 10,\n  \u0022attack_stat\u0022: { \u0022variable\u0022: \u0022hp_max_targte\u0022 }\n}",
        "mods/scenario-4.json": "{\u0022onAttack\u0022:{\u0022operation\u0022:\u0022while\u0022,\u0022condition\u0022:{\u0022operation\u0022:\u0022call\u0022,\u0022function\u0022:\u0022condition\u0022},\u0022body\u0022:{\u0022operation\u0022:\u0022call\u0022,\u0022function\u0022:\u0022body\u0022}}}"
      }
    }
  },
  {
    "label": "Partial trace \u00B7 failure preserved",
    "document": {
      "kind": "resolver_inspection",
      "format_version": 1,
      "success": true,
      "script_id": "scenario-5:onAttack",
      "root_path": "/onAttack",
      "source_file": "\u003Cmerged\u003E",
      "source_hash": "32a5b4733b9539dcf152eab45d04dc95ab240e643b4811626cca820b77689241",
      "source_json": "{\u0022operation\u0022:\u0022sequence\u0022,\u0022steps\u0022:[1,2,3,{\u0022operation\u0022:\u0022divide\u0022,\u0022left\u0022:10,\u0022right\u0022:0}]}",
      "metadata": {
        "script_id": "scenario-5:onAttack",
        "source_file": "\u003Cmerged\u003E",
        "root_path": "/onAttack",
        "source_map": {
          "": {
            "file": "mods/scenario-5.json",
            "path": "/onAttack",
            "line": 0,
            "byte_column": 0,
            "has_position": false
          }
        },
        "tags": {}
      },
      "context_schema": {
        "variables": {
          "hp_max_target": [
            "int"
          ]
        },
        "result_types": [
          "int",
          "float"
        ]
      },
      "validation": {
        "success": true,
        "diagnostics": [],
        "inferred_types": [
          "int"
        ],
        "truncated": false
      },
      "compilation_error": null,
      "program": {
        "format_version": 1,
        "compiler_version": "1",
        "id": "scenario-5:onAttack",
        "source_file": "\u003Cmerged\u003E",
        "source_hash": "32a5b4733b9539dcf152eab45d04dc95ab240e643b4811626cca820b77689241",
        "root_path": "/onAttack",
        "is_fragment": true,
        "metadata": {
          "script_id": "scenario-5:onAttack",
          "source_file": "\u003Cmerged\u003E",
          "root_path": "/onAttack",
          "source_map": {
            "": {
              "file": "mods/scenario-5.json",
              "path": "/onAttack",
              "line": 0,
              "byte_column": 0,
              "has_position": false
            }
          },
          "tags": {}
        },
        "metadata_hash": "fbf90ed7a1726929ea8cf7b9671387d941e004e025839309af38fdee044d52b6",
        "registry_version": 0,
        "registry_hash": "b523458bfae91a0dd58b39fc26ee8a1df68a9bbb7cec63c3914731a993451375",
        "nodes": [
          {
            "id": 0,
            "source": {
              "file": "mods/scenario-5.json",
              "path": "/onAttack",
              "line": 0,
              "byte_column": 0,
              "has_position": false
            },
            "path": "/onAttack",
            "operation": "sequence",
            "parent_input": null,
            "parent_node_id": null,
            "parameters": {},
            "input_names": [
              "steps/0",
              "steps/1",
              "steps/2",
              "steps/3"
            ],
            "output_types": [
              "any"
            ],
            "input_types": [
              [
                "any"
              ],
              [
                "any"
              ],
              [
                "any"
              ],
              [
                "any"
              ]
            ]
          },
          {
            "id": 1,
            "source": {
              "file": "mods/scenario-5.json",
              "path": "/onAttack/steps/0",
              "line": 0,
              "byte_column": 0,
              "has_position": false
            },
            "path": "/onAttack/steps/0",
            "operation": "constant",
            "parent_input": "steps/0",
            "parent_node_id": 0,
            "parameters": {
              "value": {
                "type": "int",
                "value": 1,
                "truncated": false
              }
            },
            "input_names": [],
            "output_types": [
              "any"
            ],
            "input_types": []
          },
          {
            "id": 2,
            "source": {
              "file": "mods/scenario-5.json",
              "path": "/onAttack/steps/1",
              "line": 0,
              "byte_column": 0,
              "has_position": false
            },
            "path": "/onAttack/steps/1",
            "operation": "constant",
            "parent_input": "steps/1",
            "parent_node_id": 0,
            "parameters": {
              "value": {
                "type": "int",
                "value": 2,
                "truncated": false
              }
            },
            "input_names": [],
            "output_types": [
              "any"
            ],
            "input_types": []
          },
          {
            "id": 3,
            "source": {
              "file": "mods/scenario-5.json",
              "path": "/onAttack/steps/2",
              "line": 0,
              "byte_column": 0,
              "has_position": false
            },
            "path": "/onAttack/steps/2",
            "operation": "constant",
            "parent_input": "steps/2",
            "parent_node_id": 0,
            "parameters": {
              "value": {
                "type": "int",
                "value": 3,
                "truncated": false
              }
            },
            "input_names": [],
            "output_types": [
              "any"
            ],
            "input_types": []
          },
          {
            "id": 4,
            "source": {
              "file": "mods/scenario-5.json",
              "path": "/onAttack/steps/3",
              "line": 0,
              "byte_column": 0,
              "has_position": false
            },
            "path": "/onAttack/steps/3",
            "operation": "divide",
            "parent_input": "steps/3",
            "parent_node_id": 0,
            "parameters": {},
            "input_names": [
              "left",
              "right"
            ],
            "output_types": [
              "int",
              "float",
              "vector2",
              "vector2i",
              "vector3",
              "vector3i",
              "color"
            ],
            "input_types": [
              [
                "any"
              ],
              [
                "any"
              ]
            ]
          },
          {
            "id": 5,
            "source": {
              "file": "mods/scenario-5.json",
              "path": "/onAttack/steps/3/left",
              "line": 0,
              "byte_column": 0,
              "has_position": false
            },
            "path": "/onAttack/steps/3/left",
            "operation": "constant",
            "parent_input": "left",
            "parent_node_id": 4,
            "parameters": {
              "value": {
                "type": "int",
                "value": 10,
                "truncated": false
              }
            },
            "input_names": [],
            "output_types": [
              "any"
            ],
            "input_types": []
          },
          {
            "id": 6,
            "source": {
              "file": "mods/scenario-5.json",
              "path": "/onAttack/steps/3/right",
              "line": 0,
              "byte_column": 0,
              "has_position": false
            },
            "path": "/onAttack/steps/3/right",
            "operation": "constant",
            "parent_input": "right",
            "parent_node_id": 4,
            "parameters": {
              "value": {
                "type": "int",
                "value": 0,
                "truncated": false
              }
            },
            "input_names": [],
            "output_types": [
              "any"
            ],
            "input_types": []
          }
        ],
        "node_bindings": [],
        "constants": [
          {
            "type": "int",
            "value": 1,
            "truncated": false
          },
          {
            "type": "int",
            "value": 2,
            "truncated": false
          },
          {
            "type": "int",
            "value": 3,
            "truncated": false
          },
          {
            "type": "int",
            "value": 10,
            "truncated": false
          },
          {
            "type": "int",
            "value": 0,
            "truncated": false
          }
        ],
        "instructions": [
          {
            "instruction_index": 0,
            "opcode": "EnterNode",
            "a": 0,
            "b": 0,
            "c": 0,
            "node_id": 0
          },
          {
            "instruction_index": 1,
            "opcode": "EnterNode",
            "a": 1,
            "b": 0,
            "c": 0,
            "node_id": 1
          },
          {
            "instruction_index": 2,
            "opcode": "PushConstant",
            "a": 0,
            "b": 0,
            "c": 0,
            "node_id": 1
          },
          {
            "instruction_index": 3,
            "opcode": "ExitNode",
            "a": 1,
            "b": 0,
            "c": 0,
            "node_id": 1
          },
          {
            "instruction_index": 4,
            "opcode": "Pop",
            "a": 0,
            "b": 0,
            "c": 0,
            "node_id": 0
          },
          {
            "instruction_index": 5,
            "opcode": "EnterNode",
            "a": 2,
            "b": 0,
            "c": 0,
            "node_id": 2
          },
          {
            "instruction_index": 6,
            "opcode": "PushConstant",
            "a": 1,
            "b": 0,
            "c": 0,
            "node_id": 2
          },
          {
            "instruction_index": 7,
            "opcode": "ExitNode",
            "a": 2,
            "b": 0,
            "c": 0,
            "node_id": 2
          },
          {
            "instruction_index": 8,
            "opcode": "Pop",
            "a": 0,
            "b": 0,
            "c": 0,
            "node_id": 0
          },
          {
            "instruction_index": 9,
            "opcode": "EnterNode",
            "a": 3,
            "b": 0,
            "c": 0,
            "node_id": 3
          },
          {
            "instruction_index": 10,
            "opcode": "PushConstant",
            "a": 2,
            "b": 0,
            "c": 0,
            "node_id": 3
          },
          {
            "instruction_index": 11,
            "opcode": "ExitNode",
            "a": 3,
            "b": 0,
            "c": 0,
            "node_id": 3
          },
          {
            "instruction_index": 12,
            "opcode": "Pop",
            "a": 0,
            "b": 0,
            "c": 0,
            "node_id": 0
          },
          {
            "instruction_index": 13,
            "opcode": "EnterNode",
            "a": 4,
            "b": 0,
            "c": 0,
            "node_id": 4
          },
          {
            "instruction_index": 14,
            "opcode": "EnterNode",
            "a": 5,
            "b": 0,
            "c": 0,
            "node_id": 5
          },
          {
            "instruction_index": 15,
            "opcode": "PushConstant",
            "a": 3,
            "b": 0,
            "c": 0,
            "node_id": 5
          },
          {
            "instruction_index": 16,
            "opcode": "ExitNode",
            "a": 5,
            "b": 0,
            "c": 0,
            "node_id": 5
          },
          {
            "instruction_index": 17,
            "opcode": "EnterNode",
            "a": 6,
            "b": 0,
            "c": 0,
            "node_id": 6
          },
          {
            "instruction_index": 18,
            "opcode": "PushConstant",
            "a": 4,
            "b": 0,
            "c": 0,
            "node_id": 6
          },
          {
            "instruction_index": 19,
            "opcode": "ExitNode",
            "a": 6,
            "b": 0,
            "c": 0,
            "node_id": 6
          },
          {
            "instruction_index": 20,
            "opcode": "Div",
            "a": 0,
            "b": 0,
            "c": 0,
            "node_id": 4
          },
          {
            "instruction_index": 21,
            "opcode": "ExitNode",
            "a": 4,
            "b": 0,
            "c": 0,
            "node_id": 4
          },
          {
            "instruction_index": 22,
            "opcode": "ExitNode",
            "a": 0,
            "b": 0,
            "c": 0,
            "node_id": 0
          }
        ]
      },
      "execution": {
        "success": false,
        "value": null,
        "error": {
          "kind": "execution",
          "code": "DIVISION_BY_ZERO",
          "message": "An integer divisor was zero.",
          "source": {
            "file": "mods/scenario-5.json",
            "path": "/onAttack/steps/3",
            "line": 0,
            "byte_column": 0,
            "has_position": false
          },
          "json_instruction": {
            "operation": "divide",
            "path": "/onAttack/steps/3",
            "inputs": {
              "left": {
                "type": "int",
                "value": 10,
                "truncated": false
              },
              "right": {
                "type": "int",
                "value": 0,
                "truncated": false
              }
            }
          },
          "bytecode_instruction": {
            "instruction_index": 20,
            "opcode": "Div",
            "operands": {
              "a": 0,
              "b": 0,
              "c": 0
            },
            "inputs": {
              "left": {
                "type": "int",
                "value": 10,
                "truncated": false
              },
              "right": {
                "type": "int",
                "value": 0,
                "truncated": false
              }
            }
          }
        },
        "explanation": {
          "format_version": 1,
          "script": "scenario-5:onAttack",
          "source_file": "\u003Cmerged\u003E",
          "source_hash": "32a5b4733b9539dcf152eab45d04dc95ab240e643b4811626cca820b77689241",
          "root_path": "/onAttack",
          "metadata_hash": "fbf90ed7a1726929ea8cf7b9671387d941e004e025839309af38fdee044d52b6",
          "is_fragment": true,
          "registry_version": 0,
          "registry_hash": "b523458bfae91a0dd58b39fc26ee8a1df68a9bbb7cec63c3914731a993451375",
          "success": false,
          "truncated": true,
          "tree": {
            "execution_id": 1,
            "node_id": 0,
            "path": "/onAttack",
            "source": {
              "file": "mods/scenario-5.json",
              "path": "/onAttack",
              "line": 0,
              "byte_column": 0,
              "has_position": false
            },
            "operation": "sequence",
            "inputs": {
              "steps/0": {
                "execution_id": 2,
                "node_id": 1,
                "path": "/onAttack/steps/0",
                "source": {
                  "file": "mods/scenario-5.json",
                  "path": "/onAttack/steps/0",
                  "line": 0,
                  "byte_column": 0,
                  "has_position": false
                },
                "operation": "constant",
                "inputs": {
                  "value": 1
                },
                "output": {
                  "type": "int",
                  "value": 1,
                  "truncated": false
                },
                "error": null,
                "status": "completed",
                "selected_branch": null
              },
              "steps/3": {
                "execution_id": 3,
                "node_id": 4,
                "path": "/onAttack/steps/3",
                "source": {
                  "file": "mods/scenario-5.json",
                  "path": "/onAttack/steps/3",
                  "line": 0,
                  "byte_column": 0,
                  "has_position": false
                },
                "operation": "divide",
                "inputs": {},
                "output": null,
                "error": {
                  "kind": "execution",
                  "code": "DIVISION_BY_ZERO",
                  "message": "An integer divisor was zero.",
                  "source": {
                    "file": "mods/scenario-5.json",
                    "path": "/onAttack/steps/3",
                    "line": 0,
                    "byte_column": 0,
                    "has_position": false
                  },
                  "json_instruction": {
                    "operation": "divide",
                    "path": "/onAttack/steps/3",
                    "inputs": {
                      "left": {
                        "type": "int",
                        "value": 10,
                        "truncated": false
                      },
                      "right": {
                        "type": "int",
                        "value": 0,
                        "truncated": false
                      }
                    }
                  },
                  "bytecode_instruction": {
                    "instruction_index": 20,
                    "opcode": "Div",
                    "operands": {
                      "a": 0,
                      "b": 0,
                      "c": 0
                    },
                    "inputs": {
                      "left": {
                        "type": "int",
                        "value": 10,
                        "truncated": false
                      },
                      "right": {
                        "type": "int",
                        "value": 0,
                        "truncated": false
                      }
                    }
                  }
                },
                "status": "failed",
                "selected_branch": null
              }
            },
            "output": null,
            "error": null,
            "status": "aborted",
            "selected_branch": null
          }
        }
      },
      "source_documents": {
        "mods/sword.json": "{\n  \u0022name\u0022: \u0022Excalibur\u0022,\n  \u0022onAttack\u0022: {\n    \u0022operation\u0022: \u0022multiply\u0022,\n    \u0022inputs\u0022: {\n      \u0022left\u0022: { \u0022operation\u0022: \u0022read_variable\u0022, \u0022name\u0022: \u0022hp_max_target\u0022 },\n      \u0022right\u0022: 5\n    }\n  }\n}",
        "mods/balance.json": "{\n  \u0022damage_multiplier\u0022: 10,\n  \u0022attack_stat\u0022: { \u0022variable\u0022: \u0022hp_max_targte\u0022 }\n}",
        "mods/scenario-5.json": "{\u0022onAttack\u0022:{\u0022operation\u0022:\u0022sequence\u0022,\u0022steps\u0022:[1,2,3,{\u0022operation\u0022:\u0022divide\u0022,\u0022left\u0022:10,\u0022right\u0022:0}]}}"
      }
    }
  }
];
