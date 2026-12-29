import { Button } from '@/components/ui/button';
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
import { Field, FieldGroup } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CirclePlus } from 'lucide-react';

const CreateChat = () => {
    return (
        <Dialog>
            <form>
                <DialogTrigger
                    render={
                        <Button variant="ghost">
                            <CirclePlus />
                        </Button>
                    }
                />
                <DialogContent className="sm:max-w-sm">
                    <DialogHeader>
                        <DialogTitle>Create a group chat</DialogTitle>
                        <DialogDescription>
                            Name your group and select the people you&#39;d like
                            to add to start chatting.
                        </DialogDescription>
                    </DialogHeader>
                    <FieldGroup>
                        <Field>
                            <Label htmlFor="title">Name</Label>
                            <Input id="title" name="title" />
                        </Field>
                    </FieldGroup>
                    <DialogFooter>
                        <DialogClose
                            render={<Button variant="outline">Cancel</Button>}
                        />
                        <Button type="submit">Create</Button>
                    </DialogFooter>
                </DialogContent>
            </form>
        </Dialog>
    );
};

export default CreateChat;
