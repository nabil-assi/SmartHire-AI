import pool from '../config/db';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

export interface IJob extends RowDataPacket {
    id?: number;
    user_id: number;
    title: string;
    description: string;
    status: 'active' | 'closed';
}

export const createJob = async (job: IJob): Promise<number> => {
    const [result] = await pool.execute<ResultSetHeader>(
        'INSERT INTO jobs (user_id, title, description) VALUES (?, ?, ?)',
        [job.user_id, job.title, job.description]
    );
    return result.insertId;
};