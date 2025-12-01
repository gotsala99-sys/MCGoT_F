export interface StatsOverviewProps {
    timeFilter: string;
    setTimeFilter: (filter: string) => void;
}

export interface StatsData {
    total: number;
    matched: number;
    unmatched: number;
    pending: number;
    error: number;
}
