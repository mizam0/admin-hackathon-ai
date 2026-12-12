"use client";

import { useState, type ReactNode } from "react";

import Modal from "@/components/ui/Modal";

type Props = {
    open: boolean;
    title: string;
    label: string;
    submitLabel: string;
    placeholder?: string;
    minLength?: number;
    danger?: boolean;
    pending?: boolean;
    optional?: boolean;
    children?: ReactNode;
    onClose: () => void;
    onSubmit: (note: string) => void | Promise<void>;
};

export default function NoteDialog({
    open,
    title,
    label,
    submitLabel,
    placeholder,
    minLength = 3,
    danger,
    pending,
    optional,
    children,
    onClose,
    onSubmit,
}: Props) {
    return (
        <Modal open={open} onClose={onClose} title={title}>
            {open && (
                <NoteForm
                    label={label}
                    submitLabel={submitLabel}
                    placeholder={placeholder}
                    minLength={optional ? 0 : minLength}
                    danger={danger}
                    pending={pending}
                    onClose={onClose}
                    onSubmit={onSubmit}
                >
                    {children}
                </NoteForm>
            )}
        </Modal>
    );
}

type FormProps = Pick<
    Props,
    "label" | "submitLabel" | "placeholder" | "danger" | "pending" | "children" | "onClose" | "onSubmit"
> & { minLength: number };

// Отдельный компонент: состояние поля сбрасывается при каждом открытии диалога
function NoteForm({
    label,
    submitLabel,
    placeholder,
    minLength,
    danger,
    pending,
    children,
    onClose,
    onSubmit,
}: FormProps) {
    const [note, setNote] = useState("");
    const valid = note.trim().length >= minLength;

    return (
        <form
            className="space-y-4"
            onSubmit={(e) => {
                e.preventDefault();
                if (valid) onSubmit(note.trim());
            }}
        >
            {children}
            <label className="block">
                <span className="mb-2 block text-sm text-white/60">{label}</span>
                <textarea
                    autoFocus
                    rows={4}
                    maxLength={2000}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={placeholder}
                    className="field resize-none"
                />
            </label>
            <div className="flex justify-end gap-3">
                <button type="button" onClick={onClose} className="btn-outline">
                    Отмена
                </button>
                <button type="submit" disabled={!valid || pending} className={danger ? "btn-danger" : "btn"}>
                    {submitLabel}
                </button>
            </div>
        </form>
    );
}
