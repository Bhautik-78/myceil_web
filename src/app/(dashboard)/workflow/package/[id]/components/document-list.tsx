"use client";

import { useState } from "react";
import { GenericDataTable } from "@/components/common/table/data-table";
import { noteColumns } from "./detail-columns";
import { NoteInterface } from "../../types";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface DocumentListProps {
    notes: NoteInterface[];
    onDelete?: (noteId: string) => void;
}

export function DocumentList({ notes, onDelete }: DocumentListProps) {
    const [noteToDelete, setNoteToDelete] = useState<NoteInterface | null>(null);

    const handleDeleteClick = (note: NoteInterface) => {
        setNoteToDelete(note);
    };

    const confirmDelete = () => {
        if (noteToDelete && onDelete) {
            // Use noteId if available, otherwise use noteMessage as identifier
            onDelete(noteToDelete.noteId || noteToDelete.noteMessage);
        }
        setNoteToDelete(null);
    };

    return (
        <>
            <GenericDataTable 
                columns={noteColumns} 
                data={notes} 
                exportFileName="documentation"
                showDefaultActions={false}
                tableMeta={{
                    onDelete: handleDeleteClick
                }}
            />

            <AlertDialog open={!!noteToDelete} onOpenChange={(open) => !open && setNoteToDelete(null)}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This will remove the note from the package documentation. This action will only be permanent once you click the "Save" button in the header.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                            Delete
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    );
}
