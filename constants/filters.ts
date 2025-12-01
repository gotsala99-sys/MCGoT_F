import { StatsData } from "../types/stats";

export const timeFilterOptions = [
    { value: 'all', label: 'ข้อมูลทั้งหมด' },
    { value: 'month', label: 'เดือนนี้' },
    { value: 'week', label: 'สัปดาห์นี้' },
    { value: 'today', label: 'วันนี้' },
    { value: 'hour', label: 'ชั่วโมงนี้' },
    { value: 'custom', label: 'กำหนดช่วงเวลา' },
];

export const statsData: Record<string, StatsData> = {
    all: {
        total: 1091,
        matched: 847,
        unmatched: 123,
        pending: 89,
        error: 32,
    },
    month: {
        total: 856,
        matched: 672,
        unmatched: 98,
        pending: 64,
        error: 22,
    },
    week: {
        total: 234,
        matched: 186,
        unmatched: 28,
        pending: 15,
        error: 5,
    },
    today: {
        total: 45,
        matched: 38,
        unmatched: 4,
        pending: 2,
        error: 1,
    },
    hour: {
        total: 12,
        matched: 11,
        unmatched: 1,
        pending: 0,
        error: 0,
    },
    custom: {
        total: 567,
        matched: 445,
        unmatched: 67,
        pending: 42,
        error: 13,
    },
};
