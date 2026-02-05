import pool from '../config/db';
import { RowDataPacket } from 'mysql2';

export interface ICandidate extends RowDataPacket {
    id: number;
    job_id: number;
    name: string;
    email: string;
    match_score: number;
    skills_found: string | object; 
}

export const getCandidatesByJob = async (jobId: number): Promise<ICandidate[]> => {
    try {
        const [rows] = await pool.execute<ICandidate[]>(
            'SELECT id, job_id, name, email, match_score FROM candidates WHERE job_id = ?',
            [jobId]
        );
        return rows;
    } catch (error) {
        console.error(`[DB Error]: Failed to fetch candidates for job ${jobId}`, error);
        throw new Error('حدث خطأ أثناء جلب بيانات المرشحين، حاول لاحقاً.');
    }
};