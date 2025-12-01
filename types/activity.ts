export type ActivityStatus = 'completed' | 'pending' | 'cancelled';

export interface Activity {
    id: number;
    user: string;
    action: string;
    orderNumber: string;
    amount: string;
    time: string;
    status: ActivityStatus;
}
