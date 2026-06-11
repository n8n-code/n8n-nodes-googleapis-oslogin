import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { usersDescription } from './resources/users';

export class GoogleapisOslogin implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Googleapis Oslogin',
		name: 'N8nDevGoogleapisOslogin',
		icon: { light: 'file:./googleapis-oslogin.png', dark: 'file:./googleapis-oslogin.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Use OS Login with IAM roles to manage VM instance access.',
		defaults: { name: 'Googleapis Oslogin' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevGoogleapisOsloginApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Users",
					"value": "Users",
					"description": ""
				}
			],
			"default": ""
		},
		...usersDescription
		],
	};
}
