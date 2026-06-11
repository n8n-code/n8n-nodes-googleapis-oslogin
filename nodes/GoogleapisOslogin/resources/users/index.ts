import type { INodeProperties } from 'n8n-workflow';

export const usersDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					]
				}
			},
			"options": [
				{
					"name": "Oslogin Users SSH Public Keys Delete",
					"value": "Oslogin Users SSH Public Keys Delete",
					"action": "Oslogin Users SSH Public Keys Delete",
					"description": "Deletes an SSH public key.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1beta/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Oslogin Users SSH Public Keys Get",
					"value": "Oslogin Users SSH Public Keys Get",
					"action": "Oslogin Users SSH Public Keys Get",
					"description": "Retrieves an SSH public key.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1beta/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Oslogin Users SSH Public Keys Patch",
					"value": "Oslogin Users SSH Public Keys Patch",
					"action": "Oslogin Users SSH Public Keys Patch",
					"description": "Updates an SSH public key and returns the profile information. This method supports patch semantics.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v1beta/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Oslogin Users Get Login Profile",
					"value": "Oslogin Users Get Login Profile",
					"action": "Oslogin Users Get Login Profile",
					"description": "Retrieves the profile information used for logging in to a virtual machine on Google Compute Engine.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1beta/{{$parameter[\"name\"]}}/loginProfile"
						}
					}
				},
				{
					"name": "Oslogin Users SSH Public Keys Create",
					"value": "Oslogin Users SSH Public Keys Create",
					"action": "Oslogin Users SSH Public Keys Create",
					"description": "Create an SSH public key",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1beta/{{$parameter[\"parent\"]}}/sshPublicKeys"
						}
					}
				},
				{
					"name": "Oslogin Users Import SSH Public Key",
					"value": "Oslogin Users Import SSH Public Key",
					"action": "Oslogin Users Import SSH Public Key",
					"description": "Adds an SSH public key and returns the profile information. Default POSIX account information is set when no username and UID exist as part of the login profile.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1beta/{{$parameter[\"parent\"]}}:importSshPublicKey"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v1beta/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Oslogin Users SSH Public Keys Delete"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. The fingerprint of the public key to update. Public keys are identified by their SHA-256 fingerprint. The fingerprint of the public key is in format `users/{user}/sshPublicKeys/{fingerprint}`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Oslogin Users SSH Public Keys Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /v1beta/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Oslogin Users SSH Public Keys Get"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. The fingerprint of the public key to retrieve. Public keys are identified by their SHA-256 fingerprint. The fingerprint of the public key is in format `users/{user}/sshPublicKeys/{fingerprint}`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Oslogin Users SSH Public Keys Get"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v1beta/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Oslogin Users SSH Public Keys Patch"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. The fingerprint of the public key to update. Public keys are identified by their SHA-256 fingerprint. The fingerprint of the public key is in format `users/{user}/sshPublicKeys/{fingerprint}`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Oslogin Users SSH Public Keys Patch"
					]
				}
			}
		},
		{
			"displayName": "Update Mask",
			"name": "updateMask",
			"description": "Mask to control which fields get updated. Updates all if not present.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "updateMask",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Oslogin Users SSH Public Keys Patch"
					]
				}
			}
		},
		{
			"displayName": "Expiration Time Usec",
			"name": "expirationTimeUsec",
			"type": "string",
			"default": "",
			"description": "An expiration time in microseconds since epoch.",
			"routing": {
				"send": {
					"property": "expirationTimeUsec",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Oslogin Users SSH Public Keys Patch"
					]
				}
			}
		},
		{
			"displayName": "Fingerprint",
			"name": "fingerprint",
			"type": "string",
			"default": "",
			"description": "Output only. The SHA-256 fingerprint of the SSH public key.",
			"routing": {
				"send": {
					"property": "fingerprint",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Oslogin Users SSH Public Keys Patch"
					]
				}
			}
		},
		{
			"displayName": "Key",
			"name": "key",
			"type": "string",
			"default": "",
			"description": "Public key text in SSH format, defined by RFC4253 section 6.6.",
			"routing": {
				"send": {
					"property": "key",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Oslogin Users SSH Public Keys Patch"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Output only. The canonical resource name.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Oslogin Users SSH Public Keys Patch"
					]
				}
			}
		},
		{
			"displayName": "GET /v1beta/{name}/loginProfile",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Oslogin Users Get Login Profile"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. The unique ID for the user in format `users/{user}`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Oslogin Users Get Login Profile"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"description": "The project ID of the Google Cloud Platform project.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "projectId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Oslogin Users Get Login Profile"
					]
				}
			}
		},
		{
			"displayName": "System ID",
			"name": "systemId",
			"description": "A system ID for filtering the results of the request.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "systemId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Oslogin Users Get Login Profile"
					]
				}
			}
		},
		{
			"displayName": "View",
			"name": "view",
			"description": "The view configures whether to retrieve security keys information.",
			"default": "LOGIN_PROFILE_VIEW_UNSPECIFIED",
			"type": "options",
			"options": [
				{
					"name": "LOGIN PROFILE VIEW UNSPECIFIED",
					"value": "LOGIN_PROFILE_VIEW_UNSPECIFIED"
				},
				{
					"name": "BASIC",
					"value": "BASIC"
				},
				{
					"name": "SECURITY KEY",
					"value": "SECURITY_KEY"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "view",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Oslogin Users Get Login Profile"
					]
				}
			}
		},
		{
			"displayName": "POST /v1beta/{parent}/sshPublicKeys",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Oslogin Users SSH Public Keys Create"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The unique ID for the user in format `users/{user}`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Oslogin Users SSH Public Keys Create"
					]
				}
			}
		},
		{
			"displayName": "Expiration Time Usec",
			"name": "expirationTimeUsec",
			"type": "string",
			"default": "",
			"description": "An expiration time in microseconds since epoch.",
			"routing": {
				"send": {
					"property": "expirationTimeUsec",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Oslogin Users SSH Public Keys Create"
					]
				}
			}
		},
		{
			"displayName": "Fingerprint",
			"name": "fingerprint",
			"type": "string",
			"default": "",
			"description": "Output only. The SHA-256 fingerprint of the SSH public key.",
			"routing": {
				"send": {
					"property": "fingerprint",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Oslogin Users SSH Public Keys Create"
					]
				}
			}
		},
		{
			"displayName": "Key",
			"name": "key",
			"type": "string",
			"default": "",
			"description": "Public key text in SSH format, defined by RFC4253 section 6.6.",
			"routing": {
				"send": {
					"property": "key",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Oslogin Users SSH Public Keys Create"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Output only. The canonical resource name.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Oslogin Users SSH Public Keys Create"
					]
				}
			}
		},
		{
			"displayName": "POST /v1beta/{parent}:importSshPublicKey",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Oslogin Users Import SSH Public Key"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "The unique ID for the user in format `users/{user}`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Oslogin Users Import SSH Public Key"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"description": "The project ID of the Google Cloud Platform project.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "projectId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Oslogin Users Import SSH Public Key"
					]
				}
			}
		},
		{
			"displayName": "View",
			"name": "view",
			"description": "The view configures whether to retrieve security keys information.",
			"default": "LOGIN_PROFILE_VIEW_UNSPECIFIED",
			"type": "options",
			"options": [
				{
					"name": "LOGIN PROFILE VIEW UNSPECIFIED",
					"value": "LOGIN_PROFILE_VIEW_UNSPECIFIED"
				},
				{
					"name": "BASIC",
					"value": "BASIC"
				},
				{
					"name": "SECURITY KEY",
					"value": "SECURITY_KEY"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "view",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Oslogin Users Import SSH Public Key"
					]
				}
			}
		},
		{
			"displayName": "Expiration Time Usec",
			"name": "expirationTimeUsec",
			"type": "string",
			"default": "",
			"description": "An expiration time in microseconds since epoch.",
			"routing": {
				"send": {
					"property": "expirationTimeUsec",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Oslogin Users Import SSH Public Key"
					]
				}
			}
		},
		{
			"displayName": "Fingerprint",
			"name": "fingerprint",
			"type": "string",
			"default": "",
			"description": "Output only. The SHA-256 fingerprint of the SSH public key.",
			"routing": {
				"send": {
					"property": "fingerprint",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Oslogin Users Import SSH Public Key"
					]
				}
			}
		},
		{
			"displayName": "Key",
			"name": "key",
			"type": "string",
			"default": "",
			"description": "Public key text in SSH format, defined by RFC4253 section 6.6.",
			"routing": {
				"send": {
					"property": "key",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Oslogin Users Import SSH Public Key"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Output only. The canonical resource name.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Oslogin Users Import SSH Public Key"
					]
				}
			}
		},
];
