interface DocumentData {
    isChecked: boolean;
    id: string;
    documentName: string;
    version: string;
    transcription: string;
    topic: string;
    summary: string;
    tags: string[];
}

export default DocumentData;