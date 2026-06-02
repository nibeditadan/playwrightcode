import { unlink } from 'node:fs/promises';

export async function deleteFileIfExists(filePath: string): Promise<void> {
    try {
        // unlink deletes the file directly
        await unlink(filePath);
        console.log('File deleted successfully');
    } catch (error: any) {
        // ENOENT means the file was not found
        if (error.code === 'ENOENT') {
            console.log('File does not exist, nothing to delete');
        } else {
            console.error('An error occurred while deleting the file:', error);
        }
    }
}
