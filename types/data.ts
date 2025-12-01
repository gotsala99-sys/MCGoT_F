export type DataStatus = 'matched' | 'unmatched' | 'pending' | 'error';

export interface DataRecord {
    id: string;
    sourceData: string;
    receivedData: string;
    status: DataStatus;
    timestamp: string;
    description: string;
    difference?: string;
}
