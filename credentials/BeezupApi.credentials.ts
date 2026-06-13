import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class BeezupApi implements ICredentialType {
        name = 'N8nDevBeezupApi';

        displayName = 'Beezup API';

        icon: Icon = { light: 'file:../nodes/Beezup/beezup.png', dark: 'file:../nodes/Beezup/beezup.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://api.beezup.com',
                        required: true,
                        placeholder: 'https://api.beezup.com',
                        description: 'The base URL of your Beezup API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'Ocp-Apim-Subscription-Key': '={{$credentials.apiKey}}',
                        },
                },
        };


}
