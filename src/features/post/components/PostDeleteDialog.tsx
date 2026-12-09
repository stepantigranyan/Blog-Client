'use client';

import { useRouter } from 'next/navigation';

import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';

import { Button } from '@components/ui/button';
import { Trash } from 'lucide-react';
import { FC, useState } from 'react';

interface PostDeleteDialogProps {
    slug: string;
    onDelete: (slug: string) => void;
}

const PostDeleteDialog: FC<PostDeleteDialogProps> = ({ slug, onDelete }) => {
    const [open, setOpen] = useState<boolean>(false);

    const handleDelete = () => {
        setOpen(false);
        onDelete(slug);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger
                render={
                    <Button
                        className="cursor-pointer"
                        variant="destructive"
                        size="icon"
                    >
                        <Trash className="size-5" />
                    </Button>
                }
            />

            <DialogContent className="sm:max-w-sm">
                <div className="grid grid-rows-1 gap-y-6">
                    <DialogHeader>
                        <DialogTitle>Delete Post?</DialogTitle>
                        <DialogDescription>
                            Are you sure you want to remove it?
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <DialogClose
                            render={<Button variant="outline">Cancel</Button>}
                        ></DialogClose>
                        <Button
                            variant="destructive"
                            type="submit"
                            onClick={handleDelete}
                        >
                            Delete
                        </Button>
                    </DialogFooter>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default PostDeleteDialog;
