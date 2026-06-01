import type { Dispatch, FormEvent, SetStateAction } from "react";

export type Post = {
    _id: string;
    content: string;
    status: string;
    scheduledFor: string;
};

export type AIFormProps = {
    handleGeneratePost: (e: FormEvent<HTMLFormElement>) => void;
    useAI: boolean;
    setUseAI: Dispatch<SetStateAction<boolean>>;
    prompt: string;
    setPrompt: Dispatch<SetStateAction<string>>;
    disableBtn: boolean;
};

export type FormProps = {
    handlePostSubmit: (e: FormEvent<HTMLFormElement>) => void;
    content: string;
    setContent: Dispatch<SetStateAction<string>>;
    date: string;
    setDate: Dispatch<SetStateAction<string>>;
    disableBtn: boolean;
    setUseAI: Dispatch<SetStateAction<boolean>>;
    useAI: boolean;
};
