import axios from 'axios';
import { SimpleUser } from '../models/simpleUser';
import { Organization } from '../models/organization'

export async function getOrganizationFollowers(organizationId: string): Promise<SimpleUser[]> {
    const response = await axios.get(`${process.env.USER_DATA_SERVICE_URL}/organizations/${organizationId}/followers`);
    return response.data;
}
export async function getOrganization(organizationId: string): Promise<Organization> {
    const response = await axios.get(`${process.env.USER_DATA_SERVICE_URL}/organizations/${organizationId}`);
    return response.data;
}