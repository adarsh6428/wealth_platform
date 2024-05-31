import { IHealthApiSetObjectState } from './context'

export const healthInitialApiObject: IHealthApiSetObjectState = {
    APIKey: 'E91EF981169447A56C620FA9366A6C73EDECB9CA8555BAC01E41D8599A4E540A0F2EEC134AF82C59BA88A14DCBB87C193E3809F10E42D2C9373115B670A19895',
    PolicyDetails: [
        {
            key: '@RECOTYPE',
            value: 'GRID',
        },
        {
            key: '@PORTABLITY',
            value: 'Y',
        },
        {
            key: '@CHANNEL_ID',
            value: '1',
        },
        {
            key: '@COVERAGETYPE',
            value: 'INFF',
        },
        {
            key: '@PED',
            value: 'N', // For diseases (N if there is no Disease, Y if the customer has disease)
        },
        {
            key: '@OPD', // Default N, may change
            value: 'N',
        },
        {
            key: '@MATERNITY',
            value: 'N',
        },
        {
            key: '@GLOBALCOVER',
            value: 'N',
        },
        {
            key: '@ZONE', // Customer Zone
            value: 'ZONE3', // TODO: Need master, to be provided
        },
        {
            key: '@PARENT_AGENCY_ID',
            value: '1',
        },
        {
            key: '@PR_PT',
            value: '1',
        },
        {
            key: '@IS_INDIAN_NATIONAL',
            value: 'Y',
        },

        {
            key: '@FREEZEDATE',
            value: '25-07-2023', // TODO: Needs to be today's date as (DD-MM-YYYY)
        },
        {
            key: '@INSURANCETYPE',
            value: 'INDM', // TODO: INSURANCETYPE from URL
            // For :insuranceType
            // ACC - Accident
            // CI - Critical Illness
            // INDM - Indemnity
        },
        // { // TODO: For Custom Sum Assured (filter)
        //     "key": "@PR_SA",
        //     "value": "1000000" // TODO: Custom Sum Assured needs to have minimum value?
        // },
    ],
    InsuredDetails: [],
}
